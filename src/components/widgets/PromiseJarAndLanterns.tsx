import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../../audio/soundEngine';
import type { ZohaConfig } from '../../data/zohaConfig';

interface FloatingLantern {
  id: number;
  text: string;
}

export function PromiseJarAndLanterns({
  chapter7,
  motionPaused = false,
}: {
  chapter7: ZohaConfig['chapter7'];
  motionPaused?: boolean;
}) {
  const promises = chapter7.promiseJarNotes;
  const [jarIndex, setJarIndex] = useState(0);
  const [jarShaking, setJarShaking] = useState(false);
  const [draftWish, setDraftWish] = useState('');
  const [releasedNotice, setReleasedNotice] = useState(false);

  const hugWrapperRef = useRef<HTMLDivElement | null>(null);
  const hugRafRef = useRef<number | null>(null);
  const [hugSent, setHugSent] = useState(false);

  const [userLanterns, setUserLanterns] = useState<FloatingLantern[]>([]);

  const visibleLanterns: FloatingLantern[] = [
    ...chapter7.defaultLanterns.map((t, i) => ({ id: i + 1, text: t })),
    ...userLanterns,
  ];

  useEffect(() => {
    return () => {
      if (hugRafRef.current) {
        cancelAnimationFrame(hugRafRef.current);
        hugRafRef.current = null;
      }
    };
  }, []);

  const popPromise = () => {
    soundEngine.playMusicBoxNote();
    setJarShaking(true);
    setJarIndex((i) => (i + 1) % Math.max(1, promises.length));
    window.setTimeout(() => setJarShaking(false), 380);
  };

  const stopHoldHug = () => {
    if (hugRafRef.current) {
      cancelAnimationFrame(hugRafRef.current);
      hugRafRef.current = null;
    }
    if (!hugSent && hugWrapperRef.current) {
      hugWrapperRef.current.style.setProperty('--hug-p', '0');
    }
  };

  const startHoldHug = () => {
    if (hugSent) {
      soundEngine.playStickerPop();
      return;
    }
    const start = performance.now();
    const duration = 1250;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      if (hugWrapperRef.current) {
        hugWrapperRef.current.style.setProperty('--hug-p', p.toFixed(3));
      }
      if (p >= 1) {
        hugRafRef.current = null;
        setHugSent(true);
        soundEngine.playKintsugiChord();
        try {
          navigator.vibrate?.([25, 40, 50]);
        } catch {
          // ignore
        }
        if (!motionPaused && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          confetti({
            particleCount: 55,
            spread: 75,
            origin: { y: 0.65 },
            colors: ['#FFD6E0', '#FFEAA7', '#CBE4D3', '#E06C88'],
            disableForReducedMotion: true,
          });
        }
        return;
      }
      hugRafRef.current = requestAnimationFrame(tick);
    };

    hugRafRef.current = requestAnimationFrame(tick);
  };

  const releaseLantern = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftWish.trim();
    const displayText = trimmed || 'Peace & honesty from tonight';
    soundEngine.playMusicBoxNote(880);
    setUserLanterns((prev) => [...prev.slice(-2), { id: Date.now(), text: displayText }]);
    setDraftWish('');
    setReleasedNotice(true);
    window.setTimeout(() => setReleasedNotice(false), 2400);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Dedicated Visible Night-Sky Lantern Showcase Strip */}
      <div
        aria-live="polite"
        style={{
          borderRadius: '20px',
          border: '2px solid rgba(255, 234, 167, 0.45)',
          background: 'linear-gradient(180deg, #1A142D 0%, #312349 100%)',
          padding: '12px 16px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '10px',
          boxShadow: 'inset 0 0 28px rgba(244, 185, 66, 0.14)',
        }}
      >
        <span
          className="sticker-tag"
          style={{
            color: '#FFEAA7',
            fontSize: '0.8rem',
            marginRight: '4px',
            whiteSpace: 'nowrap',
            alignSelf: 'flex-start',
            paddingTop: '6px',
          }}
        >
          {chapter7.skyLanternsLabel}
        </span>
        {visibleLanterns.map((ln, idx) => (
          <div
            key={ln.id}
            className="lantern-bob"
            style={{
              background: 'linear-gradient(180deg, #FFF7DC 0%, #FFE494 100%)',
              color: '#2D1D20',
              padding: '6px 13px',
              borderRadius: '14px 14px 8px 8px',
              border: '1.5px solid #4A3437',
              fontFamily: 'var(--font-hand)',
              fontSize: '1.08rem',
              fontWeight: 700,
              boxShadow: '0 0 18px rgba(244, 185, 66, 0.45)',
              animationDelay: `${(idx % 3) * 0.55}s`,
            }}
          >
            🏮 {ln.text}
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {/* Left: Open Promise Jar */}
        <div
          className="paper-card-night"
          style={{
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="sticker-tag" style={{ color: '#A53352', fontSize: '0.82rem' }}>
              {chapter7.promiseJarLabel} ({(jarIndex % Math.max(1, promises.length)) + 1}/{promises.length})
            </span>
            <button
              type="button"
              className="cute-btn cute-btn-compact cute-btn-gold"
              onClick={popPromise}
              style={{
                transform: jarShaking ? 'rotate(-5deg) scale(1.06)' : undefined,
              }}
            >
              {chapter7.pullStarButton}
            </button>
          </div>

          <div
            className="stitched-card"
            role="status"
            aria-live="polite"
            style={{
              padding: '14px',
              background: '#FFF8EB',
              minHeight: '80px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <p className="hand-note" style={{ margin: 0, fontSize: '1.18rem', color: '#3D2C2E', lineHeight: 1.28 }}>
              “{promises[jarIndex % Math.max(1, promises.length)] ?? ''}”
            </p>
          </div>

          <div
            ref={hugWrapperRef}
            style={
              {
                '--hug-p': '0',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
              } as React.CSSProperties
            }
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '-8px',
                borderRadius: '999px',
                background: 'radial-gradient(circle, rgba(255,214,224,0.65), transparent 72%)',
                transform: 'scale(calc(0.9 + var(--hug-p) * 0.45))',
                opacity: 'calc(var(--hug-p) * 0.9)',
                pointerEvents: 'none',
              }}
            />
            <button
              type="button"
              className="cute-btn cute-btn-rose"
              onPointerDown={(e) => {
                e.stopPropagation();
                startHoldHug();
              }}
              onPointerUp={stopHoldHug}
              onPointerLeave={stopHoldHug}
              onPointerCancel={stopHoldHug}
              onBlur={stopHoldHug}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  startHoldHug();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  stopHoldHug();
                }
              }}
              style={{
                position: 'relative',
                zIndex: 2,
                width: '100%',
                touchAction: 'none',
                background: hugSent ? '#55966D' : undefined,
              }}
            >
              {hugSent ? chapter7.hugDoneButton : chapter7.hugPromptButton}
            </button>
          </div>
        </div>

        {/* Right: Night-Sky Boundary / Wish Lantern Form */}
        <form
          onSubmit={releaseLantern}
          className="paper-card-night"
          style={{
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div>
            <label
              htmlFor="zoha-lantern-input"
              className="doodle-heading"
              style={{ display: 'block', fontSize: '1.02rem', color: '#3D2C2E', marginBottom: '4px' }}
            >
              {chapter7.lanternFormTitle}
            </label>
            <p
              id="lantern-hint"
              style={{ margin: '0 0 8px', fontSize: '0.84rem', color: '#60484B', lineHeight: 1.42 }}
            >
              {chapter7.lanternFormHint}
            </p>
            <textarea
              id="zoha-lantern-input"
              aria-describedby="lantern-hint"
              rows={2}
              value={draftWish}
              onChange={(e) => setDraftWish(e.target.value)}
              placeholder={chapter7.lanternPlaceholder}
              style={{
                width: '100%',
                borderRadius: '14px',
                border: '2px solid #4A3437',
                padding: '9px 12px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                background: '#FFFDF9',
                color: '#3D2C2E',
                resize: 'vertical',
              }}
            />
          </div>

          <button type="submit" className="cute-btn cute-btn-gold" style={{ width: '100%' }}>
            {releasedNotice ? 'Lantern Floating in Sky ✨🏮' : chapter7.lanternSubmitButton}
          </button>
        </form>
      </div>
    </div>
  );
}
