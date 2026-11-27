/* Staged Thursday adaptation. A neutral file label stands in for an unnamed
   file; the original subject keeps one abstract pattern throughout the edit. */
(() => {
  'use strict';
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot, extra = {}) => ({id, label, to, flag, spot, ...extra});
  const fileId = 'day11-resend-file';
  const n = (scene, location, lines, actions, extra = {}) => ({
    scene, location, lines: lines.map(value => typeof value === 'string' ? line(value) : value), actions,
    day: '11일차 · 목요일', dayIndex: 11, journeyStage: '일상',
    requiredFacts: ['snackFlavor', 'laundryReceiptDay6', 'transferDay4'],
    notificationsOff: true, phonePosition: 'bag', phoneMode: 'idle', phoneTarget: null, phoneCharging: false,
    galleryItems: [], messageAttachment: null,
    mailView: 'hidden', mailSubjectId: 'day11-original-subject', mailSubjectState: 'original', mailSubjectPattern: 'fixed-lines', mailSubjectSuffix: null,
    mailFileId: fileId, mailFileLabel: '자료', mailSelectedFileId: null, mailAttachmentId: null,
    mailAttachmentState: 'missing', mailResendCount: 0, fileReviewState: 'none',
    bagPosition: 'offscreen', bagState: 'offscreen', bagZip: 'closed', handPose: null,
    packageId: 'day9-delivery-box', packageState: 'empty', packagePosition: 'desk', packageVisible: false,
    newCableId: 'day9-short-cable', newCablePosition: 'desk', newCablePowerConnected: true, newCablePhoneConnected: false,
    oldCableId: 'existing-bed-cable', oldCablePosition: 'bedside', homePropsVisible: false,
    waterPosition: 'none', waterOwner: 'friend-house', cupState: 'washed',
    lightLevel: 'day', ...extra
  });
  const restored = {mailSubjectState: 'restored'};
  const selected = {...restored, mailSelectedFileId: fileId, mailAttachmentState: 'selected'};
  const attached = {...selected, mailAttachmentId: fileId, mailAttachmentState: 'attached'};
  const sent = {...attached, mailAttachmentState: 'sent', mailResendCount: 1};
  const checked = {...sent, fileReviewState: 'checked'};
  const verified = {...sent, fileReviewState: 'rechecked', mailView: 'hidden'};
  const visit = {...verified, journeyStage: '문 앞', bagPosition: 'floor-wall', bagState: 'upright', door: 'closed', posture: 'seated', lightLevel: 'evening'};
  const openHand = {...visit, handPose: 'open-on-knee'};
  const home = {...verified, journeyStage: '귀가', bagPosition: 'offscreen', bagState: 'offscreen', packageVisible: true, homePropsVisible: true, lightLevel: 'night'};

  Object.assign(window.STORY, {
    d11_mailReply: n('day11office', '회사 · 메일 답장', [
      '보낸 메일에 답이 왔다.', line('첨부파일이 없습니다.', '메일 답장')
    ], [action('d11_reopenSentMail', '내가 보낸 메일 다시 열기', 'd11_originalMail', undefined, [.48, .48])], {visual: 'missing-attachment-reply', mailView: 'reply', mailReplyText: '첨부파일이 없습니다.', scriptRef: 153}),

    d11_originalMail: n('day11office', '회사 · 내가 보낸 메일', [
      '설명은 길게 써 놓았는데 파일은 없다.'
    ], [action('d11_addSubjectSuffix', '제목 뒤에 문구 덧붙이기', 'd11_titleAdded', 'd11_subjectSuffixAdded', [.52, .32])], {visual: 'original-mail-without-file', mailView: 'original-sent', scriptRef: 155}),

    d11_titleAdded: n('day11office', '회사 · 메일 제목', [
      '같은 제목 뒤에 ‘파일 다시 보내드립니다’를 붙였다.'
    ], [action('d11_restoreSubject', '제목을 원래대로 돌리기', 'd11_titleRestored', 'd11_subjectRestored', [.61, .32])], {visual: 'temporary-subject-suffix', mailView: 'compose', mailSubjectState: 'suffix-added', mailSubjectSuffix: '파일 다시 보내드립니다', scriptRef: 155}),

    d11_titleRestored: n('day11office', '회사 · 메일 제목', [
      '제목을 원래대로 돌린다.'
    ], [action('d11_openFilePicker', '첨부할 파일 고르기', 'd11_filePicker', undefined, [.42, .66])], {...restored, visual: 'original-subject-restored', mailView: 'compose', scriptRef: 155}),

    d11_filePicker: n('day11office', '회사 · 첨부할 파일', [
      '다시 보낼 파일을 찾는다.'
    ], [action('d11_chooseFile', '파일 선택하기', 'd11_fileSelected', 'd11_fileSelected', [.47, .48])], {...restored, visual: 'one-file-to-attach', mailView: 'file-picker', scriptRef: 157}),

    d11_fileSelected: n('day11office', '회사 · 첨부할 파일', [
      '다시 보낼 파일을 골랐다.'
    ], [action('d11_attachSelectedFile', '선택한 파일 첨부하기', 'd11_fileAttached', 'd11_fileAttached', [.67, .67])], {...selected, visual: 'same-file-selected', mailView: 'file-picker', scriptRef: 157}),

    d11_fileAttached: n('day11office', '회사 · 다시 보내는 메일', [
      '선택한 파일을 메일에 첨부했다.'
    ], [action('d11_resendMail', '파일을 첨부한 메일 보내기', 'd11_mailResent', 'd11_mailResent', [.72, .70])], {...attached, visual: 'file-attached-to-restored-subject', mailView: 'compose', scriptRef: 157}),

    d11_mailResent: n('day11office', '회사 · 메일을 보낸 뒤', [
      '파일을 첨부해 다시 보냈다.'
    ], [action('d11_openSentFolder', '보낸 편지함 확인하기', 'd11_sentFolder', 'd11_sentFolderChecked', [.34, .40])], {...sent, visual: 'mail-resent-once', mailView: 'sent-confirmation', scriptRef: 157}),

    d11_sentFolder: n('day11office', '회사 · 보낸 편지함', [
      '보낸 편지함을 열어 첨부된 파일을 확인한다.'
    ], [action('d11_hearLunchQuestion', '동료의 말 듣기', 'd11_coworkerLunch')], {...checked, visual: 'sent-file-confirmed', mailView: 'sent-file', scriptRef: 157}),

    d11_coworkerLunch: n('day11office', '회사 · 동료의 말', [
      '동료가 옆에서 점심에 갈 것인지 묻는다.'
    ], [action('d11_answerCoworker', '동료에게 대답하기', 'd11_replyCoworker')], {...checked, visual: 'coworker-asks-about-lunch', mailView: 'sent-file', scriptRef: 157}),

    d11_replyCoworker: n('day11office', '회사 · 동료에게', [line('잠깐만요. 이것만 확인하고요.', '나')],
      [action('d11_rereadFileName', '파일 이름 한 번 더 읽기', 'd11_fileReread', 'd11_fileNameRechecked', [.54, .48])], {...checked, visual: 'one-more-file-check', mailView: 'sent-file', scriptRef: 159}),

    d11_fileReread: n('day11office', '회사 · 보낸 파일', [
      '이미 확인한 파일 이름을 한 번 더 읽는다.'
    ], [action('d11_visitAfterWork', '퇴근 후 친구 집으로 가기', 'd11_arrive')], {...verified, visual: 'same-file-name-reread', mailView: 'sent-file', scriptRef: 161}),

    d11_arrive: n('day11hallLow', '문 옆에 앉아서', [line('오늘 메일 보내면서 파일을 안 넣었어.', '나')],
      [action('d11_talkMailBody', '메일 이야기 이어가기', 'd11_bodyTalk')], {...visit, visual: 'missing-file-story', scriptRef: 165}),

    d11_bodyTalk: n('day11hallLow', '문 옆에 앉아서', [line('본문에는 첨부파일 확인해 달라고 써 놓고.', '나')],
      [action('d11_waitByDoor', '잠깐 기다리기', 'd11_quiet')], {...visit, visual: 'mail-body-story', scriptRef: 167}),

    d11_quiet: n('day11hallLow', '문 옆에 앉아서', [
      '친구의 대답은 없다.'
    ], [action('d11_openHandOnKnee', '무릎 위에서 손 펴기', 'd11_handOpened', 'd11_handOpened', [.40, .80])], {...visit, visual: 'no-answer-today', scriptRef: 169}),

    d11_handOpened: n('day11hallLow', '문 옆에 앉아서', [
      '무릎 위에서 손을 편다.'
    ], [action('d11_talkCheckingMail', '다시 확인하던 일 이야기하기', 'd11_checkingTalk')], {...openHand, visual: 'open-empty-hand-on-knee', scriptRef: 169}),

    d11_checkingTalk: n('day11hallLow', '문 옆에 앉아서', [line('다시 보내면 되는데, 그 뒤로 보내는 것마다 열어 봤어.', '나')],
      [action('d11_finishSmallStory', '말 이어가기', 'd11_notBigTalk')], {...openHand, visual: 'checking-every-sent-message-story', scriptRef: 171}),

    d11_notBigTalk: n('day11hallLow', '문 옆에 앉아서', [line('별일은 아니었는데.', '나')],
      [action('d11_sitQuietly', '조용히 앉아 있기', 'd11_sitting')], {...openHand, visual: 'not-a-big-thing', scriptRef: 173}),

    d11_sitting: n('day11hallLow', '문 옆에 앉아서', [
      '잠시 조용히 앉아 있다. 질문을 더 보태지 않는다.'
    ], [action('d11_goHome', '집으로 돌아가기', 'd11_homeBox', 'd11_visitFinished')], {...openHand, visual: 'quiet-without-another-question', scriptRef: 175}),

    d11_homeBox: n('day11home', '내 집 · 책상 위의 상자', [
      '집에 돌아왔다. 책상 위에 작은 빈 택배 상자가 있다.'
    ], [action('d11_foldParcel', '빈 상자 접기', 'd11_boxFolded', 'd11_boxFolded', [.81, .28])], {...home, visual: 'same-empty-parcel-on-desk', scriptRef: 175}),

    d11_boxFolded: n('day11home', '내 집 · 접은 상자', [
      '작은 택배 상자를 접었다.'
    ], [action('d11_putParcelAside', '분리수거할 곳에 놓기', 'd11_end', 'd11_boxSetAside', [.78, .34])], {...home, visual: 'same-parcel-folded', packageState: 'folded', scriptRef: 175}),

    d11_end: n('day11home', '내 집 · 분리수거할 곳', [
      '접은 상자를 분리수거할 곳에 놓았다.'
    ], [action('d11_title', '처음 화면으로', '@title'), action('d11_log', '지나온 말들 보기', '@log')], {...home, visual: 'folded-parcel-kept-aside', packageState: 'folded', packagePosition: 'recycling-area', end: true, scriptRef: 175})
  });

  if (!STORY.d10_end.actions.some(item => item.id === 'd11_nextDay')) {
    STORY.d10_end.actions.push(action('d11_nextDay', '다음 날로', 'd11_mailReply'));
  }
})();
