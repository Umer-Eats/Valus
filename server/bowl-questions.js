import practice1 from '../dist/practice/hosa-bowl-1.js';
import practice2 from '../dist/practice/hosa-bowl-2.js';
import practice3 from '../dist/practice/hosa-bowl-3.js';
import practice4 from '../dist/practice/hosa-bowl-4.js';
import practice5 from '../dist/practice/hosa-bowl-5.js';
import practice6 from '../dist/practice/hosa-bowl-6.js';

// Answer keys stay on the server. Preserve the original IDs for existing rooms.
const items = [
 ['What is the basic functional unit of the kidney?','nephron'],
 ['Which chamber pumps blood into the aorta?','left ventricle'],
 ['What is the largest artery in the body?','aorta'],
 ['Which blood cells primarily carry oxygen?','red blood cells|erythrocytes|red blood cell|erythrocyte'],
 ['Which protein in red blood cells binds oxygen?','hemoglobin|haemoglobin'],
 ['What is the medical term for a slow heart rate?','bradycardia'],
 ['What is the medical term for a rapid heart rate?','tachycardia'],
 ['Which organ produces bile?','liver'],
 ['Which organ stores bile?','gallbladder|gall bladder'],
 ['What is the largest organ of the human body?','skin'],
 ['Which hormone lowers blood glucose?','insulin'],
 ['Which pancreatic hormone raises blood glucose?','glucagon'],
 ['Which gland produces insulin?','pancreas'],
 ['What is the medical term for difficulty breathing?','dyspnea|dyspnoea'],
 ['What is the medical term for painful urination?','dysuria'],
 ['What does the suffix -itis mean?','inflammation'],
 ['What does the prefix hypo- mean?','below|low|deficient|below normal'],
 ['What does the root hepat- refer to?','liver'],
 ['What does the root nephro- refer to?','kidney|kidneys'],
 ['What does the root osteo- refer to?','bone|bones'],
 ['What does the root derm- refer to?','skin'],
 ['What does the suffix -ectomy mean?','surgical removal|excision|removal'],
 ['What does the suffix -algia mean?','pain'],
 ['What structure connects muscle to bone?','tendon|tendons'],
 ['What structure connects bone to bone?','ligament|ligaments'],
 ['What is the longest bone in the human body?','femur'],
 ['What is the anatomical name for the kneecap?','patella'],
 ['Which muscle separates the thoracic and abdominal cavities?','diaphragm'],
 ['What tiny air sacs are the primary site of gas exchange in the lungs?','alveoli|alveolus'],
 ['Which cranial nerve is responsible for vision?','optic nerve|optic|cranial nerve ii|cranial nerve 2'],
 ['What part of the brain primarily coordinates balance and movement?','cerebellum'],
 ['What is the functional signaling cell of the nervous system?','neuron|neurons'],
 ['What is the natural pacemaker of the heart?','sinoatrial node|sa node'],
 ['Which blood components are central to forming a platelet plug?','platelets|thrombocytes'],
 ['What is the liquid portion of blood called?','plasma'],
 ['Which vessels carry blood toward the heart?','veins'],
 ['Which vessels carry blood away from the heart?','arteries'],
 ['What type of immunity results from receiving ready-made antibodies?','passive immunity|passive'],
 ['What is the term for the complete destruction of all microbial life, including spores?','sterilization|sterilisation'],
 ['What precautions apply to the care of every patient?','standard precautions|standard'],
 ['What is the first link in the chain of infection?','infectious agent|pathogen|causative agent'],
 ['What is the term for an infection acquired in a healthcare setting?','healthcare associated infection|hospital acquired infection|nosocomial infection|hai'],
 ['What ethical principle means doing good for the patient?','beneficence'],
 ['What ethical principle means avoiding harm?','nonmaleficence|non maleficence'],
 ['What ethical principle respects a patient’s right to make decisions?','autonomy'],
 ['What ethical principle concerns fair distribution of care?','justice'],
 ['What is the term for permission given after understanding risks and benefits?','informed consent'],
 ['What is the minimum number of voting members required to conduct business called?','quorum'],
 ['What motion proposes a change to a pending motion?','amend|amendment|motion to amend'],
 ['What motion ends a meeting?','adjourn|motion to adjourn'],
 ['What motion requests a counted standing vote when a voice vote is uncertain?','division|division of the assembly'],
 ['What motion closes debate and moves to an immediate vote?','previous question|the previous question'],
 ['What proportion of votes is ordinarily required to adopt the previous question?','two thirds|2/3|two thirds vote'],
 ['In what year was HOSA founded?','1976'],
 ['What are the three colors of the HOSA emblem?','navy blue maroon medical white|maroon navy blue medical white|navy blue maroon white|maroon navy blue white'],
 ['How many competitors make up a HOSA Bowl team?','4|four'],
 ['How many milliliters are in one liter?','1000|1,000|one thousand'],
 ['How many grams are in one kilogram?','1000|1,000|one thousand'],
 ['What vitamin is necessary for normal blood clotting?','vitamin k|k'],
 ['Deficiency of which vitamin causes scurvy?','vitamin c|c|ascorbic acid'],
 ['Which mineral is the central component of hemoglobin’s heme group?','iron'],
 ['Which nutrient provides four calories per gram and is the body’s main dietary energy source?','carbohydrate|carbohydrates'],
 ['Who is credited with discovering penicillin?','alexander fleming|fleming'],
 ['Who developed the first successful smallpox vaccine?','edward jenner|jenner'],
 ['Who is known for founding modern nursing?','florence nightingale|nightingale'],
];
const originalQuestions = items.map(([prompt, answers], id) => ({id, prompt, answers: answers.split('|')}));
// A few practice items only make sense with their printed choices, so the
// moderator reads an open-ended version instead.
const OPEN_ENDED = {
 'Which statement about the chain of infection is correct?':['What happens to the spread of infection when any single link in the chain of infection is broken?','It can stop the spread'],
};
// The moderator reads only the question stem, like a real HOSA Bowl toss-up.
// Players answer with the words of the correct choice; the other choices stay
// on the server so near-miss answers that name a distractor are rejected.
const practiceQuestions = [practice1,practice2,practice3,practice4,practice5,practice6].flatMap(test =>
 test.questions.map((q,index) => {
  if(!Array.isArray(q.options)||!Number.isInteger(q.answer)||!q.options[q.answer])throw new Error('Invalid HOSA Bowl practice answer: '+test.id);
  const correct=q.options[q.answer],[openPrompt,openAnswer]=OPEN_ENDED[q.prompt]||[];
  return {
   prompt:openPrompt||q.prompt,
   answers:openAnswer?[openAnswer,correct]:[correct],
   distractors:q.options.filter((_,i)=>i!==q.answer),
   sourceTest:test.id,sourceQuestion:index,topic:q.topic,ref:q.ref,
  };
 })
);
export const BOWL_QUESTIONS = [...originalQuestions,...practiceQuestions.map((q,index)=>({...q,id:originalQuestions.length+index}))];
export const normalizeAnswer = value => String(value).normalize('NFKD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/(\d),(?=\d{3})/g,'$1').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(the|a|an) /,'');

const STOP_WORDS = new Set('a an the of to and or is are was were be been being in on at by for with from that this these those it its as into their your my called known'.split(' '));
const UNITS = {zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
const SYNONYMS = {milliliter:'ml',milliliters:'ml',millilitre:'ml',millilitres:'ml',milligram:'mg',milligrams:'mg',kilogram:'kg',kilograms:'kg',dollars:'',dollar:''};
// Spoken numbers ("thirty five", "one thousand") become digits so they match printed choices.
function numberWords(words) {
 const out=[];let total=0,current=null;
 const flush=()=>{if(current!==null){out.push(String(total+current));total=0;current=null;}};
 for(const w of words) {
  if(w in UNITS){current=(current??0)+UNITS[w];continue;}
  if(w==='hundred'&&current!==null){current*=100;continue;}
  if(w==='thousand'&&current!==null){total+=current*1000;current=0;continue;}
  flush();out.push(w);
 }
 flush();return out;
}
const stem = w => /^\d+$/.test(w)||w.length<5?w:w.replace(/ies$/,'y').replace(/(?:es|s)$/,'');
const tokens = value => numberWords(normalizeAnswer(value).split(' ').filter(Boolean))
 .map(w=>w in SYNONYMS?SYNONYMS[w]:w).filter(w=>w&&!STOP_WORDS.has(w)).map(stem);
function distance(a,b) {
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const row=[i];
  for(let j=1;j<=b.length;j++)row[j]=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
  prev=row;
 }
 return prev[b.length];
}
const isNumber = w => /^\d+$/.test(w);
// Allow small spelling slips in longer words ("sterlization"), never in numbers.
const sameWord = (a,b) => a===b||(!isNumber(a)&&!isNumber(b)&&Math.min(a.length,b.length)>=4&&distance(a,b)<=(Math.max(a.length,b.length)>=8?2:1));
// Share of target words the response names, counted in their original order.
function coverage(response,target) {
 if(!target.length)return {score:0,used:0};
 const used=new Set(),positions=[];
 for(const word of target){
  const at=response.findIndex((r,i)=>!used.has(i)&&sameWord(r,word));
  if(at>=0){used.add(at);positions.push(at);}
 }
 const best=positions.map(()=>1);
 for(let i=0;i<positions.length;i++)for(let j=0;j<i;j++)if(positions[j]<positions[i])best[i]=Math.max(best[i],best[j]+1);
 return {score:Math.max(0,...best)/target.length,used:used.size};
}
const similarity = (a,b) => {const x=a.join(''),y=b.join('');return x&&y?1-distance(x,y)/Math.max(x.length,y.length):0;};
const required = n => n<=1?1:n<=3?Math.ceil(n*.6):Math.ceil(n*.5);
function matchesAnswer(response,answer,distractors) {
 const target=tokens(answer);
 if(!target.length)return false;
 const numbers=target.filter(isNumber),said=response.filter(isNumber);
 if(numbers.length&&(numbers.some(n=>!said.includes(n))||said.some(n=>!numbers.includes(n))))return false;
 const other=distractors.map(tokens);
 // Key words appear only in the correct choice ("smooth" muscle, "10" mL, "Fleming").
 const key=target.filter(w=>(isNumber(w)||w.length>=3)&&!other.some(d=>d.some(x=>sameWord(x,w))));
 const {score,used}=coverage(response,target);
 const keyHit=coverage(response,key).score;
 const keyScore=keyHit===1||(target.length<=2&&keyHit>0)?1:0;
 const close=similarity(response,target)>=.85;
 if(!close&&score*target.length<required(target.length)-1e-9&&keyScore<1)return false;
 // Reject answers padded with unrelated words, e.g. listing every organ.
 if(!close&&response.length>2&&used/response.length<.4)return false;
 // Reject hedges and answers that fit a wrong choice at least as well.
 return !other.some(d=>{
  if(!d.length)return false;
  const dKey=d.filter(w=>!target.some(x=>sameWord(x,w)));
  const dScore=coverage(response,d).score;
  return similarity(response,d)===1||(dKey.join('').length>=3&&coverage(response,dKey).score===1)||(dScore>0&&dScore>=score&&keyScore<1)||dScore>score;
 });
}
// Players give the verbal answer (no A/B/C/D). Exact wording is not required:
// close spellings, the distinctive words of the correct choice, or most of its words count.
export const isCorrect = (question, answer) => {
 const plain=normalizeAnswer(answer);
 if(!plain)return false;
 if(question.answers.some(a=>normalizeAnswer(a)===plain))return true;
 const response=tokens(answer);
 return response.length>0&&question.answers.some(a=>matchesAnswer(response,a,question.distractors||[]));
};
