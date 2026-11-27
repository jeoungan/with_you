/* Day five: painted places and live objects follow the existing 43-node story. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,D=window.Day3Painted;
  const {c,fill,round,stroke,text,ellipse,shadow}=P,{cut,hand,snack}=D.props;
  const names=['bus-seated','bus-seated-night','stop-night','stop-night-arrived','store-window-dry','store-night-shelf','store-night-counter','meal-wrapped','meal-open'];
  const images=new Map(),failed=new Set(),bounds=new Map();
  const empty=()=>({asset:null,ready:false,props:[],phone:null,phoneDetail:null,bag:null,door:null,meal:null,food:null,chopsticks:false,foodLocation:null,sleeveCaught:false,eyesClosed:false,bus:null,light:null,snack:null,work:null});
  let last=empty();
  for(const name of [...names,'office-desk-side']){const im=new Image();images.set(name,im);im.onload=()=>window.dispatchEvent(new Event('artready'));im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/${name==='office-desk-side'?'art-v019':'art-v020'}/${name}.webp`;}
  const image=name=>images.get(name)||D.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth);
  const ready=()=>names.every(decoded)&&['office-desk-side','office','home','hall-standing','hall-seated','street','stop','bag','friend-entry','socked-feet','snacks'].every(decoded)&&!!window.Day5PhonePainted;
  const prop=name=>last.props.push(name);
  function assetBounds(name){
    if(bounds.has(name))return bounds.get(name);
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0);const d=cx.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=0,b=0;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(d[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
    const box={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,box);return box;
  }
  function object(name,x,y,w,h=null){const b=assetBounds(name);c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);}
  function bag(x=348,y=553,place='floor'){P.bag(x,y);last.bag=place;prop(`bag-${place}`);}
  function phone(node,state,time,options={}){
    const detail=Day5PhonePainted.draw(node,{state,time,effectAge:state.effectAge,buzzAge:state.effectAge,motion:state.settings?.motion,x:816,y:190,w:291,h:470,...options});
    last.phone=detail.position||node.phonePosition||null;last.phoneDetail=detail;
    if(last.phone!=='bag')prop(`phone-${last.phone}`);
    return detail.hotspots||{};
  }
  function background(node,id,state){
    if(['office','work'].includes(node.scene))return id==='d5_sit'?'office-desk-side':'office';
    if(node.scene==='stop')return id==='d5_stopEarlier'?'stop':id==='d5_waitingBus'?'stop-night-arrived':'stop-night';
    if(node.scene==='lateBus')return state.facts.workDay5==='later'?'bus-seated-night':'bus-seated';
    if(node.scene==='hallLow')return 'hall-seated';
    if(node.scene==='hall')return id==='d5_parentGoodbye'?'friend-entry':'hall-standing';
    if(node.scene==='lateStore')return id==='d5_shop'?'store-night-shelf':'store-night-counter';
    if(node.scene==='lateMeal')return 'store-window-dry';
    return node.scene==='street'?'street':'home';
  }
  function monitor(node,state){
    const sent=!!node.workFileSent,opened=['bag-down','work-compare'].includes(node.visual),off=!!node.phoneMode;
    if(off){last.work='closed';prop('monitor-closed');return;}
    fill('#c8d2cd',378,244,476,249);fill('#597378',378,244,476,31);
    text(sent?'수정한 파일':opened?'두 문서 확인':'확인 요청',394,266,16,'#f1eddd');
    if(opened||sent){
      for(let i=0;i<2;i++){
        const x=397+i*223;round(x,289,205,184,4,'#efebdf','#b1bbae');
        text(i?'확인할 문서':'기준 문서',x+12,314,15,'#4b6266');
        for(let r=0;r<3;r++){
          const key=['a','b','c'][r],v=i?state.work?.values?.[key]??[12,24,18][r]:[12,21,18][r],y=349+r*41;
          if(state.work?.selected===key)fill('#dae1d4',x+7,y-21,191,33);
          text(key.toUpperCase(),x+16,y,16,'#50646a');text(String(sent&&key==='b'?21:v),x+157,y,17,'#455e63');
          stroke([[x+12,y+9],[x+193,y+9]],'#c6cabc',1);
        }
      }
      if(sent){round(694,438,135,36,5,'#d0dccb');text('파일 보냄',722,463,18,'#45615d');}
    }else{
      round(437,308,349,127,6,'#f0ecdd','#b9c2b6');text('항목 하나 다시 확인',467,357,25,'#41585c');
      stroke([[468,383],[714,383]],'#aebdb6',3);stroke([[468,401],[646,401]],'#c0c8ba',2);
    }
    last.work=sent?'sent':opened?'compare':'request';prop(`work-${last.work}`);
  }
  function sleeveCaught(){
    // The pinched cloth meets the existing bag's visible brass zipper pull.
    c.save();c.beginPath();c.moveTo(433,740);c.lineTo(306,606);c.quadraticCurveTo(302,594,320,578);c.lineTo(345,566);c.lineTo(334,589);c.quadraticCurveTo(336,602,353,609);c.lineTo(512,740);c.closePath();
    const g=c.createLinearGradient(313,579,477,729);g.addColorStop(0,'#425a63');g.addColorStop(.46,'#687d81');g.addColorStop(1,'#3b525e');c.fillStyle=g;c.fill();c.clip();
    for(let i=0;i<100;i++)stroke([[303+i*29%204,567+i*43%177],[307+i*29%204,569+i*43%177]],i%2?'#b9bbae2b':'#223c4928',1);
    stroke([[319,591],[335,583],[342,571]],'#d0c6a17f',1.5);stroke([[341,608],[378,641],[420,696]],'#263f4d75',4);
    stroke([[325,609],[362,650],[422,716]],'#9caba444',6);stroke([[350,617],[391,645],[469,727]],'#223b484c',7);
    stroke([[324,586],[337,591],[346,599]],'#a7b3a783',3);c.restore();
    // A small copper edge remains on top of the caught cuff; it is not a new zipper.
    stroke([[347,564],[341,578],[345,580],[350,565]],'#c0a06b',2);
    last.sleeveCaught=true;prop('sleeve-caught');
  }
  function quietHand(){c.save();c.translate(413,660);c.rotate(-.35);hand(0,0,.7,205,{pose:'rest',owner:'protagonist'});c.restore();prop('hand-beside-bag');}
  function knees(){
    c.save();const g=c.createLinearGradient(420,617,790,710);g.addColorStop(0,'#4d626b');g.addColorStop(.5,'#657780');g.addColorStop(1,'#415963');
    for(const x of[423,651]){c.beginPath();c.moveTo(x-20,745);c.quadraticCurveTo(x-16,646,x+42,625);c.quadraticCurveTo(x+103,628,x+129,745);c.closePath();c.fillStyle=g;c.fill();stroke([[x+22,664],[x+41,737]],'#a8b2ae26',2);}
    c.restore();prop('knees');
  }
  function chopstickHolder(){
    const x=927,y=554;shadow(x,y+19,78,15);
    for(let i=0;i<8;i++){
      const px=x-37+i*10,py=y-137+(i%3)*6;stroke([[px,py],[px+7,y-7]],'#c8b089',7);stroke([[px-1,py],[px+5,y-12]],'#eadbc0',3);
    }
    const g=c.createLinearGradient(x-58,y,x+57,y);g.addColorStop(0,'#9b8061');g.addColorStop(.45,'#ceb891');g.addColorStop(1,'#8d755b');
    c.beginPath();c.moveTo(x-59,y-66);c.lineTo(x+52,y-66);c.lineTo(x+43,y+13);c.quadraticCurveTo(x,y+30,x-50,y+14);c.closePath();c.fillStyle=g;c.fill();ellipse(x-3,y-66,56,12,'#665947');
    for(let i=0;i<8;i++)stroke([[x-42+i*11,y-78],[x-40+i*11,y-63]],'#e4d2ae',5);
    text('젓가락',x-33,y-19,19,'#584d3e');prop('chopsticks-counter');
  }
  function chopsticks(x=825,y=576,wrapped=false){
    c.save();c.translate(x,y);c.rotate(.21);shadow(8,17,74,12);
    stroke([[-8,-107],[-3,78]],'#b2956c',5);stroke([[6,-105],[11,79]],'#ceb891',5);
    stroke([[-9,-106],[-5,77]],'#e6d5af',1.6);stroke([[5,-104],[9,78]],'#e9dabc',1.5);
    if(wrapped){round(-15,-3,37,93,2,'#ded5bc','#b5ab91');stroke([[-9,7],[12,8]],'#c0b595',2);}
    c.restore();last.chopsticks=true;prop(wrapped?'chopsticks-wrapped':'chopsticks-open');
  }
  function meal(node,{x=390,y=392,w=422,location='window'}={}){
    const open=!!node.foodOpen,name=open?'meal-open':'meal-wrapped',b=assetBounds(name),closed=assetBounds('meal-wrapped');
    // The peeled film extends upwards. Align the unchanged container's lower edge,
    // not the changed alpha rectangle, so opening the food never slides the bowl.
    const bottom=y+w*closed.h/closed.w,top=bottom-w*b.h/b.w;
    shadow(x+w/2,bottom-5,w*.43,16);object(name,x,top,w);
    last.meal=open?'open':'wrapped';last.food=last.meal;last.foodLocation=location;prop(`meal-${last.meal}`);
    if(node.chopsticks)chopsticks(x+w+55,548,!open);
    if(open){
      c.save();for(let i=0;i<3;i++){c.beginPath();c.moveTo(x+113+i*61,y+34);c.bezierCurveTo(x+97+i*61,y+9,x+126+i*61,y-14,x+112+i*61,y-40);c.strokeStyle='#e8e4d261';c.lineWidth=3;c.stroke();}c.restore();prop('food-steam');
    }
  }
  function render(scene,state,time){
    const id=state.node,node=STORY[id],asset=background(node,id,state);last={...empty(),asset,ready:ready()};if(!last.ready)return null;
    const spots={d5_lowerBag:[.84,.60],d5_sitDown:[.75,.35],d5_boardEarly:[.766,.482],d5_checkBusSign:[.16,.28],d5_boardLater:[.766,.482],d5_setBagDown:[.27,.81],d5_freeSleeve:[.20,.87],d5_lookAtDoor:[.75,.44],d5_standUp:[.52,.87],d5_buyFood:[.48,.57],d5_sitAtWindow:[.53,.83],d5_backToCounter:[.20,.43],d5_takeChopsticks:[.724,.61],d5_openFood:[.415,.77],d5_tasteFood:[.415,.77]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);c.drawImage(image(asset),0,0,1280,720);
    if(node.phonePosition==='bag'||!node.phonePosition)phone(node,state,time,{position:'bag'});
    if(['office','work'].includes(scene)){
      if(state.facts.workDay5==='later')fill('#24374626',0,0,1280,720);
      if(id!=='d5_sit')monitor(node,state);
      if(id==='d5_office'){
        // A worn strap enters from the shoulder, while the bag hangs at the right edge.
        stroke([[1243,-18],[1175,253],[1238,363]],'#293f41',18);stroke([[1240,-18],[1172,253],[1235,363]],'#69766a70',3);
        bag(1208,379,'shoulder');
      }else if(id==='d5_sit'){
        fill('#835c3723',0,0,1280,720);bag(443,536,'floor');
      }else{last.bag='floor-offscreen';prop('bag-floor-offscreen');}
      if(node.phoneMode)phone(node,state,time);
    }else if(scene==='street'){
      last.light=state.facts.workDay5==='later'?'night':'dusk';if(last.light==='night')fill('#172d4263',0,0,1280,720);
      const p=phone(node,state,time);if(p.send)spots.d5_sendLateMessage=p.send;
    }else if(scene==='stop'){
      last.light=id==='d5_stopEarlier'?'dusk':'night';last.bus=id==='d5_stopLater'?'absent':'arriving';last.phone='bag';prop(`bus-${last.bus}`);
    }else if(scene==='lateBus'){
      last.light=state.facts.workDay5==='later'?'night':'dusk';
      knees();bag(510,633,'lap');last.phone='bag';last.eyesClosed=!!node.eyesClosed;
      if(node.visual==='bus-eyes-open'){text('정류장 안내',970,94,22,'#efdec0');prop('bus-announcement-sign');}
      if(last.eyesClosed){fill('#142331f8',0,0,1280,720);const g=c.createRadialGradient(610,360,50,620,360,770);g.addColorStop(0,'#3a48402e');g.addColorStop(1,'#0b152c00');fill(g,0,0,1280,720);prop('eyes-closed');}
    }else if(scene==='hallLow'){
      last.door='closed';prop('friend-door-closed');bag();cut('socked-feet',569,590,167);
      if(node.sleeveCaught)sleeveCaught();
      if(id==='d5_quiet')quietHand();
      const p=phone(node,state,time,node.phonePosition==='floor'?{x:750,y:626,w:174,h:82}:{});
      if(p.phone){for(const action of ['d5_checkWorkNotice','d5_lookAtPhone','d5_openNotifications'])spots[action]=p.phone;}
      if(p.toggle)spots.d5_turnNotificationsOff=p.toggle;
      if(node.phonePosition==='hand'){
        spots.d5_placePhone=[.69,.89];spots.d5_lowerPhoneAgain=[.69,.89];spots.d5_putPhoneInBag=[.28,.85];
      }
      if(id==='d5_lookDoor'){
        const g=c.createRadialGradient(903,337,230,903,337,1030);g.addColorStop(0,'#13233000');g.addColorStop(1,'#13233077');fill(g,0,0,1280,720);prop('look-door');
      }
    }else if(scene==='hall'){
      last.door='closed';last.phone='bag';last.bag='carried';prop('friend-door-closed');prop('bag-carried');
    }else if(scene==='lateStore'){
      prop('night-window');last.phone='bag';last.bag='carried';
      if(id==='d5_shop')meal(node,{x:525,y:325,w:254,location:'shelf'});
      if(id==='d5_foodBought')meal(node,{x:463,y:446,w:388,location:'counter'});
      if(id==='d5_chopsticksCounter'){chopstickHolder();last.foodLocation='window';prop('food-left-at-window');}
    }else if(scene==='lateMeal'){
      meal(node);last.phone=node.phonePosition;
      if(node.phonePosition==='hand'){
        const p=phone(node,state,time,{x:896,y:171,w:273,h:449});if(p.erase)spots.d5_eraseUnsent=p.erase;spots.d5_faceDown=[.73,.89];
      }else if(node.phonePosition==='face-down')phone(node,state,time,{x:928,y:553,w:205,h:82});
    }else if(scene==='home'){
      bag(1020,567,'home');shadow(481,648,81,13);snack(state.facts.snackFlavor,472,597,105,-.13);
      last.snack={flavor:state.facts.snackFlavor,count:1,location:'own-table',sealed:true};prop('snack-own-table');last.phone='bag';
    }
    c.restore();return {hotspots:spots};
  }
  window.Day5Painted={active:false,ready,image,status:()=>({...last,failed:[...failed],loaded:[...images].filter(([,im])=>im.complete&&im.naturalWidth).map(([name])=>name)})};
  window.drawScene=(scene,state,time=0)=>{Day5Painted.active=STORY[state.node]?.dayIndex===5;return(Day5Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
