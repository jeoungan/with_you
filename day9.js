/* Staged Tuesday adaptation: one sealed parcel, one new short cable,
   and the older bedside cable remain separate objects. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '9일차 · 화요일', dayIndex: 9, journeyStage: '길 위',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6'], notificationsOff: true,
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false, phoneAnchor: null,
    galleryItems: [], messageAttachment: null,
    bagPosition: 'shoulder', bagState: 'carried', bagZip: 'closed',
    packageId: 'day9-delivery-box', packageState: 'sealed', packagePosition: 'home-entry', packageTouch: 'none',
    newCableId: 'day9-short-cable', newCableState: 'boxed', newCablePosition: 'boxed', newCablePowerConnected: false,
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bag-side', oldCableVisible: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed',
    lightsOn: true, lightLevel: 'evening', ...extra
  });
  const carried = {packagePosition: 'bag', bagZip: 'partly-open'};
  const bus = {journeyStage: '길 위', bagPosition: 'lap', bagState: 'resting', bagZip: 'open', packagePosition: 'hand'};
  const visit = {...carried, packagePosition: 'bag-opening', journeyStage: '문 앞', bagPosition: 'floor-wall', bagState: 'upright', door: 'closed', posture: 'seated', oldCableVisible: true};
  const tucked = {...visit, oldCablePosition: 'inside-bag', oldCableVisible: false};
  const corner = {...tucked, packagePosition: 'bag-opening'};
  const home = {journeyStage: '귀가', bagPosition: 'table', bagState: 'upright', bagZip: 'open', packagePosition: 'table', oldCablePosition: 'inside-bag'};
  const empty = {...home, packageState: 'empty', packagePosition: 'desk', newCableState: 'unpacked', newCablePosition: 'desk'};
  const tooShort = {...empty, phonePosition: 'bedside', phoneAnchor: 'bedside', newCableState: 'bed-too-short', newCablePosition: 'bedside', newCablePowerConnected: true};
  const desk = {...empty, packagePosition: 'desk', phonePosition: 'desk', phoneAnchor: 'desk', phoneCharging: true, newCableState: 'desk-connected', newCablePosition: 'desk', newCablePowerConnected: true};
  const settled = {...desk, oldCablePosition: 'bedside', oldCableVisible: true};
  const message = '충전선 길이 잘못 샀어. 책상에서 쓰려고.';

  Object.assign(window.STORY, {
    d9_delivery: n('day9street', '퇴근길 · 배송 확인', [
      '배송이 완료되었다는 알림을 확인한다.'
    ], [action('d9_stopAtHome', '집에 들러 상자 챙기기', 'd9_collectBox')], {visual: 'delivery-complete', phonePosition: 'hand', phoneMode: 'delivery-notice', deliveryState: 'delivered', scriptRef: 91}),

    d9_collectBox: n('day9home', '내 집 · 택배를 챙기며', [
      '집에 들러 작은 상자를 챙긴다. 침대에서 쓰려고 주문한 충전선이 들어 있다.'
    ], [action('d9_takeBox', '작은 상자 들기', 'd9_boxTaken', 'd9_boxCollected', [.43, .66])], {visual: 'sealed-box-at-home', journeyStage: '길 위', bagPosition: 'table', bagState: 'upright', scriptRef: 91}),

    d9_boxTaken: n('day9home', '내 집 · 다시 나서기 전', [
      '작은 상자를 챙겨 친구 집으로 향한다. 평소보다 경로가 길어졌다.'
    ], [action('d9_takeBus', '버스에 오르기', 'd9_busBox')], {visual: 'carrying-sealed-box', packagePosition: 'hand', scriptRef: 91}),

    d9_busBox: n('day9bus', '버스 · 가방 옆의 상자', [
      '버스에서 작은 상자를 열어 보려 한다.'
    ], [action('d9_findTapeEnd', '테이프 끝 찾아보기', 'd9_tapeSearch', undefined, [.49, .66])], {...bus, visual: 'sealed-box-on-bus', scriptRef: 93}),

    d9_tapeSearch: n('day9bus', '버스 · 작은 상자', [
      '테이프 끝이 잘 보이지 않는다.'
    ], [action('d9_lookAround', '주변을 한 번 보기', 'd9_busLook')], {...bus, visual: 'searching-sealed-tape', packageTouch: 'tape-search', scriptRef: 93}),

    d9_busLook: n('day9bus', '버스 · 가방 옆의 상자', [
      '주변을 한 번 본다. 포장은 집에 돌아가서 뜯기로 한다.'
    ], [action('d9_putBoxInBag', '상자를 가방에 다시 넣기', 'd9_boxPacked', 'd9_boxPacked', [.36, .73])], {...bus, visual: 'leaving-box-sealed', scriptRef: 93}),

    d9_boxPacked: n('day9bus', '버스 · 가방', [
      '열지 않은 상자를 가방 안에 넣었다.'
    ], [action('d9_goToFriend', '친구 집으로 가기', 'd9_arrive')], {...bus, ...carried, visual: 'sealed-box-packed', scriptRef: 93}),

    d9_arrive: n('day9hallLow', '문 옆에 앉아서', [line('택배 와서 집에 잠깐 들렀어.', '나')],
      [action('d9_talkOldCable', '충전선 이야기하기', 'd9_oldCableTalk')], {...visit, visual: 'parcel-visit', scriptRef: 97}),

    d9_oldCableTalk: n('day9hallLow', '문 옆에 앉아서', [line('충전선 샀는데. 침대에서 쓰는 게 계속 빠져.', '나')],
      [action('d9_noticeOldCable', '가방 옆주머니 보기', 'd9_oldCableVisible', undefined, [.36, .71])], {...visit, visual: 'old-cable-talk', scriptRef: 99}),

    d9_oldCableVisible: n('day9hallLow', '문 옆에 앉아서', [
      '가방 옆주머니에서 오래된 충전선이 조금 보인다.'
    ], [action('d9_pushOldCableIn', '오래된 선을 안으로 밀어 넣기', 'd9_oldCableTucked', 'd9_oldCableTucked', [.36, .71])], {...visit, visual: 'old-cable-at-bag-side', scriptRef: 101}),

    d9_oldCableTucked: n('day9hallLow', '문 옆에 앉아서', [
      '옆주머니에서 보이던 오래된 선을 가방 안으로 밀어 넣었다.'
    ], [action('d9_talkTracking', '주문 이야기 이어가기', 'd9_trackingTalk')], {...tucked, visual: 'old-cable-tucked-away', scriptRef: 101}),

    d9_trackingTalk: n('day9hallLow', '문 옆에 앉아서', [line('주문해 놓고 어디쯤 왔나를 계속 보게 되더라.', '나')],
      [action('d9_continueTrackingTalk', '말 이어가기', 'd9_trackingReply')], {...tucked, visual: 'delivery-tracking-talk', scriptRef: 103}),

    d9_trackingReply: n('day9hallLow', '문 옆에 앉아서', [line('내가 본다고 빨리 오는 것도 아닌데.', '나')],
      [action('d9_waitByDoor', '잠깐 기다리기', 'd9_quiet')], {...tucked, visual: 'tracking-does-not-hurry', scriptRef: 105}),

    d9_quiet: n('day9hallLow', '문 옆에 앉아서', [
      '친구는 대답하지 않는다.'
    ], [action('d9_touchBoxCorner', '상자 모서리에 손 대기', 'd9_boxCorner', undefined, [.33, .62])], {...corner, visual: 'quiet-with-sealed-box', scriptRef: 107}),

    d9_boxCorner: n('day9hallLow', '문 옆에 앉아서', [
      '가방 입구에 보이는 상자 모서리를 만진다.'
    ], [action('d9_releaseBoxCorner', '상자에서 손 떼기', 'd9_handReleased', 'd9_boxCornerReleased', [.33, .62])], {...corner, visual: 'touching-box-corner', packageTouch: 'corner', scriptRef: 107}),

    d9_handReleased: n('day9hallLow', '문 옆에 앉아서', [
      '상자 모서리에서 손을 뗀다.'
    ], [action('d9_sitAWhile', '조금 더 앉아 있기', 'd9_sitting')], {...corner, visual: 'hand-off-box-corner', scriptRef: 107}),

    d9_sitting: n('day9hallLow', '문 옆에 앉아서', [
      '더 꺼낼 이야기가 없어 조금 앉아 있다.'
    ], [action('d9_returnHome', '집으로 돌아가기', 'd9_home', 'd9_visitFinished')], {...corner, visual: 'quiet-before-leaving', scriptRef: 107}),

    d9_home: n('day9home', '내 집 · 택배 상자', [
      '집에 돌아와 가방에서 작은 상자를 꺼냈다.'
    ], [action('d9_openBox', '상자 열기', 'd9_boxOpened', 'd9_boxOpened', [.45, .64])], {...home, visual: 'sealed-box-back-home', scriptRef: 111}),

    d9_boxOpened: n('day9home', '내 집 · 열린 상자', [
      '상자를 열었다. 안에 새 충전선이 있다.'
    ], [action('d9_unpackCable', '새 충전선 꺼내기', 'd9_cableUnpacked', 'd9_newCableUnpacked', [.45, .64])], {...home, visual: 'opened-box-with-new-cable', packageState: 'opened', scriptRef: 111}),

    d9_cableUnpacked: n('day9bedDesk', '내 집 · 침대 옆', [
      '상자에서 꺼낸 새 충전선을 침대 쪽에서 써 본다.'
    ], [action('d9_tryCableAtBed', '새 선을 꽂아 보기', 'd9_cableTooShort', 'd9_shortCableChecked', [.43, .68])], {...empty, visual: 'new-cable-unpacked', phonePosition: 'bedside', phoneAnchor: 'bedside', scriptRef: 111}),

    d9_cableTooShort: n('day9bedDesk', '내 집 · 침대 옆', [
      '새 충전선이 침대 끝까지 닿지 않는다.'
    ], [action('d9_openOrderHistory', '주문 화면 확인하기', 'd9_orderHistory', undefined, [.77, .46])], {...tooShort, visual: 'cable-stops-before-bed-phone', scriptRef: 111}),

    d9_orderHistory: n('day9bedDesk', '내 집 · 주문 기록', [
      '주문 화면에 짧은 길이를 골랐던 기록이 보인다.'
    ], [action('d9_checkChosenLength', '선택했던 길이 확인하기', 'd9_chosenShort', 'd9_orderLengthChecked', [.79, .61])], {...tooShort, visual: 'past-short-option', phonePosition: 'hand', phoneMode: 'order-history', orderLength: 'short', scriptRef: 111}),

    d9_chosenShort: n('day9bedDesk', '내 집 · 주문 기록', [line('내가 이걸 골랐네.', '나')],
      [action('d9_connectAtDesk', '새 선을 책상 쪽에 연결하기', 'd9_deskConnected', 'd9_newCableAtDesk', [.70, .71])], {...tooShort, visual: 'recognizing-own-order', phonePosition: 'hand', phoneMode: 'order-history', orderLength: 'short', scriptRef: 113}),

    d9_deskConnected: n('day9bedDesk', '내 집 · 책상', [
      '새 충전선을 책상 쪽에 꽂았다.'
    ], [action('d9_leaveOldCableByBed', '예전 선은 침대 옆에 두기', 'd9_oldCableBedside', 'd9_oldCableAtBed', [.27, .72])], {...desk, visual: 'short-cable-connected-at-desk', scriptRef: 115}),

    d9_oldCableBedside: n('day9bedDesk', '내 집 · 책상과 침대', [
      '새 선은 책상에 연결돼 있고, 예전 선은 침대 옆에 남겨 두었다.'
    ], [action('d9_writeCableMessage', '친구에게 문자 쓰기', 'd9_messageDraft', undefined, [.79, .60])], {...settled, visual: 'two-cables-two-places', scriptRef: 115}),

    d9_messageDraft: n('day9bedDesk', '내 집 · 책상에서 쓰는 문자', [line(message, '보낼 문자')],
      [action('d9_sendCableMessage', '친구에게 문자 보내기', 'd9_end', 'd9_messageSent', [.795, .82])], {...settled, visual: 'short-cable-message-draft', phonePosition: 'hand', phoneMode: 'friend-message', phoneTarget: '친구', messageText: message, messageDraft: true, scriptRef: 117}),

    d9_end: n('day9bedDesk', '아홉 번째 하루의 끝', [line(message, '내가 보낸 문자')],
      [action('d9_title', '처음 화면으로', '@title'), action('d9_log', '지나온 말들 보기', '@log')], {...settled, visual: 'short-cable-message-sent', phonePosition: 'hand', phoneMode: 'friend-message', phoneTarget: '친구', messageText: message, messageDraft: false, end: true, scriptRef: 117})
  });

  if (!STORY.d8_end.actions.some(item => item.id === 'd9_nextDay')) {
    STORY.d8_end.actions.push(action('d9_nextDay', '다음 날로', 'd9_delivery'));
  }
})();
