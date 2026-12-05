/* main.js -- site code. Content and colours live in config.js; you shouldn't need to edit this file. */

// Apply settings from config.js
document.title=SITE.title;
if(SITE.favicon){let l=document.querySelector('link[rel~=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}l.href=SITE.favicon}
const VARS={accent:'--ac',background:'--bg',card:'--card',chip:'--chip',text:'--tx',muted:'--mu',line:'--ln'};
Object.entries(VARS).forEach(([k,v])=>{if(SITE.theme&&SITE.theme[k])document.documentElement.style.setProperty(v,SITE.theme[k])});

// Sanity-check projects.js (warnings appear in the browser console, F12)
const VIS=PROJECTS.filter(p=>!p.hidden),AVIS=ARTICLES.filter(a=>!a.hidden);
const _ids=PROJECTS.map(p=>p.id);
_ids.forEach((x,i)=>{if(!/^[\w-]+$/.test(x))console.warn('projects.js: id "'+x+'" should only use letters, numbers, - and _');if(_ids.indexOf(x)!==i)console.warn('projects.js: duplicate id "'+x+'"')});
const sliderOn=p=>typeof p.slider==='boolean'?p.slider:(typeof SLIDERS_ON==='undefined'?true:SLIDERS_ON);
const whenOff=typeof WHEN_SLIDER_OFF==='undefined'?'both':WHEN_SLIDER_OFF;
if(!['both','after'].includes(whenOff))console.warn('projects.js: WHEN_SLIDER_OFF should be "both" or "after" (got "'+whenOff+'")');
// media list as it will be shown: compare(...) becomes a slider, two images, or just the "after" image
const mediaOf=p=>(p.media||[]).flatMap(m=>{if(m.t!=='compare'||sliderOn(p))return[m];return whenOff==='after'?[{t:'img',src:m.b}]:[{t:'img',src:m.a},{t:'img',src:m.b}]});
const thumbOf=p=>{if(p.thumb)return p.thumb;const m=mediaOf(p).find(m=>m.t==='img'||m.t==='compare')||{};return m.src||m.a||''};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$('#app');
const profile=()=>`<div class="prof"><img class="av" src="${ME.avatar}" alt=""><h1>${ME.name}</h1><p>${ME.role}</p><p>&#10148; ${ME.loc}</p><div class="soc">${ME.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener"${l[2]?` title="${l[0]}"`:''}>${l[2]?`<img src="${l[2]}" alt="${l[0]}">`:l[0]}</a>`).join('')}</div></div>`;
$('#hdr').innerHTML=profile()+'<nav class="tabs"><a data-p="" href="#/">Portfolio</a><a data-p="articles" href="#/articles">Articles</a><a data-p="about" href="#/about">About</a></nav>';
let size=SITE.thumbSize||260;
const setSize=d=>{size=Math.min(520,Math.max(120,size+d));document.documentElement.style.setProperty('--s',size+'px')};
setSize(0);$('#zi').onclick=()=>setSize(60);$('#zo').onclick=()=>setSize(-60);

const chips=a=>a.map(x=>`<span class="chip">${x}</span>`).join('');
const mins=h=>Math.max(1,Math.round(h.replace(/<[^>]+>/g,' ').split(/\s+/).length/200));

const views={
 home:()=>`<div class="grid">${VIS.map(p=>`<a class="th" href="#/project/${p.id}"><img src="${thumbOf(p)}" alt="${p.title}"><span>${p.title}</span></a>`).join('')}</div>`,
 articles:()=>`<div class="list">${AVIS.map(a=>`<a class="row" href="#/article/${a.id}"><img src="${a.thumb}" alt=""><div><h3>${a.title}</h3><p>${a.html.replace(/<[^>]+>/g,' ').trim().slice(0,150)}...</p><div class="meta">Published: ${a.date} <b>Reading Time: ${mins(a.html)} minutes</b> ${chips(a.tags)}</div></div></a>`).join('')}</div>`,
 article:id=>{const a=AVIS.find(x=>x.id===id)||AVIS[0];return `<div class="art"><nav class="toc" id="toc"><h4>In this article</h4></nav><article class="post"><a class="back" href="#/articles">Back to Articles</a><h1>${a.title}</h1>${a.html}</article><div></div></div>`},
 about:()=>`<div class="about"><section><h2>Summary</h2><p class="sum">${ABOUT.summary}</p></section>
  <section><h2>Recommendations</h2><div class="rec" id="rec"></div><div class="dots" id="dots"></div></section>
  <section><h2>Software Knowledge</h2><div class="chips">${chips(ABOUT.software)}</div></section>
  <section><h2>Skills</h2><div class="chips">${chips(ABOUT.skills)}</div></section>
  <section><h2 class="c">Productions &amp; Experience</h2>${ABOUT.xp.map(x=>`<div class="xp"><img src="${x.img}" alt=""><div><h3>${x.title}</h3><p>${x.co}</p><p>${x.dates}</p><p>${x.text}</p></div></div>`).join('')}</section></div>`,
 project:id=>{const p=VIS.find(x=>x.id===id)||VIS[0];
  if(!p)return '<p style="padding:40px">No projects yet. Add one in projects.js.</p>';
  const m=mediaOf(p).map(m=>'<div class="m">'+(m.t==='compare'?`<div class="cmp"><img src="${m.b}" alt=""><img class="top" src="${m.a}" alt=""><div class="bar"></div>${m.labels?`<span class="lbl l">${m.labels[0]}</span><span class="lbl r">${m.labels[1]}</span>`:''}</div>`:m.t==='text'?`<div class="txt">${m.html}</div>`:m.t==='video'?`<video src="${m.src}" controls loop></video>`:m.t==='yt'?`<iframe src="https://www.youtube.com/embed/${m.id}" allowfullscreen></iframe>`:`<img src="${m.src}" alt="">`)+'</div>').join('');
  const st=Object.entries(p.stats||{}).filter(([k,v])=>v!==''&&v!=null).map(([k,v])=>`<div class="stat"><span>${k}:</span> ${/^https?:\/\//.test(v)?`<a href="${v}" target="_blank" rel="noopener">${v}</a>`:v}</div>`).join('');
  return `<div class="pv"${p.accent?` style="--ac:${p.accent}"`:''}><div class="viewer">${m}</div><div class="arrows"><button id="up" aria-label="Previous project" title="Previous project">&#9664;</button><button id="dn" aria-label="Next project" title="Next project">&#9654;</button></div><aside class="side">${profile()}<a class="close" href="#/">&larr; Back to portfolio</a><h3>${p.title}</h3>${p.desc?`<p class="d">${p.desc.replace(/\r?\n/g,'<br>')}</p>`:''}${(p.software||[]).length?`<h3>Software Used</h3><div class="chips">${chips(p.software)}</div>`:''}${st}</aside></div>`}
};

