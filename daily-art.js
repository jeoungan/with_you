/* Reusable props for the ordinary meals in day two. No hidden character state. */
window.drawDailyScene = (c,node,state) => {
  const ink='#727765';
  const poly=(points,fill,stroke=ink,width=2)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}};
  const box=(x,y,w,h,fill,stroke=ink)=>poly([[x,y],[x+w,y+1],[x+w-1,y+h],[x,y+h]],fill,stroke);
  const line=(x,y,xx,yy,color=ink,w=2)=>poly([[x,y],[xx,yy]],null,color,w);
  const oval=(x,y,rx,ry,fill,stroke=ink)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}};
  const text=(value,x,y,size=22,color=ink)=>{c.fillStyle=color;c.font=`${size}px "Malgun Gothic",sans-serif`;c.fillText(value,x,y);};
  const shadow=(x,y,w)=>{const g=c.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,'#69705824');g.addColorStop(1,'#69705800');oval(x,y,w,w*.23,g,null);};
  function rice(x,y,scale=1,eaten=false){c.save();c.translate(x,y);c.scale(scale,scale);shadow(0,26,99);poly([[-57,0],[57,0],[38,44],[-34,44]],'#e5e4ca');oval(0,0,58,20,'#b9c1aa');if(!eaten){oval(0,-2,47,18,'#faf4da',null);for(let i=0;i<30;i++)line(-36+(i*17)%73,-10+(i*13)%18,-31+(i*17)%73,-11+(i*13)%18,'#d5d5ba',1);}c.restore();}
  function stew(x,y,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);shadow(0,39,153);poly([[-99,0],[99,0],[78,51],[-74,51]],'#706d5a');oval(0,0,109,39,'#8a7357');oval(0,-3,94,30,'#bf8662',null);for(let i=0;i<9;i++){const xx=-60+(i*37)%125, yy=-20+(i*11)%38;poly([[xx,yy],[xx+21,yy-3],[xx+27,yy+8],[xx+4,yy+10]],i%2?'#d5b985':'#8c9b65',null);}line(-109,1,-133,1,'#77735b',9);line(108,1,132,1,'#77735b',9);c.restore();}
  function sides(x,y,scale=1,eaten=false){c.save();c.translate(x,y);c.scale(scale,scale);for(let i=0;i<2;i++){shadow(i*100,26,65);oval(i*100,0,52,26,'#e7e2c4');oval(i*100,-1,41,17,'#c5c8a9',null);if(!eaten)for(let j=0;j<6;j++){const xx=i*100-23+(j*11)%49, yy=-9+(j*9)%18;poly([[xx,yy],[xx+18,yy-2],[xx+19,yy+6],[xx+3,yy+9]],i?'#b99470':'#8e9e6e',null);}}c.restore();}
  function table(){box(0,0,1280,720,'#d8d5bd',null);box(47,77,1180,278,'#b8c4ad',null);for(let i=0;i<7;i++)line(65,100+i*34,1201,100+i*34,'#c8d0b8',1);poly([[0,350],[1280,341],[1280,720],[0,720]],'#c6b898');for(let i=0;i<5;i++)line(0,390+i*69,1280,378+i*69,'#a99f8080',1);}
  function wrap(value,x,y,maxWidth,size=19){c.font=`${size}px "Malgun Gothic",sans-serif`;let current='',row=0;for(const word of value.split(' ')){const next=current?current+' '+word:word;if(current&&c.measureText(next).width>maxWidth){text(current,x,y+row*31,size);current=word;row++;}else current=next;}if(current)text(current,x,y+row*31,size);}
  function handset(mode){
    const x=673,y=208,w=254,h=356;shadow(x+w/2,y+h,133);box(x-10,y-12,w+20,h+24,'#788778');box(x,y,w,h,'#f2eee0','#a9b69f');line(x+96,y-5,x+154,y-5,'#c8d1b9',3);
    text(mode==='message'?'친구':mode==='clock'?'시간 확인':'저녁 메뉴',x+18,y+38,19);line(x+13,y+55,x+w-13,y+55,'#c6cebc',1);
    if(mode==='message'){
      const draft=node.messageDraft;const top=draft?y+188:y+85;
      box(x+14,top,w-28,116,draft?'#fffdf4':'#d8e3ca',draft?'#b1bda6':null);
      wrap(node.messageText,x+26,top+30,w-52,18);
      if(draft){oval(x+w-37,y+h-23,13,13,'#d6dfc5');line(x+w-42,y+h-23,x+w-31,y+h-23,'#6e886d',2);}
    } else if(mode==='delivery'){
      const shift=state.node==='d2_deliveryMore'?1:0;
      for(let i=0;i<3;i++){box(x+17,y+79+i*80,w-34,64,'#e6e4cf','#c4c9b3');oval(x+49,y+111+i*80,22,17,i===shift?'#d2b88c':'#b7c2a0');line(x+89,y+99+i*80,x+211,y+99+i*80,'#a9b79b',5);line(x+89,y+121+i*80,x+179,y+121+i*80,'#c1cbb0',4);}
    } else if(mode==='clock'){
      // Unnumbered evening clock; the prop's hand position is a provisional visual detail.
      oval(x+w/2,y+195,78,78,'#e6e9d7');for(let i=0;i<12;i++){const a=i*Math.PI/6;line(x+w/2+Math.sin(a)*62,y+195-Math.cos(a)*62,x+w/2+Math.sin(a)*68,y+195-Math.cos(a)*68,'#9aa88f',2);}line(x+w/2,y+195,x+w/2+39,y+172,'#708468',3);line(x+w/2,y+195,x+w/2-17,y+220,'#708468',5);text('저녁',x+107,y+247,15);
    }
  }
  const visual=node.visual;
  if(node.scene==='lunch'){
    table();
    if(visual==='lunch-menu'){
      box(0,0,1280,720,'#cbd7cb',null);box(38,30,232,282,'#a5b8a7');box(54,46,200,249,'#d6e1ce');line(155,47,155,295,'#a6baa5',5);poly([[0,406],[1280,396],[1280,720],[0,720]],'#b9bea3');box(237,124,808,414,'#657e70','#536d60');box(253,141,776,378,'#eff0df','#aabb9f');line(612,527,691,527,'#c6d0b8',4);text('주변 식당',562,190,23);text('←',279,187,24);oval(984,174,8,8,'#c8d8bb',null);
      for(const [x,label,key] of [[301,'면','noodles'],[719,'돈가스','pork']]){
        box(x,224,257,233,node.menuFirst===key?'#dde4c6':'#e7e6ce','#adb59b');oval(x+129,311,92,35,'#f4edd6');
        if(key==='noodles')for(let i=0;i<6;i++){c.beginPath();c.moveTo(x+64,304+i*4);c.bezierCurveTo(x+103,285+i*3,x+119,325+i*3,x+186,302+i*4);c.strokeStyle='#bcac7f';c.lineWidth=3;c.stroke();}
        else poly([[x+70,294],[x+179,296],[x+186,325],[x+84,330]],'#bd9c69','#ac8d5c');
        text(label,x+98,408,23);
      }
    } else if(visual==='lunch-soldout'){
      box(178,39,918,624,'#b4baa0');box(218,62,394,573,'#b8c9b1');box(638,62,417,573,'#c8d2b7');line(624,62,624,635,'#738e77',7);box(640,215,329,243,'#f2edda','#a6ad93');text('오늘 준비한 돈가스는',670,283,24);text('모두 나갔습니다.',687,333,24);line(682,373,918,373,'#b6bda2',2);
    } else if(visual==='lunch-stew-menu'){
      box(393,108,484,438,'#eee6cc');line(418,131,418,525,'#bab793',2);text('메뉴',588,191,28);line(451,219,826,219,'#afb494',2);text('김치찌개',541,315,35);line(475,366,797,366,'#c2c4a9',1);text('밥과 함께',558,421,19);line(905,524,945,260,'#867e63',6);line(925,524,963,260,'#867e63',6);
    } else if(visual==='lunch-stew'){
      stew(540,397,1.4);rice(832,480,1.15);sides(341,581,.8);line(995,536,1011,331,'#837e63',5);line(1013,539,1029,332,'#837e63',5);stew(994,385,.66);rice(1123,430,.66);
    }
    return true;
  }
  if(node.scene==='kitchen'){
    box(0,0,1280,720,'#ddd6bd',null);box(0,448,1280,272,'#b4b79c',null);box(156,82,267,491,'#c6cbb4');box(171,100,237,150,'#e4e5ce');box(171,267,237,285,'#d5dcc4');line(391,298,391,407,'#83977d',6);box(501,297,679,206,'#d0ccb0');box(501,293,679,34,'#e4dbc0');box(560,346,169,140,'#b9c3a7');box(747,346,185,140,'#c1c8ad');box(948,346,208,140,'#b5bfa3');
    box(837,170,269,126,'#b7c5ad');box(853,186,197,91,'#718576');box(863,196,177,68,'#a5b59a');oval(1074,216,12,12,'#dfe3c8');oval(1074,255,7,7,'#869e80');
    poly([[373,454],[1116,443],[1280,720],[171,720]],'#d5c6a0');line(170,717,1270,704,'#9d9777',5);
    if(visual==='fridge-open'){
      box(171,265,237,287,'#b0bda4');box(184,279,212,255,'#eef0d8');line(187,362,390,362,'#a0b292',4);line(187,447,390,447,'#a0b292',4);sides(231,342,.55);box(215,385,129,39,'#d4d9b7');poly([[408,267],[485,294],[485,580],[408,551]],'#d8dfc6');
    }
    if(['side-dishes','rice-ready','meal'].includes(visual))sides(554,507,1.12,visual==='meal');
    if(['rice-ready','meal'].includes(visual))rice(843,604,1.2,visual==='meal');
    if(visual==='meal'){line(994,616,1020,450,'#8b8368',5);line(1012,620,1038,450,'#8b8368',5);}
    if(node.phoneMode==='delivery')handset('delivery');else{poly([[1040,560],[1123,570],[1159,640],[1071,628]],'#788c73');poly([[1051,570],[1117,578],[1146,627],[1076,617]],'#a9bba0','#a9bba0');line(1090,623,1115,627,'#d2d9bb',3);}
    return true;
  }
  return false;
};

