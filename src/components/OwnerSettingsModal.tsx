import React, { useState, useEffect } from 'react';
import { X, RotateCcw, Save } from 'lucide-react';
import { MenuItem, ShopConfig } from '../config/shopConfig';

interface OwnerSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ShopConfig;
  menuItems: MenuItem[];
  onSave: (updatedConfig: ShopConfig, updatedItems: MenuItem[]) => void;
  onResetDefaults: () => void;
}

export const OwnerSettingsModal: React.FC<OwnerSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  menuItems,
  onSave,
  onResetDefaults,
}) => {
  const [draftConfig, setDraftConfig] = useState<ShopConfig>(config);
  const [draftItems, setDraftItems] = useState<MenuItem[]>(menuItems);
  const [activeTab, setActiveTab] = useState<'prices' | 'shop'>('prices');

  useEffect(() => {
    if (isOpen) {
      setDraftConfig(config);
      setDraftItems(menuItems);
    }
  }, [isOpen, config, menuItems]);

  if (!isOpen) return null;

  const handleItemChange = (
    id: string,
    field: 'name' | 'hindiName' | 'price' | 'unit',
    value: string
  ) => {
    setDraftItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === 'price') {
          const parsed = Number(value);
          return { ...item, price: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0 };
        }
        return { ...item, [field]: value };
      })
    );
  };

  const handleTimingChange = (id: string, field: 'label' | 'timing', value: string) => {
    setDraftConfig((prev) => ({
      ...prev,
      openingHours: prev.openingHours.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draftConfig, draftItems);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Owner Menu and Shop Settings Editor"
    >
      <div
        className="fixed inset-0 bg-[#2C1810]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-3xl max-h-[88vh] bg-[#FFFBF5] rounded-2xl border border-[#EADBC8] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#EADBC8] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="font-display text-xl font-bold text-[#2C1810]">
              Shop Owner Quick Editor
            </h2>
            <p className="text-xs text-[#7C4D33]">
              Update prices, item spellings (like Shail), WhatsApp number, map location &amp; timings.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-[#5C3A28] hover:bg-[#FDF5E8] cursor-pointer"
            aria-label="Close editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 pb-2 bg-[#FDF5E8] border-b border-[#EADBC8] flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('prices')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'prices'
                ? 'bg-[#2C1810] text-white'
                : 'text-[#5C3A28] hover:bg-white'
            }`}
          >
            Menu Prices &amp; Names ({draftItems.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('shop')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'shop'
                ? 'bg-[#2C1810] text-white'
                : 'text-[#5C3A28] hover:bg-white'
            }`}
          >
            Shop Info, WhatsApp &amp; Map
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {activeTab === 'prices' ? (
            <div className="space-y-3">
              {draftItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#EADBC8] p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                >
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-semibold text-[#7C4D33] mb-1">
                      Item Name {item.isNameEditableNote ? '(Confirm spelling)' : ''}
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#EADBC8] text-sm font-semibold text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#D95D14]"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-[#7C4D33] mb-1">
                      Hindi Label
                    </label>
                    <input
                      type="text"
                      value={item.hindiName}
                      onChange={(e) => handleItemChange(item.id, 'hindiName', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#EADBC8] text-sm text-[#5C3A28] focus:outline-none focus:ring-2 focus:ring-[#D95D14]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#7C4D33] mb-1">
                      Price ({draftConfig.currencySymbol})
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={item.price}
                      onChange={(e) => handleItemChange(item.id, 'price', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#EADBC8] text-sm font-bold text-[#2C1810] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D95D14]"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-[#7C4D33] mb-1">
                      Unit
                    </label>
                    <input
                      type="text"
                      value={item.unit}
                      onChange={(e) => handleItemChange(item.id, 'unit', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#EADBC8] text-sm text-[#5C3A28] focus:outline-none focus:ring-2 focus:ring-[#D95D14]"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3A28] mb-1">
                    Shop Name
                  </label>
                  <input
                    type="text"
                    value={draftConfig.shopName}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({ ...prev, shopName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C3A28] mb-1">
                    WhatsApp Number (with 91, no +)
                  </label>
                  <input
                    type="text"
                    value={draftConfig.whatsappNumber}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({
                        ...prev,
                        whatsappNumber: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810] tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C3A28] mb-1">
                    Display Phone Number
                  </label>
                  <input
                    type="text"
                    value={draftConfig.phoneDisplay}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({
                        ...prev,
                        phoneDisplay: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C3A28] mb-1">
                    Google Maps Search Location / Lat,Lng
                  </label>
                  <input
                    type="text"
                    value={draftConfig.mapLocationQuery}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({
                        ...prev,
                        mapLocationQuery: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C3A28] mb-1">
                  Full Shop Address
                </label>
                <input
                  type="text"
                  value={draftConfig.address}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({ ...prev, address: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EADBC8] text-sm text-[#2C1810]"
                />
              </div>

              <div className="pt-3 border-t border-[#EADBC8] space-y-3">
                <h3 className="text-xs font-bold text-[#2C1810]">
                  Opening Hours
                </h3>
                {draftConfig.openingHours.map((row) => (
                  <div key={row.id} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={row.label}
                      onChange={(e) => handleTimingChange(row.id, 'label', e.target.value)}
                      className="px-3 py-2 rounded-lg bg-white border border-[#EADBC8] text-sm text-[#5C3A28]"
                    />
                    <input
                      type="text"
                      value={row.timing}
                      onChange={(e) => handleTimingChange(row.id, 'timing', e.target.value)}
                      className="px-3 py-2 rounded-lg bg-white border border-[#EADBC8] text-sm font-semibold text-[#2C1810]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#EADBC8] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#EADBC8] text-xs font-semibold text-[#5C3A28] hover:bg-[#FDF5E8] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#EADBC8] text-sm font-semibold text-[#5C3A28] hover:bg-[#FDF5E8] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D95D14] hover:bg-[#B84A0C] text-white text-sm font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
