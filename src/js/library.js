/* Reads the content files into chapters and formulas, and draws formulas. */
/* Raise CONTENT.version with every correction. Set reviewed to true only after teacher approval. */
const CONTENT={version:'2026.12.25.10',reviewed:false};
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CH=[];
const SUBJ={P:'Physics',C:'Chemistry',M:'Maths',B:'Biology',A:'Accountancy',E:'Economics',S:'Computer Science'};
for(const sub in SUBJ)for(const l of(window.SHEETS?.[sub]||'').trim().split('\n')){
  if(!l)continue;
  if(l[0]==='#'){const[c,b,n,t]=l.slice(1).split('|').map(s=>s.trim());CH.push({sub,c,b,n,t,id:({P:'',C:'chem-',M:'maths-',B:'bio-',A:'acc-',E:'eco-',S:'cs-'}[sub]+`c${c}${b}${n}`).toLowerCase(),f:[]})}
  else{const[name,tex,note='',own='']=l.split(';;').map(s=>s.trim()),ch=CH[CH.length-1],x=note[0]==='*';ch.f.push({ch,code:`${{P:'PHY',C:'CHE',M:'MAT',B:'BIO',A:'ACC',E:'ECO',S:'CSC'}[sub]}${ch.c}-${ch.b}${ch.n.padStart(2,'0')}-${String(ch.f.length+1).padStart(2,'0')}`,name,tex,x,note:x?note.slice(1).trim():note,own,say:'',id:ch.id+':'+name})}
}
const sb=s=>esc(s).replace(/([A-Za-z₂])_([A-Za-z])/g,'$1<sub>$2</sub>').replace(/t₂g/g,'t<sub>2g</sub>').replace(/pK([ab])/g,'pK<sub>$1</sub>');
/* A formula starting with ~ is words, shown as wrapping text */
const math=t=>{const w=t.replace('\\displaystyle ','');if(w[0]==='~')return'<span class="txt">'+esc(w.slice(1))+'</span>';try{return katex.renderToString(t,{displayMode:false,throwOnError:false}).replace('class="katex"','class="katex" style="white-space:nowrap"')}catch(e){return'<code>'+esc(t)+'</code>'}};
for(const c of CH)for(const f of c.f){f.say=f.own||speak(f.tex,c.sub);f.aloud=note(f.name,c.sub)+'. '+f.say+'. '+note(f.note,c.sub);f.find=(f.name+' '+f.note+' '+c.t+' '+SUBJ[c.sub]+(c.sub==='C'?' '+f.tex.replace(/\\ce|[\\{}_^]/g,''):'')).toLowerCase()}
const plain=t=>t.replace(/\u0001/g,''),voice=t=>t.replace(/a\u0001/g,'A').replace(/\u0001/g,'');
const ICON='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q2 3 0 6M18.5 6.5q4 5.5 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const byId=new Map(CH.flatMap(c=>c.f.map(f=>[f.id,f])));
const show=(c)=>'\\displaystyle '+c;
/* Too wide for the screen: break at commas or the arrow first, then shrink a little */
function lines(t){
  if(t.includes('\\begin'))return[t];
  const c=t.match(/^\\ce\{([^{}]*?) (->|<=>)([^{}]*)\}$/);if(c&&!c[3].includes('->'))return[`\\ce{${c[1]}}`,`\\ce{${c[2]}${c[3]}}`];
  if(/,\\quad|\\quad\\text/.test(t))return t.split(/,\\quad|\\quad(?=\\text)/);
  const e=t.split(/(?=(?:=|\\to|>|<)(?![^{]*\}))/);if(e.length>5){const g=[];for(let i=0;i<e.length;i+=5)g.push(e.slice(i,i+5).join(''));return g}return e.length>1?[e[0]+e[1],...e.slice(2)]:[t];
}
function fit(root){
  const over=()=>[...root.querySelectorAll('.m:not([hidden])')].filter(e=>e.scrollWidth>e.clientWidth+1);
  for(const e of over()){if(e.classList.contains('br'))continue;const L=lines(byId.get(e.closest('[data-f]').dataset.f).tex);if(L.length>1){e.classList.add('br');e.innerHTML=L.map(t=>'<div>'+math(show(t))+'</div>').join('')}}
  over().map(e=>[e,e.clientWidth/e.scrollWidth]).forEach(([e,r])=>e.style.fontSize=Math.max(11,Math.floor(parseFloat(getComputedStyle(e).fontSize)*r*10)/10-.2)+'px');
}

