/* Prepared Friday phone: the source describes this coworker contact indirectly.
   The flat summary below is not an invented quoted message or reply composer.
   No new bitmap, notification event, attachment, or send action is introduced. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const c=PaintedScene.c,H=Day4Phone.chrome,{line,text,wrap,frame}=H;
    const position=options.position||node.phonePosition||'bag';
    const summary=Array.isArray(node.coworkerNoticeSummary)?[...node.coworkerNoticeSummary]:[];
    const result={position,visible:position!=='bag',mode:node.phoneMode||'idle',recipient:node.phoneTarget||null,owner:'protagonist',hotspots:{},
      notificationsOff:true,charging:false,noticeId:node.coworkerNoticeId||null,noticeSummary:summary,noticeKind:summary.length?'indirect-summary':null,
      incomingText:null,messageText:null,messageAttachment:null,galleryItems:[],draft:false,canReply:false,canSend:false,friendReply:null};
    if(position==='bag'){last=result;return result;}
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:result.mode==='idle'});
    result.hotspots.phone=point(x+w*.5,y+h-65);
    if(result.mode==='coworker-notice'){
      text('동료 연락',x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
      // Separate plain paragraphs retain the source's indirect voice. There is
      // no chat-bubble tail, sender quotation, read receipt, or send affordance.
      for(let i=0;i<summary.length;i++)wrap(summary[i],x+25,y+125+i*112,w-50,20,32);
    }
    c.restore();last=result;return result;
  }
  window.Day12PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
