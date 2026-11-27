/* Day three preserves the script's wetness branch, borrowed umbrella, and two identical snack bags. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location,
    lines: lines.map(value => typeof value === 'string' ? line(value) : value),
    actions, day: '3일차 · 수요일', dayIndex: 3, ...extra
  });
  const wet = {fact: 'rainWetness', equals: 'socks'};
  const dry = {fact: 'rainWetness', equals: 'shoes'};
  const message = '우산 말리는 중이야. 내일 돌려줘야 해서.';

  Object.assign(window.STORY, {
    d3_office: n('office', '회사 · 퇴근 무렵', [
      '창밖에서 빗소리가 들린다. 가방 옆주머니를 열어 보지만 우산은 없다.',
      line('우산 없어요?', '동료'),
      line('아침에는 안 왔잖아요.', '나'),
      line('일기예보에는 왔는데.', '동료')
    ], [action('d3_borrow', '동료의 우산 받기', 'd3_borrowed', 'd3_umbrellaBorrowed')], {visual: 'rain-office', ambient: '[창밖에서 들리는 빗소리]'}),

    d3_borrowed: n('office', '회사', [
      '동료가 서랍 옆에 세워 둔 우산을 건넨다. 자신은 비가 약해지면 나가겠다며 내일 돌려달라고 한다.',
      '우산을 받아 펼치려 하자 동료가 사무실 밖에서 펴라고 말한다. 손잡이를 다시 내린다.'
    ], [action('d3_goOutside', '우산을 들고 밖으로', 'd3_outside', 'd3_umbrellaReturnDue')], {visual: 'borrowed-umbrella', umbrella: 'borrowed-closed'}),

    d3_outside: n('street', '회사 밖', [
      '사무실을 나와 빌린 우산을 앞에 든다.'
    ], [action('d3_openUmbrella', '밖에서 우산 펴기', 'd3_rain', 'd3_umbrellaOpened')], {visual: 'umbrella-outside', umbrella: 'borrowed-closed', ambient: '[처마 밖으로 떨어지는 빗소리]'}),

    // The rain controller stores rainWetness before entering the common stop node.
    d3_rain: n('rain', '비 오는 퇴근길', [
      '정류장까지 비 오는 길을 걷는다. 바람에 맞춰 우산을 옮기고 발앞의 물웅덩이를 살핀다.'
    ], [], {visual: 'rain-path', umbrella: 'open', minigame: 'rain', minigameNext: 'd3_stop', ambient: '[우산 위로 떨어지는 빗소리]'}),

    d3_stop: n('stop', '버스 정류장', [
      '정류장 지붕 아래로 들어왔다. 빌린 우산에서 물방울이 떨어진다.'
    ], [action('d3_foldUmbrella', '정류장에서 우산 접기', 'd3_transit', 'd3_umbrellaFolded')], {visual: 'rain-stop', umbrella: 'open', ambient: '[지붕 위에 이어지는 빗소리]'}),

    d3_transit: n('transfer', '지하철 환승 통로', [
      '접은 우산을 들고 버스를 탄 뒤 지하철로 갈아탄다. 역에서 내려 친구 집으로 가는 길에 편의점에 들른다.'
    ], [action('d3_enterShop', '편의점에서 과자 고르기', 'd3_shop')], {visual: 'rain-transfer', umbrella: 'closed-wet'}),

    d3_shop: n('shop', '편의점 · 과자 진열대', [
      '내가 먹을 과자를 고른다. 담백한 맛과 진한 맛이 나란히 놓여 있다.'
    ], [
      action('d3_plain', '담백한 과자 두 봉지 고르기', 'd3_checkout', 'd3_snacksChosen', [.366, .635], {setFacts: {snackFlavor: 'plain'}}),
      action('d3_rich', '진한 과자 두 봉지 고르기', 'd3_checkout', 'd3_snacksChosen', [.645, .635], {setFacts: {snackFlavor: 'rich'}})
    ], {visual: 'snack-shelf', umbrella: 'closed-wet'}),

    d3_checkout: n('shop', '편의점 · 계산대', [
      '고른 것과 같은 과자 한 봉지를 더 집어 두 봉지를 계산대에 놓는다.'
    ], [action('d3_buySnacks', '두 봉지를 계산하고 가방에 넣기', 'd3_entrance', 'd3_snacksBought', [.386, .75])], {visual: 'snack-counter', snackVisible: 'two', snackCount: 2, umbrella: 'closed-wet'}),

    d3_entrance: n('hall', '친구의 집 · 현관', [
      '친구의 부모가 우산을 놓을 자리를 가리킨다. 현관 바닥을 내려다본다.'
    ], [action('d3_shoesOff', '우산을 내려놓고 신발 벗기', 'd3_hello', 'd3_shoesOff')], {visual: 'wet-entry', umbrella: 'closed-wet'}),

    d3_hello: n('hall', '친구의 집 · 현관', [
      '젖은 신발을 벗으며 발끝을 오므린다.',
      line('발 젖었니?', '친구의 부모님'),
      line('조금요.', '나')
    ], [action('d3_sit', '문 옆에 앉기', 'd3_seated', 'd3_sitting')], {visual: 'wet-entry'}),

    d3_seated: n('hallLow', '문 옆에 앉아서', [
      '문 옆에 앉아 발가락을 움직인다.'
    ], [
      action('d3_talkWet', '젖은 발 이야기하기', 'd3_wetTalk', undefined, undefined, {when: wet}),
      action('d3_talkShoes', '젖은 발 이야기하기', 'd3_shoesTalk', undefined, undefined, {when: dry})
    ], {visual: 'wet-talk'}),

    d3_wetTalk: n('hallLow', '문 옆에 앉아서', [
      line('양말까지 젖었어.', '나'),
      line('걸을 때는 괜찮았는데 벗으니까 더 찝찝하네.', '나')
    ], [action('d3_takeSnack', '과자 한 봉지 꺼내기', 'd3_offer', 'd3_snackForFriendOut')], {visual: 'wet-talk'}),

    d3_shoesTalk: n('hallLow', '문 옆에 앉아서', [
      line('신발 앞에만 젖었어.', '나')
    ], [action('d3_takeSnack', '과자 한 봉지 꺼내기', 'd3_offer', 'd3_snackForFriendOut')], {visual: 'wet-talk'}),

    d3_offer: n('hallLow', '문 옆에 앉아서', [
      line('내 거 사면서 하나 더 샀어. 여기 옆에 둘게.', '나'),
      line('안 먹고 싶으면 그냥 둬.', '나')
    ], [action('d3_placeFriendSnack', '문에 걸리지 않는 벽 쪽에 놓기', 'd3_snackWall', 'd3_friendSnackPlaced')], {visual: 'snack-in-hand', snackVisible: 'one-in-hand', snackCount: 1}),

    d3_snackWall: n('hallLow', '문 옆에 앉아서', [
      '문이 열릴 때 걸리지 않도록 벽 쪽에 과자 봉지를 두었다. 친구의 대답은 없다.',
      '빌린 우산이 과자보다 가방을 훨씬 많이 차지한다고 혼자 이야기하다 멈춘다.'
    ], [action('d3_leave', '가방 들기', 'd3_parentPickup', 'd3_visitFinished')], {visual: 'snack-wall', snackVisible: 'friend-wall', snackCount: 1}),

    d3_parentPickup: n('hall', '친구의 집 · 복도', [
      '나가려는데 친구의 부모가 복도 청소를 하려고 과자 봉지를 집어 든다.',
      line('이건 식탁에 놓아 둘게.', '친구의 부모님')
    ], [action('d3_watchSnackMove', '과자를 옮기는 모습 보기', 'd3_parentTable', 'd3_friendSnackMovedByParent')], {visual: 'parent-moves-snack', snackVisible: 'parent-hand', snackCount: 1}),

    d3_parentTable: n('hall', '친구의 집 · 식탁 쪽', [
      '부모님이 과자 한 봉지를 식탁 위에 놓는 모습을 본다.'
    ], [action('d3_takeUmbrellaHome', '우산을 챙겨 집으로', 'd3_home', 'd3_umbrellaRetrieved')], {visual: 'parent-snack-table', snackVisible: 'parent-table', snackCount: 1}),

    d3_home: n('bathroom', '내 집 · 욕실', [
      '집에 돌아와 젖은 우산을 욕실로 가져왔다.'
    ], [action('d3_dryUmbrella', '욕실에 우산 펼쳐 놓기', 'd3_umbrellaDrying', 'd3_umbrellaDrying', [.525, .66])], {visual: 'wet-home', umbrella: 'closed-wet'}),

    d3_umbrellaDrying: n('bathroom', '내 집 · 욕실', [
      '펼쳐 놓은 우산에서 물방울이 떨어진다. 내일 돌려줄 수 있도록 여기서 말려 둔다.'
    ], [
      action('d3_removeWetSocks', '축축한 양말 벗기', 'd3_wetSocks', 'd3_wetSocksRemoved', [.43, .90], {when: wet}),
      action('d3_putSocksInBasket', '그날 신은 양말을 빨래통에 넣기', 'd3_laundry', 'd3_socksInBasket', [.23, .68], {when: dry})
    ], {visual: 'umbrella-drying', umbrella: 'drying'}),

    d3_wetSocks: n('bathroom', '내 집 · 욕실', [
      '축축한 양말을 벗어 손에 든다.'
    ], [action('d3_putWetSocksInBasket', '벗은 양말을 빨래통에 넣기', 'd3_laundry', 'd3_socksInBasket', [.23, .68])], {visual: 'wet-socks', umbrella: 'drying'}),

    d3_laundry: n('bathroom', '내 집 · 욕실', [
      '그날 신었던 양말을 빨래통에 넣었다. 가방에 남은 내 과자 한 봉지를 꺼낸다.'
    ], [action('d3_placeOwnSnack', '내 과자를 식탁에 놓기', 'd3_ownSnack', 'd3_ownSnackPlaced')], {visual: 'laundry-basket', umbrella: 'drying'}),

    d3_ownSnack: n('home', '내 집 · 식탁', [
      '내 몫의 과자 한 봉지를 식탁 한쪽에 놓았다. 우산을 만지느라 젖은 손을 내려다본다.'
    ], [action('d3_findTowel', '휴대폰보다 수건부터 찾기', 'd3_towelFind')], {visual: 'own-snack-table', snackVisible: 'own-table', snackCount: 1}),

    d3_towelFind: n('bathroom', '내 집 · 욕실', [
      '욕실에 걸린 수건을 찾았다.'
    ], [action('d3_takeTowel', '수건 집기', 'd3_towelDry', 'd3_towelFound', [.77, .29])], {visual: 'towel-find', umbrella: 'drying'}),

    d3_towelDry: n('bathroom', '내 집 · 욕실', [
      '수건을 집어 젖은 손을 가져간다.'
    ], [action('d3_dryHands', '수건으로 손 닦기', 'd3_phone', 'd3_handsDried')], {visual: 'towel-dry', umbrella: 'drying'}),

    d3_phone: n('home', '내 집 · 식탁', [
      '손의 물기를 닦고 휴대폰을 집는다. 식탁 한쪽에는 내 과자가 그대로 있다.'
    ], [action('d3_writeMessage', '친구에게 문자 쓰기', 'd3_messageDraft')], {visual: 'own-snack-table', snackVisible: 'own-table', snackCount: 1}),

    d3_messageDraft: n('home', '내 집', [
      line(message, '보낼 문자')
    ], [action('d3_send', '문자 보내기', 'd3_messageSent', 'd3_messageSent', [.695, .79])], {visual: 'rain-message', phoneMode: 'message', messageText: message, messageDraft: true, snackVisible: 'own-table', snackCount: 1}),

    d3_messageSent: n('home', '내 집', [
      line(message, '내가 보낸 문자')
    ], [action('d3_finish', '휴대폰 내려놓기', 'd3_end', 'd3_dayFinished')], {visual: 'rain-message', phoneMode: 'message', messageText: message, messageDraft: false, snackVisible: 'own-table', snackCount: 1}),

    d3_end: n('home', '세 번째 하루의 끝', [
      '욕실에 펼쳐 둔 우산을 말리며 하루를 마친다. 식탁에는 내 과자 한 봉지가 남아 있다.'
    ], [action('d3_title', '처음 화면으로', '@title'), action('d3_log', '지나온 말들 보기', '@log')], {end: true, visual: 'own-snack-table', snackVisible: 'own-table', snackCount: 1})
  });
  STORY.d2_end.actions.push(action('d3_nextDay','다음 날로','d3_office'));
})();
