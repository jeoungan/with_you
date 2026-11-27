/* Staged Tuesday phone. The scene renderer owns the one physical short cable
   and can attach it to the returned port; this layer never draws a second cable. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,wrap,frame}=H;
    const position=options.position||node.phonePosition||'bag';
    const result={position,visible:position!=='bag',mode:node.phoneMode||'idle',recipient:node.phoneTarget||null,hotspots:{},port:null,
      notificationsOff:true,charging:!!node.phoneCharging,deliveryState:node.deliveryState||null,orderLength:node.orderLength||null,
      galleryItems:[],messageAttachment:null,messageText:node.messageText||null,draft:!!node.messageDraft,canSend:false,friendReply:null};
    if(position==='bag'){last=result;return result;}
    if(position==='bedside'||position==='desk'){
      const tx=options.tableX??(position==='bedside'?527:905),ty=options.tableY??(position==='bedside'?409:334);
      Day4Phone.table(tx,ty);result.port={x:tx+52,y:ty-7};result.hotspots.phone=point(tx,ty);last=result;return result;
    }
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:result.mode==='idle'});
    result.port={x:x+w/2,y:y+h+12};result.hotspots.phone=point(x+w*.5,y+h-65);
    if(result.mode==='idle'){c.restore();last=result;return result;}
    text(result.mode==='delivery-notice'?'배송':result.mode==='order-history'?'주문 내역':'친구',x+25,y+51,21);
    line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
    if(result.mode==='delivery-notice'){
      round(x+21,y+105,w-42,150,10,'#e2e7db');text('배송 완료',x+38,y+146,24,'#526e61');text('주문한 충전선',x+39,y+188,19);text('집에 도착했어요',x+39,y+222,17,'#6d7d6e');
    }else if(result.mode==='order-history'){
      text('충전선',x+29,y+119,22);text('주문할 때 선택한 길이',x+29,y+163,17,'#6e7b6c');
      round(x+23,y+191,w-46,107,9,'#e1e8d9','#a5b59f');text('짧은 선',x+43,y+233,23);text('선택했던 옵션',x+43,y+269,16,'#6b7a65');
      result.hotspots.orderOption=point(x+w/2,y+243);
    }else if(result.mode==='friend-message'){
      if(result.draft){
        const dy=y+h-186;round(x+16,dy,w-32,155,10,'#fffaf0','#b8c4b5');wrap(result.messageText||'',x+30,dy+31,w-63,20,30);
        const bx=x+w-104,by=y+h-70;round(bx,by,81,32,8,'#637c77');text('보내기 ↑',bx+8,by+22,15,'#fff8e7');result.hotspots.send=point(bx+40.5,by+16);result.canSend=true;
      }else{round(x+16,y+111,w-32,142,10,'#d3dfd0');wrap(result.messageText||'',x+30,y+143,w-63,20,31);}
    }
    c.restore();last=result;return result;
  }
  window.Day9PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
