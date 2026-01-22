"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Twitter, Instagram, Send } from "lucide-react";

const Footer = () => {
    return (
        <footer className="w-full px-6 py-12 mt-auto">
            <div className="mx-auto max-w-7xl">
                <div className="glass relative overflow-hidden rounded-3xl p-12 shadow-glass">
                    {/* Animated background glow */}
                    <div className="absolute -bottom-24 -right-24 h-64 w-64 bg-secondary/20 blur-[100px] animate-pulse" />
                    <div className="absolute -top-24 -left-24 h-64 w-64 bg-accent/20 blur-[100px] animate-pulse" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                        {/* Brand Section */}
                        <div className="md:col-span-1">
                            <h3 className="text-2xl font-bold glow-text mb-6">Zara Prompts</h3>
                            <p className="text-sm text-highlight/60 leading-relaxed">
                                Elevating the AI experience with premium guides and cinematic prompt engineering.
                            </p>
                            <div className="flex gap-4 mt-8">
                                {[Twitter, Instagram, Github].map((Icon, idx) => (
                                    <motion.a
                                        key={idx}
                                        href="#"
                                        whileHover={{ scale: 1.1, color: "#7CFFFA" }}
                                        className="text-highlight/40 transition-colors"
                                    >
                                        <Icon size={20} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Links Section */}
                        <div>
                            <h4 className="text-sm font-semibold text-highlight mb-6 uppercase tracking-wider">Solutions</h4>
                            <ul className="space-y-4">
                                {["AI Guides", "Prompt Library", "Custom Templates", "Consulting"].map((link) => (
                                    <li key={link}>
                                        <Link href="#" className="text-sm text-highlight/50 hover:text-accent transition-colors">
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Links Section 2 */}
                        <div>
                            <h4 className="text-sm font-semibold text-highlight mb-6 uppercase tracking-wider">Company</h4>
                            <ul className="space-y-4">
                                {["Our Story", "Privacy Policy", "Terms of Service", "Help Center"].map((link) => (
                                    <li key={link}>
                                        <Link href="#" className="text-sm text-highlight/50 hover:text-accent transition-colors">
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Newsletter Section */}
                        <div className="md:col-span-1">
                            <h4 className="text-sm font-semibold text-highlight mb-6 uppercase tracking-wider">Stay Informed</h4>
                            <p className="text-sm text-highlight/50 mb-6">Receive the latest prompt engineering insights.</p>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="name@email.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/50 transition-colors"
                                />
                                <button className="absolute right-2 top-1.5 p-1.5 bg-secondary rounded-lg hover:bg-accent hover:text-primary transition-all">
                                    <Send size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-highlight/30">
                        <p>© 2026 Zara Prompts. All rights reserved.</p>
                        <p>Designed with cinematic precision.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
