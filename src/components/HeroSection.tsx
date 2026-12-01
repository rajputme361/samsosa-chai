import React from 'react';
import { ArrowRight, MessageCircle, MapPin, Clock, Sparkles } from 'lucide-react';
import { HERO_BANNER_IMAGE, ShopConfig } from '../config/shopConfig';

interface HeroSectionProps {
  config: ShopConfig;
  onExploreMenu: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config, onExploreMenu }) => {
  const directWhatsappUrl = `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    `नमस्ते ${config.shopName}! मुझे ताज़ा समोसा, चाय / मिठाई ऑर्डर करनी है।`
  )}`;

  return (
    <section
      id="top"
      className="relative bg-gradient-to-b from-[#FFFBF5] via-[#FDF5E8] to-[#FFFBF5] border-b border-[#EADBC8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:py-16">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#9A3412] mb-4">
              <span>Sharaka Kheri, Post Bhojpur</span>
              <span aria-hidden="true">·</span>
              <span>Fresh Every Morning &amp; Evening</span>
            </div>

            <h1
              className="font-display font-bold text-[#2C1810] leading-[1.15] tracking-tight mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              {config.hindiHeroHeading}
            </h1>

            <p className="text-base sm:text-lg text-[#5C3A28] leading-relaxed max-w-xl mb-8">
              {config.heroSubtitle}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#D95D14] hover:bg-[#B84A0C] text-[#FFFBF5] font-semibold text-base shadow-sm transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D14] focus-visible:ring-offset-2"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Quiet Unboxed Shop Info Strip */}
            <div className="pt-6 border-t border-[#EADBC8] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#5C3A28]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D95D14] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Kiratpur – Muzzampur Narayan Road, Post Bhojpur, UP</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D95D14] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Open Daily · {config.openingHours[0]?.timing || '7:00 AM – 9:30 PM'}</span>
              </div>
            </div>
          </div>

          {/* Right Food Banner Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#EADBC8] bg-[#2C1810] shadow-md min-h-[260px] sm:min-h-[340px]">
              <img
                src={HERO_BANNER_IMAGE}
                alt="Fresh golden samosas with mint and tamarind chutney, steaming kulhad masala chai, and assorted Indian sweets on brass platters"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C1810]/85 via-[#2C1810]/35 to-transparent p-5 sm:p-6 flex items-end justify-between gap-4"
              >
                <div className="text-[#FFFBF5]">
                  <p className="text-xs font-medium text-[#FDE68A] mb-0.5">
                    Fresh Batch Served Hot
                  </p>
                  <p className="text-sm sm:text-base font-semibold">
                    Punjabi Samosa · Kulhad Chai · Pure Khoya Mithai
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Specialty Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-[#EADBC8] grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 font-display font-bold">
              01
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#2C1810]">
                Crispy Hot Samosa &amp; Snacks
              </h2>
              <p className="text-sm text-[#5C3A28] mt-1">
                Fried fresh in small batches throughout the day with spicy green &amp; sweet chutneys.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 font-display font-bold">
              02
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#2C1810]">
                Garma-Garam Adrak Chai
              </h2>
              <p className="text-sm text-[#5C3A28] mt-1">
                Rich milk tea brewed with fresh ginger and cardamom alongside chilled cold drinks.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 font-display font-bold">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#2C1810]">
                Traditional Indian Mithai
              </h2>
              <p className="text-sm text-[#5C3A28] mt-1">
                Gulab Jamun, Rasgulla, Milk Cake, Besan Laddu, Mawa Peda &amp; Milk Barfi made fresh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
