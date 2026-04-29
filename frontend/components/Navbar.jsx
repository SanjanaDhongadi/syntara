'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { selectCartCount } from '@/store/cartSlice';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(() => {
    if (typeof window === 'undefined') return null;
    try {
      const storedUser = localStorage.getItem('syntara-user');
      const token = localStorage.getItem('syntara-token');
      return storedUser && token ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useSelector(selectCartCount);
  const pathname = usePathname();
  const menuRef = useRef(null);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/catalog', label: 'Catalog' },
    { href: '/giftbox', label: 'Gift Box' },
    { href: '/favorites', label: 'Favorites' },
  ];

  const isActive = (path) => pathname === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem('syntara-token');
    localStorage.removeItem('syntara-user');
    setUser(null);
    setMenuOpen(false);
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[rgba(247,243,238,0.92)] shadow-[var(--shadow-md)] backdrop-blur-[12px]'
          : 'bg-[rgba(247,243,238,0.92)] backdrop-blur-[12px]'
      }`}
      style={{
        borderBottom: '1px solid rgba(0, 0, 0, 0.07)',
        backgroundColor: 'rgba(247, 243, 238, 0.95)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <div className="page-container">
        <div className="relative grid h-[68px] grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-4">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-1 justify-self-start"
          >
            <span className="text-[22px] font-playfair font-bold">
              <span style={{ color: 'var(--color-text)' }}>Syn</span>
              <span style={{ color: 'var(--color-primary)' }}>tara</span>
            </span>
          </Link>

          <div className="absolute left-1/2 hidden min-w-0 -translate-x-1/2 items-center justify-center gap-6 md:flex lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative shrink-0 text-sm font-medium transition-colors duration-150 ${
                  isActive(link.href) ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-[var(--color-primary)] transition-all duration-150 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
            {!user ? (
              <Link
                href="/login"
                className="hidden rounded-[var(--radius-sm)] border px-4 py-2 text-[13px] font-medium text-[var(--color-text)] transition-all duration-150 hover:bg-[var(--color-text)] hover:text-white md:inline-flex"
                style={{ borderColor: 'var(--color-border)', borderWidth: '1.5px' }}
              >
                Sign In
              </Link>
            ) : (
              <div className="relative hidden md:block" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-0 bg-[#C4614A] text-[15px] font-bold leading-none text-white"
                >
                  {(user?.name || user?.displayName || user?.email || 'U').charAt(0).toUpperCase()}
                </button>
                {menuOpen && (
                  <div className="absolute right-0 top-[50px] z-[100] min-w-[220px] overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-white py-2 shadow-[var(--shadow-lg)]">
                    <div className="border-b border-[var(--color-border)] px-4 pb-4 pt-3">
                      <p className="text-[15px] font-semibold text-[var(--color-text)]">{user?.name || user?.displayName || 'Syntara User'}</p>
                      <p className="truncate text-xs text-[var(--color-text-muted)]">{user?.email || 'No email available'}</p>
                    </div>
                    <button className="w-full px-4 py-2.5 text-left text-sm text-[var(--color-text)] hover:bg-[var(--color-bg)]">🛍️ My Orders</button>
                    <Link href="/favorites" className="block px-4 py-2.5 text-sm text-[var(--color-text)] hover:bg-[var(--color-bg)]" onClick={() => setMenuOpen(false)}>❤️ My Favorites</Link>
                    <button className="w-full px-4 py-2.5 text-left text-sm text-[var(--color-text)] hover:bg-[var(--color-bg)]">🎁 My Gift Boxes</button>
                    <div className="my-1 border-t border-[var(--color-border)]" />
                    <button onClick={handleSignOut} className="w-full px-4 py-2.5 text-left text-sm text-[#E53E3E] hover:bg-[var(--color-bg)]">🚪 Sign Out</button>
                  </div>
                )}
              </div>
            )}
            <Link
              href="/cart"
              className="relative p-2 text-[var(--color-text)] transition-colors duration-200 hover:text-[var(--color-primary)]"
              id="cart-button"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 text-[10px] leading-none text-red-500">●</span>
              )}
            </Link>
            <button
              className="p-2 text-[var(--color-text)] md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              id="mobile-menu-button"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="animate-slide-down border-t border-[var(--color-border)] bg-[var(--color-bg)] md:hidden">
          <div className="page-container space-y-1 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200
                  ${isActive(link.href) ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]' : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]'}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex rounded-[var(--radius-sm)] border px-4 py-2 text-[13px] font-medium text-[var(--color-text)]"
              style={{ borderColor: 'var(--color-border)', borderWidth: '1.5px' }}
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
