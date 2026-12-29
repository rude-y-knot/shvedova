import {useEffect, useRef, useState, type PointerEvent} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {PROGRAMS, type ProgramItem} from '../data/academyData';

interface MasterclassesStripSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
  onOpenEnroll: (programTitle?: string) => void;
}

export function MasterclassesStripSection({
  onSelectProgram,
  onOpenEnroll,
}: MasterclassesStripSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasMoved: false,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const masterclasses = PROGRAMS.filter((p) => p.category !== 'courses');

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || showAllGrid) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.deltaY === 0) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      const atStart = el.scrollLeft <= 1 && e.deltaY < 0;
      const atEnd = el.scrollLeft >= maxScroll - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;

      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener('wheel', handleWheel, {passive: false});
    return () => el.removeEventListener('wheel', handleWheel);
  }, [showAllGrid]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      hasMoved: false,
    };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown) return;
    const el = scrollRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.hasMoved = true;
    }
    el.scrollLeft = dragState.current.startScrollLeft - dx;
  };

  const handlePointerUpOrCancel = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown) return;
    const el = scrollRef.current;
    dragState.current.isDown = false;
    setIsDragging(false);
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  const handleCardClick = (item: ProgramItem) => {
    if (dragState.current.hasMoved) {
      dragState.current.hasMoved = false;
      return;
    }
    onSelectProgram(item);
  };

  const scrollByAmount = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="masterclasses"
      className="bg-[#ECE8DF] py-20 text-[#233240] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Centered Serif Title (matching "Nieuws & advies") */}
        <div className="relative flex flex-col items-center justify-center text-center">
          <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#233240]">
            Мастер-классы и лекции
          </h2>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#3D4E5E] md:text-sm">
            Камерные встречи и практикумы по светскому, театральному,
            столовому и деловому этикету
          </p>

          {/* Optional Horizontal Scroll Controls on Desktop */}
          {!showAllGrid && (
            <div className="mt-6 flex items-center gap-2 lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:-translate-y-1/2">
              <button
                type="button"
                aria-label="Прокрутить влево"
                onClick={() => scrollByAmount('left')}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#233240]/25 bg-[#FAF8F5]/60 text-[#233240] transition-colors hover:border-[#233240] hover:bg-[#233240] hover:text-[#FAF8F5]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Прокрутить вправо"
                onClick={() => scrollByAmount('right')}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#233240]/25 bg-[#FAF8F5]/60 text-[#233240] transition-colors hover:border-[#233240] hover:bg-[#233240] hover:text-[#FAF8F5]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Horizontal Strip OR Expanded Full Grid */}
        {showAllGrid ? (
          <div className="mx-auto mt-12 grid max-w-[1200px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {masterclasses.map((item) => (
              <article
                key={item.id}
                className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden bg-[#233240] text-[#FAF8F5]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-300 group-hover:scale-[1.03] ${
                    item.imagePosition ?? 'object-center'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A2530]/95 via-[#233240]/45 to-[#1A2530]/65" />

                <div className="relative z-10 flex items-center justify-between p-6 text-[11px] font-medium tracking-wider uppercase text-[#E8D39E]">
                  <span>{item.categoryLabel}</span>
                  <span className="tabular-nums text-[#FAF8F5]/80">
                    {item.index}
                  </span>
                </div>

                <div className="relative z-10 p-6">
                  <p className="text-[11px] text-[#FAF8F5]/75">{item.format}</p>
                  <h3 className="mt-1 font-serif text-2xl font-medium leading-snug text-[#FAF8F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#FAF8F5]/85">
                    {item.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onSelectProgram(item)}
                      className="cursor-pointer text-xs font-medium text-[#FAF8F5] underline decoration-[#C5A55C] underline-offset-4 hover:text-[#E8D39E]"
                    >
                      Подробнее
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEnroll(item.title)}
                      className="cursor-pointer text-xs font-medium text-[#E8D39E] hover:underline"
                    >
                      Записаться
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
            className={`no-scrollbar mt-12 flex touch-pan-x select-none gap-6 overflow-x-auto pb-2 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {masterclasses.map((item) => (
              <article
                key={item.id}
                onClick={() => handleCardClick(item)}
                className="group relative flex aspect-[3/4] w-[265px] shrink-0 flex-col justify-between overflow-hidden bg-[#233240] text-[#FAF8F5] sm:w-[280px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-300 group-hover:scale-[1.03] ${
                    item.imagePosition ?? 'object-center'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A2530]/95 via-[#233240]/45 to-[#1A2530]/60" />

                {/* Top Unboxed Metadata Line */}
                <div className="relative z-10 flex items-center justify-between p-6 text-[11px] font-medium tracking-wider uppercase text-[#E8D39E]">
                  <span>{item.categoryLabel}</span>
                  <span className="tabular-nums text-[#FAF8F5]/80">
                    {item.index}
                  </span>
                </div>

                {/* Bottom Title & Read More Link */}
                <div className="relative z-10 p-6">
                  <p className="text-[11px] text-[#FAF8F5]/75">{item.format}</p>
                  <h3 className="mt-1 font-serif text-2xl font-medium leading-snug text-[#FAF8F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#FAF8F5]/80">
                    {item.shortDescription}
                  </p>
                  <span className="mt-4 inline-block text-xs font-medium text-[#FAF8F5] underline decoration-[#C5A55C] underline-offset-4 transition-colors group-hover:text-[#E8D39E]">
                    Подробнее
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Centered Pill-Outline Button (matching "Alle artikels bekijken") */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllGrid((prev) => !prev)}
            className="cursor-pointer whitespace-nowrap rounded-full border border-[#233240]/35 px-8 py-3 text-xs font-medium tracking-wide text-[#233240] transition-colors duration-200 hover:border-[#233240] hover:bg-[#233240] hover:text-[#FAF8F5]"
          >
            {showAllGrid
              ? 'Свернуть в горизонтальную ленту'
              : 'Показать все мастер-классы'}
          </button>
        </div>
      </div>
    </section>
  );
}
