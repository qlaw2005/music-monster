import { useRef, useState } from 'react';
import type { InstrumentLayout, ToneEngine } from '../../types/song';

interface KeyDef {
  midi: number;
  name: string;
  sol: string;
}

interface BlackKeyDef {
  midi: number;
  name: string;
  afterWhiteIdx: number;
}

const WHITE_KEYS_LOW: KeyDef[] = [
  { midi: 52, name: 'E3', sol: 'Mi' },
  { midi: 53, name: 'F3', sol: 'Fa' },
  { midi: 55, name: 'G3', sol: 'Sol' },
  { midi: 57, name: 'A3', sol: 'La' },
  { midi: 59, name: 'B3', sol: 'Si' },
  { midi: 60, name: 'C4', sol: 'Do' },
  { midi: 62, name: 'D4', sol: 'Re' },
  { midi: 64, name: 'E4', sol: 'Mi' },
  { midi: 65, name: 'F4', sol: 'Fa' },
  { midi: 67, name: 'G4', sol: 'Sol' },
  { midi: 69, name: 'A4', sol: 'La' },
  { midi: 71, name: 'B4', sol: 'Si' },
  { midi: 72, name: 'C5', sol: 'Do' },
  { midi: 74, name: 'D5', sol: 'Re' },
  { midi: 76, name: 'E5', sol: 'Mi' },
  { midi: 77, name: 'F5', sol: 'Fa' },
];

const BLACK_KEYS_LOW: BlackKeyDef[] = [
  { midi: 54, name: 'F#3', afterWhiteIdx: 1 },
  { midi: 56, name: 'G#3', afterWhiteIdx: 2 },
  { midi: 58, name: 'A#3', afterWhiteIdx: 3 },
  { midi: 61, name: 'C#4', afterWhiteIdx: 5 },
  { midi: 63, name: 'D#4', afterWhiteIdx: 6 },
  { midi: 66, name: 'F#4', afterWhiteIdx: 8 },
  { midi: 68, name: 'G#4', afterWhiteIdx: 9 },
  { midi: 70, name: 'A#4', afterWhiteIdx: 10 },
  { midi: 73, name: 'C#5', afterWhiteIdx: 12 },
  { midi: 75, name: 'D#5', afterWhiteIdx: 13 },
];

const WHITE_KEYS_HIGH16: KeyDef[] = [
  { midi: 59, name: 'B3', sol: 'Si' },
  { midi: 60, name: 'C4', sol: 'Do' },
  { midi: 62, name: 'D4', sol: 'Re' },
  { midi: 64, name: 'E4', sol: 'Mi' },
  { midi: 65, name: 'F4', sol: 'Fa' },
  { midi: 67, name: 'G4', sol: 'Sol' },
  { midi: 69, name: 'A4', sol: 'La' },
  { midi: 71, name: 'B4', sol: 'Si' },
  { midi: 72, name: 'C5', sol: 'Do' },
  { midi: 74, name: 'D5', sol: 'Re' },
  { midi: 76, name: 'E5', sol: 'Mi' },
  { midi: 77, name: 'F5', sol: 'Fa' },
  { midi: 79, name: 'G5', sol: 'Sol' },
  { midi: 81, name: 'A5', sol: 'La' },
  { midi: 83, name: 'B5', sol: 'Si' },
  { midi: 84, name: 'C6', sol: 'Do' },
];

const WHITE_KEYS_C4_C6: KeyDef[] = [
  { midi: 60, name: 'C4', sol: 'Do' },
  { midi: 62, name: 'D4', sol: 'Re' },
  { midi: 64, name: 'E4', sol: 'Mi' },
  { midi: 65, name: 'F4', sol: 'Fa' },
  { midi: 67, name: 'G4', sol: 'Sol' },
  { midi: 69, name: 'A4', sol: 'La' },
  { midi: 71, name: 'B4', sol: 'Si' },
  { midi: 72, name: 'C5', sol: 'Do' },
  { midi: 74, name: 'D5', sol: 'Re' },
  { midi: 76, name: 'E5', sol: 'Mi' },
  { midi: 77, name: 'F5', sol: 'Fa' },
  { midi: 79, name: 'G5', sol: 'Sol' },
  { midi: 81, name: 'A5', sol: 'La' },
  { midi: 83, name: 'B5', sol: 'Si' },
  { midi: 84, name: 'C6', sol: 'Do' },
];

