'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, toggleFavorite, selectIsInCart, selectIsFavorite } from '@/store/cartSlice';
import { useToast } from './Toast';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector(selectIsInCart(product.id));
  const loved = useSelector(selectIsFavorite(product.id));
  const { showToast } = useToast();

  const [imageFailed, setImageFailed] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const categoryImages = {
    'Crochet & Textiles': 'https://granmade.in/cdn/shop/files/0a69c8_968c379c77204612810876217e731489_mv2.jpg?v=1715831910&width=20000',
    'Pressed Flower Art': 'https://images.unsplash.com/photo-1606041011872-596597976b25?w=400',
    'Pottery & Clay': 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400',
    'Candles & Lamps': 'https://images.unsplash.com/photo-1603905860560-f0cbe4f2a4f8?w=400',
    'Custom Jewelry': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    'Gift Boxes': 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=400',
  };
  const fallbackImage = useMemo(
    () => 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    []
  );
  const emergencyFallbackImage = useMemo(
    () => `https://picsum.photos/seed/${encodeURIComponent(product.name || 'syntara-product')}/400/300`,
    [product.name]
  );
  const primaryImage = product.image_url || product.image || categoryImages[product.category] || fallbackImage;
  const displayImage = imageFailed ? emergencyFallbackImage : primaryImage;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCart) return;
    dispatch(addItem(product));
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
    showToast(`${product.name} added to cart`, 'success');
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(product));
    showToast(
      loved ? 'Removed from favorites' : `${product.name} added to favorites`,
      loved ? 'info' : 'success'
    );
  };

  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-200 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[var(--shadow-lg)]"
      id={`product-card-${product.id}`}
    >
      {/* Image Area */}
      <div className="relative h-[220px] overflow-hidden bg-[var(--color-surface-2)]">
        <img
          src={displayImage}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[var(--color-text)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Quick View
          </span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleToggleFavorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-[var(--shadow-sm)]"
          id={`favorite-btn-${product.id}`}
        >
          <svg
            className={`h-5 w-5 transition-colors duration-200 ${loved ? 'text-[var(--color-primary)] fill-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}
            fill={loved ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>

        {/* Customizable badge */}
        {product.is_customizable && (
          <div className="absolute left-0 top-0 rounded-br-[var(--radius-sm)] bg-[rgba(201,153,58,0.9)] px-2.5 py-1 text-[11px] font-semibold text-white">
            Customizable
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1 text-[11px] uppercase tracking-[0.03em] text-[var(--color-text-muted)]">
            {product.category} · {product.occasion}
          </div>
          <h3 className="font-playfair text-[17px] font-semibold text-[var(--color-text)]">{product.name}</h3>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="text-lg font-bold text-[var(--color-text)]"><span className="text-sm">₹</span>{product.price.toLocaleString('en-IN')}</span>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={inCart}
            className={`inline-flex min-h-[2.35rem] min-w-[110px] items-center justify-center rounded-[var(--radius-sm)] px-4 py-2 text-[13px] font-semibold transition-all duration-200
              ${inCart
                ? 'cursor-default bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] active:scale-95'}`}
            id={`add-to-cart-${product.id}`}
          >
            {inCart ? '✓ In Cart' : addedFeedback ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
}
