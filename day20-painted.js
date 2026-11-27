/* Day20 preparation. Geometry does not decide memory or change book ownership. */
(() => {
 'use strict';
 const previous=window.drawScene,P=window.PaintedScene,S=window.Day19Painted,{c,fill,stroke,shadow}=P;
 const names=['home-bookshelf-day','box-large-open','books-duplicate-closed','books-duplicate-open','book-other-states','home-bookshelf-floor','hand-floor-rest'];
 const sources=Object.fromEntries(names.map(n=>[n,'art-v037']));
 Object.assign(sources,{'home-day':'art-v023','hall-seated':'art-v016','hall-standing':'art-v016',street:'art-v016',bag:'art-v016','bag-handle-held':'art-v030','seated-legs':'art-v029','parcel-open':'art-v026','parcel-folded':'art-v028'});
 const images=new Map(),bounds=new Map(),failed=new Set();
 for(const[name,folder]of Object.entries(sources)){const im=new Image();images.set(name,im);im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/${folder}/${name}.webp`;}
 const image=n=>images.get(n)||S.image(n),decoded=n=>!!(image(n)?.complete&&image(n).naturalWidth&&image(n).naturalHeight);
 const ready=()=>Object.keys(sources).every(decoded)&&!!window.CommonProps?.ready();
 const layout={reviewed:false,body:{x:240,y:340,w:810,h:540},bag:{x:723.4830729167,y:338.8802083333,w:550,h:366.6666666667},
  tap:{x:834,y:474,scale:.85,rotation:-.8,length:640},floor:{x:130,y:440,w:600,h:400,sourceContact:{x:430,y:570},sourceSize:{w:1536,h:1024}},
  lifted:{x:660,y:55,w:620,h:620,source:{w:1254,h:1254,body:{x:24,y:376,w:1094,h:692},handleContact:{x:590,y:245},cuff:{x:843,y:399},strapBottom:1190}},
  floorShelf:{a:{x:681,bottom:158,w:68},b:{x:849,bottom:158,w:68},c:{x:1015,bottom:158,w:68}},
  small:{open:{x:452,bottom:700,w:255},folded:{x:192,bottom:705,w:230,h:78}},large:{x:505,bottom:705,w:440},
  shelf:{a:{x:650,bottom:444,w:68},b:{x:818,bottom:444,w:68},c:{x:982,bottom:444,w:68}},
  work:{a:{x:470,bottom:656,w:240,h:155,turn:true},b:{x:818,bottom:656,w:240,h:155,turn:true},c:{x:561,bottom:656,w:440,h:190}},aboveSmall:{x:449,bottom:604,w:272,h:156,turn:true},
  cells:{'book-other-states':[[0,610],[610,1536]]}};
 let last={asset:null,ready:false};
 function box(name,half=null){const key=`${name}:${half}`;if(bounds.has(key))return bounds.get(key);if(!decoded(name))return null;const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);const d=ctx.getImageData(0,0,cv.width,cv.height).data;const cell=half===null?null:layout.cells[name]?.[half],start=half===null?0:cell?cell[0]:Math.floor(half*cv.width/2),end=half===null?cv.width:cell?cell[1]:Math.floor((half+1)*cv.width/2);let l=end,t=cv.height,r=-1,b=-1;for(let y=0;y<cv.height;y++)for(let x=start;x<end;x++)if(d[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}if(r<l)return null;const value={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(key,value);return value;}
 function object(name,a,half=null,ground=true){const b=box(name,half);if(!b)return null;const h=a.h??a.w*b.h/b.w,y=a.y??a.bottom-h;if(ground)shadow(a.x+a.w/2,y+h-2,a.w*.43,6);c.save();if(a.turn){c.translate(a.x+a.w/2,y+h/2);c.rotate(-Math.PI/2);c.drawImage(image(name),b.x,b.y,b.w,b.h,-h/2,-a.w/2,h,a.w);}else c.drawImage(image(name),b.x,b.y,b.w,b.h,a.x,y,a.w,h);c.restore();return{x:a.x,y,w:a.w,h,bottom:y+h,sourceBody:b,half,turn:!!a.turn,reviewed:layout.reviewed};}
 function whole(name,a){if(!decoded(name))return null;const h=a.h??a.w*image(name).naturalHeight/image(name).naturalWidth;c.drawImage(image(name),a.x,a.y,a.w,h);return{...a,h,reviewed:layout.reviewed};}
 const hidden=(id,owner,position,state)=>({id,owner,position,state,visible:false,geometry:null});
 function initialize(node,state,asset){
  const choose=node.bookSortPhase==='decided'?(state.flags?.d20_receiptBookKept?'bookshelf':state.flags?.d20_receiptBookBoxed?'large-box':null):null,position=v=>v==='from-flags'?choose:v;
  const book=(prefix)=>({...hidden(node[prefix+'Id'],'protagonist',position(node[prefix+'Position']),node[prefix+'State']),title:null,genre:null,nameText:null,present:!!node[prefix+'Visible']});
  last={asset,ready:ready(),backgroundVisible:false,props:[],posture:node.posture,kneesState:node.kneesState,door:node.door||null,gaze:node.gaze,light:node.lightLevel,
   duplicateA:book('duplicateA'),duplicateB:book('duplicateB'),receiptBook:book('receiptBook'),
   bookReceipt:{...hidden(node.bookReceiptId,'protagonist',node.bookReceiptPosition,'old-bookmark'),date:null,shop:null,amount:null,text:null,removed:false,disposed:false},
   package:{...hidden(node.packageId,'protagonist',node.packagePosition,node.packageState),empty:true,disposed:false,containsCable:false,fitsBooks:node.smallBoxFitsBooks,present:!!node.packageVisible},largeBox:{...hidden(node.largeBoxId,'protagonist',node.largeBoxPosition,node.largeBoxState),purchaseDate:null,contentsCount:null,purchasedToday:node.largeBoxPurchasedToday,origin:node.largeBoxOrigin,present:!!node.largeBoxVisible},
   sorting:{choice:choose,totalBooks:null,representativeBooks:3,complete:!!node.bookSortComplete,shelfGap:!!node.bookshelfHasGap},
   arm:{owner:'protagonist',pose:node.handPose||null,visible:false,asset:null,geometry:null,empty:true},body:{owner:'protagonist',kneesState:node.kneesState,visible:false,geometry:null},bag:{id:'protagonist-existing-bag',owner:'protagonist',position:node.bagPosition,state:node.bagState,zip:node.bagZip,grounded:!!node.bagGrounded,visible:false,geometry:null},
   sameBookDifferentEditions:node.sameBookDifferentEditions,friendLaugh:{now:!!node.friendLaughNow,count:node.friendLaughCount,kind:node.friendLaughKind},bagTap:{now:!!node.bagTapNow,count:node.bagTapCount},floorGesture:node.floorGesture,protagonistSmiling:!!node.protagonistSmiling,ordinaryReturnSound:!!node.ordinaryReturnSound,friendUtterances:node.friendUtterances,friendVoice:node.friendVoice,replyGap:!!node.replyGap,forcedWaitSeconds:null,objectiveFlashback:false,memoryWinner:null,actualBookOnFloor:false,
   phone:'bag',phoneDetail:{position:'bag',mode:'idle',owner:'protagonist',visible:false,recipient:null,hotspots:{},notificationsOff:true,charging:false,draft:false,draftText:'',messageText:null,incomingText:null,friendReply:null,messageAttachment:null,readReceipt:null,galleryItems:[],notificationItems:[],canReply:false,canSend:false,sentToday:0,app:null,clockTime:null,video:{id:null,visible:false,playing:false}},charging:false,rainAmbient:false,
   ownSnack:{...hidden('day3-own-snack','protagonist','cupboard','half-folded'),flavor:state.facts.snackFlavor,amount:'half',count:1,openedToday:false,eatenToday:false},friendSnack:{...hidden('day3-friend-snack','friend','unseen','consumption-reported'),consumedReported:true,consumedDay:null,remainingAmount:null},storeSnack:{...hidden('day19-store-snack','store','shelf','sealed'),purchased:false},
   newCable:{...hidden(node.newCableId,'protagonist','desk',node.newCableState),powerConnected:true,phoneConnected:false},oldCable:{...hidden(node.oldCableId,'protagonist','bedside',node.oldCableState),disconnectedEnd:null},
   lunchbox:{...hidden(node.lunchboxId,'protagonist','cupboard','empty'),body:{empty:true,visible:false,washedToday:false},lid:{...hidden(node.lidId,'protagonist','cupboard',node.lidState),washedPreviously:true,washedToday:false}},
   currentCup:{...hidden(node.currentCupId,'protagonist','sink','washed'),washedPreviously:true,washedToday:false},homeCup:{washed:true,visible:false},
   umbrella:{...hidden(node.umbrellaId,'protagonist',node.umbrellaPosition,node.umbrellaState),lastKnownDay:18,lastKnownState:'closed-wet',lastKnownPosition:'entry-stand'},borrowedUmbrella:{status:'returned',visible:false},towel:hidden(node.towelId,'friend-house',node.towelPosition,node.towelState),
   detergent:hidden(node.newDetergentId,'protagonist',node.newDetergentPosition,node.newDetergentState),oldDetergent:{...hidden(node.oldDetergentId,'protagonist',node.oldDetergentPosition,node.oldDetergentState),disposed:false},tissue:hidden(node.tissueId,'protagonist',node.tissuePosition,node.tissueState),parentBasket:hidden(node.parentBasketId,'friend-parent',node.parentBasketPosition,node.parentBasketPhase),water:{position:'none',owner:'friend-house',visible:false}};
 }
 function drawHand(a,pose='rest'){
  c.save();c.translate(a.x,a.y);c.rotate(a.rotation||0);c.scale(1,a.scaleY||1);const shown=CommonProps.hand(0,0,a.scale,a.length,{pose,owner:'protagonist'});c.restore();
  last.arm.visible=!!shown;last.arm.asset=`hand-${pose}`;last.arm.geometry={...a,frameContinuation:'bottom',reviewed:layout.reviewed};return shown;
 }
 function hall(node){
  if(node.posture==='seated'){const g=whole('seated-legs',layout.body);Object.assign(last.body,{visible:!!g,asset:'seated-legs',geometry:g});if(g){g.foregroundClip=720;g.lowerEdgeBeyondCanvas=true;}}
  if(node.bagPosition==='hand-lifted'||node.handPose==='bag-lifted'){
   const a=layout.lifted,s=a.source,scale=a.w/s.w,pt=p=>({x:a.x+p.x*scale,y:a.y+p.y*scale});const g=whole('bag-handle-held',a);if(g){g.singleCoupledSprite=true;g.body={...pt(s.body),w:s.body.w*scale,h:s.body.h*scale};g.handleContact=pt(s.handleContact);g.clearance=720-a.y-s.strapBottom*scale;g.rightEdge=1280;}
   Object.assign(last.bag,{visible:!!g,asset:'bag-handle-held',geometry:g});Object.assign(last.arm,{visible:!!g,asset:'bag-handle-held',empty:false,geometry:g});return;
  }
  const bag=whole('bag',layout.bag);Object.assign(last.bag,{visible:!!bag,asset:'bag',geometry:bag});
  if(node.handPose==='bag-tap')drawHand(layout.tap);
  if(node.handPose==='floor-touch'){const a=layout.floor,g=whole('hand-floor-rest',a);if(g){g.contact={x:a.x+a.sourceContact.x*a.w/a.sourceSize.w,y:a.y+a.sourceContact.y*a.h/a.sourceSize.h};g.surface='empty-floor';g.frameContinuation='bottom';g.rightSourceEdgeBelowCanvas=a.y+850*a.h/a.sourceSize.h;g.originalAspect=true;}Object.assign(last.arm,{visible:!!g,asset:'hand-floor-rest',geometry:g});}
 }
 function drawBook(key,prefix,node){
  if(!node[prefix+'Visible'])return;const target=last[prefix],open=target.state==='open',name=key==='c'?'book-other-states':open?'books-duplicate-open':'books-duplicate-closed',half=key==='c'?(open?1:0):(key==='a'?0:1);
  let a=target.position==='bookshelf'?layout.shelf[key]:target.position==='above-small-box'?layout.aboveSmall:layout.work[key];
  if(node.homeFocus==='box-floor'){
   if(target.position==='work-surface')return;if(target.position==='bookshelf')a=layout.floorShelf[key];
   if(target.position==='large-box'){
    const g=last.largeBox.geometry;if(!g)return;
    a={x:g.x+g.w*(key==='a'?.29:.54),bottom:g.y+g.h*.56,w:g.w*.21,h:g.h*.32};
   }
  }else if(target.position==='large-box')return;
  if(open&&key!=='c')a={...a,x:a.x-35,w:a.w+70,h:180,turn:false};
  const g=object(name,a,half,target.position!=='large-box');Object.assign(target,{visible:!!g,asset:name,geometry:g});
  if(g&&target.position==='large-box'){g.behindFrontWall=true;g.containerId=last.largeBox.id;}
  if(g&&open&&key!=='c'){const x=g.x+g.w*.61,y=g.y+g.h*.30;stroke([[x,y],[x+g.w*.13,y+g.h*.012]],'#8d8b7c80',1.5);stroke([[x+g.w*.025,y+g.h*.035],[x+g.w*.105,y+g.h*.047]],'#8d8b7c70',1.4);target.nameMarksVisible=true;}
  if(g&&open&&key==='c'&&node.bookReceiptVisible){c.save();c.translate(g.x+g.w*.59,g.y+g.h*.12);c.rotate(-.12);fill('#d8ceb1',0,0,g.w*.075,g.h*.63);for(let i=0;i<5;i++)stroke([[g.w*.01,g.h*(.1+i*.065)],[g.w*(i%2?.055:.061),g.h*(.1+i*.065)]],'#a3a08c50',1);c.restore();Object.assign(last.bookReceipt,{visible:true,geometry:{x:g.x+g.w*.59,y:g.y+g.h*.12,w:g.w*.075,h:g.h*.63,insideBookId:target.id,reviewed:layout.reviewed}});}
 }
 function books(node){
  if(!last.backgroundVisible)return;
  if(node.packageVisible){const folded=node.packageState==='folded',g=object(folded?'parcel-folded':'parcel-open',folded?layout.small.folded:layout.small.open);Object.assign(last.package,{visible:!!g,asset:folded?'parcel-folded':'parcel-open',geometry:g});}
  if(node.largeBoxVisible){const g=object('box-large-open',layout.large);Object.assign(last.largeBox,{visible:!!g,asset:'box-large-open',geometry:g});}
  for(const[k,p]of[['a','duplicateA'],['b','duplicateB'],['c','receiptBook']])if(last[p].position!=='large-box')drawBook(k,p,node);
  const g=last.largeBox.geometry;
  if(g){c.save();const q=[[.332,.182],[.900,.331],[.738,.573],[.113,.362]].map(([x,y])=>({x:g.x+g.w*x,y:g.y+g.h*y}));c.beginPath();q.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.clip();for(const[k,p]of[['a','duplicateA'],['c','receiptBook']])if(last[p].position==='large-box')drawBook(k,p,node);c.restore();g.interiorClip=q;}
 }
 function background(node){if(node.scene==='day20hallSeated')return'hall-seated';if(node.scene==='day20hallStanding')return'hall-standing';if(node.scene==='day20entryOutside')return'street';return node.homeFocus==='box-floor'?'home-bookshelf-floor':'home-bookshelf-day';}
 function render(scene,state){const node=STORY[state.node],asset=background(node);initialize(node,state,asset);c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);last.backgroundVisible=decoded(asset);const im=decoded(asset)?image(asset):image('home-day');if(im?.naturalWidth){c.drawImage(im,0,0,1280,720);}else fill('#77796b',0,0,1280,720);if(scene==='day20hallSeated'||scene==='day20hallStanding')hall(node);else if(scene==='day20entryOutside'){hall(node);}else if(scene==='day20bookshelf')books(node);c.restore();return{hotspots:hotspots(node)};}
 function hotspots(node){const map={d20_openSmallBox:[.44,.78],d20_tryBookInSmallBox:[.44,.78],d20_refoldSmallBox:[.44,.78],d20_findDuplicateBooks:[.76,.32],d20_openFirstEdition:[.43,.81],d20_openSecondEdition:[.74,.81],d20_keepOtherEdition:[.70,.30],d20_openReceiptBook:[.53,.82],d20_keepReceiptBook:[.85,.59],d20_smileAndTapBag:[.87,.51],d20_placeHandOnEmptyFloor:[.25,.65],d20_withdrawHand:[.22,.62],d20_liftBag:[.86,.54]};return Object.fromEntries((node.actions||[]).filter(a=>map[a.id]).map(a=>[a.id,map[a.id]]));}
 window.Day20Painted={active:false,ready,image,decoded,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
 window.drawScene=(scene,state,time=0)=>{Day20Painted.active=STORY[state.node]?.dayIndex===20;return(Day20Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();





