import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  shopName: string;
  totalItems: number;
  totalAmount: number;
  currencySymbol: string;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  shopName,
  totalItems,
  totalAmount,
  currencySymbol,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'About Us', href: '#about' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFBF5]/95 backdrop-blur-md border-b border-[#EADBC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single line) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-[#2C1810] whitespace-nowrap shrink-0 font-display focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D14] rounded-md"
        >
          <span
            className="w-8 h-8 rounded-lg bg-[#D95D14] text-[#FFFBF5] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M12 3L3.5 17.5C3.1 18.2 3.6 19 4.4 19H19.6C20.4 19 20.9 18.2 20.5 17.5L12 3ZM12 7.5L16.8 16H7.2L12 7.5Z" />
            </svg>
          </span>
          <span>{shopName}</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C3A28]"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#D95D14] hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D14] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Cart Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#2C1810] hover:bg-[#D95D14] text-[#FFFBF5] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D14] focus-visible:ring-offset-2"
            aria-label={`Open shopping cart with ${totalItems} items`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Cart</span>
            <span className="tabular-nums bg-[#FFFBF5]/20 px-2 py-0.5 rounded-md text-xs">
              {totalItems > 0 ? `${totalItems} · ${currencySymbol}${totalAmount}` : '0'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#EADBC8] text-[#2C1810] hover:bg-[#FDF5E8] transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-[#EADBC8] bg-[#FFFBF5] px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="px-3 py-3 text-base font-medium text-[#2C1810] hover:bg-[#FDF5E8] hover:text-[#D95D14] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
