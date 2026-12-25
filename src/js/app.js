/* Screens: home, formulas, quiz, progress, and a session (revision or quiz) over them. */
const VIEWS=['home','formulas','quiz','plan','progress','exam'];
let view='home',stale=true,ses=null;
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const pool=()=>chaptersOf().flatMap(c=>c.f);
const toast=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').hidden=true,3500)};
async function copy(t,ok){try{await navigator.clipboard.writeText(t);toast(ok);return true}catch(e){const a=$('clip');a.hidden=false;a.value=t;a.select();let done=false;try{done=document.execCommand('copy')}catch(x){}a.hidden=true;toast(done?ok:'Copying is blocked here.');return done}}

function go(v,push=true){
  if(!VIEWS.includes(v))v='home';if(ses)closeSession(false);
  view=v;if(push&&location.hash!=='#'+v)location.hash=v;
  for(const x of VIEWS){$('v-'+x).hidden=x!==v}
  all('#tabs [data-v]').forEach(b=>b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  $('picker').hidden=v==='progress'||v==='home'||v==='plan'||v==='exam';render();scrollTo(0,0);
}
function render(){
  if(!chaptersOf().length)S.sub='P';
  all('[data-sub]').forEach(b=>b.hidden=!chaptersOf({...S,sub:b.dataset.sub}).length);
  document.documentElement.dataset.s=S.sub;
  all('[data-sub]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sub===S.sub));all('[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===S.c));all('[data-b]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===S.b));
  $('boards').hidden=S.c!=='10';all('[data-goal]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.goal===S.goal));
  $('who').innerHTML=`Class ${S.c}${S.c==='10'?(S.b==='C'?' · CBSE':' · Kerala State'):''}<span>Change</span>`;
  if(view==='home')home();if(view==='formulas'&&stale)draw();if(view==='quiz')quizHome();if(view==='exam')examScreen();if(view==='plan')planScreen();if(view==='progress')progress();
}
function pick(){S.scope='';S.q=$('q').value='';stale=true;halt();save();render();if(view==='home')diagram()}

/* ---- Home ---- */
const mastery=fs=>{const l=fs.map(level);return{n:fs.length,seen:l.filter(x=>x>0).length,fam:l.filter(x=>x>1).length,mas:l.filter(x=>x>2).length}};
const meter=m=>`<span class="meter" role="img" aria-label="${m.mas} mastered, ${m.fam-m.mas} familiar, ${m.seen-m.fam} learning, of ${m.n}"><i style="width:${m.seen/m.n*100}%"></i><u style="width:${m.fam/m.n*100}%"></u><b style="width:${m.mas/m.n*100}%"></b></span>`;
const ART={
  P:'<ellipse cx="32" cy="32" rx="28" ry="11"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(120 32 32)"/><circle cx="32" cy="32" r="4"/>',
  C:'<path d="M24 6h16M28 6v18L12 52a4 4 0 0 0 4 6h32a4 4 0 0 0 4-6L36 24V6M19 40h26"/><circle cx="28" cy="49" r="3"/><circle cx="38" cy="46" r="2"/>',
  M:'<path d="M8 50h50M32 58V6M27 11l5-5 5 5M53 45l5 5-5 5M12 10c6 52 34 52 40 0"/>',
  B:'<path d="M12 52C10 24 28 8 56 8c2 30-16 46-44 44zM6 58C18 42 30 32 46 20"/>',
  A:'<path d="M14 8h36v48H14zM22 8v48M29 20h14M29 29h14M29 38h9"/>',
  E:'<path d="M8 8v48h48M17 48V36M29 48V28M41 48V34M14 26l15-12 12 8 14-14"/>',
  S:'<path d="M6 10h52v34H6zM22 56h20M32 44v12M24 20l-8 7 8 7M40 20l8 7-8 7"/>'};
function cards(){
  $('nm').textContent=S.name||'Student';
  $('cards').innerHTML=Object.keys(ART).map(k=>{const n=chaptersOf({...S,sub:k}).flatMap(c=>c.f).length;return n?`<button data-card="${k}" aria-pressed="${k===S.sub}"><svg viewBox="0 0 64 64" aria-hidden="true">${ART[k]}</svg>${SUBJ[k]}<small>${n} formulas</small></button>`:''}).join('');
}
function home(){
  cards();
  const fs=pool(),due=fs.filter(isDue).length,m=mastery(fs),fresh=Math.min(10,S.goal,m.n-m.seen),d=doneToday(),left=S.goal-d,st=streak();
  $('arc').style.strokeDashoffset=263.9*(1-Math.min(1,d/S.goal));$('rnum').textContent=d;$('rof').textContent='of '+S.goal;$('ring').setAttribute('aria-label',`${d} of ${S.goal} done today`);$('ring').classList.toggle('met',left<=0);
  $('due').textContent=due?`${plural(due,'formula')} to revise`:m.seen===0?`Start with ${plural(fresh,'formula')}`:fresh?'Learn new formulas':'All caught up';
  $('duesub').textContent=(!d&&!m.seen&&!st?'Look, recall, then check. Each formula comes back on the right day.':left>0?`${left} more to reach today’s goal.`:'Daily goal reached.')+(st>1?` ${st} days in a row.`:'');
  $('start').textContent=due?'Revise now':fresh?(m.seen?'Learn new':'Start'):'Practise anyway';
  $('chaps').innerHTML=chaptersOf().map(c=>{const x=mastery(c.f);return`<li><button class="open" data-open="${c.id}"><strong>${c.n}. ${esc(c.t)}</strong>${meter(x)}<span>${x.fam} of ${x.n} learnt</span></button><button data-learn="${c.id}" aria-label="Learn ${esc(c.t)}">Learn</button>${PACK[c.id]?`<button class="go" data-exam="${c.id}">Exam pack</button>`:''}</li>`}).join('');
}
function openSetup(first){$('sth').textContent=first?'Welcome':'Your class';$('stp').textContent=first?'Choose your class and a daily goal. You can change them any time.':'';$('stp').hidden=!first;$('sname').value=S.name;$('stgo').textContent=first?'Start learning':'Done';$('setup').showModal()}
const pic=()=>({P:lens,C:ph,M:circle})[S.sub]?.();
function diagram(){
  const band=$('ray').closest('.band');band.hidden=!'PCM'.includes(S.sub);if(band.hidden)return;
  const[k,a,b,s,l]={P:['u',6,60,1,'Move the object'],C:['ph',0,14,1,'Change the pH'],M:['th',0,360,5,'Turn the angle']}[S.sub],r=$('u');
  r.min=a;r.max=b;r.step=s;r.value=S[k];$('ulab').textContent=l;$('cvx').hidden=$('ccv').hidden=S.sub!=='P';pic();
}

/* ---- Formulas ---- */
const star=f=>{const on=!S.stars.includes(f.id);S.stars=on?[...S.stars,f.id]:S.stars.filter(x=>x!==f.id);save();return on};
function draw(){
  halt();stale=false;
  let q=S.q.trim().toLowerCase();if(q.length<2)q='';const words=q.split(/\s+/).filter(Boolean);
  const chs=(q?CH:chaptersOf()).map(c=>({...c,f:c.f.filter(f=>(!S.only||S.stars.includes(f.id))&&words.every(w=>f.find.includes(w)))})).filter(c=>c.f.length);
  const n=chs.reduce((a,c)=>a+c.f.length,0);
  if(q){let room=120;for(const c of chs){c.f=c.f.slice(0,room);room-=c.f.length}for(let i=chs.length;i--;)if(!chs[i].f.length)chs.splice(i,1)}
  $('list').innerHTML=chs.map(c=>`<section id="${c.id}"><div class="ch"><h2>${c.n}. ${esc(c.t)}</h2><span>${q?where(c):plural(c.f.length,'formula')}</span><span class="chb"><button class="go" data-learn="${c.id}">Learn</button><button data-cq="${c.id}">Quiz</button>${PACK[c.id]?`<button data-exam="${c.id}">Exam pack</button>`:''}<button data-read="${c.id}">${ICON}Read chapter</button></span></div>${q?'':keyBox(c)}<div class="grid">${c.f.map(f=>{const on=S.stars.includes(f.id);return`<div class="f" data-f="${esc(f.id)}"><h3><button class="more" aria-label="Details of ${esc(f.name)}">${esc(f.name)}</button>${f.x?' <span class="x">Extra</span>':''}<small class="lv" data-l="${level(f)}">${LEVELS[level(f)]}${EX.has(f.id)?'<i> · Example</i>':''}</small></h3><button class="sp" aria-label="Hear ${esc(f.name)}">${ICON}</button><button class="st" aria-pressed="${on}" aria-label="Star ${esc(f.name)}">${on?'★':'☆'}</button>${S.prac?'<button class="show">Show formula</button>':''}<div class="m"${S.prac?' hidden':''}>${formula(f)}</div><div class="w"${S.prac||!S.words?' hidden':''}>${esc(plain(f.say))}</div><div class="n"${S.prac?' hidden':''}>${sb(f.note)}${misBox(f)}</div></div>`}).join('')}</div></section>`).join('')||`<p class="empty">${S.only&&!q?'No starred formulas here yet. Tap ☆ beside a formula to add it.':'No formula matches. Try one word, such as “current” or “lens”.'}</p>`;
  fit($('list'));
  $('info').textContent=q?`${n} found in all subjects and classes${n>120?'. Showing the first 120; add a word to narrow it.':''}`:'';
  $('jump').innerHTML='<option value="">Go to chapter…</option>'+chs.map(c=>`<option value="${c.id}">${c.n}. ${esc(c.t)}</option>`).join('');
  $('cons').closest('.band').hidden=!CONS[S.sub];$('cons').innerHTML=(CONS[S.sub]||[]).map(([a,b])=>`<div><b>${sb(a)}</b>${b}</div>`).join('');$('conh').textContent=S.sub==='M'?'Values to remember':'Constants to remember';
  for(const[id,k]of[['prac','prac'],['words','words'],['star','only']])$(id).setAttribute('aria-pressed',S[k]);
}
const openChapter=id=>{if(S.q||S.only){S.q=$('q').value='';S.only=false;stale=true}go('formulas');$(id)?.scrollIntoView()};
function detail(f){
  const c=cardOf(f),d=c?c.due-dayNo():0;$('dlg').dataset.f=f.id;
  $('dbody').innerHTML=`<p class="soft">${where(f.ch)}, ${f.ch.n}. ${esc(f.ch.t)}</p><h2>${esc(f.name)}</h2><div class="m big">${formula(f)}</div><p>${esc(plain(f.say))}</p><p class="soft">${sb(f.note)}</p>${misBox(f)}${exBox(f)}${moreBox(f)}<p class="soft">${c?`${LEVELS[level(f)]}. ${plural(c.right,'time')} right, ${c.wrong} wrong. ${d<=0?'Due today.':`Comes back in ${plural(d,'day')}.`}`:'Not started yet.'}</p><p class="soft">Formula ID ${f.code}</p>`;
  $('dstar').textContent=S.stars.includes(f.id)?'Remove star':'Star';$('drep').hidden=true;$('dlg').showModal();fit($('dbody'));
}

/* ---- Quiz ---- */
const quizSet=()=>{const cs=chaptersOf();return S.scope==='stars'?pool().filter(f=>S.stars.includes(f.id)):S.scope==='weak'?weak():(cs.find(c=>c.id===S.scope)?.f||pool())};
const weak=()=>pool().filter(f=>{const c=cardOf(f);return c&&(c.wrong>c.right||c.wrong&&c.box<2)}).sort((a,b)=>cardOf(b).wrong-cardOf(a).wrong);
function quizHome(){
  const cs=chaptersOf(),st=pool().filter(f=>S.stars.includes(f.id)).length,wk=weak().length;
  if(S.scope&&!['stars','weak'].includes(S.scope)&&!cs.some(c=>c.id===S.scope)||S.scope==='stars'&&!st||S.scope==='weak'&&!wk)S.scope='';
  $('scope').innerHTML=`<option value="">All chapters</option>${wk?`<option value="weak">Weak formulas (${wk})</option>`:''}${st?`<option value="stars">Starred formulas (${st})</option>`:''}`+cs.map(c=>`<option value="${c.id}">${c.n}. ${esc(c.t)}</option>`).join('');$('scope').value=S.scope;
  all('[data-n]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===S.count));
  const mineQ=QUIZZES.filter(q=>q.sub===S.sub&&q.c===S.c&&(S.c!=='10'||q.b===S.b)).slice(-8).reverse();
  $('past').innerHTML=mineQ.length?mineQ.map(q=>`<li><span>${esc(q.name)}<small>${new Date(q.t).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</small></span><span class="meter"><b style="width:${q.ok/q.n*100}%"></b></span><strong>${q.ok}/${q.n}</strong></li>`).join(''):'<li class="soft">Your scores will be listed here.</li>';
}
function startQuiz(fs=quizSet(),name=$('scope').selectedOptions[0]?.textContent.replace(/ \(\d+\)$/,'')||'All chapters',n=S.count){
  const qs=makeQuiz(fs,pool(),n);if(!qs.length)return toast('Not enough formulas for a quiz here.');
  openSession({mode:'quiz',name,qs,i:0,ok:0,bad:[]});
}
function startRevision(){let l=revisionList(pool(),Math.max(10,S.goal),Math.min(10,S.goal));if(!l.length)l=shuffle(pool()).slice(0,10);const qs=[],old=l.filter(cardOf),fresh=l.filter(f=>!cardOf(f));qs.push(...old.map(f=>({f})));
  for(let i=0;i<fresh.length;i+=3){const g=fresh.slice(i,i+3);qs.push(...g.map(f=>({f,intro:true})),...shuffle(g).map(f=>({f})))} // see three, then recall three
  openSession({mode:'cards',name:'Revision',qs,i:0,ok:0,bad:[],again:new Set})}
function openSession(s){halt();ses=s;document.body.classList.add('busy');$('ses').hidden=false;step()}
function closeSession(back=true){halt();if(ses?.mode==='quiz'&&ses.i<ses.qs.length&&ses.i>0)saveQuiz();ses=null;stale=true;document.body.classList.remove('busy');$('ses').hidden=true;if(back){render();scrollTo(0,0)}}
const saveQuiz=()=>{if(ses.saved)return;ses.saved=true;QUIZZES.push({t:Date.now(),sub:S.sub,c:S.c,b:S.b,name:ses.name,n:ses.i,ok:ses.ok});QUIZZES=QUIZZES.slice(-200);save()};
const exBody=(e,hide)=>`<p>${esc(e.q)}</p>${e.pic?`<p class="pic"><strong>What is going on:</strong> ${esc(e.pic)}</p><details class="why"><summary>Why this formula? Think first, then tap</summary><p>${esc(e.why)}</p></details>`:''}<ol>${e.steps.map(s=>`<li${hide?' hidden':''}>${esc(s)}</li>`).join('')}</ol><p class="exa"${hide?' hidden':''}><strong>Answer:</strong> ${esc(e.ans)}</p>`;
const misBox=f=>MIS.has(f.id)?`<p class="mis"><strong>Watch out:</strong> ${esc(MIS.get(f.id))}</p>`:'';
const keyBox=c=>KEYS.has(c.id)?`<details class="keys" open><summary>Key points</summary><ul>${KEYS.get(c.id).map(k=>`<li>${esc(k).replace(/\*\*(.+?)\*\*/g,'<mark>$1</mark>')}</li>`).join('')}</ul></details>`:'';
const exBox=f=>EX.has(f.id)?`<details class="ex"><summary>Worked example</summary>${exBody(EX.get(f.id))}</details>`:'';
const moreBox=f=>`<div class="know"><h3>Know more</h3><div>${links(f).map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`).join('')}</div><small>Opens outside the app and needs internet. Check what you find against your textbook.</small></div>`;
const startLearn=c=>openSession({mode:'learn',name:c.t,ch:c,qs:c.f.map(f=>({f})),i:0,ok:0,bad:[]});
const answer=f=>`<div class="ans" data-f="${esc(f.id)}"><h3>${esc(f.name)}</h3><div class="m big">${formula(f)}</div><p>${esc(plain(f.say))}</p><p class="soft">${sb(f.note)}</p>${misBox(f)}</div>`;
function step(){
  const s=ses,q=s.qs[s.i];$('sbar').style.width=s.i/s.qs.length*100+'%';$('scount').textContent=q?`${s.i+1} of ${s.qs.length}`:s.name;scrollTo(0,0);
  if(!q)return finish();
  if(s.mode==='learn'){const e=EX.get(q.f.id),last=s.i+1===s.qs.length;
    $('sbody').innerHTML=`<p class="soft">${q.f.ch.n}. ${esc(q.f.ch.t)}</p>${answer(q.f)}${e?`<div class="ex"><h3>Worked example</h3>${exBody(e,true)}</div>`:''}${moreBox(q.f)}`;
    $('sfoot').innerHTML=`<button data-a="hear" aria-label="Hear it">${ICON}</button>`+(e?'<button class="go" data-a="exstep">Show first step</button>':`<button class="go" data-a="next">${last?'Finish':'Next formula'}</button>`)}
  else if(q.intro){$('sbody').innerHTML=`<p class="soft">New: ${q.f.ch.n}. ${esc(q.f.ch.t)}</p>${answer(q.f)}${exBox(q.f)}<p>Read it, and say it once. You will be asked for it shortly.</p>`;$('sfoot').innerHTML=`<button data-a="hear">${ICON}Hear it</button><button class="go" data-a="next">Next</button>`}
  else if(s.mode==='cards'){$('sbody').innerHTML=`<p class="soft">${q.f.ch.n}. ${esc(q.f.ch.t)}</p><h2 class="ask">${esc(q.f.name)}</h2><p>Say or write the ${kind(q.f.tex)==='reaction'?'equation':'formula'}, then check.</p>`;$('sfoot').innerHTML='<button class="go" data-a="reveal">Show answer</button>'}
  else{const n=q.type==='name';
    $('sbody').innerHTML=(n?`<h2 class="ask">${esc(q.f.name)}</h2><p>Which one is it?</p>`:`<div class="m big q" data-f="${esc(q.f.id)}">${formula(q.f)}</div><p>What is this?</p>`)+`<div class="opts">${q.options.map((o,i)=>`<button data-o="${i}" data-f="${esc(o.id)}">${n?`<span class="m">${formula(o)}</span>`:esc(o.name)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;$('sfoot').innerHTML=''}
  fit($('sbody'));$('sbody').focus({preventScroll:true});
}
function act(e){
  const b=e.target.closest('button');if(!b||!ses)return;const s=ses,q=s.qs[s.i],a=b.dataset.a;
  if(b.dataset.o!==undefined&&!q.done){
    const o=q.options[+b.dataset.o],good=o.id===q.f.id;q.done=true;grade(q.f,good?'right':'wrong');if(good)s.ok++;else s.bad.push(q.f);
    all('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.f===q.f.id)x.classList.add('yes');else if(x===b)x.classList.add('no')});
    $('fb').innerHTML=`<p class="res ${good?'good':'bad'}">${good?'Correct':q.type==='name'?`Not this one. You chose ${esc(o.name)}.`:'Not this one.'}</p>${answer(q.f)}`;fit($('fb'));
    $('sfoot').innerHTML=`<button data-a="hear">${ICON}Hear it</button><button class="go" data-a="next">${s.i+1<s.qs.length?'Next':'See score'}</button>`;$('sfoot').lastChild.focus({preventScroll:true});if(!good)$('fb').scrollIntoView({block:'nearest'});
  }
  if(a==='reveal'){$('sbody').innerHTML=`<p class="soft">${q.f.ch.n}. ${esc(q.f.ch.t)}</p>${answer(q.f)}<p>How well did you know it?</p>`;fit($('sbody'));$('sfoot').innerHTML=`<button data-a="hear" aria-label="Hear it">${ICON}</button><button data-g="forgot">Forgot</button><button data-g="unsure">Unsure</button><button class="go" data-g="knew">Knew it</button>`}
  if(b.dataset.g){const g=b.dataset.g;
    if(!q.repeat){grade(q.f,g);if(g==='knew')s.ok++;else s.bad.push(q.f)}
    if(g==='forgot'&&!s.again.has(q.f.id)){s.again.add(q.f.id);s.qs.push({f:q.f,repeat:true})} // once more at the end
    halt();s.i++;step()}
  if(a==='exstep'){const box=$('sbody').querySelector('.ex'),h=box.querySelector('li[hidden]'); // one step per tap, then the answer
    if(h){h.hidden=false;b.textContent=box.querySelector('li[hidden]')?'Next step':'Show answer';h.scrollIntoView({block:'nearest'})}
    else{const an=box.querySelector('.exa');an.hidden=false;b.dataset.a='next';b.textContent=s.i+1<s.qs.length?'Next formula':'Finish';an.scrollIntoView({block:'nearest'})}}
  if(a==='quizch')return startQuiz(s.ch.f,s.ch.t,10);
  if(a==='hear')play([itemOf(q.f)]);
  if(a==='next'){halt();s.i++;step()}
  if(a==='retry')openSession({mode:'quiz',name:'Mistakes again',qs:s.bad.map(f=>question(f,pool())).filter(Boolean),i:0,ok:0,bad:[]});
  if(a==='more')s.mode==='quiz'?startQuiz():startRevision();
  if(a==='done')closeSession();
}
function finish(){
  if(ses.mode==='learn'){const n=ses.qs.length,e=ses.qs.filter(q=>EX.has(q.f.id)).length;$('sbody').innerHTML=`<h2 class="ask">Chapter covered</h2><p>You went through ${plural(n,'formula')}${e?` and ${plural(e,'worked example')}`:''} in ${esc(ses.name)}. Now test what stayed.</p>`;$('sfoot').innerHTML='<button data-a="done">Done</button><button class="go" data-a="quizch">Quiz this chapter</button>';return}
  const s=ses,quiz=s.mode==='quiz',n=quiz?s.qs.length:s.qs.filter(q=>!q.repeat&&!q.intro).length;if(quiz)saveQuiz();
  $('sbody').innerHTML=`<p class="score">${s.ok}<small> of ${n} ${quiz?'correct':'known'}</small></p><p class="soft">${doneToday()>=S.goal?`Daily goal reached: ${doneToday()} done today.`:`Today: ${doneToday()} of ${S.goal}.`}</p>${s.bad.length?`<h2>Look at these again</h2><div class="bad">${s.bad.map(answer).join('')}</div>`:`<p>${quiz?'Every answer was right.':'You knew them all.'} They will come back later, further apart each time.</p>`}`;fit($('sbody'));
  $('sfoot').innerHTML=`${quiz&&s.bad.length?'<button data-a="retry">Retry mistakes</button>':'<button data-a="more">Go again</button>'}<button class="go" data-a="done">Done</button>`;
}

/* ---- Progress ---- */
function progress(){
  dashboard();
  const t=dayNo(),days=[...Array(14)].map((_,i)=>DAYS[t-13+i]||{n:0,ok:0}),top=Math.max(10,...days.map(d=>d.n)),st=streak(),week=days.slice(-7),wn=week.reduce((a,d)=>a+d.n,0),wo=week.reduce((a,d)=>a+d.ok,0);
  $('streak').textContent=st;$('streakl').textContent=st===1?'day in a row':'days in a row';$('weekn').textContent=wn;$('weekp').textContent=wn?Math.round(wo/wn*100)+'%':'–';
  $('days').innerHTML=days.map((d,i)=>{const x=new Date();x.setDate(x.getDate()-13+i);return`<div title="${x.toLocaleDateString('en-IN',{day:'numeric',month:'short'})}: ${d.n} answers, ${d.ok} right"><span>${d.n||''}</span><i style="height:${d.n/top*100}%"><b style="height:${d.n?d.ok/d.n*100:0}%"></b></i><small>${i%2?x.getDate():''}</small></div>`}).join('');
  $('subs').innerHTML=Object.keys(SUBJ).map(sub=>`<h3>${SUBJ[sub]}</h3>`+['10','11','12'].map(c=>{const m=mastery(chaptersOf({sub,c,b:S.b}).flatMap(x=>x.f));return!m.n?'':`<div class="row"><span>Class ${c}</span>${meter(m)}<span>${m.fam} of ${m.n}</span></div>`}).join('')).join('');
  const w=CH.filter(c=>c.b==='B'||c.b===S.b).flatMap(c=>c.f).filter(f=>cardOf(f)?.wrong).sort((a,b)=>cardOf(b).wrong-cardOf(a).wrong||cardOf(a).right-cardOf(b).right).slice(0,8);
  $('weak').innerHTML=w.length?w.map(f=>`<li><button class="more" data-f="${esc(f.id)}">${esc(f.name)}<small>${where(f.ch)}, ${plural(cardOf(f).wrong,'mistake')}</small></button></li>`).join(''):'<li class="soft">Formulas you get wrong will be listed here.</li>';
  $('ver').textContent=`Content version ${CONTENT.version}. ${byId.size} formulas.`;
}

/* ---- Start ---- */
function wire(){
  voiceControls();wirePlan();wireExam();$('sayray').innerHTML=ICON;$('saycon').innerHTML=ICON+'Read aloud';
  onhashchange=()=>{const v=location.hash.slice(1)||'home';if(ses){closeSession()}if(v!==view)go(v,false)};
  $('tabs').onclick=e=>{const b=e.target.closest('[data-v]');if(b)go(b.dataset.v)};
  all('[data-sub]').forEach(b=>b.onclick=()=>{S.sub=b.dataset.sub;pick()});all('[data-c]').forEach(b=>b.onclick=()=>{S.c=b.dataset.c;pick()});all('[data-b]').forEach(b=>b.onclick=()=>{S.b=b.dataset.b;pick()});
  $('start').onclick=startRevision;$('who').onclick=$('who2').onclick=()=>openSetup(false);$('find').onclick=()=>{go('formulas');$('q').focus()};$('cards').onclick=e=>{const b=e.target.closest('[data-card]');if(!b)return;S.sub=b.dataset.card;pick();$('start').scrollIntoView({behavior:'smooth',block:'center'})};$('sname').oninput=e=>{S.name=e.target.value.trim();save()};$('stgo').onclick=()=>$('setup').close();$('setup').onclose=()=>{S.setup=true;save();render()};
  all('[data-goal]').forEach(b=>b.onclick=()=>{S.goal=+b.dataset.goal;save();render()});
  $('chaps').onclick=e=>{const o=e.target.closest('[data-open]'),q=e.target.closest('[data-quiz]');const xp=e.target.closest('[data-exam]');if(xp)return openExam(xp.dataset.exam);const ln=e.target.closest('[data-learn]');if(ln)startLearn(CH.find(c=>c.id===ln.dataset.learn));if(o)openChapter(o.dataset.open);if(q){const c=CH.find(c=>c.id===q.dataset.quiz);startQuiz(c.f,c.t,10)}};
  $('u').oninput=e=>{S[{P:'u',C:'ph',M:'th'}[S.sub]]=+e.target.value;pic();save()};$('cvx').onclick=()=>{S.cx=true;lens();save()};$('ccv').onclick=()=>{S.cx=false;lens();save()};
  $('sayray').onclick=()=>play([{name:'Diagram result',el:null,text:note($('read').textContent.replace(/ cm/g,' centimetres').replace('u = −15 centimetres:','u = −15 centimetres.'),S.sub)}]);
  $('words').onclick=()=>{S.words=!S.words;save();draw()};$('prac').onclick=()=>{S.prac=!S.prac;save();draw()};$('star').onclick=()=>{S.only=!S.only;save();draw()};
  let tm;$('q').oninput=e=>{S.q=e.target.value;clearTimeout(tm);tm=setTimeout(()=>{save();draw()},180)};
  $('jump').onchange=e=>{$(e.target.value)?.scrollIntoView();e.target.value=''};
  $('list').onclick=e=>{const x=s=>e.target.closest(s),card=x('.f'),rd=x('[data-read]'),cq=x('[data-cq]'),f=card&&byId.get(card.dataset.f);
    const ln=x('[data-learn]');if(ln)return startLearn(CH.find(c=>c.id===ln.dataset.learn));
    const xp=x('[data-exam]');if(xp)return openExam(xp.dataset.exam);
    if(cq){const c=CH.find(c=>c.id===cq.dataset.cq);return startQuiz(c.f,c.t,10)}
    if(rd)return play([...$(rd.dataset.read).querySelectorAll('.f')].map(item),rd.dataset.read);if(!f)return;
    if(x('.sp'))play([item(card)]);else if(x('.st')){const on=star(f),b=x('.st');b.setAttribute('aria-pressed',on);b.textContent=on?'★':'☆'}else if(x('.show'))reveal(card);else if(x('.more'))detail(f)};
  $('saycon').onclick=()=>play(CONS[S.sub].map(([a,b,c],i)=>({name:a,el:$('cons').children[i],text:note(a,S.sub)+', '+note(c||b,S.sub)+'.'})));
  $('scope').onchange=e=>{S.scope=e.target.value;save()};all('[data-n]').forEach(b=>b.onclick=()=>{S.count=+b.dataset.n;save();quizHome()});$('begin').onclick=()=>startQuiz();
  $('ses').onclick=act;$('sclose').onclick=e=>{e.stopPropagation();closeSession()};
  $('weak').onclick=e=>{const b=e.target.closest('[data-f]');if(b)detail(byId.get(b.dataset.f))};
  const cur=()=>byId.get($('dlg').dataset.f);
  $('dhear').onclick=()=>{const f=cur();$('dlg').close();play([itemOf(f)])};$('dstar').onclick=()=>{$('dstar').textContent=star(cur())?'Remove star':'Star';stale=true};$('dclose').onclick=()=>$('dlg').close();
  $('dlg').onclose=()=>{if(stale&&view==='formulas'){const y=scrollY;draw();scrollTo(0,y)}};
  $('dwrong').onclick=()=>{$('drep').hidden=false;$('rtext').value='';$('rtext').focus()};
  $('rsend').onclick=()=>{const f=cur(),t=$('rtext').value.trim();if(!t){$('rtext').focus();return toast('Write what is wrong first.')}copy(`Formula mistake\nID: ${f.code}\nName: ${f.name}\nWhere: ${where(f.ch)}, ${f.ch.n}. ${f.ch.t}\nProblem: ${t}\nContent version: ${CONTENT.version}`,'Copied. Paste it in WhatsApp or email.')};
  $('bcopy').onclick=()=>copy(Store.backup(),'Backup copied. Paste it somewhere safe.');
  $('bpaste').onclick=()=>{const b=$('btext');if(b.hidden){b.hidden=false;b.focus();$('bpaste').textContent='Restore from this text';return}if(Store.restore(b.value.trim())){b.hidden=true;b.value='';$('bpaste').textContent='Restore a backup';stale=true;$('rate').value=String(S.rate);toast('Backup restored.');render()}else toast('That is not a backup from this app.')};
  $('breset').onclick=()=>{const b=$('breset');if(b.dataset.sure){delete b.dataset.sure;b.textContent='Erase my progress';Store.reset();stale=true;toast('Progress erased.');render()}else{b.dataset.sure=1;b.textContent='Tap again to erase everything';setTimeout(()=>{delete b.dataset.sure;b.textContent='Erase my progress'},4000)}};
  new ResizeObserver(()=>{if($('ray').clientWidth)pic()}).observe($('ray'));
  document.addEventListener('keydown',e=>{if(!ses||$('dlg').open||$('setup').open)return;const o=document.querySelector(`[data-o="${+e.key-1}"]`);if(o)o.click();if(e.key==='Escape')closeSession()});
  window.NATIVE?.onBack(()=>{if($('setup').open)$('setup').close();else if($('dlg').open)$('dlg').close();else if(ses)closeSession();else if(view!=='home')go('home');else NATIVE.exit()});
  addEventListener('claude:export',e=>e.detail.setRows('#list',CH.flatMap(c=>c.f.map(f=>({ID:f.code,Subject:SUBJ[c.sub],Class:c.c,Board:c.b==='C'?'CBSE':c.b==='K'?'Kerala':'Both',Chapter:c.n+'. '+c.t,Formula:f.name,TeX:f.tex,'In words':plain(f.say),Note:f.note,Starred:S.stars.includes(f.id)?'Yes':''})))));
}
(async()=>{
  await Store.load();if(!SUBJ[S.sub])S.sub='P';if(![5,10,20].includes(S.goal))S.goal=10;
  if(!S.setup&&(Object.keys(CARDS).length||S.stars.length))S.setup=true; // already a user: no welcome screen
  $('q').value=S.q;$('draft').hidden=CONTENT.reviewed;wire();
  const old=S.last;go(location.hash.slice(1)||'home',false);diagram();document.body.classList.add('ready');if(!S.setup)openSetup(true);
  if(old&&Date.now()-old.t<864e5){const c=CH.find(c=>c.id===old.ch),i=c?c.f.findIndex(f=>f.id===old.f):-1;if(i>=0){park(c.f.slice(i).map(f=>itemOf(f)),old.ch);lost.asked=true;S.last=old}}
  /* Offline copy, only when installed or opened as its own site */
  if('serviceWorker'in navigator&&!window.NATIVE&&!window.claude&&self===top&&location.protocol!=='file:')try{
    const r=await navigator.serviceWorker.register('sw.js');
    const offer=w=>{if(w&&navigator.serviceWorker.controller){$('upd').hidden=false;$('updgo').onclick=()=>{Store.flush();w.postMessage('go')}}};
    if(r.waiting)offer(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(w.state==='installed')offer(w)})});
    let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)location.reload();had=true});
  }catch(e){}
})();
