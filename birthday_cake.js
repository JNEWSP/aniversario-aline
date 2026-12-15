// =====================================================
//  EDITE AQUI OS DADOS DO PRESENTE
//  Os textos entre crases ( ` ) aceitam quebras de linha reais:
//  é só apertar Enter para pular de linha, sem precisar de \n.
// =====================================================
const CARTA = {
  nome: 'Aline',          // aparece no título: "Parabéns, Nome dela!"
  idade: 20,                  // quantidade de velas que aparecem sozinhas
  para: `Nine`,                   // saudação em cima da carta (vazio = não aparece)
  texto: `Feliz aniversário, amor! ❤️ Por enquanto, seu bolo vai ser virtual, mas saiba que tem algumas surpresas esperando por você... 😉🤫

Mor,

Não sei mais como posso me expressar, mas vou tentar.

Obrigado por ser minha companheira e por ter aceitado namorar comigo. Às vezes, a gente briga, se desentende, irrita um ao outro e acaba se machucando com palavras mal ditas. Mas acho que faz parte dos relacionamentos. Temos que entender que amar não é apenas gostar da aparência (sendo claro que essa é a primeira coisa que chama a atenção), mas aprender a gostar e amar a pessoa também pelos seus defeitos.

E, claro, eu e você temos um monte de defeitos. Estamos aprendendo a nos entender melhor a cada dia e, sendo sincero, quero que você seja muito mais do que minha namorada: quero que seja minha amiga, parceira, esposa e mãe dos nossos futuros filhos.

Quero e tento ser uma pessoa melhor todos os dias, para sempre ser alguém bom para você. Sei que me irrito facilmente com algumas coisas que você fala, porque, para mim, às vezes não há necessidade de ouvir certas coisas, mesmo que sejam ditas na brincadeira. Deve ser porque sou muito sério e você é engraçadinha demais, mas é justamente isso que admiro em você.

Sinto ciúmes de você às vezes e tento melhorar nesse aspecto para que isso não se torne um problema entre nós. Tento ser mais flexível e compreensivo. Peço paciência e também tento ter mais paciência com você, mesmo quando você não se ajuda. Kkkkk.

Espero que todas as coisas que planejamos até agora não sejam apenas lembranças ou memórias. Quero que a gente conquiste tudo o que sonhamos, curta a vida e, depois, bem depois, pensamos em ter filhos.

Acho que falei pouco, mas foi de coração.

Quero que você saiba que, quando digo que te amo, não são apenas palavras. É amor no sentido de que, se um dia você precisar de alguém para cuidar de você, eu estarei aqui, ao seu lado, em qualquer ocasião. Porque foi com você que decidi passar a minha vida.

Independentemente da fase em que estivermos, vou fazer de tudo para não deixar que nosso relacionamento esfrie. Quero continuar conquistando você, vivendo coisas novas ao seu lado e fazendo com que nosso amor continue crescendo. Mas também quero a sua ajuda nisso, porque um relacionamento é construído e cuidado pelos dois.`,
  de: `De: João,eu te amo ❤️`,   // fecha a carta, alinhado à direita
  foto: 'foto.png',           // deixe '' para não mostrar foto
  legenda: 'Você e eu, do jeito que eu mais gosto.❤️',
  atraso: 6500                // tempo (ms) entre os parabéns e a carta aparecer
};

