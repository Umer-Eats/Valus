import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../server/app.js';
import { createDb, ensureSchema } from '../server/db.js';
import { loadCommunities } from '../server/communities.js';
import {
  ATTENDANCE_RADIUS_METERS,
  distanceMeters,
  withinAttendanceRange,
} from '../dist/attendance-model.js';

const communities = loadCommunities([
  {
    id: 'chapter',
    name: 'Test Chapter',
    studentPassword: { env: 'A_STUDENT' },
    instructorPassword: { env: 'A_TEACHER' },
  },
  {
    id: 'other',
    name: 'Other Chapter',
    studentPassword: { env: 'B_STUDENT' },
    instructorPassword: { env: 'B_TEACHER' },
  },
]);
let db, server, base;
before(async () => {
  db = createDb({ TURSO_DATABASE_URL: 'file::memory:' });
  await ensureSchema(db);
  for (const [id, role, chapter] of [
    ['teacher', 'instructor', 'chapter'],
    ['student', 'student', 'chapter'],
    ['absent', 'student', 'chapter'],
    ['other-teacher', 'instructor', 'other'],
    ['outsider', 'student', 'other'],
  ])
    await db.execute({
      sql: 'INSERT INTO users (id,email,display_name,role,community_id) VALUES (?,?,?,?,?)',
      args: [id, `${id}@example.test`, id, role, chapter],
    });
  server = http.createServer(
    createApp({
      db,
      communities,
      env: {},
      verifyToken: async (uid) => ({ uid, email: `${uid}@example.test` }),
    }),
  );
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(async () => {
  await new Promise((r) => server.close(r));
  db.close();
});
async function call(method, path, as = 'teacher', body) {
  const res = await fetch(base + path, {
    method,
    headers: {
      ...(as ? { Authorization: `Bearer ${as}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, data: await res.json() };
}
const input = () => ({
  title: 'Clinical skills gathering',
  opensAt: new Date(Date.now() - 60000).toISOString(),
  closesAt: new Date(Date.now() + 3600000).toISOString(),
  timezone: 'America/New_York',
  locationName: 'Test Chapter skills room',
  latitude: 26,
  longitude: -80,
});
async function create() {
  const result = await call('POST', '/attendance', 'teacher', input());
  assert.equal(result.status, 200);
  const id = result.data.id;
  const w = (await call('GET', '/attendance')).data.events.find((e) => e.id === id);
  return w;
}
const position = (w) => ({
  eventId: w.id,
  code: w.code,
  latitude: 26,
  longitude: -80,
  accuracy: 10,
  timestamp: Date.now(),
});

test('attendance endpoints require enrollment and enforce role and chapter access', async () => {
  assert.equal((await call('GET', '/attendance', null)).status, 401);
  assert.equal((await call('GET', '/attendance', 'unknown')).status, 403);
  assert.equal((await call('POST', '/attendance', 'student', input())).status, 403);
  const w = await create();
  assert.equal(
    (await call('PATCH', `/attendance/${w.id}`, 'other-teacher', { action: 'cancel' })).status,
    404,
  );
  assert.equal((await call('DELETE', `/attendance/${w.id}`, 'student')).status, 403);
  assert.equal((await call('DELETE', `/attendance/${w.id}`, 'other-teacher')).status, 404);
  assert.equal((await call('POST', '/attendance/check-in', 'outsider', position(w))).status, 400);
  assert.equal((await call('GET', '/attendance', 'outsider')).data.events.length, 0);
  await call('DELETE', `/attendance/${w.id}`);
});
test('each event has a distinct code; student responses never expose codes or other students', async () => {
  const a = await create(),
    b = await create();
  assert.notEqual(a.code, b.code);
  assert.equal(a.expected, 2);
  const student = (await call('GET', '/attendance', 'student')).data;
  assert.equal(student.events.find((e) => e.id === a.id).code, undefined);
  assert.equal(student.events.find((e) => e.id === a.id).audienceIds, undefined);
  assert.deepEqual(student.members, []);
  assert.deepEqual(student.records, []);
  await call('DELETE', `/attendance/${a.id}`);
  await call('DELETE', `/attendance/${b.id}`);
});
test('check-in validates the code and half-mile boundary with capped accuracy allowance and freshness', async () => {
  const w = await create();
  for (const [body, status] of [
    [{ code: 'WRONG123' }, 400],
    [{ latitude: 27 }, 403],
    [{ latitude: 26.02, accuracy: 100 }, 403],
    [{ latitude: 26.1, accuracy: 9000 }, 403],
    [{ accuracy: 20000 }, 400],
    [{ timestamp: Date.now() - 600000 }, 400],
    [{ timestamp: Date.now() - 900000, clientTime: Date.now() - 300000 }, 400],
    [{ longitude: '-80' }, 400],
  ])
    assert.equal(
      (await call('POST', '/attendance/check-in', 'student', { ...position(w), ...body })).status,
      status,
    );
  assert.equal(
    (await call('POST', '/attendance/check-in', 'student', position(w))).data.alreadyRecorded,
    false,
  );
  assert.equal(
    (await call('POST', '/attendance/check-in', 'student', position(w))).data.alreadyRecorded,
    true,
  );
  const records = await db.execute('SELECT * FROM attendance_records');
  assert.equal(records.rows.length, 1);
  assert.equal(records.rows[0].latitude, undefined);
  assert.equal(records.rows[0].longitude, undefined);
  assert.ok(distanceMeters(26, -80, 26.007, -80) < ATTENDANCE_RADIUS_METERS);
  await call('DELETE', `/attendance/${w.id}`);
});
test('approximate Chromebook-style locations and drifting device clocks can check in', async () => {
  // Wi-Fi/IP reading ~1.1 km off the pin with 1.5 km uncertainty, on a device clock
  // ten minutes behind the server; the reading itself is 30 seconds old.
  const w = await create();
  const skewed = Date.now() - 600000;
  const result = await call('POST', '/attendance/check-in', 'student', {
    ...position(w),
    latitude: 26.01,
    accuracy: 1500,
    timestamp: skewed - 30000,
    clientTime: skewed,
  });
  assert.equal(result.status, 200);
  assert.equal(result.data.alreadyRecorded, false);
  assert.ok(withinAttendanceRange(distanceMeters(26, -80, 26.01, -80), 1500));
  assert.ok(!withinAttendanceRange(distanceMeters(26, -80, 26.1, -80), 9000));
  await call('DELETE', `/attendance/${w.id}`);
});
test('server time windows, cancellation and code rotation govern check-in', async () => {
  const w = await create();
  await db.execute({
    sql: 'UPDATE attendance_events SET opens_at=? WHERE id=?',
    args: [new Date(Date.now() + 60000).toISOString(), w.id],
  });
  assert.equal((await call('POST', '/attendance/check-in', 'absent', position(w))).status, 409);
  await db.execute({
    sql: 'UPDATE attendance_events SET opens_at=?,closes_at=? WHERE id=?',
    args: [
      new Date(Date.now() - 120000).toISOString(),
      new Date(Date.now() - 60000).toISOString(),
      w.id,
    ],
  });
  assert.equal((await call('POST', '/attendance/check-in', 'absent', position(w))).status, 409);
  await db.execute({
    sql: 'UPDATE attendance_events SET closes_at=? WHERE id=?',
    args: [new Date(Date.now() + 3600000).toISOString(), w.id],
  });
  assert.equal(
    (await call('PATCH', `/attendance/${w.id}`, 'teacher', { action: 'rotate' })).status,
    200,
  );
  assert.equal((await call('POST', '/attendance/check-in', 'absent', position(w))).status, 400);
  const next = (await call('GET', '/attendance')).data.events.find((e) => e.id === w.id);
  assert.equal(
    (await call('PATCH', `/attendance/${w.id}`, 'teacher', { action: 'cancel' })).status,
    200,
  );
  assert.equal((await call('POST', '/attendance/check-in', 'absent', position(next))).status, 409);
  await call('DELETE', `/attendance/${w.id}`);
});
test('completed event analytics count saved rosters and deletion removes all related data', async () => {
  const w = await create();
  await call('POST', '/attendance/check-in', 'student', position(w));
  await db.execute({
    sql: 'UPDATE attendance_events SET closes_at=? WHERE id=?',
    args: [new Date(Date.now() - 1000).toISOString(), w.id],
  });
  let report = (await call('GET', '/attendance')).data;
  assert.equal(report.members.find((m) => m.id === 'student').rate, 100);
  assert.equal(report.members.find((m) => m.id === 'absent').rate, 0);
  assert.equal((await call('DELETE', `/attendance/${w.id}`)).status, 200);
  assert.equal((await db.execute('SELECT COUNT(*) AS n FROM attendance_records')).rows[0].n, 0);
  assert.equal((await db.execute('SELECT COUNT(*) AS n FROM attendance_audience')).rows[0].n, 0);
  report = (await call('GET', '/attendance')).data;
  assert.deepEqual(report.events, []);
  assert.deepEqual(report.records, []);
  assert.equal(report.members.find((m) => m.id === 'student').rate, null);
  assert.equal((await call('GET', '/attendance', 'student')).data.events.length, 0);
  assert.equal((await call('DELETE', `/attendance/${w.id}`)).status, 404);
});
test('visible-tab presence is scoped to the teacher chapter and expires after 90 seconds', async () => {
  await call('POST', '/presence', 'student');
  await call('POST', '/presence', 'outsider');
  let members = (await call('GET', '/attendance')).data.members;
  assert.equal(members.find((m) => m.id === 'student').online, true);
  assert.equal(
    members.find((m) => m.id === 'outsider'),
    undefined,
  );
  await db.execute({ sql: 'UPDATE member_presence SET last_seen=?', args: [Date.now() - 100000] });
  members = (await call('GET', '/attendance')).data.members;
  assert.equal(members.find((m) => m.id === 'student').online, false);
});
test('invalid schedules and missing address-search configuration fail clearly', async () => {
  for (const changes of [
    { title: '' },
    { opensAt: 'invalid' },
    { closesAt: new Date(Date.now() - 100000).toISOString() },
    { timezone: 'Moon/Crater' },
    { latitude: 100 },
    { closesAt: new Date(Date.now() + 48 * 3600000).toISOString() },
  ])
    assert.equal(
      (await call('POST', '/attendance', 'teacher', { ...input(), ...changes })).status,
      400,
    );
  assert.equal((await call('GET', '/attendance/locations?q=school', 'student')).status, 403);
  const result = await call('GET', '/attendance/locations?q=school');
  assert.equal(result.status, 503);
  assert.match(result.data.error, /Geoapify/);
});
test('repeated code guesses are rate limited in the database', async () => {
  const w = await create();
  await db.execute('DELETE FROM enrollment_limits');
  for (let i = 0; i < 12; i++)
    assert.equal(
      (await call('POST', '/attendance/check-in', 'absent', { ...position(w), code: 'BADCODE1' }))
        .status,
      400,
    );
  assert.equal((await call('POST', '/attendance/check-in', 'absent', position(w))).status, 429);
  await call('DELETE', `/attendance/${w.id}`);
});
test('teachers can edit an event time, details and location within their chapter', async () => {
  const w = await create();
  const opensAt = new Date(Date.now() + 86400000).toISOString(),
    closesAt = new Date(Date.now() + 90000000).toISOString();
  const edit = {
    ...input(),
    action: 'edit',
    title: 'Moved skills night',
    details: 'Bring your skills kit.',
    opensAt,
    closesAt,
    locationName: 'Library annex',
    latitude: 27,
    longitude: -81,
  };
  assert.equal((await call('PATCH', `/attendance/${w.id}`, 'student', edit)).status, 403);
  assert.equal((await call('PATCH', `/attendance/${w.id}`, 'other-teacher', edit)).status, 404);
  assert.equal(
    (await call('PATCH', `/attendance/${w.id}`, 'teacher', { ...edit, closesAt: opensAt })).status,
    400,
  );
  assert.equal(
    (await call('PATCH', `/attendance/${w.id}`, 'teacher', { ...edit, details: 'x'.repeat(1001) }))
      .status,
    400,
  );
  assert.equal((await call('PATCH', `/attendance/${w.id}`, 'teacher', edit)).status, 200);
  let next = (await call('GET', '/attendance')).data.events.find((e) => e.id === w.id);
  assert.equal(next.title, 'Moved skills night');
  assert.equal(next.details, 'Bring your skills kit.');
  assert.equal(next.opensAt, opensAt);
  assert.equal(next.closesAt, closesAt);
  assert.equal(next.locationName, 'Library annex');
  assert.equal(next.latitude, 27);
  assert.equal(next.code, w.code);
  // Students see the new details; the old location no longer accepts check-in.
  assert.equal(
    (await call('GET', '/attendance', 'student')).data.events.find((e) => e.id === w.id).details,
    'Bring your skills kit.',
  );
  assert.equal((await call('POST', '/attendance/check-in', 'student', position(w))).status, 409);
  // Clearing details removes them; a cancelled event can no longer be edited.
  await call('PATCH', `/attendance/${w.id}`, 'teacher', { ...edit, details: '' });
  next = (await call('GET', '/attendance')).data.events.find((e) => e.id === w.id);
  assert.equal(next.details, '');
  await call('PATCH', `/attendance/${w.id}`, 'teacher', { action: 'cancel' });
  assert.equal((await call('PATCH', `/attendance/${w.id}`, 'teacher', edit)).status, 404);
  assert.equal((await call('DELETE', `/attendance/${w.id}`)).status, 200);
  assert.equal((await db.execute('SELECT COUNT(*) AS n FROM attendance_details')).rows[0].n, 0);
});
test('teachers can record attendance by hand when location check-in fails', async () => {
  const w = await create();
  const mark = (student, present, as = 'teacher', id = w.id) =>
    call('PUT', `/attendance/${id}/records/${student}`, as, { present });
  assert.equal((await mark('absent', true, 'student')).status, 403);
  assert.equal((await mark('absent', true, 'other-teacher')).status, 404);
  assert.equal((await mark('outsider', true)).status, 404);
  assert.equal((await mark('teacher', true)).status, 404);
  assert.equal((await call('PUT', `/attendance/${w.id}/records/absent`, 'teacher', {})).status, 400);
  assert.equal((await mark('absent', true)).status, 200);
  assert.equal((await mark('absent', true)).status, 200);
  let report = (await call('GET', '/attendance')).data;
  let record = report.records.find((r) => r.eventId === w.id && r.studentId === 'absent');
  assert.equal(record.manual, true);
  assert.equal(report.events.find((e) => e.id === w.id).present, 1);
  assert.ok((await call('GET', '/attendance', 'absent')).data.events.find((e) => e.id === w.id).checkedInAt);
  // A location check-in is kept as such, and the teacher can clear any record.
  await call('POST', '/attendance/check-in', 'student', position(w));
  await mark('student', true);
  report = (await call('GET', '/attendance')).data;
  assert.equal(report.records.find((r) => r.studentId === 'student' && r.eventId === w.id).manual, false);
  assert.equal((await mark('absent', false)).status, 200);
  report = (await call('GET', '/attendance')).data;
  assert.equal(report.records.find((r) => r.eventId === w.id && r.studentId === 'absent'), undefined);
  // Students who joined after the event was created are added to its roster.
  await db.execute({
    sql: "INSERT INTO users (id,email,display_name,role,community_id) VALUES ('late','late@example.test','late','student','chapter')",
  });
  assert.equal((await mark('late', true)).status, 200);
  report = (await call('GET', '/attendance')).data;
  assert.ok(report.events.find((e) => e.id === w.id).audienceIds.includes('late'));
  // Not before the event opens, and not on cancelled events.
  const later = (
    await call('POST', '/attendance', 'teacher', {
      ...input(),
      opensAt: new Date(Date.now() + 3600000).toISOString(),
      closesAt: new Date(Date.now() + 7200000).toISOString(),
    })
  ).data.id;
  assert.equal((await mark('absent', true, 'teacher', later)).status, 409);
  await call('PATCH', `/attendance/${w.id}`, 'teacher', { action: 'cancel' });
  assert.equal((await mark('absent', true)).status, 409);
  await call('DELETE', `/attendance/${w.id}`);
  await call('DELETE', `/attendance/${later}`);
  await db.execute("DELETE FROM users WHERE id='late'");
  assert.equal((await db.execute('SELECT COUNT(*) AS n FROM attendance_manual')).rows[0].n, 0);
});
