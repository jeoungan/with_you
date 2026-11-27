/* Sunday renderer. Original assets and actual 390/360 placements reviewed.
   Full route verification remains a separate test report.
   The archived preparation source stays unchanged. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day13Painted;
  const {c,fill,stroke,round,shadow}=P;
  const names=['fridge-front-container','fridge-back-container','lunchbox-empty-body','lunchbox-lid','parent-basket-held','seated-legs-drawn','home-sink-day'];
  const sources=Object.fromEntries(names.map(name=>[name,'art-v031']));
  Object.assign(sources,{'kitchen-open-day':'art-v024','home-day':'art-v023','hall-seated-day':'art-v023','hall-standing-day':'art-v023','seated-legs':'art-v029','towel':'art-v018'});
  const images=new Map(),bounds=new Map(),failed=new Set();
  for(const [name,folder] of Object.entries(sources)){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${folder}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>[...names,'kitchen-open-day','home-day','hall-seated-day','hall-standing-day','seated-legs','towel','bag'].every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day14PhonePainted?.ready();
  const layout={reviewed:true,
    fridgeCrop:{x:30,y:210,w:510,h:286.875},
    fridge:{front:{x:280,bottom:330,w:250},back:{x:400,bottom:313,w:190},visible:{x:470,bottom:487,w:190},memo:{x:880,y:310,w:205,h:210}},
    counter:{x:448,bottom:638,w:305},
    body:{resting:{x:240,y:340,w:810,h:540},drawn:{x:470,y:355,w:810,h:540}},
    bag:{x:1080,y:472,w:190,h:126.6667},
    basket:{approaching:{x:0,y:160,w:530},passing:{x:0,y:200,w:570}},
    lunchbox:{body:{x:355,bottom:655,w:330},lid:{x:800,bottom:628,w:330},drying:{x:800,bottom:622,w:330},mat:{x:770,y:507,w:390,h:158}},
    sink:{lid:{x:510,bottom:493,w:220,h:50},faucet:{x:632,y:267},waterTarget:{x:632,y:469}}
  };
  let last={asset:null,ready:false,props:[]};
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);const pixels=ctx.getImageData(0,0,cv.width,cv.height).data;
    let left=cv.width,top=cv.height,right=-1,bottom=-1;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(pixels[(y*cv.width+x)*4+3]>32){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
    if(right<left)return null;const result={x:left,y:top,w:right-left+1,h:bottom-top+1};bounds.set(name,result);return result;
  }
  function object(name,a,{contactShadow=true}={}){
    const b=box(name);if(!b)return null;const h=a.h??a.w*b.h/b.w,y=a.y??a.bottom-h;
    if(contactShadow)shadow(a.x+a.w*.5,y+h-3,a.w*.42,6);
    c.drawImage(image(name),b.x,b.y,b.w,b.h,a.x,y,a.w,h);
    return {x:a.x,y,w:a.w,h,bottom:y+h,sourceBody:b,reviewed:layout.reviewed};
  }
  function whole(name,a){
    if(!decoded(name))return null;const im=image(name),h=a.h??a.w*im.naturalHeight/im.naturalWidth;
    c.drawImage(im,a.x,a.y,a.w,h);return {x:a.x,y:a.y,w:a.w,h,sourceCanvas:{w:im.naturalWidth,h:im.naturalHeight},reviewed:layout.reviewed};
  }
  function background(node){
    if(node.scene==='day14fridge')return 'kitchen-open-day';
    if(node.scene==='day14sink')return 'home-sink-day';
    if(node.scene==='day14hallSeated')return 'hall-seated-day';
    if(node.scene==='day14hallStanding')return 'hall-standing-day';
    return 'home-day';
  }
  function drawBackground(asset,crop){
    const own=decoded(asset),im=own?image(asset):image(asset==='home-sink-day'?'kitchen-open-day':'home-day');
    if(!im?.naturalWidth){fill('#68736b',0,0,1280,720);return;}
    if(crop&&own)c.drawImage(im,crop.x*im.naturalWidth/1280,crop.y*im.naturalHeight/720,crop.w*im.naturalWidth/1280,crop.h*im.naturalHeight/720,0,0,1280,720);
    else c.drawImage(im,0,0,1280,720);
  }
  function initial(node,asset){
    const container=(prefix,name)=>({id:node[prefix+'ContainerId'],owner:node[prefix+'ContainerOwner'],state:node[prefix+'ContainerState'],position:node[prefix+'ContainerPosition'],asset:name,visible:false,geometry:null});
    last={asset,ready:ready(),props:[],camera:node.scene==='day14fridge'?layout.fridgeCrop:null,posture:node.posture??null,door:node.door||null,light:node.lightLevel,
      fridge:{open:!!node.fridgeOpen,front:container('front','fridge-front-container'),back:container('back','fridge-back-container'),discovered:!!node.backContainerDiscovered,
        ingredients:{origin:node.ingredientsOrigin,state:node.ingredientsState,position:node.remainingIngredientsPosition,names:[],storageDays:null},
        memo:{id:node.memoId,state:node.memoState,position:node.memoPosition,visible:false,content:null,geometry:null}},
      meal:{state:node.mealState,visible:false,menu:null},
      lunchbox:{id:node.lunchboxId,owner:node.lunchboxOwner,position:node.lunchboxPosition,packed:false,
        body:{empty:true,washedToday:false,foodAdded:false,asset:'lunchbox-empty-body',visible:false,geometry:null},
        lid:{id:node.lidId,owner:node.lidOwner,state:node.lidState,position:node.lidPosition,washedToday:!!node.lidWashedToday,drying:!!node.lidDrying,asset:'lunchbox-lid',visible:false,geometry:null}},
      parentBasket:{id:node.parentBasketId,owner:node.parentBasketOwner,phase:node.parentBasketPhase,position:node.parentBasketPosition,contents:null,asset:'parent-basket-held',visible:false,geometry:null,thanksCount:node.parentThanksCount||0},
      body:{owner:'protagonist',kneesState:node.kneesState,asset:node.kneesState==='drawn'?'seated-legs-drawn':node.kneesState==='resting'?'seated-legs':null,visible:false,geometry:null},
      arm:{owner:node.parentBasketVisible?'friend-parent':null,asset:node.parentBasketVisible?'parent-basket-held':null,visible:false,geometry:null},
      bag:{position:node.bagPosition,state:node.bagState,grounded:!!node.bagGrounded,zip:node.bagZip,visible:false,geometry:null},
      phone:node.phonePosition,phoneDetail:null,charging:false,alarm:!!node.alarmSet,alarmTiming:node.alarmTiming,
      detergent:{id:node.newDetergentId,owner:node.newDetergentOwner,position:node.newDetergentPosition,state:node.newDetergentState,visible:false},
      oldDetergent:{id:node.oldDetergentId,owner:node.oldDetergentOwner,position:node.oldDetergentPosition,state:node.oldDetergentState,visible:false,disposed:false},
      tissue:{id:node.tissueId,owner:node.tissueOwner,position:node.tissuePosition,state:node.tissueState,visible:false},
      package:{id:node.packageId,state:node.packageState,position:node.packagePosition,visible:false,disposed:false},
      newCable:{id:node.newCableId,position:node.newCablePosition,powerConnected:true,phoneConnected:false,visible:false},
      oldCable:{id:node.oldCableId,position:node.oldCablePosition,visible:false},
      water:{owner:'friend-house',position:'none',visible:false},homeCup:{washed:true,visible:false},laundry:{started:false}};
  }
  function container(target,a){const g=object(target.asset,a);target.geometry=g;target.visible=!!g;if(g)last.props.push(target.asset);}
  function memo(node){
    if(!node.memoVisible)return;const a=layout.fridge.memo;
    c.save();c.translate(a.x,a.y);c.rotate(-.025);shadow(a.w*.5,a.h-1,a.w*.46,5);round(0,0,a.w,a.h,2,'#e9e1ca','#b5a889');
    for(let i=0;i<3;i++){round(23,39+i*46,10,10,1,'#d9d0b8','#919886');stroke([[47,44+i*46],[a.w-23-(i%2)*24,44+i*46]],'#8e948183',3);}
    if(node.memoState==='checked')stroke([[25,43],[29,47],[34,37]],'#63766a',2);c.restore();
    Object.assign(last.fridge.memo,{visible:true,geometry:{...a,angle:-.025,reviewed:layout.reviewed}});last.props.push('abstract-fridge-note');
  }
  function fridge(node){
    // Back before front keeps the concealment relationship without baking either
    // object into the shared empty refrigerator painting.
    if(node.backContainerVisible)container(last.fridge.back,node.backContainerPosition==='visible-shelf'?layout.fridge.visible:layout.fridge.back);
    if(node.frontContainerVisible)container(last.fridge.front,layout.fridge.front);memo(node);
  }
  function hall(node){
    if(node.bagPosition==='floor-wall'){last.bag.geometry=whole('bag',layout.bag);last.bag.visible=!!last.bag.geometry;}
    else if(node.bagPosition==='shoulder'){stroke([[1243,-18],[1175,253],[1238,363]],'#293f41',18);P.bag(1208,379);last.bag.visible=true;last.bag.geometry={x:1175,y:334,w:270,h:180,clippedAtRight:true};}
    if(node.parentBasketVisible){
      const a=node.parentBasketPhase==='passing'?layout.basket.passing:layout.basket.approaching,g=whole('parent-basket-held',a);
      last.parentBasket.geometry=g;last.parentBasket.visible=!!g;last.arm.geometry=g;last.arm.visible=!!g;
      if(g){g.leftEdge=0;g.singleCoupledSprite=true;g.handleSource={x:713,y:429};g.handleContact={x:g.x+713/g.sourceCanvas.w*g.w,y:g.y+429/g.sourceCanvas.h*g.h};last.props.push('friend-parent-carries-basket');}
    }
    if(['resting','drawn'].includes(node.kneesState)){
      const a=layout.body[node.kneesState],g=whole(last.body.asset,a);last.body.geometry=g;last.body.visible=!!g;
      if(g){g.foregroundClip=720;g.lowerEdgeBeyondCanvas=g.y+g.h>720;last.props.push(`protagonist-knees-${node.kneesState}`);}
    }
  }
  function waterDrops(g){
    if(!g)return;for(const [px,py]of [[.25,.45],[.48,.30],[.72,.48],[.62,.68]]){const x=g.x+g.w*px,y=g.y+g.h*py;stroke([[x,y-3],[x-1,y+3]],'#accccaab',2);}
  }
  function lunchbox(node){
    if(node.lunchboxVisible){last.lunchbox.body.geometry=object('lunchbox-empty-body',layout.lunchbox.body);last.lunchbox.body.visible=!!last.lunchbox.body.geometry;}
    if(!node.lidVisible)return;
    let a=layout.lunchbox.lid;
    if(node.lidPosition==='drying-place'){a=layout.lunchbox.drying;object('towel',layout.lunchbox.mat,{contactShadow:false});}
    if(node.lidPosition==='sink')a=layout.sink.lid;
    const g=object('lunchbox-lid',a);last.lunchbox.lid.geometry=g;last.lunchbox.lid.visible=!!g;
    if(g&&node.lidPosition==='sink')g.planeProjection='basin-floor';
    if(node.lidWashedToday)waterDrops(g);
    if(node.lidPosition==='sink'&&g&&decoded('home-sink-day')){
      const f=layout.sink.faucet,t=layout.sink.waterTarget;
      stroke([[f.x,f.y],[t.x,t.y]],'#b6d6d487',6);stroke([[f.x+2,f.y],[t.x+2,t.y]],'#e5efe19a',2);
      last.lunchbox.lid.waterGeometry={from:{...f},to:{...t},reviewed:layout.reviewed};
    }
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initial(node,asset);
    const spots={d14_findBackContainer:[.54,.29],d14_checkMemo:[.925,.64],d14_takeIngredientsOut:[.54,.29],d14_moveRemaining:[.67,.77],d14_drawKnees:[.74,.75],d14_washLidOnly:[.91,.59],d14_setLidToDry:[.64,.65]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,last.camera);
    if(scene==='day14fridge')fridge(node);
    else if(scene==='day14hallSeated'||scene==='day14hallStanding')hall(node);
    else{
      if(node.backContainerVisible&&node.backContainerPosition==='counter')container(last.fridge.back,layout.counter);
      lunchbox(node);
    }
    if(window.Day14PhonePainted){const phone=Day14PhonePainted.draw(node,{state,time});last.phoneDetail=phone;last.phone=phone.position;if(phone.hotspots?.earlier)spots.d14_setEarlierAlarm=phone.hotspots.earlier;}
    c.restore();return {hotspots:spots};
  }
  window.Day14Painted={active:false,ready,image,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day14Painted.active=STORY[state.node]?.dayIndex===14;return(Day14Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();




