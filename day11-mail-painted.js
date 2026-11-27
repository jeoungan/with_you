/* Prepared Thursday mail UI. Not installed in prototype.
   This is a fictional in-game display: actions remain in STORY/game.js.
   The subject is abstract and the same unnamed file uses the neutral UI label
   자료. No sender address, business title, file name or extension is invented. */
(() => {
  'use strict';
  const P=window.PaintedScene,{c,fill,round,stroke,text}=P;
  const replyText='첨부파일이 없습니다.';
  const titles={reply:'받은 답장','original-sent':'보낸 메일',compose:'메일 작성','file-picker':'첨부 파일 선택','sent-confirmation':'메일을 보낸 뒤','sent-file':'보낸 편지함'};
  const subjectPattern=[{x:0,w:226},{x:0,w:162}];
  let last=null,panelLast={visible:false,suppressedByReading:false};
  function describe(node){
    if(node?.dayIndex!==11)return null;
    return {
      channel:'work-email',visible:node.mailView!=='hidden',view:node.mailView,
      subject:{id:node.mailSubjectId,state:node.mailSubjectState,pattern:node.mailSubjectPattern,suffix:node.mailSubjectSuffix||null},
      file:{id:node.mailFileId,label:node.mailFileLabel,selectedId:node.mailSelectedFileId||null},
      attachment:{id:node.mailAttachmentId||null,state:node.mailAttachmentState,count:node.mailAttachmentId?1:0},
      resendCount:node.mailResendCount,canResend:node.mailAttachmentState==='attached'&&node.mailResendCount===0,
      reviewState:node.fileReviewState,replyText:node.mailReplyText||null,
      hotspots:{},geometry:null
    };
  }
  function statusWord(mail){
    if(mail.reviewState==='rechecked')return '다시 확인함';
    if(mail.reviewState==='checked')return '확인함';
    return {missing:mail.view==='file-picker'?'선택 전':'첨부 없음',selected:'선택함',attached:'첨부됨',sent:'전송 완료'}[mail.attachment.state]||'';
  }
  function abstractSubject(x,y){
    for(let i=0;i<subjectPattern.length;i++){const line=subjectPattern[i];round(x+line.x,y+i*13,line.w,6,3,'#737e7770');}
  }
  function paper(x,y){
    round(x,y,58,70,3,'#faf7ec','#8d9a91');stroke([[x+39,y],[x+39,y+18],[x+58,y+18]],'#8d9a91',2);
    stroke([[x+12,y+34],[x+44,y+34]],'#aeb7ac',3);stroke([[x+12,y+46],[x+39,y+46]],'#aeb7ac',3);
  }
  function paragraph(value,x,y,width,size=26,lineHeight=38){
    c.font=`${size}px "Malgun Gothic",sans-serif`;let row='',offset=0;
    for(const character of value){if(c.measureText(row+character).width>width){text(row,x,y+offset,size,'#3c4f51');row='';offset+=lineHeight;}row+=character;}
    if(row)text(row,x,y+offset,size,'#3c4f51');
  }
  function subject(mail){
    text('제목',44,125,25,'#65736d');abstractSubject(135,108);
    if(mail.subject.suffix)paragraph(mail.subject.suffix,393,125,350,25,33);
    stroke([[42,167],[764,167]],'#c9cebf',1.5);
  }
  function bodyLines(){
    const widths=[598,650,535,622,570];for(let i=0;i<widths.length;i++)round(48,205+i*28,widths[i],5,2,'#9ca79c66');
  }
  function fileCard(mail,y=393){
    const selected=mail.file.selectedId===mail.file.id,attached=mail.attachment.count===1;
    const visibleFile=mail.view==='file-picker'||selected||attached;
    if(!visibleFile){text('첨부 없음',49,y+45,25,'#718079');return;}
    const marked=selected||attached;
    round(44,y,715,98,5,marked?'#e2e8dc':'#f2f1e6',marked?'#8ca496':'#c2cabb');paper(63,y+14);
    text(mail.file.label,147,y+48,31,'#394e51');text(statusWord(mail),484,y+49,23,'#526e65');
    if(mail.reviewState==='checked'||mail.reviewState==='rechecked')stroke([[145,y+59],[211,y+59]],'#819b87',mail.reviewState==='rechecked'?4:2);
  }
  function hotspotMap(node,screen){
    // Markers sit in a reserved right gutter. At 360px a 44px target covers
    // roughly 156 logical pixels; keeping text left of x764 avoids overlap.
    const points={
      d11_reopenSentMail:[898,246],d11_addSubjectSuffix:[898,125],d11_restoreSubject:[898,125],
      d11_openFilePicker:[898,438],d11_chooseFile:[898,274],d11_attachSelectedFile:[898,435],
      d11_resendMail:[898,438],d11_openSentFolder:[898,274],d11_rereadFileName:[898,438]
    };
    return Object.fromEntries((node.actions||[]).filter(action=>points[action.id]).map(action=>{const [x,y]=points[action.id];return [action.id,[(screen.x+x*screen.w/1000)/1280,(screen.y+y*screen.h/540)/720]];}));
  }
  function draw(node,{screen={x:88,y:62,w:1110,h:591}}={}){
    last=describe(node);if(!last?.visible)return last;
    c.save();c.translate(screen.x,screen.y);c.scale(screen.w/1000,screen.h/540);
    round(0,0,1000,540,8,'#f1f0e4','#82978d');fill('#d2dccf',0,0,1000,72);text(titles[last.view]||'메일',39,48,31,'#3b5558');
    if(last.view==='reply'){
      round(44,122,715,169,7,'#e7eadf','#c0cbbb');paragraph(last.replyText||replyText,74,187,648,35,48);
    }else if(last.view==='file-picker'){
      text('첨부할 파일',46,124,26,'#506964');fileCard(last,206);
    }else{
      subject(last);
      if(last.view==='sent-confirmation'){text('보냈습니다',48,263,35,'#526f64');}
      else if(last.view==='sent-file'){text('첨부 파일',48,234,25,'#60766d');}
      else bodyLines();
      fileCard(last);
    }
    c.restore();last.hotspots=hotspotMap(node,screen);
    last.geometry={screen:{...screen},subjectPattern:['original-sent','compose','sent-confirmation','sent-file'].includes(last.view)?{x:screen.x+135*screen.w/1000,y:screen.y+108*screen.h/540,w:226*screen.w/1000,h:19*screen.h/540}:null};
    return last;
  }
  const element=(tag,className,content)=>{const e=document.createElement(tag);if(className)e.className=className;if(content)e.textContent=content;return e;};
  function subjectMark(mail){
    const row=element('div','mail-subject-row');
    const token=element('span','mail-subject-mark');token.setAttribute('role','img');token.setAttribute('aria-label','메일 제목');token.dataset.subjectId=mail.subject.id;
    token.append(element('i'),element('i'));row.append(token);
    if(mail.subject.suffix){const suffix=element('span','mail-subject-suffix',mail.subject.suffix);row.append(suffix);}
    return row;
  }
  function fileRow(mail){
    const row=element('div','mail-file-row');row.dataset.fileId=mail.file.id;
    if(mail.view==='file-picker'||mail.file.selectedId||mail.attachment.count){
      const icon=element('span','mail-file-icon');icon.setAttribute('aria-hidden','true');
      row.append(icon,element('span','mail-file-label',mail.file.label));
    }
    row.append(element('span','mail-file-state',statusWord(mail)));return row;
  }
  function sync(node,{currentText=''}={}){
    last=describe(node);const panel=document.querySelector('#mail-detail');
    // When the exact reply is already the 30px story line, a second copy adds
    // no information. Other views expose only subject/file status, no controls.
    const suppressed=!!(last?.visible&&last.view==='reply'&&currentText===last.replyText);
    panelLast={visible:!!last?.visible&&!suppressed,suppressedByReading:suppressed,view:last?.view||null};
    if(!panel)return panelLast;
    panel.hidden=!panelLast.visible;panel.replaceChildren();
    if(!panelLast.visible)return panelLast;
    panel.dataset.view=last.view;panel.dataset.channel=last.channel;
    const head=element('div','mail-detail-heading',titles[last.view]||'메일');panel.append(head);
    if(last.view==='reply')panel.append(element('p','mail-reply',last.replyText||replyText));
    else{
      if(last.view!=='file-picker')panel.append(subjectMark(last));
      panel.append(fileRow(last));
    }
    return panelLast;
  }
  window.Day11MailPainted={draw,describe,sync,status:()=>last,panelStatus:()=>({...panelLast}),ready:()=>true};
})();
