/* Quiet generated foley; no downloaded samples or background requests. */
window.GameSound = (() => {
  let context=null,master=null,rainGain=null,noise=null,analyser=null;
  let wanted={active:false,rain:false,sound:true,volume:.3},failed=false;
  const played={buzz:0,step:0,splash:0,umbrella:0};
  function create() {
    const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
    context=new Audio();master=context.createGain();master.gain.value=0;
    analyser=context.createAnalyser();analyser.fftSize=256;
    master.connect(analyser);analyser.connect(context.destination);
    noise=context.createBuffer(1,context.sampleRate*3,context.sampleRate);
    const data=noise.getChannelData(0);let seed=9731,brown=0;
    for(let i=0;i<data.length;i++){seed=(seed*16807)%2147483647;const white=seed/2147483647*2-1;brown=(brown+.025*white)/1.025;data[i]=white*.34+brown*2.1;}
    const source=context.createBufferSource();source.buffer=noise;source.loop=true;
    const filter=context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=4200;
    rainGain=context.createGain();rainGain.gain.value=0;source.connect(filter);filter.connect(rainGain);rainGain.connect(master);source.start();
  }
  function update(values) {
    wanted={...wanted,...values};if(!context)return;
    const now=context.currentTime,on=wanted.active&&wanted.sound;
    master.gain.cancelScheduledValues(now);master.gain.setTargetAtTime(on?wanted.volume:0,now,.025);
    rainGain.gain.cancelScheduledValues(now);rainGain.gain.setTargetAtTime(on && wanted.rain ? .44 : 0,now,.10);
  }
  function unlock() {
    if(!wanted.sound)return;
    try {if(!context)create();if(context&&context.state!=='running')context.resume().then(()=>update({})).catch(()=>{failed=true;});update({});}
    catch {failed=true;}
  }
  function play(kind) {
    if(!context||context.state!=='running'||!wanted.sound||!wanted.active)return;
    if(Object.hasOwn(played,kind))played[kind]++;
    if(kind==='buzz'){
      const oscillator=context.createOscillator(),filter=context.createBiquadFilter(),gain=context.createGain(),now=context.currentTime;
      oscillator.type='sawtooth';oscillator.frequency.setValueAtTime(94,now);filter.type='lowpass';filter.frequency.value=290;
      gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.18,now+.018);gain.gain.setValueAtTime(.18,now+.13);gain.gain.exponentialRampToValueAtTime(.0001,now+.24);
      oscillator.connect(filter);filter.connect(gain);gain.connect(master);oscillator.start(now);oscillator.stop(now+.25);
      oscillator.onended=()=>{oscillator.disconnect();filter.disconnect();gain.disconnect();};return;
    }
    const source=context.createBufferSource();source.buffer=noise;
    const filter=context.createBiquadFilter();filter.type='lowpass';
    filter.frequency.value=kind==='splash'?3300:kind==='umbrella'?1500:430;
    const gain=context.createGain(),now=context.currentTime,duration=kind==='umbrella' ? .27 : kind==='splash' ? .19 : .09;
    gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(kind==='splash' ? .45 : .32,now+.014);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    source.connect(filter);filter.connect(gain);gain.connect(master);source.start(now,kind==='umbrella'?1.1:.3,duration);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();};
  }
  function status() {
    let rms=0;if(analyser){const data=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(data);rms=Math.sqrt(data.reduce((sum,n)=>sum+n*n,0)/data.length);}
    return {available:!!(window.AudioContext||window.webkitAudioContext),context:context?.state||'not-started',active:wanted.active&&wanted.sound,rain:wanted.rain,volume:wanted.volume,rms,failed,played:{...played}};
  }
  return {update,unlock,play,status};
})();
