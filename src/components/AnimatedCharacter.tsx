import { useState } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { assetUrl } from '../utils/assetUrl';

interface AnimatedCharacterProps {
  src: string;
  alt: string;
  speechLines?: string[];
  className?: string;
  maxWidth?: number;
  variant?: 'owl' | 'bunny' | 'duo' | 'prop';
  priority?: boolean;
  bubblePosition?: 'top' | 'bottom';
}

export function AnimatedCharacter({
  src,
  alt,
  speechLines = [],
  className = '',
  maxWidth = 240,
  variant = 'owl',
  priority = false,
  bubblePosition = 'top',
}: AnimatedCharacterProps) {
  const [tapCount, setTapCount] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  const handleTap = () => {
    soundEngine.playStickerPop();
    if (speechLines.length > 0) {
      setTapCount((c) => c + 1);
      setShowBubble(true);
    }
  };

  const currentLine =
    speechLines.length > 0 ? speechLines[(tapCount - 1) % speechLines.length] : null;

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: `${maxWidth}px`,
        width: '100%',
      }}
    >
      {showBubble && currentLine && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'absolute',
            ...(bubblePosition === 'bottom'
              ? { top: 'calc(100% + 6px)' }
              : { bottom: 'calc(100% + 6px)' }),
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 12,
            background: '#FFFDF9',
            color: '#3D2C2E',
            border: '2px solid #4A3437',
            borderRadius: '18px',
            padding: '7px 13px',
            fontFamily: 'var(--font-hand)',
            fontSize: '1.08rem',
            lineHeight: 1.2,
            boxShadow: '0 6px 14px rgba(61, 44, 46, 0.16)',
            minWidth: '160px',
            maxWidth: '220px',
            width: 'max-content',
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          {currentLine}
          <span
            aria-hidden="true"
            style={
              bubblePosition === 'bottom'
                ? {
                    position: 'absolute',
                    top: '-7px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(45deg)',
                    width: '12px',
                    height: '12px',
                    background: '#FFFDF9',
                    borderLeft: '2px solid #4A3437',
                    borderTop: '2px solid #4A3437',
                  }
                : {
                    position: 'absolute',
                    bottom: '-7px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(45deg)',
                    width: '12px',
                    height: '12px',
                    background: '#FFFDF9',
                    borderRight: '2px solid #4A3437',
                    borderBottom: '2px solid #4A3437',
                  }
            }
          />
        </div>
      )}

      <button
        type="button"
        onClick={handleTap}
        aria-label={speechLines.length > 0 ? `${alt} — tap for a tiny note` : alt}
        style={{
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: speechLines.length > 0 ? 'pointer' : 'default',
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        {variant !== 'prop' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            style={{
              position: 'absolute',
              inset: '-8%',
              width: '116%',
              height: '116%',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            <path
              className="twinkle-star"
              d="M28 42 L31 50 L39 53 L31 56 L28 64 L25 56 L17 53 L25 50 Z"
              fill="#FFEAA7"
              stroke="#4A3437"
              strokeWidth="1.4"
            />
            <path
              className="twinkle-star"
              style={{ animationDelay: '1.2s' }}
              d="M170 28 C170 24, 163 22, 163 27 C163 32, 170 36, 170 38 C170 36, 177 32, 177 27 C177 22, 170 24, 170 28 Z"
              fill="#FFD6E0"
              stroke="#4A3437"
              strokeWidth="1.4"
            />
          </svg>
        )}

        <img
          src={assetUrl(src)}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`nano-sticker ${variant === 'prop' ? 'animate-float' : 'animate-breathe'}`}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            transition: 'transform 0.35s ease-out',
            transitionTimingFunction: 'var(--spring-ease)',
          }}
        />
      </button>

      {speechLines.length > 0 && !showBubble && (
        <span
          className="hand-note"
          style={{
            fontSize: '0.94rem',
            marginTop: '4px',
            padding: '2px 11px',
            borderRadius: '999px',
            background: 'rgba(255, 253, 249, 0.94)',
            border: '1.5px solid #4A3437',
            color: '#3D2C2E',
            boxShadow: '0 2px 6px rgba(20, 12, 30, 0.14)',
          }}
        >
          tap me ✨
        </span>
      )}
    </div>
  );
}
