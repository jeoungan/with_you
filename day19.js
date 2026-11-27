/* Preparation only: the existing Friday snack conversation.
   Flavor facts and both earlier rain objects remain untouched. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const history = {...STORY.d18_end};
  for (const key of ['scene', 'location', 'lines', 'actions', 'day', 'dayIndex', 'visual', 'scriptRef', 'end']) delete history[key];
  const n = (scene, location, lines, actions, extra = {}) => ({
    ...history, scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '19일차 · 금요일', dayIndex: 19, journeyStage: '길 위', end: false,
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'], requiredRainDay18: 'complete',
    lightLevel: 'evening', homeFocus: 'room', homePropsVisible: false,
    posture: null, kneesState: 'none', gaze: null, door: null, handPose: null, handOwner: 'protagonist', handWet: false,
    bagPosition: 'shoulder', bagState: 'carried', bagZip: 'closed', bagGrounded: false, bagHandleState: 'resting',
    phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false,
    phoneScreenState: 'idle', phoneScreenOn: false, notificationsOff: true,
    incomingText: null, friendReply: null, messageText: null, messageAttachment: null, readReceipt: null,
    galleryItems: [], draftText: '', messageDraft: false, draftErased: false, canSend: false, canReply: false,
    arrivalMessageSent: false, photoTakenToday: false, photoSentToday: false, sentToday: 0,
    weatherNoticeVisible: false, weatherNoticeText: null, todayWeather: null,
    rainAmbient: false, rainStateKey: null, rainDestination: null, rainResultSource: null,
    currentWetness: null, expectedRainWetness: null,
    umbrellaVisible: false, umbrellaState: 'not-observed-today', umbrellaPosition: 'unestablished-today',
    umbrellaWet: null, umbrellaDripping: false, umbrellaZipCaught: false, zipCatchCount: 0,
    umbrellaLastKnownDay: 18, umbrellaLastKnownState: 'closed-wet', umbrellaLastKnownPosition: 'entry-stand',
    towelVisible: false, towelState: 'used-day18', handsDried: false, handsDriedPreviously: true,
    parentGuidanceCount: 0, parentGuidancePreviously: true,
    routeStage: 'store', shopVisible: false, shopLights: null,
    friendVoice: null, friendUtterances: 0, replyGap: false, forcedWaitSeconds: null,
    apologyToday: false, apologyPreviously: true, apologyAccepted: null,
    headNod: false, nodVisibleToFriend: false,
    beverageId: 'day19-drink-display', beverageOwner: 'store', beveragePosition: 'shelf',
    beverageVisible: false, beverageChosen: false, beverageFor: 'protagonist-dinner',
    beveragePurchased: null, beverageType: null, beverageBrand: null, beveragePrice: null,
    beverageConsumed: false, paymentMethod: null, paymentVisible: false,
    storeSnackId: 'day19-store-snack', storeSnackOwner: 'store', storeSnackState: 'sealed',
    storeSnackPosition: 'shelf', storeSnackVisible: false, storeSnackPurchased: false,
    storeSnackFlavorSource: 'snackFlavor', snackShelfChanged: false, discountVisible: false,
    discountConditionsChecked: false, discountAmount: null, discountConditionText: null,
    receiptQuestionCount: 0, receiptDeclined: false, receiptTaken: false,
    friendExtraSnackPurchased: false, newSnackOrdered: false, offerMoreSnack: false,
    friendSnackId: 'day3-friend-snack', friendSnackOwner: 'friend', friendSnackVisible: false,
    friendSnackState: 'previously-delivered', friendSnackPosition: 'unseen',
    friendSnackLastSeenPosition: 'parent-table', friendSnackLastSeenState: 'sealed',
    friendSnackConsumedReported: false, friendSnackConsumedDay: null, friendSnackRemainingAmount: null,
    friendSnackPackagingDiscarded: null, friendTaste: null, friendTasteKnown: false, friendTasteSource: null, friendPreference: null,
    ownSnackId: 'day3-own-snack', ownSnackOwner: 'protagonist', ownSnackVisible: false,
    ownSnackState: 'half-folded', ownSnackAmount: 'half', ownSnackPosition: 'unestablished-today',
    ownSnackPreviouslyOpened: true, ownSnackPreviouslyFolded: true, ownSnackLastKnownPosition: 'bag',
    ownSnackMoveHomeDay: null, ownSnackOpenedToday: false, ownSnackEatenToday: false,
    ownSnackRefoldedToday: false, ownSnackCount: 1,
    // Keep the established generic snack fields consistent with the separate own bag.
    snackState: 'half-folded', snackAmount: 'half', snackPosition: 'unestablished-today', snackCount: 1, snackOwner: 'protagonist',
    ...extra
  });
  // Existing implementation mapping, not a new flavor choice or changed enum.
  const plain = {fact: 'snackFlavor', equals: 'plain'};
  const rich = {fact: 'snackFlavor', equals: 'rich'};
  const chosen = {beverageChosen: true};
  const shelf = {...chosen, beverageVisible: true, storeSnackVisible: true, snackShelfChanged: true};
  const discount = {...shelf, discountVisible: true};
  const held = {...discount, storeSnackPosition: 'hand', handPose: 'snack-hold'};
  const checked = {...held, discountConditionsChecked: true};
  const returned = {...discount, discountConditionsChecked: true};
  const counter = {...chosen, snackShelfChanged: true, discountConditionsChecked: true, receiptQuestionCount: 1};
  const declined = {...counter, receiptDeclined: true};
  const visit = {...declined, journeyStage: '문 앞', routeStage: 'friend-visit', lightLevel: 'evening',
    posture: 'seated', kneesState: 'resting', gaze: 'near-floor', door: 'closed',
    bagPosition: 'floor-wall', bagState: 'upright', bagGrounded: true};
  const reported = {...visit, friendSnackConsumedReported: true, friendSnackState: 'consumption-reported', friendUtterances: 1};
  const looked = {...reported, gaze: 'door'};
  const tasted = {...looked, friendUtterances: 2, friendTasteKnown: true, friendTasteSource: 'snackFlavor'};
  const preference = {...tasted, friendUtterances: 3, friendPreference: 'plain'};
  const confirmed = {...preference, friendUtterances: 4};
  const home = {...confirmed, journeyStage: '귀가', routeStage: 'home', lightLevel: 'night',
    posture: null, kneesState: 'none', gaze: null, door: null, bagPosition: 'home-table', bagState: 'resting',
    bagGrounded: true, ownSnackVisible: true, ownSnackPosition: 'home-table', snackPosition: 'home-table'};

  Object.assign(window.STORY, {
    d19_drinkShelf: n('day19store', '편의점 · 저녁에 곁들일 음료', ['퇴근길 편의점에서 자기 저녁에 곁들일 음료를 본다.'],
      [action('d19_chooseDrink', '저녁에 곁들일 음료 고르기', 'd19_drinkChosen', 'd19_drinkChosen', [.34, .57])],
      {visual: 'unspecified-drink-selection', beverageVisible: true, scriptRef: 449}),
    d19_drinkChosen: n('day19store', '편의점 · 다른 칸의 과자', ['자기 저녁에 곁들일 음료를 골랐다. 전에 산 과자가 다른 칸에 진열되어 있다.'],
      [action('d19_lookDiscount', '과자 할인 표시 보기', 'd19_discount', 'd19_discountSeen', [.64, .57])],
      {...shelf, visual: 'chosen-drink-and-relocated-snack-display', scriptRef: 449}),
    d19_discount: n('day19store', '편의점 · 할인 표시', ['과자의 할인 표시를 본다.'],
      [action('d19_liftStoreSnack', '과자 집어 들기', 'd19_snackHeld', 'd19_storeSnackLifted', [.64, .57])],
      {...discount, visual: 'discount-without-invented-rate', scriptRef: 449}),
    d19_snackHeld: n('day19store', '편의점 · 집어 든 과자', ['과자를 집어 든다. 작은 글씨의 조건이 보인다.'],
      [action('d19_readConditions', '작은 글씨의 조건 확인하기', 'd19_conditions', 'd19_discountConditionChecked', [.61, .67])],
      {...held, visual: 'store-owned-sealed-snack-in-hand', scriptRef: 449}),
    d19_conditions: n('day19store', '편의점 · 작은 글씨', ['작은 글씨의 조건을 확인한다.'],
      [action('d19_putSnackBack', '과자 다시 내려놓기', 'd19_snackReturned', 'd19_storeSnackReturned', [.64, .57])],
      {...checked, visual: 'abstract-condition-without-new-price-or-rule', scriptRef: 449}),
    d19_snackReturned: n('day19store', '편의점 · 다시 놓은 과자', ['과자를 다시 내려놓는다.'],
      [action('d19_goCounter', '계산대 옆으로', 'd19_receiptQuestion', 'd19_receiptQuestionHeard')],
      {...returned, visual: 'same-store-snack-returned-unpurchased', scriptRef: 449}),
    d19_receiptQuestion: n('day19counter', '편의점 · 계산대 옆', ['점원이 영수증을 줄지 묻는다.'],
      [action('d19_declineReceipt', '괜찮다고 말하고 나오기', 'd19_receiptDeclined', 'd19_receiptDeclined')],
      {...counter, visual: 'indirect-receipt-question-without-new-quote', scriptRef: 451}),
    d19_receiptDeclined: n('day19counter', '편의점 밖으로', ['괜찮다고 말하고 밖으로 나온다. 이번에는 친구 몫의 과자를 추가로 사지 않는다.'],
      [action('d19_shareSnackLocation', '친구에게 과자 자리 이야기하기', 'd19_snackStory', 'd19_snackLocationShared')],
      {...declined, visual: 'leave-without-extra-snack-or-invented-payment', routeStage: 'leaving-store', scriptRef: 451}),
    d19_snackStory: n('day19hallSeated', '친구 집 · 문 옆에 앉아서', [line('저번에 샀던 과자 자리가 바뀌었더라. 없어졌나 하고 한 바퀴 돌았어.', '나')],
      [action('d19_waitForFriend', '잠깐 말 멈추기', 'd19_replyGap', 'd19_waitedForFriend')],
      {...visit, visual: 'snack-location-story-before-first-friend-response', scriptRef: 455}),
    d19_replyGap: n('day19hallSeated', '친구 집 · 조금 뒤', ['친구가 조금 뒤 말한다.'],
      [action('d19_hearSnackReport', '친구의 말 듣기', 'd19_friendAte', 'd19_friendSnackConsumedReported')],
      {...visit, visual: 'unforced-gap-before-consumption-report', replyGap: true, scriptRef: 457}),
    d19_friendAte: n('day19hallSeated', '친구 집 · 문 안쪽', [line('그거 먹었어.', '친구')],
      [action('d19_lookDoor', '문 바라보기', 'd19_lookDoor', 'd19_doorLooked')],
      {...reported, visual: 'first-report-of-earlier-friend-snack', friendVoice: '그거 먹었어.', scriptRef: 459}),
    d19_lookDoor: n('day19hallSeated', '친구 집 · 문을 보며', ['문을 본다.'],
      [action('d19_askTaste', '어땠는지 묻기', 'd19_tasteQuestion', 'd19_tasteAsked')],
      {...looked, visual: 'look-at-closed-door-before-taste-question', scriptRef: 461}),
    d19_tasteQuestion: n('day19hallSeated', '친구 집 · 문 앞', [line('아. 어땠어?', '나')],
      [action('d19_hearPlainTaste', '친구의 말 듣기', 'd19_friendTastePlain', 'd19_friendTasteHeard', undefined, {when: plain}),
       action('d19_hearRichTaste', '친구의 말 듣기', 'd19_friendTasteRich', 'd19_friendTasteHeard', undefined, {when: rich})],
      {...looked, visual: 'existing-flavor-fact-selects-original-reply', scriptRef: 463}),
    d19_friendTastePlain: n('day19hallSeated', '친구 집 · 문 안쪽', [line('너무 짜더라', '친구')],
      [action('d19_sharePlainTaste', '먹어 본 이야기하기', 'd19_ownTastePlain', 'd19_ownTasteShared')],
      {...tasted, visual: 'plain-package-to-original-salty-response', friendVoice: '너무 짜더라', friendTaste: 'salty', scriptRef: 465}),
    d19_friendTasteRich: n('day19hallSeated', '친구 집 · 문 안쪽', [line('너무 달더라', '친구')],
      [action('d19_shareRichTaste', '먹어 본 이야기하기', 'd19_ownTasteRich', 'd19_ownTasteShared')],
      {...tasted, visual: 'rich-package-to-original-sweet-response', friendVoice: '너무 달더라', friendTaste: 'sweet', scriptRef: 465}),
    d19_ownTastePlain: n('day19hallSeated', '친구 집 · 문 옆에 앉아서', [line('나도 먹고 물 계속 마셨어.', '나')],
      [action('d19_hearPreferencePlain', '이어지는 친구의 말 듣기', 'd19_preference', 'd19_friendPreferenceHeard')],
      {...tasted, visual: 'past-tasting-report-without-new-water-action', friendTaste: 'salty', scriptRef: 467}),
    d19_ownTasteRich: n('day19hallSeated', '친구 집 · 문 옆에 앉아서', [line('생각하던 맛하고 좀 다르더라.', '나')],
      [action('d19_hearPreferenceRich', '이어지는 친구의 말 듣기', 'd19_preference', 'd19_friendPreferenceHeard')],
      {...tasted, visual: 'past-tasting-report-without-reopening-snack', friendTaste: 'sweet', scriptRef: 469}),
    d19_preference: n('day19hallSeated', '친구 집 · 문 안쪽', [line('난 그냥 담백한 게 나아.', '친구')],
      [action('d19_askPlainPreference', '아무것도 안 붙은 것인지 묻기', 'd19_plainQuestion', 'd19_preferenceAsked')],
      {...preference, visual: 'shared-preference-after-both-taste-branches', friendVoice: '난 그냥 담백한 게 나아.', scriptRef: 473}),
    d19_plainQuestion: n('day19hallSeated', '친구 집 · 문 앞', [line('아무것도 안 붙은 거?', '나')],
      [action('d19_hearConfirmation', '친구의 대답 듣기', 'd19_friendConfirms', 'd19_preferenceConfirmed')],
      {...preference, visual: 'plain-preference-question-without-purchase-promise', scriptRef: 475}),
    d19_friendConfirms: n('day19hallSeated', '친구 집 · 문 안쪽', [line('응. 그런 거.', '친구')],
      [action('d19_nodUnseen', '고개 끄덕이기', 'd19_nod', 'd19_noddedUnseen')],
      {...confirmed, visual: 'fourth-and-final-original-friend-response', friendVoice: '응. 그런 거.', scriptRef: 477}),
    d19_nod: n('day19hallSeated', '친구 집 · 문 옆에 앉아서', ['고개를 끄덕인다. 친구에게는 보이지 않는다.'],
      [action('d19_acknowledge', '알았다고 말하기', 'd19_understood', 'd19_acknowledgedPreference')],
      {...confirmed, visual: 'nod-not-visible-through-closed-door', headNod: true, scriptRef: 479}),
    d19_understood: n('day19hallSeated', '친구 집 · 문 앞', [line('알았어.', '나')],
      [action('d19_returnToOwnSnack', '집에서 남은 자기 과자 보기', 'd19_ownSnack', 'd19_ownSnackLooked')],
      {...confirmed, visual: 'acknowledgment-without-offer-or-new-order', scriptRef: 481}),
    d19_ownSnack: n('day19home', '집 · 남겨 둔 자기 과자', ['집에서 남겨 둔 자기 과자 봉지를 본다.'],
      [action('d19_refoldOwnSnack', '접힌 봉지 입구 다시 접기', 'd19_refolded', 'd19_ownSnackRefolded', [.45, .71])],
      {...home, visual: 'same-own-half-folded-snack-at-home', scriptRef: 487}),
    d19_refolded: n('day19home', '집 · 다시 접은 봉지', ['접어 놓았던 봉지 입구를 다시 접는다.'],
      [action('d19_storeOwnSnack', '찬장에 넣기', 'd19_end', 'd19_ownSnackStored', [.73, .44])],
      {...home, visual: 'refold-without-new-opening-or-eating', ownSnackPosition: 'hand', snackPosition: 'hand',
        ownSnackRefoldedToday: true, handPose: 'snack-refold', scriptRef: 487}),
    d19_end: n('day19home', '집 · 찬장에 넣은 과자', ['과자 봉지를 찬장에 넣는다. 오늘은 과자 사진을 보내지 않는다.'],
      [action('d19_title', '처음 화면으로', '@title'), action('d19_log', '지나온 말들 보기', '@log')],
      {...home, visual: 'same-folded-snack-stored-without-photo', homeFocus: 'cupboard', ownSnackPosition: 'cupboard',
        snackPosition: 'cupboard', ownSnackRefoldedToday: true, lunchboxVisible: true, lidVisible: true, end: true, scriptRef: 487})
  });

  if (!STORY.d18_end.actions.some(item => item.id === 'd19_nextDay')) {
    STORY.d18_end.actions.push(action('d19_nextDay', '다음 날로', 'd19_drinkShelf'));
  }
})();
