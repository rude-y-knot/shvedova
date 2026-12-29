import {CONTACT_INFO, PROGRAMS, type ProgramItem} from '../data/academyData';
import type {PolicyType} from './PolicyModal';

interface EditorialFooterProps {
  onSelectProgram: (program: ProgramItem) => void;
  onOpenEnroll: (programTitle?: string) => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

export function EditorialFooter({
  onSelectProgram,
  onOpenEnroll,
  onOpenPolicy,
}: EditorialFooterProps) {
  const courses = PROGRAMS.filter((p) => p.category === 'courses');
  const workshops = PROGRAMS.filter((p) => p.category !== 'courses').slice(0, 5);

  return (
    <footer id="contacts" className="bg-[#233240] text-[#FAF8F5]">
      {/* Upper Footer Directory */}
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Accent Emblem / Monogram (matching screenshot's big "V" monogram) */}
          <div className="flex flex-col items-start lg:col-span-3">
            <a
              href="#top"
              className="flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-[#C5A55C]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C5A55C] p-2">
                <img
                  src="/media/logo.svg"
                  alt="Академия Анастасии Шведовой"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-serif text-2xl leading-none font-normal text-[#C5A55C]">
                Академия
                <br />
                Шведовой
              </span>
            </a>

            <button
              type="button"
              onClick={() => onOpenEnroll()}
              className="mt-8 cursor-pointer whitespace-nowrap rounded-full border border-[#FAF8F5]/35 px-6 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F5] transition-colors duration-200 hover:border-[#C5A55C] hover:bg-[#C5A55C] hover:text-[#233240]"
            >
              Оставить заявку
            </button>
          </div>

          {/* Column 1: Программы */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#FAF8F5]">
              Программы
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#FAF8F5]/65">
              {courses.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(c)}
                    className="cursor-pointer text-left transition-colors hover:text-[#E8D39E]"
                  >
                    {c.title}
                  </button>
                </li>
              ))}
              {workshops.map((w) => (
                <li key={w.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(w)}
                    className="cursor-pointer text-left transition-colors hover:text-[#E8D39E]"
                  >
                    {w.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Академия */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#FAF8F5]">
              Академия
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#FAF8F5]/65">
              <li>
                <a href="#stats" className="transition-colors hover:text-[#E8D39E]">
                  О цифрах и подходе
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#E8D39E]">
                  Анастасия Шведова
                </a>
              </li>
              <li>
                <a
                  href="#masterclasses"
                  className="transition-colors hover:text-[#E8D39E]"
                >
                  Мастер-классы и лекции
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="transition-colors hover:text-[#E8D39E]"
                >
                  Фотогалерея
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="transition-colors hover:text-[#E8D39E]"
                >
                  Отзывы участников
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-[#E8D39E]">
                  Частые вопросы
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Контакты */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#FAF8F5]">
              Свяжитесь с нами
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#FAF8F5]/65">
              {CONTACT_INFO.legalName}
              <br />
              {CONTACT_INFO.legalStatus}
            </p>

            <div className="mt-5 space-y-2">
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="block font-serif text-lg tabular-nums text-[#FAF8F5] transition-colors hover:text-[#C5A55C]"
                >
                  {phone}
                </a>
              ))}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-block pt-1 text-sm text-[#FAF8F5]/90 underline decoration-[#C5A55C] underline-offset-4 transition-colors hover:text-[#E8D39E]"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Signature Solid Gold Corner Block (matching screenshot's coral corner box) */}
      <div className="border-t border-[#FAF8F5]/10 bg-[#1A2530]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 md:flex-row md:items-stretch">
          {/* Left Legal Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 py-6 text-[11px] text-[#FAF8F5]/55 md:px-12">
            <span>
              © {new Date().getFullYear()} Академия Анастасии Шведовой · ИНН{' '}
              {CONTACT_INFO.inn}
            </span>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="cursor-pointer transition-colors hover:text-[#FAF8F5]"
            >
              Политика конфиденциальности
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('consent')}
              className="cursor-pointer transition-colors hover:text-[#FAF8F5]"
            >
              Согласие на обработку персональных данных
            </button>
          </div>

          {/* Right Signature Solid Accent Corner Block */}
          <div className="flex items-center justify-between gap-6 bg-[#C5A55C] px-8 py-5 text-[#233240] md:min-w-[380px] md:px-10">
            <span className="text-xs font-semibold tracking-wide">
              Мы в мессенджерах
            </span>

            <div className="flex items-center gap-3">
              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#233240]/35 transition-colors hover:border-[#233240] hover:bg-[#233240]/10"
              >
                <img
                  src="/media/icon-telegram.png"
                  alt="Telegram"
                  className="h-4 w-4 object-contain"
                />
              </a>
              <a
                href={CONTACT_INFO.maxUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Max"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#233240]/35 transition-colors hover:border-[#233240] hover:bg-[#233240]/10"
              >
                <img
                  src="/media/icon-max.png"
                  alt="Max"
                  className="h-4 w-4 object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
