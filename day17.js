/* Preparation only: the existing Wednesday apology, with no friend voice.
   Today's cup state and phone use are separate from earlier completion flags. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const message = '나 집 도착했어.';
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '17일차 · 수요일', dayIndex: 17, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    lightLevel: 'day', homeFocus: 'room', posture: null, kneesState: 'none', gaze: null,
    handPose: null, handOwner: 'protagonist',
    bagPosition: 'office-side', bagState: 'resting', bagZip: 'closed', bagGrounded: true, bagHandleState: 'resting',
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false, phoneScreenState: 'idle', phoneScreenOn: false, notificationsOff: true,
    incomingText: null, friendReply: null, messageText: null, messageAttachment: null, galleryItems: [],
    draftText: '', messageDraft: false, draftErased: false, canSend: false, canReply: false, arrivalMessageSent: false,
    videoListId: 'day13-playlist', videoId: 'day13-selected-video', videoPhase: 'watched-briefly', videoPosition: 'after-opening', videoPlaying: false,
    videoContent: null, videoTitle: null, videoDuration: null, videoExternalUrl: null,
    alarmSet: true, alarmTiming: 'earlier-than-usual', alarmPhase: 'inactive', alarmSnoozeCount: 0,
    alarmExactTime: null, alarmOffsetMinutes: null, alarmSnoozeMinutes: null,
    documentId: 'day16-work-document', documentLabel: '자료', documentPhase: 'reopened', documentVisible: false,
    documentOpenVersion: 'reopened', documentSaved: true, documentFileName: null, documentModifiedTime: null,
    documentNameChecked: true, documentTimeChecked: true, documentContent: null, documentItemNames: [],
    documentDataLoss: null, documentSaveFailure: null, documentWindowCount: null, screenOrientation: 'offscreen',
    coworkerQuestionCount: 0, coworkerShortReplyCount: 0, coworkerQuestionText: null, coworkerReplyText: null,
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
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', oldCableState: 'loose', oldCableDisconnectedEnd: null, oldCableVisible: false,
    documentFinalChosen: false, documentOtherWindowsClosed: false, documentItemChecked: false,
    coworkerConfirmationCount: 0, companyStoryStartedFirst: false, reassuranceRequested: false, apologyAccepted: null,
    threadOwner: 'protagonist', threadPosition: 'trouser-knee', threadState: 'loose', threadSize: 'small', threadVisible: false, threadRepair: false,
    currentCupId: 'day17-home-cup', currentCupOwner: 'protagonist', currentCupState: 'unwashed', currentCupPosition: 'sink',
    currentCupVisible: false, currentCupUnwashedSince: 'previous-day', currentCupContents: null, currentCupDry: null,
    cupIdentityWithEarlier: null, pastHomeCupWashed: true, dishesPhase: 'not-started', dishTypes: [], dishCount: null,
    eveningWorkScreenOpened: false, eveningWorkChecked: false,
    homePropsVisible: false, waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed', ...extra
  });
  const office = {documentVisible: true, screenOrientation: 'self'};
  const chosen = {...office, documentFinalChosen: true, documentOpenVersion: 'final'};
  const single = {...chosen, documentOtherWindowsClosed: true, documentWindowCount: 1};
  const checked = {...single, documentItemChecked: true};
  const confirmed = {...checked, coworkerConfirmationCount: 1};
  const afterOffice = {...confirmed, documentPhase: 'ordinary-work', documentVisible: false, screenOrientation: 'offscreen'};
  const visit = {...afterOffice, journeyStage: '문 앞', lightLevel: 'evening', posture: 'seated', kneesState: 'resting',
    door: 'closed', bagPosition: 'floor-wall', bagState: 'upright', gaze: 'door'};
  const apologized = {...visit, apologyToday: true};
  const threadPressed = {...apologized, threadState: 'pressed'};
  const home = {...afterOffice, journeyStage: '귀가', lightLevel: 'evening', apologyToday: true, threadState: 'pressed',
    bagPosition: 'home-floor', bagState: 'resting', homeFocus: 'sink', currentCupVisible: true, dishesPhase: 'washing'};
  const washed = {...home, currentCupState: 'washed', dishesPhase: 'washed'};
  const phone = {...washed, homeFocus: 'room', currentCupVisible: false, phonePosition: 'hand', phoneMode: 'friend-message',
    phoneScreenState: 'message', phoneScreenOn: true, phoneTarget: '친구', messageText: message};

  Object.assign(window.STORY, {
    d17_fileReopened: n('day17office', '회사 · 다시 연 파일', ['어제 정리한 파일을 다시 연다.'],
      [action('d17_chooseFinalFile', '최종 파일 하나 정하기', 'd17_finalSelected', 'd17_finalFileChosen')],
      {...office, visual: 'same-work-document-reopened', documentPhase: 'reopened', scriptRef: 379}),
    d17_finalSelected: n('day17office', '회사 · 최종 파일', ['오늘은 최종 파일 하나를 정한다.'],
      [action('d17_closeOtherWindows', '다른 창 닫기', 'd17_otherWindowsClosed', 'd17_otherWindowsClosed')],
      {...chosen, visual: 'one-final-file-without-specific-name', documentPhase: 'final-selected', scriptRef: 379}),
    d17_otherWindowsClosed: n('day17office', '회사 · 남은 창', ['다른 창을 닫는다.'],
      [action('d17_checkAskedItem', '동료가 질문했던 항목 확인하기', 'd17_itemChecked', 'd17_itemChecked')],
      {...single, visual: 'one-work-window-remains', documentPhase: 'other-windows-closed', scriptRef: 379}),
    d17_itemChecked: n('day17office', '회사 · 확인한 항목', ['동료가 질문했던 항목도 확인한다.'],
      [action('d17_tellCoworker', '동료에게 알려 주기', 'd17_toldCoworker', 'd17_itemTold')],
      {...checked, visual: 'previously-asked-item-checked', documentPhase: 'item-checked', scriptRef: 379}),
    d17_toldCoworker: n('day17office', '회사 · 동료에게', [line('어제 물어본 거요. 여기 있는 게 맞아요.', '나')],
      [action('d17_hearConfirmation', '동료의 대답 듣기', 'd17_coworkerConfirmed')],
      {...checked, visual: 'protagonist-shares-checked-item', documentPhase: 'told', scriptRef: 381}),
    d17_coworkerConfirmed: n('day17office', '회사 · 동료의 확인', [line('네. 확인했어요.', '동료')],
      [action('d17_lingerAtWork', '잠시 서 있기', 'd17_lingered')],
      {...confirmed, visual: 'coworker-confirms-only-original-line', documentPhase: 'confirmed', scriptRef: 383}),
    d17_lingered: n('day17office', '회사 · 잠시 서서', ['조금 더 할 말이 있는 듯 서 있다.'],
      [action('d17_returnToDesk', '자기 자리로 가기', 'd17_workContinues', 'd17_workContinued')],
      {...confirmed, visual: 'no-added-workplace-speech', documentPhase: 'lingered', posture: 'standing', scriptRef: 385}),
    d17_workContinues: n('day17office', '회사 · 자기 자리', ['자기 자리로 간다. 평소처럼 일이 이어진다.'],
      [action('d17_visitFriend', '친구 집 문 옆에 앉기', 'd17_visit', 'd17_visitStarted')],
      {...confirmed, visual: 'ordinary-work-continues', documentPhase: 'ordinary-work', scriptRef: 385}),
    d17_visit: n('day17hallSeated', '친구 집 · 문 옆에 앉아서', ['문 옆에 앉는다. 오늘의 회사 이야기부터 꺼내지 않는다.'],
      [action('d17_beginApology', '어제 꺼낸 말 이야기하기', 'd17_apologyLead')],
      {...visit, visual: 'visit-before-company-story', scriptRef: 389}),
    d17_apologyLead: n('day17hallSeated', '친구 집 · 문 앞', [line('어제 듣고 있냐고 한 거.', '나')],
      [action('d17_apologize', '사과하기', 'd17_apology', 'd17_apologized')],
      {...visit, visual: 'first-apology-line', scriptRef: 391}),
    d17_apology: n('day17hallSeated', '친구 집 · 문 앞', [line('내가 말이 좀 그랬어. 미안.', '나')],
      [action('d17_allowSilence', '말을 덧붙이지 않기', 'd17_silence', 'd17_silentPause')],
      {...apologized, visual: 'second-apology-line-no-required-reply', scriptRef: 393}),
    d17_silence: n('day17hallSeated', '친구 집 · 조용한 문 안쪽', ['안쪽은 조용하다. 괜찮다고 말해 달라고 묻지 않는다.'],
      [action('d17_pressTrouserThread', '손바닥으로 작은 실밥 눌러 놓기', 'd17_threadPressed', 'd17_threadPressed', [.43, .80])],
      {...apologized, visual: 'silence-without-reassurance-request', scriptRef: 395}),
    d17_threadPressed: n('day17hallSeated', '친구 집 · 바지의 작은 실밥', ['손바닥으로 바지의 작은 실밥을 눌러 놓는다.'],
      [action('d17_mentionFile', '오늘 정리한 파일 이야기하기', 'd17_fileMentioned', 'd17_fileMentioned')],
      {...threadPressed, visual: 'palm-on-own-trouser-thread', handPose: 'trouser-thread-press', threadVisible: true, gaze: 'knees', scriptRef: 395}),
    d17_fileMentioned: n('day17hallSeated', '친구 집 · 문 옆에 앉아서', [line('오늘 그 파일은 정리했어.', '나')],
      [action('d17_stayLonger', '조금 더 앉아 있기', 'd17_stayed', 'd17_stayed')],
      {...threadPressed, visual: 'one-file-line-after-apology-and-thread', scriptRef: 397}),
    d17_stayed: n('day17hallSeated', '친구 집 · 문 앞', ['그 말을 끝으로 조금 더 앉아 있다. 오늘 친구의 목소리는 들리지 않는다.'],
      [action('d17_returnHome', '집으로 돌아가 설거지하기', 'd17_dishes', 'd17_returnedHome')],
      {...threadPressed, visual: 'friend-silent-through-visit', scriptRef: 399}),
    d17_dishes: n('day17sink', '집 · 설거지', ['집에 돌아와 설거지를 한다. 전날 씻지 않은 컵도 있다.'],
      [action('d17_washCup', '전날 씻지 않은 컵도 함께 씻기', 'd17_cupWashed', 'd17_cupWashed', [.46, .69])],
      {...home, visual: 'current-unwashed-cup-separate-from-past-history', scriptRef: 403}),
    d17_cupWashed: n('day17sink', '집 · 씻은 컵', ['전날 씻지 않은 컵도 함께 씻는다.'],
      [action('d17_writeArrivalMessage', '친구에게 짧은 귀가 문자 쓰기', 'd17_messageDraft')],
      {...washed, visual: 'same-current-cup-washed', scriptRef: 403}),
    d17_messageDraft: n('day17home', '집 · 친구에게 쓸 문자', [line(message, '보낼 문자')],
      [action('d17_sendArrivalMessage', '친구에게 문자 보내기', 'd17_messageSent', 'd17_messageSent')],
      {...phone, visual: 'arrival-message-draft', messageDraft: true, draftText: message, canSend: true, scriptRef: 405}),
    d17_messageSent: n('day17home', '집 · 보낸 귀가 문자', [line(message, '내가 보낸 문자')],
      [action('d17_leaveWorkScreenClosed', '업무 화면 열지 않고 두기', 'd17_end', 'd17_workScreenLeftClosed')],
      {...phone, visual: 'one-arrival-message-sent-no-response', arrivalMessageSent: true, scriptRef: 405}),
    d17_end: n('day17home', '집 · 업무 화면은 열지 않고', ['오늘 처리한 일을 확인하려던 업무 화면은 열지 않는다.'],
      [action('d17_title', '처음 화면으로', '@title'), action('d17_log', '지나온 말들 보기', '@log')],
      {...phone, visual: 'work-screen-remains-closed-after-message', arrivalMessageSent: true, end: true, scriptRef: 403})
  });

  if (!STORY.d16_end.actions.some(item => item.id === 'd17_nextDay')) {
    STORY.d16_end.actions.push(action('d17_nextDay', '다음 날로', 'd17_fileReopened'));
  }
})();
