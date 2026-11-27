/* Prepared Wednesday phone: one authored arrival message after washing up.
   Earlier erased drafts, charging history and spoken dialogue stay historical. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const position=options.position||node.phonePosition||'bag',mode=node.phoneMode||'idle',visible=position==='hand';
    const result={position,visible,mode,recipient:node.phoneTarget||null,owner:'protagonist',hotspots:{},
      notificationsOff:true,charging:false,draft:!!node.messageDraft,draftText:node.draftText??'',messageText:node.messageText??null,
      incomingText:null,friendReply:null,messageAttachment:null,readReceipt:null,galleryItems:[],canReply:false,canSend:false,
      arrivalMessageSent:!!node.arrivalMessageSent,sentToday:node.arrivalMessageSent?1:0,
      app:null,clockTime:null,notificationItems:[],video:{id:null,visible:false,playing:false}};
    if(!visible){last=result;return result;}
    const c=PaintedScene.c,{round,line,text,wrap,frame}=Day4Phone.chrome;
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:mode==='idle'});
    result.hotspots.phone=point(x+w*.5,y+h-65);
    if(mode==='friend-message'){
      text('친구',x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
      if(result.draft&&!result.arrivalMessageSent){
        const dy=y+h-220;round(x+16,dy,w-32,190,10,'#fffaf0','#b8c4b5');
        wrap(result.draftText,x+30,dy+40,w-62,22,33);
        if(node.canSend){
          const bx=x+w-111,by=y+h-81;round(bx,by,82,34,8,'#637c77');text('보내기',bx+15,by+23,17,'#fff8e7');
          result.hotspots.send=point(x-95,by+17);result.canSend=true;
        }
      }else if(result.arrivalMessageSent){
        // Keep the draft's reading width; do not invent delivery or read status.
        round(x+16,y+115,w-32,130,10,'#d3dfd0');wrap(result.messageText||'',x+30,y+156,w-62,22,33);
      }
    }
    c.restore();last=result;return result;
  }
  window.Day17PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
