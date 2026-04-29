'use client';

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

export default function HomeClient({ featuredProducts }) {
  return (
    <section className="bg-cream/50">
      <div className="page-container py-16 md:py-24">
        <div className="mb-12 flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div className="min-w-0 sm:text-left">
            <span className="text-sm font-montserrat font-medium uppercase tracking-wider text-sage">Featured</span>
            <h2 className="mt-2 text-3xl font-playfair font-bold text-brown-deep md:text-4xl">
              Handpicked <span className="italic text-terracotta">favorites</span>
            </h2>
          </div>
          <Link
            href="/catalog"
            className="hidden shrink-0 items-center justify-center gap-2 self-center text-sm font-medium font-montserrat text-terracotta transition-colors hover:text-terracotta/80 sm:inline-flex sm:self-auto"
          >
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
        <div className="stagger-children grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10 sm:hidden">
          <Link href="/catalog" className="btn-outline">View All Products</Link>
        </div>
      </div>
    </section>
  );
}
