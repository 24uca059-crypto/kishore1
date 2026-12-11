import { COLLECTIONS } from '../data/catalog';

export default function TrendingCollections({ onSelectCollection, activeCollection }) {
  const handleSelect = (col) => {
    onSelectCollection(col.title);
    const el = document.querySelector('#catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="collections"
      className="max-w-[1440px] mx-auto px-page-mobile md:px-page-tablet lg:px-page-desktop py-gutter-xl md:py-section-sm lg:py-section-lg"
    >
      <div className="flex items-end justify-between mb-gutter-md md:mb-gutter-lg lg:mb-gutter-xl">
        <div>
          <p className="hidden lg:block font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-gutter-xs">
            Curated Edits
          </p>
          <h2 className="font-display text-display-md-mobile md:text-headline-lg lg:text-display-md text-on-surface">
            <span className="md:hidden">Trending</span>
            <span className="hidden md:inline">Trending Collections</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectCollection(null);
            const el = document.querySelector('#catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="font-label text-label-md lg:text-label-lg uppercase text-on-surface border-b border-primary pb-0.5 lg:pb-1 hover:text-on-surface-variant transition-colors duration-state-change"
        >
          <span className="lg:hidden">View All</span>
          <span className="hidden lg:inline">View All Edits</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
        {COLLECTIONS.map((col) => {
          const isSelected = activeCollection === col.title;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => handleSelect(col)}
              className={`group text-left relative h-64 md:h-auto md:aspect-[3/4] bg-surface-container-low overflow-hidden flex flex-col justify-end border transition-colors duration-state-change ${
                isSelected ? 'border-primary ring-1 ring-primary' : 'border-outline-variant'
              }`}
            >
              <img
                src={col.image}
                alt={col.imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-[1.03]"
              />
              <div className="relative z-10 m-gutter-md md:m-gutter-sm lg:m-gutter-lg bg-surface-container-lowest p-gutter-md md:p-gutter-sm lg:p-gutter-lg border border-outline-variant flex items-center justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-title md:font-label lg:font-headline text-title-md md:text-label-lg lg:text-headline-sm text-on-surface">
                    {col.title}
                  </h3>
                  <p className="hidden lg:block font-body text-body-sm text-on-surface-variant mt-0.5">
                    {col.subtitle}
                  </p>
                </div>
                <span className="material-symbols-outlined md:hidden lg:inline-block text-title-md lg:text-headline-sm text-on-surface shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5">
                  arrow_forward
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
