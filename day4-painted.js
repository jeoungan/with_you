/* Day four: the borrowed umbrella, one photograph, and two deliberate routes. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,D=window.Day3Painted;
  const {c,stroke,text,ellipse,shadow}=P,{cut,ink,hand,snack}=D.props;
  const names=['office-desk-side','train-station','train-open','pork-restaurant','platform','platform-return','hall-glance','meal-full','meal-leftover','meal-coworker'];
  const images=new Map(),failed=new Set();
  const empty=()=>({asset:null,ready:false,props:[],umbrella:null,snack:null,phone:null,meal:null,coworkerAway:false,door:null,sleeve:false,photoSrc:null});
  let last=empty();
  for(const name of [...names,'office-noon']){
    const im=new Image();images.set(name,im);im.onload=()=>window.dispatchEvent(new Event('artready'));im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${name==='office-noon'?'art-v017':'art-v019'}/${name}.webp`;
  }
  const image=name=>images.get(name)||D.image(name);
  const ready=()=>[...images.values()].every(im=>im.complete&&im.naturalWidth)&&D.ready()&&window.dayFourPhotoStatus().loaded;
  const prop=name=>last.props.push(name);
  function strap(x,y,touches){
    c.beginPath();c.moveTo(x,y);
    if(touches)c.bezierCurveTo(x+24,y+8,778,465,768,478);
    else c.bezierCurveTo(x+32,y+8,x+34,y+54,x+15,y+50);
    if(touches)c.bezierCurveTo(758,490,x+14,y+29,x,y+3);
    else c.bezierCurveTo(x+2,y+47,x-3,y+15,x,y);
    c.strokeStyle='#425954';c.lineWidth=6;c.lineJoin='round';c.stroke();
    c.strokeStyle='#8c9c8470';c.lineWidth=1.4;c.stroke();
  }
  function umbrella(id){
    const mode={d4_office:'held',d4_umbrellaWheel:'wheel',d4_umbrellaLifted:'lifted',d4_umbrellaReturned:'returned'}[id];
    if(!mode)return;
    const b=ink('umbrella-closed');
    if(mode==='held'){
      c.save();c.translate(1029,179);c.rotate(-.065);cut('umbrella-closed',-27,0,530*b.w/b.h,530);c.restore();hand(1070,550,.85,230,{pose:'grip',owner:'protagonist'});
    }else{
      const x=mode==='returned'?435:mode==='lifted'?599:704,y=mode==='returned'?570:mode==='lifted'?347:497,h=mode==='returned'?376:389,w=h*b.w/b.h;
      if(mode!=='lifted')shadow(x,y+4,43,8);
      c.save();c.translate(x,y);c.rotate(Math.PI);cut('umbrella-closed',-w/2,0,w,h);c.restore();
      if(mode==='lifted')hand(x+28,y-41,.85,490,{pose:'grip',owner:'protagonist'});
      strap(x-3,y-21,mode==='wheel');
    }
    last.umbrella=mode;prop(`umbrella-${mode}`);
  }
  function meal(node){
    last.meal=node.riceLeft?'leftover':'full';last.coworkerAway=!!node.coworkerAway;
    // Both place settings remain when the colleague goes to get sauce.
    c.drawImage(image('meal-coworker'),571,177,343,229);
    if(!last.coworkerAway){c.save();c.translate(955,242);c.rotate(Math.PI+.12);hand(0,0,.77,480,{pose:'rest',owner:'coworker'});c.restore();prop('coworker-hand');}
    c.drawImage(image(`meal-${last.meal}`),342,430,603,402);
    stroke([[987,596],[1000,683]],'#a5a79b',4);stroke([[1000,594],[1013,681]],'#caccc2',3);
    stroke([[552,204],[541,280]],'#a5a79b',3);stroke([[543,204],[532,280]],'#c3c5b9',2.5);
    prop(`meal-${last.meal}`);prop('coworker-setting');if(last.coworkerAway)prop('coworker-away');
  }
  function phone(node,options){
    const result=Day4Phone.draw(node,options),modes={'question-erased':'empty-draft','message-draft':'caption-draft','message-sent':'sent','photo-sent':'sent'};
    last.phone=modes[result.mode]||result.mode;prop(`phone-${last.phone}`);
    if(node.photoView)last.photoSrc=window.dayFourPhotoStatus().src;
    return result.hotspots;
  }
  function lowered(){Day4Phone.lowered({x:766,y:631,w:224,h:132});last.phone='lowered';prop('phone-lowered');}
  function sleeve(touch=false){
    c.save();c.translate(472,touch?618:627);c.rotate(-.17);
    const paint=c.createLinearGradient(-104,0,104,95);paint.addColorStop(0,'#657b80');paint.addColorStop(.55,'#4d626b');paint.addColorStop(1,'#364e59');
    c.fillStyle=paint;c.beginPath();c.moveTo(-141,125);c.lineTo(-116,26);c.quadraticCurveTo(-87,-12,-37,-3);c.lineTo(99,30);c.lineTo(165,125);c.fill();
    c.save();c.clip();for(let i=0;i<130;i++)stroke([[-138+i*29%288,i*43%119],[-134+i*29%288,i*43%119+1]],i%2?'#a5b0a330':'#283f4b34',1);
    c.beginPath();c.moveTo(-63,18);c.bezierCurveTo(-40,12,-17,33,8,28);c.bezierCurveTo(29,26,42,47,59,51);c.strokeStyle='#aab3a16b';c.lineWidth=2;c.stroke();c.restore();
    if(touch){c.save();c.translate(22,20);c.rotate(-1.07);hand(0,0,.66,450,{pose:'touch',owner:'protagonist'});c.restore();}
    c.restore();last.sleeve=touch;prop('dry-sleeve-mark');
  }
  function sign(id){
    c.save();c.translate(170,94);c.rotate(.068);
    text(id==='d4_missedPlatform'?'← 반대편 승강장':id==='d4_returnPlatform'?'← 돌아가는 전철':'← 환승 통로',0,0,28,'#ebe9d7');c.restore();
    c.save();c.translate(542,128);c.rotate(.07);text('출구 →',0,0,19,'#e9e5d1');c.restore();prop('station-sign');
  }
  function background(node,id){
    if(node.scene==='office')return id==='d4_afterLunch'?'office':id==='d4_lunchInvitation'?'office-noon':'office-desk-side';
    if(node.scene==='officeLunch')return 'pork-restaurant';
    if(node.scene==='trainPhoto')return id==='d4_trainClosed'?'train-open':'train-station';
    if(node.scene==='platform')return id==='d4_returnPlatform'?'platform-return':'platform';
    if(node.scene==='hallLow')return id==='d4_tableGlance'?'hall-glance':'hall-seated';
    return node.scene==='street'?'street':'home';
  }
  function render(scene,state){
    const id=state.node,node=STORY[id],asset=background(node,id);last={...empty(),asset,ready:ready()};if(!last.ready)return null;
    const spots={d4_setUmbrella:[.57,.67],d4_liftUmbrella:[.49,.79],d4_returnUmbrella:[.35,.75],d4_oppositePlatform:[.245,.16],d4_raisePhoto:[.69,.87],d4_touchSleeve:[.255,.84]};
    c.save();c.clearRect(0,0,1280,720);
    if(scene==='officeLunch'){
      const im=image(asset),top=im.naturalHeight*.533;
      c.drawImage(im,0,top,im.naturalWidth,im.naturalHeight-top,0,0,1280,720);
    }else c.drawImage(image(asset),0,0,1280,720);
    if(scene==='office'){
      umbrella(id);if(id==='d4_afterLunch'){P.bag(1080,605);prop('bag');prop('work-closed');}
    }else if(scene==='officeLunch'){
      meal(node);if(node.phoneMode){const p=phone(node);if(p.shutter)spots.d4_takePhoto=p.shutter;}
    }else if(scene==='trainPhoto'){
      text(id==='d4_missed'?'다음 역에 도착합니다':'환승역에 도착했습니다',54,49,19,'#e4e7cf');
      if(id==='d4_trainClosed'){Day4Phone.lowered({x:660,y:632,w:230,h:132});last.phone='lowered';last.door='train-open';prop('phone-lowered');prop('train-open');}
      else{const p=phone(node);spots.d4_lowerForTransfer=p.close;}
    }else if(scene==='platform')sign(id);
    else if(scene==='street')lowered();
    else if(scene==='hallLow'){
      last.door='closed';prop('friend-door-closed');
      if(id!=='d4_tableGlance'){
        P.bag();prop('bag');cut('socked-feet',569,590,167);
        if(id==='d4_showPhoto'){const p=phone(node,{x:815,y:178,w:300,h:480});spots.d4_lowerPhone=p.close;}
        else if(id==='d4_sleeve')sleeve(true);
        else{lowered();sleeve();}
      }else prop('table-obscured');
    }else if(scene==='day4home'){
      shadow(481,648,81,13);snack(state.facts.snackFlavor,472,597,105,-.13);last.snack={flavor:state.facts.snackFlavor,count:1,location:'own-table',sealed:true};prop('snack-own-table');
      if(id==='d4_end'){Day4Phone.table();last.phone='table';prop('phone-table');}
      else{const p=phone(node);if(p.send)spots[node.photoView==='attachment'?'d4_sendPhoto':'d4_sendMessage']=p.send;if(p.erase)spots.d4_eraseQuestion=p.erase;}
    }
    c.restore();return {hotspots:spots};
  }
  window.Day4Painted={active:false,ready,status:()=>({...last,loaded:[...images].filter(([,im])=>im.complete&&im.naturalWidth).map(([name])=>name),failed:[...failed]})};
  window.drawScene=(scene,state,time=0)=>{Day4Painted.active=STORY[state.node]?.dayIndex===4;return(Day4Painted.active&&render(scene,state))||previous(scene,state,time);};
})();
