/* Day four: return the borrowed umbrella and retain the transfer fact for day ten. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location,
    lines: lines.map(value => typeof value === 'string' ? line(value) : value),
    actions, day: '4일차 · 목요일', dayIndex: 4, ...extra
  });
  const photo = {photoId: 'd4_lunch_photo'};
  const ownSnack = {snackVisible: 'own-table', snackCount: 1};
  const homePhone = {...photo, ...ownSnack, phoneMode: 'message'};
  const onTime = {fact: 'transferDay4', equals: 'on-time'};
  const missed = {fact: 'transferDay4', equals: 'missed'};
  const finalMessage = '오늘 먹었다던 거.';

  Object.assign(window.STORY, {
    d4_office: n('office', '회사 · 아침', [
      '어제 빌려 말려 둔 우산을 가져왔다. 동료 책상 옆에 놓으려 한다.'
    ], [action('d4_setUmbrella', '동료 책상 옆에 우산 세우기', 'd4_umbrellaWheel', 'd4_umbrellaAtDesk', [.65, .70])], {visual: 'umbrella-return-start', umbrella: 'borrowed-closed'}),

    d4_umbrellaWheel: n('office', '동료 책상 옆', [
      '우산 손잡이 끈이 의자 바퀴에 닿아 있다.'
    ], [action('d4_liftUmbrella', '우산을 다시 집어 올리기', 'd4_umbrellaLifted', 'd4_umbrellaLifted', [.72, .86])], {visual: 'umbrella-wheel', umbrella: 'borrowed-closed'}),

    d4_umbrellaLifted: n('office', '동료 책상 옆', [
      '우산을 다시 들고 끈이 바퀴에서 떨어진 것을 확인한다.'
    ], [action('d4_returnUmbrella', '바퀴에 닿지 않는 옆자리로 옮기기', 'd4_umbrellaReturned', 'd4_umbrellaReturned', [.485, .84])], {visual: 'umbrella-lifted', umbrella: 'borrowed-closed'}),

    d4_umbrellaReturned: n('office', '회사', [
      line('어제 잘 썼어요.', '나'),
      line('안 잃어버렸네요.', '동료'),
      line('제 건 잘 잃어버리는데.', '나')
    ], [action('d4_lunchTime', '점심시간으로', 'd4_lunchInvitation')], {visual: 'umbrella-returned', umbrella: 'returned'}),

    d4_lunchInvitation: n('office', '회사 · 점심시간', [
      '동료가 또 메뉴를 묻기 전에 먼저 말을 꺼낸다.',
      line('오늘은 그 돈가스집부터 갈까요?', '나'),
      line('지금요?', '동료'),
      line('오늘은 있을 때 먹게요.', '나')
    ], [action('d4_goLunch', '동료와 돈가스집으로', 'd4_meal')], {visual: 'lunch-invitation'}),

    d4_meal: n('officeLunch', '돈가스집', [
      '이번에는 돈가스가 있다. 동료와 마주 앉아 점심을 먹는다.'
    ], [action('d4_eatLunch', '돈가스 먹기', 'd4_leftover', 'd4_lunchEaten')], {visual: 'pork-meal'}),

    d4_leftover: n('officeLunch', '돈가스집', [
      '생각보다 양이 많아 밥을 조금 남겼다. 동료가 소스를 더 가져오려고 자리에서 일어난다.'
    ], [action('d4_openCamera', '휴대폰 카메라 열기', 'd4_camera')], {visual: 'pork-leftover', riceLeft: true, coworkerAway: true}),

    d4_camera: n('officeLunch', '돈가스집', [
      '카메라 화면에 잘라 놓은 돈가스와 테이블 모서리가 들어온다.'
    ], [action('d4_takePhoto', '지금 보이는 모습 찍기', 'd4_photo', 'd4_photoTaken', [.576, .815])], {...photo, visual: 'pork-camera', phoneMode: 'camera', photoView: 'camera', riceLeft: true, coworkerAway: true}),

    d4_photo: n('officeLunch', '돈가스집', [
      '잘라 놓은 돈가스와 테이블 모서리가 사진에 남았다.'
    ], [action('d4_putPhoneAway', '휴대폰 넣기', 'd4_afterLunch', 'd4_lunchPhonePutAway')], {...photo, visual: 'pork-photo', phoneMode: 'photo', photoView: 'gallery', riceLeft: true, coworkerAway: true}),

    d4_afterLunch: n('office', '회사 · 퇴근 무렵', [
      '점심을 마치고 돌아와 남은 일을 끝냈다. 퇴근길에 오른다.'
    ], [action('d4_commute', '가방을 들고 퇴근하기', 'd4_train', 'd4_workFinished')], {visual: 'office-finished'}),

    d4_train: n('trainPhoto', '지하철 · 환승역 도착', [
      '버스에서 지하철로 갈아탔다. 점심 사진을 보는 동안 환승역 안내가 나온다.'
    ], [
      action('d4_lowerForTransfer', '휴대폰 내리기', 'd4_trainClosed', 'd4_transferPhoneLowered', [.737, .285]),
      action('d4_keepPhoto', '사진을 조금 더 보기', 'd4_missed', 'd4_transferChosen', undefined, {setFacts: {transferDay4: 'missed'}})
    ], {...photo, visual: 'photo-train', phoneMode: 'photo', photoView: 'gallery', ambient: '[환승역에 도착한다는 안내 방송]'}),

    d4_trainClosed: n('trainPhoto', '지하철 · 환승역 도착', [
      '휴대폰을 내렸다. 정차한 전철의 문이 열려 있다.'
    ], [action('d4_alight', '승강장으로 내리기', 'd4_onTime', 'd4_transferChosen', undefined, {setFacts: {transferDay4: 'on-time'}})], {visual: 'train-closed', phoneMode: 'lowered'}),

    d4_onTime: n('platform', '환승역 승강장', [
      '휴대폰 화면을 닫고 제때 내렸다. 익숙한 환승 통로를 따라간다.'
    ], [action('d4_walkOnTime', '환승을 마치고 친구 집으로', 'd4_walk')], {visual: 'recovered-platform', requiredFacts: ['transferDay4']}),

    d4_missed: n('trainPhoto', '지하철 · 다음 역', [
      '사진을 조금 더 보는 사이 전철이 다시 출발했다. 한 정거장을 지나 다음 역에 도착한다.'
    ], [action('d4_nextStation', '다음 역 승강장으로', 'd4_missedPlatform')], {...photo, visual: 'photo-train', phoneMode: 'photo', photoView: 'gallery', requiredFacts: ['transferDay4']}),

    d4_missedPlatform: n('platform', '한 정거장 더 간 역', [
      '내렸던 방향의 반대편 승강장으로 가는 안내를 찾는다.'
    ], [action('d4_oppositePlatform', '반대편 승강장으로 가기', 'd4_returnPlatform', 'd4_returnPlatformFound', [.158, .275])], {visual: 'missed-platform', requiredFacts: ['transferDay4']}),

    d4_returnPlatform: n('platform', '반대편 승강장', [
      '돌아가는 전철이 들어온다. 한 정거장을 되돌아가면 된다.'
    ], [action('d4_rideBack', '한 정거장 돌아가기', 'd4_recovered', 'd4_transferRecovered')], {visual: 'return-platform', requiredFacts: ['transferDay4']}),

    d4_recovered: n('platform', '돌아온 환승역', [
      '처음 내리려던 역에 돌아왔다. 안내를 보고 환승 통로로 간다.'
    ], [action('d4_walkRecovered', '환승을 마치고 친구 집으로', 'd4_walk')], {visual: 'recovered-platform', requiredFacts: ['transferDay4']}),

    d4_walk: n('street', '친구 집으로 가는 골목', [
      '역 밖으로 나와 친구 집까지 걸어간다.'
    ], [action('d4_visit', '인사하고 문 옆에 앉기', 'd4_seated', 'd4_sitting')], {visual: 'day4-walk', phoneMode: 'lowered', requiredFacts: ['transferDay4']}),

    d4_seated: n('hallLow', '문 옆에 앉아서', [
      '닫힌 문 옆, 늘 앉던 자리에 가방을 내려놓았다.'
    ], [
      action('d4_talkOnTime', '오늘 오는 길 이야기하기', 'd4_onTimeTalk', undefined, undefined, {when: onTime}),
      action('d4_talkMissed', '오늘 오는 길 이야기하기', 'd4_missedTalk', undefined, undefined, {when: missed})
    ], {visual: 'day4-talk', requiredFacts: ['transferDay4']}),

    d4_onTimeTalk: n('hallLow', '문 옆에 앉아서', [
      line('오늘은 길 안 보고 왔어. 이제 환승하는 데는 알겠더라', '나')
    ], [action('d4_raisePhoto', '사진을 보여 주려고 휴대폰 들기', 'd4_showPhoto', 'd4_photoRaised', [.66, .90])], {visual: 'day4-talk', requiredFacts: ['transferDay4']}),

    d4_missedTalk: n('hallLow', '문 옆에 앉아서', [
      line('오늘 한 정거장 더 갔다 왔어.', '나'),
      line('처음 가는 날에는 안 틀리고 오늘 틀리네.', '나')
    ], [action('d4_raisePhoto', '사진을 보여 주려고 휴대폰 들기', 'd4_showPhoto', 'd4_photoRaised', [.66, .90])], {visual: 'day4-talk', requiredFacts: ['transferDay4']}),

    d4_showPhoto: n('hallLow', '문 옆에 앉아서', [
      '사진을 보여 주려 휴대폰을 들었다가 닫힌 문을 본다.'
    ], [action('d4_lowerPhone', '휴대폰 다시 내리기', 'd4_foodTalk', 'd4_photoLowered', [.631, .82])], {...photo, visual: 'show-photo', phoneMode: 'photo', photoView: 'gallery', requiredFacts: ['transferDay4']}),

    d4_foodTalk: n('hallLow', '문 옆에 앉아서', [
      line('저번에 못 먹었다던 돈가스는 먹었어.', '나'),
      line('생각보다 되게 컸어. 사진 찍었는데…… 나중에 보내줄게.', '나'),
      '안쪽은 조용하다.',
      line('어제 과자는 먹었어?', '나')
    ], [action('d4_glanceTable', '식탁 쪽을 잠깐 보기', 'd4_tableGlance')], {visual: 'phone-lowered', requiredFacts: ['transferDay4']}),

    d4_tableGlance: n('hallLow', '문 옆에서 식탁 쪽으로', [
      '식탁 쪽을 잠깐 본다.'
    ], [action('d4_lookBack', '문 쪽으로 시선 돌리기', 'd4_snackThought')], {visual: 'glance-table', requiredFacts: ['transferDay4']}),

    d4_snackThought: n('hallLow', '문 옆에 앉아서', [
      line('아. 아직 안 먹었을 수도 있겠네.', '나')
    ], [action('d4_touchSleeve', '소매의 마른 빗물 자국 만지기', 'd4_sleeve', undefined, [.366, .90])], {visual: 'day4-talk', requiredFacts: ['transferDay4']}),

    d4_sleeve: n('hallLow', '문 옆에 앉아서', [
      '소매에 묻은 마른 빗물 자국을 만지다 손을 내려놓는다. 다른 이야기는 꺼내지 못했다.'
    ], [action('d4_goHome', '가방을 들고 집으로', 'd4_home', 'd4_visitFinished')], {visual: 'sleeve-mark', requiredFacts: ['transferDay4']}),

    d4_home: n('day4home', '내 집 · 식탁', [
      '집에 돌아와 점심에 찍은 돈가스 사진을 고른다. 잘라 놓은 돈가스와 테이블 모서리가 그대로 보인다.'
    ], [action('d4_sendPhoto', '점심 사진 보내기', 'd4_photoSent', 'd4_photoSent', [.73, .82])], {...homePhone, visual: 'photo-message', photoView: 'attachment', messageDraft: false, messageText: '', requiredFacts: ['transferDay4']}),

    d4_photoSent: n('day4home', '내 집 · 식탁', [
      line('잘라 놓은 돈가스와 테이블 모서리가 보이는 사진.', '내가 보낸 사진')
    ], [action('d4_startQuestion', '이어서 문자 쓰기', 'd4_questionDraft')], {...homePhone, visual: 'photo-message', photoView: 'sent', messageDraft: false, messageText: '', requiredFacts: ['transferDay4']}),

    d4_questionDraft: n('day4home', '내 집 · 식탁', [
      line('보고 있어?', '보낼 문자')
    ], [action('d4_eraseQuestion', '쓰던 말 지우기', 'd4_questionErased', 'd4_questionErased', [.728, .80])], {...homePhone, visual: 'photo-message', photoView: 'sent', messageDraft: true, messageText: '보고 있어?', requiredFacts: ['transferDay4']}),

    d4_questionErased: n('day4home', '내 집 · 식탁', [
      '쓰던 말을 지웠다. 사진 아래 입력칸이 비어 있다.'
    ], [action('d4_writeCaption', '다른 문장 쓰기', 'd4_messageDraft')], {...homePhone, visual: 'photo-message', photoView: 'sent', messageDraft: true, messageText: '', requiredFacts: ['transferDay4']}),

    d4_messageDraft: n('day4home', '내 집 · 식탁', [
      line(finalMessage, '보낼 문자')
    ], [action('d4_sendMessage', '문자 보내기', 'd4_messageSent', 'd4_messageSent', [.734, .825])], {...homePhone, visual: 'photo-message', photoView: 'sent', messageDraft: true, messageText: finalMessage, requiredFacts: ['transferDay4']}),

    d4_messageSent: n('day4home', '내 집 · 식탁', [
      line(finalMessage, '내가 보낸 문자')
    ], [action('d4_finish', '휴대폰 내려놓기', 'd4_end', 'd4_dayFinished')], {...homePhone, visual: 'photo-message', photoView: 'sent', messageDraft: false, messageText: finalMessage, requiredFacts: ['transferDay4']}),

    d4_end: n('day4home', '네 번째 하루의 끝', [
      '휴대폰을 식탁에 내려놓았다. 내 과자 한 봉지는 아직 뜯지 않은 채 식탁 한쪽에 있다.'
    ], [action('d4_title', '처음 화면으로', '@title'), action('d4_log', '지나온 말들 보기', '@log')], {...ownSnack, end: true, visual: 'day4-end', requiredFacts: ['transferDay4']})
  });
  STORY.d3_end.actions.push(action('d4_nextDay', '다음 날로', 'd4_office'));
})();
