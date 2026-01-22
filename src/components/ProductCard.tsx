"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export interface Product {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    price: string;
    image: string;
    benefits: string[];
    category: string;
    isFeatured?: boolean;
    checkoutUrl: string;
}

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
    index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                delay: index * 0.1,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1]
            }}
            whileHover={{
                y: -8,
                transition: { duration: 0.3, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onClick(product)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl bg-white/[0.02] border border-white/5 transition-all hover:bg-white/[0.04] hover:border-white/10 hover:shadow-[0_0_40px_rgba(59,130,246,0.1)] h-full flex flex-col"
        >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    unoptimized
                    className="object-cover transition-all duration-700 group-hover:scale-105 grayscale-[0.3] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent opacity-80" />

                {product.isFeatured && (
                    <div className="absolute top-4 sm:top-6 left-4 sm:left-6 flex items-center gap-2 rounded-full bg-secondary/20 px-3 sm:px-4 py-1 sm:py-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-secondary backdrop-blur-md border border-secondary/30">
                        <Star size={10} fill="currentColor" />
                        <span className="hidden sm:inline">Featured</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-secondary/60 group-hover:text-secondary transition-colors">
                        {product.category}
                    </span>
                    <span className="text-lg sm:text-xl font-black tracking-tighter text-white">{product.price}</span>
                </div>

                <h3 className="font-black tracking-tighter text-white mb-3 sm:mb-4 text-xl sm:text-2xl uppercase leading-tight">
                    {product.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-white/40 leading-relaxed mb-6 sm:mb-8 font-medium group-hover:text-white/60 transition-colors flex-grow">
                    {product.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.15em] text-white/20 group-hover:text-secondary transition-colors">
                        <span>View Details</span>
                        <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </div>
                    <div className="h-1.5 w-1.5 rounded-full bg-white/5 group-hover:bg-secondary group-hover:shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all" />
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