/* Worked examples, by formula id */
const EX=new Map();{let ch='';for(const l of(window.EXAMPLES||'').trim().split('\n')){if(!l)continue;if(l[0]==='#'){ch=l.slice(1).trim();continue}const[name,q,steps,ans,check]=l.split(';;').map(s=>s.trim());EX.set(ch+':'+name,{q,steps:steps.split(' | '),ans,check})}}
/* Situation notes for the examples: what is going on, and why the formula fits */
{let ch='';for(const l of(window.EXPLAIN||'').trim().split('\n')){if(!l)continue;if(l[0]==='#'){ch=l.slice(1).trim();continue}const[name,pic,why]=l.split(';;').map(s=>s.trim()),e=EX.get(ch+':'+name);if(e)Object.assign(e,{pic,why})}}
const drawn=new Map();
const formula=f=>{if(!drawn.has(f.id))drawn.set(f.id,math(show(f.tex)));return drawn.get(f.id)};
/* The chapters for one subject, class and board */
const chaptersOf=(s=S)=>CH.filter(c=>c.sub===s.sub&&c.c===s.c&&(c.b==='B'||c.b===s.b));
const where=c=>`Class ${c.c} ${SUBJ[c.sub]}${c.b==='C'?', CBSE':c.b==='K'?', Kerala':''}`;
/* NCERT chapter PDF. Books in two parts: [code, last chapter of part 1] */
const NCERT={'P10':['jesc1'],'C10':['jesc1'],'M10':['jemh1'],'B10':['jesc1'],'P11':['keph',7],'P12':['leph',8],'C11':['kech',6],'C12':['lech',5],'M11':['kemh1'],'M12':['lemh',6]};
function textbook(c){const[code,cut]=NCERT[c.sub+c.c],part=cut?(+c.n>cut?2:1):'',n=cut&&part===2?c.n-cut:+c.n;return`https://ncert.nic.in/textbook/pdf/${code}${part}${String(n).padStart(2,'0')}.pdf`}
/* Searches instead of fixed pages or videos, so a link cannot go dead */
function links(f){const c=f.ch,q=`${f.name} ${c.t} class ${c.c} ${SUBJ[c.sub]}${c.b==='K'?' Kerala SCERT':''}`,u=encodeURIComponent,yt=s=>'https://www.youtube.com/results?search_query='+u(s);
  return[['Videos on YouTube',yt(q+' explained')],['Videos in Malayalam',yt(q+' Malayalam')],['Web pages',`https://www.google.com/search?q=${u(q+' formula explained')}`],
  c.b==='K'?['Samagra, Kerala school portal','https://samagra.kite.kerala.gov.in/']:NCERT[c.sub+c.c]?['NCERT textbook chapter',textbook(c)]:['NCERT textbooks','https://ncert.nic.in/textbook.php']]}

/* Key points by chapter id, common mistakes by formula id */
const KEYS=new Map(),MIS=new Map();{let ch='';for(const l of(window.NOTES||'').trim().split('\n')){if(!l)continue;if(l[0]==='#')ch=l.slice(1).trim();else if(l[0]==='!')KEYS.set(ch,[...(KEYS.get(ch)||[]),l.slice(1).trim()]);else{const[n,m]=l.split(';;').map(s=>s.trim());MIS.set(ch+':'+n,m)}}}
