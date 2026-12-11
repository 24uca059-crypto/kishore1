import { PROMO_CAPSULE } from '../data/catalog';

export default function PromoBanner({ onExploreCapsule, onApplyPromo }) {
  return (
    <section className="bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-mobile md:px-page-tablet lg:px-page-desktop py-gutter-xl md:py-section-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Image first on mobile, second on tablet/desktop */}
        <div className="order-1 md:order-2 lg:col-span-7 aspect-[16/9] overflow-hidden border border-outline-variant bg-surface-container">
          <img
            src={PROMO_CAPSULE.image}
            alt={PROMO_CAPSULE.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="order-2 md:order-1 lg:col-span-5 flex flex-col gap-gutter-sm lg:gap-gutter-md">
          <span className="hidden md:inline-flex self-start items-center px-gutter-sm py-gutter-xs rounded-sm bg-accent-container text-on-accent-container uppercase tracking-widest">
            <span className="font-label text-label-sm">{PROMO_CAPSULE.badge}</span>
          </span>

          <h2 className="font-display text-display-md-mobile md:text-headline-lg lg:text-display-md text-on-surface text-balance">
            {PROMO_CAPSULE.title}
          </h2>

          <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant max-w-md text-pretty">
            Enjoy {PROMO_CAPSULE.discountPercent}% off your first capsule bundle with code{' '}
            <button
              type="button"
              onClick={() => onApplyPromo(PROMO_CAPSULE.code)}
              title="Apply code TONE15 to bag"
              className="font-mono text-body-sm lg:text-mono-md text-on-surface font-semibold underline decoration-accent underline-offset-4 hover:text-warning transition-colors duration-state-change"
            >
              {PROMO_CAPSULE.code}
            </button>{' '}
            at checkout.
          </p>

          <div className="pt-gutter-xs lg:pt-gutter-sm flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={onExploreCapsule}
              className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-lg lg:px-gutter-xl py-gutter-sm lg:py-gutter-md rounded-sm uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
            >
              <span className="font-label text-label-md lg:text-label-lg">Explore Capsule</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
