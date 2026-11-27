/* Preparation: today's own umbrella and rain stay separate from day three. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day17Painted;
  const {c,fill,stroke,text,shadow}=P;
  const names=['bag-umbrella-caught','opposite-exit-rain','rain-path-home'];
  const sources=Object.fromEntries(names.map(n=>[n,'art-v035']));
  Object.assign(sources,{'home-day':'art-v023','office-rain':'art-v018','exit-construction':'art-v027','opposite-exit-evening':'art-v027','friend-entry':'art-v018','hall-seated':'art-v016','seated-legs':'art-v029','bag':'art-v016','umbrella-closed':'art-v018','umbrella-canopy':'art-v018','towel':'art-v018','shoes':'art-v018','socked-feet-wet':'art-v018','puddle':'art-v018'});
  const images=new Map(),failed=new Set(),bounds=new Map(),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  for(const [name,folder]of Object.entries(sources)){
    const im=new Image();images.set(name,im);im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/${folder}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name),decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>Object.keys(sources).every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day18PhonePainted?.ready();
  const layout={reviewed:true,body:{x:240,y:340,w:810,h:540},bag:{x:723.4830729167,y:338.8802083333,w:550,h:366.6666666667},
    carriedBag:{x:786,y:451,w:472,h:314.6666666667},caught:{x:516,y:320,w:700},
    tableBag:{x:328,y:363,w:425,h:283.3333333333},tableUmbrella:{x:274,y:302,w:91,h:384,angle:-.7},
    heldUmbrella:{x:1029,y:179,w:100,h:530,angle:-.065},entryUmbrella:{x:1041,y:322,h:302,angle:.14},
    towel:{x:777,y:487,w:214,h:275,angle:.12},towelAtRest:{x:1094,y:190,w:125,h:184,angle:.08},dryHand:{x:860,y:405,scale:1.2,rotation:-.15,length:390},
    towelHand:{x:755,y:480,scale:1.0,rotation:-.13,length:300},rainHorizon:317};
  let last={ready:false,asset:null,props:[]};
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;const cc=cv.getContext('2d',{willReadFrequently:true});cc.drawImage(im,0,0);const d=cc.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=-1,b=-1;for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(d[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l)return null;const value={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,value);return value;
  }
  function cut(name,x,y,w,h=null,ctx=c){const b=box(name);if(!b)return null;h??=w*b.h/b.w;ctx.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h);return {x,y,w,h,source:{...b},reviewed:layout.reviewed};}
  function whole(name,a,ctx=c){if(!decoded(name))return null;const im=image(name),h=a.h??a.w*im.naturalHeight/im.naturalWidth;ctx.drawImage(im,a.x,a.y,a.w,h);return {x:a.x,y:a.y,w:a.w,h,sourceCanvas:{w:im.naturalWidth,h:im.naturalHeight},reviewed:layout.reviewed};}
  function initialize(node,state,asset){
    const hidden=(id,owner,position,st)=>({id,owner,position,state:st,visible:false,geometry:null});
    last={asset,ready:ready(),props:[],posture:node.posture,door:node.door||null,gaze:node.gaze,light:node.lightLevel,
      bag:{id:'protagonist-existing-bag',owner:'protagonist',position:node.bagPosition,state:node.bagState,zip:node.bagZip,grounded:!!node.bagGrounded,visible:false,asset:null,geometry:null,damage:null},
      umbrella:{id:node.umbrellaId,owner:node.umbrellaOwner,state:node.umbrellaState,position:node.umbrellaPosition,visible:false,wet:!!node.umbrellaWet,dripping:!!node.umbrellaDripping,zipCaught:!!node.umbrellaZipCaught,zipCatchCount:node.zipCatchCount,brand:null,purchaseDate:null,damage:null,asset:null,geometry:null},
      borrowedUmbrella:{status:'returned',visible:false},arm:{owner:'protagonist',pose:node.handPose,wet:!!node.handWet,visible:false,asset:null,geometry:null},
      body:{owner:'protagonist',kneesState:node.kneesState,visible:false,asset:null,geometry:null},
      towel:{id:node.towelId,owner:node.towelOwner,state:node.towelState,position:node.towelPosition,visible:false,identityWithEarlier:null,geometry:null},
      parent:{guidanceCount:node.parentGuidanceCount,directQuote:null,visible:false},handsDried:!!node.handsDried,
      exit:{state:node.exitState,routeStage:node.routeStage,noticeVisible:false,arrowVisible:false},shop:{id:node.shopId,lights:node.shopLights,visible:false,focused:!!node.shopVisible,purchased:false},
      rain:{stateKey:'rainDay18',destination:'friend-entry',wetness:state.rainDay18?.wetness??null,progress:state.rainDay18?.progress??null,visible:false,day3Recorded:false},
      footwear:{wetness:state.rainDay18?.wetness??node.currentWetness??null,visible:false,geometry:null},
      phone:node.phonePosition,phoneDetail:null,charging:false,friendUtterances:node.friendUtterances,friendVoice:node.friendVoice,replyGap:!!node.replyGap,forcedWaitSeconds:null,
      apologyToday:false,apologyPreviously:true,apologyAccepted:null,
      currentCup:{...hidden(node.currentCupId,node.currentCupOwner,node.currentCupPosition,'washed'),washedToday:false,washedPreviously:true,identityWithEarlier:null},homeCup:{washed:true,visible:false},pastHomeCupWashed:true,
      lunchbox:{...hidden(node.lunchboxId,node.lunchboxOwner,node.lunchboxPosition,'empty'),body:{empty:true,foodAdded:false,washedToday:false,visible:false},lid:{...hidden(node.lidId,node.lidOwner,node.lidPosition,node.lidState),washedPreviously:true,washedToday:false,drying:null}},
      newCable:{...hidden(node.newCableId,'protagonist',node.newCablePosition,node.newCableState),powerConnected:true,phoneConnected:false},oldCable:{...hidden(node.oldCableId,'protagonist',node.oldCablePosition,node.oldCableState),disconnectedEnd:null},
      parentBasket:{...hidden(node.parentBasketId,node.parentBasketOwner,node.parentBasketPosition,node.parentBasketPhase),thanksCount:0},
      package:{...hidden(node.packageId,'protagonist',node.packagePosition,node.packageState),disposed:false},detergent:hidden(node.newDetergentId,node.newDetergentOwner,node.newDetergentPosition,node.newDetergentState),oldDetergent:{...hidden(node.oldDetergentId,node.oldDetergentOwner,node.oldDetergentPosition,node.oldDetergentState),disposed:false},tissue:hidden(node.tissueId,node.tissueOwner,node.tissuePosition,node.tissueState),
      water:{position:'none',owner:'friend-house',visible:false},homeProps:{visible:false}};
  }
  function background(node){if(node.scene==='day18home')return 'home-day';if(node.scene==='day18officeExit')return 'office-rain';if(node.scene==='day18entry')return 'friend-entry';if(node.scene==='day18hallSeated')return 'hall-seated';if(node.routeStage==='construction-exit')return 'exit-construction';if(node.scene==='day18rain')return 'rain-path-home';return 'opposite-exit-rain';}
  function drawBackground(asset){const fallback=asset==='opposite-exit-rain'?'opposite-exit-evening':asset==='friend-entry'?'friend-entry':'home-day';const im=decoded(asset)?image(asset):image(fallback);last.backgroundVisible=decoded(asset);last.fallbackAsset=decoded(asset)?null:fallback;if(!im?.naturalWidth){fill('#667671',0,0,1280,720);return;}c.drawImage(im,0,0,1280,720);}
  function notice(){c.save();c.textAlign='center';text('공사 중',338,288,37,'#445a58');text('다른 출구',338,397,24,'#536863');c.restore();stroke([[282,338],[390,338]],'#536a63',11);stroke([[366,315],[392,338],[366,361]],'#536a63',10);last.exit.noticeVisible=true;last.exit.arrowVisible=true;}
  function bag(a){const g=whole('bag',a);Object.assign(last.bag,{visible:!!g,asset:'bag',geometry:g});if(g)g.floorContact=last.bag.grounded&&last.bag.position==='floor-wall';return g;}
  function droplets(x,y){for(let i=0;i<5;i++)stroke([[x+(i%2)*13,y+i*14],[x+(i%2)*13-1,y+i*14+5]],'#b8d9d488',1.8);}
  function closedUmbrella(node,where){
    const b=box('umbrella-closed');if(!b)return;
    let a=where==='entry'?layout.entryUmbrella:where==='table'?layout.tableUmbrella:layout.heldUmbrella;
    const w=a.w??a.h*b.w/b.h;c.save();c.translate(a.x,a.y);c.rotate(a.angle);const g=cut('umbrella-closed',where==='held'?-27:0,0,w,a.h);c.restore();
    last.umbrella.visible=!!g;last.umbrella.asset='umbrella-closed';last.umbrella.geometry={...a,w,reviewed:layout.reviewed};
    if(where==='held'){last.arm.visible=!!CommonProps.hand(1070,550,.85,230,{pose:'grip',owner:'protagonist'});last.arm.asset='hand-grip';last.arm.geometry={x:1070,y:550,scale:.85,reviewed:layout.reviewed};}
    if(node.umbrellaDripping)droplets(a.x+20,a.y+a.h-30);
  }
  function openUmbrella(node,step=0,lean=0){
    const b=box('umbrella-canopy');if(!b)return;
    c.save();c.translate(lean*52,step);c.rotate(lean*.018);const w=1500,h=w*b.h/b.w;cut('umbrella-canopy',-110,190-h,w,h);
    const hub={x:640,y:190-h+h*.12},grip={x:984,y:455},angle=-Math.atan2(grip.x-hub.x,grip.y-hub.y);
    c.save();c.translate(grip.x,grip.y);c.rotate(angle);const painted=!!CommonProps.umbrellaGrip(0,0,1,{owner:'protagonist'});c.restore();
    if(painted){stroke([[hub.x,hub.y],[grip.x,grip.y+2]],'#52666b',8);stroke([[hub.x+1,hub.y],[grip.x+1,grip.y+2]],'#c7ccc5',4);}
    if(node.umbrellaDripping)droplets(398,174);c.restore();
    Object.assign(last.umbrella,{visible:true,asset:'umbrella-canopy',geometry:{hub,grip,angle,canopy:{x:-110,y:190-h,w,h},reviewed:layout.reviewed}});
    Object.assign(last.arm,{visible:painted,asset:'hand-umbrella',geometry:painted?{...grip,rotation:angle,reviewed:layout.reviewed}:null});
  }
  function caught(){const g=whole('bag-umbrella-caught',layout.caught);if(!g)return;g.sourceHandleContact={x:1090,y:228};g.handleContact={x:g.x+1090*g.w/1536,y:g.y+228*g.h/1024};g.singleCoupledSprite=true;Object.assign(last.bag,{visible:true,asset:'bag-umbrella-caught',geometry:g});Object.assign(last.umbrella,{visible:true,asset:'bag-umbrella-caught',geometry:g});last.props.push('one-coupled-bag-umbrella-contact');}
  function towel(node){
    if(!node.towelVisible)return;
    const drying=node.handPose==='dry-hands',a=drying?layout.towel:layout.towelAtRest;
    let open=false;const h=layout.dryHand;
    if(drying){c.save();c.translate(h.x,h.y);c.rotate(h.rotation);open=CommonProps.hand(0,0,h.scale,h.length,{pose:'open',owner:'protagonist'});c.restore();}
    else stroke([[1087,195],[1217,205]],'#665f4e',7);
    c.save();c.translate(a.x,a.y);c.rotate(a.angle);const g=cut('towel',0,0,a.w,a.h);c.restore();
    if(!g)return;last.towel.visible=true;last.towel.geometry={...a,surface:drying?'hands':'entry-side-hook',reviewed:layout.reviewed};
    if(drying){
      // The intact cloth lies over the palm while its side is held by the other hand.
      const p=layout.towelHand;c.save();c.translate(p.x,p.y);c.rotate(p.rotation);const held=CommonProps.hand(0,0,p.scale,p.length,{pose:'pinch',owner:'protagonist'});c.restore();
      last.arm.visible=!!(open&&held);last.arm.asset='hand-open+hand-pinch';last.arm.geometry={open:{...h},holding:{...p},clothContact:{x:829,y:497},frameContinuation:'bottom',reviewed:layout.reviewed};
    }
  }
  function shoes(node,state){if(node.scene!=='day18entry')return;const wetness=state.rainDay18?.wetness??node.currentWetness;const g=cut('shoes',461,575,286);last.footwear={wetness,visible:!!g,geometry:g};if(g&&wetness==='socks'){stroke([[510,668],[568,681]],'#6b97987a',4);stroke([[658,678],[707,670]],'#6b97987a',4);}}
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,state,asset);const spots={d18_packOwnUmbrella:[.39,.55],d18_freeUmbrellaHandle:[.90,.60],d18_foldAfterShoes:[.68,.60],d18_foldAfterSocks:[.68,.60],d18_dryHands:[.78,.38]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset);
    if(scene==='day18home'){bag(layout.tableBag);if(node.umbrellaVisible)closedUmbrella(node,'table');}
    else if(scene==='day18officeExit'){if(node.umbrellaZipCaught)caught();else{bag(layout.carriedBag);if(node.umbrellaVisible)closedUmbrella(node,'held');}}
    else if(scene==='day18route'){
      if(node.routeStage==='construction-exit')notice();else{last.shop.visible=decoded('opposite-exit-rain')||decoded('opposite-exit-evening');if(node.umbrellaVisible){if(node.umbrellaState==='open')openUmbrella(node);else closedUmbrella(node,'held');}}
    }else if(scene==='day18entry'){shoes(node,state);if(node.umbrellaVisible){if(node.umbrellaState==='open')openUmbrella(node);else closedUmbrella(node,node.umbrellaPosition==='entry-stand'?'entry':'held');}towel(node);}
    else if(scene==='day18hallSeated'){const g=whole('seated-legs',layout.body);last.body={owner:'protagonist',kneesState:node.kneesState,visible:!!g,asset:'seated-legs',geometry:g};if(g){g.foregroundClip=720;g.lowerEdgeBeyondCanvas=true;}bag(layout.bag);}
    const phone=window.Day18PhonePainted?.draw(node,{state,time})||{position:node.phonePosition,visible:false,hotspots:{}};last.phone=phone.position;last.phoneDetail=phone;c.restore();return {hotspots:spots};
  }
  function rainLine(ctx,points,color,width){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
  function floor(ctx,im,s,reduced){
    const horizon=317,iw=im.naturalWidth,ih=im.naturalHeight,far=s.lane*12,bob=reduced?0:Math.sin(s.progress*1.9)*1.6;
    ctx.drawImage(im,0,0,iw,ih*horizon/720,-14-far,-1,1308,horizon+2);
    for(let y=horizon;y<720;y+=3){const d=(y-horizon)/(720-horizon),sy=clamp(y-bob*d,0,717),sh=Math.min(4,720-sy),shift=14+far+s.lane*31*d*d+45*d;ctx.drawImage(im,0,sy*ih/720,iw,sh*ih/720,-shift,y,1308+90*d,4.2);}
  }
  function drawRain(ctx,s,time,reduced=false,context={}){
    const node=context.node||STORY.d18_rain,state=context.state||{rainDay18:s};initialize(node,state,'rain-path-home');Day18Painted.active=true;
    ctx.save();ctx.beginPath();ctx.rect(0,0,1280,720);ctx.clip();ctx.clearRect(0,0,1280,720);ctx.fillStyle='#667d82';ctx.fillRect(0,0,1280,720);
    last.backgroundVisible=decoded('rain-path-home');last.fallbackAsset=last.backgroundVisible?null:'neutral-rain';
    if(last.backgroundVisible){const approach=1+s.progress*.0012;ctx.save();ctx.translate(640,317);ctx.scale(approach,approach);ctx.translate(-640,-317);floor(ctx,image('rain-path-home'),s,reduced);ctx.restore();}
    for(const p of RainWalk.puddles){const distance=p.at-s.progress;if(distance>37||distance< -3)continue;const z=clamp(1-distance/37,0,1.1),q=z*z;for(const lane of p.lanes){const x=640-s.lane*24+(lane*215-s.lane*215+s.lane*24)*q,y=321+335*q,w=182*q+12,h=50*q+6;ctx.save();ctx.globalAlpha=clamp(q*2.6,.24,1);cut('puddle',x-w/2,y-h/2,w,h,ctx);ctx.restore();}}
    const phase=RainWalk.phase(s),wind=phase.kind==='umbrella'?phase.direction:0,clock=reduced?0:time,slant=-wind*19+3;ctx.save();ctx.beginPath();for(let i=0;i<90;i++){const x=(i*173+41)%1280,y=((i*91+clock*.3)%750)-30;ctx.moveTo(x-slant,y);ctx.lineTo(x+slant*.25,y+19+i%7);}ctx.strokeStyle='#e7edec69';ctx.lineWidth=1.1;ctx.stroke();ctx.restore();
    const step=reduced?0:Math.sin(s.progress*1.9)*2.2;ctx.save();ctx.translate(1094,634+step*.5);ctx.rotate(-.14);const bg=cut('bag',-70,-42,294,null,ctx);ctx.restore();Object.assign(last.bag,{visible:!!bg,asset:'bag',geometry:bg});
    const b=box('shoes');if(b){const w=255,h=w*b.h/b.w;const g=cut('shoes',513,720-Math.min(75,h*.44)+step,w,h,ctx);last.footwear={wetness:s.wetness,visible:!!g,geometry:g};if(s.wetness==='socks'){rainLine(ctx,[[537,710],[579,715]],'#5f83925a',5);rainLine(ctx,[[692,714],[734,709]],'#5f83925a',5);}}
    // CommonProps uses the shared game canvas context, also supplied by game.js.
    if(ctx===c)openUmbrella(node,step,s.umbrella);
    ctx.restore();last.rain={stateKey:'rainDay18',destination:'friend-entry',wetness:s.wetness,progress:s.progress,visible:true,day3Recorded:false,lane:s.lane,umbrella:s.umbrella,started:s.started,pace:s.pace};
    last.phoneDetail=window.Day18PhonePainted?.draw(node,{state,time})||{position:'bag',visible:false,charging:false};last.phone='bag';last.props.push('today-rain-own-umbrella');return {hotspots:{}};
  }
  window.Day18Painted={active:false,ready,image,decoded,layout,drawRain,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day18Painted.active=STORY[state.node]?.dayIndex===18;return(Day18Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
