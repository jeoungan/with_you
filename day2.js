/* Day two adapts docs/1챕터_초반대본.md. Dialogue is preserved; menu-first remarks are prototype proposals. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot) => ({id, label, to, flag, spot});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location,
    lines: lines.map(value => typeof value === 'string' ? line(value) : value),
    actions, day: '2일차 · 화요일', dayIndex: 2, ...extra
  });
  const dinnerMessage = '저녁까지 뭐 먹을지 못 정하다가 집에 있던 거 먹었어.';

  Object.assign(window.STORY, {
    d2_lunch: n('office', '회사 · 점심시간', [
      '동료가 지도 앱으로 근처 식당을 보고 있다. 내 화면 한쪽에는 아직 마무리하지 못한 일이 남아 있다.',
      line('뭐 먹을래요?', '동료'),
      line('아무거나요.', '나'),
      line('그럼 면?', '동료'),
      line('좋아요.', '나'),
      line('면은 어제 먹었는데.', '동료')
    ], [action('d2_menu', '근처 식당 메뉴 살펴보기', 'd2_menu')], {visual: 'lunch-map'}),

    d2_menu: n('lunch', '근처 식당 메뉴', [
      '동료가 화면을 조금 내린다. 면 메뉴와 돈가스 메뉴가 보인다.'
    ], [
      action('d2_noodles', '면 메뉴 먼저 살펴보기', 'd2_noodles', 'd2_noodlesFirst', [.34, .44]),
      action('d2_pork', '돈가스 메뉴 먼저 살펴보기', 'd2_pork', 'd2_porkFirst', [.67, .44])
    ], {visual: 'lunch-menu'}),

    d2_noodles: n('lunch', '근처 식당 메뉴', [
      line('면 말고 다른 것도 있네요.', '나'),
      '메뉴를 조금 더 살펴보다가, 결국 돈가스집에 가기로 한다.'
    ], [action('d2_goLunch', '동료와 돈가스집으로', 'd2_soldout')], {visual: 'lunch-menu', menuFirst: 'noodles'}),

    d2_pork: n('lunch', '근처 식당 메뉴', [
      line('여기 돈가스도 있네요.', '나'),
      '메뉴를 조금 더 살펴보다가, 결국 돈가스집에 가기로 한다.'
    ], [action('d2_goLunch', '동료와 돈가스집으로', 'd2_soldout')], {visual: 'lunch-menu', menuFirst: 'pork'}),

    d2_soldout: n('lunch', '돈가스집 앞', [
      '도착했을 때에는 준비한 돈가스가 모두 나갔다. 동료와 나란히 옆 식당으로 간다.'
    ], [action('d2_nextRestaurant', '옆 식당 메뉴 보기', 'd2_order')], {visual: 'lunch-soldout'}),

    d2_order: n('lunch', '옆 식당', [
      '메뉴판에서 김치찌개를 찾았다. 메뉴판을 내려놓고 주문할 준비를 한다.'
    ], [action('d2_orderStew', '김치찌개 주문하기', 'd2_meal', 'd2_stewOrdered', [.5, .45])], {visual: 'lunch-stew-menu'}),

    d2_meal: n('lunch', '옆 식당', [
      '김치찌개와 밥이 식탁에 놓인다. 동료와 점심을 먹는다.'
    ], [action('d2_finishLunch', '식사를 마치고 회사로', 'd2_office', 'd2_lunchEaten')], {visual: 'lunch-stew', ambient: '[식당에서 그릇과 수저가 부딪히는 소리]'}),

    d2_office: n('office', '회사 · 퇴근 무렵', [
      '점심에 남겨 두었던 일을 마무리한다. 저장한 문서를 닫고 퇴근 준비를 한다.'
    ], [action('d2_leaveWork', '가방을 들고 나가기', 'd2_transfer', 'd2_workFinished', [.78, .62])], {visual: 'office-finished'}),

    d2_transfer: n('transfer', '익숙한 환승 통로', [
      '버스에서 내려 어제 찾아봤던 안내판을 본다. 지하철 타는 곳이 어느 쪽인지 기억난다.'
    ], [action('d2_subway', '지하철 타는 곳으로', 'd2_walk', 'd2_familiarRoute', [.29, .38])], {ambient: '[통로에 울리는 발소리]'}),

    d2_walk: n('street', '친구 집으로 가는 골목', [
      '지하철에서 내려 어제 걸었던 길을 따라간다.'
    ], [action('d2_arrive', '친구 집으로', 'd2_entrance')], {ambient: '[길을 따라 이어지는 발소리]'}),

    d2_entrance: n('hall', '친구의 집 · 현관', [
      '친구의 부모에게 인사하고 복도로 들어간다. 어제 앉았던 자리가 보인다.'
    ], [action('d2_sit', '같은 문 옆에 앉기', 'd2_talk', 'd2_sitting')]),

    d2_talk: n('hallLow', '문 옆에 앉아서', [
      line('오늘 회사 사람이랑 점심 먹으러 갔는데.', '나'),
      line('메뉴를 계속 못 고르는 거야. 뭐든 괜찮다고 했는데 계속 물어봐.', '나'),
      line('그래서 돈가스 먹으러 갔거든. 끝났대.', '나'),
      '안쪽에서는 아무 말도 들리지 않는다.',
      line('결국 옆집에서 김치찌개 먹었어.', '나'),
      line('맛은 있었어.', '나'),
      '웃을 듯하다가 입을 다문다.'
    ], [action('d2_clock', '휴대폰 시간 보기', 'd2_clock', 'd2_timeChecked')]),

    d2_clock: n('hallLow', '문 옆에 앉아서', [
      '휴대폰 시간을 한 번 본다.'
    ], [action('d2_putPhoneDown', '휴대폰 내려놓기', 'd2_reflection')], {phoneMode: 'clock'}),

    d2_reflection: n('hallLow', '문 옆에 앉아서', [
      line('내가 먼저 골랐으면 됐는데. 나도 계속 아무거나 먹는다고 했네.', '나')
    ], [action('d2_quiet', '잠깐 말을 멈추기', 'd2_quiet')]),

    d2_quiet: n('hallLow', '문 옆에 앉아서', [
      '문 옆에 조금 더 앉아 있다.'
    ], [action('d2_leave', '가방 들기', 'd2_leave')], {ambient: '[복도 건너에서 그릇 내려놓는 소리]'}),

    d2_leave: n('hall', '방문 앞', [
      line('갈게. 내일도 퇴근하고 들를게.', '나')
    ], [action('d2_home', '집으로 돌아가기', 'd2_delivery')]),

    d2_delivery: n('kitchen', '내 집 · 저녁', [
      '집에 돌아와 휴대폰에서 배달 메뉴를 넘긴다.'
    ], [action('d2_moreDelivery', '다른 배달 메뉴도 보기', 'd2_deliveryMore', 'd2_deliveryBrowsed', [.65, .56])], {visual: 'delivery', phoneMode: 'delivery'}),

    d2_deliveryMore: n('kitchen', '내 집 · 저녁', [
      '메뉴를 조금 더 넘기다 휴대폰을 내려놓는다. 냉장고 쪽을 본다.'
    ], [action('d2_openFridge', '냉장고 열기', 'd2_fridge', 'd2_fridgeOpened', [.27, .39])], {visual: 'delivery-down'}),

    d2_fridge: n('kitchen', '내 집 · 부엌', [
      '냉장고 안에 남은 반찬이 있다.'
    ], [action('d2_takeSides', '남은 반찬 꺼내기', 'd2_sides', 'd2_sidesTaken', [.205, .475])], {visual: 'fridge-open'}),

    d2_sides: n('kitchen', '내 집 · 부엌', [
      '반찬을 식탁 위에 놓고 밥을 데울 준비를 한다.'
    ], [action('d2_warmRice', '밥 데우기', 'd2_rice', 'd2_riceWarmed', [.72, .4])], {visual: 'side-dishes'}),

    d2_rice: n('kitchen', '내 집 · 부엌', [
      '데운 밥을 반찬 옆에 놓았다.'
    ], [action('d2_eatDinner', '집에 있던 것으로 저녁 먹기', 'd2_dinner', 'd2_dinnerEaten', [.66, .84])], {visual: 'rice-ready'}),

    d2_dinner: n('kitchen', '내 집 · 식탁', [
      '저녁을 먹고 수저를 내려놓는다. 식탁 한쪽에 휴대폰이 놓여 있다.'
    ], [action('d2_writeMessage', '휴대폰을 집어 문자 쓰기', 'd2_messageDraft')], {visual: 'meal'}),

    d2_messageDraft: n('home', '내 집', [
      line(dinnerMessage, '보낼 문자')
    ], [action('d2_send', '문자 보내기', 'd2_messageSent', 'd2_messageSent', [.695, .79])], {phoneMode: 'message', messageText: dinnerMessage, messageDraft: true}),

    d2_messageSent: n('home', '내 집', [
      line(dinnerMessage, '내가 보낸 문자')
    ], [action('d2_finish', '휴대폰 내려놓기', 'd2_end', 'd2_dayFinished')], {phoneMode: 'message', messageText: dinnerMessage, messageDraft: false}),

    d2_end: n('home', '두 번째 하루의 끝', [
      '식탁에 휴대폰을 내려놓았다. 오늘은 여기까지.'
    ], [action('d2_title', '처음 화면으로', '@title'), action('d2_log', '지나온 말들 보기', '@log')], {end: true})
  });
})();
