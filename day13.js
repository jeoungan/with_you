/* Staged Saturday adaptation of the existing day-thirteen script.
   The short visit ends while standing. The same phone plays an unspecified
   video and later holds a draft which is erased without sending anything. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '13일차 · 토요일', dayIndex: 13, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    lightLevel: 'day', posture: null,
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false, notificationsOff: true,
    incomingText: null, friendReply: null, messageText: null, messageAttachment: null, galleryItems: [],
    draftText: '', messageDraft: false, canSend: false,
    videoListId: 'day13-playlist', videoId: null, videoPhase: 'none', videoPosition: 'none', videoPlaying: false,
    videoContent: null, videoTitle: null, videoDuration: null, videoExternalUrl: null,
    bagPosition: 'shoulder', bagState: 'carried', bagZip: 'closed', bagHandleHeld: false, bagGrounded: false,
    handPose: null, handOwner: 'protagonist',
    newDetergentId: 'day13-small-detergent', newDetergentOwner: 'shop', newDetergentState: 'unopened',
    newDetergentPosition: 'shelf', newDetergentSelected: false, newDetergentVisible: false,
    largeDetergentId: 'day13-large-detergent-candidate', largeDetergentOwner: 'shop', largeDetergentPosition: 'shelf',
    largeDetergentSelected: false, detergentCompareVisible: false,
    oldDetergentId: 'existing-empty-detergent', oldDetergentOwner: 'protagonist', oldDetergentState: 'empty',
    oldDetergentPosition: 'washer-side', oldDetergentVisible: false, oldDetergentDisposed: false,
    detergentCapacity: null, detergentBrand: null, detergentRefilled: false, washerRunning: false,
    tissueId: 'day13-bulky-tissue', tissueOwner: 'shop', tissueState: 'wrapped',
    tissuePosition: 'shelf', tissueVisible: false, tissueRollCount: null, tissueBrand: null,
    friendVoice: null, friendUtterances: 0,
    packageId: 'day9-delivery-box', packageState: 'folded', packagePosition: 'recycling-area', packageVisible: false,
    newCableId: 'day9-short-cable', newCablePosition: 'desk', newCablePowerConnected: true, newCablePhoneConnected: false,
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', homePropsVisible: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed', ...extra
  });
  const bought = {newDetergentOwner: 'protagonist', newDetergentSelected: true, newDetergentPosition: 'carried', tissueOwner: 'protagonist', tissuePosition: 'carried'};
  const stored = {...bought, newDetergentPosition: 'home-stored', tissuePosition: 'home-entrance'};
  const visit = {...stored, journeyStage: '문 앞', door: 'closed', posture: 'standing'};
  const lowering = {...visit, bagPosition: 'lowering', bagState: 'lowering', bagHandleHeld: true, handPose: 'bag-lowering'};
  const paused = {...lowering, bagPosition: 'paused-lowering', bagState: 'paused-lowering', handPose: 'bag-handle-still', friendUtterances: 1};
  const lifted = {...visit, bagPosition: 'hand-lifted', bagState: 'held', bagHandleHeld: true, handPose: 'bag-lifted', friendUtterances: 1};
  const home = {...stored, friendUtterances: 1, tissueVisible: true, posture: 'standing'};
  const tissueInside = {...home, tissuePosition: 'room'};
  const bagDown = {...tissueInside, bagPosition: 'home-floor', bagState: 'resting', bagGrounded: true, posture: null};
  const phoneInHand = {...bagDown, tissueVisible: false, phonePosition: 'hand'};
  const selectedVideo = {...phoneInHand, phoneMode: 'video-playing', videoId: 'day13-selected-video', videoPhase: 'selected', videoPosition: 'past-opening', videoPlaying: true};
  const watched = {videoId: 'day13-selected-video', videoPhase: 'watched-briefly', videoPosition: 'after-opening'};
  const laundry = {...bagDown, ...watched, tissueVisible: false, oldDetergentVisible: true};
  const replaced = {...laundry, oldDetergentPosition: 'offscreen', oldDetergentVisible: false, newDetergentPosition: 'washer-side', newDetergentVisible: true};
  const afterReplacement = {...replaced, newDetergentVisible: false, phonePosition: 'hand', phoneTarget: '친구'};

  Object.assign(window.STORY, {
    d13_errands: n('day13market', '마트 · 생활용품', [
      '떨어진 세제와 휴지를 사러 왔다.'
    ], [action('d13_compareCapacity', '세제 용량 비교하기', 'd13_capacityCompared', 'd13_capacityCompared', [.46, .49])], {
      visual: 'household-supplies', newDetergentVisible: true, detergentCompareVisible: true, tissueVisible: true, scriptRef: 223
    }),

    d13_capacityCompared: n('day13market', '마트 · 세제 앞', [
      '포장에 쓰인 용량을 비교한다.'
    ], [action('d13_chooseSmallDetergent', '작은 세제 고르기', 'd13_smallChosen', 'd13_smallDetergentChosen', [.42, .54])], {
      visual: 'compare-detergent-capacity', newDetergentVisible: true, detergentCompareVisible: true, scriptRef: 223
    }),

    d13_smallChosen: n('day13market', '마트 · 고른 세제', [
      '작은 세제를 고른다.'
    ], [action('d13_takeSupplies', '세제와 휴지 사 들고 나오기', 'd13_tissueBulky', 'd13_suppliesBought')], {
      visual: 'same-small-detergent-chosen', newDetergentSelected: true, newDetergentPosition: 'selected', newDetergentVisible: true, tissueVisible: true, scriptRef: 223
    }),

    d13_tissueBulky: n('day13market', '장본 물건을 들고', [
      '휴지는 생각보다 부피가 크다.'
    ], [action('d13_leaveSuppliesHome', '집에 먼저 두고 나오기', 'd13_suppliesHome', 'd13_suppliesHome')], {
      ...bought, visual: 'bulky-tissue-after-shopping', newDetergentVisible: true, tissueVisible: true, scriptRef: 223
    }),

    d13_suppliesHome: n('day13homeEntry', '집 · 현관', [
      '휴지를 집에 먼저 두었다.'
    ], [action('d13_visitAfternoon', '오후에 친구 집으로 가기', 'd13_arrive')], {
      ...stored, visual: 'same-tissue-left-at-entrance', tissueVisible: true, scriptRef: 223
    }),

    d13_arrive: n('day13hallStanding', '친구 집 · 문 앞', [
      '평소 주말처럼 오후에 친구 집에 들른다. 문 앞에 앉기 전에 가볍게 인사를 한다.'
    ], [action('d13_greet', '인사하기', 'd13_greet', 'd13_greeted')], {...visit, visual: 'arrive-before-sitting', scriptRef: 225}),

    d13_greet: n('day13hallStanding', '친구 집 · 문 앞', [line('나 왔어.', '나')],
      [action('d13_listenQuiet', '잠시 조용한 문 앞에 서 있기', 'd13_quiet')], {...visit, visual: 'greeting-while-standing', scriptRef: 227}),

    d13_quiet: n('day13hallStanding', '친구 집 · 문 앞', [
      '한동안 아무 소리도 없다.'
    ], [action('d13_startLoweringBag', '가방 내려놓기', 'd13_loweringBag', null, [.68, .71])], {...visit, visual: 'quiet-before-lowering-bag', scriptRef: 229}),

    d13_loweringBag: n('day13hallStanding', '친구 집 · 가방을 내려놓다가', [
      '가방을 내려놓을 때 친구가 말한다.'
    ], [action('d13_hearRestRequest', '문 안의 말 듣기', 'd13_friendRest', 'd13_friendRestHeard')], {...lowering, visual: 'bag-lowering-before-voice', scriptRef: 229}),

    d13_friendRest: n('day13hallStanding', '친구 집 · 문 앞', [line('오늘은 좀 쉬고 싶어.', '친구')],
      [action('d13_noticeHeldHandle', '손잡이에 머문 손 보기', 'd13_handStayed')], {...paused, visual: 'friend-asks-to-rest-today', friendVoice: 'inside-door', scriptRef: 231}),

    d13_handStayed: n('day13hallStanding', '친구 집 · 가방 손잡이', [
      '손이 가방 손잡이에 그대로 머문다.'
    ], [action('d13_replyLeaving', '오늘은 가겠다고 답하기', 'd13_reply')], {...paused, visual: 'hand-remains-on-same-handle', scriptRef: 233}),

    d13_reply: n('day13hallStanding', '친구 집 · 문 앞', [line('응. 그럼 오늘은 갈게.', '나')],
      [action('d13_liftBag', '더 기다리지 않고 가방 들기', 'd13_bagLifted', 'd13_bagLifted', [.68, .70])], {...paused, visual: 'reply-without-further-question', scriptRef: 235}),

    d13_bagLifted: n('day13hallStanding', '친구 집 · 가방을 들고', [
      '답을 더 기다리지 않고 가방을 든다.'
    ], [action('d13_sayGoodbyeToParent', '먼저 가겠다고 인사하기', 'd13_parentGoodbye', 'd13_parentGoodbye')], {...lifted, visual: 'lift-same-bag-and-leave', scriptRef: 237}),

    d13_parentGoodbye: n('day13hallStanding', '친구 집 · 나가며', [
      '친구의 부모에게 오늘은 먼저 가겠다고 인사한다.'
    ], [action('d13_returnHomeEarly', '집으로 돌아가기', 'd13_homeEarly')], {...visit, friendUtterances: 1, visual: 'indirect-goodbye-to-parent', scriptRef: 237}),

    d13_homeEarly: n('day13homeEntry', '집 · 아직 낮인 현관', [
      '예상보다 일찍 집에 돌아왔다. 아직 낮이다.'
    ], [action('d13_moveTissueInside', '현관의 휴지를 방 안으로 옮기기', 'd13_tissueMoved', 'd13_tissueMoved', [.48, .72])], {...home, visual: 'early-home-with-bag-on-shoulder', scriptRef: 241}),

    d13_tissueMoved: n('day13home', '집 · 방 안', [
      '현관에 놓아 둔 휴지를 방 안으로 옮긴다.'
    ], [action('d13_noticeShoulderBag', '아직 멘 가방 알아차리기', 'd13_bagNoticed')], {...tissueInside, visual: 'same-tissue-inside-bag-still-on-shoulder', scriptRef: 241}),

    d13_bagNoticed: n('day13home', '집 · 방 안에 서서', [
      '가방을 멘 채 서 있었다는 것을 알아차린다.'
    ], [action('d13_putHomeBagDown', '가방 내려놓기', 'd13_bagDown', 'd13_homeBagDown', [.83, .62])], {...tissueInside, visual: 'notice-bag-after-moving-tissue', scriptRef: 241}),

    d13_bagDown: n('day13home', '집 · 방 안', [
      '가방을 내려놓는다.'
    ], [action('d13_openPlaylist', '휴대폰의 재생 목록 보기', 'd13_playlist')], {...bagDown, visual: 'bag-finally-set-down-at-home', scriptRef: 241}),

    d13_playlist: n('day13home', '집 · 재생 목록', [
      '재생 목록을 본다.'
    ], [action('d13_chooseVideo', '영상 하나 고르기', 'd13_videoSelected', 'd13_videoSelected')], {
      ...phoneInHand, visual: 'abstract-playlist-on-same-phone', phoneMode: 'video-playlist', videoPhase: 'playlist', scriptRef: 243
    }),

    d13_videoSelected: n('day13home', '집 · 휴대폰의 영상', [
      '영상을 하나 고른다.'
    ], [action('d13_noticeMissedOpening', '영상 앞부분 돌아보기', 'd13_openingMissed')], {...selectedVideo, visual: 'same-unspecified-video-selected', scriptRef: 243}),

    d13_openingMissed: n('day13home', '집 · 휴대폰의 영상', [
      '앞부분을 놓쳤다.'
    ], [action('d13_rewindVideo', '앞부분으로 되감기', 'd13_videoRewound', 'd13_videoRewound')], {
      ...selectedVideo, visual: 'video-opening-missed', videoPhase: 'opening-missed', scriptRef: 243
    }),

    d13_videoRewound: n('day13home', '집 · 휴대폰의 영상', [
      '영상을 앞쪽으로 되감는다.'
    ], [action('d13_watchBriefly', '잠깐 영상 보기', 'd13_watchedBriefly', 'd13_videoWatchedBriefly')], {
      ...selectedVideo, visual: 'same-video-rewound', videoPhase: 'rewound', videoPosition: 'opening', scriptRef: 243
    }),

    d13_watchedBriefly: n('day13home', '집 · 휴대폰의 영상', [
      '잠깐 영상을 본다.'
    ], [action('d13_goToWasher', '휴대폰 넣고 세탁기 옆으로 가기', 'd13_emptyDetergent')], {
      ...selectedVideo, ...watched, visual: 'same-video-watched-briefly', scriptRef: 243
    }),

    d13_emptyDetergent: n('day13laundry', '집 · 세탁기 옆', [
      '세탁기 옆에 빈 세제 통이 있다.'
    ], [action('d13_replaceDetergent', '오늘 산 작은 세제로 바꿔 두기', 'd13_detergentReplaced', 'd13_detergentReplaced', [.70, .60])], {
      ...laundry, visual: 'existing-empty-detergent-before-replacement', scriptRef: 243
    }),

    d13_detergentReplaced: n('day13laundry', '집 · 세탁기 옆', [
      '빈 세제 통을 새것으로 바꿔 둔다.'
    ], [action('d13_lookAtDraft', '휴대폰에 써 둔 말 보기', 'd13_draft')], {...replaced, visual: 'same-new-small-detergent-by-washer', scriptRef: 243}),

    d13_draft: n('day13home', '집 · 보내지 않은 말', [
      '휴대폰에 써 둔 ‘무슨 일 있어?’를 본다.'
    ], [action('d13_eraseDraft', '써 둔 말 지우기', 'd13_draftDeleted', 'd13_draftErased')], {
      ...afterReplacement, visual: 'unsent-question-draft', phoneMode: 'draft', draftText: '무슨 일 있어?', messageDraft: true, scriptRef: 245
    }),

    d13_draftDeleted: n('day13home', '집 · 빈 입력 칸', [
      '써 둔 문장을 지운다.'
    ], [action('d13_finishDay', '오후 이어가기', 'd13_end', 'd13_dayFinished')], {
      ...afterReplacement, visual: 'question-draft-erased-without-sending', phoneMode: 'draft-empty', scriptRef: 245
    }),

    d13_end: n('day13home', '집 · 돌아온 오후', [
      '오늘은 새 메시지를 보내지 않는다.'
    ], [action('d13_title', '처음 화면으로', '@title'), action('d13_log', '지나온 말들 보기', '@log')], {
      ...afterReplacement, visual: 'afternoon-after-short-visit', phoneMode: 'draft-empty', end: true, scriptRef: 245
    })
  });

  if (!STORY.d12_end.actions.some(item => item.id === 'd13_nextDay')) {
    STORY.d12_end.actions.push(action('d13_nextDay', '다음 날로', 'd13_errands'));
  }
})();
