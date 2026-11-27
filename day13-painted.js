/* Saturday renderer, integrated after preserving the preparation copy.
   Rendering geometry never changes story state or object ownership. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day12Painted;
  const {c,fill,stroke,shadow}=P;
  const names=['detergent-large','detergent-small','detergent-empty','tissue-bundle','market-household','home-entry-day','bag-handle-held'];
  const sources=Object.fromEntries(names.map(n=>[n,'art-v030']));
  Object.assign(sources,{'market':'art-v024','home-day':'art-v023','hall-standing-day':'art-v023','laundry':'art-v023','sleeve':'art-v021'});
  const images=new Map(),bounds=new Map(),failed=new Set();
  for(const [name,folder] of Object.entries(sources)){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${folder}/${name}.webp`;
  }
  const image=n=>images.get(n)||S.image(n);
  const decoded=n=>!!(image(n)?.complete&&image(n).naturalWidth&&image(n).naturalHeight);
  const ready=()=>[...names,'home-day','hall-standing-day','laundry','bag','sleeve'].every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day13PhonePainted?.ready();
  const layout={reviewed:true,market:{large:{x:360,bottom:540,w:215},small:{x:665,bottom:540,w:154},tissue:{x:820,bottom:542,w:330}},
    entry:{tissue:{x:225,bottom:703,w:350},small:{x:656,bottom:620,w:105}},
    room:{tissue:{x:630,bottom:514,w:235},small:{x:308,bottom:692,w:100},bag:{x:879,y:455,w:270,h:180}},
    roomCrop:{x:190,y:0,w:1060,h:596.25},
    laundry:{container:{x:656,bottom:650,w:132}},
    bag:{lowering:{x:660,y:115,w:620,h:620},lifted:{x:660,y:55,w:620,h:620},source:{w:1254,h:1254,body:{x:24,y:376,w:1094,h:692},handleContact:{x:590,y:245},cuff:{x:843,y:399},strapBottom:1190}}};
  let last={asset:null,ready:false,props:[]};
  const prop=n=>last.props.push(n);
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);const data=ctx.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=-1,b=-1;for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l)return null;const v={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,v);return v;
  }
  function object(name,a){
    const b=box(name);if(!b)return null;const h=a.h??a.w*b.h/b.w,y=a.y??a.bottom-h;
    if(name==='tissue-bundle'){
      c.save();c.filter='blur(7px)';c.fillStyle='#24302265';c.beginPath();
      for(const [i,p] of [[.06,.85],[.61,1.015],[.985,.85],[.47,.73]].entries())i?c.lineTo(a.x+a.w*p[0],y+h*p[1]):c.moveTo(a.x+a.w*p[0],y+h*p[1]);
      c.closePath();c.fill();c.restore();
    }else shadow(a.x+a.w*.5,y+h-2,a.w*.44,7);
    c.drawImage(image(name),b.x,b.y,b.w,b.h,a.x,y,a.w,h);
    if(name==='detergent-small'||name==='detergent-large'){
      // Neutral print on the same blank label: no capacity number or brand.
      const lx=a.x+a.w*.23,ly=y+h*.59,span=a.w*(name==='detergent-large'?.29:.23);
      stroke([[lx,ly],[lx+span,ly]],'#79867180',Math.max(1,a.w*.007));
      stroke([[lx,ly+h*.05],[lx+span*.69,ly+h*.05]],'#92998265',Math.max(1,a.w*.005));
    }
    return {x:a.x,y,w:a.w,h,bottom:y+h,sourceBody:b};
  }
  function initialize(node,asset){
    last={asset,ready:ready(),props:[],camera:null,posture:node.posture??null,light:'day',
      detergent:{id:node.newDetergentId||'day13-small-detergent',owner:node.newDetergentOwner,state:node.newDetergentState,position:node.newDetergentPosition,selected:!!node.newDetergentSelected,asset:'detergent-small',visible:false,geometry:null,quantity:null,brand:null},
      oldDetergent:{id:node.oldDetergentId||'existing-empty-detergent',owner:'protagonist',state:'empty',position:node.oldDetergentPosition,asset:'detergent-empty',visible:false,disposed:false,geometry:null},
      comparison:{largeId:node.largeDetergentId,largeOwner:node.largeDetergentOwner,largeVisible:false,smallVisible:false,selected:node.newDetergentSelected?'small':null,largePurchased:false,exactCapacity:null},
      tissue:{id:node.tissueId||'day13-bulky-tissue',owner:node.tissueOwner,state:node.tissueState,position:node.tissuePosition,asset:'tissue-bundle',visible:false,geometry:null,rollCount:null,brand:null},
      bag:{position:node.bagPosition,state:node.bagState,visible:false,geometry:null,grounded:!!node.bagGrounded,floorContact:false,handleHeld:false,zip:node.bagZip||'closed'},
      arm:{pose:node.handPose||null,owner:'protagonist',visible:false,asset:null,geometry:null,empty:false},
      body:{visible:false},phone:node.phonePosition,phoneDetail:null,charging:false,door:node.door||null,
      package:{id:'day9-delivery-box',state:'folded',position:'recycling-area',visible:false,disposed:false},
      newCable:{id:'day9-short-cable',position:'desk',powerConnected:true,phoneConnected:false,visible:false},
      oldCable:{id:'existing-bed-cable',position:'bedside',visible:false},water:{owner:'friend-house',visible:false},laundry:{started:false}};
  }
  function background(node){return node.scene==='day13market'?'market-household':node.scene==='day13home'&&node.phonePosition==='hand'?'home-day':node.scene==='day13homeEntry'||node.scene==='day13home'?'home-entry-day':node.scene==='day13hallStanding'?'hall-standing-day':node.scene==='day13laundry'?'laundry':'home-day';}
  function drawBackground(asset,crop){const fallback=asset==='market-household'?'market':asset==='home-entry-day'?'home-day':asset,own=decoded(asset),im=own?image(asset):image(fallback);if(!im?.naturalWidth){fill('#66716a',0,0,1280,720);return;}if(crop&&own)c.drawImage(im,crop.x*im.naturalWidth/1280,crop.y*im.naturalHeight/720,crop.w*im.naturalWidth/1280,crop.h*im.naturalHeight/720,0,0,1280,720);else c.drawImage(im,0,0,1280,720);}
  function drawProp(target,name,a){const g=object(name,a);last[target].geometry=g;last[target].visible=!!g;if(g)prop(name);}
  function shoulderBag(){
    stroke([[1243,-18],[1175,253],[1238,363]],'#293f41',18);stroke([[1240,-18],[1172,253],[1235,363]],'#69766a70',3);
    P.bag(1208,379);last.bag.visible=true;last.bag.geometry={x:1175,y:334,w:270,h:180,clippedAtRight:true};prop('same-bag-on-shoulder');
  }
  function suspendedBag(node){
    const lifted=node.bagPosition==='hand-lifted'||node.bagState==='hand-lifted'||node.handPose==='bag-lifted';
    const a=lifted?layout.bag.lifted:layout.bag.lowering,s=layout.bag.source,scale=a.w/s.w;
    const point=p=>({x:a.x+p.x*scale,y:a.y+p.y*scale});
    const body={...point(s.body),w:s.body.w*scale,h:s.body.h*scale};body.bottom=body.y+body.h;
    shadow(body.x+body.w*.45,712,body.w*.33,10);
    if(decoded('bag-handle-held')){c.drawImage(image('bag-handle-held'),a.x,a.y,a.w,a.h);last.bag.visible=true;last.arm.visible=true;}
    // The sleeve is already painted with the hand and short handle. Its cut
    // right edge aligns with the game frame in both lowering and lifted poses.
    last.arm.asset='bag-handle-held';last.arm.geometry={origin:{x:a.x,y:a.y},w:a.w,h:a.h,handleContact:point(s.handleContact),cuff:point(s.cuff),rightEdge:1280,reviewed:true};
    last.bag.geometry={...a,body,handleContact:point(s.handleContact),floorY:720,clearance:720-(a.y+s.strapBottom*scale),sourceCanvas:{w:s.w,h:s.h},singleCoupledSprite:true};
    last.bag.handleHeld=last.arm.visible;last.bag.floorContact=false;prop('same-bag-suspended');if(last.arm.visible)prop('hand-retains-handle');
  }
  function bag(node){
    if(node.bagPosition==='shoulder'){shoulderBag();return;}
    if(['lowering','paused-lowering','hand-lifted'].includes(node.bagPosition)||['bag-lowering','bag-handle-still','bag-lifted'].includes(node.handPose)){suspendedBag(node);return;}
    if(node.bagPosition==='home-floor'){const a=layout.room.bag;if(decoded('bag')){shadow(a.x+a.w*.41,a.y+a.h*.91,a.w*.35,8);c.drawImage(image('bag'),a.x,a.y,a.w,a.h);last.bag.visible=true;}last.bag.geometry={...a};last.bag.floorContact=last.bag.visible;prop('same-bag-home-floor');}
  }
  function market(node){
    if(node.tissuePosition==='carried'){
      drawProp('tissue','tissue-bundle',{x:280,bottom:840,w:590});
      drawProp('detergent','detergent-small',{x:916,bottom:787,w:170});
      if(last.tissue.geometry)last.tissue.geometry.foregroundClip=720;
      if(last.detergent.geometry)last.detergent.geometry.foregroundClip=720;return;
    }
    if(node.detergentCompareVisible)last.comparison.largeVisible=!!object('detergent-large',layout.market.large);
    if(node.newDetergentVisible){drawProp('detergent','detergent-small',layout.market.small);last.comparison.smallVisible=last.detergent.visible;}
    if(node.tissueVisible)drawProp('tissue','tissue-bundle',layout.market.tissue);
  }
  function home(node){
    const a=node.scene==='day13homeEntry'?layout.entry:layout.room;
    if(node.tissueVisible)drawProp('tissue','tissue-bundle',a.tissue);
    if(node.newDetergentVisible)drawProp('detergent','detergent-small',a.small);
  }
  function laundry(node){
    if(node.oldDetergentVisible&&node.oldDetergentPosition==='washer-side')drawProp('oldDetergent','detergent-empty',layout.laundry.container);
    if(node.newDetergentVisible&&node.newDetergentPosition==='washer-side')drawProp('detergent','detergent-small',layout.laundry.container);
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,asset);
    const spots={d13_compareCapacity:[.50,.87],d13_chooseSmallDetergent:[.60,.87],d13_startLoweringBag:[.88,.66],d13_liftBag:[.67,.72],d13_moveTissueInside:[.52,.76],d13_putHomeBagDown:[.88,.66],d13_replaceDetergent:[.43,.82]};last.camera=scene==='day13home'&&asset==='home-entry-day'?layout.roomCrop:null;c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,last.camera);
    if(scene==='day13market')market(node);else if(scene==='day13homeEntry'||scene==='day13home')home(node);else if(scene==='day13laundry')laundry(node);
    if(scene!=='day13market'&&scene!=='day13laundry'&&node.phonePosition!=='hand')bag(node);if(scene==='day13hallStanding')prop('standing-before-closed-door');
    if(window.Day13PhonePainted){const p=Day13PhonePainted.draw(node,{state,time});last.phone=p.position;last.phoneDetail=p;for(const [id,key] of Object.entries({d13_chooseVideo:'video',d13_rewindVideo:'rewind',d13_eraseDraft:'erase'}))if(p.hotspots?.[key])spots[id]=p.hotspots[key];}
    c.restore();return {hotspots:spots};
  }
  window.Day13Painted={active:false,ready,image,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day13Painted.active=STORY[state.node]?.dayIndex===13;return(Day13Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
