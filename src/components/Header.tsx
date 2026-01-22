"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const navItems = [
    { name: "Guides", href: "#vault" },
    { name: "Prompts", href: "#vault" },
    { name: "Templates", href: "#vault" },
];

const Header = () => {
    const scrollToVault = () => {
        const vault = document.getElementById("vault");
        if (vault) {
            vault.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="sticky top-0 z-50 w-full px-4 sm:px-6 py-2 sm:py-3 bg-primary/80 backdrop-blur-xl"
        >
            <div className="mx-auto max-w-7xl">
                <div className="glass flex items-center justify-between rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 shadow-glass border border-white/[0.05]">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-base sm:text-xl font-black tracking-tight text-white uppercase">
                            Zara <span className="text-secondary">Prompts</span>
                        </span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:block">
                        <ul className="flex items-center gap-6 lg:gap-10">
                            {navItems.map((item, index) => (
                                <motion.li
                                    key={item.name}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
                                >
                                    <button
                                        onClick={scrollToVault}
                                        className="text-[11px] sm:text-[12px] font-bold uppercase tracking-widest text-white/50 transition-colors hover:text-white"
                                    >
                                        {item.name}
                                    </button>
                                </motion.li>
                            ))}
                        </ul>
                    </nav>

                    {/* CTA Button */}
                    <div className="flex items-center">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                        >
                            <button
                                onClick={scrollToVault}
                                className="rounded-full bg-secondary px-4 sm:px-6 py-1.5 sm:py-2 text-[10px] sm:text-[12px] font-black uppercase tracking-widest text-white transition-all hover:bg-white hover:text-primary active:scale-95"
                            >
                                Get Started
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.header>
    );
};

export default Header;
