import {useEffect, useRef, useState} from 'react';
import {Menu, Pause, Play, Volume2, VolumeX, X} from 'lucide-react';
import {HERO_VIDEOS} from '../data/academyData';

interface HeroSectionProps {
  onOpenEnroll: (programTitle?: string) => void;
}

const CENTER_LINKS = [
  {href: '#about', label: 'ОБО МНЕ'},
  {href: '#courses', label: 'КУРСЫ'},
  {href: '#masterclasses', label: 'МАСТЕР-КЛАССЫ'},
  {href: '#reviews', label: 'ОТЗЫВЫ'},
  {href: '#contacts', label: 'КОНТАКТЫ'},
];

export function HeroSection({onOpenEnroll}: HeroSectionProps) {
  const [reelIdx, setReelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeVideo = HERO_VIDEOS[reelIdx];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => setIsPlaying(false));
    } else {
      vid.pause();
    }
  }, [reelIdx, isPlaying, isMuted]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative flex h-[100dvh] min-h-[600px] flex-col justify-between overflow-hidden bg-[#233240] text-[#FAF8F5] lg:h-screen"
    >
      {/* Full-bleed background video from academy-shvedova.ru */}
      <video
        key={activeVideo.src}
        ref={videoRef}
        src={activeVideo.src}
        poster="/media/about-anastasia.png"
        autoPlay
        loop
        muted={isMuted}
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Measured dark navy scrim for crisp readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A2530]/92 via-[#233240]/55 to-[#1A2530]/75" />

      {/* Top Floating Transparent 3-Zone Header */}
      <header className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-4 pb-2 md:gap-8 md:px-12 md:pt-7 md:pb-4">
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A55C] md:gap-4"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF8F5] p-1.5 md:h-20 md:w-20 md:p-2">
            <img
              src="/media/logo.svg"
              alt="Логотип Академии Анастасии Шведовой"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-[10px] font-semibold leading-tight tracking-[0.14em] uppercase text-[#FAF8F5] md:text-[11px]">
            Академия
            <br />
            Шведовой
          </span>
        </a>

        {/* Zone 2: Center uppercase nav links */}
        <nav
          aria-label="Основные разделы"
          className="hidden items-center gap-7 lg:flex"
        >
          {CENTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[12px] font-medium tracking-[0.1em] text-[#FAF8F5]/90 transition-colors duration-200 hover:text-[#E8D39E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Right secondary links & primary action */}
        <div className="flex items-center gap-4 shrink-0 md:gap-5">
          <a
            href="#gallery"
            className="hidden whitespace-nowrap text-[12px] text-[#FAF8F5]/80 transition-colors hover:text-[#FAF8F5] xl:inline-block"
          >
            Галерея
          </a>
          <a
            href="#faq"
            className="hidden whitespace-nowrap text-[12px] text-[#FAF8F5]/80 transition-colors hover:text-[#FAF8F5] xl:inline-block"
          >
            Вопросы
          </a>
          <button
            type="button"
            onClick={() => onOpenEnroll()}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-full border border-[#C5A55C] px-5 py-2 text-[12px] font-medium tracking-wide text-[#E8D39E] transition-colors duration-200 hover:bg-[#C5A55C] hover:text-[#233240] md:inline-flex"
          >
            Записаться
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((p) => !p)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#FAF8F5]/25 text-[#FAF8F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay Drawer (does not push hero content out of 100dvh) */}
      {mobileOpen && (
        <div className="absolute inset-x-5 top-[76px] z-40 border border-[#FAF8F5]/20 bg-[#233240]/95 p-5 backdrop-blur-sm md:top-[112px] lg:hidden">
          <nav className="flex flex-col gap-3.5">
            {CENTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-medium tracking-[0.12em] text-[#FAF8F5] hover:text-[#E8D39E]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#gallery"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-medium tracking-[0.12em] text-[#FAF8F5]/80 hover:text-[#E8D39E]"
            >
              ГАЛЕРЕЯ
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnroll();
              }}
              className="mt-2 w-full cursor-pointer rounded-full bg-[#C5A55C] py-3 text-xs font-semibold tracking-wider text-[#233240]"
            >
              Записаться
            </button>
          </nav>
        </div>
      )}

      {/* Hero Main Headline + Signature Circular Arrow Control */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-6 md:px-12 md:pb-14">
        <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:items-end lg:gap-10 lg:text-left">
          <div className="max-w-4xl">
            <h1 className="font-serif text-[clamp(2.1rem,8.4vw,5.25rem)] font-normal leading-[1.02] tracking-tight text-[#FAF8F5]">
              Уверенная речь
              <br />и современный этикет.
              <br />
              <span className="text-[#C5A55C]">Искусство быть собой.</span>
            </h1>
            <p className="mx-auto mt-3.5 max-w-xl text-xs leading-[1.6] text-[#FAF8F5]/85 sm:text-sm md:mt-5 md:text-base lg:mx-0">
              Академия Анастасии Шведовой: красивый голос, уверенная
              самопрезентация и живая практика этикета для детей и взрослых.
            </p>
          </div>

          {/* Signature Circular Scroll Badge (centered on mobile, right-aligned on desktop) */}
          <div className="flex shrink-0 items-center justify-center pb-3 lg:mr-14 lg:mb-4 lg:pb-0">
            <a
              href="#stats"
              aria-label="Узнать подробнее"
              className="group relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#FAF8F5]/65 text-center transition-colors duration-200 hover:border-[#C5A55C] sm:h-28 sm:w-28 md:h-36 md:w-36"
            >
              <span className="px-3 text-[10px] font-medium leading-snug tracking-wide text-[#FAF8F5] transition-colors group-hover:text-[#E8D39E] md:px-4 md:text-[11px]">
                Узнать
                <br />
                подробнее
              </span>
              {/* Thin vertical downward arrow extending across bottom edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 16 44"
                className="absolute -bottom-4 left-1/2 h-8 w-4 -translate-x-1/2 text-[#FAF8F5]/80 transition-transform duration-200 group-hover:translate-y-1 group-hover:text-[#C5A55C] md:-bottom-5 md:h-11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <line x1="8" y1="0" x2="8" y2="41" />
                <polyline points="3,36 8,42 13,36" />
              </svg>
            </a>
          </div>
        </div>

        {/* Subtle bottom video switcher + playback controls */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#FAF8F5]/15 pt-3.5 md:mt-10 md:pt-4">
          <div className="flex items-center gap-2 text-[10px] tracking-wider text-[#FAF8F5]/75 sm:gap-3 sm:text-[11px]">
            {HERO_VIDEOS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  setReelIdx(idx);
                  setIsPlaying(true);
                }}
                className={`cursor-pointer whitespace-nowrap transition-colors ${
                  reelIdx === idx
                    ? 'font-semibold text-[#C5A55C]'
                    : 'hover:text-[#FAF8F5]'
                }`}
              >
                0{idx + 1}. {reel.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/30 text-[#FAF8F5] transition-colors hover:border-[#C5A55C] hover:text-[#E8D39E] md:h-9 md:w-9"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Включить звук' : 'Выключить звук'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/30 text-[#FAF8F5] transition-colors hover:border-[#C5A55C] hover:text-[#E8D39E] md:h-9 md:w-9"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
