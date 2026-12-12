(() => {
  const STORAGE_KEY = "cyber_drift_3d_overdrive_v3";

  const I18N = {
    uz: {
      modeLabel: "REJIM",
      scoreLabel: "OCHKO",
      coinsLabel: "TANGA",
      bestLabel: "REKORD",
      timeLabel: "VAQT",
      surviveLabel: "OMON QOLISH",
      radarLabel: "RADAR",
      nitroLabel: "NITRO",
      shieldLabel: "QALQON",
      badgeText: "3D NEON ARCADE • V3",
      subtitleText: "Politsiya ta’qibi, turbo rampalar, tyuning va kunlik missiyalar bilan ultra-tezlikdagi 3D poyga.",
      selectMode: "O‘YIN REJIMINI TANLANG",
      modeEndless: "Erkin Poyga",
      modeEndlessDesc: "Cheksiz yo‘l, rekord va tangalar",
      modeTime: "Vaqtga Qarshi",
      modeTimeDesc: "Checkpointlardan o‘tib vaqt qo‘shing",
      modePolice: "Politsiya Ta’qibi",
      modePoliceDesc: "EMP zarbalaridan qochib omon qoling",
      tabGarage: "GARAJ & TYUNING",
      tabQuests: "KUNLIK VAZIFALAR",
      tabControls: "BOSHQARUV",
      paintThemes: "NEON RANG VA YORITGICH",
      startGame: "POYGANI BOSHLASH",
      pausedTitle: "O‘YIN TO‘XTATILDI",
      pausedDesc: "Davom etish yoki bosh menyuga qaytishni tanlang.",
      resumeBtn: "DAVOM ETISH",
      restartBtn: "QAYTA BOSHLASH",
      menuBtn: "MENYU",
      gameOverTitle: "POYGA YAKUNLANDI",
      coinsEarned: "YIG‘ILGAN TANGA",
      retryBtn: "QAYTA URINISH",
      maxLv: "MAKSIMAL",
      buyPrefix: "OCHISH •",
      upgradePrefix: "KUCHAYTIRISH •",
      selectBtn: "TANLANGAN",
      equipBtn: "TANLASH",
      claimBtn: "OLISH",
      claimedBtn: "OLINDI",
      buffMagnet: "MAGNIT",
      buffDouble: "2X OCHKO",
      empAlert: "DIQQAT! POLITSIA EMP ZARBA BERMOQDA",
      reasonCrash: "TO‘QNASHUV",
      reasonTime: "VAQT TUGADI",
      reasonEmp: "EMP ZARBA",
      tuning: {
        speed: "Dvigatel Tezligi",
        nitro: "Nitro Quvvati",
        drift: "Drift Boshqaruvi"
      },
      themes: [
        { id: "cyan", name: "Cyber Cyan", color: "#00f0ff" },
        { id: "pink", name: "Neon Rose", color: "#ff2a85" },
        { id: "gold", name: "Solar Gold", color: "#ffd166" },
        { id: "lime", name: "Acid Lime", color: "#38ef7d" },
        { id: "violet", name: "Hyper Violet", color: "#9b5de5" }
      ],
      quests: [
        { id: "q_coins", title: "120 ta Cyber tanga yig‘ing", target: 120, reward: 150 },
        { id: "q_drift", title: "3,500 drift ochkosi to‘plang", target: 3500, reward: 200 },
        { id: "q_jumps", title: "Turbo rampadan 5 marta sakrang", target: 5, reward: 180 }
      ],
      controls: [
        { key: "A / D  yoki  ◀ / ▶", desc: "Mashinani chapga va o‘ngga burish" },
        { key: "SPACE", desc: "Drift rejimi va qo‘l tormozi (x2–x5)" },
        { key: "SHIFT", desc: "Nitro tezlanishni yoqish" },
        { key: "P / ESC", desc: "O‘yinni vaqtincha to‘xtatish" }
      ]
    },
    en: {
      modeLabel: "MODE",
      scoreLabel: "SCORE",
      coinsLabel: "COINS",
      bestLabel: "BEST",
      timeLabel: "TIME",
      surviveLabel: "SURVIVAL",
      radarLabel: "RADAR",
      nitroLabel: "NITRO",
      shieldLabel: "SHIELD",
      badgeText: "3D NEON ARCADE • V3",
      subtitleText: "High-speed 3D arcade racing with police pursuit, turbo ramps, tuning, and daily quests.",
      selectMode: "SELECT GAME MODE",
      modeEndless: "Endless Run",
      modeEndlessDesc: "Infinite highway, high scores & coins",
      modeTime: "Time Attack",
      modeTimeDesc: "Pass neon checkpoints to gain time",
      modePolice: "Police Chase",
      modePoliceDesc: "Evade interceptors & EMP shockwaves",
      tabGarage: "GARAGE & TUNING",
      tabQuests: "DAILY QUESTS",
      tabControls: "CONTROLS",
      paintThemes: "NEON PAINT & UNDERGLOW",
      startGame: "START RACE",
      pausedTitle: "GAME PAUSED",
      pausedDesc: "Choose whether to resume or return to the menu.",
      resumeBtn: "RESUME",
      restartBtn: "RESTART",
      menuBtn: "MAIN MENU",
      gameOverTitle: "RACE OVER",
      coinsEarned: "COINS EARNED",
      retryBtn: "TRY AGAIN",
      maxLv: "MAXED",
      buyPrefix: "UNLOCK •",
      upgradePrefix: "UPGRADE •",
      selectBtn: "EQUIPPED",
      equipBtn: "EQUIP",
      claimBtn: "CLAIM",
      claimedBtn: "CLAIMED",
      buffMagnet: "MAGNET",
      buffDouble: "2X SCORE",
      empAlert: "WARNING! POLICE EMP PULSE INCOMING",
      reasonCrash: "WRECKED",
      reasonTime: "TIME EXPIRED",
      reasonEmp: "EMP DISABLED",
      tuning: {
        speed: "Engine Top Speed",
        nitro: "Nitro Capacity",
        drift: "Drift Handling"
      },
      themes: [
        { id: "cyan", name: "Cyber Cyan", color: "#00f0ff" },
        { id: "pink", name: "Neon Rose", color: "#ff2a85" },
        { id: "gold", name: "Solar Gold", color: "#ffd166" },
        { id: "lime", name: "Acid Lime", color: "#38ef7d" },
        { id: "violet", name: "Hyper Violet", color: "#9b5de5" }
      ],
      quests: [
        { id: "q_coins", title: "Collect 120 Cyber coins", target: 120, reward: 150 },
        { id: "q_drift", title: "Score 3,500 drift points", target: 3500, reward: 200 },
        { id: "q_jumps", title: "Hit 5 turbo jump ramps", target: 5, reward: 180 }
      ],
      controls: [
        { key: "A / D  or  ◀ / ▶", desc: "Steer left and right across lanes" },
        { key: "SPACE", desc: "Drift & handbrake for combo multipliers" },
        { key: "SHIFT", desc: "Activate Nitro boost" },
        { key: "P / ESC", desc: "Pause or resume the race" }
      ]
    },
    ru: {
      modeLabel: "РЕЖИМ",
      scoreLabel: "СЧЁТ",
      coinsLabel: "МОНЕТЫ",
      bestLabel: "РЕКОРД",
      timeLabel: "ВРЕМЯ",
      surviveLabel: "ВЫЖИВАНИЕ",
      radarLabel: "РАДАР",
      nitroLabel: "НИТРО",
      shieldLabel: "ЩИТ",
      badgeText: "3D NEON ARCADE • V3",
      subtitleText: "Сверхскоростные 3D-гонки с погоней полиции, трамплинами, тюнингом и заданиями.",
      selectMode: "ВЫБЕРИТЕ РЕЖИМ",
      modeEndless: "Бесконечный",
      modeEndlessDesc: "Бесконечная трасса, рекорд и монеты",
      modeTime: "На Время",
      modeTimeDesc: "Проходите чекпоинты для добавления времени",
      modePolice: "Погоня Полиции",
      modePoliceDesc: "Уходите от перехватчиков и EMP-импульсов",
      tabGarage: "ГАРАЖ И ТЮНИНГ",
      tabQuests: "ЗАДАНИЯ",
      tabControls: "УПРАВЛЕНИЕ",
      paintThemes: "НЕОНОВЫЙ ЦВЕТ И ПОДСВЕТКА",
      startGame: "НАЧАТЬ ГОНКУ",
      pausedTitle: "ПАУЗА",
      pausedDesc: "Продолжите заезд или вернитесь в главное меню.",
      resumeBtn: "ПРОДОЛЖИТЬ",
      restartBtn: "ЗАНОВО",
      menuBtn: "МЕНЮ",
      gameOverTitle: "ГОНКА ОКОНЧЕНА",
      coinsEarned: "СОБРАНО МОНЕТ",
      retryBtn: "ЕЩЁ РАЗ",
      maxLv: "МАКС.",
      buyPrefix: "ОТКРЫТЬ •",
      upgradePrefix: "УЛУЧШИТЬ •",
      selectBtn: "ВЫБРАНО",
      equipBtn: "ВЫБРАТЬ",
      claimBtn: "ЗАБРАТЬ",
      claimedBtn: "ПОЛУЧЕНО",
      buffMagnet: "МАГНИТ",
      buffDouble: "2X ОЧКИ",
      empAlert: "ВНИМАНИЕ! ЭМИ-ИМПУЛЬС ПОЛИЦИИ",
      reasonCrash: "СТОЛКНОВЕНИЕ",
      reasonTime: "ВРЕМЯ ВЫШЛО",
      reasonEmp: "ЭМИ-УДАР",
      tuning: {
        speed: "Макс. Скорость",
        nitro: "Запас Нитро",
        drift: "Управляемость Дрифта"
      },
      themes: [
        { id: "cyan", name: "Cyber Cyan", color: "#00f0ff" },
        { id: "pink", name: "Neon Rose", color: "#ff2a85" },
        { id: "gold", name: "Solar Gold", color: "#ffd166" },
        { id: "lime", name: "Acid Lime", color: "#38ef7d" },
        { id: "violet", name: "Hyper Violet", color: "#9b5de5" }
      ],
      quests: [
        { id: "q_coins", title: "Соберите 120 Cyber-монет", target: 120, reward: 150 },
        { id: "q_drift", title: "Наберите 3,500 очков дрифта", target: 3500, reward: 200 },
        { id: "q_jumps", title: "Прыгните на 5 турбо-трамплинах", target: 5, reward: 180 }
      ],
      controls: [
        { key: "A / D  или  ◀ / ▶", desc: "Поворот влево и вправо по полосам" },
        { key: "SPACE", desc: "Дрифт и ручник для множителя очков" },
        { key: "SHIFT", desc: "Активация ускорения Нитро" },
        { key: "P / ESC", desc: "Поставить игру на паузу" }
      ]
    }
  };

  const THEME_COSTS = {
    cyan: 0,
    pink: 250,
    gold: 450,
    lime: 700,
    violet: 1000
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          lang: parsed.lang || "uz",
          mode: parsed.mode || "endless",
          coins: Number(parsed.coins) || 0,
          bestScores: Object.assign({ endless: 0, time: 0, police: 0 }, parsed.bestScores || {}),
          upgrades: Object.assign({ speed: 1, nitro: 1, drift: 1 }, parsed.upgrades || {}),
          unlockedThemes: Array.isArray(parsed.unlockedThemes) && parsed.unlockedThemes.length ? parsed.unlockedThemes : ["cyan"],
          selectedTheme: parsed.selectedTheme || "cyan",
          questProgress: Object.assign({ q_coins: 0, q_drift: 0, q_jumps: 0 }, parsed.questProgress || {}),
          questClaimed: Object.assign({ q_coins: false, q_drift: false, q_jumps: false }, parsed.questClaimed || {}),
          soundEnabled: parsed.soundEnabled !== false
        };
      }
    } catch (_) {}
    return {
      lang: "uz",
      mode: "endless",
      coins: 0,
      bestScores: { endless: 0, time: 0, police: 0 },
      upgrades: { speed: 1, nitro: 1, drift: 1 },
      unlockedThemes: ["cyan"],
      selectedTheme: "cyan",
      questProgress: { q_coins: 0, q_drift: 0, q_jumps: 0 },
      questClaimed: { q_coins: false, q_drift: false, q_jumps: false },
      soundEnabled: true
    };
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // Web Audio Synthesizer
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.engineOsc = null;
      this.engineGain = null;
    }

    ensureContext() {
      if (!state.soundEnabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.engineOsc = this.ctx.createOscillator();
          this.engineGain = this.ctx.createGain();
          this.engineOsc.type = "sawtooth";
          this.engineOsc.frequency.value = 55;
          this.engineGain.gain.value = 0.0001;
          this.engineOsc.connect(this.engineGain);
          this.engineGain.connect(this.ctx.destination);
          this.engineOsc.start();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    updateEngine(speedNorm, isActive, isNitro) {
      if (!this.ctx || !this.engineOsc || !this.engineGain) return;
      if (!state.soundEnabled || !isActive) {
        this.engineGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
        return;
      }
      const targetFreq = 52 + speedNorm * (isNitro ? 145 : 95);
      const targetVol = isNitro ? 0.055 : 0.025 + speedNorm * 0.02;
      this.engineOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.06);
      this.engineGain.gain.setTargetAtTime(targetVol, this.ctx.currentTime, 0.08);
    }

    playTone(freq, endFreq, duration, type = "sine", vol = 0.08) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    coin() { this.playTone(920, 1480, 0.12, "triangle", 0.09); }
    pickup() { this.playTone(540, 1080, 0.22, "sine", 0.1); }
    ramp() { this.playTone(220, 760, 0.28, "sawtooth", 0.08); }
    checkpoint() { this.playTone(660, 1320, 0.25, "triangle", 0.1); }
    crash() { this.playTone(150, 38, 0.42, "sawtooth", 0.16); }
  }

  const sfx = new SoundEngine();

  // DOM References
  const el = {
    container: document.getElementById("game-container"),
    hud: document.getElementById("hud"),
    menuOverlay: document.getElementById("menu-overlay"),
    pauseOverlay: document.getElementById("pause-overlay"),
    gameoverOverlay: document.getElementById("gameover-overlay"),
    hudMode: document.getElementById("hud-mode"),
    hudScore: document.getElementById("hud-score"),
    hudCoins: document.getElementById("hud-coins"),
    hudExtraLabel: document.getElementById("hud-extra-label"),
    hudExtraValue: document.getElementById("hud-extra-value"),
    speedValue: document.getElementById("speed-value"),
    nitroBar: document.getElementById("nitro-bar"),
    shieldBar: document.getElementById("shield-bar"),
    activeBuffs: document.getElementById("active-buffs"),
    driftBanner: document.getElementById("drift-banner"),
    driftTitle: document.getElementById("drift-title"),
    driftPts: document.getElementById("drift-pts"),
    alertBanner: document.getElementById("alert-banner"),
    radarCanvas: document.getElementById("radar-canvas"),
    menuCoins: document.getElementById("menu-coins"),
    tuningList: document.getElementById("tuning-list"),
    themeList: document.getElementById("theme-list"),
    questsList: document.getElementById("quests-list"),
    controlsList: document.getElementById("controls-list"),
    finalScore: document.getElementById("final-score"),
    finalCoins: document.getElementById("final-coins"),
    finalBest: document.getElementById("final-best"),
    gameoverReason: document.getElementById("gameover-reason"),
    btnSound: document.getElementById("btn-sound")
  };

  const radarCtx = el.radarCanvas.getContext("2d");

  // Three.js Scene Setup
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x060814);
  scene.fog = new THREE.FogExp2(0x060814, 0.0085);

  const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 260);
  camera.position.set(0, 5.2, 10.5);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  el.container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0x8ea4ff, 0.95);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
  dirLight.position.set(18, 32, 20);
  scene.add(dirLight);

  const rimLight = new THREE.PointLight(0x00f0ff, 2.2, 45);
  rimLight.position.set(0, 5, 0);
  scene.add(rimLight);

  // Procedural Road & Building Textures
  function createRoadTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#111629";
    ctx.fillRect(0, 0, 512, 512);

    // Side neon edges
    ctx.fillStyle = "#00f0ff";
    ctx.fillRect(16, 0, 8, 512);
    ctx.fillRect(488, 0, 8, 512);

    // 3-lane dashed lines
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    const laneXs = [170, 340];
    laneXs.forEach((lx) => {
      for (let y = 0; y < 512; y += 64) {
        ctx.fillRect(lx - 3, y + 10, 6, 34);
      }
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 18);
    tex.anisotropy = 8;
    return tex;
  }

  function createBuildingTexture(accentHex) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0b0f1f";
    ctx.fillRect(0, 0, 256, 512);

    for (let y = 18; y < 490; y += 26) {
      for (let x = 18; x < 236; x += 28) {
        const lit = Math.random() > 0.35;
        ctx.fillStyle = lit ? (Math.random() > 0.8 ? accentHex : "#7be7ff") : "#161d36";
        ctx.fillRect(x, y, 16, 14);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const roadTex = createRoadTexture();
  const roadGeo = new THREE.PlaneGeometry(16, 260);
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.45, metalness: 0.2 });
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.z = -90;
  scene.add(roadMesh);

  // Sidewalk & City Buildings
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x070a15, roughness: 0.9 });
  const leftGround = new THREE.Mesh(new THREE.PlaneGeometry(70, 260), groundMat);
  leftGround.rotation.x = -Math.PI / 2;
  leftGround.position.set(-43, -0.05, -90);
  scene.add(leftGround);

  const rightGround = new THREE.Mesh(new THREE.PlaneGeometry(70, 260), groundMat);
  rightGround.rotation.x = -Math.PI / 2;
  rightGround.position.set(43, -0.05, -90);
  scene.add(rightGround);

  const buildings = [];
  const buildingTexA = createBuildingTexture("#00f0ff");
  const buildingTexB = createBuildingTexture("#ff2a85");

  for (let i = 0; i < 36; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const h = 16 + Math.random() * 34;
    const w = 9 + Math.random() * 6;
    const d = 9 + Math.random() * 6;
    const mat = new THREE.MeshStandardMaterial({
      map: i % 3 === 0 ? buildingTexB : buildingTexA,
      emissive: new THREE.Color(0x091326),
      emissiveIntensity: 0.55,
      roughness: 0.35
    });
    const bMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    bMesh.position.set(side * (14 + Math.random() * 18), h / 2 - 0.1, -i * 7.5 + 15);
    scene.add(bMesh);
    buildings.push(bMesh);
  }

  // Player Car Assembly
  const playerGroup = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x00f0ff, metalness: 0.7, roughness: 0.22 });
  const cabinMat = new THREE.MeshStandardMaterial({ color: 0x0b1020, metalness: 0.85, roughness: 0.1 });
  const neonMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.65, 4.2), bodyMat);
  chassis.position.y = 0.65;
  playerGroup.add(chassis);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.52, 2.0), cabinMat);
  cabin.position.set(0, 1.18, -0.2);
  playerGroup.add(cabin);

  const underglow = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.08, 4.3), neonMat);
  underglow.position.y = 0.26;
  playerGroup.add(underglow);

  const shieldSphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.7, 20, 16),
    new THREE.MeshBasicMaterial({ color: 0x22e584, transparent: true, opacity: 0.0, wireframe: true })
  );
  shieldSphere.position.y = 0.9;
  playerGroup.add(shieldSphere);

  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.34, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x161924, roughness: 0.7 });
  const wheelOffsets = [
    [-1.08, 0.42, 1.35],
    [1.08, 0.42, 1.35],
    [-1.08, 0.42, -1.35],
    [1.08, 0.42, -1.35]
  ];
  wheelOffsets.forEach(([wx, wy, wz]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(wx, wy, wz);
    playerGroup.add(w);
    wheels.push(w);
  });

  scene.add(playerGroup);

  function applyCarTheme(themeId) {
    const theme = I18N.en.themes.find((t) => t.id === themeId) || I18N.en.themes[0];
    const col = new THREE.Color(theme.color);
    bodyMat.color.copy(col);
    neonMat.color.copy(col);
    rimLight.color.copy(col);
  }

  applyCarTheme(state.selectedTheme);

  // Dynamic Entities Pools
  const trafficCars = [];
  const policeCars = [];
  const empRings = [];
  const coins = [];
  const powerups = [];
  const ramps = [];
  const checkpoints = [];

  function createTrafficMesh(isPolice = false) {
    const g = new THREE.Group();
    const baseColor = isPolice ? 0x12192e : [0xff2a85, 0xffbe0b, 0x3a86ff, 0x06d6a0][Math.floor(Math.random() * 4)];
    const bMat = new THREE.MeshStandardMaterial({ color: baseColor, metalness: 0.6, roughness: 0.3 });
    const cMat = new THREE.MeshStandardMaterial({ color: 0x090d18, metalness: 0.8, roughness: 0.15 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.7, 4.1), bMat);
    body.position.y = 0.65;
    g.add(body);

    const top = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.5, 1.9), cMat);
    top.position.set(0, 1.2, -0.15);
    g.add(top);

    if (isPolice) {
      const sirenRed = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.2, 0.3), new THREE.MeshBasicMaterial({ color: 0xff1e56 }));
      sirenRed.position.set(-0.32, 1.52, -0.1);
      const sirenBlue = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.2, 0.3), new THREE.MeshBasicMaterial({ color: 0x00bbf9 }));
      sirenBlue.position.set(0.32, 1.52, -0.1);
      g.add(sirenRed, sirenBlue);
      g.userData.sirens = [sirenRed, sirenBlue];
    }

    scene.add(g);
    return g;
  }

  function createCoinMesh() {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xaa7700, emissiveIntensity: 0.45, metalness: 0.85, roughness: 0.2 })
    );
    m.rotation.z = Math.PI / 2;
    scene.add(m);
    return m;
  }

  function createPowerupMesh(type) {
    const colorMap = { shield: 0x22e584, magnet: 0x00f0ff, double: 0xff2a85 };
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 0),
      new THREE.MeshStandardMaterial({ color: colorMap[type] || 0x00f0ff, emissive: colorMap[type] || 0x00f0ff, emissiveIntensity: 0.5 })
    );
    scene.add(m);
    return m;
  }

  function createRampMesh() {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(5.2, 0);
    shape.lineTo(5.2, 1.45);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: 3.4, bevelEnabled: false });
    geo.rotateY(-Math.PI / 2);
    geo.translate(1.7, 0.02, 2.6);

    const m = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ color: 0xff2a85, emissive: 0x881042, emissiveIntensity: 0.5, roughness: 0.3 })
    );
    scene.add(m);
    return m;
  }

  function createCheckpointMesh() {
    const group = new THREE.Group();
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(5.6, 0.16, 10, 32, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0x22e584 })
    );
    arch.position.y = 0.2;
    group.add(arch);
    scene.add(group);
    return group;
  }

  // Runtime Game State
  let gameState = "menu"; // menu | playing | paused | gameover
  let isPausedByOverlay = false;
  let score = 0;
  let runCoins = 0;
  let driftScoreAccum = 0;
  let jumpsAccum = 0;
  let elapsedTime = 0;
  let timeLeft = 35;
  let checkpointTimer = 0;

  let carX = 0;
  let carY = 0;
  let carVx = 0;
  let carVy = 0;
  let speed = 28;
  let nitro = 100;
  let shield = 100;
  let isAirborne = false;

  let driftPoints = 0;
  let driftCombo = 1;
  let driftCooldown = 0;

  let magnetTimer = 0;
  let doubleTimer = 0;
  let policeSpawnTimer = 0;
  let empPulseTimer = 0;

  // Input Handling
  const keys = { left: false, right: false, drift: false, nitro: false };

  window.addEventListener("keydown", (e) => {
    if (["ArrowLeft", "KeyA"].includes(e.code)) keys.left = true;
    if (["ArrowRight", "KeyD"].includes(e.code)) keys.right = true;
    if (e.code === "Space") {
      keys.drift = true;
      if (gameState === "playing") e.preventDefault();
    }
    if (["ShiftLeft", "ShiftRight"].includes(e.code)) keys.nitro = true;
    if (["Escape", "KeyP"].includes(e.code)) {
      if (gameState === "playing") setPaused(true);
      else if (gameState === "paused") setPaused(false);
    }
  });

  window.addEventListener("keyup", (e) => {
    if (["ArrowLeft", "KeyA"].includes(e.code)) keys.left = false;
    if (["ArrowRight", "KeyD"].includes(e.code)) keys.right = false;
    if (e.code === "Space") keys.drift = false;
    if (["ShiftLeft", "ShiftRight"].includes(e.code)) keys.nitro = false;
  });

  function bindTouch(id, prop) {
    const node = document.getElementById(id);
    if (!node) return;
    const onDown = (e) => { e.preventDefault(); keys[prop] = true; };
    const onUp = (e) => { e.preventDefault(); keys[prop] = false; };
    node.addEventListener("pointerdown", onDown);
    node.addEventListener("pointerup", onUp);
    node.addEventListener("pointercancel", onUp);
    node.addEventListener("pointerleave", onUp);
  }

  bindTouch("touch-left", "left");
  bindTouch("touch-right", "right");
  bindTouch("touch-drift", "drift");
  bindTouch("touch-nitro", "nitro");

  // UI & Localization
  function t(key) {
    return I18N[state.lang][key] || I18N.en[key] || key;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const k = node.getAttribute("data-i18n");
      if (I18N[state.lang][k]) node.textContent = I18N[state.lang][k];
    });
    renderGarage();
    renderQuests();
    renderControls();
    updateHudStatic();
  }

  function renderGarage() {
    el.menuCoins.textContent = state.coins;
    const dict = I18N[state.lang];

    // Tuning upgrades (Lv 1 -> Lv 5)
    const keysArr = ["speed", "nitro", "drift"];
    el.tuningList.innerHTML = keysArr
      .map((k) => {
        const lv = state.upgrades[k] || 1;
        const isMax = lv >= 5;
        const cost = lv * 180;
        const pips = Array.from({ length: 5 }, (_, idx) => `<div class="lv-pip ${idx < lv ? "filled" : ""}"></div>`).join("");
        return `
          <div class="tuning-card">
            <div class="tuning-top">
              <span>${dict.tuning[k]}</span>
              <span class="cyan">LV ${lv}</span>
            </div>
            <div class="lv-pips">${pips}</div>
            <button class="upgrade-btn" data-upgrade="${k}" ${isMax || state.coins < cost ? "disabled" : ""}>
              ${isMax ? dict.maxLv : `${dict.upgradePrefix} 🪙 ${cost}`}
            </button>
          </div>
        `;
      })
      .join("");

    el.tuningList.querySelectorAll("[data-upgrade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-upgrade");
        const lv = state.upgrades[k] || 1;
        const cost = lv * 180;
        if (lv < 5 && state.coins >= cost) {
          state.coins -= cost;
          state.upgrades[k] = lv + 1;
          sfx.pickup();
          saveState();
          renderGarage();
        }
      });
    });

    // Neon paint themes
    el.themeList.innerHTML = dict.themes
      .map((th) => {
        const unlocked = state.unlockedThemes.includes(th.id);
        const selected = state.selectedTheme === th.id;
        const price = THEME_COSTS[th.id] || 0;
        const label = selected ? dict.selectBtn : unlocked ? dict.equipBtn : `🪙 ${price}`;
        return `
          <button class="theme-btn ${selected ? "selected" : ""}" data-theme="${th.id}">
            <span class="swatch" style="background:${th.color}"></span>
            <span>${th.name}</span>
            <span class="${selected ? "cyan" : "gold"}">${label}</span>
          </button>
        `;
      })
      .join("");

    el.themeList.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-theme");
        const price = THEME_COSTS[id] || 0;
        if (state.unlockedThemes.includes(id)) {
          state.selectedTheme = id;
          applyCarTheme(id);
          sfx.coin();
          saveState();
          renderGarage();
        } else if (state.coins >= price) {
          state.coins -= price;
          state.unlockedThemes.push(id);
          state.selectedTheme = id;
          applyCarTheme(id);
          sfx.pickup();
          saveState();
          renderGarage();
        }
      });
    });
  }

  function renderQuests() {
    const dict = I18N[state.lang];
    el.questsList.innerHTML = dict.quests
      .map((q) => {
        const prog = Math.min(q.target, state.questProgress[q.id] || 0);
        const claimed = Boolean(state.questClaimed[q.id]);
        const ready = prog >= q.target && !claimed;
        return `
          <div class="quest-card">
            <div class="quest-info">
              <strong>${q.title}</strong>
              <span>${prog} / ${q.target} • <strong class="gold">+${q.reward} 🪙</strong></span>
            </div>
            <button class="claim-btn" data-quest="${q.id}" ${ready ? "" : "disabled"}>
              ${claimed ? dict.claimedBtn : dict.claimBtn}
            </button>
          </div>
        `;
      })
      .join("");

    el.questsList.querySelectorAll("[data-quest]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-quest");
        const q = dict.quests.find((item) => item.id === qid);
        const prog = state.questProgress[qid] || 0;
        if (q && prog >= q.target && !state.questClaimed[qid]) {
          state.questClaimed[qid] = true;
          state.coins += q.reward;
          sfx.pickup();
          saveState();
          renderQuests();
          renderGarage();
        }
      });
    });
  }

  function renderControls() {
    const dict = I18N[state.lang];
    el.controlsList.innerHTML = dict.controls
      .map((c) => `<div class="control-card"><strong>${c.key}</strong><span>${c.desc}</span></div>`)
      .join("");
  }

  function updateHudStatic() {
    const modeMap = {
      endless: t("modeEndless").toUpperCase(),
      time: t("modeTime").toUpperCase(),
      police: t("modePolice").toUpperCase()
    };
    el.hudMode.textContent = modeMap[state.mode] || "ENDLESS";

    if (state.mode === "time") {
      el.hudExtraLabel.textContent = t("timeLabel");
      el.hudExtraValue.textContent = `${Math.max(0, timeLeft).toFixed(1)}s`;
    } else if (state.mode === "police") {
      el.hudExtraLabel.textContent = t("surviveLabel");
      el.hudExtraValue.textContent = `${elapsedTime.toFixed(1)}s`;
    } else {
      el.hudExtraLabel.textContent = t("bestLabel");
      el.hudExtraValue.textContent = Math.floor(Math.max(score, state.bestScores.endless || 0));
    }
  }

  // Clear World Entities
  function clearEntities() {
    [trafficCars, policeCars, coins, powerups, ramps, checkpoints].forEach((arr) => {
      while (arr.length) {
        const obj = arr.pop();
        scene.remove(obj.mesh || obj);
      }
    });
    while (empRings.length) {
      const ring = empRings.pop();
      scene.remove(ring.mesh);
    }
  }

  function startGame() {
    sfx.ensureContext();
    clearEntities();

    score = 0;
    runCoins = 0;
    driftScoreAccum = 0;
    jumpsAccum = 0;
    elapsedTime = 0;
    timeLeft = 35;
    checkpointTimer = 0;

    carX = 0;
    carY = 0;
    carVx = 0;
    carVy = 0;
    speed = 28 + (state.upgrades.speed - 1) * 3;
    nitro = 100;
    shield = 100;
    isAirborne = false;

    driftPoints = 0;
    driftCombo = 1;
    driftCooldown = 0;
    magnetTimer = 0;
    doubleTimer = 0;
    policeSpawnTimer = 1.2;
    empPulseTimer = 4.5;

    playerGroup.position.set(0, 0, 0);
    playerGroup.rotation.set(0, 0, 0);

    // Seed initial road items
    for (let i = 0; i < 6; i++) {
      spawnTraffic(-45 - i * 24);
      spawnCoin(-25 - i * 16);
    }
    spawnRamp(-75);
    if (state.mode === "time") {
      spawnCheckpoint(-90);
    }
    if (state.mode === "police") {
      spawnPolice(-28);
    }

    gameState = "playing";
    isPausedByOverlay = false;
    el.menuOverlay.classList.add("hidden");
    el.pauseOverlay.classList.add("hidden");
    el.gameoverOverlay.classList.add("hidden");
    el.hud.classList.remove("hidden");
    updateHudStatic();
  }

  function setPaused(paused) {
    if (gameState !== "playing" && gameState !== "paused") return;
    isPausedByOverlay = paused;
    gameState = paused ? "paused" : "playing";
    el.pauseOverlay.classList.toggle("hidden", !paused);
    if (paused) sfx.updateEngine(0, false, false);
  }

  function endGame(reasonKey) {
    if (gameState === "gameover") return;
    gameState = "gameover";
    sfx.crash();
    sfx.updateEngine(0, false, false);

    const finalPts = Math.floor(score);
    state.coins += runCoins;
    if (finalPts > (state.bestScores[state.mode] || 0)) {
      state.bestScores[state.mode] = finalPts;
    }
    saveState();

    el.gameoverReason.textContent = t(reasonKey);
    el.finalScore.textContent = finalPts;
    el.finalCoins.textContent = `+${runCoins}`;
    el.finalBest.textContent = state.bestScores[state.mode] || finalPts;
    el.hud.classList.add("hidden");
    el.gameoverOverlay.classList.remove("hidden");
  }

  // Spawners
  const LANES = [-4.2, 0, 4.2];

  function spawnTraffic(zPos = -130) {
    const lane = LANES[Math.floor(Math.random() * LANES.length)];
    const mesh = createTrafficMesh(false);
    mesh.position.set(lane, 0, zPos);
    trafficCars.push({
      mesh,
      laneX: lane,
      speed: 14 + Math.random() * 10
    });
  }

  function spawnPolice(zPos = -32) {
    if (policeCars.length >= 2) return;
    const lane = LANES[Math.floor(Math.random() * LANES.length)];
    const mesh = createTrafficMesh(true);
    mesh.position.set(lane, 0, zPos);
    policeCars.push({
      mesh,
      targetX: lane,
      phase: Math.random() * 6
    });
  }

  function spawnEmpRing(x, z) {
    const geo = new THREE.RingGeometry(0.6, 1.15, 28);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: 0xff2a85, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, 0.12, z);
    scene.add(mesh);
    empRings.push({ mesh, radius: 1, maxRadius: 8.5, hit: false });
  }

  function spawnCoin(zPos = -125) {
    const lane = LANES[Math.floor(Math.random() * LANES.length)];
    const mesh = createCoinMesh();
    mesh.position.set(lane, 0.95, zPos);
    coins.push({ mesh });
  }

  function spawnPowerup(zPos = -135) {
    const types = ["shield", "magnet", "double"];
    const type = types[Math.floor(Math.random() * types.length)];
    const lane = LANES[Math.floor(Math.random() * LANES.length)];
    const mesh = createPowerupMesh(type);
    mesh.position.set(lane, 1.1, zPos);
    powerups.push({ mesh, type });
  }

  function spawnRamp(zPos = -140) {
    const lane = LANES[Math.floor(Math.random() * LANES.length)];
    const mesh = createRampMesh();
    mesh.position.set(lane, 0, zPos);
    ramps.push({ mesh, triggered: false });
  }

  function spawnCheckpoint(zPos = -135) {
    const mesh = createCheckpointMesh();
    mesh.position.set(0, 0, zPos);
    checkpoints.push({ mesh, passed: false });
  }

  // Radar Render
  function updateRadar() {
    const w = el.radarCanvas.width;
    const h = el.radarCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const scale = 0.62;

    radarCtx.clearRect(0, 0, w, h);
    radarCtx.strokeStyle = "rgba(0, 240, 255, 0.18)";
    radarCtx.beginPath();
    radarCtx.arc(cx, cy, cx - 8, 0, Math.PI * 2);
    radarCtx.stroke();

    // Traffic blips
    trafficCars.forEach((tc) => {
      const rx = cx + tc.mesh.position.x * 4.2;
      const ry = cy + tc.mesh.position.z * scale;
      if (ry > 4 && ry < h - 4) {
        radarCtx.fillStyle = "#ffbe0b";
        radarCtx.fillRect(rx - 2.5, ry - 3.5, 5, 7);
      }
    });

    // Police blips
    policeCars.forEach((pc) => {
      const rx = cx + pc.mesh.position.x * 4.2;
      const ry = cy + pc.mesh.position.z * scale;
      radarCtx.fillStyle = "#ff2a85";
      radarCtx.beginPath();
      radarCtx.arc(rx, ry, 4, 0, Math.PI * 2);
      radarCtx.fill();
    });

    // Coin blips
    coins.forEach((c) => {
      const rx = cx + c.mesh.position.x * 4.2;
      const ry = cy + c.mesh.position.z * scale;
      if (ry > 4 && ry < h - 4) {
        radarCtx.fillStyle = "#ffd166";
        radarCtx.fillRect(rx - 1.5, ry - 1.5, 3, 3);
      }
    });

    // Player blip
    radarCtx.fillStyle = "#00f0ff";
    radarCtx.beginPath();
    radarCtx.moveTo(cx, cy - 5);
    radarCtx.lineTo(cx - 4.5, cy + 5);
    radarCtx.lineTo(cx + 4.5, cy + 5);
    radarCtx.closePath();
    radarCtx.fill();
  }

  // Main Simulation Loop
  let lastTime = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (gameState !== "playing") {
      // Gentle idle camera pan on menu/pause/gameover
      const tIdle = now * 0.0004;
      camera.position.x = Math.sin(tIdle) * 5.5;
      camera.position.y = 4.6;
      camera.position.z = 10.2;
      camera.lookAt(0, 1.1, -6);
      renderer.render(scene, camera);
      return;
    }

    elapsedTime += dt;

    // Timers & Mode Logic
    if (state.mode === "time") {
      timeLeft -= dt;
      checkpointTimer += dt;
      if (checkpointTimer > 7.5) {
        checkpointTimer = 0;
        spawnCheckpoint(-140);
      }
      if (timeLeft <= 0) {
        endGame("reasonTime");
        return;
      }
    }

    if (state.mode === "police") {
      policeSpawnTimer -= dt;
      if (policeSpawnTimer <= 0) {
        spawnPolice(-34);
        policeSpawnTimer = 6.5;
      }
      empPulseTimer -= dt;
      el.alertBanner.classList.toggle("hidden", empPulseTimer > 1.2);
      if (empPulseTimer <= 0) {
        empPulseTimer = 5.2;
        const pSource = policeCars[0] ? policeCars[0].mesh.position : { x: carX, z: -18 };
        spawnEmpRing(pSource.x, pSource.z);
        sfx.playTone(300, 90, 0.25, "sawtooth", 0.09);
      }
    } else {
      el.alertBanner.classList.add("hidden");
    }

    // Nitro & Speed Calculation
    const maxNitro = 100 + (state.upgrades.nitro - 1) * 20;
    const isNitroActive = keys.nitro && nitro > 2;
    if (isNitroActive) {
      nitro = Math.max(0, nitro - dt * 28);
    } else {
      nitro = Math.min(maxNitro, nitro + dt * 11);
    }

    const baseTopSpeed = 34 + (state.upgrades.speed - 1) * 4.2 + Math.min(18, elapsedTime * 0.35);
    const targetSpeed = isNitroActive ? baseTopSpeed * 1.42 : baseTopSpeed;
    speed += (targetSpeed - speed) * Math.min(1, dt * 5.5);

    // Steering & Drift Physics
    const steerInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const driftFactor = 1 + (state.upgrades.drift - 1) * 0.14;
    const steerAccel = (keys.drift ? 36 : 28) * driftFactor;
    const maxLateralSpeed = (keys.drift ? 15.5 : 12.2) * driftFactor;

    if (steerInput !== 0) {
      carVx += steerInput * steerAccel * dt;
    } else {
      carVx *= Math.pow(0.002, dt);
    }
    carVx = Math.max(-maxLateralSpeed, Math.min(maxLateralSpeed, carVx));
    carX += carVx * dt;

    // Road boundary clamp
    const roadLimit = 6.2;
    if (carX < -roadLimit) {
      carX = -roadLimit;
      carVx = Math.max(0, carVx);
    } else if (carX > roadLimit) {
      carX = roadLimit;
      carVx = Math.min(0, carVx);
    }

    // Jump / Air Physics
    if (isAirborne) {
      carVy -= 26 * dt;
      carY += carVy * dt;
      if (carY <= 0) {
        carY = 0;
        carVy = 0;
        isAirborne = false;
      }
    }

    playerGroup.position.set(carX, carY, 0);
    const yawTarget = -steerInput * (keys.drift ? 0.36 : 0.18) - carVx * 0.015;
    playerGroup.rotation.y += (yawTarget - playerGroup.rotation.y) * Math.min(1, dt * 12);
    playerGroup.rotation.z = -carVx * 0.022;
    playerGroup.rotation.x = isAirborne ? -0.14 : (isNitroActive ? -0.04 : 0);

    wheels.forEach((w) => {
      w.rotation.x -= speed * dt * 1.6;
    });

    // Drift Combo Scoring
    const isDrifting = !isAirborne && keys.drift && (Math.abs(steerInput) > 0 || Math.abs(carVx) > 2.5);
    if (isDrifting) {
      driftCooldown = 0.65;
      driftCombo = Math.min(5, 1 + Math.floor(driftPoints / 450));
      const gain = dt * 220 * driftCombo;
      driftPoints += gain;
      driftScoreAccum += gain;
      state.questProgress.q_drift = (state.questProgress.q_drift || 0) + gain;
      el.driftBanner.classList.remove("hidden");
      el.driftTitle.textContent = `DRIFT x${driftCombo}`;
      el.driftPts.textContent = `+${Math.floor(driftPoints)}`;
    } else if (driftCooldown > 0) {
      driftCooldown -= dt;
      if (driftCooldown <= 0 && driftPoints > 0) {
        const awarded = Math.floor(driftPoints);
        score += awarded;
        driftPoints = 0;
        driftCombo = 1;
        el.driftBanner.classList.add("hidden");
      }
    } else {
      el.driftBanner.classList.add("hidden");
    }

    // Buffs & Shield
    if (magnetTimer > 0) magnetTimer = Math.max(0, magnetTimer - dt);
    if (doubleTimer > 0) doubleTimer = Math.max(0, doubleTimer - dt);
    shield = Math.min(100, shield + dt * 2.2);
    shieldSphere.material.opacity = shield < 99 ? 0.14 : 0.0;

    const scoreMult = doubleTimer > 0 ? 2 : 1;
    score += speed * dt * 1.8 * scoreMult;

    // Scroll Road Texture & Buildings
    roadTex.offset.y -= speed * dt * 0.065;
    buildings.forEach((b) => {
      b.position.z += speed * dt;
      if (b.position.z > 22) {
        b.position.z -= 270;
      }
    });

    // Traffic Cars
    for (let i = trafficCars.length - 1; i >= 0; i--) {
      const tc = trafficCars[i];
      tc.mesh.position.z += (speed - tc.speed) * dt;
      if (!isAirborne && Math.abs(tc.mesh.position.x - carX) < 1.85 && Math.abs(tc.mesh.position.z) < 3.5) {
        shield -= 38;
        carVx = (carX - tc.mesh.position.x >= 0 ? 1 : -1) * 10;
        sfx.crash();
        scene.remove(tc.mesh);
        trafficCars.splice(i, 1);
        spawnTraffic(-135);
        if (shield <= 0) {
          endGame("reasonCrash");
          return;
        }
        continue;
      }
      if (tc.mesh.position.z > 18) {
        scene.remove(tc.mesh);
        trafficCars.splice(i, 1);
        spawnTraffic(-135 - Math.random() * 25);
      }
    }

    // Police Interceptors
    for (let i = policeCars.length - 1; i >= 0; i--) {
      const pc = policeCars[i];
      pc.phase += dt * 14;
      if (pc.mesh.userData.sirens) {
        const flash = Math.sin(pc.phase) > 0;
        pc.mesh.userData.sirens[0].material.color.setHex(flash ? 0xff1e56 : 0x3a0010);
        pc.mesh.userData.sirens[1].material.color.setHex(!flash ? 0x00bbf9 : 0x002438);
      }
      const desiredX = carX + Math.sin(elapsedTime * 1.5 + i) * 2.2;
      pc.mesh.position.x += (desiredX - pc.mesh.position.x) * Math.min(1, dt * 3.2);
      const desiredZ = -11 - i * 5.5 + Math.cos(elapsedTime * 1.2) * 2.5;
      pc.mesh.position.z += (desiredZ - pc.mesh.position.z) * Math.min(1, dt * 2.5);
    }

    // EMP Rings
    for (let i = empRings.length - 1; i >= 0; i--) {
      const ring = empRings[i];
      ring.radius += dt * 11;
      ring.mesh.position.z += speed * dt * 0.45;
      const s = ring.radius;
      ring.mesh.scale.set(s, s, 1);
      ring.mesh.material.opacity = Math.max(0, 1 - ring.radius / ring.maxRadius);

      if (!ring.hit && !isAirborne) {
        const dx = ring.mesh.position.x - carX;
        const dz = ring.mesh.position.z - 0;
        const dist = Math.hypot(dx, dz);
        if (Math.abs(dist - ring.radius * 0.9) < 1.4) {
          ring.hit = true;
          shield -= 45;
          sfx.crash();
          if (shield <= 0) {
            endGame("reasonEmp");
            return;
          }
        }
      }

      if (ring.radius >= ring.maxRadius) {
        scene.remove(ring.mesh);
        empRings.splice(i, 1);
      }
    }

    // Coins
    for (let i = coins.length - 1; i >= 0; i--) {
      const c = coins[i];
      c.mesh.rotation.x += dt * 4;
      c.mesh.position.z += speed * dt;

      if (magnetTimer > 0) {
        const dx = carX - c.mesh.position.x;
        const dz = 0 - c.mesh.position.z;
        const d = Math.hypot(dx, dz);
        if (d < 16 && d > 0.1) {
          c.mesh.position.x += (dx / d) * 24 * dt;
          c.mesh.position.z += (dz / d) * 24 * dt;
        }
      }

      if (Math.abs(c.mesh.position.x - carX) < 1.8 && Math.abs(c.mesh.position.z) < 2.2 && carY < 2.2) {
        runCoins += 1;
        score += 35 * scoreMult;
        state.questProgress.q_coins = (state.questProgress.q_coins || 0) + 1;
        sfx.coin();
        scene.remove(c.mesh);
        coins.splice(i, 1);
        spawnCoin(-135 - Math.random() * 20);
        continue;
      }

      if (c.mesh.position.z > 14) {
        scene.remove(c.mesh);
        coins.splice(i, 1);
        spawnCoin(-135 - Math.random() * 20);
      }
    }

    // Powerups
    if (Math.random() < dt * 0.22 && powerups.length < 2) {
      spawnPowerup(-140);
    }
    for (let i = powerups.length - 1; i >= 0; i--) {
      const p = powerups[i];
      p.mesh.rotation.y += dt * 2.5;
      p.mesh.position.z += speed * dt;

      if (Math.abs(p.mesh.position.x - carX) < 1.9 && Math.abs(p.mesh.position.z) < 2.3) {
        sfx.pickup();
        if (p.type === "shield") shield = 100;
        if (p.type === "magnet") magnetTimer = 8.0;
        if (p.type === "double") doubleTimer = 8.0;
        scene.remove(p.mesh);
        powerups.splice(i, 1);
        continue;
      }

      if (p.mesh.position.z > 14) {
        scene.remove(p.mesh);
        powerups.splice(i, 1);
      }
    }

    // Turbo Jump Ramps
    for (let i = ramps.length - 1; i >= 0; i--) {
      const r = ramps[i];
      r.mesh.position.z += speed * dt;
      if (!r.triggered && !isAirborne && Math.abs(r.mesh.position.x - carX) < 2.1 && Math.abs(r.mesh.position.z) < 2.8) {
        r.triggered = true;
        isAirborne = true;
        carVy = 11.5;
        score += 250 * scoreMult;
        jumpsAccum += 1;
        state.questProgress.q_jumps = (state.questProgress.q_jumps || 0) + 1;
        sfx.ramp();
      }
      if (r.mesh.position.z > 16) {
        scene.remove(r.mesh);
        ramps.splice(i, 1);
        spawnRamp(-145 - Math.random() * 35);
      }
    }

    // Time Attack Checkpoints
    for (let i = checkpoints.length - 1; i >= 0; i--) {
      const cp = checkpoints[i];
      cp.mesh.position.z += speed * dt;
      if (!cp.passed && cp.mesh.position.z > -1.5) {
        cp.passed = true;
        timeLeft = Math.min(60, timeLeft + 8.0);
        score += 300;
        sfx.checkpoint();
      }
      if (cp.mesh.position.z > 14) {
        scene.remove(cp.mesh);
        checkpoints.splice(i, 1);
      }
    }

    // Camera Follow & Nitro FOV
    const targetFov = isNitroActive ? 74 : 64;
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 8);
    camera.updateProjectionMatrix();

    camera.position.x += (carX * 0.72 - camera.position.x) * Math.min(1, dt * 8);
    camera.position.y += (5.2 + carY * 0.45 - camera.position.y) * Math.min(1, dt * 8);
    camera.lookAt(carX * 0.5, 1.2 + carY * 0.3, -10);
    rimLight.position.set(carX, 4.5 + carY, 0);

    sfx.updateEngine(Math.min(1, speed / 65), true, isNitroActive);

    // Update HUD
    el.hudScore.textContent = Math.floor(score);
    el.hudCoins.textContent = runCoins;
    el.speedValue.textContent = Math.round(speed * 3.4);
    el.nitroBar.style.width = `${Math.max(0, Math.min(100, (nitro / maxNitro) * 100))}%`;
    el.shieldBar.style.width = `${Math.max(0, Math.min(100, shield))}%`;

    const buffsHtml = [];
    if (magnetTimer > 0) buffsHtml.push(`<span class="buff-tag">${t("buffMagnet")} ${magnetTimer.toFixed(1)}s</span>`);
    if (doubleTimer > 0) buffsHtml.push(`<span class="buff-tag">${t("buffDouble")} ${doubleTimer.toFixed(1)}s</span>`);
    el.activeBuffs.innerHTML = buffsHtml.join("");

    updateHudStatic();
    updateRadar();
    renderer.render(scene, camera);
  }

  // Event Listeners for Menu & Buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang");
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
      saveState();
      applyTranslations();
    });
  });

  document.querySelectorAll(".mode-card").forEach((card) => {
    card.classList.toggle("active", card.getAttribute("data-mode") === state.mode);
    card.addEventListener("click", () => {
      state.mode = card.getAttribute("data-mode");
      document.querySelectorAll(".mode-card").forEach((c) => c.classList.toggle("active", c === card));
      saveState();
      updateHudStatic();
    });
  });

  document.querySelectorAll(".tab-btn").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const targetTab = tabBtn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === tabBtn));
      document.querySelectorAll(".tab-content").forEach((tc) => tc.classList.toggle("active", tc.id === `tab-${targetTab}`));
    });
  });

  el.btnSound.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    el.btnSound.textContent = state.soundEnabled ? "🔊" : "🔇";
    saveState();
    if (!state.soundEnabled) sfx.updateEngine(0, false, false);
  });
  el.btnSound.textContent = state.soundEnabled ? "🔊" : "🔇";

  document.getElementById("btn-start").addEventListener("click", startGame);
  document.getElementById("btn-pause").addEventListener("click", () => setPaused(true));
  document.getElementById("btn-resume").addEventListener("click", () => setPaused(false));
  document.getElementById("btn-restart-pause").addEventListener("click", startGame);
  document.getElementById("btn-retry").addEventListener("click", startGame);

  const goToMenu = () => {
    gameState = "menu";
    sfx.updateEngine(0, false, false);
    el.hud.classList.add("hidden");
    el.pauseOverlay.classList.add("hidden");
    el.gameoverOverlay.classList.add("hidden");
    el.menuOverlay.classList.remove("hidden");
    renderGarage();
    renderQuests();
  };

  document.getElementById("btn-menu-pause").addEventListener("click", goToMenu);
  document.getElementById("btn-menu-over").addEventListener("click", goToMenu);

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  applyTranslations();
  requestAnimationFrame(animate);
})();
