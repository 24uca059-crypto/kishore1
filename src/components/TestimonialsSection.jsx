import { TESTIMONIALS } from '../data/catalog';

export default function TestimonialsSection() {
  return (
    <section
      id="about"
      className="bg-surface-container-low border-t border-outline-variant py-gutter-xl md:py-section-sm lg:py-section-lg"
    >
      <div className="max-w-[1440px] mx-auto px-page-mobile md:px-page-tablet lg:px-page-desktop">
        <div className="mb-gutter-md md:mb-gutter-lg lg:mb-gutter-xl">
          <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-gutter-xs">
            Community
          </p>
          <h2 className="font-display text-display-md-mobile md:text-headline-lg lg:text-display-md text-on-surface">
            Worn &amp; Loved
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="h-full bg-surface-container-lowest border border-outline-variant p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{item.meta}</p>
                </div>
                <span className="bg-accent-container text-on-accent-container px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md shrink-0">
                  {item.rating} ★
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                &ldquo;{item.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
