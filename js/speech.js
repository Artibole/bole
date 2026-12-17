// Изговор (читање наглас) и препознавање говора преко уграђених могућности прегледача.
window.Speech = (() => {
  const synth = window.speechSynthesis || null;
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let voice = null;

  function pickVoice() {
    if (!synth) return;
    const vs = synth.getVoices();
    const en = vs.filter(v => /^en[-_]?/i.test(v.lang));
    voice = en.find(v => /en[-_]US/i.test(v.lang) && /Google|Natural|Samantha|Aria|Jenny/i.test(v.name))
      || en.find(v => /en[-_]GB/i.test(v.lang) && /Google|Natural|Daniel|Sonia/i.test(v.name))
      || en.find(v => /en[-_]US/i.test(v.lang)) || en[0] || null;
  }
  if (synth) {
    pickVoice();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice);
  }

  function say(text, slow) {
    if (!synth) return;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang : 'en-US';
      if (voice) u.voice = voice;
      u.rate = slow ? 0.6 : 0.9;
      synth.speak(u);
    } catch (e) { /* без звука */ }
  }

  // Враћа листу могућих транскрипата (најбољи први). Одбија се ако нема говора или дозволе.
  let active = null;
  function listen() {
    return new Promise((resolve, reject) => {
      if (!Rec) return reject(new Error('unsupported'));
      if (synth) synth.cancel();
      const r = new Rec();
      active = r;
      r.lang = 'en-US';
      r.interimResults = false;
      r.maxAlternatives = 5;
      let done = false;
      r.onresult = e => {
        done = true;
        resolve(Array.from(e.results[0]).map(a => a.transcript));
      };
      r.onerror = e => { if (!done) { done = true; reject(new Error(e.error || 'error')); } };
      r.onend = () => { active = null; if (!done) { done = true; reject(new Error('no-speech')); } };
      try { r.start(); } catch (e) { reject(e); }
    });
  }
  function stop() { if (active) { try { active.abort(); } catch (e) {} active = null; } if (synth) synth.cancel(); }

  // Кратки звучни сигнали за тачно/нетачно.
  let ctx = null;
  function beep(ok) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = ok ? [660, 880] : [220];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = ok ? 'sine' : 'triangle';
        o.frequency.value = f;
        const t = ctx.currentTime + i * 0.11;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.15, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + 0.25);
      });
    } catch (e) { /* без звука */ }
  }

  return { say, listen, stop, beep, canSpeak: !!synth, canListen: !!Rec };
})();