document.addEventListener('DOMContentLoaded', () => {
  const clickableArea = document.getElementById('clickable-area');
  const cakeContainer = document.getElementById('cake-container');
  const ageInput = document.getElementById('age-input');
  const statusEl = document.getElementById('status');
  const meterBar = document.querySelector('#meter span');
  const blowBtn = document.getElementById('blow-btn');
  const restartBtn = document.getElementById('restart-btn');
  const messageEl = document.getElementById('message');
  const canvas = document.getElementById('confetti');
  const g = canvas.getContext('2d');
  const letterBtn = document.getElementById('letter-btn');
  const overlay = document.getElementById('letter-overlay');
  const envelope = document.getElementById('envelope');
  const paper = document.getElementById('paper');
  const envHint = document.getElementById('env-hint');
  const letterClose = document.getElementById('letter-close');
  const toEl = document.getElementById('letter-to');
  const textEl = document.getElementById('letter-text');
  const fromEl = document.getElementById('letter-from');
  const wishInput = document.getElementById('wish-input');
  const photoBtn = document.getElementById('photo-btn');
  const memory = document.getElementById('memory');
  const memoryImg = document.getElementById('memory-img');
  const memoryCaption = document.getElementById('memory-caption');
  const fx = document.getElementById('fx');
  const f = fx.getContext('2d');
  const titleEl = document.querySelector('header h1');

  let candleCount = 0;
  const maxCandles = 150; // Maximum number of candles
  let celebrated = false;

  const COLORS = ['#fffacd', '#ffd1dc', '#b5ead7', '#c7ceea', '#ffdac1', '#a0d8ef'];
  const CONFETTI = ['#f6c1cc', '#ffd75e', '#6ec6c0', '#8e7dff', '#ff7a59', '#ffffff'];

  function setStatus(text, state) {
    statusEl.textContent = text;
    statusEl.dataset.state = state || '';
  }

  const litCandles = () => cakeContainer.querySelectorAll('.candle:not(.out)');

  function updateGlow() {
    document.body.style.setProperty('--glow', Math.min(1, litCandles().length / 10));
  }

  // ---------- Velas ----------
  function addCandle(percentX, row = 0) {
    const candle = document.createElement('div');
    candle.className = 'candle';
    candle.style.left = `${percentX}%`;
    if (row) candle.style.setProperty('--y', '-9px');
    candle.style.setProperty('--h', `${28 + Math.random() * 16}px`);
    candle.style.setProperty('--c', COLORS[Math.floor(Math.random() * COLORS.length)]);
    candle.style.setProperty('--d', `${(-Math.random() * 0.3).toFixed(2)}s`);
    const flame = document.createElement('div');
    flame.className = 'flame';
    candle.appendChild(flame);
    cakeContainer.appendChild(candle);

    candleCount++;
    ageInput.value = parseInt(ageInput.value) + 1 || 1;
    celebrated = false;
    messageEl.hidden = true;
    updateGlow();
  }

  clickableArea.addEventListener('click', (event) => {
    if (candleCount >= maxCandles) return;
    // Posição relativa ao bolo, independente de onde o clique caiu
    const rect = cakeContainer.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (x > 8 && x < rect.width - 8 && y > -110 && y < rect.height) {
      addCandle((x / rect.width) * 100);
    }
  });

  // Velas automáticas conforme a idade
  let building = false;
  let buildTimers = [];
  function buildAgeCandles() {
    const n = Math.min(Math.max(parseInt(CARTA.idade) || 0, 0), maxCandles);
    if (!n) return;
    building = true;
    const gap = Math.min(130, 2500 / n);
    for (let i = 0; i < n; i++) {
      const x = 9 + (82 * (i + 0.5)) / n + (Math.random() - 0.5) * 1.2;
      const row = n > 20 ? i % 2 : 0;
      buildTimers.push(setTimeout(() => {
        addCandle(x, row);
        if (i === n - 1) building = false;
      }, 500 + i * gap));
    }
  }

  // Pedido em segredo: as letras sobem como fumaça
  function releaseWish() {
    const txt = wishInput.value.trim();
    if (!txt) return;
    const rect = cakeContainer.getBoundingClientRect();
    const wrap = document.createElement('div');
    wrap.className = 'wish-smoke';
    wrap.style.left = (rect.left + rect.width / 2) + 'px';
    wrap.style.top = (rect.top - 30) + 'px';
    let k = 0;
    txt.split(' ').forEach((word, wi, arr) => {
      const w = document.createElement('span');
      w.className = 'word';
      [...word].forEach((ch) => {
        const s = document.createElement('span');
        s.className = 'ch';
        s.textContent = ch;
        s.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px');
        s.style.setProperty('--r', (Math.random() * 60 - 30) + 'deg');
        s.style.animationDelay = (k++ * 55) + 'ms';
        w.appendChild(s);
      });
      wrap.appendChild(w);
      if (wi < arr.length - 1) wrap.appendChild(document.createTextNode(' '));
    });
    document.body.appendChild(wrap);
    wishInput.value = '';
    setTimeout(() => wrap.remove(), 7500 + txt.length * 55);
  }

  // Apaga uma vela acesa (chama some e sai fumaça)
  function extinguishCandle() {
    const lit = litCandles();
    if (!lit.length) return;
    const candle = lit[Math.floor(Math.random() * lit.length)];
    candle.classList.add('out');
    const smoke = document.createElement('span');
    smoke.className = 'smoke';
    candle.appendChild(smoke);
    setTimeout(() => smoke.remove(), 1700);
    updateGlow();
    if (!litCandles().length && candleCount > 0 && !celebrated && !building) celebrate();
  }

  function restart() {
    cakeContainer.querySelectorAll('.candle').forEach((c) => c.remove());
    candleCount = 0;
    celebrated = false;
    ageInput.value = '';
    messageEl.hidden = true;
    letterBtn.hidden = true;
    clearTimeout(letterTimer);
    hideLetter();
    buildTimers.forEach(clearTimeout);
    buildTimers = [];
    building = false;
    updateGlow();
    buildAgeCandles();
  }

  blowBtn.addEventListener('click', extinguishCandle);
  restartBtn.addEventListener('click', restart);

  // ---------- Confete ----------
  let pieces = [];
  let raf = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function tick() {
    g.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.vy += 0.35; p.vx *= 0.99;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.r);
      g.fillStyle = p.c;
      g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      g.restore();
    });
    pieces = pieces.filter((p) => p.y < canvas.height + 20);
    if (pieces.length) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = null;
      g.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function burst() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 160; i++) {
      pieces.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.6,
        vx: (Math.random() - 0.5) * 14,
        vy: -(8 + Math.random() * 10),
        s: 6 + Math.random() * 6,
        r: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.4,
        c: CONFETTI[i % CONFETTI.length]
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function celebrate() {
    celebrated = true;
    messageEl.textContent = 'Parabéns! Faça um pedido.';
    messageEl.hidden = false;
    releaseWish();
    burst();
    letterBtn.hidden = false;
    letterTimer = setTimeout(showLetter, CARTA.atraso);
  }

  // ---------- Carta ----------
  let letterTimer = null;
  let openTimer = null;
  let typeTimer = null;
  let letterDone = false;
  let photoOk = !!CARTA.foto;

  if (photoOk) {
    memoryImg.addEventListener('error', () => { photoOk = false; });
    memoryImg.src = CARTA.foto;
  }
  memoryCaption.textContent = CARTA.legenda || '';

  function fillLetter() {
    toEl.textContent = CARTA.para;
    textEl.textContent = CARTA.texto;
    fromEl.textContent = CARTA.de;
  }

  function typeLetter() {
    // Array.from evita cortar emojis ao meio; textos longos escrevem mais rápido
    const parts = [
      [toEl, Array.from(CARTA.para || '')],
      [textEl, Array.from(CARTA.texto || '')],
      [fromEl, Array.from(CARTA.de || '')]
    ];
    const total = parts.reduce((n, part) => n + part[1].length, 0);
    const step = Math.max(1, Math.ceil(total / 1400));
    toEl.textContent = textEl.textContent = fromEl.textContent = '';
    let p = 0, i = 0;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      for (let k = 0; k < step; k++) {
        if (p >= parts.length) { clearInterval(typeTimer); onLetterDone(); return; }
        const el = parts[p][0], chars = parts[p][1];
        i++;
        el.textContent = chars.slice(0, i).join('');
        if (i >= chars.length) { p++; i = 0; }
      }
      paper.scrollTop = paper.scrollHeight;
    }, 25);
  }

  // Terminou de ler: libera a foto (ou vai direto ao finale)
  function onLetterDone() {
    if (letterDone) return;
    letterDone = true;
    if (photoOk) photoBtn.hidden = false;
    else startFinale();
  }

  function showPhoto() {
    photoBtn.hidden = true;
    paper.classList.add('away');
    memory.classList.add('show');
    startFinale();
  }

  // ---- Chuva de corações e fogos ----
  const HEARTS = ['#ff6b8b', '#f6c1cc', '#ff8fa3', '#ffd1dc', '#e0457b'];
  const SPARKS = ['#ffd75e', '#ff7a59', '#6ec6c0', '#8e7dff', '#f6c1cc', '#ffffff'];
  let fxParts = [];
  let fxRaf = null;
  let fxTimers = [];
  let heartsUntil = 0;
  let lastHeart = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fxResize() { fx.width = window.innerWidth; fx.height = window.innerHeight; }
  window.addEventListener('resize', fxResize);
  fxResize();

  function firework(x, y) {
    const c = SPARKS[Math.floor(Math.random() * SPARKS.length)];
    for (let i = 0; i < 70; i++) {
      const a = (Math.PI * 2 * i) / 70;
      const v = 1.5 + Math.random() * 4.5;
      fxParts.push({ k: 's', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c });
    }
    if (!fxRaf) fxRaf = requestAnimationFrame(fxTick);
  }

  function fxTick(now) {
    f.clearRect(0, 0, fx.width, fx.height);
    if (now < heartsUntil && now - lastHeart > 90) {
      lastHeart = now;
      fxParts.push({
        k: 'h', x: Math.random() * fx.width, y: -24,
        vy: 1.2 + Math.random() * 1.8, ph: Math.random() * 6,
        s: 14 + Math.random() * 24, c: HEARTS[Math.floor(Math.random() * HEARTS.length)]
      });
    }
    f.textAlign = 'center';
    fxParts.forEach((p) => {
      if (p.k === 'h') {
        p.ph += 0.03; p.y += p.vy; p.x += Math.sin(p.ph) * 0.8;
        f.globalCompositeOperation = 'source-over';
        f.globalAlpha = 0.9;
        f.fillStyle = p.c;
        f.font = p.s + 'px serif';
        f.fillText('♥', p.x, p.y);
      } else {
        p.vy += 0.045; p.x += p.vx; p.y += p.vy; p.vx *= 0.985; p.life -= 0.011;
        f.globalCompositeOperation = 'lighter';
        f.globalAlpha = Math.max(p.life, 0);
        f.fillStyle = p.c;
        f.beginPath(); f.arc(p.x, p.y, 2.2, 0, Math.PI * 2); f.fill();
      }
    });
    f.globalAlpha = 1;
    fxParts = fxParts.filter((p) => (p.k === 'h' ? p.y < fx.height + 30 : p.life > 0));
    if (fxParts.length || now < heartsUntil) fxRaf = requestAnimationFrame(fxTick);
    else { fxRaf = null; f.clearRect(0, 0, fx.width, fx.height); }
  }

  function startFinale() {
    if (reduceMotion) return;
    heartsUntil = performance.now() + 14000;
    if (!fxRaf) fxRaf = requestAnimationFrame(fxTick);
    [0, 600, 1300, 2100, 3000, 4200].forEach((t) => {
      fxTimers.push(setTimeout(() => {
        firework(fx.width * (0.15 + Math.random() * 0.7), fx.height * (0.15 + Math.random() * 0.35));
      }, t));
    });
  }

  function stopFinale() {
    fxTimers.forEach(clearTimeout);
    fxTimers = [];
    heartsUntil = 0;
    fxParts = [];
  }

  function resetLetter() {
    clearTimeout(openTimer);
    clearInterval(typeTimer);
    stopFinale();
    letterDone = false;
    photoBtn.hidden = true;
    memory.classList.remove('show');
    paper.classList.remove('away');
    envelope.classList.remove('open', 'gone');
    paper.classList.remove('show');
    envHint.style.opacity = 1;
    toEl.textContent = textEl.textContent = fromEl.textContent = '';
  }

  function showLetter() {
    resetLetter();
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('show'));
    envelope.focus({ preventScroll: true });
  }

  function hideLetter() {
    resetLetter();
    overlay.classList.remove('show');
    overlay.hidden = true;
  }

  function openEnvelope() {
    if (envelope.classList.contains('open')) return;
    envelope.classList.add('open');
    envHint.style.opacity = 0;
    openTimer = setTimeout(() => {
      envelope.classList.add('gone');
      paper.classList.add('show');
      typeLetter();
    }, 1700);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
  });
  // Clique no papel mostra o texto completo de uma vez
  paper.addEventListener('click', () => { clearInterval(typeTimer); fillLetter(); onLetterDone(); });
  photoBtn.addEventListener('click', showPhoto);
  letterBtn.addEventListener('click', showLetter);
  letterClose.addEventListener('click', hideLetter);

  // ---------- Início: título e velas da idade ----------
  if (CARTA.nome) {
    titleEl.textContent = 'Parabéns, ' + CARTA.nome + '!';
    document.title = 'Parabéns, ' + CARTA.nome;
  }
  buildAgeCandles();

  // ---------- Microfone ----------
  const AudioCtx = window.AudioContext || window.webkitAudioContext;

  // Check for browser API support
  if (!navigator.mediaDevices || !AudioCtx) {
    setStatus('Seu navegador não suporta microfone. Use o botão “Soprar sem microfone”.', 'warn');
    return;
  }

  let audioContext = null;
  let analyser = null;

  // Navegadores só liberam o áudio depois de um gesto do usuário
  const wake = () => { if (audioContext && audioContext.state === 'suspended') audioContext.resume(); };
  document.addEventListener('click', wake);
  document.addEventListener('touchstart', wake);

  // Get access to the microphone
  navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    video: false
  })
    .then((stream) => {
      audioContext = new AudioCtx();
      analyser = audioContext.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.3;
      audioContext.createMediaStreamSource(stream).connect(analyser);
      wake();
      setStatus('Calibrando o ambiente… fique em silêncio por um instante.');
      listen();
    })
    .catch((err) => {
      setStatus('Microfone indisponível (' + err.message + '). Use o botão “Soprar sem microfone”.', 'warn');
    });

  function listen() {
    const data = new Uint8Array(analyser.frequencyBinCount);
    // O sopro concentra energia nas frequências baixas (até ~1 kHz)
    const lowBins = Math.max(4, Math.round(1000 / (audioContext.sampleRate / analyser.fftSize)));
    let baseline = 0;
    let startTime = null;
    let ready = false;
    let lastBlow = 0;

    function frame(now) {
      if (startTime === null) startTime = now;
      analyser.getByteFrequencyData(data);

      let sum = 0;
      for (let i = 0; i < lowBins; i++) sum += data[i];
      const level = sum / lowBins;
      meterBar.style.width = Math.min(100, level / 1.2) + '%';

      if (!ready) {
        baseline = Math.max(baseline, level);
        if (now - startTime > 800) {
          ready = true;
          setStatus('Microfone pronto. Sopre para apagar as velas.');
        }
      } else {
        // Blow detected based on the volume average (ajustado ao ruído do ambiente)
        const threshold = Math.max(55, baseline + 25);
        if (level > threshold && now - lastBlow > 450) {
          const strength = level - threshold;
          const count = strength > 40 ? 3 : strength > 20 ? 2 : 1;
          for (let i = 0; i < count; i++) extinguishCandle();
          lastBlow = now;
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
});
