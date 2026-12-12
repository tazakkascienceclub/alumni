/* ===== ISI DI SINI: kosong = tampil "Belum diisi" ===== */
const CONFIG = {
  email: "",
  phone: "",
  website: "",
  social: "",
  institutionHistory: ""
};
/* ====================================================== */
(function(){
const PAGES=['home','article','team','inst','gallery','contact','testi','dash'];
const NAMES=["Fikri Fatih Firdaus","Agung Putra Edtri","Waif Zuhair Yadera","Muhammad Fadhil Widiansyah","Muhammad Liwaul Karamah Budiman","Naufal Afkar Ramadhan"];
const IMGS=[{src:'img/logo.png',cat:'identity',n:0},{src:'img/fig1.jpg',cat:'method',n:1},{src:'img/fig2.jpg',cat:'method',n:2},{src:'img/fig3.jpg',cat:'result',n:3}];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang=I18N[store.get('lang')]?store.get('lang'):'id';
let page='home', metric=1, minArt=1, picked=new Set(['M9','M1']), galCat='all';
const U=()=>I18N[lang], T=()=>TX[lang];
const smooth=()=>reduced?'auto':'smooth';
const escH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function head(t,sub){return `<header class="phead"><h1>${t}</h1>${sub?`<p>${sub}</p>`:''}</header>`;}
function caution(){return `<aside class="caution reveal"><h3>${U().caution}</h3><p>${U().cautionText}</p></aside>`;}
const stat=(n,l,suf='')=>`<div class="stat card reveal"><b data-count="${n}" data-suf="${suf}">${n}${suf}</b><span>${l}</span></div>`;

/* Ilustrasi: dari gerbang pondok, melalui jalur strategi, ke masyarakat bebas */
function art(){
 const u=U(), dots=[0,1,2,3,4].map(i=>`<circle r="6" class="traveller"><animateMotion dur="7s" begin="-${i*1.4}s" repeatCount="indefinite" path="M110 190 C190 ${110+i*40} 270 ${270-i*40} 380 170"/></circle>`).join('');
 return `<svg class="heroart" viewBox="0 0 480 300" direction="ltr" role="img" aria-label="${u.pondok} → ${u.free}">
 <g class="pondok"><path d="M30 230V150q0-45 45-70 45 25 45 70v80z"/><path class="door" d="M58 230v-48q0-17 17-28 17 11 17 28v48z"/><path class="moon" d="M78 50a14 14 0 1 0 8 22 11 11 0 0 1-8-22z"/></g>
 <path class="route" d="M110 190C190 150 270 230 380 170"/>${reduced?'':dots}
 <g class="city"><rect x="350" y="130" width="30" height="100"/><rect x="386" y="95" width="34" height="135"/><rect x="426" y="150" width="28" height="80"/><path d="M393 108h20M393 122h20M393 136h20M357 145h16M357 159h16M432 164h16"/><circle class="signal" cx="403" cy="70" r="10"/><circle class="signal s2" cx="403" cy="70" r="20"/></g>
 <path class="ground" d="M10 231h460"/>
 <text x="75" y="258">${u.pondok}</text><text x="405" y="258">${u.free}</text></svg>`;
}

const R={
home(){const u=U();
 const top=DATA.t1.slice(0,4);
 return `<section class="hero"><div class="wrap herogrid"><div><p class="eyebrow">${u.eyebrow}</p><h1>${u.heroTitle}</h1><p class="lead">${u.heroText}</p>
 <p class="btns"><a class="btn gold" href="#article">${u.readArticle}</a><a class="btn ghost" href="#dash">${u.openDash}</a></p></div>${art()}</div>
 <svg class="waves" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path class="w1" d="M0 45q180-40 360 0t360 0 360 0 360 0 360 0v45H0z"/><path class="w2" d="M0 60q180-30 360 0t360 0 360 0 360 0 360 0v30H0z"/></svg></section>
 <div class="wrap">
 <h2>${u.keyNums}</h2><div class="stats">${stat(27,u.k1)}${stat(486,u.k2)}${stat(81,u.k3,'%')}${stat(23,u.k4)}</div>
 ${caution()}
 <h2>${u.flow}</h2><ol class="flow">${[1,2,3,4].map(i=>`<li class="card reveal"><i>${i}</i><h3>${u['f'+i+'t']}</h3><p>${u['f'+i+'d']}</p></li>`).join('')}</ol>
 <h2>${u.topProblems}</h2><div class="card mini reveal">${top.map(r=>`<div class="mrow"><span>${T().problems[r[0]]}</span><div class="track"><div style="inline-size:${r[1]/26*100}%"></div></div><b>${r[1]}</b></div>`).join('')}<small>${u.srcT1}</small></div>
 <div class="cta reveal"><div><h2>${u.ctaT}</h2><p>${u.ctaD}</p></div><a class="btn gold" href="#dash">${u.openDash}</a></div></div>`;
},
article(){const u=U(), secs=Article.render(lang);
 const toc=secs.map(s=>{let h=`<button data-go="${s.id}">${s.n?`<bdi>${s.n}</bdi>. `:''}${s.t}</button>`;
  if(s.n===4) h+=T().chapters[3].b.filter(b=>b[0]==='h').map(b=>`<button class="sub" data-go="s${b[1].replace('.','-')}"><bdi>${b[1]}</bdi> ${b[2]}</button>`).join('');
  return h;}).join('');
 return `<div class="wrap artgrid"><nav class="toc" aria-label="${u.toc}"><details ${innerWidth>900?'open':''}><summary>${u.toc}</summary>${toc}</details></nav>
 <article class="paper"><header><h1>${T().title}</h1><p class="by">${NAMES.map(n=>`<bdi>${n}</bdi>`).join(' · ')}</p><p class="by">${u.instSub}, ${u.instName} · ${u.address} · 2026</p><p class="tnote">${u.translated}</p></header>
 ${secs.map(s=>`<section id="${s.id}"><h2>${s.n?`<small>${u.chapter} ${s.n}</small>`:''}${s.t}</h2>${s.html}</section>`).join('')}</article></div>`;
},
team(){const u=U();
 return `<div class="wrap">${head(u.teamTitle,u.compiledBy+' · '+u.instName)}<div class="grid3">${NAMES.map((n,i)=>`<div class="card person reveal"><span class="avatar a${i}" aria-hidden="true">${n.split(' ').slice(0,2).map(w=>w[0]).join('')}</span><h3><bdi>${n}</bdi></h3><p>${u.member}</p></div>`).join('')}</div>
 <div class="card info reveal"><h2>${u.info}</h2><dl><dt>${u.iTitle}</dt><dd>${T().title}</dd><dt>${u.iInst}</dt><dd>${u.instSub}, ${u.instName}</dd><dt>${u.iYear}</dt><dd>2026</dd><dt>${u.iLoc}</dt><dd>${u.locText}</dd><dt>${u.keywords}</dt><dd class="chips">${T().keywords.map(k=>`<span>${k}</span>`).join('')}</dd></dl></div></div>`;
},
inst(){const u=U(), f=(a,b)=>`<div class="card reveal"><h3>${a}</h3><p>${b}</p></div>`;
 return `<div class="wrap"><div class="insthead"><img src="img/logo.png" alt="${u.logoAlt}" width="170" height="170"><div>${head(u.instName,u.instSub)}</div></div>
 <div class="grid3">${f(u.factLoc,u.address)}${f(u.factUnit,u.instSub)}${f(u.factRole,u.factRoleD)}${f(u.factNext,u.factNextD)}${f(u.factHist,CONFIG.institutionHistory?escH(CONFIG.institutionHistory):`<em class="empty">${u.empty}</em>`)}</div></div>`;
},
gallery(){const u=U();
 return `<div class="wrap">${head(u.galleryTitle)}<div class="filters">${['all','identity','method','result'].map(c=>`<button data-cat="${c}" aria-pressed="${c===galCat}">${c==='all'?u.all:u['cat_'+c]}</button>`).join('')}</div>
 <div class="gallery">${IMGS.filter(m=>galCat==='all'||m.cat===galCat).map(m=>`<button class="card shot reveal" data-img="${m.n}"><span><img src="${m.src}" alt="${cap(m.n)}"></span><b>${cap(m.n)}</b><small>${u['cat_'+m.cat]}</small></button>`).join('')}</div></div>`;
},
contact(){const u=U();
 const items=[[u.email,CONFIG.email],[u.phone,CONFIG.phone],[u.web,CONFIG.website],[u.social,CONFIG.social],[u.addr,u.instName+', '+u.address]];
 return `<div class="wrap">${head(u.contactTitle)}<div class="grid3">${items.map(([k,v])=>`<div class="card contact reveal"><h3>${k}</h3><p>${v?`<bdi>${escH(v)}</bdi>`:`<em class="empty">${u.empty}</em>`}</p><button class="btn small" data-copy="${escH(v)}" ${v?'':'disabled'}>${u.copy}</button></div>`).join('')}</div></div>`;
},
testi(){return Testi.html(U());},
dash(){const u=U();
 return `<div class="wrap">${head(u.dashTitle)}<div class="stats six">${stat(27,u.d1)}${stat(486,u.d2)}${stat(457,u.d3)}${stat(15,u.d4)}${stat(17,u.d5)}${stat(395,u.d6)}</div>${caution()}
 <div class="card panel"><h2>${u.matcher}</h2><p>${u.matcherD}</p><div class="chips pick">${DATA.t1.map(r=>`<button data-pick="${r[0]}" aria-pressed="${picked.has(r[0])}"><bdi>${r[0]}</bdi> ${T().problems[r[0]]}</button>`).join('')}</div><div id="match" aria-live="polite"></div></div>
 <div class="card panel"><h2>${u.cProblems}</h2><div class="filters"><button data-metric="1" aria-pressed="${metric===1}">${u.byArt}</button><button data-metric="2" aria-pressed="${metric===2}">${u.byPart}</button></div>
 <label class="range">${u.minArt}: <b id="minv">${minArt}</b><input type="range" id="min" min="1" max="12" value="${minArt}"></label><div id="ch1"></div></div>
 <div class="two"><div class="card panel"><h2>${u.cDir}</h2><div id="ch2"></div></div><div class="card panel"><h2>${u.cFam}</h2><div id="ch3"></div></div></div>
 <p class="legend"><span class="sw"></span>${u.active}<span class="sw passive"></span>${u.passive} · ${u.overlap}</p>
 <div class="card panel"><h2>${u.cQuant}</h2><div class="stats">${[['13.5',u.q1],['54',u.q2],['50',u.q3],['40.6',u.q4]].map(q=>`<div class="stat"><b>${lang==='id'?q[0].replace('.',','):q[0]}%</b><span>${q[1]}</span></div>`).join('')}</div><p>${u.q5} <bdi dir="ltr">R<sup>2</sup> = 0.007; p = 0.767</bdi></p></div>
 <h2>${u.dataTables}</h2>${[1,2,3].map(n=>`<details class="card dt" ${n===1?'open':''}><summary>${u.table} ${n}. ${T().tables[n-1]}</summary>${Article.table(n,T())}<p class="tnote">${T().notes[n-1]}</p></details>`).join('')}</div>`;
}
};
const cap=n=>n===0?U().logoAlt:`${U().figure} ${n}. ${T().figures[n-1]}`;

function drawMatch(){
 const u=U(), fams=DATA.t3.slice(0,5), sel=DATA.t1.filter(r=>picked.has(r[0]));
 const none=sel.filter(r=>!r[3]);
 $('#match').innerHTML=`<div class="fams">${fams.map(f=>{const hit=sel.filter(r=>f[4].includes(r[0]));return `<div class="fam ${hit.length?'on':''}"><b><bdi>${f[0]}</bdi></b><span>${T().families[f[0]][0]}</span><small><bdi dir="ltr">${hit.map(r=>r[0]).join(', ')||'–'}</bdi></small></div>`}).join('')}</div>
 <p class="score"><b><bdi dir="ltr">${sel.length-none.length} / ${sel.length}</bdi></b> ${u.answered}</p>
 ${none.length?`<p class="warn">${u.noActive} ${none.map(r=>`<bdi>${r[0]}</bdi> (${T().problems[r[0]]})`).join(', ')}. ${u.needHelp}</p>`:''}`;
}
function drawCharts(){
 if(page!=='dash')return; const u=U(), rtl=lang==='ar';
 Charts.bars($('#ch1'),DATA.t1.filter(r=>r[1]>=minArt).sort((a,b)=>b[metric]-a[metric]).map(r=>({label:T().problems[r[0]],value:r[metric],tip:`${r[0]} · ${T().problems[r[0]]}: ${r[1]} ${u.byArt}, ${r[2]} ${u.byPart}`})),rtl);
 Charts.bars($('#ch2'),DATA.t2.map((r,i)=>({label:T().directions[i][0],value:r[0],passive:i>2,tip:`${T().directions[i][1]} · ${r[0]} ${u.byArt}, ${r[1]} ${u.byPart}`})),rtl);
 Charts.bars($('#ch3'),DATA.t3.map(r=>({label:r[0]+' '+T().families[r[0]][0],value:r[1],passive:r[0][0]==='P',tip:`${r[0]}: ${r[1]} ${u.byArt}, ${r[2]} ${u.byPart} (${r[3]})`})),rtl);
}
function countUp(el){
 if(reduced)return; const end=+el.dataset.count, s=el.dataset.suf; let t0;
 const step=t=>{t0=t0||t;const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(step);};
 requestAnimationFrame(step);
}
let io;
function effects(){
 if(io)io.disconnect();
 if(reduced||!('IntersectionObserver'in window))return;
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const c=$('[data-count]',e.target);if(c)countUp(c);io.unobserve(e.target);}}),{threshold:.15});
 $$('.reveal').forEach(e=>io.observe(e));
}
function chrome(){
 const u=U(), d=document.documentElement;
 d.lang=lang; d.dir=lang==='ar'?'rtl':'ltr'; document.title=u.siteName;
 $('#brandname').textContent=u.siteName;
 $('#links').innerHTML=PAGES.map(p=>`<a href="#${p}" ${p===page?'aria-current="page"':''}>${u['nav_'+p]}</a>`).join('');
 $$('#langs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
 $('#burger').setAttribute('aria-label',u.menu); $('#themebtn').setAttribute('aria-label',u.theme);
 $('#foot').textContent=u.footer;
 $('#lbclose').setAttribute('aria-label',u.close);$('#lbprev').setAttribute('aria-label',u.prev);$('#lbnext').setAttribute('aria-label',u.next);
}
function render(keep){
 Charts.hide(); Testi.stop(); closeLB(); chrome(); window.__lang=lang;
 const main=$('#main'); main.innerHTML=R[page]();
 main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter');
 if(page==='dash'){drawMatch();drawCharts();}
 if(page==='testi')Testi.init();
 if(!keep)scrollTo(0,0);
 effects(); progress();
}
function route(){const h=location.hash.slice(1);page=PAGES.includes(h)?h:'home';$('#links').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');render();}
function progress(){
 const bar=$('#progress'); bar.hidden=page!=='article'; if(page!=='article')return;
 const a=$('.paper'), total=a.offsetHeight-innerHeight, p=Math.max(0,Math.min(1,-a.getBoundingClientRect().top/Math.max(1,total)));
 bar.firstElementChild.style.inlineSize=p*100+'%';
 let cur='abs'; $$('.paper section[id], .paper h3[id]').forEach(s=>{if(s.getBoundingClientRect().top<140)cur=s.id;});
 $$('.toc [data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===cur));
}
/* Lightbox */
let lbI=-1,lbList=[],lbFrom;
function openLB(n){
 lbList=page==='gallery'?IMGS.filter(m=>galCat==='all'||m.cat===galCat):IMGS.filter(m=>m.n);
 lbI=lbList.findIndex(m=>m.n===n); lbFrom=document.activeElement; showLB(); $('#lb').hidden=false; document.body.style.overflow='hidden'; $('#lbclose').focus();
}
function showLB(){const m=lbList[lbI];$('#lbimg').src=m.src;$('#lbimg').alt=cap(m.n);$('#lbcap').textContent=cap(m.n)+` (${lbI+1}/${lbList.length})`;}
function closeLB(){const l=$('#lb');if(!l||l.hidden)return;l.hidden=true;document.body.style.overflow='';if(lbFrom&&lbFrom.isConnected)lbFrom.focus();}
const move=d=>{lbI=(lbI+d+lbList.length)%lbList.length;showLB();};

document.addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b){if(e.target.id==='lb')closeLB();return;}
 const d=b.dataset;
 if(d.lang){lang=d.lang;store.set('lang',lang);render(true);}
 else if(b.id==='themebtn'){const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.dataset.theme=dark?'light':'dark';store.set('theme',r.dataset.theme);}
 else if(b.id==='burger'){const o=$('#links').classList.toggle('open');b.setAttribute('aria-expanded',o);}
 else if(d.go){document.getElementById(d.go).scrollIntoView({behavior:smooth()});if(innerWidth<=900)$('.toc details').open=false;}
 else if(d.ref){document.getElementById('ref'+d.ref).scrollIntoView({behavior:smooth(),block:'center'});$$('.refs li').forEach(l=>l.classList.remove('hl'));document.getElementById('ref'+d.ref).classList.add('hl');}
 else if(d.img!==undefined)openLB(+d.img);
 else if(d.cat){galCat=d.cat;render(true);}
 else if(d.metric){metric=+d.metric;$$('[data-metric]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawCharts();}
 else if(d.pick){picked.has(d.pick)?picked.delete(d.pick):picked.add(d.pick);b.setAttribute('aria-pressed',picked.has(d.pick));drawMatch();}
 else if(d.copy){const done=t=>{b.textContent=t;setTimeout(()=>b.textContent=U().copy,2000);};
   (navigator.clipboard?navigator.clipboard.writeText(d.copy):Promise.reject()).then(()=>done(U().copied),()=>done(U().copyFail));}
 else if(b.id==='lbclose')closeLB(); else if(b.id==='lbprev')move(-1); else if(b.id==='lbnext')move(1);
});
document.addEventListener('input',e=>{if(e.target.id==='min'){minArt=+e.target.value;$('#minv').textContent=minArt;drawCharts();}});
document.addEventListener('keydown',e=>{
 if($('#lb').hidden)return; const rtl=lang==='ar';
 if(e.key==='Escape')closeLB(); if(e.key==='ArrowRight')move(rtl?-1:1); if(e.key==='ArrowLeft')move(rtl?1:-1);
 if(e.key==='Tab'){const f=$$('#lb button'),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();}
});
let rt,lastW=innerWidth;
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==lastW){lastW=innerWidth;drawCharts();}},150);});
addEventListener('scroll',progress,{passive:true});
addEventListener('hashchange',route);
const th=store.get('theme'); if(th)document.documentElement.dataset.theme=th;
route();
})();
