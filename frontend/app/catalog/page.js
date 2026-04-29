import { Suspense } from 'react';
import CatalogClient from './CatalogClient';

export const metadata = {
  title: 'Catalog — Syntara',
  description: 'Browse our collection of handmade, artisan products. Filter by category, occasion, price, and customization options.',
};

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen page-container py-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-playfair font-bold text-brown-deep">
            Our <span className="italic text-terracotta">Catalog</span>
          </h1>
          <p className="mt-2 font-montserrat text-brown-muted">Loading products...</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="aspect-square bg-beige" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-border rounded w-3/4" />
                <div className="h-3 bg-border rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    }>
      <CatalogClient />
    </Suspense>
  );
}
