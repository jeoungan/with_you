/* Wednesday: one detour, the same bakery, and the same bag strap. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day5Painted;
  const {c,fill,stroke,text,shadow}=P;
  const names=['exit-construction','opposite-exit-evening','opposite-exit-night','hand-strap-wrapped'];
  const images=new Map(),failed=new Set(),bounds=new Map();
  for(const name of [...names,'sleeve']){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${name==='sleeve'?'art-v021':'art-v027'}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>[...names,'sleeve','hall-seated','bag'].every(decoded)&&!!window.CommonProps?.ready();
  const bagAt={x:348,y:553},rings={left:{x:334,y:589},right:{x:520,y:575}};
  const wrapAt={x:414.5,y:450.5,scale:.15},wrist={x:500,y:617},cuff={x:498.5,y:660.5};
  const wrapEnds={left:{x:440,y:593},right:{x:554,y:593}};
  let last={asset:null,ready:false,props:[]},strapPattern=null;
  const prop=name=>last.props.push(name);
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const cc=cv.getContext('2d',{willReadFrequently:true});cc.drawImage(im,0,0);const pixels=cc.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=-1,b=-1;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(pixels[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l||b<t)return null;const result={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,result);return result;
  }
  function initialize(node,asset,camera){
    last={asset,ready:ready(),props:[],camera,
      exit:{state:node.exitState,route:node.routeStage,noticeVisible:false,arrowVisible:false,arrowDirection:'right'},
      crossing:{state:node.crossingState||null},
      shop:{id:node.shopId,lights:node.shopLights,visible:false,focused:!!node.shopFocused,entered:false,purchased:false},
      bag:{position:node.bagPosition,state:node.bagState,zip:node.bagZip,visible:false,strapState:node.strapState,bodyOnly:false},
      strap:{state:node.strapState,visible:false,count:1,asset:null,renderedState:null,geometry:null},
      arm:{pose:node.handPose||null,owner:'protagonist',visible:false,asset:null},
      phone:'bag',phoneDetail:{position:'bag',visible:false,charging:false,notificationsOff:true,galleryItems:[],messageAttachment:null,draft:false,canSend:false,friendReply:null},charging:false,
      homeProps:{visible:false},water:{visible:false,owner:'friend-house'},door:node.door||null};
  }
  function background(node){
    if(node.scene==='day10hallLow')return 'hall-seated';
    if(node.scene==='day10exit')return 'exit-construction';
    return node.lightLevel==='night'||node.shopLights==='off'?'opposite-exit-night':'opposite-exit-evening';
  }
  function camera(node){
    if(node.shopFocused)return {x:930,y:110,w:742,h:742*720/1280};
    if(node.crossingState==='crossed')return {x:250,y:90,w:1420,h:1420*720/1280};
    return null;
  }
  function drawBackground(asset,crop){
    const own=decoded(asset),im=own?image(asset):image(asset==='hall-seated'?'hall-seated':'street');
    if(!im?.naturalWidth){fill('#5e6c65',0,0,1280,720);return;}
    if(crop&&own)c.drawImage(im,crop.x,crop.y,crop.w,crop.h,0,0,1280,720);else c.drawImage(im,0,0,1280,720);
  }
  function notice(){
    c.save();c.textAlign='center';text('공사 중',338,288,37,'#445a58');text('다른 출구',338,397,24,'#536863');c.restore();
    stroke([[282,338],[390,338]],'#536a63',11);stroke([[366,315],[392,338],[366,361]],'#536a63',10);
    last.exit.noticeVisible=true;last.exit.arrowVisible=true;prop('construction-notice-right-arrow');
  }
  function texture(){
    if(strapPattern||!decoded('hand-strap-wrapped'))return strapPattern;
    const cv=document.createElement('canvas');cv.width=24;cv.height=30;cv.getContext('2d').drawImage(image('hand-strap-wrapped'),135,960,55,105,0,0,24,30);strapPattern=c.createPattern(cv,'repeat');return strapPattern;
  }
  function belt(start,control1,control2,end,width){
    const path=()=>{c.beginPath();c.moveTo(start.x,start.y);c.bezierCurveTo(...control1,...control2,end.x,end.y);};
    c.save();c.lineCap='round';path();c.strokeStyle='#303e35';c.lineWidth=width+2;c.stroke();path();c.strokeStyle=texture()||'#596151';c.lineWidth=width;c.stroke();path();c.strokeStyle='#c1b28538';c.lineWidth=1.5;c.stroke();c.restore();
  }
  function bodyOnly(){
    if(!decoded('bag')){P.bag(bagAt.x,bagAt.y);return false;}
    c.save();c.translate(bagAt.x-33,bagAt.y-45);c.scale(270/1536,180/1024);
    // Keep the original body, handles and brass rings. The large shoulder loop
    // is excluded so the replacement remains one strap, not two loops.
    c.beginPath();c.moveTo(43,444);c.lineTo(86,359);c.lineTo(242,218);c.lineTo(480,181);c.lineTo(537,35);c.lineTo(756,10);c.lineTo(878,56);c.lineTo(926,146);c.lineTo(1053,143);c.lineTo(1186,235);c.lineTo(1215,359);c.lineTo(1196,571);c.lineTo(1151,730);c.lineTo(1060,790);c.lineTo(554,912);c.lineTo(235,917);c.lineTo(100,832);c.lineTo(55,641);c.closePath();c.clip();c.drawImage(image('bag'),0,0,1536,1024);c.restore();return true;
  }
  function longSleeve(){
    const b=box('sleeve');if(!b)return;
    c.drawImage(image('sleeve'),b.x,b.y+b.h*.12,b.w,b.h*.77,463,636,73,112);
  }
  function wrappedHand(){
    if(!decoded('hand-strap-wrapped'))return false;
    longSleeve();c.save();c.translate(wrapAt.x,wrapAt.y);c.scale(wrapAt.scale,wrapAt.scale);
    // Only the two long tail sections are trimmed. The wrist and cuff retain
    // their complete painted edges below the strap connection row.
    c.beginPath();c.moveTo(0,0);c.lineTo(1024,0);c.lineTo(1024,950);c.lineTo(830,950);c.lineTo(830,1450);c.lineTo(300,1450);c.lineTo(300,950);c.lineTo(0,950);c.closePath();c.clip();c.drawImage(image('hand-strap-wrapped'),0,0);c.restore();return true;
  }
  function bagAndStrap(node){
    last.bag.visible=true;last.strap.visible=true;prop('same-bag');
    if(node.strapState==='resting'){
      P.bag(bagAt.x,bagAt.y);last.strap.asset='bag';last.strap.renderedState='resting';return;
    }
    const wrapped=node.strapState==='wrapped'&&decoded('hand-strap-wrapped');
    if(!wrapped)belt(rings.left,[318,705],[618,731],rings.right,17);
    last.bag.bodyOnly=bodyOnly();
    if(wrapped){
      belt(rings.left,[368,639],[427,625],wrapEnds.left,21);
      belt(rings.right,[542,629],[574,620],wrapEnds.right,16);
      last.arm.visible=wrappedHand();last.arm.asset='hand-strap-wrapped';last.strap.asset='hand-strap-wrapped';
    }else if(node.handPose==='strap-release'){
      last.arm.visible=!!window.CommonProps?.hand(502,481,.95,310,{pose:'rest',owner:'protagonist'});last.arm.asset='hand-rest';last.strap.asset='bag-strap-released';
    }else last.strap.asset='bag-strap-released';
    last.strap.renderedState=wrapped?'wrapped':node.strapState==='wrapped'?'resting-fallback':'released';
    last.strap.geometry={bagRings:structuredClone(rings),ends:wrapped?structuredClone(wrapEnds):structuredClone(rings),wrist:last.arm.visible?{...wrist}:null,cuff:last.arm.visible?{...cuff}:null,singleLoop:true,bodyOnly:last.bag.bodyOnly};
    prop(`same-strap-${last.strap.renderedState}`);if(last.arm.visible)prop(last.arm.asset);
  }
  function render(scene,state){
    const node=STORY[state.node],asset=background(node),crop=camera(node);initialize(node,asset,crop);
    const spots={d10_checkDetourSign:[.40,.65],d10_followDetour:[.80,.51],d10_crossExtraRoad:[.51,.82],d10_wrapBagStrap:[.20,.58],d10_releaseBagStrap:[.20,.58]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,crop);
    if(scene==='day10exit')notice();
    else if(scene==='day10hallLow'){bagAndStrap(node);prop('friend-door-closed');}
    else if(scene==='day10bakery'||scene==='day10crossing'){last.shop.visible=decoded(asset);if(last.shop.visible)prop(`same-shop-${node.shopLights}`);}
    c.restore();return {hotspots:spots};
  }
  window.Day10Painted={active:false,ready,image,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day10Painted.active=STORY[state.node]?.dayIndex===10;return(Day10Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
