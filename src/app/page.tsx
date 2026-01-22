"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import ProductCard, { Product } from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import HoloHeader from "@/components/HoloHeader";

const products: Product[] = [
  {
    id: "1",
    title: "AI MASTERCLASS",
    category: "Step-by-Step",
    price: "$199",
    description: "The complete system to help you work with AI like a professional expert.",
    longDescription: "Ready to go beyond simple chat? This masterclass shows you exactly how to build a smart AI system. You'll learn how to make different AI tools talk to each other, solve complex problems automatically, and save hours of work every single day.",
    image: "/guide-preview.png",
    benefits: [
      "Connect multiple AI tools together",
      "Automated work systems",
      "Complex problem solving",
      "Personalized AI personalities"
    ],
    checkoutUrl: "https://zarainspired.gumroad.com/l/ijijijij?wanted=true"
  },
  {
    id: "2",
    title: "THE ART PACK",
    category: "Design",
    price: "$49",
    description: "Simple ways to create realistic and stunning AI images every single time.",
    longDescription: "Stop guessing why your AI art looks 'off'. This guide gives you the exact words to use for perfect lighting, ultra-realistic textures, and professional camera shots. Great for creators who want their work to stand out from the crowd.",
    image: "/bundle-preview.png",
    benefits: [
      "Professional camera settings",
      "Perfect lighting tricks",
      "Ultra-realistic textures",
      "Works on all AI art tools"
    ],
    checkoutUrl: "https://zarainspired.gumroad.com/l/ijijijij?wanted=true"
  },
  {
    id: "3",
    title: "ANTIGRAVITY PROMPT",
    category: "Developer Tool",
    price: "$99",
    description: "The ultimate system prompt for building complex AI-driven web applications.",
    longDescription: "Unleash the full potential of your AI coding assistant. The Antigravity Prompt is a masterfully engineered system prompt that forces AI models to think like expert software architects. It includes built-in reasoning steps, cinematic design protocols, and surgical code generation rules.",
    image: "/antigravity_v2.png",
    benefits: [
      "Expert-level architect thinking",
      "Cinematic UI design protocols",
      "Clean-code mandatory rules",
      "Recursive problem solving"
    ],
    checkoutUrl: "https://zarainspired.gumroad.com/l/zara?wanted=true"
  }
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="flex flex-col items-center min-h-screen">
      {/* Holographic Header */}
      <HoloHeader />

      {/* Product Grid */}
      <section id="vault" className="w-full px-4 sm:px-6 py-12 sm:py-16 relative">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onClick={openModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="w-full px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="bg-[#050B18] border border-white/5 rounded-3xl sm:rounded-[48px] p-6 sm:p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-secondary/5 blur-[100px] -z-10" />

            {/* Profile Image */}
            <div className="relative h-48 w-48 sm:h-64 sm:w-64 lg:h-80 lg:w-80 flex-shrink-0">
              <div className="relative h-full w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-white/5 shadow-2xl grayscale transition-all duration-700 hover:grayscale-0 group">
                <Image
                  src="/zara_v3.png"
                  alt="Zara"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-4 sm:mb-6 text-secondary text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em]">
                <div className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                <span>The Mission</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-4 sm:mb-6 tracking-tighter leading-[0.9] uppercase">
                Blueprints for the{" "}
                <span className="text-secondary">Next Frontier</span>
              </h2>
              <p className="text-sm sm:text-base text-white/40 leading-relaxed mb-6 sm:mb-8 font-medium">
                I spent thousands of hours learning the{" "}
                <span className="text-white/60">technical side</span> of AI so you don't have to. These are my personal blueprints—simplified, tested, and ready to use.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-4 sm:gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
                <span className="text-white/40">Founder Statement</span>
                <span className="h-[1px] w-8 sm:w-12 bg-white/10" />
                <span className="text-white/40">12,000+ Students</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={closeModal}
        product={selectedProduct}
        onAddToCart={(p) => {
          window.open(p.checkoutUrl, "_blank");
          closeModal();
        }}
      />
    </div>
  );
}
