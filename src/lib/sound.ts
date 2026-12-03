/**
 * Moteur sonore du site (Web Audio).
 *
 * - Coupé par défaut : rien ne joue tant que le visiteur n'a pas activé le son lui-même
 *   (règles d'autoplay des navigateurs et critère WCAG 1.4.2).
 * - Sons générés avec ElevenLabs (Music v2.5 et Sound Effects), puis montés et normalisés (public/sounds) :
 *   ambient.mp3 : musique du monde (électronique cinématique, ~99 BPM), boucle de 24 mesures
 *     montée sur le temps (fondu à puissance constante d'un temps), −20 LUFS
 *   power-on.mp3 : ouverture · transition.mp3 : changement de démo · tick.mp3 : appui
 *   door.mp3 : porte Door Knight · chime.mp3 : demande envoyée
 * - Sur l'accueil, les fichiers sont téléchargés et décodés derrière l'écran d'arrivée (prefetch) :
 *   la musique part à l'instant du clic. Ailleurs, ils ne sont chargés qu'à l'activation.
 */

/**
 * tick : appui sur un bouton ou un lien · door : arrivée sur l'univers Door Knight
 * step : changement de chapitre des démos IA · blip : progression dans une démo (hauteur = étape)
 * chime : demande de contact prête ou envoyée
 */
type Sfx = "tick" | "door" | "step" | "blip" | "chime";
type Listener = (on: boolean) => void;

import { asset } from "./site";

const FILES = {
  power: asset("/sounds/power-on.mp3"),
  ambient: asset("/sounds/ambient.mp3"),
  door: asset("/sounds/door.mp3"),
  tick: asset("/sounds/tick.mp3"),
  transition: asset("/sounds/transition.mp3"),
  chime: asset("/sounds/chime.mp3"),
} as const;

/** Piste muette jouée par un élément <audio> : fait passer iOS en mode « lecture ». */
const SILENCE = asset("/sounds/silence.mp3");

const AMBIENT_LEVEL = 0.42;

