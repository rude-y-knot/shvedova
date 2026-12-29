import {useEffect} from 'react';
import {X} from 'lucide-react';
import type {ProgramItem} from '../data/academyData';

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onOpenEnroll: (programTitle: string) => void;
}

export function ProgramDetailModal({
  program,
  onClose,
  onOpenEnroll,
}: ProgramDetailModalProps) {
  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#233240]/65 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#ECE8DF] bg-[#FAF8F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно программы"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#ECE8DF] bg-[#FAF8F5] text-[#233240] transition-colors hover:bg-[#233240] hover:text-[#FAF8F5]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="bg-[#F3EEE3] md:col-span-5">
            <img
              src={program.image}
              alt={program.title}
              referrerPolicy="no-referrer"
              className={`h-full max-h-[320px] w-full object-cover md:max-h-none ${
                program.imagePosition ?? 'object-center'
              }`}
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
            <div>
              <p className="text-xs font-medium tabular-nums text-[#A8863A]">
                {program.index} · {program.categoryLabel} · {program.format} ·{' '}
                {program.duration}
              </p>

              <h3
                id="detail-modal-title"
                className="mt-2 font-serif text-3xl font-bold leading-tight text-[#233240]"
              >
                {program.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.7] text-[#3D4E5E]">
                {program.shortDescription}
              </p>

              <div className="mt-6 border-t border-[#ECE8DF] pt-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#6B7D8F]">
                  Ключевые модули
                </p>
                <ul className="mt-3 space-y-2">
                  {program.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-2.5 text-sm text-[#233240]"
                    >
                      <span className="font-serif tabular-nums text-[#A8863A]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#ECE8DF] pt-5">
              <button
                type="button"
                onClick={() => {
                  const title = program.title;
                  onClose();
                  onOpenEnroll(title);
                }}
                className="cursor-pointer bg-[#233240] px-6 py-3 text-xs font-medium tracking-wider text-[#FAF8F5] transition-colors hover:bg-[#3A5674]"
              >
                Записаться на программу
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-[#ECE8DF] px-5 py-3 text-xs font-medium text-[#3D4E5E] hover:border-[#233240] hover:text-[#233240]"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
