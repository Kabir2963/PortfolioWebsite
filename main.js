/* ============ 1. EDIT YOUR CONTENT HERE ============ */
// Placeholder image generator. Replace ph(...) calls with real paths, e.g. 'images/sks/render01.jpg'
const ph=(c,t)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"><rect width="900" height="900" fill="'+c+'"/><text x="450" y="460" fill="#fff" fill-opacity=".6" font-size="44" font-family="sans-serif" text-anchor="middle">'+t+'</text></svg>');

const ME={
  name:'Kabir Rao Deb',
  role:'Hard Surface Artist @ Student',
  loc:'Mumbai, India',
  avatar:'profile.jpg',
  links:[['YT','https://www.youtube.com/@alpinist3899'],['in','https://www.linkedin.com/in/kabir-rao-deb/'],['Art','https://www.artstation.com/kabirraodeb'],['@','mailto:kabirraodeb@gmail.com']]
};

// Each project: media can be {t:'compare',a:leftImg,b:rightImg} | {t:'img',src} | {t:'video',src} | {t:'yt',id}
const mk=(id,title,c)=>({id,title,thumb:ph(c,title),
  desc:'Short description of this project. What it is, what you did, what you enjoyed.',
  software:['blender','zbrush','marmoset toolbag','unity'],
  stats:{'Triangles':'34,500','Materials':'3','Texture Size':'4096x4096','Texel Density':'120 ppi','Workflow':'PBR Metal/Gloss','Target Engine':'Unity','Collaborators':''},
  media:[{t:'compare',a:ph(c,'Final render (left)'),b:ph('#2a2a2a','Wireframe (right)')},{t:'img',src:ph(c,'Render 2')},{t:'img',src:ph(c,'Render 3')}]});
const PROJECTS=[mk('project-one','Project One','#6b4a2b'),mk('project-two','Project Two','#1d4a4a'),mk('project-three','Project Three','#8a8a8a'),mk('project-four','Project Four','#7a2d2d'),mk('project-five','Project Five','#4a3a2a'),mk('project-six','Project Six','#2f4f6f'),mk('project-seven','Project Seven','#9a7a4a'),mk('project-eight','Project Eight','#444')];

// Articles: write the body as HTML. Every <h2> automatically becomes a clickable entry in the left-hand contents list.
const body=n=>Array(n).fill('<p>Replace this with your own text. Replace this with your own text. Replace this with your own text. Replace this with your own text. Replace this with your own text.</p>').join('');
const ARTICLES=[
 {id:'first-article',title:'First Article',date:'2025-02-28',tags:['general'],thumb:ph('#335','Article'),
  html:'<p>Intro paragraph for the article.</p><h2>Colour Picker</h2>'+body(3)+'<img src="'+ph('#6b4a2b','Image')+'" width="480" alt=""><h2>Crop Images</h2>'+body(4)+'<h2>Boards and Groups</h2>'+body(4)+'<h2>Final Thoughts</h2>'+body(3)},
 {id:'second-article',title:'Second Article',date:'2024-03-14',tags:['tools','reference'],thumb:ph('#533','Article'),
  html:'<p>Intro.</p><h2>Section A</h2>'+body(3)+'<h2>Section B</h2>'+body(3)}
];

const ABOUT={
  summary:'Write a short summary of your experience, what you specialise in and what you enjoy working on.',
  recs:[
   {name:'Person One',title:'Their job title',date:'May 21, 2024',img:ph('#555','P1'),text:'A recommendation or testimonial from a colleague or client goes here.'},
   {name:'Person Two',title:'Their job title',date:'Jan 3, 2024',img:ph('#565','P2'),text:'Another recommendation. Add as many as you like, and the dots will follow.'},
   {name:'Person Three',title:'Their job title',date:'Nov 9, 2023',img:ph('#655','P3'),text:'A third recommendation.'}
  ],
  software:['Blender','3ds Max','Unity','ZBrush','Adobe Photoshop','Substance 3D Painter','Marmoset Toolbag'],
  skills:['3D Modelling','Sculpting','Texturing','High Poly Modelling','UV-Unwrapping','Retopology','Weapon Modelling','Environment Art'],
  xp:[
   {title:'Job Title',co:'Company Name',dates:'2024 - present',img:ph('#3a3a3a','Logo'),text:''},
   {title:'Previous Job Title',co:'Another Company',dates:'2018 - 2024',img:ph('#3a3a45','Logo'),text:''}
  ]
};

