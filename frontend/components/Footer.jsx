import Link from 'next/link';

const socialLinks = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.95 1.35a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Z" />
      </svg>
    ),
  },
  {
    name: 'Pinterest',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-3.64 19.3c-.06-.82-.11-2.08.02-2.98l1.27-5.38s-.32-.65-.32-1.62c0-1.52.88-2.66 1.98-2.66.93 0 1.38.7 1.38 1.53 0 .93-.59 2.33-.9 3.63-.26 1.09.55 1.98 1.63 1.98 1.96 0 3.47-2.07 3.47-5.05 0-2.64-1.9-4.49-4.61-4.49-3.14 0-4.99 2.36-4.99 4.8 0 .95.37 1.97.82 2.53a.33.33 0 0 1 .08.32l-.33 1.34c-.05.22-.17.27-.4.16-1.47-.68-2.39-2.8-2.39-4.5 0-3.67 2.67-7.04 7.7-7.04 4.04 0 7.19 2.88 7.19 6.73 0 4.02-2.54 7.25-6.06 7.25-1.18 0-2.29-.61-2.67-1.35l-.73 2.8c-.26 1-.98 2.26-1.46 3.03.78.24 1.61.37 2.47.37A10 10 0 1 0 12 2Z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
        <path d="M18.9 2H22l-6.78 7.74L23.2 22h-6.25l-4.9-6.4L6.45 22H3.34l7.25-8.28L.8 2h6.4l4.43 5.84L18.9 2Zm-1.1 18.1h1.73L6.26 3.8H4.4l13.4 16.3Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#1A1410] px-[max(5vw,40px)] pb-8 pt-16 text-white/70">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-block">
              <span className="text-3xl font-playfair font-bold text-white">
                Syntara
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Where every piece tells a story. Premium handcrafted gifts for moments that matter.
            </p>
            <p className="mt-4 text-sm text-white/75">Handmade with ♥ in India</p>
            <p className="mt-2 text-sm text-white/75">hello@syntara.in</p>
          </div>
          <div className="text-left">
            <h4 className="mb-4 text-sm font-medium text-white">Quick Links</h4>
            <ul className="space-y-2">
              {[['Home', '/'], ['Catalog', '/catalog'], ['Gift Box', '/giftbox'], ['Favorites', '/favorites'], ['Login', '/login']].map(([label, path]) => (
                <li key={label}><Link href={path} className="text-sm text-white/60 transition-colors duration-150 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="text-left">
            <h4 className="mb-4 text-sm font-medium text-white">Categories</h4>
            <ul className="space-y-2">
              {[
                'Crochet & Textiles',
                'Pressed Flower Art',
                'Pottery & Clay',
                'Candles & Lamps',
                'Custom Jewelry',
                'Gift Boxes',
                'Name Wall Art',
                'Memory Kits',
              ].map((cat) => (
                <li key={cat}><Link href={`/catalog?category=${encodeURIComponent(cat)}`} className="text-sm text-white/60 transition-colors duration-150 hover:text-white">{cat}</Link></li>
              ))}
            </ul>
          </div>
          <div className="text-left sm:col-span-2 lg:col-span-1">
            <h4 className="mb-4 text-sm font-medium text-white">Connect</h4>
            <div className="mt-2 flex justify-start gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-[var(--color-primary)]"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
            <p className="mt-4 text-sm text-white/75">hello@syntara.in</p>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-white/40">© 2026 Syntara. All rights reserved. Crafted with intention.</p>
        </div>
      </div>
    </footer>
  );
}
