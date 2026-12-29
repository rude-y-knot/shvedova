import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import {CONTACT_INFO, PROGRAMS} from '../data/academyData';
import type {PolicyType} from './PolicyModal';

interface EnrollmentModalProps {
  isOpen: boolean;
  initialProgram?: string;
  onClose: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

export function EnrollmentModal({
  isOpen,
  initialProgram,
  onClose,
  onOpenPolicy,
}: EnrollmentModalProps) {
  const [selectedProgram, setSelectedProgram] = useState(
    initialProgram || 'Консультация по выбору программы',
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedProgram(initialProgram || 'Консультация по выбору программы');
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, initialProgram]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Пожалуйста, укажите ваше имя.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Пожалуйста, введите корректный номер телефона.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Проверьте корректность адреса электронной почты.');
      return;
    }

    if (!agreed) {
      setError(
        'Необходимо подтвердить согласие на обработку персональных данных.',
      );
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#233240]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#ECE8DF] bg-[#FAF8F5] p-7 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть форму записи"
          className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#ECE8DF] text-[#233240] transition-colors hover:bg-[#233240] hover:text-[#FAF8F5]"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6">
            <div className="flex items-center gap-3 text-[#233240]">
              <CheckCircle2 className="h-6 w-6 text-[#A8863A]" />
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#A8863A]">
                Заявка оформлена
              </p>
            </div>
            <h3 className="mt-3 font-serif text-3xl font-medium text-[#233240]">
              Благодарим за обращение, {name.trim()}
            </h3>
            <p className="mt-4 text-sm leading-[1.7] text-[#3D4E5E]">
              Вы выбрали направление:{' '}
              <span className="font-semibold text-[#233240]">
                {selectedProgram}
              </span>
              . Для оперативного согласования расписания вы также можете
              связаться с Академией напрямую по телефону или в Telegram.
            </p>

            <div className="mt-6 space-y-2 border-t border-[#ECE8DF] pt-5 text-sm text-[#233240]">
              <p>
                Телефон:{' '}
                <a
                  href={`tel:${CONTACT_INFO.phones[0].replace(/\s+/g, '')}`}
                  className="font-medium tabular-nums underline decoration-[#C5A55C] underline-offset-4"
                >
                  {CONTACT_INFO.phones[0]}
                </a>
              </p>
              <p>
                Почта:{' '}
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                    `Запись: ${selectedProgram}`,
                  )}&body=${encodeURIComponent(
                    `Имя: ${name}\nТелефон: ${phone}\nПрограмма: ${selectedProgram}\nКомментарий: ${comment}`,
                  )}`}
                  className="font-medium underline decoration-[#C5A55C] underline-offset-4"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#233240] px-6 py-3 text-xs font-medium tracking-wider text-[#FAF8F5] transition-colors hover:bg-[#3A5674]"
              >
                Написать в Telegram
              </a>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-[#ECE8DF] px-5 py-3 text-xs font-medium text-[#3D4E5E] transition-colors hover:border-[#233240] hover:text-[#233240]"
              >
                Закрыть
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#A8863A]">
              Академия Анастасии Шведовой
            </p>
            <h3
              id="enroll-modal-title"
              className="mt-2 font-serif text-3xl font-medium text-[#233240]"
            >
              Запись на обучение
            </h3>
            <p className="mt-2 text-sm text-[#5C6E7E]">
              Оставьте контакты — мы уточним формат, даты и подберём удобное
              время.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="enroll-program"
                  className="block text-xs font-medium tracking-wide text-[#3D4E5E]"
                >
                  Программа или мастер-класс
                </label>
                <select
                  id="enroll-program"
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="mt-1.5 w-full border border-[#ECE8DF] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#233240] focus:border-[#C5A55C] focus:outline-none"
                >
                  <option value="Консультация по выбору программы">
                    Консультация по выбору программы
                  </option>
                  <option value="Индивидуальная консультация">
                    Индивидуальная консультация
                  </option>
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enroll-name"
                  className="block text-xs font-medium tracking-wide text-[#3D4E5E]"
                >
                  Имя *
                </label>
                <input
                  id="enroll-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше имя"
                  className="mt-1.5 w-full border border-[#ECE8DF] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#233240] placeholder:text-[#6B7D8F]/60 focus:border-[#C5A55C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enroll-phone"
                    className="block text-xs font-medium tracking-wide text-[#3D4E5E]"
                  >
                    Телефон *
                  </label>
                  <input
                    id="enroll-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (999) 000-00-00"
                    className="mt-1.5 w-full border border-[#ECE8DF] bg-[#F7F5F0] px-3.5 py-2.5 text-sm tabular-nums text-[#233240] placeholder:text-[#6B7D8F]/60 focus:border-[#C5A55C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enroll-email"
                    className="block text-xs font-medium tracking-wide text-[#3D4E5E]"
                  >
                    Электронная почта
                  </label>
                  <input
                    id="enroll-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.ru"
                    className="mt-1.5 w-full border border-[#ECE8DF] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#233240] placeholder:text-[#6B7D8F]/60 focus:border-[#C5A55C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enroll-comment"
                  className="block text-xs font-medium tracking-wide text-[#3D4E5E]"
                >
                  Комментарий или пожелание по формату
                </label>
                <textarea
                  id="enroll-comment"
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Индивидуально, в группе или корпоративный формат"
                  className="mt-1.5 w-full resize-none border border-[#ECE8DF] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#233240] placeholder:text-[#6B7D8F]/60 focus:border-[#C5A55C] focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-3 pt-1 text-xs leading-relaxed text-[#5C6E7E]">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#233240]"
                />
                <span>
                  Нажимая на кнопку «Записаться», я подтверждаю, что ознакомлен с{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('privacy')}
                    className="cursor-pointer text-[#233240] underline decoration-[#C5A55C] underline-offset-2"
                  >
                    Политикой конфиденциальности
                  </button>{' '}
                  и даю своё{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('consent')}
                    className="cursor-pointer text-[#233240] underline decoration-[#C5A55C] underline-offset-2"
                  >
                    Согласие на обработку данных
                  </button>
                  .
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  className="border border-[#A8863A]/40 bg-[#F3EEE3] px-3.5 py-2.5 text-xs font-medium text-[#233240]"
                >
                  Ошибка: {error}
                </p>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#ECE8DF] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-[#ECE8DF] px-5 py-3 text-xs font-medium text-[#3D4E5E] transition-colors hover:border-[#233240] hover:text-[#233240]"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="cursor-pointer bg-[#233240] px-7 py-3 text-xs font-medium tracking-wider text-[#FAF8F5] transition-colors hover:bg-[#3A5674]"
              >
                Записаться
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
