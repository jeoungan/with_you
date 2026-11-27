/* Preparation only: the existing Thursday rain, with today's independent rain slot.
   The day-three rain object/fact and every previous completion record remain intact. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  // Reuse the explicit final prop history, then replace all current-day activity below.
  const history = {...STORY.d17_end};
  for (const key of ['scene', 'location', 'lines', 'actions', 'day', 'dayIndex', 'visual', 'scriptRef', 'end']) delete history[key];
  const n = (scene, location, lines, actions, extra = {}) => ({
    ...history, scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '18일차 · 목요일', dayIndex: 18, journeyStage: '일상', end: false,
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    lightLevel: 'day', homeFocus: 'room', posture: null, kneesState: 'none', gaze: null, door: null,
    handPose: null, handOwner: 'protagonist', handWet: false,
    bagPosition: 'home-table', bagState: 'resting', bagZip: 'open', bagGrounded: true, bagHandleState: 'resting',
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false,
    phoneScreenState: 'idle', phoneScreenOn: false, notificationsOff: true,
    incomingText: null, friendReply: null, messageText: null, messageAttachment: null, galleryItems: [],
    draftText: '', messageDraft: false, draftErased: false, canSend: false, canReply: false, arrivalMessageSent: false,
    weatherNoticeId: 'day18-weather-notice', weatherNoticeVisible: false,
    weatherNoticeText: null, weatherExactTime: null, weatherLocation: null, weatherTemperature: null,
    umbrellaId: 'day18-own-umbrella', umbrellaOwner: 'protagonist', umbrellaState: 'closed',
    umbrellaPosition: 'home-table', umbrellaVisible: true, umbrellaWet: false, umbrellaDripping: false,
    umbrellaBrand: null, umbrellaPurchaseDate: null, umbrellaZipCaught: false, zipCatchCount: 0,
    borrowedUmbrellaStatus: 'returned', umbrellaDamage: null, bagDamage: null,
    towelId: 'day18-friend-house-towel', towelOwner: 'friend-house', towelState: 'unused-today',
    towelPosition: 'entry-drying-place', towelVisible: false, towelIdentityWithEarlier: null,
    parentGuidanceCount: 0, parentGuidanceDirectQuote: null, handsDried: false,
    exitState: 'construction', routeStage: 'home', shopId: 'day10-small-bakery',
    shopVisible: false, shopLights: null, shopPurchase: false, rainAmbient: false,
    rainStateKey: 'rainDay18', rainDestination: 'friend-entry', rainResultSource: 'rainDay18',
    requiredRainDay18: null, expectedRainWetness: null, currentWetness: null,
    friendVoice: null, friendUtterances: 0, replyGap: false, forcedWaitSeconds: null,
    apologyToday: false, apologyPreviously: true, apologyAccepted: null, reassuranceRequested: false,
    documentPhase: 'ordinary-work', documentVisible: false, screenOrientation: 'offscreen',
    coworkerConfirmationCount: 0, documentPreviouslyConfirmed: true,
    threadVisible: false, currentCupState: 'washed', currentCupVisible: false,
    currentCupUnwashedSince: 'day16', currentCupWashedPreviously: true, currentCupWashedToday: false,
    dishesPhase: 'previously-washed', dishTypes: [], dishCount: null,
    homePropsVisible: false, ...extra
  });
  const packed = {umbrellaPosition: 'bag', umbrellaVisible: false, bagZip: 'closed'};
  const commute = {...packed, lightLevel: 'evening', journeyStage: '길 위', bagPosition: 'shoulder',
    bagState: 'carried', bagGrounded: false, routeStage: 'office-exit'};
  const freed = {...commute, umbrellaPosition: 'hand', umbrellaVisible: true, umbrellaZipCaught: false,
    zipCatchCount: 1, handPose: 'umbrella-grip'};
  const outside = {...freed, routeStage: 'outside'};
  const open = {...outside, umbrellaState: 'open', routeStage: 'familiar-route', rainAmbient: true};
  const wet = {...open, umbrellaWet: true, umbrellaDripping: true, handWet: true, routeStage: 'opposite-exit'};
  const reached = {...wet, journeyStage: '문 앞', routeStage: 'friend-entry', shopVisible: false,
    requiredRainDay18: 'complete', umbrellaPosition: 'hand', posture: 'standing'};
  const folded = {...reached, umbrellaState: 'closed-wet'};
  const guided = {...folded, parentGuidanceCount: 1, umbrellaPosition: 'entry-stand', umbrellaVisible: true,
    handPose: null, towelVisible: true};
  const dried = {...guided, handWet: false, handsDried: true, towelState: 'used-for-hands'};
  const visit = {...dried, posture: 'seated', kneesState: 'resting', gaze: 'door', door: 'closed',
    bagPosition: 'floor-wall', bagState: 'upright', bagGrounded: true,
    umbrellaVisible: false, towelVisible: false, handPose: null};

  Object.assign(window.STORY, {
    d18_weather: n('day18home', '집 · 날씨 안내', ['날씨 안내를 본다. 집에 있는 자기 우산을 챙긴다.'],
      [action('d18_packOwnUmbrella', '자기 우산을 가방에 넣기', 'd18_umbrellaPacked', 'd18_ownUmbrellaPacked', [.58, .70])],
      {visual: 'weather-and-own-umbrella', phonePosition: 'hand', phoneMode: 'weather-notice',
        phoneScreenState: 'weather-notice', phoneScreenOn: true, weatherNoticeVisible: true, scriptRef: 413}),
    d18_umbrellaPacked: n('day18home', '집 · 가방 속 우산', ['자기 우산을 가방에 넣는다. 지난번 빌린 우산은 이미 돌려준 상태다.'],
      [action('d18_leaveOffice', '회사에서 나오기', 'd18_zipCaught', 'd18_zipCaught')],
      {...packed, visual: 'own-umbrella-packed-borrowed-returned', scriptRef: 413}),
    d18_zipCaught: n('day18officeExit', '회사 밖으로 · 걸린 손잡이', ['회사에서 나올 때 우산 손잡이가 가방 지퍼에 걸려 한 번 멈춘다.'],
      [action('d18_freeUmbrellaHandle', '걸린 손잡이 빼기', 'd18_zipFreed', 'd18_umbrellaFreed', [.58, .66])],
      {...commute, visual: 'own-umbrella-handle-caught-on-bag-zip', umbrellaPosition: 'bag-zip',
        umbrellaVisible: true, umbrellaZipCaught: true, zipCatchCount: 1, bagZip: 'partly-open',
        handPose: 'umbrella-zip-release', scriptRef: 413}),
    d18_zipFreed: n('day18officeExit', '회사 밖으로 · 뺀 손잡이', ['걸린 손잡이를 빼고 우산을 든다.'],
      [action('d18_goOutside', '우산을 들고 밖으로', 'd18_outside')],
      {...freed, visual: 'same-umbrella-handle-released-once', scriptRef: 413}),
    d18_outside: n('day18route', '회사 밖 · 자기 우산', ['이번에는 우산을 챙긴 채 같은 길로 나선다.'],
      [action('d18_followFamiliarRoute', '같은 길로 가기', 'd18_constructionExit', 'd18_familiarRouteTaken')],
      {...outside, visual: 'own-umbrella-before-opening-outside', scriptRef: 415}),
    d18_constructionExit: n('day18route', '지하철 · 공사 중인 출구', ['지하철 출구 공사는 아직 끝나지 않았다.'],
      [action('d18_takeOppositeExit', '반대쪽 출구로 나와 우산 펴기', 'd18_oppositeExit', 'd18_oppositeExitTaken')],
      {...outside, visual: 'same-exit-still-under-construction', routeStage: 'construction-exit', umbrellaVisible: false, scriptRef: 415}),
    d18_oppositeExit: n('day18route', '반대쪽 출구 · 비 오는 길', ['반대쪽 출구로 나와 길을 걷는다.'],
      [action('d18_noticeBakeryRain', '빵집 창과 우산 끝 바라보기', 'd18_bakeryRain', 'd18_bakeryRainSeen')],
      {...wet, visual: 'same-opposite-route-in-rain', scriptRef: 415}),
    d18_bakeryRain: n('day18route', '빵집 앞 · 비친 불빛', ['빵집 창에 비친 불빛과 우산 끝에서 떨어지는 물을 본다.'],
      [action('d18_enterRainWalk', '비 오는 길 걷기', 'd18_rain', 'd18_rainWalkStarted')],
      {...wet, visual: 'rain-light-on-same-bakery-window', shopVisible: true, shopLights: 'on', scriptRef: 415}),
    d18_rain: n('day18rain', '친구 집으로 · 빗길', ['우산을 들고 발앞의 물을 살피며 친구 집으로 걷는다.'], [],
      {...wet, visual: 'today-rain-walk-independent-of-day-three', routeStage: 'rain-walk',
        minigame: 'rain', rainCompletionFlag: 'd18_rainWalkFinished',
        minigameNextByWetness: {shoes: 'd18_shoesResult', socks: 'd18_socksResult'}, scriptRef: 417}),
    d18_shoesResult: n('day18entry', '친구 집 · 현관에 도착해서', ['신발에 물기가 남아 있다.'],
      [action('d18_foldAfterShoes', '현관에서 우산 접기', 'd18_umbrellaFolded', 'd18_ownUmbrellaFolded', [.65, .69])],
      {...reached, visual: 'today-shoes-wetness-result', expectedRainWetness: 'shoes', currentWetness: 'shoes', scriptRef: 417}),
    d18_socksResult: n('day18entry', '친구 집 · 현관에 도착해서', ['신발 안쪽까지 물이 스며 양말이 젖어 있다.'],
      [action('d18_foldAfterSocks', '현관에서 우산 접기', 'd18_umbrellaFolded', 'd18_ownUmbrellaFolded', [.65, .69])],
      {...reached, visual: 'today-socks-wetness-result', expectedRainWetness: 'socks', currentWetness: 'socks', scriptRef: 417}),
    d18_umbrellaFolded: n('day18entry', '친구 집 · 접은 우산', ['친구 집 현관에서 우산을 접는다.'],
      [action('d18_hearParentGuidance', '물기 닦을 자리 안내받기', 'd18_parentGuidance', 'd18_parentGuidanceHeard')],
      {...folded, visual: 'own-umbrella-folded-at-friend-entry', scriptRef: 421}),
    d18_parentGuidance: n('day18entry', '친구 집 · 물기 닦을 자리', ['친구의 부모가 물기를 닦을 자리를 알려 준다.'],
      [action('d18_dryHands', '젖은 손 닦기', 'd18_handsDried', 'd18_handsDried', [.44, .70])],
      {...guided, visual: 'parent-guidance-without-invented-direct-quote', scriptRef: 421}),
    d18_handsDried: n('day18entry', '친구 집 · 닦은 손', ['젖은 손을 닦는다.'],
      [action('d18_sitByDoor', '문 앞에 앉기', 'd18_seated', 'd18_seated')],
      {...dried, visual: 'dry-hands-with-friend-house-towel', handPose: 'dry-hands', scriptRef: 421}),
    d18_seated: n('day18hallSeated', '친구 집 · 문 옆에 앉아서', ['문 앞에 앉는다.'],
      [action('d18_sayHello', '왔다는 말 건네기', 'd18_hello')],
      {...visit, visual: 'seated-after-drying-hands', scriptRef: 421}),
    d18_hello: n('day18hallSeated', '친구 집 · 문 앞', [line('나 왔어.', '나')],
      [action('d18_hearWindowRain', '창문 쪽 빗소리 듣기', 'd18_rainHeard', 'd18_windowRainHeard')],
      {...visit, visual: 'hello-before-weather-question', scriptRef: 423}),
    d18_rainHeard: n('day18hallSeated', '친구 집 · 창문 쪽 빗소리', ['빗소리가 집 안 창문 쪽에서 들린다.'],
      [action('d18_hearFriendQuestion', '친구의 말 듣기', 'd18_friendQuestion')],
      {...visit, visual: 'window-rain-before-friend-voice', scriptRef: 425}),
    d18_friendQuestion: n('day18hallSeated', '친구 집 · 문 안쪽', [line('밖에 비 와?', '친구')],
      [action('d18_answerRain', '지금 비 이야기하기', 'd18_rainAnswer', 'd18_rainQuestionAnswered')],
      {...visit, visual: 'first-original-weather-question', friendVoice: '밖에 비 와?', friendUtterances: 1, scriptRef: 427}),
    d18_rainAnswer: n('day18hallSeated', '친구 집 · 문 옆에 앉아서', [line('응. 아까는 조금 왔는데 지금은 더 와.', '나')],
      [action('d18_lookTowardWindow', '창문이 있는 쪽 보기', 'd18_lookWindow', 'd18_windowLooked')],
      {...visit, visual: 'original-rain-answer-independent-of-wetness', friendUtterances: 1, scriptRef: 429}),
    d18_lookWindow: n('day18hallSeated', '친구 집 · 창문이 있는 쪽', ['창문이 있는 쪽을 본다.'],
      [action('d18_hearFriendExplanation', '이어지는 친구의 말 듣기', 'd18_friendExplains')],
      {...visit, visual: 'gaze-toward-window-between-friend-lines', gaze: 'window', friendUtterances: 1, scriptRef: 431}),
    d18_friendExplains: n('day18hallSeated', '친구 집 · 문 안쪽', [line('소리는 나는데 얼마나 오는지 모르겠어서.', '친구')],
      [action('d18_describeUmbrellaDrops', '우산 끝의 물 이야기하기', 'd18_umbrellaAnswer', 'd18_rainDescribed')],
      {...visit, visual: 'second-original-weather-line', gaze: 'window', friendVoice: '소리는 나는데 얼마나 오는지 모르겠어서.', friendUtterances: 2, scriptRef: 433}),
    d18_umbrellaAnswer: n('day18hallSeated', '친구 집 · 문 옆에 앉아서', [line('우산 끝에서 계속 떨어질 정도.', '나')],
      [action('d18_pauseBeforeOwnUmbrella', '잠깐 말 멈추기', 'd18_pause', 'd18_pauseBeforeOwnUmbrella')],
      {...visit, visual: 'original-umbrella-rain-description', friendUtterances: 2, scriptRef: 435}),
    d18_pause: n('day18hallSeated', '친구 집 · 잠깐 뒤', ['잠깐 뒤 말을 덧붙인다.'],
      [action('d18_mentionOwnUmbrella', '자기 우산 가져온 말 덧붙이기', 'd18_ownUmbrellaLine', 'd18_ownUmbrellaMentioned')],
      {...visit, visual: 'unforced-pause-before-own-umbrella-line', replyGap: true, friendUtterances: 2, scriptRef: 437}),
    d18_ownUmbrellaLine: n('day18hallSeated', '친구 집 · 문 옆에 앉아서', [line('오늘은 내 우산 가져왔어.', '나')],
      [action('d18_leaveRainSound', '빗소리 잠깐 듣기', 'd18_end', 'd18_rainSoundLeft')],
      {...visit, visual: 'own-umbrella-original-line-after-pause', friendUtterances: 2, scriptRef: 439}),
    d18_end: n('day18hallSeated', '친구 집 · 남은 빗소리', ['친구의 대답은 더 없다. 두 사람에게 들리는 빗소리가 잠깐 남는다.'],
      [action('d18_title', '처음 화면으로', '@title'), action('d18_log', '지나온 말들 보기', '@log')],
      {...visit, visual: 'shared-rain-without-added-reply-or-apology-resolution', friendUtterances: 2, end: true, scriptRef: 441})
  });

  if (!STORY.d17_end.actions.some(item => item.id === 'd18_nextDay')) {
    STORY.d17_end.actions.push(action('d18_nextDay', '다음 날로', 'd18_weather'));
  }
})();
