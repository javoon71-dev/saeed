/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScrubVideoBackground } from './components/ScrubVideoBackground';
import { SlideOverDrawer } from './components/SlideOverDrawer';
import { ContactPanel } from './components/panels/ContactPanel';
import { LabsPanel } from './components/panels/LabsPanel';
import { OpeningsPanel } from './components/panels/OpeningsPanel';
import { ShopPanel } from './components/panels/ShopPanel';
import { StudioPanel } from './components/panels/StudioPanel';
import type { CartItem, ContactMode, PanelId } from './types';

const CART_STORAGE_KEY = 'mainframe_shop_cart';

const PANEL_META: Record<
  Exclude<PanelId, null>,
  { title: string; subtitle: string }
> = {
  labs: {
    title: 'Labs',
    subtitle: 'Applied research, interface prototypes, and internal tools built between client cycles.',
  },
  studio: {
    title: 'Studio',
    subtitle: 'How we structure teams, ship working software, and measure real outcomes.',
  },
  openings: {
    title: 'Openings',
    subtitle: 'Small teams with high autonomy. New York, London, and remote across overlapping time zones.',
  },
  shop: {
    title: 'Shop',
    subtitle: 'Printed monographs, studio editions, and evaluation type releases.',
  },
  contact: {
    title: 'Get in touch',
    subtitle: 'Tell us what you are building, apply to join the team, or send a brief note.',
  },
};

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item && typeof item.productId === 'string' && typeof item.quantity === 'number' && item.quantity > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelId>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactMode, setContactMode] = useState<ContactMode>('pitch');
  const [contactSubject, setContactSubject] = useState('');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [cart]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const openPanel = (panel: PanelId) => {
    setActivePanel(panel);
  };

  const openContact = (mode: ContactMode, subject = '') => {
    setContactMode(mode);
    setContactSubject(subject);
    setActivePanel('contact');
  };

  const handleAddToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const meta = activePanel ? PANEL_META[activePanel] : null;

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ScrubVideoBackground scrubDisabled={activePanel !== null || mobileMenuOpen} />

      <Navbar
        activePanel={activePanel}
        mobileMenuOpen={mobileMenuOpen}
        cartCount={cartCount}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenPanel={openPanel}
        onGoHome={() => setActivePanel(null)}
      />

      <HeroSection onOpenPanel={openPanel} onOpenContact={(mode) => openContact(mode)} />

      <SlideOverDrawer
        open={activePanel !== null}
        title={meta?.title ?? ''}
        subtitle={meta?.subtitle}
        onClose={() => setActivePanel(null)}
      >
        {activePanel === 'labs' && (
          <LabsPanel onStartPitch={(topic) => openContact('pitch', `Lab inquiry: ${topic}`)} />
        )}
        {activePanel === 'studio' && (
          <StudioPanel
            onStartPitch={(topic) => openContact('pitch', topic ?? '')}
          />
        )}
        {activePanel === 'openings' && (
          <OpeningsPanel onApplyRole={(role) => openContact('apply', role)} />
        )}
        {activePanel === 'shop' && (
          <ShopPanel
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onClearCart={handleClearCart}
          />
        )}
        {activePanel === 'contact' && (
          <ContactPanel
            mode={contactMode}
            prefillSubject={contactSubject}
            onModeChange={setContactMode}
          />
        )}
      </SlideOverDrawer>
    </main>
  );
}
