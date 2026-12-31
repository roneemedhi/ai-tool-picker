export const CONFIG={
 "name": "AI Tool Picker",
 "repo": "ai-tool-picker",
 "tag": "Pick the right AI tool for the job, budget and privacy",
 "live": "https://aitoolpicker.productbyronee.me/",
 "fields": [
  {
   "k": "job",
   "l": "Job to do",
   "t": "select",
   "mn": 0,
   "mx": 100,
   "st": 1,
   "d": "coding",
   "u": "",
   "o": [
    "coding",
    "writing",
    "design",
    "research",
    "support",
    "video"
   ]
  },
  {
   "k": "budget",
   "l": "Monthly budget USD",
   "t": "number",
   "mn": 0,
   "mx": 500,
   "st": 5,
   "d": 50,
   "u": "",
   "o": []
  },
  {
   "k": "privacy",
   "l": "Privacy strictness",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 65,
   "u": 50,
   "o": []
  },
  {
   "k": "team",
   "l": "Team size",
   "t": "number",
   "mn": 1,
   "mx": 100,
   "st": 1,
   "d": 5,
   "u": "",
   "o": []
  },
  {
   "k": "speed",
   "l": "Speed priority",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 60,
   "u": 50,
   "o": []
  },
  {
   "k": "quality",
   "l": "Quality priority",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 80,
   "u": 50,
   "o": []
  }
 ],
 "defaults": {
  "job": "coding",
  "budget": 50,
  "privacy": 65,
  "team": 5,
  "speed": 60,
  "quality": 80
 },
 "chips": [
  "AI tools",
  "total cost of ownership",
  "data residency",
  "vendor due diligence",
  "workflow",
  "unit economics"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) { return clamp(value, min, max); }
// Every field is limited to its stated range, itself inside 0 to 1,000,000,
// and the limit is reported in notes instead of silently changing a score.
export function sanitizeValues(input) {
  const src = input && typeof input === "object" ? input : {};
  const values = {}, notes = [];
  for (const f of CONFIG.fields) {
    if (f.t === "select") { values[f.k] = f.o.includes(src[f.k]) ? src[f.k] : f.d; continue; }
    const raw = Number(src[f.k]);
    const used = Number.isFinite(raw) ? clamp(raw, Math.max(0, f.mn), Math.min(MAX_INPUT, f.mx)) : f.d;
    values[f.k] = used;
    if (!Number.isFinite(raw) || raw !== used)
      notes.push(`${f.l} was limited to ${used} (allowed ${f.mn} to ${Math.min(MAX_INPUT, f.mx)} in this planner).`);
  }
  return { values, notes };
}
function computeRaw(v){
const cats={coding:['Code agent','IDE copilot','Code review AI'],writing:['Writing assistant','Research writer','Editor AI'],design:['UI generator','Image studio','Brand kit AI'],research:['Deep research','RAG search','Citation checker'],support:['Support copilot','Ticket triage','Voice agent'],video:['Video generator','Avatar studio','Caption AI']}[v.job];
const score=Math.round(clamp(45+v.quality*.3+v.speed*.15+(v.budget>=30?10:0)-Math.max(0,v.privacy-85)*.4,5,98));
const rows=cats.map((c,i)=>[c,['Best quality','Best value','Fastest'][i],v.privacy>75?'Check data policy':'Standard terms',i===0?'Trial first':'Compare']);
const recs=['Trial top pick on real work for one week, measure time saved.','Check data retention, training use and export before team rollout.','One winner per category beats five overlapping subscriptions.'];
return {score,verdict:'Shortlist confidence '+score+'/100',kpis:[['Category',v.job],['Budget','$'+v.budget+'/mo'],['Privacy',v.privacy+'/100']],series:cats.map((c,i)=>[c,92-i*14]),rows,recs}
}

export function compute(input) {
  const { values, notes } = sanitizeValues(input);
  const r = computeRaw(values);
  return { ...r, values, notes, score: clampNumber(r.score, 0, 100) };
}
