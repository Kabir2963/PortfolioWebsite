/* ===================================================================
   config.js  --  EDIT THIS FILE to change your website.
   Save it, refresh index.html in your browser to preview, then upload.
   =================================================================== */

/* ---------- Site settings ---------- */
const SITE={
  title:'Art of Kabir',      // browser tab title
  thumbSize:260,             // starting size of gallery thumbnails in px (120-520)
  theme:{                    // colours (any CSS colour). These override style.css.
    accent:'#ccf02b',        // highlight colour: names, active tab, links, dots
    background:'#0d0f11',    // page background
    card:'#141516',          // article / about cards
    chip:'#1f2123',          // small tag pills and buttons
    text:'#dcdcdc',          // main text
    muted:'#8c8c8c',         // secondary text
    line:'#2a2c2e'           // borders and dividers
  }
};

/* ---------- Your content ---------- */
// Placeholder image generator. Replace ph(...) calls with real paths, e.g. 'images/sks/render01.jpg'
const ph=(c,t)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"><rect width="900" height="900" fill="'+c+'"/><text x="450" y="460" fill="#fff" fill-opacity=".6" font-size="44" font-family="sans-serif" text-anchor="middle">'+t+'</text></svg>');

const ME={
  name:'Kabir Rao Deb',
  role:'Hard Surface Artist @ Student',
  loc:'Mumbai, India',
  avatar:'profile.jpg',
  // each link: [hover name, web address, icon file]
  links:[
    // ['X','https://x.com/yourname','images/icons/x.svg'],
    ['YouTube','https://www.youtube.com/@alpinist3899','images/icons/youtube.svg'],
    ['LinkedIn','https://www.linkedin.com/in/kabir-rao-deb/','images/icons/linkedin.svg'],
    ['ArtStation','https://www.artstation.com/kabirraodeb','images/icons/artstation.svg'],
    // ['Discord','https://discord.com/users/yourid','images/icons/discord.svg'],
    ['Email','mailto:kabirraodeb@gmail.com','images/icons/mail.svg']
  ]
};

// Projects now live in projects.js (add / remove / customise them there).

// Articles: write the body as HTML. Every <h2> automatically becomes a clickable entry in the left-hand contents list.
const body=n=>Array(n).fill('<p>Replace this with your own text. Replace this with your own text. Replace this with your own text. Replace this with your own text. Replace this with your own text.</p>').join('');
const ARTICLES=[
 {id:'first-article',title:'First Article',date:'2025-02-28',tags:['general'],thumb:ph('#335','Article'),
  html:'<p>Intro paragraph for the article.</p><h2>Colour Picker</h2>'+body(3)+'<img src="'+ph('#6b4a2b','Image')+'" width="480" alt=""><h2>Crop Images</h2>'+body(4)+'<h2>Boards and Groups</h2>'+body(4)+'<h2>Final Thoughts</h2>'+body(3)},
 {id:'second-article',title:'Second Article',date:'2024-03-14',tags:['tools','reference'],thumb:ph('#533','Article'),
  html:'<p>Intro.</p><h2>Section A</h2>'+body(3)+'<h2>Section B</h2>'+body(3)}
];

const ABOUT={
  summary:'I like to make military stuff XD !!!!',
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
