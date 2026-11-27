/* Staged day-seven adaptation. Load only after the v0.23 runtime is archived.
   Keeps existing flavor facts and source dialogue; no new friend response. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '7일차 · 일요일', dayIndex: 7, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6'], notificationsOff: true,
    phonePosition: 'table', phoneMode: 'idle', phoneTarget: null, phoneCharging: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed',
    rackPosition: 'moved', rackVisible: false, laundryPhase: 'collected',
    socksState: 'two-pairs', wednesdaySocksPosition: 'with-laundry', otherSocksPosition: 'matched-with-laundry',
    towelState: 'folded', snackState: 'sealed', snackPosition: 'own-table',
    snackCount: 1, snackAmount: 'full', snackOwner: 'protagonist', memoState: 'revised',
    alarmSet: false, lightsOn: true, ...extra
  });
  // Implementation mapping only: retain the day-three plain/rich choice and packaging.
  const plain = {fact: 'snackFlavor', equals: 'plain'};
  const rich = {fact: 'snackFlavor', equals: 'rich'};
  const incoming = '여기는 내일 열어요. 여기 갈까요?';
  const reply = '좋아요. 이번엔 일찍 나가요.';
  const morning = {rackVisible: true, laundryPhase: 'dry', socksState: 'pair-and-single', wednesdaySocksPosition: 'rack', otherSocksPosition: 'rack-end', towelState: 'unfolded', memoState: 'written'};
  const folded = {snackState: 'half-folded', snackAmount: 'half'};
  const packed = {...folded, snackPosition: 'bag', phonePosition: 'bag'};
  const travel = {...packed, journeyStage: '길 위', lightLevel: 'day'};
  const coworker = {...travel, phonePosition: 'hand', phoneMode: 'coworker-message', phoneTarget: '동료', incomingText: incoming, coworkerReplySent: false, mapState: 'preview'};
  const visit = {...packed, journeyStage: '문 앞', door: 'closed', posture: 'seated', lightLevel: 'day'};
  const home = {...packed, journeyStage: '귀가', phonePosition: 'table', lightLevel: 'evening'};

  Object.assign(window.STORY, {
    d7_morning: n('day7home', '내 집 · 일요일 아침', [
      '어제 옮겨 둔 건조대의 빨래를 본다.'
    ], [action('d7_collectLaundry', '빨래 걷기', 'd7_laundryCollected', 'd7_laundryCollected', [.36, .62])], {...morning, visual: 'dry-laundry', scriptRef: 441}),

    d7_laundryCollected: n('day7home', '내 집 · 빨래를 걷은 뒤', [
      '걷은 빨래에서 수건을 집는다. 건조대 끝에는 어제 남겨 둔 양말 한 짝이 있다.'
    ], [action('d7_foldTowel', '수건 접기', 'd7_sockFound', 'd7_sockFound', [.56, .68])], {...morning, visual: 'towel-unfolded', laundryPhase: 'collected', wednesdaySocksPosition: 'with-laundry', scriptRef: 441}),

    d7_sockFound: n('day7home', '내 집 · 수건', [
      '수건을 접자 그 안에서 어제 찾던 양말이 떨어진다.'
    ], [action('d7_matchSocks', '남은 한 짝과 맞춰 놓기', 'd7_socksMatched', 'd7_socksMatched', [.64, .71])], {...morning, visual: 'sock-from-towel', laundryPhase: 'collected', towelState: 'folded', socksState: 'found-other', wednesdaySocksPosition: 'with-laundry', foundSockPosition: 'below-towel', scriptRef: 441}),

    d7_socksMatched: n('day7home', '내 집 · 빨래를 정리하며', [
      '수건에서 나온 양말을 건조대에 남아 있던 한 짝과 맞춰 놓는다.'
    ], [action('d7_checkFridge', '냉장고와 메모 확인하기', 'd7_fridge', undefined, [.75, .42])], {visual: 'socks-matched', rackVisible: true, socksPosition: 'with-laundry', memoState: 'written', scriptRef: 441}),

    d7_fridge: n('day7kitchen', '내 집 · 냉장고', [
      '장을 보러 나가기 전 냉장고 안을 확인한다.'
    ], [action('d7_checkMemo', '어제 적은 메모 보기', 'd7_memo', undefined, [.48, .76])], {visual: 'fridge-and-memo', fridgeOpen: true, memoState: 'written', scriptRef: 443}),

    d7_memo: n('day7kitchen', '내 집 · 장보기 메모', [
      '냉장고와 어제 적어 둔 메모를 번갈아 본다.'
    ], [action('d7_eraseMemoItem', '적어 둔 것 하나 지우기', 'd7_memoErased', undefined, [.48, .76])], {visual: 'memo-check', fridgeOpen: true, memoState: 'written', scriptRef: 443}),

    d7_memoErased: n('day7kitchen', '내 집 · 장보기 메모', [
      '메모에서 한 항목을 지웠다.'
    ], [action('d7_rewriteMemoItem', '다시 적기', 'd7_memoRewritten', 'd7_memoRevised', [.48, .76])], {visual: 'memo-erased', fridgeOpen: true, memoState: 'one-erased', scriptRef: 443}),

    d7_memoRewritten: n('day7kitchen', '내 집 · 장보기 메모', [
      '지운 자리에 다시 적는다.'
    ], [action('d7_goMarket', '메모를 챙겨 마트로 가기', 'd7_market')], {visual: 'memo-rewritten', fridgeOpen: true, scriptRef: 443}),

    d7_market: n('day7market', '마트 · 진열대', [
      '메모에 있는 물건을 고른다. 할인 중인 큰 묶음이 보인다.'
    ], [action('d7_liftBigPack', '큰 묶음 들어 보기', 'd7_bigPack', undefined, [.42, .57])], {visual: 'market-shelf', phonePosition: 'bag', memoPosition: 'hand', groceryState: 'shelf', scriptRef: 443}),

    d7_bigPack: n('day7market', '마트 · 진열대', [
      '큰 묶음을 들었다가 냉장고 공간을 생각한다.'
    ], [action('d7_chooseSmallPack', '큰 묶음을 내려놓고 작은 것 집기', 'd7_smallPack', 'd7_smallPackChosen', [.68, .59])], {visual: 'market-big-pack', phonePosition: 'bag', memoPosition: 'hand', groceryState: 'big-held', scriptRef: 443}),

    d7_smallPack: n('day7market', '마트 · 진열대', [
      '큰 묶음 대신 작은 것을 집는다.'
    ], [action('d7_returnFromMarket', '장을 보고 집으로 돌아가기', 'd7_homeSnack', 'd7_shoppingFinished')], {visual: 'market-small-pack', phonePosition: 'bag', memoPosition: 'hand', groceryState: 'small-held', scriptRef: 443}),

    d7_homeSnack: n('day7kitchen', '내 집 · 식탁', [
      '집에 돌아왔다. 식탁에는 수요일에 사 둔 내 과자가 있다.'
    ], [action('d7_openOwnSnack', '과자 봉지 뜯기', 'd7_snackOpen', 'd7_ownSnackOpened', [.43, .75])], {visual: 'own-snack-sealed', fridgeOpen: false, scriptRef: 445}),

    d7_snackOpen: n('day7kitchen', '내 집 · 식탁', [
      '수요일에 골랐던 과자 봉지를 뜯는다.'
    ], [
      action('d7_tastePlain', '과자 먹기', 'd7_tastePlain', undefined, [.43, .75], {when: plain}),
      action('d7_tasteRich', '과자 먹기', 'd7_tasteRich', undefined, [.43, .75], {when: rich})
    ], {visual: 'own-snack-open', snackState: 'open', scriptRef: 445}),

    d7_tastePlain: n('day7kitchen', '내 집 · 식탁', [line('생각보다 짜네.', '나')],
      [action('d7_foldPlainSnack', '반쯤 먹은 봉지 접기', 'd7_snackFolded', 'd7_ownSnackFolded', [.43, .75])], {visual: 'own-snack-tasted', snackState: 'open', snackAmount: 'half', scriptRef: 447}),

    d7_tasteRich: n('day7kitchen', '내 집 · 식탁', [line('이런 맛이었나.', '나')],
      [action('d7_foldRichSnack', '반쯤 먹은 봉지 접기', 'd7_snackFolded', 'd7_ownSnackFolded', [.43, .75])], {visual: 'own-snack-tasted', snackState: 'open', snackAmount: 'half', scriptRef: 449}),

    d7_snackFolded: n('day7kitchen', '내 집 · 식탁', [
      '반쯤 먹고 봉지 입구를 접는다. 친구가 같은 과자를 먹었는지는 모른다.'
    ], [action('d7_packOwnSnack', '접은 봉지를 가방에 넣고 나가기', 'd7_packedSnack', 'd7_ownSnackPacked', [.43, .75])], {...folded, visual: 'own-snack-folded', scriptRef: 451}),

    d7_packedSnack: n('day7crossing', '친구 집으로 가는 길 · 오후', [
      '접어 둔 과자는 가방 안에 있다. 휴대폰에 동료가 보낸 메시지가 온다.'
    ], [action('d7_openCoworkerMessage', '동료가 보낸 위치 보기', 'd7_coworkerLocation', undefined, [.79, .69])], {...travel, visual: 'afternoon-message', scriptRef: 455}),

    d7_coworkerLocation: n('day7crossing', '길 위 · 동료의 연락', [
      '지난번에 점심 메뉴를 고르면서 봤던 식당의 위치다.', line(incoming, '동료의 문자')
    ], [action('d7_writeCoworkerReply', '답장 쓰기', 'd7_coworkerDraft', undefined, [.80, .71])], {...coworker, visual: 'coworker-location', scriptRef: 455}),

    d7_coworkerDraft: n('day7crossing', '길 위 · 동료에게 답장', [line(reply, '동료에게 보낼 문자')],
      [action('d7_sendCoworkerReply', '동료에게 답장 보내기', 'd7_coworkerSent', 'd7_coworkerReplySent', [.795, .82])], {...coworker, visual: 'coworker-reply-draft', messageText: reply, messageDraft: true, scriptRef: 459}),

    d7_coworkerSent: n('day7crossing', '길 위 · 동료에게 답장', [line(reply, '동료에게 보낸 문자')],
      [action('d7_viewMap', '보내온 식당 위치 보기', 'd7_map', undefined, [.79, .46])], {...coworker, visual: 'coworker-reply-sent', messageText: reply, messageDraft: false, coworkerReplySent: true, scriptRef: 459}),

    d7_map: n('day7crossing', '횡단보도 앞', [
      '신호가 바뀌기를 기다린다. 휴대폰에는 동료가 보낸 식당 위치가 열려 있다.'
    ], [action('d7_closeMap', '지도 화면 닫기', 'd7_mapClosed', 'd7_mapClosed', [.79, .30])], {...coworker, visual: 'coworker-map', phoneMode: 'coworker-map', coworkerReplySent: true, mapState: 'open', signalState: 'wait', scriptRef: 461}),

    d7_mapClosed: n('day7crossing', '횡단보도 앞', [
      '지도 화면을 닫고 신호가 바뀌기를 기다린다.'
    ], [action('d7_crossStreet', '신호가 바뀌면 길 건너기', 'd7_crossed', 'd7_streetCrossed', [.52, .56])], {...travel, visual: 'map-closed', phonePosition: 'hand', phoneMode: 'closed', mapState: 'closed', signalState: 'wait', scriptRef: 461}),

    d7_crossed: n('day7crossing', '길을 건넌 뒤', [
      '신호가 바뀌고 길을 건넌다.'
    ], [action('d7_enterFamiliarLane', '익숙한 골목으로 가기', 'd7_dayLane', undefined, [.65, .51])], {...travel, visual: 'crossing-finished', mapState: 'closed', signalState: 'cross', scriptRef: 461}),

    d7_dayLane: n('day7street', '친구 집으로 가는 골목 · 오후', [
      '익숙해진 골목으로 들어선다.'
    ], [action('d7_reachDoor', '친구의 문 옆으로 가기', 'd7_arrive')], {...travel, visual: 'familiar-lane', scriptRef: 461}),

    d7_arrive: n('day7hallLow', '문 옆에 앉아서', [line('양말 찾았어.', '나')],
      [action('d7_tellTowel', '어디 있었는지 말하기', 'd7_sockTalk')], {...visit, visual: 'sock-found-talk', scriptRef: 465}),

    d7_sockTalk: n('day7hallLow', '문 옆에 앉아서', [line('수건 안에 있었어. 어제는 분명히 다 본 것 같았는데.', '나')],
      [action('d7_startTakingSnack', '가방의 접힌 봉지에 손 대기', 'd7_snackHalfOut', undefined, [.30, .78])], {...visit, visual: 'towel-talk', scriptRef: 467}),

    d7_snackHalfOut: n('day7hallLow', '문 옆에 앉아서', [
      '가방 안에서 접어 둔 과자를 꺼내려다가 멈춘다.'
    ], [action('d7_putSnackBack', '접힌 봉지를 다시 넣기', 'd7_snackBack', 'd7_ownSnackPutBack', [.30, .78])], {...visit, visual: 'folded-snack-partly-out', snackPosition: 'partly-out', scriptRef: 469}),

    d7_snackBack: n('day7hallLow', '문 옆에 앉아서', [
      '접힌 과자 봉지를 가방 안에 다시 넣는다.'
    ], [action('d7_talkOwnSnack', '오늘 먹은 과자 이야기하기', 'd7_snackTalk')], {...visit, visual: 'folded-snack-back', scriptRef: 469}),

    d7_snackTalk: n('day7hallLow', '문 옆에 앉아서', [line('저번에 가져온 과자, 내 것도 오늘 먹었어.', '나')], [
      action('d7_flavorPlain', '맛 이야기하기', 'd7_flavorPlain', undefined, undefined, {when: plain}),
      action('d7_flavorRich', '맛 이야기하기', 'd7_flavorRich', undefined, undefined, {when: rich})
    ], {...visit, visual: 'own-snack-talk', scriptRef: 471}),

    d7_flavorPlain: n('day7hallLow', '문 옆에 앉아서', [line('그거 먹으려면 물 있어야겠더라', '나')],
      [action('d7_talkLunchPlain', '점심 약속 이야기하기', 'd7_coworkerTalk')], {...visit, visual: 'plain-snack-talk', scriptRef: 473}),

    d7_flavorRich: n('day7hallLow', '문 옆에 앉아서', [line('생각하던 맛하고 좀 달랐어', '나')],
      [action('d7_talkLunchRich', '점심 약속 이야기하기', 'd7_coworkerTalk')], {...visit, visual: 'rich-snack-talk', scriptRef: 473}),

    d7_coworkerTalk: n('day7hallLow', '문 옆에 앉아서', [
      line('그 점심 못 고르던 사람 있잖아.', '나'), line('내일 갈 데를 벌써 보내놨어. 이번에는 문 여는 날까지 확인했대.', '나')
    ], [action('d7_listenQuiet', '잠깐 머무르기', 'd7_quiet')], {...visit, visual: 'tomorrow-lunch-talk', scriptRef: 475}),

    d7_quiet: n('day7hallLow', '문 옆에 앉아서', [
      '친구의 대답은 없다. 복도 끝에서 시계 초침 소리가 들린다.'
    ], [action('d7_leanBack', '잠깐 눈을 감고 벽에 기대기', 'd7_lean', undefined, [.55, .49])], {...visit, visual: 'quiet-clock', ambient: '[복도 끝의 시계 초침 소리]', scriptRef: 479}),

    d7_lean: n('day7hallLow', '문 옆에 기대어', [
      '잠깐 눈을 감고 벽에 머리를 기댄다.'
    ], [action('d7_stay', '조금 더 머무르기', 'd7_stay', 'd7_stayed'), action('d7_standNow', '일어나기', 'd7_standing')], {...visit, visual: 'leaning-with-eyes-closed', posture: 'leaning', eyesClosed: true, scriptRef: 479}),

    d7_stay: n('day7hallLow', '문 옆에 기대어', [
      '조금 더 벽에 기대어 머문다.'
    ], [action('d7_standAfterStay', '일어나기', 'd7_standing')], {...visit, visual: 'staying-quietly', posture: 'leaning', eyesClosed: true, scriptRef: 479}),

    d7_standing: n('day7hall', '친구의 문 앞', [
      '벽에서 몸을 떼고 일어난다.'
    ], [action('d7_sayFarewell', '인사하기', 'd7_farewell')], {...visit, visual: 'standing-to-leave', posture: 'standing', scriptRef: 479}),

    d7_farewell: n('day7hall', '친구의 문 앞', [line('나 이제 갈게. 내일 회사 갔다 올게.', '나')],
      [action('d7_greetParents', '부모님께 인사하고 신발 신기', 'd7_shoes', 'd7_visitFinished', [.37, .88])], {...visit, visual: 'farewell', posture: 'standing', scriptRef: 481}),

    d7_shoes: n('day7hall', '친구의 집 · 현관', [
      '친구의 부모에게 인사하고 신발을 신는다.'
    ], [action('d7_closeEntrance', '현관문을 닫고 나오기', 'd7_leave')], {...visit, visual: 'shoes-before-leaving', posture: 'standing', exitDoor: 'entrance', scriptRef: 483}),

    d7_leave: n('day7street', '귀갓길', [
      '현관문을 닫고 나오자 평소 귀갓길 소리가 이어진다.'
    ], [action('d7_goHome', '집으로 돌아가기', 'd7_homeClothes')], {...packed, journeyStage: '귀가', visual: 'ordinary-way-home', lightLevel: 'evening', ambient: '[평소 귀갓길 소리]', scriptRef: 483}),

    d7_homeClothes: n('day7home', '내 집 · 저녁', [
      '내일 입을 옷을 꺼낸다.'
    ], [action('d7_setClothes', '다음 날 입을 옷 놓기', 'd7_clothesReady', 'd7_clothesPrepared', [.43, .65])], {...home, visual: 'tomorrow-clothes', clothesState: 'taking-out', scriptRef: 487}),

    d7_clothesReady: n('day7home', '내 집 · 출근 준비', [
      '다음 날 입을 옷을 꺼내 놓았다.'
    ], [action('d7_checkEmployeeCard', '회사 가방의 사원증 확인하기', 'd7_bagCheck', 'd7_employeeCardChecked', [.79, .76])], {...home, visual: 'clothes-ready', clothesState: 'prepared', scriptRef: 487}),

    d7_bagCheck: n('day7home', '내 집 · 회사 가방', [
      '회사 가방에 사원증이 있는지 확인한다.'
    ], [action('d7_checkNightCoworker', '동료의 식당 위치 다시 보기', 'd7_nightCoworker', undefined, [.79, .69])], {...home, visual: 'employee-card-check', clothesState: 'prepared', employeeCardPosition: 'bag', scriptRef: 487}),

    d7_nightCoworker: n('day7home', '내 집 · 동료 대화창', [
      '동료가 보낸 식당 위치와 오늘 보낸 답장이 남아 있다.'
    ], [action('d7_checkFriendHistory', '친구에게 보낸 메시지 보기', 'd7_nightFriend', undefined, [.79, .30])], {...home, visual: 'coworker-history', clothesState: 'prepared', phonePosition: 'hand', phoneMode: 'coworker-message', phoneTarget: '동료', incomingText: incoming, messageText: reply, messageDraft: false, coworkerReplySent: true, mapState: 'preview', scriptRef: 487}),

    d7_nightFriend: n('day7home', '내 집 · 친구 대화창', [
      '친구에게 보낸 메시지도 대화창에 남아 있다.'
    ], [action('d7_setAlarm', '내일 알람 맞추기', 'd7_alarm', 'd7_alarmSet', [.79, .67])], {...home, visual: 'friend-sent-history', clothesState: 'prepared', phonePosition: 'hand', phoneMode: 'friend-history', phoneTarget: '친구', historySource: 'saved-log', historyDayMax: 6, scriptRef: 487}),

    d7_alarm: n('day7home', '내 집 · 알람', [
      '다음 날 알람을 맞춘다.'
    ], [action('d7_connectCharger', '휴대폰 충전기에 연결하기', 'd7_charging', 'd7_phoneCharging', [.76, .71])], {...home, visual: 'tomorrow-alarm', clothesState: 'prepared', phonePosition: 'hand', phoneMode: 'alarm', alarmSet: true, scriptRef: 489}),

    d7_charging: n('day7home', '내 집 · 잠들기 전', [
      '휴대폰을 충전기에 연결한다.'
    ], [action('d7_turnOffLight', '방의 불 끄기', 'd7_end', 'd7_dayFinished', [.30, .30])], {...home, visual: 'phone-charging', clothesState: 'prepared', phoneCharging: true, phoneMode: 'closed', alarmSet: true, scriptRef: 489}),

    d7_end: n('day7home', '일곱 번째 하루의 끝', [
      '방의 불을 끈다. 내일 입을 옷과 회사 가방이 놓여 있다.'
    ], [action('d7_title', '처음 화면으로', '@title'), action('d7_log', '지나온 말들 보기', '@log')], {...home, visual: 'room-lights-out', clothesState: 'prepared', phoneCharging: true, phoneMode: 'closed', alarmSet: true, lightsOn: false, end: true, scriptRef: 489})
  });

  // The preserved sixth-day body remains byte-identical; only its action list grows.
  if (!STORY.d6_end.actions.some(item => item.id === 'd7_nextDay')) {
    STORY.d6_end.actions.push(action('d7_nextDay', '다음 날로', 'd7_morning'));
  }
})();
