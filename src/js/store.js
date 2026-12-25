/* Everything the student does is kept on this device: IndexedDB, or localStorage if that is refused. */
const S={setup:false,goal:10,sub:'P',c:'10',b:'C',ph:3,th:40,u:40,cx:true,prac:false,only:false,words:true,rate:1,q:'',stars:[],scope:'',count:10,last:null,name:'',exam:'',skip:[],plan:{},time:{},exams:{}};
let CARDS={},DAYS={},QUIZZES=[];
const Store=(()=>{
  let db=null,timer=0;const KEY='formula-app',parts=()=>({settings:S,cards:CARDS,days:DAYS,quizzes:QUIZZES});
  const open=()=>new Promise(ok=>{try{const r=indexedDB.open(KEY,1),t=setTimeout(()=>ok(null),2000);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{clearTimeout(t);ok(r.result)};r.onerror=()=>{clearTimeout(t);ok(null)}}catch(e){ok(null)}});
  const readAll=()=>new Promise(ok=>{const out={};try{const c=db.transaction('kv').objectStore('kv').openCursor();c.onsuccess=()=>{const x=c.result;if(!x)return ok(out);out[x.key]=x.value;x.continue()};c.onerror=()=>ok(out)}catch(e){ok(out)}});
  function put(d){
    if(d.settings&&typeof d.settings==='object')for(const k in S)if(k in d.settings&&(S[k]===null||typeof d.settings[k]===typeof S[k]))S[k]=d.settings[k];
    if(d.cards&&typeof d.cards==='object')CARDS=d.cards;if(d.days&&typeof d.days==='object')DAYS=d.days;if(Array.isArray(d.quizzes))QUIZZES=d.quizzes;
  }
  function flush(){clearTimeout(timer);timer=0;const p=parts();
    if(db)try{const s=db.transaction('kv','readwrite').objectStore('kv');for(const k in p)s.put(JSON.parse(JSON.stringify(p[k])),k);return}catch(e){}
    try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
  return{
    async load(){db=await open();let d=db?await readAll():{};
      if(!d.settings)try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
      if(!d.settings)try{const old=JSON.parse(localStorage.getItem('phys-sheet'));if(old)d={settings:old}}catch(e){} // stars from the earlier page
      put(d);try{navigator.storage?.persist?.()}catch(e){}},
    save(){if(!timer)timer=setTimeout(flush,200)},flush,
    backup:()=>JSON.stringify({app:KEY,v:1,...parts()}),
    restore(t){let d;try{d=JSON.parse(t)}catch(e){return false}if(!d||d.app!==KEY||!d.cards)return false;put(d);flush();return true},
    reset(){CARDS={};DAYS={};QUIZZES=[];S.stars=[];S.last=null;S.plan={};S.time={};S.exams={};flush()}
  };
})();
const save=()=>Store.save();
document.addEventListener('visibilitychange',()=>{if(document.hidden)Store.flush()});
