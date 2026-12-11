export default function MobileMenuDrawer({ isOpen, onClose, onNavigate, onOpenAccount }) {
  if (!isOpen) return null;

  const links = [
    { id: 'home', label: 'Home', href: '#top', filter: 'All' },
    { id: 'men', label: 'Men', href: '#catalog', filter: 'Men' },
    { id: 'women', label: 'Women', href: '#catalog', filter: 'Women' },
    { id: 'collections', label: 'Collections', href: '#collections', filter: null },
    { id: 'about', label: 'Worn & Loved', href: '#about', filter: null },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-start" role="dialog" aria-modal="true" aria-label="Navigation Menu">
      <div className="fixed inset-0 bg-primary/40" onClick={onClose} />

      <aside className="relative z-10 w-80 max-w-[85vw] bg-surface-container-lowest border-r border-outline-variant shadow-editorial flex flex-col h-full">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between">
          <span className="font-display text-headline-sm uppercase text-on-surface">THREAD &amp; TONE</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <nav className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link);
                onClose();
                const el = document.querySelector(link.href);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="font-display text-headline-md text-on-surface border-b border-outline-variant pb-gutter-sm flex items-center justify-between"
            >
              <span>{link.label}</span>
              <span className="material-symbols-outlined text-title-md text-on-surface-variant">arrow_forward</span>
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccount();
            }}
            className="mt-gutter-md inline-flex items-center gap-gutter-sm font-label text-label-lg uppercase tracking-wider text-on-surface"
          >
            <span className="material-symbols-outlined text-headline-sm">person</span>
            Account &amp; Orders
          </button>
        </nav>

        <div className="p-gutter-lg border-t border-outline-variant bg-surface-container-low">
          <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
            Autumn / Winter 2026 · INR (₹)
          </p>
        </div>
      </aside>
    </div>
  );
}