/* ============ 2. SITE CODE (no need to edit) ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$('#app');
const profile=()=>`<div class="prof"><img class="av" src="${ME.avatar}" alt=""><h1>${ME.name}</h1><p>${ME.role}</p><p>&#10148; ${ME.loc}</p><div class="soc">${ME.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</div></div>`;
$('#hdr').innerHTML=profile()+'<nav class="tabs"><a data-p="" href="#/">Portfolio</a><a data-p="articles" href="#/articles">Articles</a><a data-p="about" href="#/about">About</a></nav>';
let size=260;
const setSize=d=>{size=Math.min(520,Math.max(120,size+d));document.documentElement.style.setProperty('--s',size+'px')};
$('#zi').onclick=()=>setSize(60);$('#zo').onclick=()=>setSize(-60);

const chips=a=>a.map(x=>`<span class="chip">${x}</span>`).join('');
const mins=h=>Math.max(1,Math.round(h.replace(/<[^>]+>/g,' ').split(/\s+/).length/200));

const views={
 home:()=>`<div class="grid">${PROJECTS.map(p=>`<a class="th" href="#/project/${p.id}"><img src="${p.thumb}" alt="${p.title}"><span>${p.title}</span></a>`).join('')}</div>`,
 articles:()=>`<div class="list">${ARTICLES.map(a=>`<a class="row" href="#/article/${a.id}"><img src="${a.thumb}" alt=""><div><h3>${a.title}</h3><p>${a.html.replace(/<[^>]+>/g,' ').trim().slice(0,150)}...</p><div class="meta">Published: ${a.date} <b>Reading Time: ${mins(a.html)} minutes</b> ${chips(a.tags)}</div></div></a>`).join('')}</div>`,
 article:id=>{const a=ARTICLES.find(x=>x.id===id)||ARTICLES[0];return `<div class="art"><nav class="toc" id="toc"><h4>In this article</h4></nav><article class="post"><a class="back" href="#/articles">Back to Articles</a><h1>${a.title}</h1>${a.html}</article><div></div></div>`},
 about:()=>`<div class="about"><section><h2>Summary</h2><p class="sum">${ABOUT.summary}</p></section>
  <section><h2>Recommendations</h2><div class="rec" id="rec"></div><div class="dots" id="dots"></div></section>
  <section><h2>Software Knowledge</h2><div class="chips">${chips(ABOUT.software)}</div></section>
  <section><h2>Skills</h2><div class="chips">${chips(ABOUT.skills)}</div></section>
  <section><h2 class="c">Productions &amp; Experience</h2>${ABOUT.xp.map(x=>`<div class="xp"><img src="${x.img}" alt=""><div><h3>${x.title}</h3><p>${x.co}</p><p>${x.dates}</p><p>${x.text}</p></div></div>`).join('')}</section></div>`,
 project:id=>{const p=PROJECTS.find(x=>x.id===id)||PROJECTS[0];
  const m=p.media.map(m=>'<div class="m">'+(m.t==='compare'?`<div class="cmp"><img src="${m.b}" alt=""><img class="top" src="${m.a}" alt=""><div class="bar"></div></div>`:m.t==='video'?`<video src="${m.src}" controls loop></video>`:m.t==='yt'?`<iframe src="https://www.youtube.com/embed/${m.id}" allowfullscreen></iframe>`:`<img src="${m.src}" alt="">`)+'</div>').join('');
  const st=Object.entries(p.stats).map(([k,v])=>`<div class="stat"><span>${k}:</span> ${v}</div>`).join('');
  return `<div class="pv"><div class="viewer">${m}</div><div class="arrows"><button id="up" aria-label="Previous">&#9650;</button><button id="dn" aria-label="Next">&#9660;</button></div><aside class="side">${profile()}<a class="close" href="#/">&larr; Back to portfolio</a><h3>${p.title}</h3><p class="d">${p.desc}</p><h3>Software Used</h3><div class="chips">${chips(p.software)}</div>${st}</aside></div>`}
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
function initAbout(){let i=0;const show=n=>{i=n;const r=ABOUT.recs[i];$('#rec').innerHTML=`<div class="who"><img src="${r.img}" alt=""><div><h3>${r.name}</h3><p>${r.title}</p><small>${r.date}</small></div></div><q>${r.text}</q>`;$('#dots').innerHTML=ABOUT.recs.map((_,k)=>`<i class="${k===i?'on':''}" data-k="${k}"></i>`).join('');$$('#dots i').forEach(d=>d.onclick=()=>{show(+d.dataset.k)})};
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
 if(pg==='project'){const vw=$('.viewer');$('#up').onclick=()=>vw.scrollBy({top:-vw.clientHeight*.9,behavior:'smooth'});$('#dn').onclick=()=>vw.scrollBy({top:vw.clientHeight*.9,behavior:'smooth'})}
}
addEventListener('hashchange',route);
document.onkeydown=e=>{if(e.key==='Escape'&&location.hash.startsWith('#/project'))location.hash='#/'};
route();
