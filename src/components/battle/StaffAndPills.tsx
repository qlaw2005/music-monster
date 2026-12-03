import { formatBeatLabel } from '../../audio/musicTheory';
import type { ParsedNote } from '../../types/song';

interface StaffAndPillsProps {
  lyric: string;
  parsedNotes: ParsedNote[];
  noteIndex: number;
  onPlayDemo: () => void;
  onSkipPhrase: () => void;
}

const LETTER_STEPS: Record<string, number> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};

export function StaffAndPills({
  lyric,
  parsedNotes,
  noteIndex,
  onPlayDemo,
  onSkipPhrase,
}: StaffAndPillsProps) {
  const target = parsedNotes[noteIndex] || null;

  const phraseIndices: number[] = [];
  if (target) {
    parsedNotes.forEach((n, i) => {
      if (n.phrase === target.phrase) phraseIndices.push(i);
    });
  }

  const avgMidi = phraseIndices.length
    ? phraseIndices.reduce((acc, i) => acc + parsedNotes[i].midi, 0) / phraseIndices.length
    : 60;
  const maxMidi = phraseIndices.length
    ? Math.max(...phraseIndices.map((i) => parsedNotes[i].midi))
    : 60;
  const useBassClef = avgMidi < 59 && maxMidi < 67;

  const getDiatonicStep = (n: ParsedNote) =>
    (n.octave - 4) * 7 + (LETTER_STEPS[n.letter] ?? 0);

  const bottomStep = useBassClef ? -12 : 2;
  const lineSpacing = 9.5;
  const bottomY = 66;
  const startX = 95;
  const spanX = Math.min(76, 460 / Math.max(1, phraseIndices.length));

  return (
    <section className="staff-panel">
      <div className="lyric-row">
        <div className="lyric-text" id="lyricDisplay">
          {lyric}
        </div>
        <div className="lyric-actions">
          <button className="btn-gold" id="btnDemoMelody" onClick={onPlayDemo}>
            🔊 試聽旋律
          </button>
          <button className="btn-ghost" onClick={onSkipPhrase}>
            ⏭️ 跳過
          </button>
        </div>
      </div>

      <div className="staff-svg-box">
        <svg id="staffSvg" width="100%" height="100%" viewBox="0 0 600 88" preserveAspectRatio="none">
          {target && (
            <>
              {[0, 1, 2, 3, 4].map((l) => {
                const y = bottomY - l * lineSpacing;
                return (
                  <line
                    key={l}
                    x1="16"
                    y1={y}
                    x2="584"
                    y2={y}
                    stroke="var(--staff-line)"
                    strokeWidth="1.5"
                  />
                );
              })}

              <text
                x="22"
                y={useBassClef ? 52 : 60}
                fontSize="40"
                fill="var(--ink)"
                fontFamily="serif"
              >
                {useBassClef ? '𝄢' : '𝄞'}
              </text>

              {phraseIndices.map((idx, pos) => {
                const n = parsedNotes[idx];
                const stepDiff = getDiatonicStep(n) - bottomStep;
                const ny = bottomY - stepDiff * (lineSpacing / 2);
                const nx = startX + pos * spanX;
                const isCurrent = idx === noteIndex;
                const isDone = idx < noteIndex;
                const fill = isCurrent ? '#ffcf56' : isDone ? '#52c41a' : 'var(--primary)';
                const r = isCurrent ? 7.8 : 6.4;
                const stemUp = stepDiff < 4;
                const stemX = stemUp ? nx + r - 1 : nx - r + 1;
                const stemY2 = stemUp ? ny - 21 : ny + 21;

                return (
                  <g key={`${idx}-${n.note}`}>
                    {!useBassClef && stepDiff <= -2 && (
                      <line
                        x1={nx - 14}
                        y1={bottomY + lineSpacing}
                        x2={nx + 14}
                        y2={bottomY + lineSpacing}
                        stroke="var(--staff-line)"
                        strokeWidth="1.7"
                      />
                    )}
                    {!useBassClef && stepDiff >= 10 && (
                      <line
                        x1={nx - 14}
                        y1={bottomY - 10 * (lineSpacing / 2)}
                        x2={nx + 14}
                        y2={bottomY - 10 * (lineSpacing / 2)}
                        stroke="var(--staff-line)"
                        strokeWidth="1.7"
                      />
                    )}
                    {!useBassClef && stepDiff >= 12 && (
                      <line
                        x1={nx - 14}
                        y1={bottomY - 12 * (lineSpacing / 2)}
                        x2={nx + 14}
                        y2={bottomY - 12 * (lineSpacing / 2)}
                        stroke="var(--staff-line)"
                        strokeWidth="1.7"
                      />
                    )}
                    {n.sharp && (
                      <text
                        x={nx - 16}
                        y={ny + 4}
                        fontSize="13"
                        fontWeight="900"
                        fill="var(--primary-dark)"
                      >
                        ♯
                      </text>
                    )}
                    <line
                      x1={stemX}
                      y1={ny}
                      x2={stemX}
                      y2={stemY2}
                      stroke="var(--ink)"
                      strokeWidth="1.9"
                    />
                    <ellipse
                      cx={nx}
                      cy={ny}
                      rx={r * 1.18}
                      ry={r * 0.88}
                      transform={`rotate(-15 ${nx} ${ny})`}
                      fill={fill}
                      stroke="var(--ink)"
                      strokeWidth="1.9"
                    />
                    <text
                      x={nx}
                      y="84"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="900"
                      fill="var(--ink)"
                    >
                      {n.raw}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      </div>

      <div className="note-pills-row" id="notePillsRow">
        {phraseIndices.map((idx) => {
          const n = parsedNotes[idx];
          const cls =
            'note-pill' +
            (idx === noteIndex ? ' active' : idx < noteIndex ? ' done' : '');
          return (
            <div key={idx} className={cls}>
              <span>{n.raw}</span>
              <span className="sub-solfege">
                {n.solfege}·{formatBeatLabel(n.dur)}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
