/* Staged Wednesday adaptation: the old transfer fact changes one question,
   never its timing. No new message, photograph, purchase, or home routine. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '10일차 · 수요일', dayIndex: 10, journeyStage: '길 위',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    notificationsOff: true, phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false,
    galleryItems: [], messageAttachment: null,
    bagPosition: 'shoulder', bagState: 'carried', bagZip: 'closed', strapState: 'resting', handPose: null,
    exitState: 'construction', routeStage: 'usual-exit', constructionVisible: false, detourArrowVisible: false,
    shopId: 'opposite-exit-bakery', shopFocused: false, shopLights: 'unspecified', shopEntered: false, shopPurchase: false,
    packageId: 'day9-delivery-box', packageState: 'empty', packagePosition: 'desk',
    newCableId: 'day9-short-cable', newCablePosition: 'desk',
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', homePropsVisible: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed',
    friendVoice: null, lightLevel: 'evening', ...extra
  });
  const visit = {journeyStage: '문 앞', routeStage: 'visit', bagPosition: 'floor-wall', bagState: 'upright', door: 'closed', posture: 'seated'};
  const released = {...visit, strapState: 'released'};
  const onTime = {fact: 'transferDay4', equals: 'on-time'};
  const missed = {fact: 'transferDay4', equals: 'missed'};

  Object.assign(window.STORY, {
    d10_exitClosure: n('day10exit', '지하철 · 평소 출구', [
      '평소 나가던 출구에 공사 안내가 붙어 있다.'
    ], [action('d10_checkDetourSign', '공사 안내 확인하기', 'd10_detourSign', 'd10_exitNoticeChecked', [.41, .48])], {visual: 'usual-exit-closed', constructionVisible: true, detourArrowVisible: true, scriptRef: 125}),

    d10_detourSign: n('day10exit', '지하철 · 우회 안내', [
      '안내 화살표가 다른 출구를 가리킨다.'
    ], [action('d10_followDetour', '화살표를 따라 다른 출구로 가기', 'd10_otherExit', 'd10_detourFollowed', [.70, .47])], {visual: 'detour-arrow', routeStage: 'detour', constructionVisible: true, detourArrowVisible: true, scriptRef: 125}),

    d10_otherExit: n('day10crossing', '다른 출구 앞', [
      '반대쪽 출구로 나왔다. 건너편에 익숙한 건물이 보인다.'
    ], [action('d10_approachExtraCrossing', '건너편으로 가는 길 보기', 'd10_extraCrossing')], {visual: 'familiar-building-across-road', routeStage: 'other-exit', crossingState: 'approach', scriptRef: 125}),

    d10_extraCrossing: n('day10crossing', '횡단보도 앞', [
      '평소보다 횡단보도를 하나 더 지나야 한다.'
    ], [action('d10_crossExtraRoad', '횡단보도 건너기', 'd10_crossed', 'd10_extraCrossed', [.53, .68])], {visual: 'extra-crossing', routeStage: 'extra-crossing', crossingState: 'before', scriptRef: 125}),

    d10_crossed: n('day10crossing', '횡단보도를 건넌 뒤', [
      '횡단보도를 건너 친구 집 쪽으로 간다.'
    ], [action('d10_noticeBakery', '반대쪽 길을 지나기', 'd10_bakeryNoticed', 'd10_bakeryNoticed')], {visual: 'extra-crossing-finished', routeStage: 'crossed', crossingState: 'crossed', scriptRef: 125}),

    d10_bakeryNoticed: n('day10bakery', '친구 집으로 가는 길 · 빵집 앞', [
      '반대쪽으로 나오니 길에 빵집이 보인다.'
    ], [action('d10_visitFriend', '친구 집으로 가기', 'd10_arrive')], {visual: 'bakery-on-detour', routeStage: 'crossed', shopFocused: true, scriptRef: 143}),

    d10_arrive: n('day10hallLow', '문 옆에 앉아서', [line('오늘은 반대쪽으로 나왔어. 맨날 나오는 데를 막아 놨더라.', '나')],
      [action('d10_waitByDoor', '잠깐 기다리기', 'd10_pause')], {...visit, visual: 'different-exit-talk', scriptRef: 129}),

    d10_pause: n('day10hallLow', '문 옆에 앉아서', [
      '잠시 뒤 문 안에서 말이 들린다.'
    ], [
      action('d10_hearOnTimeQuestion', '문 안의 말 듣기', 'd10_friendOnTime', undefined, undefined, {when: onTime}),
      action('d10_hearMissedQuestion', '문 안의 말 듣기', 'd10_friendMissed', undefined, undefined, {when: missed})
    ], {...visit, visual: 'before-one-question', scriptRef: 131}),

    d10_friendOnTime: n('day10hallLow', '문 옆에 앉아서', [line('역 잘못 내렸어?', '친구')],
      [action('d10_replyOnTimeQuestion', '역은 제대로 내렸다고 말하기', 'd10_properStation')], {...visit, visual: 'question-from-inside', friendVoice: 'inside-door', friendQuestionKind: 'on-time', scriptRef: 133}),

    d10_friendMissed: n('day10hallLow', '문 옆에 앉아서', [line('또 잘못 내렸어?', '친구')],
      [action('d10_replyMissedQuestion', '역은 제대로 내렸다고 말하기', 'd10_properStation')], {...visit, visual: 'question-from-inside', friendVoice: 'inside-door', friendQuestionKind: 'missed', scriptRef: 133}),

    d10_properStation: n('day10hallLow', '문 옆에 앉아서', [line('아니. 오늘은 제대로 내렸어.', '나')],
      [action('d10_explainClosedExit', '출구 이야기 이어가기', 'd10_exitExplain')], {...visit, visual: 'correct-station-today', scriptRef: 137}),

    d10_exitExplain: n('day10hallLow', '문 옆에 앉아서', [line('출구를 막았다고.', '나')],
      [action('d10_pauseAfterExplanation', '잠깐 조용히 있기', 'd10_quiet')], {...visit, visual: 'closed-exit-explanation', scriptRef: 139}),

    d10_quiet: n('day10hallLow', '문 옆에 앉아서', [
      '대답은 더 돌아오지 않는다.'
    ], [action('d10_wrapBagStrap', '가방 끈을 손가락에 감기', 'd10_strapWrapped', 'd10_strapWrapped', [.35, .78])], {...visit, visual: 'quiet-after-one-question', scriptRef: 141}),

    d10_strapWrapped: n('day10hallLow', '문 옆에 앉아서', [
      '가방 끈을 손가락에 감는다.'
    ], [action('d10_releaseBagStrap', '감은 가방 끈 풀기', 'd10_strapReleased', 'd10_strapReleased', [.35, .78])], {...visit, visual: 'strap-around-fingers', strapState: 'wrapped', handPose: 'strap-wrap', scriptRef: 141}),

    d10_strapReleased: n('day10hallLow', '문 옆에 앉아서', [
      '손가락에 감았던 가방 끈을 푼다.'
    ], [action('d10_talkBakery', '오는 길에 본 빵집 이야기하기', 'd10_bakeryTalk')], {...released, visual: 'strap-released', handPose: 'strap-release', scriptRef: 141}),

    d10_bakeryTalk: n('day10hallLow', '문 옆에 앉아서', [line('반대쪽으로 나오니까 거기 빵집이 있더라.', '나')],
      [action('d10_continueShopStory', '가게 이야기 조금 더 하기', 'd10_moreShopTalk')], {...released, visual: 'bakery-discovery-talk', scriptRef: 143}),

    d10_moreShopTalk: n('day10hallLow', '문 옆에 앉아서', [
      '새로 알게 된 가게의 이야기를 조금 더 한다.'
    ], [action('d10_leaveForHome', '바뀐 출구를 따라 돌아가기', 'd10_returnRoute', 'd10_visitFinished')], {...released, visual: 'finishing-short-shop-story', scriptRef: 145}),

    d10_returnRoute: n('day10crossing', '귀갓길 · 바뀐 출구로', [
      '돌아갈 때에도 바뀐 출구를 따라간다.'
    ], [action('d10_passDarkBakery', '같은 가게 앞을 지나기', 'd10_end', 'd10_dayFinished')], {visual: 'returning-by-detour', journeyStage: '귀가', routeStage: 'return-route', crossingState: 'return', strapState: 'released', shopLights: 'off', lightLevel: 'night', scriptRef: 145}),

    d10_end: n('day10bakery', '귀갓길 · 빵집 앞', [
      '가게에는 이미 불이 꺼져 있다.'
    ], [action('d10_title', '처음 화면으로', '@title'), action('d10_log', '지나온 말들 보기', '@log')], {visual: 'same-bakery-lights-off', journeyStage: '귀가', routeStage: 'return-route', strapState: 'released', shopFocused: true, shopLights: 'off', lightLevel: 'night', end: true, scriptRef: 145})
  });

  if (!STORY.d9_end.actions.some(item => item.id === 'd10_nextDay')) {
    STORY.d9_end.actions.push(action('d10_nextDay', '다음 날로', 'd10_exitClosure'));
  }
})();
