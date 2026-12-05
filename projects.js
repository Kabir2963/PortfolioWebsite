/* ===================================================================
   projects.js  --  ADD, REMOVE and CUSTOMISE your projects here.

   * Each { ... } block in PROJECTS is ONE project. Copy a block to add a
     project, delete a block to remove one. Order here = order on the site.
   * Image / video paths are relative to index.html,
     e.g. 'images/sks/render01.jpg'  (upload the images folder with your site).
   =================================================================== */

/* ---------- Media helpers: use these inside a project's media:[ ... ] ----------
   img('images/a.jpg')                                   one image
   video('videos/turntable.mp4')                         a video file
   youtube('dQw4w9WgXcQ')                                YouTube video (the ID after v= in the link)
   compare('images/before.jpg','images/after.jpg')       before/after slider (first image on the left)
   compare(before,after,true)                            ...with "Before" / "After" labels
   compare(wire,final,['Wireframe','Final'])             ...with your own labels
   Tip: both images in a slider should have the same size.
------------------------------------------------------------------------ */
const img=src=>({t:'img',src});
const video=src=>({t:'video',src});
const youtube=id=>({t:'yt',id});
const compare=(before,after,labels)=>({t:'compare',a:before,b:after,labels:labels===true?['Before','After']:labels});

/* ---------- Options ----------
   BEFORE_AFTER controls how compare(...) entries look on the WHOLE site:
     'slider'  draggable before/after slider          (default)
     'both'    no slider: the two images shown one under the other
     'after'   no slider: only the second ("after") image
   To change just ONE project, add  beforeAfter:'both'  inside that project.
------------------------------------------------------------------------ */
const BEFORE_AFTER='slider';

/* ---------- Your projects ----------
   Fields (only id, title and media are required):
     id         unique name, letters/numbers/dashes only (used in the web address)
     title      shown on the thumbnail and project page
     thumb      optional thumbnail image; if left out the first image is used
     desc       short description
     software   list of tags
     stats      any rows you like  'Label':'Value'  (rows with an empty value are hidden)
     accent     optional colour just for this project, e.g. '#ff5a36'
     beforeAfter  optional 'slider' / 'both' / 'after' for this project only (overrides BEFORE_AFTER)
     media      the images / videos / sliders, shown top to bottom
---------------------------------------------------------------------- */
const PROJECTS=[

 { // Full example: slider with labels, extra images, all stats
  id:'project-one',
  title:'Project One',
  // thumb:'images/project-one/thumb.jpg',
  desc:'Short description of this project. What it is, what you did, what you enjoyed.',
  software:['Blender','ZBrush','Marmoset Toolbag','Unity'],
  stats:{
   'Triangles':'34,500',
   'Materials':'3',
   'Texture Size':'4096x4096',
   'Texel Density':'120 ppi',
   'Workflow':'PBR Metal/Gloss',
   'Target Engine':'Unity',
   'Collaborators':''
  },
  media:[
   compare(ph('#2a2a2a','Before'),ph('#6b4a2b','After'),true),
   img(ph('#6b4a2b','Render 2')),
   img(ph('#6b4a2b','Render 3'))
  ]
 },

 { // Custom accent colour, fewer stats, own slider labels (uncomment video lines to try them)
  id:'project-two',
  title:'Project Two',
  accent:'#ff5a36',
  desc:'A project with its own highlight colour and a smaller set of stats.',
  software:['3ds Max','Substance 3D Painter'],
  stats:{'Triangles':'12,800','Workflow':'PBR Spec/Gloss'},
  media:[
   compare(ph('#555','Wireframe'),ph('#1d4a4a','Final'),['Wireframe','Final']),
   img(ph('#1d4a4a','Render 2')),
   // video('videos/turntable.mp4'),
   // youtube('dQw4w9WgXcQ'),
  ]
 },

 { // Minimal example: just id, title and media
  id:'project-three',
  title:'Project Three',
  media:[
   img(ph('#8a8a8a','Render 1')),
   img(ph('#8a8a8a','Render 2'))
  ]
 },

 {
  id:'project-four',
  title:'Project Four',
  desc:'Another project. Copy and paste a block to add more.',
  software:['Blender'],
  // beforeAfter:'both',   // uncomment: this project shows both images instead of a slider
  media:[
   compare(ph('#222','Before'),ph('#7a2d2d','After'),true)
  ]
 }

];
