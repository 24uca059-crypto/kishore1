import { useState } from 'react';
import { formatINR } from '../utils/formatters';

const FREE_DELIVERY_THRESHOLD = 2999;

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  promoCode,
  onApplyPromo,
  onRemovePromo,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onExploreNew,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [customerName, setCustomerName] = useState('Aarav Mehta');
  const [city, setCity] = useState('Mumbai');
  const [address, setAddress] = useState('14 Marine Drive, Churchgate');
  const [placedOrder, setPlacedOrder] = useState(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoCode === 'TONE15' ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = subtotal - discount;
  const deliveryFee = afterDiscount >= FREE_DELIVERY_THRESHOLD || afterDiscount === 0 ? 0 : 199;
  const total = afterDiscount + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - afterDiscount);

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'TONE15') {
      setPromoError('');
      onApplyPromo('TONE15');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try TONE15 for 15% off.');
    }
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    const orderId = `TT-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setPlacedOrder({
      orderId,
      total,
      city,
      customerName,
    });
    onPlaceOrder(orderId);
  };

  const handleCloseDrawer = () => {
    setIsCheckoutStep(false);
    setPlacedOrder(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div className="fixed inset-0 bg-primary/40" onClick={handleCloseDrawer} />

      <aside className="relative z-10 w-full max-w-md bg-surface-container-lowest border-l border-outline-variant shadow-editorial flex flex-col h-full">
        {/* Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between">
          <div>
            <h2 className="font-display text-headline-sm text-on-surface uppercase">
              {placedOrder ? 'Order Confirmed' : isCheckoutStep ? 'Express Checkout' : 'Shopping Bag'}
            </h2>
            {!placedOrder && (
              <p className="font-body text-body-sm text-on-surface-variant">
                {items.reduce((sum, i) => sum + i.qty, 0)} item(s)
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-headline-sm">close</span>
          </button>
        </div>

        {/* Body */}
        {placedOrder ? (
          <div className="flex-1 p-gutter-lg flex flex-col justify-center items-start gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-success text-on-success font-label text-label-sm uppercase tracking-wider">
              <span className="material-symbols-outlined text-body-md">check_circle</span>
              Order Placed
            </span>
            <h3 className="font-display text-headline-lg text-on-surface">
              Thank you, {placedOrder.customerName}.
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Your pieces are being prepared in plastic-free archival packaging for express dispatch to {placedOrder.city}.
            </p>
            <div className="w-full bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex justify-between">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">Order ID</span>
                <span className="font-mono text-mono-md text-on-surface">{placedOrder.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">Total Paid</span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatINR(placedOrder.total)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full bg-primary text-on-primary py-gutter-sm rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
            >
              Continue Exploring
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-md">
            <span className="material-symbols-outlined text-display-md text-outline">shopping_bag</span>
            <p className="font-body text-body-md text-on-surface-variant">
              Your bag is empty — explore new arrivals.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCloseDrawer();
                onExploreNew();
              }}
              className="bg-primary text-on-primary px-gutter-xl py-gutter-sm rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
            >
              Explore New Arrivals
            </button>
          </div>
        ) : isCheckoutStep ? (
          <form onSubmit={handleConfirmOrder} className="flex-1 flex flex-col overflow-y-auto">
            <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
              <button
                type="button"
                onClick={() => setIsCheckoutStep(false)}
                className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-body-lg">arrow_back</span>
                Back to Bag
              </button>

              <div>
                <label htmlFor="checkout-name" className="block font-label text-label-sm uppercase text-on-surface-variant mb-gutter-xs">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline px-gutter-md py-gutter-sm rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block font-label text-label-sm uppercase text-on-surface-variant mb-gutter-xs">
                  Delivery Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline px-gutter-md py-gutter-sm rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="checkout-city" className="block font-label text-label-sm uppercase text-on-surface-variant mb-gutter-xs">
                  City
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline px-gutter-md py-gutter-sm rounded-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs mt-auto">
                <div className="flex justify-between font-body text-body-sm text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between font-body text-body-sm text-success">
                    <span>Promo ({promoCode})</span>
                    <span className="font-mono tabular-nums">-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-body text-body-sm text-on-surface-variant">
                  <span>Express Delivery</span>
                  <span className="font-mono tabular-nums">{deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}</span>
                </div>
                <div className="flex justify-between font-title text-title-md text-on-surface border-t border-outline-variant pt-gutter-sm mt-gutter-xs">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">{formatINR(total)}</span>
                </div>
              </div>
            </div>

            <div className="p-gutter-lg border-t border-outline-variant bg-surface-container-lowest">
              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
              >
                Place Order · {formatINR(total)}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Free Delivery Progress */}
            <div className="px-gutter-lg py-gutter-sm bg-surface-container-low border-b border-outline-variant">
              <p className="font-body text-body-sm text-on-surface">
                {remainingForFree === 0
                  ? 'Complimentary Express Delivery unlocked.'
                  : `Add ${formatINR(remainingForFree)} more for complimentary express delivery.`}
              </p>
              <div className="w-full h-1 bg-surface-container mt-gutter-xs overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-surface-enter"
                  style={{
                    width: `${Math.min(100, (afterDiscount / FREE_DELIVERY_THRESHOLD) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-gutter-md pb-gutter-md border-b border-outline-variant last:border-b-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-28 object-cover bg-surface-container-low border border-outline-variant shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div>
                        <h3 className="font-title text-body-md font-semibold text-on-surface">
                          {item.name}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {item.color} · Size {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-outline hover:text-error transition-colors"
                      >
                        <span className="material-symbols-outlined text-title-md">delete</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-gutter-sm">
                      <div className="inline-flex items-center border border-outline-variant rounded-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container-low"
                        >
                          −
                        </button>
                        <span className="px-gutter-sm font-mono text-body-sm tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container-low"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-mono text-mono-md text-on-surface tabular-nums">
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo & Totals Footer */}
            <div className="p-gutter-lg border-t border-outline-variant bg-surface-container-lowest flex flex-col gap-gutter-md">
              {promoCode ? (
                <div className="flex items-center justify-between bg-accent-container text-on-accent-container px-gutter-md py-gutter-xs rounded-sm">
                  <span className="font-label text-label-sm uppercase tracking-wider">
                    Code <span className="font-mono">{promoCode}</span> applied (15% off)
                  </span>
                  <button
                    type="button"
                    onClick={onRemovePromo}
                    className="font-label text-label-sm underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePromoSubmit} className="flex flex-col gap-gutter-xs">
                  <div className="flex gap-gutter-sm">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (e.g. TONE15)"
                      className="flex-1 bg-surface-container-lowest border border-outline px-gutter-sm py-gutter-xs rounded-sm font-mono text-body-sm uppercase"
                    />
                    <button
                      type="submit"
                      className="bg-surface-container text-on-surface px-gutter-md py-gutter-xs rounded-sm font-label text-label-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="font-body text-body-sm text-error">{promoError}</p>
                  )}
                </form>
              )}

              <div className="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-sm">
                <div className="flex justify-between font-body text-body-sm text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between font-body text-body-sm text-success">
                    <span>Discount ({promoCode})</span>
                    <span className="font-mono tabular-nums">-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-title text-title-md text-on-surface">
                  <span>Estimated Total</span>
                  <span className="font-mono tabular-nums">{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCheckoutStep(true)}
                className="w-full bg-primary text-on-primary py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
