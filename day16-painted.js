/* Prepared Tuesday renderer. The complete v0.32 runtime remains unchanged. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day15Painted;
  const {c,fill,round,stroke,shadow}=P;
  const names=['bag-handle-pressed'];
  const sources={'bag-handle-pressed':'art-v033','bag':'art-v016','office-noon':'art-v017','bus-seated-night':'art-v020','hall-seated':'art-v016','seated-legs':'art-v029','home':'art-v016','home-bed-desk':'art-v026','cable-short':'art-v026'};
  const images=new Map(),failed=new Set(),bounds=new Map();
  for(const [name,folder] of Object.entries(sources)){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/${folder}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>Object.keys(sources).every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day16PhonePainted?.ready();
  const layout={reviewed:true,officeCrop:{x:445,y:280,w:715,h:405},documentScreen:{x:88,y:62,w:1110,h:591},
    body:{x:240,y:340,w:810,h:540},
    bag:{x:754.6354166667,bottom:666.875,w:401.0416666667},
    sourceBag:{normal:{left:87,bottom:916,width:1120},pressed:{left:95,bottom:924,width:1100}},
    handContact:[641,198],deskPhone:{tableX:924,tableY:253,tableScaleY:.48},oldCable:{x:600,y:628},power:{x:794,y:388},freeEnd:{x:982,y:251}};
  const monitorCanvas=document.createElement('canvas');monitorCanvas.width=1280;monitorCanvas.height=720;
  let last={asset:null,ready:false,props:[]};
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const cc=cv.getContext('2d',{willReadFrequently:true});cc.drawImage(im,0,0);const data=cc.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=-1,b=-1;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l)return null;const value={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,value);return value;
  }
  function whole(name,a){
    if(!decoded(name))return null;const im=image(name),h=a.h??a.w*im.naturalHeight/im.naturalWidth;
    c.drawImage(im,a.x,a.y,a.w,h);return {x:a.x,y:a.y,w:a.w,h,sourceCanvas:{w:im.naturalWidth,h:im.naturalHeight},reviewed:layout.reviewed};
  }
  function initialize(node,asset){
    const hidden=(id,owner,position,state)=>({id,owner,position,state,visible:false,geometry:null});
    last={asset,ready:ready(),props:[],camera:node.scene==='day16office'?layout.officeCrop:null,
      posture:node.posture,door:node.door||null,gaze:node.gaze,light:node.lightLevel,
      document:{id:node.documentId,label:node.documentLabel,phase:node.documentPhase,openVersion:node.documentOpenVersion,saved:!!node.documentSaved,nameChecked:!!node.documentNameChecked,timeChecked:!!node.documentTimeChecked,fileName:null,modifiedTime:null,content:null,itemNames:[],dataLoss:null,saveFailure:null,windowCount:null,screenOrientation:node.screenOrientation,visible:false,geometry:null},
      coworker:{questionCount:node.coworkerQuestionCount,shortReplyCount:node.coworkerShortReplyCount,questionText:null,replyText:null,visible:false},
      bus:{phase:node.busPhase,signalStopCount:null},
      bag:{id:'protagonist-existing-bag',owner:'protagonist',position:node.bagPosition,state:node.bagState,zip:node.bagZip,grounded:!!node.bagGrounded,handleState:node.bagHandleState,visible:false,asset:null,geometry:null},
      arm:{owner:node.handOwner,pose:node.handPose,visible:false,asset:null,geometry:null},
      body:{owner:'protagonist',kneesState:node.kneesState,visible:false,asset:null,geometry:null},
      friendUtterances:node.friendUtterances,replyGap:!!node.replyGap,forcedWaitSeconds:null,apologyToday:false,
      phone:node.phonePosition,phoneDetail:null,charging:!!node.phoneCharging,
      newCable:{id:node.newCableId,position:node.newCablePosition,powerConnected:!!node.newCablePowerConnected,phoneConnected:!!node.newCablePhoneConnected,visible:false,count:1,renderedCount:0,geometry:null},
      oldCable:{id:node.oldCableId,position:node.oldCablePosition,state:node.oldCableState,disconnectedEnd:null,visible:false,count:1,renderedCount:0,geometry:null},
      lunchbox:{...hidden(node.lunchboxId,node.lunchboxOwner,node.lunchboxPosition,'empty'),packed:false,body:{empty:true,foodAdded:false,washedToday:false,visible:false},lid:{...hidden(node.lidId,node.lidOwner,node.lidPosition,node.lidState),washedPreviously:true,washedToday:false,drying:null}},
      fridge:{open:false,front:hidden(node.frontContainerId,node.frontContainerOwner,node.frontContainerPosition,node.frontContainerState),back:hidden(node.backContainerId,node.backContainerOwner,node.backContainerPosition,node.backContainerState),ingredients:{origin:node.ingredientsOrigin,state:node.ingredientsState,position:node.remainingIngredientsPosition,names:[],storageDays:null,remainingAmount:null},memo:{...hidden(node.memoId,'protagonist',node.memoPosition,node.memoState),content:null}},
      coworkerBag:hidden(node.coworkerBagId,node.coworkerBagOwner,node.coworkerBagPosition,'offscreen'),coworkerWallet:hidden(node.coworkerWalletId,node.coworkerWalletOwner,node.coworkerWalletPosition,'offscreen'),
      parentBasket:{...hidden(node.parentBasketId,node.parentBasketOwner,node.parentBasketPosition,node.parentBasketPhase),phase:node.parentBasketPhase,thanksCount:0},
      detergent:hidden(node.newDetergentId,node.newDetergentOwner,node.newDetergentPosition,node.newDetergentState),oldDetergent:{...hidden(node.oldDetergentId,node.oldDetergentOwner,node.oldDetergentPosition,node.oldDetergentState),disposed:false},tissue:hidden(node.tissueId,node.tissueOwner,node.tissuePosition,node.tissueState),
      package:{...hidden(node.packageId,'protagonist',node.packagePosition,node.packageState),disposed:false},water:{position:'none',owner:'friend-house',visible:false},homeCup:{washed:true,visible:false}};
  }
  const background=node=>node.scene==='day16office'?'office-noon':node.scene==='day16bus'?'bus-seated-night':node.scene==='day16hallSeated'?'hall-seated':node.homeFocus==='bed-desk'?'home-bed-desk':'home';
  function drawBackground(asset,crop){
    const own=decoded(asset),im=own?image(asset):image('home');if(!im?.naturalWidth){fill('#62746c',0,0,1280,720);return;}
    if(crop&&own)c.drawImage(im,crop.x,crop.y,crop.w,crop.h,0,0,1280,720);else c.drawImage(im,0,0,1280,720);
  }
  function documentPanel(node){
    if(!node.documentVisible)return;
    const a=layout.documentScreen,turned=node.screenOrientation==='coworker';
    c.save();c.beginPath();c.rect(a.x,a.y,a.w,a.h);c.clip();fill('#eee9db',a.x,a.y,a.w,a.h);
    fill('#d8ddcf',a.x,a.y,a.w,63);c.fillStyle='#46594e';c.font='26px sans-serif';c.fillText('자료',a.x+31,a.y+42);
    // These are neutral shapes. They do not invent actual document words,
    // a file name, an extension, a clock time, data loss, or a save failure.
    for(let i=0;i<5;i++){
      const y=a.y+111+i*70;round(a.x+45,y,17,17,2,'#d0d6c7');
      stroke([[a.x+88,y+8],[a.x+a.w-150-(i%2)*90,y+8]],i===0?'#73877a':'#9faa9880',7);
      stroke([[a.x+88,y+27],[a.x+a.w-244-(i%3)*62,y+27]],'#a7b09e66',4);
    }
    if(node.documentSaved){c.fillStyle='#5a7261';c.font='20px sans-serif';c.fillText('저장됨',a.x+a.w-132,a.y+42);}
    if(node.documentOpenVersion==='previous'){
      round(a.x+33,a.y+a.h-96,a.w-66,64,8,'#e0e4d7','#b4bfab');c.fillStyle='#546a58';c.font='21px sans-serif';c.fillText('이전 파일',a.x+55,a.y+a.h-57);
      if(node.documentNameChecked){stroke([[a.x+217,a.y+a.h-64],[a.x+370,a.y+a.h-64]],'#899980',5);stroke([[a.x+429,a.y+a.h-64],[a.x+551,a.y+a.h-64]],'#899980',5);}
    }
    c.restore();last.document.visible=true;last.document.geometry={...a,orientation:turned?'coworker':'self',reviewed:layout.reviewed};
    if(turned){
      // Reproject the same completed monitor, including its painted bezel.
      // The shared canvas may have a device-pixel backing store.
      monitorCanvas.getContext('2d').drawImage(c.canvas,0,0,c.canvas.width,c.canvas.height,0,0,1280,720);
      drawBackground('office-noon',null);
      const source={x:50,y:28,w:1184,h:676},quad=[[70,42],[1170,108],[1170,640],[70,685]];
      for(let i=0;i<296;i++){
        const t=i/296,u=(i+1)/296,x=70+1100*t,y=42+66*t,h=643-111*t;
        c.drawImage(monitorCanvas,source.x+source.w*t,source.y,source.w*(u-t)+.35,source.h,x,y,1100/296+.65,h);
      }
      last.document.geometry.projection={source,quad};
    }
    last.props.push('neutral-work-document');
  }
  function hall(node){
    if(node.kneesState==='resting'){
      const g=whole('seated-legs',layout.body);last.body={owner:'protagonist',kneesState:'resting',visible:!!g,asset:'seated-legs',geometry:g};
      if(g){g.foregroundClip=720;g.lowerEdgeBeyondCanvas=g.y+g.h>720;}
    }
    const pressed=node.handPose==='bag-handle-press',name=pressed?'bag-handle-pressed':'bag',source=layout.sourceBag[pressed?'pressed':'normal'],a=layout.bag,scale=a.w/source.width;
    const g=whole(name,{x:a.x-source.left*scale,y:a.bottom-source.bottom*scale,w:image(name)?.naturalWidth*scale});
    if(!g)return;
    Object.assign(g,{body:{...a},sourceBody:{...source},floorContact:true,singleCoupledSprite:pressed,rightEdge:g.x+g.w});
    Object.assign(last.bag,{visible:true,asset:name,geometry:g});
    if(pressed){g.sourceHandContact=layout.handContact;g.handContact={x:g.x+layout.handContact[0]*scale,y:g.y+layout.handContact[1]*scale};g.sleeveClippedAtRight=Math.abs(g.rightEdge-1280)<1;Object.assign(last.arm,{visible:true,asset:name,geometry:g});}
    last.props.push(pressed?'same-grounded-bag-handle-pressed':'same-grounded-bag');
  }
  function connector(end){
    c.save();c.translate(end.x,end.y);c.rotate(-Math.PI/2);
    if(decoded('cable-short'))c.drawImage(image('cable-short'),1258,186,225,366,-9,0,18,29.3);
    else{round(-5,0,10,20,2,'#d7d5bf','#7f8e7d');round(-3,-4,6,6,1,'#9ca99a');}c.restore();
  }
  function oldCable(node){
    if(node.oldCableVisible){
      shadow(600,628,42,7);c.beginPath();c.moveTo(574,605);c.bezierCurveTo(540,625,572,643,609,626);c.bezierCurveTo(639,611,633,642,601,645);c.strokeStyle='#c7bda3';c.lineWidth=5;c.stroke();round(569,597,10,18,2,'#d8cfb5','#777e70');round(597,640,8,13,2,'#cfc3aa','#777e70');
      Object.assign(last.oldCable,{visible:true,renderedCount:1,geometry:{surface:'floor-beside-bed',center:{...layout.oldCable},disconnectedEnd:null,reviewed:layout.reviewed}});
    }
  }
  function newCable(node,phone){
    if(!node.newCableVisible)return;
    const power={...layout.power},connected=!!node.newCablePhoneConnected,end=connected&&phone.port?{...phone.port}:{...layout.freeEnd};
    shadow(792,384,21,7);round(778,346,31,44,5,'#c9c6b4','#7f8a7d');round(781,350,25,32,4,'#ded9c5');round(787,382,14,5,2,'#4f625b');
    for(const[color,width]of[['#686f5d80',8],['#d0cbb4',5],['#ece5cd',1.8]]){
      c.beginPath();c.moveTo(power.x,power.y);c.bezierCurveTo(842,434,1000,347,1023,295);c.bezierCurveTo(1038,264,end.x+50,end.y,end.x+28,end.y);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();
    }
    connector(end);round(788,385,12,14,2,'#d4cfb8','#89917f');
    Object.assign(last.newCable,{visible:true,renderedCount:1,geometry:{power,end,phonePort:connected&&phone.port?{...phone.port}:null,gap:connected&&phone.port?Math.hypot(end.x-phone.port.x,end.y-phone.port.y):null,reviewed:layout.reviewed}});
  }
  function phoneOptions(node){
    if(node.phonePosition==='desk')return layout.deskPhone;
    if(node.homeFocus==='bed-desk')return {x:160,y:95,w:280,h:470};
    return {x:815,y:145,w:303,h:506};
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,asset);
    const spots={d16_turnPhoneOn:[.80,.72],d16_pressBagHandle:[.79,.34],d16_connectAtDesk:[.86,.49]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,last.camera);
    if(scene==='day16office')documentPanel(node);if(scene==='day16hallSeated')hall(node);
    if(node.homeFocus==='bed-desk')oldCable(node);
    let phone={hotspots:{},port:null};
    if(window.Day16PhonePainted){phone=Day16PhonePainted.draw(node,{state,time,...phoneOptions(node)});last.phone=phone.position;last.phoneDetail=phone;}
    if(node.homeFocus==='bed-desk')newCable(node,phone);
    if(phone.hotspots?.screenOff)spots.d16_turnPhoneOff=phone.hotspots.screenOff;
    if(phone.hotspots?.erase)spots.d16_eraseDraft=phone.hotspots.erase;
    c.restore();return {hotspots:spots};
  }
  window.Day16Painted={active:false,ready,image,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day16Painted.active=STORY[state.node]?.dayIndex===16;return(Day16Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
