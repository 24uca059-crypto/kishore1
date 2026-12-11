import { useState, useMemo } from 'react';
import { formatINR } from '../utils/formatters';

export default function SearchModal({ isOpen, onClose, products, onSelectProduct, onQuickAdd }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    );
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-gutter-xl md:pt-16 px-gutter-md" role="dialog" aria-modal="true" aria-label="Search Catalog">
      <div className="fixed inset-0 bg-primary/45" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-surface-container-lowest border border-outline-variant shadow-editorial flex flex-col max-h-[80vh]">
        <div className="p-gutter-md border-b border-outline-variant flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-headline-sm text-on-surface-variant">search</span>
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search linen, wool coat, monochrome, men, women..."
            className="flex-1 bg-transparent border-none font-body text-body-lg text-on-surface placeholder:text-outline focus:ring-0"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="overflow-y-auto p-gutter-md flex flex-col gap-gutter-sm">
          <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
            {results.length} {results.length === 1 ? 'Result' : 'Results'}
          </p>

          {results.length === 0 ? (
            <p className="py-gutter-xl text-center font-body text-body-md text-on-surface-variant">
              No garments found matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {results.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-gutter-md p-gutter-sm border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product, product.colorName);
                      onClose();
                    }}
                    className="flex items-center gap-gutter-md flex-1 text-left"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-18 object-cover border border-outline-variant shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-title text-body-md font-semibold text-on-surface truncate">
                        {product.name}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {product.category} · {product.colorName}
                      </p>
                      <p className="font-mono text-body-sm text-on-surface tabular-nums mt-0.5">
                        {formatINR(product.price)}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(product, product.colorName, product.sizes[0])}
                    aria-label={`Quick add ${product.name}`}
                    className="px-gutter-sm py-gutter-xs bg-primary text-on-primary rounded-sm font-label text-label-sm uppercase shrink-0"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
