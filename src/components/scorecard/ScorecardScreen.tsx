import type { Song } from '../../types/song';

interface ScorecardScreenProps {
  active: boolean;
  playlist: Song[];
  totalScore: number;
  maxCombo: number;
  centsSamples: number[];
  onStartSingleSong: (id: string) => void;
  onRestart: () => void;
  onGoHome: () => void;
}

export function ScorecardScreen({
  active,
  playlist,
  totalScore,
  maxCombo,
  centsSamples,
  onStartSingleSong,
  onRestart,
  onGoHome,
}: ScorecardScreenProps) {
  const maxPossible = Math.max(1000, playlist.length * 1450);
  const normalized = Math.min(10000, Math.round((totalScore / maxPossible) * 10000));

  let rank = 'C';
  if (normalized >= 9500) rank = 'SSS';
  else if (normalized >= 8800) rank = 'SS';
  else if (normalized >= 8000) rank = 'S';
  else if (normalized >= 6800) rank = 'A';
  else if (normalized >= 5200) rank = 'B';

  const avgBias = centsSamples.length
    ? Math.round(centsSamples.reduce((a, b) => a + b, 0) / centsSamples.length)
    : 0;
  const biasDesc =
    avgBias > 5
      ? `平均偏高 +${avgBias} cents`
      : avgBias < -5
        ? `平均偏低 ${avgBias} cents`
        : `平均 ${avgBias} cents（音準極穩！）`;

  return (
    <main id="screenScore" className={`screen${active ? ' active' : ''}`}>
      <div className="start-scroll">
        <div className="hero-banner">
          <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary-dark)' }}>
            Music Monster v4.2 · 討伐戰績結算
          </div>
          <div className="rank-circle" id="finalRankBadge">
            {rank}
          </div>
          <h2 className="hero-title" id="finalScoreText">
            {normalized.toLocaleString()} / 10,000 分
          </h2>
          <p className="hero-sub" id="finalDiagnosisText">
            音準偏差診斷：{biasDesc} · 最高連擊 {maxCombo}
          </p>
        </div>

        <div className="card-box">
          <div className="section-label">
            <span>📊 曲目戰績回顧（點擊可單曲練習）</span>
          </div>
          <div id="scoreSongList" style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {playlist.map((song, i) => (
              <div key={`${song.id}-${i}`} className="song-item">
                <div className="song-item-info">
                  <div className="song-item-title">
                    {i + 1}. {song.title} — {song.artist}
                  </div>
                  <div className="song-item-meta">{song.lyric}</div>
                </div>
                <button className="hud-btn btn-secondary" onClick={() => onStartSingleSong(song.id)}>
                  🔁 單曲練習
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="action-row">
          <button className="btn-primary" onClick={onRestart}>
            🔄 再挑戰一次
          </button>
          <button className="btn-gold" onClick={onGoHome}>
            🏠 返回主選單
          </button>
        </div>
      </div>
    </main>
  );
}
