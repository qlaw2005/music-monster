import { useState } from 'react';
import { ALL_SONGS } from '../../data';
import type { JukeboxFilter } from '../../types/game';
import type { Song } from '../../types/song';

interface JukeboxModalProps {
  open: boolean;
  selectedIds: Set<string>;
  onClose: () => void;
  onToggleSong: (id: string, checked: boolean) => void;
  onSelectVisible: (songs: Song[], flag: boolean) => void;
  onStartSingleSong: (id: string) => void;
  onStartCustomPlaylist: () => void;
}

export function JukeboxModal({
  open,
  selectedIds,
  onClose,
  onToggleSong,
  onSelectVisible,
  onStartSingleSong,
  onStartCustomPlaylist,
}: JukeboxModalProps) {
  const [filter, setFilter] = useState<JukeboxFilter>('all');

  const filteredSongs = ALL_SONGS.filter((s) =>
    filter === 'all' ? true : s.category === filter
  );

  return (
    <div className={`modal-backdrop${open ? ' open' : ''}`} id="modalJukebox">
      <div className="modal-card">
        <div className="modal-head">
          <span>🎼 自選點歌台（全部 20 首曲庫）</span>
          <button className="hud-btn" onClick={onClose}>
            ✖
          </button>
        </div>
        <div className="modal-body">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div className="jb-filter-tabs">
              <button
                className={`jb-tab${filter === 'all' ? ' active' : ''}`}
                id="jbTabAll"
                onClick={() => setFilter('all')}
              >
                全部 (20)
              </button>
              <button
                className={`jb-tab${filter === 'classic' ? ' active' : ''}`}
                id="jbTabClassic"
                onClick={() => setFilter('classic')}
              >
                經典原調 (5)
              </button>
              <button
                className={`jb-tab${filter === 'cantopop' ? ' active' : ''}`}
                id="jbTabCantopop"
                onClick={() => setFilter('cantopop')}
              >
                港樂曲庫 (15)
              </button>
            </div>
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
              <button className="hud-btn" onClick={() => onSelectVisible(filteredSongs, true)}>
                全選本頁
              </button>
              <button className="hud-btn" onClick={() => onSelectVisible(filteredSongs, false)}>
                清空
              </button>
              <button className="hud-btn btn-primary" onClick={onStartCustomPlaylist}>
                ☑️ 自訂歌單開戰 (<span id="jbSelectedNum">{selectedIds.size}</span>)
              </button>
            </div>
          </div>

          <div id="jukeboxList" style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {filteredSongs.map((song) => {
              const checked = selectedIds.has(song.id);
              const badgeClass =
                song.category === 'classic' ? 'cat-badge cat-classic' : 'cat-badge cat-canto';
              const badgeText = song.category === 'classic' ? '經典原調' : '香港廣東歌';
              return (
                <div key={song.id} className="song-item">
                  <input
                    type="checkbox"
                    checked={checked}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                    onChange={(e) => onToggleSong(song.id, e.target.checked)}
                  />
                  <div className="song-item-info">
                    <div className="song-item-title">
                      <span className={badgeClass}>{badgeText}</span> {song.title} — {song.artist}
                    </div>
                    <div className="song-item-meta">
                      {song.timeSig} · BPM {song.bpm} · {song.lyric}
                    </div>
                  </div>
                  <button
                    className="hud-btn btn-gold"
                    onClick={() => onStartSingleSong(song.id)}
                  >
                    🎤 即唱
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
