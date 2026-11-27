/* Sunday: collected laundry, the same opened snack, and an ordinary evening. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,D=window.Day3Painted,S=window.Day6Painted;
  const {c,fill,round,stroke,text,ellipse,shadow}=P,{hand}=D.props;
  // A restored save can enter day seven before shared images finish loading.
  // Day3's crop helper expects decoded pixels, so guard at this new call site.
  const cut=(...args)=>{if(!D.decoded(args[0]))return false;D.props.cut(...args);return true;};
  const names=['market','crossing','kitchen-open-day','grocery-big','grocery-small','snacks-open','snacks-folded','rack-empty'];
  const images=new Map(),failed=new Set(),bounds=new Map();
  for(const name of names){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/art-v024/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth);
  const ready=()=>names.every(decoded)&&S.ready()&&CommonProps.ready()&&!!window.Day7PhonePainted?.ready();
  let last={asset:null,ready:false,props:[]};
  const prop=name=>last.props.push(name);
  function box(name,half=null){
    const key=`${name}:${half}`;if(bounds.has(key))return bounds.get(key);
    const im=image(name);if(!decoded(name))return null;
    const cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
    const data=ctx.getImageData(0,0,cv.width,cv.height).data;
    const start=half===null?0:Math.floor(half*cv.width/2),end=half===null?cv.width:Math.floor((half+1)*cv.width/2);
    let l=end,t=cv.height,r=start,b=0;
    for(let y=0;y<cv.height;y++)for(let x=start;x<end;x++)if(data[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(l>end-1||t>cv.height-1)return null;
    const result={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(key,result);return result;
  }
  function object(name,x,y,w,h=null,half=null){const b=box(name,half);if(!b)return false;c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);return true;}
  function background(node){
    if(node.scene==='day7home')return node.journeyStage==='귀가'?'home':'window-day';
    if(node.scene==='day7kitchen')return node.fridgeOpen?'kitchen-open-day':'home-day';
    if(node.scene==='day7market')return 'market';
    if(node.scene==='day7crossing')return 'crossing';
    if(node.scene==='day7street')return node.lightLevel==='evening'?'street':'street-day';
    return node.scene==='day7hall'?'hall-standing-day':'hall-seated-day';
  }
  function initialize(node,state,asset){
    last={asset,ready:ready(),props:[],phone:node.phonePosition,phoneDetail:null,bag:null,door:null,
      snack:{flavor:state.facts.snackFlavor,state:node.snackState,amount:node.snackAmount,position:node.snackPosition,count:1,owner:'protagonist',visible:false,handedToFriend:false},
      socks:{state:node.socksState,wednesdayPair:2,otherCount:node.socksState==='pair-and-single'?1:2,found:node.socksState!=='pair-and-single',matched:node.socksState==='two-pairs',wednesdayPosition:node.wednesdaySocksPosition,otherPosition:node.otherSocksPosition,foundPosition:node.foundSockPosition||null,visible:false},
      rack:{position:'moved',phase:node.laundryPhase,present:!!node.rackVisible,visible:false},
      water:{position:'none',visible:false,owner:'friend-house'},
      alarm:!!node.alarmSet,charging:!!node.phoneCharging,lightsOn:node.lightsOn!==false,posture:node.posture||null,eyesClosed:!!node.eyesClosed,
      towel:{state:node.towelState,visible:false},memo:{state:node.memoState,visible:false},
      grocery:{state:node.groceryState||null,visible:false,size:null},
      clothes:{state:node.clothesState||null,visible:false},employeeCard:{position:node.employeeCardPosition||null,visible:false},
      homeCup:{washed:true,visible:false},signal:node.signalState||null};
  }
  function bag(x,y,where){P.bag(x,y);last.bag=where;prop(`bag-${where}`);}
  function rack(node){
    const x=86,y=299,w=572,b=box('rack');if(!b)return;
    const name=node.laundryPhase==='dry'?'rack':'rack-empty',im=image(name);
    shadow(x+w*.5,y+w*b.h/b.w-12,w*.42,24);
    // Both paintings share the original canvas. Keep the original full rack crop
    // for the empty state, so removing clothes cannot rescale its metal frame.
    if(decoded(name))c.drawImage(im,b.x,b.y,b.w,b.h,x,y,w,w*b.h/b.w);
    if(node.wednesdaySocksPosition==='rack'){
      cut('socks',x+451,y+88,84,95);prop('wednesday-socks-rack');
      for(const [px,py] of [[x+476,y+84],[x+512,y+81]])stroke([[px,py],[px-2,py+19]],'#b9a580',4);
    }
    if(node.otherSocksPosition==='rack-end'){
      object('striped-sock',x+522,y+77,41,94);stroke([[x+542,y+75],[x+541,y+92]],'#b59f78',4);prop('other-sock-rack-end');
    }
    last.rack.visible=true;last.socks.visible=true;prop(`rack-${node.laundryPhase}`);
  }
  function collectedLaundry(node){
    if(node.laundryPhase!=='collected')return;
    object('laundry-shirt',28,342,166,104);prop('collected-clothes');
    if(node.wednesdaySocksPosition==='with-laundry'){cut('socks',143,363,77,87);prop('wednesday-socks-laundry');}
    if(node.otherSocksPosition==='matched-with-laundry'){
      c.save();c.translate(67,385);c.rotate(-.18);object('striped-sock',0,0,36,83);object('striped-sock',28,6,36,83);c.restore();prop('other-socks-pair');
    }
    last.socks.visible=true;
  }
  function towel(node){
    if(!['towel-unfolded','sock-from-towel','socks-matched'].includes(node.visual))return;
    const folded=node.towelState==='folded',x=735,y=folded?410:339,w=287,h=folded?155:282;
    hand(x-6,y+h-21,.8,260,{pose:'pinch',owner:'protagonist'});
    hand(x+w+6,y+h-21,.8,260,{pose:'pinch',owner:'protagonist',mirror:true});
    cut('towel',x,y,w,h);
    // The edge is in the pinch, while the wrist and sleeve remain behind the cloth.
    c.save();c.beginPath();c.rect(x-25,y+h-39,45,45);c.rect(x+w-20,y+h-39,45,45);c.clip();
    hand(x-6,y+h-21,.8,260,{pose:'pinch',owner:'protagonist'});hand(x+w+6,y+h-21,.8,260,{pose:'pinch',owner:'protagonist',mirror:true});c.restore();
    if(node.foundSockPosition==='below-towel'){
      object('striped-sock',814,y+h-5,43,98);prop('sock-found-below-towel');
    }
    last.towel.visible=true;prop(`towel-${node.towelState}`);
  }
  function memo(node,x=641,y=590,scale=1,held=false){
    if(held)hand(x-58*scale,y+18*scale,.65,260,{pose:'pinch',owner:'protagonist'});
    c.save();c.translate(x,y);c.rotate(-.08);c.scale(scale,scale);shadow(0,60,84,12);
    round(-78,-66,156,127,2,'#e5dec9','#afa58c');
    for(let i=0;i<3;i++){
      round(-57,-39+i*28,8,8,1,'#d4cbb2','#8e9784');
      if(i!==1||node.memoState==='written')stroke([[-38,-34+i*28],[44-i%2*21,-34+i*28]],'#7b8979',2);
      else if(node.memoState==='one-erased')stroke([[-38,-6],[23,-6]],'#d0c5a8',3);
      else {stroke([[-38,-6],[36,-6]],'#697b6c',2);stroke([[-38,-1],[7,-1]],'#697b6c',1.5);}
    }
    if(!held){stroke([[88,-46],[74,63]],'#a68a5f',5);stroke([[88,-46],[78,55]],'#ddd0a9',2);}
    c.restore();last.memo.visible=true;prop(`memo-${node.memoState}`);
  }
  function ownSnack(node,state,{x=470,bottom=645,w=114,angle=-.10}={}){
    const flavor=state.facts.snackFlavor,half=flavor==='rich'?1:0;
    const name=node.snackState==='sealed'?'snacks':node.snackState==='half-folded'?'snacks-folded':'snacks-open';
    const b=box(name,half),h=b?w*b.h/b.w:145;
    shadow(x,bottom-3,w*.51,10);c.save();c.translate(x,bottom-h/2);c.rotate(angle);
    if(!object(name,-w/2,-h/2,w,h,half)){round(-w/2,-h/2,w,h,4,half?'#b58753':'#cecab3','#777e67');}
    c.font=`${Math.max(9,w*.105)}px "Malgun Gothic",sans-serif`;c.textAlign='center';c.fillStyle=half?'#6f4b33':'#577053';
    c.fillText(half?'진한 맛':'담백한 맛',0,node.snackState==='sealed'?-h*.04:h*.02);c.restore();
    last.snack.visible=true;last.snack.asset=name;last.snack.bounds={x:x-w/2,y:bottom-h,w,h};prop(`snack-${node.snackState}-${node.snackPosition}`);
  }
  function grocery(node){
    const held=node.groceryState!=='shelf',small=node.groceryState==='small-held';
    // The two candidates are separate from the shelves. The held object leaves
    // its shelf position, so it never appears twice in one frame.
    const shelf=(name,x,w,bottom)=>{const b=box(name),h=b?w*b.h/b.w:w*.8;shadow(x+w/2,bottom-3,w*.48,9);object(name,x,bottom-h,w);};
    if(!held||small)shelf('grocery-big',391,180,506);
    if(!held||!small)shelf('grocery-small',1000,125,489);
    if(held){
      const name=small?'grocery-small':'grocery-big',w=small?194:296,b=box(name),h=b?w*b.h/b.w:200,x=803-w/2,y=604-h;
      hand(x+w*.41,583,.95,245,{pose:'support',owner:'protagonist'});object(name,x,y,w);prop(`grocery-${small?'small':'big'}-held`);
    }
    memo(node,309,548,.80,true);last.grocery.visible=true;last.grocery.size=held?(small?'small':'big'):null;prop('grocery-candidates');
  }
  function signal(node){
    const cross=node.signalState==='cross';
    ellipse(285.5,cross?150.7:89.5,17.8,18.1,cross?'#82a37d':'#b86d5f');
    ellipse(285.5,cross?89.5:150.7,17.8,18.1,'#334944');
    // An abstract pedestrian symbol, no countdown or inferred travel time.
    const y=cross?143:82,color=cross?'#c9ddb0':'#e6bba1';
    ellipse(285.5,y-2,3,3,color);stroke([[285.5,y+3],[285.5,y+12]],color,3);
    stroke(cross?[[279,y+8],[285,y+6],[291,y+10]]:[[280,y+5],[285,y+5],[290,y+5]],color,2.2);
    stroke(cross?[[285,y+11],[280,y+17],[277,y+18]]:[[285,y+11],[282,y+18]],color,2.2);stroke([[286,y+11],[290,y+18]],color,2.2);
    prop(`signal-${cross?'cross':'wait'}`);
  }
  function hall(node,state){
    last.door='closed';prop('friend-door-closed');
    if(node.scene==='day7hall'){last.bag='carried';if(node.visual==='shoes-before-leaving'){cut('shoes',563,553,179);prop('shoes-worn');}return;}
    bag(348,553,'floor');
    if(node.snackPosition==='partly-out'){
      ownSnack(node,state,{x:439,bottom:594,w:102,angle:-.10});
      // Repaint only the bag front below the zipper. The folded top remains
      // above the opening, and the lower packet stays inside the same bag.
      c.save();c.beginPath();c.moveTo(315,566);c.lineTo(555,526);c.lineTo(600,720);c.lineTo(300,720);c.closePath();c.clip();P.bag(348,553);c.restore();
      hand(402,543,.52,410,{pose:'pinch',owner:'protagonist'});prop('hand-paused-at-bag');
    }else if(node.visual==='towel-talk')hand(394,589,.6,290,{pose:'rest',owner:'protagonist'});
  }
  function night(node){
    const held=node.clothesState==='taking-out';
    if(node.clothesState){
      if(held){hand(406,570,.7,270,{pose:'pinch',owner:'protagonist'});hand(662,557,.7,280,{pose:'pinch',owner:'protagonist',mirror:true});}
      object('laundry-shirt',416,held?433:494,264,held?186:135);last.clothes.visible=true;prop(`clothes-${node.clothesState}`);
    }
    bag(905,535,'table');
    if(node.employeeCardPosition==='bag'){
      c.save();c.translate(1004,602);c.rotate(-.1);stroke([[-16,-37],[2,-62],[19,-39]],'#84928b',4);
      round(-28,-38,58,44,3,'#d8dccb','#889488');fill('#879d92',-21,-29,13,13);stroke([[0,-23],[22,-23]],'#96a495',2);stroke([[-21,-7],[21,-7]],'#96a495',2);c.restore();
      last.employeeCard.visible=true;prop('employee-card-in-bag');
    }
  }
  function phone(node,state,time,visible=true){
    if(!window.Day7PhonePainted)return {};
    if(!visible){c.save();c.beginPath();c.rect(0,0,0,0);c.clip();}
    const info=Day7PhonePainted.draw(node,{state,time,x:815,y:145,w:303,h:506,tableX:792,tableY:612});
    if(!visible)c.restore();info.visible=visible&&info.position!=='bag';last.phoneDetail=info;last.phone=info.position;
    if(info.visible)prop(`phone-${info.position}`);return info.hotspots||{};
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,state,asset);
    const spots={d7_collectLaundry:[.35,.60],d7_foldTowel:[.60,.70],d7_matchSocks:[.91,.79],d7_checkFridge:[.76,.39],
      d7_checkMemo:[.50,.77],d7_eraseMemoItem:[.50,.77],d7_rewriteMemoItem:[.50,.77],d7_liftBigPack:[.52,.78],d7_chooseSmallPack:[.90,.84],
      d7_openOwnSnack:[.47,.77],d7_tastePlain:[.47,.77],d7_tasteRich:[.47,.77],d7_foldPlainSnack:[.47,.77],d7_foldRichSnack:[.47,.77],d7_packOwnSnack:[.47,.77],
      d7_startTakingSnack:[.29,.69],d7_putSnackBack:[.19,.66],d7_leanBack:[.55,.49],d7_greetParents:[.43,.79],
      d7_setClothes:[.41,.78],d7_checkEmployeeCard:[.78,.75],d7_checkNightCoworker:[.62,.77],d7_setAlarm:[.83,.81],d7_connectCharger:[.82,.75],d7_turnOffLight:[.225,.315]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);
    const fallback=scene.includes('hall')?'hall-seated-day':scene==='day7crossing'?'street-day':node.journeyStage==='귀가'?'home':'home-day';
    const bg=decoded(asset)?image(asset):image(fallback);if(bg?.naturalWidth)c.drawImage(bg,0,0,1280,720);else fill('#68766e',0,0,1280,720);
    if(scene==='day7home'){
      if(node.journeyStage==='귀가')night(node);else {rack(node);collectedLaundry(node);towel(node);}
    }else if(scene==='day7kitchen'){
      CommonProps.cup(node.fridgeOpen?880:93,node.fridgeOpen?294:291,node.fridgeOpen?.45:.31);last.homeCup.visible=true;prop('washed-home-cup');
      if(node.fridgeOpen)memo(node);else{ownSnack(node,state);bag(985,574,'table');}
    }else if(scene==='day7market'){grocery(node);last.bag='carried';}
    else if(scene==='day7crossing'){signal(node);last.bag='carried';}
    else if(scene==='day7hall'||scene==='day7hallLow')hall(node,state);
    else if(scene==='day7street'){last.bag='carried';prop(node.lightLevel==='evening'?'evening-street':'daylight-street');}
    const showTable=(scene==='day7kitchen')||(scene==='day7home'&&node.journeyStage==='귀가');
    const ph=phone(node,state,time,node.phonePosition!=='table'||showTable);
    if(ph.send)spots.d7_sendCoworkerReply=ph.send;
    if(ph.map)spots.d7_viewMap=ph.map;
    if(ph.closeMap)spots.d7_closeMap=ph.closeMap;
    if(ph.back)spots.d7_checkFriendHistory=ph.back;
    if(ph.phone){spots.d7_writeCoworkerReply=ph.phone;if(scene==='day7home')spots.d7_checkNightCoworker=ph.phone;}
    if(node.eyesClosed)fill('#18262cf4',0,0,1280,720);
    if(node.lightsOn===false)fill('#0e171ee8',0,0,1280,720);
    c.restore();return {hotspots:spots};
  }
  window.Day7Painted={active:false,ready,image,status:()=>({...last,failed:[...failed],loaded:[...images].filter(([,im])=>im.complete&&im.naturalWidth).map(([name])=>name)})};
  window.drawScene=(scene,state,time=0)=>{Day7Painted.active=STORY[state.node]?.dayIndex===7;return (Day7Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
