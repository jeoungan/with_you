/* Staged Monday adaptation of the existing day-eight script.
   The lunch was not photographed; historical images keep their original owners. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '8일차 · 월요일', dayIndex: 8, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6'], notificationsOff: true,
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false,
    bagPosition: 'offscreen', bagState: 'offscreen', bagZip: 'closed',
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed',
    noodlePhotoTaken: false, photoLookup: null, messageAttachment: null,
    lightsOn: true, ...extra
  });
  const lunch = {
    protagonistFood: 'warm-noodles', coworkerFood: 'bibim-noodles',
    protagonistMealState: 'served', coworkerMealState: 'served',
    restaurantCupOwner: 'restaurant', restaurantCupUser: 'protagonist', restaurantCupPosition: 'far',
    utensilsState: 'unprepared', steamState: 'rising', lightLevel: 'day'
  };
  const visit = {journeyStage: '문 앞', phonePosition: 'bag', bagPosition: 'floor-wall', bagState: 'against-wall', door: 'closed', posture: 'seated', lightLevel: 'evening'};
  const upright = {...visit, bagState: 'upright'};
  const home = {journeyStage: '귀가', bagPosition: 'table', bagState: 'upright', phonePosition: 'hand', lightLevel: 'evening'};
  const gallery = {...home, phoneMode: 'gallery-search', photoLookup: 'searching', galleryItems: [
    {id: 'd4_lunch_photo', source: 'assets/day4-lunch-photo-v1.png', dayIndex: 4, owner: 'protagonist'}
  ]};
  const message = '점심에 국수 먹었다고 하니까 또 배고프네.';

  Object.assign(window.STORY, {
    d8_office: n('day8office', '회사 · 오전 일을 마친 뒤', [
      '오전 일을 마치고 동료의 책상 옆에 선다. 동료가 시계를 본다.'
    ], [action('d8_waitForCoworker', '동료가 저장할 때까지 기다리기', 'd8_coworkerReady')], {visual: 'coworker-before-lunch', coworkerWorkState: 'checking-time', scriptRef: 51}),

    d8_coworkerReady: n('day8office', '회사 · 동료의 책상 옆', [
      '동료가 저장 버튼을 누른다.', line('오늘은 정해 놨으니까 빨리 먹겠네요.', '동료')
    ], [action('d8_replyCoworker', '대답하기', 'd8_officeReply')], {visual: 'coworker-work-saved', coworkerWorkState: 'saved', scriptRef: 53}),

    d8_officeReply: n('day8office', '회사 · 동료의 책상 옆', [line('그러게요.', '나')],
      [action('d8_goNoodleShop', '미리 정한 국수집으로 가기', 'd8_noodleShop')], {visual: 'leaving-for-planned-lunch', coworkerWorkState: 'saved', scriptRef: 55}),

    d8_noodleShop: n('day8noodles', '국수집 · 자리에 앉아서', [
      '국수집에는 자리가 있다. 메뉴판 대신 지난밤에 생각한 메뉴를 떠올린다.'
    ], [action('d8_orderPlannedNoodles', '미리 생각한 메뉴 주문하기', 'd8_ordered', 'd8_noodlesOrdered')], {...lunch, visual: 'noodle-table-before-order', protagonistMealState: 'not-served', coworkerMealState: 'not-served', steamState: 'none', scriptRef: 57}),

    d8_ordered: n('day8noodles', '국수집 · 주문한 뒤', [
      '나는 따뜻한 국수를, 동료는 비빔국수를 주문한다.'
    ], [action('d8_waitForNoodles', '음식 기다리기', 'd8_served')], {...lunch, visual: 'noodles-ordered', protagonistMealState: 'not-served', coworkerMealState: 'not-served', steamState: 'none', scriptRef: 57}),

    d8_served: n('day8noodles', '국수집 · 점심', [
      '음식이 나오자 동료가 내 그릇을 본다.'
    ], [action('d8_hearCoworkerChoice', '동료의 말 듣기', 'd8_coworkerRegret')], {...lunch, visual: 'two-noodle-bowls', scriptRef: 57}),

    d8_coworkerRegret: n('day8noodles', '국수집 · 점심', [line('국물 있는 걸 시킬 걸 그랬나.', '동료')],
      [action('d8_replyBeforeBite', '대답하기', 'd8_beforeBiteReply')], {...lunch, visual: 'coworker-looks-at-warm-bowl', scriptRef: 59}),

    d8_beforeBiteReply: n('day8noodles', '국수집 · 점심', [line('아직 한 입도 안 먹었는데요.', '나')],
      [action('d8_hearCoworkerReason', '동료의 말 듣기', 'd8_coworkerReason')], {...lunch, visual: 'before-first-bite', scriptRef: 61}),

    d8_coworkerReason: n('day8noodles', '국수집 · 점심', [line('남의 건 다 괜찮아 보여서.', '동료')],
      [action('d8_waitForFirstBite', '식사 이어가기', 'd8_firstBite')], {...lunch, visual: 'coworker-choice-talk', scriptRef: 63}),

    d8_firstBite: n('day8noodles', '국수집 · 점심', [
      '동료가 자기 비빔국수를 먼저 한 입 먹는다.'
    ], [action('d8_pullWaterCup', '물컵 당겨 놓기', 'd8_cupNear', 'd8_restaurantCupMoved', [.37, .67])], {...lunch, visual: 'coworker-first-bite', coworkerMealState: 'first-bite', scriptRef: 65}),

    d8_cupNear: n('day8noodles', '국수집 · 점심', [
      '물컵을 내 쪽으로 당겨 놓는다.'
    ], [action('d8_prepareUtensils', '수저 챙기기', 'd8_utensilsReady', 'd8_utensilsReady', [.57, .78])], {...lunch, visual: 'restaurant-cup-near', coworkerMealState: 'eating', restaurantCupPosition: 'near', scriptRef: 65}),

    d8_utensilsReady: n('day8noodles', '국수집 · 점심', [
      '수저와 물을 챙긴다. 따뜻한 국수에서 김이 오른다.'
    ], [action('d8_waitForSteam', '김이 조금 가라앉기를 기다리기', 'd8_steamSettled')], {...lunch, visual: 'utensils-ready', coworkerMealState: 'eating', restaurantCupPosition: 'near', utensilsState: 'ready', scriptRef: 65}),

    d8_steamSettled: n('day8noodles', '국수집 · 점심', [
      '국수의 김이 조금 가라앉았다. 식사를 이어간다.'
    ], [action('d8_finishLunch', '식사 마치기', 'd8_lunchFinished', 'd8_lunchFinished')], {...lunch, visual: 'steam-settled', protagonistMealState: 'eating', coworkerMealState: 'eating', restaurantCupPosition: 'near', utensilsState: 'ready', steamState: 'settling', scriptRef: 65}),

    d8_lunchFinished: n('day8noodles', '국수집 · 식사를 마친 뒤', [
      '동료는 자기 비빔국수도 다 먹었다.'
    ], [action('d8_visitAfterWork', '퇴근 후 친구 집으로 가기', 'd8_arrive')], {...lunch, visual: 'coworker-finished-own-bowl', protagonistMealState: 'meal-finished', coworkerMealState: 'finished', restaurantCupPosition: 'near', utensilsState: 'ready', steamState: 'none', scriptRef: 75}),

    d8_arrive: n('day8hallLow', '문 옆에 앉아서', [line('어제 말한 데 갔어. 국수집이었어.', '나')],
      [action('d8_talkPlannedMenu', '점심 이야기 이어가기', 'd8_menuTalk')], {...visit, visual: 'noodle-place-talk', scriptRef: 69}),

    d8_menuTalk: n('day8hallLow', '문 옆에 앉아서', [line('주말부터 골라 놨는데, 나오자마자 내 게 더 맛있어 보인대.', '나')],
      [action('d8_noticeBagSliding', '가방 쪽 보기', 'd8_bagSliding')], {...visit, visual: 'planned-menu-talk', scriptRef: 71}),

    d8_bagSliding: n('day8hallLow', '문 옆에 앉아서', [
      '벽에 둔 가방이 조금 미끄러진다.'
    ], [action('d8_supportBag', '팔꿈치로 가방 받치기', 'd8_bagSupported', undefined, [.29, .77])], {...visit, visual: 'bag-sliding', bagState: 'sliding', scriptRef: 73}),

    d8_bagSupported: n('day8hallLow', '문 옆에 앉아서', [
      '팔꿈치로 가방을 받친다.'
    ], [action('d8_standBagUp', '가방 다시 세우기', 'd8_bagUpright', 'd8_bagSteadied', [.29, .74])], {...visit, visual: 'bag-elbow-supported', bagState: 'elbow-supported', armPose: 'elbow-support', scriptRef: 73}),

    d8_bagUpright: n('day8hallLow', '문 옆에 앉아서', [
      '가방을 다시 세웠다.'
    ], [action('d8_finishCoworkerStory', '점심 이야기 이어가기', 'd8_coworkerFinished')], {...upright, visual: 'bag-upright-again', scriptRef: 73}),

    d8_coworkerFinished: n('day8hallLow', '문 옆에 앉아서', [line('그러고는 자기 것도 다 먹었어.', '나')],
      [action('d8_waitByDoor', '잠깐 기다리기', 'd8_quiet')], {...upright, visual: 'coworker-finished-talk', scriptRef: 75}),

    d8_quiet: n('day8hallLow', '문 옆에 앉아서', [
      '문 안에서는 대답이 없다.'
    ], [action('d8_reachForPhone', '휴대폰을 꺼내려다 멈추기', 'd8_reachPhone', undefined, [.29, .69])], {...upright, visual: 'quiet-door', scriptRef: 77}),

    d8_reachPhone: n('day8hallLow', '문 옆에 앉아서', [
      '휴대폰을 꺼내려다가 가방 지퍼에 손을 둔다.'
    ], [action('d8_closeBagZip', '가방 지퍼만 다시 닫기', 'd8_zipClosed', 'd8_bagZipClosed', [.29, .69])], {...upright, visual: 'hand-at-bag-zip', bagZip: 'partly-open', armPose: 'zipper', scriptRef: 77}),

    d8_zipClosed: n('day8hallLow', '문 옆에 앉아서', [
      '휴대폰은 꺼내지 않고 가방 지퍼만 다시 닫는다.'
    ], [action('d8_talkHotBroth', '국물 이야기하기', 'd8_hotBroth')], {...upright, visual: 'bag-zip-closed', scriptRef: 77}),

    d8_hotBroth: n('day8hallLow', '문 옆에 앉아서', [line('나는 국물이 좀 뜨거웠어.', '나')],
      [action('d8_goHome', '집으로 돌아가기', 'd8_home', 'd8_visitFinished')], {...upright, visual: 'warm-broth-talk', scriptRef: 79}),

    d8_home: n('day8home', '내 집 · 돌아온 뒤', [
      '집에 돌아와 점심에 먹은 국수 사진을 찾아보려 한다.'
    ], [action('d8_findLunchPhoto', '휴대폰에서 사진 찾아보기', 'd8_gallerySearch', undefined, [.79, .69])], {...home, visual: 'home-before-photo-search', phonePosition: 'bag', scriptRef: 81}),

    d8_gallerySearch: n('day8home', '내 집 · 사진을 찾으며', [
      '점심에 먹은 국수 사진을 찾아본다.'
    ], [action('d8_checkNoPhoto', '사진 확인하기', 'd8_photoAbsent', 'd8_noodlePhotoChecked', [.79, .46])], {...gallery, visual: 'searching-existing-photos', scriptRef: 81}),

    d8_photoAbsent: n('day8home', '내 집 · 사진을 찾은 뒤', [
      '이번에는 국수 사진을 찍지 않았다는 것을 알았다.'
    ], [action('d8_writeMessageOnly', '사진 없이 문자 쓰기', 'd8_messageDraft', undefined, [.79, .70])], {...gallery, visual: 'no-noodle-photo', photoLookup: 'not-taken', scriptRef: 81}),

    d8_messageDraft: n('day8home', '내 집 · 귀가 문자', [line(message, '보낼 문자')],
      [action('d8_sendMessageOnly', '친구에게 문자 보내기', 'd8_end', 'd8_messageSent', [.795, .82])], {...home, visual: 'noodle-message-draft', phoneMode: 'friend-message', phoneTarget: '친구', photoLookup: 'not-taken', messageText: message, messageDraft: true, scriptRef: 83}),

    d8_end: n('day8home', '여덟 번째 하루의 끝', [line(message, '내가 보낸 문자')],
      [action('d8_title', '처음 화면으로', '@title'), action('d8_log', '지나온 말들 보기', '@log')], {...home, visual: 'noodle-message-sent', phoneMode: 'friend-message', phoneTarget: '친구', photoLookup: 'not-taken', messageText: message, messageDraft: false, end: true, scriptRef: 83})
  });

  if (!STORY.d7_end.actions.some(item => item.id === 'd8_nextDay')) {
    STORY.d7_end.actions.push(action('d8_nextDay', '다음 날로', 'd8_office'));
  }
})();
