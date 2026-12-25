// Tests content and quiz rules. Run: npm test
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../',katex=require('katex');require('katex/contrib/mhchem');
const c={katex,console,document:{addEventListener(){},getElementById(){},querySelectorAll:()=>[]},setTimeout:()=>1,clearTimeout(){},localStorage:{setItem(){},getItem(){}},indexedDB:{}};c.window=c;vm.createContext(c);
let code='';for(const f of['content/physics','content/chemistry','content/maths','content/biology','content/accountancy','content/economics','content/computer','content/examples','content/explain','content/notes','content/exam','js/speech','js/constants','js/library','js/store','js/learn'])code+=fs.readFileSync(R+'src/'+f+'.js','utf8')+'\n';
vm.runInContext(code+';Object.assign(globalThis,{CH,S,chaptersOf,askable,question,makeQuiz,grade,revisionList,isDue,level,DAYS,EX,EXAM:window.EXAM,KEYS,MIS,links,dayNo,plain,byId,clash,CARDS,GAP,cardOf,streak,bare})',c);
let bad=0;const err=(...a)=>{bad++;console.log('PROBLEM',...a)};
const codes=new Set;
for(const ch of c.CH)for(const f of ch.f){if(codes.has(f.code))err('same ID',f.code);codes.add(f.code);try{if(f.tex[0]!=='~')katex.renderToString(f.tex,{strict:false})}catch(e){err('formula',f.code,e.message)}if(!f.say||/\?[a-z]|undefined/.test(f.say))err('words',f.code,f.say)}
for(const[k,p]of Object.entries(c.EXAM)){if(!c.CH.some(x=>x.id===k))err('exam pack without a chapter',k);for(const[q,o]of p.mcq)if(new Set(o.split('|')).size!==4)err('choices',q);for(const[m,j]of p.test)if(!p.qa[m]?.[j])err('test question missing',m,j)}
for(const k of c.MIS.keys())if(!c.byId.has(k))err('mistake note without a formula',k);
for(const k of c.KEYS.keys())if(!c.CH.some(x=>x.id===k))err('key points without a chapter',k);
for(const ch of c.CH.filter(x=>x.c==='10'&&x.sub!=='S'))for(const f of ch.f)if(!c.MIS.has(f.id))console.log('no mistake note',f.id);
console.log(c.KEYS.size+' chapters with key points; '+c.MIS.size+' mistake notes');
for(const sub of'PCMBAES')for(const cl of['10','11','12'])for(const b of cl==='10'?['C','K']:['C']){
  const pool=c.chaptersOf({sub,c:cl,b}).flatMap(x=>x.f);let q=0;if(!pool.length)continue;
  for(const f of pool.filter(c.askable))for(const t of['name','formula'])for(let i=0;i<5;i++){const x=c.question(f,pool,t);if(!x){err('no question',f.code);break}q++;
    if(x.options.length!==4||new Set(x.options.map(o=>o.id)).size!==4||!x.options.includes(f)||new Set(x.options.map(o=>c.bare(o.tex))).size!==4||new Set(x.options.map(o=>o.name)).size!==4)err('options',f.code)}
  console.log(sub,cl,b,pool.length,'formulas,',pool.filter(c.askable).length,'in quizzes')}
{const f=c.CH[0].f[0],g=c.CH[0].f[1];c.grade(f,'knew');let k=c.cardOf(f);if(k.box!==1||k.due!==c.dayNo()+1)err('first recall');c.grade(f,'knew');if(k.box!==1)err('early repeat must not promote');k.due=c.dayNo();c.grade(f,'knew');if(k.box!==2||k.due!==c.dayNo()+3)err('second recall');c.grade(f,'wrong');if(k.box||!c.isDue(f))err('mistake');c.grade(g,'unsure');if(c.isDue(g))err('unsure');if(c.streak()!==1)err('streak');const l=c.revisionList(c.CH[0].f);if(l[0]!==f||l.includes(g))err('list')}
{const f=c.CH[1].f[0],k=()=>c.cardOf(f),t=c.dayNo();if(c.level(f)!==0)err('level new');c.grade(f,'knew');if(c.level(f)!==1)err('level learning');k().box=2;if(c.level(f)!==2)err('level familiar');k().box=4;if(c.level(f)!==3)err('level mastered');c.grade(f,'wrong');if(c.level(f)!==1)err('level drops');
 const D=c.DAYS;for(const x in D)delete D[x];const on=(...d)=>{for(const x in D)delete D[x];for(const i of d)D[t-i]={n:1,ok:1}};
 on(0,1,2);if(c.streak()!==3)err('streak plain');on(0,2,3);if(c.streak()!==3)err('one rest day forgiven',c.streak());on(0,3,4);if(c.streak()!==1)err('two missed days end it');on(0,2,4,5);if(c.streak()!==2)err('second rest in a week ends it',c.streak());on(1,2);if(c.streak()!==2)err('today not yet done');on(2,3);if(c.streak()!==2)err('yesterday rested');on(0,2,3,4,5,6,7,8,10);if(c.streak()!==9)err('rest days 8 apart',c.streak())}
{const near=(a,b,t)=>Math.abs(a-b)<=(t??1e-9*Math.max(1,Math.abs(b)));let n=0,calc=0;
 for(const[id,e]of c.EX){n++;if(!c.byId.has(id))err('example for unknown formula',id);if(!e.q||!e.ans||!e.steps[0]||e.check===undefined)err('example incomplete',id);if(!e.pic||!e.why)err('example has no situation note',id);
  if(e.check!=='-'){calc++;let ok=false;try{ok=new Function('near','return('+e.check+')')(near)}catch(x){}if(ok!==true)err('example arithmetic',id,e.check)}}
 for(const f of c.byId.values()){const l=c.links(f);if(l.length!==4||l.some(x=>!/^https:\/\/\S+$/.test(x[1])||/undefined|NaN/.test(x[1])))err('bad links',f.id)}
 console.log(n,'worked examples;',calc,'with arithmetic checked')}
console.log(codes.size,'formulas checked;',bad?bad+' problems':'all good');process.exit(bad?1:0);
