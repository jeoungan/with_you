/* Prepared Saturday phone. The viewing device is an implementation choice:
   the protagonist's same phone, with abstract video UI and no external media.
   The source's already-written question is an unsent draft, erased only. */
(() => {
  'use strict';
  let last=null;
  const point=(x,y)=>[x/1280,y/720];
  function draw(node,options={}){
    const c=PaintedScene.c,H=Day4Phone.chrome,{round,line,text,wrap,frame}=H;
    const position=options.position||node.phonePosition||'bag',mode=node.phoneMode||'idle';
    const videoVisible=position!=='bag'&&['video-playlist','video-playing'].includes(mode);
    const result={position,visible:position!=='bag',mode,recipient:node.phoneTarget||null,owner:'protagonist',hotspots:{},
      notificationsOff:true,charging:false,draft:!!node.messageDraft,draftText:node.draftText??null,
      incomingText:null,messageText:null,friendReply:null,messageAttachment:null,galleryItems:[],canReply:false,canSend:false,sentToday:0,
      video:{id:node.videoId||null,listId:node.videoListId||null,phase:node.videoPhase||'none',position:node.videoPosition||'none',playing:!!node.videoPlaying,device:'same-phone',visible:videoVisible,
        content:null,title:null,service:null,externalUrl:null,duration:null,hasAudio:false}};
    if(position==='bag'){last=result;return result;}
    const {x=815,y=145,w=303,h=506}=options;
    c.save();frame(x,y,w,h,{held:true,dark:mode==='idle'});
    result.hotspots.phone=point(x+w*.5,y+h-65);
    if(mode==='idle'){c.restore();last=result;return result;}
    text(mode==='video-playlist'?'재생 목록':mode==='video-playing'?'영상':'친구',x+25,y+51,21);
    line([[x+16,y+73],[x+w-16,y+73]],'#d5cbb8',1);
    if(mode==='video-playlist'){
      // Stable neutral shapes identify a list without inventing works or titles.
      for(let i=0;i<3;i++){
        const top=y+101+i*106;
        round(x+23,top,77,69,5,'#c5c9be');
        round(x+116,top+13,w-153,7,3,'#b6bbaf');
        round(x+116,top+33,w-176,5,2,'#d0d0c2');
      }
      result.hotspots.video=point(x-95,y+h-64);
      round(x+39,y+h-89,w-78,46,8,'#e4e7d9','#bcc6b8');text('영상 고르기',x+w*.5-49,y+h-59,19);
    }else if(mode==='video-playing'){
      const vx=x+23,vy=y+111,vw=w-46,vh=160;
      // This is an intentionally abstract frame, not a depiction of video
      // content. The bar represents coarse positions, never elapsed seconds.
      round(vx,vy,vw,vh,7,'#d0d3c7');
      round(vx+16,vy+19,vw-32,vh-38,4,'#c0c8be');
      line([[vx+20,vy+vh*.70],[vx+vw-20,vy+vh*.70]],'#adb9ae',2);
      const bx=x+29,by=y+310,bw=w-58;
      line([[bx,by],[bx+bw,by]],'#d1d3c5',5);
      const fraction=result.video.position==='opening'?.10:result.video.position==='after-opening'?.24:.38;
      line([[bx,by],[bx+bw*fraction,by]],'#718779',5);
      H.ellipse(bx+bw*fraction,by,5,5,'#526f62');
      const label=result.video.phase==='rewound'?'되감음':result.video.phase==='watched-briefly'?'잠깐 봄':'재생 중';
      text(label,x+29,y+348,18,'#6b7c6e');
      if(result.video.phase==='opening-missed'){
        round(x+42,y+h-91,w-84,48,8,'#e4e7d9','#bcc6b8');text('되감기',x+w*.5-30,y+h-60,20);
        result.hotspots.rewind=point(x-95,y+h-67);
      }
    }else if(mode==='draft'||mode==='draft-empty'){
      // No outgoing bubble, send arrow, reply, read receipt or attachment.
      const dy=y+h-201;
      round(x+17,dy,w-34,166,10,'#fffaf0','#bac5b5');
      if(result.draft&&result.draftText){
        wrap(result.draftText,x+31,dy+40,w-62,23,34);
        round(x+w-105,y+h-80,75,31,8,'#e5e8db','#c5cebf');text('지우기',x+w-90,y+h-58,16,'#62786b');
        result.hotspots.erase=point(x-95,y+h-64.5);
      }else line([[x+33,dy+22],[x+33,dy+48]],'#879783',1.5);
    }
    c.restore();last=result;return result;
  }
  window.Day13PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
