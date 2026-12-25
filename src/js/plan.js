/* Study plan up to the exam date, study time, and the rings on the Progress screen. */
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return d};
const planSubs=()=>Object.keys(SUBJ).filter(sub=>chaptersOf({...S,sub}).length);
const chosen=()=>planSubs().filter(k=>!S.skip.includes(k));
const planPool=()=>chosen().flatMap(sub=>chaptersOf({...S,sub}).flatMap(c=>c.f));
const daysLeft=()=>{if(!S.exam)return 0;const[y,m,d]=S.exam.split('-').map(Number);return dayNo(new Date(y,m-1,d,12))-dayNo()};
/* Unseen formulas, one subject after another in turn, each in chapter order */
function unseen(){
  const q=chosen().map(sub=>chaptersOf({...S,sub}).flatMap(c=>c.f).filter(f=>!cardOf(f))),out=[];
  for(let i=0;q.some(a=>i<a.length);i++)for(const a of q)if(a[i])out.push(a[i]);
  return out;
}
/* The last fifth of the time, at most three weeks, is kept for revision */
function pace(){const left=daysLeft(),rest=Math.min(21,Math.floor(left*.2)),learn=Math.max(1,left-rest);return{left,learn}}
/* Today's new formulas are fixed once a day, so the list does not move while it is being done */
function todayNew(){
  const key=[dayNo(),S.exam,S.c,S.b,chosen().join('')].join('|');
  if(S.plan.key!==key){const u=unseen(),p=pace();S.plan={key,ids:u.slice(0,Math.min(30,Math.ceil(u.length/p.learn))).map(f=>f.id)};save()}
  return S.plan.ids.map(id=>byId.get(id)).filter(Boolean);
}
const byChapter=fs=>{const m=new Map;for(const f of fs)m.set(f.ch,(m.get(f.ch)||0)+1);return[...m].map(([c,n])=>`<li><strong>${SUBJ[c.sub]}: ${esc(c.t)}</strong><small>${plural(n,'new formula')}</small></li>`).join('')};
let picked=0;
function planScreen(){
  $('exam').value=S.exam;$('exam').min=iso(addDays(1));
  $('psubs').innerHTML=planSubs().map(k=>`<button data-ps="${k}" aria-pressed="${!S.skip.includes(k)}">${SUBJ[k]}</button>`).join('');
  const left=daysLeft(),ready=left>0&&chosen().length;
  $('pbody').hidden=!ready;
  $('pmsg').textContent=!chosen().length?'Choose at least one subject.':!S.exam?'Choose your exam date to make a plan.':left<=0?'That date has arrived. Choose the next exam date.':'';
  $('pleft').textContent=left>0?`${plural(left,'day')} to your exam`:'Study plan';
  if(!ready)return;
  const fresh=todayNew(),todo=fresh.filter(f=>!cardOf(f)),p=pace(),u=unseen().filter(f=>!S.plan.ids.includes(f.id)),rate=Math.min(30,Math.ceil((u.length+todo.length)/p.learn));
  const span=Math.min(14,left+1);picked=Math.min(picked,span-1);
  $('strip').innerHTML=[...Array(span)].map((_,i)=>{const d=addDays(i);return`<button data-day="${i}" aria-pressed="${i===picked}"><small>${d.toLocaleDateString('en-IN',{weekday:'short'})}</small><strong>${d.getDate()}</strong></button>`}).join('');
  const all=planPool(),due=all.filter(f=>{const c=cardOf(f);return c&&(picked?c.due===dayNo()+picked:c.due<=dayNo())}).length;
  const list=picked?u.slice((picked-1)*rate,picked*rate):todo;
  let h=`<h2>${picked?addDays(picked).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'}):'Today'}</h2>`;
  if(picked===left)h+='<p>Exam day. All the best.</p>';
  else{
    h+=`<div class="task"><div><strong>Revise</strong><small>${due?plural(due,'formula')+' due':picked?'Nothing booked yet':'Nothing due'}</small></div>${!picked&&due?'<button class="go" data-go="due">Start</button>':''}</div>`;
    h+=`<div class="task"><div><strong>Learn</strong><small>${list.length?plural(list.length,'new formula'):!picked&&fresh.length?'Done for today ✓':u.length?'Revision only':'Everything has been seen'}</small></div>${!picked&&list.length?'<button class="go" data-go="new">Start</button>':''}</div>`;
    h+=`<ul class="plist">${byChapter(list)}</ul>`;
    if(picked)h+='<small>A forecast. It changes with what you complete, and revision grows as you learn.</small>';
  }
  $('pday').innerHTML=h;
  $('pnote').textContent=rate>=30&&(u.length+todo.length)/p.learn>30?'There are more than 30 new formulas a day to cover. Choose fewer subjects, or expect some to be left.':`About ${plural(rate,'new formula')} a day, keeping the last days for revision.`;
}
function planStart(kind){
  const fs=kind==='due'?planPool().filter(isDue).slice(0,30):todayNew().filter(f=>!cardOf(f));if(!fs.length)return;
  const qs=[];if(kind==='due')qs.push(...fs.map(f=>({f})));else for(let i=0;i<fs.length;i+=3){const g=fs.slice(i,i+3);qs.push(...g.map(f=>({f,intro:true})),...shuffle(g).map(f=>({f})))}
  openSession({mode:'cards',name:'Study plan',qs,i:0,ok:0,bad:[],again:new Set});
}
/* ---- Dashboard ---- */
const ring=(part,big,label)=>`<figure><svg viewBox="0 0 100 100" role="img" aria-label="${label}: ${big}"><circle class="rt" cx="50" cy="50" r="42"/><circle class="ra" cx="50" cy="50" r="42" transform="rotate(-90 50 50)" style="stroke-dashoffset:${263.9*(1-Math.min(1,part))}"/><text x="50" y="58">${big}</text></svg><figcaption>${label}</figcaption></figure>`;
const mins=day=>Math.round((S.time[day]||0)/60);
function dashboard(){
  const d=doneToday(),all=planPool(),seen=all.filter(cardOf).length,t=dayNo();
  $('rings').innerHTML=ring(d/S.goal,Math.round(Math.min(1,d/S.goal)*100)+'%','Today’s goal')+ring(all.length?seen/all.length:0,(all.length?Math.floor(seen/all.length*100):0)+'%','Syllabus seen')+ring(mins(t)/30,mins(t)+'m','Studied today');
  const week=[...Array(7)].map((_,i)=>mins(t-6+i)),top=Math.max(10,...week);
  $('mins').innerHTML=week.map((m,i)=>`<div><span>${m||''}</span><i style="height:${m/top*100}%"></i><small>${addDays(i-6).toLocaleDateString('en-IN',{weekday:'short'})}</small></div>`).join('');
}
/* Time counts only while practising or reading formulas, and only if the screen was touched lately */
let touched=Date.now();
['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>touched=Date.now(),{capture:true,passive:true}));
setInterval(()=>{
  if(document.hidden||Date.now()-touched>90000||!(ses||view==='formulas'))return;
  const t=dayNo(),m={[t]:(S.time[t]||0)+15};for(const k in S.time)if(+k>t-60&&+k!==t)m[k]=S.time[k];S.time=m;save();
},15000);
function wirePlan(){
  $('exam').onchange=e=>{S.exam=e.target.value;picked=0;save();planScreen()};
  $('psubs').onclick=e=>{const b=e.target.closest('[data-ps]');if(!b)return;const k=b.dataset.ps;S.skip=S.skip.includes(k)?S.skip.filter(x=>x!==k):[...S.skip,k];save();planScreen()};
  $('strip').onclick=e=>{const b=e.target.closest('[data-day]');if(b){picked=+b.dataset.day;planScreen()}};
  $('pday').onclick=e=>{const b=e.target.closest('[data-go]');if(b)planStart(b.dataset.go)};
}
