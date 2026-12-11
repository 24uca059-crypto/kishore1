export default function Navbar({
  activeNav,
  onSelectNav,
  wishlistCount,
  cartCount,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenCart,
  onOpenMobileMenu,
}) {
  const navLinks = [
    { id: 'home', label: 'Home', href: '#top', filter: 'All' },
    { id: 'men', label: 'Men', href: '#catalog', filter: 'Men' },
    { id: 'women', label: 'Women', href: '#catalog', filter: 'Women' },
    { id: 'collections', label: 'Collections', href: '#collections', filter: null },
    { id: 'about', label: 'About', href: '#about', filter: null },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    onSelectNav(link);
    const target = document.querySelector(link.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-primary text-on-primary py-gutter-xs md:py-gutter-sm px-page-mobile md:px-page-tablet lg:px-page-desktop text-center">
        <p className="font-label text-label-sm uppercase tracking-wider lg:tracking-widest">
          <span className="lg:hidden">Free Delivery Above ₹2,999</span>
          <span className="hidden lg:inline">
            Complimentary Express Delivery Across India on Orders Above ₹2,999
          </span>
        </p>
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-page-mobile md:px-page-tablet lg:px-page-desktop h-14 md:h-16 lg:h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-xl">
          {/* Left: Hamburger (Mobile/Tablet) + Brand Wordmark */}
          <div className="flex items-center gap-gutter-sm md:gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-headline-sm">menu</span>
            </button>
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, navLinks[0])}
              className="font-display text-headline-sm md:text-headline-md lg:text-headline-lg text-on-surface tracking-tight uppercase shrink-0"
            >
              THREAD &amp; TONE
            </a>
          </div>

          {/* Center: Desktop & Tablet Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-lg lg:gap-gutter-xl">
            {navLinks.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`font-label text-label-md lg:text-label-lg uppercase pb-1 transition-colors duration-state-change ${
                    link.id === 'home' || link.id === 'about' ? 'hidden lg:inline-block' : ''
                  } ${
                    isActive
                      ? 'text-on-surface border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-gutter-xs lg:gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search catalog"
              className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md lg:text-headline-sm">search</span>
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="User account"
              className="hidden md:inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md lg:text-headline-sm">person</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md lg:text-headline-sm">favorite</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-4 lg:min-w-5 h-4 lg:h-5 px-1 rounded-full bg-accent text-on-accent tabular-nums">
                  <span className="font-label text-label-sm">{wishlistCount}</span>
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping cart"
              className="relative inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md lg:text-headline-sm">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-4 lg:min-w-5 h-4 lg:h-5 px-1 rounded-full bg-primary text-on-primary tabular-nums">
                  <span className="font-label text-label-sm">{cartCount}</span>
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