function initCmp(el){const top=el.querySelector('.top'),bar=el.querySelector('.bar');
 const set=x=>{const r=el.getBoundingClientRect(),p=Math.min(100,Math.max(0,(x-r.left)/r.width*100));top.style.clipPath='inset(0 '+(100-p)+'% 0 0)';bar.style.left=p+'%'};
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);set(e.clientX);el.onpointermove=e=>set(e.clientX)};
 el.onpointerup=()=>{el.onpointermove=null}}

function initToc(){const toc=$('#toc'),hs=$$('.post h2');
 hs.forEach(h=>{const a=document.createElement('a');a.href='#';a.textContent=h.textContent;a.onclick=e=>{e.preventDefault();h.scrollIntoView({behavior:'smooth'})};toc.appendChild(a)});
 const links=$$('#toc a'),spy=()=>{let c=0;hs.forEach((h,i)=>{if(h.getBoundingClientRect().top<140)c=i});links.forEach((a,i)=>a.classList.toggle('on',i===c))};
 window.onscroll=spy;spy()}

let timer;
function initAbout(){if(!ABOUT.recs.length){$('#rec').parentElement.style.display='none';return}let i=0;const show=n=>{i=n;const r=ABOUT.recs[i];$('#rec').innerHTML=`<div class="who"><img src="${r.img}" alt=""><div><h3>${r.name}</h3><p>${r.title}</p><small>${r.date}</small></div></div><q>${r.text}</q>`;$('#dots').innerHTML=ABOUT.recs.map((_,k)=>`<i class="${k===i?'on':''}" data-k="${k}"></i>`).join('');$$('#dots i').forEach(d=>d.onclick=()=>{show(+d.dataset.k)})};
 show(0);timer=setInterval(()=>{if($('#rec'))show((i+1)%ABOUT.recs.length)},7000)}

function route(){
 const [pg='',id]=location.hash.slice(2).split('/');
 clearInterval(timer);window.onscroll=null;
 document.body.classList.toggle('proj',pg==='project');
 $$('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.p===(pg==='article'?'articles':pg)));
 const v=views[pg||'home']||views.home;
 app.innerHTML=v(id);
 window.scrollTo(0,0);
 $('.zoom').style.display=pg===''?'':'none';
 $$('.cmp').forEach(initCmp);
 if(pg==='article')initToc();
 if(pg==='about')initAbout();
 if(pg==='project'&&$('.viewer')){const n=VIS.length,i=Math.max(0,VIS.findIndex(p=>p.id===id)),go=d=>{location.hash='#/project/'+VIS[(i+d+n)%n].id};$('#up').onclick=()=>go(-1);$('#dn').onclick=()=>go(1)}
}
addEventListener('hashchange',route);
document.onkeydown=e=>{if(e.key==='Escape'&&location.hash.startsWith('#/project'))location.hash='#/'};
route();
