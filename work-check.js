/* Day-five document comparison. State only: the host owns input, time and storage. */
window.WorkCheck = (() => {
  'use strict';

  const rows = Object.freeze([
    Object.freeze({id:'a', label:'항목 A', reference:12, submitted:12}),
    Object.freeze({id:'b', label:'항목 B', reference:21, submitted:24}),
    Object.freeze({id:'c', label:'항목 C', reference:18, submitted:18})
  ]);
  const different = rows.find(row => row.reference !== row.submitted);
  const ids = rows.map(row => row.id);
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

  // elapsed is milliseconds. Starting and pausing are explicit host responsibilities.
  function create() {
    return {version:1, started:false, elapsed:0, selected:null, corrected:false, checked:[],
      values:Object.fromEntries(rows.map(row => [row.id,row.submitted]))};
  }

  function valid(state) {
    if (!object(state) || state.version !== 1 || typeof state.started !== 'boolean'
        || !Number.isFinite(state.elapsed) || state.elapsed < 0 || state.elapsed > Number.MAX_SAFE_INTEGER
        || typeof state.corrected !== 'boolean' || !(state.selected === null || ids.includes(state.selected))
        || !Array.isArray(state.checked) || state.checked.length > rows.length
        || state.checked.some(id => !ids.includes(id)) || new Set(state.checked).size !== state.checked.length
        || !object(state.values) || Object.keys(state.values).length !== rows.length
        || rows.some(row => !Object.hasOwn(state.values,row.id)
          || state.values[row.id] !== (state.corrected ? row.reference : row.submitted))) return false;

    if (!state.started) return state.elapsed === 0 && state.selected === null
      && !state.corrected && state.checked.length === 0;
    if (state.selected === null) return !state.corrected && state.checked.length === 0;
    if (!state.checked.includes(state.selected)) return false;
    return !state.corrected || state.selected === different.id;
  }

  function ready(state) { return valid(state) && state.corrected; }

  function describe(state) {
    if (!valid(state)) return {phase:'invalid', main:'문서 확인 상태를 불러오지 못했어요.',
      detail:'저장한 진행 상태를 다시 확인해야 해요.', canCorrect:false};
    if (!state.started) return {phase:'intro', main:'기준 자료와 제출 파일을 나란히 확인한다.',
      detail:'항목 세 개 중 값이 다른 곳을 골라 기준 자료에 맞춰 고쳐요. 준비되면 확인을 시작하세요.', canCorrect:false};
    if (state.corrected) return {phase:'ready', main:`${different.label}를 ${different.reference}로 고쳤다.`,
      detail:'수정한 파일을 보낼 수 있어요.', canCorrect:false};
    if (state.selected === null) return {phase:'checking', main:'두 문서에서 값이 다른 항목을 찾는다.',
      detail:'행을 선택하면 기준 자료와 제출 파일의 값을 함께 확인할 수 있어요.', canCorrect:false};
    const row = rows.find(item => item.id === state.selected);
    const same = state.values[row.id] === row.reference;
    return same
      ? {phase:'same', main:`${row.label}는 두 문서 모두 ${row.reference}이다.`,
        detail:'이 값은 고치지 않아도 돼요. 다른 항목을 확인할 수 있어요.', canCorrect:false}
      : {phase:'different', main:`${row.label}의 값이 서로 다르다.`,
        detail:`기준 자료는 ${row.reference}, 제출 파일은 ${state.values[row.id]}이다. 기준 자료에 맞춰 고쳐요.`, canCorrect:true};
  }

  function tick(state,milliseconds) {
    if (!valid(state) || !state.started || state.corrected
        || !Number.isFinite(milliseconds) || milliseconds <= 0
        || state.elapsed + milliseconds > Number.MAX_SAFE_INTEGER) return false;
    state.elapsed += milliseconds;
    return true;
  }

  function choose(state,rowId) {
    if (!valid(state) || !state.started || state.corrected || !ids.includes(rowId)) return describe(state);
    state.selected = rowId;
    if (!state.checked.includes(rowId)) state.checked.push(rowId);
    return describe(state);
  }

  function correct(state) {
    if (!valid(state) || !state.started || state.corrected || state.selected !== different.id) return false;
    state.values[different.id] = different.reference;
    state.corrected = true;
    return true;
  }

  return Object.freeze({create,valid,tick,choose,correct,ready,describe,rows});
})();
