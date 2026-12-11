import ProductCard from './ProductCard';

export default function ProductSection({
  id,
  eyebrow,
  title,
  actionLabel,
  onAction,
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
  filterBar,
}) {
  return (
    <section
      id={id}
      className="max-w-[1440px] mx-auto px-page-mobile md:px-page-tablet lg:px-page-desktop pb-gutter-xl md:py-section-sm lg:py-0 lg:pb-section-lg"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-md md:mb-gutter-lg lg:mb-gutter-xl">
        <div>
          {eyebrow && (
            <p className="hidden lg:block font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-gutter-xs">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-display-md-mobile md:text-headline-lg lg:text-display-md text-on-surface">
            {title}
          </h2>
        </div>

        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="font-label text-label-md lg:text-label-lg uppercase text-on-surface border-b border-primary pb-0.5 lg:pb-1 hover:text-on-surface-variant transition-colors duration-state-change"
          >
            {actionLabel}
          </button>
        )}
      </div>

      {filterBar}

      {products.length === 0 ? (
        <div className="bg-surface-container-low border border-outline-variant p-gutter-xl text-center">
          <p className="font-body text-body-md text-on-surface-variant mb-gutter-md">
            No garments match the current filter.
          </p>
          {onAction && (
            <button
              type="button"
              onClick={onAction}
              className="bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-sm font-label text-label-md uppercase tracking-wider"
            >
              Reset Filter
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md lg:gap-gutter-lg items-stretch">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickAdd={onQuickAdd}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
}
