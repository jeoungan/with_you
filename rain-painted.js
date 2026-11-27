/* The rain walk keeps its original distance/input model. This layer only paints it. */
(() => {
  'use strict';
  const previous = window.RainWalk.draw;
  const required = ['rain-path','umbrella-canopy','puddle','shoes'];
  const bounds = new WeakMap();
  const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
  // Image margins differ between painted cutouts. Preserve their proportions and trim
  // transparent padding at draw time, without changing or replacing the source asset.
  function inkBounds(image) {
    if(bounds.has(image))return bounds.get(image);
    const sample=document.createElement('canvas');
    sample.width=image.naturalWidth;sample.height=image.naturalHeight;
    const context=sample.getContext('2d',{willReadFrequently:true});
    context.drawImage(image,0,0);
    const {data}=context.getImageData(0,0,sample.width,sample.height);
    let left=sample.width,top=sample.height,right=0,bottom=0;
    for(let y=0;y<sample.height;y++)for(let x=0;x<sample.width;x++){
      if(data[(y*sample.width+x)*4+3]<18)continue;
      left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    const found=left>right?{x:0,y:0,w:sample.width,h:sample.height}:{x:left,y:top,w:right-left+1,h:bottom-top+1};
    bounds.set(image,found);return found;
  }
  function cutout(c,image,x,y,w,h) {
    const b=inkBounds(image);c.drawImage(image,b.x,b.y,b.w,b.h,x,y,w,h??w*b.h/b.w);
  }
  function line(c,points,color,width) {
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
  }
  function floor(c,image,state,reduced) {
    // The painted paving stays continuous with the buildings at the horizon. Small
    // row offsets give a walking parallax without adding artificial racing lanes.
    const horizon=317,iw=image.naturalWidth,ih=image.naturalHeight;
    const farShift=state.lane*12,bob=reduced?0:Math.sin(state.progress*1.9)*1.6;
    c.drawImage(image,0,0,iw,ih*horizon/720,-14-farShift,-1,1308,horizon+2);
    for(let y=horizon;y<720;y+=3){
      const depth=(y-horizon)/(720-horizon),nearShift=state.lane*31*depth*depth;
      const sourceY=clamp(y-bob*depth,0,717);
      const sourceH=Math.min(4,720-sourceY);
      const shift=14+farShift+nearShift+45*depth;
      c.drawImage(image,0,sourceY*ih/720,iw,sourceH*ih/720,-shift,y,1308+90*depth,4.2);
    }
  }
  function puddles(c,A,s) {
    const farShift=s.lane*24,nearShift=s.lane*215;
    for(const puddle of RainWalk.puddles){
      const distance=puddle.at-s.progress;
      if(distance>37||distance < -3)continue;
      const z=clamp(1-distance/37,0,1.1),q=z*z;
      for(const lane of puddle.lanes){
        const x=640-farShift+(lane*215-nearShift+farShift)*q;
        const y=321+335*q,w=182*q+12,h=50*q+6;
        c.save();c.globalAlpha=clamp(q*2.6,.24,1);
        cutout(c,A.image('puddle'),x-w/2,y-h/2,w,h);c.restore();
      }
    }
  }
  function rain(c,s,time,reduced) {
    const phase=RainWalk.phase(s),wind=phase.kind==='umbrella'?phase.direction:0;
    const clock=reduced?0:time,slant=-wind*19+3;
    c.save();c.beginPath();
    for(let i=0;i<90;i++){
      const x=(i*173+41)%1280,y=((i*91+clock*.3)%750)-30;
      c.moveTo(x-slant,y);c.lineTo(x+slant*.25,y+19+i%7);
    }
    c.strokeStyle='#e7edec69';c.lineWidth=1.1;c.stroke();c.restore();
  }
  function belongings(c,A,s,reduced) {
    const step=reduced?0:Math.sin(s.progress*1.9)*2.2;
    const bag=window.PaintedScene?.images.get('bag');
    if(bag?.complete&&bag.naturalWidth){
      c.save();c.translate(1094,634+step*.5);c.rotate(-.14);
      cutout(c,bag,-70,-42,294);c.restore();
    }
    // Feet occupy the bottom edge; puddles remain visible until the step lands.
    const shoes=A.image('shoes'),b=inkBounds(shoes),width=255,height=width*b.h/b.w;
    cutout(c,shoes,513,720-Math.min(75,height*.44)+step,width,height);
    if(s.wetness==='socks'){
      c.save();c.globalAlpha=.22;
      line(c,[[537,710],[579,715]],'#5f8392',5);
      line(c,[[692,714],[734,709]],'#5f8392',5);c.restore();
    }
    c.save();c.translate(s.umbrella*52,step);c.rotate(s.umbrella*.018);
    const canopy=A.image('umbrella-canopy'),rim=inkBounds(canopy),w=1500,h=w*rim.h/rim.w;
    cutout(c,canopy,-110,190-h,w,h);
    // The slim shaft and hand sit to the right of the approaching stepping surface.
    // Its top follows the painted canopy hub, which is just above the visible crop.
    const hubX=640,hubY=190-h+h*.12,gripX=984,gripY=455,angle=-Math.atan2(gripX-hubX,gripY-hubY);
    // The painted shaft, loose fingers and J handle share one local transform.
    c.save();c.translate(gripX,gripY);c.rotate(angle);const paintedHand=window.CommonProps?.umbrellaGrip?.(0,0,1,{owner:'protagonist'});c.restore();
    const end=paintedHand?[gripX,gripY+2]:[998,576];
    line(c,[[hubX,hubY],end],'#52666b',8);
    line(c,[[hubX+1,hubY],[end[0]+1,end[1]]],'#c7ccc5',4);
    line(c,[[hubX+2,hubY],[end[0]+2,end[1]]],'#f0e9d0a6',1);
    if(!paintedHand){
    const skin=c.createLinearGradient(968,590,1053,638);
    skin.addColorStop(0,'#9d8678');skin.addColorStop(.35,'#c0a58d');skin.addColorStop(.72,'#cbb399');skin.addColorStop(1,'#a38b7b');
    c.fillStyle=skin;c.beginPath();c.moveTo(981,720);c.lineTo(967,650);
    c.bezierCurveTo(959,615,973,579,985,567);c.quadraticCurveTo(994,560,1002,574);
    c.lineTo(1014,608);c.quadraticCurveTo(1026,585,1039,598);
    c.lineTo(1050,638);c.lineTo(1068,720);c.closePath();c.fill();
    c.save();c.clip();
    for(let i=0;i<260;i++){
      c.fillStyle=i%2?'#f4dfbd12':'#654f4410';
      c.fillRect(965+(i*47)%110,566+(i*83)%154,1+i%3,.7);
    }
    c.restore();
    line(c,[[983,584],[989,613],[1001,624]],'#8b756970',1.2);
    line(c,[[975,623],[982,642],[991,649]],'#81685945',1);
    line(c,[[1024,606],[1035,612]],'#8067575c',1.1);
    line(c,[[1029,616],[1040,621]],'#8067575c',1.1);
    c.beginPath();c.moveTo(998,574);c.lineTo(1015,625);c.bezierCurveTo(1025,652,1050,649,1052,625);
    c.strokeStyle='#405e50';c.lineWidth=14;c.lineCap='round';c.stroke();
    line(c,[[1001,580],[1018,626]],'#8c9e80a6',2);
    const sleeve=c.createLinearGradient(979,676,1078,714);
    sleeve.addColorStop(0,'#485b65');sleeve.addColorStop(.65,'#60727a');sleeve.addColorStop(1,'#41575f');
    c.fillStyle=sleeve;c.beginPath();c.moveTo(979,672);c.lineTo(1059,657);
    c.lineTo(1078,720);c.lineTo(979,720);c.closePath();c.fill();
    line(c,[[982,678],[1057,665]],'#92a39b70',2);
    }
    c.restore();
  }
  window.RainWalk.draw=(c,s,time,reduced=false)=>{
    const A=window.Day3Painted;
    if(!A||!required.every(name=>A.decoded(name)))return previous(c,s,time,reduced);
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();
    c.clearRect(0,0,1280,720);c.fillStyle='#7b9198';c.fillRect(0,0,1280,720);
    // Advancing enlarges the street gently around the same vanishing point; the
    // shelter and paving approach together rather than sliding like a flat card.
    const approach=1+s.progress*.0012;
    c.save();c.translate(640,317);c.scale(approach,approach);c.translate(-640,-317);
    floor(c,A.image('rain-path'),s,reduced);c.restore();
    puddles(c,A,s);rain(c,s,time,reduced);belongings(c,A,s,reduced);
    c.restore();A.recordRain(s);
  };
})();
