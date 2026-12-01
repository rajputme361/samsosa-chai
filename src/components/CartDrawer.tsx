import React, { useState, useMemo } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Copy,
  Check,
  Store,
  Truck,
} from 'lucide-react';
import { MenuItem, ShopConfig } from '../config/shopConfig';
import { SafeFoodMedia } from './FoodIllustration';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  config: ShopConfig;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  entries,
  config,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [fulfillmentType, setFulfillmentType] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [nameError, setNameError] = useState('');
  const [copied, setCopied] = useState(false);

  const totalAmount = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [entries]
  );

  const totalCount = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.quantity, 0),
    [entries]
  );

  const formattedMessage = useMemo(() => {
    const cleanName = customerName.trim() || 'Customer';
    const itemLines = entries
      .map(
        (entry, index) =>
          `${index + 1}. ${entry.item.name} × ${entry.quantity} (${config.currencySymbol}${entry.item.price} each) = ${config.currencySymbol}${entry.item.price * entry.quantity}`
      )
      .join('\n');

    const fulfillmentLine =
      fulfillmentType === 'Delivery'
        ? `Order Type: Home Delivery${deliveryAddress.trim() ? `\nDelivery Address: ${deliveryAddress.trim()}` : ''}`
        : 'Order Type: Self Pickup from Shop';

    const noteLine = orderNote.trim() ? `\nSpecial Note: ${orderNote.trim()}` : '';

    return [
      `Namaste *${config.shopName}*!`,
      `I would like to place an order:`,
      '',
      `*Customer Name:* ${cleanName}`,
      fulfillmentLine,
      '',
      `*Order Items:*`,
      itemLines,
      '',
      `*Total Amount: ${config.currencySymbol}${totalAmount}*`,
      noteLine,
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n')
      .trim();
  }, [entries, customerName, fulfillmentType, deliveryAddress, orderNote, config, totalAmount]);

  const whatsappUrl = useMemo(() => {
    const cleanPhone = config.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(formattedMessage)}`;
  }, [config.whatsappNumber, formattedMessage]);

  const handleCheckoutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!customerName.trim()) {
      e.preventDefault();
      setNameError('Please enter your name before ordering on WhatsApp.');
      return;
    }
    setNameError('');
  };

  const handleCopySummary = async () => {
    if (!customerName.trim()) {
      setNameError('Please enter your name to prepare your order summary.');
      return;
    }
    setNameError('');
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2C1810]/50 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-Over Panel */}
      <div className="relative w-full max-w-md bg-[#FFFBF5] h-full shadow-2xl border-l border-[#EADBC8] flex flex-col z-10">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#EADBC8] bg-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D95D14]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#2C1810]">
              Your Order Cart
            </h2>
            <span className="text-xs font-semibold text-[#7C4D33] tabular-nums">
              ({totalCount} {totalCount === 1 ? 'item' : 'items'})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-[#5C3A28] hover:bg-[#FDF5E8] hover:text-[#2C1810] transition-colors cursor-pointer"
            aria-label="Close cart drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {entries.length === 0 ? (
            <div className="text-center py-14 px-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FDF5E8] border border-[#EADBC8] flex items-center justify-center text-[#D95D14] mb-4">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#2C1810]">
                Your cart is empty
              </h3>
              <p className="text-sm text-[#5C3A28] mt-2 max-w-xs mx-auto">
                Add hot samosas, masala chai, snacks, or traditional Indian sweets from the menu to start your WhatsApp order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 rounded-xl bg-[#D95D14] text-white text-sm font-semibold hover:bg-[#B84A0C] transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {/* Itemized Cart List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#7C4D33]">
                    Selected Items
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-medium text-[#9A3412] hover:underline cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>

                {entries.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-[#EADBC8] p-3 flex items-center gap-3.5"
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#FDF5E8] shrink-0">
                      <SafeFoodMedia
                        src={item.image}
                        illustration={item.illustration}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-[#2C1810] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#7C4D33] tabular-nums">
                        {config.currencySymbol}
                        {item.price} · {item.unit}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center rounded-lg border border-[#EADBC8] bg-[#FFFBF5]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#5C3A28] hover:text-[#D95D14] cursor-pointer"
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#2C1810] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#5C3A28] hover:text-[#D95D14] cursor-pointer"
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="w-14 text-right text-sm font-bold text-[#2C1810] tabular-nums">
                        {config.currencySymbol}
                        {item.price * quantity}
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 text-[#9A7B66] hover:text-[#B91C1C] transition-colors cursor-pointer"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Details for WhatsApp Order */}
              <div className="pt-4 border-t border-[#EADBC8] space-y-4">
                <h3 className="text-sm font-bold text-[#2C1810]">
                  Customer &amp; Order Details
                </h3>

                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-semibold text-[#5C3A28] mb-1.5"
                  >
                    Your Name <span className="text-[#D95D14]">*</span>
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="e.g., Rahul Sharma"
                    className={`w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border text-sm text-[#2C1810] placeholder:text-[#9A7B66] focus:outline-none focus:ring-2 focus:ring-[#D95D14] ${
                      nameError ? 'border-[#DC2626]' : 'border-[#EADBC8]'
                    }`}
                  />
                  {nameError && (
                    <p className="text-xs text-[#DC2626] mt-1 font-medium">
                      {nameError}
                    </p>
                  )}
                </div>

                {/* Pickup vs Delivery Segmented Preference */}
                <div>
                  <span className="block text-xs font-semibold text-[#5C3A28] mb-1.5">
                    Pickup or Delivery Preference
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#FDF5E8] border border-[#EADBC8] rounded-xl">
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('Pickup')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillmentType === 'Pickup'
                          ? 'bg-white text-[#2C1810] shadow-sm'
                          : 'text-[#5C3A28] hover:text-[#2C1810]'
                      }`}
                    >
                      <Store className="w-3.5 h-3.5 text-[#D95D14]" aria-hidden="true" />
                      <span>Shop Pickup</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('Delivery')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillmentType === 'Delivery'
                          ? 'bg-white text-[#2C1810] shadow-sm'
                          : 'text-[#5C3A28] hover:text-[#2C1810]'
                      }`}
                    >
                      <Truck className="w-3.5 h-3.5 text-[#D95D14]" aria-hidden="true" />
                      <span>Local Delivery</span>
                    </button>
                  </div>
                </div>

                {fulfillmentType === 'Delivery' && (
                  <div>
                    <label
                      htmlFor="cart-delivery-address"
                      className="block text-xs font-semibold text-[#5C3A28] mb-1.5"
                    >
                      Delivery Address / Nearby Landmark
                    </label>
                    <input
                      id="cart-delivery-address"
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House / Village / Landmark near Bhojpur"
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810] placeholder:text-[#9A7B66] focus:outline-none focus:ring-2 focus:ring-[#D95D14]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="cart-order-note"
                    className="block text-xs font-semibold text-[#5C3A28] mb-1.5"
                  >
                    Special Instructions (Optional)
                  </label>
                  <input
                    id="cart-order-note"
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="e.g., Extra green chutney, pack sweets separately"
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810] placeholder:text-[#9A7B66] focus:outline-none focus:ring-2 focus:ring-[#D95D14]"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer / Checkout Summary */}
        {entries.length > 0 && (
          <div className="p-5 border-t border-[#EADBC8] bg-white space-y-3 shrink-0">
            <div className="flex items-center justify-between text-base">
              <span className="font-medium text-[#5C3A28]">Total Payable</span>
              <span className="text-2xl font-bold text-[#2C1810] tabular-nums">
                {config.currencySymbol}
                {totalAmount}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCheckoutClick}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Checkout on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#EADBC8] text-xs font-semibold text-[#5C3A28] hover:bg-[#FDF5E8] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                  <span className="text-[#15803D]">Order message copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy formatted order text</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
