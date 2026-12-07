/**
 * Global inline SVG filter definitions for hand-drawn Sketch Boil (#boil-0..3)
 * and die-cut white vinyl sticker rims (#sticker-cutout).
 * Kept at 0x0 dimensions instead of display:none so Safari & Firefox resolve url(#id).
 */
export function SvgFilters() {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <defs>
        {[1, 2, 3, 4].map((seed, idx) => (
          <filter
            key={seed}
            id={`boil-${idx}`}
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.028"
              numOctaves={1}
              seed={seed}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={2.4}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        ))}

        <filter id="sticker-cutout" x="-12%" y="-12%" width="124%" height="124%">
          <feMorphology
            in="SourceAlpha"
            operator="dilate"
            radius={4}
            result="dilated"
          />
          <feFlood floodColor="#FFFDF9" result="paper" />
          <feComposite
            in="paper"
            in2="dilated"
            operator="in"
            result="border"
          />
          <feMerge>
            <feMergeNode in="border" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
