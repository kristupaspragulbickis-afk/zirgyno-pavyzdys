// Behaviour every garage site shares, already tested. It draws nothing: all HTML and looks are in app.js and style.css.
const Base=(()=>{
const G={"id": "minija", "name": "Minijos žirgynas", "phone": "+370 684 93060", "tel": "tel:+37068493060", "map": "https://www.google.com/maps/search/?api=1&query=Minijos+zirgynas+Mila%C5%A1ai%C4%8Diai", "reviewsUrl": "https://www.google.com/maps/search/?api=1&query=Minijos+zirgynas+Mila%C5%A1ai%C4%8Diai", "rating": 4.9, "reviews": 29, "facebook": "https://www.facebook.com/minijoszirgai/", "instagram": "", "whatsapp": "", "hours": []},$=s=>document.querySelector(s),key='uzklausa-'+G.id,KEYS=['message','car','name','phone'];
let lang='lt',S={};
try{lang=localStorage.lang||'lt';S=JSON.parse(sessionStorage[key]||'{}')}catch{}
if(!T[lang])lang='lt';if(!S||typeof S!=='object'||Array.isArray(S))S={};
const save=()=>{try{sessionStorage[key]=JSON.stringify(S)}catch{}};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// Lithuanian public holidays: the page must not promise that the garage is open.
const holiday=d=>{const y=d.getFullYear(),a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114,monday=new Date(y,(n/31|0)-1,n%31+2);
 return d.toDateString()===monday.toDateString()||['1-1','2-16','3-11','5-1','6-24','7-6','8-15','11-1','11-2','12-24','12-25','12-26'].includes(d.getMonth()+1+'-'+d.getDate())};
// [{days,time,lunch,today}], one for each line of opening hours, in the words of the chosen language.
const hours=(now=new Date())=>G.hours.map(([days,from,to,lunch],i)=>({days:T[lang].days[i],time:from?T[lang].span(from,to):T[lang].closed,lunch:lunch?T[lang].lunch(...lunch):'',today:days.includes(now.getDay())&&!holiday(now)}));
const today=(now=new Date())=>{const t=T[lang],[,from,to]=G.hours.find(h=>h[0].includes(now.getDay()));return holiday(now)?t.todayHol:from?t.today(t.span(from,to)):t.todayNo};
// A photo in three widths: photos/x-480.jpg, x-800.jpg, x.jpg (made by mazesnes.sh). sizes = how wide it is on the page. first = the opening photo.
const pic=(name,sizes,{alt='',w=1200,h=800,first=false}={})=>`<img src="photos/${name}.jpg" srcset="photos/${name}-480.jpg 480w,photos/${name}-800.jpg 800w,photos/${name}.jpg ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${first?'fetchpriority="high" decoding="sync"':'loading="lazy" decoding="async"'}>`;
// Draws the page again in every language. Buttons with data-lang switch it. draw(texts, language) writes the HTML and calls Base.form.
let draw;
const show=()=>{document.documentElement.lang=lang;draw(T[lang],lang);for(const b of document.querySelectorAll('[data-lang]')){b.setAttribute('aria-pressed',b.dataset.lang===lang);b.onclick=()=>{lang=b.dataset.lang;try{localStorage.lang=lang}catch{}show();$(`[data-lang=${lang}]`).focus({preventScroll:true})}}};
const start=f=>{draw=f;show();if(location.hash.length>1)document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()};
// The request form. In the HTML: fields named message, car, name, phone and, for each, an empty element data-err="car" below it.
// marked() gives the list of things the customer picked elsewhere; then the description is optional. sent(data) shows the result.
function form(f,{marked=()=>[],sent}){
 const t=T[lang],E={message:'eMsg',car:'eCar',name:'eName',phone:'ePhone'},at=k=>f.elements[k],say=(k,x)=>{const e=f.querySelector(`[data-err=${k}]`);e.textContent=x;e.id='err-'+k;if(x){at(k).setAttribute('aria-invalid','true');at(k).setAttribute('aria-describedby',e.id)}else{at(k).removeAttribute('aria-invalid');at(k).removeAttribute('aria-describedby')}};
 f.noValidate=true;for(const k of KEYS){if(typeof S[k]==='string')at(k).value=S[k];say(k,'')}
 f.oninput=e=>{const k=e.target.name;if(!KEYS.includes(k))return;S[k]=e.target.value;save();if(e.target.hasAttribute('aria-invalid'))say(k,'')};
 f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(KEYS.map(k=>[k,at(k).value.trim()])),m=marked();
  const bad=KEYS.filter(k=>k==='message'?!v.message&&!m.length:k==='phone'?!/^[\d+()\s.\/-]+$/.test(v.phone)||v.phone.replace(/\D/g,'').length<8:!v[k]);
  for(const k of KEYS)say(k,bad.includes(k)?t[E[k]]:'');
  if(bad.length)return at(bad[0]).focus();
  sent({...v,marked:m,how:f.elements.how?.value||'phone'})};
 return{clearMessageError:()=>say('message','')}}
const forget=()=>{S={};save()};
// Other things to remember, such as what was marked: Base.keep('marks',[...]) and Base.kept('marks').
const keep=(k,v)=>{S['_'+k]=v;save()},kept=k=>S['_'+k];
// The phone's fixed buttons. Hidden with display:none where one of the given elements is on screen: moved off screen, iPhone Safari leaves a dark strip.
function dock(bar,...near){const f=()=>{const h=innerHeight;bar.hidden=near.some(s=>{const r=$(s)?.getBoundingClientRect();return r&&r.top<h-60&&r.bottom>0})};
 removeEventListener('scroll',dock.f);removeEventListener('resize',dock.f);dock.f=f;addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
return{G,esc,hours,today,holiday,pic,start,form,forget,keep,kept,dock,get lang(){return lang}}})();
