import { useState } from 'react';
import { Minus, Plus, Check } from 'lucide-react';
import { SHOP_PRODUCTS } from '../../data/mainframeData';
import type { CartItem } from '../../types';

interface ShopPanelProps {
  cart: CartItem[];
  onAddToCart: (productId: string) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onClearCart: () => void;
}

export function ShopPanel({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onClearCart,
}: ShopPanelProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, entry) => {
    const product = SHOP_PRODUCTS.find((p) => p.id === entry.productId);
    return sum + (product ? product.price * entry.quantity : 0);
  }, 0);

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleReserveOrder = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <div className="flex flex-col gap-8">
      {orderPlaced && (
        <div
          className="rounded-lg border border-black/15 bg-neutral-50 p-5 flex items-start gap-3"
          role="status"
        >
          <Check className="h-5 w-5 text-black shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
          <div>
            <p className="text-[15px] font-medium text-black">Reservation received</p>
            <p className="mt-1 text-[14px] text-neutral-600 leading-relaxed">
              We logged your edition request locally in this preview. No payment has been charged.
            </p>
            <button
              type="button"
              onClick={() => setOrderPlaced(false)}
              className="mt-3 text-[13px] text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition-opacity duration-200"
            >
              Dismiss notice
            </button>
          </div>
        </div>
      )}

      <div className="divide-y divide-black/10 border-t border-b border-black/10">
        {SHOP_PRODUCTS.map((product) => {
          const entry = cart.find((c) => c.productId === product.id);
          const qty = entry?.quantity ?? 0;

          return (
            <article key={product.id} className="py-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-neutral-500">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.edition}</span>
                </div>
                <h3 className="mt-1 font-heading text-[20px] leading-snug tracking-[-0.01em] text-black">
                  {product.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-700 max-w-[50ch]">
                  {product.description}
                </p>
                <p className="mt-1.5 text-[13px] text-neutral-500">{product.details}</p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 sm:min-w-[128px]">
                <span className="font-heading text-[20px] text-black tabular-nums">
                  ${product.price}
                </span>

                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOrderPlaced(false);
                      onAddToCart(product.id);
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-black bg-white px-4 py-1.5 text-[14px] text-black whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
                  >
                    Add to bag
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/15 px-2 py-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, -1)}
                      aria-label={`Remove one ${product.title}`}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-black cursor-pointer hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </button>
                    <span className="min-w-[20px] text-center text-[14px] tabular-nums text-black">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, 1)}
                      aria-label={`Add one more ${product.title}`}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-black cursor-pointer hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {totalItems > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-black pt-5">
          <div>
            <p className="text-[14px] text-neutral-600 tabular-nums">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} in bag
            </p>
            <p className="font-heading text-[24px] text-black tabular-nums">
              Subtotal: ${subtotal}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReserveOrder}
            className="inline-flex items-center justify-center rounded-full bg-black px-6 py-2.5 text-[15px] text-white whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            Reserve order
          </button>
        </div>
      )}
    </div>
  );
}
