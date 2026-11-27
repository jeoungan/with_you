/* Monday: two separate meals, an elbow at the same bag, and no new photograph. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,D=window.Day3Painted,S=window.Day6Painted;
  const {c,fill,round,stroke,text,ellipse,shadow}=P,{hand}=D.props;
  const names=['noodle-restaurant','warm-noodles','bibim-noodles','warm-finished','bibim-finished','elbow-support-v2'];
  const images=new Map(),failed=new Set(),bounds=new Map();
  for(const name of [...names,'office-noon']){const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${name==='office-noon'?'art-v017':'art-v025'}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>[...names,'glass-full','office-noon','hall-seated','home','bag'].every(decoded)&&CommonProps.ready()&&!!window.Day8PhonePainted?.ready();
  let last={asset:null,ready:false,props:[]};
  const prop=name=>last.props.push(name);
  function box(name){
    if(bounds.has(name))return bounds.get(name);
    if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
    const data=ctx.getImageData(0,0,cv.width,cv.height).data;let l=cv.width,t=cv.height,r=0,b=0;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l||b<t)return null;
    const result={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,result);return result;
  }
  function object(name,x,y,w,h=null){const b=box(name);if(!b)return false;c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);return true;}
  function initialize(node,asset){
    const food=(owner)=>({owner,food:node[`${owner}Food`]||null,state:node[`${owner}MealState`]||null,visible:false,asset:null});
    last={asset,ready:ready(),props:[],phone:node.phonePosition,phoneDetail:null,charging:false,
      meal:{protagonist:food('protagonist'),coworker:food('coworker')},
      restaurantCup:{owner:node.restaurantCupOwner||null,user:node.restaurantCupUser||null,position:node.restaurantCupPosition||null,visible:false},
      utensils:{state:node.utensilsState||null,visible:false},steam:{state:node.steamState||'none',visible:false},
      bag:{position:node.bagPosition,state:node.bagState,zip:node.bagZip,phoneInside:node.phonePosition==='bag',visible:false},
      arm:{pose:node.armPose||null,owner:node.armPose?'protagonist':null,visible:false},
      water:{position:'none',owner:'friend-house',visible:false},homeCup:{washed:true,visible:false},
      noodlePhotoTaken:false,photoLookup:node.photoLookup||null,messageAttachment:null,door:node.door||null,
      coworkerWorkState:node.coworkerWorkState||null,lightsOn:node.lightsOn!==false};
  }
  function background(node){return {day8office:'office-noon',day8noodles:'noodle-restaurant',day8hallLow:'hall-seated',day8home:'home'}[node.scene]||'home';}
  function drawBackground(asset){
    const im=decoded(asset)?image(asset):image(asset==='noodle-restaurant'?'home-day':asset);
    if(!im?.naturalWidth){fill('#65756f',0,0,1280,720);return;}
    // The lower crop gives both diners a continuous tabletop. Dynamic objects
    // are separate transparent paintings, including both finished bowls.
    if(asset==='noodle-restaurant'&&decoded(asset))c.drawImage(im,0,im.naturalHeight*.40,im.naturalWidth,im.naturalHeight*.60,0,0,1280,720);
    else c.drawImage(im,0,0,1280,720);
  }
  function office(node){
    const saved=node.coworkerWorkState==='saved';
    fill('#dae1d5',378,244,476,249);fill('#7d918b',378,244,476,35);
    text('문서',401,268,16,'#f0eddf');round(410,299,245,139,4,'#f0eee0','#b9c3b2');
    for(let i=0;i<6;i++)stroke([[432,321+i*18],[617-(i%3)*21,321+i*18]],'#a0afa3',2);
    round(727,452,86,27,5,saved?'#c7d5c2':'#acbfb0');text(saved?'저장됨':'저장',744,471,15,'#49625b');
    c.save();c.translate(saved?866:947,saved?561:481);c.rotate(-Math.PI/2);hand(0,0,.64,700,{pose:'rest',owner:'coworker'});
    if(!saved){round(-25,88,58,15,3,'#3f4d4c');round(-18,83,45,27,5,'#5b6966','#b7b9a6');ellipse(4,96,8,8,'#d1d4bb');stroke([[4,96],[4,91]],'#556761',1.5);stroke([[4,96],[9,98]],'#556761',1.5);}
    c.restore();prop(saved?'coworker-saved-work':'coworker-checks-watch');
  }
  function meal(owner,state,x,bottom,w){
    if(state==='not-served')return;
    const finished=state==='finished'||state==='meal-finished',name=owner==='protagonist'?(finished?'warm-finished':'warm-noodles'):(finished?'bibim-finished':'bibim-noodles');
    // The finished paintings preserve the same bowl. Use its original crop so
    // a change in food pixels cannot alter the bowl's size or table contact.
    const source=owner==='protagonist'?'warm-noodles':'bibim-noodles',b=box(source);
    if(!b||!decoded(name))return;
    const h=w*b.h/b.w;shadow(x+w*.5,bottom-8,w*.46,13);
    c.drawImage(image(name),b.x,b.y,b.w,b.h,x,bottom-h,w,h);
    Object.assign(last.meal[owner],{visible:true,asset:name,bounds:{x,y:bottom-h,w,h}});prop(`${owner}-${name}`);
  }
  function metal(points,width=4){stroke(points,'#677973',width+1);stroke(points.map(([x,y])=>[x-1,y-1]),'#c3c7af',Math.max(1,width*.42));}
  function utensils(node){
    const near=node.utensilsState==='ready';
    const x=near?764:1000,y=near?540:381;
    metal([[x,y],[x+18,y+126]],3);metal([[x+14,y-3],[x+32,y+123]],3);
    metal([[x+57,y+25],[x+73,y+124]],4);ellipse(x+55,y+14,12,21,'#819089');ellipse(x+53,y+12,8,15,'#bcc2a9');
    last.utensils.visible=true;prop(`utensils-${node.utensilsState}`);
  }
  function steam(node){
    if(node.steamState==='none'||node.protagonistMealState==='not-served')return;
    const settling=node.steamState==='settling',height=settling?39:97;
    c.save();c.strokeStyle=settling?'#dce5d035':'#e1e7d46b';c.lineWidth=5;c.lineCap='round';
    for(let i=0;i<(settling?2:3);i++){const x=453+i*49;c.beginPath();c.moveTo(x,460);c.bezierCurveTo(x+17,449-height*.2,x-20,450-height*.65,x+6,456-height);c.stroke();}
    c.restore();last.steam.visible=true;prop(`steam-${node.steamState}`);
  }
  function restaurant(node){
    const near=node.restaurantCupPosition==='near',cup={x:near?242:260,bottom:near?620:402,w:near?70:52};
    const b=box('glass-full');if(b){shadow(cup.x+cup.w/2,cup.bottom-2,cup.w*.48,6);last.restaurantCup.visible=object('glass-full',cup.x,cup.bottom-cup.w*b.h/b.w,cup.w);}
    prop(`restaurant-cup-${node.restaurantCupPosition}`);
    meal('coworker',node.coworkerMealState,684,435,235);
    if(node.coworkerMealState==='first-bite'){
      c.save();c.translate(892,282);c.rotate(-1.43);hand(0,0,.48,950,{pose:'pinch',owner:'coworker'});c.restore();
      metal([[904,278],[790,336]],2.5);metal([[907,283],[797,340]],2.5);prop('coworker-first-bite-utensils');
    }else if(!['not-served','finished'].includes(node.coworkerMealState)){
      metal([[933,298],[958,416]],2);metal([[943,298],[968,416]],2);
    }
    meal('protagonist',node.protagonistMealState,325,698,386);
    utensils(node);steam(node);
  }
  function hall(node){
    const tilted=['sliding','elbow-supported'].includes(node.bagState),angle=tilted?.095:0;
    c.save();c.translate(461,679);c.rotate(angle);P.bag(348-461,553-679);c.restore();
    last.bag.visible=true;last.bag.angle=angle;prop(`bag-${node.bagState}`);
    if(node.armPose==='elbow-support'){
      // The rounded left elbow is the contact, while the upper arm continues
      // below the viewport. The relaxed hand at right holds no object.
      if(decoded('elbow-support-v2')){c.drawImage(image('elbow-support-v2'),454,405,540,360);last.arm.visible=true;}
      prop('elbow-support');
    }
    if(node.bagZip==='partly-open'){
      stroke([[377,558],[462,546]],'#182e29',6);stroke([[377,555],[462,543]],'#859485',2);
      round(458,543,7,15,2,'#b2a27c');prop('bag-zip-partly-open');
    }
    if(node.armPose==='zipper'){
      hand(442,549,.52,390,{pose:'pinch',owner:'protagonist'});last.arm.visible=true;prop('hand-at-zipper');
    }
    prop('friend-door-closed');
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,asset);
    const spots={d8_pullWaterCup:[.12,.58],d8_prepareUtensils:[.69,.79],d8_supportBag:[.19,.79],d8_standBagUp:[.19,.78],d8_reachForPhone:[.19,.69],d8_closeBagZip:[.19,.69],d8_findLunchPhoto:[.785,.75]};
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset);
    if(scene==='day8office')office(node);
    else if(scene==='day8noodles')restaurant(node);
    else if(scene==='day8hallLow')hall(node);
    else if(scene==='day8home'){P.bag(905,535);last.bag.visible=true;prop('same-bag-table');}
    if(window.Day8PhonePainted){
      const info=Day8PhonePainted.draw(node,{state,time,x:815,y:145,w:303,h:506});last.phoneDetail=info;last.phone=info.position;
      if(info.visible)prop(`phone-${info.mode}`);
      if(info.hotspots.photoCheck)spots.d8_checkNoPhoto=info.hotspots.photoCheck;
      if(info.hotspots.message)spots.d8_writeMessageOnly=info.hotspots.message;
      if(info.hotspots.send)spots.d8_sendMessageOnly=info.hotspots.send;
    }
    c.restore();return {hotspots:spots};
  }
  window.Day8Painted={active:false,ready,image,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded),reusedLoaded:['office-noon','glass-full','hall-seated','home','bag'].filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day8Painted.active=STORY[state.node]?.dayIndex===8;return (Day8Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
