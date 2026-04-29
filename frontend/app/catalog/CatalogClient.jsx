'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { products as allProducts, categories, occasions } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export default function CatalogClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState('');
  const [selectedCategories, setSelectedCategories] = useState(() => (initialCategory ? [initialCategory] : []));
  const [priceRange, setPriceRange] = useState([]);
  const [customizableOnly, setCustomizableOnly] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Search debouncing (300ms)
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.occasion.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }
      if (selectedOccasion && product.occasion !== selectedOccasion) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
      if (priceRange.length > 0) {
        const matchesPrice = priceRange.some((range) => {
          if (range === 'under500') return product.price < 500;
          if (range === '500to1000') return product.price >= 500 && product.price <= 1000;
          if (range === 'above1000') return product.price > 1000;
          return true;
        });
        if (!matchesPrice) return false;
      }
      if (customizableOnly && !product.is_customizable) return false;
      return true;
    });
  }, [debouncedSearch, selectedOccasion, selectedCategories, priceRange, customizableOnly]);

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };
  const togglePriceRange = (range) => {
    setPriceRange((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]
    );
  };
  const clearFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setSelectedOccasion('');
    setSelectedCategories([]);
    setPriceRange([]);
    setCustomizableOnly(false);
  };
  const hasFilters = search || selectedOccasion || selectedCategories.length > 0 || priceRange.length > 0 || customizableOnly;

  return (
    <div className="min-h-0 flex-1">
      <section className="bg-[var(--color-surface-2)] px-[max(5vw,40px)] pb-8 pt-12">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="font-playfair text-[40px] text-[var(--color-text)]">
            Our <span className="italic text-[var(--color-primary)]">Catalog</span>
          </h1>
          <p className="mt-1 text-[var(--color-text-muted)]">Discover {allProducts.length} handmade treasures crafted with love</p>
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
            {occasions.map((occ) => (
              <button
                key={occ}
                onClick={() => setSelectedOccasion(selectedOccasion === occ ? '' : occ)}
                className={`site-pill whitespace-nowrap ${
                  selectedOccasion === occ
                    ? 'site-pill-active'
                    : ''
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="page-container py-8">
        <div className="mb-6 w-full min-w-0">
          <div className="relative w-full max-w-3xl">
            <svg className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9A8F87]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, occasion, or style..."
              className="catalog-search-input w-full pl-12"
              id="catalog-search"
            />
          </div>
        </div>

        {hasFilters && (
          <div className="mb-5">
            <button onClick={clearFilters} className="site-pill border-[var(--color-primary)] bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white">
              Clear All
            </button>
          </div>
        )}

        <div className="flex min-w-0 items-start gap-8 lg:gap-8">
        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-xl lg:hidden"
          id="mobile-filter-toggle"
          aria-label="Filters"
        >
          <span className="text-sm font-semibold">Filters ▾</span>
        </button>

        {/* Sidebar */}
        <aside
          className={`${sidebarOpen ? 'fixed inset-0 z-50 bg-black/30' : 'hidden'} lg:block lg:w-[280px] lg:shrink-0 lg:self-start lg:bg-transparent`}
          onClick={(e) => { if (e.target === e.currentTarget) setSidebarOpen(false); }}
        >
          <div
            className={`space-y-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 ${
              sidebarOpen ? 'animate-slide-down fixed right-0 top-0 h-full w-[min(100vw-1rem,24rem)] overflow-y-auto shadow-xl' : 'lg:sticky lg:top-[84px]'
            }`}
          >
            {sidebarOpen && (
              <div className="mb-4 flex items-center justify-between lg:hidden">
                <h3 className="font-playfair text-lg font-bold text-[var(--color-text)]">Filters</h3>
                <button onClick={() => setSidebarOpen(false)} className="p-1 text-[var(--color-text-muted)]">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            {/* Price Range */}
            <div>
              <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">Price Range</h3>
              <div className="space-y-2">
                {[
                  { key: 'under500', label: 'Under ₹500' },
                  { key: '500to1000', label: '₹500 – ₹1,000' },
                  { key: 'above1000', label: 'Above ₹1,000' },
                ].map((range) => (
                  <label key={range.key} className="group flex cursor-pointer items-center gap-3">
                    <input type="checkbox" checked={priceRange.includes(range.key)} onChange={() => togglePriceRange(range.key)} className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-primary)] accent-[var(--color-primary)]" />
                    <span className="text-sm text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-text)]">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Customizable */}
            <div>
              <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">Product Type</h3>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-sm font-medium text-[var(--color-text)]">Customizable Only</span>
                <div className="relative">
                  <input type="checkbox" checked={customizableOnly} onChange={(e) => setCustomizableOnly(e.target.checked)} className="peer sr-only" id="customizable-toggle" />
                  <div className="h-5 w-10 rounded-full bg-[var(--color-border)] transition-colors duration-200 peer-checked:bg-[var(--color-primary)]" />
                  <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 peer-checked:translate-x-5" />
                </div>
              </label>
            </div>

            {/* Categories */}
            <div>
              <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">Categories</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat.id} className="group flex cursor-pointer items-center gap-3">
                    <input type="checkbox" checked={selectedCategories.includes(cat.name)} onChange={() => toggleCategory(cat.name)} className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-primary)] accent-[var(--color-primary)]" />
                    <span className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-text)]">
                      <span>{cat.icon}</span>{cat.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="min-w-0 flex-1">
          <div className="mb-4">
            <span className="text-sm text-[var(--color-text-muted)]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            </span>
          </div>
          {filteredProducts.length === 0 ? (
            <div className="animate-fade-in py-20 text-center">
              <span className="mb-4 inline-block text-6xl">🔍</span>
              <h3 className="font-playfair text-xl font-bold text-[var(--color-text)]">No products found</h3>
              <p className="mt-2 text-[var(--color-text-muted)]">Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="btn-outline mt-6">Clear Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
