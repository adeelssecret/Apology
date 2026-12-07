import { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import type { RaindropItem } from '../../data/zohaConfig';

export function RaindropValidationCards({
  items,
  allOpenedMessage,
  onAllOpened,
}: {
  items: RaindropItem[];
  allOpenedMessage: string;
  onAllOpened?: () => void;
}) {
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const openedCount = Object.values(opened).filter(Boolean).length;

  useEffect(() => {
    if (items.length > 0 && openedCount === items.length) {
      onAllOpened?.();
    }
  }, [openedCount, items.length, onAllOpened]);

  const toggleCard = (id: string) => {
    soundEngine.playMusicBoxNote();
    setOpened((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '11px',
        }}
      >
        {items.map((item) => {
          const isFlipped = !!opened[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleCard(item.id)}
              aria-pressed={isFlipped}
              style={{
                textAlign: 'left',
                padding: '13px 16px',
                borderRadius: '20px',
                border: '2px solid #4A3437',
                background: isFlipped
                  ? 'linear-gradient(155deg, #FFFDF9 0%, #FFF4D6 100%)'
                  : 'linear-gradient(155deg, rgba(255,253,249,0.95) 0%, #E7EEF9 100%)',
                color: '#3D2C2E',
                cursor: 'pointer',
                boxShadow: isFlipped
                  ? '0 8px 20px rgba(240, 178, 58, 0.25)'
                  : '0 6px 16px rgba(25, 16, 38, 0.18)',
                transition: 'transform 0.3s ease-out, background 0.3s ease',
                transitionTimingFunction: 'var(--spring-ease)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span className="doodle-heading" style={{ fontSize: '0.98rem', color: isFlipped ? '#A53352' : '#3D2C2E' }}>
                  {isFlipped ? `✨ ${item.backTitle}` : `💧 ${item.frontTitle}`}
                </span>
                <span
                  className="sticker-tag"
                  style={{
                    fontSize: '0.72rem',
                    padding: '2px 9px',
                    borderRadius: '999px',
                    background: isFlipped ? '#FFEAA7' : '#CDE7FF',
                    border: '1.5px solid #4A3437',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {isFlipped ? 'Validated' : 'Tap ↻'}
                </span>
              </div>

              <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.44, color: isFlipped ? '#3D2C2E' : '#60484B' }}>
                {isFlipped ? item.backBody : item.frontPrompt}
              </p>
            </button>
          );
        })}
      </div>

      <p
        role="status"
        aria-live="polite"
        className="hand-note"
        style={{
          marginTop: '10px',
          marginBottom: 0,
          fontSize: '1.12rem',
          color: '#FFEAA7',
          textAlign: 'center',
        }}
      >
        {openedCount === items.length
          ? allOpenedMessage
          : `${openedCount} / ${items.length} unspoken hurts opened`}
      </p>
    </div>
  );
}
