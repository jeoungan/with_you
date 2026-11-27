/* Day five: work, two brief vibrations, and an ordinary late meal.
   Canvas art mirrors visible state; it does not change story facts or send messages. */
(() => {
  'use strict';
  const INK='#73816c';
  function brush(c){
    const path=(p,fill,stroke=INK,width=2)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.lineJoin='round';c.lineCap='round';c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}};
    const line=(p,color=INK,width=2)=>path(p,null,color,width);
    const box=(x,y,w,h,fill,stroke=INK,width=1.5)=>path([[x,y],[x+w,y+.7],[x+w-.5,y+h],[x+.5,y+h-.5]],fill,stroke,width);
    const oval=(x,y,rx,ry,fill,stroke=null,width=1.5)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}};
    const text=(v,x,y,size=20,color=INK)=>{c.font=`${size}px "Malgun Gothic",sans-serif`;c.fillStyle=color;c.fillText(String(v),x,y);};
    const shadow=(x,y,rx,ry=rx*.18)=>{const g=c.createRadialGradient(x,y,0,x,y,rx);g.addColorStop(0,'#495c402e');g.addColorStop(1,'#495c4000');oval(x,y,rx,ry,g);};
    return {path,line,box,oval,text,shadow};
  }
  function paper(c){let seed=57137;for(let i=0;i<1300;i++){seed=seed*16807%2147483647;const x=seed%1280;seed=seed*16807%2147483647;c.fillStyle=i%3?'#fff9df17':'#62734f0a';c.fillRect(x,seed%720,1+i%2,1);}}
  function wrap(c,value,x,y,width,size=20,leading=30){const {text}=brush(c);c.font=`${size}px "Malgun Gothic",sans-serif`;let row='',index=0;for(const word of String(value||'').split(' ')){const next=row?row+' '+word:word;if(row&&c.measureText(next).width>width){text(row,x,y+index*leading,size);row=word;index++;}else row=next;}if(row)text(row,x,y+index*leading,size);}
  const isLate=(node,state)=>node.lightLevel==='night'||state.facts?.workDay5==='later';
  function bag(c,x,y,s=1){
    c.save();c.translate(x,y);c.scale(s,s);const {path,line,shadow}=brush(c);shadow(68,127,104,23);
    path([[0,20],[136,14],[157,127],[-8,129]],'#8a9a7f','#637b61',2);path([[27,24],[31,-13],[96,-15],[113,22]],null,'#6d8168',5);
    line([[10,53],[139,47]],'#c5cfb1',2.3);path([[153,48],[206,108],[183,145],[166,129]],null,'#7d8e73',6);c.restore();
  }
  function bell(c,x,y,off=false,scale=1){
    c.save();c.translate(x,y);c.scale(scale,scale);const {path,line,oval}=brush(c);
    path([[-13,8],[-10,2],[-10,-9],[-4,-17],[4,-17],[10,-9],[10,2],[13,8],[-13,8]],null,'#7b9275',2.4);oval(0,13,3,2,'#7b9275');
    if(off)line([[-20,-21],[19,20]],'#7b9275',3);c.restore();
  }
  function handheld(c,node,state,{x=688,y=174,w=313,h=442}={}){
    const {path,line,box,oval,text,shadow}=brush(c);shadow(x+w/2,y+h,w*.6);
    path([[x+w+33,720],[x+w+5,y+311],[x+w-11,y+280],[x+w-31,y+297],[x+w-29,y+353],[x+w+6,720]],'#cbbfa4','#98a58c',1.6);
    box(x-10,y-10,w+20,h+20,'#768675','#536e5c',2);box(x,y,w,h,'#f4efdf','#b8c6aa');line([[x+w*.4,y-4],[x+w*.6,y-4]],'#d6deca',3);
    const settings=['notification-settings','notifications-off'].includes(node.visual),call=node.phoneMode==='call';
    const target=settings?'알림 설정':node.phoneTarget||(node.phoneMode?'친구':'휴대폰');text(target,x+19,y+35,target.length>6?18:21);line([[x+15,y+54],[x+w-15,y+54]],'#c7d0bb',1);
    if(settings){
      bell(c,x+w/2,y+111,!!node.notificationsOff,1.9);text('진동',x+24,y+209,23);text(node.notificationsOff?'꺼짐':'켜짐',x+25,y+241,17,'#84977b');
      const sx=x+w-89,sy=y+191,toggle=node.notificationsOff?'#cbd2bd':'#9bb38c';box(sx+16,sy,32,33,toggle,null);oval(sx+16,sy+16.5,16,16.5,toggle);oval(sx+48,sy+16.5,16,16.5,toggle);oval(sx+(node.notificationsOff?17:47),sy+16,12,12,'#f3efdc');
      wrap(c,node.notificationsOff?'이 휴대폰의 진동을 껐다.':'휴대폰의 진동 알림',x+24,y+311,w-48,18,28);
    }else if(call){
      oval(x+w/2,y+151,42,42,'#e0e5cc');path([[x+w/2-20,y+137],[x+w/2-8,y+129],[x+w/2+2,y+144],[x+w/2-5,y+151],[x+w/2+7,y+164],[x+w/2+17,y+158],[x+w/2+28,y+170],[x+w/2+17,y+182],[x+w/2+3,y+178],[x+w/2-18,y+155],[x+w/2-20,y+137]],'#7e9574',null);
      wrap(c,node.visual==='parent-reply'?'잠깐 들러도 된다는 답을 받았다.':'늦게 도착할 것 같다고 연락한다.',x+28,y+251,w-56,21,31);
    }else if(node.visual==='work-notice'){
      box(x+19,y+87,w-38,115,'#dde5ce',null);wrap(c,node.noticeText||'업무 파일을 받았다는 메시지',x+32,y+120,w-64,20,31);
    }else if(!node.phoneMode){
      box(x+28,y+101,w-56,143,'#e5ead2',null);line([[x+52,y+161],[x+w-52,y+161]],'#c5d0b5',3);bell(c,x+w/2,y+306,!!node.notificationsOff,1.3);
    }else{
      const draft=!!node.messageDraft,top=draft?y+h-142:y+88;box(x+(draft?15:36),top,w-(draft?30:53),113,draft?'#fffdf4':'#dce5cd',draft?'#b9c8ae':null);
      if(node.messageText)wrap(c,node.messageText,x+(draft?29:49),top+34,w-(draft?68:84),21,32);
      else if(draft)line([[x+30,top+25],[x+30,top+51]],'#8da27f',1.6);
      if(draft&&node.messageText==='아까'){
        const bx=x+w-48,by=top+78;path([[bx-15,by],[bx-5,by-11],[bx+17,by-11],[bx+17,by+11],[bx-5,by+11],[bx-15,by]],null,'#879e7d',1.7);line([[bx,by-5],[bx+10,by+5]],'#879e7d',1.5);line([[bx+10,by-5],[bx,by+5]],'#879e7d',1.5);
      }else if(draft&&node.messageText){oval(x+w-34,y+h-43,12,12,'#b4cba6');line([[x+w-34,y+h-37],[x+w-34,y+h-49]],'#778f6c',1.7);}
    }
  }
  function floorPhone(c,node,state,time=0){
    const {path,line,box,oval}=brush(c);const buzzing=node.soundCue==='buzz',age=Number(state.effectAge??10000);
    const shift=buzzing&&!state.settings?.motion&&age<700?Math.sin(time*.071)*1.5:0;
    c.save();c.translate(shift,0);
    path([[623,511],[708,510],[770,592],[677,597]],'#6f8270','#536d59',2);path([[635,519],[703,518],[755,581],[681,585]],'#d4dfc3','#a7bd9c',1);
    line([[650,537],[712,539]],'#92a884',2.5);line([[658,549],[722,552]],'#b2c4a4',2);
    if(buzzing){
      for(const side of [-1,1])for(let i=0;i<2;i++){
        const x=side<0?610-i*12:770+i*12,y=side<0?534:555;
        line([[x,y-16],[x+side*7,y-4],[x+side*8,y+9],[x+side*2,y+21]],'#718e70',2.2);
      }
      bell(c,817,505,false,.88);
    }
    c.restore();
  }
  function flatPhone(c,faceDown=false){
    const {path,line,oval,shadow}=brush(c);shadow(927,595,111,18);
    path([[838,497],[918,488],[1009,579],[917,594]],'#71846f','#56705b',2);
    if(faceDown){path([[852,502],[914,497],[993,574],[921,584]],'#8d9f84',null);oval(875,509,6,5,'#536e5d','#bccbac',1.4);}
    else{path([[851,503],[914,497],[993,574],[921,584]],'#c2d1b1',null);line([[869,521],[926,521]],'#829c75',2);line([[881,534],[940,535]],'#9eb48f',2);}
  }
  function workOffice(c,node,state){
    const {path,line,box,oval,text}=brush(c),v=node.visual;box(0,0,1280,720,'#d6ded1',null);
    box(61,28,310,263,'#a9bca9');box(77,44,278,231,'#d4deca',null);line([[215,45],[215,276]],'#b0c1a8',5);
    for(let i=0;i<5;i++)box(94+i*53,166-(i%3)*31,34,107+(i%3)*31,'#b8c9ad',null);
    path([[0,403],[1280,391],[1280,720],[0,720]],'#bdbea3',null);box(960,209,211,282,'#8fa287','#70896f',2);
    box(479,87,367,200,'#7c8f7a','#678264',2);box(493,100,339,173,'#bacab0');line([[639,291],[639,352]],'#8da082',15);line([[584,355],[704,355]],'#8da082',10);
    path([[136,355],[1021,349],[1190,660],[68,679]],'#c9c2a2','#969e82',2);line([[68,685],[1192,669]],'#a49d7d',7);
    if(v==='work-request')bag(c,993,526,1.0);else bag(c,108,534,.78);
    if(['work-compare','work-sent','bag-down'].includes(v)||node.scene==='work'){
      for(let d=0;d<2;d++){
        const x=246+d*417,y=197;box(x+5,y+9,333,375,'#a4ae8f43',null);box(x,y,332,369,'#f3eedb','#b0b69a',1.5);
        text(d?'확인할 문서':'기준 문서',x+27,y+44,24);line([[x+24,y+64],[x+305,y+64]],'#b9c5a7',1.3);
        for(let r=0;r<3;r++){
          const ry=y+98+r*76,selected=state.work?.selected===['a','b','c'][r];
          if(selected)box(x+18,ry-23,296,60,'#dce5c7','#7f9c73',2);
          text(['A','B','C'][r],x+32,ry+13,19,'#7a8f6e');
          line([[x+71,ry-1],[x+273,ry-1]],'#aab997',4);line([[x+72,ry+15],[x+241,ry+15]],'#c0caae',2);
          if(d&&r===1&&(state.work?.corrected||node.workFileSent))line([[x+270,ry+11],[x+279,ry+21],[x+298,ry-2]],'#65835f',3);
        }
      }
      if(v==='work-sent'){box(556,600,205,53,'#dce6c9','#98ae8a');text('수정한 파일',588,633,21);}
    }else{
      box(394,446,426,100,'#dce0c4','#afbda0');for(let i=0;i<12;i++)for(let j=0;j<3;j++)box(408+i*33,460+j*22,25,14,'#ecebd4','#bdc7ab',1);
      box(653,121,139,111,'#d1dcc0');line([[681,153],[764,153]],'#a8bc97',4);line([[681,174],[748,174]],'#bac9aa',3);
    }
    if(node.phoneMode)handheld(c,node,state);
    paper(c);
  }
  function street(c,node,state){
    const {path,line,box,oval,text}=brush(c),late=isLate(node,state),stop=node.scene==='stop';
    box(0,0,1280,720,late?'#8d9e91':'#c6d0b9',null);box(0,0,1280,242,late?'#738b80':'#d8d6ba',null);
    for(let i=0;i<8;i++){const x=i*183-82;box(x,91+i%3*22,145,401,late?'#829785':'#a8b99f','#839a7f',1.6);for(let j=0;j<3;j++)for(let k=0;k<4;k++)box(x+18+j*39,126+i%3*22+k*70,23,36,late&&((j+k+i)%3===0)?'#d1c89a':late?'#98aa91':'#cdd5b8','#81997b',1);}
    path([[0,523],[593,398],[833,398],[1280,548],[1280,720],[0,720]],late?'#969e87':'#b9bca0',null);path([[466,720],[659,428],[770,428],[1035,720]],late?'#b4b498':'#d0cbae','#929e83',2);
    if(stop){
      line([[348,90],[348,559]],'#68866e',12);box(267,94,161,231,late?'#c1cbb0':'#d9dfc5');text('버스',311,139,26);line([[289,165],[408,165]],'#9bab8c',2);for(let i=0;i<4;i++)line([[287,190+i*29],[404,190+i*29]],'#8fa481',6);
      box(173,551,369,28,'#829d7c');line([[208,580],[208,631]],'#7c9475',8);line([[498,580],[498,631]],'#7c9475',8);
      path([[171,63],[563,60],[634,82],[121,88]],'#93aa89','#7a9575',2);line([[150,89],[150,591]],'#819e7a',8);line([[600,84],[600,590]],'#819e7a',8);
      if(late){const g=c.createRadialGradient(368,194,0,368,194,293);g.addColorStop(0,'#f5ebbb36');g.addColorStop(1,'#f5ebbb00');box(71,85,607,577,g,null);line([[242,89],[498,89]],'#e4ddae',5);}
      if(node.visual==='stop-early'||node.visual==='stop-wait'){
        path([[884,350],[1267,338],[1302,619],[882,642]],'#a8b99c','#738c71',2);box(907,372,346,116,late?'#82987e':'#bdcbb1','#799477',2);
        box(1000,502,134,120,'#819d80','#647f65',2);line([[1067,505],[1067,620]],'#bfd0b2',3);line([[897,499],[1255,488]],'#ccd3b7',5);
        oval(954,635,30,32,'#607860','#4b6755',2);oval(1238,622,30,32,'#607860','#4b6755',2);box(896,548,39,18,'#dfd7a9',null);
      }
    }
    if(node.phoneMode)handheld(c,node,state);paper(c);
  }
  function bus(c,node,state){
    const {path,line,box,oval,text}=brush(c),late=isLate(node,state),closed=!!node.eyesClosed||node.visual==='bus-eyes-closed';
    box(0,0,1280,720,'#b0c1ad',null);box(0,25,1049,429,'#6f8e7c');box(21,43,1004,389,late?'#6c877c':'#aebfa4',null);
    for(let i=0;i<10;i++){box(i*128-37,138+i%3*22,80,280,late?'#7c9682':'#91ad91',null);for(let j=0;j<4;j++)box(i*128-21,164+i%3*22+j*57,19,24,late&&i%2?'#c5c696':'#abc19c',null);}
    box(451,23,27,432,'#79947b');box(1027,0,34,580,'#789176');line([[0,452],[1060,452]],'#d8dec4',7);
    path([[0,466],[1058,466],[1280,627],[1280,720],[0,720]],'#94ab8e',null);path([[801,526],[1053,515],[1205,720],[775,720]],'#718e77','#5e8067',3);
    path([[383,720],[428,580],[543,567],[615,720]],'#8da185','#708e75',2);path([[638,720],[671,576],[777,575],[831,720]],'#8da185','#708e75',2);bag(c,870,474,.75);
    if(node.visual==='bus-announcement'||node.visual==='bus-eyes-open'){box(81,82,338,70,'#557b66','#557360');text('정류장 안내',112,127,23,'#e5ecd3');line([[346,106],[357,118],[346,132]],'#cfdfc0',3);}
    if(closed){
      box(0,0,1280,720,'#384f46ec',null);const g=c.createRadialGradient(632,390,10,632,390,711);g.addColorStop(0,'#60715d2e');g.addColorStop(1,'#263d3500');box(0,0,1280,720,g,null);
      line([[315,350],[491,363],[671,367],[892,352]],'#9aac9020',2);
    }
    paper(c);
  }
  function mealBox(c,x,y,s=1,open=false,chopsticks=false,hot=false){
    c.save();c.translate(x,y);c.scale(s,s);const {path,line,box,oval,shadow}=brush(c);shadow(0,79,215,37);
    path([[-170,-56],[168,-54],[145,85],[-148,87]],'#aaa995','#87977e',2);oval(0,-56,171,67,'#dddcc2','#97a489',2);
    if(!open){
      oval(0,-59,161,58,'#e4e1ca','#b3bba0',1);path([[-38,-115],[39,-115],[38,-8],[-39,-6]],'#a7b896','#899e7f',1.4);line([[-20,-92],[21,-92]],'#d7dfbd',3);line([[-20,-74],[19,-74]],'#d7dfbd',3);
    }else{
      oval(0,-57,157,53,'#bcaf87','#929c7e',1.3);oval(-30,-53,98,37,'#e8dfbc');
      for(let i=0;i<40;i++){const xx=-113+i*31%161,yy=-77+i*13%44;line([[xx,yy],[xx+8,yy-2]],'#c9cba6',1.2);}
      for(let i=0;i<12;i++){const xx=27+(i*23)%103,yy=-83+(i*17)%56;path([[xx,yy],[xx+20,yy-3],[xx+22,yy+12],[xx+2,yy+14]],i%3?'#ab9770':'#91a37c','#9aa27e',.8);}
      path([[-165,-81],[-194,-150],[-66,-193],[20,-153],[-25,-105]],'#d7dccc','#9dac95',1.7);line([[-173,-102],[-165,-143],[-62,-177]],'#edf0d761',3);
      if(hot)for(let i=0;i<3;i++){c.beginPath();c.moveTo(-68+i*64,-106);c.bezierCurveTo(-95+i*64,-132,-37+i*64,-150,-58+i*64,-184);c.strokeStyle='#f6f0d886';c.lineWidth=3;c.stroke();}
    }
    if(chopsticks){line([[201,57],[243,-130]],'#b19a70',5);line([[216,61],[257,-127]],'#c5b186',5);if(!open)path([[195,56],[216,60],[234,-19],[214,-24]],'#ece3c8','#b9b79a',1);}
    c.restore();
  }
  function store(c,node,state){
    const {path,line,box,oval,text}=brush(c),counter=node.visual==='chopsticks-counter',bought=node.visual==='food-bought';
    box(0,0,1280,720,'#d1dac6',null);box(72,48,280,366,'#718e77','#607e66',2);box(88,62,248,334,'#a7bea5',null);
    for(let i=0;i<5;i++)line([[98+i*47,67],[98+i*47,391]],'#d5e1c94f',2);
    box(410,63,777,340,'#becab0','#93a58a',2);for(let shelf=0;shelf<2;shelf++){for(let i=0;i<7;i++){box(433+i*103,95+shelf*143,78,82,i%3?'#d4d8ba':'#b8c8a4','#a4b494',1);line([[446+i*103,118+shelf*143],[491+i*103,118+shelf*143]],'#eef0d06b',3);}box(423,184+shelf*143,751,15,'#96ab88',null);}
    path([[0,456],[1280,444],[1280,720],[0,720]],'#b0b99d',null);
    if(counter||bought){
      path([[182,394],[1117,384],[1280,720],[26,720]],'#cfc3a1','#929b7e',2);box(749,324,226,228,'#aabd96','#829c76',2);box(766,344,193,98,'#d9dfc0');
      if(counter){for(let i=0;i<8;i++){line([[777+i*21,478],[787+i*21,349]],'#c4b180',8);line([[778+i*21,474],[785+i*21,382]],'#ede8d0',5);}text('젓가락',809,530,24,'#718769');}
      else{box(752,444,218,108,'#b2c2a0',null);line([[793,479],[928,479]],'#9db18d',4);}
      mealBox(c,483,576,.76,false,false,false);
    }else{path([[189,380],[1045,369],[1154,619],[93,638]],'#e0dfc4','#a0b191',2);mealBox(c,622,502,1.13,false,!!node.chopsticks,false);}
    paper(c);
  }
  function lateMeal(c,node,state){
    const {path,line,box,oval}=brush(c);box(0,0,1280,720,'#c3cbb6',null);box(63,27,1154,343,'#6e8b78','#5f7f69',2);box(79,43,1122,309,'#7e9984',null);
    for(let i=0;i<9;i++){const x=i*145-14;box(x,126+i%3*33,100,220,'#698870',null);for(let j=0;j<3;j++)box(x+19+j*29,160+i%3*33,18,30,i%3?'#aab696':'#d1c89c',null);}
    line([[453,42],[453,354]],'#a0b18f',7);line([[864,42],[864,354]],'#a0b18f',7);line([[64,359],[1216,359]],'#d6dbc0',8);
    path([[88,392],[1166,379],[1280,720],[0,720]],'#cec2a0','#9d9e80',2);line([[0,712],[1280,699]],'#b0a380',6);
    const open=!!node.foodOpen,hot=open;mealBox(c,459,533,1.12,open,!!node.chopsticks,hot);
    if(node.phonePosition==='face-down'||node.visual==='phone-facedown'||node.visual==='hot-food')flatPhone(c,true);
    else if(node.phoneMode==='message')handheld(c,node,state,{x:741,y:143,w:299,h:435});
    else if(node.phonePosition==='table')flatPhone(c,false);
    paper(c);
  }
  function home(c,node,state){
    const {path,line,box,oval}=brush(c);box(0,0,1280,720,'#b9bea7',null);box(79,40,287,309,'#8d9f86');box(96,57,250,274,'#677e6e',null);
    line([[220,58],[220,330]],'#c2c7aa',8);line([[99,195],[341,195]],'#c2c7aa',8);path([[0,443],[1280,405],[1280,720],[0,720]],'#9ea78e',null);
    path([[346,365],[1043,353],[1193,629],[220,650]],'#bbb191','#929a7c',2);line([[220,657],[1190,636]],'#989473',7);
    path([[879,88],[992,88],[1040,198],[829,198]],'#dcd3ae','#929b79',2);line([[936,197],[936,369]],'#8d9777',7);oval(936,376,62,13,'#a39e7f');
    bag(c,122,538,.78);
    if(node.snackVisible==='own-table'&&typeof window.drawDayFourProps==='function')window.drawDayFourProps(c,{dayIndex:4,scene:'home',snackVisible:'own-table'},state);
    paper(c);
  }
  window.drawDayFiveScene=(c,node,state)=>{
    if(!node||node.dayIndex!==5||!['office','work','street','stop','lateBus','lateStore','lateMeal','home'].includes(node.scene))return false;
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();
    if(node.scene==='office'||node.scene==='work')workOffice(c,node,state);
    else if(node.scene==='street'||node.scene==='stop')street(c,node,state);
    else if(node.scene==='lateBus')bus(c,node,state);
    else if(node.scene==='lateStore')store(c,node,state);
    else if(node.scene==='lateMeal')lateMeal(c,node,state);
    else home(c,node,state);
    c.restore();return true;
  };
  window.drawDayFiveProps=(c,node,state,time=0)=>{
    if(!node||node.dayIndex!==5||!['hall','hallLow'].includes(node.scene))return false;
    c.save();const {path,line,box,oval}=brush(c),v=node.visual;
    if(v==='look-door'&&typeof window.drawHallway==='function')window.drawHallway(c,{seated:true,look:'door'});
    if(v==='sleeve-zipper'){
      path([[530,720],[456,487],[438,428],[411,408],[391,417],[409,450],[449,720]],'#96a58d','#778f77',2);
      path([[392,414],[416,402],[440,415],[444,433],[417,434]],'#b7bda2','#7f957b',1.7);line([[413,409],[425,393],[432,402],[424,415]],'#c5ceb6',3);
    }
    if(v==='phone-in-hand'){
      path([[629,720],[614,648],[579,620],[550,631],[552,656],[587,674],[587,720]],'#cbbfa5','#98a28b',1.8);
    }
    if(node.phonePosition==='floor')floorPhone(c,node,state,time);
    if(node.phonePosition==='hand')handheld(c,node,state,{x:672,y:211,w:297,h:413});
    if(node.scene==='hallLow'&&(node.phonePosition==='bag'||v==='phone-in-bag')){
      line([[305,381],[479,377]],'#d4dabb',2.8);line([[457,379],[456,397],[464,397],[466,379]],'#aabda0',2);
    }
    c.restore();return true;
  };
})();
