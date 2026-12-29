import {useEffect} from 'react';
import {X} from 'lucide-react';
import {CONTACT_INFO} from '../data/academyData';

export type PolicyType = 'privacy' | 'consent';

interface PolicyModalProps {
  policy: PolicyType | null;
  onClose: () => void;
}

export function PolicyModal({policy, onClose}: PolicyModalProps) {
  useEffect(() => {
    if (!policy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policy, onClose]);

  if (!policy) return null;

  const isPrivacy = policy === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#233240]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#ECE8DF] bg-[#FAF8F5] p-7 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть документ"
          className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#ECE8DF] text-[#233240] transition-colors hover:bg-[#233240] hover:text-[#FAF8F5]"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#A8863A]">
          Правовая информация
        </p>
        <h3
          id="policy-modal-title"
          className="mt-2 font-serif text-3xl font-medium text-[#233240]"
        >
          {isPrivacy
            ? 'Политика конфиденциальности'
            : 'Согласие на обработку персональных данных'}
        </h3>

        <div className="mt-6 space-y-4 text-sm leading-[1.75] text-[#3D4E5E]">
          {isPrivacy ? (
            <>
              <p>
                Настоящая Политика конфиденциальности определяет порядок
                обработки и защиты персональных данных пользователей сайта
                Академии речи и современного этикета Анастасии Шведовой
                (оператор — {CONTACT_INFO.legalName},{' '}
                {CONTACT_INFO.legalStatus}, ИНН {CONTACT_INFO.inn}).
              </p>
              <p>
                Персональные данные (имя, номер телефона, адрес электронной
                почты и сведения о выбранной программе обучения) собираются
                исключительно при добровольном заполнении формы записи и
                используются для связи с заявителем, консультации и организации
                учебных занятий.
              </p>
              <p>
                Оператор не передаёт персональные данные третьим лицам, за
                исключением случаев, прямо предусмотренных законодательством
                Российской Федерации. Пользователь вправе отозвать согласие или
                запросить удаление данных по электронной почте{' '}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[#233240] underline decoration-[#C5A55C]"
                >
                  {CONTACT_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Заполняя форму записи на сайте, я свободно, своей волей и в
                своём интересе даю согласие {CONTACT_INFO.legalName} (ИНН{' '}
                {CONTACT_INFO.inn}) на обработку указанных мной персональных
                данных (имени, контактного телефона, электронной почты) в целях
                консультирования по авторским программам, мастер-классам и
                организации обучения.
              </p>
              <p>
                Обработка включает сбор, запись, систематизацию, хранение,
                уточнение и удаление данных. Согласие действует до момента
                достижения целей обработки либо до его отзыва путём направления
                уведомления на адрес {CONTACT_INFO.email}.
              </p>
            </>
          )}
        </div>

        <div className="mt-8 border-t border-[#ECE8DF] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer bg-[#233240] px-6 py-3 text-xs font-medium tracking-wider text-[#FAF8F5] transition-colors hover:bg-[#3A5674]"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
