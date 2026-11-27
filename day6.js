/* Day six adapts the existing Saturday script: laundry, a first glass of water,
   no answer from the closed room, and the same unfinished everyday objects. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location,
    lines: lines.map(value => typeof value === 'string' ? line(value) : value),
    actions, day: '6일차 · 토요일', dayIndex: 6, journeyStage: '일상',
    notificationsOff: true, phonePosition: 'table', waterPosition: 'none', waterOwner: null, waterSips: 0,
    curtainOpen: true, rackVisible: false,
    ...extra
  });
  const after = (scene, location, lines, actions, extra = {}) => n(scene, location, lines, actions, {requiredFacts: ['laundryReceiptDay6'], ...extra});
  const removed = {fact: 'laundryReceiptDay6', equals: 'removed'};
  const left = {fact: 'laundryReceiptDay6', equals: 'left'};
  const running = {laundryPhase: 'running', cupState: 'washed', mealState: 'eaten', receiptPosition: 'offscreen'};
  const parentPhone = {...running, phonePosition: 'hand', phoneTarget: '부모님', photoId: 'day6-parent-meal', photoSource: 'day6-parent-meal', photoView: 'received'};
  const hung = {laundryPhase: 'hung', socksState: 'pair-and-single', singleSockPosition: 'rack-end', rackPosition: 'window', rackVisible: true, paperBits: false};
  const checkingSocks = {...hung, laundryPhase: 'hanging', singleSockPosition: 'laundry'};
  const travel = {...hung, rackVisible: false, journeyStage: '길 위', phonePosition: 'bag', lightLevel: 'day'};
  const visit = {...hung, rackVisible: false, journeyStage: '문 앞', phonePosition: 'bag', door: 'closed', lightLevel: 'day', waterOwner: 'protagonist'};
  const home = {...hung, journeyStage: '귀가', cupState: 'washed', mealState: 'eaten', waterPosition: 'none', waterOwner: 'friend-house', waterSips: 2, rackPosition: 'moved', snackVisible: 'own-table', snackCount: 1, snackSealed: true};
  const homeMessage = '집에 왔어. 아직 빨래가 안 말랐네.';

  Object.assign(window.STORY, {
    d6_morning: n('day6home', '내 집 · 늦은 아침', [
      '늦게 일어나 커튼을 본다.'
    ], [action('d6_openCurtain', '커튼 조금 열기', 'd6_curtain', 'd6_curtainOpened', [.36, .35])], {visual: 'morning-curtain', curtainOpen: false, laundryPhase: 'unstarted', receiptPosition: 'desk', scriptRef: 387}),

    d6_curtain: n('day6home', '내 집 · 늦은 아침', [
      '커튼을 조금 열었다. 책상 위에는 어제 꺼내지 않은 영수증과 충전선이 있다.'
    ], [action('d6_clearBag', '회사 가방 치우기', 'd6_bag', 'd6_bagCleared', [.81, .77])], {visual: 'morning-desk', curtainOpen: true, laundryPhase: 'unstarted', receiptPosition: 'desk', scriptRef: 387}),

    d6_bag: n('day6laundry', '내 집 · 빨래통 앞', [
      '회사 가방을 치우다가 빨래통을 본다.'
    ], [action('d6_checkPockets', '옷의 주머니 확인하기', 'd6_pockets', undefined, [.58, .65])], {visual: 'laundry-basket', laundryPhase: 'unstarted', receiptPosition: 'offscreen', scriptRef: 387}),

    d6_pockets: n('day6laundry', '내 집 · 주머니 확인', [
      '세탁기에 넣을 옷의 주머니를 확인한다.'
    ], [
      action('d6_removeReceipt', '영수증 꺼내고 옷 넣기', 'd6_receiptTaken', undefined, [.41, .61], {setFacts: {laundryReceiptDay6: 'removed'}}),
      action('d6_leaveReceipt', '영수증을 남겨 둔 채 옷 넣기', 'd6_receiptLeft', undefined, [.74, .65], {setFacts: {laundryReceiptDay6: 'left'}})
    ], {visual: 'pocket-receipt', laundryPhase: 'unstarted', receiptPosition: 'pocket', scriptRef: 389}),

    d6_receiptTaken: after('day6laundry', '내 집 · 세탁기 앞', [
      '영수증을 꺼내고 옷을 세탁기에 넣었다.'
    ], [action('d6_startWashRemoved', '세탁 시작하기', 'd6_washStarted', 'd6_washStarted', [.77, .47])], {visual: 'washer-ready', laundryPhase: 'unstarted', receiptPosition: 'removed', scriptRef: 389}),

    d6_receiptLeft: after('day6laundry', '내 집 · 세탁기 앞', [
      '영수증을 남겨 둔 채 옷을 세탁기에 넣었다.'
    ], [action('d6_startWashLeft', '세탁 시작하기', 'd6_washStarted', 'd6_washStarted', [.77, .47])], {visual: 'washer-ready', laundryPhase: 'unstarted', receiptPosition: 'in-wash', scriptRef: 389}),

    d6_washStarted: after('day6laundry', '내 집 · 세탁 중', [
      '세탁기가 돌아간다. 그동안 집안일을 한다.'
    ], [action('d6_washCup', '컵 씻기', 'd6_cupWashed', 'd6_cupWashed', [.55, .62])], {visual: 'washer-running', laundryPhase: 'running', cupState: 'unwashed', receiptPosition: 'offscreen', scriptRef: 389}),

    d6_cupWashed: after('day6kitchen', '내 집 · 부엌', [
      '빨래가 돌아가는 동안 컵을 씻었다.'
    ], [action('d6_prepareLunch', '간단히 점심 준비하기', 'd6_lunch', undefined, [.64, .67])], {visual: 'cup-washed', laundryPhase: 'running', cupState: 'washed', mealState: 'none', receiptPosition: 'offscreen', scriptRef: 389}),

    d6_lunch: after('day6meal', '내 집 · 점심', [
      '간단한 점심을 앞에 놓는다.'
    ], [action('d6_eatLunch', '점심 먹기', 'd6_lunchEaten', 'd6_lunchEaten', [.51, .68])], {...running, visual: 'lunch-ready', mealState: 'ready', scriptRef: 389}),

    d6_lunchEaten: after('day6meal', '내 집 · 점심을 먹은 뒤', [
      '점심을 다 먹은 그릇이 놓여 있다.'
    ], [action('d6_checkParentPhoto', '부모님이 보낸 사진 보기', 'd6_parentPhoto', undefined, [.78, .70])], {...running, visual: 'lunch-eaten', scriptRef: 391}),

    d6_parentPhoto: after('day6meal', '내 집 · 부모님 연락', [
      '휴대폰에는 부모님이 보낸 식사 사진이 있다.'
    ], [action('d6_writeParentMealReply', '“맛있겠다” 쓰기', 'd6_parentMealDraft', undefined, [.80, .70])], {...parentPhone, visual: 'parent-meal-photo', phoneMode: 'parent-photo', parentReplyStage: 0, parentQuestion: false, scriptRef: 391}),

    d6_parentMealDraft: after('day6meal', '내 집 · 부모님 연락', [
      line('맛있겠다', '부모님께 보낼 문자')
    ], [action('d6_sendParentMealReply', '부모님께 답장 보내기', 'd6_parentMealSent', 'd6_parentMealReplySent', [.795, .82])], {...parentPhone, visual: 'parent-meal-draft', phoneMode: 'parent-message', parentReplyStage: 0, parentQuestion: false, messageText: '맛있겠다', messageDraft: true, scriptRef: 391}),

    d6_parentMealSent: after('day6meal', '내 집 · 부모님 연락', [
      line('맛있겠다', '부모님께 보낸 문자')
    ], [action('d6_readParentQuestion', '부모님 연락 확인하기', 'd6_parentQuestion', undefined, [.80, .45])], {...parentPhone, visual: 'parent-meal-sent', phoneMode: 'parent-message', parentReplyStage: 1, parentQuestion: false, messageText: '맛있겠다', messageDraft: false, scriptRef: 391}),

    d6_parentQuestion: after('day6meal', '내 집 · 부모님 연락', [
      '부모님이 밥은 먹었는지 묻는다. 다 먹은 그릇을 본다.'
    ], [action('d6_writeParentAteReply', '“응” 쓰기', 'd6_parentAteDraft', undefined, [.80, .70])], {...parentPhone, visual: 'parent-meal-question', phoneMode: 'parent-message', parentReplyStage: 1, parentQuestion: true, scriptRef: 391}),

    d6_parentAteDraft: after('day6meal', '내 집 · 부모님 연락', [
      line('응', '부모님께 보낼 문자')
    ], [action('d6_sendParentAteReply', '부모님께 답장 보내기', 'd6_parentAteSent', 'd6_parentAteReplySent', [.795, .82])], {...parentPhone, visual: 'parent-ate-draft', phoneMode: 'parent-message', parentReplyStage: 1, parentQuestion: true, messageText: '응', messageDraft: true, scriptRef: 391}),

    d6_parentAteSent: after('day6meal', '내 집 · 부모님 연락', [
      line('응', '부모님께 보낸 문자')
    ], [action('d6_checkFinishedWash', '휴대폰 내려놓고 빨래 확인하기', 'd6_washDone', undefined, [.56, .59])], {...parentPhone, visual: 'parent-ate-sent', phoneMode: 'parent-message', parentReplyStage: 2, parentQuestion: true, messageText: '응', messageDraft: false, scriptRef: 391}),

    d6_washDone: after('day6laundry', '내 집 · 세탁을 마친 뒤', [
      '세탁이 끝났다. 세탁기에서 옷을 꺼낸다.'
    ], [
      action('d6_takeCleanLaundry', '꺼낸 빨래 살펴보기', 'd6_laundryReady', undefined, [.57, .58], {when: removed}),
      action('d6_checkPaperBits', '옷에 붙은 종이 조각 살펴보기', 'd6_paperBits', undefined, [.57, .58], {when: left})
    ], {visual: 'washer-finished', laundryPhase: 'finished', receiptPosition: 'by-fact', paperBits: 'by-fact', scriptRef: 389}),

    d6_paperBits: after('day6laundry', '내 집 · 세탁물', [
      '꺼내지 않은 영수증의 종이 조각이 옷에 붙어 있다.'
    ], [action('d6_removePaperBits', '옷에 붙은 종이 조각 떼기', 'd6_laundryReady', 'd6_paperRemoved', [.53, .62])], {visual: 'paper-on-clothes', laundryPhase: 'finished', receiptPosition: 'paper-on-clothes', paperBits: true, scriptRef: 389}),

    d6_laundryReady: after('day6laundry', '내 집 · 세탁물', [
      '빨래를 널 준비를 한다.'
    ], [action('d6_hangLaundry', '빨래 널기', 'd6_hangLaundry', undefined, [.52, .48])], {visual: 'laundry-ready', laundryPhase: 'finished', receiptPosition: 'offscreen', paperBits: false, scriptRef: 393}),

    d6_hangLaundry: after('day6laundry', '내 집 · 건조대', [
      '빨래를 널다가 양말 한 짝을 찾지 못한다.'
    ], [action('d6_checkSockPair', '남은 양말 살펴보기', 'd6_missingSock', 'd6_sockMissing', [.66, .56])], {...checkingSocks, visual: 'laundry-hanging', scriptRef: 393}),

    d6_missingSock: after('day6laundry', '내 집 · 양말', [
      '수요일에 신었던 양말은 두 짝이 함께 있다. 다른 양말 한 짝이 남아 있다.'
    ], [action('d6_lookInWasher', '세탁기 입구 들여다보기', 'd6_checkWasher', undefined, [.77, .47])], {...checkingSocks, visual: 'missing-sock', scriptRef: 393}),

    d6_checkWasher: after('day6laundry', '내 집 · 세탁기 입구', [
      '세탁기 입구를 들여다봐도 찾는 양말은 보이지 않는다.'
    ], [action('d6_lookInBasket', '빨래통 바닥 들여다보기', 'd6_checkBasket', undefined, [.37, .71])], {...checkingSocks, visual: 'washer-sock-check', washerOpen: true, scriptRef: 393}),

    d6_checkBasket: after('day6laundry', '내 집 · 빨래통', [
      '빨래통 바닥에도 찾는 양말은 보이지 않는다.'
    ], [action('d6_leaveSingleSock', '남은 한 짝을 건조대 끝에 걸기', 'd6_sockOnRack', 'd6_laundryHung', [.77, .53])], {...checkingSocks, visual: 'basket-sock-check', scriptRef: 393}),

    d6_sockOnRack: after('day6laundry', '내 집 · 건조대', [
      '한 짝 남은 다른 양말을 건조대 끝에 걸어 둔다.'
    ], [action('d6_leaveHome', '집 쪽 정류장으로 나가기', 'd6_homeStop', undefined, [.88, .58])], {...hung, visual: 'single-sock-on-rack', scriptRef: 393}),

    d6_homeStop: after('day6stop', '집 쪽 버스 정류장 · 낮', [
      '회사에서 출발할 때와 다른 정류장에서 버스를 탄다.'
    ], [action('d6_boardDayBus', '버스에 타기', 'd6_dayBus', undefined, [.71, .55])], {...travel, visual: 'home-day-stop', scriptRef: 397}),

    d6_dayBus: after('day6bus', '낮의 버스', [
      '창밖의 가게와 승객들의 옷차림이 평일 저녁과 다르다.'
    ], [action('d6_transferByDay', '환승해서 골목으로 걷기', 'd6_dayLane', undefined, [.70, .36])], {...travel, visual: 'day-bus', scriptRef: 397}),

    d6_dayLane: after('day6street', '친구 집으로 가는 골목 · 낮', [
      '환승 뒤의 골목은 낮이라 간판 불이 꺼져 있다.'
    ], [action('d6_reachFriendHome', '친구 집 현관으로 가기', 'd6_arrive', undefined, [.65, .51])], {...travel, visual: 'day-lane', scriptRef: 397}),

    d6_arrive: after('day6hall', '친구의 집 · 현관', [
      '친구의 부모가 평소보다 이른 시간에 왔다고 말한다.',
      line('오늘은 쉬어서요.', '나')
    ], [action('d6_hearWaterOffer', '다음', 'd6_waterOffer')], {...visit, visual: 'day-arrival', scriptRef: 399}),

    d6_waterOffer: after('day6hall', '친구의 집 · 현관', [
      line('물 한 잔 줄까?', '친구의 부모님')
    ], [action('d6_acceptWater', '“네. 주세요.”', 'd6_waterAccepted', 'd6_waterReceived', [.57, .62])], {...visit, visual: 'water-offer', waterOwner: 'parent', scriptRef: 403}),

    d6_waterAccepted: after('day6hall', '친구의 집 · 현관', [
      line('네. 주세요.', '나')
    ], [action('d6_sitWithWater', '물잔을 들고 문 옆에 앉기', 'd6_seated', undefined, [.60, .72])], {...visit, visual: 'water-received', waterPosition: 'hand', scriptRef: 405}),

    d6_seated: after('day6hallLow', '문 옆에 앉아서', [
      '처음으로 받은 물잔을 들고 문 옆에 앉는다. 휴대폰은 가방 안에 넣어 둔다.'
    ], [action('d6_startLaundryTalk', '오늘 한 일 말하기', 'd6_laundryTalk')], {...visit, visual: 'first-water-seated', waterPosition: 'hand', scriptRef: 407}),

    d6_laundryTalk: after('day6hallLow', '문 옆에 앉아서', [
      line('오늘 빨래했어.', '나'),
      line('양말이 하나 없어졌는데, 들어갈 때부터 하나였는지 모르겠어.', '나'),
      '안쪽에서 대답은 없다.'
    ], [action('d6_drinkFirstSip', '물 한 모금 마시기', 'd6_firstSip', 'd6_firstSipTaken', [.74, .72])], {...visit, visual: 'laundry-talk', waterPosition: 'hand', scriptRef: 411}),

    d6_firstSip: after('day6hallLow', '문 옆에 앉아서', [
      '물을 한 모금 마신다.'
    ], [action('d6_setGlassDown', '물잔 내려놓기', 'd6_sockTalk', undefined, [.69, .80])], {...visit, visual: 'first-sip', waterPosition: 'hand', waterSips: 1, scriptRef: 415}),

    d6_sockTalk: after('day6hallLow', '문 옆에 앉아서', [
      line('다른 양말이랑 같이 신으면 되긴 하는데. 한쪽은 줄무늬라.', '나')
    ], [action('d6_hearTimer', '다음', 'd6_timer')], {...visit, visual: 'sock-talk', waterPosition: 'floor', waterSips: 1, scriptRef: 417}),

    d6_timer: after('day6hallLow', '문 옆에 앉아서', [
      '거실 쪽에서 타이머가 울리고 친구의 부모가 가스레인지를 끄는 소리가 난다.'
    ], [action('d6_waitForKitchen', '소리가 멎을 때까지 기다리기', 'd6_weekendTalk')], {...visit, visual: 'kitchen-timer', waterPosition: 'floor', waterSips: 1, ambient: '[거실 쪽 타이머와 가스레인지를 끄는 소리]', scriptRef: 419}),

    d6_weekendTalk: after('day6hallLow', '문 옆에 앉아서', [
      line('주말이면 이것저것 해야지 했는데, 빨래하고 밥 먹으니까 이 시간이더라.', '나')
    ], [action('d6_lookAtClosedDoor', '문 바라보기', 'd6_lookDoor', undefined, [.61, .38])], {...visit, visual: 'weekend-talk', waterPosition: 'floor', waterSips: 1, scriptRef: 421}),

    d6_lookDoor: after('day6hallLow', '문 옆에 앉아서', [
      '문을 본다. 어제 들었던 말을 언급하지 않는다. 친구의 다음 말을 기다린다.'
    ], [action('d6_drinkSecondSip', '물잔을 들어 한 모금 더 마시기', 'd6_secondSip', 'd6_secondSipTaken', [.69, .80])], {...visit, visual: 'quiet-door', waterPosition: 'floor', waterSips: 1, scriptRef: 423}),

    d6_secondSip: after('day6hallLow', '문 옆에 앉아서', [
      '물을 한 모금 더 마신다. 오늘은 친구의 목소리를 듣지 못한다.'
    ], [action('d6_returnWaterGlass', '물잔을 부엌에 가져다 놓기', 'd6_returnGlass', 'd6_waterReturned', [.74, .72])], {...visit, visual: 'second-sip', waterPosition: 'hand', waterSips: 2, scriptRef: 423}),

    d6_returnGlass: after('day6friendKitchen', '친구의 집 · 부엌', [
      '물잔을 부엌에 가져다 놓고 나온다.'
    ], [action('d6_goHome', '집으로 돌아가기', 'd6_homeRack')], {...visit, visual: 'glass-returned', waterPosition: 'kitchen', waterOwner: 'friend-house', waterSips: 2, scriptRef: 427}),

    d6_homeRack: after('day6home', '내 집 · 건조대', [
      '집으로 돌아왔다. 건조대가 창문 앞을 막아 창문을 열기 어렵다.'
    ], [action('d6_moveRack', '건조대를 조금 옮기기', 'd6_rackMoved', 'd6_rackMoved', [.56, .55])], {...home, visual: 'rack-blocking-window', rackPosition: 'window', phonePosition: 'bag', scriptRef: 427}),

    d6_rackMoved: after('day6home', '내 집', [
      '창문 앞을 막던 건조대를 조금 옮겼다.'
    ], [action('d6_writeHomeMessage', '메시지 창을 열고 짧게 쓰기', 'd6_messageDraft', undefined, [.78, .70])], {...home, visual: 'rack-moved', phonePosition: 'bag', scriptRef: 427}),

    d6_messageDraft: after('day6home', '내 집 · 귀가 문자', [
      line(homeMessage, '보낼 문자')
    ], [action('d6_sendHomeMessage', '친구에게 문자 보내기', 'd6_messageSent', 'd6_messageSent', [.795, .82])], {...home, visual: 'home-message-draft', phonePosition: 'hand', phoneMode: 'message', phoneTarget: '친구', messageText: homeMessage, messageDraft: true, scriptRef: 431}),

    d6_messageSent: after('day6home', '내 집 · 귀가 문자', [
      line(homeMessage, '내가 보낸 문자')
    ], [action('d6_putPhoneDown', '휴대폰 내려놓고 냉장고 확인하기', 'd6_fridgeCheck', undefined, [.32, .49])], {...home, visual: 'home-message-sent', phonePosition: 'hand', phoneMode: 'message', phoneTarget: '친구', messageText: homeMessage, messageDraft: false, scriptRef: 431}),

    d6_fridgeCheck: after('day6kitchen', '내 집 · 냉장고', [
      '휴대폰을 내려놓고 냉장고 안을 확인한다.'
    ], [action('d6_writeShoppingMemo', '내일 살 물건을 메모하기', 'd6_shoppingMemo', 'd6_shoppingMemoWritten', [.64, .69])], {...home, visual: 'fridge-check', phonePosition: 'table', fridgeOpen: true, memoState: 'none', scriptRef: 433}),

    d6_shoppingMemo: after('day6kitchen', '내 집 · 메모', [
      '내일 살 물건을 메모에 적는다.'
    ], [action('d6_finishDay', '메모를 마치기', 'd6_end', 'd6_dayFinished', [.64, .69])], {...home, visual: 'shopping-memo', phonePosition: 'table', memoState: 'written', scriptRef: 433}),

    d6_end: after('day6home', '여섯 번째 하루의 끝', [
      '건조대 끝에 남은 양말 한 짝과 내일 장보기 메모가 있다. 오늘은 여기까지.'
    ], [action('d6_title', '처음 화면으로', '@title'), action('d6_log', '지나온 말들 보기', '@log')], {...home, visual: 'day6-end', phonePosition: 'table', memoState: 'written', end: true, scriptRef: 435})
  });

  // Preserve the old day-five node and its exact saved line; add only a route.
  if (!STORY.d5_end.actions.some(item => item.id === 'd6_nextDay')) {
    STORY.d5_end.actions.push(action('d6_nextDay', '다음 날로', 'd6_morning'));
  }
})();
