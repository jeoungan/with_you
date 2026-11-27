/* Day three: painted objects follow the authored ownership and wetness states. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene;
  const {c,fill,round,stroke,text,ellipse,shadow}=P;
  const names=['office-rain','stop-rain','bathroom','rain-path','shop','shop-counter','friend-entry','friend-table','umbrella-closed','umbrella-canopy','umbrella-drying','snacks','puddle','shoes','socked-feet','socked-feet-wet','socks','towel'];
  const images=new Map(),failed=new Set(),bounds=new Map();
  const empty=()=>({asset:null,ready:false,props:[],umbrella:null,snack:null,socks:null,towel:null,phone:null});
  let last=empty();
  for(const name of names){const im=new Image();images.set(name,im);im.onload=()=>window.dispatchEvent(new Event('artready'));im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};im.src=`assets/art-v018/${name}.webp`;}
  const image=name=>images.get(name)||P.images.get(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth);
  const ready=()=>names.every(decoded)&&['bag','home','hall-standing','hall-seated','transfer'].every(decoded);
  const prop=name=>last.props.push(name);
  // Crop transparent margins only at draw time. Source pixels and alpha stay intact.
  function ink(name,half=null){
    const key=`${name}:${half}`;if(bounds.has(key))return bounds.get(key);
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);const d=ctx.getImageData(0,0,cv.width,cv.height).data;
    const start=half===null?0:half*cv.width/2,end=half===null?cv.width:start+cv.width/2;
    let l=end,t=cv.height,r=start,b=0;
    for(let y=0;y<cv.height;y++)for(let x=start;x<end;x++)if(d[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
    const box={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(key,box);return box;
  }
  function cut(name,x,y,w,h=null,half=null){const b=ink(name,half);c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);}
  function hand(x,y,scale=1,length=220,options={}){
    if(window.CommonProps?.hand(x,y,scale,length,options))return;
    c.save();c.translate(x,y);c.scale(scale,scale);
    c.fillStyle='#bca18b';c.beginPath();c.moveTo(-27,length);c.lineTo(-38,45);c.quadraticCurveTo(-40,1,-20,-8);c.quadraticCurveTo(-7,-13,-7,6);c.lineTo(-6,28);c.quadraticCurveTo(3,-8,17,-1);c.lineTo(34,54);c.lineTo(54,length);c.fill();
    c.save();c.clip();const skin=c.createLinearGradient(-35,0,53,40);skin.addColorStop(0,'#987e6855');skin.addColorStop(.45,'#ebd2ae50');skin.addColorStop(1,'#8569513b');c.fillStyle=skin;c.fillRect(-40,-15,95,length+15);
    for(let i=0;i<66;i++){const px=(i*31%89)-37,py=(i*47%length);stroke([[px,py],[px+3,py-1]],i%2?'#edd6b530':'#775e4524',.7);}c.restore();
    stroke([[-20,21],[-13,50],[5,58]],'#8c756552',1.4);const sleeve=c.createLinearGradient(-31,137,53,137);sleeve.addColorStop(0,'#43575f');sleeve.addColorStop(.5,'#65787b');sleeve.addColorStop(1,'#4b626a');fill(sleeve,-31,137,84,length-137);stroke([[-27,146],[48,146]],'#a2aaa066',2);c.restore();
  }
  function closedUmbrella({entry=false,wet=false}={}){
    c.save();
    const droplets=()=>{if(wet){c.globalAlpha=.45;for(let i=0;i<5;i++)ellipse(22+(i%2)*13,251+i*17,1.3,3,'#a9cbd4');}};
    if(entry){shadow(1097,628,41,9);c.translate(1041,322);c.rotate(.14);const b=ink('umbrella-closed');cut('umbrella-closed',0,0,302*b.w/b.h,302);}
    else {c.save();c.translate(1029,179);c.rotate(-.065);const b=ink('umbrella-closed');cut('umbrella-closed',-27,0,530*b.w/b.h,530);droplets();c.restore();hand(1070,550,.85,230,{pose:'grip',owner:'protagonist'});}
    if(entry)droplets();
    c.restore();last.umbrella=entry?'entry':'closed-held';prop(`umbrella-${last.umbrella}`);
  }
  function openUmbrella(){
    const b=ink('umbrella-canopy'),w=1500,h=w*b.h/b.w;cut('umbrella-canopy',-110,160-h,w,h);
    const hubY=160-h+h*.12,x=984,y=455,angle=-Math.atan2(x-640,y-hubY);
    c.save();c.translate(x,y);c.rotate(angle);const painted=window.CommonProps?.umbrellaGrip?.(0,0,1,{owner:'protagonist'});c.restore();
    const end=painted?[x,y+2]:[1026,573];stroke([[640,hubY],end],'#536467',7);stroke([[641,hubY],[end[0]+1,end[1]]],'#c3cbc5',3);
    if(!painted){c.beginPath();c.moveTo(1026,567);c.lineTo(1040,613);c.bezierCurveTo(1050,641,1074,636,1072,614);c.strokeStyle='#405e50';c.lineWidth=13;c.stroke();hand(1026,538,.85,240,{pose:'grip',owner:'protagonist'});}
    last.umbrella='open-held';prop('umbrella-open-held');
  }
  function snack(flavor,x,y,w,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);const half=flavor==='rich'?1:0,b=ink('snacks',half),h=w*b.h/b.w;
    cut('snacks',-w/2,-h/2,w,h,half);
    c.font=`${Math.max(9,w*.105)}px "Malgun Gothic",sans-serif`;c.textAlign='center';c.fillStyle=half?'#6f4b33':'#577053';c.fillText(half?'진한 맛':'담백한 맛',0,-h*.04);c.restore();
  }
  function snackState(state,count,location){last.snack={flavor:state.facts.snackFlavor,count,location,sealed:true};prop(`snack-${location}`);}
  function heldSnack(state,parent=false){
    if(parent){
      c.save();c.translate(426,405);c.rotate(Math.PI/2);hand(0,0,1.3,440,{pose:'parent-support',owner:'parent'});c.restore();snack(state.facts.snackFlavor,417,433,145,.09);
    }else{hand(872,572,1,220,{pose:'support',owner:'protagonist'});snack(state.facts.snackFlavor,890,531,150,-.08);}
    snackState(state,1,parent?'parent-hand':'hand');
  }
  function feet(state,x=583,y=564,w=174){
    const wet=state.facts.rainWetness==='socks';cut(wet?'socked-feet-wet':'socked-feet',x,y,w);last.socks={wet,location:'feet'};prop(wet?'socks-wet-feet':'socks-dry-feet');
  }
  function looseSocks(state,basket){
    const wet=state.facts.rainWetness==='socks';c.save();
    if(wet)c.filter='brightness(.8) saturate(.6)';
    if(basket){c.beginPath();c.ellipse(188,302,62,15,0,0,Math.PI*2);c.clip();cut('socks',142,274,90,48);}
    else{
      cut('socks',659,488,228);hand(721,539,1,220,{pose:'pinch',owner:'protagonist'});
    }
    c.restore();last.socks={wet,location:basket?'basket':'hand'};prop(basket?'socks-basket':'socks-held');
  }
  function towel(held){
    if(held){
      const left={pose:'pinch',owner:'protagonist'},right={...left,mirror:true};
      c.save();c.translate(869,570);c.rotate(-.11);cut('towel',-107,-118,214,275);c.restore();
      // Inward-facing fingertips cross each edge; the palms remain outside it.
      hand(736,584,1,220,left);hand(1006,584,1,220,right);
    }
    else {c.save();c.translate(993,58);c.rotate(-.04);cut('towel',0,0,86,168);c.restore();}
    last.towel=held?'held':'rail';prop(`towel-${last.towel}`);
  }
  function tablePhone(){
    c.save();c.translate(1023,606);c.rotate(-.12);shadow(0,19,67,14);
    if(!window.CommonProps?.flat(-56,-26,112,59,{dark:true})){round(-56,-26,112,59,10,'#29373d','#8a959080');round(-49,-22,98,47,7,'#50616a');stroke([[-24,18],[23,18]],'#a1aaa0',2);}
    c.restore();last.phone='table';prop('phone-table');
  }
  function phone(node){
    const x=865,y=231,w=272,h=441,draft=!!node.messageDraft;
    if(!window.CommonProps?.frame(x,y,w,h,{held:true,side:'left'})){
      hand(x+30,559,1.2,220,{pose:'support',owner:'protagonist'});
      round(x-9,y-12,w+18,h+25,25,'#2d383e','#929d9180');round(x,y,w,h,18,'#f0eade');round(x+w/2-24,y+9,48,5,3,'#4f5e61');
    }
    text('친구',x+22,y+58,20,'#445758');stroke([[x+18,y+76],[x+w-18,y+76]],'#d4c9b7',1);
    if(node.messageText){
      c.font='21px "Malgun Gothic",sans-serif';const lines=[];let row='';for(const ch of node.messageText){if(c.measureText(row+ch).width>w-58){lines.push(row);row='';}row+=ch;}if(row)lines.push(row);
      const top=draft?188:112;round(x+17,y+top-29,w-34,lines.length*32+29,12,draft?'#fcf8ef':'#dbe2d7',draft?'#b8bba7':null);lines.forEach((v,i)=>text(v,x+29,y+top+i*32,21,'#374e52'));
      if(draft){round(x+w-100,y+h-68,81,40,12,'#657c79');text('보내기 ↑',x+w-88,y+h-42,16,'#fff8e5');}
    }
    stroke([[x+w/2-29,y+h-12],[x+w/2+29,y+h-12]],'#7c8580',3);last.phone=node.messageText?(draft?'draft':'sent'):'held';prop(`phone-${last.phone}`);
  }
  function background(node,id){
    if(node.scene==='office')return 'office-rain';if(node.scene==='street')return 'rain-path';if(node.scene==='stop')return 'stop-rain';if(node.scene==='transfer')return 'transfer';
    if(node.scene==='shop')return id==='d3_shop'?'shop':'shop-counter';
    if(['d3_entrance','d3_hello'].includes(id))return 'friend-entry';if(id==='d3_parentTable')return 'friend-table';
    if(node.scene==='hallLow')return 'hall-seated';if(node.scene==='hall')return 'hall-standing';
    return node.scene==='bathroom'?'bathroom':'home';
  }
  function render(scene,state){
    const id=state.node,node=STORY[id],key=background(node,id);last={...empty(),asset:key,ready:ready()};if(!last.ready)return null;
    c.save();c.clearRect(0,0,1280,720);c.drawImage(image(key),0,0,1280,720);
    if(scene==='office'){P.bag(1080,605);prop('bag');prop('work-closed');if(id==='d3_borrowed')closedUmbrella();}
    else if(scene==='street'||scene==='transfer'){closedUmbrella({wet:scene==='transfer'});if(scene==='transfer'){text('← 지하철 타는 곳',245,169,24,'#f5ead0');text('출구 →',824,169,26,'#4f5b5c');}}
    else if(scene==='stop')openUmbrella();
    else if(scene==='shop'){
      if(id==='d3_shop'){snack('plain',467,402,167,-.04);snack('rich',765,402,167,.035);prop('snack-shelf-plain');prop('snack-shelf-rich');}
      else{shadow(602,636,243,23);snack(state.facts.snackFlavor,497,538,174,-.09);snack(state.facts.snackFlavor,713,536,174,.045);snackState(state,2,'counter');}
      closedUmbrella({wet:true});
    }else if(key==='friend-entry'){
      if(id==='d3_entrance'){cut('shoes',533,527,210);prop('shoes-worn');closedUmbrella({wet:true});}
      else{shadow(776,522,84,15);cut('shoes',684,394,178,219);prop('shoes-entry');closedUmbrella({entry:true,wet:true});feet(state,464,533,179);}
    }else if(scene==='hallLow'){
      P.bag();prop('bag');feet(state,569,590,167);
      if(id==='d3_offer')heldSnack(state);
      if(id==='d3_snackWall'){shadow(596,477,51,9);snack(state.facts.snackFlavor,596,428,76,-.08);snackState(state,1,'wall');}
    }else if(id==='d3_parentPickup')heldSnack(state,true);
    else if(id==='d3_parentTable'){shadow(531,616,86,14);snack(state.facts.snackFlavor,526,547,124,-.08);snackState(state,1,'parent-table');}
    else if(scene==='bathroom'){
      if(id!=='d3_towelDry')towel(false);
      if(id==='d3_home')closedUmbrella({wet:true});else{shadow(699,643,242,31);cut('umbrella-drying',439,237,534,440);last.umbrella='drying';prop('umbrella-drying');}
      if(id==='d3_umbrellaDrying')feet(state,463,627,145);
      if(id==='d3_wetSocks')looseSocks(state,false);
      if(['d3_laundry','d3_towelFind','d3_towelDry'].includes(id))looseSocks(state,true);
      if(id==='d3_towelDry')towel(true);if(id==='d3_laundry')heldSnack(state);
    }else if(scene==='home'){
      shadow(481,648,81,13);snack(state.facts.snackFlavor,472,597,105,-.13);snackState(state,1,'own-table');
      if(['d3_phone','d3_messageDraft','d3_messageSent'].includes(id))phone(node);else tablePhone();
      if(id==='d3_ownSnack'){hand(710,649,1,220,{pose:'open',owner:'protagonist',mirror:true});hand(829,635,1,220,{pose:'open',owner:'protagonist'});for(const [x,y]of[[696,664],[718,688],[815,661],[839,673]])ellipse(x,y,1.6,3.5,'#d2e5e2ae');prop('wet-hands');}
    }
    c.restore();
    return {hotspots:{d3_plain:[.365,.78],d3_rich:[.598,.78],d3_buySnacks:[.47,.87],d3_dryUmbrella:[.53,.72],d3_removeWetSocks:[.295,.86],d3_putSocksInBasket:[.217,.43],d3_putWetSocksInBasket:[.217,.43],d3_takeTowel:[.754,.16],d3_send:[.846,.866]}};
  }
  window.Day3Painted={active:false,image,decoded,ready,status:()=>({...last,failed:[...failed],loaded:[...images].filter(([,im])=>im.complete&&im.naturalWidth).map(([key])=>key)}),recordRain:()=>{Day3Painted.active=true;last={...empty(),asset:'rain-path',ready:ready(),umbrella:'canopy',props:['umbrella-canopy','rain-puddles','shoes-worn','bag']};}};
  // Stateless painting helpers let later days reuse these exact objects.
  Day3Painted.props={cut,ink,hand,snack};
  window.drawScene=(scene,state,time=0)=>{Day3Painted.active=STORY[state.node]?.dayIndex===3;return(Day3Painted.active&&render(scene,state))||previous(scene,state,time);};
})();
