/* Prepared Sunday alarm on the protagonist's existing phone. The source only
   specifies a slightly earlier alarm; no clock time, minute offset or new
   conversation is inferred. Apply during the prepared v0.31 integration phase. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const position=options.position||node.phonePosition||'bag',mode=node.phoneMode||'idle';
    const visible=position==='hand';
    const result={position,visible,mode,recipient:null,owner:'protagonist',hotspots:{},
      notificationsOff:true,charging:false,draft:false,draftText:'',
      incomingText:null,messageText:null,friendReply:null,messageAttachment:null,galleryItems:[],canReply:false,canSend:false,sentToday:0,
      video:{id:null,visible:false,playing:false},
      alarmSet:!!node.alarmSet,alarmTiming:node.alarmTiming||'usual',alarmExactTime:null,alarmOffsetMinutes:null,alarmVisible:visible&&mode==='alarm'};
    if(!visible){last=result;return result;}
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,frame}=H;
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:mode!=='alarm'});
    result.hotspots.phone=point(x+w*.5,y+h-65);
    if(mode==='alarm'){
      text('알람',x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
      text('내일 알람',x+29,y+129,25);text(result.alarmSet?'설정됨':'',x+31,y+166,18,'#687e6c');
      round(x+w-95,y+118,62,33,17,'#758a71');H.ellipse(x+w-49,y+134,12,12,'#faf7e9');
      const earlier=result.alarmTiming==='earlier-than-usual';
      round(x+23,y+201,w-46,104,9,'#e8eade','#c5cdbd');
      text(earlier?'평소보다 조금 일찍':'평소 시각',x+36,y+242,20,'#526e5d');
      if(!earlier){
        text('조금 일찍 맞추기',x+36,y+279,18,'#687e6c');
        // Keep the 44px mobile marker beside the phone, clear of its text.
        result.hotspots.earlier=point(x-95,y+258);
      }
      text('진동 알림은 꺼져 있어요',x+28,y+357,16,'#7b8475');
    }
    c.restore();last=result;return result;
  }
  window.Day14PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
