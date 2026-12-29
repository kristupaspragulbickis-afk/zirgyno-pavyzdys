// The page itself, made for Minijos žirgynas. The form field "car" holds the wished time, so that the shared form rules and tests fit.
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],rate=String(G.rating).replace('.',lang==='en'?'.':',');
const pic=(n,s,alt,o)=>Base.pic(n,s,{alt,...o}),topics=[t.camp,...t.more.map(x=>x[2])];
let age=Base.kept('age'),top=Base.kept('topic');if(!(age>=7&&age<=18))age=10;if(!(top>=0&&top<topics.length))top=0;
$('#app').innerHTML=`
<main id="top"><section class="open">
 <header><a class="name" href="#top"><img src="logotipas.svg" width="62" height="48" alt=""><span>Minijos<br>žirgynas</span></a><div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></header>
 <div class="say"><p class="demo">${t.demo}</p><h1>${t.h1}</h1><p>${t.lead}</p><p class="at"><a href="${G.tel}">${G.phone}</a><span>${t.addr}</span></p></div>
 <div class="arch">${pic('arka','(min-width:960px) 42vw,92vw',t.altHero,{first:true,w:1060,h:1228})}</div>
 <div class="age" id="age"><p class="q"><label for="years">${t.q}</label><output for="years" id="yearsOut"></output></p><input type="range" id="years" min="7" max="18" step="1" value="${age}"><div aria-live="polite"><h2 id="fitH"></h2><p id="fitP"></p></div><a class="go" href="#form" data-topic="0">${t.askCamp}</a></div>
</section>
<section class="camps" id="camps"><div class="intro"><h2>${t.campH}</h2><p>${t.campP}</p></div><div class="kid">${pic('vaikas','(min-width:960px) 40vw,100vw',t.altCamp)}</div>
 <div class="two">${t.camps.map(([n,a,l],i)=>`<article data-camp="${i}"><p class="mark">${t.suits}</p><h3>${n}</h3><p class="ages">${a}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('')}</div><p class="also">${t.also}</p></section>
<section class="day"><div class="dusk">${pic('siluetas','100vw',t.altDay)}</div><div class="plan"><h2>${t.dayH}</h2><dl>${t.day.map(([h,x])=>`<div><dt>${h}</dt><dd>${x}</dd></div>`).join('')}</dl><p>${t.eve}</p></div></section>
<section class="hall"><div><h2>${t.arenaH}</h2><p>${t.arenaP}</p></div><div class="wide">${pic('maniezas','100vw',t.altArena,{w:1752,h:1228})}</div></section>
<section class="more" id="more"><h2>${t.moreH}</h2><ul>${t.more.map(([a,b],i)=>`<li><h3>${a}</h3><p>${b}</p><a href="#form" data-topic="${i+1}">${t.ask}<span class="sr">: ${a}</span></a></li>`).join('')}</ul><div class="face">${pic('zirgas','(min-width:960px) 40vw,100vw',t.altHorse)}</div></section>
<section class="book" id="book"><div><h2>${t.formH}</h2><p>${t.formP}</p><p class="ring"><a href="${G.tel}">${G.phone}</a></p><p class="rate">${t.revP(rate,G.reviews)}<br><a href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></p></div>
 <div id="box"><form id="form"><fieldset><legend>${t.topic}</legend>${topics.map((x,i)=>`<button type="button" data-pick="${i}">${x}</button>`).join('')}</fieldset>
 <label for="car">${t.fCar}</label><input id="car" name="car" autocomplete="off" placeholder="${t.hCar}" maxlength="80"><p class="err" data-err="car"></p>
 <label for="message">${t.fMsg}</label><textarea id="message" name="message" rows="3" maxlength="1000" placeholder="${t.hMsg}"></textarea><p class="err" data-err="message"></p>
 <label for="name">${t.fName}</label><input id="name" name="name" autocomplete="name" maxlength="80"><p class="err" data-err="name"></p>
 <label for="phone">${t.fPhone}</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30"><p class="err" data-err="phone"></p>
 <button class="go" type="submit">${t.send}</button></form></div></section>
</main>
<footer id="contacts"><h2>${t.conH}</h2><div><p>${t.addr}</p><p>${t.conP}</p></div><p class="links"><a href="${G.tel}">${G.phone}</a><a href="mailto:minijoszirgai@gmail.com">minijoszirgai@gmail.com</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a></p><p class="demo">${t.demo}</p></footer>
<div class="dock" id="dock"><a href="${G.tel}">${t.call}</a><a href="#form">${t.ask}</a></div>`;
const r=$('#years'),kind=()=>age<10?0:age<13?1:2;
const show=()=>{const k=kind();r.style.setProperty('--p',(age-7)/11*100+'%');r.setAttribute('aria-valuetext',t.years(age));$('#yearsOut').textContent=t.years(age);if($('#fitH').textContent!==t.fit[k]){$('#fitH').textContent=t.fit[k];$('#fitP').textContent=t.fitP[k]}for(const a of all('[data-camp]'))a.classList.toggle('fits',k===1||+a.dataset.camp===(k?1:0))};
const topic=()=>{for(const b of all('[data-pick]'))b.setAttribute('aria-pressed',+b.dataset.pick===top)};
const choose=i=>{top=i;Base.keep('topic',i);topic()};
r.oninput=()=>{age=+r.value;Base.keep('age',age);show()};
for(const b of all('[data-pick]'))b.onclick=()=>choose(+b.dataset.pick);
for(const a of all('[data-topic]'))a.addEventListener('click',()=>{if($('#form'))choose(+a.dataset.topic)});
show();topic();
Base.form($('#form'),{marked:()=>top?[topics[top]]:[topics[top],t.childAge+': '+t.years(age)],sent:v=>{$('#box').innerHTML=`<div class="done" id="form" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.topic,topics[top]],...(top?[]:[[t.childAge,t.years(age)]]),[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'#age','#form','.age .go','.done','footer');
});
