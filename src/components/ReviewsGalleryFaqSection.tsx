import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Minus, Plus, X} from 'lucide-react';
import {FAQS, GALLERY_ITEMS, TESTIMONIALS} from '../data/academyData';

export function ReviewsGalleryFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((p) =>
          p === null ? null : (p + 1) % GALLERY_ITEMS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((p) =>
          p === null
            ? null
            : (p - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section className="bg-[#FAF8F5] py-20 md:py-28">
      <div className="mx-auto max-w-[1140px] px-6 md:px-12">
        {/* Gallery */}
        <div id="gallery">
          <div className="flex flex-col justify-between gap-4 border-b border-[#ECE8DF] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#A8863A]">
                Атмосфера Академии
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.5vw,3rem)] font-normal leading-tight text-[#233240]">
                Галерея встреч
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#5C6E7E]">
              Фотографии с камерных лекций, мастер-классов и практических
              занятий. Нажмите на снимок для полноэкранного просмотра.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3">
            {GALLERY_ITEMS.map((item, idx) => (
              <figure key={item.id} className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="block w-full cursor-pointer overflow-hidden border border-[#ECE8DF] bg-[#F7F5F0]"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
                <figcaption className="mt-2.5 text-xs text-[#5C6E7E]">
                  <span className="font-serif tabular-nums text-[#A8863A]">
                    0{idx + 1}
                  </span>{' '}
                  · {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div id="reviews" className="mt-24 border-t border-[#ECE8DF] pt-16">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#A8863A]">
            Ваши отзывы
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.5vw,3rem)] font-normal leading-tight text-[#233240]">
            Впечатления участников
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {TESTIMONIALS.map((review, idx) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border-b border-[#ECE8DF] pb-8"
              >
                <p className="text-sm leading-[1.8] text-[#233240] md:text-[15px]">
                  «{review.text}»
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#5C6E7E]">
                  <span className="font-serif tabular-nums text-[#A8863A]">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#233240]">
                    {review.author}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{review.context}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div
          id="faq"
          className="mt-24 grid grid-cols-1 gap-10 border-t border-[#ECE8DF] pt-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#A8863A]">
              Частые вопросы
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-tight text-[#233240]">
              Детали обучения
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#5C6E7E] md:text-sm">
              Хорошие манеры не стареют — они становятся вашей визитной
              карточкой.
            </p>
          </div>

          <div className="border-t border-[#ECE8DF] lg:col-span-8">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="border-b border-[#ECE8DF]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#A8863A]"
                  >
                    <span className="font-serif text-xl font-normal text-[#233240] md:text-2xl">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ECE8DF] text-[#233240]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-[1.75] text-[#3D4E5E]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A2530]/92 p-4 md:p-10"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="flex w-full max-w-4xl items-center justify-between pb-4 text-[#FAF8F5]">
            <span className="text-xs font-medium tabular-nums text-[#E8D39E]">
              0{lightboxIdx + 1} / 0{GALLERY_ITEMS.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Закрыть просмотр"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#233240]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div
            className="flex max-h-[75vh] w-full max-w-4xl items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Предыдущее фото"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + GALLERY_ITEMS.length) %
                    GALLERY_ITEMS.length,
                )
              }
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#233240]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="max-h-[72vh] max-w-full border border-[#FAF8F5]/15 object-contain"
            />
            <button
              type="button"
              aria-label="Следующее фото"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
              }
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#233240]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-4 text-center text-sm text-[#FAF8F5]/85">
            {activePhoto.caption}
          </p>
        </div>
      )}
    </section>
  );
}
