import { useCallback, useEffect, useRef, useState } from 'react';
import { audioEngine } from './audio/AudioEngine';
import {
  freqToMidiFloat,
  midiToFreq,
  midiToName,
  parseSongNotesArray,
} from './audio/musicTheory';
import { ALL_SONGS, CLASSIC_ORIGINAL_SONGS, HK_POP_SONGS } from './data';
import { getPalette } from './data/animalPalettes';
import type { AvatarConfig, SpeciesId } from './types/avatar';
import type {
  AimArc,
  GameScreen,
  MonsterExpression,
  OrientationMode,
  Particle,
  Projectile,
  ThemeMode,
} from './types/game';
import type {
  InstrumentLayout,
  ParsedNote,
  PlaylistMode,
  Song,
  SoundMode,
  ToneEngine,
} from './types/song';
import { TopHud } from './components/layout/TopHud';
import { Toast } from './components/layout/Toast';
import { StartLobby } from './components/lobby/StartLobby';
import { BattleScreen } from './components/battle/BattleScreen';
import { ScorecardScreen } from './components/scorecard/ScorecardScreen';
import { JukeboxModal } from './components/modals/JukeboxModal';
import { AvatarStudioModal } from './components/modals/AvatarStudioModal';
import { SettingsModal } from './components/modals/SettingsModal';

const AVATAR_STORAGE_KEY = 'pitchMonsterAvatar_v42';

const DEFAULT_AVATAR: AvatarConfig = {
  species: 'chiikawa',
  likeness: 0.3,
  zoom: 1.0,
  panX: 0,
  panY: 0,
  leftEye: { x: 0.36, y: 0.45 },
  rightEye: { x: 0.64, y: 0.45 },
  isWinking: false,
  winkSide: 'right',
  headTiltRad: 0,
  headDataUrl: null,
};

