import { useRef, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import type { ZohaConfig } from '../../data/zohaConfig';

export function PeelRevealCard({
  peelCard,
}: {
  peelCard: ZohaConfig['chapter2']['peelCard'];
}) {
  const [peelProgress, setPeelProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromPointer = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = (rect.right - clientX) / Math.max(120, rect.width * 0.72);
    const clamped = Math.max(0, Math.min(1, raw));
    setPeelProgress(clamped);
    if (clamped >= 0.62 && !revealed) {
      setRevealed(true);
      setPeelProgress(1);
      soundEngine.playPaperRustle();
    }
  };

  const toggleReveal = () => {
    soundEngine.playPaperRustle();
    if (revealed) {
      setRevealed(false);
      setPeelProgress(0);
    } else {
      setRevealed(true);
      setPeelProgress(1);
    }
  };

  return (
    <div
      ref={trackRef}
      style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '2px solid #4A3437',
        background: '#221B36',
        boxShadow: '0 16px 36px rgba(10, 6, 20, 0.4)',
        minHeight: '238px',
      }}
    >
      {/* Underlying Truth Layer */}
      <div
        style={{
          padding: '20px 22px',
          background: 'linear-gradient(145deg, #272042 0%, #34264E 100%)',
          color: '#FFF9F2',
          minHeight: '238px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span
            className="sticker-tag"
            style={{
              background: 'rgba(255, 234, 167, 0.2)',
              color: '#FFEAA7',
              border: '1px solid rgba(255, 234, 167, 0.45)',
              borderRadius: '999px',
              padding: '4px 12px',
              fontSize: '0.78rem',
              whiteSpace: 'nowrap',
            }}
          >
            {peelCard.truthBadge}
          </span>
          {revealed && (
            <button
              type="button"
              className="cute-btn cute-btn-compact"
              onClick={toggleReveal}
              style={{
                background: 'rgba(255,255,255,0.14)',
                color: '#FFF9F2',
                borderColor: 'rgba(255,255,255,0.34)',
                boxShadow: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              {peelCard.foldBackButton}
            </button>
          )}
        </div>

        <div>
          <p
            className="doodle-heading"
            style={{
              fontSize: '1.22rem',
              color: '#FFD6E0',
              marginBottom: '8px',
            }}
          >
            {peelCard.truthHeadline}
          </p>
          <p
            style={{
              margin: 0,
              fontSize: '0.96rem',
              lineHeight: 1.55,
              color: '#F3EAF7',
            }}
          >
            {peelCard.truthParagraph}
          </p>
        </div>

        <div
          className="hand-note"
          style={{
            padding: '10px 14px',
            borderRadius: '14px',
            background: 'rgba(255, 214, 224, 0.12)',
            border: '1px dashed rgba(255, 214, 224, 0.45)',
            color: '#FFEAA7',
            fontSize: '1.1rem',
          }}
        >
          {peelCard.truthCallout}
        </div>
      </div>

      {/* Top Frosted "Goodnight" Veil That Peels Away */}
      {!revealed && (
        <div
          onPointerDown={(e) => {
            e.stopPropagation();
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromPointer(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            e.stopPropagation();
            updateFromPointer(e.clientX);
          }}
          onPointerUp={(e) => {
            e.stopPropagation();
            draggingRef.current = false;
            if (peelProgress < 0.62) {
              setPeelProgress(0);
            }
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
            setPeelProgress(0);
          }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, #FFFDF9 0%, #F7EFF8 100%)',
            color: '#3D2C2E',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateX(${-peelProgress * 102}%) rotate(${-peelProgress * 3.5}deg)`,
            transformOrigin: 'top left',
            transition: draggingRef.current ? 'none' : 'transform 0.4s ease-out',
            touchAction: 'none',
            userSelect: 'none',
            cursor: 'grab',
            boxShadow: '12px 0 28px rgba(0,0,0,0.28)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--ink-muted)',
              }}
            >
              {peelCard.fakeBubbleHeader}
            </span>
            <span
              className="sticker-tag"
              style={{
                background: '#E5D9F2',
                color: '#3D2C2E',
                padding: '3px 10px',
                borderRadius: '999px',
                fontSize: '0.78rem',
                border: '1.5px solid #4A3437',
              }}
            >
              {peelCard.dragCue}
            </span>
          </div>

          <div
            style={{
              background: '#CBE4D3',
              border: '2px solid #4A3437',
              borderRadius: '20px 20px 6px 20px',
              padding: '16px 20px',
              maxWidth: '340px',
              alignSelf: 'flex-end',
              boxShadow: '0 6px 14px rgba(61,44,46,0.1)',
            }}
          >
            <p className="doodle-heading" style={{ fontSize: '1.35rem', color: '#3D2C2E' }}>
              {peelCard.fakeMessageText}
            </p>
            <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: '#4A3437', opacity: 0.8 }}>
              {peelCard.fakeSubtext}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
            <span className="hand-note" style={{ fontSize: '1.08rem', color: '#60484B' }}>
              {peelCard.peelPrompt}
            </span>
            <button
              type="button"
              className="cute-btn cute-btn-rose"
              onClick={(e) => {
                e.stopPropagation();
                toggleReveal();
              }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {peelCard.peelButton}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
