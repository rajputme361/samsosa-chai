import React from 'react';
import { Award, Flame, HeartHandshake } from 'lucide-react';
import { ShopConfig } from '../config/shopConfig';

interface AboutSectionProps {
  config: ShopConfig;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config }) => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-[#FDF5E8] border-y border-[#EADBC8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-[#EADBC8] bg-white aspect-[4/5]">
              <img
                src="/src/assets/images/menu_samosa_platter_1796103923821.jpg"
                alt="Freshly fried golden samosas with green and sweet chutneys"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#EADBC8] bg-white aspect-[4/5] mt-6">
              <img
                src="/src/assets/images/menu_mithai_assorted_1796103926026.jpg"
                alt="Traditional Indian sweets platter with milk barfi, besan laddu, and mawa peda"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right About Text */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#D95D14] mb-2">
              About {config.shopName}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#2C1810] tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              हमारे बारे में
            </h2>

            <p className="text-lg sm:text-xl text-[#2C1810] leading-relaxed font-medium mb-8">
              हमारा उद्देश्य ग्राहकों को ताज़ा, स्वादिष्ट और अच्छी गुणवत्ता वाले समोसे, चाय, Snacks और पारंपरिक भारतीय मिठाइयाँ उपलब्ध कराना है। यहाँ आपको हर दिन स्वाद और अपनापन मिलेगा।
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#EADBC8]">
              <div>
                <Flame className="w-5 h-5 text-[#D95D14] mb-2.5" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#2C1810]">
                  Fresh Daily Batches
                </h3>
                <p className="text-sm text-[#5C3A28] mt-1 leading-relaxed">
                  Hot samosas, snacks, and spiced chai prepared fresh every morning and evening.
                </p>
              </div>

              <div>
                <Award className="w-5 h-5 text-[#D95D14] mb-2.5" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#2C1810]">
                  Pure Ingredients
                </h3>
                <p className="text-sm text-[#5C3A28] mt-1 leading-relaxed">
                  Clean kitchen preparation with quality khoya, besan, dry fruits, and pure spices.
                </p>
              </div>

              <div>
                <HeartHandshake className="w-5 h-5 text-[#D95D14] mb-2.5" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#2C1810]">
                  Warm Local Trust
                </h3>
                <p className="text-sm text-[#5C3A28] mt-1 leading-relaxed">
                  Serving families, travellers, and celebrations across Sharaka Kheri &amp; Bhojpur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
