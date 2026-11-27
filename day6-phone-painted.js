/* Saturday phone: the protagonist's parents and friend are separate recipients.
   The received meal image is shared by the phone thumbnail and detail view. */
(() => {
  'use strict';
  const source='assets/art-v023/parent-meal.webp',photo=new Image();
  let failed=false,last=null;
  photo.onload=()=>window.dispatchEvent(new Event('day6-photo-ready'));
  photo.onerror=()=>{failed=true;window.dispatchEvent(new Event('day6-photo-ready'));};
  photo.src=source;
  const ready=()=>photo.complete&&photo.naturalWidth>0;
  const point=(x,y)=>[x/1280,y/720];
  function drawPhoto(ctx,x,y,w,h){
    ctx.save();ctx.fillStyle='#e5ddc7';ctx.fillRect(x,y,w,h);
    if(ready()){
      const scale=Math.min(w/photo.naturalWidth,h/photo.naturalHeight),pw=photo.naturalWidth*scale,ph=photo.naturalHeight*scale;
      ctx.drawImage(photo,x+(w-pw)/2,y+(h-ph)/2,pw,ph);
    }else{
      ctx.fillStyle='#536965';ctx.font=`${Math.max(12,Math.min(w/12,22))}px "Malgun Gothic",sans-serif`;
      ctx.textAlign='center';ctx.fillText(failed?'식사 사진을 불러오지 못했어요':'식사 사진을 불러오는 중',x+w/2,y+h/2);
    }
    ctx.restore();
  }
  function draw(node,options={}){
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,wrap,frame}=H;
    const state=options.state||{},position=options.position||node.phonePosition||'bag';
    const result={mode:position,position,recipient:node.phoneTarget||null,hotspots:{},notificationsOff:true,draft:!!node.messageDraft,canSend:false,photo:null,parentReplies:[],friendReply:null,messageText:node.messageText||null};
    if(position==='bag'){last=result;return result;}
    if(position==='table'){
      Day4Phone.table(options.tableX??995,options.tableY??603);last=result;return result;
    }
    const {x=815,y=158,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:!node.phoneMode});
    result.hotspots.phone=point(x+w*.5,y+h-70);
    if(!node.phoneMode){result.mode='hand-locked';c.restore();last=result;return result;}
    const parents=node.photoSource==='day6-parent-meal';
    text(parents?'부모님':'친구',x+22,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
    if(parents){
      const stage=node.parentReplyStage||0,py=y+88,pw=w-58,ph=pw*2/3;
      round(x+14,py-4,pw+16,ph+13,8,'#e0e5db');drawPhoto(c,x+22,py,pw,ph);
      result.photo=photoStatus();result.hotspots.photo=point(x+22+pw/2,py+ph/2);
      let top=py+ph+20;
      if(stage>=1){round(x+w-135,top,116,38,9,'#d3dfd0');text('맛있겠다',x+w-119,top+26,18);result.parentReplies.push('맛있겠다');top+=48;}
      if(node.parentQuestion){
        // This is a narrative summary, not invented quoted parent dialogue.
        text('밥은 먹었는지 묻는 연락',x+22,top+21,16,'#728076');top+=37;
      }
      if(stage>=2){round(x+w-81,top,62,38,9,'#d3dfd0');text('응',x+w-60,top+26,18);result.parentReplies.push('응');}
      result.mode=node.messageDraft?'parent-draft':stage===2?'parent-replied':'parent-photo';
      if(node.messageDraft){
        const dy=y+h-106;round(x+16,dy,w-32,82,10,'#fdfaf0','#bbc5b6');text(node.messageText,x+30,dy+32,20);
        sendButton(x+w-102,dy+42);result.mode='parent-draft';
      }
    }else{
      result.mode=node.messageDraft?'friend-draft':'friend-sent';
      if(state.flags?.d5_lateMessageSent){round(x+32,y+93,w-49,88,10,'#e0e5da');wrap('오늘은 조금 늦어. 이제 나왔어.',x+45,y+121,w-75,17,26);}
      if(node.messageDraft){
        const dy=y+h-203;round(x+16,dy,w-32,178,10,'#fdfaf0','#bbc5b6');wrap(node.messageText,x+30,dy+32,w-62,20,31);sendButton(x+w-102,y+h-68);
      }else{
        round(x+32,y+211,w-49,135,11,'#d3dfd0');wrap(node.messageText,x+45,y+243,w-75,20,31);
      }
    }
    c.restore();last=result;return result;
    function sendButton(bx,by){
      round(bx,by,81,32,8,'#637c77');text('보내기 ↑',bx+8,by+22,15,'#fff8e7');
      result.hotspots.send=point(bx+40.5,by+16);result.canSend=true;
    }
  }
  function photoStatus(){return {id:'day6-parent-meal',ready:ready(),failed,source,width:photo.naturalWidth,height:photo.naturalHeight,owner:'protagonist-parents'};}
  window.Day6PhonePainted={draw,drawPhoto,photoStatus,ready,status:()=>last?structuredClone(last):null};
})();
