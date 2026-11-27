/* Story nodes adapt the existing day-one script. No relationship or hidden-response state. */
window.STORY = (() => {
  const line = (text, speaker = '') => ({text, speaker});
  const action = (id, label, to, flag, spot) => ({id,label,to,flag,spot});
  const n = (scene,location,lines,actions,extra={}) => ({scene,location,lines:lines.map(v=>typeof v==='string'?line(v):v),actions,...extra});
  return {
    intro: n('dinner','금요일 · 동창회',[
      '동창회 식탁 끝에 빈 물잔이 놓여 있다. 자리를 둘러봐도 친구가 보이지 않는다.',
      line('걔는 오늘 안 와?','나'),line('누구? 아, 너랑 늘 같이 다니던 애?','동창'),line('응.','나'),line('모르겠네. 너랑은 연락 안 해?','동창'),line('요즘 좀 뜸했지.','나')
    ],[action('next','그날의 귀갓길','introMessage')],{day:'첫 방문 전',ambient:'[여러 사람의 말소리와 식기 소리]'}),
    introMessage:n('train','금요일 · 귀갓길',['메시지 창에는 예전에 주고받은 “다음에 시간 맞추자”라는 말이 남아 있다.',line('오늘 동창회 안 왔더라','내가 보낸 문자')],[action('next','주말로','call')],{day:'첫 방문 전'}),
    call:n('home','주말 · 집',[line('아, 어제 동창회 갔는데 걔가 안 왔더라.','나'),line('……그 애 소식 못 들었니?','부모님'),line('무슨 소식?','나'),line('우울증 때문에 많이 힘들다고 하더라. 집에서 잘 안 나온대.','부모님'),line('지금 부모님이랑 같이 있어?','나'),line('응. 그 집에서도 화도 내 보고, 나와 달라고 애원도 해 봤는데 대답이 없다고…….','부모님'),line('난 몰랐네.','나'),line('잠깐 찾아가 봐도 될까. 그 집에 먼저 물어봐 줄래?','나')],[action('next','친구의 부모님과 통화','permission')],{day:'첫 방문 전'}),
    permission:n('home','주말 · 집',[line('퇴근하고 들를래? 집에는 있어.','친구의 부모님'),line('네. 잠깐 인사만 할게요.','나')],[action('next','월요일, 퇴근 무렵','office')],{day:'첫 방문 전'}),
    office:n('office','회사',['동료가 내일 확인할 파일의 위치를 알려준다. 화면에 오늘 정리하던 문서 하나가 남아 있다.'],[action('document','문서 선택','folder','document',[.375,.36]),action('power','컴퓨터 끄기','unsaved',null,[.59,.54])],{ambient:'[멀리서 들리는 키보드 소리]'}),
    unsaved:n('office','회사',['정리 중인 문서가 아직 남아 있다.'],[action('back','문서로 돌아가기','office'),action('saveQuit','정리하고 저장한 뒤 끄기','officeOff','officeSaved')]),
    folder:n('office','회사',['문서를 골랐다. 내일 다시 찾을 수 있도록 업무 폴더에 넣는다.'],[action('folder','업무 폴더에 넣기','save','fileFiled',[.55,.39])]),
    save:n('office','회사',['문서가 업무 폴더에 들어갔다.'],[action('save','저장하기','shutdown','officeSaved',[.49,.48])]),
    shutdown:n('office','회사',['오늘 할 일은 끝났다.'],[action('power','컴퓨터 끄기','officeOff',null,[.59,.54])]),
    officeOff:n('office','회사',['컴퓨터 화면이 꺼졌다. 가방을 메고 잠깐 서 있다.'],[action('bag','가방을 들고 나가기','stop','bagTaken',[.78,.62])]),
    stop:n('stop','버스 정류장',['친구 집으로 가는 경로를 다시 확인한다.'],[action('map','휴대폰 지도 보기','route',null,[.59,.54])]),
    route:n('stop','버스 정류장',['버스 → 지하철 → 걸어서. 정류장 쪽으로 버스가 들어온다.'],[action('bus','버스 타기','bus')]),
    bus:n('bus','버스',['버스 입구에 카드 단말기가 있다.'],[action('card','교통카드 꺼내기','tap','cardHeld',[.59,.61])],{ambient:'[버스 엔진 소리]'}),
    tap:n('bus','버스',['꺼낸 교통카드를 단말기에 가까이 댄다.'],[action('reader','단말기에 카드 대기','busRide','cardTapped',[.55,.39])]),
    busRide:n('bus','버스',['카드를 댄 뒤 안쪽으로 걸어 들어간다. 버스 창밖으로 가게들이 지나간다.'],[action('arrive','환승 정류장에서 내리기','transfer')],{ambient:'[짧게 울리는 카드 단말기 소리]'}),
    transfer:n('transfer','환승 통로',['안내판 아래에서 잠깐 걸음을 멈춘다.'],[action('subway','왼쪽 · 지하철 타는 곳','train',null,[.29,.38]),action('exit','오른쪽 · 출구','wrongTurn',null,[.73,.38])],{ambient:'[통로에 울리는 발소리]'}),
    wrongTurn:n('transfer','출구 쪽 통로',['출구 쪽으로 조금 걸었다. 휴대폰 지도에는 지하철 입구가 뒤쪽으로 표시되어 있다.'],[action('recover','안내를 보고 지하철 쪽으로','train','rerouted')]),
    train:n('train','지하철',['전철 창에 맞은편 손잡이와 내 손이 비친다. 휴대폰 메모를 연다.'],[action('write','“오랜만이다” 쓰기','memoWritten','memoWritten',[.59,.55])],{ambient:'[레일 위를 지나는 전철 소리]'}),
    memoWritten:n('train','지하철',['오랜만이다.'],[action('erase','적은 말 지우기','memoEmpty','memoErased',[.60,.74])],{speakerOverride:'휴대폰 메모'}),
    memoEmpty:n('train','지하철',['빈 메모를 한 번 더 본다. 다음 말은 쓰지 못했다.'],[action('window','창밖 보기','window'),action('arrive','내릴 역에 도착','walk')]),
    window:n('train','지하철',['창에는 손잡이와 휴대폰을 쥔 손이 겹쳐 보인다.'],[action('arrive','내릴 역에 도착','walk')],{ambient:'[전철이 천천히 속도를 줄이는 소리]'}),
    walk:n('street','집으로 가는 골목',['역 밖으로 나왔다. 지도를 켜고 남은 길을 확인한다.'],[action('map','지도에서 집까지 길 보기','walkRoute',null,[.59,.53])]),
    walkRoute:n('street','집으로 가는 골목',['골목을 따라 조금 더 걸으면 도착이다.'],[action('walk','표시된 길을 따라 걷기','entrance')],{ambient:'[천천히 이어지는 발소리]'}),
    entrance:n('hall','친구의 집 · 현관',[line('오느라 고생했지. 물 마실래?','친구의 부모님'),line('괜찮아요. 잠깐만 있다 갈게요.','나')],[action('hall','방문 앞으로','door')],{ambient:'[거실에서 낮게 들리는 텔레비전 소리]'}),
    door:n('hall','방문 앞',['복도 끝, 닫힌 방문 앞에 섰다.'],[action('knock','가볍게 노크하기','knocked','knocked',[.62,.43])]),
    knocked:n('hall','방문 앞',[line('나야.','나'),'대답이 없다.',line('퇴근하고 오는 길이야.','나'),line('오랜만이다.','나')],[action('sit','손을 바지에 문지르고 앉기','sitting','sitting')],{ambient:'[거실의 텔레비전에서 웃음소리가 나다가 작아진다]'}),
    sitting:n('hallLow','문 옆에 앉아서',['벽에 등을 대고 앉는다. 가방을 옆에 내려놓았다.',line('무슨 말을 하려고 했는데.','나'),line('버스에서 다 까먹었어.','나')],[action('doorLook','문 바라보기','lookDoor',null,[.66,.37]),action('bagLook','가방 바라보기','lookBag',null,[.3,.64]),action('hallLook','복도 끝 바라보기','lookHall',null,[.18,.35]),action('leave','가방 들기','leave')]),
    lookDoor:n('hallLow','문 옆에 앉아서',['닫힌 문을 바라본다.'],[action('bagLook','가방 바라보기','lookBag'),action('hallLook','복도 끝 바라보기','lookHall'),action('leave','가방 들기','leave')]),
    lookBag:n('hallLow','문 옆에 앉아서',['내려놓은 가방의 끈이 바닥에 닿아 있다.'],[action('doorLook','문 바라보기','lookDoor'),action('hallLook','복도 끝 바라보기','lookHall'),action('leave','가방 들기','leave')]),
    lookHall:n('hallLow','문 옆에 앉아서',['복도 끝으로 거실의 빛이 조금 들어온다.'],[action('doorLook','문 바라보기','lookDoor'),action('bagLook','가방 바라보기','lookBag'),action('leave','가방 들기','leave')],{ambient:'[멀리서 들리는 텔레비전 소리]'}),
    leave:n('hall','방문 앞',[line('오늘은 갈게.','나')],[action('home','집으로 돌아가기','homeDark')]),
    homeDark:n('homeDark','내 집 · 현관',['집에 돌아왔다. 손을 뻗어 스위치를 찾는다.'],[action('light','불 켜기','homeCup','lightOn',[.19,.41])]),
    homeCup:n('home','내 집',['아침에 꺼내 놓은 컵이 그대로 있다.'],[action('cup','컵을 싱크대로 옮기기','homePhone','cupMoved',[.41,.58])]),
    homePhone:n('home','내 집',['컵을 내려놓고 휴대폰을 꺼낸다.'],[action('phone','메시지 창 열기','messageDraft',null,[.61,.66])]),
    messageDraft:n('home','내 집',[line('오늘 다녀갔어. 나 집 도착했어.','보낼 문자')],[action('send','문자 보내기','messageSent','messageSent',[.62,.67])]),
    messageSent:n('home','내 집',[line('오늘 다녀갔어. 나 집 도착했어.','내가 보낸 문자'),'휴대폰을 내려놓는다.'],[action('charge','충전기에 연결하기','end','phoneCharging',[.65,.62])]),
    end:n('home','하루의 끝',['불 켜진 방 안에 가방을 내려놓았다. 오늘은 여기까지.'],[action('title','처음 화면으로','@title'),action('log','오늘의 기록 보기','@log')],{ambient:'',end:true})
  };
})();

// Explicit day metadata keeps prologue records distinct during save migration.
for (const id of ['intro','introMessage','call','permission']) STORY[id].dayIndex = 0;

STORY.end.actions.push({id:'nextDay',label:'다음 날로',to:'d2_lunch'});
