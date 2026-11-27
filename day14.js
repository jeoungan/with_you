/* Staged Sunday adaptation of the existing day-fourteen script.
   The friend stays silent. Containers and a separate lunchbox remain distinct;
   only the lunchbox lid is washed, and the next day's meal stays unprepared. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '14일차 · 일요일', dayIndex: 14, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    lightLevel: 'day', posture: null, kneesState: 'none', handPose: null, handOwner: 'protagonist',
    bagPosition: 'home-floor', bagState: 'resting', bagZip: 'closed', bagGrounded: true,
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false, notificationsOff: true,
    incomingText: null, friendReply: null, messageText: null, messageAttachment: null, galleryItems: [],
    draftText: '', messageDraft: false, canSend: false, canReply: false,
    videoListId: 'day13-playlist', videoId: 'day13-selected-video', videoPhase: 'watched-briefly', videoPosition: 'after-opening', videoPlaying: false,
    videoContent: null, videoTitle: null, videoDuration: null, videoExternalUrl: null,
    alarmSet: true, alarmTiming: 'usual', alarmExactTime: null, alarmOffsetMinutes: null,
    fridgeOpen: false,
    frontContainerId: 'day14-front-container', frontContainerOwner: 'protagonist', frontContainerState: 'closed',
    frontContainerPosition: 'front-shelf', frontContainerVisible: false,
    backContainerId: 'day14-back-container', backContainerOwner: 'protagonist', backContainerState: 'closed',
    backContainerPosition: 'back-shelf', backContainerVisible: false, backContainerDiscovered: false,
    ingredientsOrigin: 'day7-shopping', ingredientsState: 'stored', remainingIngredientsPosition: 'back-shelf',
    ingredientNames: [], storageDays: null, mealState: 'unprepared', mealVisible: false,
    memoId: 'day14-fridge-note', memoState: 'unchecked', memoPosition: 'fridge-door', memoVisible: false, memoContent: null,
    parentBasketId: 'day14-friend-parent-basket', parentBasketOwner: 'friend-parent',
    parentBasketPhase: 'absent', parentBasketPosition: 'offscreen', parentBasketVisible: false,
    parentBasketContents: null, parentThanksCount: 0, friendVoice: null, friendUtterances: 0,
    lunchboxId: 'day14-empty-lunchbox', lunchboxOwner: 'protagonist', lunchboxPosition: 'stored',
    lunchboxVisible: false, lunchboxEmpty: true, lunchboxBodyWashedToday: false, lunchboxPacked: false,
    lidId: 'day14-lunchbox-lid', lidOwner: 'protagonist', lidPosition: 'with-body',
    lidState: 'unwashed', lidVisible: false, lidWashedToday: false, lidDrying: false,
    newDetergentId: 'day13-small-detergent', newDetergentOwner: 'protagonist', newDetergentState: 'unopened',
    newDetergentPosition: 'washer-side', newDetergentSelected: true, newDetergentVisible: false,
    oldDetergentId: 'existing-empty-detergent', oldDetergentOwner: 'protagonist', oldDetergentState: 'empty',
    oldDetergentPosition: 'offscreen', oldDetergentVisible: false, oldDetergentDisposed: false,
    detergentCapacity: null, detergentBrand: null, detergentRefilled: false, washerRunning: false,
    tissueId: 'day13-bulky-tissue', tissueOwner: 'protagonist', tissueState: 'wrapped', tissuePosition: 'room', tissueVisible: false, tissueRollCount: null, tissueBrand: null,
    packageId: 'day9-delivery-box', packageState: 'folded', packagePosition: 'recycling-area', packageVisible: false,
    newCableId: 'day9-short-cable', newCablePosition: 'desk', newCablePowerConnected: true, newCablePhoneConnected: false,
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', homePropsVisible: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed', ...extra
  });
  const fridge = {fridgeOpen: true, frontContainerVisible: true, backContainerVisible: true, memoVisible: true};
  const found = {...fridge, backContainerDiscovered: true};
  const checked = {...found, memoState: 'checked'};
  const out = {...checked, fridgeOpen: false, frontContainerVisible: false, backContainerPosition: 'counter', memoVisible: false, ingredientsState: 'taken-out', remainingIngredientsPosition: 'counter'};
  const prepared = {...out, ingredientsState: 'part-used', mealState: 'prepared'};
  const rearranged = {...checked, ingredientsState: 'part-used', mealState: 'prepared', backContainerPosition: 'visible-shelf', remainingIngredientsPosition: 'visible-shelf'};
  const settled = {...rearranged, fridgeOpen: false, frontContainerVisible: false, backContainerVisible: false, memoVisible: false};
  const visit = {...settled, journeyStage: '문 앞', posture: 'seated', kneesState: 'resting', door: 'closed', bagPosition: 'floor-wall', bagState: 'upright'};
  const passing = {...visit, parentBasketPhase: 'approaching', parentBasketPosition: 'side-hall', parentBasketVisible: true};
  const drawn = {...passing, kneesState: 'drawn', parentBasketPhase: 'passing', parentBasketPosition: 'passing'};
  const parentPassed = {...drawn, parentBasketPhase: 'passed', parentBasketPosition: 'offscreen', parentBasketVisible: false, parentThanksCount: 1};
  const returned = {...settled, parentBasketPhase: 'passed', parentThanksCount: 1};
  const lunchboxOut = {...returned, lunchboxPosition: 'table', lunchboxVisible: true, lidPosition: 'beside-body', lidVisible: true};
  const lidWashed = {...lunchboxOut, lunchboxVisible: false, lidPosition: 'sink', lidState: 'washed', lidWashedToday: true};
  const drying = {...lunchboxOut, lidPosition: 'drying-place', lidState: 'drying', lidWashedToday: true, lidDrying: true};
  const phone = {...drying, lunchboxVisible: false, lidVisible: false, phonePosition: 'hand', phoneMode: 'alarm'};

  Object.assign(window.STORY, {
    d14_fridge: n('day14fridge', '집 · 늦은 아침의 냉장고', [
      '새로 산 반찬을 앞에 놓다가 뒤에 있던 통을 잊고 있었다.'
    ], [action('d14_findBackContainer', '뒤쪽 통 살펴보기', 'd14_backFound', 'd14_backContainerFound', [.68, .48])], {...fridge, visual: 'front-container-hides-back', scriptRef: 253}),

    d14_backFound: n('day14fridge', '집 · 냉장고 뒤쪽', [
      '지난 일요일 사 둔 재료가 뒤쪽에 있다.'
    ], [action('d14_checkMemo', '통 위치와 메모 맞춰 보기', 'd14_memoChecked', 'd14_memoChecked', [.42, .76])], {...found, visual: 'back-container-noticed', scriptRef: 253}),

    d14_memoChecked: n('day14fridge', '집 · 통과 메모', [
      '통의 위치와 메모를 맞춰 본다.'
    ], [action('d14_takeIngredientsOut', '지난 일요일 사 둔 재료 꺼내기', 'd14_ingredientsOut', 'd14_ingredientsTakenOut', [.66, .47])], {...checked, visual: 'abstract-fridge-note-checked', scriptRef: 255}),

    d14_ingredientsOut: n('day14kitchen', '집 · 꺼낸 재료', [
      '지난 일요일 사 둔 재료를 꺼낸다.'
    ], [action('d14_prepareSimpleMeal', '먹을 수 있는 재료로 간단히 끼니 준비하기', 'd14_mealPrepared', 'd14_mealPrepared')], {...out, visual: 'same-ingredients-out-of-fridge', scriptRef: 253}),

    d14_mealPrepared: n('day14kitchen', '집 · 간단한 끼니', [
      '먹을 수 있는 재료로 간단히 끼니를 준비한다.'
    ], [action('d14_moveRemaining', '남은 재료를 눈에 띄는 칸으로 옮기기', 'd14_remainingMoved', 'd14_remainingMoved', [.64, .59])], {...prepared, visual: 'simple-meal-without-fixed-menu', scriptRef: 253}),

    d14_remainingMoved: n('day14fridge', '집 · 눈에 띄는 칸', [
      '남은 재료를 눈에 띄는 칸으로 옮긴다.'
    ], [action('d14_visitAndSit', '친구 집 문 옆에 앉기', 'd14_arrive', 'd14_seated')], {...rearranged, visual: 'same-remaining-ingredients-visible', scriptRef: 253}),

    d14_arrive: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      '문 옆에 앉아도 친구가 말을 하지 않는다.'
    ], [action('d14_talkFridge', '냉장고 이야기하기', 'd14_fridgeTalk')], {...visit, visual: 'quiet-sunday-seated-visit', scriptRef: 259}),

    d14_fridgeTalk: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      line('냉장고 정리했어. 앞에 새로 산 걸 놓으니까 뒤에 있는 걸 계속 까먹더라.', '나')
    ], [action('d14_talkLastWeek', '지난주 재료 이야기 이어가기', 'd14_lastWeekTalk')], {...visit, visual: 'fridge-story-first-line', scriptRef: 261}),

    d14_lastWeekTalk: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      line('지난주에 사 놓고 오늘 처음 꺼낸 것도 있어.', '나')
    ], [action('d14_noticePassingParent', '옆 복도를 지나는 부모 보기', 'd14_parentPassing')], {...visit, visual: 'last-week-ingredients-story', scriptRef: 263}),

    d14_parentPassing: n('day14hallSeated', '친구 집 · 옆 복도', [
      '옆 복도에서 친구의 부모가 세탁 바구니를 들고 지나간다.'
    ], [action('d14_drawKnees', '무릎을 당겨 자리 내주기', 'd14_kneesDrawn', 'd14_kneesDrawn', [.46, .81])], {...passing, visual: 'friend-parent-carries-separate-basket', scriptRef: 265}),

    d14_kneesDrawn: n('day14hallSeated', '친구 집 · 통로 옆', [
      '무릎을 당겨 자리를 내준다.'
    ], [action('d14_letParentPass', '지나갈 자리 내주고 있기', 'd14_parentThanks', 'd14_parentPassed')], {...drawn, visual: 'knees-drawn-for-parent-to-pass', scriptRef: 265}),

    d14_parentThanks: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      '부모가 고맙다고 하고 지나간다.'
    ], [action('d14_mentionLunchPlan', '내일 도시락 이야기하기', 'd14_lunchPlan')], {...parentPassed, visual: 'parent-thanks-indirectly-and-passes', scriptRef: 265}),

    d14_lunchPlan: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      line('내일은 냉장고에 있는 걸로 도시락을 싸 볼까 했는데.', '나')
    ], [action('d14_pauseBeforeNextLine', '잠깐 말을 멈추기', 'd14_pause')], {...parentPassed, visual: 'unfinished-lunchbox-plan', scriptRef: 267}),

    d14_pause: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      '다음 말은 조금 뒤에 이어진다.'
    ], [action('d14_addMorningCaveat', '조금 뒤 말 이어가기', 'd14_morningCaveat')], {...parentPassed, visual: 'pause-between-two-lunchbox-lines', scriptRef: 269}),

    d14_morningCaveat: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      line('아침에 일어나 봐야 알겠다.', '나')
    ], [action('d14_listenAfterStory', '조용한 문 앞에 있기', 'd14_noReply')], {...parentPassed, visual: 'morning-plan-still-unsettled', scriptRef: 271}),

    d14_noReply: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      '친구에게서 대답은 없다.'
    ], [action('d14_stayBriefly', '잠깐 더 앉아 있기', 'd14_stayQuiet', 'd14_stayedQuiet')], {...parentPassed, visual: 'no-friend-reply-today', scriptRef: 273}),

    d14_stayQuiet: n('day14hallSeated', '친구 집 · 문 옆에 앉아서', [
      '잠깐 더 앉아 있다.'
    ], [action('d14_standUp', '자리에서 일어나기', 'd14_standUp', 'd14_stoodUp')], {...parentPassed, visual: 'briefly-stays-with-knees-drawn', scriptRef: 273}),

    d14_standUp: n('day14hallStanding', '친구 집 · 일어나서', [
      '자리에서 일어난다.'
    ], [action('d14_returnHome', '집으로 돌아가기', 'd14_home')], {
      ...parentPassed, visual: 'stand-after-quiet-visit', posture: 'standing', kneesState: 'none', bagPosition: 'shoulder', bagState: 'carried', bagGrounded: false, scriptRef: 273
    }),

    d14_home: n('day14kitchen', '집 · 다음 날 준비', [
      '집에서 빈 도시락통을 꺼내려 한다.'
    ], [action('d14_takeLunchboxOut', '빈 도시락통 꺼내기', 'd14_lunchboxOut', 'd14_lunchboxTakenOut')], {...returned, visual: 'home-before-lunchbox-preparation', scriptRef: 277}),

    d14_lunchboxOut: n('day14kitchen', '집 · 빈 도시락통', [
      '빈 도시락통을 꺼낸다.'
    ], [action('d14_considerPacking', '재료를 옮겨 담을지 생각하기', 'd14_hesitate', 'd14_packingConsidered')], {...lunchboxOut, visual: 'empty-body-and-separate-lid', scriptRef: 277}),

    d14_hesitate: n('day14kitchen', '집 · 빈 도시락통 앞', [
      '재료를 옮겨 담을지 망설인다.'
    ], [action('d14_washLidOnly', '뚜껑만 씻기', 'd14_lidWashed', 'd14_lidWashed', [.65, .63])], {...lunchboxOut, visual: 'no-ingredients-added-to-lunchbox', scriptRef: 277}),

    d14_lidWashed: n('day14sink', '집 · 씻은 뚜껑', [
      '뚜껑만 씻는다.'
    ], [action('d14_setLidToDry', '씻은 뚜껑 말려 두기', 'd14_lidDrying', 'd14_lidSetToDry', [.53, .65])], {...lidWashed, visual: 'lid-washed-body-stays-empty-on-table', scriptRef: 277}),

    d14_lidDrying: n('day14home', '집 · 말려 둔 뚜껑', [
      '씻은 뚜껑을 말려 둔다.'
    ], [action('d14_openAlarm', '휴대폰 알람 보기', 'd14_alarm')], {...drying, visual: 'lid-drying-beside-empty-lunchbox', scriptRef: 277}),

    d14_alarm: n('day14home', '집 · 내일 알람', [
      '내일 알람을 본다.'
    ], [action('d14_setEarlierAlarm', '평소보다 조금 일찍 맞추기', 'd14_alarmEarlier', 'd14_alarmEarlier')], {...phone, visual: 'same-phone-before-earlier-alarm', scriptRef: 277}),

    d14_alarmEarlier: n('day14home', '집 · 내일 알람', [
      '알람을 평소보다 조금 일찍 맞춘다.'
    ], [action('d14_finishDay', '준비한 것을 그대로 두기', 'd14_end', 'd14_dayFinished')], {...phone, visual: 'earlier-alarm-without-exact-time', alarmTiming: 'earlier-than-usual', scriptRef: 277}),

    d14_end: n('day14home', '집 · 아직 빈 도시락통', [
      '아직 도시락은 비어 있다.'
    ], [action('d14_title', '처음 화면으로', '@title'), action('d14_log', '지나온 말들 보기', '@log')], {
      ...phone, visual: 'small-plan-not-yet-packed', alarmTiming: 'earlier-than-usual', end: true, scriptRef: 279
    })
  });

  if (!STORY.d13_end.actions.some(item => item.id === 'd14_nextDay')) {
    STORY.d13_end.actions.push(action('d14_nextDay', '다음 날로', 'd14_fridge'));
  }
})();
