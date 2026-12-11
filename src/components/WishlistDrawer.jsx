import { formatINR } from '../utils/formatters';

export default function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onMoveToCart,
  onRemoveWishlist,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div className="fixed inset-0 bg-primary/40" onClick={onClose} />

      <aside className="relative z-10 w-full max-w-md bg-surface-container-lowest border-l border-outline-variant shadow-editorial flex flex-col h-full">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between">
          <div>
            <h2 className="font-display text-headline-sm text-on-surface uppercase">Saved Pieces</h2>
            <p className="font-body text-body-sm text-on-surface-variant">{items.length} item(s)</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-headline-sm">close</span>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-md">
            <span className="material-symbols-outlined text-display-md text-outline">favorite</span>
            <p className="font-body text-body-md text-on-surface-variant">
              Your wishlist is empty — tap the heart icon on any garment to save it here.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
            {items.map((product) => (
              <div
                key={product.id}
                className="flex gap-gutter-md pb-gutter-md border-b border-outline-variant last:border-b-0"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-28 object-cover bg-surface-container-low border border-outline-variant shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h3 className="font-title text-body-md font-semibold text-on-surface">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-outline hover:text-error"
                      >
                        <span className="material-symbols-outlined text-title-md">close</span>
                      </button>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {product.colorName} · {product.category}
                    </p>
                    <p className="font-mono text-mono-md text-on-surface tabular-nums mt-gutter-xs">
                      {formatINR(product.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onMoveToCart(product)}
                    className="mt-gutter-sm w-full bg-primary text-on-primary py-gutter-xs rounded-sm font-label text-label-sm uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
