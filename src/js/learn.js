/* Spaced revision and quiz questions. No screen code here, so it can be tested alone. */
const GAP=[0,1,3,7,14,30,60]; // days until a formula comes back, by box
const LEVELS=['New','Learning','Familiar','Mastered'];
const dayNo=(d=new Date())=>Math.floor((d-d.getTimezoneOffset()*6e4)/864e5);
const cardOf=f=>CARDS[f.id];
const isDue=f=>{const c=cardOf(f);return !!c&&c.due<=dayNo()};
/* 0 new, 1 learning, 2 familiar (two spaced recalls), 3 mastered (four) */
const level=f=>{const c=cardOf(f);return!c?0:c.box>=4?3:c.box>=2?2:1};
const isKnown=f=>level(f)>=2;
/* how: 'knew', 'unsure', 'forgot' from revision; 'right', 'wrong' from a quiz */
function grade(f,how){
  const t=dayNo(),c=cardOf(f)||{box:0,due:t,right:0,wrong:0},due=c.due<=t,good=how==='knew'||how==='right';
  if(good){c.right++;if(due||!CARDS[f.id]){c.box=Math.min(GAP.length-1,c.box+1);c.due=t+GAP[c.box]}}
  else if(how==='unsure'){c.box=Math.max(1,Math.min(c.box,2));c.due=t+1}
  else{c.wrong++;c.box=0;c.due=t}
  c.at=Date.now();CARDS[f.id]=c;
  const d=DAYS[t]||{n:0,ok:0};d.n++;if(good)d.ok++;DAYS[t]=d;save();
}
/* Days in a row with any practice. One missed day in any 7 is forgiven, never two together. */
function streak(){let t=dayNo(),n=0,rest=Infinity;if(!DAYS[t])t--;
  for(;;t--){if(DAYS[t])n++;else if(DAYS[t-1]&&rest-t>=7)rest=t;else break}
  return n}
const doneToday=()=>DAYS[dayNo()]?.n||0;
const shuffle=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* What to revise now: due formulas, oldest first, then new ones in chapter order */
function revisionList(fs,max=20,fresh=10){
  const due=fs.filter(isDue).sort((a,b)=>cardOf(a).due-cardOf(b).due||cardOf(a).box-cardOf(b).box).slice(0,max);
  return[...due,...fs.filter(f=>!cardOf(f)).slice(0,Math.min(fresh,max-due.length))];
}
/* Two formulas may both answer one question. These rules keep such pairs apart. */
const ALIKE=[
  ['Calcination','Heating limestone','Limestone splits','Roasting'],['Displacement','Overall cell reaction','Thermit reaction','Acid with metal','Reactivity series','Reactivity order','Metal with cold water','Metal with steam','Zinc with a base','Ethanol with sodium'],
  ['Combustion','Burning magnesium','Metal with oxygen','Burning coke in the blast furnace','Contact process, step 1','Hydrogen fuel cell','Slaking of lime'],
  ['Redox example','Reduction with carbon','Reduction of haematite','Making carbon monoxide','Thermit reaction','Displacement'],['Chlor-alkali process','Brine electrolysis','Electrolysis of water'],
  ['Double displacement','Test for sulphate','Neutralisation','Acid with a carbonate','Zinc with a base','Amphoteric oxide with acid','Amphoteric oxide with base','Ethanoic acid with baking soda','Ammonia with hydrogen chloride','Lime water test'],['Making ethanoic acid','Oxidation of ethanol'],['Heating limestone','Heating ferrous sulphate','Heating lead nitrate','Heating baking soda','Light on silver chloride','Electrolysis of water','Thermal cracking'],
  ['Substitution','Nitration of benzene','Friedel–Crafts alkylation'],['Addition of hydrogen','Hydration of an alkene','Markovnikov addition','Anti-Markovnikov addition','Addition','Addition of hydrogen chloride'],
  ['Moles from mass','Mass from moles'],['Tangents from a point','Chords crossing inside','Chords meeting outside','Tangent and secant','Diameter and half chord','Tangent length'],
  ['Heat engine efficiency','Carnot efficiency'],['Resonance','Quality factor'],['Discriminant','Quadratic formula'],['Dehydration of ethanol','Dehydrohalogenation'],['Wurtz reaction','Wurtz–Fittig reaction','Fittig reaction'],
  ['Clemmensen reduction','Wolff–Kishner reduction'],['Permanganate in acid','Oxidation and reduction'],['Electron gain enthalpy','Ionisation enthalpy','Ionic bond'],['Disproportionation','Cannizzaro reaction'],
  ['Snell\'s law','Law of refraction from waves'],['Free fall from rest','Speed of efflux','Third equation'],['Echo distance','Depth by SONAR','Least distance for an echo'],['Speed','Wave speed','Speed of light'],
  ['Triangles','Pythagoras theorem','Slant height'],['Mean','Median of raw data'],['Common difference','Term from the first','nth term','Algebraic form'],['Capacitance','Current','Electric current']
];
const VAGUE=new Set(['Redox example','Useful identity','Stable exceptions','Balancing rule','Law behind balancing','Oxidation and reduction']); // names that fit many formulas
const COMMON=new Set('a an the of in on at by for from to with and or two using its one is'.split(' '));
const wordsOf=n=>n.toLowerCase().replace(/[^a-z0-9 -]/g,' ').split(/\s+/).filter(w=>w.length>2&&!COMMON.has(w)).map(w=>w.replace(/s$/,''));
const bare=t=>t.replace(/\\quad|\\[ ,]|\s|\\text|[{}]/g,'');
const left=t=>bare(t).split(/=|→|->|<=>|\\propto|\\to|\\ge|\\le|<|>|\\approx/)[0];
const right=t=>bare(t).split('=').pop();
const kind=t=>t[0]==='~'?'text':/->|<=>/.test(t)?'reaction':/\\ce/.test(t)?'chem':/\\text\{[^}]{9}/.test(t)?'words':'maths';
const askable=f=>/=|→|->|<=>|\\propto|\\to|\\ge|\\le|<|>|\\approx/.test(f.tex)&&!/\?$/.test(f.name)&&!VAGUE.has(f.name);
function clash(a,b){
  if(a.id===b.id||a.name===b.name||bare(a.tex)===bare(b.tex)||left(a.tex)===left(b.tex)||right(a.tex)===right(b.tex)&&right(a.tex).length>1)return true;
  const w=wordsOf(a.name);if(wordsOf(b.name).some(x=>w.includes(x)))return true;
  return ALIKE.some(g=>g.includes(a.name)&&g.includes(b.name));
}
/* One question: 'name' shows the name and asks for the formula, 'formula' the other way round */
function question(f,pool,type=Math.random()<.5?'name':'formula'){
  const k=kind(f.tex),rank=x=>(kind(x.tex)===k?0:4)+(x.ch===f.ch?0:1.5)+Math.random()*3,picks=[];
  for(const x of pool.filter(x=>askable(x)&&!clash(f,x)).map(x=>[rank(x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])){if(picks.length===3)break;if(!picks.some(p=>p.name===x.name||bare(p.tex)===bare(x.tex)))picks.push(x)}
  return picks.length<3?null:{f,type,options:shuffle([f,...picks])};
}
/* Weak and new formulas come up more often than known ones */
function makeQuiz(fs,pool,n){
  const w=f=>{const c=cardOf(f);return Math.random()*(c?c.wrong>c.right?3:isKnown(f)?1:2:2)};
  const out=[];for(const f of fs.filter(askable).map(f=>[w(f),f]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])){if(out.length===n)break;const q=question(f,pool);if(q)out.push(q)}
  return shuffle(out);
}
