import { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from './data/catalog';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrendingCollections from './components/TrendingCollections';
import ProductSection from './components/ProductSection';
import PromoBanner from './components/PromoBanner';
import TestimonialsSection from './components/TestimonialsSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import ProductModal from './components/ProductModal';
import SearchModal from './components/SearchModal';
import MobileMenuDrawer from './components/MobileMenuDrawer';
import InfoModal from './components/InfoModal';
import Toast from './components/Toast';

const INITIAL_CART = [
  {
    key: 'relaxed-linen-overshirt__Warm Sand__M',
    id: 'relaxed-linen-overshirt',
    name: 'Relaxed Linen Overshirt',
    color: 'Warm Sand',
    size: 'M',
    price: 3499,
    image: PRODUCTS[0].image,
    qty: 1,
  },
];

const INITIAL_WISHLIST = ['satin-finish-midi-slip', 'double-breasted-wool-coat'];

const CATEGORIES = ['All', 'Men', 'Women', 'Unisex', 'Accessories'];

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCollection, setSelectedCollection] = useState(null);

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('tt_cart');
      return saved ? JSON.parse(saved) : INITIAL_CART;
    } catch {
      return INITIAL_CART;
    }
  });

  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem('tt_wishlist');
      return saved ? JSON.parse(saved) : INITIAL_WISHLIST;
    } catch {
      return INITIAL_WISHLIST;
    }
  });

  const [promoCode, setPromoCode] = useState('');
  const [recentOrders, setRecentOrders] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  // Overlay states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeGuide, setActiveGuide] = useState(null);
  const [quickViewState, setQuickViewState] = useState({ product: null, color: null });

  useEffect(() => {
    try {
      localStorage.setItem('tt_cart', JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('tt_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg) => setToastMessage(msg);

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const isFiltered = selectedCategory !== 'All' || selectedCollection !== null;

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catMatch =
        selectedCategory === 'All' ||
        p.category === selectedCategory ||
        (selectedCategory === 'Men' && p.category === 'Unisex') ||
        (selectedCategory === 'Women' && p.category === 'Unisex');
      const colMatch = !selectedCollection || p.collection === selectedCollection;
      return catMatch && colMatch;
    });
  }, [selectedCategory, selectedCollection]);

  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.section === 'new-arrivals'),
    []
  );

  const bestSellers = useMemo(
    () => PRODUCTS.filter((p) => p.section === 'best-sellers'),
    []
  );

  const handleSelectNav = (link) => {
    setActiveNav(link.id);
    if (link.filter) {
      setSelectedCategory(link.filter);
      setSelectedCollection(null);
    }
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setSelectedCollection(null);
    if (cat === 'Men') setActiveNav('men');
    else if (cat === 'Women') setActiveNav('women');
    else setActiveNav('home');
  };

  const handleSelectCollection = (collectionTitle) => {
    setSelectedCollection(collectionTitle);
    setSelectedCategory('All');
    setActiveNav('collections');
  };

  const handleAddToCart = (product, color, size) => {
    const resolvedColor = color || product.colorName;
    const resolvedSize = size || product.sizes[0];
    const key = `${product.id}__${resolvedColor}__${resolvedSize}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          color: resolvedColor,
          size: resolvedSize,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    });
    showToast(`${product.name} added to bag`);
  };

  const handleBuyNow = (product, color, size) => {
    handleAddToCart(product, color, size);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (key, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: nextQty } : item))
    );
  };

  const handleRemoveCartItem = (key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
    showToast('Item removed from bag');
  };

  const handleToggleWishlist = (product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast('Removed from wishlist');
        return prev.filter((id) => id !== product.id);
      }
      showToast('Saved to wishlist');
      return [...prev, product.id];
    });
  };

  const handleMoveToCart = (product) => {
    handleAddToCart(product, product.colorName, product.sizes[0]);
    setWishlistIds((prev) => prev.filter((id) => id !== product.id));
  };

  const handleApplyPromo = (code) => {
    setPromoCode(code);
    showToast(`Promo code ${code} applied (15% off)`);
  };

  const handlePlaceOrder = (orderId) => {
    setRecentOrders((prev) => [orderId, ...prev]);
    setCartItems([]);
    setPromoCode('');
    showToast(`Order ${orderId} confirmed`);
  };

  const filterBar = (
    <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-lg pb-gutter-sm border-b border-outline-variant">
      <div className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm" role="tablist" aria-label="Filter catalog by category">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat && !selectedCollection;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(cat)}
              className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm md:text-label-md uppercase tracking-wider transition-colors duration-state-change ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {selectedCollection && (
        <div className="flex items-center gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider bg-accent-container text-on-accent-container px-gutter-sm py-gutter-xs rounded-sm">
            Edit: {selectedCollection}
          </span>
          <button
            type="button"
            onClick={() => setSelectedCollection(null)}
            className="font-label text-label-sm uppercase underline text-on-surface-variant hover:text-on-surface"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        wishlistCount={wishlistIds.length}
        cartCount={totalBagCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setActiveGuide('account')}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onShopCategory={handleCategoryChange} />

        <TrendingCollections
          activeCollection={selectedCollection}
          onSelectCollection={handleSelectCollection}
        />

        {/* Product Catalog */}
        <div id="catalog">
          {isFiltered ? (
            <ProductSection
              id="filtered-catalog"
              eyebrow={selectedCollection ? 'Curated Edit' : 'Filtered Selection'}
              title={selectedCollection || `${selectedCategory} Apparel`}
              actionLabel="View Full Catalog"
              onAction={() => handleCategoryChange('All')}
              products={filteredProducts}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickAdd={handleAddToCart}
              onOpenProduct={(product, color) => setQuickViewState({ product, color })}
              filterBar={filterBar}
            />
          ) : (
            <ProductSection
              id="men"
              eyebrow="Just Landed"
              title="New Arrivals"
              actionLabel="Shop All New"
              onAction={() => handleCategoryChange('Men')}
              products={newArrivals}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickAdd={handleAddToCart}
              onOpenProduct={(product, color) => setQuickViewState({ product, color })}
              filterBar={filterBar}
            />
          )}
        </div>

        <PromoBanner
          onExploreCapsule={() => {
            handleSelectCollection('Warm Minimalism');
            const el = document.querySelector('#catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          onApplyPromo={handleApplyPromo}
        />

        {!isFiltered && (
          <div className="pt-gutter-xl lg:pt-section-lg">
            <ProductSection
              id="women"
              eyebrow="Most Loved"
              title="Best-Selling Products"
              actionLabel="View Bestsellers"
              onAction={() => handleCategoryChange('Women')}
              products={bestSellers}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickAdd={handleAddToCart}
              onOpenProduct={(product, color) => setQuickViewState({ product, color })}
            />
          </div>
        )}

        <TestimonialsSection />

        <NewsletterSection
          onSubscribe={(email) =>
            showToast(`Subscribed ${email} to THREAD & TONE Journal`)
          }
        />
      </main>

      <Footer
        onFilterCategory={handleCategoryChange}
        onOpenGuide={(guideKey) => setActiveGuide(guideKey)}
      />

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        promoCode={promoCode}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setPromoCode('')}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onExploreNew={() => {
          handleCategoryChange('All');
          const el = document.querySelector('#catalog');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistProducts}
        onMoveToCart={handleMoveToCart}
        onRemoveWishlist={handleToggleWishlist}
      />

      <ProductModal
        product={quickViewState.product}
        initialColor={quickViewState.color}
        isWishlisted={
          quickViewState.product ? wishlistIds.includes(quickViewState.product.id) : false
        }
        onClose={() => setQuickViewState({ product: null, color: null })}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(product, color) => setQuickViewState({ product, color })}
        onQuickAdd={handleAddToCart}
      />

      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={handleSelectNav}
        onOpenAccount={() => setActiveGuide('account')}
      />

      <InfoModal
        activeGuide={activeGuide}
        onClose={() => setActiveGuide(null)}
        recentOrders={recentOrders}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}
