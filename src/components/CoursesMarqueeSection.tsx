import {useState} from 'react';
import {PROGRAMS, type ProgramItem} from '../data/academyData';

interface CoursesMarqueeSectionProps {
  onOpenEnroll: (programTitle?: string) => void;
  onSelectProgram: (program: ProgramItem) => void;
}

const MARQUEE_WORDS = Array.from({length: 8}, (_, i) => i);

export function CoursesMarqueeSection({
  onOpenEnroll,
  onSelectProgram,
}: CoursesMarqueeSectionProps) {
  const courses = PROGRAMS.filter((p) => p.category === 'courses');
  const [activeIdx, setActiveIdx] = useState(0);
  const currentCourse = courses[activeIdx];

  return (
    <section
      id="courses"
      className="overflow-hidden bg-[#FAF8F5] pt-8 pb-24 md:pt-12 md:pb-32"
    >
      {/* Giant Repeating Serif Marquee Ribbon (matching screenshot's "Beheer Beheer...") */}
      <div className="overflow-hidden py-4 select-none" aria-hidden="true">
        <div className="marquee-track">
          {MARQUEE_WORDS.map((idx) => (
            <span
              key={idx}
              className="mx-8 font-serif text-[clamp(3.75rem,8vw,6.75rem)] font-normal leading-none tracking-tight text-[#233240]"
            >
              Авторские курсы
            </span>
          ))}
        </div>
      </div>

      {/* Asymmetric Split below Marquee */}
      <div className="mx-auto mt-10 max-w-[1140px] px-6 md:mt-14 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Flat Layered Tilted Course Photo (Zero Shadows) */}
          <div className="relative mx-auto w-full max-w-[440px] lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-2 bg-[#ECE8DF]"
            />
            <button
              type="button"
              onClick={() => onSelectProgram(currentCourse)}
              className="group relative block w-full rotate-1 cursor-pointer border border-[#ECE8DF] bg-[#F7F5F0] text-left"
            >
              <div className="aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
                <img
                  src={currentCourse.image}
                  alt={currentCourse.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                    currentCourse.imagePosition ?? 'object-center'
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Right: Interactive Course Selector + Editorial Copy */}
          <div className="lg:col-span-6">
            {/* Clean 01 · 02 · 03 Switcher */}
            <div
              role="tablist"
              aria-label="Выбор авторского курса"
              className="flex flex-wrap items-center gap-5 border-b border-[#ECE8DF] pb-4"
            >
              {courses.map((course, idx) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={course.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`cursor-pointer whitespace-nowrap text-xs font-medium tracking-wide transition-colors ${
                      active
                        ? 'text-[#233240] underline decoration-[#C5A55C] decoration-2 underline-offset-8'
                        : 'text-[#5C6E7E] hover:text-[#233240]'
                    }`}
                  >
                    <span className="tabular-nums text-[#A8863A]">
                      {course.index}
                    </span>{' '}
                    · {course.title}
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-xs font-medium tracking-wide text-[#A8863A]">
              {currentCourse.format} · {currentCourse.duration}
            </p>

            <h2 className="mt-2 font-serif text-[clamp(2rem,3.5vw,2.9rem)] font-normal leading-[1.15] text-[#233240]">
              {currentCourse.title}
            </h2>

            <p className="mt-4 text-sm leading-[1.8] text-[#3D4E5E] md:text-[15px]">
              {currentCourse.shortDescription}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#ECE8DF] pt-4 sm:grid-cols-2">
              {currentCourse.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#233240]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A55C]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenEnroll(currentCourse.title)}
                className="cursor-pointer whitespace-nowrap rounded-full border border-[#233240]/35 px-8 py-3 text-xs font-medium tracking-wide text-[#233240] transition-colors duration-200 hover:border-[#233240] hover:bg-[#233240] hover:text-[#FAF8F5]"
              >
                Записаться на курс
              </button>
              <button
                type="button"
                onClick={() => onSelectProgram(currentCourse)}
                className="cursor-pointer whitespace-nowrap text-xs font-medium text-[#3A5674] underline decoration-[#C5A55C] underline-offset-4 hover:text-[#233240]"
              >
                Программа занятий
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
