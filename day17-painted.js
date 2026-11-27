/* Prepared Wednesday renderer. The complete v0.33 runtime remains unchanged. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day16Painted;
  const {c,fill,round,stroke,shadow}=P;
  const names=['home-sink-night'];
  const sources={'home-sink-night':'art-v034','bag':'art-v016','office-noon':'art-v017','hall-seated':'art-v016','seated-legs':'art-v029','home':'art-v016','cup':'art-v021'};
  const images=new Map(),failed=new Set(),bounds=new Map();
  for(const [name,folder] of Object.entries(sources)){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/${folder}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>Object.keys(sources).every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day17PhonePainted?.ready();
  const layout={reviewed:true,officeCrop:{x:445,y:280,w:715,h:405},documentScreen:{x:88,y:62,w:1110,h:591},
    body:{x:240,y:340,w:810,h:540},bag:{x:723.4830729167,y:338.8802083333,w:550,h:366.6666666667},
    hand:{x:405,y:605,scale:.75,rotation:-.8,length:330},thread:{x:446,y:641},
    cup:{x:631,y:418,scale:1.55},faucet:{x:631.6,y:267.8},waterTarget:{x:631,y:373}};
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
    last={asset,ready:ready(),props:[],camera:node.scene==='day17office'?layout.officeCrop:null,
      posture:node.posture,door:node.door||null,gaze:node.gaze,light:node.lightLevel,
      document:{id:node.documentId,label:node.documentLabel,phase:node.documentPhase,openVersion:node.documentOpenVersion,saved:!!node.documentSaved,nameChecked:!!node.documentNameChecked,timeChecked:!!node.documentTimeChecked,fileName:null,modifiedTime:null,content:null,itemNames:[],dataLoss:null,saveFailure:null,windowCount:node.documentWindowCount,finalChosen:!!node.documentFinalChosen,otherWindowsClosed:!!node.documentOtherWindowsClosed,itemChecked:!!node.documentItemChecked,screenOrientation:node.screenOrientation,visible:false,geometry:null},
      coworker:{questionCount:node.coworkerQuestionCount,shortReplyCount:node.coworkerShortReplyCount,questionText:null,replyText:null,confirmationCount:node.coworkerConfirmationCount,visible:false},
      bus:{phase:node.busPhase,signalStopCount:null},
      bag:{id:'protagonist-existing-bag',owner:'protagonist',position:node.bagPosition,state:node.bagState,zip:node.bagZip,grounded:!!node.bagGrounded,handleState:node.bagHandleState,visible:false,asset:null,geometry:null},
      arm:{owner:node.handOwner,pose:node.handPose,empty:true,visible:false,asset:null,geometry:null},
      body:{owner:'protagonist',kneesState:node.kneesState,visible:false,asset:null,geometry:null},
      friendUtterances:node.friendUtterances,replyGap:!!node.replyGap,forcedWaitSeconds:null,apologyToday:!!node.apologyToday,reassuranceRequested:false,apologyAccepted:null,companyStoryStartedFirst:false,eveningWorkScreenOpened:false,eveningWorkChecked:false,
      phone:node.phonePosition,phoneDetail:null,charging:!!node.phoneCharging,
      newCable:{id:node.newCableId,position:node.newCablePosition,powerConnected:!!node.newCablePowerConnected,phoneConnected:!!node.newCablePhoneConnected,visible:false,count:1,renderedCount:0,geometry:null},
      oldCable:{id:node.oldCableId,position:node.oldCablePosition,state:node.oldCableState,disconnectedEnd:null,visible:false,count:1,renderedCount:0,geometry:null},
      lunchbox:{...hidden(node.lunchboxId,node.lunchboxOwner,node.lunchboxPosition,'empty'),packed:false,body:{empty:true,foodAdded:false,washedToday:false,visible:false},lid:{...hidden(node.lidId,node.lidOwner,node.lidPosition,node.lidState),washedPreviously:true,washedToday:false,drying:null}},
      fridge:{open:false,front:hidden(node.frontContainerId,node.frontContainerOwner,node.frontContainerPosition,node.frontContainerState),back:hidden(node.backContainerId,node.backContainerOwner,node.backContainerPosition,node.backContainerState),ingredients:{origin:node.ingredientsOrigin,state:node.ingredientsState,position:node.remainingIngredientsPosition,names:[],storageDays:null,remainingAmount:null},memo:{...hidden(node.memoId,'protagonist',node.memoPosition,node.memoState),content:null}},
      coworkerBag:hidden(node.coworkerBagId,node.coworkerBagOwner,node.coworkerBagPosition,'offscreen'),coworkerWallet:hidden(node.coworkerWalletId,node.coworkerWalletOwner,node.coworkerWalletPosition,'offscreen'),
      parentBasket:{...hidden(node.parentBasketId,node.parentBasketOwner,node.parentBasketPosition,node.parentBasketPhase),phase:node.parentBasketPhase,thanksCount:0},
      detergent:hidden(node.newDetergentId,node.newDetergentOwner,node.newDetergentPosition,node.newDetergentState),oldDetergent:{...hidden(node.oldDetergentId,node.oldDetergentOwner,node.oldDetergentPosition,node.oldDetergentState),disposed:false},tissue:hidden(node.tissueId,node.tissueOwner,node.tissuePosition,node.tissueState),
      package:{...hidden(node.packageId,'protagonist',node.packagePosition,node.packageState),disposed:false},water:{position:'none',owner:'friend-house',visible:false},homeCup:{washed:true,visible:false}};
    last.currentCup={id:node.currentCupId,owner:node.currentCupOwner,state:node.currentCupState,position:node.currentCupPosition,visible:false,asset:'cup',geometry:null,unwashedSince:node.currentCupUnwashedSince,contents:null,dry:null,identityWithEarlier:null};
    last.pastHomeCupWashed=!!node.pastHomeCupWashed;last.dishes={phase:node.dishesPhase,types:[],count:null};
    last.thread={owner:node.threadOwner,position:node.threadPosition,state:node.threadState,size:node.threadSize,visible:false,repair:false,geometry:null};
  }
  const background=node=>node.scene==='day17office'?'office-noon':node.scene==='day17hallSeated'?'hall-seated':node.scene==='day17sink'?'home-sink-night':'home';
  function drawBackground(asset,crop){
    const own=decoded(asset),im=own?image(asset):image('home');if(!im?.naturalWidth){fill('#62746c',0,0,1280,720);return;}
    if(crop&&own)c.drawImage(im,crop.x,crop.y,crop.w,crop.h,0,0,1280,720);else c.drawImage(im,0,0,1280,720);
  }
  function documentPanel(node){
    if(!node.documentVisible)return;const a=layout.documentScreen;
    c.save();c.beginPath();c.rect(a.x,a.y,a.w,a.h);c.clip();fill('#eee9db',a.x,a.y,a.w,a.h);fill('#d8ddcf',a.x,a.y,a.w,63);
    c.fillStyle='#46594e';c.font='26px sans-serif';c.fillText('자료',a.x+31,a.y+42);
    if(node.documentFinalChosen){c.font='20px sans-serif';c.fillText('최종 선택',a.x+a.w-155,a.y+42);}
    for(let i=0;i<5;i++){
      const y=a.y+111+i*70;round(a.x+45,y,17,17,2,'#d0d6c7');
      stroke([[a.x+88,y+8],[a.x+a.w-150-(i%2)*90,y+8]],i===0?'#73877a':'#9faa9880',7);
      stroke([[a.x+88,y+27],[a.x+a.w-244-(i%3)*62,y+27]],'#a7b09e66',4);
      if(i===0&&node.documentItemChecked)stroke([[a.x+47,y+8],[a.x+52,y+13],[a.x+61,y+1]],'#56775c',3);
    }
    if(node.documentWindowCount===1){round(a.x+33,a.y+a.h-96,a.w-66,64,8,'#e0e4d7','#b4bfab');c.fillStyle='#546a58';c.font='21px sans-serif';c.fillText('열린 자료 1개',a.x+55,a.y+a.h-57);}
    c.restore();last.document.visible=true;last.document.geometry={...a,orientation:'self',reviewed:layout.reviewed};last.props.push('same-neutral-work-document');
  }
  function hall(node){
    const body=whole('seated-legs',layout.body);last.body={owner:'protagonist',kneesState:node.kneesState,visible:!!body,asset:'seated-legs',geometry:body};
    if(body){body.foregroundClip=720;body.lowerEdgeBeyondCanvas=true;}
    const bag=whole('bag',layout.bag);Object.assign(last.bag,{visible:!!bag,asset:'bag',geometry:bag});if(bag)bag.floorContact=true;
    if(!node.threadVisible||!body)return;
    const t=layout.thread;stroke([[t.x-3,t.y+1],[t.x,t.y-3],[t.x+3,t.y]],'#bdc1b2',1.4);
    last.thread.visible=true;last.thread.geometry={...t,w:6,h:4,occludedByPalm:true,reviewed:layout.reviewed};
    if(node.handPose==='trouser-thread-press'){
      const a=layout.hand;c.save();c.translate(a.x,a.y);c.rotate(a.rotation);const drawn=CommonProps.hand(0,0,a.scale,a.length,{pose:'rest',owner:'protagonist'});c.restore();
      Object.assign(last.arm,{asset:'hand-rest',visible:drawn,geometry:drawn?{...a,contact:{...t},frameContinuation:'bottom',empty:true,reviewed:layout.reviewed}:null});
    }
    last.props.push('small-thread-on-own-trousers');
  }
  function currentCup(node){
    if(!node.currentCupVisible||!decoded('home-sink-night')||!decoded('cup'))return;
    const a=layout.cup,b=box('cup');if(!b)return;
    const h=101*b.h/b.w*a.scale,w=101*a.scale,bottom=a.y+48*a.scale;
    const drawn=CommonProps.cup(a.x,a.y,a.scale);if(!drawn)return;
    const g={x:a.x-37*a.scale,y:bottom-h,w,h,bottom,surface:'basin-floor',source:{...b},reviewed:layout.reviewed};
    Object.assign(last.currentCup,{visible:true,geometry:g});last.props.push('current-cup-separate-from-past-washing');
    if(node.currentCupState==='washed'){
      const f=layout.faucet,t=layout.waterTarget;stroke([[f.x,f.y],[t.x,t.y]],'#b6d6d487',5);stroke([[f.x+1,f.y],[t.x+1,t.y]],'#e5efe19a',1.5);
      for(const [dx,dy]of [[-20,30],[4,45],[27,65]])stroke([[a.x+dx,a.y+dy-4],[a.x+dx-1,a.y+dy]],'#aec9c599',1.5);
      last.currentCup.waterGeometry={from:{...f},to:{...t},reviewed:layout.reviewed};
    }
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,asset);
    const spots={d17_pressTrouserThread:[.34,.79],d17_washCup:[.65,.57]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,last.camera);
    if(scene==='day17office')documentPanel(node);if(scene==='day17hallSeated')hall(node);
    if(scene==='day17sink')currentCup(node);
    let phone={hotspots:{},port:null};
    if(window.Day17PhonePainted){phone=Day17PhonePainted.draw(node,{state,time});last.phone=phone.position;last.phoneDetail=phone;}
    if(phone.hotspots?.send)spots.d17_sendArrivalMessage=phone.hotspots.send;
    c.restore();return {hotspots:spots};
  }
  window.Day17Painted={active:false,ready,image,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day17Painted.active=STORY[state.node]?.dayIndex===17;return(Day17Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
