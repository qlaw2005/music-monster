import { useEffect, useRef } from 'react';
import { drawSeamlessChibiHero } from '../../avatar/heroRenderer';
import { renderMonsterCharacter } from '../../avatar/monsterRenderer';
import { getPalette } from '../../data/animalPalettes';
import type { AvatarConfig, SpeciesId } from '../../types/avatar';
import type { PlaylistMode, SoundMode } from '../../types/song';

interface StartLobbyProps {
  active: boolean;
  avatar: AvatarConfig;
  cachedHeadImg: HTMLImageElement | null;
  playlistMode: PlaylistMode;
  soundMode: SoundMode;
  customCount: number;
  onQuickPreset: (species: SpeciesId) => void;
  onOpenAvatarStudio: () => void;
  onSelectPlaylistMode: (mode: PlaylistMode) => void;
  onOpenJukebox: () => void;
  onSelectSoundMode: (mode: SoundMode) => void;
  onStartGame: () => void;
}

const PRESETS: { id: SpeciesId; label: string }[] = [
  { id: 'usagi', label: '🐰 兔仔' },
  { id: 'hachiware', label: '🐱 貓咪' },
  { id: 'chiikawa', label: '🐹 吉伊卡哇' },
  { id: 'momonga', label: '🐿️ 飛鼠小桃' },
];

