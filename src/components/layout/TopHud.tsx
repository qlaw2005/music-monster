import type { GameScreen, OrientationMode } from '../../types/game';

interface TopHudProps {
  screen: GameScreen;
  roundIndex: number;
  totalRounds: number;
  totalScore: number;
  orientationMode: OrientationMode;
  onOpenAvatar: () => void;
  onOpenJukebox: () => void;
  onCycleOrientation: () => void;
  onOpenSettings: () => void;
  onGoHome: () => void;
}

const ORIENT_LABELS: Record<OrientationMode, string> = {
  auto: '📱 自動',
  portrait: '📱 直向',
  landscape: '📟 橫向',
};

export function TopHud({
  screen,
  roundIndex,
  totalRounds,
  totalScore,
  orientationMode,
  onOpenAvatar,
  onOpenJukebox,
  onCycleOrientation,
  onOpenSettings,
  onGoHome,
}: TopHudProps) {
  const inBattle = screen === 'screenBattle';

  return (
    <header className="top-hud">
      <div className="hud-left">
        <div className="brand-pill">
          <span>🎵 Music Monster · 音準打怪獸</span>
          <span className="ver-badge">v4.2</span>
        </div>
        {inBattle && (
          <>
            <span id="hudRoundBadge" className="hud-stat">
              第 {roundIndex + 1}/{totalRounds} 關
            </span>
            <span id="hudScoreBadge" className="hud-stat">
              {totalScore.toLocaleString()} 分
            </span>
          </>
        )}
      </div>
      <div className="hud-right">
        <button
          id="btnHudAvatar"
          className="hud-btn btn-secondary"
          title="人像變身卡通動物"
          onClick={onOpenAvatar}
        >
          🎭 變身
        </button>
        <button
          id="btnHudJukebox"
          className="hud-btn btn-gold"
          title="自選點歌台 (全部 20 首)"
          onClick={onOpenJukebox}
        >
          🎶 選歌
        </button>
        <button
          id="btnHudOrient"
          className="hud-btn"
          title="切換直向/橫向"
          onClick={onCycleOrientation}
        >
          {ORIENT_LABELS[orientationMode]}
        </button>
        <button
          id="btnHudSettings"
          className="hud-btn"
          title="遊戲設定"
          onClick={onOpenSettings}
        >
          ⚙️
        </button>
        {screen !== 'screenStart' && (
          <button
            id="btnHudHome"
            className="hud-btn btn-ghost"
            title="返回主頁"
            onClick={onGoHome}
          >
            🏠
          </button>
        )}
      </div>
    </header>
  );
}
