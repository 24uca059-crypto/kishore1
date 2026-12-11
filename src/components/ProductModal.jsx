import { useState, useEffect } from 'react';
import { formatINR } from '../utils/formatters';

export default function ProductModal({
  product,
  initialColor,
  isWishlisted,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}) {
  const [selectedColor, setSelectedColor] = useState(initialColor || product?.colorName);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[1] || product?.sizes?.[0] || 'M');

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor || product.colorName);
      setSelectedSize(product.sizes?.[1] || product.sizes?.[0] || 'M');
    }
  }, [product, initialColor]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md" role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="fixed inset-0 bg-primary/50" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl bg-surface-container-lowest border border-outline-variant shadow-editorial grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-gutter-md right-gutter-md z-20 w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low"
        >
          <span className="material-symbols-outlined text-title-md">close</span>
        </button>

        {/* Image */}
        <div className="md:col-span-6 aspect-[3/4] bg-surface-container-low">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="md:col-span-6 p-gutter-lg flex flex-col gap-gutter-md">
          <div>
            <div className="flex items-center justify-between gap-gutter-sm pr-8">
              <span className="font-mono text-body-sm text-on-surface-variant">{product.sku}</span>
              <span className="font-label text-label-sm bg-accent-container text-on-accent-container px-gutter-sm py-gutter-xs rounded-sm">
                {product.rating} ★
              </span>
            </div>
            <h2 className="font-display text-headline-lg text-on-surface mt-gutter-xs">
              {product.name}
            </h2>
            <p className="font-mono text-headline-sm text-on-surface tabular-nums mt-gutter-xs">
              {formatINR(product.price)}
            </p>
          </div>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {product.description}
          </p>

          <div className="border-t border-outline-variant pt-gutter-sm">
            <p className="font-label text-label-sm uppercase text-on-surface-variant mb-gutter-xs">
              Fabric &amp; Craft
            </p>
            <p className="font-body text-body-sm text-on-surface">{product.fabric}</p>
          </div>

          {/* Color Swatches */}
          <div>
            <p className="font-label text-label-sm uppercase text-on-surface-variant mb-gutter-xs">
              Colour: <span className="text-on-surface">{selectedColor}</span>
            </p>
            <div className="flex items-center gap-gutter-sm">
              {product.swatches?.map((swatch) => {
                const isSelected = swatch.name === selectedColor;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    aria-label={`Select ${swatch.name}`}
                    onClick={() => setSelectedColor(swatch.name)}
                    className={`w-6 h-6 rounded-full border border-outline transition-all duration-state-change ${
                      isSelected ? 'ring-2 ring-accent ring-offset-2' : ''
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <p className="font-label text-label-sm uppercase text-on-surface-variant mb-gutter-xs">
              Size: <span className="text-on-surface">{selectedSize}</span>
            </p>
            <div className="flex flex-wrap gap-gutter-sm">
              {product.sizes.map((size) => {
                const isSelected = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-10 px-gutter-md py-gutter-xs rounded-sm border font-label text-label-md transition-colors duration-state-change ${
                      isSelected
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-auto pt-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedColor, selectedSize);
                  onClose();
                }}
                className="flex-1 bg-primary text-on-primary py-gutter-sm px-gutter-lg rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product)}
                aria-label="Toggle wishlist"
                className="w-11 h-11 rounded-sm border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low"
              >
                <span className={`material-symbols-outlined text-title-md ${isWishlisted ? 'filled text-primary' : ''}`}>
                  favorite
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onBuyNow(product, selectedColor, selectedSize);
                onClose();
              }}
              className="w-full bg-surface-container-low text-on-surface border border-outline-variant py-gutter-sm rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-surface-container transition-colors duration-state-change"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
