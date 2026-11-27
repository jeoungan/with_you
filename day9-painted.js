/* Tuesday: the sealed parcel, new short cable, and older cable keep their identities. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,D=window.Day3Painted,S=window.Day5Painted;
  const {c,fill,round,stroke,ellipse,shadow}=P,{hand}=D.props;
  const names=['parcel-sealed','parcel-open','cable-short','home-bed-desk'];
  const images=new Map(),failed=new Set(),bounds=new Map();
  for(const name of names){const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/art-v026/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>[...names,'bus-seated-night','home','hall-seated','street','bag'].every(decoded)&&CommonProps.ready()&&!!window.Day9PhonePainted?.ready();
  let last={asset:null,ready:false,props:[]};const prop=name=>last.props.push(name);
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const cc=cv.getContext('2d',{willReadFrequently:true});cc.drawImage(im,0,0);const data=cc.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=0,b=0;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l||b<t)return null;const result={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,result);return result;
  }
  function object(name,x,y,w,h=null){const b=box(name);if(!b)return false;c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);return true;}
  function initialize(node,asset){
    last={asset,ready:ready(),props:[],phone:node.phonePosition,phoneDetail:null,charging:!!node.phoneCharging,
      package:{id:node.packageId,state:node.packageState,position:node.packagePosition,touch:node.packageTouch,visible:false,count:1,asset:null,bounds:null},
      newCable:{id:node.newCableId,state:node.newCableState,position:node.newCablePosition,powerConnected:!!node.newCablePowerConnected,phoneConnected:!!node.phoneCharging,visible:false,count:1,renderedCount:0,geometry:null},
      oldCable:{id:node.oldCableId,position:node.oldCablePosition,visible:false,count:1},
      bag:{position:node.bagPosition,state:node.bagState,zip:node.bagZip,visible:false},arm:{pose:null,visible:false},
      water:{visible:false,owner:'friend-house',position:'none'},door:node.door||null,lightsOn:node.lightsOn!==false};
  }
  const background=node=>({day9street:'street',day9home:'home',day9bus:'bus-seated-night',day9hallLow:'hall-seated',day9bedDesk:'home-bed-desk'}[node.scene]||'home');
  function drawBackground(asset){const im=decoded(asset)?image(asset):image('home');if(im?.naturalWidth)c.drawImage(im,0,0,1280,720);else fill('#5e6c65',0,0,1280,720);}
  function bag(x,y){P.bag(x,y);last.bag.visible=true;prop(`bag-${last.bag.position}`);}
  function markCable(geometry=null){last.newCable.visible=true;last.newCable.renderedCount=1;last.newCable.geometry=geometry;prop(`new-cable-${last.newCable.state}`);}
  function looseCable(x,y,w,angle=0){c.save();c.translate(x,y);c.rotate(angle);const drawn=object('cable-short',-w/2,-w*.32,w);c.restore();if(drawn)markCable();return drawn;}
  function parcel(node,x,bottom,w,held=false){
    const opened=node.packageState!=='sealed',name=opened?'parcel-open':'parcel-sealed';
    // The body, rather than the open flaps' outer bounds, defines scale.
    const body=opened?{left:154,bottom:1030,width:1110}:{left:112,bottom:987,width:1188},scale=w/body.width;
    const dx=x-body.left*scale,dy=bottom-body.bottom*scale;
    if(held)hand(x+w*.51,bottom-20,.75,330,{pose:'support',owner:'protagonist'});
    shadow(x+w*.5,bottom-3,w*.45,12);
    if(decoded(name)){const im=image(name);c.drawImage(im,dx,dy,im.naturalWidth*scale,im.naturalHeight*scale);last.package.visible=true;}
    Object.assign(last.package,{asset:name,bounds:{x,y:dy,w,bottom},bodyScale:scale});prop(`parcel-${node.packageState}`);
    if(opened&&node.newCableState==='boxed'){
      // The cable lies inside. Repaint the front wall so it cannot float over
      // the lip, without baking the cable into the open-box painting.
      looseCable(x+w*.49,bottom-w*.48,w*.40,.12);
      if(decoded(name)){c.save();c.beginPath();c.moveTo(dx+155*scale,dy+567*scale);c.lineTo(dx+977*scale,dy+755*scale);c.lineTo(dx+1265*scale,dy+550*scale);c.lineTo(dx+1424*scale,dy+1105*scale);c.lineTo(dx,dy+1105*scale);c.closePath();c.clip();const im=image(name);c.drawImage(im,dx,dy,im.naturalWidth*scale,im.naturalHeight*scale);c.restore();}
    }
    if(node.packageTouch==='tape-search'){
      hand(x+w*.61,bottom-w*.60,.62,480,{pose:'pinch',owner:'protagonist'});last.arm={pose:'tape-search',visible:true};prop('hand-at-sealed-tape');
    }
  }
  function knees(){
    c.save();const g=c.createLinearGradient(420,617,790,710);g.addColorStop(0,'#4d626b');g.addColorStop(.5,'#657780');g.addColorStop(1,'#415963');
    for(const x of[423,651]){c.beginPath();c.moveTo(x-20,745);c.quadraticCurveTo(x-16,646,x+42,625);c.quadraticCurveTo(x+103,628,x+129,745);c.closePath();c.fillStyle=g;c.fill();stroke([[x+22,664],[x+41,737]],'#a8b2ae26',2);}c.restore();
  }
  function bagParcel(node,x=348,y=553){
    bag(x,y);
    if(node.packagePosition==='bag-opening'){
      const dx=x-348,dy=y-553;
      c.save();c.beginPath();c.rect(395+dx,500+dy,170,47);c.clip();parcel(node,425+dx,607+dy,112);c.restore();
      c.save();c.beginPath();c.moveTo(315+dx,566+dy);c.lineTo(555+dx,526+dy);c.lineTo(600+dx,720+dy);c.lineTo(300+dx,720+dy);c.closePath();c.clip();P.bag(x,y);c.restore();prop('sealed-parcel-at-bag-opening');
      if(node.packageTouch==='corner'){hand(445+dx,547+dy,.49,440,{pose:'touch',owner:'protagonist'});last.arm={pose:'corner',visible:true};prop('hand-at-box-corner');}
    }
  }
  function oldCable(node){
    if(!node.oldCableVisible)return;
    if(node.oldCablePosition==='bag-side'){
      c.save();c.beginPath();c.rect(306,520,76,72);c.clip();
      c.beginPath();c.moveTo(340,583);c.bezierCurveTo(305,559,322,541,342,546);c.bezierCurveTo(371,552,352,576,349,586);c.strokeStyle='#c8c4ac';c.lineWidth=4;c.stroke();round(324,538,9,18,2,'#cfcab0','#777e70');c.restore();
    }else if(node.oldCablePosition==='bedside'){
      c.beginPath();c.moveTo(371,394);c.bezierCurveTo(305,430,349,456,409,423);c.bezierCurveTo(460,397,440,446,384,462);c.strokeStyle='#c7bda3';c.lineWidth=5;c.stroke();round(365,386,10,22,2,'#d8cfb5','#777e70');round(380,455,8,15,2,'#cfc3aa','#777e70');
    }
    last.oldCable.visible=true;prop(`old-cable-${node.oldCablePosition}`);
  }
  function adapter(){
    shadow(792,384,21,7);round(778,346,31,44,5,'#c9c6b4','#7f8a7d');round(781,350,25,32,4,'#ded9c5');round(787,382,14,5,2,'#4f625b');prop('existing-power-adapter');
  }
  function connector(end,angle=0){
    c.save();c.translate(end.x,end.y);c.rotate(angle);
    if(decoded('cable-short'))c.drawImage(image('cable-short'),1258,186,225,366,-9,0,18,29.3);
    else{round(-5,0,10,20,2,'#d7d5bf','#7f8e7d');round(-3,-4,6,6,1,'#9ca99a');}c.restore();
  }
  function curvedWire(start,end,connected,flat=false){
    // A single painted-colour cable owns both ends. The phone module draws no wire.
    const tail={x:end.x+(flat?28:0),y:end.y+(flat?0:28)};
    const draw=(color,width,dy=0)=>{c.beginPath();c.moveTo(start.x,start.y+dy);if(connected)c.bezierCurveTo(start.x+20,start.y+42+dy,tail.x+30,tail.y+30+dy,tail.x,tail.y+dy);else c.bezierCurveTo(start.x-13,start.y+110+dy,end.x+26,end.y+105+dy,tail.x,tail.y+dy);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();};
    draw('#686f5d80',8,2);draw('#d0cbb4',5);draw('#ece5cd',1.8,-1);
    connector(end,flat?-Math.PI/2:0);
  }
  function connectedCable(node,phone){
    if(!node.newCablePowerConnected)return;
    adapter();const power={x:794,y:388},connected=!!node.phoneCharging,end=connected&&phone.port?{...phone.port}:{x:635,y:385};
    if(connected&&node.phonePosition==='hand'){
      // This segment passes behind the held frame, then emerges at its lower
      // port. Keep the returned port as the endpoint rather than moving the
      // cable onto the screen to make the whole path visible.
      const {x,y,w,h}=phoneOptions(node);c.save();c.beginPath();c.rect(0,0,1280,720);c.rect(x-13,y-22,w+26,h+40);c.clip('evenodd');
      curvedWire(power,end,true);c.restore();connector(end);
    }else curvedWire(power,end,connected,connected&&node.phonePosition==='desk');
    // The power-side socket includes a short plain connector housing.
    round(788,385,12,14,2,'#d4cfb8','#89917f');
    markCable({power,end,phonePort:phone.port?{...phone.port}:null,gap:phone.port?Math.hypot(end.x-phone.port.x,end.y-phone.port.y):null});
  }
  function phoneOptions(node){
    if(node.scene!=='day9bedDesk')return {x:815,y:145,w:303,h:506};
    if(node.phonePosition==='bedside')return {tableX:455,tableY:342};
    if(node.phonePosition==='desk')return {tableX:924,tableY:253};
    if(node.phoneAnchor==='desk')return {x:855,y:35,w:280,h:470};
    return {x:294,y:95,w:280,h:470};
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,asset);
    const spots={d9_takeBox:[.31,.76],d9_findTapeEnd:[.36,.67],d9_putBoxInBag:[.34,.83],d9_noticeOldCable:[.19,.69],d9_pushOldCableIn:[.19,.69],d9_touchBoxCorner:[.28,.56],d9_releaseBoxCorner:[.28,.56],d9_openBox:[.31,.75],d9_unpackCable:[.31,.75],d9_tryCableAtBed:[.58,.79],d9_openOrderHistory:[.32,.22],d9_connectAtDesk:[.87,.47],d9_leaveOldCableByBed:[.19,.65],d9_writeCableMessage:[.79,.45]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset);
    if(scene==='day9home'){
      if(node.bagPosition==='table')bag(941,545);
      parcel(node,node.packagePosition==='hand'?620:479,node.packagePosition==='hand'?623:651,node.packagePosition==='hand'?300:290,node.packagePosition==='hand');
    }else if(scene==='day9bus'){
      knees();bag(510,633);if(node.packagePosition==='hand')parcel(node,483,602,306,true);
    }else if(scene==='day9hallLow'){
      bagParcel(node);oldCable(node);prop('friend-door-closed');
    }else if(scene==='day9bedDesk'){
      // The same empty parcel remains on the desk once unpacked, even while
      // the camera is following the unsuccessful bedside test.
      parcel(node,1063,256,137);
      if(node.newCableState==='unpacked'&&object('cable-short',876,226,136,44))markCable();
      oldCable(node);
    }
    let ph={hotspots:{},port:null};
    if(window.Day9PhonePainted){ph=Day9PhonePainted.draw(node,{state,time,...phoneOptions(node)});last.phone=ph.position;last.phoneDetail=ph;if(ph.visible)prop(`phone-${ph.position}`);}
    if(scene==='day9bedDesk')connectedCable(node,ph);
    if(ph.hotspots.orderOption)spots.d9_checkChosenLength=ph.hotspots.phone;
    if(ph.hotspots.send)spots.d9_sendCableMessage=ph.hotspots.send;
    c.restore();return {hotspots:spots};
  }
  window.Day9Painted={active:false,ready,image,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day9Painted.active=STORY[state.node]?.dayIndex===9;return(Day9Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
