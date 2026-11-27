/* Prepared Tuesday phone. Brief screen use introduces no app or notification.
   The draft is erased, never sent. The scene renderer owns both physical cables. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const position=options.position||node.phonePosition||'bag',mode=node.phoneMode||'idle';
    const prior=(options.state?.log||[]).find(entry=>entry.kind==='line'&&entry.dayIndex===15&&entry.speaker==='내가 보낸 문자');
    const result={position,visible:position!=='bag',mode,recipient:node.phoneTarget||null,owner:'protagonist',hotspots:{},port:null,
      screenOn:!!node.phoneScreenOn,screenState:node.phoneScreenState||'idle',notificationsOff:true,charging:!!node.phoneCharging,
      draft:!!node.messageDraft,draftText:node.draftText??'',draftErased:!!node.draftErased,messageText:null,incomingText:null,friendReply:null,
      messageAttachment:null,readReceipt:null,galleryItems:[],canReply:false,canSend:false,sentToday:0,
      app:null,clockTime:null,notificationItems:[],video:{id:null,visible:false,playing:false},
      previousDinnerMessage:{sent:!!options.state?.flags?.d15_messageSent,text:prior?.text||null,visible:false}};
    if(position==='bag'){last=result;return result;}
    if(position==='desk'){
      const tx=options.tableX??905,ty=options.tableY??334;
      const dc=PaintedScene.c,anchorY=ty-7,scaleY=options.tableScaleY??1;
      dc.save();dc.translate(0,anchorY);dc.scale(1,scaleY);dc.translate(0,-anchorY);
      Day4Phone.table(tx,ty);dc.restore();
      result.port={x:tx+52,y:anchorY};result.hotspots.phone=point(tx,ty);
      last=result;return result;
    }
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,wrap,frame}=H;
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:!result.screenOn});
    result.port={x:x+w/2,y:y+h+12};result.hotspots.phone=point(x+w*.5,y+h-65);
    if(mode==='brief-on'){
      // The light screen has no invented app, unread badge, time or message.
      result.hotspots.screenOff=point(x-95,y+h-65);
    }else if(mode==='draft'||mode==='draft-empty'){
      text('친구',x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
      const dy=y+h-201;round(x+17,dy,w-34,166,10,'#fffaf0','#bac5b5');
      if(result.draft&&result.draftText){
        wrap(result.draftText,x+31,dy+40,w-62,23,34);
        round(x+w-105,y+h-80,75,31,8,'#e5e8db','#c5cebf');text('지우기',x+w-90,y+h-58,16,'#62786b');
        result.hotspots.erase=point(x-95,y+h-64.5);
      }else line([[x+33,dy+22],[x+33,dy+48]],'#879783',1.5);
    }
    c.restore();last=result;return result;
  }
  window.Day16PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
