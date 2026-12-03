import { BattleStage } from './BattleStage';
import { PitchMeter } from './PitchMeter';
import { StaffAndPills } from './StaffAndPills';
import { InstrumentDrawer } from './InstrumentDrawer';
import type { AvatarConfig } from '../../types/avatar';
import type { MonsterExpression } from '../../types/game';
import type { InstrumentLayout, ParsedNote, Song, SoundMode, ToneEngine } from '../../types/song';

interface BattleScreenProps {
  active: boolean;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  currentSong: Song | null;
  roundIndex: number;
  isBoss: boolean;
  combo: number;
  parsedNotes: ParsedNote[];
  noteIndex: number;
  monsterHp: number;
  monsterMaxHp: number;
  monsterExpr: MonsterExpression;
  monsterBubble: string | null;
  heroRecoil: boolean;
  monsterShake: boolean;
  avatar: AvatarConfig;
  cachedHeadImg: HTMLImageElement | null;
  soundMode: SoundMode;
  micActive: boolean;
  detectedNote: string;
  detectedCents: number;
  toleranceCents: number;
  instLayout: InstrumentLayout;
  toneEngine: ToneEngine;
  highOctaveShift: boolean;
  fSharpPedal: boolean;
  targetMidi: number;
  onToggleMic: () => void;
  onPlayDemo: () => void;
  onSkipPhrase: () => void;
  onSetLayout: (layout: InstrumentLayout) => void;
  onCycleTone: () => void;
  onToggleFSharpPedal: () => void;
  onKeyPress: (midi: number) => void;
}

export function BattleScreen({
  active,
  fxCanvasRef,
  currentSong,
  roundIndex,
  isBoss,
  combo,
  parsedNotes,
  noteIndex,
  monsterHp,
  monsterMaxHp,
  monsterExpr,
  monsterBubble,
  heroRecoil,
  monsterShake,
  avatar,
  cachedHeadImg,
  soundMode,
  micActive,
  detectedNote,
  detectedCents,
  toleranceCents,
  instLayout,
  toneEngine,
  highOctaveShift,
  fSharpPedal,
  targetMidi,
  onToggleMic,
  onPlayDemo,
  onSkipPhrase,
  onSetLayout,
  onCycleTone,
  onToggleFSharpPedal,
  onKeyPress,
}: BattleScreenProps) {
  const stageSongTitle = currentSong
    ? `${isBoss ? '👑 [魔王關] ' : ''}${currentSong.title} — ${currentSong.artist}`
    : 'Music Monster';
  const stageSongMeta = currentSong
    ? `${currentSong.timeSig} · BPM ${currentSong.bpm} · 連擊 ${combo}`
    : '';
  const monsterName = isBoss ? '魔王·音準大BOSS' : `音準怪獸 Lv.${roundIndex + 1}`;

  return (
    <main id="screenBattle" className={`screen${active ? ' active' : ''}`}>
      <div className="battle-wrap">
        <div className="battle-left-col">
          <BattleStage
            fxCanvasRef={fxCanvasRef}
            stageSongTitle={stageSongTitle}
            stageSongMeta={stageSongMeta}
            monsterHp={monsterHp}
            monsterMaxHp={monsterMaxHp}
            monsterName={monsterName}
            monsterExpr={monsterExpr}
            monsterBubble={monsterBubble}
            isBoss={isBoss}
            heroRecoil={heroRecoil}
            monsterShake={monsterShake}
            avatar={avatar}
            cachedHeadImg={cachedHeadImg}
            soundMode={soundMode}
          />

          <PitchMeter
            micActive={micActive}
            detectedNote={detectedNote}
            detectedCents={detectedCents}
            toleranceCents={toleranceCents}
            onToggleMic={onToggleMic}
          />

          <StaffAndPills
            lyric={currentSong?.lyric || ''}
            parsedNotes={parsedNotes}
            noteIndex={noteIndex}
            onPlayDemo={onPlayDemo}
            onSkipPhrase={onSkipPhrase}
          />
        </div>

        <div className="battle-right-col">
          <InstrumentDrawer
            instLayout={instLayout}
            toneEngine={toneEngine}
            highOctaveShift={highOctaveShift}
            fSharpPedal={fSharpPedal}
            targetMidi={targetMidi}
            onSetLayout={onSetLayout}
            onCycleTone={onCycleTone}
            onToggleFSharpPedal={onToggleFSharpPedal}
            onKeyPress={onKeyPress}
          />
        </div>
      </div>
    </main>
  );
}
