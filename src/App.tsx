import { useState, useEffect, useMemo } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  DEFAULT_MENU_ITEMS,
  DEFAULT_SHOP_CONFIG,
  MenuItem,
  ShopConfig,
} from './config/shopConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection, CategoryFilter } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { LocationContactSection } from './components/LocationContactSection';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { OwnerSettingsModal } from './components/OwnerSettingsModal';
import { Footer } from './components/Footer';

const STORAGE_CART_KEY = 'shree_samosa_cart_v1';
const STORAGE_CONFIG_KEY = 'samosa_shop_config_v2';
const STORAGE_MENU_KEY = 'shree_samosa_menu_v1';

export default function App() {
  const [shopConfig, setShopConfig] = useState<ShopConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONFIG_KEY);
      return saved ? { ...DEFAULT_SHOP_CONFIG, ...JSON.parse(saved) } : DEFAULT_SHOP_CONFIG;
    } catch {
      return DEFAULT_SHOP_CONFIG;
    }
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MENU_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_MENU_ITEMS;
    } catch {
      return DEFAULT_MENU_ITEMS;
    }
  });

  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOwnerEditorOpen, setIsOwnerEditorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartQuantities));
    } catch {
      // Ignore storage quota issues
    }
  }, [cartQuantities]);

  useEffect(() => {
    document.title = `${shopConfig.shopName} – Fresh Samosa, Chai & Indian Mithai`;
  }, [shopConfig.shopName]);

  const cartEntries: CartEntry[] = useMemo(() => {
    return menuItems
      .filter((item) => (cartQuantities[item.id] || 0) > 0)
      .map((item) => ({
        item,
        quantity: cartQuantities[item.id],
      }));
  }, [menuItems, cartQuantities]);

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const totalAmount = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.item.price * entry.quantity,
        0
      ),
    [cartEntries]
  );

  const handleAddToCart = (item: MenuItem) => {
    setCartQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartQuantities((prev) => {
      const next = (prev[itemId] || 0) + delta;
      if (next <= 0) {
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCartQuantities((prev) => {
      const updated = { ...prev };
      delete updated[itemId];
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const handleExploreMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSaveOwnerSettings = (
    updatedConfig: ShopConfig,
    updatedItems: MenuItem[]
  ) => {
    setShopConfig(updatedConfig);
    setMenuItems(updatedItems);
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(updatedConfig));
      localStorage.setItem(STORAGE_MENU_KEY, JSON.stringify(updatedItems));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleResetDefaults = () => {
    setShopConfig(DEFAULT_SHOP_CONFIG);
    setMenuItems(DEFAULT_MENU_ITEMS);
    try {
      localStorage.removeItem(STORAGE_CONFIG_KEY);
      localStorage.removeItem(STORAGE_MENU_KEY);
    } catch {
      // Ignore storage quota issues
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#2C1810]">
      <Navbar
        shopName={shopConfig.shopName}
        totalItems={totalItems}
        totalAmount={totalAmount}
        currencySymbol={shopConfig.currencySymbol}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection config={shopConfig} onExploreMenu={handleExploreMenu} />

        <MenuSection
          items={menuItems}
          currencySymbol={shopConfig.currencySymbol}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          cartQuantities={cartQuantities}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        <AboutSection config={shopConfig} />

        <LocationContactSection config={shopConfig} />
      </main>

      <Footer
        config={shopConfig}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onOpenOwnerEditor={() => setIsOwnerEditorOpen(true)}
      />

      {/* Compact Mobile Cart Action Bar when items are added (strictly <= 56px tall) */}
      {totalItems > 0 && !isCartOpen && (
        <div className="md:hidden fixed bottom-3 inset-x-4 z-30">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full h-12 px-4 rounded-xl bg-[#2C1810] text-[#FFFBF5] shadow-lg border border-[#45271B] flex items-center justify-between text-sm font-semibold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 tabular-nums">
              <ShoppingBag className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
            </span>
            <span className="tabular-nums text-[#FDE68A]">
              View Cart · {shopConfig.currencySymbol}
              {totalAmount}
            </span>
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        entries={cartEntries}
        config={shopConfig}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <OwnerSettingsModal
        isOpen={isOwnerEditorOpen}
        onClose={() => setIsOwnerEditorOpen(false)}
        config={shopConfig}
        menuItems={menuItems}
        onSave={handleSaveOwnerSettings}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
