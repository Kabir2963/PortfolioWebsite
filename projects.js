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
   text('<h4>Heading</h4><p>Text</p>')                  a text block (put it right after an image)
   Tip: both images in a slider should have the same size.
------------------------------------------------------------------------ */
const img=src=>({t:'img',src});
const video=src=>({t:'video',src});
const youtube=id=>({t:'yt',id});
const text=html=>({t:'text',html});
const compare=(before,after,labels)=>({t:'compare',a:before,b:after,labels:labels===true?['Before','After']:labels});

/* ---------- Options ----------
   SLIDERS_ON        true  = compare(...) entries are draggable before/after sliders
                     false = no sliders (for every project that doesn't say otherwise)
   WHEN_SLIDER_OFF   what to show instead of a slider:
                       'both'  the two images one under the other
                       'after' only the second ("after") image
   Each project can override SLIDERS_ON with its own   slider:true   or   slider:false
------------------------------------------------------------------------ */
const SLIDERS_ON=true;
const WHEN_SLIDER_OFF='both';

/* ---------- Your projects ----------
   Fields (only id, title and media are required):
     id         unique name, letters/numbers/dashes only (used in the web address)
     title      shown on the thumbnail and project page
     thumb      optional thumbnail image; if left out the first image is used
     desc       description. Use backticks ` ` for several lines: every new line in the text shows as a new line on the site
     software   list of tags
     stats      any rows you like  'Label':'Value'  (rows with an empty value are hidden)
     accent     optional colour just for this project, e.g. '#ff5a36'
     slider     optional true / false: before/after slider on or off for this project only
     media      the images / videos / sliders, shown top to bottom
---------------------------------------------------------------------- */
const PROJECTS=[

 { // <<< TEMPLATE: copy from this "{" down to the matching "}" to add another project
  id:'project-one',                 // unique; letters/numbers/dashes only
  title:'Interceptor Drone',
  thumb:'images/project-one/Drone_01.png',   // home-page thumbnail. If left out, the first image below is used
  desc:`Behold, my first project made using Plasticity!
-
The goal here was simple, to get comfortable with the CAD to game ready workflow and end up with something eye candy. I've always been a sucker for military hardware, so an interceptor drone felt like an unique pick due to its shapes. Two things I struggled with the most was understanding the CAD to game ready workflow and texturing. I'm really happy with the outcome.
-
I made this during my apprenticeship under Javier, and a big thank you to him for being so patient with me. XD
-
Got the Shahed drone model (the small drone at a distance) from @Rudy on Sketchfab`,
  software:['Plasticity','MoI3d','Blender','RizomUV','Substance Painter','Marmoset Toolbag'],
  stats:{                           // add/remove rows; empty values are hidden
   'Triangles':'',
   'Materials':'1',
   'Texture Size':'2042x2042',
   'Texel Density':'',
   'Workflow':'PBR Metal/Roughness',
   'Target Engine':'',
   'Collaborators':'<a href="https://www.artstation.com/javi" target="_blank" rel="noopener">Javi</a>'
  },
  slider:false,                      // before/after slider for THIS project: true = on, false = off
  // accent:'#ff5a36',              // optional: highlight colour for this project only
  media:[                           // replace the ph(...) placeholders with your real files
   img('images/project-one/Drone_01.png'),                               // e.g. img('images/project-one/render2.jpg')
   img('images/project-one/Drone_02.png'),
   img('images/project-one/Drone_03.png'),
   img('images/project-one/Drone_04.png'),
   img('images/project-one/Drone_05.png'),
   text('<h4>Breakdown</h4>'),
   img('images/project-one/Drone_06.png'),
   text('<h4>References</h4>'),
   // video('videos/turntable.mp4'),
   // youtube('dQw4w9WgXcQ'),
  ]
 },

 { // Example 2: slider turned OFF, own highlight colour, fewer stats
  id:'project-two',
  title:'Project Two',
  desc:'A project with its own highlight colour, a smaller set of stats and no before/after slider.',
  software:['3ds Max','Substance 3D Painter'],
  stats:{'Triangles':'12,800','Workflow':'PBR Spec/Gloss'},
  slider:false,                     // off: the compare(...) below is shown as normal images (see WHEN_SLIDER_OFF)
  accent:'#ff5a36',                 // this project's own highlight colour
  media:[
   compare(ph('#555','Wireframe'),ph('#1d4a4a','Final'),['Wireframe','Final']),
   img(ph('#1d4a4a','Render 2')),
   // video('videos/turntable.mp4'),
  ]
 }  // <<< END of last project. To add another, put a comma after this "}" and paste a copy below

];
