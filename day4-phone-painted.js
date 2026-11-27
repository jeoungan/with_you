/* Day-four phone chrome. The lunch photograph is always drawn by the original
   drawLunchPhoto function; this layer never creates or changes story state. */
(() => {
  'use strict';
  const c=window.PaintedScene.c;
  const ink='#40565a',paper='#f0eade',soft='#d5cbb8';
  const point=(x,y)=>[x/1280,y/720];
  function round(x,y,w,h,r,fill,stroke=null){
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=1.3;c.stroke();}
  }
  function line(points,color,width=1.5){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
  }
  function text(value,x,y,size=20,color=ink){
    c.font=`${size}px "Malgun Gothic",sans-serif`;c.fillStyle=color;c.fillText(value,x,y);
  }
  function ellipse(x,y,rx,ry,fill,stroke=null,width=1.3){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }
  function wrap(value,x,y,width,size=21,leading=31){
    c.font=`${size}px "Malgun Gothic",sans-serif`;let row='',index=0;
    for(const ch of String(value||'')){
      if(row&&c.measureText(row+ch).width>width){text(row,x,y+index*leading,size);row='';index++;}
      row+=ch;
    }
    if(row)text(row,x,y+index*leading,size);return index+1;
  }
  function shadow(x,y,rx,ry){
    c.save();c.filter='blur(11px)';ellipse(x,y,rx,ry,'#17232a54');c.restore();
  }
  function holdingHand(x,y,w,h){
    if(window.CommonProps?.holdingHand(x,y,w,h))return true;
    const edge=x+w,top=y+h*.59;
    const skin=c.createLinearGradient(edge-5,top,edge+61,top+135);
    skin.addColorStop(0,'#aa8c79');skin.addColorStop(.4,'#c9ae93');skin.addColorStop(1,'#a78c7d');
    c.fillStyle=skin;c.beginPath();c.moveTo(edge-9,720);c.lineTo(edge-15,top+96);
    c.bezierCurveTo(edge-21,top+42,edge-6,top+10,edge+8,top);
    c.quadraticCurveTo(edge+25,top-3,edge+28,top+21);
    c.lineTo(edge+33,top+59);c.bezierCurveTo(edge+47,top+92,edge+61,top+165,edge+88,720);
    c.closePath();c.fill();
    c.save();c.clip();for(let i=0;i<180;i++){
      c.fillStyle=i%2?'#f4dfbd13':'#674d4011';c.fillRect(edge-17+(i*47)%103,top+(i*59)%244,1+i%3,.7);
    }c.restore();
    line([[edge+9,top+20],[edge+15,top+52],[edge+27,top+73]],'#866c5e61',1.3);
    line([[edge+3,top+79],[edge+12,top+95]],'#886d603c',1.2);
    const cuff=Math.min(695,y+h+25),cloth=c.createLinearGradient(edge-10,cuff,edge+74,720);
    cloth.addColorStop(0,'#465a64');cloth.addColorStop(.6,'#61727a');cloth.addColorStop(1,'#425862');
    c.fillStyle=cloth;c.beginPath();c.moveTo(edge-14,cuff+2);c.lineTo(edge+61,cuff-14);
    c.lineTo(edge+90,720);c.lineTo(edge-10,720);c.closePath();c.fill();
    line([[edge-9,cuff+8],[edge+61,cuff-7]],'#9baaa371',1.5);
  }
  function frame(x,y,w,h,{held=true,dark=false}={}){
    if(window.CommonProps?.frame(x,y,w,h,{held,dark,orientation:w>h?'landscape':'portrait'}))return true;
    if(held)holdingHand(x,y,w,h);
    shadow(x+w*.52,y+h+3,w*.57,18);
    const shell=c.createLinearGradient(x-9,y,x+w+9,y+h);
    shell.addColorStop(0,'#465258');shell.addColorStop(.38,'#263339');shell.addColorStop(1,'#202e34');
    round(x-9,y-12,w+18,h+25,24,shell,'#99a49c90');round(x,y,w,h,17,dark?'#354b54':paper);
    round(x+w/2-25,y+9,50,5,3,'#33434a');
    line([[x+w/2-28,y+h-12],[x+w/2+28,y+h-12]],dark?'#70818a':'#7d8986',3);
    return false;
  }
  function arrowButton(x,y,w,h,label){
    round(x,y,w,h,11,'#637c77');
    text(label,x+12,y+h*.66,Math.min(18,h*.42),'#fff8e7');
  }
  function photo(x,y,w,h){
    // Preserve the source, crop, colour and aspect handling of the existing renderer.
    window.drawLunchPhoto(c,x,y,w,h);
  }
  function lowered(options={}){
    const {x=823,y=643,w=217,h=127,angle=-.14,held=true}=options;
    c.save();
    if(held)holdingHand(x-20,y-80,w-25,h+70);
    c.translate(x+w/2,y+h/2);c.rotate(angle);
    frame(-w/2,-h/2,w,h,{held:false,dark:true});c.restore();
    return {hotspots:{},mode:'lowered',photoView:null};
  }
  function table(x=1023,y=606){
    c.save();c.translate(x,y);c.rotate(-.12);shadow(0,19,67,14);
    if(!window.CommonProps?.flat(-56,-26,112,59,{dark:true})){
      round(-56,-26,112,59,10,'#29373d','#8a959080');round(-49,-22,98,47,7,'#50616a');
      line([[-24,18],[23,18]],'#a1aaa0',2);
    }
    c.restore();
    return {hotspots:{},mode:'table',photoView:null};
  }
  function draw(node,options={}){
    if(node.phoneMode==='lowered')return lowered(options);
    const {x=830,y=174,w=310,h=490,held=true}=options;
    const view=node.photoView||(node.phoneMode==='camera'?'camera':'gallery');
    const message=node.phoneMode==='message'||view==='attachment'||view==='sent';
    const scale=Math.min(w/310,h/490),labelSize=Math.max(17,20*scale);
    const status=window.dayFourPhotoStatus();
    let mode=view;
    const hotspots={};
    c.save();frame(x,y,w,h,{held});
    text(message?'친구':view==='camera'?'카메라':'사진',x+21,y+57,labelSize);
    line([[x+17,y+76],[x+w-17,y+76]],soft,1);
    if(view==='camera'||view==='gallery'){
      // Leave room below the close control for its 44px touch marker at 360px.
      const px=x+17,py=y+142,pw=w-34,ph=Math.min(pw*2/3,h*.46);
      round(px-2,py-2,pw+4,ph+4,3,'#dbd5c5');photo(px,py,pw,ph);
      hotspots.photo=point(px+pw/2,py+ph/2);
      if(view==='camera'){
        for(const [xx,yy,dx,dy]of [[px+10,py+10,20,20],[px+pw-10,py+10,-20,20],[px+10,py+ph-10,20,-20],[px+pw-10,py+ph-10,-20,-20]]){
          line([[xx,yy+dy],[xx,yy],[xx+dx,yy]],'#fff8e0ce',1.8);
        }
        const sy=y+h-62;ellipse(x+w/2,sy,28,28,'#faf7e9','#708982',2);
        ellipse(x+w/2,sy,21,21,'#d4dfd4','#a6b7a9');hotspots.shutter=point(x+w/2,sy);
      }else{
        text('점심',px+2,py+ph+34,16*scale,'#7a8980');
        const bx=x+w-31,by=y+49;line([[bx-7,by-7],[bx+7,by+7]],'#748780',1.8);line([[bx+7,by-7],[bx-7,by+7]],'#748780',1.8);
        hotspots.close=point(bx,by);
      }
    }else{
      const attached=view==='attachment',px=x+31,py=y+93,pw=w-51,ph=Math.min(pw*2/3,h*.39);
      round(px-8,py-8,pw+16,ph+39,11,attached?'#faf7ed':'#dce4d8',attached?'#bdc5b5':null);
      photo(px,py,pw,ph);text(attached?'첨부할 사진':'보낸 사진',px+1,py+ph+22,14*scale,'#73857c');
      hotspots.photo=point(px+pw/2,py+ph/2);
      if(attached){
        const bx=x+25,by=y+h-76,bw=w-50,bh=44;
        arrowButton(bx,by,bw,bh,'사진 보내기 ↑');hotspots.send=point(bx+bw/2,by+bh/2);mode='attachment';
      }else if(node.messageDraft){
        // The sentence and the lower action stay separate even when the canvas
        // shrinks but the accessible touch marker keeps its minimum 44px size.
        const by=y+h-181,bh=152;
        round(x+16,by,w-32,bh,11,'#fdfaf0','#b6c1af');
        if(node.messageText)wrap(node.messageText,x+29,by+34,w-61,Math.min(21,21*scale),31*scale);
        else line([[x+31,by+23],[x+31,by+48]],'#8a9b8a',1.5);
        if(node.messageText==='보고 있어?'){
          // This thought is only erased. In particular, it has no send arrow.
          const bx=x+w-93,ey=y+h-69;round(bx,ey,76,29,8,'#e6e9dc','#c5cbb9');text('지우기',bx+14,ey+21,15*scale,'#63786e');
          hotspots.erase=point(bx+38,ey+14.5);mode='question-draft';
        }else if(node.messageText){
          const bx=x+w-108,sy=y+h-72;arrowButton(bx,sy,89,32,'보내기 ↑');hotspots.send=point(bx+44.5,sy+16);mode='message-draft';
        }else mode='question-erased';
      }else if(node.messageText){
        const by=py+ph+47;
        round(x+42,by,w-58,69,11,'#dce4d8');wrap(node.messageText,x+57,by+31,w-86,Math.min(21,21*scale),30*scale);mode='message-sent';
      }else mode='photo-sent';
    }
    c.restore();
    return {hotspots,mode,photoView:view,photoReady:status.loaded,photoSource:status.src};
  }
  window.Day4Phone={draw,table,lowered,chrome:{frame,round,line,text,wrap,ellipse,shadow,holdingHand}};
})();
