import { useId } from 'react';

interface RoughTextProps {
  children: React.ReactNode;
  type: 'highlight' | 'underline' | 'circle';
  color?: string;
}

/**
 * Self-contained inline SVG hand-drawn highlight / underline / circle.
 * Anchored directly inside the text span so it stays 100% locked across horizontal scrolling.
 */
export function RoughText({ children, type, color = '#FFEAA7' }: RoughTextProps) {
  const uid = useId();

  if (type === 'highlight') {
    return (
      <span
        style={{
          position: 'relative',
          display: 'inline-block',
          isolation: 'isolate',
          padding: '0 4px',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-2px',
            right: '-2px',
            bottom: '3px',
            height: '58%',
            background: color,
            borderRadius: '8px 12px 6px 10px',
            transform: 'rotate(-0.8deg)',
            zIndex: -1,
            opacity: 0.92,
          }}
        />
        {children}
      </span>
    );
  }

  if (type === 'circle') {
    return (
      <span
        style={{
          position: 'relative',
          display: 'inline-block',
          whiteSpace: 'nowrap',
          padding: '0 8px',
        }}
      >
        {children}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 68"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: '-7px -8px',
            width: 'calc(100% + 16px)',
            height: 'calc(100% + 14px)',
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          <path
            d="M18 14 C 75 2, 162 2, 206 18 C 222 28, 212 52, 178 58 C 122 67, 42 66, 14 52 C -2 42, 4 19, 34 11"
            fill="none"
            stroke={color}
            strokeWidth="3.2"
            strokeLinecap="round"
            id={`circle-${uid}`}
          />
        </svg>
      </span>
    );
  }

  // underline
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 16"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: 0,
          bottom: '-5px',
          width: '100%',
          height: '11px',
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        <path
          d="M2 10 Q 48 3, 98 9 T 198 7"
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function DoodleArrow({
  className = '',
  color = '#4A3437',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 44"
      className={`doodle-boil ${className}`}
      style={{ width: '82px', height: '32px', overflow: 'visible' }}
    >
      <path
        d="M4 28 C 28 8, 62 10, 96 24"
        fill="none"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path
        d="M84 13 L99 25 L82 31"
        fill="none"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NightSkyDoodles({ variant = 'night' }: { variant?: 'night' | 'dusk' | 'day' }) {
  const starColor = variant === 'day' ? '#E06C88' : '#FFEAA7';
  const lineColor = variant === 'day' ? 'rgba(74,52,55,0.14)' : 'rgba(255,234,167,0.24)';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      <path
        d="M80 120 Q 260 55 420 140 T 790 110 T 1120 165"
        fill="none"
        stroke={lineColor}
        strokeWidth="2"
        strokeDasharray="5 9"
      />
      <path
        d="M110 590 Q 340 650 580 575 T 1090 615"
        fill="none"
        stroke={lineColor}
        strokeWidth="2"
        strokeDasharray="4 10"
      />

      {[
        { x: 112, y: 112, r: 6, delay: '0s' },
        { x: 295, y: 84, r: 4.5, delay: '0.8s' },
        { x: 930, y: 92, r: 6.5, delay: '1.3s' },
        { x: 1085, y: 158, r: 5, delay: '0.4s' },
        { x: 170, y: 585, r: 5.5, delay: '1.6s' },
        { x: 1030, y: 570, r: 6, delay: '1.1s' },
      ].map((st, idx) => (
        <g
          key={idx}
          className="twinkle-star"
          style={{
            transformOrigin: `${st.x}px ${st.y}px`,
            animationDelay: st.delay,
          }}
        >
          <path
            d={`M${st.x} ${st.y - st.r} L${st.x + st.r * 0.28} ${st.y - st.r * 0.28} L${st.x + st.r} ${st.y} L${st.x + st.r * 0.28} ${st.y + st.r * 0.28} L${st.x} ${st.y + st.r} L${st.x - st.r * 0.28} ${st.y + st.r * 0.28} L${st.x - st.r} ${st.y} L${st.x - st.r * 0.28} ${st.y - st.r * 0.28} Z`}
            fill={starColor}
          />
        </g>
      ))}
    </svg>
  );
}
