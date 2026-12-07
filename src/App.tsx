import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  SpeakerHigh,
  SpeakerSlash,
} from '@phosphor-icons/react';
import { soundEngine } from './audio/soundEngine';
import { AnimatedCharacter } from './components/AnimatedCharacter';
import { DoodleArrow, NightSkyDoodles, RoughText } from './components/DoodleAccents';
import { NotoLottie } from './components/NotoLottie';
import { SparkleCursor } from './components/SparkleCursor';
import {
  ClosingLetterDialog,
  VideoNoteDialog,
} from './components/StorybookDialogs';
import { SvgFilters } from './components/SvgFilters';
import { HonestySwitchesAndWax } from './components/widgets/HonestySwitchesAndWax';
import { KintsugiHeartWidget } from './components/widgets/KintsugiHeartWidget';
import { PeelRevealCard } from './components/widgets/PeelRevealCard';
import { PolaroidAndVoiceWidget } from './components/widgets/PolaroidAndVoiceWidget';
import { PromiseJarAndLanterns } from './components/widgets/PromiseJarAndLanterns';
import { RaindropValidationCards } from './components/widgets/RaindropValidationCards';
import {
  DEFAULT_ZOHA_CONFIG,
  resolveZohaConfig,
} from './data/zohaConfig';

const TOTAL_CHAPTERS = 7;

function joinWithSpace(before: string, after: string): string {
  if (!before || !after) return '';
  return /\s$/.test(before) ? '' : ' ';
}

