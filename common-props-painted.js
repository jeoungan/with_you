/* Shared painted objects. Geometry belongs to the scene; no story state is changed. */
(() => {
  'use strict';
  const c=PaintedScene.c;
  const names=['cup','phone-front','phone-back','hand-phone-left','hand-phone-right','hand-grip','hand-umbrella','hand-support','hand-pinch','hand-open','hand-touch','hand-parent-support','hand-rest','sleeve'];
  const images=new Map(),failed=new Set(),bounds=new Map();
  let drawn=[];
  for(const name of names){
    const image=new Image();images.set(name,image);
    image.onload=()=>window.dispatchEvent(new Event('artready'));
    image.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    image.src=`assets/${['hand-grip','hand-umbrella'].includes(name)?'art-v022':'art-v021'}/${name}.webp`;
  }
  const decoded=name=>!!(images.get(name)?.complete&&images.get(name).naturalWidth);
  function box(name){
    if(bounds.has(name))return bounds.get(name);
    const im=images.get(name),canvas=document.createElement('canvas');
    canvas.width=im.naturalWidth;canvas.height=im.naturalHeight;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
    const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    let l=canvas.width,t=canvas.height,r=0,b=0;
    for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++)if(data[(y*canvas.width+x)*4+3]>32){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}
    const row=Math.round(t+(b-t)*.89);let cl=r,cr=l;
    for(let x=l;x<=r;x++)if(data[(row*canvas.width+x)*4+3]>200){cl=Math.min(cl,x);cr=Math.max(cr,x);}
    const found={x:l,y:t,w:r-l+1,h:b-t+1,cuff:{x:cl,w:cr-cl+1}};bounds.set(name,found);return found;
  }
  function sprite(name,x,y,w,h){const b=box(name);c.drawImage(images.get(name),b.x,b.y,b.w,b.h,x,y,w,h);}
  function record(kind,asset,geometry={}){drawn.push({kind,asset,owner:'protagonist',...geometry});}
  function angledSleeve(x,y,width,length,angle){
    const b=box('sleeve');c.save();c.translate(x,y);c.rotate(angle);
    c.drawImage(images.get('sleeve'),b.x,b.y+b.h*.12,b.w,b.h*.77,-width/2,0,width,length);c.restore();
  }
  function hand(x,y,scale=1,length=220,{pose='grip',owner='protagonist',mirror=false}={}){
    const name=`hand-${pose}`;if(!decoded(name)||!decoded('sleeve'))return false;
    const b=box(name),height=202,width=height*b.w/b.h,left=-width*.48;
    c.save();c.translate(x,y);c.scale(scale*(mirror?-1:1),scale);
    // A separately painted sleeve preserves grain. Never stretch a narrow
    // strip of hand pixels into an arm or scale the hand anatomy with length.
    if(pose==='grip'){
      // The corrected relaxed hand has a diagonal wrist, unlike the older
      // upright poses. Continue its actual forearm axis with a full-width cuff.
      angledSleeve(34,131,75,Math.max(360,(length-60)/Math.cos(.60)+75),-.60);
    }else if(length>185){
      const cuffX=left+(b.cuff.x-b.x)*height/b.h,cuffW=b.cuff.w*height/b.h;
      const s=box('sleeve'),sw=cuffW*1.24,sh=length-158;
      const sourceH=Math.min(s.h*.77,sh*s.w/sw);
      c.drawImage(images.get('sleeve'),s.x,s.y+s.h*.12,s.w,sourceH,cuffX+cuffW/2-sw/2,158,sw,sh);
    }
    sprite(name,left,-13,width,height);c.restore();
    record('hand',name,{x,y,scale,length,pose,owner,mirror});return true;
  }
  function holdingHand(x,y,w,h,{side='right',owner='protagonist'}={}){
    const name=`hand-phone-${side}`;if(!decoded(name))return false;
    const top=y+h*.59,height=Math.max(205,Math.min(265,720-top+15)),b=box(name),width=height*b.w/b.h;
    const left=side==='left'?x-width*.54:x+w-width*.31;
    c.save();
    if(top+height<720&&decoded('sleeve')){
      const s=box('sleeve'),cw=b.cuff.w*height/b.h,cx=left+(b.cuff.x-b.x)*height/b.h;
      c.drawImage(images.get('sleeve'),s.x,s.y+s.h*.12,s.w,s.h*.77,cx-cw*.12,top+height*.86,cw*1.24,740-top-height*.86);
    }
    sprite(name,left,top,width,height);c.restore();
    record('hand',name,{x,y,w,h,side,owner});return true;
  }
  function front(x,y,w,h){
    const name='phone-front',b=box(name),im=images.get(name);
    // Source screen edges, measured from the generated front. Nine slices keep
    // its border grain while the existing live UI retains its exact rectangle.
    const sx=[b.x,212,782,b.x+b.w],sy=[b.y,212,1399,b.y+b.h];
    const dx=[x-13,x,x+w,x+w+13],dy=[y-22,y,y+h,y+h+18];
    for(let row=0;row<3;row++)for(let col=0;col<3;col++)c.drawImage(im,sx[col],sy[row],sx[col+1]-sx[col],sy[row+1]-sy[row],dx[col],dy[row],dx[col+1]-dx[col],dy[row+1]-dy[row]);
  }
  function frame(x,y,w,h,{held=false,dark=false,orientation='portrait',owner='protagonist',side='right'}={}){
    if(!decoded('phone-front')||(held&&!decoded(`hand-phone-${side}`)))return false;
    c.save();if(held)holdingHand(x,y,w,h,{side,owner});
    PaintedScene.shadow(x+w*.52,y+h+3,w*.57,18);
    c.save();if(dark)c.filter='brightness(.42) saturate(.5)';
    if(orientation==='landscape'){c.save();c.translate(x,y+h);c.rotate(-Math.PI/2);front(0,0,h,w);c.restore();}
    else front(x,y,w,h);c.restore();
    if(dark){c.beginPath();c.roundRect(x,y,w,h,17);c.fillStyle='#354b54ed';c.fill();}
    c.restore();record('phone-frame','phone-front',{x,y,w,h,held,dark,orientation,owner,screen:{x,y,w,h}});return true;
  }
  function flat(x,y,w,h,{faceDown=false,dark=true,angle=0,owner='protagonist'}={}){
    const name=faceDown?'phone-back':'phone-front';if(!decoded(name))return false;
    c.save();c.translate(x+w/2,y+h/2);c.rotate(angle);
    PaintedScene.shadow(0,h*.5,w*.61,Math.max(5,h*.12));
    // Rotate the actual same device before foreshortening it onto the surface.
    c.save();if(!faceDown&&dark)c.filter='brightness(.42) saturate(.5)';c.rotate(-Math.PI/2);sprite(name,-h/2,-w/2,h,w);c.restore();
    if(!faceDown&&dark){c.beginPath();c.roundRect(-w/2+w*.055,-h/2+h*.063,w*.89,h*.875,Math.min(6,h*.12));c.fillStyle='#526a70eb';c.fill();}
    c.restore();record(faceDown?'phone-back':'phone-flat',name,{x,y,w,h,faceDown,dark,angle,owner,orientation:'landscape'});return true;
  }
  function cup(x=474,y=586,scale=1){
    if(!decoded('cup'))return false;
    const b=box('cup'),w=101,h=w*b.h/b.w;
    c.save();c.translate(x,y);c.scale(scale,scale);PaintedScene.shadow(0,48,50,12);sprite('cup',-37,48-h,w,h);c.restore();
    record('cup','cup',{x,y,scale});return true;
  }
  function umbrellaGrip(x,y,scale=1,{owner='protagonist'}={}){
    if(!decoded('hand-umbrella')||!decoded('sleeve'))return false;
    // Pixel anchor is the centre of the short silver shaft at the source top.
    // The hand and green handle were painted together, preserving occlusion.
    const im=images.get('hand-umbrella'),b=box('hand-umbrella'),ratio=300/b.h;
    c.save();c.translate(x,y);c.scale(scale,scale);
    angledSleeve((800-465)*ratio,1120*ratio,84,310,-.60);
    c.drawImage(im,b.x,b.y,b.w,b.h,(b.x-465)*ratio,0,b.w*ratio,300);c.restore();
    record('hand','hand-umbrella',{x,y,scale,pose:'umbrella-grip',owner});return true;
  }
  window.CommonProps={frame,flat,hand,holdingHand,umbrellaGrip,cup,beginFrame(){drawn=[];},ready:()=>names.every(decoded),status:()=>({version:'v0.22',loaded:names.filter(decoded),failed:[...failed],drawn:drawn.map(row=>({...row}))})};
})();
