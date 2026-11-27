/* Prepared Thursday weather notice on the same phone. This is not a message,
   forecast specification, new app, or new notification permission. */
(() => {
  'use strict';
  let last=null;
  function draw(node,options={}) {
    const position=options.position||node.phonePosition||'bag',mode=node.phoneMode||'idle';
    const visible=position==='hand',weatherVisible=visible&&mode==='weather-notice';
    const result={position,visible,mode,owner:'protagonist',recipient:null,hotspots:{},
      notificationsOff:true,charging:false,draft:false,draftText:'',messageText:null,
      incomingText:null,friendReply:null,messageAttachment:null,readReceipt:null,
      galleryItems:[],notificationItems:[],canReply:false,canSend:false,sentToday:0,
      app:null,clockTime:null,video:{id:null,visible:false,playing:false},
      weather:{id:node.weatherNoticeId||null,visible:weatherVisible,text:null,location:null,
        exactTime:null,temperature:null,forecast:null,display:'abstract-lines'}};
    if(visible) {
      const c=PaintedScene.c,{frame,text,line,round}=Day4Phone.chrome;
      const{x=815,y=145,w=303,h=506}=options;
      c.save();frame(x,y,w,h,{held:true,dark:!weatherVisible});
      if(weatherVisible) {
        text('날씨 안내',x+25,y+53,22);line([[x+16,y+76],[x+w-16,y+76]],'#d5cbb8',1);
        // Stable abstract lines leave location, forecast, temperature and time open.
        round(x+22,y+112,w-44,170,12,'#e1e6df');
        for(const[offset,width]of [[0,w-99],[39,w-129],[78,w-112]])
          round(x+40,y+145+offset,width,9,4,'#a3b3ae');
      }
      c.restore();
    }
    last=result;return result;
  }
  window.Day18PhonePainted={draw,ready:()=>true,status:()=>last?structuredClone(last):null};
})();
