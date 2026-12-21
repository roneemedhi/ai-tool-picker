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
export function clamp(x,lo,hi){return Math.min(hi,Math.max(lo,x))}
export function compute(v){
const cats={coding:['Code agent','IDE copilot','Code review AI'],writing:['Writing assistant','Research writer','Editor AI'],design:['UI generator','Image studio','Brand kit AI'],research:['Deep research','RAG search','Citation checker'],support:['Support copilot','Ticket triage','Voice agent'],video:['Video generator','Avatar studio','Caption AI']}[v.job];
const score=Math.round(clamp(45+v.quality*.3+v.speed*.15+(v.budget>=30?10:0)-Math.max(0,v.privacy-85)*.4,5,98));
const rows=cats.map((c,i)=>[c,['Best quality','Best value','Fastest'][i],v.privacy>75?'Check data policy':'Standard terms',i===0?'Trial first':'Compare']);
const recs=['Trial top pick on real work for one week, measure time saved.','Check data retention, training use and export before team rollout.','One winner per category beats five overlapping subscriptions.'];
return {score,verdict:'Shortlist confidence '+score+'/100',kpis:[['Category',v.job],['Budget','$'+v.budget+'/mo'],['Privacy',v.privacy+'/100']],series:cats.map((c,i)=>[c,92-i*14]),rows,recs}
}
