import { useEffect, useRef, useState } from 'react';
import type { ZohaConfig } from '../data/zohaConfig';
import { assetUrl } from '../utils/assetUrl';

function useDialogLightDismiss(
  dialogRef: React.RefObject<HTMLDialogElement | null>,
  isOpen: boolean,
  onClose: () => void
) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [dialogRef, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [dialogRef, onClose]);
}

export function ClosingLetterDialog({
  open,
  onClose,
  config,
}: {
  open: boolean;
  onClose: () => void;
  config: ZohaConfig;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useDialogLightDismiss(ref, open, onClose);
  const letter = config.chapter7.closingLetter;

  return (
    <dialog
      ref={ref}
      className="storybook-dialog"
      aria-labelledby="letter-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div
        className="paper-card"
        style={{
          padding: '22px 24px',
          border: 'none',
          borderRadius: '26px',
          maxHeight: '86dvh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '10px',
          }}
        >
          <div>
            <span className="sticker-tag" style={{ fontSize: '0.78rem', color: '#A53352' }}>
              {letter.badge}
            </span>
            <h1
              id="letter-dialog-title"
              className="title-storybook"
              style={{ fontSize: '1.6rem', marginTop: '4px', color: '#3D2C2E' }}
            >
              {letter.salutation}
            </h1>
          </div>

          <button
            type="button"
            className="cute-btn cute-btn-compact"
            onClick={() => ref.current?.close()}
          >
            Close letter <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.95rem', lineHeight: 1.56 }}>
          {letter.paragraphs.map((p, idx) => (
            <p key={idx} style={{ margin: 0, color: '#3D2C2E' }}>
              {p}
            </p>
          ))}

          <div
            className="stitched-card"
            style={{
              padding: '12px 14px',
              background: '#FFF8EB',
              marginTop: '2px',
            }}
          >
            <p className="hand-note" style={{ margin: 0, fontSize: '1.14rem', color: '#A53352' }}>
              {letter.personalPostscript}
            </p>
          </div>

          <p
            className="hand-note"
            style={{
              margin: '4px 0 0',
              fontSize: '1.24rem',
              whiteSpace: 'pre-line',
              color: '#3D2C2E',
              textAlign: 'right',
            }}
          >
            {letter.signature}
          </p>
        </div>
      </div>
    </dialog>
  );
}

export function VideoNoteDialog({
  open,
  onClose,
  config,
}: {
  open: boolean;
  onClose: () => void;
  config: ZohaConfig;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState(false);
  useDialogLightDismiss(ref, open, onClose);
  const vm = config.chapter6.videoMessage;

  useEffect(() => {
    if (!open && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="storybook-dialog"
      aria-labelledby="video-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div style={{ padding: '22px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <h1 id="video-dialog-title" className="title-storybook" style={{ fontSize: '1.4rem' }}>
            {vm.buttonLabel}
          </h1>
          <button
            type="button"
            className="cute-btn cute-btn-compact"
            onClick={() => ref.current?.close()}
          >
            Close video <span aria-hidden="true">✕</span>
          </button>
        </div>

        {vm.videoUrl && !videoError ? (
          <div style={{ textAlign: 'center' }}>
            <video
              ref={videoRef}
              controls
              playsInline
              src={assetUrl(vm.videoUrl)}
              onError={() => setVideoError(true)}
              style={{
                width: 'auto',
                maxWidth: '100%',
                maxHeight: '64dvh',
                marginInline: 'auto',
                display: 'block',
                borderRadius: '18px',
                border: '2px solid #4A3437',
                background: '#1E1930',
              }}
            />
            <p style={{ margin: '10px 0 0', fontSize: '0.92rem', color: '#60484B' }}>
              {vm.caption}
            </p>
          </div>
        ) : (
          <div
            className="stitched-card"
            style={{
              padding: '24px',
              textAlign: 'center',
              background: '#FFF8EB',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ fontSize: '2.2rem' }} aria-hidden="true">
              🎥
            </span>
            <p className="doodle-heading" style={{ fontSize: '1.08rem', color: '#A53352' }}>
              Video Unavailable
            </p>
            <p style={{ margin: 0, fontSize: '0.92rem', color: '#3D2C2E', lineHeight: 1.5 }}>
              The video file could not be loaded.
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}
