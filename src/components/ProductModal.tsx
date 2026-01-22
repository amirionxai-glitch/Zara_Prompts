"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ShieldCheck, Zap } from "lucide-react";
import { Product } from "./ProductCard";

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
    // Keep a local copy of the product to avoid glitches during exit animations
    const [displayProduct, setDisplayProduct] = useState<Product | null>(product);

    useEffect(() => {
        if (product) {
            setDisplayProduct(product);
        }
    }, [product]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            const timer = setTimeout(() => {
                document.body.style.overflow = "unset";
            }, 400); // Wait for exit animation
            return () => clearTimeout(timer);
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && displayProduct && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 lg:p-12">
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#020617]/98 backdrop-blur-xl"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden rounded-2xl sm:rounded-3xl bg-[#050B18] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row z-10"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                            aria-label="Close modal"
                        >
                            <X size={20} className="text-white" />
                        </button>

                        {/* Left: Image Container */}
                        <div className="relative w-full lg:w-3/5 bg-[#03070E] flex items-center justify-center p-6 sm:p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/5 min-h-[250px] sm:min-h-[350px] lg:min-h-0">
                            <div className="relative w-full h-full flex items-center justify-center">
                                <div className="relative w-full h-full max-h-[400px] lg:max-h-none">
                                    <Image
                                        src={displayProduct.image}
                                        alt={displayProduct.title}
                                        fill
                                        unoptimized
                                        className="object-contain"
                                        priority
                                    />
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent pointer-events-none" />
                        </div>

                        {/* Right: Content */}
                        <div className="flex-1 p-6 sm:p-8 lg:p-12 overflow-y-auto custom-scrollbar flex flex-col bg-[#050B18]">
                            {/* Category Badge */}
                            <div className="flex items-center gap-2 mb-4 sm:mb-6 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] text-secondary">
                                <div className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                <span>{displayProduct.category}</span>
                            </div>

                            {/* Title */}
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-white mb-4 sm:mb-6 leading-[0.9] uppercase">
                                {displayProduct.title}
                            </h2>

                            {/* Description */}
                            <p className="text-sm sm:text-base text-white/50 leading-relaxed mb-8 sm:mb-12 font-medium">
                                {displayProduct.longDescription}
                            </p>

                            {/* Benefits */}
                            <div className="space-y-6 sm:space-y-8 mb-8 sm:mb-12 flex-grow">
                                <h4 className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-white/20">What You Get</h4>
                                <div className="grid grid-cols-1 gap-4 sm:gap-5">
                                    {displayProduct.benefits.map((benefit, i) => (
                                        <div key={i} className="flex items-start gap-3 sm:gap-4 group">
                                            <div className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-white/5 text-secondary border border-white/5 transition-transform group-hover:scale-110 flex-shrink-0 mt-0.5">
                                                <Check size={12} strokeWidth={3} />
                                            </div>
                                            <span className="text-xs sm:text-sm text-white/60 font-bold tracking-tight leading-relaxed">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* CTA Section */}
                            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 lg:gap-10 pt-6 sm:pt-8 border-t border-white/5 mt-auto">
                                <div className="flex-1 text-center sm:text-left">
                                    <span className="text-[9px] sm:text-[10px] text-white/20 block mb-1 uppercase tracking-[0.25em] font-black">Instant Access</span>
                                    <span className="text-4xl sm:text-5xl font-black text-white tracking-tighter">{displayProduct.price}</span>
                                </div>
                                <button
                                    onClick={() => onAddToCart(displayProduct)}
                                    className="w-full sm:w-auto px-10 sm:px-14 lg:px-16 py-4 sm:py-5 lg:py-6 rounded-full bg-secondary text-white font-black text-sm sm:text-base uppercase tracking-[0.15em] hover:bg-white hover:text-primary transition-all shadow-[0_20px_40px_rgba(59,130,246,0.15)] hover:-translate-y-1 active:scale-95"
                                >
                                    Buy Now
                                </button>
                            </div>

                            {/* Trust Badges */}
                            <div className="mt-6 sm:mt-8 flex items-center justify-center sm:justify-start gap-6 sm:gap-8 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.25em] text-white/10">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck size={12} className="text-secondary" />
                                    <span>Secure</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap size={12} className="text-secondary" />
                                    <span>Instant</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ProductModal;
