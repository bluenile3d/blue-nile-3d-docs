const cases={
  loom:['Layout Only','Keep your node colours and connections','Use Layout Only when you just want to move the nodes. Here it lines up four colour-coded branches and keeps all 43 connections intact.'],
  geometry:['Geometry Nodes','Shorten long connections with local inputs','One Group Input node feeds several branches across this tree. Full Cleanup puts five copies closer to where they’re needed. You still set each value in one place.'],
  shader:['Shader Editor','Trace textures to their shader inputs','Five links run backwards in this material. After cleanup, all 24 run from left to right, making it easier to see which textures affect colour, roughness and bump.'],
  compositor:['Compositor','Compare parallel branches','The three Blur nodes are scattered across the tree. Cleanup lines them up in a column so you can compare the settings for red, green and blue.']
};
const $=(s,e=document)=>e.querySelector(s), dialog=$('dialog'), scrollBox=$('.scroll'), large=$('.scroll img');
function load(pic, key, view) {
 pic.alt=cases[key][0]+' — Blender node tree '+view+' cleanup';
 pic.src='Proof/'+key+'-'+view+'.webp';
}
function group(root, key) {
 const box=$('.example',root);
 box.append($('#viewer').content.cloneNode(true));
 const pic=$('.graph',box), msg=$('.failure',box);
 let view='before';
 $('.frame',box).src='Media/nnn-'+(root.id==='layout'?'wire':'tooth')+'-frame.webp';
 function show() {
  msg.hidden=true;
  pic.hidden=false;
  load(pic,key,view);
  for(const b of root.querySelectorAll('[data-key]'))b.setAttribute('aria-pressed',b.dataset.key===key);
  for(const b of root.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',b.dataset.view===view);
  $('h3',box).textContent=cases[key][1];
  $('p', $('.caption',box)).textContent=cases[key][2];
 }
 pic.onerror=()=>{pic.hidden=true;msg.hidden=false;$('a',msg).href=pic.src};
 for(const b of root.querySelectorAll('[data-view]'))b.onclick=()=>{view=b.dataset.view;show()};
 for(const b of root.querySelectorAll('[data-key]'))b.onclick=()=>{key=b.dataset.key;show()};
 function zoom(){
   if(!msg.hidden){window.open(pic.src,'_blank','noopener');return}
   scrollBox.classList.remove('pixel');
   $('#size').textContent='Actual size';
   const update=()=>{
     load(large,key,view);
     $('.bar strong').textContent=cases[key][0]+' / '+({before:'Before',after:'After'})[view];
     $('#flip').textContent=view==='after'?'Before':'After';
   };
   $('#flip').onclick=()=>{view=view==='before'?'after':'before';update();show()};
   update();dialog.showModal();
 }
 $('.enlarge',box).onclick=pic.onclick=zoom;
 show();
}
if ($('#layout')) group($('#layout'),'loom');
if ($('#full')) group($('#full'),'geometry');
$('#done').onclick=()=>dialog.close();
$('#size').onclick=large.onclick=e=>{
 const f=e.target===large?[(e.offsetX/large.clientWidth),(e.offsetY/large.clientHeight)]:[.5,.5];
 const pixel=scrollBox.classList.toggle('pixel');
 $('#size').textContent=pixel?'Fit':'Actual size';
 if(pixel)scrollBox.scrollTo(large.clientWidth*f[0]-scrollBox.clientWidth/2,large.clientHeight*f[1]-scrollBox.clientHeight/2);
};
dialog.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key) && !scrollBox.classList.contains('pixel')){
   e.preventDefault();
   if($('#flip').textContent===(e.key==='ArrowLeft'?'Before':'After'))$('#flip').click();
 }
};
