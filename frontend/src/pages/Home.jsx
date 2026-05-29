import React, { useState, useCallback } from "react";
import GlassNav from "@/components/GlassNav";
import HeroPinned from "@/components/HeroPinned";
import FeaturedRail from "@/components/FeaturedRail";
import StorySection from "@/components/StorySection";
import MenuBento from "@/components/MenuBento";
import VisitSection from "@/components/VisitSection";
import BurgerScrollScene from "@/components/BurgerScrollScene";
import Footer from "@/components/Footer";
import ItemModal from "@/components/ItemModal";
import CartSheet from "@/components/CartSheet";
import CheckoutForm from "@/components/CheckoutForm";
import FlyToCart from "@/components/FlyToCart";
import FloatingCartPill from "@/components/FloatingCartPill";

import { Toaster } from "sonner";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [activeItem, setActiveItem] = useState(null);

  const handleItemClick = useCallback((item) => {
    console.log("Setting active item:", item?.name);
    setActiveItem(item);
  }, []);

  const scrollToMenu = useCallback(() => {
    const el = document.getElementById("menu");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <main className="relative min-h-screen bg-ivory text-charcoal" data-testid="home-page">
      <GlassNav />
      <HeroPinned />
      <div className="relative z-10">
        <MenuBento onItemClick={handleItemClick} />
        <FeaturedRail onItemClick={handleItemClick} />
        <StorySection />
        <VisitSection />
      </div>
      <BurgerScrollScene onOrderClick={scrollToMenu} />
      <Footer />

      <AnimatePresence>
        {activeItem && (
          <ItemModal
            key="item-modal"
            item={activeItem}
            onClose={() => {
              console.log("Closing modal");
              setActiveItem(null);
            }}
          />
        )}
      </AnimatePresence>
      <CartSheet />
      <CheckoutForm />
      <FlyToCart />
      <FloatingCartPill />
    </main>
  );
}
