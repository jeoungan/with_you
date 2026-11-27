/* Preparation: three separate packets, an unspecified drink, and a closed door. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day18Painted;
  const {c,fill,round,stroke,text,shadow}=P;
  const names=['drink-neutral'],sources={'drink-neutral':'art-v036','store-night-shelf':'art-v020','store-night-counter':'art-v020',snacks:'art-v018','snacks-folded':'art-v024',home:'art-v016','home-cupboard-open-night':'art-v032','hall-seated':'art-v016','seated-legs':'art-v029',bag:'art-v016','lunchbox-empty-body':'art-v031','lunchbox-lid':'art-v031'};
  const images=new Map(),failed=new Set(),bounds=new Map();
  for(const[name,folder]of Object.entries(sources)){const im=new Image();images.set(name,im);im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/${folder}/${name}.webp`;}
  const image=name=>images.get(name)||S.image(name),decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>Object.keys(sources).every(decoded)&&!!window.CommonProps?.ready();
  const layout={reviewed:true,body:{x:240,y:340,w:810,h:540},bag:{x:723.4830729167,y:338.8802083333,w:550,h:366.6666666667},
    drink:{x:430,bottom:486,w:85},storeShelf:{x:905,bottom:500,w:150},storeHand:{x:793,bottom:592,w:224},support:{x:906,y:567,scale:1.16,length:290},
    discount:{x:685,y:480,w:145,h:44},
    ownTable:{x:419,bottom:643,w:127,angle:-.10},ownHand:{x:660,bottom:616,w:230},leftPinch:{x:648,y:370,scale:1,length:390},rightPinch:{x:894,y:370,scale:1,length:390},
    cupboard:{snack:{x:800,bottom:176,w:105},body:{x:520,bottom:351,w:200},lid:{x:745,bottom:351,w:205,h:58}}};
  let last={asset:null,ready:false,props:[]};
  function box(name,half=null){
    const key=`${name}:${half}`;if(bounds.has(key))return bounds.get(key);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);const d=ctx.getImageData(0,0,cv.width,cv.height).data;
    const start=half===null?0:Math.floor(half*cv.width/2),end=half===null?cv.width:Math.floor((half+1)*cv.width/2);let l=end,t=cv.height,r=-1,b=-1;
    for(let y=0;y<cv.height;y++)for(let x=start;x<end;x++)if(d[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l)return null;const value={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(key,value);return value;
  }
  function object(name,a,half=null,contactShadow=true){const b=box(name,half);if(!b)return null;const h=a.h??a.w*b.h/b.w,y=a.y??a.bottom-h;
    if(contactShadow)shadow(a.x+a.w/2,y+h-3,a.w*.44,5);
    c.save();if(a.angle){c.translate(a.x+a.w/2,y+h/2);c.rotate(a.angle);c.drawImage(image(name),b.x,b.y,b.w,b.h,-a.w/2,-h/2,a.w,h);}else c.drawImage(image(name),b.x,b.y,b.w,b.h,a.x,y,a.w,h);c.restore();
    return {x:a.x,y,w:a.w,h,bottom:y+h,angle:a.angle||0,sourceBody:b,half,reviewed:layout.reviewed};}
  function whole(name,a){if(!decoded(name))return null;const im=image(name),h=a.h??a.w*im.naturalHeight/im.naturalWidth;c.drawImage(im,a.x,a.y,a.w,h);return{x:a.x,y:a.y,w:a.w,h,reviewed:layout.reviewed};}
  function phoneDetail(){return{position:'bag',mode:'idle',owner:'protagonist',visible:false,recipient:null,hotspots:{},notificationsOff:true,charging:false,draft:false,draftText:'',messageText:null,incomingText:null,friendReply:null,messageAttachment:null,readReceipt:null,galleryItems:[],notificationItems:[],canReply:false,canSend:false,sentToday:0,app:null,clockTime:null,video:{id:null,visible:false,playing:false}};}
  function initialize(node,state,asset){
    const flavor=state.facts.snackFlavor,hidden=(id,owner,position,st)=>({id,owner,position,state:st,visible:false,geometry:null});
    last={asset,ready:ready(),props:[],posture:node.posture,kneesState:node.kneesState,door:node.door,light:node.lightLevel,homeFocus:node.homeFocus,
      storeSnack:{...hidden(node.storeSnackId,node.storeSnackOwner,node.storeSnackPosition,node.storeSnackState),flavor,count:1,purchased:false,shelfChanged:!!node.snackShelfChanged,asset:'snacks'},
      friendSnack:{...hidden(node.friendSnackId,node.friendSnackOwner,node.friendSnackPosition,node.friendSnackState),flavor,consumedReported:!!node.friendSnackConsumedReported,consumedDay:null,remainingAmount:null,packagingDiscarded:null,lastSeenPosition:node.friendSnackLastSeenPosition,lastSeenState:node.friendSnackLastSeenState},
      ownSnack:{...hidden(node.ownSnackId,node.ownSnackOwner,node.ownSnackPosition,node.ownSnackState),flavor,amount:node.ownSnackAmount,count:node.ownSnackCount,previouslyOpened:true,previouslyFolded:true,lastKnownPosition:'bag',moveHomeDay:null,openedToday:false,eatenToday:false,refoldedToday:!!node.ownSnackRefoldedToday,asset:'snacks-folded'},
      beverage:{...hidden(node.beverageId,node.beverageOwner,node.beveragePosition,'closed'),chosen:!!node.beverageChosen,purchased:null,for:node.beverageFor,type:null,brand:null,price:null,consumed:false,asset:'drink-neutral'},
      discount:{visible:false,conditionsVisible:false,conditionsChecked:!!node.discountConditionsChecked,amount:null,conditionText:null,geometry:null,conditionsGeometry:null},
      receipt:{questionCount:node.receiptQuestionCount,declined:!!node.receiptDeclined,taken:false},payment:{method:null,visible:false},extraSnackPurchased:false,newSnackOrdered:false,offerMoreSnack:false,
      arm:{owner:node.handOwner,pose:node.handPose,visible:false,asset:null,geometry:null},body:{owner:'protagonist',kneesState:node.kneesState,visible:false,asset:null,geometry:null},
      bag:{id:'protagonist-existing-bag',owner:'protagonist',position:node.bagPosition,state:node.bagState,zip:node.bagZip,grounded:!!node.bagGrounded,visible:false,geometry:null},
      gaze:node.gaze,headNod:!!node.headNod,nodVisibleToFriend:false,friendUtterances:node.friendUtterances,friendVoice:node.friendVoice,replyGap:!!node.replyGap,forcedWaitSeconds:null,
      friendTasteKnown:!!node.friendTasteKnown,friendTaste:node.friendTasteKnown?(node.friendTaste||(flavor==='rich'?'sweet':'salty')):null,friendTasteSource:node.friendTasteSource,friendPreference:node.friendPreference,
      phone:'bag',phoneDetail:phoneDetail(),charging:false,rainAmbient:false,
      umbrella:{...hidden(node.umbrellaId,node.umbrellaOwner,node.umbrellaPosition,node.umbrellaState),lastKnownDay:18,lastKnownState:'closed-wet',lastKnownPosition:'entry-stand'},borrowedUmbrella:{status:'returned',visible:false},
      towel:hidden(node.towelId,node.towelOwner,node.towelPosition,node.towelState),parent:{guidanceCount:0,visible:false},
      currentCup:{...hidden(node.currentCupId,node.currentCupOwner,node.currentCupPosition,'washed'),washedToday:false,washedPreviously:true},homeCup:{washed:true,visible:false},
      lunchbox:{...hidden(node.lunchboxId,node.lunchboxOwner,node.lunchboxPosition,'empty'),body:{empty:true,foodAdded:false,washedToday:false,visible:false,geometry:null},lid:{...hidden(node.lidId,node.lidOwner,node.lidPosition,node.lidState),washedPreviously:true,washedToday:false,drying:null}},
      newCable:{...hidden(node.newCableId,'protagonist',node.newCablePosition,node.newCableState),powerConnected:true,phoneConnected:false},oldCable:{...hidden(node.oldCableId,'protagonist',node.oldCablePosition,node.oldCableState),disconnectedEnd:null},
      package:{...hidden(node.packageId,'protagonist',node.packagePosition,node.packageState),disposed:false},detergent:hidden(node.newDetergentId,node.newDetergentOwner,node.newDetergentPosition,node.newDetergentState),oldDetergent:{...hidden(node.oldDetergentId,node.oldDetergentOwner,node.oldDetergentPosition,node.oldDetergentState),disposed:false},tissue:hidden(node.tissueId,node.tissueOwner,node.tissuePosition,node.tissueState),parentBasket:hidden(node.parentBasketId,node.parentBasketOwner,node.parentBasketPosition,node.parentBasketPhase),water:{position:'none',owner:'friend-house',visible:false},homeProps:{visible:false}};
  }
  function background(node){if(node.scene==='day19store')return 'store-night-shelf';if(node.scene==='day19counter')return 'store-night-counter';if(node.scene==='day19hallSeated')return 'hall-seated';return node.homeFocus==='cupboard'?'home-cupboard-open-night':'home';}
  function drawBackground(asset){last.backgroundVisible=decoded(asset);const im=decoded(asset)?image(asset):image(asset.startsWith('store-')?'store-night-counter':'home');if(im?.naturalWidth)c.drawImage(im,0,0,1280,720);else fill('#69746c',0,0,1280,720);}
  function packet(name,a,flavor,contactShadow=true){
    const half=flavor==='rich'?1:0,g=object(name,a,half,contactShadow);if(!g)return null;
    c.save();c.translate(g.x+g.w/2,g.y+g.h/2);c.rotate(a.angle||0);c.font=`${Math.max(10,g.w*.105)}px "Malgun Gothic",sans-serif`;c.textAlign='center';c.fillStyle=half?'#6f4b33':'#577053';c.fillText(half?'진한 맛':'담백한 맛',0,name==='snacks'?-g.h*.04:g.h*.02);c.restore();return g;
  }
  function discount(node){
    if(!node.discountVisible)return;const a=layout.discount;round(a.x,a.y,a.w,a.h,2,'#ded5b9','#9b9478');text('할인',a.x+14,a.y+20,18,'#6e5b43');for(let i=0;i<2;i++)stroke([[a.x+15,a.y+28+i*7],[a.x+a.w-16-i*19,a.y+28+i*7]],'#918c77',1.4);
    last.discount.visible=true;last.discount.geometry={...a,reviewed:layout.reviewed};
    if(node.storeSnackPosition==='hand'){
      last.discount.conditionsVisible=true;last.discount.conditionsGeometry={...a,content:null,sameLabel:true,reviewed:layout.reviewed};
    }
  }
  function store(node,state){
    discount(node);
    if(node.beverageVisible){const g=object('drink-neutral',layout.drink);last.beverage.visible=!!g;last.beverage.geometry=g;}
    const held=node.storeSnackPosition==='hand';
    if(node.storeSnackVisible){
      if(held){const a=layout.support;last.arm.visible=!!CommonProps.hand(a.x,a.y,a.scale,a.length,{pose:'support',owner:'protagonist'});last.arm.asset='hand-support';last.arm.geometry={...a,frameContinuation:'bottom',reviewed:layout.reviewed};}
      const g=packet('snacks',held?layout.storeHand:layout.storeShelf,state.facts.snackFlavor,!held);last.storeSnack.visible=!!g;last.storeSnack.geometry=g;
    }
  }
  function home(node,state){
    const held=node.handPose==='snack-refold',cupboard=node.homeFocus==='cupboard';
    if(cupboard){if(!decoded('home-cupboard-open-night'))return;const body=object('lunchbox-empty-body',layout.cupboard.body),lid=object('lunchbox-lid',layout.cupboard.lid);last.lunchbox.visible=!!(body||lid);Object.assign(last.lunchbox.body,{visible:!!body,geometry:body});Object.assign(last.lunchbox.lid,{visible:!!lid,geometry:lid});}
    if(!node.ownSnackVisible)return;
    const drawPinch=(a,mirror)=>CommonProps.hand(a.x,a.y,a.scale,a.length,{pose:'pinch',owner:'protagonist',mirror});
    if(held){drawPinch(layout.leftPinch,false);drawPinch(layout.rightPinch,true);}
    const a=cupboard?layout.cupboard.snack:held?layout.ownHand:layout.ownTable,g=packet('snacks-folded',a,state.facts.snackFlavor,!held);last.ownSnack.visible=!!g;last.ownSnack.geometry=g;
    if(held&&g){c.save();c.beginPath();c.rect(g.x-17,g.y-20,48,65);c.rect(g.x+g.w-32,g.y-20,48,65);c.clip();const left=drawPinch(layout.leftPinch,false),right=drawPinch(layout.rightPinch,true);c.restore();last.arm.visible=!!(left&&right);last.arm.asset='hand-pinch';last.arm.geometry={left:{...layout.leftPinch},right:{...layout.rightPinch,mirror:true},contacts:[{x:g.x+12,y:g.y+20},{x:g.x+g.w-12,y:g.y+20}],frameContinuation:'bottom',reviewed:layout.reviewed};}
  }
  function render(scene,state){
    const node=STORY[state.node],asset=background(node);initialize(node,state,asset);c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset);
    if(scene==='day19store')store(node,state);
    else if(scene==='day19hallSeated'){const g=whole('seated-legs',layout.body);Object.assign(last.body,{visible:!!g,asset:'seated-legs',geometry:g});if(g){g.foregroundClip=720;g.lowerEdgeBeyondCanvas=true;}const b=whole('bag',layout.bag);Object.assign(last.bag,{visible:!!b,geometry:b});}
    else if(scene==='day19home')home(node,state);c.restore();
    return {hotspots:{d19_chooseDrink:[.29,.60],d19_lookDiscount:[.47,.69],d19_liftStoreSnack:[.83,.61],d19_readConditions:[.47,.69],d19_putSnackBack:[.86,.71],d19_refoldOwnSnack:[.49,.77],d19_storeOwnSnack:[.13,.12]}};
  }
  window.Day19Painted={active:false,ready,image,decoded,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day19Painted.active=STORY[state.node]?.dayIndex===19;return(Day19Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();

