/* Exam pack for a chapter: notes, ray diagrams, questions by marks and a timed test. */
const PACK=window.EXAM||{};
let exId=null,exTab='notes',test=null,exClock=0;
const hi=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<mark>$1</mark>');
const points=t=>`<ul class="pts">${t.split(' | ').map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
/* Thin lens at the middle, focal length one unit. kind 1 convex, -1 concave; d is the object distance in f. */
function rays(kind,d){
  const f=kind,u=-d,v=1/(1/f+1/u),h=.62,hv=h*v/u,W=360,H=230,k=Math.min(52,(W/2-14)/Math.max(d,Math.abs(v),2.2),96/Math.max(h,Math.abs(hv))),X=x=>W/2+x*k,Y=y=>H/2-y*k;
  const ln=(x1,y1,x2,y2,c='ry')=>`<line class="${c}" x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}"/>`;
  const arrow=(x,y,c,t)=>`${ln(x,0,x,y,c)}<circle class="${c}h" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text x="${X(x)}" y="${Y(y)+(y>0?-8:16)}">${t}</text>`;
  const end=W/2/k;
  /* ray 1: parallel to the axis, then through (or away from) the focus; ray 2: straight through O */
  let s=ln(-end,0,end,0,'ax')+`<path class="lens" d="${kind>0?`M${W/2} 14Q${W/2+18} ${H/2} ${W/2} ${H-14}Q${W/2-18} ${H/2} ${W/2} 14`:`M${W/2-12} 14H${W/2+12}Q${W/2-4} ${H/2} ${W/2+12} ${H-14}H${W/2-12}Q${W/2+4} ${H/2} ${W/2-12} 14`}"/>`;
  s+=ln(u,h,0,h)+ln(0,h,end,h-end*h/f)+ln(u,h,end,h*end/u);
  if(v<0)s+=ln(0,h,v,hv,'ry dash')+ln(u,h,v,hv,'ry dash');
  s+=[-2,-1,1,2].map(x=>Math.abs(x)<end?`<circle cx="${X(x)}" cy="${Y(0)}" r="2.5"/><text x="${X(x)}" y="${Y(0)+16}">${Math.abs(x)===2?'2F':'F'}</text>`:'').join('')+`<text x="${W/2+9}" y="${H/2+16}">O</text>`;
  s+=arrow(u,h,'ob','Object')+arrow(v,hv,'im','Image');
  return`<svg class="rays" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ray diagram">${s}</svg>`;
}
const testMarks=p=>p.mcq.length+p.test.reduce((a,[m])=>a+m,0);
function startTest(){
  const p=PACK[exId];test={id:exId,end:Date.now()+30*60e3,done:false,own:{},
    qs:p.mcq.map(([q,o])=>{const list=o.split('|');return{q,right:list[0],opts:shuffle(list)}}),ans:{}};
  examScreen();scrollTo(0,0);
}
const score=()=>test.qs.filter((x,i)=>test.ans[i]===x.right).length+Object.values(test.own).reduce((a,b)=>a+b,0);
function finishTest(){if(!test||test.done)return;test.done=true;saveScore();if(view==='exam'){examScreen();scrollTo(0,0)}}
function saveScore(){const t=testMarks(PACK[test.id]),n=score(),old=S.exams[test.id];if(!old||n>old.best)S.exams={...S.exams,[test.id]:{best:n,of:t}};save()}
function tick(){
  if(!test||test.done)return clearInterval(exClock);
  const left=Math.max(0,Math.round((test.end-Date.now())/1000));
  if($('clock'))$('clock').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
  if(!left){finishTest();toast('Time is up.')}
}
function testHtml(p){
  const best=S.exams[exId];
  if(!test||test.id!==exId)return`<h2>Chapter test</h2><p>${testMarks(p)} marks in 30 minutes: ${p.mcq.length} choice questions, then ${p.test.length} written ones. Write those on paper, then mark them against the answers.</p>${best?`<p class="soft">Best score: ${best.best} of ${best.of}</p>`:''}<button class="go" data-ex="start">Start test</button>`;
  const d=test.done;
  let h=d?`<p class="res" id="total">${score()} of ${testMarks(p)} marks</p><p class="soft">Give yourself marks for the written answers below. The total updates.</p>`:'<div class="clock" role="timer"><span>Time left</span><strong id="clock"></strong></div>';
  h+=test.qs.map((x,i)=>`<fieldset><legend>${i+1}. ${esc(x.q)} <small>1 mark</small></legend>${x.opts.map(o=>`<label class="${d&&o===x.right?'yes':d&&test.ans[i]===o?'no':''}"><input type="radio" name="m${i}" data-q="${i}" value="${esc(o)}"${test.ans[i]===o?' checked':''}${d?' disabled':''}>${esc(o)}</label>`).join('')}</fieldset>`).join('');
  h+=p.test.map(([m,j],i)=>{const[q,a]=p.qa[m][j];return`<fieldset><legend>${test.qs.length+i+1}. ${esc(q)} <small>${m} marks</small></legend>${d?`${points(a)}<label class="own">My marks <select data-own="${i}">${[...Array(m+1)].map((_,n)=>`<option${test.own[i]===n?' selected':''}>${n}</option>`).join('')}</select></label>`:'<p class="soft">Write your answer on paper.</p>'}</fieldset>`}).join('');
  return h+(d?'<button class="go" data-ex="start">Take it again</button>':'<button class="go" data-ex="finish">Finish and check</button>');
}
function examScreen(){
  const p=PACK[exId],c=CH.find(x=>x.id===exId);if(!p||!c)return go('home');
  $('extitle').textContent=c.t;$('exsub').textContent=`${where(c)} · Chapter ${c.n}`;
  all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===exTab));
  let h='';
  if(exTab==='notes')h=p.notes.map(([t,l])=>`<h2>${esc(t)}</h2><ul class="pts">${l.map(x=>`<li>${hi(x)}</li>`).join('')}</ul>`).join('')+`<h2>Watch out</h2><ul class="pts">${c.f.filter(f=>MIS.has(f.id)).map(f=>`<li><strong>${esc(f.name)}:</strong> ${esc(MIS.get(f.id))}</li>`).join('')}</ul>`;
  if(exTab==='diagrams')h='<p class="soft">Solid lines are rays. Dashed lines show where rays seem to come from.</p>'+p.diagrams.map(([t,k,d,say])=>`<figure><h3>${esc(t)}</h3>${rays(k,d)}<figcaption>${esc(say)}</figcaption></figure>`).join('');
  if(exTab==='qa')h=Object.entries(p.qa).map(([m,l])=>`<h2>${m} mark${m>1?'s':''}</h2>${l.map(([q,a])=>`<details class="ex"><summary>${esc(q)}</summary>${points(a)}</details>`).join('')}`).join('');
  if(exTab==='test')h=testHtml(p);
  $('exbody').innerHTML=h;clearInterval(exClock);if(test&&!test.done){tick();exClock=setInterval(tick,1000)}
}
function openExam(id){if(exId!==id)exTab='notes';exId=id;go('exam')}
function wireExam(){
  $('exback').onclick=()=>go('home');
  $('extabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){exTab=b.dataset.tab;examScreen()}};
  $('exbody').onclick=e=>{const b=e.target.closest('[data-ex]');if(b)b.dataset.ex==='start'?startTest():finishTest()};
  $('exbody').onchange=e=>{const t=e.target;if(t.dataset.q!==undefined)test.ans[t.dataset.q]=t.value;if(t.dataset.own!==undefined){test.own[t.dataset.own]=+t.value;saveScore();$('total').textContent=`${score()} of ${testMarks(PACK[exId])} marks`}};
}
