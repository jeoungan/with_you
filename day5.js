/* Day five: one request from behind the closed door, followed by an ordinary late meal. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location,
    lines: lines.map(value => typeof value === 'string' ? line(value) : value),
    actions, day: '5일차 · 금요일', dayIndex: 5, ...extra
  });
  const after = (scene, location, lines, actions, extra = {}) => n(scene, location, lines, actions, {requiredFacts: ['workDay5'], ...extra});
  const earlier = {fact: 'workDay5', equals: 'earlier'};
  const later = {fact: 'workDay5', equals: 'later'};
  const lateMessage = '오늘은 조금 늦어. 이제 나왔어.';
  const floorPhone = {phonePosition: 'floor', notificationsOff: false};
  const quietPhone = {notificationsOff: true};

  Object.assign(window.STORY, {
    d5_office: n('office', '회사 · 퇴근하려던 때', [
      '퇴근하려는 순간, 제출한 자료의 항목 하나를 다시 확인해 달라는 요청이 온다.'
    ], [action('d5_lowerBag', '메고 있던 가방 내려놓기', 'd5_sit', 'd5_bagLowered')], {visual: 'work-request'}),

    d5_sit: n('office', '회사', [
      '가방을 내려놓고 의자를 책상 쪽으로 당긴다.'
    ], [action('d5_sitDown', '다시 앉아 두 문서 열기', 'd5_compare', 'd5_backAtDesk')], {visual: 'bag-down'}),

    d5_compare: n('work', '회사 · 자료 확인', [
      '두 문서의 다른 값을 찾아 수정한 파일을 보낸다.'
    ], [], {visual: 'work-compare', minigame: 'work', minigameNext: 'd5_workSent'}),

    d5_workSent: after('office', '회사 · 확인을 마친 뒤', [
      '확인한 항목을 고쳐 파일을 보냈다. 이제 퇴근 준비를 마친다.'
    ], [action('d5_contactParents', '친구의 부모님께 늦는다고 연락하기', 'd5_parentContact', 'd5_parentsContacted')], {visual: 'work-sent', workFileSent: true}),

    d5_parentContact: after('office', '회사 · 통화', [
      '친구의 부모에게 오늘은 늦게 도착할 것 같다고 전한다.'
    ], [action('d5_listenReply', '답을 듣기', 'd5_parentReply')], {visual: 'parent-contact', phoneMode: 'call', phoneTarget: '친구의 부모님', phonePosition: 'hand'}),

    d5_parentReply: after('office', '회사 · 통화', [
      '잠깐 들를 수 있다는 답을 듣고 통화를 마친다.'
    ], [action('d5_stepOutside', '회사 밖으로 나가기', 'd5_friendDraft', 'd5_visitTimeChecked')], {visual: 'parent-reply', phoneMode: 'call', phoneTarget: '친구의 부모님', phonePosition: 'hand'}),

    d5_friendDraft: after('street', '회사 밖', [
      line(lateMessage, '보낼 문자')
    ], [action('d5_sendLateMessage', '친구에게 문자 보내기', 'd5_friendSent', 'd5_lateMessageSent')], {visual: 'friend-late-message', phoneMode: 'message', phoneTarget: '친구', messageText: lateMessage, messageDraft: true, phonePosition: 'hand'}),

    d5_friendSent: after('street', '회사 밖', [
      line(lateMessage, '내가 보낸 문자')
    ], [
      action('d5_earlyStop', '버스 정류장으로 걷기', 'd5_stopEarlier', undefined, undefined, {when: earlier}),
      action('d5_lateStop', '버스 정류장으로 걷기', 'd5_stopLater', undefined, undefined, {when: later})
    ], {visual: 'friend-late-message', phoneMode: 'message', phoneTarget: '친구', messageText: lateMessage, messageDraft: false, phonePosition: 'hand'}),

    d5_stopEarlier: after('stop', '버스 정류장', [
      '하늘에 옅은 빛이 남아 있다. 정류장에 닿자 버스가 들어온다.'
    ], [action('d5_boardEarly', '도착한 버스 타기', 'd5_busSeat', 'd5_busBoarded')], {visual: 'stop-early', lightLevel: 'dusk', phonePosition: 'bag'}),

    d5_stopLater: after('stop', '버스 정류장', [
      '정류장에 불이 켜져 있다. 다음 버스를 기다린다.'
    ], [action('d5_checkBusSign', '정류장 안내를 보며 기다리기', 'd5_waitingBus', 'd5_waitedForBus')], {visual: 'stop-late', lightLevel: 'night', phonePosition: 'bag'}),

    d5_waitingBus: after('stop', '버스 정류장', [
      '잠시 뒤 버스가 들어온다.'
    ], [action('d5_boardLater', '도착한 버스 타기', 'd5_busSeat', 'd5_busBoarded')], {visual: 'stop-wait', lightLevel: 'night', phonePosition: 'bag'}),

    d5_busSeat: after('lateBus', '버스 · 창가 자리', [
      '버스 좌석에 앉는다.'
    ], [action('d5_closeEyes', '잠깐 눈 감기', 'd5_eyesClosed', 'd5_eyesRested')], {visual: 'bus-seat', phonePosition: 'bag'}),

    d5_eyesClosed: after('lateBus', '버스 · 창가 자리', [
      '눈을 감은 채 버스가 움직이는 소리를 듣는다.'
    ], [action('d5_hearAnnouncement', '안내 방송 듣기', 'd5_busAnnouncement')], {visual: 'bus-eyes-closed', eyesClosed: true, ambient: '[좌석 아래에서 전해지는 버스 소리]', phonePosition: 'bag'}),

    d5_busAnnouncement: after('lateBus', '버스 · 창가 자리', [
      '안내 방송이 들린다.'
    ], [action('d5_openEyes', '다시 눈 뜨기', 'd5_eyesOpen', 'd5_eyesOpened')], {visual: 'bus-announcement', eyesClosed: true, ambient: '[다음 정류장을 알리는 안내 방송]', phonePosition: 'bag'}),

    d5_eyesOpen: after('lateBus', '버스 · 창가 자리', [
      '눈을 뜨고 버스 앞쪽의 안내를 본다.'
    ], [action('d5_finishCommute', '내려서 지하철로 갈아타기', 'd5_arrive')], {visual: 'bus-eyes-open', eyesClosed: false, phonePosition: 'bag'}),

    d5_arrive: after('hall', '친구의 집 · 복도', [
      '버스와 지하철을 갈아타고 걸어 도착했다. 친구의 부모에게 인사하고 방문 앞으로 간다.'
    ], [action('d5_setBagDown', '문 옆에 가방 내려놓고 앉기', 'd5_zipper', 'd5_sitting')], {visual: 'standing-up', phonePosition: 'bag'}),

    d5_zipper: after('hallLow', '문 옆에 앉아서', [
      '가방을 내려놓다가 지퍼에 소매가 걸렸다.'
    ], [action('d5_freeSleeve', '지퍼에서 소매 빼기', 'd5_phoneOut', 'd5_sleeveFreed')], {visual: 'sleeve-zipper', sleeveCaught: true, phonePosition: 'bag'}),

    d5_phoneOut: after('hallLow', '문 옆에 앉아서', [
      '소매를 빼고 휴대폰을 꺼낸다.'
    ], [action('d5_placePhone', '휴대폰을 바닥에 놓기', 'd5_talk', 'd5_phoneOnFloor')], {visual: 'phone-in-hand', phonePosition: 'hand', notificationsOff: false}),

    d5_talk: after('hallLow', '문 옆에 앉아서', [
      line('오늘 다 끝났다고 생각했는데 하나 더 남았더라.', '나'),
      line('저녁도 아직 안 먹었어. 아까 나올 때 배고팠는데 지금은 잘 모르겠네.', '나')
    ], [action('d5_pauseTalk', '다음', 'd5_firstBuzz')], {visual: 'phone-floor', ...floorPhone}),

    d5_firstBuzz: after('hallLow', '문 옆에 앉아서', [
      '바닥에 둔 휴대폰이 짧게 진동한다.'
    ], [action('d5_checkWorkNotice', '휴대폰 화면 확인하기', 'd5_workNotice', 'd5_workNoticeChecked')], {visual: 'first-buzz', soundCue: 'buzz', ambient: '[바닥의 휴대폰이 짧게 진동한다]', ...floorPhone}),

    d5_workNotice: after('hallLow', '문 옆에 앉아서', [
      '업무 파일을 받았다는 메시지다. 화면만 확인한다.'
    ], [action('d5_lowerPhoneAgain', '휴대폰 다시 내려놓기', 'd5_lunchTalk')], {visual: 'work-notice', phoneMode: 'work-notice', phoneTarget: '회사', noticeText: '보낸 업무 파일을 받았다는 연락', phonePosition: 'hand', notificationsOff: false}),

    d5_lunchTalk: after('hallLow', '문 옆에 앉아서', [
      line('그 회사 사람은 오늘도 점심을……', '나')
    ], [action('d5_continueLunchTalk', '다음', 'd5_secondBuzz')], {visual: 'phone-floor', ...floorPhone}),

    d5_secondBuzz: after('hallLow', '문 옆에 앉아서', [
      '바닥에서 진동이 한 번 더 울린다.'
    ], [action('d5_listen', '다음', 'd5_friendLine')], {visual: 'second-buzz', soundCue: 'buzz', ambient: '[바닥의 휴대폰이 한 번 더 진동한다]', ...floorPhone}),

    d5_friendLine: after('hallLow', '문 옆에 앉아서', [
      line('진동 좀 꺼.', '친구')
    ], [action('d5_lookAtDoor', '문 바라보기', 'd5_lookDoor')], {visual: 'friend-first-line', ...floorPhone}),

    d5_lookDoor: after('hallLow', '문 옆에 앉아서', [
      '하던 말이 멈췄다. 시선이 닫힌 문으로 간다.'
    ], [action('d5_lookAtPhone', '휴대폰으로 시선 돌리기', 'd5_lookPhone')], {visual: 'look-door', ...floorPhone}),

    d5_lookPhone: after('hallLow', '문 옆에 앉아서', [
      '바닥의 휴대폰을 다시 본다.'
    ], [action('d5_apologize', '다음', 'd5_apology')], {visual: 'look-phone', ...floorPhone}),

    d5_apology: after('hallLow', '문 옆에 앉아서', [
      line('아. 미안.', '나')
    ], [action('d5_openNotifications', '휴대폰 알림 설정 열기', 'd5_notificationSettings')], {visual: 'look-phone', ...floorPhone}),

    d5_notificationSettings: after('hallLow', '문 옆에 앉아서', [
      '휴대폰의 알림 설정을 연다.'
    ], [action('d5_turnNotificationsOff', '이 휴대폰의 진동 끄기', 'd5_notificationsOff', 'd5_notificationsOff')], {visual: 'notification-settings', phoneMode: 'notifications', phonePosition: 'hand', notificationsOff: false}),

    d5_notificationsOff: after('hallLow', '문 옆에 앉아서', [
      '휴대폰의 진동 알림을 껐다.'
    ], [action('d5_putPhoneInBag', '휴대폰을 가방에 넣기', 'd5_quiet', 'd5_phoneInBag')], {visual: 'notifications-off', phoneMode: 'notifications', phonePosition: 'hand', ...quietPhone}),

    d5_quiet: after('hallLow', '문 옆에 앉아서', [
      '다시 말을 꺼내려다 입을 다문다. 가방 옆에 손을 내려놓는다.'
    ], [action('d5_standUp', '무릎을 짚고 일어나기', 'd5_leave', 'd5_visitFinished')], {visual: 'quiet-hall', phonePosition: 'bag', ambient: '[거실에서 물을 따르는 소리]', ...quietPhone}),

    d5_leave: after('hall', '방문 앞', [
      line('갈게.', '나')
    ], [action('d5_greetParents', '친구의 부모님께 인사하기', 'd5_parentGoodbye')], {visual: 'standing-up', phonePosition: 'bag', ...quietPhone}),

    d5_parentGoodbye: after('hall', '친구의 집 · 현관', [
      '친구의 부모에게 평소처럼 인사하고 나온다.'
    ], [action('d5_stopAtStore', '귀갓길 편의점에 들르기', 'd5_shop')], {visual: 'standing-up', phonePosition: 'bag', ...quietPhone}),

    d5_shop: after('lateStore', '편의점 · 늦은 저녁', [
      '먹을 것을 고르려고 진열대를 살펴본다.'
    ], [action('d5_buyFood', '고른 음식 계산하기', 'd5_foodBought', 'd5_foodBought')], {visual: 'food-shelf', foodOpen: false, chopsticks: false, phonePosition: 'bag', ...quietPhone}),

    d5_foodBought: after('lateStore', '편의점 · 계산대', [
      '계산한 음식을 들고 창가 자리로 간다.'
    ], [action('d5_sitAtWindow', '창가 자리에 앉기', 'd5_noChopsticks')], {visual: 'food-bought', foodOpen: false, chopsticks: false, phonePosition: 'bag', ...quietPhone}),

    d5_noChopsticks: after('lateMeal', '편의점 · 창가 자리', [
      '음식을 놓고 보니 젓가락을 챙기지 않았다.'
    ], [action('d5_backToCounter', '계산대에 다시 가기', 'd5_chopsticksCounter', 'd5_returnedForChopsticks')], {visual: 'no-chopsticks', foodOpen: false, chopsticks: false, phonePosition: 'bag', ...quietPhone}),

    d5_chopsticksCounter: after('lateStore', '편의점 · 계산대', [
      '계산대로 돌아와 젓가락을 찾았다.'
    ], [action('d5_takeChopsticks', '젓가락을 챙겨 자리로 돌아가기', 'd5_wrappedMeal', 'd5_chopsticksTaken')], {visual: 'chopsticks-counter', foodOpen: false, chopsticks: false, phonePosition: 'bag', ...quietPhone}),

    d5_wrappedMeal: after('lateMeal', '편의점 · 창가 자리', [
      '젓가락을 챙겨 창가 자리에 다시 앉는다.'
    ], [action('d5_openFood', '음식 포장 뜯기', 'd5_openedMeal', 'd5_foodOpened')], {visual: 'wrapped-meal', foodOpen: false, chopsticks: true, phonePosition: 'bag', ...quietPhone}),

    d5_openedMeal: after('lateMeal', '편의점 · 창가 자리', [
      '포장을 뜯은 음식에서 김이 오른다.'
    ], [action('d5_writeUnsent', '메시지 창에 “아까” 쓰기', 'd5_lateDraft')], {visual: 'opened-meal', foodOpen: true, chopsticks: true, phonePosition: 'bag', ...quietPhone}),

    d5_lateDraft: after('lateMeal', '편의점 · 창가 자리', [
      line('아까', '보낼 문자')
    ], [action('d5_eraseUnsent', '쓰던 말 지우기', 'd5_lateErased', 'd5_lateDraftErased')], {visual: 'late-draft', phoneMode: 'message', phoneTarget: '친구', messageText: '아까', messageDraft: true, foodOpen: true, chopsticks: true, phonePosition: 'hand', ...quietPhone}),

    d5_lateErased: after('lateMeal', '편의점 · 창가 자리', [
      '쓰던 말을 지웠다. 입력칸이 비어 있다.'
    ], [action('d5_faceDown', '휴대폰 엎어 놓기', 'd5_phoneDown', 'd5_phoneFaceDown')], {visual: 'late-erased', phoneMode: 'message', phoneTarget: '친구', messageText: '', messageDraft: true, foodOpen: true, chopsticks: true, phonePosition: 'hand', ...quietPhone}),

    d5_phoneDown: after('lateMeal', '편의점 · 창가 자리', [
      '휴대폰을 엎어 놓았다. 음식은 아직 뜨겁다.'
    ], [action('d5_tasteFood', '음식을 한 입 먹기', 'd5_hotFood')], {visual: 'phone-facedown', foodOpen: true, chopsticks: true, phonePosition: 'face-down', ...quietPhone}),

    d5_hotFood: after('lateMeal', '편의점 · 창가 자리', [
      '뜨거워 한 번에 먹지 못하고 젓가락을 잠깐 내려놓는다.'
    ], [action('d5_finishDinner', '천천히 먹고 휴대폰을 챙겨 귀가하기', 'd5_end', 'd5_dinnerEaten')], {visual: 'hot-food', foodOpen: true, chopsticks: true, phonePosition: 'face-down', ...quietPhone}),

    d5_end: after('home', '다섯 번째 하루의 끝', [
      '집에 돌아와 가방을 내려놓았다. 오늘은 여기까지.'
    ], [action('d5_title', '처음 화면으로', '@title'), action('d5_log', '지나온 말들 보기', '@log')], {end: true, visual: 'day5-end', snackVisible: 'own-table', snackCount: 1, ...quietPhone})
  });
  STORY.d4_end.actions.push(action('d5_nextDay', '다음 날로', 'd5_office'));
})();
