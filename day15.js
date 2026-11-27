/* Staged Monday adaptation of the existing day-fifteen script.
   The same empty lunchbox stays home, the coworker owns the wallet,
   and the friend's three spoken replies are separate from phone messages. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const message = '도시락은 못 쌌어. 그걸로 저녁 먹었어.';
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '15일차 · 월요일', dayIndex: 15, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    lightLevel: 'day', homeFocus: 'room', posture: null, kneesState: 'none', handPose: null, handOwner: 'protagonist',
    bagPosition: 'home-floor', bagState: 'resting', bagZip: 'closed', bagGrounded: true,
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false, notificationsOff: true,
    incomingText: null, friendReply: null, messageText: null, messageAttachment: null, galleryItems: [],
    draftText: '', messageDraft: false, canSend: false, canReply: false, dinnerMessageSent: false,
    videoListId: 'day13-playlist', videoId: 'day13-selected-video', videoPhase: 'watched-briefly', videoPosition: 'after-opening', videoPlaying: false,
    videoContent: null, videoTitle: null, videoDuration: null, videoExternalUrl: null,
    alarmSet: true, alarmTiming: 'earlier-than-usual', alarmPhase: 'inactive', alarmSnoozeCount: 1,
    alarmExactTime: null, alarmOffsetMinutes: null, alarmSnoozeMinutes: null,
    fridgeOpen: false,
    frontContainerId: 'day14-front-container', frontContainerOwner: 'protagonist', frontContainerState: 'closed',
    frontContainerPosition: 'front-shelf', frontContainerVisible: false,
    backContainerId: 'day14-back-container', backContainerOwner: 'protagonist', backContainerState: 'closed',
    backContainerPosition: 'visible-shelf', backContainerVisible: false, backContainerDiscovered: true,
    ingredientsOrigin: 'day7-shopping', ingredientsState: 'part-used', remainingIngredientsPosition: 'visible-shelf',
    ingredientNames: [], storageDays: null, remainingAmount: null,
    memoId: 'day14-fridge-note', memoState: 'checked', memoPosition: 'fridge-door', memoVisible: false, memoContent: null,
    lunchboxId: 'day14-empty-lunchbox', lunchboxOwner: 'protagonist', lunchboxPosition: 'table',
    lunchboxVisible: false, lunchboxEmpty: true, lunchboxBodyWashedToday: false, lunchboxPacked: false,
    lidId: 'day14-lunchbox-lid', lidOwner: 'protagonist', lidPosition: 'drying-place',
    lidState: 'previously-washed', lidVisible: false, lidWashedPreviously: true, lidWashedToday: false, lidDrying: null,
    coworkerBagId: 'day15-coworker-bag', coworkerBagOwner: 'coworker', coworkerBagPosition: 'offscreen',
    coworkerBagState: 'resting', coworkerBagVisible: false,
    coworkerWalletId: 'day15-coworker-wallet', coworkerWalletOwner: 'coworker', coworkerWalletPosition: 'in-bag',
    coworkerWalletState: 'not-shown', coworkerWalletVisible: false, coworkerHandPose: null,
    coworkerSmileVisible: false, coworkerSmileNarrated: false, paymentMade: false,
    lunchChooser: null, lunchState: 'not-eaten', lunchMenu: null, lunchFoodVisible: false,
    dinnerState: 'not-eaten', dinnerMenu: null, dinnerFoodVisible: false,
    friendVoice: null, friendUtterances: 0, exhaleCount: 0,
    parentBasketId: 'day14-friend-parent-basket', parentBasketOwner: 'friend-parent',
    parentBasketPhase: 'previous-day-passed', parentBasketPosition: 'offscreen', parentBasketVisible: false,
    parentThanksCount: 0,
    newDetergentId: 'day13-small-detergent', newDetergentOwner: 'protagonist', newDetergentState: 'unopened',
    newDetergentPosition: 'washer-side', newDetergentSelected: true, newDetergentVisible: false,
    oldDetergentId: 'existing-empty-detergent', oldDetergentOwner: 'protagonist', oldDetergentState: 'empty',
    oldDetergentPosition: 'offscreen', oldDetergentVisible: false, oldDetergentDisposed: false,
    detergentCapacity: null, detergentBrand: null, detergentRefilled: false, washerRunning: false,
    tissueId: 'day13-bulky-tissue', tissueOwner: 'protagonist', tissueState: 'wrapped', tissuePosition: 'room', tissueVisible: false,
    tissueRollCount: null, tissueBrand: null,
    packageId: 'day9-delivery-box', packageState: 'folded', packagePosition: 'recycling-area', packageVisible: false,
    newCableId: 'day9-short-cable', newCablePosition: 'desk', newCablePowerConnected: true, newCablePhoneConnected: false,
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', homePropsVisible: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed', ...extra
  });
  const morningTable = {lunchboxVisible: true, lidVisible: true};
  const bagTaken = {...morningTable, bagPosition: 'shoulder', bagState: 'carried', bagGrounded: false};
  const morningFridge = {...bagTaken, lunchboxVisible: false, lidVisible: false};
  const office = {bagPosition: 'office-side', bagState: 'resting', coworkerBagPosition: 'coworker-desk-side', coworkerBagVisible: false};
  const searching = {...office, coworkerBagState: 'open', coworkerBagVisible: true, coworkerWalletPosition: 'bag-opening', coworkerWalletState: 'searching',
    coworkerWalletVisible: true, coworkerHandPose: 'wallet-search', coworkerSmileNarrated: true};
  const afterLunch = {lunchChooser: 'coworker', lunchState: 'eaten', coworkerBagPosition: 'offscreen', coworkerWalletPosition: 'offscreen', coworkerWalletState: 'search-shown'};
  const visit = {...afterLunch, journeyStage: '문 앞', lightLevel: 'evening', posture: 'seated', kneesState: 'resting',
    door: 'closed', bagPosition: 'floor-wall', bagState: 'upright'};
  const firstReply = {...visit, friendUtterances: 1};
  const secondReply = {...visit, friendUtterances: 2};
  const thirdReply = {...visit, friendUtterances: 3};
  const breathed = {...thirdReply, exhaleCount: 1};
  const home = {...afterLunch, journeyStage: '귀가', lightLevel: 'evening', friendUtterances: 3, exhaleCount: 1,
    lunchboxVisible: true, lidVisible: true};
  const stored = {...home, homeFocus: 'cupboard', lunchboxPosition: 'cupboard', lidPosition: 'cupboard'};
  const dinner = {...stored, homeFocus: 'room', lunchboxVisible: false, lidVisible: false,
    dinnerState: 'eaten', ingredientsState: 'used-for-dinner', remainingAmount: null};
  const phone = {...dinner, phonePosition: 'hand', phoneMode: 'friend-message', phoneTarget: '친구', messageText: message};

  Object.assign(window.STORY, {
    d15_alarm: n('day15home', '집 · 아침 알람', [
      '알람이 울린다.'
    ], [action('d15_snoozeAlarm', '알람 한 번 미루기', 'd15_alarmSnoozed', 'd15_alarmSnoozed')], {
      visual: 'same-earlier-alarm-rings', phonePosition: 'hand', phoneMode: 'alarm', alarmPhase: 'ringing', alarmSnoozeCount: 0, scriptRef: 285
    }),
    d15_alarmSnoozed: n('day15home', '집 · 한 번 미룬 알람', [
      '알람을 한 번 미룬다.'
    ], [action('d15_getUp', '일어나기', 'd15_lunchboxMorning', 'd15_gotUp')], {
      visual: 'alarm-snoozed-once', phonePosition: 'hand', phoneMode: 'alarm', alarmPhase: 'snoozed', scriptRef: 285
    }),
    d15_lunchboxMorning: n('day15home', '집 · 아침 식탁', [
      '식탁 위에는 씻어 둔 도시락통이 있다.'
    ], [action('d15_takeBagOnly', '가방만 챙기기', 'd15_bagTaken', 'd15_bagTaken', [.79, .74])], {
      ...morningTable, visual: 'same-empty-lunchbox-left-on-table', scriptRef: 285
    }),
    d15_bagTaken: n('day15home', '집 · 출근 준비', [
      '출근할 시간이 가까워 가방만 챙긴다.'
    ], [action('d15_openFridge', '냉장고 열기', 'd15_fridgeOpened', 'd15_fridgeOpened', [.20, .40])], {
      ...bagTaken, visual: 'bag-only-lunchbox-stays-home', scriptRef: 285
    }),
    d15_fridgeOpened: n('day15fridge', '집 · 아침 냉장고', [
      '냉장고를 연다.'
    ], [action('d15_closeFridge', '냉장고 닫고 오늘은 회사에서 먹기로 하기', 'd15_fridgeClosed', 'd15_companyLunchChosen', [.69, .48])], {
      ...morningFridge, visual: 'same-rearranged-fridge-no-packing', fridgeOpen: true, frontContainerVisible: true, backContainerVisible: true, memoVisible: true, scriptRef: 285
    }),
    d15_fridgeClosed: n('day15home', '집 · 나가기 전', [
      '냉장고를 닫고, 오늘은 회사에서 먹기로 한다.'
    ], [action('d15_goToLunchBreak', '회사 점심시간으로', 'd15_coworkerQuestion')], {
      ...bagTaken, visual: 'lunchbox-remains-on-table-as-fridge-closes', scriptRef: 285
    }),
    d15_coworkerQuestion: n('day15office', '회사 · 점심시간', [
      '점심시간에 동료가 무엇을 먹을지 묻는다.'
    ], [action('d15_askWhy', '동료에게 묻기', 'd15_whyAskMe')], {...office, visual: 'coworker-menu-question-indirect', scriptRef: 287}),
    d15_whyAskMe: n('day15office', '회사 · 동료와', [line('왜 맨날 저한테 물어봐요?', '나')],
      [action('d15_hearUncertainty', '동료의 대답 듣기', 'd15_coworkerUnsure')], {...office, visual: 'protagonist-asks-about-menu-question', scriptRef: 289}),
    d15_coworkerUnsure: n('day15office', '회사 · 동료와', [line('저도 모르겠어서요.', '동료')],
      [action('d15_replyUnsure', '대답하기', 'd15_ownUnsure')], {...office, visual: 'coworker-does-not-know-either', scriptRef: 291}),
    d15_ownUnsure: n('day15office', '회사 · 동료와', [line('저도 모르는데요.', '나')],
      [action('d15_hearReason', '동료의 말 듣기', 'd15_coworkerReason')], {...office, visual: 'both-unsure-about-lunch', scriptRef: 293}),
    d15_coworkerReason: n('day15office', '회사 · 동료와', [line('남이 골라 주면 맛없어도 덜 억울하잖아요.', '동료')],
      [action('d15_lookCoworker', '동료 보기', 'd15_lookCoworker')], {...office, visual: 'coworker-reason-for-asking', scriptRef: 295}),
    d15_lookCoworker: n('day15office', '회사 · 동료의 자리', [
      '동료를 본다.'
    ], [action('d15_noticeWalletSearch', '동료의 가방 쪽 보기', 'd15_walletSearching', 'd15_coworkerWalletNoticed', [.60, .63])], {...office, visual: 'gaze-turns-to-coworker', scriptRef: 297}),
    d15_walletSearching: n('day15office', '회사 · 동료의 가방', [
      '동료는 웃으면서 가방에서 지갑을 찾는다.'
    ], [action('d15_hearCoworkerChoice', '동료의 말 듣기', 'd15_coworkerChooses')], {...searching, visual: 'coworker-searches-own-wallet', scriptRef: 297}),
    d15_coworkerChooses: n('day15office', '회사 · 동료와', [line('오늘은 제가 고를게요. 대신 맛없다고 하지 말기.', '동료')],
      [action('d15_goEatLunch', '동료와 회사 밖에서 점심 먹기', 'd15_lunch', 'd15_lunchEaten')], {...searching, visual: 'coworker-chooses-without-fixed-menu', lunchChooser: 'coworker', scriptRef: 299}),
    d15_lunch: n('day15lunch', '회사 밖 · 점심', [
      '동료와 회사 밖으로 나가 점심을 먹는다.'
    ], [action('d15_visitFriend', '친구 집에서 오늘 이야기하기', 'd15_coworkerStory', 'd15_visitStarted')], {
      ...afterLunch, visual: 'ordinary-lunch-with-menu-out-of-frame', bagPosition: 'offscreen', bagState: 'offscreen', scriptRef: 301
    }),
    d15_coworkerStory: n('day15hallSeated', '친구 집 · 문 옆에 앉아서', [line('그 사람이 왜 맨날 물어보는지 알았어.', '나')],
      [action('d15_shareReason', '동료 이야기 이어가기', 'd15_sharedReason')], {...visit, visual: 'first-line-before-friend-reply', scriptRef: 305}),
    d15_sharedReason: n('day15hallSeated', '친구 집 · 문 옆에 앉아서', [line('남이 골라 주면 맛없어도 덜 억울하대.', '나')],
      [action('d15_hearFirstReply', '친구의 말 듣기', 'd15_friendFirst')], {...visit, visual: 'second-line-before-friend-reply', scriptRef: 307}),
    d15_friendFirst: n('day15hallSeated', '친구 집 · 문 앞', [line('너도 그러잖아.', '친구')],
      [action('d15_askMe', '되묻기', 'd15_me')], {...firstReply, visual: 'friend-first-spoken-reply', friendVoice: '너도 그러잖아.', scriptRef: 311}),
    d15_me: n('day15hallSeated', '친구 집 · 문 앞', [line('내가?', '나')],
      [action('d15_hearSecondReply', '친구의 말 듣기', 'd15_friendSecond')], {...firstReply, visual: 'protagonist-asks-me', scriptRef: 313}),
    d15_friendSecond: n('day15hallSeated', '친구 집 · 문 앞', [line('아무거나 먹는다고.', '친구')],
      [action('d15_sayAllFine', '대답하기', 'd15_allFine')], {...secondReply, visual: 'friend-second-spoken-reply', friendVoice: '아무거나 먹는다고.', scriptRef: 315}),
    d15_allFine: n('day15hallSeated', '친구 집 · 문 앞', [line('나는 진짜 다 괜찮아서 그러는데.', '나')],
      [action('d15_pause', '잠시 조용히 있기', 'd15_quiet', 'd15_quietPause')], {...secondReply, visual: 'protagonist-explains-own-anything', scriptRef: 317}),
    d15_quiet: n('day15hallSeated', '친구 집 · 문 앞', [
      '잠시 조용해진다.'
    ], [action('d15_hearThirdReply', '잠시 뒤 친구의 말 듣기', 'd15_friendThird')], {...secondReply, visual: 'pause-before-third-friend-line', scriptRef: 319}),
    d15_friendThird: n('day15hallSeated', '친구 집 · 문 앞', [line('그러다가 다른 거 먹자고 하잖아.', '친구')],
      [action('d15_exhaleOnce', '대꾸하려다 숨 한 번 내쉬기', 'd15_exhale', 'd15_exhaledOnce')], {...thirdReply, visual: 'friend-third-spoken-reply', friendVoice: '그러다가 다른 거 먹자고 하잖아.', scriptRef: 321}),
    d15_exhale: n('day15hallSeated', '친구 집 · 문 앞', [
      '대꾸하려다가 숨을 한 번 내쉰다.'
    ], [action('d15_answerSometimes', '짧게 대답하기', 'd15_sometimes')], {...breathed, visual: 'one-exhale-before-short-answer', scriptRef: 323}),
    d15_sometimes: n('day15hallSeated', '친구 집 · 문 앞', [line('가끔 그러지.', '나')],
      [action('d15_returnHome', '집으로 돌아가기', 'd15_home', 'd15_visitFinished')], {...breathed, visual: 'short-answer-without-specific-memory', scriptRef: 325}),
    d15_home: n('day15home', '집 · 식탁 위 도시락통', [
      '식탁 위의 도시락통을 본다.'
    ], [action('d15_storeLunchbox', '도시락통을 찬장에 넣기', 'd15_lunchboxStored', 'd15_lunchboxStored', [.43, .66])], {...home, visual: 'same-empty-lunchbox-after-work', scriptRef: 331}),
    d15_lunchboxStored: n('day15home', '집 · 찬장', [
      '식탁 위의 도시락통을 찬장에 넣는다.'
    ], [action('d15_eatDinner', '냉장고에 남은 것으로 저녁 먹기', 'd15_dinner', 'd15_dinnerEaten')], {...stored, visual: 'same-empty-lunchbox-stored-in-cupboard', scriptRef: 331}),
    d15_dinner: n('day15home', '집 · 저녁을 먹은 뒤', [
      '냉장고에 남은 것으로 저녁을 먹는다.'
    ], [action('d15_writeDinnerMessage', '친구에게 문자 쓰기', 'd15_messageDraft')], {...dinner, visual: 'dinner-from-fridge-without-fixed-menu', scriptRef: 331}),
    d15_messageDraft: n('day15home', '집 · 친구에게 쓸 문자', [line(message, '보낼 문자')],
      [action('d15_sendDinnerMessage', '친구에게 문자 보내기', 'd15_end', 'd15_messageSent')], {...phone, visual: 'dinner-message-draft', messageDraft: true, draftText: message, canSend: true, scriptRef: 333}),
    d15_end: n('day15home', '집 · 저녁 뒤 보낸 문자', [line(message, '내가 보낸 문자')],
      [action('d15_title', '처음 화면으로', '@title'), action('d15_log', '지나온 말들 보기', '@log')], {...phone, visual: 'one-dinner-message-sent-no-reply', dinnerMessageSent: true, end: true, scriptRef: 333})
  });

  if (!STORY.d14_end.actions.some(item => item.id === 'd15_nextDay')) {
    STORY.d14_end.actions.push(action('d15_nextDay', '다음 날로', 'd15_alarm'));
  }
})();
