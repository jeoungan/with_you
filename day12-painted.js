/* Prepared Friday renderer. Asset anchors remain reviewable in layout until
   original paintings and a staged direct placement have been inspected. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day11Painted;
  const {c,fill,stroke,shadow,text}=P;
  const names=['coworker-jacket','kimbap-wrapped','kimbap-opened','bottle-closed','bottle-open','kimbap-shop-night','hand-mouth','seated-legs'];
  const images=new Map(),bounds=new Map(),failed=new Set();
  const sources=Object.fromEntries(names.map(name=>[name,'art-v029']));
  Object.assign(sources,{'office-desk-side':'art-v019'});
  for(const [name,folder] of Object.entries(sources)){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${folder}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>[...names,'office-noon','office-desk-side','hall-seated','sleeve','bag'].every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day12PhonePainted?.ready();
  const layout={reviewed:true,bag:{x:330,y:553},
    food:{x:286,bottom:153,w:196,source:{left:135,right:1677,bottom:735}},
    jacket:{x:918,y:6,w:275,h:318},
    bottle:{x:781,bottom:694,w:95},
    body:{x:275,y:320,w:735,h:490},calfHand:{x:660,y:610,scale:.80,angle:-1.00,length:420},
    mouthHand:{x:807,y:523,w:345},
    shopSign:{x:542,y:75,w:466,h:78},menu:{x:406,y:344,w:97,h:172},
    menuCrop:{x:278,y:280,w:665,h:374.0625},leavingCrop:{x:0,y:351,w:320,h:180}};
  let last={asset:null,ready:false,props:[]};
  const prop=name=>last.props.push(name);
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const cc=cv.getContext('2d',{willReadFrequently:true});cc.drawImage(im,0,0);const data=cc.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=-1,b=-1;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l||b<t)return null;const value={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,value);return value;
  }
  function object(name,x,y,w,h=null){const b=box(name);if(!b)return false;c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);return true;}
  function initial(node,asset){
    last={asset,ready:ready(),props:[],camera:null,
      coworkerJacket:{owner:node.coworkerJacketOwner,position:node.coworkerJacketPosition,visible:false,asset:'coworker-jacket'},
      coworkerFood:{id:node.coworkerFoodId,owner:node.coworkerFoodOwner,state:node.coworkerFoodState,position:node.coworkerFoodPosition,visible:false,asset:null,contentsVisible:false,typeKnown:false,geometry:null},
      bottle:{id:node.bottleId,owner:node.bottleOwner,state:node.bottleState,position:node.bottlePosition,visible:false,asset:null,sips:node.bottleSips||0,geometry:null},
      arm:{owner:node.handOwner||'protagonist',pose:node.handPose||null,visible:false,position:null,asset:null,geometry:null,empty:true},
      body:{asset:'seated-legs',visible:false,geometry:null},
      bag:{position:node.bagPosition,state:node.bagState,zip:node.bagZip,visible:false},
      shop:{id:node.shopId,visible:false,focused:!!node.shopFocused,menuFocused:!!node.menuBoardFocused,menuViewed:false,entered:false,purchased:false,menuItems:[],prices:[],geometry:null},
      package:{id:node.packageId,state:node.packageState,position:node.packagePosition,visible:false,disposed:false},
      newCable:{id:node.newCableId,position:node.newCablePosition,powerConnected:node.newCablePowerConnected,phoneConnected:false,visible:false},
      oldCable:{id:node.oldCableId,position:node.oldCablePosition,visible:false},
      phone:node.phonePosition,phoneDetail:null,charging:false,water:{position:'none',owner:'friend-house',visible:false},door:node.door||null,lightsOn:true};
  }
  function background(node){return node.scene==='day12office'?(node.officeFocus==='coworker-desk'?'office-desk-side':'office-noon'):node.scene==='day12hallLow'?'hall-seated':'kimbap-shop-night';}
  function drawBackground(asset,crop=null){
    const own=decoded(asset),im=own?image(asset):image(asset.includes('office')?'office':asset==='hall-seated'?'hall-seated':'street');
    if(!im?.naturalWidth){fill('#596568',0,0,1280,720);return;}
    if(crop&&own)c.drawImage(im,crop.x*im.naturalWidth/1280,crop.y*im.naturalHeight/720,crop.w*im.naturalWidth/1280,crop.h*im.naturalHeight/720,0,0,1280,720);else c.drawImage(im,0,0,1280,720);
  }
  function food(node){
    const name=node.coworkerFoodState==='opened'?'kimbap-opened':'kimbap-wrapped',a=layout.food,s=a.w/(a.source.right-a.source.left);
    last.coworkerFood.asset=name;
    last.coworkerFood.geometry={x:a.x,w:a.w,bottom:a.bottom,sourceBody:a.source,scale:s};
    if(!decoded(name))return;
    // Both edits retain the same source canvas and body anchor. Opening foil
    // expands upwards; it must not shrink or move the shared wrapped body.
    const im=image(name),x=a.x-a.source.left*s,y=a.bottom-a.source.bottom*s;
    c.save();c.translate(a.x+a.w*.51,a.bottom-15);c.rotate(-.14);shadow(0,0,a.w*.46,4);c.restore();c.drawImage(im,x,y,im.naturalWidth*s,im.naturalHeight*s);
    last.coworkerFood.visible=true;prop(`coworker-kimbap-${node.coworkerFoodState}`);
  }
  function bottle(node){
    const name=node.bottleState==='open'?'bottle-open':'bottle-closed',a=layout.bottle;last.bottle.asset=name;
    const body=node.bottleState==='open'?{left:293,right:708,bottom:1385}:{left:299,right:727,bottom:1408},scale=a.w/(body.right-body.left);
    last.bottle.geometry={x:a.x,w:a.w,bottom:a.bottom,sourceBody:body,scale,sourceBodyReviewed:true};
    if(!decoded(name))return;const im=image(name);shadow(a.x+a.w*.5,a.bottom-2,a.w*.50,7);
    c.drawImage(im,a.x-body.left*scale,a.bottom-body.bottom*scale,im.naturalWidth*scale,im.naturalHeight*scale);last.bottle.visible=true;prop(`own-bottle-${node.bottleState}`);
  }
  function legs(){
    const a=layout.body;last.body.geometry={...a,sourceCanvas:{w:1536,h:1024},foregroundClip:720,lowerEdgeBeyondCanvas:a.y+a.h>720};
    // The generated lower edge intentionally continues out of frame. Keep its
    // full source canvas and natural ratio instead of fitting the alpha bbox.
    if(!decoded('seated-legs'))return;c.drawImage(image('seated-legs'),a.x,a.y,a.w,a.h);last.body.visible=true;prop('same-painted-seated-legs');
  }
  function hand(pose){
    if(pose==='mouth-touch'){
      const a=layout.mouthHand,b=box('hand-mouth'),h=b?a.w*b.h/b.w:0,drawn=object('hand-mouth',a.x,a.y,a.w);
      Object.assign(last.arm,{visible:drawn,position:'near-offscreen-mouth',asset:'hand-mouth',geometry:{x:a.x,y:a.y,w:a.w,h,foregroundClip:720,faceVisible:false,reviewed:true}});
      if(drawn)prop('empty-hand-mouth-touch');return;
    }
    if(pose!=='calf-rub')return;
    const a=layout.calfHand,shared='touch';
    c.save();c.translate(a.x,a.y);c.rotate(a.angle);const drawn=!!CommonProps.hand(0,0,a.scale,a.length,{pose:shared,owner:'protagonist'});c.restore();
    Object.assign(last.arm,{visible:drawn,position:'clothed-calf',asset:`hand-${shared}`,geometry:{origin:{x:a.x,y:a.y},scale:a.scale,angle:a.angle,reviewed:true}});
    if(drawn)prop(`empty-hand-${pose}`);
  }
  function shop(node){
    const a=layout.shopSign,m=layout.menu;
    c.save();c.translate(a.x+a.w*.5,a.y+a.h*.66);c.rotate(-.052);text('김밥',0,0,42,'#52665a','center');c.restore();
    c.save();c.translate(m.x,m.y);c.transform(1,0,-.035,1,0,0);
    for(let i=0;i<5;i++){stroke([[14,25+i*27],[50+(i%2)*12,25+i*27]],'#62685ba0',3);stroke([[76,25+i*27],[87,25+i*27]],'#787b6d70',2.5);}c.restore();
    Object.assign(last.shop,{visible:!!node.shopVisible,geometry:{sign:a,menu:m,camera:last.camera,reviewed:true}});prop('separate-small-kimbap-shop');
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initial(node,asset);last.shop.menuViewed=!!state.flags?.d12_menuBoardLooked;
    const spots={d12_lookCoworkerDesk:[.62,.48],d12_openBottle:[.53,.75],d12_rubCalf:[.58,.78],d12_touchMouth:[.83,.80],d12_lookMenuUndecided:[.48,.65]};
    const crop=scene==='day12kimbap'?(node.end?layout.leavingCrop:node.menuBoardFocused?layout.menuCrop:null):null;last.camera=crop;
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,crop);
    if(scene==='day12office'){
      if(node.coworkerJacketVisible){const a=layout.jacket;last.coworkerJacket.visible=object('coworker-jacket',a.x,a.y,a.w,a.h);if(last.coworkerJacket.visible)prop('coworker-jacket-on-chair');}
      if(node.coworkerFoodVisible)food(node);if(node.bottleVisible)bottle(node);
    }else if(scene==='day12hallLow'){
      P.bag(layout.bag.x,layout.bag.y);last.bag.visible=true;legs();if(node.handPose)hand(node.handPose);prop('friend-door-closed');
    }else if(!node.end){c.save();if(crop){const scale=1280/crop.w;c.scale(scale,scale);c.translate(-crop.x,-crop.y);}shop(node);c.restore();}
    if(window.Day12PhonePainted){const p=Day12PhonePainted.draw(node,{state,time});last.phoneDetail=p;last.phone=p.position;if(p.hotspots?.phone)spots.d12_goSoloLunch=p.hotspots.phone;}
    c.restore();return {hotspots:spots};
  }
  window.Day12Painted={active:false,ready,image,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day12Painted.active=STORY[state.node]?.dayIndex===12;return(Day12Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
