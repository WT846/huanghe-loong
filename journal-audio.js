// Original instrumental score for the Yellow River field notes.
const JournalAudio = (() => {
  let music, context, lastTouch = -Infinity;
  function start() {
    if (!state.sound || document.hidden) return;
    if (!music) {
      music = new Audio('assets/river-reverie.mp3');
      music.loop = true;
      music.volume = .42;
    }
    if (music.paused) music.play().catch(()=>{});
  }
  function tone(freq, volume, length) {
    if (!state.sound || document.hidden) return;
    try {
      context ||= new (window.AudioContext || window.webkitAudioContext)();
      if(context.state==='suspended') context.resume().catch(()=>{});
      const now=context.currentTime, osc=context.createOscillator(), gain=context.createGain();
      osc.type='sine'; osc.frequency.setValueAtTime(freq,now);
      gain.gain.setValueAtTime(.0001,now);
      gain.gain.exponentialRampToValueAtTime(volume,now+.009);
      gain.gain.exponentialRampToValueAtTime(.0001,now+length);
      osc.connect(gain).connect(context.destination);
      osc.onended=()=>{osc.disconnect();gain.disconnect()};
      osc.start(now);osc.stop(now+length+.01);
    } catch {}
  }
  function breath(hz, duration) {
    if (!state.sound || document.hidden || !context) return;
    const noise=context.createBuffer(1,Math.floor(context.sampleRate*duration),context.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
    const source=context.createBufferSource(), filter=context.createBiquadFilter(), gain=context.createGain();
    source.buffer=noise; filter.type="bandpass"; filter.frequency.value=hz; filter.Q.value=.55;
    const now=context.currentTime;
    gain.gain.setValueAtTime(.0001,now);
    gain.gain.exponentialRampToValueAtTime(.048,now+duration*.35);
    gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    source.connect(filter).connect(gain).connect(context.destination);
    source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect()};
    source.start();
  }
  const controls='button,[role="button"],select,input:not([type="text"]),summary,[data-city],[data-drop],[data-pick],[role="slider"]';
  function press(event) {
    const target=event.target.closest?.(controls);
    if(!target || target.disabled || target.closest('[inert],[aria-disabled="true"]') || target.id==='audioBtn')return;
    lastTouch=performance.now();
    tone(target.closest('.primary,[data-city]')?440:330,.044,.19);
  }
  document.addEventListener('pointerdown',e=>{if(e.isPrimary && e.button===0){start();press(e)}},true);
  document.addEventListener('keydown',e=>{if(!e.repeat && ['Enter',' '].includes(e.key)){start();press(e)}},true);
  document.addEventListener('click',e=>{start();if(e.detail===0 && performance.now()-lastTouch>300)press(e)},true);
  document.addEventListener('visibilitychange',()=>document.hidden?music?.pause():start());
  window.addEventListener('pagehide',()=>music?.pause());
  window.addEventListener('pageshow',start);
  return {
    flightCue(index){
      const notes=[[98,.022,.85],[196,.032,1.1],[146.83,.033,1.8],[587.33,.033,1.25]];
      tone(...notes[index]);
      if(index===0 || index===2)breath(index===0?420:920,index===0?1.2:1.7);
      if(index===1)tone(784,.009,.72);
      if(index===2)tone(220,.017,1.45);
    },
    toggle(on){if(on){start();tone(440,.046,.28)}else{music?.pause();context?.suspend().catch(()=>{})}},
    accent(n){tone([392,494,587,740][n%4],.042,.42)}
  };
})();
