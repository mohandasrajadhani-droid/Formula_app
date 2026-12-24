// Tests content and quiz rules. Run: npm test
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../',katex=require('katex');require('katex/contrib/mhchem');
const c={katex,console,document:{addEventListener(){},getElementById(){},querySelectorAll:()=>[]},setTimeout:()=>1,clearTimeout(){},localStorage:{setItem(){},getItem(){}},indexedDB:{}};c.window=c;vm.createContext(c);
let code='';for(const f of['content/physics','content/chemistry','content/maths','js/speech','js/constants','js/library','js/store','js/learn'])code+=fs.readFileSync(R+'src/'+f+'.js','utf8')+'\n';
vm.runInContext(code+';Object.assign(globalThis,{CH,S,chaptersOf,askable,question,makeQuiz,grade,revisionList,isDue,dayNo,plain,byId,clash,CARDS,GAP,cardOf,streak,bare})',c);
let bad=0;const err=(...a)=>{bad++;console.log('PROBLEM',...a)};
const codes=new Set;
for(const ch of c.CH)for(const f of ch.f){if(codes.has(f.code))err('same ID',f.code);codes.add(f.code);try{katex.renderToString(f.tex,{strict:false})}catch(e){err('formula',f.code,e.message)}if(!f.say||/\?[a-z]|undefined/.test(f.say))err('words',f.code,f.say)}
for(const sub of'PCM')for(const cl of['10','11','12'])for(const b of cl==='10'?['C','K']:['C']){
  const pool=c.chaptersOf({sub,c:cl,b}).flatMap(x=>x.f);let q=0;
  for(const f of pool.filter(c.askable))for(const t of['name','formula'])for(let i=0;i<5;i++){const x=c.question(f,pool,t);if(!x){err('no question',f.code);break}q++;
    if(x.options.length!==4||new Set(x.options.map(o=>o.id)).size!==4||!x.options.includes(f)||new Set(x.options.map(o=>c.bare(o.tex))).size!==4||new Set(x.options.map(o=>o.name)).size!==4)err('options',f.code)}
  console.log(sub,cl,b,pool.length,'formulas,',pool.filter(c.askable).length,'in quizzes')}
{const f=c.CH[0].f[0],g=c.CH[0].f[1];c.grade(f,'knew');let k=c.cardOf(f);if(k.box!==1||k.due!==c.dayNo()+1)err('first recall');c.grade(f,'knew');if(k.box!==1)err('early repeat must not promote');k.due=c.dayNo();c.grade(f,'knew');if(k.box!==2||k.due!==c.dayNo()+3)err('second recall');c.grade(f,'wrong');if(k.box||!c.isDue(f))err('mistake');c.grade(g,'unsure');if(c.isDue(g))err('unsure');if(c.streak()!==1)err('streak');const l=c.revisionList(c.CH[0].f);if(l[0]!==f||l.includes(g))err('list')}
console.log(codes.size,'formulas checked;',bad?bad+' problems':'all good');process.exit(bad?1:0);