window.drawDailyPhone = (c,node) => {
  const x=666,y=234,w=254,h=354;
  c.fillStyle='#748472';c.fillRect(x-10,y-10,w+20,h+20);c.fillStyle='#f4efdf';c.fillRect(x,y,w,h);
  c.fillStyle='#596952';c.font='19px "Malgun Gothic",sans-serif';c.fillText(node.phoneMode==='clock'?'시간 확인':'친구',x+19,y+37);
  c.strokeStyle='#bbc7ad';c.lineWidth=1;c.beginPath();c.moveTo(x+15,y+53);c.lineTo(x+w-15,y+53);c.stroke();
  if(node.phoneMode==='clock'){
    c.fillStyle='#e3e8d1';c.beginPath();c.arc(x+w/2,y+191,77,0,Math.PI*2);c.fill();
    c.strokeStyle='#a3b296';for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(x+w/2+Math.sin(a)*63,y+191-Math.cos(a)*63);c.lineTo(x+w/2+Math.sin(a)*69,y+191-Math.cos(a)*69);c.stroke();}
    c.strokeStyle='#718668';c.lineWidth=4;c.beginPath();c.moveTo(x+w/2-17,y+216);c.lineTo(x+w/2,y+191);c.lineTo(x+w/2+41,y+168);c.stroke();c.fillStyle='#6c7f60';c.font='15px "Malgun Gothic",sans-serif';c.fillText('저녁',x+111,y+247);
  }else{
    const top=node.messageDraft?y+180:y+86;c.fillStyle=node.messageDraft?'#fffdf4':'#dbe5cb';c.fillRect(x+14,top,w-28,124);
    c.strokeStyle='#bec9b0';if(node.messageDraft)c.strokeRect(x+14,top,w-28,124);
    c.fillStyle='#617055';c.font='18px "Malgun Gothic",sans-serif';let row='',index=0;
    for(const word of node.messageText.split(' ')){const value=row?row+' '+word:word;if(row&&c.measureText(value).width>w-52){c.fillText(row,x+26,top+31+index*30);row=word;index++;}else row=value;}c.fillText(row,x+26,top+31+index*30);
    if(node.messageDraft){c.fillStyle='#b0c6a2';c.beginPath();c.arc(x+w-32,y+h-20,12,0,Math.PI*2);c.fill();}
  }
};
