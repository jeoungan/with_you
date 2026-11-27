/* Day four: the same unedited lunch photograph follows the player through the day.
   Drawing only: no story state, message receipt, or unseen household state is inferred. */
(() => {
  'use strict';
  const INK='#727c69';
  const lunchImage=new Image();
  lunchImage.onload=()=>window.dispatchEvent(new Event('day4-photo-ready'));
  lunchImage.src=new URL('assets/day4-lunch-photo-v1.png',document.currentScript?.src||location.href).href;
  window.dayFourPhotoStatus=()=>({loaded:lunchImage.complete&&lunchImage.naturalWidth>0,src:lunchImage.src,width:lunchImage.naturalWidth,height:lunchImage.naturalHeight});

  function brush(c){
    const path=(points,fill,stroke=INK,width=2)=>{
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      if(fill){c.closePath();c.fillStyle=fill;c.fill();}
      if(stroke){c.lineJoin='round';c.lineCap='round';c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}
    };
    const line=(points,color=INK,width=2)=>path(points,null,color,width);
    const box=(x,y,w,h,fill,stroke=INK,width=1.5)=>path([[x,y],[x+w,y+.5],[x+w-.5,y+h],[x+.5,y+h-.5]],fill,stroke,width);
    const oval=(x,y,rx,ry,fill,stroke=null,width=1.5)=>{
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
      if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
    };
    const text=(value,x,y,size=20,color=INK)=>{c.font=`${size}px "Malgun Gothic",sans-serif`;c.fillStyle=color;c.fillText(value,x,y);};
    const shadow=(x,y,rx,ry=rx*.18)=>{const g=c.createRadialGradient(x,y,0,x,y,rx);g.addColorStop(0,'#5664492c');g.addColorStop(1,'#56644900');oval(x,y,rx,ry,g);};
    return {path,line,box,oval,text,shadow};
  }
  function grain(c,seed=49139){
    for(let i=0;i<1350;i++){seed=seed*16807%2147483647;const x=seed%1280;seed=seed*16807%2147483647;const y=seed%720;c.fillStyle=i%3?'#fffae318':'#6777540b';c.fillRect(x,y,1+i%2,1);}
  }
  function wrap(c,value,x,y,width,size=20,leading=29){
    const {text}=brush(c);c.font=`${size}px "Malgun Gothic",sans-serif`;let row='',index=0;
    for(const word of String(value||'').split(' ')){const next=row?row+' '+word:word;if(row&&c.measureText(next).width>width){text(row,x,y+index*leading,size);row=word;index++;}else row=next;}
    if(row)text(row,x,y+index*leading,size);
  }
  function rice(c,x,y,scale=1,leftover=false){
    c.save();c.translate(x,y);c.scale(scale,scale);const {path,line,oval,shadow}=brush(c);
    shadow(0,49,98);path([[-77,-1],[77,-1],[54,66],[-48,66]],'#d6d6bc','#929c84');
    oval(0,0,79,33,'#e4e1c8','#98a18a');oval(0,0,67,25,'#babfaa');
    oval(leftover?-17:0,leftover?9:0,leftover?38:65,leftover?13:25,'#f4edd1');
    for(let i=0;i<(leftover?22:48);i++){const xx=(leftover?-46:-53)+(i*23)%(leftover?61:110),yy=(leftover?4:-17)+(i*13)%(leftover?15:36);line([[xx,yy],[xx+6,yy-1]],'#d4d5b7',1);}
    c.restore();
  }
  function cutlet(c,x,y,scale=1){
    c.save();c.translate(x,y);c.scale(scale,scale);const {path,line,oval}=brush(c);
    oval(0,6,226,139,'#e9e2c9','#9fa48c',2);oval(0,5,205,119,'#f3ead0','#d0cbb0',1);
    for(let i=0;i<25;i++){const xx=-146+(i*37)%126,yy=-81+(i*23)%76;line([[xx,yy],[xx+31,yy+7],[xx+18,yy+17]],i%3?'#c3c79d':'#a2b08a',3);}
    for(let i=0;i<6;i++){
      const xx=-119+i*44,yy=-7+(i%2)*6;
      path([[xx,yy-30],[xx+32,yy-40],[xx+49,yy-18],[xx+36,yy+74],[xx+5,yy+83],[xx-8,yy+63]],'#bd925a','#9e794b',1.7);
      path([[xx+7,yy+68],[xx+34,yy+61],[xx+34,yy+75],[xx+7,yy+83]],'#e4d0a8','#b4986b',1);
      for(let j=0;j<17;j++){const bx=xx+(j*13)%31,by=yy-24+(j*17)%88;oval(bx,by,2.8,1.8,j%3?'#d3ab6a':'#a47d49');}
      line([[xx+1,yy+10],[xx+29,yy+17],[xx+27,yy+39]],'#8a6447',8);
    }
    c.restore();
  }
  function fallbackPhoto(c){
    const {path,line,box,oval}=brush(c);box(0,0,600,400,'#abb29e',null);
    path([[-50,-40],[662,-40],[585,237],[434,433],[-50,440]],'#cbbb94','#8f9077',2);
    line([[585,237],[434,433]],'#8e8264',7);
    for(let i=0;i<9;i++)line([[-12,i*47],[580-i*12,i*47-38]],'#9b8b6635',1.3);
    cutlet(c,219,226,1.05);rice(c,459,65,.79,true);
    oval(97,12,66,29,'#dfd7b7','#aaa689');oval(97,11,50,19,'#8f9a70');
    oval(254,-5,54,30,'#e3d8b8','#aaa689');oval(253,0,39,14,'#ccb977');
  }
  window.drawLunchPhoto=(c,x,y,w,h)=>{
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#e5ddc7';c.fillRect(x,y,w,h);
    if(lunchImage.complete&&lunchImage.naturalWidth){
      const s=Math.min(w/lunchImage.naturalWidth,h/lunchImage.naturalHeight);
      c.drawImage(lunchImage,x+(w-lunchImage.naturalWidth*s)/2,y+(h-lunchImage.naturalHeight*s)/2,lunchImage.naturalWidth*s,lunchImage.naturalHeight*s);
    }else{
      const s=Math.min(w/600,h/400);c.translate(x+(w-600*s)/2,y+(h-400*s)/2);c.scale(s,s);fallbackPhoto(c);
    }
    c.restore();
  };
  function phone(c,node,{x=628,y=123,w=337,h=512,held=true}={}){
    const {path,line,box,oval,text,shadow}=brush(c);shadow(x+w*.5,y+h+5,w*.62);
    if(held){path([[x+w+32,720],[x+w+5,y+339],[x+w-17,y+309],[x+w-37,y+327],[x+w-35,y+398],[x+w+6,720]],'#cbbfa5','#949d87',2);}
    box(x-11,y-12,w+22,h+24,'#748374','#526a5d',2.5);box(x,y,w,h,'#f4efdf','#c3cab6');line([[x+w*.4,y-5],[x+w*.6,y-5]],'#d2d9c4',3);
    const view=node.photoView||'gallery',message=node.phoneMode==='message'||view==='attachment'||view==='sent';
    text(message?'친구':view==='camera'?'카메라':'사진',x+20,y+35,20,'#63765f');line([[x+15,y+53],[x+w-15,y+53]],'#c4ceba',1);
    if(view==='camera'||view==='gallery'){
      const pw=w-28,ph=pw*2/3,py=y+83;window.drawLunchPhoto(c,x+14,py,pw,ph);
      if(view==='camera'){
        for(const [xx,yy,dx,dy] of [[x+23,py+10,25,25],[x+w-23,py+10,-25,25],[x+23,py+ph-10,25,-25],[x+w-23,py+ph-10,-25,-25]])line([[xx,yy+dy],[xx,yy],[xx+dx,yy]],'#fff8dbbd',2);
        oval(x+w/2,y+h-43,28,28,'#f0ebd9','#9daf96',2);oval(x+w/2,y+h-43,21,21,'#d0d9c1','#a6b59a',1);
      }else{
        text('점심',x+19,py+ph+35,16,'#87927b');line([[x+w-36,y+25],[x+w-22,y+39]],'#85987c',2);line([[x+w-22,y+25],[x+w-36,y+39]],'#85987c',2);
      }
    }else{
      const attached=view==='attachment',pw=w-55,ph=pw*2/3,px=x+35,py=y+78;
      box(px-8,py-7,pw+16,ph+35,attached?'#fffbee':'#dbe3ca',attached?'#b9c5ac':null);
      window.drawLunchPhoto(c,px,py,pw,ph);text(attached?'첨부할 사진':'보낸 사진',px+3,py+ph+21,14,'#7b8d73');
      if(attached){
        box(x+17,y+h-73,w-34,49,'#f8f7ec','#b7c5aa');text('사진 보내기',x+93,y+h-41,19,'#687f61');
      }else if(node.messageDraft){
        const by=y+h-128;box(x+15,by,w-30,99,'#fffdf4','#b4c4a8');
        if(node.messageText)wrap(c,node.messageText,x+29,by+32,w-79,21,30);
        else line([[x+31,by+23],[x+31,by+50]],'#8d9f83',1.5);
        if(node.messageText==='보고 있어?'){
          path([[x+w-61,by+64],[x+w-51,by+54],[x+w-24,by+54],[x+w-24,by+75],[x+w-51,by+75],[x+w-61,by+64]],null,'#8e9f83',1.6);
          line([[x+w-46,by+59],[x+w-34,by+70]],'#8e9f83',1.4);line([[x+w-34,by+59],[x+w-46,by+70]],'#8e9f83',1.4);
        }else if(node.messageText){oval(x+w-36,y+h-46,12,12,'#b3c9a5');line([[x+w-36,y+h-39],[x+w-36,y+h-53]],'#718a67',1.5);line([[x+w-42,y+h-47],[x+w-36,y+h-53],[x+w-30,y+h-47]],'#718a67',1.5);}
      }else if(node.messageText){
        const by=py+ph+51;box(x+50,by,w-66,77,'#dce5cb',null);wrap(c,node.messageText,x+64,by+31,w-95,20,28);
      }
    }
    return {photo:[(x+w/2)/1280,(y+180)/720],shutter:[(x+w/2)/1280,(y+h-43)/720],close:[(x+w-29)/1280,(y+33)/720],send:[(x+w*.64)/1280,(y+h-47)/720]};
  }
  function foldedUmbrella(c,x,y,scale=1,lifted=false){
    c.save();c.translate(x,y);c.scale(scale,scale);const {path,line,oval}=brush(c);
    line([[0,-182],[0,151]],'#708373',5);path([[0,-168],[-27,-114],[-32,104],[-13,129],[20,127],[31,99],[24,-115]],'#97aaa0','#637f70',2);
    path([[0,-167],[-7,-95],[-10,125],[4,125],[4,-94]],'#b9c6b6',null);line([[17,-111],[18,100],[10,125]],'#698576',1.5);line([[-31,43],[30,42]],'#607969',7);
    c.beginPath();c.moveTo(0,149);c.lineTo(0,174);c.bezierCurveTo(0,197,32,198,34,173);c.lineWidth=9;c.strokeStyle='#75876b';c.stroke();
    if(lifted){line([[13,181],[47,139],[43,112],[24,147],[13,181]],'#6d826b',3);}
    else{line([[13,183],[65,215],[104,214],[106,199],[68,201],[13,183]],'#6d826b',3);}
    c.restore();
  }
  function officeReturn(c,node){
    const {path,line,box,oval,shadow,text}=brush(c);const v=node.visual;
    box(0,0,1280,720,'#d6dfd2',null);box(61,33,342,296,'#a9bcae');box(77,49,310,264,'#d3e1ce');line([[230,50],[230,313]],'#b6c8b0',5);
    path([[0,430],[1280,406],[1280,720],[0,720]],'#b5bea9',null);
    for(let i=0;i<5;i++)line([[0,482+i*67],[1280,456+i*67]],'#9aaa9144',1.2);
    path([[213,306],[809,304],[896,397],[142,404]],'#c4c7ad','#929e85',2);path([[152,404],[885,397],[885,423],[150,431]],'#9daa8d');
    line([[207,427],[198,644]],'#8e9c81',15);line([[785,423],[809,603]],'#8e9c81',15);
    box(433,143,317,165,'#7a8b7b');box(446,155,291,140,'#b4c4ab','#a0b49b');box(571,309,35,41,'#8d9d85');line([[540,352],[640,352]],'#8d9d85',10);
    box(887,209,223,216,'#8c9e89','#6f8570',3);path([[871,424],[1102,416],[1141,464],[850,479]],'#98a98e','#6c836e',3);
    line([[996,475],[996,597]],'#7c8f7a',16);line([[919,593],[1078,623]],'#7b8e76',12);line([[993,592],[915,641]],'#7b8e76',12);line([[993,592],[1051,574]],'#7b8e76',10);
    for(const [x,y] of [[914,645],[1080,625],[921,598],[1055,578]]){oval(x,y,18,12,'#6d8270','#566f60',2);line([[x-5,y-7],[x+9,y-6]],'#a4b49a',2);}
    const lifted=v==='umbrella-lifted',returned=v==='umbrella-returned',carried=v==='umbrella-return-start';
    const ux=returned?618:832,uy=lifted||carried?339:414;shadow(ux+20,635,101,19);foldedUmbrella(c,ux,uy,1.0,lifted||returned||carried);
    if(lifted||carried){path([[1005,720],[935,544],[900,494],[873,468],[855,474],[853,494],[886,526],[930,720]],'#cfc2a9','#95a187',2);}
    if(returned){line([[645,532],[665,497]],'#6d826b',3);}
    grain(c);
  }
  function lunch(c,node){
    const {path,line,box,oval,shadow}=brush(c);const v=node.visual;
    box(0,0,1280,720,'#d8d7bf',null);box(0,41,1280,271,'#bbc8ae',null);
    for(let i=0;i<7;i++)line([[0,63+i*37],[1280,58+i*37]],'#dae0c433',2);
    box(795,133,224,198,'#8da085','#7d9277');line([[815,149],[815,302]],'#bac7a44f',4);
    path([[51,291],[1103,280],[1280,720],[0,720]],'#ccb997','#999778',2);
    line([[1074,281],[1280,626]],'#b0a182',7);
    for(let i=0;i<6;i++)line([[10,348+i*61],[1165+i*21,335+i*63]],'#9f906c29',1.1);
    const leftover=v!=='pork-meal';cutlet(c,480,489,1.17);rice(c,875,379,.98,leftover);
    oval(315,341,66,24,'#e5dbb9','#a9a586');oval(315,340,49,16,'#9ba175');
    oval(673,334,62,23,'#e9dfbf','#a9a586');oval(673,335,49,16,'#d0bd7a');
    line([[833,660],[986,502]],'#8e876e',5);line([[850,668],[1000,514]],'#8e876e',5);
    // The colleague's visible place is still on the far side of the table.
    cutlet(c,1040,358,.49);rice(c,1163,379,.5,false);
    if(v==='pork-camera'||v==='pork-photo')phone(c,node,{x:542,y:108,w:391,h:522});
    grain(c);
  }
  function train(c,node){
    const {path,line,box,oval,text}=brush(c);box(0,0,1280,720,'#c2cfc0',null);
    box(81,46,1111,496,'#81998c','#6c897a',2);box(100,65,1073,458,'#a1b7a5',null);
    for(let i=0;i<10;i++)box(i*142-43,153+(i%4)*32,94,338,'#7f9b87',null);
    line([[401,68],[401,518]],'#d5dfc6',5);line([[800,68],[800,518]],'#d5dfc6',5);
    for(const x of [244,602,1014]){line([[x,0],[x,108]],'#738a75',7);path([[x-34,112],[x+34,112],[x+19,163],[x-19,163],[x-34,112]],null,'#d5dfc5',8);}
    box(0,536,1280,184,'#a5b69d',null);line([[0,539],[1280,539]],'#d8dfc7',5);
    const nextStation=node.location==='지하철 · 다음 역';
    box(147,207,398,107,'#677f6a','#55765f');text(nextStation?'한 정거장 지난 곳':'이번 정차 · 갈아탈 곳',168,245,22,'#eef0d9');text(nextStation?'다음 역':'환승역',169,285,27,'#eef0d9');
    line([[357,279],[495,279]],'#ccdcc2',3);line([[478,265],[495,279],[478,293]],'#ccdcc2',3);
    if(node.phoneMode==='lowered'){
      box(568,92,340,450,'#6d8975','#b8c7ad',6);box(589,109,298,431,'#d0d9c5',null);box(589,303,298,181,'#b0c1a7',null);
      path([[589,484],[887,484],[887,540],[589,540]],'#c0c7ad',null);line([[590,496],[887,496]],'#d5c899',11);
      line([[553,104],[553,529]],'#e0e5cf',6);line([[923,105],[923,529]],'#dbe3cb',6);
    }
    path([[378,720],[433,538],[540,505],[621,720]],'#9dab94','#839980',2);
    if(node.phoneMode==='photo'||node.photoView)phone(c,node,{x:648,y:172,w:324,h:468});
    grain(c);
  }
  function platform(c,node){
    const {path,line,box,oval,text}=brush(c);const returning=node.visual==='return-platform',recovered=node.visual==='recovered-platform';
    box(0,0,1280,720,'#cfd9c9',null);path([[0,0],[1280,0],[934,279],[308,279]],'#dce1cb',null);
    for(let i=0;i<6;i++)line([[i*247,0],[418+i*70,279]],'#b4c4ab',2);
    box(0,280,1280,257,'#a6b8a3',null);path([[0,536],[1280,536],[1280,720],[0,720]],'#b1bba3',null);
    for(let i=0;i<5;i++)line([[0,571+i*48],[1280,571+i*48]],'#8ca08a43',1.5);
    if(returning){
      box(0,291,1280,243,'#c9d3bf','#859b82',2);box(0,475,1280,22,'#849e85',null);
      for(let i=0;i<4;i++){
        box(33+i*333,314,133,129,'#9aaf9a','#7d977e',2);box(47+i*333,328,105,101,'#7e9b88',null);
        box(187+i*333,307,127,220,'#b5c5ae','#7c997f',2);line([[250+i*333,310],[250+i*333,524]],'#839c82',2);
        box(198+i*333,323,43,97,'#789987','#648372');box(260+i*333,323,43,97,'#789987','#648372');
      }
      path([[0,557],[1280,557],[1280,586],[0,586]],'#d4c99c',null);for(let i=0;i<39;i++)oval(11+i*34,572,3,3,'#ada579');
    }else{
      for(let i=0;i<5;i++){box(98+i*236,305,207,206,'#6f8a78','#57765f',2);box(111+i*236,319,179,176,recovered?'#a2b59d':'#98ad99',null);line([[199+i*236,320],[199+i*236,494]],'#718c74',3);}
      path([[0,565],[1280,565],[1280,596],[0,596]],'#d4c99c',null);
      for(let i=0;i<39;i++)oval(11+i*34,580,3,3,'#ada579');
    }
    box(155,125,670,147,'#5f7c68','#52715a',2);
    text(returning?'돌아가는 방향':recovered?'환승 통로': '반대 방향',252,187,31,'#f0efdb');
    line([[210,177],[182,198],[209,218]],'#e2e9cf',4);line([[186,198],[230,198]],'#e2e9cf',4);
    text(returning?'한 정거장 돌아가기':recovered?'출구 쪽으로':'한 정거장을 지나왔다',253,234,21,'#cadbbf');
    grain(c);
  }
  function ownSnack(c,state){
    const rich=state.facts?.snackFlavor==='rich',dark=rich?'#8e6854':'#748968',fill=rich?'#b78e74':'#a4b392',light=rich?'#d9b49a':'#d1dab8';
    c.save();c.translate(460,483);c.rotate(-.17);c.scale(.73,.73);const {path,line,box,oval,text,shadow}=brush(c);shadow(0,82,83,18);
    path([[-55,-78],[53,-80],[61,-45],[57,79],[-55,82],[-62,-39]],fill,dark,1.8);box(-56,-78,113,15,light,dark,1);box(-55,67,112,14,light,dark,1);
    for(let i=0;i<13;i++){line([[-49+i*8,-77],[-48+i*8,-66]],dark+'66',.8);line([[-48+i*8,70],[-48+i*8,78]],dark+'55',.8);}
    for(let y=-45;y<54;y+=25){if(rich)line([[-52,y],[-37,y+10],[-22,y]],light+'b0',1.6);else oval(-39,y,5,8,light+'bd');}
    box(-38,-29,79,69,'#f1e7cd',null);text(rich?'진한 맛':'담백한 맛',-32,-6,15,dark);for(let i=0;i<3;i++)oval(-17+i*19,20+i%2*3,11,7,'#d2bb83','#b8a16d',1);
    c.restore();
  }
  function home(c,node,state){
    const {path,line,box,oval}=brush(c);box(0,0,1280,720,'#ded7be',null);box(79,40,287,309,'#a6ab8f');box(96,57,250,274,'#a4b29a');
    line([[220,58],[220,330]],'#ddd9bc',9);line([[99,195],[341,195]],'#ddd9bc',9);box(860,0,247,321,'#c9c8ad');box(885,52,197,208,'#dedfc3');
    path([[0,443],[1280,405],[1280,720],[0,720]],'#b8b498',null);path([[346,365],[1043,353],[1193,629],[220,650]],'#d3c6a3','#a7a282',2);line([[220,657],[1190,636]],'#aba586',8);
    path([[879,88],[992,88],[1040,198],[829,198]],'#e8dfbd','#a5a387');line([[936,197],[936,369]],'#a09e7f',8);oval(936,376,62,13,'#b9b392');
    path([[113,562],[220,552],[240,649],[104,653]],'#8c9c82');path([[136,566],[140,538],[191,535],[206,563]],null,'#7c8c73',5);
    if(node.snackVisible==='own-table')ownSnack(c,state);
    if(node.phoneMode||node.photoView)phone(c,node,{x:625,y:134,w:351,h:506,held:false});
    else{path([[720,434],[804,439],[855,519],[766,511]],'#748573','#617b63',2);path([[733,443],[798,447],[840,506],[772,500]],'#586f60',null);}
    grain(c);
  }
  function drySleeveMark(c,x,y,scale=1){
    c.save();c.translate(x,y);c.scale(scale,scale);c.beginPath();
    c.moveTo(-31,3);c.bezierCurveTo(-31,-11,-16,-16,-7,-10);c.bezierCurveTo(2,-21,19,-11,19,-3);
    c.bezierCurveTo(35,-7,41,7,30,16);c.bezierCurveTo(18,23,12,12,3,17);c.bezierCurveTo(-10,24,-21,12,-31,3);
    c.fillStyle='#b7b7a149';c.fill();c.strokeStyle='#d0cbb16b';c.lineWidth=3;c.stroke();c.restore();
  }
  window.drawDayFourScene=(c,node,state)=>{
    if(!node||node.dayIndex!==4)return false;
    const umbrellaScene=node.scene==='office'&&node.visual?.startsWith('umbrella-');
    if(!umbrellaScene&&!['officeLunch','trainPhoto','platform','day4home'].includes(node.scene))return false;
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();
    if(umbrellaScene)officeReturn(c,node);
    else if(node.scene==='officeLunch')lunch(c,node);
    else if(node.scene==='trainPhoto')train(c,node);
    else if(node.scene==='platform')platform(c,node);
    else home(c,node,state);
    c.restore();return true;
  };
  window.drawDayFourProps=(c,node,state)=>{
    if(!node||node.dayIndex!==4)return false;
    c.save();const {path,line,box,oval}=brush(c);const v=node.visual;
    if(v==='show-photo')phone(c,node,{x:672,y:216,w:271,h:406});
    if(v==='phone-lowered'){
      path([[792,672],[848,642],[920,669],[946,720],[803,720]],'#788875','#627b66',2);path([[806,677],[847,654],[907,678],[930,720],[817,720]],'#bac9aa',null);
    }
    if(v==='day4-talk'||v==='phone-lowered'){
      path([[388,720],[432,649],[479,631],[522,651],[552,720]],'#8b9d87','#718b75',2);
      drySleeveMark(c,471,667,.9);
      if(v==='day4-talk'){path([[782,645],[846,626],[910,674],[923,720],[810,720]],'#778774','#607962',2);path([[798,654],[844,639],[896,679],[909,710],[820,708]],'#b5c5aa',null);}
    }
    if(v==='sleeve-mark'){
      path([[388,720],[420,609],[472,559],[525,570],[615,720]],'#8b9d87','#718b75',2);
      path([[466,581],[500,570],[546,616],[533,640],[501,628],[471,611]],'#a6b19a','#839882',1.5);
      drySleeveMark(c,479,619,1.05);
      path([[829,720],[768,626],[670,587],[624,584],[592,602],[610,622],[664,617],[727,651],[758,720]],'#cec1a7','#97a088',2);
    }
    if(node.snackVisible==='own-table'&&node.scene!=='day4home')ownSnack(c,state);
    // A glance toward the living room does not reveal the state of yesterday's snack.
    if(v==='glance-table'&&typeof window.drawHallway==='function')window.drawHallway(c,{seated:true,look:'hall'});
    c.restore();return true;
  };
})();
