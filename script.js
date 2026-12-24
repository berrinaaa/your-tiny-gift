// ===== PENGATURAN PASSCODE =====
const CORRECT_PASSCODE = '2509'; // Ganti 4 digit ini sesuai kebutuhan

const giftBtn = document.getElementById('gift-btn');
const scene1 = document.getElementById('scene-1');
const scene2 = document.getElementById('scene-2');
const scene3 = document.getElementById('scene-3');
const scene4 = document.getElementById('scene-4');
const scene5 = document.getElementById('scene-5');
const scene6 = document.getElementById('scene-6');
const replayBtn = document.getElementById('replay-scene-1');

// Scene 2 Elements
const dotsContainer = document.getElementById('passcode-dots');
const dots = dotsContainer.querySelectorAll('.dot');
const errorText = document.getElementById('passcode-error');
const numButtons = document.querySelectorAll('.key-btn[data-num]');
const deleteBtn = document.getElementById('key-delete');

// Scene 3 Elements
const blowBtn = document.getElementById('blow-btn');
const candleFlame = document.getElementById('candle-flame');
const candleSmoke = document.getElementById('candle-smoke');
const cakeWishMsg = document.getElementById('cake-wish-msg');
const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');

// Scene 4 Elements
const LETTER_MESSAGE =
  "happy birthday, my dearest flower. may life always be gentle with you, may the universe find countless ways to bring beautiful things into your life, and may your days be filled with more happiness than your heart could ever hold. i hope you never run out of reasons to smile, dream, and keep going.\n \n" +
  "bloom, my beloved flower. grow beautifully, wherever life takes you. may the world always have something wonderful waiting for you. may happiness always find its way back to you ♡ \n \n";
const LETTER_CLOSING = "I love you ♡\n \n\n " + " ";

const envelope = document.getElementById('envelope');
const envelopeHint = document.getElementById('envelope-hint');
const typewriterText = document.getElementById('typewriter-text');
const letterClosing = document.getElementById('letter-closing');
const toScene5Btn = document.getElementById('to-scene-5-btn');

// Scene 5 Elements
const memoriesFrame = document.querySelector('.memories-frame');
const polaroidStack = document.getElementById('polaroid-stack');
const polaroidDots = document.getElementById('polaroid-dots');
const polaroidPrev = document.getElementById('polaroid-prev');
const polaroidNext = document.getElementById('polaroid-next');
const toScene6Btn = document.getElementById('to-scene-6-btn');

// Scene 6 Elements
const bouquetFrame = document.getElementById('bouquet-frame');

// Music Elements
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');

// ===== DATA FOTO POLAROID (Ganti sesuai fotomu) =====
const MEMORIES_DATA = [
  {
    img: 'assets/image/1.JPEG',
    desc: 'yey jacob’s birthday :p',
  },
  {
    img: 'assets/image/2.PNG',
    desc: 'art birthdayy?!?!',
  },
  {
    img: 'assets/image/3.PNG',
    desc: 'handmade flowers 🥀🥀',
  }
];

let letterOpened = false;
let typingTimer = null;
let currentInput = '';
let isChecking = false;
let confettiParticles = [];
let confettiFrameId = null;
let currentPhotoIndex = 0;

// ===== SCENE 1: Kado & Musik =====
giftBtn.addEventListener('click', () => {
  if (giftBtn.classList.contains('opening')) return;
  giftBtn.classList.add('opening');

  // Putar lagu otomatis setelah kado diklik
  bgMusic.volume = 0.55; // Volume lembut (0.0 - 1.0)
  bgMusic
    .play()
    .then(() => {
      musicToggle.classList.remove('hidden');
      musicToggle.classList.add('playing');
      musicIcon.textContent = '♫';
    })
    .catch(() => {
      // Jika file belum ada / gagal diputar, tetap munculkan tombol
      musicToggle.classList.remove('hidden');
      musicIcon.textContent = '♪';
    });

  setTimeout(() => {
    scene1.classList.remove('active');
    scene2.classList.add('active');
  }, 550);
});

// Kontrol Play / Pause dari tombol pojok kanan atas
musicToggle.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.classList.add('playing');
    musicIcon.textContent = '♫';
  } else {
    bgMusic.pause();
    musicToggle.classList.remove('playing');
    musicIcon.textContent = '🔇';
  }
});

