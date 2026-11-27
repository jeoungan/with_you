/* A short, deterministic walk. Rendering and input share the same distance model. */
window.RainWalk = (() => {
  'use strict';
  const puddles = [
    {id:'first-water',at:26,lanes:[0]},
    {id:'second-water',at:62,lanes:[1]},
    {id:'last-water',at:90,lanes:[-1,0]}
  ];
  const winds = [{id:'left-rain',from:34,to:45,direction:-1},{id:'right-rain',from:67,to:78,direction:1}];
  const names = ['왼쪽','가운데','오른쪽'];
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  function create(pace='auto') {return {progress:0,lane:0,umbrella:0,wetness:'shoes',processedEvents:[],pace,started:false};}
  function valid(s) {
    return !!(s && Number.isFinite(s.progress) && s.progress>=0 && s.progress<=100
      && [-1,0,1].includes(s.lane) && [-1,0,1].includes(s.umbrella)
      && ['shoes','socks'].includes(s.wetness) && ['auto','step'].includes(s.pace)
      && typeof s.started==='boolean' && Array.isArray(s.processedEvents)
      && new Set(s.processedEvents).size===s.processedEvents.length
      && s.processedEvents.every(id=>puddles.some(p=>p.id===id && s.progress>=p.at))
      && puddles.every(p=>s.progress<p.at || s.processedEvents.includes(p.id)));
  }
  function phase(s) {
    const wind=winds.find(w=>s.progress>=w.from && s.progress<w.to);
    return wind ? {id:wind.id,kind:'umbrella',direction:wind.direction}
      : {id:s.progress<12?'practice':s.progress<34?'path-one':s.progress<67?'path-two':'path-three',kind:'walk'};
  }
  function describe(s) {
    const p=phase(s), next=puddles.find(w=>w.at>s.progress);
    const where=`지금은 길 ${names[s.lane+1]}.`;
    if (!s.started) return {main:'정류장 지붕까지 걸어간다.',detail:'좌우로 물웅덩이를 피하고, 바람이 불면 우산을 기울여요. 속도는 걷는 중에도 바꿀 수 있어요.'};
    if (p.kind==='umbrella') return {main:`${p.direction<0?'왼쪽':'오른쪽'}에서 비가 들이친다.`,detail:`우산을 ${p.direction<0?'왼쪽':'오른쪽'}으로 기울여 가방을 가려요. 지금 우산은 ${names[s.umbrella+1]}을 가리고 있어요.`};
    if(s.progress<12) return {main:'보도 위로 천천히 발을 옮긴다.',detail:`${where} ← → 또는 아래 버튼으로 옆으로 한 칸씩 걸어요.`};
    if(next && next.at-s.progress<=29) return {main:`앞쪽 ${next.lanes.map(l=>names[l+1]).join('과 ')}에 물이 고여 있다.`,detail:`${where} 마른 쪽으로 발걸음을 옮겨요.`};
    return {main:s.progress>=90?'정류장 지붕이 가까워졌다.':'고인 물 옆을 지나 걷는다.',detail:`${where} 길을 따라 조금 더 걸어요.`};
  }
  function input(s,direction) {
    if(!s.started || s.progress>=100) return null;
    if(phase(s).kind==='umbrella') {s.umbrella=direction;return 'umbrella';}
    const next=clamp(s.lane+direction,-1,1);
    if(next===s.lane) return null;
    s.lane=next;return 'step';
  }
  function advance(s,delta) {
    if(!s.started || s.progress>=100) return [];
    const previous=s.progress;s.progress=clamp(previous+delta,0,100);
    const events=[];
    for(const puddle of puddles) {
      if(previous<puddle.at && s.progress>=puddle.at && !s.processedEvents.includes(puddle.id)) {
        s.processedEvents.push(puddle.id);
        if(puddle.lanes.includes(s.lane)) {s.wetness='socks';events.push('splash');}
        else events.push('step');
      }
    }
    return events;
  }
  function draw(c,s,time,reduced=false) {
    const p=phase(s),clock=reduced?0:time,walk=reduced?0:Math.sin(s.progress*1.9)*2.2;
    const ink='#697b79';
    const poly=(points,fill,stroke=ink,width=2)=>{c.beginPath();points.forEach((pt,i)=>i?c.lineTo(...pt):c.moveTo(...pt));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}};
    const line=(x,y,x2,y2,col=ink,width=2)=>poly([[x,y],[x2,y2]],null,col,width);
    const rect=(x,y,w,h,fill,stroke=ink)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill,stroke);
    const ellipse=(x,y,rx,ry,fill,stroke)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}};
    c.clearRect(0,0,1280,720);rect(0,0,1280,720,'#bfc9c5',null);
    const shift=s.lane*24;
    // Shop fronts and a narrow pavement converge on the same vanishing point.
    poly([[0,0],[430-shift,90],[526-shift,322],[0,518]],'#a5b2ac');
    poly([[1280,0],[942-shift,90],[754-shift,322],[1280,495]],'#a4b5b0');
    for(let i=0;i<5;i++) {
      const x=i*108-shift;
      poly([[x,83+i*22],[x+77,103+i*22],[x+103,316+i*8],[x+22,341+i*10]],i%2?'#859c95':'#bfc9bf','#788f87');
      line(x+22,266+i*12,x+94,253+i*11,'#d6dccb',4);
    }
    for(let i=0;i<4;i++) {const x=934+i*105-shift;rect(x,127-i*14,65,183+i*24,'#869f98');line(x+5,180-i*12,x+57,180-i*12,'#b9c9bd',3);}
    poly([[0,720],[525-shift,311],[754-shift,311],[1280,720]],'#acb7ae');
    const nearShift=s.lane*215;
    poly([[44-nearShift,720],[543-shift,311],[740-shift,311],[1215-nearShift,720]],'#c5cbc0');
    line(44-nearShift,720,543-shift,311,'#e0e1d2',6);line(1215-nearShift,720,740-shift,311,'#e0e1d2',6);
    // Perspective paving is descriptive, not a racing lane overlay.
    for(let i=0;i<12;i++){const d=(i*3+(s.progress%3))/36,y=314+390*d*d,pan=shift+(nearShift-shift)*d*d;line(543-pan-500*d*d,y,740-pan+475*d*d,y+3,'#adb8ac',1);}
    for(const ratio of [.25,.5,.75])line(543-shift+197*ratio,312,44+1171*ratio-nearShift,720,'#b7c0b4',1);
    // The bus shelter becomes close gradually; it never obscures a hazard.
    const approach=clamp((s.progress-72)/28,0,1),sx=766-shift+approach*60,sy=262-approach*30,scale=.35+approach*.6;
    c.save();c.translate(sx,sy);c.scale(scale,scale);
    rect(0,0,244,192,'#a5b7af99');line(7,0,7,210,'#587369',8);line(237,0,237,210,'#587369',8);
    poly([[-24,-18],[267,-18],[280,6],[-34,6]],'#6e8a7d');rect(46,138,144,15,'#879b85');
    line(15,66,229,66,'#d7dfcf',3);c.fillStyle='#4b6559';c.font='24px "Malgun Gothic",sans-serif';c.fillText('버스',80,50);c.restore();
    const ground=(distance,lane)=>{const z=clamp(1-distance/37,0,1.1),q=z*z;return {x:640-shift+(lane*215-nearShift+shift)*q,y:321+335*q,scale:q};};
    for(const puddle of puddles) {
      const distance=puddle.at-s.progress;if(distance>37 || distance<-3)continue;
      for(const lane of puddle.lanes) {
        const a=ground(distance,lane),w=91*a.scale+6,h=25*a.scale+3;
        ellipse(a.x,a.y,w,h,'#7f9b98','#6a8785');ellipse(a.x-7*a.scale,a.y-3*a.scale,w*.85,h*.66,'#a8bfba');
        line(a.x-w*.57,a.y,a.x+w*.49,a.y-2,'#d4e0d4',2);
      }
    }
    // Rain direction also explains which way the canopy needs to move.
    const wind=p.kind==='umbrella'?p.direction:0,slant=-wind*19+3;
    for(let i=0;i<85;i++) {
      const x=(i*173+41)%1280,y=((i*91+clock*.30)%750)-30;
      line(x-slant,y,x+slant*.25,y+22,'#e8eee05c',1.3);
    }
    // Bag stays at the lower edge; no friend/relationship feedback is attached to covering it.
    poly([[843,655],[909,559],[1078,586],[1179,720],[817,720]],'#869c84','#526f5c',3);
    poly([[903,600],[939,542],[986,543],[1037,625]],null,'#5d765f',11);
    line(862,664,1108,705,'#b9c8a5',3);
    // View from underneath the borrowed umbrella. The handle and hand follow the tilt.
    c.save();c.translate(s.umbrella*61,walk);c.rotate(s.umbrella*.022);
    poly([[-80,4],[97,-91],[420,-141],[798,-115],[1149,-50],[1390,72],[1270,203],[1080,156],[856,167],[625,127],[381,150],[149,132],[-30,194]],'#687d71','#485f54',3);
    for(const x of [149,381,625,856,1080,1270])line(625,-72,x,x===625?127:155,'#9aaf97',2);
    line(625,0,921,586,'#b5bba4',9);line(627,0,923,586,'#dbe0ca',2);
    poly([[891,720],[894,653],[899,602],[906,580],[927,575],[945,592],[953,621],[944,659],[972,720]],'#d0c2ad','#8d9584',2);
    poly([[908,720],[899,675],[951,661],[992,720]],'#919f8c');
    c.beginPath();c.moveTo(922,577);c.lineTo(931,626);c.quadraticCurveTo(943,663,968,630);c.strokeStyle='#617a65';c.lineWidth=15;c.stroke();
    c.restore();
    poly([[458+shift*.5,720],[477+shift*.5,647+walk],[520+shift*.5,624+walk],[548+shift*.5,668+walk],[554+shift*.5,720]],'#566b67','#415955');
    poly([[736+shift*.5,720],[730+shift*.5,665-walk],[752+shift*.5,631-walk],[790+shift*.5,647-walk],[809+shift*.5,720]],'#596e68','#415955');
    if(s.wetness==='socks') {line(482+shift*.5,674,538+shift*.5,685,'#8aa5a0',4);line(746+shift*.5,676,790+shift*.5,687,'#8aa5a0',4);}
    // Fixed paper grain remains fixed while the simulation is paused.
    for(let i=0;i<1000;i++){c.fillStyle=i%2?'#f3f1dc0e':'#334d4009';c.fillRect((i*229)%1280,(i*139)%720,2,1);}
  }
  return {create,valid,phase,describe,input,advance,draw,speed:100/22000,stepDistance:3,puddles};
})();