export function App() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const wheelTargetRef = useRef<number | null>(null);
  const wheelRafRef = useRef<number | null>(null);
  const activeChapterRef = useRef(0);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);

  const config = resolveZohaConfig(DEFAULT_ZOHA_CONFIG);

  const chaptersMeta = [
    { id: 'ch-1', short: config.chapter1.navTitle, theme: 'night' as const },
    { id: 'ch-2', short: config.chapter2.navTitle, theme: 'night' as const },
    { id: 'ch-3', short: config.chapter3.navTitle, theme: 'dusk' as const },
    { id: 'ch-4', short: config.chapter4.navTitle, theme: 'dusk' as const },
    { id: 'ch-5', short: config.chapter5.navTitle, theme: 'day' as const },
    { id: 'ch-6', short: config.chapter6.navTitle, theme: 'day' as const },
    { id: 'ch-7', short: config.chapter7.navTitle, theme: 'night' as const },
  ];

  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lampLit, setLampLit] = useState(false);
  const [skyBrightened, setSkyBrightened] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  const [letterOpen, setLetterOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    activeChapterRef.current = activeChapter;
  }, [activeChapter]);

  useEffect(() => {
    document.body.dataset.motionPaused = motionPaused ? 'true' : 'false';
  }, [motionPaused]);

  const scrollToChapter = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const clamped = Math.max(0, Math.min(TOTAL_CHAPTERS - 1, index));
    const targetLeft = clamped * scroller.clientWidth;

    if (wheelRafRef.current) {
      cancelAnimationFrame(wheelRafRef.current);
      wheelRafRef.current = null;
    }
    wheelTargetRef.current = null;

    if (programmaticTimerRef.current) {
      window.clearTimeout(programmaticTimerRef.current);
    }
    programmaticTargetRef.current = clamped;
    programmaticTimerRef.current = window.setTimeout(() => {
      programmaticTargetRef.current = null;
    }, 650);

    setActiveChapter(clamped);
    activeChapterRef.current = clamped;

    const targetSlide = slideRefs.current[clamped];
    if (targetSlide) targetSlide.scrollTop = 0;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({
      left: targetLeft,
      behavior: reduced ? 'auto' : 'smooth',
    });
    soundEngine.playPaperRustle();
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const onScroll = () => {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      const pct = maxScroll > 0 ? scroller.scrollLeft / maxScroll : 0;
      setScrollProgress(Math.max(0, Math.min(1, pct)));

      const approxIdx = Math.max(
        0,
        Math.min(
          TOTAL_CHAPTERS - 1,
          Math.round(scroller.scrollLeft / Math.max(1, scroller.clientWidth))
        )
      );

      if (programmaticTargetRef.current !== null) {
        const targetLeft = programmaticTargetRef.current * scroller.clientWidth;
        if (Math.abs(scroller.scrollLeft - targetLeft) < 6) {
          programmaticTargetRef.current = null;
        } else {
          return;
        }
      }

      if (approxIdx !== activeChapterRef.current) {
        activeChapterRef.current = approxIdx;
        setActiveChapter(approxIdx);
      }
    };

    const onResize = () => {
      if (wheelRafRef.current) {
        cancelAnimationFrame(wheelRafRef.current);
        wheelRafRef.current = null;
      }
      wheelTargetRef.current = null;
      scroller.scrollTo({
        left: activeChapterRef.current * scroller.clientWidth,
        behavior: 'instant' as ScrollBehavior,
      });
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (programmaticTimerRef.current) window.clearTimeout(programmaticTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const stepWheelAnimation = () => {
      if (wheelTargetRef.current === null) {
        wheelRafRef.current = null;
        return;
      }
      const diff = wheelTargetRef.current - scroller.scrollLeft;
      if (Math.abs(diff) < 0.8) {
        scroller.scrollTo({ left: wheelTargetRef.current, behavior: 'instant' as ScrollBehavior });
        wheelTargetRef.current = null;
        wheelRafRef.current = null;
        return;
      }
      scroller.scrollTo({
        left: scroller.scrollLeft + diff * 0.16,
        behavior: 'instant' as ScrollBehavior,
      });
      wheelRafRef.current = requestAnimationFrame(stepWheelAnimation);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || document.querySelector('dialog[open]')) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX >= absY) return;

      const activeSlide = slideRefs.current[activeChapterRef.current];
      if (activeSlide && activeSlide.scrollHeight > activeSlide.clientHeight + 4) {
        const atTop = activeSlide.scrollTop <= 1 && e.deltaY < 0;
        const atBottom =
          activeSlide.scrollTop + activeSlide.clientHeight >= activeSlide.scrollHeight - 2 &&
          e.deltaY > 0;
        if (!atTop && !atBottom) return;
      }

      if (Math.abs(e.deltaY) < 0.5) return;

      e.preventDefault();
      programmaticTargetRef.current = null;

      const unitMultiplier =
        e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? scroller.clientHeight * 0.8 : 1;
      const maxLeft = scroller.scrollWidth - scroller.clientWidth;
      const base = wheelTargetRef.current ?? scroller.scrollLeft;
      const next = Math.max(0, Math.min(maxLeft, base + e.deltaY * unitMultiplier * 1.15));

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        scroller.scrollTo({ left: next, behavior: 'instant' as ScrollBehavior });
        return;
      }

      wheelTargetRef.current = next;
      if (!wheelRafRef.current) {
        wheelRafRef.current = requestAnimationFrame(stepWheelAnimation);
      }
    };

    scroller.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      scroller.removeEventListener('wheel', onWheel);
      if (wheelRafRef.current) {
        cancelAnimationFrame(wheelRafRef.current);
        wheelRafRef.current = null;
      }
      wheelTargetRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToChapter(activeChapterRef.current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToChapter(activeChapterRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToChapter(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToChapter(TOTAL_CHAPTERS - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [scrollToChapter]);

  const activeTheme = chaptersMeta[activeChapter]?.theme ?? 'night';

  const handleToggleSound = async () => {
    const next = await soundEngine.toggle();
    setSoundOn(next);
  };

  return (
    <div className="journey-viewport">
      <a href="#main-stage" className="skip-link visually-hidden">
        Skip to {config.recipientName}’s story
      </a>

      <SvgFilters />
      <div className="paper-grain-overlay" aria-hidden="true" />
      <SparkleCursor motionPaused={motionPaused} />

      {/* Row 1: Persistent Top HUD */}
      <header className="journey-header" data-theme={activeTheme}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 13px',
            borderRadius: '999px',
            background: 'rgba(255, 253, 249, 0.96)',
            border: '2px solid #4A3437',
            boxShadow: '0 4px 12px rgba(20, 12, 30, 0.14)',
            color: '#3D2C2E',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }} className="sticker-tag">
            {String(activeChapter + 1).padStart(2, '0')} / {String(TOTAL_CHAPTERS).padStart(2, '0')}
          </span>
          <span style={{ color: 'var(--ink-muted)' }} aria-hidden="true">
            ·
          </span>
          <span className="header-chapter-title" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
            {chaptersMeta[activeChapter].short}
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            flexWrap: 'nowrap',
            justifyContent: 'flex-end',
          }}
        >
          <button
            type="button"
            className="cute-btn cute-btn-compact"
            onClick={() => setMotionPaused((p) => !p)}
          >
            {motionPaused ? (
              <Play size={15} weight="duotone" aria-hidden="true" />
            ) : (
              <Pause size={15} weight="duotone" aria-hidden="true" />
            )}
            <span className="header-btn-text">{motionPaused ? 'Play Motion' : 'Pause Motion'}</span>
          </button>

          <button
            type="button"
            className={`cute-btn cute-btn-compact ${soundOn ? 'cute-btn-gold' : ''}`}
            onClick={handleToggleSound}
            aria-pressed={soundOn}
          >
            {soundOn ? (
              <SpeakerHigh size={15} weight="duotone" aria-hidden="true" />
            ) : (
              <SpeakerSlash size={15} weight="duotone" aria-hidden="true" />
            )}
            <span className="header-btn-text">Chimes {soundOn ? 'On' : 'Off'}</span>
          </button>
        </div>
      </header>

      {/* Row 2: Main Horizontal Scroller Stage */}
      <main id="main-stage" tabIndex={-1} className="journey-main">
        <div
          className="scroll-fade-left"
          aria-hidden="true"
          style={{ opacity: scrollProgress > 0.02 ? 1 : 0 }}
        />
        <div
          className="scroll-fade-right"
          aria-hidden="true"
          style={{ opacity: scrollProgress < 0.98 ? 1 : 0 }}
        />
        <div
          ref={scrollerRef}
          className="journey-scroller"
          role="region"
          aria-label={`Horizontal apology storybook for ${config.recipientName}`}
        >
          <div className="journey-track">
            {/* CHAPTER 1 */}
            <section
              ref={(el) => {
                slideRefs.current[0] = el;
              }}
              inert={activeChapter !== 0}
              className="chapter-slide"
            >
              <NightSkyDoodles variant="night" />
              <div
                className="chapter-inner"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: '28px',
                  alignItems: 'center',
                }}
              >
                <div
                  className="paper-card-night"
                  style={{
                    padding: '28px 30px',
                    background: lampLit
                      ? 'linear-gradient(155deg, #FFFDF6 0%, #FFF2D8 100%)'
                      : 'linear-gradient(155deg, #FFFDF9 0%, #F4EEFA 100%)',
                    boxShadow: lampLit
                      ? '0 0 80px rgba(255, 234, 167, 0.42), var(--shadow-card-night)'
                      : 'var(--shadow-card-night)',
                    transition: 'background 0.45s ease, box-shadow 0.45s ease',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    <span
                      className="sticker-tag"
                      style={{
                        padding: '4px 12px',
                        borderRadius: '999px',
                        background: '#FFD6E0',
                        border: '1.5px solid #4A3437',
                        fontSize: '0.82rem',
                      }}
                    >
                      {config.chapter1.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playMusicBoxNote(783.99);
                        setLampLit((l) => !l);
                      }}
                      aria-pressed={lampLit}
                      className="cute-btn cute-btn-compact cute-btn-gold"
                    >
                      {lampLit ? config.chapter1.lampButtonOn : config.chapter1.lampButtonOff}
                    </button>
                  </div>

                  <h1
                    id="chapter-1-heading"
                    className="title-storybook"
                    style={{
                      fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)',
                      color: '#3D2C2E',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {config.chapter1.headingStart}
                    {config.chapter1.headingHighlight.trim() && (
                      <>
                        {joinWithSpace(config.chapter1.headingStart, config.chapter1.headingHighlight)}
                        <RoughText type="highlight" color="#FFEAA7">
                          {config.chapter1.headingHighlight}
                        </RoughText>
                      </>
                    )}
                    {config.chapter1.headingEnd}
                  </h1>

                  <p
                    style={{
                      margin: '14px 0 0',
                      fontSize: '1.02rem',
                      lineHeight: 1.62,
                      color: '#4A3437',
                    }}
                  >
                    {config.chapter1.paragraph}
                  </p>

                  <p
                    className="hand-note"
                    style={{
                      margin: '12px 0 18px',
                      fontSize: '1.24rem',
                      color: '#A53352',
                    }}
                  >
                    {config.chapter1.scrollCue}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="cute-btn cute-btn-rose"
                      onClick={() => scrollToChapter(1)}
                    >
                      <span>{config.chapter1.ctaButton}</span>
                      <ArrowRight size={18} weight="bold" aria-hidden="true" />
                    </button>
                    <DoodleArrow />
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <NotoLottie
                      codepoint="1f48c"
                      fallbackEmoji="💌"
                      size={52}
                      paused={motionPaused}
                      label="Animated love letter"
                    />
                    <span
                      className="hand-note"
                      style={{ color: '#FFEAA7', fontSize: '1.25rem' }}
                    >
                      {config.chapter1.moonSideNote}
                    </span>
                  </div>

                  <AnimatedCharacter
                    src="/assets/stickers/prop-moon.webp"
                    alt="Sleepy pastel crescent moon wearing a tiny lavender nightcap resting on a fluffy cloud"
                    variant="prop"
                    maxWidth={210}
                    priority
                    speechLines={config.chapter1.moonSpeechLines}
                  />

                  <span
                    className="sticker-tag"
                    style={{
                      color: '#F3EAF7',
                      fontSize: '0.84rem',
                      background: 'rgba(255,255,255,0.1)',
                      padding: '6px 14px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,234,167,0.35)',
                    }}
                  >
                    {config.chapter1.chaptersPill}
                  </span>
                </div>
              </div>
            </section>

            {/* CHAPTER 2 */}
            <section
              ref={(el) => {
                slideRefs.current[1] = el;
              }}
              inert={activeChapter !== 1}
              className="chapter-slide"
            >
              <NightSkyDoodles variant="night" />
              <div
                className="chapter-inner"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: '26px',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <AnimatedCharacter
                    src="/assets/stickers/owl-guilty.webp"
                    alt="Guilty sleepy owl in round gold glasses and sage sweater holding a pastel lavender game controller"
                    variant="owl"
                    maxWidth={245}
                    speechLines={config.chapter2.owlSpeechLines}
                  />
                  <span
                    className="hand-note"
                    style={{ color: '#FFD6E0', fontSize: '1.15rem', textAlign: 'center' }}
                  >
                    {config.chapter2.owlCaption}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className="paper-card-night" style={{ padding: '20px 24px' }}>
                    <span className="sticker-tag" style={{ fontSize: '0.8rem', color: '#A53352' }}>
                      {config.chapter2.badge}
                    </span>
                    <h2
                      id="chapter-2-heading"
                      className="title-storybook"
                      style={{ fontSize: 'clamp(1.5rem, 2.7vw, 2.15rem)', marginTop: '4px' }}
                    >
                      {config.chapter2.headingStart}
                      {config.chapter2.headingCircle.trim() && (
                        <>
                          {joinWithSpace(config.chapter2.headingStart, config.chapter2.headingCircle)}
                          <RoughText type="circle" color="#D85A79">
                            {config.chapter2.headingCircle}
                          </RoughText>
                        </>
                      )}
                    </h2>
                    <p style={{ margin: '10px 0 0', fontSize: '0.96rem', lineHeight: 1.56, color: '#4A3437' }}>
                      {config.chapter2.introParagraph}
                    </p>
                  </div>

                  <PeelRevealCard peelCard={config.chapter2.peelCard} />
                </div>
              </div>
            </section>

            {/* CHAPTER 3 */}
            <section
              ref={(el) => {
                slideRefs.current[2] = el;
              }}
              inert={activeChapter !== 2}
              className="chapter-slide"
            >
              <NightSkyDoodles variant={skyBrightened ? 'day' : 'dusk'} />
              <div
                className="chapter-inner"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '24px',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className="paper-card-night" style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <span className="sticker-tag" style={{ fontSize: '0.8rem', color: '#A53352' }}>
                        {config.chapter3.badge}
                      </span>
                      <NotoLottie
                        codepoint="1f97a"
                        fallbackEmoji="🥺"
                        size={38}
                        paused={motionPaused}
                      />
                    </div>
                    <h2
                      id="chapter-3-heading"
                      className="title-storybook"
                      style={{ fontSize: 'clamp(1.5rem, 2.7vw, 2.15rem)', marginTop: '4px' }}
                    >
                      {config.chapter3.headingStart}
                      {config.chapter3.headingUnderline.trim() && (
                        <>
                          {joinWithSpace(config.chapter3.headingStart, config.chapter3.headingUnderline)}
                          <RoughText type="underline" color="#D85A79">
                            {config.chapter3.headingUnderline}
                          </RoughText>
                        </>
                      )}
                    </h2>
                    <p style={{ margin: '10px 0 0', fontSize: '0.96rem', lineHeight: 1.56, color: '#4A3437' }}>
                      {config.chapter3.paragraph}
                    </p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <AnimatedCharacter
                      src="/assets/stickers/bunny-pout.webp"
                      alt="Sad Zoha bunny wrapped in a buttercup blanket with her paws crossed and a tiny grumpy cloud"
                      variant="bunny"
                      maxWidth={185}
                      speechLines={config.chapter3.bunnySpeechLines}
                    />
                  </div>
                </div>

                <div>
                  <RaindropValidationCards
                    items={config.chapter3.raindrops}
                    allOpenedMessage={config.chapter3.allOpenedMessage}
                    onAllOpened={() => setSkyBrightened(true)}
                  />
                </div>
              </div>
            </section>

            {/* CHAPTER 4 */}
            <section
              ref={(el) => {
                slideRefs.current[3] = el;
              }}
              inert={activeChapter !== 3}
              className="chapter-slide"
            >
              <NightSkyDoodles variant="dusk" />
              <div className="chapter-inner" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="paper-card-night" style={{ padding: '18px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                    <div>
                      <span className="sticker-tag" style={{ fontSize: '0.8rem', color: '#A53352' }}>
                        {config.chapter4.badge}
                      </span>
                      <h2
                        id="chapter-4-heading"
                        className="title-storybook"
                        style={{ fontSize: 'clamp(1.42rem, 2.5vw, 2rem)', marginTop: '4px' }}
                      >
                        {config.chapter4.headingStart}
                        {config.chapter4.headingHighlight.trim() && (
                          <>
                            {joinWithSpace(config.chapter4.headingStart, config.chapter4.headingHighlight)}
                            <RoughText type="highlight" color="#FFEAA7">
                              {config.chapter4.headingHighlight}
                            </RoughText>
                          </>
                        )}
                      </h2>
                    </div>
                    <NotoLottie
                      codepoint="2764_fe0f_200d_1fa79"
                      fallbackEmoji="❤️‍🩹"
                      size={44}
                      paused={motionPaused}
                    />
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: '0.94rem', lineHeight: 1.54, color: '#4A3437' }}>
                    {config.chapter4.paragraph}
                  </p>
                </div>

                <KintsugiHeartWidget
                  seams={config.chapter4.kintsugiSeams}
                  heartPrompt={config.chapter4.heartPrompt}
                  heartAllMendedText={config.chapter4.heartAllMendedText}
                  emptySeamPanelPrompt={config.chapter4.emptySeamPanelPrompt}
                  pourAllButton={config.chapter4.pourAllButton}
                  motionPaused={motionPaused}
                />
              </div>
            </section>

            {/* CHAPTER 5 */}
            <section
              ref={(el) => {
                slideRefs.current[4] = el;
              }}
              inert={activeChapter !== 4}
              className="chapter-slide"
            >
              <NightSkyDoodles variant="day" />
              <div
                className="chapter-inner"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '22px',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                  <div className="paper-card" style={{ padding: '18px 22px', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <span className="sticker-tag" style={{ fontSize: '0.8rem', color: '#A53352' }}>
                        {config.chapter5.badge}
                      </span>
                      <NotoLottie
                        codepoint="1f338"
                        fallbackEmoji="🌸"
                        size={34}
                        paused={motionPaused}
                      />
                    </div>
                    <h2
                      id="chapter-5-heading"
                      className="title-storybook"
                      style={{ fontSize: 'clamp(1.42rem, 2.4vw, 1.95rem)', marginTop: '4px' }}
                    >
                      {config.chapter5.headingStart}
                      {config.chapter5.headingUnderline.trim() && (
                        <>
                          {joinWithSpace(config.chapter5.headingStart, config.chapter5.headingUnderline)}
                          <RoughText type="underline" color="#356649">
                            {config.chapter5.headingUnderline}
                          </RoughText>
                        </>
                      )}
                    </h2>
                    <p style={{ margin: '8px 0 0', fontSize: '0.92rem', lineHeight: 1.5, color: '#4A3437' }}>
                      {config.chapter5.paragraph}
                    </p>
                  </div>

                  <AnimatedCharacter
                    src="/assets/stickers/owl-bouquet.webp"
                    alt="Apologetic baby owl kneeling with a bouquet of blush cherry blossoms and a warm peach chai mug"
                    variant="owl"
                    maxWidth={220}
                    speechLines={config.chapter5.owlSpeechLines}
                  />
                </div>

                <HonestySwitchesAndWax
                  switches={config.chapter5.honestySwitches}
                  waxEnvelopes={config.chapter5.waxCommitments}
                />
              </div>
            </section>

            {/* CHAPTER 6 */}
            <section
              ref={(el) => {
                slideRefs.current[5] = el;
              }}
              inert={activeChapter !== 5}
              className="chapter-slide"
            >
              <NightSkyDoodles variant="day" />
              <div className="chapter-inner" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  className="paper-card"
                  style={{
                    padding: '14px 20px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div style={{ flex: '1 1 320px' }}>
                    <span className="sticker-tag" style={{ fontSize: '0.78rem', color: '#A53352' }}>
                      Chapter 06 · {config.relationshipMilestone}
                    </span>
                    <h2
                      id="chapter-6-heading"
                      className="title-storybook"
                      style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.88rem)', marginTop: '3px' }}
                    >
                      {config.chapter6.heading}
                    </h2>
                    <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#4A3437' }}>
                      {config.chapter6.paragraph}
                    </p>
                  </div>

                  <div style={{ width: '96px', flexShrink: 0 }}>
                    <AnimatedCharacter
                      src="/assets/stickers/bunny-peeking.webp"
                      alt="Zoha bunny peeking gently over a sealed cream love letter"
                      variant="bunny"
                      maxWidth={96}
                      bubblePosition="bottom"
                      speechLines={config.chapter6.bunnySpeechLines}
                    />
                  </div>
                </div>

                <PolaroidAndVoiceWidget
                  config={config}
                  onOpenVideo={() => setVideoOpen(true)}
                />
              </div>
            </section>

            {/* CHAPTER 7 (FORMER CH. 8: WHENEVER YOU'RE READY + PROMISE JAR + LANTERNS + SEALED LETTER) */}
            <section
              ref={(el) => {
                slideRefs.current[6] = el;
              }}
              inert={activeChapter !== 6}
              className="chapter-slide"
            >
              <NightSkyDoodles variant="night" />
              <div className="chapter-inner" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  className="paper-card-night"
                  style={{
                    padding: '15px 22px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '14px',
                  }}
                >
                  <div style={{ flex: '1 1 320px' }}>
                    <span className="sticker-tag" style={{ fontSize: '0.78rem', color: '#A53352' }}>
                      {config.chapter7.badge}
                    </span>
                    <h2
                      id="chapter-7-heading"
                      className="title-storybook"
                      style={{ fontSize: 'clamp(1.38rem, 2.4vw, 1.92rem)', marginTop: '3px' }}
                    >
                      {config.chapter7.heading}
                    </h2>
                    <p style={{ margin: '6px 0 10px', fontSize: '0.9rem', lineHeight: 1.5, color: '#4A3437' }}>
                      {config.chapter7.paragraph}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <button
                        type="button"
                        className="cute-btn cute-btn-rose"
                        onClick={() => {
                          soundEngine.playPaperRustle();
                          setLetterOpen(true);
                        }}
                      >
                        {config.chapter7.openLetterButton}
                      </button>
                      <button
                        type="button"
                        className="cute-btn"
                        onClick={() => scrollToChapter(0)}
                      >
                        {config.chapter7.backToStartButton}
                      </button>
                    </div>
                  </div>

                  <div style={{ width: '132px', flexShrink: 0, margin: '0 auto' }}>
                    <AnimatedCharacter
                      src="/assets/stickers/duo-hug.webp"
                      alt="Sleepy Owl and Zoha Bunny sharing a warm cozy squish hug"
                      variant="duo"
                      maxWidth={132}
                      bubblePosition="bottom"
                      speechLines={config.chapter7.duoSpeechLines}
                    />
                  </div>
                </div>

                <PromiseJarAndLanterns
                  chapter7={config.chapter7}
                  motionPaused={motionPaused}
                />
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Row 3: Bottom Constellation Progress Bar & Prev/Next Controls */}
      <div className="journey-dock-wrap" data-theme={activeTheme}>
        <nav
          aria-label="Storybook chapter navigation"
          style={{
            width: 'min(96vw, 720px)',
            background: '#FFFDF9',
            border: '2px solid #4A3437',
            borderRadius: '999px',
            padding: '5px 8px',
            boxShadow: '0 8px 24px rgba(20, 12, 30, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '6px',
          }}
        >
          <button
            type="button"
            className="cute-btn cute-btn-compact"
            disabled={activeChapter === 0}
            onClick={() => scrollToChapter(activeChapter - 1)}
            aria-label="Previous chapter"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span className="nav-btn-label">Prev</span>
          </button>

          <div
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '4px',
              padding: '0 4px',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '14px',
                right: '14px',
                height: '3px',
                borderRadius: '999px',
                background: 'rgba(74, 52, 55, 0.16)',
                overflow: 'hidden',
                zIndex: 1,
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: '100%',
                  background: 'linear-gradient(90deg, #E6B25C, #D85A79)',
                  transformOrigin: 'left center',
                  transform: `scaleX(${scrollProgress})`,
                }}
              />
            </div>

            {chaptersMeta.map((ch, idx) => {
              const isActive = idx === activeChapter;
              const visited = idx <= activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className="step-dot-btn"
                  onClick={() => scrollToChapter(idx)}
                  aria-label={`Chapter ${idx + 1}: ${ch.short}`}
                  aria-current={isActive ? 'step' : undefined}
                  style={{
                    zIndex: 2,
                    minInlineSize: '25px',
                    minBlockSize: '25px',
                    width: isActive ? '29px' : '25px',
                    height: isActive ? '29px' : '25px',
                    borderRadius: '50%',
                    border: '2px solid #4A3437',
                    backgroundColor: isActive ? '#D85A79' : visited ? '#FFEAA7' : '#FFFDF9',
                    color: isActive ? '#FFFFFF' : '#3D2C2E',
                    fontFamily: 'var(--font-doodle)',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                    transition: 'transform 0.25s ease-out, background-color 0.2s ease',
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="cute-btn cute-btn-compact cute-btn-rose"
            disabled={activeChapter === chaptersMeta.length - 1}
            onClick={() => scrollToChapter(activeChapter + 1)}
            aria-label="Next chapter"
          >
            <span className="nav-btn-label">Next</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </button>
        </nav>
      </div>

      {/* Native <dialog> Sheets */}
      <ClosingLetterDialog
        open={letterOpen}
        onClose={() => setLetterOpen(false)}
        config={config}
      />
      <VideoNoteDialog
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        config={config}
      />
    </div>
  );
}

export default App;
