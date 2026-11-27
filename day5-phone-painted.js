/* Day five phone: a carried object, two finite vibrations and an unsent thought.
   Rendering only. The story action owns sending, erasing and settings changes. */
(() => {
  'use strict';
  const previousMessage='오늘 먹었다던 거.',lateMessage='오늘은 조금 늦어. 이제 나왔어.';
  const point=(x,y)=>[x/1280,y/720];
  let last=null;
  function draw(node,options={}){
    const c=PaintedScene.c,H=Day4Phone.chrome;
    const {round,line,text,wrap,ellipse,shadow,frame}=H;
    const state=options.state||{},position=options.position||node.phonePosition||'bag';
    const reducedMotion=options.reducedMotion??state.settings?.motion??false;
    const effectAge=Number(options.effectAge??state.effectAge??10000);
    const buzzing=node.soundCue==='buzz',vibrationVisible=buzzing&&effectAge<700;
    const notificationsOff=!!node.notificationsOff;
    const result={mode:position,position,hotspots:{},notificationsOff,draft:false,canSend:false,
      previousMessage:null,sentMessage:null,vibrationVisible,animated:vibrationVisible&&!reducedMotion,
      asset:'day4-painted-phone-chrome',messageText:null};
    if(position==='bag'){last=result;return result;}
    c.save();
    if(position==='floor'||position==='face-down'||position==='facedown'){
      const {x=750,y=626,w=174,h=82,angle=-.11}=options;
      const down=position!=='floor',shift=vibrationVisible&&!reducedMotion?Math.sin((options.time||0)*.071)*2:0;
      c.translate(x+w/2+shift,y+h/2);c.rotate(angle);
      shadow(0,h*.51,w*.65,12);
      const painted=!!window.CommonProps?.flat(-w/2,-h/2,w,h,{faceDown:down,dark:!buzzing});
      if(painted)result.asset='common-props-v022';
      else{
        const shell=c.createLinearGradient(-w/2,-h/2,w/2,h/2);shell.addColorStop(0,'#46565c');shell.addColorStop(.6,'#293b43');shell.addColorStop(1,'#1d3039');
        round(-w/2,-h/2,w,h,12,shell,'#99a59a90');
      }
      if(down){
        if(!painted){
          round(-w/2+6,-h/2+6,w-12,h-12,8,'#43555c','#77857d60');
          round(-w/2+14,-h/2+12,27,18,6,'#2c3d46','#85908a80');
          ellipse(-w/2+23,-h/2+21,5,5,'#151f29','#99a5a580');
          ellipse(-w/2+33,-h/2+21,3,3,'#a5a58d');
        }
        result.mode='face-down';
      }else{
        if(!painted)round(-w/2+8,-h/2+6,w-16,h-12,8,buzzing?'#95a3a1':'#63797d');
        if(buzzing){round(-w/2+22,-h/2+19,w-45,h-35,5,'#c2cbbc');line([[-w/2+33,-h/2+30],[w/2-31,-h/2+30]],'#80928c',2);}
        line([[-22,h/2-13],[22,h/2-13]],'#c5cbbb',2);
        if(vibrationVisible){
          for(const side of [-1,1])for(let i=0;i<2;i++){
            const xx=side*(w/2+14+i*11);line([[xx,-17],[xx+side*4,-5],[xx+side*4,8],[xx,20]],'#c2c8b5',2);
          }
        }
        result.mode=buzzing?'floor-notification':'floor';
      }
      // At 360px the minimum 44px marker can cover an entire small floor phone.
      // Keep its centre just beside the object, with the complete action below.
      result.hotspots.phone=point(x-55,y+6);
    }else{
      const {x=816,y=190,w=291,h=470}=options,mode=node.phoneMode;
      const header=mode==='call'?'친구의 부모님':mode==='work-notice'?'회사':mode==='notifications'?'알림 설정':mode==='message'?'친구':'휴대폰';
      if(frame(x,y,w,h,{held:options.held!==false,dark:!mode}))result.asset='common-props-v022';
      result.hotspots.phone=point(x+w*.5,y+h-51);
      if(!mode){result.mode='hand-locked';}
      else{
        text(header,x+21,y+55,header.length>6?18:20);line([[x+17,y+76],[x+w-17,y+76]],'#d5cbb8',1);
        if(mode==='call'){
          ellipse(x+w/2,y+158,40,40,'#d7dfd4');
          line([[x+w/2-21,y+139],[x+w/2-15,y+158],[x+w/2+4,y+176],[x+w/2+24,y+181]],'#688078',11);
          text(node.visual==='parent-reply'?'통화를 마친다':'통화 중',x+94,y+254,20,'#718176');
          // No call duration, invented identity or dialogue appears on the screen.
          result.mode=node.visual==='parent-reply'?'call-ended':'call';
        }else if(mode==='work-notice'){
          round(x+19,y+108,w-38,153,12,'#dce4d8');
          wrap(node.noticeText,x+33,y+143,w-66,20,31);result.mode='work-notice';
        }else if(mode==='notifications'){
          text('진동 알림',x+26,y+135,22);
          text(notificationsOff?'꺼짐':'켜짐',x+27,y+215,19,'#728378');
          const tx=x+w-87,ty=y+188;
          round(tx,ty,63,34,17,notificationsOff?'#bac3b4':'#69877b');
          ellipse(tx+(notificationsOff?18:45),ty+17,12,12,'#f5f2e7');
          if(!notificationsOff)result.hotspots.toggle=point(tx+32,ty+17);
          // This is the device in the fiction, distinct from the game's sound menu.
          result.mode=notificationsOff?'notifications-off':'notifications-on';
        }else if(mode==='message'){
          result.draft=!!node.messageDraft;result.messageText=node.messageText||'';
          let top=y+94;
          if(state.flags?.d4_messageSent){
            round(x+37,top,w-53,57,10,'#e0e5da');
            wrap(previousMessage,x+49,top+24,w-79,15,22);
            result.previousMessage=previousMessage;top+=71;
          }
          const laterDraft=node.visual==='late-draft'||node.visual==='late-erased';
          if(laterDraft&&state.flags?.d5_lateMessageSent){
            round(x+37,top,w-53,77,10,'#dce4d8');wrap(lateMessage,x+49,top+25,w-79,16,24);
            result.sentMessage=lateMessage;
          }
          if(result.draft){
            const depth=laterDraft?193:217,dy=y+h-depth;
            round(x+16,dy,w-32,depth-29,11,'#fdfaf0','#b6c1af');
            if(node.messageText)wrap(node.messageText,x+29,dy+33,w-58,laterDraft?21:18,laterDraft?31:27);
            else line([[x+31,dy+20],[x+31,dy+45]],'#8a9b8a',1.5);
            if(laterDraft){
              if(node.messageText){
                const ex=x+w-94,ey=y+h-72;round(ex,ey,76,29,8,'#e6e9dc','#c5cbb9');text('지우기',ex+14,ey+21,15,'#63786e');
                result.hotspots.erase=point(ex+38,ey+14.5);result.mode='unsent-draft';
              }else result.mode='empty-draft';
            }else if(node.messageText===lateMessage){
              const sx=x+w-109,sy=y+h-74;round(sx,sy,90,33,9,'#637c77');text('보내기 ↑',sx+11,sy+23,16,'#fff8e7');
              result.hotspots.send=point(sx+45,sy+16.5);result.mode='message-draft';result.canSend=true;
            }
          }else{
            round(x+37,top,w-53,93,11,'#dce4d8');wrap(node.messageText,x+50,top+31,w-82,19,28);
            result.mode='message-sent';result.sentMessage=node.messageText;
          }
        }
      }
    }
    c.restore();last=result;return result;
  }
  window.Day5PhonePainted={draw,status:()=>last?{...last,hotspots:{...last.hotspots}}:null};
})();