const BLACK_KEYS_C4_C6: BlackKeyDef[] = [
  { midi: 61, name: 'C#4', afterWhiteIdx: 0 },
  { midi: 63, name: 'D#4', afterWhiteIdx: 1 },
  { midi: 66, name: 'F#4', afterWhiteIdx: 3 },
  { midi: 68, name: 'G#4', afterWhiteIdx: 4 },
  { midi: 70, name: 'A#4', afterWhiteIdx: 5 },
  { midi: 73, name: 'C#5', afterWhiteIdx: 7 },
  { midi: 75, name: 'D#5', afterWhiteIdx: 8 },
  { midi: 78, name: 'F#5', afterWhiteIdx: 10 },
  { midi: 80, name: 'G#5', afterWhiteIdx: 11 },
  { midi: 82, name: 'A#5', afterWhiteIdx: 12 },
];

interface InstrumentDrawerProps {
  instLayout: InstrumentLayout;
  toneEngine: ToneEngine;
  highOctaveShift: boolean;
  fSharpPedal: boolean;
  targetMidi: number;
  onSetLayout: (layout: InstrumentLayout) => void;
  onCycleTone: () => void;
  onToggleFSharpPedal: () => void;
  onKeyPress: (midi: number) => void;
}

export function InstrumentDrawer({
  instLayout,
  toneEngine,
  highOctaveShift,
  fSharpPedal,
  targetMidi,
  onSetLayout,
  onCycleTone,
  onToggleFSharpPedal,
  onKeyPress,
}: InstrumentDrawerProps) {
  const [pressedMidi, setPressedMidi] = useState<number | null>(null);
  const isDraggingRef = useRef(false);
  const lastPluckedRef = useRef<number | null>(null);

  const fireKey = (midi: number) => {
    onKeyPress(midi);
    setPressedMidi(midi);
    window.setTimeout(() => {
      setPressedMidi((prev) => (prev === midi ? null : prev));
    }, 220);
  };

  const pluckAtPoint = (clientX: number, clientY: number) => {
    const el = document.elementFromPoint(clientX, clientY);
    const col = el?.closest('.harp-string-col') as HTMLElement | null;
    if (col && col.dataset.midi) {
      const midi = Number(col.dataset.midi);
      if (midi !== lastPluckedRef.current) {
        lastPluckedRef.current = midi;
        fireKey(midi);
      }
    }
  };

  const applyFSharpPedal = (keys: KeyDef[]): KeyDef[] => {
    if (!fSharpPedal) return keys;
    return keys.map((k) =>
      k.name.startsWith('F') && !k.name.includes('#')
        ? {
            midi: k.midi + 1,
            name: k.name.replace('F', 'F♯'),
            sol: 'Fi',
          }
        : k
    );
  };

  const base16 = highOctaveShift ? WHITE_KEYS_HIGH16 : WHITE_KEYS_LOW;
  const white16 = applyFSharpPedal(base16);
  const white25 = highOctaveShift ? WHITE_KEYS_C4_C6 : WHITE_KEYS_LOW;
  const black25 = highOctaveShift ? BLACK_KEYS_C4_C6 : BLACK_KEYS_LOW;

  return (
    <section className="inst-drawer">
      <div className="inst-toolbar">
        <div className="inst-tabs">
          <button
            className={`inst-tab${instLayout === 'piano16' ? ' active' : ''}`}
            id="tabInst16"
            onClick={() => onSetLayout('piano16')}
          >
            🎹 16鍵純白鍵
          </button>
          <button
            className={`inst-tab${instLayout === 'piano25' ? ' active' : ''}`}
            id="tabInst25"
            onClick={() => onSetLayout('piano25')}
          >
            🎹 25鍵黑白鍵
          </button>
          <button
            className={`inst-tab${instLayout === 'harp' ? ' active' : ''}`}
            id="tabInstHarp"
            onClick={() => onSetLayout('harp')}
          >
            🪕 音樂會豎琴
          </button>
        </div>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center', flexWrap: 'wrap' }}>
          {instLayout !== 'piano25' && (
            <button
              className={`inst-tab${fSharpPedal ? ' active' : ''}`}
              id="btnFSharpPedal"
              title="切換 F♮ / F♯ 踏板"
              onClick={onToggleFSharpPedal}
            >
              {fSharpPedal ? 'F♯ 升音' : 'F♮ 本位'}
            </button>
          )}
          <span id="rangeIndicatorBadge" style={{ fontSize: '10px', fontWeight: 800, color: 'var(--ink-sub)' }}>
            {highOctaveShift ? '高音音域 B3–C6' : '標準音域 E3–F5'}
          </span>
          <button className="inst-tab" id="btnSwitchTone" onClick={onCycleTone}>
            {toneEngine === 'piano' ? '音色：史坦威三角鋼琴' : '音色：音樂會豎琴'}
          </button>
        </div>
      </div>

      <div id="instrumentContainer">
        {instLayout === 'piano16' && (
          <div className="piano-16-grid">
            {white16.map((k) => (
              <button
                key={k.midi}
                data-midi={k.midi}
                className={`p-white-key${k.midi === targetMidi ? ' target-hint' : ''}${pressedMidi === k.midi ? ' pressed' : ''}`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  fireKey(k.midi);
                }}
              >
                <span>{k.name}</span>
                <span style={{ fontSize: '8px', opacity: 0.75 }}>{k.sol}</span>
              </button>
            ))}
          </div>
        )}

        {instLayout === 'piano25' && (
          <div className="piano-scroll">
            <div className="piano-25-container">
              {white25.map((k) => (
                <button
                  key={k.midi}
                  data-midi={k.midi}
                  className={`p-white-key${k.midi === targetMidi ? ' target-hint' : ''}${pressedMidi === k.midi ? ' pressed' : ''}`}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    fireKey(k.midi);
                  }}
                >
                  <span>{k.name}</span>
                  <span style={{ fontSize: '8.5px', opacity: 0.75 }}>{k.sol}</span>
                </button>
              ))}
              {black25.map((bk) => (
                <button
                  key={bk.midi}
                  data-midi={bk.midi}
                  className={`p-black-key${bk.midi === targetMidi ? ' target-hint' : ''}${pressedMidi === bk.midi ? ' pressed' : ''}`}
                  style={{ left: `${((bk.afterWhiteIdx + 1) / white25.length) * 100}%` }}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    fireKey(bk.midi);
                  }}
                >
                  {bk.name.replace('#', '♯')}
                </button>
              ))}
            </div>
          </div>
        )}

        {instLayout === 'harp' && (
          <div
            className="harp-bed"
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              lastPluckedRef.current = null;
              pluckAtPoint(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isDraggingRef.current) pluckAtPoint(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDraggingRef.current = false;
              lastPluckedRef.current = null;
            }}
            onPointerCancel={() => {
              isDraggingRef.current = false;
              lastPluckedRef.current = null;
            }}
          >
            {white16.map((k) => {
              const letter = k.name[0];
              const strClass = letter === 'C' ? ' str-c' : letter === 'F' ? ' str-f' : '';
              return (
                <div
                  key={k.midi}
                  data-midi={k.midi}
                  className={`harp-string-col${strClass}${k.midi === targetMidi ? ' target-hint' : ''}${pressedMidi === k.midi ? ' plucked' : ''}`}
                >
                  <div className="harp-wire" />
                  <span className="harp-lbl">{k.name}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
