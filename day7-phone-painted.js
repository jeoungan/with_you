/* Sunday phone: the coworker's location and reply stay separate from the
   protagonist's existing messages to the friend. No invented reply or address. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,wrap,frame}=H;
    const state=options.state||{},position=options.position||node.phonePosition||'bag';
    const history=(state.log||[]).filter(e=>e.kind==='line'&&e.speaker==='내가 보낸 문자'&&e.dayIndex>=0&&e.dayIndex<=(node.historyDayMax??6));
    const result={position,mode:node.phoneMode||'idle',recipient:node.phoneTarget||null,hotspots:{},notificationsOff:true,draft:!!node.messageDraft,canSend:false,incomingText:node.incomingText||null,coworkerReplySent:!!node.coworkerReplySent,replyText:node.messageText||null,friendHistory:[],friendReply:null,mapState:node.mapState||null,alarmSet:!!node.alarmSet,charging:!!node.phoneCharging,visible:position!=='bag'};
    if(position==='bag'){last=result;return result;}
    if(position==='table'){
      const tx=options.tableX??995,ty=options.tableY??603;
      if(result.charging){
        line([[tx+52,ty-7],[tx+82,ty-3],[tx+111,ty+28],[tx+139,ty+130]],'#787f76',6);
        line([[tx+52,ty-7],[tx+82,ty-3],[tx+111,ty+28],[tx+139,ty+130]],'#dbd9c6',3.5);
        round(tx+48,ty-12,14,10,3,'#b9c3b8','#7d8c81');
      }
      Day4Phone.table(tx,ty);result.hotspots.phone=point(tx,ty);last=result;return result;
    }
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:['idle','closed'].includes(result.mode)});
    result.hotspots.phone=point(x+w*.5,y+h-65);
    if(['idle','closed'].includes(result.mode)){c.restore();last=result;return result;}
    const title=result.mode==='alarm'?'알람':result.mode==='friend-history'?'친구':'동료';
    text(title,x+25,y+51,21);line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
    result.hotspots.back=point(x+32,y+48);
    if(result.mode==='coworker-map'){
      text('보내온 식당 위치',x+24,y+108,19);
      map(x+21,y+128,w-42,238);
      round(x+24,y+h-90,w-48,49,9,'#e2e7da');text('지도 닫기',x+91,y+h-58,19);
      result.hotspots.closeMap=point(x+w/2,y+h-66);
    }else if(result.mode==='coworker-message'){
      round(x+15,y+91,w-47,89,10,'#e2e7dd');wrap(result.incomingText||'',x+28,y+120,w-74,19,28);
      round(x+15,y+195,w-47,105,10,'#edf0e6','#c5cec0');
      map(x+24,y+204,73,76,true);text('식당 위치',x+111,y+231,18);text('보내온 지도',x+111,y+258,15,'#6d7b70');
      result.hotspots.map=point(x+(w-47)/2+15,y+247);
      if(result.draft){
        const dy=y+h-176;round(x+16,dy,w-32,147,10,'#fffaf0','#b8c4b5');
        wrap(result.replyText||'',x+30,dy+31,w-63,20,30);
        const bx=x+w-104,by=y+h-70;round(bx,by,81,32,8,'#637c77');text('보내기 ↑',bx+8,by+22,15,'#fff8e7');
        result.hotspots.send=point(bx+40.5,by+16);result.canSend=true;
      }else if(result.coworkerReplySent){
        round(x+37,y+324,w-54,111,10,'#d3dfd0');wrap(result.replyText||'',x+50,y+355,w-80,20,30);
      }
    }else if(result.mode==='friend-history'){
      result.friendHistory=history.map(({text,dayIndex,node})=>({text,dayIndex,node}));
      let top=y+99;
      for(const entry of result.friendHistory.slice(-2)){
        text(`${entry.dayIndex}일차`,x+35,top+17,14,'#738171');
        round(x+32,top+30,w-49,124,10,'#d3dfd0');wrap(entry.text,x+45,top+61,w-75,19,29);top+=174;
      }
      if(!result.friendHistory.length)text('보낸 메시지가 없어요',x+30,y+128,18,'#738171');
    }else if(result.mode==='alarm'){
      text('내일 알람',x+29,y+129,25);text('설정됨',x+31,y+166,18,'#687e6c');
      round(x+w-95,y+118,62,33,17,'#758a71');H.ellipse(x+w-49,y+134,12,12,'#faf7e9');
      text('진동 알림은 꺼져 있어요',x+28,y+253,16,'#7b8475');
    }
    c.restore();last=result;return result;
    function map(mx,my,mw,mh,small=false){
      c.save();round(mx,my,mw,mh,7,'#dae3d5');c.beginPath();c.rect(mx,my,mw,mh);c.clip();
      const sw=small?7:14;
      line([[mx-3,my+mh*.64],[mx+mw*.39,my+mh*.64],[mx+mw*.6,my+mh*.29],[mx+mw+4,my+mh*.29]],'#f9f6e8',sw);
      line([[mx+mw*.22,my-3],[mx+mw*.3,my+mh+3]],'#f9f6e8',sw*.7);
      line([[mx+mw*.85,my-2],[mx+mw*.72,my+mh+3]],'#f9f6e8',sw*.7);
      const px=mx+mw*.59,py=my+mh*.44,r=small?6:13;
      H.ellipse(px,py,r,r,'#758a73');c.beginPath();c.moveTo(px-r*.62,py+r*.4);c.lineTo(px,py+r*1.65);c.lineTo(px+r*.62,py+r*.4);c.closePath();c.fillStyle='#758a73';c.fill();H.ellipse(px,py,r*.35,r*.35,'#f8f4e6');
      c.restore();
    }
  }
  window.Day7PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
