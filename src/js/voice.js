/* Reading aloud. Uses the Android voice in the app, Claude's voice inside Claude, otherwise the browser's. */
let tts=null,run=0,held=false,mine=null,lost=null,lock=null,beat=0;
async function awake(on){
  if(window.NATIVE)return NATIVE.awake(on).catch(()=>{});
  try{if(!on){const l=lock;lock=null;await l?.release();return}if(lock&&!lock.released)return;const l=await navigator.wakeLock.request('screen');if(mine&&!held)lock=l;else l.release();$('tip').hidden=true}catch(e){if(on&&mine)$('tip').hidden=false}}
/* Interrupted or paused: keep the place and offer Continue */
function park(items,ch){run++;mine=null;held=false;lost={items,ch};awake(false);mark();$('now').textContent='Stopped at: '+items[0].name;$('tip').hidden=$('rate').hidden=true;$('hold').hidden=$('bar').hidden=false;$('hold').textContent='Continue';$('halt').textContent='Close'}
const quiet=()=>{try{tts?tts.stop():window.NATIVE?NATIVE.stop().catch(()=>{}):speechSynthesis.cancel()}catch(e){}};
const again=()=>{const l=lost;if(l)play(l.items,l.ch)};
const reveal=el=>{el.querySelectorAll('.m,.n').forEach(x=>x.hidden=false);const w=el.querySelector('.w');if(w&&S.words)w.hidden=false;el.querySelector('.show')?.remove();fit(el)};
const itemOf=(f,el=null)=>({name:f.name,el,f:f.id,text:voice(f.aloud)});
const item=el=>itemOf(byId.get(el.dataset.f),el);
/* In a chapter reading the screen may have been redrawn, so find the card again */
function mark(it){
  if(it&&mine){mine.pos=mine.items.indexOf(it);beat=Date.now();if(mine.ch){S.last={ch:mine.ch,f:it.f,t:beat};save()}}
  all('.on').forEach(x=>x.classList.remove('on'));if(!it)return;$('now').textContent='Reading: '+it.name;
  if(it.el&&!it.el.isConnected)it.el=null;
  if(it.el){if(it.el.classList.contains('f'))reveal(it.el);it.el.classList.add('on');const b=it.el.getBoundingClientRect();if(b.height&&(b.top<70||b.bottom>innerHeight-170))it.el.scrollIntoView({block:'center'})}
}
function halt(){if(!mine&&!lost){$('bar').hidden=true;return}run++;mine=lost=null;held=false;awake(false);S.last=null;save();mark();$('bar').hidden=true;quiet()}
const fail=t=>{mine=null;awake(false);$('tip').hidden=true;mark();$('now').textContent=t;$('hold').hidden=$('rate').hidden=true;$('halt').textContent='Close';$('bar').hidden=false};
const utter=it=>new Promise((ok,no)=>{const u=new SpeechSynthesisUtterance(it.text),vs=speechSynthesis.getVoices();u.voice=vs.find(v=>/en.IN/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;u.lang=u.voice?u.voice.lang:'en-IN';u.rate=S.rate;const t=setTimeout(()=>no({code:'silent'}),5000);u.onstart=()=>clearTimeout(t);u.onend=()=>{clearTimeout(t);ok()};u.onerror=()=>{clearTimeout(t);no({code:'silent'})};mine.u=u;speechSynthesis.speak(u)});
async function play(items,ch){
  halt();if(!items.length)return;
  const me=++run;mine={items,ch,pos:0,t0:Date.now()};held=false;beat=0;$('tip').hidden=true;awake(true);$('hold').hidden=$('rate').hidden=false;$('hold').textContent='Pause';$('halt').textContent='Stop';$('bar').hidden=false;$('now').textContent='Starting the voice…';
  try{
    if(tts){for(let i=0;i<items.length;){const part=[];let n=0;while(i<items.length&&(!part.length||n+items[i].text.length<1800)){n+=items[i].text.length;part.push({text:items[i].text,id:String(i)});i++}
      await tts.speak(part,{rate:S.rate,language:'en'});if(me!==run)return}}
    else if(window.NATIVE){for(const it of items){mark(it);await NATIVE.speak(it.text,S.rate);if(me!==run)return}}
    else if('speechSynthesis'in window){for(const it of items){mark(it);await utter(it);if(me!==run)return}}
    else throw{code:'none'};
    halt();
  }catch(e){if(me!==run)return;const c=e&&e.code;
    if(!['rate_limited','not_granted','none'].includes(c)&&(!window.NATIVE&&beat>mine.t0||document.hidden))return park(items.slice(mine.pos),ch);
    fail(c==='rate_limited'?'The voice is busy. Wait a minute, then try again.':c==='not_granted'?'Voice is turned off for this page. The words are still under each formula.':window.NATIVE?'No English voice found. Install one in your phone’s Text-to-speech settings.':'No voice is available here. The words are still under each formula.')}
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return;
  if(lost)return lost.asked?undefined:again();
  if(!mine||held||window.NATIVE)return;
  awake(true);const m=mine,was=beat;
  setTimeout(()=>{if(mine===m&&!held&&beat===was&&(tts||!speechSynthesis.speaking)){const it=m.items.slice(m.pos),ch=m.ch;quiet();park(it,ch);again()}},3500);
});
window.claude?.use?.('tts').then(t=>{if(!t)return;if(mine)halt();tts=t;t.onPosition?.(()=>{beat=Date.now()});t.onLine(({id})=>{if(mine&&mine.items[+id])mark(mine.items[+id])})}).catch(()=>{});
function voiceControls(){
  $('halt').onclick=halt;
  $('hold').onclick=()=>{if(lost)return again();
    if(window.NATIVE){const it=mine.items.slice(mine.pos),ch=mine.ch;park(it,ch);lost.asked=true;quiet();return} // Android has no pause: stop, then repeat this formula
    held=!held;awake(!held);$('hold').textContent=held?'Resume':'Pause';try{tts?(held?tts.pause():tts.resume()):(held?speechSynthesis.pause():speechSynthesis.resume())}catch(e){}};
  $('rate').value=String(S.rate);$('rate').onchange=e=>{S.rate=+e.target.value;save();try{tts?.setRate(S.rate)}catch(x){}};
}
