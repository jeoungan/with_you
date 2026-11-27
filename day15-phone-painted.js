/* Prepared Monday phone: the previous earlier alarm is snoozed once; the
   source's dinner message is sent once after dinner. No clock time, new reply,
   attachment or erased old draft is introduced. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const position=options.position||node.phonePosition||'bag',mode=node.phoneMode||'idle',visible=position==='hand';
    const result={position,visible,mode,recipient:node.phoneTarget||null,owner:'protagonist',hotspots:{},
      notificationsOff:true,charging:false,draft:!!node.messageDraft,draftText:node.draftText??'',messageText:node.messageText??null,
      incomingText:null,friendReply:null,messageAttachment:null,readReceipt:null,galleryItems:[],canReply:false,canSend:false,
      dinnerMessageSent:!!node.dinnerMessageSent,sentToday:node.dinnerMessageSent?1:0,video:{id:null,visible:false,playing:false},
      alarmSet:!!node.alarmSet,alarmTiming:node.alarmTiming||'earlier-than-usual',alarmPhase:node.alarmPhase||'inactive',
      alarmSnoozeCount:node.alarmSnoozeCount||0,alarmExactTime:null,alarmOffsetMinutes:null,alarmSnoozeMinutes:null,alarmVisible:visible&&mode==='alarm'};
    if(!visible){last=result;return result;}
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,wrap,frame}=H;
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:mode==='idle'});
    result.hotspots.phone=point(x+w*.5,y+h-65);
    if(mode==='alarm'){
      text('알람',x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
      text('조금 일찍 맞춘 알람',x+26,y+134,22);
      const ringing=result.alarmPhase==='ringing';
      text(ringing?'알람이 울려요':result.alarmPhase==='snoozed'?'한 번 미룸':'',x+29,y+182,20,'#657c6c');
      text('진동 알림은 꺼져 있어요',x+28,y+277,16,'#7b8475');
      if(ringing&&result.alarmSnoozeCount===0){
        round(x+31,y+h-94,w-62,50,9,'#e3e8da','#b6c4b4');text('한 번 미루기',x+88,y+h-62,20,'#536f60');
        result.hotspots.snooze=point(x-95,y+h-69);
      }
    }else if(mode==='friend-message'){
      text('친구',x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
      if(result.draft&&!result.dinnerMessageSent){
        const dy=y+h-240;round(x+16,dy,w-32,210,10,'#fffaf0','#b8c4b5');
        wrap(result.draftText,x+30,dy+36,w-62,20,31);
        if(node.canSend){
          const bx=x+w-111,by=y+h-81;round(bx,by,82,34,8,'#637c77');text('보내기',bx+15,by+23,17,'#fff8e7');
          result.hotspots.send=point(x-95,by+17);result.canSend=true;
        }
      }else if(result.dinnerMessageSent){
        // Match the draft's reading width so punctuation does not gain a
        // narrow, isolated line after sending. Delivery/read states are unknown.
        round(x+16,y+115,w-32,180,10,'#d3dfd0');wrap(result.messageText||'',x+30,y+153,w-62,20,31);
      }
    }
    c.restore();last=result;return result;
  }
  window.Day15PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
