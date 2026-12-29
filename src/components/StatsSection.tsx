import {useState} from 'react';

const STATS = [
  {
    id: 'stat-years',
    value: '10+',
    image: '/media/gallery-1.jpg',
    description:
      'Более 10 лет практической работы в сфере речи, уверенной самопрезентации и современного этикета. Помогаем обрести внутреннюю опору, которая проявляется в каждом слове и жесте.',
  },
  {
    id: 'stat-programs',
    value: '12',
    image: '/media/gallery-2.jpg',
    description:
      'Авторские курсы по речи и деловому этикету, а также 9 камерных мастер-классов: от театрального и перчаточного этикета до английского и русского чаепития.',
  },
  {
    id: 'stat-courses',
    value: '3',
    image: '/media/gallery-4.jpg',
    description:
      'Ступенчатые авторские программы: индивидуальный онлайн-курс по речи I ступени, очные групповые переговоры II ступени и курс по деловому этикету.',
  },
  {
    id: 'stat-practice',
    value: '100%',
    image: '/media/gallery-5.jpg',
    description:
      'Живая практика вместо сухой теории: разбор реальных светских и деловых ситуаций, моделирование встреч и персональная обратная связь каждому участнику.',
  },
];

export function StatsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STATS[activeIdx];

  return (
    <section id="stats" className="bg-[#FAF8F5] py-20 md:py-28">
      <div className="mx-auto max-w-[1140px] px-6 md:px-12">
        {/* Centered Editorial Intro Paragraph */}
        <p className="mx-auto max-w-2xl text-center text-base leading-[1.75] text-[#233240] md:text-lg">
          Хотите говорить уверенно, чувствовать себя свободно в любой компании
          и владеть тонкостями современного протокола? Мы не просто объясняем
          правила — мы превращаем хорошие манеры и чистую речь в вашу
          естественную привычку. Наши ориентиры говорят сами за себя:
        </p>

        {/* Photo + Interactive Bullet Numbers & Explanations */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Tilted Flat Layered Photo */}
          <div className="relative mx-auto w-full max-w-[360px] lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 rotate-2 bg-[#ECE8DF]"
            />
            <div className="relative -rotate-2 border border-[#ECE8DF] bg-[#F7F5F0] p-1.5">
              <div className="aspect-[3/4] overflow-hidden bg-[#ECE8DF]">
                <img
                  src={current.image}
                  alt="Занятия в Академии Анастасии Шведовой"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-opacity duration-200"
                />
              </div>
            </div>
          </div>

          {/* Right: Interactive Bullets — Numbers Grow on Hover/Active */}
          <div className="flex flex-col space-y-6 lg:col-span-7">
            {STATS.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex cursor-pointer items-center gap-4 border-b border-[#ECE8DF] pb-6 text-left transition-opacity duration-200 last:border-b-0 focus-visible:outline-2 focus-visible:outline-[#C5A55C] sm:gap-6 ${
                    isActive
                      ? 'opacity-100'
                      : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  <span className="flex w-28 shrink-0 items-center sm:w-36 md:w-44">
                    <span
                      className={`inline-block origin-left font-serif text-3xl leading-none tabular-nums transition-all duration-300 ease-out sm:text-4xl md:text-[2.75rem] ${
                        isActive
                          ? 'scale-[1.45] text-[#233240] sm:scale-[1.5]'
                          : 'scale-90 text-[#A8863A]/80 group-hover:scale-[1.45] group-hover:text-[#233240] sm:group-hover:scale-[1.5]'
                      }`}
                    >
                      {item.value}
                    </span>
                  </span>
                  <p className="text-sm leading-[1.7] text-[#233240] md:text-[15px]">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered Pill-Outline CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            className="inline-flex whitespace-nowrap rounded-full border border-[#233240]/35 px-8 py-3 text-xs font-medium tracking-wide text-[#233240] transition-colors duration-200 hover:border-[#233240] hover:bg-[#233240] hover:text-[#FAF8F5]"
          >
            Познакомиться с основателем
          </a>
        </div>
      </div>
    </section>
  );
}
