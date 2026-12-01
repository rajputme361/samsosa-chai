import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
} from '../config/shopConfig';
import { FoodCard } from './FoodCard';

export type CategoryFilter = 'All' | MenuCategory;

interface MenuSectionProps {
  items: MenuItem[];
  currencySymbol: string;
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  cartQuantities: Record<string, number>;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  items,
  currencySymbol,
  activeCategory,
  onSelectCategory,
  cartQuantities,
  onAddToCart,
  onUpdateQuantity,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.hindiName.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  const categoriesToRender: MenuCategory[] =
    activeCategory === 'All' ? MENU_CATEGORIES : [activeCategory];

  return (
    <section id="menu" className="py-14 sm:py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D95D14] mb-2">
              हमारा ताज़ा मेनू · Freshly Prepared Daily
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#2C1810] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Our Food Menu
            </h2>
            <p className="text-base text-[#5C3A28] mt-2">
              Choose your favourite snacks, garma-garam chai, and traditional Indian sweets to add to your WhatsApp order.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#8C5A3C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search samosa, chai, mithai..."
              aria-label="Search food menu"
              className="w-full pl-10 pr-9 py-2.5 min-h-[44px] rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810] placeholder:text-[#9A7B66] focus:outline-none focus:ring-2 focus:ring-[#D95D14] focus:border-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#8C5A3C] hover:text-[#2C1810] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FDF5E8] border border-[#EADBC8] rounded-xl w-fit mb-10"
          role="tablist"
          aria-label="Menu categories"
        >
          {(['All', ...MENU_CATEGORIES] as CategoryFilter[]).map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#2C1810] text-[#FFFBF5] shadow-sm'
                    : 'text-[#5C3A28] hover:text-[#2C1810] hover:bg-white/60'
                }`}
              >
                {category === 'Indian Sweets' ? 'Indian Sweets (Mithai)' : category === 'All' ? 'All Items' : category}
              </button>
            );
          })}
        </div>

        {/* Menu Groups */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-14 px-6 bg-[#FDF5E8] rounded-2xl border border-[#EADBC8]">
            <p className="text-lg font-semibold text-[#2C1810]">
              No items matched "{searchQuery}"
            </p>
            <p className="text-sm text-[#5C3A28] mt-1">
              Try clearing your search or switching to All Items.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#D95D14] text-white text-sm font-semibold hover:bg-[#B84A0C] transition-colors cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {categoriesToRender.map((category) => {
              const categoryItems = filteredItems.filter(
                (item) => item.category === category
              );
              if (categoryItems.length === 0) return null;
              const meta = CATEGORY_LABELS[category];

              return (
                <div key={category} id={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#EADBC8]">
                    <div>
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-2xl font-bold text-[#2C1810]">
                          {meta.title}
                        </h3>
                        <span className="text-sm font-medium text-[#D95D14]">
                          {meta.hindi}
                        </span>
                      </div>
                      <p className="text-sm text-[#5C3A28] mt-1">
                        {meta.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#7C4D33] tabular-nums shrink-0">
                      {categoryItems.length} {categoryItems.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                    {categoryItems.map((item) => (
                      <FoodCard
                        key={item.id}
                        item={item}
                        currencySymbol={currencySymbol}
                        quantityInCart={cartQuantities[item.id] || 0}
                        onAddToCart={onAddToCart}
                        onUpdateQuantity={onUpdateQuantity}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
