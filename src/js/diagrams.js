/* The movable diagram for each subject */
/* lens: 15 cm focal length, thin-lens formula with sign convention */
function lens(){
  const el=$('ray'),W=el.clientWidth||600,H=el.clientHeight||240,k=W/132,x0=W/2,y0=H/2+4,F=15,f=S.cx?F:-F,u=-S.u,h=H*.2;
  const inf=u+f===0,v=inf?Infinity:u*f/(u+f),m=inf?0:v/u,X=d=>x0+d*k,Y=t=>y0-t;
  const ln=(a,b,c,d,s='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke-width="2" ${s}/>`,red='stroke="var(--red)"',blue='stroke="var(--blue)"',ink='stroke="var(--ink)"',dash=' stroke-dasharray="5 5"';
  const arrow=(x,t,c)=>ln(x,y0,x,Y(t),`stroke="${c}" style="stroke-width:4"`)+`<path d="M${x-7} ${Y(t-Math.sign(t)*9)}L${x} ${Y(t)}L${x+7} ${Y(t-Math.sign(t)*9)}" fill="none" stroke="${c}" stroke-width="4"/>`;
  const end=70,s1=-h/f,s2=h/u; // slopes after the lens, height per cm
  let g=ln(0,y0,W,y0,ink)+ln(X(u),Y(h),x0,Y(h),red)+ln(x0,Y(h),X(end),Y(h+s1*end),red)+ln(X(u),Y(h),X(end),Y(s2*end),blue);
  if(!inf&&v<0)g+=ln(x0,Y(h),X(v),Y(m*h),red+dash)+ln(X(u),Y(h),X(v),Y(m*h),blue+dash);
  const L=H*.43,b=S.cx?13:-7,e=S.cx?0:10;
  g+=`<path d="M${x0-e} ${y0-L}Q${x0+b+e} ${y0} ${x0-e} ${y0+L}${S.cx?'':`L${x0+e} ${y0+L}`}Q${x0-b-e} ${y0} ${x0+e} ${y0-L}Z" fill="var(--bg)" fill-opacity=".75" stroke="var(--ink)" stroke-width="2"/>`;
  for(const[d,t]of[[-30,'2F'],[-15,'F'],[15,'F'],[30,'2F']])g+=`<circle cx="${X(d)}" cy="${y0}" r="3.5" fill="var(--ink)"/><text x="${X(d)}" y="${y0+20}" text-anchor="middle">${t}</text>`;
  g+=arrow(X(u),h,'var(--ink)')+`<text x="${Math.max(24,X(u))}" y="${Y(h)-9}" text-anchor="middle">Object</text>`;
  if(!inf&&Math.abs(v)<64){g+=arrow(X(v),m*h,'var(--red)');const ty=m>0?Y(m*h)-9:Y(m*h)+19;if(ty>12&&ty<H-3&&!(m>0&&Math.abs(X(v)-X(u))<52))g+=`<text x="${X(v)}" y="${ty}" text-anchor="middle">Image</text>`}
  el.setAttribute('viewBox',`0 0 ${W} ${H}`);el.innerHTML=g;
  const r=(n,d=1)=>String(+n.toFixed(d)).replace('-','−');
  $('read').textContent=inf?`f = ${r(f)} cm, u = −15 cm: object at F, so the rays leave parallel and the image is at infinity.`:`f = ${r(f)} cm, u = ${r(u)} cm gives v = ${r(v)} cm, m = ${r(m,2)}. Image is ${v>0?'real, inverted':'virtual, erect'} and ${Math.abs(Math.abs(m)-1)<.001?'the same size':Math.abs(m)>1?'enlarged':'smaller'}.`;
  $('ray').setAttribute('aria-label','Ray diagram of a lens with focal length 15 cm');
  $('cvx').setAttribute('aria-pressed',S.cx);$('ccv').setAttribute('aria-pressed',!S.cx);
}
const txt=(x,y,s,a='middle',e='')=>`<text x="${x}" y="${y}" text-anchor="${a}" ${e}>${s}</text>`;
/* pH scale with universal indicator colours; examples are typical values */
const PHC=['#d7191c','#e5421f','#f0692a','#f79335','#fbbb3b','#f8dc4a','#c9d84a','#5fb346','#2f9e63','#1f8f86','#2478a8','#2a5caa','#3b469c','#4b3590','#4a2378'];
const PHX=['battery acid','stomach acid','lemon juice','vinegar','tomato juice','black coffee','milk','pure water','sea water','baking soda solution','milk of magnesia','household ammonia','lime water','bleach','strong sodium hydroxide'];
function ph(){
  const el=$('ray'),W=el.clientWidth||600,H=el.clientHeight||240,p=S.ph,x=14,w=(W-28)/15,y=H-52,c=W/2,ink='stroke="var(--ink)" stroke-width="3"';
  let g=PHC.map((f,i)=>`<rect x="${x+i*w}" y="${y}" width="${w+.5}" height="26" fill="${f}"/>`+txt(x+(i+.5)*w,y+44,i,'middle',i===p?'style="font-weight:800"':'')).join('');
  const m=x+(p+.5)*w,t=16,b=y-26;g+=`<path d="M${m-9} ${y-14}h18l-9 11z" fill="var(--ink)"/>`;
  g+=`<path d="M${c-52} ${t+(b-t)*.32}H${c+52}V${b-12}q0 12-12 12H${c-40}q-12 0-12-12z" fill="${PHC[p]}"/><path d="M${c-62} ${t}q10 0 10 12V${b-12}q0 12 12 12H${c+40}q12 0 12-12V${t}" fill="none" ${ink}/>`;
  for(let k=0;k<3;k++)g+=`<path d="M${c+52} ${t+(b-t)*(.45+k*.16)}h-14" ${ink}/>`;
  g+=txt(16,y-34,'Acid','start')+txt(W-16,y-34,'Base','end');
  el.setAttribute('viewBox',`0 0 ${W} ${H}`);el.setAttribute('aria-label','pH scale from 0 to 14 with a beaker of indicator');el.innerHTML=g;
  const s=n=>[...String(n)].map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''),k=Math.abs(7-p),v=(10**k).toLocaleString('en-IN');
  $('read').textContent=`pH ${p} is ${p<7?'acidic':p>7?'basic':'neutral'}, like ${PHX[p]}. Hydrogen ions: ${p?'10⁻'+s(p):'1'} mol/L${k?`, ${v} times ${p<7?'more':'less'} than in pure water`:''}.`;
}
/* unit circle */
function circle(){
  const el=$('ray'),W=el.clientWidth||600,H=el.clientHeight||240,R=H/2-26,cx=W/2,cy=H/2,a=S.th*Math.PI/180,X=cx+R*Math.cos(a),Y=cy-R*Math.sin(a),L=(x1,y1,x2,y2,c,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
  const r=22,ax=cx+r*Math.cos(a),ay=cy-r*Math.sin(a);
  let g=L(cx-R-30,cy,cx+R+30,cy,'ink',1.5)+L(cx,cy-R-14,cx,cy+R+14,'ink',1.5)+`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--bg)" fill-opacity=".55" stroke="var(--ink)" stroke-width="2.5"/>`;
  g+=L(cx,cy,X,cy,'blue',6)+L(X,cy,X,Y,'red',6)+L(cx,cy,X,Y,'ink',3)+`<circle cx="${X}" cy="${Y}" r="6" fill="var(--ink)"/>`;
  if(S.th%360)g+=`<path d="M${cx+r} ${cy}A${r} ${r} 0 ${S.th>180?1:0} 0 ${ax} ${ay}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  const rt=X>=cx,up=Y<=cy;
  if(Math.abs(X-cx)>34)g+=txt((cx+X)/2,cy+(up?20:-10),'cos θ');
  if(Math.abs(Y-cy)>20)g+=txt(X+(rt?1:-1)*(Math.abs(X-cx)>R*.8?14:12),(cy+Y)/2+5,'sin θ',rt?'start':'end');
  el.setAttribute('viewBox',`0 0 ${W} ${H}`);el.setAttribute('aria-label','Unit circle showing sine and cosine of an angle');el.innerHTML=g;
  const f=n=>String(+n.toFixed(3)).replace('-','−').replace(/^−0$/,'0'),t=S.th,q=t%90?['First quadrant: all ratios are positive','Second quadrant: only sin and cosec are positive','Third quadrant: only tan and cot are positive','Fourth quadrant: only cos and sec are positive'][Math.floor(t/90)]:'On an axis';
  $('read').textContent=`θ = ${t}°: sin θ = ${f(Math.sin(a))}, cos θ = ${f(Math.cos(a))}, tan θ ${t%180===90?'is not defined':'= '+f(Math.tan(a))}. ${q}.`;
}
