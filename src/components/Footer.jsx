export default function Footer({ onFilterCategory, onOpenGuide }) {
  const scrollToCatalog = (category) => {
    onFilterCategory(category);
    const el = document.querySelector('#catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-primary text-on-primary border-t border-outline-variant">
      {/* Desktop Footer */}
      <div className="hidden lg:grid max-w-[1440px] mx-auto px-page-desktop py-section-sm grid-cols-12 gap-gutter-xl">
        <div className="col-span-4 flex flex-col gap-gutter-md">
          <span className="font-display text-headline-lg uppercase">THREAD &amp; TONE</span>
          <p className="font-body text-body-sm text-on-primary/80 max-w-xs text-pretty">
            Contemporary minimalist apparel designed for everyday poise. Crafted in small batches with traceable natural fibres.
          </p>
        </div>

        <div className="col-span-2 flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md uppercase tracking-widest text-accent">Shop</h3>
          <button type="button" onClick={() => scrollToCatalog('Men')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Men&apos;s Apparel
          </button>
          <button type="button" onClick={() => scrollToCatalog('Women')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Women&apos;s Apparel
          </button>
          <button type="button" onClick={() => scrollToCatalog('Accessories')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Accessories
          </button>
          <button type="button" onClick={() => scrollToCatalog('All')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            New Arrivals
          </button>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md uppercase tracking-widest text-accent">Client Care</h3>
          <button type="button" onClick={() => onOpenGuide('shipping')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Shipping &amp; Delivery
          </button>
          <button type="button" onClick={() => onOpenGuide('returns')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Returns &amp; Exchanges
          </button>
          <button type="button" onClick={() => onOpenGuide('sizing')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Size &amp; Fit Guide
          </button>
          <button type="button" onClick={() => onOpenGuide('concierge')} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Contact Concierge
          </button>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md uppercase tracking-widest text-accent">Follow Us</h3>
          <a href="#top" onClick={(e) => { e.preventDefault(); onOpenGuide('social'); }} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Instagram
          </a>
          <a href="#top" onClick={(e) => { e.preventDefault(); onOpenGuide('social'); }} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            Pinterest
          </a>
          <a href="#top" onClick={(e) => { e.preventDefault(); onOpenGuide('social'); }} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            YouTube
          </a>
          <a href="#top" onClick={(e) => { e.preventDefault(); onOpenGuide('social'); }} className="font-body text-body-sm text-on-primary/80 hover:text-on-primary">
            X (Twitter)
          </a>
        </div>
      </div>

      {/* Tablet & Mobile Footer */}
      <div className="lg:hidden px-page-mobile md:px-page-tablet py-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md md:border-b md:border-on-primary/15 md:pb-gutter-lg">
          <span className="font-display text-headline-md uppercase">THREAD &amp; TONE</span>
          <div className="flex flex-wrap gap-gutter-md md:gap-gutter-lg">
            <button type="button" onClick={() => scrollToCatalog('Men')} className="font-body md:font-label text-body-sm md:text-label-md text-on-primary/80 hover:text-on-primary">
              Men
            </button>
            <button type="button" onClick={() => scrollToCatalog('Women')} className="font-body md:font-label text-body-sm md:text-label-md text-on-primary/80 hover:text-on-primary">
              Women
            </button>
            <button type="button" onClick={() => onOpenGuide('sizing')} className="font-body md:font-label text-body-sm md:text-label-md text-on-primary/80 hover:text-on-primary">
              Size Guide
            </button>
            <button type="button" onClick={() => onOpenGuide('shipping')} className="font-body md:font-label text-body-sm md:text-label-md text-on-primary/80 hover:text-on-primary">
              Delivery
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-on-primary/15 py-gutter-md lg:py-gutter-lg px-page-mobile md:px-page-tablet lg:px-page-desktop max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-xs">
        <p className="font-body text-body-sm text-on-primary/70">© 2026 THREAD &amp; TONE. All rights reserved.</p>
        <p className="font-body text-body-sm text-on-primary/70">INR (₹) · India</p>
      </div>
    </footer>
  );
}