export function App() {
  const [screen, setScreen] = useState<GameScreen>('screenStart');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [theme, setTheme] = useState<ThemeMode>('kawaii');
  const [orientationMode, setOrientationMode] = useState<OrientationMode>('auto');
  const [toleranceCents, setToleranceCents] = useState<number>(35);
  const [octaveForgiving, setOctaveForgiving] = useState<boolean>(true);
  const [transpose, setTranspose] = useState<number>(0);
  const [noiseGate, setNoiseGate] = useState<number>(18);

  const [playlistMode, setPlaylistMode] = useState<PlaylistMode>('classic5');
  const [soundMode, setSoundMode] = useState<SoundMode>('vocal');
  const [toneEngine, setToneEngine] = useState<ToneEngine>('piano');
  const [instLayout, setInstLayout] = useState<InstrumentLayout>('piano16');

  const [customSelectedIds, setCustomSelectedIds] = useState<Set<string>>(
    () =>
      new Set([
        'theme-de-la-sonate',
        'always-with-me',
        'country-dance',
        'do-re-mi',
        'a-whole-new-world',
      ])
  );

  const [avatar, setAvatar] = useState<AvatarConfig>(DEFAULT_AVATAR);
  const [cachedHeadImg, setCachedHeadImg] = useState<HTMLImageElement | null>(null);

  const [jukeboxOpen, setJukeboxOpen] = useState<boolean>(false);
  const [studioOpen, setStudioOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);

  // Match / Battle state
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [roundIndex, setRoundIndex] = useState<number>(0);
  const [parsedNotes, setParsedNotes] = useState<ParsedNote[]>([]);
  const [noteIndex, setNoteIndex] = useState<number>(0);
  const [monsterHp, setMonsterHp] = useState<number>(10);
  const [monsterMaxHp, setMonsterMaxHp] = useState<number>(10);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [totalScore, setTotalScore] = useState<number>(0);
  const [centsSamples, setCentsSamples] = useState<number[]>([]);
  const [highOctaveShift, setHighOctaveShift] = useState<boolean>(false);
  const [fSharpPedal, setFSharpPedal] = useState<boolean>(false);

  const [micActive, setMicActive] = useState<boolean>(false);
  const [detectedNote, setDetectedNote] = useState<string>('--');
  const [detectedCents, setDetectedCents] = useState<number>(0);

  const [monsterExpr, setMonsterExpr] = useState<MonsterExpression>('normal');
  const [monsterBubble, setMonsterBubble] = useState<string | null>(null);
  const [heroRecoil, setHeroRecoil] = useState<boolean>(false);
  const [monsterShake, setMonsterShake] = useState<boolean>(false);

  // High-frequency mutable refs for 60fps Canvas & YIN loop
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const projectilesRef = useRef<Projectile[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const aimArcRef = useRef<AimArc | null>(null);

  const isDemoPlayingRef = useRef<boolean>(false);
  const demoAttackGraceUntilRef = useRef<number>(0);
  const lastMatchedMidiRef = useRef<number | null>(null);
  const lastMatchedTimeRef = useRef<number>(0);
  const needGapForRepeatRef = useRef<boolean>(false);
  const silenceFramesRef = useRef<number>(0);
  const offPitchAccumRef = useRef<number>(0);
  const monsterExprTimerRef = useRef<number | null>(null);
  const monsterExprRef = useRef<MonsterExpression>('normal');

  // Keep latest reactive values accessible inside requestAnimationFrame
  const liveRef = useRef({
    screen,
    micActive,
    noiseGate,
    soundMode,
    toneEngine,
    toleranceCents,
    octaveForgiving,
    transpose,
    playlist,
    roundIndex,
    parsedNotes,
    noteIndex,
    combo,
    maxCombo,
    totalScore,
    monsterHp,
  });

  liveRef.current = {
    screen,
    micActive,
    noiseGate,
    soundMode,
    toneEngine,
    toleranceCents,
    octaveForgiving,
    transpose,
    playlist,
    roundIndex,
    parsedNotes,
    noteIndex,
    combo,
    maxCombo,
    totalScore,
    monsterHp,
  };

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  // Load saved avatar from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(AVATAR_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<AvatarConfig>;
      const merged: AvatarConfig = { ...DEFAULT_AVATAR, ...saved, headTiltRad: 0 };
      setAvatar(merged);
      if (merged.headDataUrl) {
        const img = new Image();
        img.onload = () => setCachedHeadImg(img);
        img.src = merged.headDataUrl;
      }
    } catch {
      // ignore invalid storage
    }
  }, []);

  // Sync theme class on body
  useEffect(() => {
    document.body.classList.toggle('theme-cyber', theme === 'cyber');
  }, [theme]);

  // Sync orientation classes on body + resize fxCanvas
  const resizeFxCanvas = useCallback(() => {
    const c = fxCanvasRef.current;
    const stage = c?.parentElement;
    if (c && stage) {
      c.width = stage.clientWidth || 320;
      c.height = stage.clientHeight || 200;
    }
  }, []);

  useEffect(() => {
    const applyLayoutOrientation = () => {
      let useLand = false;
      if (orientationMode === 'landscape') useLand = true;
      else if (orientationMode === 'portrait') useLand = false;
      else useLand = window.innerWidth > window.innerHeight && window.innerWidth >= 680;
      document.body.classList.toggle('layout-landscape', useLand);
      document.body.classList.toggle('layout-portrait', !useLand);
      window.setTimeout(resizeFxCanvas, 60);
    };
    applyLayoutOrientation();
    window.addEventListener('resize', applyLayoutOrientation);
    return () => window.removeEventListener('resize', applyLayoutOrientation);
  }, [orientationMode, resizeFxCanvas]);

  const spawnProjectile = useCallback((type: 'hit' | 'high' | 'low') => {
    const c = fxCanvasRef.current;
    if (!c) return;
    const startX = 76;
    const startY = c.height - 60;
    const endX = c.width - 76;
    let endY = c.height - 62;
    if (type === 'high') endY = 18;
    if (type === 'low') endY = c.height - 14;
    const symbols = ['♪', '♫', '♩', '♬'];
    projectilesRef.current.push({
      startX,
      startY,
      endX,
      endY,
      t: 0,
      type,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
    });
  }, []);

  const triggerMonsterExpr = useCallback(
    (expr: MonsterExpression, bubbleText: string, durationMs: number) => {
      monsterExprRef.current = expr;
      setMonsterExpr(expr);
      setMonsterBubble(bubbleText);

      if (expr === 'dizzy') {
        setMonsterShake(false);
        window.requestAnimationFrame(() => setMonsterShake(true));
        window.setTimeout(() => setMonsterShake(false), 320);
      }

      if (monsterExprTimerRef.current) window.clearTimeout(monsterExprTimerRef.current);
      monsterExprTimerRef.current = window.setTimeout(() => {
        monsterExprRef.current = 'normal';
        setMonsterExpr('normal');
        setMonsterBubble(null);
      }, durationMs);
    },
    []
  );

  const loadRound = useCallback(
    (idx: number, activePlaylist: Song[]) => {
      const song = activePlaylist[idx];
      if (!song) return;
      const parsed = parseSongNotesArray(song.notes);
      setRoundIndex(idx);
      setParsedNotes(parsed);
      setNoteIndex(0);
      setMonsterMaxHp(parsed.length);
      setMonsterHp(parsed.length);
      monsterExprRef.current = 'normal';
      setMonsterExpr('normal');
      setMonsterBubble(null);

      lastMatchedMidiRef.current = null;
      needGapForRepeatRef.current = false;
      offPitchAccumRef.current = 0;

      if (song.category === 'classic') {
        setTranspose(0);
      }
      const maxMidi = Math.max(...parsed.map((n) => n.midi));
      setHighOctaveShift(maxMidi > 77);
      const hasFSharp = parsed.some((n) => n.letter === 'F' && n.sharp);
      setFSharpPedal(hasFSharp);
      window.setTimeout(resizeFxCanvas, 60);
    },
    [resizeFxCanvas]
  );

  const showScorecard = useCallback(() => {
    audioEngine.stopMic();
    setMicActive(false);
    setScreen('screenScore');
  }, []);

  const completeCurrentRound = useCallback(
    (activePlaylist: Song[], curRoundIdx: number) => {
      if (curRoundIdx + 1 < activePlaylist.length) {
        showToast('🎉 成功擊敗怪獸！進入下一首曲目...');
        loadRound(curRoundIdx + 1, activePlaylist);
      } else {
        showScorecard();
      }
    },
    [loadRound, showScorecard, showToast]
  );

  const launchMatch = useCallback(
    async (nextPlaylist: Song[]) => {
      audioEngine.ensureContext();
      setPlaylist(nextPlaylist);
      setRoundIndex(0);
      setTotalScore(0);
      setCombo(0);
      setMaxCombo(0);
      setCentsSamples([]);
      projectilesRef.current = [];
      particlesRef.current = [];
      aimArcRef.current = null;

      setScreen('screenBattle');
      loadRound(0, nextPlaylist);
      window.setTimeout(resizeFxCanvas, 60);

      if (liveRef.current.soundMode === 'vocal') {
        const res = await audioEngine.startMic();
        if (res.ok) {
          setMicActive(true);
          if (res.reason !== 'already_active') {
            showToast('🎙️ 麥克風已就緒 (支援 E3–C6)！請對準目標音高發聲');
          }
        } else {
          setMicActive(false);
          showToast('🎹 未開啟麥克風，可直接使用下方虛擬鍵盤演奏！');
        }
      }
    },
    [loadRound, resizeFxCanvas, showToast]
  );

  const triggerPitchHit = useCallback(
    (targetMidi: number, diffCents: number) => {
      const snap = liveRef.current;
      const now = performance.now();
      const nextNote = snap.parsedNotes[snap.noteIndex + 1];
      const nextTargetMidi = nextNote ? nextNote.midi + snap.transpose : -1;
      const isNextSame = nextNote && nextTargetMidi === targetMidi;

      lastMatchedMidiRef.current = targetMidi;
      lastMatchedTimeRef.current = now;
      needGapForRepeatRef.current = Boolean(isNextSame);

      const nextCombo = snap.combo + 1;
      const nextMaxCombo = Math.max(snap.maxCombo, nextCombo);
      const accuracyBonus = Math.max(0, 35 - Math.abs(diffCents));
      const nextScore = snap.totalScore + 100 + nextCombo * 10 + accuracyBonus;
      const nextHp = Math.max(0, snap.monsterHp - 1);
      const nextNoteIndex = snap.noteIndex + 1;

      // Update liveRef immediately so rapid consecutive frames don't double-trigger the same note
      liveRef.current.combo = nextCombo;
      liveRef.current.maxCombo = nextMaxCombo;
      liveRef.current.totalScore = nextScore;
      liveRef.current.monsterHp = nextHp;
      liveRef.current.noteIndex = nextNoteIndex;

      setCombo(nextCombo);
      setMaxCombo(nextMaxCombo);
      setTotalScore(nextScore);
      setMonsterHp(nextHp);
      setNoteIndex(nextNoteIndex);

      setHeroRecoil(false);
      window.requestAnimationFrame(() => setHeroRecoil(true));
      window.setTimeout(() => setHeroRecoil(false), 220);

      triggerMonsterExpr('dizzy', '💫 命中！頭暈暈 ><', 900);
      spawnProjectile('hit');
      aimArcRef.current = { offsetNorm: 0, locked: true, until: performance.now() + 360 };

      if (nextNoteIndex >= snap.parsedNotes.length) {
        window.setTimeout(() => {
          completeCurrentRound(snap.playlist, snap.roundIndex);
        }, 480);
      }
    },
    [completeCurrentRound, spawnProjectile, triggerMonsterExpr]
  );

  const triggerPitchMiss = useCallback(
    (tooHigh: boolean) => {
      liveRef.current.combo = 0;
      setCombo(0);
      triggerMonsterExpr(
        'surprised',
        tooHigh ? '😲 偏高 (#) 飛過頭啦！' : '😲 偏低 (b) 掉地上啦！',
        850
      );
      spawnProjectile(tooHigh ? 'high' : 'low');
    },
    [spawnProjectile, triggerMonsterExpr]
  );

  const processDetectedPitch = useCallback(
    (freq: number, isVirtualKey = false) => {
      const snap = liveRef.current;
      const target = snap.parsedNotes[snap.noteIndex];
      if (!target) return;

      if (!isVirtualKey && (isDemoPlayingRef.current || performance.now() < demoAttackGraceUntilRef.current)) {
        return;
      }

      const targetMidi = target.midi + snap.transpose;
      const detectedMidiFloat = freqToMidiFloat(freq);
      let diffSemitones = detectedMidiFloat - targetMidi;

      if (snap.octaveForgiving) {
        while (diffSemitones > 6) diffSemitones -= 12;
        while (diffSemitones < -6) diffSemitones += 12;
      }

      const diffCents = Math.round(diffSemitones * 100);
      setDetectedNote(midiToName(detectedMidiFloat));
      setDetectedCents(diffCents);

      if (
        !isVirtualKey &&
        needGapForRepeatRef.current &&
        lastMatchedMidiRef.current === targetMidi
      ) {
        if (performance.now() - lastMatchedTimeRef.current < 280) return;
        needGapForRepeatRef.current = false;
      }

      if (Math.abs(diffCents) <= snap.toleranceCents) {
        offPitchAccumRef.current = 0;
        setCentsSamples((prev) => [...prev, diffCents]);
        triggerPitchHit(targetMidi, diffCents);
      } else if (!isVirtualKey) {
        const step = snap.soundMode === 'harp' ? 0.05 : 0.035;
        offPitchAccumRef.current += step;
        aimArcRef.current = {
          offsetNorm: diffCents > 0 ? -0.35 : 0.35,
          locked: false,
          until: performance.now() + 360,
        };

        if (offPitchAccumRef.current >= 0.45) {
          offPitchAccumRef.current = 0;
          triggerPitchMiss(diffCents > 0);
        }
      }
    },
    [triggerPitchHit, triggerPitchMiss]
  );

  // 60fps Animation + YIN Mic Polling Loop
  useEffect(() => {
    let rafId = 0;
    const loop = () => {
      try {
        const snap = liveRef.current;
        if (snap.micActive && snap.screen === 'screenBattle') {
          const freq = audioEngine.detectPitchYIN(snap.noiseGate, snap.soundMode);
          if (freq) {
            silenceFramesRef.current = 0;
            processDetectedPitch(freq, false);
          } else {
            silenceFramesRef.current++;
            if (silenceFramesRef.current > 3) {
              needGapForRepeatRef.current = false;
              offPitchAccumRef.current = Math.max(0, offPitchAccumRef.current - 0.02);
            }
          }
        }

        const c = fxCanvasRef.current;
        if (c && snap.screen === 'screenBattle') {
          const ctx = c.getContext('2d');
          if (ctx) {
            ctx.clearRect(0, 0, c.width, c.height);

            const arc = aimArcRef.current;
            if (arc && performance.now() < arc.until) {
              const sx = 78;
              const sy = c.height - 56;
              const ex = c.width - 78;
              const ey = sy + arc.offsetNorm * 110;
              ctx.save();
              ctx.setLineDash([6, 6]);
              ctx.strokeStyle = arc.locked ? '#22c55e' : '#f59e0b';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(sx, sy);
              ctx.quadraticCurveTo((sx + ex) / 2, Math.min(sy, ey) - 34, ex, ey);
              ctx.stroke();
              ctx.restore();
            }

            if (monsterExprRef.current === 'dizzy') {
              const mx = c.width - 54;
              const my = c.height - 98;
              const now = performance.now() * 0.006;
              ctx.font = '15px sans-serif';
              for (let i = 0; i < 3; i++) {
                const ang = now + (i * Math.PI * 2) / 3;
                const ox = mx + Math.cos(ang) * 26;
                const oy = my + Math.sin(ang) * 8;
                ctx.fillText('⭐', ox - 7, oy);
              }
            }

            const projectiles = projectilesRef.current;
            for (let i = projectiles.length - 1; i >= 0; i--) {
              const p = projectiles[i];
              p.t += 0.075;
              const x = p.startX + (p.endX - p.startX) * p.t;
              const arcLift = Math.sin(p.t * Math.PI) * 38;
              const y = p.startY + (p.endY - p.startY) * p.t - arcLift;

              ctx.save();
              ctx.font = '900 22px sans-serif';
              ctx.fillStyle = p.type === 'hit' ? '#ffcf56' : '#94a3b8';
              ctx.strokeStyle = '#4a3728';
              ctx.lineWidth = 3;
              ctx.strokeText(p.symbol, x - 8, y + 8);
              ctx.fillText(p.symbol, x - 8, y + 8);
              ctx.restore();

              if (p.t >= 1) {
                if (p.type === 'hit') {
                  for (let k = 0; k < 8; k++) {
                    const a = (Math.PI * 2 * k) / 8;
                    particlesRef.current.push({
                      x: p.endX,
                      y: p.endY,
                      vx: Math.cos(a) * (2 + Math.random() * 2.5),
                      vy: Math.sin(a) * (2 + Math.random() * 2.5),
                      life: 1,
                    });
                  }
                }
                projectiles.splice(i, 1);
              }
            }

            const particles = particlesRef.current;
            for (let i = particles.length - 1; i >= 0; i--) {
              const pt = particles[i];
              pt.x += pt.vx;
              pt.y += pt.vy;
              pt.life -= 0.06;
              ctx.fillStyle = `rgba(255, 207, 86, ${Math.max(0, pt.life)})`;
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
              ctx.fill();
              if (pt.life <= 0) particles.splice(i, 1);
            }
          }
        }
      } catch {
        // keep animation loop resilient
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [processDetectedPitch]);

  const handleSelectPlaylistMode = (mode: PlaylistMode) => {
    setPlaylistMode(mode);
  };

  const handleSelectSoundMode = (mode: SoundMode) => {
    setSoundMode(mode);
    if (mode === 'harp') {
      setToneEngine('harp');
      setInstLayout('harp');
    } else if (mode === 'piano') {
      setToneEngine('piano');
      if (instLayout === 'harp') setInstLayout('piano16');
    }
  };

  const handleSetLayout = (layout: InstrumentLayout) => {
    setInstLayout(layout);
    if (layout === 'harp') setToneEngine('harp');
    else if (toneEngine === 'harp') setToneEngine('piano');
  };

  const handleCycleTone = () => {
    const next: ToneEngine = toneEngine === 'piano' ? 'harp' : 'piano';
    setToneEngine(next);
    showToast(next === 'piano' ? '🎹 已切換：史坦威三角鋼琴音色' : '🪕 已切換：音樂會豎琴音色');
  };

  const handleQuickPreset = (speciesId: SpeciesId) => {
    const updated: AvatarConfig = { ...avatar, species: speciesId };
    setAvatar(updated);
    try {
      localStorage.setItem(AVATAR_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    showToast(`🐾 已切換為 ${getPalette(speciesId).name}`);
  };

  const buildPlaylistFromMode = (): Song[] => {
    if (playlistMode === 'classic5') return [...CLASSIC_ORIGINAL_SONGS];
    if (playlistMode === 'all20') return [...ALL_SONGS].sort(() => Math.random() - 0.5).slice(0, 10);
    if (playlistMode === 'canto15') {
      return [...HK_POP_SONGS].sort(() => Math.random() - 0.5).slice(0, 10);
    }
    if (playlistMode === 'classicOpener') {
      const opener = HK_POP_SONGS.find((s) => s.id === 'lonely-christmas') || HK_POP_SONGS[0];
      const others = ALL_SONGS.filter((s) => s.id !== opener.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 9);
      return [opener, ...others];
    }
    const chosen = ALL_SONGS.filter((s) => customSelectedIds.has(s.id));
    return chosen.length ? chosen : [...CLASSIC_ORIGINAL_SONGS];
  };

  const handleStartSingleSong = (id: string) => {
    const song = ALL_SONGS.find((s) => s.id === id);
    if (!song) return;
    setJukeboxOpen(false);
    launchMatch([song]);
  };

  const handleStartCustomPlaylist = () => {
    const chosen = ALL_SONGS.filter((s) => customSelectedIds.has(s.id));
    if (!chosen.length) {
      showToast('⚠️ 請至少勾選一首歌曲！');
      return;
    }
    setPlaylistMode('custom');
    setJukeboxOpen(false);
    launchMatch(chosen);
  };

  const handlePlayDemo = () => {
    const target = parsedNotes[noteIndex];
    const song = playlist[roundIndex];
    if (!target || !song) return;
    const phraseNotes = parsedNotes.filter((n) => n.phrase === target.phrase);
    const beatSec = 60 / song.bpm;

    isDemoPlayingRef.current = true;
    let elapsedSec = 0;

    phraseNotes.forEach((n, idx) => {
      if (idx > 0 && n.restBefore > 0) {
        elapsedSec += n.restBefore * beatSec;
      }
      const startDelayMs = elapsedSec * 1000;
      const notePlaySec = Math.max(0.22, n.dur * beatSec * 0.92);
      window.setTimeout(() => {
        audioEngine.playNote(n.midi + transpose, notePlaySec, toneEngine);
      }, startDelayMs);
      elapsedSec += n.dur * beatSec;
    });

    demoAttackGraceUntilRef.current = performance.now() + elapsedSec * 1000 + 500;
    window.setTimeout(() => {
      isDemoPlayingRef.current = false;
    }, elapsedSec * 1000 + 350);

    showToast(`🔊 正在依原調 BPM ${song.bpm} 示範本句節拍旋律...`);
  };

  const handleSkipPhrase = () => {
    const target = parsedNotes[noteIndex];
    if (!target) return;
    const curPhrase = target.phrase;
    let idx = noteIndex;
    let hp = monsterHp;
    while (idx < parsedNotes.length && parsedNotes[idx].phrase === curPhrase) {
      idx++;
      hp = Math.max(0, hp - 1);
    }
    setNoteIndex(idx);
    setMonsterHp(hp);
    if (idx >= parsedNotes.length) {
      completeCurrentRound(playlist, roundIndex);
    }
  };

  const handleToggleMic = async () => {
    if (micActive) {
      audioEngine.stopMic();
      setMicActive(false);
      showToast('🔇 已關閉麥克風');
    } else {
      const res = await audioEngine.startMic();
      if (res.ok) {
        setMicActive(true);
        if (res.reason !== 'already_active') {
          showToast('🎙️ 麥克風已就緒 (支援 E3–C6)！請對準目標音高發聲');
        }
      } else {
        setMicActive(false);
        showToast('🎹 未開啟麥克風，可直接使用下方虛擬鍵盤演奏！');
      }
    }
  };

  const handleGoHome = () => {
    audioEngine.stopMic();
    setMicActive(false);
    setScreen('screenStart');
  };

  const handleCycleOrientation = () => {
    const order: OrientationMode[] = ['auto', 'portrait', 'landscape'];
    const next = order[(order.indexOf(orientationMode) + 1) % order.length];
    setOrientationMode(next);
  };

  const currentSong = playlist[roundIndex] || null;
  const isBoss = playlist.length >= 10 && roundIndex === 9;
  const currentTarget = parsedNotes[noteIndex];
  const targetMidi = currentTarget ? currentTarget.midi + transpose : -1;

  return (
    <div className="app-shell">
      <TopHud
        screen={screen}
        roundIndex={roundIndex}
        totalRounds={playlist.length}
        totalScore={totalScore}
        orientationMode={orientationMode}
        onOpenAvatar={() => setStudioOpen(true)}
        onOpenJukebox={() => setJukeboxOpen(true)}
        onCycleOrientation={handleCycleOrientation}
        onOpenSettings={() => setSettingsOpen(true)}
        onGoHome={handleGoHome}
      />

      <StartLobby
        active={screen === 'screenStart'}
        avatar={avatar}
        cachedHeadImg={cachedHeadImg}
        playlistMode={playlistMode}
        soundMode={soundMode}
        customCount={playlistMode === 'custom' ? customSelectedIds.size : 0}
        onQuickPreset={handleQuickPreset}
        onOpenAvatarStudio={() => setStudioOpen(true)}
        onSelectPlaylistMode={handleSelectPlaylistMode}
        onOpenJukebox={() => setJukeboxOpen(true)}
        onSelectSoundMode={handleSelectSoundMode}
        onStartGame={() => launchMatch(buildPlaylistFromMode())}
      />

      <BattleScreen
        active={screen === 'screenBattle'}
        fxCanvasRef={fxCanvasRef}
        currentSong={currentSong}
        roundIndex={roundIndex}
        isBoss={isBoss}
        combo={combo}
        parsedNotes={parsedNotes}
        noteIndex={noteIndex}
        monsterHp={monsterHp}
        monsterMaxHp={monsterMaxHp}
        monsterExpr={monsterExpr}
        monsterBubble={monsterBubble}
        heroRecoil={heroRecoil}
        monsterShake={monsterShake}
        avatar={avatar}
        cachedHeadImg={cachedHeadImg}
        soundMode={soundMode}
        micActive={micActive}
        detectedNote={detectedNote}
        detectedCents={detectedCents}
        toleranceCents={toleranceCents}
        instLayout={instLayout}
        toneEngine={toneEngine}
        highOctaveShift={highOctaveShift}
        fSharpPedal={fSharpPedal}
        targetMidi={targetMidi}
        onToggleMic={handleToggleMic}
        onPlayDemo={handlePlayDemo}
        onSkipPhrase={handleSkipPhrase}
        onSetLayout={handleSetLayout}
        onCycleTone={handleCycleTone}
        onToggleFSharpPedal={() => {
          const next = !fSharpPedal;
          setFSharpPedal(next);
          showToast(next ? '♯ 已切換 F♯ 踏板（F 鍵/弦改為 F♯）' : '♮ 已切回 F♮ 本位音');
        }}
        onKeyPress={(midi) => {
          audioEngine.playNote(midi, 1.5, toneEngine);
          processDetectedPitch(midiToFreq(midi), true);
        }}
      />

      <ScorecardScreen
        active={screen === 'screenScore'}
        playlist={playlist}
        totalScore={totalScore}
        maxCombo={maxCombo}
        centsSamples={centsSamples}
        onStartSingleSong={handleStartSingleSong}
        onRestart={() => launchMatch([...playlist])}
        onGoHome={handleGoHome}
      />

      <JukeboxModal
        open={jukeboxOpen}
        selectedIds={customSelectedIds}
        onClose={() => setJukeboxOpen(false)}
        onToggleSong={(id, checked) => {
          setCustomSelectedIds((prev) => {
            const next = new Set(prev);
            if (checked) next.add(id);
            else next.delete(id);
            return next;
          });
        }}
        onSelectVisible={(songs, flag) => {
          setCustomSelectedIds((prev) => {
            const next = new Set(prev);
            songs.forEach((s) => {
              if (flag) next.add(s.id);
              else next.delete(s.id);
            });
            return next;
          });
        }}
        onStartSingleSong={handleStartSingleSong}
        onStartCustomPlaylist={handleStartCustomPlaylist}
      />

      <AvatarStudioModal
        open={studioOpen}
        initialAvatar={avatar}
        initialHeadImg={cachedHeadImg}
        soundMode={soundMode}
        onClose={() => setStudioOpen(false)}
        onApply={(nextAvatar, nextImg) => {
          setAvatar(nextAvatar);
          setCachedHeadImg(nextImg);
          try {
            localStorage.setItem(AVATAR_STORAGE_KEY, JSON.stringify(nextAvatar));
          } catch {
            // ignore
          }
          setStudioOpen(false);
          showToast(`✅ 已套用 ${getPalette(nextAvatar.species).name}（0° 直立無方框融入）！`);
        }}
        onToast={showToast}
      />

      <SettingsModal
        open={settingsOpen}
        theme={theme}
        orientationMode={orientationMode}
        toleranceCents={toleranceCents}
        octaveForgiving={octaveForgiving}
        transpose={transpose}
        noiseGate={noiseGate}
        onClose={() => setSettingsOpen(false)}
        onSetTheme={setTheme}
        onSetOrientation={setOrientationMode}
        onSetTolerance={setToleranceCents}
        onSetOctaveForgiving={setOctaveForgiving}
        onSetTranspose={setTranspose}
        onSetNoiseGate={setNoiseGate}
      />

      <Toast message={toastMsg} />
    </div>
  );
}
export default App;
