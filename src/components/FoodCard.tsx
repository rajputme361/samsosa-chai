import React from 'react';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../config/shopConfig';
import { SafeFoodMedia } from './FoodIllustration';

interface FoodCardProps {
  item: MenuItem;
  currencySymbol: string;
  quantityInCart: number;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  item,
  currencySymbol,
  quantityInCart,
  onAddToCart,
  onUpdateQuantity,
}) => {
  return (
    <article className="group bg-white rounded-2xl border border-[#EADBC8] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 4:3 Food Media Container */}
      <div className="relative aspect-[4/3] w-full bg-[#FDF5E8] overflow-hidden shrink-0">
        <SafeFoodMedia
          src={item.image}
          illustration={item.illustration}
          alt={`${item.name} (${item.hindiName})`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Unboxed Metadata Line */}
          <div className="flex items-center gap-2 text-xs text-[#8C5A3C] font-medium mb-1.5">
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.unit}</span>
            {item.popular && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#D95D14] font-semibold">Bestseller</span>
              </>
            )}
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-bold text-[#2C1810] leading-snug">
              {item.name}
            </h3>
            <span className="text-xs font-medium text-[#7C4D33] shrink-0">
              {item.hindiName}
            </span>
          </div>

          <p className="text-sm text-[#5C3A28] leading-relaxed mt-2 line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Price + Action Row */}
        <div className="pt-3 border-t border-[#F3E7D7] flex items-center justify-between gap-3">
          <div>
            <span className="text-xl font-bold text-[#2C1810] tabular-nums">
              {currencySymbol}
              {item.price}
            </span>
            <span className="text-xs text-[#7C4D33] ml-1.5">
              / {item.unit.replace(/^per\s+/i, '')}
            </span>
          </div>

          {quantityInCart === 0 ? (
            <button
              type="button"
              onClick={() => onAddToCart(item)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#D95D14] hover:bg-[#B84A0C] text-[#FFFBF5] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D14] focus-visible:ring-offset-2"
            >
              <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <div
              className="inline-flex items-center rounded-xl border border-[#D95D14] bg-[#FFF7ED] overflow-hidden shrink-0"
              role="group"
              aria-label={`Quantity controls for ${item.name}`}
            >
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, -1)}
                className="w-10 h-10 flex items-center justify-center text-[#D95D14] hover:bg-[#FFEDD5] transition-colors cursor-pointer"
                aria-label={`Decrease quantity of ${item.name}`}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold text-[#2C1810] tabular-nums">
                {quantityInCart}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, 1)}
                className="w-10 h-10 flex items-center justify-center text-[#D95D14] hover:bg-[#FFEDD5] transition-colors cursor-pointer"
                aria-label={`Increase quantity of ${item.name}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
