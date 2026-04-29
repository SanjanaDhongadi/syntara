'use client';

import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, selectCartCount, removeItem, updateQuantity, clearCart } from '@/store/cartSlice';
import { useToast } from '@/components/Toast';

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const cartCount = useSelector(selectCartCount);
  const { showToast } = useToast();

  const handleRemove = (item) => {
    dispatch(removeItem(item.id));
    showToast(`${item.name} removed from cart`, 'info');
  };

  return (
    <div className="page-container-narrow flex-1 py-8">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-brown-deep">
          Your <span className="italic text-terracotta">Cart</span>
        </h1>
        <p className="mt-2 font-montserrat text-brown-muted">
          {cartItems.length > 0
            ? `${cartCount} item${cartCount !== 1 ? 's' : ''} in your cart`
            : 'Your cart is waiting to be filled'}
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex min-h-[50vh] flex-col items-center justify-center py-10 text-center animate-fade-in">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface-2)]">
            <svg className="h-8 w-8 text-[var(--color-border)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
          <h3 className="font-playfair text-2xl font-bold text-[var(--color-text)]">Your cart is empty</h3>
          <p className="mx-auto mb-6 mt-2 max-w-[320px] text-center text-[var(--color-text-muted)]">Discover our handcrafted collection and add something special.</p>
          <Link href="/catalog" className="btn-primary mt-6 inline-block">Explore Catalog</Link>
        </div>
      ) : (
        <div className="animate-fade-in lg:grid lg:grid-cols-[1.65fr_1fr] lg:items-start lg:gap-8">
          <div className="space-y-3">
            {cartItems.map((item, index) => {
              const emoji = item.emoji || '🎨';
              const qty = item.quantity || 1;
              return (
                <div
                  key={item.id}
                  className="card animate-fade-in-up flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-4"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  id={`cart-item-${item.id}`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <Link
                      href={`/product/${item.id}`}
                      className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-beige"
                    >
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="h-full w-full rounded-xl object-cover" />
                      ) : (
                        <span className="text-2xl">{emoji}</span>
                      )}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-medium font-montserrat text-brown-deep">{item.name}</h3>
                      <span className="text-xs font-montserrat text-brown-muted">{item.category}</span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border pt-3 sm:border-0 sm:pt-0 sm:justify-end">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => (qty > 1 ? dispatch(updateQuantity({ id: item.id, quantity: qty - 1 })) : handleRemove(item))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-sm text-brown-muted transition-all duration-200 hover:border-terracotta hover:text-terracotta"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-sm font-medium font-montserrat text-brown-deep">{qty}</span>
                      <button
                        type="button"
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: qty + 1 }))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-sm text-brown-muted transition-all duration-200 hover:border-terracotta hover:text-terracotta"
                      >
                        +
                      </button>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="min-w-[4.5rem] text-right text-base font-medium font-montserrat text-terracotta">
                        ₹{(item.price * qty).toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemove(item)}
                        className="shrink-0 rounded-lg p-2 text-brown-muted transition-all duration-200 hover:bg-red-50 hover:text-red-500"
                        id={`remove-cart-${item.id}`}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card mt-6 p-6 lg:sticky lg:top-24 lg:mt-0">
            <div className="space-y-3">
              <div className="flex items-center justify-between font-montserrat text-sm">
                <span className="text-brown-muted">Subtotal ({cartCount} items)</span>
                <span className="text-brown-deep">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between font-montserrat text-sm">
                <span className="text-brown-muted">Delivery</span>
                <span className="text-sage font-medium">Free</span>
              </div>
              <div className="border-t border-border pt-3 flex items-center justify-between">
                <span className="font-montserrat font-medium text-brown-deep text-lg">Total</span>
                <span className="font-montserrat font-medium text-terracotta text-2xl">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/checkout" className="btn-primary w-full rounded-[var(--radius-md)] py-4 text-center text-base" id="checkout-btn">
                Proceed to Checkout
              </Link>
              <button
                type="button"
                onClick={() => {
                  dispatch(clearCart());
                  showToast('Cart cleared', 'info');
                }}
                className="btn-outline w-full"
                id="clear-cart-btn"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
