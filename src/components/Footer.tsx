import React from 'react';
import { MessageCircle, MapPin, Phone, SlidersHorizontal } from 'lucide-react';
import { MENU_CATEGORIES, MenuCategory, ShopConfig } from '../config/shopConfig';

interface FooterProps {
  config: ShopConfig;
  onSelectCategory: (category: MenuCategory) => void;
  onOpenOwnerEditor: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  config,
  onSelectCategory,
  onOpenOwnerEditor,
}) => {
  const cleanWhatsapp = config.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    `नमस्ते ${config.shopName}!`
  )}`;

  const handleCategoryClick = (category: MenuCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#2C1810] text-[#F6E6CE] border-t border-[#45271B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#45271B]">
          {/* Shop Name & Logo */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 text-xl font-bold text-[#FFFBF5] font-display">
              <span
                className="w-8 h-8 rounded-lg bg-[#D95D14] text-[#FFFBF5] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M12 3L3.5 17.5C3.1 18.2 3.6 19 4.4 19H19.6C20.4 19 20.9 18.2 20.5 17.5L12 3ZM12 7.5L16.8 16H7.2L12 7.5Z" />
                </svg>
              </span>
              <span>{config.shopName}</span>
            </div>
            <p className="text-sm text-[#D7C0A8] leading-relaxed max-w-sm">
              Fresh Samosa, Garma-Garam Chai, Snacks &amp; Traditional Indian Mithai prepared daily with care and warmth.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#FFFBF5]">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#D7C0A8]">
              <li>
                <a href="#top" className="hover:text-[#FDE68A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FDE68A] transition-colors">
                  Our Food Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FDE68A] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#FDE68A] transition-colors">
                  Location &amp; Hours
                </a>
              </li>
            </ul>
          </div>

          {/* Food Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#FFFBF5]">Food Categories</h3>
            <ul className="space-y-2.5 text-sm text-[#D7C0A8]">
              {MENU_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className="hover:text-[#FDE68A] transition-colors text-left cursor-pointer"
                  >
                    {category === 'Indian Sweets'
                      ? 'Indian Sweets (Mithai)'
                      : category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#FFFBF5]">Visit &amp; Contact</h3>
            <div className="space-y-3 text-sm text-[#D7C0A8]">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{config.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${config.phoneDisplay.replace(/[^\d+]/g, '')}`}
                  className="hover:text-[#FDE68A] transition-colors tabular-nums"
                >
                  {config.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Owner Editor Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#BFA38A]">
          <p>
            &copy; {new Date().getFullYear()} {config.shopName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenOwnerEditor}
            className="inline-flex items-center gap-1.5 text-[#D7C0A8] hover:text-[#FDE68A] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Owner Menu &amp; Price Editor</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
