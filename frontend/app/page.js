import Link from 'next/link';
import { categories, products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import HeroMosaic from '@/components/HeroMosaic';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <section
        className="relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(196,97,74,0.07) 0%, transparent 60%), var(--color-bg)',
          padding: '0 clamp(40px, 6vw, 100px)',
        }}
      >
        <div className="mx-auto flex min-h-[calc(100vh-68px)] w-full max-w-[1440px] flex-col items-center gap-10 py-0 lg:flex-row lg:gap-[60px]">
          <div className="w-full max-w-[580px] pb-10 pt-10 lg:w-[52%]" style={{ paddingLeft: 'clamp(40px, 6vw, 96px)' }}>
            <span className="mb-5 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#F5E6E2] px-[14px] py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#C4614A]">
              ✦ Handmade with intention
            </span>
            <h1 className="max-w-[560px] font-playfair text-[clamp(36px,4.5vw,58px)] font-bold leading-[1.15] text-[var(--color-text)]">
              Where every piece
              <br />
              tells a
              <br />
              <span className="italic text-[var(--color-primary)]">story.</span>
            </h1>
            <p className="mt-5 max-w-[460px] text-base leading-[1.7] text-[var(--color-text-muted)]">
              Premium handcrafted gifts for moments that matter. Each piece is lovingly made by skilled artisans across India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-[14px]">
              <Link
                href="/giftbox"
                className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border-0 bg-[#C4614A] px-8 py-4 text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A84D39] hover:shadow-[0_8px_24px_rgba(196,97,74,0.3)]"
              >
                Build a Gift Box →
              </Link>
              <Link
                href="/catalog"
                className="inline-flex items-center rounded-[var(--radius-sm)] border-2 border-[#1E1A18] bg-transparent px-8 py-4 text-[15px] font-semibold text-[#1E1A18] transition-all duration-200 hover:bg-[#1E1A18] hover:text-white"
              >
                Explore Catalog
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-2 text-sm text-[#7A6E68]">
              <span><strong className="text-[#1E1A18]">500+</strong> Happy Customers</span>
              <span className="text-[#D4CFC8]">·</span>
              <span><strong className="text-[#1E1A18]">12</strong> Unique Products</span>
              <span className="text-[#D4CFC8]">·</span>
              <span><strong className="text-[#1E1A18]">8</strong> Categories</span>
            </div>
          </div>
          <div className="w-full overflow-hidden pr-[clamp(20px,4vw,60px)] lg:w-[48%]">
            <HeroMosaic />
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface-2)] py-6">
        <div className="page-container grid grid-cols-1 gap-3 md:grid-cols-4">
          {[
            '🚚 Free Delivery above ₹999',
            '🎨 100% Handcrafted',
            '✨ Customizable Gifts',
            '💝 Gift Wrapping Included',
          ].map((item, index) => (
            <div
              key={item}
              className={`flex items-center justify-center gap-2 text-[13px] font-medium text-[var(--color-text-muted)] ${
                index < 3 ? 'md:border-r md:border-[var(--color-border)]' : ''
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="page-container py-16 md:py-20">
        <div className="mb-10 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-primary)]">Browse by category</span>
          <h2 className="mt-3 font-playfair text-[clamp(28px,4vw,40px)] text-[var(--color-text)]">
            Curated with care
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalog?category=${encodeURIComponent(cat.name)}`}
              className="cursor-pointer rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 pb-6 pt-8 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-hover)]"
            >
              <span className="text-5xl leading-none">{cat.icon}</span>
              <h3 className="mt-3.5 text-[15px] font-semibold text-[var(--color-text)]">{cat.name}</h3>
              <p className="mt-1.5 text-xs text-[var(--color-text-muted)]">{cat.count} items</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-container py-16">
        <div className="mb-10">
          <span className="inline-flex items-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-primary)]">Our Collection</span>
          <h2 className="mt-3 font-playfair text-4xl text-[var(--color-text)]">Handpicked for you</h2>
          <p className="mt-2 text-[var(--color-text-muted)]">Discover pieces that carry stories worth telling</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-6 text-right">
          <Link href="/catalog" className="text-sm font-semibold text-[var(--color-primary)]">View All Products →</Link>
        </div>
      </section>

    </div>
  );
}
