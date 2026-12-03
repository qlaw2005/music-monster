import { useEffect, useRef, useState } from 'react';
import { drawSeamlessChibiHero } from '../../avatar/heroRenderer';
import { rebuildAnimalFurPortrait } from '../../avatar/portraitProcessor';
import { ANIMAL_PALETTES, getPalette } from '../../data/animalPalettes';
import type { AvatarConfig, EyePosition, SpeciesId } from '../../types/avatar';
import type { SoundMode } from '../../types/song';

interface AvatarStudioModalProps {
  open: boolean;
  initialAvatar: AvatarConfig;
  initialHeadImg: HTMLImageElement | null;
  soundMode: SoundMode;
  onClose: () => void;
  onApply: (avatar: AvatarConfig, headImg: HTMLImageElement | null) => void;
  onToast: (msg: string) => void;
}

const SPECIES_LIST: SpeciesId[] = ['usagi', 'hachiware', 'chiikawa', 'momonga'];

export function AvatarStudioModal({
  open,
  initialAvatar,
  initialHeadImg,
  soundMode,
  onClose,
  onApply,
  onToast,
}: AvatarStudioModalProps) {
  const [species, setSpecies] = useState<SpeciesId>(initialAvatar.species);
  const [likeness, setLikeness] = useState<number>(initialAvatar.likeness);
  const [zoom, setZoom] = useState<number>(initialAvatar.zoom);
  const [panX, setPanX] = useState<number>(initialAvatar.panX);
  const [panY, setPanY] = useState<number>(initialAvatar.panY);
  const [rotation, setRotation] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [eyeAdjustMode, setEyeAdjustMode] = useState<boolean>(false);
  const [leftEye, setLeftEye] = useState<EyePosition>(initialAvatar.leftEye);
  const [rightEye, setRightEye] = useState<EyePosition>(initialAvatar.rightEye);
  const [isWinking, setIsWinking] = useState<boolean>(initialAvatar.isWinking);
  const [winkSide, setWinkSide] = useState<'left' | 'right'>(initialAvatar.winkSide);
  const [eyeStatusText, setEyeStatusText] = useState<string>(
    '完全去除人類膚色 · 直立 0° 無傾角\n無方框自然融入公仔身體'
  );
  const [webcamOpen, setWebcamOpen] = useState<boolean>(false);

  const rawImgRef = useRef<HTMLImageElement | null>(null);
  const furPortraitRef = useRef<CanvasImageSource | null>(initialHeadImg);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const webcamVideoRef = useRef<HTMLVideoElement | null>(null);
  const webcamStreamRef = useRef<MediaStream | null>(null);
  const dragModeRef = useRef<'leftEye' | 'rightEye' | 'pan' | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
  });

  useEffect(() => {
    if (open) {
      setSpecies(initialAvatar.species);
      setLikeness(initialAvatar.likeness);
      setZoom(initialAvatar.zoom);
      setPanX(initialAvatar.panX);
      setPanY(initialAvatar.panY);
      setLeftEye({ ...initialAvatar.leftEye });
      setRightEye({ ...initialAvatar.rightEye });
      setIsWinking(initialAvatar.isWinking);
      setWinkSide(initialAvatar.winkSide);
      setEyeAdjustMode(false);
      furPortraitRef.current = initialHeadImg;
    } else {
      stopWebRTC();
    }
  }, [open, initialAvatar, initialHeadImg]);

  const stopWebRTC = () => {
    if (webcamStreamRef.current) {
      webcamStreamRef.current.getTracks().forEach((t) => t.stop());
      webcamStreamRef.current = null;
    }
    if (webcamVideoRef.current) {
      webcamVideoRef.current.srcObject = null;
    }
    setWebcamOpen(false);
  };

  const processRawImage = (
    img: HTMLImageElement,
    nextSpecies: SpeciesId,
    nextRot: number,
    nextFlip: boolean
  ) => {
    const res = rebuildAnimalFurPortrait(img, nextSpecies, nextRot, nextFlip);
    furPortraitRef.current = res.canvas;
    setLeftEye(res.leftEye);
    setRightEye(res.rightEye);
    setIsWinking(res.isWinking);
    setWinkSide(res.winkSide);
    setEyeStatusText(
      `已鎖定雙眼 (${res.isWinking ? '偵測到 Wink 眨眼 😉' : '雙眼張開 ✨'} · 直立 0°)\n已 100% 替換為${res.speciesName}毛色`
    );
  };

  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas || !open) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawSeamlessChibiHero(
      ctx,
      canvas.width,
      canvas.height,
      {
        species,
        likeness,
        zoom,
        panX,
        panY,
        leftEye,
        rightEye,
        isWinking,
        winkSide,
        headTiltRad: 0,
        headDataUrl: null,
        furColorizedPortrait: furPortraitRef.current,
        soundMode,
      },
      eyeAdjustMode
    );
  }, [
    open,
    species,
    likeness,
    zoom,
    panX,
    panY,
    leftEye,
    rightEye,
    isWinking,
    winkSide,
    eyeAdjustMode,
    soundMode,
    rotation,
    flipH,
  ]);

  const handleSelectSpecies = (sp: SpeciesId) => {
    setSpecies(sp);
    if (rawImgRef.current) {
      processRawImage(rawImgRef.current, sp, rotation, flipH);
    }
  };

  const handleRotate = (deg: number) => {
    const next = (rotation + deg + 360) % 360;
    setRotation(next);
    if (rawImgRef.current) {
      processRawImage(rawImgRef.current, species, next, flipH);
    }
  };

  const handleFlip = () => {
    const next = !flipH;
    setFlipH(next);
    if (rawImgRef.current) {
      processRawImage(rawImgRef.current, species, rotation, next);
    }
  };

  const handleClear = () => {
    rawImgRef.current = null;
    furPortraitRef.current = null;
    setRotation(0);
    setFlipH(false);
    setIsWinking(false);
    setEyeStatusText('已清除相片，恢復純卡通動物勇者外觀');
    onToast('🧹 已恢復純卡通動物造型');
  };

  const handleResetFineTune = () => {
    setLikeness(0.3);
    setZoom(1.0);
    setPanX(0);
    setPanY(0);
    setLeftEye({ x: 0.36, y: 0.45 });
    setRightEye({ x: 0.64, y: 0.45 });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        rawImgRef.current = img;
        setRotation(0);
        setFlipH(false);
        processRawImage(img, species, 0, false);
        onToast('✨ 已去除人類膚色並轉換為卡通動物毛色 (0° 直立)！');
      };
      img.src = String(ev.target?.result || '');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const toggleWebRTC = async () => {
    if (webcamOpen) {
      stopWebRTC();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      onToast('⚠️ 瀏覽器不支援網頁即時鏡頭，請使用「系統相機」按鈕');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } },
      });
      webcamStreamRef.current = stream;
      setWebcamOpen(true);
      window.setTimeout(() => {
        if (webcamVideoRef.current) {
          webcamVideoRef.current.srcObject = stream;
        }
      }, 40);
    } catch {
      onToast('⚠️ 無法開啟鏡頭，請改用「相簿選取」或「系統相機」');
    }
  };

  const captureWebRTC = () => {
    const video = webcamVideoRef.current;
    if (!video || !video.videoWidth) return;
    const cap = document.createElement('canvas');
    const size = Math.min(video.videoWidth, video.videoHeight);
    cap.width = size;
    cap.height = size;
    const cctx = cap.getContext('2d')!;
    cctx.translate(size, 0);
    cctx.scale(-1, 1);
    cctx.drawImage(
      video,
      (video.videoWidth - size) / 2,
      (video.videoHeight - size) / 2,
      size,
      size,
      0,
      0,
      size,
      size
    );
    const img = new Image();
    img.onload = () => {
      rawImgRef.current = img;
      setRotation(0);
      setFlipH(false);
      processRawImage(img, species, 0, false);
      stopWebRTC();
      onToast('📸 即時拍照成功！已套用 0° 直立卡通動物變身');
    };
    img.src = cap.toDataURL('image/png');
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const py = ((e.clientY - rect.top) / rect.height) * canvas.height;
    const cx = canvas.width * 0.48;
    const cy = canvas.height * 0.44;
    const headR = canvas.width * 0.275;

    if (eyeAdjustMode) {
      const lx = cx + (leftEye.x - 0.5) * headR * 2.05;
      const ly = cy + (leftEye.y - 0.5) * headR * 1.85;
      const rx = cx + (rightEye.x - 0.5) * headR * 2.05;
      const ry = cy + (rightEye.y - 0.5) * headR * 1.85;

      if (Math.hypot(px - lx, py - ly) < 22) dragModeRef.current = 'leftEye';
      else if (Math.hypot(px - rx, py - ry) < 22) dragModeRef.current = 'rightEye';
      else dragModeRef.current = null;
    } else {
      dragModeRef.current = 'pan';
      dragStartRef.current = { x: e.clientX, y: e.clientY, panX, panY };
    }
    canvas.setPointerCapture(e.pointerId);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragModeRef.current) return;
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();

    if (dragModeRef.current === 'leftEye' || dragModeRef.current === 'rightEye') {
      const px = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const py = ((e.clientY - rect.top) / rect.height) * canvas.height;
      const cx = canvas.width * 0.48;
      const cy = canvas.height * 0.44;
      const headR = canvas.width * 0.275;
      const normX = Math.max(0.18, Math.min(0.82, 0.5 + (px - cx) / (headR * 2.05)));
      const normY = Math.max(0.2, Math.min(0.76, 0.5 + (py - cy) / (headR * 1.85)));
      if (dragModeRef.current === 'leftEye') setLeftEye({ x: normX, y: normY });
      else setRightEye({ x: normX, y: normY });
    } else if (dragModeRef.current === 'pan') {
      const dx = Math.round(((e.clientX - dragStartRef.current.x) / rect.width) * 100);
      const dy = Math.round(((e.clientY - dragStartRef.current.y) / rect.height) * 100);
      setPanX(Math.max(-50, Math.min(50, dragStartRef.current.panX + dx)));
      setPanY(Math.max(-50, Math.min(50, dragStartRef.current.panY + dy)));
    }
  };

  const handleCanvasPointerUp = () => {
    dragModeRef.current = null;
  };

  const handleApply = () => {
    const portrait = furPortraitRef.current;
    let headDataUrl: string | null = null;
    if (portrait && portrait instanceof HTMLCanvasElement) {
      headDataUrl = portrait.toDataURL('image/png');
    } else if (portrait && portrait instanceof HTMLImageElement) {
      headDataUrl = portrait.src;
    }

    const nextAvatar: AvatarConfig = {
      species,
      likeness,
      zoom,
      panX,
      panY,
      leftEye: { ...leftEye },
      rightEye: { ...rightEye },
      isWinking,
      winkSide,
      headTiltRad: 0,
      headDataUrl,
    };

    if (headDataUrl) {
      const img = new Image();
      img.onload = () => {
        onApply(nextAvatar, img);
      };
      img.src = headDataUrl;
    } else {
      onApply(nextAvatar, null);
    }
  };

  const pal = getPalette(species);

  return (
    <div className={`modal-backdrop${open ? ' open' : ''}`} id="modalStudio">
      <div className="modal-card">
        <div className="modal-head">
          <span>🎭 人像變身卡通動物引擎 · v4.2（直立 0° 無傾角）</span>
          <button
            className="hud-btn"
            onClick={() => {
              stopWebRTC();
              onClose();
            }}
          >
            ✖
          </button>
        </div>
        <div className="modal-body">
          <div className="studio-layout">
            <div className="studio-preview-col">
              <canvas
                ref={previewCanvasRef}
                id="studioFullHeroCanvas"
                width={260}
                height={260}
                onPointerDown={handleCanvasPointerDown}
                onPointerMove={handleCanvasPointerMove}
                onPointerUp={handleCanvasPointerUp}
                onPointerCancel={handleCanvasPointerUp}
              />
              <div className="sampled-swatch-row">
                <span>臉部毛色:</span>
                <span className="swatch-dot" id="swatchFur" style={{ background: pal.furBase }} />
                <span>耳色:</span>
                <span className="swatch-dot" id="swatchEar" style={{ background: pal.earInner }} />
              </div>
              <span
                id="eyeStatusHint"
                style={{
                  fontSize: '10.5px',
                  color: 'var(--ink-sub)',
                  textAlign: 'center',
                  lineHeight: 1.35,
                  whiteSpace: 'pre-line',
                }}
              >
                {eyeStatusText}
              </span>
              <button
                className="hud-btn btn-primary"
                style={{ width: '100%', padding: '9px', fontSize: '13px' }}
                onClick={handleApply}
              >
                ✅ 套用此勇者出戰
              </button>
            </div>

            <div className="studio-controls-col">
              <div className="control-group">
                <div className="group-title">
                  <span>📸 自選相片或即時拍照（自動去方框融入公仔）</span>
                </div>
                <div className="chip-row">
                  <button
                    className="hud-btn btn-secondary"
                    onClick={() => galleryInputRef.current?.click()}
                  >
                    📁 相簿選取
                  </button>
                  <button
                    className="hud-btn btn-gold"
                    onClick={() => cameraInputRef.current?.click()}
                  >
                    📷 系統相機
                  </button>
                  <button className="hud-btn btn-primary" onClick={toggleWebRTC}>
                    🎥 網頁即時拍照
                  </button>
                </div>
                <div className="chip-row" style={{ marginTop: '2px' }}>
                  <button
                    className="hud-btn"
                    style={{ padding: '4px 8px', fontSize: '11px' }}
                    onClick={() => handleRotate(-90)}
                  >
                    ↺ 左轉90°
                  </button>
                  <button
                    className="hud-btn"
                    style={{ padding: '4px 8px', fontSize: '11px' }}
                    onClick={() => handleRotate(90)}
                  >
                    ↻ 右轉90°
                  </button>
                  <button
                    className="hud-btn"
                    style={{ padding: '4px 8px', fontSize: '11px' }}
                    onClick={handleFlip}
                  >
                    ⇄ 鏡像翻轉
                  </button>
                  <button
                    className={`hud-btn${eyeAdjustMode ? ' btn-gold' : ''}`}
                    id="btnToggleEyeAdjust"
                    style={{ padding: '4px 8px', fontSize: '11px' }}
                    onClick={() => {
                      const next = !eyeAdjustMode;
                      setEyeAdjustMode(next);
                      onToast(
                        next
                          ? '👁️ 請拖曳預覽圖上的 L / R 黃點對齊雙眼'
                          : '✅ 已鎖定眼睛座標'
                      );
                    }}
                  >
                    👁️ 微調眼睛位置
                  </button>
                  <button
                    className="hud-btn btn-ghost"
                    style={{ padding: '4px 8px', fontSize: '11px' }}
                    onClick={handleClear}
                  >
                    🧹 清除
                  </button>
                </div>

                <input
                  ref={galleryInputRef}
                  type="file"
                  id="fileGalleryInput"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleFile}
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  id="fileCameraInput"
                  accept="image/*"
                  capture="user"
                  style={{ display: 'none' }}
                  onChange={handleFile}
                />

                <div className={`webcam-box${webcamOpen ? ' active' : ''}`} id="webcamBox">
                  <video ref={webcamVideoRef} id="webcamVideo" autoPlay playsInline muted />
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="hud-btn btn-gold" onClick={captureWebRTC}>
                      📸 拍照並自動變身
                    </button>
                    <button className="hud-btn btn-ghost" onClick={stopWebRTC}>
                      關閉鏡頭
                    </button>
                  </div>
                </div>
              </div>

              <div className="control-group">
                <div className="group-title">
                  <span>🐾 選擇卡通動物（面容毛色、耳朵、身體與武器同步變換）</span>
                </div>
                <div className="chip-row" id="speciesChipRow">
                  {SPECIES_LIST.map((sp) => (
                    <button
                      key={sp}
                      className={`chip-btn${species === sp ? ' active' : ''}`}
                      onClick={() => handleSelectSpecies(sp)}
                    >
                      {ANIMAL_PALETTES[sp].name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-group">
                <div className="group-title">
                  <span>🎛️ 容貌特徵保留與位置對齊</span>
                  <button
                    className="hud-btn btn-ghost"
                    style={{ padding: '2px 7px', fontSize: '10.5px' }}
                    onClick={handleResetFineTune}
                  >
                    重置
                  </button>
                </div>
                <div className="slider-row">
                  <span>🧬 原有容貌特徵保留度</span>
                  <input
                    type="range"
                    id="rngLikeness"
                    min={0}
                    max={60}
                    value={Math.round(likeness * 100)}
                    onChange={(e) => setLikeness(Number(e.target.value) / 100)}
                  />
                  <span id="lblLikeness">{Math.round(likeness * 100)}%</span>
                </div>
                <div className="slider-row">
                  <span>🔍 人像縮放 (Zoom)</span>
                  <input
                    type="range"
                    id="rngZoom"
                    min={60}
                    max={220}
                    value={Math.round(zoom * 100)}
                    onChange={(e) => setZoom(Number(e.target.value) / 100)}
                  />
                  <span id="lblZoom">{zoom.toFixed(2)}x</span>
                </div>
                <div className="slider-row">
                  <span>↔️ 左右對齊 (Pan X)</span>
                  <input
                    type="range"
                    id="rngPanX"
                    min={-50}
                    max={50}
                    value={panX}
                    onChange={(e) => setPanX(Number(e.target.value))}
                  />
                  <span id="lblPanX">{panX}</span>
                </div>
                <div className="slider-row">
                  <span>↕️ 上下對齊 (Pan Y)</span>
                  <input
                    type="range"
                    id="rngPanY"
                    min={-50}
                    max={50}
                    value={panY}
                    onChange={(e) => setPanY(Number(e.target.value))}
                  />
                  <span id="lblPanY">{panY}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