// ===== SCENE 2: Passcode Auto-Check =====
function updateDots() {
  dots.forEach((dot, index) => {
    dot.classList.toggle('filled', index < currentInput.length);
  });
}

function checkPasscode() {
  isChecking = true;

  if (currentInput === CORRECT_PASSCODE) {
    errorText.textContent = '';
    setTimeout(() => {
      scene2.classList.remove('active');
      scene3.classList.add('active');
      isChecking = false;
    }, 350);
  } else {
    errorText.textContent = 'Passcode salah, coba lagi!';
    dotsContainer.classList.remove('shake');
    void dotsContainer.offsetWidth;
    dotsContainer.classList.add('shake');

    setTimeout(() => {
      currentInput = '';
      updateDots();
      isChecking = false;
    }, 600);
  }
}

numButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (isChecking || currentInput.length >= 4) return;

    currentInput += btn.dataset.num;
    errorText.textContent = '';
    updateDots();

    if (currentInput.length === 4) {
      setTimeout(checkPasscode, 250);
    }
  });
});

deleteBtn.addEventListener('click', () => {
  if (isChecking || currentInput.length === 0) return;
  currentInput = currentInput.slice(0, -1);
  errorText.textContent = '';
  updateDots();
});

// ===== SCENE 3: Blow Candle & Confetti =====
function resizeConfettiCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfettiCanvas);

function launchConfetti() {
  resizeConfettiCanvas();
  const colors = ['#9cb2c9', '#d8e3ee', '#e6d3a7', '#f6f2eb', '#7c94ad', '#f0c9d0'];
  confettiParticles = [];

  for (let i = 0; i < 110; i++) {
    confettiParticles.push({
      x: confettiCanvas.width * 0.5 + (Math.random() - 0.5) * 200,
      y: confettiCanvas.height * 0.48,
      vx: (Math.random() - 0.5) * 10,
      vy: Math.random() * -11 - 4,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      gravity: 0.22
    });
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotSpeed;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });

    confettiParticles = confettiParticles.filter((p) => p.y < confettiCanvas.height + 30);

    if (confettiParticles.length > 0) {
      confettiFrameId = requestAnimationFrame(animateConfetti);
    }
  }

  if (confettiFrameId) cancelAnimationFrame(confettiFrameId);
  animateConfetti();
}

blowBtn.addEventListener('click', () => {
  if (blowBtn.disabled) return;
  blowBtn.disabled = true;

  candleFlame.classList.add('blown-out');
  candleSmoke.classList.add('show');
  cakeWishMsg.textContent = 'May all your wishes come true...';

  launchConfetti();

  setTimeout(() => {
    scene3.classList.remove('active');
    scene4.classList.add('active');
  }, 2800);
});

// ===== SCENE 4: Amplop & Typewriter =====
function startTypewriter() {
  typewriterText.textContent = '';
  typewriterText.classList.remove('done');
  letterClosing.textContent = '';

  const letterSheet = document.getElementById('letter-sheet');

function startTypewriter() {
  typewriterText.textContent = '';
  typewriterText.classList.remove('done');
  letterClosing.textContent = '';
  if (letterSheet) letterSheet.scrollTop = 0;

  let idx = 0;
  clearInterval(typingTimer);

  typingTimer = setInterval(() => {
    if (idx < LETTER_MESSAGE.length) {
      typewriterText.textContent += LETTER_MESSAGE.charAt(idx);
      idx++;
      if (letterSheet) {
        letterSheet.scrollTop = letterSheet.scrollHeight;
      }
    } else {
      clearInterval(typingTimer);
      typewriterText.classList.add('done');
      letterClosing.textContent = LETTER_CLOSING;
      if (letterSheet) {
        letterSheet.scrollTop = letterSheet.scrollHeight;
      }

      // Munculkan tombol Next setelah selesai mengetik
      toScene5Btn.classList.remove('hidden');
    }
  }, 38);
}

  let idx = 0;
  clearInterval(typingTimer);

  typingTimer = setInterval(() => {
    if (idx < LETTER_MESSAGE.length) {
      typewriterText.textContent += LETTER_MESSAGE.charAt(idx);
      idx++;
    } else {
      clearInterval(typingTimer);
      typewriterText.classList.add('done');
      letterClosing.textContent = LETTER_CLOSING;

      // Munculkan tombol Next setelah selesai mengetik
      toScene5Btn.classList.remove('hidden');
    }
  }, 38);
}

