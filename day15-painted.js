/* Monday renderer. Actual checkpoint views reviewed at 390/360px;
   takeBagOnly marker moved inside the 44px boundary before final validation. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day14Painted;
  const {c,fill,stroke,round,shadow}=P;
  const names=['coworker-bag-search','home-cupboard-open-night'];
  const sources=Object.fromEntries(names.map(name=>[name,'art-v032']));
  Object.assign(sources,{'home-day':'art-v023','home':'art-v016','kitchen-open-day':'art-v024','office-noon':'art-v017','office-desk-side':'art-v019','restaurant':'art-v017','hall-seated':'art-v016','hall-seated-day':'art-v023','seated-legs':'art-v029','lunchbox-empty-body':'art-v031','lunchbox-lid':'art-v031','fridge-front-container':'art-v031','fridge-back-container':'art-v031','towel':'art-v018'});
  const images=new Map(),bounds=new Map(),failed=new Set();
  for(const [name,folder] of Object.entries(sources)){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${folder}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>[...Object.keys(sources),'bag'].every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day15PhonePainted?.ready();
  const layout={reviewed:true,
    table:{body:{x:355,bottom:655,w:330},lid:{x:800,bottom:622,w:330},mat:{x:770,y:507,w:390,h:158}},
    cupboard:{body:{x:520,bottom:351,w:200},lid:{x:745,bottom:351,w:205,h:58}},
    coworker:{x:720,y:-90,w:560,sourceBagBottom:[[230,911],[1275,974]],sourceHandleContact:[715,489]},
    body:{x:240,y:340,w:810,h:540},bag:{x:1080,y:472,w:190,h:126.6667},
    fridgeCrop:{x:30,y:210,w:510,h:286.875},
    fridge:{front:{x:280,bottom:330,w:250},back:{x:470,bottom:487,w:190},memo:{x:880,y:310,w:205,h:210}}
  };
  let last={asset:null,ready:false,props:[]};
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const cc=cv.getContext('2d',{willReadFrequently:true});cc.drawImage(im,0,0);const data=cc.getImageData(0,0,cv.width,cv.height).data;
    let left=cv.width,top=cv.height,right=-1,bottom=-1;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>32){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
    if(right<left)return null;const b={x:left,y:top,w:right-left+1,h:bottom-top+1};bounds.set(name,b);return b;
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
    if(node.scene==='day15fridge')return 'kitchen-open-day';
    if(node.scene==='day15office')return node.coworkerHandPose==='wallet-search'?'office-desk-side':'office-noon';
    if(node.scene==='day15lunch')return 'restaurant';
    if(node.scene==='day15hallSeated')return node.lightLevel==='day'?'hall-seated-day':'hall-seated';
    if(node.homeFocus==='cupboard')return 'home-cupboard-open-night';
    return node.lightLevel==='day'?'home-day':'home';
  }
  function drawBackground(asset,crop){
    const own=decoded(asset),im=own?image(asset):image(asset.includes('office')?'office-noon':asset.includes('hall')?'hall-seated':'home');
    if(!im?.naturalWidth){fill('#68736b',0,0,1280,720);return;}
    if(crop&&own)c.drawImage(im,crop.x*im.naturalWidth/1280,crop.y*im.naturalHeight/720,crop.w*im.naturalWidth/1280,crop.h*im.naturalHeight/720,0,0,1280,720);
    else c.drawImage(im,0,0,1280,720);
  }
  function initial(node,asset){
    const container=(prefix,name)=>({id:node[prefix+'ContainerId'],owner:node[prefix+'ContainerOwner'],state:node[prefix+'ContainerState'],position:node[prefix+'ContainerPosition'],asset:name,visible:false,geometry:null});
    last={asset,ready:ready(),props:[],camera:node.scene==='day15fridge'?layout.fridgeCrop:null,homeFocus:node.homeFocus||'room',posture:node.posture??null,door:node.door||null,light:node.lightLevel,
      fridge:{open:!!node.fridgeOpen,front:container('front','fridge-front-container'),back:container('back','fridge-back-container'),
        ingredients:{origin:node.ingredientsOrigin,state:node.ingredientsState,position:node.remainingIngredientsPosition,names:[],storageDays:null,remainingAmount:null},
        memo:{id:node.memoId,state:node.memoState,position:node.memoPosition,visible:false,content:null,geometry:null}},
      lunchbox:{id:node.lunchboxId,owner:node.lunchboxOwner,position:node.lunchboxPosition,packed:false,
        body:{empty:true,washedToday:false,foodAdded:false,asset:'lunchbox-empty-body',visible:false,geometry:null},
        lid:{id:node.lidId,owner:node.lidOwner,state:node.lidState,position:node.lidPosition,washedPreviously:!!node.lidWashedPreviously,washedToday:false,drying:null,asset:'lunchbox-lid',visible:false,geometry:null}},
      coworkerBag:{id:node.coworkerBagId,owner:node.coworkerBagOwner,state:node.coworkerBagState,position:node.coworkerBagPosition,visible:false,asset:'coworker-bag-search',geometry:null},
      coworkerWallet:{id:node.coworkerWalletId,owner:node.coworkerWalletOwner,state:node.coworkerWalletState,position:node.coworkerWalletPosition,visible:false,asset:'coworker-bag-search',geometry:null,contents:null},
      coworker:{smileNarrated:!!node.coworkerSmileNarrated,smileVisible:false,faceVisible:false,paymentMade:false,paymentResult:null},
      arm:{owner:node.coworkerHandPose?'coworker':null,pose:node.coworkerHandPose||null,visible:false,asset:node.coworkerHandPose?'coworker-bag-search':null,geometry:null},
      body:{owner:'protagonist',kneesState:node.kneesState,asset:node.kneesState==='resting'?'seated-legs':null,visible:false,geometry:null},
      bag:{id:'protagonist-existing-bag',owner:'protagonist',position:node.bagPosition,state:node.bagState,grounded:!!node.bagGrounded,zip:node.bagZip,visible:false,geometry:null},
      lunch:{state:node.lunchState,chooser:node.lunchChooser,menu:null,foodVisible:false},dinner:{state:node.dinnerState,menu:null,foodVisible:false},
      parentBasket:{id:node.parentBasketId,owner:node.parentBasketOwner,phase:node.parentBasketPhase,position:node.parentBasketPosition,visible:false,geometry:null},
      exhaleCount:node.exhaleCount||0,friendUtterances:node.friendUtterances||0,
      phone:node.phonePosition,phoneDetail:null,charging:false,alarm:!!node.alarmSet,alarmTiming:node.alarmTiming,alarmPhase:node.alarmPhase,alarmSnoozeCount:node.alarmSnoozeCount||0,
      detergent:{id:node.newDetergentId,owner:node.newDetergentOwner,position:node.newDetergentPosition,state:node.newDetergentState,visible:false},
      oldDetergent:{id:node.oldDetergentId,owner:node.oldDetergentOwner,position:node.oldDetergentPosition,state:node.oldDetergentState,visible:false,disposed:false},
      tissue:{id:node.tissueId,owner:node.tissueOwner,position:node.tissuePosition,state:node.tissueState,visible:false},
      package:{id:node.packageId,state:node.packageState,position:node.packagePosition,visible:false,disposed:false},
      newCable:{id:node.newCableId,position:node.newCablePosition,powerConnected:true,phoneConnected:false,visible:false},
      oldCable:{id:node.oldCableId,position:node.oldCablePosition,visible:false},water:{owner:'friend-house',position:'none',visible:false},homeCup:{washed:true,visible:false}};
  }
  function fridge(node){
    for(const [key,a]of [['front',layout.fridge.front],['back',layout.fridge.back]])if(node[key+'ContainerVisible']){
      const target=last.fridge[key],g=object(target.asset,a);target.geometry=g;target.visible=!!g;if(g)last.props.push(target.asset);
    }
    if(node.memoVisible){
      const a=layout.fridge.memo;c.save();c.translate(a.x,a.y);c.rotate(-.025);round(0,0,a.w,a.h,2,'#e9e1ca','#b5a889');
      for(let i=0;i<3;i++){round(23,39+i*46,10,10,1,'#d9d0b8','#919886');stroke([[47,44+i*46],[a.w-23-(i%2)*24,44+i*46]],'#8e948183',3);}
      stroke([[25,43],[29,47],[34,37]],'#63766a',2);c.restore();Object.assign(last.fridge.memo,{visible:true,geometry:{...a,angle:-.025,reviewed:layout.reviewed}});
    }
  }
  function ownBag(node){
    if(node.scene==='day15hallSeated'&&node.bagPosition==='floor-wall'){last.bag.geometry=whole('bag',layout.bag);last.bag.visible=!!last.bag.geometry;}
    else if(node.scene==='day15home'&&node.bagPosition==='shoulder'){
      stroke([[1243,-18],[1175,253],[1238,363]],'#293f41',18);P.bag(1208,379);last.bag.visible=true;last.bag.geometry={x:1175,y:334,w:270,h:180,clippedAtRight:true};
    }
  }
  function hall(node){
    if(node.kneesState!=='resting')return;const g=whole('seated-legs',layout.body);last.body.geometry=g;last.body.visible=!!g;
    if(g){g.foregroundClip=720;g.lowerEdgeBeyondCanvas=g.y+g.h>720;last.props.push('protagonist-knees-resting');}
  }
  function coworker(node){
    if(node.coworkerHandPose!=='wallet-search'||!node.coworkerBagVisible)return;
    const g=whole('coworker-bag-search',layout.coworker);if(!g)return;
    g.singleCoupledSprite=true;g.rightEdge=g.x+g.w;g.sourceHandleContact=layout.coworker.sourceHandleContact;
    const map=([x,y])=>[g.x+x*g.w/g.sourceCanvas.w,g.y+y*g.h/g.sourceCanvas.h];
    g.handleContact=map(g.sourceHandleContact);g.sourceBagBottom=layout.coworker.sourceBagBottom;g.bagSupport=g.sourceBagBottom.map(map);g.supportSurface='coworker-chair-seat';g.sleeveClippedAtTop=g.y<0;
    for(const target of [last.coworkerBag,last.coworkerWallet,last.arm]){target.geometry=g;target.visible=true;}
    last.props.push('coworker-searches-own-bag');
  }
  function lunchbox(node){
    const cupboard=node.homeFocus==='cupboard',a=cupboard?layout.cupboard:layout.table;
    if(cupboard&&!decoded('home-cupboard-open-night'))return;
    if(node.lunchboxVisible){const g=object('lunchbox-empty-body',a.body);last.lunchbox.body.geometry=g;last.lunchbox.body.visible=!!g;}
    if(node.lidVisible){
      if(!cupboard)object('towel',layout.table.mat,{contactShadow:false});
      const g=object('lunchbox-lid',a.lid);last.lunchbox.lid.geometry=g;last.lunchbox.lid.visible=!!g;
    }
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initial(node,asset);
    const spots={d15_takeBagOnly:[.92,.54],d15_openFridge:[.13,.43],d15_closeFridge:[.86,.38],d15_noticeWalletSearch:[.74,.44],d15_storeLunchbox:[.57,.78]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,last.camera);
    if(scene==='day15fridge')fridge(node);
    if(scene==='day15office')coworker(node);
    if(scene==='day15home')lunchbox(node);
    ownBag(node);if(scene==='day15hallSeated')hall(node);
    if(window.Day15PhonePainted){const phone=Day15PhonePainted.draw(node,{state,time});last.phoneDetail=phone;last.phone=phone.position;if(phone.hotspots?.snooze)spots.d15_snoozeAlarm=phone.hotspots.snooze;if(phone.hotspots?.send)spots.d15_sendDinnerMessage=phone.hotspots.send;}
    c.restore();return {hotspots:spots};
  }
  window.Day15Painted={active:false,ready,image,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day15Painted.active=STORY[state.node]?.dayIndex===15;return(Day15Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
