/* Staged Friday adaptation of the existing day-twelve script.
   A coworker notice remains indirect; the three voices come from behind the
   closed door. Dinner intent changes only the walk, never a friend response. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const notice = ['먼저 나가 먹으라는 연락', '확인할 일이 남았다고 한다.'];
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '12일차 · 금요일', dayIndex: 12, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    notificationsOff: true, phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false,
    incomingText: null, friendReply: null, messageAttachment: null, galleryItems: [],
    coworkerNoticeId: 'day12-lunch-separate', coworkerNoticeSummary: notice, coworkerNoticeVisible: false,
    bagPosition: 'offscreen', bagState: 'offscreen', bagZip: 'closed', handPose: null, handOwner: 'protagonist',
    officeFocus: null, coworkerJacketOwner: 'coworker', coworkerJacketPosition: 'chair', coworkerJacketVisible: false,
    coworkerFoodId: 'day12-coworker-kimbap', coworkerFoodOwner: 'coworker', coworkerFoodState: 'unobserved',
    coworkerFoodPosition: 'coworker-desk', coworkerFoodVisible: false, coworkerFoodKind: null,
    bottleId: 'day12-protagonist-water-bottle', bottleOwner: 'protagonist', bottleState: 'closed',
    bottlePosition: 'own-desk', bottleVisible: false, bottleSips: 0,
    friendVoice: null, friendUtterances: 0,
    shopId: 'day12-small-kimbap-shop', shopVisible: false, shopFocused: false, shopEntered: false, shopPurchase: false,
    menuBoardVisible: false, menuBoardFocused: false, dinnerIntent: null,
    packageId: 'day9-delivery-box', packageState: 'folded', packagePosition: 'recycling-area', packageVisible: false,
    newCableId: 'day9-short-cable', newCablePosition: 'desk', newCablePowerConnected: true, newCablePhoneConnected: false,
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', homePropsVisible: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed', lightLevel: 'day', ...extra
  });
  const coworkerDesk = {officeFocus: 'coworker-desk', coworkerJacketVisible: true, coworkerFoodState: 'wrapped', coworkerFoodVisible: true};
  const ownDesk = {...coworkerDesk, officeFocus: 'own-desk', coworkerJacketVisible: false, coworkerFoodVisible: false, bottleVisible: true};
  const bottleOpened = {...ownDesk, bottleState: 'open'};
  const lunchFinished = {coworkerFoodState: 'opened', bottleState: 'open'};
  const visit = {...lunchFinished, journeyStage: '문 앞', bagPosition: 'floor-wall', bagState: 'upright', door: 'closed', posture: 'seated', lightLevel: 'evening'};
  const heardOne = {...visit, friendUtterances: 1};
  const heardTwo = {...visit, friendUtterances: 2};
  const heardThree = {...visit, friendUtterances: 3};
  const returnRoute = {...lunchFinished, friendUtterances: 3, journeyStage: '귀가', bagPosition: 'shoulder', bagState: 'carried', lightLevel: 'night'};
  const atShop = {...returnRoute, shopVisible: true, menuBoardVisible: true};

  Object.assign(window.STORY, {
    d12_coworkerNotice: n('day12office', '회사 · 동료의 연락', [
      '동료에게서 먼저 나가 먹으라는 메시지가 왔다.', '확인할 일이 남았다고 한다.'
    ], [action('d12_goSoloLunch', '혼자 점심을 먹고 돌아오기', 'd12_lunchReturn', 'd12_soloLunchEaten')], {
      visual: 'indirect-coworker-notice', officeFocus: 'notice', phonePosition: 'hand', phoneMode: 'coworker-notice', phoneTarget: '동료', coworkerNoticeVisible: true, scriptRef: 183
    }),

    d12_lunchReturn: n('day12office', '회사 · 혼자 점심을 먹고 돌아온 뒤', [
      '회사 근처에서 혼자 점심을 먹고 돌아왔다.'
    ], [action('d12_lookCoworkerDesk', '동료의 자리 쪽 보기', 'd12_coworkerDesk', 'd12_coworkerLunchNoticed', [.62, .48])], {...coworkerDesk, visual: 'returned-from-solo-lunch', scriptRef: 183}),

    d12_coworkerDesk: n('day12office', '회사 · 동료의 자리', [
      '의자에는 동료의 겉옷이 걸려 있고, 책상에는 포장된 김밥이 있다.'
    ], [action('d12_askLunch', '동료에게 묻기', 'd12_askLunch')], {...coworkerDesk, visual: 'coworker-jacket-and-wrapped-kimbap', scriptRef: 183}),

    d12_askLunch: n('day12office', '회사 · 동료에게', [line('아직 못 먹었어요?', '나')],
      [action('d12_hearCoworker', '동료의 대답 듣기', 'd12_coworkerReply')], {...coworkerDesk, visual: 'ask-coworker-about-lunch', scriptRef: 185}),

    d12_coworkerReply: n('day12office', '회사 · 동료의 자리', [line('지금 먹으려고요.', '동료')],
      [action('d12_sitAtDesk', '내 자리에 앉기', 'd12_seated', 'd12_seated')], {...coworkerDesk, visual: 'coworker-before-unwrapping', scriptRef: 187}),

    d12_seated: n('day12office', '회사 · 내 자리', [
      '자리에 앉았다.'
    ], [action('d12_openBottle', '물병 열기', 'd12_bottleOpened', 'd12_bottleOpened', [.46, .66])], {...ownDesk, visual: 'own-closed-water-bottle', scriptRef: 189}),

    d12_bottleOpened: n('day12office', '회사 · 내 물병', [
      '물병을 연다.'
    ], [action('d12_watchUnwrapping', '동료 쪽 보기', 'd12_kimbapOpened', 'd12_coworkerWrapperOpened')], {...bottleOpened, visual: 'own-water-bottle-open', scriptRef: 189}),

    d12_kimbapOpened: n('day12office', '회사 · 동료의 자리', [
      '동료가 김밥 포장을 뜯는다.'
    ], [action('d12_finishLunchMoment', '잠시 자리에 있기', 'd12_lunchQuiet')], {...coworkerDesk, ...lunchFinished, visual: 'coworker-kimbap-unwrapped', scriptRef: 189}),

    d12_lunchQuiet: n('day12office', '회사 · 내 자리', [
      '두 사람 모두 먹은 메뉴에 대해 길게 이야기하지 않는다.'
    ], [action('d12_visitAfterWork', '퇴근 후 친구 집으로 가기', 'd12_arrive')], {...bottleOpened, ...lunchFinished, visual: 'quiet-after-separate-lunch', scriptRef: 189}),

    d12_arrive: n('day12hallLow', '문 옆에 앉아서', [line('오늘은 점심 혼자 먹었어.', '나')],
      [action('d12_talkCrowdedLunch', '점심 이야기 이어가기', 'd12_crowdTalk')], {...visit, visual: 'solo-lunch-story', scriptRef: 193}),

    d12_crowdTalk: n('day12hallLow', '문 옆에 앉아서', [line('금요일이라 그런지 식당에 사람이 많더라.', '나')],
      [action('d12_rubCalf', '종아리 문지르기', 'd12_calfRubbed', 'd12_calfRubbed', [.49, .82])], {...visit, visual: 'crowded-friday-lunch-story', scriptRef: 195}),

    d12_calfRubbed: n('day12hallLow', '문 옆에 앉아서', [
      '종아리를 문지른다. 문 너머에서 낮은 목소리가 들린다.'
    ], [action('d12_hearWhoQuestion', '문 안의 말 듣기', 'd12_friendWho')], {...visit, visual: 'calf-rub-before-friend-voice', handPose: 'calf-rub', scriptRef: 197}),

    d12_friendWho: n('day12hallLow', '문 옆에 앉아서', [line('그 사람은?', '친구')],
      [action('d12_askWho', '누구인지 묻기', 'd12_askWho')], {...heardOne, visual: 'friend-asks-about-person', friendVoice: 'inside-door', scriptRef: 199}),

    d12_askWho: n('day12hallLow', '문 옆에 앉아서', [line('누구?', '나')],
      [action('d12_hearChooser', '친구의 말 듣기', 'd12_friendChooser')], {...heardOne, visual: 'who-question-back', scriptRef: 201}),

    d12_friendChooser: n('day12hallLow', '문 옆에 앉아서', [line('맨날 고르는 사람.', '친구')],
      [action('d12_explainCoworker', '동료 이야기 답하기', 'd12_explainCoworker')], {...heardTwo, visual: 'friend-remembers-coworker', friendVoice: 'inside-door', scriptRef: 203}),

    d12_explainCoworker: n('day12hallLow', '문 옆에 앉아서', [line('아. 일이 안 끝났대. 김밥 사다 먹었어.', '나')],
      [action('d12_waitNextReply', '친구의 다음 말 기다리기', 'd12_waitReply')], {...heardTwo, visual: 'coworker-kimbap-story', scriptRef: 205}),

    d12_waitReply: n('day12hallLow', '문 옆에 앉아서', [
      '친구의 다음 말을 기다린다.'
    ], [action('d12_hearQuickChoice', '조금 뒤 들리는 말 듣기', 'd12_friendQuick', 'd12_replyWaited')], {...heardTwo, visual: 'pause-before-third-friend-line', scriptRef: 207}),

    d12_friendQuick: n('day12hallLow', '문 옆에 앉아서', [line('그건 금방 골랐네.', '친구')],
      [action('d12_agree', '대답하기', 'd12_agree')], {...heardThree, visual: 'friend-remarks-on-quick-choice', friendVoice: 'inside-door', scriptRef: 209}),

    d12_agree: n('day12hallLow', '문 옆에 앉아서', [line('그러네.', '나')],
      [action('d12_touchMouth', '입가 한 번 만지기', 'd12_mouthTouched', 'd12_mouthTouched', [.70, .39])], {...heardThree, visual: 'short-agreement', scriptRef: 211}),

    d12_mouthTouched: n('day12hallLow', '문 옆에 앉아서', [
      '입가를 한 번 만진다.'
    ], [action('d12_leaveKindUnsaid', '말을 더 보태지 않기', 'd12_kimbapUnsaid')], {...heardThree, visual: 'empty-hand-touches-mouth', handPose: 'mouth-touch', scriptRef: 213}),

    d12_kimbapUnsaid: n('day12hallLow', '문 옆에 앉아서', [
      '동료가 무슨 김밥을 샀는지는 보지 않았다. 입을 열었다가 그 이야기는 하지 않는다.'
    ], [action('d12_goHome', '방문을 마치고 돌아가기', 'd12_kimbapShop', 'd12_visitFinished')], {...heardThree, visual: 'kimbap-kind-left-unsaid', scriptRef: 213}),

    d12_kimbapShop: n('day12kimbap', '귀갓길 · 작은 김밥집 앞', [
      '집으로 가는 길에 작은 김밥집을 지나친다.'
    ], [
      action('d12_passWithDinnerPlan', '저녁을 정해 둔 채 지나가기', 'd12_shopPassed', 'd12_dinnerDecidedPassed'),
      action('d12_lookMenuUndecided', '아직 정하지 않아 메뉴판 잠깐 보기', 'd12_menuViewed', 'd12_menuBoardLooked', [.62, .47])
    ], {...atShop, visual: 'small-kimbap-shop-on-way-home', scriptRef: 215}),

    d12_shopPassed: n('day12kimbap', '귀갓길 · 김밥집을 지나며', [
      '저녁 메뉴는 이미 정해 두었다. 김밥집을 그대로 지나간다.'
    ], [action('d12_continueAfterPassing', '가던 길 따라가기', 'd12_end', 'd12_dayFinished')], {...atShop, visual: 'pass-with-dinner-decided', dinnerIntent: 'decided', scriptRef: 215}),

    d12_menuViewed: n('day12kimbap', '귀갓길 · 김밥집 메뉴판', [
      '아직 저녁 메뉴를 정하지 않아 메뉴판을 잠깐 본다.'
    ], [action('d12_continueAfterMenu', '가던 길 따라가기', 'd12_end', 'd12_dayFinished')], {...atShop, visual: 'brief-look-at-menu', dinnerIntent: 'undecided', shopFocused: true, menuBoardFocused: true, scriptRef: 215}),

    d12_end: n('day12kimbap', '귀갓길', [
      '가던 길을 따라 집 쪽으로 간다.'
    ], [action('d12_title', '처음 화면으로', '@title'), action('d12_log', '지나온 말들 보기', '@log')], {...returnRoute, visual: 'continue-home-after-kimbap-shop', end: true, scriptRef: 215})
  });

  if (!STORY.d11_end.actions.some(item => item.id === 'd12_nextDay')) {
    STORY.d11_end.actions.push(action('d12_nextDay', '다음 날로', 'd12_coworkerNotice'));
  }
})();
