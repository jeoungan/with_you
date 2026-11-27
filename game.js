(() => {
  'use strict';
  // Keep the existing storage key so the first prototype's progress carries forward.
  const KEY = 'with-you-save-v1';
  const PREF = 'with-you-settings-v1';
  const SAVE_VERSION = 3;
  const $ = selector => document.querySelector(selector);
  const defaults = {textSize:22, captions:true, motion:matchMedia('(prefers-reduced-motion: reduce)').matches,sound:true,volume:.3};
  const prologueLocations = new Set(['금요일 · 동창회', '금요일 · 귀갓길', '주말 · 집']);
  let state = freshState({...defaults});
  let saved = null, playing = false, time = 0, lastFrame = 0, focusBefore = null;
  let progressStored = true, settingsStored = true, sceneryHotspots = null;
  let rainPaused=false, workPaused=false, focusLost=false, manualClock=false, checkpoint=0, effectAge=10000;

  function freshState(settings) { return {node:'intro', line:0, flags:{}, facts:{}, rain:null, work:null, log:[], settings}; }
  function dayOf(node = state.node) { return STORY[node].dayIndex ?? 1; }
  function dayLabel(day) { return day === 0 ? '첫 방문 전' : `${day}일차`; }
  function cleanSettings(value) {
    return {textSize:[22,26,30].includes(value?.textSize) ? value.textSize : 22,
      captions:typeof value?.captions === 'boolean' ? value.captions : true,
      motion:typeof value?.motion === 'boolean' ? value.motion : defaults.motion,
      sound:typeof value?.sound === 'boolean' ? value.sound : true,
      volume:Number.isFinite(value?.volume) ? Math.max(0,Math.min(1,value.volume)) : .3};
  }
  function validFacts(facts) {
    const values={rainWetness:['shoes','socks'],snackFlavor:['plain','rich'],transferDay4:['on-time','missed'],workDay5:['earlier','later'],laundryReceiptDay6:['removed','left']};
    return facts && typeof facts==='object' && !Array.isArray(facts)
      && Object.entries(facts).every(([key,value]) => Object.hasOwn(values,key)&&values[key].includes(value));
  }
  function rainStateKey(node = STORY[state.node]) { return node.rainStateKey === 'rainDay18' ? 'rainDay18' : 'rain'; }
  function currentRain() { return state[rainStateKey()]; }
  function validRainDay18(value) {
    const node=STORY[value.node], present=Object.hasOwn(value,'rainDay18'), rain=value.rainDay18;
    if(present&&!RainWalk.valid(rain))return false;
    const complete=present&&rain.started&&rain.progress===100&&value.flags?.d18_rainWalkFinished===true;
    if((node.requiredRainDay18==='complete'||dayOf(value.node)>18||value.flags?.d18_rainWalkFinished===true)&&!complete)return false;
    return !node.expectedRainWetness || (complete&&rain.wetness===node.expectedRainWetness);
  }
  function validBookSortDay20(value) {
    const node=STORY[value.node], kept=value.flags?.d20_receiptBookKept===true, boxed=value.flags?.d20_receiptBookBoxed===true;
    if(dayOf(value.node)<20)return !kept&&!boxed;
    if(kept&&boxed)return false;
    if(dayOf(value.node)===20&&node.bookSortPhase==='before-choice')return !kept&&!boxed;
    const decided=kept!==boxed;
    if((node.requiredBookSortDay20==='decided'||node.bookSortPhase==='decided'||dayOf(value.node)>20)&&!decided)return false;
    return !node.expectedReceiptBookDisposition || (decided&&(kept?'kept':'boxed')===node.expectedReceiptBookDisposition);
  }
  function describeRain(rain=currentRain()) {
    const description=RainWalk.describe(rain);
    if(STORY[state.node].rainDestination!=='friend-entry')return description;
    if(!rain.started)return {...description,main:'친구 집 현관까지 걸어간다.'};
    if(rain.progress>=90&&RainWalk.phase(rain).kind==='walk')return {...description,main:'친구 집 현관이 가까워졌다.'};
    return description;
  }
  function validSave(value) {
    return !!(value && [1,2,SAVE_VERSION].includes(value.version) && Object.hasOwn(STORY,value.node)
      && Number.isInteger(value.line) && value.line >= 0 && value.line < STORY[value.node].lines.length
      && (value.version<3 || (validFacts(value.facts) && (value.rain===null || RainWalk.valid(value.rain))))
      && (dayOf(value.node)<6 || validFacts(value.facts))
      && validRainDay18(value)
      && validBookSortDay20(value)
      && (STORY[value.node].minigame!=='rain' || RainWalk.valid(value[rainStateKey(STORY[value.node])]))
      && (value.work==null || WorkCheck.valid(value.work))
      && (STORY[value.node].minigame!=='work' || WorkCheck.valid(value.work))
      && (!['d3_seated','d3_umbrellaDrying'].includes(value.node) || ['shoes','socks'].includes(value.facts?.rainWetness))
      && (STORY[value.node].requiredFacts||[]).every(key=>Object.hasOwn(value.facts||{},key))
      && value.flags && typeof value.flags === 'object' && !Array.isArray(value.flags)
      && Object.values(value.flags).every(flag => flag === true)
      && Array.isArray(value.log) && value.log.length <= 50000
      && value.log.every(entry => entry && typeof entry.text === 'string' && entry.text.length <= 2000
        && typeof entry.speaker === 'string' && typeof entry.location === 'string'
        && (entry.dayIndex === undefined || (Number.isInteger(entry.dayIndex) && entry.dayIndex >= 0))));
  }
  function normalizeSave(value) {
    return {version:SAVE_VERSION,node:value.node,line:value.line,flags:{...value.flags},facts:{...(value.facts||{})},rain:value.rain?structuredClone(value.rain):null,...(Object.hasOwn(value,'rainDay18')?{rainDay18:structuredClone(value.rainDay18)}:{}),...(value.work?{work:structuredClone(value.work)}:{}),
      log:value.log.map(entry => ({...entry,
        dayIndex:entry.dayIndex ?? (prologueLocations.has(entry.location) ? 0 : 1),
        kind:entry.kind || 'line'}))};
  }
  try {
    state.settings = cleanSettings(JSON.parse(localStorage.getItem(PREF)));
  } catch { settingsStored = false; }
  try {
    const candidate = JSON.parse(localStorage.getItem(KEY));
    if (validSave(candidate)) saved = normalizeSave(candidate);
  } catch { progressStored = false; }

  function updateContinue() {
    $('#continue').hidden = !saved;
    const info = $('#resume-note');
    info.textContent = saved ? `${dayLabel(dayOf(saved.node))} · ${STORY[saved.node].location}에서 이어집니다.` : '';
  }
  function saveStatus() {
    $('#save-status').textContent = !progressStored
      ? '이 브라우저에 저장하지 못했어요. 현재 탭에서는 계속할 수 있어요.'
      : !settingsStored ? '진행은 저장됐어요. 읽기 설정은 저장하지 못했어요.' : '이 브라우저에 저장됨';
  }
  function persist() {
    // A storage failure must still permit continuing in this tab from the title.
    saved = {version:SAVE_VERSION,node:state.node,line:state.line,flags:{...state.flags},facts:{...state.facts},rain:state.rain?structuredClone(state.rain):null,...(Object.hasOwn(state,'rainDay18')?{rainDay18:structuredClone(state.rainDay18)}:{}),...(state.work?{work:structuredClone(state.work)}:{}),log:[...state.log]};
    try { localStorage.setItem(KEY,JSON.stringify(saved)); progressStored = true; }
    catch { progressStored = false; }
    saveStatus(); updateContinue();
  }
  function ambientFor() {
    const node = STORY[state.node];
    return state.settings.captions && !(state.node === 'knocked' && state.line === 0) ? (node.ambient || '') : '';
  }
  function addLog() {
    const node = STORY[state.node], line = node.lines[state.line], dayIndex = dayOf();
    const entry = {text:line.text,speaker:node.speakerOverride || line.speaker || '',location:node.location,
      dayIndex,node:state.node,line:state.line,kind:'line'};
    const previous = state.log.findLast(item => item.kind !== 'ambient');
    if (!previous || previous.text !== entry.text || previous.location !== entry.location
        || previous.speaker !== entry.speaker || previous.dayIndex !== dayIndex) state.log.push(entry);
    const sound = ambientFor();
    if (sound && !state.log.some(item => item.kind === 'ambient' && item.node === state.node && item.dayIndex === dayIndex)) {
      state.log.push({text:sound,speaker:'생활 소리',location:node.location,kind:'ambient',node:state.node,line:state.line,dayIndex});
    }
    // Never silently discard earlier days when the story grows.
  }
  function applySettings() {
    document.documentElement.style.setProperty('--text',`${state.settings.textSize}px`);
    document.documentElement.style.setProperty('--ui-text',`${15 + (state.settings.textSize - 22) * .5}px`);
  }
  function currentActions() {
    const node = STORY[state.node];
    return state.line === node.lines.length - 1 ? node.actions.filter(action=>!action.when || state.facts[action.when.fact]===action.when.equals) : [];
  }
  function isRain() {return STORY[state.node].minigame==='rain';}
  function isWork() {return STORY[state.node].minigame==='work';}
  function canRun() {return playing && !$('#overlay').open && !document.hidden && !focusLost && !(isRain()&&rainPaused) && !(isWork()&&workPaused);}
  function syncSound(gesture=false) {
    GameSound.update({active:canRun() && (!isRain()||currentRain()?.started),rain:isRain()||state.node==='d3_stop'||!!STORY[state.node].rainAmbient,sound:state.settings.sound,volume:state.settings.volume});
    if(gesture)GameSound.unlock();
  }
  function moveTo(node) {
    state.node=node;state.line=0;effectAge=0;lastFrame=0;
    if(isRain()) {state[rainStateKey()]=RainWalk.create(state.settings.motion?'step':'auto');rainPaused=false;checkpoint=0;}
    if(isWork()) {state.work=WorkCheck.create();workPaused=false;checkpoint=0;}
    const cue=STORY[node].soundCue, cueFlag=`cueShown_${node}`;
    const showCue=!!cue&&!state.flags[cueFlag];if(showCue)state.flags[cueFlag]=true;
    addLog();persist();render(true);syncSound(true);
    if(showCue)GameSound.play(cue);
  }
  function perform(id) {
    if (!playing || $('#overlay').open) return;
    const action = currentActions().find(item => item.id === id);
    if (!action) return;
    if (action.to === '@title') { showTitle(); return; }
    if (action.to === '@log') { openLog(); return; }
    if (!Object.hasOwn(STORY,action.to)) return;
    if (action.flag) state.flags[action.flag] = true;
    if(action.setFacts)Object.assign(state.facts,action.setFacts);
    moveTo(action.to);
    if(['d3_openUmbrella','d3_foldUmbrella','d3_dryUmbrella'].includes(id))GameSound.play('umbrella');
  }
  function next() {
    if (!playing || $('#overlay').open) return;
    if (state.line < STORY[state.node].lines.length - 1) {
      state.line++; addLog(); persist(); render(true);
    }
  }
  function hotspotPoint(action) {
    const key = action.id === 'knock' || action.id === 'doorLook' ? 'door'
      : action.id === 'bagLook' ? 'bag' : action.id === 'hallLook' ? 'hall' : null;
    return sceneryHotspots?.[action.id] || (key && sceneryHotspots?.[key]) || action.spot;
  }
  function positions() {
    const stage = $('.stage'), width = stage.clientWidth, height = stage.clientHeight;
    const scale = Math.min(width / 1280,height / 720);
    document.querySelectorAll('.hotspot').forEach(button => {
      const [x,y] = button.dataset.spot.split(',').map(Number);
      const left = x * 1280 * scale + (width - 1280 * scale) / 2;
      const top = y * 720 * scale + (height - 720 * scale) / 2;
      // Objects outside the crop still have their complete accessible action below.
      button.hidden = left < 22 || left > width - 22 || top < 22 || top > height - 22;
      button.style.left = `${left}px`; button.style.top = `${top}px`;
    });
  }
  function focusAction() {
    const button = isWork() ? (workPaused ? $('[data-action="work-pause"]') : state.work.corrected ? $('[data-action="work-send"]') : state.work.started ? $('#work-table button:not(:disabled)') : $('[data-action="work-start"]')) : isRain()&&rainPaused ? $('[data-action="rain-pause"]') : $('#actions button:not(:disabled)');
    if (!button) return;
    button.focus({preventScroll:true});
    const rect = button.getBoundingClientRect();
    if (rect.bottom > innerHeight || rect.top < 0) button.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function paint() {
    window.CommonProps?.beginFrame();
    if(isRain()) {
      const c=$('#scene').getContext('2d'),rain=currentRain();
      if(rainStateKey()==='rainDay18')window.Day18Painted.drawRain(c,rain,time,state.settings.motion,{node:STORY[state.node],state});
      else RainWalk.draw(c,rain,time,state.settings.motion);
      sceneryHotspots=null;
    }
    else sceneryHotspots = drawScene(STORY[state.node].scene,{...state,effectAge},time)?.hotspots || null;
  }
  function render(focus = false) {
    if (!playing) return;
    applySettings();
    const node = STORY[state.node], line = node.lines[state.line];
    $('#day').textContent = node.day || '1일차 · 월요일';
    $('#location').textContent = node.location;
    const journey=['일상','길 위','문 앞','귀가'];
    const explicitPhase=journey.indexOf(node.journeyStage);
    const phase=explicitPhase>=0?explicitPhase:/hall/.test(node.scene)?2:/home|meal|fridge|kitchen|bath/.test(node.scene)?3:/train|bus|street|stop|transfer|rain/i.test(node.scene)?1:0;
    $('#journey').replaceChildren(...(dayOf()===0?['첫 방문 전']:journey).map((label,index)=>{const span=document.createElement('span');span.textContent=label;span.className=dayOf()>0&&index===phase?'current':'';return span;}));
    $('#scene').setAttribute('aria-label',`${node.location} — ${line.text}`);
    $('#speaker').textContent = node.speakerOverride || line.speaker || '';
    $('#line').textContent = line.text; $('#ambient').textContent = ambientFor();
    window.Day11MailPainted?.sync(node,{currentText:line.text});
    $('.stage').dataset.captionPosition = node.dayIndex === 5 && node.phonePosition === 'floor' ? 'top' : 'bottom';
    $('#scene-note').textContent = '';
    $('#photo-detail').hidden=!node.photoView||node.photoView==='camera';
    $('#actions').replaceChildren(); $('#hotspots').replaceChildren();
    $('#work-controls').hidden=!isWork();$('#play-screen').classList.toggle('is-work',isWork());
    $('#rain-controls').hidden=!isRain();$('.stage').classList.toggle('rain-stage',isRain());
    $('#play-screen').classList.toggle('is-rain',isRain());$('.stage').style.height='';
    paint();
    if(isRain()) {renderRainControls();if(focus)focusAction();return;}
    if(isWork()) {renderWorkControls();if(focus)focusAction();return;}
    if (state.line < node.lines.length - 1) {
      const button = document.createElement('button');
      button.textContent = '다음'; button.className = 'primary'; button.dataset.action = 'nextLine';
      button.addEventListener('click',next); $('#actions').append(button);
    } else {
      const actions = currentActions();
      actions.forEach((action,index) => {
        const button = document.createElement('button');
        button.textContent = action.label; button.dataset.action = action.id;
        if (index === actions.length - 1) button.className = 'primary';
        button.addEventListener('click',() => perform(action.id)); $('#actions').append(button);
        const point = hotspotPoint(action);
        if (point) {
          const hotspot = document.createElement('button');
          hotspot.className = 'hotspot'; hotspot.textContent = '+'; hotspot.title = action.label;
          hotspot.tabIndex = -1; hotspot.dataset.spot = point.join(',');
          hotspot.addEventListener('click',() => perform(action.id)); $('#hotspots').append(hotspot);
        }
      });
    }
    positions(); if (focus) focusAction();
  }
  function workButton(id,label,fn,parent=$('#actions')) {
    const b=document.createElement('button');b.dataset.action=id;b.textContent=label;b.onclick=fn;parent.append(b);return b;
  }
  function changeWork(fn,focusId=null) {
    if(!canRun()||!isWork()||!state.work.started)return;
    fn();persist();updateWorkControls();paint();
    if(focusId)$(`[data-action="${focusId}"]`)?.focus({preventScroll:true});
  }
  function renderWorkControls() {
    const body=$('#work-rows');body.replaceChildren();
    for(const row of WorkCheck.rows) {
      const tr=document.createElement('tr'),head=document.createElement('th'),ref=document.createElement('td'),value=document.createElement('td');head.scope='row';
      workButton(`work-row-${row.id}`,`${row.label} 비교`,()=>changeWork(()=>WorkCheck.choose(state.work,row.id)),head);
      ref.textContent=row.reference;value.id=`work-value-${row.id}`;tr.dataset.row=row.id;tr.append(head,ref,value);body.append(tr);
    }
    workButton('work-start','두 문서 확인하기',()=>{state.work.started=true;workPaused=false;focusLost=false;lastFrame=0;persist();render(true);});
    workButton('work-correct','제출한 값을 기준과 맞추기',()=>changeWork(()=>WorkCheck.correct(state.work),'work-send'));
    workButton('work-send','수정한 파일 보내기',()=>{
      if(!canRun()||!WorkCheck.ready(state.work))return;
      state.facts.workDay5=state.work.elapsed<30000?'earlier':'later';state.flags.d5_workFileSent=true;moveTo('d5_workSent');
    }).className='primary';
    workButton('work-pause','',()=>{workPaused=!workPaused;focusLost=false;lastFrame=0;persist();updateWorkControls();syncSound(true);if(!workPaused)focusAction();});
    updateWorkControls();
  }
  function updateWorkControls() {
    if(!playing||!isWork()||!state.work)return;
    const w=state.work,d=WorkCheck.describe(w),paused=workPaused||focusLost||document.hidden;
    $('#work-table').hidden=!w.started;
    $('#line').textContent=paused?'문서를 펼쳐 둔 채 잠깐 쉬고 있다.':d.main;
    $('#work-hint').textContent=paused?'준비되면 계속 확인하기를 눌러 이어가요.':d.detail;
    $('#scene').setAttribute('aria-label',`회사 문서 대조 — ${d.main}`);
    for(const row of WorkCheck.rows) {
      const tr=$(`[data-row="${row.id}"]`);tr.classList.toggle('selected',w.selected===row.id);
      $(`#work-value-${row.id}`).textContent=w.values[row.id];
      const button=$(`[data-action="work-row-${row.id}"]`);button.disabled=paused||w.corrected;button.setAttribute('aria-pressed',String(w.selected===row.id));
    }
    $('[data-action="work-start"]').hidden=w.started;
    const correct=$('[data-action="work-correct"]');correct.hidden=!w.started||w.corrected;correct.disabled=paused||!d.canCorrect;
    const selected=WorkCheck.rows.find(row=>row.id===w.selected);correct.textContent=d.canCorrect?`${selected.label}를 ${selected.reference}로 고치기`:'다른 항목을 골라 고치기';
    const send=$('[data-action="work-send"]');send.hidden=!w.corrected;send.disabled=paused;
    const pause=$('[data-action="work-pause"]');pause.hidden=!w.started||w.corrected;pause.textContent=paused?'계속 확인하기':'잠깐 멈추기';
  }
  function rainButton(id,label,fn,parent=$('#actions')) {
    const button=document.createElement('button');button.dataset.action=id;button.textContent=label;
    let pressedPhase=null;
    const remember=()=>{if(id==='rain-left'||id==='rain-right')pressedPhase=RainWalk.phase(currentRain()).id;};
    button.addEventListener('pointerdown',remember);
    button.addEventListener('keydown',event=>{if(!event.repeat&&['Enter',' '].includes(event.key))remember();});
    button.addEventListener('click',()=>{
      const phase=pressedPhase;pressedPhase=null;
      // A release belongs to the control that was pressed, even if the scenery moved on.
      if(phase&&phase!==RainWalk.phase(currentRain()).id)return;
      fn();
    });parent.append(button);return button;
  }
  function rainInput(direction) {
    if(!canRun()||!currentRain()?.started)return;
    const sound=RainWalk.input(currentRain(),direction);syncSound(true);if(sound)GameSound.play(sound);
    persist();updateRainControls();paint();
  }
  function startRain(pace) {
    if(!playing||$('#overlay').open||!isRain())return;
    currentRain().pace=pace;currentRain().started=true;rainPaused=false;focusLost=false;lastFrame=0;
    persist();render(true);syncSound(true);
  }
  function finishRain() {
    const node=STORY[state.node],rain=currentRain();
    if(rainStateKey(node)==='rainDay18') {
      state.flags[node.rainCompletionFlag]=true;
      moveTo(node.minigameNextByWetness[rain.wetness]);
    } else {
      state.facts.rainWetness=rain.wetness;state.flags.d3_rainWalkFinished=true;
      moveTo(node.minigameNext);
    }
  }
  function advanceRain(distance) {
    if(!canRun()||!currentRain()?.started)return;
    const before=RainWalk.phase(currentRain()).id,oldStep=Math.floor(currentRain().progress/5);
    const events=RainWalk.advance(currentRain(),distance);
    events.forEach(kind=>GameSound.play(kind));
    if(!events.length&&Math.floor(currentRain().progress/5)!==oldStep)GameSound.play('step');
    if(currentRain().progress>=100){finishRain();return;}
    if(events.length||before!==RainWalk.phase(currentRain()).id){persist();updateRainControls();}
    paint();
  }
  function stepRain() {
    if(!canRun()||currentRain()?.pace!=='step')return;
    syncSound(true);advanceRain(RainWalk.stepDistance);persist();updateRainControls();
  }
  function renderRainControls() {
    const r=currentRain(),tools=$('#rain-tools');tools.replaceChildren();
    if(!r.started) {
      rainButton('rain-start-auto','천천히 걸어가기',()=>startRain('auto'));
      rainButton('rain-start-step','한 걸음씩 움직이기',()=>startRain('step'));
    } else {
      rainButton('rain-left','',()=>rainInput(-1));rainButton('rain-right','',()=>rainInput(1));
      const step=rainButton('rain-step','한 걸음 나아가기 ↑',stepRain);step.className='primary';
      rainButton('rain-pace','',()=>{currentRain().pace=currentRain().pace==='auto'?'step':'auto';lastFrame=0;persist();updateRainControls();},tools);
      rainButton('rain-pause','',()=>{rainPaused=!rainPaused;focusLost=false;lastFrame=0;persist();updateRainControls();syncSound(true);},tools);
    }
    updateRainControls();
  }
  function updateRainControls() {
    if(!playing||!isRain())return;
    const r=currentRain(),description=describeRain(r),phase=RainWalk.phase(r);
    const stopped=rainPaused||focusLost||document.hidden;
    $('#line').textContent=stopped&&r.started?'우산을 잡고 잠깐 멈춰 있다.':description.main;
    $('#rain-hint').textContent=stopped&&r.started?'준비되면 ‘계속 걷기’를 눌러 같은 자리에서 이어가요.':description.detail;
    $('#rain-keyboard').textContent=r.started?`← → ${phase.kind==='umbrella'?'우산 기울이기':'옆으로 걷기'}${r.pace==='step'?' · ↑ 한 걸음 나아가기':''} · Esc 메뉴`:'';
    $('#scene').setAttribute('aria-label',`비 오는 길 — ${description.main} ${description.detail}`);
    if(!r.started){fitRainStage();return;}
    for(const [id,dir] of [['rain-left','왼쪽'],['rain-right','오른쪽']]) {
      const button=$(`[data-action="${id}"]`);button.textContent=phase.kind==='umbrella'?`우산을 ${dir}으로`:`${dir}으로 걷기`;
      button.disabled=stopped;button.setAttribute('aria-label',button.textContent);
    }
    const step=$('[data-action="rain-step"]');step.hidden=r.pace!=='step';step.disabled=stopped;
    $('[data-action="rain-pace"]').textContent=r.pace==='auto'?'한 걸음씩으로 바꾸기':'자동으로 천천히 걷기';
    $('[data-action="rain-pause"]').textContent=stopped?'계속 걷기':'잠깐 멈추기';
    fitRainStage();
  }
  function fitRainStage() {
    if(!playing||!isRain())return;
    const stage=$('.stage');stage.style.height='';
    const occupied=$('.toolbar').offsetHeight+$('.conversation').offsetHeight+$('footer').offsetHeight;
    stage.style.height=`${Math.max(180,Math.min(stage.clientWidth*720/1280,innerHeight-occupied))}px`;
  }
  function begin(resume = false) {
    state = resume && saved ? {node:saved.node,line:saved.line,flags:{...saved.flags},facts:{...saved.facts},rain:saved.rain?structuredClone(saved.rain):null,...(Object.hasOwn(saved,'rainDay18')?{rainDay18:structuredClone(saved.rainDay18)}:{}),work:saved.work?structuredClone(saved.work):null,log:[...saved.log],settings:state.settings}
      : freshState(state.settings);
    playing = true; $('#title-screen').hidden = true; $('#play-screen').hidden = false;
    rainPaused=!!(isRain()&&currentRain()?.started);workPaused=!!(isWork()&&state.work?.started&&!state.work.corrected);focusLost=false;lastFrame=0;effectAge=10000;
    if(isRain()&&currentRain().progress>=100){finishRain();return;}
    addLog(); persist(); render(true);syncSound(true);
  }
  function showTitle() {
    if(playing)persist();
    playing = false; $('#title-screen').hidden = false; $('#play-screen').hidden = true;
    syncSound();
    updateContinue(); (saved ? $('#continue') : $('#start')).focus();
    window.scrollTo(0,0);
  }
  function openDialog(title) {
    if ($('#overlay').open) return false;
    focusBefore = document.activeElement;
    $('#dialog-title').textContent = title; $('#dialog-content').replaceChildren();
    $('#overlay').showModal();if(playing)persist();syncSound();return true;
  }
  function closeDialog() {
    if (!$('#overlay').open) return;
    $('#overlay').close();
    lastFrame=0;syncSound(true);
    if (focusBefore?.isConnected) focusBefore.focus({preventScroll:true});
    else if (playing) focusAction();
  }
  function settingRow(label,control) {
    const row = document.createElement('label'); row.className = 'settings-row';
    const text = document.createElement('span'); text.textContent = label;
    row.append(text,control); $('#dialog-content').append(row);
  }
  function prefChange() {
    applySettings(); addLog(); persist();
    try {localStorage.setItem(PREF,JSON.stringify(state.settings)); settingsStored = true;}
    catch { settingsStored = false; }
    saveStatus(); render();syncSound(true);
  }
  function addButtons(parent,items) {
    for (const [label,fn] of items) {
      const button = document.createElement('button'); button.textContent = label; button.onclick = fn; parent.append(button);
    }
  }
  function openMenu() {
    if (!openDialog('잠깐 쉬어가기')) return;
    const info = document.createElement('p'); info.className = 'menu-help';
    info.textContent = '이야기는 여기서 멈춰 있어요. 닫으면 같은 자리에서 이어집니다.'; $('#dialog-content').append(info);
    const select = document.createElement('select'); select.setAttribute('aria-label','글자 크기');
    for (const [value,text] of [[22,'기본'],[26,'크게'],[30,'아주 크게']]) {
      const option = new Option(text,value); option.selected = state.settings.textSize === value; select.add(option);
    }
    select.onchange = () => {state.settings.textSize = +select.value; prefChange();};
    settingRow('글자 크기',select);
    for (const [key,label] of [['captions','생활 소리 자막'],['motion','움직임 줄이기'],['sound','효과음 켜기']]) {
      const input = document.createElement('input'); input.type = 'checkbox'; input.checked = state.settings[key];
      input.onchange = () => {state.settings[key] = input.checked; prefChange();}; settingRow(label,input);
    }
    const volume=document.createElement('input');volume.type='range';volume.min='0';volume.max='1';volume.step='.05';volume.value=state.settings.volume;volume.setAttribute('aria-label','효과음 크기');
    volume.oninput=()=>{state.settings.volume=+volume.value;prefChange();};settingRow('효과음 크기',volume);
    const help = document.createElement('p'); help.className = 'menu-help';
    help.textContent = '사물의 + 표시 또는 아래 행동을 선택하세요. Tab으로 이동하고 Enter·Space로 실행해요. Esc로 메뉴를 닫을 수 있어요. 빗길에서는 ← →로 걸음과 우산을 움직입니다. 비·발걸음·우산·전화 진동은 효과음으로, 나머지 생활 소리는 자막으로 표현해요. 문서 대조는 항목을 골라 비교하고 다른 값만 수정해요.';
    $('#dialog-content').append(help);
    const actions = document.createElement('div'); actions.className = 'menu-actions';
    addButtons(actions,[['계속하기',closeDialog],['처음 화면으로',() => {closeDialog(); showTitle();}]]);
    $('#dialog-content').append(actions);
  }
  function openLog() {
    if (!openDialog('지나온 말들')) return;
    const filter = document.createElement('select'); filter.id = 'log-day'; filter.setAttribute('aria-label','기록 날짜');
    filter.add(new Option('모든 날','all'));
    const days = [...new Set(state.log.map(entry => entry.dayIndex))].sort((a,b) => a-b);
    days.forEach(day => filter.add(new Option(dayLabel(day),String(day))));
    filter.value = String(dayOf());
    const label = document.createElement('label'); label.className = 'log-filter'; label.textContent = '기록 날짜'; label.append(filter);
    const entries = document.createElement('div'); entries.id = 'log-entries';
    $('#dialog-content').append(label,entries);
    const fillLog = () => {
      entries.replaceChildren();
      for (const item of state.log) {
        if (filter.value !== 'all' && item.dayIndex !== +filter.value) continue;
        const entry = document.createElement('div'); entry.className = 'log-entry';
        const meta = document.createElement('span');
        meta.textContent = `${dayLabel(item.dayIndex)} · ${item.location}${item.speaker ? ' · '+item.speaker : ''}`;
        const paragraph = document.createElement('p'); paragraph.textContent = item.text;
        entry.append(meta,paragraph); entries.append(entry);
      }
      if (!entries.childElementCount) entries.textContent = '아직 표시한 기록이 없어요.';
      requestAnimationFrame(() => {$('#dialog-content').scrollTop = $('#dialog-content').scrollHeight;});
    };
    filter.onchange = fillLog; fillLog();
  }
  function drawPhotoDetail() {
    const canvas=$('#photo-canvas');if(!canvas)return;
    if(STORY[state.node].photoSource==='day6-parent-meal'){
      const status=window.Day6PhonePainted?.photoStatus(),notice=$('#photo-load-status');
      if(notice){notice.hidden=!!status?.ready;notice.textContent=status?.failed?'사진을 불러오지 못했어요.':'사진을 불러오는 중이에요.';}
      window.Day6PhonePainted?.drawPhoto(canvas.getContext('2d'),0,0,900,600);
    }
    else if(window.drawLunchPhoto)window.drawLunchPhoto(canvas.getContext('2d'),0,0,900,600);
  }
  function currentPhotoStatus() {
    return STORY[state.node].photoSource==='day6-parent-meal'?window.Day6PhonePainted?.photoStatus():window.dayFourPhotoStatus?.();
  }
  function openPhoto() {
    const node=STORY[state.node],parentPhoto=node.photoSource==='day6-parent-meal';
    if(!node.photoView||node.photoView==='camera'||!openDialog(parentPhoto?'부모님이 보낸 사진':'점심에 찍은 사진'))return;
    const canvas=document.createElement('canvas');canvas.id='photo-canvas';canvas.width=900;canvas.height=600;
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',parentPhoto?'부모님이 보내 온 식사 사진':'잘라 놓은 돈가스, 조금 남은 밥과 식탁 모서리가 함께 찍힌 사진');
    const caption=document.createElement('p');caption.className='photo-caption';caption.textContent=parentPhoto?'부모님이 보내 온 식사 사진이다.':'잘라 놓은 돈가스와 조금 남은 밥, 식탁 모서리가 함께 찍혀 있다.';
    if(parentPhoto){
      const notice=document.createElement('p');notice.id='photo-load-status';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
      notice.style.fontSize='var(--text)';notice.style.lineHeight='1.6';notice.style.margin='0 0 16px';$('#dialog-content').append(notice);
    }
    $('#dialog-content').append(canvas,caption);drawPhotoDetail();
  }
  function newGame() {
    if (!saved) {begin(); return;}
    if (!openDialog('처음부터 다시 시작할까요?')) return;
    const paragraph = document.createElement('p');
    paragraph.textContent = '이 브라우저에 저장한 진행을 처음부터 다시 시작합니다. 글자와 자막 설정은 유지해요.';
    const actions = document.createElement('div'); actions.className = 'menu-actions';
    addButtons(actions,[['이어서 하기',() => {closeDialog(); begin(true);}],['처음부터 시작',() => {closeDialog(); begin();}]]);
    $('#dialog-content').append(paragraph,actions);
  }
  $('#start').onclick = newGame; $('#continue').onclick = () => begin(true);
  $('#menu').onclick = openMenu; $('#history').onclick = openLog; $('#close-dialog').onclick = closeDialog;
  $('#photo-detail').onclick = openPhoto;
  addEventListener('day4-photo-ready',()=>{if(playing)paint();drawPhotoDetail();});
  addEventListener('day6-photo-ready',()=>{if(playing)paint();drawPhotoDetail();});
  $('#overlay').addEventListener('cancel',event => {event.preventDefault(); closeDialog();});
  document.addEventListener('keydown',event => {
    if (event.repeat) {if (['Enter',' ','ArrowLeft','ArrowRight','ArrowUp','a','d','w'].includes(event.key)) event.preventDefault(); return;}
    if (event.key === 'Escape') {event.preventDefault(); if ($('#overlay').open) closeDialog(); else if (playing) openMenu(); return;}
    if(playing&&isRain()&&!$('#overlay').open&&!event.target.closest('input,select,textarea,nav,a')) {
      if(['ArrowLeft','a','A'].includes(event.key)){event.preventDefault();rainInput(-1);return;}
      if(['ArrowRight','d','D'].includes(event.key)){event.preventDefault();rainInput(1);return;}
      if(['ArrowUp','w','W'].includes(event.key)){event.preventDefault();stepRain();return;}
    }
    if ($('#overlay').open || !playing || event.target.closest('button,input,select,textarea,a')) return;
    if (event.key === 'Enter' || event.key === ' ') {event.preventDefault(); next();}
  });
  addEventListener('resize',()=>{positions();fitRainStage();});
  function suspend() {
    focusLost=true;lastFrame=0;if(isRain()&&currentRain()?.started)rainPaused=true;
    if(isWork()&&state.work?.started&&!state.work.corrected)workPaused=true;
    if(playing){persist();updateRainControls();updateWorkControls();}syncSound();
  }
  addEventListener('blur',suspend);
  addEventListener('focus',()=>{focusLost=false;lastFrame=0;updateRainControls();updateWorkControls();syncSound();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else{focusLost=false;lastFrame=0;updateRainControls();updateWorkControls();syncSound();}});
  addEventListener('pagehide',()=>{if(playing)persist();});
  window.render_game_to_text = () => JSON.stringify({
    mode:playing ? (isRain()?'rain':isWork()?'work':STORY[state.node].end ? 'end' : 'story') : 'title',node:state.node,line:state.line,
    day:dayOf(),location:STORY[state.node].location,text:playing&&(isRain()||isWork())?$('#line').textContent:STORY[state.node].lines[state.line].text,
    actions:playing ? (isRain()||isWork()?[...document.querySelectorAll('#actions button:not([hidden]),#rain-tools button,#work-table button')].filter(button=>button.getClientRects().length).filter(button=>!button.disabled).map(button=>button.dataset.action):state.line < STORY[state.node].lines.length-1 ? ['nextLine'] : currentActions().map(action => action.id))
      : ['start',...(saved ? ['continue'] : [])],modal:$('#overlay').open ? $('#dialog-title').textContent : null,
    completed:Object.keys(state.flags),facts:{...state.facts},photo:STORY[state.node].photoView?{id:STORY[state.node].photoId,view:STORY[state.node].photoView,...currentPhotoStatus()}:null,
    phone:dayOf()===20?window.Day20Painted?.status().phoneDetail:dayOf()===19?window.Day19Painted?.status().phoneDetail:dayOf()===18?window.Day18PhonePainted?.status():dayOf()===17?window.Day17PhonePainted?.status():dayOf()===16?window.Day16PhonePainted?.status():dayOf()===15?window.Day15PhonePainted?.status():dayOf()===14?window.Day14PhonePainted?.status():dayOf()===13?window.Day13PhonePainted?.status():dayOf()===12?window.Day12PhonePainted?.status():dayOf()===11?window.Day11Painted?.status().phoneDetail:dayOf()===10?window.Day10Painted?.status().phoneDetail:dayOf()===9?window.Day9PhonePainted?.status():dayOf()===8?window.Day8PhonePainted?.status():dayOf()===7?window.Day7PhonePainted?.status():null,
    currentCharging:STORY[state.node].phoneCharging??null,
    mail:dayOf()===11?window.Day11MailPainted?.status():null,
    borrowedUmbrella:state.flags.d4_umbrellaReturned?'returned':state.flags.d3_umbrellaReturnDue?'return-due':null,
    rain:isRain()?{...currentRain(),slot:rainStateKey(),phase:RainWalk.phase(currentRain()),paused:!canRun(),description:describeRain()}:null,
    rainDay18:Object.hasOwn(state,'rainDay18')?structuredClone(state.rainDay18):null,
    work:isWork()?{...state.work,paused:!canRun(),description:WorkCheck.describe(state.work)}:null,
    notifications:state.flags.d5_notificationsOff?'off':'unchanged',sound:GameSound.status(),settings:state.settings,logDays:[...new Set(state.log.map(entry => entry.dayIndex))],
    art:window.ArtDirection?.status(),
    coordinates:'Canvas origin top-left, x right, y down; 1280×720, contained without cropping. Equivalent actions are DOM buttons.'
  });
  function tick(milliseconds) {
    if(!canRun())return;
    effectAge+=milliseconds;if(!state.settings.motion)time+=milliseconds;
    if(isRain()&&currentRain().started) {
      if(currentRain().pace==='auto')advanceRain(milliseconds*RainWalk.speed);
      else paint();
      checkpoint+=milliseconds;if(checkpoint>=2000){persist();checkpoint=0;}
    } else if(isWork()&&state.work.started&&!state.work.corrected) {
      WorkCheck.tick(state.work,milliseconds);checkpoint+=milliseconds;
      if(checkpoint>=2000){persist();checkpoint=0;}
    } else if((STORY[state.node].scene==='train'||(STORY[state.node].soundCue&&effectAge<1000))&&!state.settings.motion)paint();
  }
  window.advanceTime = milliseconds => {
    manualClock=true;let remaining=Math.min(120000,Math.max(0,Number(milliseconds)||0));
    while(remaining>0){const dt=Math.min(remaining,50);tick(dt);remaining-=dt;}
    if(playing)paint();
  };
  function frame(timestamp) {
    if(!manualClock)tick(lastFrame?Math.min(timestamp-lastFrame,60):0);
    lastFrame = timestamp; requestAnimationFrame(frame);
  }
  addEventListener('artready',()=>{if(playing)render(false);});
  requestAnimationFrame(frame); applySettings(); updateContinue();
})();
