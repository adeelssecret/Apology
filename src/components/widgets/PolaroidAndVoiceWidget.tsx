import { useEffect, useRef, useState } from 'react';
import type { PolaroidMemory, ZohaConfig } from '../../data/zohaConfig';
import { soundEngine } from '../../audio/soundEngine';
import { assetUrl } from '../../utils/assetUrl';

function PolaroidCard({
  memory,
  onFlip,
}: {
  memory: PolaroidMemory;
  onFlip?: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const toggle = () => {
    soundEngine.playPaperRustle();
    setFlipped((f) => !f);
    onFlip?.();
  };

  return (
    <div
      className={`washi-tape washi-${memory.tapeTone} flip-perspective`}
      style={{
        width: '100%',
        maxWidth: '206px',
        marginInline: 'auto',
        transform: `rotate(${memory.tiltDeg}deg)`,
        transition: 'transform 0.35s ease-out',
      }}
    >
      <button
        type="button"
        onClick={toggle}
        aria-pressed={flipped}
        aria-label={`${memory.frontCaption} — tap to flip Polaroid`}
        style={{
          width: '100%',
          padding: 0,
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'block',
        }}
      >
        <div className="flip-inner" data-flipped={flipped}>
          {/* Front Face: Tailored 9:16 Portrait Frame */}
          <div
            className="flip-face"
            style={{
              background: '#FFFDF9',
              padding: '9px 9px 11px',
              borderRadius: '8px',
              border: '2px solid #4A3437',
              boxShadow: 'var(--shadow-paper)',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '9 / 16',
                borderRadius: '5px',
                overflow: 'hidden',
                border: '1.5px solid rgba(74, 52, 55, 0.18)',
                background:
                  'linear-gradient(145deg, #FFF1F4 0%, #FFF7E4 55%, #EAF5EE 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {memory.imageUrl && !imgFailed ? (
                <img
                  src={assetUrl(memory.imageUrl)}
                  alt={memory.frontCaption}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block',
                  }}
                />
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '10px', textAlign: 'center' }}>
                  <span style={{ fontSize: '1.75rem' }} aria-hidden="true">
                    📸
                  </span>
                  <span
                    className="sticker-tag"
                    style={{ fontSize: '0.76rem', color: '#A53352', fontWeight: 700 }}
                  >
                    {memory.placeholderLabel}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: '#60484B' }}>
                    (Add photo in zohaConfig.ts)
                  </span>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '6px' }}>
              <span className="hand-note" style={{ fontSize: '0.96rem', color: '#3D2C2E', lineHeight: 1.12 }}>
                {memory.frontCaption}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', flexShrink: 0, fontWeight: 700 }}>
                ↻
              </span>
            </div>
          </div>

          {/* Back Face: Auto-matches 9:16 Polaroid Height */}
          <div
            className="flip-face flip-back"
            style={{
              background: '#FFF9F0',
              padding: '16px 14px',
              borderRadius: '8px',
              border: '2px solid #4A3437',
              boxShadow: 'var(--shadow-paper)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
              <span
                className="sticker-tag"
                style={{
                  fontSize: '0.72rem',
                  background: '#FFEAA7',
                  border: '1.5px solid #4A3437',
                  borderRadius: '999px',
                  padding: '2px 8px',
                }}
              >
                {memory.dateLabel}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                flip ↻
              </span>
            </div>

            <p className="hand-note" style={{ fontSize: '1.12rem', lineHeight: 1.3, color: '#3D2C2E', margin: 0 }}>
              {memory.backNote}
            </p>

            <span style={{ fontSize: '0.74rem', color: '#A53352', fontWeight: 700 }}>
              ♥ Real memory kept here
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

export function PolaroidAndVoiceWidget({
  config,
  onOpenVideo,
}: {
  config: ZohaConfig;
  onOpenVideo: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previewTimerRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const [previewMsg, setPreviewMsg] = useState<string | null>(null);

  useEffect(() => {
    const audioEl = audioRef.current;
    return () => {
      if (previewTimerRef.current) window.clearTimeout(previewTimerRef.current);
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (config.chapter6.voiceNote.audioUrl && !audioFailed && audio) {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        audio.play().catch(() => setAudioFailed(true));
        setPlaying(true);
      }
      return;
    }

    if (playing) {
      if (previewTimerRef.current) window.clearTimeout(previewTimerRef.current);
      setPlaying(false);
      setPreviewMsg(null);
      return;
    }

    setPlaying(true);
    setPreviewMsg(
      soundEngine.isEnabled()
        ? 'Playing gentle placeholder chime — drop voice note when ready!'
        : 'Voice note placeholder active (turn Chimes On above or drop audio in public/personal/)'
    );
    soundEngine.playKintsugiChord();
    if (previewTimerRef.current) window.clearTimeout(previewTimerRef.current);
    previewTimerRef.current = window.setTimeout(() => {
      setPlaying(false);
    }, 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* 9:16 Portrait Polaroid Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(156px, 1fr))',
          gap: '16px',
          paddingTop: '10px',
          alignItems: 'start',
        }}
      >
        {config.chapter6.memories.map((mem) => (
          <PolaroidCard key={mem.id} memory={mem} />
        ))}
      </div>

      {/* Vinyl Voice Note & Video Strip */}
      <div
        className="paper-card"
        style={{
          padding: '13px 18px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          background: 'linear-gradient(135deg, #FFFDF9 0%, #FFF2F5 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 280px' }}>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause voice note' : 'Play voice note'}
            className={playing ? 'vinyl-spinning' : undefined}
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              border: '2.5px solid #4A3437',
              background:
                'radial-gradient(circle, #FFD6E0 0 24%, #4A3437 25% 27%, #2E2326 28% 100%)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              boxShadow: '0 6px 14px rgba(61,44,46,0.2)',
            }}
          >
            <span
              style={{
                fontSize: '0.85rem',
                color: '#3D2C2E',
                fontWeight: 800,
                background: '#FFFDF9',
                borderRadius: '50%',
                width: '22px',
                height: '22px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {playing ? '❚❚' : '▶'}
            </span>
          </button>

          {config.chapter6.voiceNote.audioUrl && !audioFailed && (
            <audio
              ref={audioRef}
              src={assetUrl(config.chapter6.voiceNote.audioUrl)}
              onError={() => {
                setAudioFailed(true);
                setPlaying(false);
              }}
              onEnded={() => setPlaying(false)}
            />
          )}

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <strong className="doodle-heading" style={{ fontSize: '0.98rem' }}>
                {config.chapter6.voiceNote.trackTitle}
              </strong>
              <span
                style={{
                  fontSize: '0.74rem',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: '#FFEAA7',
                  border: '1px solid #4A3437',
                  fontWeight: 700,
                }}
              >
                {config.chapter6.voiceNote.durationLabel}
              </span>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '0.84rem', lineHeight: 1.4, color: '#60484B' }}>
              {previewMsg ?? config.chapter6.voiceNote.transcript}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="cute-btn cute-btn-rose" onClick={togglePlay}>
            {playing ? 'Pause Voice Note' : 'Play Voice Note 🎵'}
          </button>
          <button
            type="button"
            className="cute-btn"
            onClick={() => {
              if (playing && audioRef.current) {
                audioRef.current.pause();
                setPlaying(false);
              }
              soundEngine.playStickerPop();
              onOpenVideo();
            }}
          >
            {config.chapter6.videoMessage.videoUrl
              ? `${config.chapter6.videoMessage.buttonLabel} 🎥`
              : 'Personal Video Note Slot 🎥'}
          </button>
        </div>
      </div>
    </div>
  );
}
