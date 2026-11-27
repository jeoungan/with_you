/* Saturday: the same home objects, separate laundry, and a borrowed glass. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,D=window.Day3Painted;
  const {c,fill,round,stroke,ellipse,shadow}=P,{cut,hand,snack}=D.props;
  const backgrounds=['home-day','home-curtain','laundry','laundry-running','window-day','window-evening','stop-day','bus-day','street-day','friend-kitchen','hall-seated-day','hall-standing-day'];
  const objects=['rack','striped-sock','glass-full','glass-sip1','glass-sip2','lunch','empty-bowl','laundry-shirt'];
  const names=[...backgrounds,...objects],images=new Map(),failed=new Set(),bounds=new Map();
  for(const name of [...names,'kitchen','kitchen-open']){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${['kitchen','kitchen-open'].includes(name)?'art-v017':'art-v023'}/${name}.webp`;
  }
  const image=name=>images.get(name)||D.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth);
  const ready=()=>[...names,'kitchen','kitchen-open','socks','towel','bag'].every(decoded)&&!!window.Day6PhonePainted?.ready();
  const empty=()=>({asset:null,ready:false,props:[],phone:null,phoneDetail:null,bag:null,door:null,curtainOpen:true,homeCup:null,cup:null,receipt:null,laundry:null,socks:null,rack:null,water:null,meal:null,snack:null});
  let last=empty();
  const prop=name=>last.props.push(name);
  function box(name){
    if(bounds.has(name))return bounds.get(name);
    const im=image(name);if(!decoded(name))return null;
    const cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
    const pixels=ctx.getImageData(0,0,cv.width,cv.height).data;let l=cv.width,t=cv.height,r=0,b=0;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(pixels[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    const result={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,result);return result;
  }
  function object(name,x,y,w,h=null){const b=box(name);if(!b)return false;c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);return true;}
  const rackViews=new Set(['laundry-hanging','missing-sock','single-sock-on-rack']);
  function background(node){
    if(node.scene==='day6laundry')return rackViews.has(node.visual)?'window-day':node.laundryPhase==='running'?'laundry-running':'laundry';
    if(node.scene==='day6stop')return 'stop-day';
    if(node.scene==='day6bus')return 'bus-day';
    if(node.scene==='day6street')return 'street-day';
    if(node.scene==='day6hall')return 'hall-standing-day';
    if(node.scene==='day6hallLow')return 'hall-seated-day';
    if(node.scene==='day6friendKitchen')return 'friend-kitchen';
    if(node.scene==='day6kitchen'&&node.journeyStage==='귀가')return 'kitchen-open';
    if(node.scene==='day6home'&&node.journeyStage==='귀가')return 'window-evening';
    return node.curtainOpen===false?'home-curtain':'home-day';
  }
  function bag(x,y,where){P.bag(x,y);last.bag=where;prop(`bag-${where}`);}
  function phone(node,state,time,options={}){
    last.phone=node.phonePosition;
    if(!window.Day6PhonePainted)return {};
    if(options.visible===false){c.save();c.beginPath();c.rect(0,0,0,0);c.clip();}
    const info=Day6PhonePainted.draw(node,{state,time,x:815,y:145,w:303,h:506,...options});
    if(options.visible===false)c.restore();
    last.phoneDetail=info;if(info.position)last.phone=info.position;
    info.visible=options.visible!==false&&info.position!=='bag';
    if(info.visible)prop(`phone-${info.position}`);
    return info.hotspots||{};
  }
  function receipt(x,y,angle=0,scale=1,flat=false){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale*(flat?.36:1));shadow(0,31,37,7);
    c.beginPath();c.moveTo(-31,-46);c.lineTo(34,-43);c.lineTo(30,47);
    for(let i=0;i<7;i++)c.lineTo(30-i*10,47+(i%2?-3:2));c.closePath();c.fillStyle='#ede4cd';c.fill();
    for(let i=0;i<7;i++)stroke([[-22,-27+i*8],[19-(i%3)*7,-26+i*8]],'#9a968567',1.6);
    c.restore();prop('receipt');last.receipt.visible=true;
  }
  function deskObjects(){
    receipt(532,568,-.14);stroke([[610,594],[630,575],[699,581],[718,566],[706,548]],'#b3ac9780',6);
    stroke([[610,594],[630,575],[699,581],[718,566],[706,548]],'#e3dac7',3);
    round(705,541,11,15,2,'#d3cbbb','#9e9e8c');prop('charging-cable');
  }
  function looseClothes(node,state){
    if(['washer-sock-check','basket-sock-check'].includes(node.visual))return;
    if(node.laundryPhase==='running')return;
    const cloth=['pocket-receipt','paper-on-clothes','washer-finished','laundry-ready'].includes(node.visual);
    if(!cloth)return;
    object('laundry-shirt',581,407,326,230);prop('laundry-clothes');
    if(node.receiptPosition==='pocket'){
      // Only the part above the source shirt's pocket lip is visible.
      c.save();c.beginPath();c.moveTo(750,420);c.lineTo(846,420);c.lineTo(835,528);c.lineTo(759,520);c.closePath();c.clip();receipt(795,493,.10,.68);c.restore();prop('clothes-pocket');
    }
    hand(572,545,.85,240,{pose:'pinch',owner:'protagonist'});hand(918,545,.85,240,{pose:'pinch',owner:'protagonist',mirror:true});
    if(last.laundry.paperBits){
      for(let i=0;i<23;i++){const x=685+(i*37%166),y=505+(i*29%86);c.save();c.translate(x,y);c.rotate((i%5)*.29);fill('#e4ddc8',0,0,4+i%4,3+i%3);c.restore();}
      prop('paper-on-clothes');
    }
  }
  function rack(node){
    const moved=node.rackPosition==='moved',x=moved?86:365,y=299,w=572;
    const b=box('rack');if(!b)return;
    const h=w*b.h/b.w;shadow(x+w*.5,y+h-12,w*.42,24);object('rack',x,y,w);
    // The socks are live objects, never part of the rack background.
    cut('socks',x+451,y+88,84,95);prop('wednesday-socks-pair');
    for(const [px,py] of [[x+476,y+84],[x+512,y+81]]){stroke([[px,py],[px-2,py+19]],'#9e8764',4);stroke([[px+1,py],[px,py+15]],'#d8c4a1',2);}
    const onRack=node.singleSockPosition==='rack-end';
    if(onRack){object('striped-sock',x+522,y+77,41,94);stroke([[x+542,y+75],[x+541,y+92]],'#b59f78',4);}
    else {shadow(990,650,63,11);c.save();c.translate(981,625);c.rotate(-1.02);object('striped-sock',-21,-47,41,94);c.restore();}
    prop(onRack?'striped-sock-rack-end':'striped-sock-laundry');
    last.rack.visible=true;last.socks.visible=true;prop(`rack-${node.rackPosition}`);
  }
  function glass(node){
    const offered=node.visual==='water-offer',position=offered?'offered':node.waterPosition;
    if(position==='none')return;
    const sips=Math.max(0,Math.min(2,node.waterSips||0)),name=['glass-full','glass-sip1','glass-sip2'][sips];
    const full=box('glass-full'),ratio=full?full.h/full.w:1.3;
    let x=823,w=98,h=w*ratio,y=623-h;
    if(position==='floor'){x=836;w=66;h=w*ratio;y=637-h;shadow(x+w/2,y+h-4,46,10);}
    else if(position==='kitchen'){x=793;w=73;h=w*ratio;y=553-h;shadow(x+w/2,y+h-3,45,8);}
    else if(offered){
      x=437;w=98;h=w*ratio;y=543-h;
      c.save();c.translate(x+43,y+h-30);c.rotate(Math.PI/2);hand(0,0,1,490,{pose:'parent-support',owner:'parent'});c.restore();prop('parent-offers-glass');
    }else{
      hand(x+34,y+h-42,1,270,{pose:'support',owner:'protagonist'});prop('hand-supports-glass');
    }
    if(!object(name,x,y,w,h)){
      round(x,y,w,h,9,'#d9e4dd70','#a1b3ab');fill('#a9c1ba99',x+4,y+h*(.24+sips*.22),w-8,h*(.76-sips*.22)-5);ellipse(x+w/2,y+4,w/2,10,'#f0f1d670');
    }
    last.water.visible=true;last.water.asset=name;last.water.bounds={x,y,w,h};prop(`glass-${position}-${sips}`);
  }
  function meal(node){
    if(!node.mealState||node.mealState==='none')return;
    const name=node.mealState==='ready'?'lunch':'empty-bowl';
    const b=box(name),w=346,h=b?w*b.h/b.w:210,y=647-h;
    shadow(509,634,165,18);object(name,336,y,w);last.meal.visible=true;prop(`meal-${node.mealState}`);
  }
  function memo(){
    c.save();c.translate(641,590);c.rotate(-.08);shadow(0,60,84,12);
    round(-78,-66,156,127,2,'#e5dec9','#afa58c');
    for(let i=0;i<3;i++){round(-57,-39+i*28,8,8,1,'#d4cbb2','#8e9784');stroke([[-38,-34+i*28],[44-i%2*21,-34+i*28]],'#7b8979',2);}
    stroke([[88,-46],[74,63]],'#a68a5f',5);stroke([[88,-46],[78,55]],'#ddd0a9',2);c.restore();prop('shopping-memo');
  }
  function initialize(node,state,asset){
    const paper=node.paperBits==='by-fact'?state.facts.laundryReceiptDay6==='left':node.paperBits===true;
    const receiptState=node.receiptPosition==='by-fact'?(paper?'paper-on-clothes':'removed'):node.receiptPosition||'offscreen';
    last={...empty(),asset,ready:ready(),phone:node.phonePosition,curtainOpen:node.curtainOpen!==false,
      homeCup:{location:'own-kitchen',washed:node.cupState?node.cupState==='washed':!!state.flags?.d6_cupWashed,visible:false},
      receipt:{location:receiptState,state:receiptState,visible:false},
      laundry:{phase:node.laundryPhase||'unstarted',paperBits:paper,washerOpen:node.scene==='day6laundry'&&asset==='laundry'},
      rack:{position:node.rackPosition||null,present:!!node.rackVisible,visible:false},
      water:{objectOwner:'friend-house',owner:node.waterOwner,position:node.waterPosition||'none',sips:node.waterSips||0,level:['full','sip1','sip2'][node.waterSips||0],visible:false},
      meal:{state:node.mealState||'none',visible:false}};
    last.cup=last.homeCup;
    if(node.socksState==='pair-and-single')last.socks={wednesdayPair:2,otherSingle:1,missingFound:false,singlePosition:node.singleSockPosition,visible:false};
    if(node.snackVisible==='own-table')last.snack={flavor:state.facts.snackFlavor,count:1,location:'own-table',sealed:true,visible:false};
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,state,asset);
    const spots={d6_openCurtain:[.70,.27],d6_clearBag:[.82,.76],d6_checkPockets:[.66,.52],d6_removeReceipt:[.55,.51],d6_leaveReceipt:[.70,.70],d6_startWashRemoved:[.465,.23],d6_startWashLeft:[.465,.23],d6_washCup:[.56,.77],d6_prepareLunch:[.64,.67],d6_eatLunch:[.40,.76],d6_takeCleanLaundry:[.55,.66],d6_checkPaperBits:[.55,.66],d6_removePaperBits:[.55,.67],d6_hangLaundry:[.55,.67],d6_checkSockPair:[.69,.72],d6_lookInWasher:[.365,.46],d6_lookInBasket:[.66,.52],d6_leaveSingleSock:[.66,.52],d6_boardDayBus:[.71,.55],d6_acceptWater:[.49,.57],d6_sitWithWater:[.57,.82],d6_drinkFirstSip:[.75,.65],d6_setGlassDown:[.75,.72],d6_drinkSecondSip:[.755,.74],d6_returnWaterGlass:[.75,.72],d6_moveRack:[.53,.63],d6_writeShoppingMemo:[.48,.77],d6_finishDay:[.48,.77]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);
    const fallback=scene.includes('hall')?'hall-seated':scene==='day6bus'?'bus':'home';
    const bg=decoded(asset)?image(asset):image(fallback);
    if(bg?.naturalWidth)c.drawImage(bg,0,0,1280,720);else fill('#68766e',0,0,1280,720);
    if(scene==='day6home'&&node.journeyStage!=='귀가'){
      if(!node.curtainOpen)prop('curtain-mostly-closed');
      deskObjects();bag(1006,579,'table');
    }else if(scene==='day6laundry'){
      looseClothes(node,state);
      if(node.visual==='laundry-basket'){
        c.save();c.beginPath();c.ellipse(834,357,109,46,0,0,Math.PI*2);c.clip();object('laundry-shirt',752,317,163,100);c.restore();prop('clothes-in-basket');
      }
      if(node.receiptPosition==='removed')receipt(708,94,.08,.66,true);
      if(node.visual==='washer-ready'){
        c.save();c.beginPath();c.ellipse(463,329,85,91,0,0,Math.PI*2);c.clip();object('laundry-shirt',378,303,169,91);c.restore();prop('clothes-in-washer');
      }
      if(rackViews.has(node.visual))rack(node);
    }else if(scene==='day6kitchen'){
      if(node.journeyStage!=='귀가'){
        if(decoded('home-day')){const im=image('home-day');c.drawImage(im,0,0,im.naturalWidth*.36,im.naturalHeight*.58,0,0,1280,720);}
        CommonProps.cup(480,503,.84);last.homeCup.visible=true;prop('home-cup-washed');
      }else{
        CommonProps.cup(880,294,.45);last.homeCup.visible=true;prop('home-cup-washed');
        if(node.memoState==='written')memo();
        if(last.snack){snack(state.facts.snackFlavor,427,590,105,-.13);last.snack.visible=true;prop('snack-own-table');}
      }
    }else if(scene==='day6meal')meal(node);
    else if(scene==='day6hall'||scene==='day6hallLow'){
      last.door='closed';prop('friend-door-closed');
      if(scene==='day6hallLow')bag(348,553,'floor');else last.bag='carried';
      glass(node);
    }else if(scene==='day6friendKitchen')glass(node);
    else if(scene==='day6home'&&node.journeyStage==='귀가'){
      rack(node);if(node.memoState==='written'){c.save();c.translate(1057,350);c.scale(.45,.17);c.translate(-641,-590);memo();c.restore();}
    }
    if(['day6stop','day6bus','day6street'].includes(scene)){last.bag='carried';prop('daylight');if(scene==='day6street')prop('signs-unlit');}
    // A table or a bag may be outside this camera. Calling the phone helper with
    // an off-screen table position would put a floating phone on the floor.
    const showTable=scene==='day6meal'||(scene==='day6kitchen'&&node.journeyStage==='귀가')||(scene==='day6home'&&node.journeyStage!=='귀가');
    if(node.phonePosition==='hand'||node.phonePosition==='bag'||showTable){
      const ph=phone(node,state,time,node.phonePosition==='table'?{tableX:785,tableY:603}:{});
      if(ph.send){spots.d6_sendParentMealReply=ph.send;spots.d6_sendParentAteReply=ph.send;spots.d6_sendHomeMessage=ph.send;}
      if(ph.photo)spots.d6_writeParentMealReply=ph.photo;
    }else phone(node,state,time,{visible:false});
    c.restore();return {hotspots:spots};
  }
  window.Day6Painted={active:false,ready,image,status:()=>({...last,failed:[...failed],loaded:[...images].filter(([,im])=>im.complete&&im.naturalWidth).map(([name])=>name)})};
  window.drawScene=(scene,state,time=0)=>{Day6Painted.active=STORY[state.node]?.dayIndex===6;return(Day6Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
