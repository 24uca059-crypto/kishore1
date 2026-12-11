import { HERO_DATA } from '../data/catalog';

export default function HeroSection({ onShopCategory }) {
  const handleShop = (category) => {
    onShopCategory(category);
    const el = document.querySelector('#catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative w-full h-[460px] md:h-[520px] lg:h-[640px] bg-primary overflow-hidden">
      <img
        src={HERO_DATA.image}
        alt={HERO_DATA.imageAlt}
        className="w-full h-full object-cover object-center"
      />
      {/* Directional gradient scrim for legible editorial contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/45 to-transparent md:bg-gradient-to-r md:from-primary/85 md:via-primary/45 md:to-transparent" />

      <div className="absolute inset-0 max-w-[1440px] mx-auto px-page-mobile md:px-page-tablet lg:px-page-desktop pb-gutter-xl md:pb-0 flex flex-col justify-end md:justify-center">
        <div className="max-w-md lg:max-w-xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <span className="self-start inline-flex items-center px-gutter-sm lg:px-gutter-md py-gutter-xs rounded-sm bg-accent text-on-accent uppercase tracking-widest">
            <span className="font-label text-label-sm">{HERO_DATA.season}</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-on-primary text-balance uppercase">
            {HERO_DATA.title}
          </h1>

          <p className="hidden md:block font-body text-body-md lg:text-body-lg text-on-primary/90 max-w-md text-pretty">
            {HERO_DATA.subtitle}
          </p>

          <div className="grid grid-cols-2 md:flex items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs lg:pt-gutter-sm">
            <button
              type="button"
              onClick={() => handleShop('Men')}
              className="inline-flex items-center justify-center bg-secondary text-on-secondary py-gutter-sm px-gutter-lg lg:px-gutter-xl lg:py-gutter-md rounded-sm uppercase tracking-wider transition-colors duration-state-change hover:bg-accent hover:text-on-accent"
            >
              <span className="font-label text-label-md md:text-label-lg">SHOP MEN</span>
            </button>

            <button
              type="button"
              onClick={() => handleShop('Women')}
              className="inline-flex items-center justify-center bg-primary/70 md:bg-primary/60 text-on-primary border border-on-primary py-gutter-sm px-gutter-lg lg:px-gutter-xl lg:py-gutter-md rounded-sm uppercase tracking-wider transition-colors duration-state-change hover:bg-primary"
            >
              <span className="font-label text-label-md md:text-label-lg">SHOP WOMEN</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
