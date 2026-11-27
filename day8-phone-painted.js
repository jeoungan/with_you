/* Monday: look through an existing photograph, then send only the written line. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,wrap,frame}=H;
    const position=options.position||node.phonePosition||'bag';
    const result={position,visible:position!=='bag',mode:node.phoneMode||'idle',recipient:node.phoneTarget||null,hotspots:{},notificationsOff:true,charging:false,
      photoLookup:node.photoLookup||null,noodlePhotoTaken:false,galleryItems:[],photoReady:!!window.dayFourPhotoStatus?.().loaded,
      messageAttachment:null,messageText:node.messageText||null,draft:!!node.messageDraft,canSend:false,friendReply:null};
    if(position==='bag'){last=result;return result;}
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:result.mode==='idle'});
    result.hotspots.phone=point(x+w*.5,y+h-65);
    if(result.mode==='idle'){c.restore();last=result;return result;}
    const gallery=result.mode==='gallery-search';
    text(gallery?'사진':'친구',x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
    if(gallery){
      // This is the confirmed day-four photo. An incoming parent photo is not
      // assumed to have been downloaded into the protagonist's gallery.
      result.galleryItems=(node.galleryItems||[]).filter(item=>item.id==='d4_lunch_photo'&&item.dayIndex===4&&item.owner==='protagonist').map(item=>({...item}));
      if(result.galleryItems.length){
        const px=x+21,py=y+125,pw=w-42,ph=pw*2/3;
        text('4일차 · 점심',px,py-17,17,'#687c72');
        round(px-2,py-2,pw+4,ph+4,4,'#d7d4c5');
        window.drawLunchPhoto(c,px,py,pw,ph);
      }
      const absent=result.photoLookup==='not-taken';
      text(absent?'오늘의 국수 사진은 없어요':'점심 사진을 찾아보는 중',x+23,y+349,18,'#63766b');
      round(x+24,y+h-95,w-48,51,10,'#dce4d5');
      text(absent?'사진 없이 문자 쓰기':'사진 확인하기',x+45,y+h-63,18);
      result.hotspots[absent?'message':'photoCheck']=point(x+w/2,y+h-70);
    }else if(result.mode==='friend-message'){
      if(result.draft){
        const dy=y+h-186;
        round(x+16,dy,w-32,155,10,'#fffaf0','#b8c4b5');
        wrap(result.messageText||'',x+30,dy+31,w-63,20,30);
        const bx=x+w-104,by=y+h-70;
        round(bx,by,81,32,8,'#637c77');text('보내기 ↑',bx+8,by+22,15,'#fff8e7');
        result.hotspots.send=point(bx+40.5,by+16);result.canSend=true;
      }else{
        round(x+33,y+111,w-51,142,10,'#d3dfd0');wrap(result.messageText||'',x+46,y+143,w-77,20,31);
      }
    }
    c.restore();last=result;return result;
  }
  window.Day8PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
