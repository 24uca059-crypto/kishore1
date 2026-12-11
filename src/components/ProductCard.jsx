import { useState } from 'react';
import { formatINR } from '../utils/formatters';

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
}) {
  const [selectedSwatchIndex, setSelectedSwatchIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const activeColor = product.swatches?.[selectedSwatchIndex]?.name || product.colorName;

  return (
    <article className="group h-full bg-surface-container-lowest border border-outline-variant flex flex-col">
      <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product, activeColor)}
          aria-label={`View ${product.name}`}
          className="block w-full h-full text-left"
        >
          {!imgFailed ? (
            <img
              src={product.image}
              alt={product.name}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-center bg-surface-container-low text-on-surface-variant">
              <span className="material-symbols-outlined text-headline-lg mb-gutter-xs">checkroom</span>
              <span className="font-label text-label-sm uppercase tracking-wider">{product.name}</span>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={() => onToggleWishlist(product)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-gutter-xs right-gutter-xs md:top-gutter-sm md:right-gutter-sm lg:top-gutter-md lg:right-gutter-md w-8 h-8 md:w-9 md:h-9 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change"
        >
          <span
            className={`material-symbols-outlined text-body-lg md:text-title-md ${
              isWishlisted ? 'filled text-primary' : ''
            }`}
          >
            favorite
          </span>
        </button>

        {/* Subtle Quick View pill on desktop hover */}
        <button
          type="button"
          onClick={() => onOpenProduct(product, activeColor)}
          className="hidden lg:inline-flex items-center justify-center absolute bottom-gutter-md left-1/2 -translate-x-1/2 bg-surface-container-lowest/95 text-on-surface border border-outline-variant px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm uppercase tracking-wider opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-state-change hover:bg-primary hover:text-on-primary"
        >
          Quick View
        </button>
      </div>

      <div className="p-gutter-sm md:p-gutter-md flex flex-col gap-gutter-xs flex-1">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => onOpenProduct(product, activeColor)}
            className="text-left font-title text-body-md md:text-title-md font-semibold text-on-surface hover:underline underline-offset-4"
          >
            {product.name}
          </button>
          <span className="hidden md:inline font-label text-label-sm text-on-surface-variant shrink-0">
            {product.rating} ★
          </span>
        </div>

        <p className="font-body text-body-sm text-on-surface-variant">
          {activeColor} · {product.category}
        </p>

        {/* Color Swatches */}
        {product.swatches && product.swatches.length > 1 && (
          <div className="flex items-center gap-gutter-sm pt-gutter-xs" role="group" aria-label={`Color options for ${product.name}`}>
            {product.swatches.map((swatch, idx) => {
              const isSelected = idx === selectedSwatchIndex;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  aria-label={`Select color ${swatch.name}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSwatchIndex(idx)}
                  className={`w-4 h-4 rounded-full border border-outline transition-all duration-state-change ${
                    isSelected ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface-container-lowest' : ''
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>
        )}

        <p className="font-mono text-mono-md text-on-surface tabular-nums mt-auto pt-gutter-xs">
          {formatINR(product.price)}
        </p>
      </div>

      <footer className="px-gutter-sm pb-gutter-sm md:px-gutter-md md:pb-gutter-md">
        <button
          type="button"
          onClick={() => onQuickAdd(product, activeColor, product.sizes[Math.min(1, product.sizes.length - 1)])}
          className="w-full bg-primary text-on-primary py-gutter-xs md:py-gutter-sm px-gutter-md rounded-sm uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
        >
          <span className="font-label text-label-sm md:text-label-md">Quick Add</span>
        </button>
      </footer>
    </article>
  );
}
