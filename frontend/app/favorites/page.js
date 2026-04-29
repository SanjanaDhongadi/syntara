'use client';

import Link from 'next/link';
import { useSelector } from 'react-redux';
import { selectFavorites } from '@/store/cartSlice';
import ProductCard from '@/components/ProductCard';

export default function Favorites() {
  const favorites = useSelector(selectFavorites);

  return (
    <div className="page-container-narrow flex-1 py-8">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-brown-deep">
          Your <span className="italic text-terracotta">Favorites</span>
        </h1>
        <p className="mt-2 font-montserrat text-brown-muted">
          {favorites.length > 0
            ? `${favorites.length} item${favorites.length !== 1 ? 's' : ''} saved`
            : 'Save products you love for later'}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex min-h-[50vh] flex-col items-center justify-center text-center animate-fade-in">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface-2)]">
            <svg className="h-8 w-8 text-[var(--color-border)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </div>
          <h3 className="font-playfair text-2xl font-bold text-[var(--color-text)]">No favorites yet</h3>
          <p className="mx-auto mb-6 mt-2 max-w-[320px] text-center text-[var(--color-text-muted)]">Explore our catalog and tap the ♡ to save items you love.</p>
          <Link href="/catalog" className="btn-primary mt-6 inline-block">Explore Catalog</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
