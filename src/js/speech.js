/* Turns formulas and notes into spoken English. */

/* Turns the TeX used above into spoken English */
const GK='alpha beta gamma delta eta theta lambda mu nu pi rho sigma tau phi chi omega'.split(' ');
const UNIT={cm:'centimetres',m:'metres',s:'seconds','in m':'in metres','in cm':'in centimetres',Hz:'hertz',eV:'electron volts',V:'volts',nm:'nanometres','m/s':'metres per second','m K':'metre kelvin',kWh:'energy in kilowatt hours','power in W':'power in watts','kg/m':'kilograms per metre','Å':'angstroms',const:'constant',IR:'infrared',UV:'ultraviolet',X:'X-rays',micro:'microwaves',radio:'radio waves',Si:'silicon',Ge:'germanium',final:'final',initial:'initial'};
const FR={'1/2':'half','1/3':'one third','2/3':'two thirds','4/3':'four thirds','2/5':'two fifths','3/2':'three halves'};
const SUB={max:'max',net:'net',top:'top',bottom:'bottom',beat:'beat',half:'half wave',full:'full wave',out:'outside',in:'inside','0':'zero','1/2':'half',eq:'equivalent',rms:'R M S',cm:'centre of mass'};
const CMD={quad:', ',qquad:', ',' ':' ',',':' ','%':' percent',cdots:'and so on',ldots:'and so on',propto:'is proportional to',approx:'is approximately',pm:'plus or minus',ge:'is greater than or equal to',le:'is less than or equal to',infty:'infinity',Rightarrow:', so',Delta:'delta',Phi:'phi',varepsilon:'epsilon',sin:'sine',cos:'cos',tan:'tan',ln:'natural log of',sum:'the sum of',oint:'the closed integral of',parallel:'parallel','\\':', ',mp:'minus or plus',ne:'is not equal to',cup:'union',cap:'intersection',mid:'given',log:'log',cot:'cot',sec:'sec',cosec:'cosec',to:'tends to',iff:'exactly when',div:'divided by',perp:'is perpendicular to',angle:'angle',kappa:'kappa',Lambda:'lambda',Pi:'pi',circ:'of'};
function speak(tex,sub='P'){
  if(tex[0]==='~')return tex.slice(1).replace(/\*\*/g,' to the power ').replace(/\/\//g,' floor divided by ').replace(/÷| \/ /g,' divided by ').replace(/×/g,' times ').replace(/·/g,' and ').replace(/−/g,' minus ').replace(/\+/g,' plus ').replace(/ = /g,' equals ').replace(/→/g,' gives ').replace(/'(?=[ )]|$)/g,' complement').replace(/%/g,' percent').replace(/\s+/g,' ').trim();
  if(tex.includes('^A_Z'))return'X with mass number A and atomic number Z, N equals A minus Z';
  tex=tex.replace('20\\,000','20000');
  const T=tex.match(/\\ce\{(?:[^{}]|\{[^}]*\})*\}|\\text\{[^}]*\}|\\[a-zA-Z]+|\\.|\d[\d.]*|[^\s]/g)||[];let i=0;
  const vec=/\\vec/.test(tex),gate=/AND/.test(tex),both=c=>new RegExp(c==='V'||c==='R'||c==='I'||c==='M'||c==='P'||c==='T'||c==='F'||c==='L'||c==='E'||c==='A'||c==='D'?c.toLowerCase():'$^').test(tex.replace(/\\text\{[^}]*\}|\\[a-zA-Z]+|_\{?[a-z]+\}?/g,' '));
  const raw=()=>{let d=0,s='';if(T[i]!=='{')return T[i++];i++;while(!(T[i]==='}'&&!d)){if(T[i]==='{')d++;if(T[i]==='}')d--;s+=T[i++]}i++;return s};
  const arg=()=>{if(T[i]==='{'){i++;const r=seq('}');i++;return r}if(/^\d/.test(T[i]||'')&&T[i].length>1){const c=T[i][0];T[i]=T[i].slice(1);return c}return atom()};
  const long=s=>/ (plus|minus|equals) /.test(' '+s+' ');
  function atom(){
    const t=T[i++];
    if(t==='\\frac'||t==='\\tfrac'||t==='\\dfrac'){const a=arg(),b=arg();if(FR[a+'/'+b])return FR[a+'/'+b];
      if(/^(d|delta)\b/.test(b)&&/^(d|delta)\b/.test(a))return a+' by '+b;return a+(long(a)||/ over /.test(a)?', all over ':' over ')+b+(long(b)||b.split(' ').length>3?',':'')}
    if(t==='\\sqrt')return'the square root of '+arg()+',';
    if(t==='\\vec')return arg();
    if(t==='\\bar'||t==='\\overline'){const a=arg();return gate&&/dot|plus/.test(a)?a+', whole bar':t==='\\overline'?'mean '+a:a+' bar'}
    if(t.startsWith('\\ce{'))return chem(t.slice(4,-1));
    if(t.startsWith('\\text{')){const src=t.slice(6,-1);return UNIT[src]||TXT[src]||(/^(OR|AND|NOT|NAND|NOR)$/.test(src)?src+' gate':src.replace(/ in L$/,' in litres').replace(/ in kg$/,' in kilograms').replace(/\bmol\b/g,'mole'))}
    if(t==='\\begin'||t==='\\end'){raw();return''}
    if(t==='\\left'||t==='\\right'||t==='&')return'';
    if(t==='\\int'){let lo,hi;if(T[i]==='_'){i++;lo=arg();i++;hi=arg()}return'the integral'+(lo?` from ${lo} to ${hi}`:'')+' of'}
    if(t==='\\sum'&&T[i]==='_'){i++;const lo=arg();let hi='';if(T[i]==='^'){i++;hi=arg()}return`the sum from ${lo} to ${hi} of`}
    if(t==='\\lim'){i++;return'the limit, as '+arg()+', of'}
    if(t==='\\hat')return arg()+' cap';
    if(t==='\\times')return vec?'cross':'times';if(t==='\\cdot')return vec||gate?'dot':'times';
    if(t[0]==='\\'){const n=t.slice(1);return n in CMD?CMD[n]:GK.includes(n)?n:'?'+n}
    if(t==='{'){const r=seq('}');i++;return r}
    if(t==='|'){const r=seq('|');i++;return'the size of '+r+','}
    const P={'=':'equals','+':'plus','-':'minus','<':'is less than','>':'is greater than','/':'over','(':', bracket','[':', bracket',')':', bracket closed,',']':', bracket closed,',"'":'dash',':':':',',':',','×':'times'};
    if(t in P)return P[t];
    return/[A-Z]/.test(t)&&both(t)?'capital '+t:t==='a'?'a\u0001':t;
  }
  function seq(end){
    const o=[];
    while(i<T.length&&T[i]!==end){
      if(T[i]==='_'){i++;const save=i,src=raw();if(SUB[src])o.push(SUB[src]);else if(/^\\text/.test(src)){i=save;o.push(arg())}else{i=save;o.push(arg())}}
      else if(T[i]==='^'&&T[i+1]==='\\circ'||T[i]==='^'&&T[i+1]==='{'&&T[i+2]==='\\circ'&&T[i+3]==='}'){i+=T[i+1]==='{'?4:2;o.push(sub==='C'?'standard':'degrees')}
      else if(T[i]==='('&&fn(T,i,sub,o)){i++;const r=seq(')');i++;o.push('of '+r+(T[i]==='='||T[i]===undefined||T[i]===')'?'':T[i]==='P'||T[i]==='\\,'&&T[i+1]==='P'?', times':','))}
      else if(T[i]==='^'){i++;const p=arg();if(sub==='M'&&p==='minus 1'){o.push('inverse');continue}o.push(p==='2'?'squared':p==='3'?'cubed':'to the power '+p+(p.split(' ').length>1?',':''))}
      else{
        const st=T[i],big=st==='\\frac'||st==='\\dfrac'||st==='\\sqrt',pre=o.filter(Boolean).slice(-2).join(' '),w=atom();
        const times=big&&!/^(half|one third|two thirds|four thirds|two fifths|three halves)$/.test(w);
        if(times&&pre&&!/((sine|cos|tan|cot) (squared|inverse)|log$|equals|plus|minus|over|times|dot|cross|of|so|by|than|to|approximately|bracket|closed|sine|cos|tan|,|:)[, ]*$/.test(pre))o.push('times');
        if(times&&/(sine|cos|tan|cot|log)( squared| inverse)?$/.test(pre))o.push('of');
        o.push(w);
        const nx=T[i];
        if(st==='\\frac'&&times&&nx!==undefined&&nx!==end&&(/^[A-Za-z0-9]/.test(nx)||(nx[0]==='\\'&&(GK.includes(nx.slice(1))||['\\Delta','\\frac','\\sqrt'].includes(nx)))))o.push(', times');
      }
    }
    return o.filter(Boolean).join(' ');
  }
  let s=seq();
  return s.replace(/dash dash/g,'double dash').replace(/\s+/g,' ').replace(/ ,/g,',').replace(/ :/g,':').replace(/(, ?)+/g,', ').replace(/equals, /g,'equals ').replace(/(over|of|times|plus|minus), bracket/g,'$1 bracket').replace(/^, |[, ]+$/g,'').trim();
}
const TXT={'(near point)':'for the near point','(infinity)':'for the image at infinity',in:'inside',pm:'picometres',J:'joules',L:'litres',kg:'kilograms'};
/* f(x) and P(A) read as "of"; n(n+1) stays a product */
function fn(T,i,sub,o){const p=T[i-1],n=T[i+1];if(/by d [a-z]$/.test(o.join(' ')))return true;if(p==='F'&&n==='x')return true;if(sub!=='M')return false;return/^[fgFPEpq']$/.test(p||'')||(p==='n'&&/^[ABSE]$/.test(n))||(p==='h'&&n==='y')}
/* Chemical equations: symbol by symbol */
const COND={Ni:'nickel',Pd:'palladium','alkaline KMnO4':'alkaline potassium permanganate','H+':'acid',CaO:'soda lime','373 K':'at 373 kelvin'};
function chem(s){
  const one=w=>{
    if(w==='+')return'plus';if(w==='->')return'gives';if(w==='<=>')return'is in equilibrium with';
    const e=w.match(/^(\d*)e-$/);if(e)return e[1]?e[1]+' electrons':'an electron';
    let q='';w=w.replace(/\^(\d*)([+-])$/,(m,n,c)=>{q=(n?' '+n:'')+(c==='+'?' plus':' minus');return''}).replace(/([A-Za-z0-9)\]])([+-])$/,(m,a,c)=>{q=c==='+'?' plus':' minus';return a});
    return w.replace(/^-|-$/g,'').replace(/\(([A-Z][A-Za-z0-9]*)\)(\d)/g,(m,a,n)=>`,${a};${n};`).replace(/[()\[\]{}_]/g,' ').replace(/=/g,'~').replace(/-/g,',').replace(/\*/g,'^')
      .replace(/\d+|[A-Za-z]/g,m=>' '+(m==='a'?'a\u0001':m)).replace(/; (\d);/g,(m,n)=>({2:' twice,',3:' thrice,'}[n]||` ${n} times,`)).replace(/~/g,' double bond ').replace(/\^/g,' dot ').replace(/, *,/g,',').replace(/,$/,'').trim()+q;
  };
  return s.replace(/->\[(.*?)\]/g,(m,c)=>'-> @'+(COND[c]||c).replace(/ /g,'_')).split(/\s+/).map(w=>w[0]==='@'?(w.startsWith('@at_')?'':'with ')+w.slice(1).replace(/_/g,' ')+',':one(w)).join(' ').replace(/gives (with|at)/g,'gives, $1');
}
/* Notes: symbols and units into words */
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'minus ','⁺':'plus','ⁿ':'n','ˣ':'x','ᵃ':'a','ᵇ':'b','ᶜ':'c'};
const LOW={'₀':'zero','₁':'1','₂':'2','ₑ':'e','ₓ':'x','ₕ':'h','ₖ':'k','ₗ':'l','ₙ':'n','ₚ':'p','ₛ':'s','ᵣ':'r'};
const GR={'Δ':'delta','α':'alpha','β':'beta','γ':'gamma','ε':'epsilon','η':'eta','θ':'theta','λ':'lambda','μ':'mu','ν':'nu','π':'pi','ρ':'rho','σ':'sigma','τ':'tau','φ':'phi','χ':'chi','ω':'omega','½':'half ','⅔':'two thirds ','×':' times ','÷':' divided by ','≫':' is much greater than ','≪':' is much less than ','∝':' is proportional to ','√':'the square root of ','=':' equals ','±':' plus or minus ','°':' degrees','<':' is less than ','>':' is greater than ','−':' minus ','…':' and so on','ā':'A bar ','′':' dash ','″':' double dash ','≥':' is greater than or equal to ','∩':' intersection ','κ':'kappa','·':' times '};
const NU=[['J s','joule second'],['g/mL','grams per millilitre'],['g/mol','grams per mole'],['mol/L','moles per litre'],['S/cm','siemens per centimetre'],['C/mol','coulombs per mole'],['kg/m³','kilograms per cubic metre'],['K kg/mol','kelvin kilogram per mole'],['J/(K mol)','joules per kelvin mole'],['J/K','joules per kelvin'],['Ω m','ohm metre'],['Ω','ohm'],['N m²/kg²','newton metre squared per kilogram squared'],['N m²/C²','newton metre squared per coulomb squared'],['N m²/C','newton metre squared per coulomb'],['m²/(V s)','metre squared per volt second'],['kg m/s','kilogram metre per second'],['J/(kg K)','joules per kilogram kelvin'],['T m/A','tesla metre per ampere'],['N/m²','newton per square metre'],['J/m²','joule per square metre'],['J/m³','joule per cubic metre'],['J/kg','joule per kilogram'],['kg/mol','kilograms per mole'],['MeV/c²','M E V per C squared'],['km/s','kilometres per second'],['m/s','metres per second'],['rad/s','radians per second'],['rad/m','radians per metre'],['V/m','volt per metre'],['N/m','newton per metre'],['N/C','newton per coulomb'],['A/m','ampere per metre'],['C/s','coulomb per second'],['J/C','joule per coulomb'],['Pa s','pascal second'],['N m','newton metre'],['N s','newton second'],['C m','coulomb metre'],['m⁻¹','per metre']];
function note(s,sub='P'){
  if(sub==='C')s=s.replace(/(^|[^\d.])([123])°/g,(m,a,n)=>a+['primary','secondary','tertiary'][n-1]).replace(/C=O/g,'C double bond O').replace(/\b(pH|pKa|pKb|pOH|STP|RNA|DNA|IUPAC|CH)\b/g,m=>[...m].join(' ').replace('a','A')).replace(/\b1 atm\b/g,'1 atmosphere').replace(/\batm\b/g,'atmospheres').replace(/per mol\b/g,'per mole').replace(/(\d) K\b/g,'$1 kelvin').replace(/(\d) L\b/g,'$1 litres').replace(/ in mL/g,' in millilitres').replace(/-(ane|ene|yne)\b/g,'$1');
  if(sub==='M')s=s.replace(/Ax \+ By/g,'A x + B y').replace(/ln\b/g,'log').replace(/\b(ax|bx|ab|bh|lbh|2al|rl|np|npq|na|qn|pn|dx|dy|dt|cf|xy|xi|yj|zk|ib|AAA|SSS|SAS|DE|BC|PT|AB|CD|PC)\b/g,m=>[...m].join(' ')).replace(/πrl/g,'π r l').replace(/πr/g,'π r').replace(/\|([^|]*)\|/g,'the size of $1').replace(/ \| /g,' given ');
  s=' '+s.replace(/_/g,' ').replace(/[\[\]]/g,'').replace('+x','plus x').replace('+q','plus q').replace('in m,','in metres,').replace('n₂₁','n 21').replace(/ – /g,' ')+' ';
  if(sub!=='M')for(const[a,b]of NU)s=s.replace(new RegExp('(^|[ (])'+a.replace(/[()\/]/g,'\\$&')+'(?=[ .,;)])','g'),'$1'+b);
  s=s.replace(/(\d|\)) C(?=[ .,;)])/g,(m,a)=>a+' coulomb').replace(/(\d) V(?=[ .,;)])/g,'$1 volts').replace(/(\d) W(?=[ .,;)])/g,'$1 watts').replace(/(\d) Hz/g,'$1 hertz').replace(/(\d) J(?=[ .,;)\/])/g,'$1 joules').replace(/([⁰¹²³⁴-⁹]) J(?=[ .,;)])/g,'$1 joules').replace(/([⁰¹²³⁴-⁹]) C(?=[ .,;)])/g,'$1 coulomb').replace(/([⁰¹²³⁴-⁹]) m(?=[ .,;)])/g,'$1 metres').replace(/(\d) cm/g,'$1 centimetres').replace(/(\d) eV/g,'$1 electron volts').replace(/ in nm/g,' in nanometres').replace(/(\d) s(?=[ ;])/g,'$1 seconds').replace(/(\d) h\./g,'$1 hours.').replace(/MeV/g,'M E V').replace(/kWh/g,'kilowatt hour').replace(/1\/T/g,'1 over T');
  s=s.replace(/[⁰¹²³⁴-⁹⁻⁺ⁿˣᵃᵇᶜ]+/g,m=>m==='²'?' squared ':m==='³'?' cubed ':' to the power '+[...m].map(c=>SUP[c]).join('')+' ');
  s=s.replace(/[₀-₉ₑₓₕₖₗₙₚₛᵣ]/g,c=>' '+(LOW[c]||(c>='₀'&&c<='₉'?c.charCodeAt(0)-0x2080:c))+' ').replace(/(\w)–(\w)/g,'$1 $2');
  s=s.replace(/[^\x00-\x7f]|[=<>]/g,c=>c in GR?' '+GR[c]+' ':c).replace(/ \+ /g,' plus ').replace(/(\w|\)) ?\/ ?(?=[\w(])/g,'$1 over ').replace(/[()]/g,', ');
  s=s.replace(/\b(2?mK|MR|ML|MA|kx|kR|NAB|NIA|NBA|KC|IR|UV|Pt|Ir|qvB|ck|gh|Kg)\b/g,m=>[...m].join(' ')).replace(/\ba(?= equals|\.)/g,'A').replace(/\bhp\b/g,'horsepower').replace(/\bPa\b/g,'pascals').replace(/eV:/g,'electron volts:');
  return s.replace(/\b1 volts/g,'1 volt').replace(/–/g,' ').replace(/\s+/g,' ').replace(/ ([.,;:])/g,'$1').replace(/([,;:])[,. ]*(?=[.,])/g,'').trim();
}
