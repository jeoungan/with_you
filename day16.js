/* Preparation only: the existing Tuesday script, with one spoken friend reply.
   Document checking is separate from data loss; the two cables keep their identities. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const draft = '오늘 회사에서';
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '16일차 · 화요일', dayIndex: 16, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    lightLevel: 'day', homeFocus: 'room', posture: null, kneesState: 'none', gaze: null,
    handPose: null, handOwner: 'protagonist',
    bagPosition: 'office-side', bagState: 'resting', bagZip: 'closed', bagGrounded: true, bagHandleState: 'resting',
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false, phoneScreenState: 'idle', phoneScreenOn: false, notificationsOff: true,
    incomingText: null, friendReply: null, messageText: null, messageAttachment: null, galleryItems: [],
    draftText: '', messageDraft: false, draftErased: false, canSend: false, canReply: false, messageSent: false,
    videoListId: 'day13-playlist', videoId: 'day13-selected-video', videoPhase: 'watched-briefly', videoPosition: 'after-opening', videoPlaying: false,
    videoContent: null, videoTitle: null, videoDuration: null, videoExternalUrl: null,
    alarmSet: true, alarmTiming: 'earlier-than-usual', alarmPhase: 'inactive', alarmSnoozeCount: 0,
    alarmExactTime: null, alarmOffsetMinutes: null, alarmSnoozeMinutes: null,
    documentId: 'day16-work-document', documentLabel: '자료', documentPhase: 'edited', documentVisible: false,
    documentOpenVersion: 'unspecified', documentSaved: false, documentFileName: null, documentModifiedTime: null,
    documentNameChecked: false, documentTimeChecked: false, documentContent: null, documentItemNames: [],
    documentDataLoss: null, documentSaveFailure: null, documentWindowCount: null, screenOrientation: 'offscreen',
    coworkerQuestionCount: 0, coworkerShortReplyCount: 0, coworkerQuestionText: null, coworkerReplyText: null,
    busPhase: 'offscreen', busSignalStopCount: null,
    friendVoice: null, friendUtterances: 0, replyGap: false, forcedWaitSeconds: null, apologyToday: false,
    fridgeOpen: false,
    frontContainerId: 'day14-front-container', frontContainerOwner: 'protagonist', frontContainerState: 'closed',
    frontContainerPosition: 'front-shelf', frontContainerVisible: false,
    backContainerId: 'day14-back-container', backContainerOwner: 'protagonist', backContainerState: 'closed',
    backContainerPosition: 'visible-shelf', backContainerVisible: false, backContainerDiscovered: true,
    ingredientsOrigin: 'day7-shopping', ingredientsState: 'used-for-dinner', remainingIngredientsPosition: 'visible-shelf',
    ingredientNames: [], storageDays: null, remainingAmount: null,
    memoId: 'day14-fridge-note', memoState: 'checked', memoPosition: 'fridge-door', memoVisible: false, memoContent: null,
    lunchboxId: 'day14-empty-lunchbox', lunchboxOwner: 'protagonist', lunchboxPosition: 'cupboard',
    lunchboxVisible: false, lunchboxEmpty: true, lunchboxBodyWashedToday: false, lunchboxPacked: false,
    lidId: 'day14-lunchbox-lid', lidOwner: 'protagonist', lidPosition: 'cupboard',
    lidState: 'previously-washed', lidVisible: false, lidWashedPreviously: true, lidWashedToday: false, lidDrying: null,
    coworkerBagId: 'day15-coworker-bag', coworkerBagOwner: 'coworker', coworkerBagPosition: 'offscreen', coworkerBagVisible: false,
    coworkerWalletId: 'day15-coworker-wallet', coworkerWalletOwner: 'coworker', coworkerWalletPosition: 'offscreen', coworkerWalletVisible: false,
    parentBasketId: 'day14-friend-parent-basket', parentBasketOwner: 'friend-parent',
    parentBasketPhase: 'day14-passed', parentBasketPosition: 'offscreen', parentBasketVisible: false, parentThanksCount: 0,
    newDetergentId: 'day13-small-detergent', newDetergentOwner: 'protagonist', newDetergentState: 'unopened',
    newDetergentPosition: 'washer-side', newDetergentSelected: true, newDetergentVisible: false,
    oldDetergentId: 'existing-empty-detergent', oldDetergentOwner: 'protagonist', oldDetergentState: 'empty',
    oldDetergentPosition: 'offscreen', oldDetergentVisible: false, oldDetergentDisposed: false,
    detergentCapacity: null, detergentBrand: null, detergentRefilled: false, washerRunning: false,
    tissueId: 'day13-bulky-tissue', tissueOwner: 'protagonist', tissueState: 'wrapped', tissuePosition: 'room', tissueVisible: false,
    tissueRollCount: null, tissueBrand: null,
    packageId: 'day9-delivery-box', packageState: 'folded', packagePosition: 'recycling-area', packageVisible: false,
    newCableId: 'day9-short-cable', newCablePosition: 'desk', newCablePowerConnected: true, newCablePhoneConnected: false, newCableVisible: false,
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', oldCableState: 'resting', oldCableDisconnectedEnd: null, oldCableVisible: false,
    homePropsVisible: false, waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed', ...extra
  });
  const office = {documentVisible: true, screenOrientation: 'self'};
  const saved = {...office, documentSaved: true};
  const previous = {...saved, documentOpenVersion: 'previous'};
  const checked = {...previous, documentNameChecked: true, documentTimeChecked: true};
  const asked = {...checked, coworkerQuestionCount: 1};
  const answered = {...asked, coworkerShortReplyCount: 1};
  const afterOffice = {...answered, documentPhase: 'shown', documentVisible: false, screenOrientation: 'offscreen'};
  const bus = {...afterOffice, journeyStage: '길 위', lightLevel: 'evening', busPhase: 'signal-stops',
    bagPosition: 'lap', bagState: 'carried', bagGrounded: false};
  const busPhone = {...bus, phonePosition: 'hand'};
  const visit = {...afterOffice, journeyStage: '문 앞', lightLevel: 'evening', posture: 'seated', kneesState: 'resting',
    door: 'closed', bagPosition: 'floor-wall', bagState: 'upright', gaze: 'door'};
  const pressed = {...visit, bagHandleState: 'pressed', handPose: 'bag-handle-press'};
  const waited = {...pressed, replyGap: true};
  const heard = {...visit, replyGap: true, friendUtterances: 1};
  const home = {...afterOffice, journeyStage: '귀가', lightLevel: 'evening', friendUtterances: 1, replyGap: true,
    bagPosition: 'home-floor', bagState: 'resting'};
  const phone = {...home, phonePosition: 'hand', phoneTarget: '친구'};
  const erased = {...phone, draftErased: true, phoneMode: 'draft-empty', phoneScreenState: 'blank', phoneScreenOn: true};

  Object.assign(window.STORY, {
    d16_itemEdited: n('day16office', '회사 · 문서 수정', ['문서의 한 항목을 고친다.'],
      [action('d16_receiveAdditionalRequest', '다른 항목의 수정 요청 확인하기', 'd16_additionalRequest', 'd16_additionalRequest')],
      {...office, visual: 'first-document-item-edited', documentPhase: 'edited', scriptRef: 341}),
    d16_additionalRequest: n('day16office', '회사 · 이어진 요청', ['다른 항목도 바꿔 달라는 요청을 받는다.'],
      [action('d16_saveDocument', '내용을 정리하고 저장하기', 'd16_documentSaved', 'd16_documentSaved')],
      {...office, visual: 'another-item-request-without-specific-content', documentPhase: 'requested', scriptRef: 341}),
    d16_documentSaved: n('day16office', '회사 · 저장한 뒤', ['내용을 정리하고 저장한다.'],
      [action('d16_noticePreviousFile', '열어 보고 있던 파일 확인하기', 'd16_previousFile', 'd16_previousFileNoticed')],
      {...saved, visual: 'saved-before-noticing-version', documentPhase: 'saved', scriptRef: 341}),
    d16_previousFile: n('day16office', '회사 · 이전 파일', ['이전 파일을 열어 보고 있었다는 것을 뒤늦게 알아차린다.'],
      [action('d16_checkFileDetails', '파일 이름과 수정 시간 확인하기', 'd16_fileDetails', 'd16_fileDetailsChecked')],
      {...previous, visual: 'previous-file-not-data-loss', documentPhase: 'previous-open', scriptRef: 341}),
    d16_fileDetails: n('day16office', '회사 · 파일 정보', ['파일 이름과 수정 시간을 확인한다.'],
      [action('d16_hearCoworkerQuestion', '동료의 질문 듣기', 'd16_coworkerAsked')],
      {...checked, visual: 'abstract-name-and-time-details', documentPhase: 'details-checked', scriptRef: 343}),
    d16_coworkerAsked: n('day16office', '회사 · 동료의 질문', ['동료가 질문한다.'],
      [action('d16_answerBriefly', '조금 짧게 대답하기', 'd16_shortReply', 'd16_coworkerAnswered')],
      {...asked, visual: 'indirect-coworker-question', documentPhase: 'coworker-question', scriptRef: 343}),
    d16_shortReply: n('day16office', '회사 · 짧은 대답', ['조금 짧게 대답한다.'],
      [action('d16_showScreen', '화면을 돌려 보여 주기', 'd16_screenTurned', 'd16_screenShown')],
      {...answered, visual: 'indirect-short-answer', documentPhase: 'short-reply', scriptRef: 343}),
    d16_screenTurned: n('day16office', '회사 · 돌린 화면', ['다시 화면을 돌려 보여 준다.'],
      [action('d16_leaveWork', '퇴근길 버스로', 'd16_busStops')],
      {...answered, visual: 'monitor-shown-to-coworker', documentPhase: 'shown', screenOrientation: 'coworker', scriptRef: 343}),
    d16_busStops: n('day16bus', '퇴근길 · 신호 앞', ['버스가 신호 앞에서 여러 번 멈춘다.'],
      [action('d16_turnPhoneOn', '폰 화면 켜기', 'd16_screenOn', 'd16_screenTurnedOn')],
      {...bus, visual: 'multiple-signal-stops-without-fixed-count', scriptRef: 345}),
    d16_screenOn: n('day16bus', '퇴근길 · 폰 화면', ['폰 화면을 켠다.'],
      [action('d16_turnPhoneOff', '별것 없이 화면 끄기', 'd16_screenOff', 'd16_screenTurnedOff')],
      {...busPhone, visual: 'neutral-phone-screen-on', phoneMode: 'brief-on', phoneScreenState: 'on', phoneScreenOn: true, scriptRef: 345}),
    d16_screenOff: n('day16bus', '퇴근길 · 꺼진 화면', ['별것 없이 폰 화면을 끈다.'],
      [action('d16_putBagDown', '친구 집에서 가방 내려놓기', 'd16_bagDown', 'd16_bagSetDown')],
      {...busPhone, visual: 'same-phone-screen-off', phoneMode: 'screen-off', phoneScreenState: 'off', scriptRef: 345}),
    d16_bagDown: n('day16hallSeated', '친구 집 · 문 옆', ['가방을 내려놓는다.'],
      [action('d16_tellDocumentStory', '오늘 고친 문서 이야기하기', 'd16_documentStory', 'd16_storyStarted')],
      {...visit, visual: 'same-bag-grounded-before-story', scriptRef: 349}),
    d16_documentStory: n('day16hallSeated', '친구 집 · 문 옆에 앉아서', ['오늘 고친 문서 이야기를 길게 한다. 어느 부분을 다시 고쳤는지 설명하다 스스로도 앞뒤가 헷갈린다.'],
      [action('d16_explainFile', '설명 이어가기', 'd16_explanation')],
      {...visit, visual: 'document-story-without-added-quotes', scriptRef: 349}),
    d16_explanation: n('day16hallSeated', '친구 집 · 문 앞', [line('그러니까 아까 말한 건 그 파일이 아니고.', '나')],
      [action('d16_lookAtDoor', '문 보기', 'd16_noReply')],
      {...visit, visual: 'first-spoken-file-explanation', scriptRef: 351}),
    d16_noReply: n('day16hallSeated', '친구 집 · 닫힌 문', ['친구의 대답은 없다. 문을 본다.'],
      [action('d16_askListening', '듣고 있는지 묻기', 'd16_question', 'd16_questionAsked')],
      {...visit, visual: 'no-reply-before-question', scriptRef: 353}),
    d16_question: n('day16hallSeated', '친구 집 · 문 앞', [line('듣고는 있어?', '나')],
      [action('d16_pressBagHandle', '손으로 가방 손잡이 누르기', 'd16_handlePressed', 'd16_handlePressed', [.82, .77])],
      {...visit, visual: 'question-before-hand-movement', scriptRef: 355}),
    d16_handlePressed: n('day16hallSeated', '친구 집 · 가방 손잡이', ['말을 꺼낸 뒤 손으로 가방 손잡이를 누른다.'],
      [action('d16_pauseForReply', '잠시 있기', 'd16_pause', 'd16_replyGap')],
      {...pressed, visual: 'protagonist-presses-grounded-bag-handle', scriptRef: 357}),
    d16_pause: n('day16hallSeated', '친구 집 · 문 앞', ['잠시 지난다.'],
      [action('d16_hearReply', '친구의 대답 듣기', 'd16_friendReply')],
      {...waited, visual: 'reply-gap-without-forced-timer', scriptRef: 357}),
    d16_friendReply: n('day16hallSeated', '친구 집 · 문 앞', [line('듣고 있어.', '친구')],
      [action('d16_lookAtKnees', '무릎 바라보기', 'd16_knees')],
      {...waited, visual: 'only-friend-spoken-reply', friendVoice: '듣고 있어.', friendUtterances: 1, scriptRef: 359}),
    d16_knees: n('day16hallSeated', '친구 집 · 무릎 쪽', ['무릎을 바라본다.'],
      [action('d16_replyOkay', '짧게 대답하기', 'd16_reply')],
      {...heard, visual: 'gaze-at-resting-knees', gaze: 'knees', scriptRef: 361}),
    d16_reply: n('day16hallSeated', '친구 집 · 문 옆에 앉아서', [line('……응.', '나')],
      [action('d16_stayQuiet', '말없이 있기', 'd16_quiet')],
      {...heard, visual: 'short-answer-with-original-ellipsis', gaze: 'knees', scriptRef: 363}),
    d16_quiet: n('day16hallSeated', '친구 집 · 문 앞', ['이어지는 말이 없다. 더 설명하지 못한다.'],
      [action('d16_sitBriefly', '잠깐 앉아 있기', 'd16_satBriefly')],
      {...heard, visual: 'no-more-explanation-or-response', scriptRef: 365}),
    d16_satBriefly: n('day16hallSeated', '친구 집 · 문 옆에 앉아서', ['잠깐 앉아 있는다.'],
      [action('d16_returnHome', '평소처럼 돌아가기', 'd16_home', 'd16_visitFinished')],
      {...heard, visual: 'ordinary-short-stay', scriptRef: 365}),
    d16_home: n('day16home', '집 · 돌아온 뒤', ['평소처럼 돌아간다.'],
      [action('d16_writeDraft', '메시지 창에 쓰기', 'd16_draft', 'd16_draftWritten')],
      {...home, visual: 'ordinary-return-without-relationship-penalty', scriptRef: 365}),
    d16_draft: n('day16home', '집 · 쓰다 만 메시지', ['메시지 창에 ‘오늘 회사에서’라고 쓴다.'],
      [action('d16_eraseDraft', '써 둔 문장 지우기', 'd16_draftErased', 'd16_draftErased')],
      {...phone, visual: 'unsent-draft-today-at-work', phoneMode: 'draft', phoneScreenState: 'draft', phoneScreenOn: true, messageDraft: true, draftText: draft, scriptRef: 371}),
    d16_draftErased: n('day16home', '집 · 빈 메시지 칸', ['써 둔 ‘오늘 회사에서’를 지운다.'],
      [action('d16_noticeLooseCable', '침대 옆 충전선 보기', 'd16_oldCableLoose', 'd16_oldCableLoose')],
      {...erased, visual: 'draft-erased-without-sending', scriptRef: 371}),
    d16_oldCableLoose: n('day16home', '집 · 침대 옆 오래된 선', ['침대 옆의 오래된 충전선이 또 빠진다.'],
      [action('d16_connectAtDesk', '책상으로 옮겨 충전하고 폰 두기', 'd16_end', 'd16_deskConnected', [.68, .58])],
      {...erased, visual: 'old-bed-cable-loose-not-new-cable', homeFocus: 'bed-desk', phoneMode: 'screen-off', phoneTarget: null, phoneScreenState: 'unspecified', phoneScreenOn: false,
        oldCableState: 'loose', oldCableVisible: true, newCableVisible: true, scriptRef: 371}),
    d16_end: n('day16home', '집 · 책상에 둔 폰', ['책상으로 옮겨 충전하고 휴대폰을 그 자리에 둔다.'],
      [action('d16_title', '처음 화면으로', '@title'), action('d16_log', '지나온 말들 보기', '@log')],
      {...erased, visual: 'same-short-desk-cable-connected-phone-left', homeFocus: 'bed-desk', phonePosition: 'desk', phoneMode: 'charging', phoneTarget: null,
        phoneScreenState: 'unspecified', phoneScreenOn: false, phoneCharging: true, newCablePhoneConnected: true, newCableVisible: true, oldCableState: 'loose', oldCableVisible: true, end: true, scriptRef: 371})
  });

  if (!STORY.d15_end.actions.some(item => item.id === 'd16_nextDay')) {
    STORY.d15_end.actions.push(action('d16_nextDay', '다음 날로', 'd16_itemEdited'));
  }
})();