export function StartLobby({
  active,
  avatar,
  cachedHeadImg,
  playlistMode,
  soundMode,
  customCount,
  onQuickPreset,
  onOpenAvatarStudio,
  onSelectPlaylistMode,
  onOpenJukebox,
  onSelectSoundMode,
  onStartGame,
}: StartLobbyProps) {
  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const monsterCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const hc = heroCanvasRef.current;
    if (hc) {
      const ctx = hc.getContext('2d');
      if (ctx) {
        drawSeamlessChibiHero(
          ctx,
          hc.width,
          hc.height,
          {
            ...avatar,
            headTiltRad: 0,
            furColorizedPortrait: cachedHeadImg,
            soundMode,
          },
          false
        );
      }
    }
    renderMonsterCharacter(monsterCanvasRef.current, 'normal', false);
  }, [avatar, cachedHeadImg, soundMode]);

  const pal = getPalette(avatar.species);

  return (
    <main id="screenStart" className={`screen${active ? ' active' : ''}`}>
      <div className="start-scroll">
        <div className="hero-banner">
          <div style={{ fontSize: '11.5px', fontWeight: 900, color: 'var(--primary-dark)' }}>
            Music Monster v4.2 · 5 首經典原調曲目（不轉調）+ 15 首精選香港廣東歌（共 20 首）
          </div>
          <h1 className="hero-title">
            🎤 Music Monster · 音準打怪獸{' '}
            <span className="ver-badge" style={{ fontSize: '13px', verticalAlign: 'middle' }}>
              v4.2
            </span>
          </h1>
          <p className="hero-sub">
            上傳自拍或即時拍照一秒變身萌寵勇者（70% 卡通動物 + 30% 原有容貌特徵），直立 0° 無傾角、無方框自然融入公仔身體！
          </p>

          <div className="avatar-showcase">
            <div className="showcase-card">
              <canvas ref={heroCanvasRef} id="lobbyHeroCanvas" width={176} height={176} />
              <span style={{ fontSize: '11.5px', fontWeight: 900 }} id="lobbyHeroLabel">
                勇者 · {pal.name}
              </span>
              <button
                className="hud-btn btn-primary"
                style={{ width: '100%', fontSize: '11.5px' }}
                onClick={onOpenAvatarStudio}
              >
                🎭 人像變身卡通動物
              </button>
              <div className="preset-mini-row">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    className={`preset-mini-btn${avatar.species === p.id ? ' active' : ''}`}
                    onClick={() => onQuickPreset(p.id)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ fontSize: '20px', fontWeight: 900 }}>VS</div>

            <div className="showcase-card">
              <canvas ref={monsterCanvasRef} id="lobbyMonsterCanvas" width={176} height={176} />
              <span style={{ fontSize: '11.5px', fontWeight: 900 }}>音準怪獸軍團</span>
              <span style={{ fontSize: '10.5px', color: 'var(--ink-sub)', textAlign: 'center' }}>
                原調精準節拍判定
                <br />
                唱準音高發射音符砲！
              </span>
            </div>
          </div>
        </div>

        <div className="card-box">
          <div className="section-label">
            <span>📀 1. 選擇歌單挑戰模式（20 首全曲庫：5 首經典原調 + 15 首港樂）</span>
            <span id="customPlaylistCount" style={{ fontSize: '11.5px', color: 'var(--primary-dark)' }}>
              {customCount > 0 ? `自訂已選 ${customCount} 首` : ''}
            </span>
          </div>
          <div className="mode-grid-5">
            <button
              id="modeClassic5"
              className={`mode-tile${playlistMode === 'classic5' ? ' selected' : ''}`}
              onClick={() => onSelectPlaylistMode('classic5')}
            >
              <span className="m-icon">🎼</span>
              <span className="m-name">經典原調 5 首精選</span>
              <span className="m-desc">莫札特奏鳴曲、永遠同在、Country Dance 等原調</span>
            </button>
            <button
              id="modeAll20"
              className={`mode-tile${playlistMode === 'all20' ? ' selected' : ''}`}
              onClick={() => onSelectPlaylistMode('all20')}
            >
              <span className="m-icon">🎲</span>
              <span className="m-name">全部 20 首隨機抽 10 首</span>
              <span className="m-desc">經典原調 + 港樂金曲混合洗牌 10 關</span>
            </button>
            <button
              id="modeCanto15"
              className={`mode-tile${playlistMode === 'canto15' ? ' selected' : ''}`}
              onClick={() => onSelectPlaylistMode('canto15')}
            >
              <span className="m-icon">🇭🇰</span>
              <span className="m-name">港樂 15 首隨機抽 10 首</span>
              <span className="m-desc">精選 2000–2024 廣東歌隨機 10 首挑戰</span>
            </button>
            <button
              id="modeClassicOpener"
              className={`mode-tile${playlistMode === 'classicOpener' ? ' selected' : ''}`}
              onClick={() => onSelectPlaylistMode('classicOpener')}
            >
              <span className="m-icon">🎄</span>
              <span className="m-name">經典開場</span>
              <span className="m-desc">《Lonely Christmas》打頭陣 + 隨機 9 首</span>
            </button>
            <button
              id="modeJukebox"
              className={`mode-tile${playlistMode === 'custom' ? ' selected' : ''}`}
              onClick={onOpenJukebox}
            >
              <span className="m-icon">🎤</span>
              <span className="m-name">自選點歌台</span>
              <span className="m-desc">分類篩選單曲即時開唱，或多選自訂歌單</span>
            </button>
          </div>
        </div>

        <div className="card-box">
          <div className="section-label">
            <span>🎹 2. 選擇演奏與收音方式</span>
            <span style={{ fontSize: '11px', color: 'var(--ink-sub)' }}>對戰中可隨時切換虛擬樂器</span>
          </div>
          <div className="mode-grid-3">
            <button
              id="playModeVocal"
              className={`mode-tile${soundMode === 'vocal' ? ' selected' : ''}`}
              onClick={() => onSelectSoundMode('vocal')}
            >
              <span className="m-icon">🎤</span>
              <span className="m-name">人聲演唱</span>
              <span className="m-desc">麥克風 YIN 即時收音 (E3–C6) + 虛擬樂器輔助</span>
            </button>
            <button
              id="playModePiano"
              className={`mode-tile${soundMode === 'piano' ? ' selected' : ''}`}
              onClick={() => onSelectSoundMode('piano')}
            >
              <span className="m-icon">🎹</span>
              <span className="m-name">史坦威三角鋼琴</span>
              <span className="m-desc">三弦微失諧共振、毛氈擊弦與音樂廳殘響</span>
            </button>
            <button
              id="playModeHarp"
              className={`mode-tile${soundMode === 'harp' ? ' selected' : ''}`}
              onClick={() => onSelectSoundMode('harp')}
            >
              <span className="m-icon">🪕</span>
              <span className="m-name">音樂會豎琴</span>
              <span className="m-desc">撥弦泛音衰減、紅藍琴弦滑奏</span>
            </button>
          </div>
        </div>

        <div className="action-row">
          <button
            id="btnStartGame"
            className="btn-primary"
            style={{ fontSize: '16px', padding: '13px' }}
            onClick={onStartGame}
          >
            🚀 開始音準大冒險
          </button>
          <button className="btn-gold" onClick={onOpenJukebox}>
            🎼 自選點歌台 (全部 20 首)
          </button>
        </div>
      </div>
    </main>
  );
}
