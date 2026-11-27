/* Painted backgrounds for the prologue/first day; stateful props stay live.
   Later-day bespoke scenes retain their existing renderer until art is validated. */
(() => {
  'use strict';
  const legacy = window.drawScene;
  const canvas = document.querySelector('#scene'), c = canvas.getContext('2d');
  const names = ['hall-standing','hall-seated','reunion','office','train','home','street','bus','transfer','stop','bag'];
  const images = new Map(), failed = new Set();
  let last = {asset:null,ready:false,props:[]};
  for (const name of names) {
    const img = new Image(); images.set(name,img);
    img.onload = () => window.dispatchEvent(new Event('artready'));
    img.onerror = () => {failed.add(name);window.dispatchEvent(new Event('artready'));};
    img.src = `assets/art-v016/${name}.webp`;
  }
  const fill = (color,x,y,w,h) => {c.fillStyle=color;c.fillRect(x,y,w,h);};
  function round(x,y,w,h,r,color,stroke) {
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke();}
  }
  function stroke(points,color,width=2) {
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
  }
  function text(value,x,y,size=18,color='#e8dfc8',font='sans-serif') {
    c.font=`${size}px ${font==='serif'?'Batang,serif':'"Malgun Gothic",sans-serif'}`;c.fillStyle=color;c.fillText(value,x,y);
  }
  function ellipse(x,y,rx,ry,color) {c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();}
  function shadow(x,y,rx,ry) {c.save();c.filter='blur(12px)';ellipse(x,y,rx,ry,'#131d2580');c.restore();}
  function wrap(value,x,y,width,size=21,color='#3b4b52') {
    c.font=`${size}px "Malgun Gothic",sans-serif`;let row='',n=0;
    for(const ch of value){if(c.measureText(row+ch).width>width){text(row,x,y+n*33,size,color);row='';n++;}row+=ch;}
    text(row,x,y+n*33,size,color);
  }
  function bag(x=348,y=553) {
    const img=images.get('bag');
    if(img?.complete&&img.naturalWidth){c.drawImage(img,x-33,y-45,270,180);last.props.push('bag');return;}
    shadow(x+80,y+98,119,24);c.save();c.translate(x,y);
    const g=c.createLinearGradient(0,0,165,115);g.addColorStop(0,'#53605a');g.addColorStop(.5,'#354845');g.addColorStop(1,'#263736');
    stroke([[25,22],[41,-21],[107,-18],[133,23]],'#263b39',11);
    c.beginPath();c.moveTo(6,14);c.bezierCurveTo(43,2,123,7,150,19);c.lineTo(171,102);c.quadraticCurveTo(89,124,-13,103);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#a7a58980';c.lineWidth=2;c.stroke();
    stroke([[6,35],[148,37]],'#aab3a266',2);stroke([[4,74],[157,76]],'#182f3080',2);
    stroke([[149,39],[211,83],[232,112],[216,124],[178,114]],'#324844',9);
    for(let i=0;i<20;i++)stroke([[i*8,39],[i*8+9,101]],'#e3d0a00b',1);
    round(130,30,6,17,2,'#c3b58e');c.restore();last.props.push('bag');
  }
  function cup(x=474,y=586,scale=1) {
    if(window.CommonProps?.cup(x,y,scale))return;
    c.save();c.translate(x,y);c.scale(scale,scale);shadow(0,48,56,16);
    c.strokeStyle='#c5c3ad';c.lineWidth=12;c.beginPath();c.ellipse(38,9,22,24,0,0,Math.PI*2);c.stroke();
    const g=c.createLinearGradient(-35,0,36,0);g.addColorStop(0,'#c1baa2');g.addColorStop(.45,'#ede3c9');g.addColorStop(1,'#a49d86');
    c.beginPath();c.moveTo(-37,-17);c.lineTo(-31,41);c.quadraticCurveTo(0,56,31,41);c.lineTo(37,-17);c.closePath();c.fillStyle=g;c.fill();
    ellipse(0,-17,37,11,'#ede4ce');ellipse(0,-17,29,7,'#9b9989');c.restore();
  }
  function phone(mode,value='',options={}) {
    const {x=796,y=291,w=239,h=378,draft=false,hand=true}=options;
    if(!window.CommonProps?.frame(x,y,w,h,{held:hand,side:'left'})){
      if(hand){c.save();c.fillStyle='#bca18a';c.beginPath();c.moveTo(x-15,720);c.bezierCurveTo(x-22,648,x-47,569,x-22,523);c.quadraticCurveTo(x-8,510,x+4,532);c.lineTo(x+25,630);c.lineTo(x+w-15,650);c.lineTo(x+w+46,720);c.fill();fill('#465865',x-14,693,w+65,27);c.restore();}
      shadow(x+w/2,y+h,w*.64,24);round(x-9,y-13,w+18,h+26,24,'#252f36','#9faaa580');round(x,y,w,h,17,'#eee9dc');
      round(x+w/2-25,y+9,50,5,3,'#38464b');
    }
    text(mode==='memo'?'메모':mode==='map'?'길 안내':mode==='clock'?'시간 확인':'친구',x+21,y+55,19,'#48565a');stroke([[x+17,y+72],[x+w-17,y+72]],'#d0c8b7',1);
    if(mode==='map'){
      for(let i=0;i<5;i++)stroke([[x+22,y+98+i*43],[x+w-22,y+111+i*40]],'#d7d0c1',6);
      stroke([[x+60,y+113],[x+60,y+264],[x+w-52,y+264],[x+w-52,y+140]],'#627e80',9);ellipse(x+60,y+113,8,8,'#50656e');ellipse(x+w-52,y+140,10,10,'#bc8151');text('친구의 집',x+w-105,y+177,16,'#7f6244');
    }else if(mode==='clock'){text('저녁',x+87,y+196,31,'#48565a','serif');}
    else if(value){
      if(mode==='message'){round(x+15,y+(draft?166:99),w-30,133,12,draft?'#fcf8ee':'#dae1d7',draft?'#b9b9a7':null);}
      wrap(value,x+27,y+(mode==='message'?(draft?198:132):124),w-54,20);
      if(draft)text('보내기 ↑',x+w-86,y+h-27,15,'#6a7c7d');
    }
    stroke([[x+w/2-25,y+h-10],[x+w/2+25,y+h-10]],'#74807d',3);
    last.props.push(mode==='message'?(draft?'phone-draft':'phone-sent'):`phone-${mode}`);
  }
  function keyFor(scene,node) {
    if((node.dayIndex??1)>1) {
      if(node.dayIndex===2&&['hall','hallLow'].includes(scene))return scene==='hall'?'hall-standing':'hall-seated';
      return null;
    }
    return {dinner:'reunion',office:'office',train:'train',home:'home',homeDark:'home',street:'street',stop:'stop',bus:'bus',transfer:'transfer',hall:'hall-standing',hallLow:'hall-seated'}[scene]||null;
  }
  function renderPainted(scene,state) {
    const node=STORY[state.node],id=state.node,key=keyFor(scene,node),img=images.get(key);
    last={asset:key,ready:!!(img?.complete&&img.naturalWidth),props:[]};
    if(!last.ready)return null;
    c.save();c.clearRect(0,0,1280,720);
    const look=id==='lookDoor'?'door':id==='lookHall'?'hall':id==='lookBag'?'bag':null;
    const dx=look==='hall'?36:look==='door'?-20:0,dy=look==='bag'?-22:0;
    if(look){c.translate(dx,dy);c.drawImage(img,-40,-25,1360,765);}else c.drawImage(img,0,0,1280,720);
    let spots={};
    if(scene==='hall'||scene==='hallLow') {
      if(scene==='hallLow')bag();
      spots={door:scene==='hall'?[.74,.41]:[.73,.28],bag:[.338,.835],hall:[.235,.44]};
      if(look){for(const k of Object.keys(spots))spots[k]=[spots[k][0]+dx/1280,spots[k][1]+dy/720];}
      if(node.phoneMode==='clock')phone('clock');
    } else if(scene==='office') {
      const off=id==='officeOff';
      if(!off){
        fill('#dae3df',378,244,476,249);fill('#809694',378,244,476,35);text('오늘의 문서',396,268,15,'#f4f1df');
        round(411,301,134,146,4,id==='folder'?'#f4f0df':'#fbf8ec','#c5cebe');
        text('업무 문서',433,330,17,'#556c70');for(let i=0;i<5;i++)stroke([[431,352+i*14],[521-i%2*22,352+i*14]],'#a4b4ad',2);
        round(614,321,181,105,5,'#b8c9bb','#9eb6ae');fill('#b8c9bb',617,310,55,17);text('업무 폴더',648,367,18,'#476269');
        if(state.flags.fileFiled||state.flags.officeSaved)text(state.flags.officeSaved?'저장됨':'문서 1개',651,401,14,'#607976');
        text('저장',605,475,16,'#4b626a');ellipse(824,473,8,8,'#607b7b');
      }
      bag(off?1080:995,off?605:513);
      spots={document:[.37,.51],power:[.644,.657],folder:[.55,.51],save:[.485,.65],bag:[.9,.89]};
    } else if(scene==='train') {
      const isMessage=id==='introMessage',value=isMessage?'오늘 동창회 안 왔더라':id==='memoWritten'?'오랜만이다':'';
      // A faint reflection of the same phone and hand belongs to the window.
      c.save();c.globalAlpha=.09;c.translate(-385,-167);c.scale(.82,.82);phone(isMessage?'message':'memo',value);c.restore();
      phone(isMessage?'message':'memo',value);if(isMessage)text('다음에 시간 맞추자',816,377,14,'#7c827a');
      spots={write:[.714,.62],erase:[.714,.8]};
    } else if(scene==='street'||scene==='stop') {
      phone('map','',{x:834,y:322,w:220,h:354});spots={map:[.735,.63]};
    } else if(scene==='bus') {
      text(id==='busRide'?'감사합니다':'카드를 대 주세요',966,289,12,'#e4f0da');
      if(state.flags.cardHeld){c.save();c.translate(975,490);c.rotate(-.14);shadow(0,35,103,18);round(-77,-26,154,89,8,'#d1b286','#ede0c6');text('교통카드',-58,5,16,'#59696a');stroke([[-57,25],[52,25]],'#929f91',6);c.restore();last.props.push('transit-card');}
      spots={card:[.79,.63],reader:[.79,.47]};
    } else if(scene==='transfer') {
      text('← 지하철 타는 곳',245,169,24,'#f5ead0');text('출구 →',824,169,26,'#4f5b5c');spots={subway:[.294,.225],exit:[.71,.225]};
    } else if(scene==='home'||scene==='homeDark') {
      if(id==='end')bag(1040,535);
      if((node.dayIndex??1)===1){
        if(!state.flags.cupMoved){cup();last.props.push('cup-table');}
        else {cup(124,269,.32);last.props.push('cup-sink');}
        if(['messageDraft','messageSent'].includes(id)&&!(id==='messageSent'&&state.line>0))phone('message','오늘 다녀갔어. 나 집 도착했어.',{x:780,y:306,w:254,h:360,draft:id==='messageDraft'});
        else if(!['call','permission'].includes(id)){
          c.save();c.translate(805,606);c.rotate(-.12);
          if(!window.CommonProps?.flat(-38,-16,107,56,{dark:true})){
            round(-38,-16,107,56,10,'#2d3d43','#8d9d97');round(-32,-12,95,43,6,id==='end'?'#304750':'#798f8d');
          }c.restore();last.props.push('phone-table');
        }
        if(state.flags.phoneCharging){
          round(860,611,12,8,2,'#dbd8c9','#9aa4a0');
          c.beginPath();c.moveTo(872,615);c.bezierCurveTo(944,624,944,681,996,720);c.strokeStyle='#77796d60';c.lineWidth=7;c.stroke();
          c.beginPath();c.moveTo(872,613);c.bezierCurveTo(944,622,944,679,996,720);c.strokeStyle='#d8d5c5';c.lineWidth=4;c.stroke();
          last.props.push('charging-cable');
        }
      }
      if(scene==='homeDark'){fill('#101f32ed',0,0,1280,720);round(271,190,35,56,3,'#45525a','#778684');last.props.push('lights-off');}
      spots={light:[.226,.302],cup:[.37,.82],phone:[.66,.85],send:[.762,.866],charge:[.68,.854]};
    }
    c.restore();return {hotspots:spots};
  }
  window.drawScene=(scene,state,time=0)=>renderPainted(scene,state)||legacy(scene,state,time);
  window.PaintedScene={c,images,fill,round,stroke,text,ellipse,shadow,wrap,bag,phone};
  window.ArtDirection={status:()=>window.Day20Painted?.active?window.Day20Painted.status():window.Day19Painted?.active?window.Day19Painted.status():window.Day18Painted?.active?window.Day18Painted.status():window.Day17Painted?.active?window.Day17Painted.status():window.Day16Painted?.active?window.Day16Painted.status():window.Day15Painted?.active?window.Day15Painted.status():window.Day14Painted?.active?window.Day14Painted.status():window.Day13Painted?.active?window.Day13Painted.status():window.Day12Painted?.active?window.Day12Painted.status():window.Day11Painted?.active?window.Day11Painted.status():window.Day10Painted?.active?window.Day10Painted.status():window.Day9Painted?.active?window.Day9Painted.status():window.Day8Painted?.active?window.Day8Painted.status():window.Day7Painted?.active?window.Day7Painted.status():window.Day6Painted?.active?window.Day6Painted.status():window.Day5Painted?.active?window.Day5Painted.status():window.Day4Painted?.active?window.Day4Painted.status():window.Day3Painted?.active?window.Day3Painted.status():window.Day2Art?.active?window.Day2Art.status():({...last,failed:[...failed],loaded:[...images].filter(([,im])=>im.complete&&im.naturalWidth).map(([k])=>k)})};
})();
