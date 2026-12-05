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

// Social icons are built in here, so you don't need any icon files.
// Change ICON_COLOUR to recolour all of them.
const ICON_COLOUR='#a39a8a';
const mk=(d,rule)=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="'+ICON_COLOUR+'"><path'+(rule?' fill-rule="evenodd"':'')+' d="'+d+'"/></svg>');
const ICONS={
  x:mk('M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z'),
  youtube:mk('M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'),
  linkedin:mk('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'),
  artstation:mk('M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.333h13.457l-2.792-4.838H0zm24 .025c0-.484-.143-.935-.388-1.314L15.728 2.728a2.424 2.424 0 0 0-2.142-1.289H9.419L21.598 22.54l1.92-3.325c.378-.637.482-.919.482-1.467zm-11.129-3.462L7.428 4.858l-5.444 9.428h10.887z'),
  discord:mk('M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z'),
  mail:mk('M3.5 4H20.5A2.5 2.5 0 0 1 23 6.5V17.5A2.5 2.5 0 0 1 20.5 20H3.5A2.5 2.5 0 0 1 1 17.5V6.5A2.5 2.5 0 0 1 3.5 4ZM2 6.9 12 13.8 22 6.9V8.6L12 15.5 2 8.6Z',1)
};

const ME={
  name:'Kabir Rao Deb',
  role:'Hard Surface Artist @ Student',
  loc:'Mumbai, India',
  avatar:'profile.jpg',
  // each link: [hover name, web address, icon]  (icons: ICONS.x, youtube, linkedin, artstation, discord, mail)
  links:[
    // ['X','https://x.com/yourname',ICONS.x],
    ['YouTube','https://www.youtube.com/@alpinist3899',ICONS.youtube],
    ['LinkedIn','https://www.linkedin.com/in/kabir-rao-deb/',ICONS.linkedin],
    ['ArtStation','https://www.artstation.com/kabirraodeb',ICONS.artstation],
    // ['Discord','https://discord.com/users/yourid',ICONS.discord],
    ['Email','mailto:kabirraodeb@gmail.com',ICONS.mail]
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
