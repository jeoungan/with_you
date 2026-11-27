/* Day two: same painted world, with food and devices bound to authored scene state. */
(() => {
  'use strict';
  const previous=window.drawScene;
  const P=window.PaintedScene, {c,fill,round,stroke,text,ellipse,shadow}=P;
  const names=['office-noon','restaurant','soldout','kitchen','kitchen-open','sides','sides-eaten','rice','rice-empty','stew','menu-foods'];
  const images=new Map(),failed=new Set();
  let last={asset:null,ready:false,props:[]};
  for(const name of names){
    const image=new Image();images.set(name,image);
    image.onload=()=>window.dispatchEvent(new Event('artready'));
    image.onerror=()=>{failed.add(name);window.dispatchEvent(new Event('artready'));};
    image.src=`assets/art-v017/${name}.webp`;
  }
  const imageFor=name=>images.get(name)||P.images.get(name);
  const decoded=name=>{const image=imageFor(name);return !!(image?.complete&&image.naturalWidth);};
  const prop=name=>last.props.push(name);
  function sprite(name,x,y,w,h){c.drawImage(imageFor(name),x,y,w,h);}
  function tablePhone(){
    c.save();c.translate(1037,585);c.rotate(-.12);shadow(0,19,67,14);
    if(!window.CommonProps?.flat(-56,-26,112,59,{dark:true})){
      round(-56,-26,112,59,10,'#29373d','#8a959080');round(-49,-22,98,47,7,'#50616a');
    }stroke([[-24,18],[23,18]],'#a1aaa0',2);
    c.restore();prop('phone-table');
  }
  function rows(value,width,size){
    c.font=`${size}px "Malgun Gothic",sans-serif`;
    const lines=[];let row='';
    for(const ch of value){if(c.measureText(row+ch).width>width){lines.push(row);row='';}row+=ch;}
    if(row)lines.push(row);return lines;
  }
  function phone(node){
    const x=865,y=231,w=272,h=441,draft=!!node.messageDraft,delivery=node.phoneMode==='delivery';
    c.save();
    // The sleeve and hand follow the common first-person framing. Screen contents stay live.
    if(!window.CommonProps?.frame(x,y,w,h,{held:true,side:'left'})){
    c.fillStyle='#bba18a';c.beginPath();c.moveTo(x-20,720);c.lineTo(x-31,574);c.quadraticCurveTo(x-34,546,x-16,552);c.lineTo(x+7,624);c.lineTo(x+w-10,654);c.lineTo(x+w+37,720);c.fill();
    fill('#51616a',x-22,700,w+54,20);shadow(x+w/2,y+h,w*.57,20);
    round(x-9,y-12,w+18,h+25,25,'#2d383e','#929d9180');round(x,y,w,h,18,'#f0eade');
    round(x+w/2-24,y+9,48,5,3,'#4f5e61');
    }
    text(delivery?'배달 메뉴':'친구',x+22,y+58,20,'#445758');stroke([[x+18,y+76],[x+w-18,y+76]],'#d4c9b7',1);
    if(delivery){
      const labels=['따뜻한 한 끼','면 요리','집 근처 메뉴'];
      for(let i=0;i<3;i++){
        round(x+18,y+94+i*95,w-36,81,9,'#faf6eb','#ded4c2');
        const img=imageFor('menu-foods'),half=img.naturalWidth/2;
        c.drawImage(img,i%2*half,0,half,img.naturalHeight,x+21,y+98+i*95,80,71);
        text(labels[i],x+111,y+128+i*95,16,'#526560');
        stroke([[x+111,y+146+i*95],[x+w-37,y+146+i*95]],'#c6c9b6',2);
      }
      prop('phone-delivery');
    }else{
      const lines=rows(node.messageText,w-58,21),top=draft?188:112;
      round(x+17,y+top-29,w-34,lines.length*32+29,12,draft?'#fcf8ef':'#dbe2d7',draft?'#b8bba7':null);
      lines.forEach((line,i)=>text(line,x+29,y+top+i*32,21,'#374e52'));
      if(draft){round(x+w-100,y+h-68,81,40,12,'#657c79');text('보내기 ↑',x+w-88,y+h-42,16,'#fff8e5');}
      prop(draft?'phone-draft':'phone-sent');
    }
    stroke([[x+w/2-29,y+h-12],[x+w/2+29,y+h-12]],'#7c8580',3);c.restore();
  }
  function menu(node,{compact=false}={}){
    c.save();if(compact){c.translate(825,383);c.scale(.36,.36);}else fill('#1e2c3130',0,0,1280,720);
    const x=compact?0:260,y=compact?0:179;
    if(!window.CommonProps?.frame(x,y,760,417,{orientation:'landscape',owner:'coworker'})){
      shadow(x+380,y+438,411,32);round(x-12,y-13,784,444,25,'#293a3c','#a6aaa080');round(x,y,760,417,17,'#f1ece0');
    }text('근처 식당',x+35,y+48,25,'#40575a','serif');
    stroke([[x+31,y+68],[x+726,y+68]],'#cbcbb9',1);
    const selection=node.menuFirst;
    ['noodles','pork'].forEach((kind,i)=>{
      const px=x+25+i*367,active=selection===kind;
      round(px,y+88,343,280,12,active?'#e1e7db':'#fcf8ed',active?'#738e83':'#d9d3c3');
      const img=imageFor('menu-foods'),half=img.naturalWidth/2;
      c.drawImage(img,i*half,0,half,img.naturalHeight,px+25,y+89,292,200);
      text(i?'돈가스':'면 요리',px+29,y+317,25,'#475d5a','serif');
      if(active){text('먼저 살펴본 메뉴',px+128,y+348,15,'#697e73');prop(`menu-${kind}`);}
    });
    stroke([[x+334,y+399],[x+426,y+399]],'#98a09a',3);c.restore();
  }
  function office(finished){
    if(!finished){
      fill('#dde5df',378,244,476,249);fill('#829c98',378,244,476,34);
      text('업무 문서',398,268,16,'#f7f3e7');round(412,300,322,144,4,'#f9f6eb');
      for(let i=0;i<6;i++)stroke([[433,324+i*18],[682-(i%3)*38,324+i*18]],'#aab9ae',2);
      text('작성 중',757,468,15,'#5e7775');prop('work-unfinished');
    }else prop('work-closed');
    P.bag(finished?1080:1000,finished?605:513);prop('bag');
  }
  function background(node){
    if(node.scene==='hall'||node.scene==='hallLow')return node.scene==='hall'?'hall-standing':'hall-seated';
    if(node.scene==='office')return node.visual==='office-finished'?'office':'office-noon';
    if(node.scene==='transfer')return 'transfer';if(node.scene==='street')return 'street';
    if(node.visual==='lunch-menu')return 'office-noon';
    if(node.visual==='lunch-soldout')return 'soldout';
    if(node.scene==='lunch')return 'restaurant';
    return node.visual==='fridge-open'?'kitchen-open':'kitchen';
  }
  function render(scene,state){
    const node=STORY[state.node],id=state.node,key=background(node);
    last={asset:key,ready:names.every(decoded)&&decoded(key)&&decoded('bag'),props:[]};
    if(!last.ready)return null;
    c.save();c.clearRect(0,0,1280,720);sprite(key,0,0,1280,720);let spots={};
    if(['hall','hallLow'].includes(scene)){
      if(scene==='hallLow'){P.bag();prop('bag');}
      if(node.phoneMode==='clock'){P.phone('clock');prop('phone-clock');}
      spots={d2_sit:[.73,.28],d2_clock:[.338,.835],d2_leave:[.338,.835]};
    }else if(scene==='office'){
      const finished=node.visual==='office-finished';office(finished);
      if(!finished)menu(node,{compact:true});spots={d2_leaveWork:[.9,.89]};
    }else if(scene==='transfer'){
      text('← 지하철 타는 곳',245,169,24,'#f5ead0');text('출구 →',824,169,26,'#4f5b5c');spots={d2_subway:[.294,.225]};
    }else if(scene==='street'){
      prop('familiar-route');
    }else if(node.visual==='lunch-menu'){
      menu(node);spots={d2_noodles:[.357,.507],d2_pork:[.645,.507]};
    }else if(node.visual==='lunch-soldout'){
      text('돈가스',745,253,22,'#625449','serif');text('오늘 준비한 분량이',721,284,14,'#72634e');text('모두 나갔습니다',731,311,15,'#72634e');prop('pork-soldout');
    }else if(node.visual==='lunch-stew-menu'){
      c.save();c.translate(640,432);c.rotate(-.035);shadow(0,183,252,33);
      round(-207,-243,414,475,3,'#eee4ce','#cfbc99');round(-188,-224,376,437,1,'#f7efdd','#d7c7a5');
      text('오늘의 식사',-91,-157,31,'#745b47','serif');stroke([[-149,-126],[149,-126]],'#b69c7c',1);
      sprite('stew',-158,-119,316,211);text('김치찌개',-76,133,32,'#765543','serif');
      text('따뜻한 밥과 함께',-83,178,20,'#867360');c.restore();prop('stew-menu');spots={d2_orderStew:[.5,.775]};
    }else if(node.visual==='lunch-stew'){
      // Two settings imply the colleague without assigning a face or gender.
      sprite('stew',719,428,300,200);sprite('stew',274,458,410,273);prop('stew-two-settings');
    }else{
      const eaten=['d2_dinner','d2_messageDraft','d2_messageSent','d2_end'].includes(id);
      const sides=['d2_sides','d2_rice'].includes(id);
      if(id==='d2_fridge'){sprite('sides',113,263,175,88);prop('fridge-open');prop('sides-fridge');}
      if(sides||eaten){sprite(eaten?'sides-eaten':'sides',288,477,382,191);prop(eaten?'sides-eaten':'sides-table');}
      if(id==='d2_rice'||eaten){sprite(eaten?'rice-empty':'rice',528,494,380,253);prop(eaten?'rice-empty':'rice-full');prop('utensils-table');}
      if(node.phoneMode==='delivery'||node.phoneMode==='message')phone(node);else tablePhone();
      spots={d2_moreDelivery:[.783,.573],d2_openFridge:[.214,.4],d2_takeSides:[.282,.435],d2_warmRice:[.865,.378],d2_eatDinner:[.577,.84],d2_writeMessage:[.81,.813],d2_send:[.846,.866]};
    }
    c.restore();return {hotspots:spots};
  }
  window.Day2Art={active:false,status:()=>({...last,failed:[...failed],loaded:[...images].filter(([,im])=>im.complete&&im.naturalWidth).map(([key])=>key)})};
  window.drawScene=(scene,state,time=0)=>{
    Day2Art.active=STORY[state.node]?.dayIndex===2;
    return (Day2Art.active&&render(scene,state))||previous(scene,state,time);
  };
})();
