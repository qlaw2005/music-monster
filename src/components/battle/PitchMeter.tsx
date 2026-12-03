interface PitchMeterProps {
  micActive: boolean;
  detectedNote: string;
  detectedCents: number;
  toleranceCents: number;
  onToggleMic: () => void;
}

export function PitchMeter({
  micActive,
  detectedNote,
  detectedCents,
  toleranceCents,
  onToggleMic,
}: PitchMeterProps) {
  const clamped = Math.max(-50, Math.min(50, detectedCents));
  const needleLeft = 50 + clamped;
  const zoneWidth = Math.min(96, toleranceCents * 2);

  return (
    <div className="pitch-strip">
      <div className="pitch-readout">
        <span id="micStatusDot">{micActive ? '🎙️' : '🔇'}</span>
        <span id="detectedNoteText">{detectedNote}</span>
        <span id="detectedCentsText" style={{ fontSize: '11px', color: 'var(--ink-sub)' }}>
          {detectedCents >= 0 ? `+${detectedCents}c` : `${detectedCents}c`}
        </span>
      </div>
      <div className="cents-track">
        <div
          className="cents-zone"
          id="centsToleranceZone"
          style={{ width: `${zoneWidth}%` }}
        />
        <div
          className="cents-needle"
          id="centsNeedle"
          style={{ left: `${needleLeft}%` }}
        />
      </div>
      <button
        id="btnToggleMic"
        className={`hud-btn ${micActive ? 'btn-primary' : 'btn-secondary'}`}
        style={{ padding: '3px 8px', fontSize: '11px' }}
        onClick={onToggleMic}
      >
        {micActive ? '🔴 關閉麥克風' : '開啟麥克風'}
      </button>
    </div>
  );
}
