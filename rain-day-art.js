/* Day-three props: a borrowed umbrella, two identical snacks, and ordinary laundry.
   This file only draws visible objects. It never changes story facts or progress. */
(() => {
  'use strict';
  const INK = '#717b69';
  const palettes = {
    plain: {fill:'#a4b392', dark:'#748968', light:'#d1dab8', label:'담백한 맛'},
    rich: {fill:'#b78e74', dark:'#8e6854', light:'#d9b49a', label:'진한 맛'}
  };
  function brush(c) {
    function path(points,fill,stroke=INK,width=2) {
      c.beginPath();
      points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
      if (fill) { c.closePath(); c.fillStyle=fill; c.fill(); }
      if (stroke) { c.lineJoin='round'; c.lineCap='round'; c.strokeStyle=stroke; c.lineWidth=width; c.stroke(); }
    }
    const line=(points,color=INK,width=2)=>path(points,null,color,width);
    const box=(x,y,w,h,fill,stroke=INK,width=1.6)=>path([[x,y],[x+w,y+.7],[x+w-.5,y+h],[x+.6,y+h-.6]],fill,stroke,width);
    const oval=(x,y,rx,ry,fill,stroke=null,width=1.6)=>{
      c.beginPath(); c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
      if(fill){c.fillStyle=fill;c.fill();}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
    };
    const text=(value,x,y,size=20,color=INK)=>{c.fillStyle=color;c.font=`${size}px "Malgun Gothic",sans-serif`;c.fillText(value,x,y);};
    const shadow=(x,y,rx,ry=rx*.18)=>{
      const gradient=c.createRadialGradient(x,y,1,x,y,rx);
      gradient.addColorStop(0,'#5c6b482e');gradient.addColorStop(1,'#5c6b4800');
      oval(x,y,rx,ry,gradient);
    };
    return {path,line,box,oval,text,shadow};
  }
  function paper(c,seed=27149) {
    for(let i=0;i<1000;i++){
      seed=seed*16807%2147483647;const x=seed%1280;
      seed=seed*16807%2147483647;const y=seed%720;
      c.fillStyle=i%3?'#fffae315':'#6674520a';c.fillRect(x,y,1+i%2,1);
    }
  }
  function packet(c,x,y,scale,flavor='plain',angle=0) {
    const p=palettes[flavor]||palettes.plain;
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
    const {path,line,box,oval,text,shadow}=brush(c);
    shadow(0,82,82,17);
    path([[-55,-78],[53,-80],[61,-45],[57,79],[-55,82],[-62,-39]],p.fill,p.dark,1.8);
    path([[-55,-78],[53,-80],[58,-65],[-58,-63]],p.light,p.dark,1.1);
    path([[-56,67],[57,65],[57,79],[-55,82]],p.light,p.dark,1.1);
    for(let i=0;i<13;i++){
      line([[-49+i*8,-77],[-48+i*8,-66]],p.dark+'66',.8);
      line([[-48+i*8,70],[-48+i*8,78]],p.dark+'55',.8);
    }
    // A different motif accompanies each colour so flavour does not rely on hue alone.
    if(flavor==='rich'){
      for(let y=-49;y<52;y+=24)line([[-52,y],[-37,y+10],[-22,y]],p.light+'b0',1.6);
    }else{
      for(let y=-45;y<54;y+=25){oval(-39,y,5,8,p.light+'bd');line([[-44,y+5],[-33,y-5]],p.dark+'44',.8);}
    }
    box(-38,-29,79,69,'#f1e7cd',null);
    text(p.label,-32,-6,15,p.dark);
    for(let i=0;i<3;i++){
      oval(-17+i*19,20+(i%2)*3,11,7,'#d2bb83','#b8a16d',1);
      line([[-23+i*19,18],[-13+i*19,21]],'#bda26b',.8);
    }
    line([[43,-55],[47,5],[44,57]],'#f7efd359',1);
    c.restore();
  }
  function umbrella(c,x,y,scale=1,open=false,angle=0) {
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
    const {path,line,oval,shadow}=brush(c);
    if(!open){
      shadow(8,162,65,13);
      line([[0,-162],[0,163]],'#758779',5);
      path([[0,-151],[-23,-110],[-30,102],[-14,126],[18,126],[32,96],[23,-110]],'#91a49c','#5f796f',2);
      path([[0,-149],[-8,-93],[-12,123],[3,123],[4,-87]],'#b6c4b7',null);
      line([[16,-108],[19,95],[9,123]],'#607e72',1.6);
      line([[-28,43],[28,42]],'#566f65',7);
      c.beginPath();c.moveTo(0,161);c.lineTo(0,187);c.bezierCurveTo(0,208,30,210,33,184);c.strokeStyle='#6e8069';c.lineWidth=9;c.stroke();
      line([[0,-165],[0,-181]],'#61796c',4);
      oval(-21,133,3,5,'#8da79b70');oval(17,150,2.5,4,'#8da79b55');
    }else{
      shadow(0,72,281,53);
      // Open canopy seen at an angle on the bathroom floor, with the handle upward.
      const edge=[[-259,27],[-207,-48],[-101,-113],[24,-124],[159,-81],[256,-2],[231,82],[109,130],[-52,130],[-183,91]];
      path(edge,'#9fafaa','#688275',2.4);
      const hub=[-11,3];
      const shades=['#adc0b2','#96aaa0','#b0c1b4','#90a69c','#a5b9ad','#95aaa0','#b2c1b1','#9cb1a4','#b5c4b4','#9db2a7'];
      edge.forEach((point,i)=>path([hub,point,edge[(i+1)%edge.length]],shades[i],'#728d7b',1.1));
      edge.forEach(([xx,yy])=>line([[hub[0],hub[1]],[xx,yy]],'#5d7e7066',1));
      oval(-11,3,8,5,'#d1d6bf','#6d8774',1);
      line([[-11,3],[-30,-136]],'#6a826f',5);
      c.beginPath();c.moveTo(-30,-136);c.bezierCurveTo(-32,-168,-65,-168,-70,-141);c.strokeStyle='#6e8069';c.lineWidth=9;c.stroke();
      for(const [xx,yy]of [[-154,32],[-83,82],[52,59],[183,26]]){
        oval(xx,yy,3,5,'#dce7cf8a');line([[xx-1,yy-3],[xx-1,yy]],'#f8fae5a0',1);
      }
    }
    c.restore();
  }
  function socks(c,x,y,scale=1,wet=false) {
    c.save();c.translate(x,y);c.scale(scale,scale);const {path,line}=brush(c);
    for(let i=0;i<2;i++){
      c.save();c.translate(i*68,6-i*8);c.rotate(i?-.11:.07);
      path([[0,-39],[31,-39],[35,10],[55,29],[56,45],[15,45],[-4,24]],wet?'#899b96':'#d0d2ba','#85917c',1.7);
      line([[1,-29],[29,-29]],wet?'#647e75':'#a9b59b',3);
      line([[12,26],[36,28],[48,37]],wet?'#6f898057':'#b5c1a456',1.4);
      c.restore();
    }
    c.restore();
  }
  function sockedFeet(c,wet=false) {
    const {path,line}=brush(c);
    for(let i=0;i<2;i++){
      const x=502+i*137;
      path([[x-8,720],[x-14,663],[x-4,627],[x+17,616],[x+50,617],[x+69,638],[x+63,674],[x+63,720]],wet?'#94a29c':'#d2d4bd','#95a18b',1.6);
      line([[x-4,697],[x+63,693]],wet?'#748e82':'#b2bca2',3);
      if(wet)path([[x-3,646],[x+21,634],[x+58,644],[x+53,669],[x+11,669]],'#718f833f',null);
    }
  }
  function basket(c,full=false,wet=false) {
    const {path,line,oval,shadow}=brush(c);shadow(266,631,159,25);
    path([[158,460],[357,460],[337,625],[180,625]],'#c6c7aa','#85987b',2);
    for(let i=0;i<8;i++)line([[177+i*22,482],[188+i*19,611]],'#e5e2c686',2);
    for(let j=0;j<5;j++)line([[171+j*2,489+j*25],[347-j*2,489+j*25]],'#9dad8e99',1.4);
    oval(258,460,101,33,'#a0af93','#879b7b',2);
    oval(258,457,84,23,'#b5bca0');
    if(full)socks(c,220,455,.57,wet);
    c.beginPath();c.ellipse(258,460,101,33,0,0,Math.PI);c.strokeStyle='#d7d9bc';c.lineWidth=6;c.stroke();
  }
  function towel(c,used=false,held=false) {
    c.save();const {path,line,box,shadow}=brush(c);
    if(held){
      shadow(833,615,163,20);
      path([[1070,720],[1045,623],[1001,574],[947,550],[925,566],[940,592],[992,642],[1016,720]],'#c9bea4','#95a18a',1.6);
      path([[713,452],[906,455],[947,610],[735,626]],'#e5dfc4','#aab59d',2);
      line([[748,465],[769,612]],'#f4ecd466',7);line([[827,462],[860,613]],'#c0c6ab',2);
      for(let i=0;i<7;i++)line([[741+i*25,608],[744+i*25,621]],'#b7c0a3',1);
    }else{
      line([[891,162],[1086,162]],'#8a9b83',7);
      box(915,153,129,171,used?'#d5d5bb':'#e8e4cd','#a2b198',1.7);
      path([[970,154],[1044,154],[1048,324],[989,324]],'#d4d8bc',null);
      line([[927,171],[927,307]],'#fbf5dc99',5);line([[980,158],[988,311]],'#b9c6aa',1.1);
      for(let i=0;i<9;i++)line([[921+i*13,310],[921+i*13,325]],'#a9b69b',1);
      if(used){line([[946,202],[953,224],[950,264]],'#8fa99a48',9);line([[1009,202],[1014,254]],'#9db09c38',13);}
    }
    c.restore();
  }
  function shop(c,node,state) {
    const {path,line,box,oval,text}=brush(c);const flavor=state.facts?.snackFlavor||'plain';
    box(0,0,1280,720,'#d5d9c8',null);
    box(60,45,211,443,'#9db2a6','#829b8e');box(77,62,177,410,'#bfd0bf',null);
    line([[169,64],[169,473]],'#deead667',5);line([[82,266],[251,266]],'#dae5ce88',4);
    for(let i=0;i<19;i++)line([[88+(i*31)%157,81+(i*79)%365],[81+(i*31)%157,110+(i*79)%365]],'#eef2da76',1.2);
    box(329,80,873,360,'#bbc4ad','#91a187');
    for(let shelf=0;shelf<2;shelf++){
      for(let i=0;i<10;i++){
        const x=354+i*81,y=114+shelf*148;
        box(x,y,53,99,i%3?'#d3d8ba':'#bacaa9','#a3b294',1);
        box(x+7,y+32,39,30,'#e8e5c9',null);
      }
      box(341,215+shelf*148,847,15,'#8f9f85',null);
    }
    path([[0,473],[1280,459],[1280,720],[0,720]],'#b8bda5',null);
    for(let i=0;i<7;i++)line([[i*214,720],[452+i*84,471]],'#8c9d8130',1);
    if(node.visual==='snack-counter'){
      path([[224,397],[1116,384],[1280,720],[70,720]],'#d1c3a0','#8e9a7e');
      line([[74,702],[1266,702]],'#b2ad8c',4);
      box(1002,317,138,93,'#91a58d');box(1016,330,111,47,'#d5dfc0');
      packet(c,494,487,1.08,flavor,-.07);packet(c,753,480,1.08,flavor,.06);
    }else{
      path([[263,228],[1046,227],[1113,521],[198,528]],'#e6e4cc','#9aa98e');
      packet(c,468,365,1.52,'plain',-.045);packet(c,825,365,1.52,'rich',.04);
      box(215,512,885,31,'#a2b192','#81967a');
      text('과자',612,193,25,'#6f836b');
    }
    paper(c);return true;
  }
  function bathroom(c,node,state) {
    const {path,line,box,oval}=brush(c);const visual=node.visual;
    box(0,0,1280,720,'#d9e0d1',null);
    for(let i=0;i<8;i++)line([[i*183,0],[i*183,386]],'#edf0dd',2);
    for(let j=0;j<4;j++)line([[0,j*120],[1280,j*120]],'#b3c5af45',1.4);
    path([[0,385],[1280,381],[1280,720],[0,720]],'#bdcbbc',null);
    for(let i=0;i<9;i++)line([[i*191-160,720],[340+i*76,385]],'#869f8b4d',1.5);
    for(let i=0;i<4;i++)line([[0,448+i*81],[1280,445+i*81]],'#e1e6cf7d',1.2);
    box(89,76,388,269,'#a9bdb0');box(105,94,356,233,'#c9d8c5',null);
    line([[126,111],[419,303]],'#edf1d858',12);
    path([[929,347],[1200,341],[1221,455],[910,463]],'#e3e5d0','#9fb29b');
    oval(1065,366,101,26,'#b2c4b1','#9bb096');oval(1065,367,71,15,'#95ad9d');
    line([[1087,345],[1087,306],[1057,299],[1039,313]],'#92a792',10);
    line([[1088,342],[1088,311]],'#e7ead0',3);
    box(1095,596,67,36,'#a8bfae','#8fa894');
    for(let i=0;i<5;i++)line([[1104+i*11,603],[1103+i*11,623]],'#789683',1);
    const wet=state.facts?.rainWetness==='socks';
    const inBasket=visual==='laundry-basket'||!!state.flags?.d3_socksInBasket;
    basket(c,inBasket,wet);
    if(visual==='towel-dry')line([[891,162],[1086,162]],'#8a9b83',7);
    else towel(c,!!state.flags?.d3_handsDried,false);
    umbrella(c,673,473,.97,node.umbrella==='drying',-.055);
    if(visual==='umbrella-drying'&&!inBasket)sockedFeet(c,wet);
    if(visual==='wet-socks'){
      path([[513,720],[515,594],[486,546],[449,535],[434,554],[461,589],[451,720]],'#cabfa5','#98a189');
      socks(c,435,556,.78,wet);
    }
    if(visual==='towel-dry')towel(c,!!state.flags?.d3_handsDried,true);
    paper(c);return true;
  }
  function entry(c,state,home=false) {
    const {path,line,box,oval,shadow}=brush(c);
    box(0,0,1280,720,home?'#d2d7c3':'#d4d7c7',null);
    path([[0,0],[1280,0],[1280,249],[0,278]],'#dcd8c5',null);
    path([[0,278],[1280,249],[1280,720],[0,720]],'#aebdaf',null);
    for(let i=0;i<8;i++)line([[i*195-106,720],[329+i*97,265]],'#879d8a5e',1.4);
    for(let i=0;i<5;i++)line([[0,318+i*87],[1280,292+i*87]],'#d0ddc37c',1.3);
    path([[73,254],[992,229],[1067,425],[29,442]],'#d3c9a9','#aaa789');
    for(let i=0;i<10;i++)line([[85,280+i*13],[996,256+i*13]],'#b7b39338',1);
    for(let i=0;i<2;i++){
      const x=508+i*182,y=511-i*23;shadow(x+43,y+87,115,23);
      path([[x-22,y-44],[x+52,y-38],[x+82,y+17],[x+108,y+68],[x+81,y+96],[x-20,y+91],[x-36,y+46]],'#89968a','#6f8173',2.4);
      oval(x+12,y-9,30,38,'#626f65','#a9b29b');
      for(let j=0;j<3;j++)line([[x+2,y+30+j*13],[x+55,y+24+j*13]],'#c6cfb3',3);
      path([[x-31,y+59],[x+5,y+50],[x+68,y+50],[x+102,y+71],[x+81,y+88],[x-16,y+84]],'#637d7770',null);
      line([[x-18,y+91],[x+76,y+95],[x+103,y+75]],'#c8cfb6',4);
    }
    umbrella(c,945,411,.92,false,.095);
    // Wetness is shown on the shoes here. The socks are only shown after removal.
    if(state.facts?.rainWetness==='socks'){
      oval(551,633,52,9,'#839f9440');oval(735,613,53,9,'#839f9440');
    }
    paper(c);
  }
  function parentsTable(c,state) {
    const {path,line,box}=brush(c);
    box(0,0,1280,720,'#d7d8c4',null);
    box(64,39,253,314,'#b8c4ac','#9da98f');box(83,58,215,275,'#e4e4c8',null);
    line([[190,63],[190,331]],'#c2cdb3',6);
    path([[230,315],[1070,309],[1280,720],[0,720]],'#c4b795','#8d957c');
    for(let i=0;i<5;i++)line([[174-i*43,378+i*68],[1103+i*42,371+i*69]],'#a59f8036',1.2);
    packet(c,596,473,1.11,state.facts?.snackFlavor||'plain',-.08);
    // The moved packet is the same sealed packet. No food or reaction is invented.
    paper(c);
  }
  window.drawRainDayScene=(c,node,state)=>{
    if(!node||!['shop','bathroom'].includes(node.scene))return false;
    c.save();c.beginPath();c.rect(0,0,1280,720);c.clip();
    const handled=node.scene==='shop'?shop(c,node,state):bathroom(c,node,state);
    c.restore();return handled;
  };
  window.drawRainDayProps=(c,node,state)=>{
    if(!node||node.dayIndex!==3||['shop','bathroom','rain'].includes(node.scene))return false;
    c.save();const {path,line,box,shadow}=brush(c);const visual=node.visual;
    const flavor=state.facts?.snackFlavor||'plain';
    if(visual==='wet-entry'||visual==='wet-home')entry(c,state,visual==='wet-home');
    else if(visual==='parent-snack-table'||node.snackVisible==='parent-table')parentsTable(c,state);
    else{
      if(node.scene==='office'){
        c.save();c.beginPath();c.rect(78,31,262,258);c.clip();
        box(78,31,289,258,'#809f9826',null);
        for(let i=0;i<25;i++)line([[89+(i*39)%277,44+(i*53)%229],[81+(i*39)%277,76+(i*53)%229]],'#f0f2da80',1.3);
        c.restore();
      }
      if(node.umbrella==='borrowed-closed'&&['office','street'].includes(node.scene))umbrella(c,1001,419,1.02,false,.17);
      if(node.umbrella==='open'&&['street','stop'].includes(node.scene)){
        umbrella(c,1001,87,1.08,true,.18);
      }
      if(node.umbrella==='closed-wet'&&['street','stop','transfer'].includes(node.scene))umbrella(c,1088,443,.92,false,.16);
      if(visual==='wet-talk')sockedFeet(c,state.facts?.rainWetness==='socks');
      if(node.snackVisible==='one-in-hand'){
        path([[850,720],[827,544],[839,488],[871,482],[897,520],[922,720]],'#c9bda2','#8f9a82');
        packet(c,798,461,1.0,flavor,-.04);
      }
      if(node.snackVisible==='friend-wall')packet(c,228,566,.64,flavor,-.09);
      if(node.snackVisible==='parent-hand'){
        path([[0,345],[133,365],[280,418],[349,411],[373,433],[355,467],[306,481],[254,454],[111,417],[0,411]],'#c9bda2','#929a83');
        packet(c,375,382,.86,flavor,.09);
      }
      if(node.snackVisible==='own-table')packet(c,494,474,.72,flavor,-.17);
      if(visual==='towel-find')towel(c,false,true);
      if(visual==='towel-dry')towel(c,true,true);
    }
    c.restore();return true;
  };
})();
