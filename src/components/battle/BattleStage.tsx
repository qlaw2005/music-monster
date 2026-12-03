import { useEffect, useRef } from 'react';
import { drawSeamlessChibiHero } from '../../avatar/heroRenderer';
import { renderMonsterCharacter } from '../../avatar/monsterRenderer';
import type { AvatarConfig } from '../../types/avatar';
import type { MonsterExpression } from '../../types/game';
import type { SoundMode } from '../../types/song';

interface BattleStageProps {
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  stageSongTitle: string;
  stageSongMeta: string;
  monsterHp: number;
  monsterMaxHp: number;
  monsterName: string;
  monsterExpr: MonsterExpression;
  monsterBubble: string | null;
  isBoss: boolean;
  heroRecoil: boolean;
  monsterShake: boolean;
  avatar: AvatarConfig;
  cachedHeadImg: HTMLImageElement | null;
  soundMode: SoundMode;
}

const ROLE_LABELS: Record<SoundMode, string> = {
  vocal: '勇者 · 人聲',
  piano: '勇者 · 史坦威鋼琴',
  harp: '勇者 · 音樂會豎琴',
};

export function BattleStage({
  fxCanvasRef,
  stageSongTitle,
  stageSongMeta,
  monsterHp,
  monsterMaxHp,
  monsterName,
  monsterExpr,
  monsterBubble,
  isBoss,
  heroRecoil,
  monsterShake,
  avatar,
  cachedHeadImg,
  soundMode,
}: BattleStageProps) {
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
  }, [avatar, cachedHeadImg, soundMode]);

  useEffect(() => {
    renderMonsterCharacter(monsterCanvasRef.current, monsterExpr, isBoss);
  }, [monsterExpr, isBoss]);

  const hpPct = Math.max(0, (monsterHp / Math.max(1, monsterMaxHp)) * 100);

  return (
    <section className="battle-stage" id="battleStage">
      <canvas ref={fxCanvasRef} id="fxCanvas" />

      <div className="stage-top-bar">
        <div className="song-badge-box">
          <div className="song-title-line" id="stageSongTitle">
            {stageSongTitle}
          </div>
          <div className="song-sub-line" id="stageSongMeta">
            {stageSongMeta}
          </div>
        </div>
        <div className="hp-wrap">
          <div className="hp-bar-outer">
            <div className="hp-bar-inner" id="monsterHpBar" style={{ width: `${hpPct}%` }} />
          </div>
          <div className="hp-text" id="monsterHpText">
            怪獸 HP: {monsterHp}/{monsterMaxHp}
          </div>
        </div>
      </div>

      <div className="fighters-arena">
        <div className={`fighter-slot${heroRecoil ? ' attack-recoil' : ''}`} id="heroSlot">
          <canvas
            ref={heroCanvasRef}
            id="battleHeroCanvas"
            className="fighter-canvas"
            width={192}
            height={192}
          />
          <span className="fighter-tag" id="heroRoleTag">
            {ROLE_LABELS[soundMode]}
          </span>
        </div>

        <div className={`fighter-slot${monsterShake ? ' hit-shake' : ''}`} id="monsterSlot">
          {monsterBubble && (
            <div className="monster-status-bubble" id="monsterBubble">
              {monsterBubble}
            </div>
          )}
          <canvas
            ref={monsterCanvasRef}
            id="battleMonsterCanvas"
            className="fighter-canvas"
            width={192}
            height={192}
          />
          <span className="fighter-tag" id="monsterNameTag">
            {monsterName}
          </span>
        </div>
      </div>
    </section>
  );
}
