import { useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';

interface HonestySwitchItem {
  id: string;
  oldHabitTime: string;
  oldHabitText: string;
  oldHabitReality: string;
  newHabitTitle: string;
  newHabitText: string;
}

interface WaxCommitmentItem {
  id: string;
  sealText: string;
  title: string;
  promise: string;
}

export function HonestySwitchesAndWax({
  switches,
  waxEnvelopes,
}: {
  switches: HonestySwitchItem[];
  waxEnvelopes: WaxCommitmentItem[];
}) {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [openedWax, setOpenedWax] = useState<Record<string, boolean>>({});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Accessible Night-Owl Honesty Switches */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '12px',
        }}
      >
        {switches.map((sw) => {
          const isHonest = !!flippedMap[sw.id];
          const switchId = `honesty-switch-${sw.id}`;
          return (
            <div
              key={sw.id}
              className="paper-card"
              style={{
                padding: '13px 15px',
                background: isHonest
                  ? 'linear-gradient(155deg, #FFFDF9 0%, #E7F6EC 100%)'
                  : 'linear-gradient(155deg, #FFFDF9 0%, #F7EFF8 100%)',
                transition: 'background 0.35s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap',
                  marginBottom: '10px',
                }}
              >
                <span
                  className="sticker-tag"
                  style={{
                    fontSize: '0.75rem',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    background: isHonest ? '#CBE4D3' : '#E5D9F2',
                    border: '1.5px solid #4A3437',
                    color: '#3D2C2E',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isHonest ? sw.newHabitTitle : sw.oldHabitTime}
                </span>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    minHeight: '36px',
                  }}
                >
                  <label
                    htmlFor={switchId}
                    style={{
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      color: '#3D2C2E',
                    }}
                  >
                    {isHonest ? 'Honest ON' : 'Flip to New'}
                  </label>
                  <input
                    id={switchId}
                    type="checkbox"
                    role="switch"
                    checked={isHonest}
                    onChange={(e) => {
                      soundEngine.playStickerPop();
                      setFlippedMap((prev) => ({ ...prev, [sw.id]: e.target.checked }));
                    }}
                    style={{
                      appearance: 'none',
                      WebkitAppearance: 'none',
                      width: '48px',
                      height: '28px',
                      borderRadius: '999px',
                      border: '2px solid #4A3437',
                      background: isHonest ? '#55966D' : '#D9CEDE',
                      position: 'relative',
                      cursor: 'pointer',
                      transition: 'background 0.25s ease',
                      accentColor: '#55966D',
                      margin: 0,
                    }}
                    className="cute-toggle-switch"
                  />
                </div>
              </div>

              {!isHonest ? (
                <div>
                  <p className="doodle-heading" style={{ fontSize: '1.06rem', color: '#60484B' }}>
                    {sw.oldHabitText}
                  </p>
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                    {sw.oldHabitReality}
                  </p>
                </div>
              ) : (
                <div>
                  <p className="doodle-heading" style={{ fontSize: '1.02rem', color: '#2E5C40' }}>
                    {sw.newHabitText}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Wax-Sealed Commitment Envelopes */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '10px',
        }}
      >
        {waxEnvelopes.map((env) => {
          const isOpen = !!openedWax[env.id];
          return (
            <button
              key={env.id}
              type="button"
              onClick={() => {
                soundEngine.playPaperRustle();
                setOpenedWax((prev) => ({ ...prev, [env.id]: !prev[env.id] }));
              }}
              aria-expanded={isOpen}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: '18px',
                border: '2px solid #4A3437',
                background: isOpen ? '#FFFDF9' : '#FDF0E6',
                color: '#3D2C2E',
                cursor: 'pointer',
                boxShadow: '0 6px 14px rgba(61, 44, 46, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                minHeight: '108px',
                justifyContent: 'space-between',
                transition: 'transform 0.3s ease-out',
                transitionTimingFunction: 'var(--spring-ease)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <strong className="doodle-heading" style={{ fontSize: '0.96rem' }}>
                  {env.title}
                </strong>
                <span
                  aria-hidden="true"
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isOpen ? '#CBE4D3' : '#D85A79',
                    color: isOpen ? '#3D2C2E' : '#FFFDF9',
                    border: '2px solid #4A3437',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {isOpen ? '✓' : env.sealText}
                </span>
              </div>

              {isOpen ? (
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.46, color: '#3D2C2E' }}>
                  {env.promise}
                </p>
              ) : (
                <span className="hand-note" style={{ fontSize: '1.05rem', color: '#A53352' }}>
                  Tap wax seal to break open & read 💌
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
