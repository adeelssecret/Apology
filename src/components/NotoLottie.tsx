import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useEffect, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

interface NotoLottieProps {
  codepoint: string;
  fallbackEmoji: string;
  size?: number;
  label?: string;
  paused?: boolean;
}

export function NotoLottie({
  codepoint,
  fallbackEmoji,
  size = 44,
  label,
  paused = false,
}: NotoLottieProps) {
  const [reduced, setReduced] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (reduced || failed) {
    return (
      <span
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        style={{ fontSize: `${size * 0.72}px`, lineHeight: 1, display: 'inline-block' }}
      >
        {fallbackEmoji}
      </span>
    );
  }

  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
    >
      <DotLottieReact
        src={assetUrl(`lottie/${codepoint}.json`)}
        loop={!paused}
        autoplay={!paused}
        style={{ width: size, height: size }}
        dotLottieRefCallback={(dotLottie) => {
          if (!dotLottie) return;
          dotLottie.addEventListener('loadError', () => setFailed(true));
        }}
      />
    </span>
  );
}
