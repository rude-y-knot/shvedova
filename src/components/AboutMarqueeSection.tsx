interface AboutMarqueeSectionProps {
  onOpenEnroll: (programTitle?: string) => void;
}

const MARQUEE_WORDS = Array.from({length: 10}, (_, i) => i);

export function AboutMarqueeSection({onOpenEnroll}: AboutMarqueeSectionProps) {
  return (
    <section id="about" className="overflow-hidden bg-[#FAF8F5] pt-8 pb-20 md:pt-12 md:pb-28">
      {/* Giant Repeating Serif Marquee Ribbon (matching screenshot's "Syndicus Syndicus...") */}
      <div className="overflow-hidden py-4 select-none" aria-hidden="true">
        <div className="marquee-track">
          {MARQUEE_WORDS.map((idx) => (
            <span
              key={idx}
              className="mx-8 font-serif text-[clamp(3.75rem,8vw,6.75rem)] font-normal leading-none tracking-tight text-[#233240]"
            >
              Обо мне
            </span>
          ))}
        </div>
      </div>

      {/* Asymmetric Split below Marquee */}
      <div className="mx-auto mt-10 max-w-[1140px] px-6 md:mt-14 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Flat Layered Tilted Photo Card (Zero Shadows) */}
          <div className="relative mx-auto w-full max-w-[440px] lg:col-span-6">
            {/* Slightly tilted flat backing surface */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-3 bg-[#ECE8DF]"
            />
            <div className="relative rotate-1 border border-[#ECE8DF] bg-[#F7F5F0]">
              <div className="aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
                <img
                  src="/media/about-anastasia.png"
                  alt="Анастасия Шведова — основатель Академии речи и современного этикета"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Bio + Pill CTA */}
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.15] text-[#233240]">
              Анастасия Шведова — основатель Академии.
            </h2>

            <p className="mt-6 text-sm leading-[1.8] text-[#3D4E5E] md:text-[15px]">
              Более 10 лет я помогаю людям раскрывать свою индивидуальность
              через речь, уверенную самопрезентацию и знание современного
              этикета. Моя цель — не просто научить вас правилам, а помочь
              обрести внутреннюю уверенность, которая проявляется в каждом
              слове, жесте и поступке.
            </p>

            <p className="mt-4 text-sm leading-[1.8] text-[#3D4E5E] md:text-[15px]">
              Специалист по этикету, протоколу и кросс-культурным коммуникациям.
              Член международной ассоциации специалистов по этикету МАКПЭК.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenEnroll('Индивидуальная консультация')}
                className="cursor-pointer whitespace-nowrap rounded-full border border-[#233240]/35 px-8 py-3 text-xs font-medium tracking-wide text-[#233240] transition-colors duration-200 hover:border-[#233240] hover:bg-[#233240] hover:text-[#FAF8F5]"
              >
                Записаться на консультацию
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