/** Catégorie audio de Safari (17+) ; sans effet ailleurs. */
function setAudioSession(type: "auto" | "playback") {
  const nav = navigator as Navigator & { audioSession?: { type: string } };
  try {
    if (nav.audioSession) nav.audioSession.type = type;
  } catch {
    /* API absente ou refusée : la piste muette prend le relais */
  }
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientSource: AudioBufferSourceNode | null = null;
  private buffers = new Map<keyof typeof FILES, AudioBuffer>();
  private listeners = new Set<Listener>();
  private lastTick = 0;
  private keepAlive: HTMLAudioElement | null = null;
  private lfo: OscillatorNode | null = null;
  private noise: AudioBuffer | null = null;
  /** Une démo vocale utilise le micro : le son du site est en pause jusqu'à releaseMic(). */
  private held = false;
  enabled = false;

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  private setup() {
    if (this.ctx) return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.9;
    // Compresseur léger : évite toute crête désagréable sur haut-parleurs de téléphone
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(this.ctx.destination);

    document.addEventListener("visibilitychange", () => {
      if (!this.ctx) return;
      if (document.hidden) {
        this.ctx.suspend();
        this.keepAlive?.pause();
      } else if (this.enabled && !this.held) {
        this.ctx.resume();
        this.keepAlive?.play().catch(() => {});
      }
    });
  }

  private pending = new Map<keyof typeof FILES, Promise<void>>();
  private prefetched: Promise<void> | null = null;

  /**
   * Télécharge et décode tous les sons avant tout geste de l'utilisateur (écran d'arrivée),
   * pour que la musique parte à l'instant du clic « Entrer avec le son ».
   * Le décodage passe par un contexte hors-ligne, autorisé sans geste : les AudioBuffer
   * obtenus se jouent ensuite dans n'importe quel contexte (ré-échantillonnage automatique).
   */
  prefetch(): Promise<void> {
    if (this.prefetched) return this.prefetched;
    // La nappe d'ambiance (1,3 Mo) n'est pas préchargée : elle ne part qu'au clic « Entrer avec le
    // son », juste après le son d'ouverture. Avant, elle pesait 1,3 Mo sur chaque arrivée, même sans
    // le son (PageSpeed : poids de la page et Speed Index).
    const keys = (Object.keys(FILES) as (keyof typeof FILES)[]).filter((k) => k !== "ambient");
    this.prefetched = Promise.all(
      keys.map(async (key) => {
        if (this.buffers.has(key)) return;
        try {
          const res = await fetch(FILES[key]);
          if (!res.ok) throw new Error(`sound ${key}: ${res.status}`);
          const data = await res.arrayBuffer();
          const Offline = window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext;
          const off = new Offline(1, 1, 48000);
          const buf = await off.decodeAudioData(data);
          if (!this.buffers.has(key)) this.buffers.set(key, buf);
        } catch {
          /* ce son sera rechargé à l'activation (loadOne) */
        }
      }),
    ).then(() => undefined);
    return this.prefetched;
  }

  /** Charge un son une seule fois ; les autres continuent en parallèle. */
  private loadOne(key: keyof typeof FILES): Promise<void> {
    if (this.buffers.has(key)) return Promise.resolve();
    const cached = this.pending.get(key);
    if (cached) return cached;
    const ctx = this.ctx!;
    const p = fetch(FILES[key])
      .then((res) => {
        if (!res.ok) throw new Error(`sound ${key}: ${res.status}`);
        return res.arrayBuffer();
      })
      .then((data) => ctx.decodeAudioData(data))
      .then((buf) => {
        this.buffers.set(key, buf);
      });
    p.catch(() => this.pending.delete(key));
    this.pending.set(key, p);
    return p;
  }

  private shot(key: keyof typeof FILES, gain = 1, rate = 1) {
    const ctx = this.ctx;
    const buf = this.buffers.get(key);
    if (!ctx || !buf || !this.master) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    g.gain.value = gain;
    src.connect(g).connect(this.master);
    src.start();
  }

  private startAmbient() {
    const ctx = this.ctx!;
    const buf = this.buffers.get("ambient");
    if (!buf || this.ambientSource) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    // Boucle sans couture : on ignore le silence ajouté par l'encodeur MP3 au début et à la fin
    const data = buf.getChannelData(0);
    let a = 0, b = data.length - 1;
    while (a < b && Math.abs(data[a]) < 0.002) a++;
    while (b > a && Math.abs(data[b]) < 0.002) b--;
    src.loopStart = a / buf.sampleRate;
    src.loopEnd = (b + 1) / buf.sampleRate;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    // Ouverture progressive : la nappe « s'allume » derrière l'impact
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(AMBIENT_LEVEL, now + 3.5);
    filter.frequency.setValueAtTime(180, now);
    filter.frequency.exponentialRampToValueAtTime(5200, now + 4);

    src.connect(filter).connect(gain).connect(this.master!);
    src.start(now, src.loopStart);

    // Respiration lente du filtre (une oscillation toutes les ~14 s)
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 500;
    lfo.connect(lfoDepth).connect(filter.frequency);
    lfo.start(now + 4);

    this.lfo = lfo;
    this.ambientSource = src;
    this.ambientGain = gain;
    this.ambientFilter = filter;
  }

  private stopAmbient() {
    const ctx = this.ctx;
    if (!ctx || !this.ambientSource || !this.ambientGain) return;
    const now = ctx.currentTime;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
    this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    this.ambientSource.stop(now + 0.65);
    this.lfo?.stop(now + 0.65);
    this.lfo = null;
    this.ambientSource = null;
    this.ambientGain = null;
    this.ambientFilter = null;
  }

  /** À appeler uniquement depuis un geste de l'utilisateur (clic, tap, touche). */
  async enable() {
    // Tout ce qui suit jusqu'au premier « await » s'exécute dans le geste de l'utilisateur,
    // seule fenêtre où iOS et Android autorisent l'audio.
    this.unlockMobile();
    this.setup();
    this.primeContext();
    await this.ctx!.resume();
    this.enabled = true;
    this.emit();
    // L'ouverture part dès que son fichier (17 Ko) est là ; la nappe (670 Ko) suit dès qu'elle arrive.
    const keys = Object.keys(FILES) as (keyof typeof FILES)[];
    keys.forEach((k) => void this.loadOne(k).catch(() => {}));
    try {
      await this.loadOne("power");
    } catch {
      this.enabled = false;
      this.emit();
      return;
    }
    if (!this.enabled) return;
    this.shot("power", 0.9);
    try {
      await this.loadOne("ambient");
    } catch {
      return;
    }
    if (this.enabled) this.startAmbient();
  }

  /**
   * iOS range le Web Audio dans la catégorie « ambiant » : il est coupé par le bouton silencieux
   * de l'iPhone. On demande la catégorie « lecture » (Safari 17+), et pour les versions plus
   * anciennes on joue en boucle une piste muette dans un élément <audio>, ce qui a le même effet.
   */
  private unlockMobile() {
    // Pendant une démo vocale, le micro garde la main : la piste muette reprendra après
    if (this.held) return;
    setAudioSession("playback");
    if (!this.keepAlive) {
      const el = new Audio(SILENCE);
      el.loop = true;
      el.preload = "auto";
      el.setAttribute("playsinline", "");
      el.volume = 0.01;
      this.keepAlive = el;
    }
    this.keepAlive.play().catch(() => {
      /* sans conséquence : le Web Audio reste utilisable si le téléphone n'est pas en silencieux */
    });
  }

  /**
   * À appeler avant de demander le micro. En mode « lecture », iOS refuse toute capture
   * (InvalidStateError) : on rend la main à Safari et on met le son du site en pause.
   */
  async holdForMic() {
    this.held = true;
    setAudioSession("auto");
    this.keepAlive?.pause();
    if (this.ctx && this.ctx.state === "running") await this.ctx.suspend().catch(() => {});
  }

  /** Fin de la démo vocale : le son du site reprend s'il était activé. */
  releaseMic() {
    if (!this.held) return;
    this.held = false;
    if (!this.enabled) return;
    setAudioSession("playback");
    void this.ctx?.resume();
    this.keepAlive?.play().catch(() => {});
  }

  /** Joue un échantillon vide immédiatement : déverrouille le contexte sur les anciens Safari. */
  private primeContext() {
    const ctx = this.ctx;
    if (!ctx) return;
    const src = ctx.createBufferSource();
    src.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
    src.connect(ctx.destination);
    src.start(0);
  }

  disable() {
    // Choix explicite du visiteur : on s'en souvient, le son ne redémarrera pas tout seul
    try { localStorage.setItem("fda-sound", "off"); } catch { /* stockage indisponible */ }
    this.keepAlive?.pause();
    this.enabled = false;
    this.stopAmbient();
    this.emit();
    window.setTimeout(() => {
      if (!this.enabled) this.ctx?.suspend();
    }, 800);
  }

  toggle() {
    if (this.enabled) return this.disable();
    try { localStorage.setItem("fda-sound", "on"); } catch { /* stockage indisponible */ }
    return this.enable();
  }



  /** Note courte synthétisée (sinus + harmonique douce), enveloppe percussive. */
  private tone(freq: number, gain: number, dur = 0.18, delay = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const t = ctx.currentTime + delay;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    env.connect(this.master);
    for (const [mult, level, type] of [[1, 1, "sine"], [2, 0.18, "triangle"]] as const) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq * mult;
      const g = ctx.createGain();
      g.gain.value = level;
      osc.connect(g).connect(env);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }
  }

  /** Souffle filtré qui balaie l'aigu : transition entre deux démos. */
  private whoosh() {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    if (!this.noise) {
      const len = Math.floor(ctx.sampleRate * 0.6);
      this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(420, t);
    bp.frequency.exponentialRampToValueAtTime(2600, t + 0.32);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.16, t + 0.09);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    src.connect(bp).connect(env).connect(this.master);
    src.start(t);
    src.stop(t + 0.5);
  }

  /** Effet ponctuel ; sans effet si le son est coupé. `n` règle la hauteur du blip. */
  play(name: Sfx, n = 0) {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const t = performance.now();
    switch (name) {
      case "tick":
        if (t - this.lastTick < 60) return; // anti-mitraillage
        this.lastTick = t;
        this.shot("tick", 0.5, 0.97 + Math.random() * 0.06);
        break;
      case "door":
        this.shot("door", 0.7);
        break;
      case "step":
        if (this.buffers.has("transition")) this.shot("transition", 0.42);
        else this.whoosh();
        break;
      case "blip":
        // Gamme pentatonique de la : chaque étape monte d'un degré, jamais de fausse note
        this.tone(440 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16][n % 8] / 12), 0.045, 0.14);
        break;
      case "chime":
        if (this.buffers.has("chime")) this.shot("chime", 0.8);
        else {
          this.tone(659.25, 0.09, 0.5);
          this.tone(987.77, 0.07, 0.7, 0.11);
        }
        break;
    }
  }

  /** Atténue la nappe hors du haut de page (0 = haut, 1 = loin). */
  setDepth(depth: number) {
    if (!this.ctx || !this.ambientGain || !this.ambientFilter) return;
    const d = Math.min(1, Math.max(0, depth));
    const now = this.ctx.currentTime;
    this.ambientGain.gain.setTargetAtTime(AMBIENT_LEVEL * (1 - d * 0.55), now, 0.4);
    this.ambientFilter.frequency.setTargetAtTime(5200 - d * 3800, now, 0.4);
  }
}

/** Le visiteur a-t-il déjà coupé le son lui-même ? (choix mémorisé par disable) */
export function soundOptedOut() {
  try { return localStorage.getItem("fda-sound") === "off"; } catch { return false; }
}

let engine: SoundEngine | null = null;
export function getSound(): SoundEngine {
  if (!engine) engine = new SoundEngine();
  return engine;
}

/** Raccourci pour les composants : joue un effet si le son est activé. */
export function sfx(name: Sfx, n = 0) {
  if (typeof window === "undefined" || !engine) return;
  engine.play(name, n);
}