envelope.addEventListener('click', () => {
  if (letterOpened) return;
  letterOpened = true;

  envelope.classList.add('open');
  envelopeHint.classList.add('hide');

  // Tunggu tutup terbuka & kertas naik ke atas, lalu mulai mengetik
  setTimeout(startTypewriter, 1450);
});

// Tombol Next ke Scene 5
toScene5Btn.addEventListener('click', openScene5);

// ===== SCENE 5: Polaroid Stack =====
function renderPolaroids() {
  polaroidStack.innerHTML = '';
  polaroidDots.innerHTML = '';

  MEMORIES_DATA.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'polaroid-card';
    card.innerHTML = `
      <div class="polaroid-photo">
        <img src="${item.img}" alt="${item.desc}" />
      </div>
      <div class="polaroid-caption">
        <p class="polaroid-desc">${item.desc}</p>
      </div>
    `;
    polaroidStack.appendChild(card);

    const dot = document.createElement('span');
    dot.className = 'polaroid-dot';
    polaroidDots.appendChild(dot);
  });

  updatePolaroidPositions();
}

function updatePolaroidPositions() {
  const cards = polaroidStack.querySelectorAll('.polaroid-card');
  const dots = polaroidDots.querySelectorAll('.polaroid-dot');
  const total = MEMORIES_DATA.length;

  cards.forEach((card, i) => {
    const offset = (i - currentPhotoIndex + total) % total;
    if (offset === 0) card.dataset.pos = '0';
    else if (offset === 1) card.dataset.pos = '1';
    else if (offset === 2) card.dataset.pos = '2';
    else card.dataset.pos = 'hidden';
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentPhotoIndex);
  });
}

polaroidNext.addEventListener('click', () => {
  currentPhotoIndex = (currentPhotoIndex + 1) % MEMORIES_DATA.length;
  updatePolaroidPositions();
});

polaroidPrev.addEventListener('click', () => {
  currentPhotoIndex = (currentPhotoIndex - 1 + MEMORIES_DATA.length) % MEMORIES_DATA.length;
  updatePolaroidPositions();
});

function openScene5() {
  memoriesFrame.classList.remove('revealed');
  currentPhotoIndex = 0;
  renderPolaroids();

  scene4.classList.remove('active');
  scene5.classList.add('active');

  // Tahan judul besar di tengah selama 1.1 detik, lalu kecilkan ke atas & munculkan polaroid
  setTimeout(() => {
    memoriesFrame.classList.add('revealed');
  }, 1100);
}

// Tombol Next ke Scene 6 (Flower Art)
toScene6Btn.addEventListener('click', () => {
  bouquetFrame.classList.remove('blooming');
  scene5.classList.remove('active');
  scene6.classList.add('active');

  // Picu animasi bunga mekar satu per satu
  requestAnimationFrame(() => {
    setTimeout(() => {
      bouquetFrame.classList.add('blooming');
    }, 150);
  });
});

// ===== RESET =====
replayBtn.addEventListener('click', () => {
  scene6.classList.remove('active');
  bouquetFrame.classList.remove('blooming');
  scene5.classList.remove('active');
  scene4.classList.remove('active');
  scene3.classList.remove('active');
  scene2.classList.remove('active');

  giftBtn.classList.remove('opening');
  currentInput = '';
  isChecking = false;
  errorText.textContent = '';
  updateDots();

  candleFlame.classList.remove('blown-out');
  candleSmoke.classList.remove('show');
  blowBtn.disabled = false;
  cakeWishMsg.textContent = '';
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  clearInterval(typingTimer);
  letterOpened = false;
  envelope.classList.remove('open');
  envelopeHint.classList.remove('hide');
  typewriterText.textContent = '';
  typewriterText.classList.remove('done');
  letterClosing.textContent = '';
  toScene5Btn.classList.add('hidden');

  memoriesFrame.classList.remove('revealed');
  currentPhotoIndex = 0;

  // Reset lagu
  bgMusic.pause();
  bgMusic.currentTime = 0;
  musicToggle.classList.add('hidden');
  musicToggle.classList.remove('playing');
  musicIcon.textContent = '♫';

  scene1.classList.add('active');
});