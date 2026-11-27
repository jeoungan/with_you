/* Staged Thursday renderer. No story state is changed by drawing. */
(() => {
  'use strict';
  const previous=window.drawScene,P=window.PaintedScene,S=window.Day9Painted;
  const {c,fill,round,stroke,shadow}=P;
  const sources={'parcel-folded':'art-v028','office-noon':'art-v017','sleeve':'art-v021'};
  const names=['parcel-folded'],images=new Map(),failed=new Set(),bounds=new Map();
  for(const [name,folder] of Object.entries(sources)){
    const im=new Image();images.set(name,im);
    im.onload=()=>{failed.delete(name);window.dispatchEvent(new Event('artready'));};
    im.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    im.src=`assets/${folder}/${name}.webp`;
  }
  const image=name=>images.get(name)||S.image(name);
  const decoded=name=>!!(image(name)?.complete&&image(name).naturalWidth&&image(name).naturalHeight);
  const ready=()=>[...names,'office-noon','sleeve','hall-seated','home-bed-desk','parcel-open','cable-short','bag'].every(decoded)&&!!window.CommonProps?.ready()&&!!window.Day11MailPainted?.ready();
  const layout={reviewed:false,mailScreen:{x:88,y:62,w:1110,h:591},officeCrop:{x:445,y:280,w:715,h:405},
    bag:{x:330,y:553},hand:{x:748,y:573,scale:.72,angle:-.18,length:330},
    parcelDesk:{x:1063,bottom:256,w:137},parcelFloor:{x:945,bottom:645,w:190}};
  let last={asset:null,ready:false,props:[]};
  const prop=name=>last.props.push(name);
  function box(name){
    if(bounds.has(name))return bounds.get(name);if(!decoded(name))return null;
    const im=image(name),cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;
    const cc=cv.getContext('2d',{willReadFrequently:true});cc.drawImage(im,0,0);const data=cc.getImageData(0,0,cv.width,cv.height).data;
    let l=cv.width,t=cv.height,r=-1,b=-1;
    for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    if(r<l||b<t)return null;const result={x:l,y:t,w:r-l+1,h:b-t+1};bounds.set(name,result);return result;
  }
  function object(name,x,y,w,h=null){const b=box(name);if(!b)return false;c.drawImage(image(name),b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);return true;}
  function initialize(node,asset){
    last={asset,ready:ready(),props:[],camera:null,mail:null,mailDetail:null,
      arm:{pose:node.handPose||null,owner:'protagonist',visible:false,asset:null,position:'knee',geometry:null},knees:{visible:false},
      bag:{position:node.bagPosition,state:node.bagState,zip:node.bagZip,visible:false},
      package:{id:node.packageId||'day9-delivery-box',state:node.packageState,position:node.packagePosition,visible:false,count:1,asset:null,bounds:null,disposed:false},
      newCable:{id:node.newCableId||'day9-short-cable',state:node.newCableState,position:node.newCablePosition||'desk',visible:false,count:1,phoneConnected:false,powerConnected:node.newCablePowerConnected??null},
      oldCable:{id:node.oldCableId||'existing-bed-cable',position:node.oldCablePosition||'bedside',visible:false,count:1},
      phone:node.phonePosition||'bag',phoneDetail:{position:node.phonePosition||'bag',visible:false,charging:false,notificationsOff:true,galleryItems:[],messageAttachment:null,draft:false,canSend:false,friendReply:null},charging:false,
      water:{position:'none',owner:'friend-house',visible:false},door:node.door||null,lightsOn:node.lightsOn!==false};
  }
  const background=node=>({day11office:'office-noon',day11hallLow:'hall-seated',day11home:'home-bed-desk',day11bedDesk:'home-bed-desk'}[node.scene]||'home-bed-desk');
  function drawBackground(asset,crop){
    const own=decoded(asset),im=own?image(asset):image(asset==='office-noon'?'office':asset==='hall-seated'?'hall-seated':'home');
    if(!im?.naturalWidth){fill('#65756f',0,0,1280,720);return;}
    if(crop&&own)c.drawImage(im,crop.x,crop.y,crop.w,crop.h,0,0,1280,720);else c.drawImage(im,0,0,1280,720);
  }
  function knees(){
    c.save();const g=c.createLinearGradient(440,536,920,720);g.addColorStop(0,'#4d626b');g.addColorStop(.5,'#657780');g.addColorStop(1,'#415963');
    for(const x of[468,741]){
      c.save();c.beginPath();c.moveTo(x-89,760);c.quadraticCurveTo(x-98,564,x-21,550);c.quadraticCurveTo(x+76,553,x+109,760);c.closePath();c.fillStyle=g;c.fill();c.clip();
      const b=box('sleeve');if(b){c.globalAlpha=.25;c.drawImage(image('sleeve'),b.x+b.w*.22,b.y+b.h*.25,b.w*.56,b.h*.38,x-108,545,225,240);c.globalAlpha=1;}
      stroke([[x-49,620],[x-23,741]],'#a8b2ae26',2);c.restore();
    }
    c.restore();last.knees={visible:true,centers:[{x:468,y:550},{x:741,y:550}],foregroundClip:720};prop('knees');
  }
  function kneeHand(node){
    if(!node.handPose)return;
    const pose=['open-on-knee','open-rest'].includes(node.handPose)?'open':'rest',a=layout.hand;
    c.save();c.translate(a.x,a.y);c.rotate(a.angle);
    // The same hand and cuff keep their proportions. The supporting knee is
    // drawn first; the forearm continues below the canvas instead of floating.
    const drawn=!!window.CommonProps?.hand(0,0,a.scale,a.length,{pose,owner:'protagonist'});c.restore();
    last.arm.visible=drawn;last.arm.asset=`hand-${pose}`;
    last.arm.geometry={origin:{x:a.x,y:a.y},scale:a.scale,angle:a.angle,position:'on-right-knee',support:{x:741,y:550},empty:true};
    if(drawn)prop(`empty-${pose}-hand-on-knee`);
  }
  function parcel(node){
    const folded=node.packageState==='folded',a=node.packagePosition==='recycling-area'?layout.parcelFloor:layout.parcelDesk;
    const name=folded?'parcel-folded':'parcel-open';let b=null;
    if(folded){
      const source=box(name);if(source){
        const floor=node.packagePosition==='recycling-area',h=a.w*(floor?.46:.22),bottom=floor?a.bottom:a.bottom+12;
        // A flattened panel lies on the supporting plane; retaining the open
        // box's tall outline would make it appear upright above the tabletop.
        b={x:a.x,y:bottom-h,w:a.w,bottom};shadow(a.x+a.w*.5,bottom-2,a.w*.45,4);last.package.visible=object(name,b.x,b.y,b.w,h);
      }
    }else{
      const body={left:154,bottom:1030,width:1110},scale=a.w/body.width,dx=a.x-body.left*scale,dy=a.bottom-body.bottom*scale;
      b={x:a.x,y:dy,w:a.w,bottom:a.bottom};shadow(a.x+a.w*.5,a.bottom-2,a.w*.45,6);
      if(decoded(name)){const im=image(name);c.drawImage(im,dx,dy,im.naturalWidth*scale,im.naturalHeight*scale);last.package.visible=true;}
    }
    Object.assign(last.package,{asset:name,bounds:b});if(last.package.visible)prop(`same-parcel-${node.packageState}`);
  }
  function cables(){
    // Preserve the ninth day's wall connection. Only the phone end is free on
    // the desk; folding the parcel does not invent unplugging the power side.
    const power={x:794,y:388},freeEnd={x:982,y:251};
    shadow(792,384,21,7);round(778,346,31,44,5,'#c9c6b4','#7f8a7d');round(781,350,25,32,4,'#ded9c5');round(787,382,14,5,2,'#4f625b');
    for(const [color,width] of [['#686f5d80',8],['#d0cbb4',5],['#ece5cd',1.8]]){
      c.beginPath();c.moveTo(power.x,power.y);c.bezierCurveTo(826,442,918,372,910,296);c.bezierCurveTo(908,259,971,243,1010,251);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();
    }
    c.save();c.translate(freeEnd.x,freeEnd.y);c.rotate(-Math.PI/2);
    if(decoded('cable-short'))c.drawImage(image('cable-short'),1258,186,225,366,-9,0,18,29.3);
    else{round(-5,0,10,20,2,'#d7d5bf','#7f8e7d');round(-3,-4,6,6,1,'#9ca99a');}c.restore();round(788,385,12,14,2,'#d4cfb8','#89917f');
    last.newCable.visible=true;last.newCable.geometry={power,freeEnd,phonePort:null,renderedCount:1};prop('same-short-cable-powered-with-free-phone-end');
    // The old cable rests on the floor beside the bed's visible front corner.
    shadow(600,628,42,7);c.beginPath();c.moveTo(574,605);c.bezierCurveTo(540,625,572,643,609,626);c.bezierCurveTo(639,611,633,642,601,645);c.strokeStyle='#c7bda3';c.lineWidth=5;c.stroke();round(569,597,10,18,2,'#d8cfb5','#777e70');round(597,640,8,13,2,'#cfc3aa','#777e70');
    last.oldCable.visible=true;last.oldCable.geometry={surface:'floor-beside-bed',center:{x:600,y:628}};prop('old-cable-by-bed');
  }
  function render(scene,state,time){
    const node=STORY[state.node],asset=background(node);initialize(node,asset);
    const spots={d11_openHandOnKnee:[.82,.62],d11_foldParcel:[.88,.52],d11_putParcelAside:[.80,.58]};
    const office=scene==='day11office',crop=office?layout.officeCrop:null;last.camera=crop;
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();c.clearRect(0,0,1280,720);drawBackground(asset,crop);
    if(scene==='day11hallLow'){
      P.bag(layout.bag.x,layout.bag.y);last.bag.visible=true;prop('same-bag');knees();kneeHand(node);prop('friend-door-closed');
    }else if(!office){parcel(node);cables();}
    if(window.Day11MailPainted){const m=Day11MailPainted.draw(node,{state,time,screen:layout.mailScreen});last.mail=m;last.mailDetail=m;Object.assign(spots,m.hotspots||{});}
    c.restore();return {hotspots:spots};
  }
  window.Day11Painted={active:false,ready,image,layout,status:()=>({...last,failed:[...failed],loaded:names.filter(decoded)})};
  window.drawScene=(scene,state,time=0)=>{Day11Painted.active=STORY[state.node]?.dayIndex===11;return(Day11Painted.active&&render(scene,state,time))||previous(scene,state,time);};
})();
