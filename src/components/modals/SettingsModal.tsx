import type { OrientationMode, ThemeMode } from '../../types/game';

interface SettingsModalProps {
  open: boolean;
  theme: ThemeMode;
  orientationMode: OrientationMode;
  toleranceCents: number;
  octaveForgiving: boolean;
  transpose: number;
  noiseGate: number;
  onClose: () => void;
  onSetTheme: (theme: ThemeMode) => void;
  onSetOrientation: (mode: OrientationMode) => void;
  onSetTolerance: (cents: number) => void;
  onSetOctaveForgiving: (val: boolean) => void;
  onSetTranspose: (val: number) => void;
  onSetNoiseGate: (val: number) => void;
}

export function SettingsModal({
  open,
  theme,
  orientationMode,
  toleranceCents,
  octaveForgiving,
  transpose,
  noiseGate,
  onClose,
  onSetTheme,
  onSetOrientation,
  onSetTolerance,
  onSetOctaveForgiving,
  onSetTranspose,
  onSetNoiseGate,
}: SettingsModalProps) {
  return (
    <div className={`modal-backdrop${open ? ' open' : ''}`} id="modalSettings">
      <div className="modal-card">
        <div className="modal-head">
          <span>
            ⚙️ 遊戲與音準設定 <span className="ver-badge">v4.2</span>
          </span>
          <button className="hud-btn" onClick={onClose}>
            ✖
          </button>
        </div>
        <div className="modal-body">
          <div className="control-group">
            <div className="group-title">
              <span>🎨 視覺主題風格（隨時切換）</span>
            </div>
            <div className="chip-row">
              <button
                className={`chip-btn${theme === 'kawaii' ? ' active' : ''}`}
                id="themeBtnKawaii"
                onClick={() => onSetTheme('kawaii')}
              >
                🐰 吉伊卡哇粉彩繪本風
              </button>
              <button
                className={`chip-btn${theme === 'cyber' ? ' active' : ''}`}
                id="themeBtnCyber"
                onClick={() => onSetTheme('cyber')}
              >
                🌌 賽博霓虹夜店風
              </button>
            </div>
          </div>

          <div className="control-group">
            <div className="group-title">
              <span>📱 螢幕方向佈局</span>
            </div>
            <div className="chip-row">
              <button
                className={`chip-btn${orientationMode === 'auto' ? ' active' : ''}`}
                id="orientBtnAuto"
                onClick={() => onSetOrientation('auto')}
              >
                🔄 自動 Auto
              </button>
              <button
                className={`chip-btn${orientationMode === 'portrait' ? ' active' : ''}`}
                id="orientBtnPortrait"
                onClick={() => onSetOrientation('portrait')}
              >
                📱 直向 Portrait
              </button>
              <button
                className={`chip-btn${orientationMode === 'landscape' ? ' active' : ''}`}
                id="orientBtnLandscape"
                onClick={() => onSetOrientation('landscape')}
              >
                📟 橫向 Landscape
              </button>
            </div>
          </div>

          <div className="control-group">
            <div className="group-title">
              <span>🎯 音準判定容差</span>
            </div>
            <div className="chip-row">
              <button
                className={`chip-btn${toleranceCents === 20 ? ' active' : ''}`}
                id="tolBtnStrict"
                onClick={() => onSetTolerance(20)}
              >
                嚴格 (±20c)
              </button>
              <button
                className={`chip-btn${toleranceCents === 35 ? ' active' : ''}`}
                id="tolBtnNormal"
                onClick={() => onSetTolerance(35)}
              >
                標準 (±35c)
              </button>
              <button
                className={`chip-btn${toleranceCents === 50 ? ' active' : ''}`}
                id="tolBtnLoose"
                onClick={() => onSetTolerance(50)}
              >
                寬鬆 (±50c)
              </button>
            </div>
            <div className="slider-row" style={{ marginTop: '4px' }}>
              <span>八度寬容（高/低八度皆算命中）</span>
              <input
                type="checkbox"
                id="chkOctaveForgive"
                checked={octaveForgiving}
                onChange={(e) => onSetOctaveForgiving(e.target.checked)}
                style={{ width: '18px', height: '18px' }}
              />
            </div>
          </div>

          <div className="control-group">
            <div className="slider-row">
              <span>升降調移調（預設 0 原調）</span>
              <input
                type="range"
                id="rngTranspose"
                min={-5}
                max={5}
                value={transpose}
                onChange={(e) => onSetTranspose(Number(e.target.value))}
              />
              <span id="lblTranspose">
                {transpose === 0 ? '0 原調' : `${transpose > 0 ? `+${transpose}` : transpose} 半音`}
              </span>
            </div>
            <div className="slider-row">
              <span>麥克風噪音門檻</span>
              <input
                type="range"
                id="rngNoiseGate"
                min={5}
                max={60}
                value={noiseGate}
                onChange={(e) => onSetNoiseGate(Number(e.target.value))}
              />
              <span id="lblNoiseGate">{noiseGate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
