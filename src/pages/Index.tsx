import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { Cart } from "@/components/Cart";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/contexts/CartContext";

const Index = () => {
  console.log("Index page loaded - Calzone store initialized");
  
  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-green-50">
        <Header />
        <Hero />
        <MenuSection />
        <Cart />
        <Footer />
      </div>
    </CartProvider>
  );
};

export default Index;