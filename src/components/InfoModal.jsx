const GUIDE_CONTENT = {
  account: {
    eyebrow: 'Member Profile',
    title: 'THREAD & TONE Circle',
    body: [
      'Signed in as Guest Member · Mumbai, India.',
      'Enjoy complimentary express delivery above ₹2,999, 14-day hassle-free size exchanges, and early access to limited capsule drops.',
      'Use code TONE15 in your Shopping Bag for 15% off your first capsule bundle.',
    ],
  },
  shipping: {
    eyebrow: 'Client Care',
    title: 'Shipping & Delivery',
    body: [
      'Complimentary Express Delivery across India on all orders above ₹2,999. Standard delivery for orders under ₹2,999 is ₹199.',
      'Metro dispatches (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Pune) arrive within 2–3 business days in plastic-free archival packaging.',
    ],
  },
  returns: {
    eyebrow: 'Client Care',
    title: 'Returns & Exchanges',
    body: [
      'Unworn garments with original tags attached may be returned or exchanged within 14 days of delivery.',
      'Complimentary doorstep pickup is available across 18,000+ Indian pin codes.',
    ],
  },
  sizing: {
    eyebrow: 'Fit Architecture',
    title: 'Size & Fit Guide',
    body: [
      'XS (Chest 34–36 in) · S (Chest 36–38 in) · M (Chest 38–40 in) · L (Chest 40–42 in) · XL (Chest 42–44 in).',
      'Relaxed and boxy silhouettes are cut slightly generous for effortless layering. Take your true size for the intended architectural drape.',
    ],
  },
  concierge: {
    eyebrow: 'Client Care',
    title: 'Private Concierge',
    body: [
      'Personal styling advice, fabric care guidance, and bespoke fit consultations are available Monday to Saturday, 10:00 AM – 7:00 PM IST.',
      'Email: concierge@threadandtone.in · Studio: Kala Ghoda, Mumbai.',
    ],
  },
  social: {
    eyebrow: 'Community',
    title: 'Follow THREAD & TONE',
    body: [
      'Explore seasonal lookbooks, garment care notes, and atelier behind-the-scenes stories across @threadandtone.',
    ],
  },
};

export default function InfoModal({ activeGuide, onClose, recentOrders }) {
  if (!activeGuide) return null;

  const content = GUIDE_CONTENT[activeGuide] || GUIDE_CONTENT.account;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md" role="dialog" aria-modal="true" aria-label={content.title}>
      <div className="fixed inset-0 bg-primary/45" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg bg-surface-container-lowest border border-outline-variant shadow-editorial p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
              {content.eyebrow}
            </p>
            <h2 className="font-display text-headline-lg text-on-surface mt-gutter-xs">
              {content.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {content.body.map((para, i) => (
            <p key={i} className="font-body text-body-md text-on-surface-variant text-pretty">
              {para}
            </p>
          ))}
        </div>

        {activeGuide === 'account' && recentOrders.length > 0 && (
          <div className="border-t border-outline-variant pt-gutter-md">
            <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant mb-gutter-xs">
              Recent Session Orders
            </p>
            <div className="flex flex-col gap-gutter-xs">
              {recentOrders.map((id) => (
                <div key={id} className="flex items-center justify-between bg-surface-container-low px-gutter-md py-gutter-xs border border-outline-variant">
                  <span className="font-mono text-mono-md text-on-surface">{id}</span>
                  <span className="font-label text-label-sm uppercase text-success">Confirmed</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="self-start mt-gutter-xs bg-primary text-on-primary px-gutter-xl py-gutter-sm rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
        >
          Close
        </button>
      </div>
    </div>
  );
}
