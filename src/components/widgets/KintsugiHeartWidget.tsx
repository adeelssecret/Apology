import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../../audio/soundEngine';

interface KintsugiSeam {
  id: number;
  label: string;
  truth: string;
}

const HEART_PATH =
  'M120 212 C120 212 28 152 28 84 C28 48 56 26 88 26 C106 26 116 37 120 48 C124 37 134 26 152 26 C184 26 212 48 212 84 C212 152 120 212 120 212 Z';

const SEAM_PATHS = [
  { id: 1, d: 'M120 50 C114 78, 128 96, 120 124', labelPos: { x: 120, y: 84 } },
  { id: 2, d: 'M120 124 C92 118, 66 128, 42 108', labelPos: { x: 80, y: 118 } },
  { id: 3, d: 'M120 124 C146 116, 174 128, 198 106', labelPos: { x: 160, y: 118 } },
  { id: 4, d: 'M120 124 C104 148, 92 162, 74 172', labelPos: { x: 96, y: 154 } },
  { id: 5, d: 'M120 124 C134 150, 136 174, 120 198', labelPos: { x: 134, y: 168 } },
];

export function KintsugiHeartWidget({
  seams,
  heartPrompt,
  heartAllMendedText,
  emptySeamPanelPrompt,
  pourAllButton,
  motionPaused = false,
}: {
  seams: KintsugiSeam[];
  heartPrompt: string;
  heartAllMendedText: string;
  emptySeamPanelPrompt: string;
  pourAllButton: string;
  motionPaused?: boolean;
}) {
  const [mendedIds, setMendedIds] = useState<number[]>([]);
  const [activeNote, setActiveNote] = useState<KintsugiSeam | null>(null);
  const celebratedRef = useRef(false);
  const pourTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      pourTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    if (mendedIds.length === seams.length && !celebratedRef.current) {
      celebratedRef.current = true;
      soundEngine.playKintsugiChord();
      if (!motionPaused && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        confetti({
          particleCount: 42,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#F0B23A', '#FFEAA7', '#FFD6E0', '#FFFDF9'],
          disableForReducedMotion: true,
        });
      }
    }
  }, [mendedIds.length, seams.length, motionPaused]);

  const mendSeam = (id: number) => {
    const seamObj = seams.find((s) => s.id === id) ?? null;
    setActiveNote(seamObj);

    setMendedIds((prev) => {
      if (prev.includes(id)) {
        soundEngine.playStickerPop();
        return prev;
      }
      soundEngine.playMusicBoxNote();
      return [...prev, id];
    });
  };

  const pourAllGently = () => {
    pourTimersRef.current.forEach((t) => window.clearTimeout(t));
    pourTimersRef.current = [];
    seams.forEach((s, i) => {
      const tid = window.setTimeout(() => mendSeam(s.id), i * 160);
      pourTimersRef.current.push(tid);
    });
  };

  const allMended = mendedIds.length === seams.length;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '18px',
        alignItems: 'center',
      }}
    >
      {/* Interactive Kintsugi Porcelain Heart */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255, 253, 249, 0.95)',
          borderRadius: '24px',
          border: '2px solid #4A3437',
          padding: '14px 16px',
          boxShadow: 'var(--shadow-paper)',
        }}
      >
        <svg
          viewBox="0 0 240 230"
          role="img"
          aria-label="Kintsugi porcelain heart with five golden repair seams"
          onPointerMove={(e) => {
            if (e.buttons !== 1 && e.pointerType !== 'touch') return;
            e.stopPropagation();
          }}
          style={{
            width: '100%',
            maxWidth: '215px',
            height: 'auto',
            touchAction: 'none',
            overflow: 'visible',
          }}
        >
          <defs>
            <clipPath id="heart-interior-clip">
              <path d={HEART_PATH} />
            </clipPath>
            <filter id="gold-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d={HEART_PATH}
            fill={allMended ? '#FFF4EE' : '#FBF3EC'}
            style={{ transition: 'fill 0.5s ease' }}
          />

          <ellipse cx="64" cy="106" rx="12" ry="7" fill="#FFD6E0" opacity="0.7" />
          <ellipse cx="176" cy="106" rx="12" ry="7" fill="#FFD6E0" opacity="0.7" />

          <g clipPath="url(#heart-interior-clip)">
            {SEAM_PATHS.map((seam) => {
              const isGold = mendedIds.includes(seam.id);
              return (
                <g
                  key={seam.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    mendSeam(seam.id);
                  }}
                  onPointerEnter={(e) => {
                    if (e.buttons === 1 || e.pointerType === 'touch') {
                      e.stopPropagation();
                      mendSeam(seam.id);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <path d={seam.d} fill="none" stroke="transparent" strokeWidth="26" />
                  <path
                    d={seam.d}
                    fill="none"
                    stroke={isGold ? '#E6B25C' : '#685053'}
                    strokeWidth={isGold ? 5.5 : 3.2}
                    strokeLinecap="round"
                    strokeDasharray={isGold ? 'none' : '4 5'}
                    filter={isGold ? 'url(#gold-glow)' : undefined}
                    style={{ transition: 'stroke 0.4s ease, stroke-width 0.35s ease' }}
                  />
                </g>
              );
            })}
          </g>

          <path
            d={HEART_PATH}
            fill="none"
            stroke="#4A3437"
            strokeWidth="4.2"
            strokeLinejoin="round"
            style={{ pointerEvents: 'none' }}
          />

          {/* Interactive Bead Nodes with >=24px Hit Circles & Keyboard Access */}
          {SEAM_PATHS.map((seam) => {
            const isGold = mendedIds.includes(seam.id);
            const matchingSeam = seams.find((s) => s.id === seam.id);
            return (
              <g
                key={`bead-${seam.id}`}
                role="button"
                tabIndex={0}
                aria-pressed={isGold}
                aria-label={matchingSeam ? `Mend ${matchingSeam.label}` : `Mend seam ${seam.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  mendSeam(seam.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    mendSeam(seam.id);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <circle cx={seam.labelPos.x} cy={seam.labelPos.y} r={16} fill="transparent" />
                <circle
                  cx={seam.labelPos.x}
                  cy={seam.labelPos.y}
                  r={12}
                  fill={isGold ? '#F0B23A' : '#FFFDF9'}
                  stroke="#4A3437"
                  strokeWidth="2"
                />
                <text
                  x={seam.labelPos.x}
                  y={seam.labelPos.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#3D2C2E"
                  style={{ pointerEvents: 'none', fontFamily: 'var(--font-doodle)' }}
                >
                  {isGold ? '♥' : seam.id}
                </text>
              </g>
            );
          })}
        </svg>

        <span className="hand-note" style={{ fontSize: '1.04rem', color: '#60484B', textAlign: 'center' }}>
          {allMended
            ? heartAllMendedText
            : `${heartPrompt} (${mendedIds.length}/${seams.length} mended in gold)`}
        </span>
      </div>

      {/* Interactive Seam Buttons + Revealed Truth Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {seams.map((seam) => {
            const done = mendedIds.includes(seam.id);
            const selected = activeNote?.id === seam.id;
            return (
              <button
                key={seam.id}
                type="button"
                onClick={() => mendSeam(seam.id)}
                className={`cute-btn cute-btn-compact ${done ? 'cute-btn-gold' : ''}`}
                aria-pressed={done}
                style={{
                  borderColor: selected ? '#A53352' : '#4A3437',
                  boxShadow: selected ? '0 3px 0 #A53352' : undefined,
                }}
              >
                {done ? '✨' : '🪙'} {seam.label}
              </button>
            );
          })}
        </div>

        <div
          className="stitched-card"
          role="status"
          aria-live="polite"
          style={{
            padding: '14px 16px',
            minHeight: '96px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {activeNote ? (
            <>
              <span
                className="sticker-tag"
                style={{ fontSize: '0.78rem', color: '#A53352', marginBottom: '4px' }}
              >
                {activeNote.label}
              </span>
              <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.48, color: '#3D2C2E', fontWeight: 600 }}>
                {activeNote.truth}
              </p>
            </>
          ) : (
            <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.48, color: '#60484B' }}>
              {emptySeamPanelPrompt}
            </p>
          )}
        </div>

        {!allMended && (
          <button
            type="button"
            className="cute-btn cute-btn-compact"
            style={{ alignSelf: 'flex-start' }}
            onClick={pourAllGently}
          >
            {pourAllButton}
          </button>
        )}
      </div>
    </div>
  );
}
