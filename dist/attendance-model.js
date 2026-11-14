export const ATTENDANCE_RADIUS_METERS = 804.672;
// Approximate location is accepted: Chromebooks and laptops locate by Wi-Fi/IP, and
// phones with "approximate location" report readings that are kilometers wide.
export const ATTENDANCE_MAX_ACCURACY_METERS = 10000;
// A reading counts when its uncertainty circle reaches the event radius, but the
// benefit of the doubt is capped so a city-wide reading cannot check anyone in.
export const ATTENDANCE_ACCURACY_ALLOWANCE_METERS = 3000;

export function withinAttendanceRange(distance, accuracy) {
  return (
    distance <=
    ATTENDANCE_RADIUS_METERS + Math.min(Math.max(0, accuracy), ATTENDANCE_ACCURACY_ALLOWANCE_METERS)
  );
}

export function eventStatus(w, now = Date.now()) {
  return w.cancelled
    ? 'Cancelled'
    : now < Date.parse(w.opensAt)
      ? 'Upcoming'
      : now >= Date.parse(w.closesAt)
        ? 'Closed'
        : 'Open';
}
export function distanceMeters(lat1, lon1, lat2, lon2) {
  const rad = (n) => (n * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 6371008.8 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
}
