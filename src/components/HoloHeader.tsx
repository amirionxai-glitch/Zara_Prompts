"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Scan, Cpu, Radio, Activity } from "lucide-react";

export default function HoloHeader() {
    return (
        <section className="relative w-full bg-[#020617] overflow-hidden min-h-[700px] flex items-center">
            {/* 3D Grid Floor */}
            <div className="absolute inset-0 perspective-[1000px]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 [transform:rotateX(60deg)_translateZ(-200px)_scale(1.5)]" />
            </div>

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020617]/90 to-[#020617] z-0"></div>
            {/* Dimmer Overlay */}
            <div className="absolute inset-0 bg-black/40 z-0"></div>

            {/* Decorative HUD Elements */}
            <div className="absolute top-20 left-10 hidden lg:block opacity-30">
                <div className="flex flex-col gap-2 font-mono text-[10px] text-cyan-500">
                    <div className="flex items-center gap-2"><Cpu size={12} /> CPU: 89%</div>
                    <div className="flex items-center gap-2"><Radio size={12} /> NET: SECURE</div>
                    <div className="flex items-center gap-2"><Activity size={12} /> SYS: OPTIMAL</div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-24">
                {/* Left Content */}
                <div className="flex-1 text-center md:text-left pt-12 md:pt-0 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-4 py-2 text-xs font-mono text-cyan-400 mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                        <span className="tracking-[0.2em] uppercase font-bold">Neural Link Active</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.85] tracking-tighter mb-8 uppercase"
                    >
                        Intelligence <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_30px_rgba(34,211,238,0.4)] animate-pulse">
                            In Creation
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 max-w-xl text-lg font-mono leading-relaxed mb-10 md:mb-0 mx-auto md:mx-0 border-l-2 border-cyan-500/30 pl-4"
                    >
                        <span className="text-cyan-500">&gt;&gt;&gt;</span> INITIALIZING SYSTEM CORE... <br />
                        <span className="text-cyan-500">&gt;&gt;&gt;</span> ACCESSING ZARA_PROMPTS_V2... <br />
                        <span className="text-white/60 text-sm mt-2 block">Loading complete. Ready for input.</span>
                    </motion.p>
                </div>

                {/* Right Content - 3D Floating Holo Head */}
                <div className="flex-1 relative flex justify-center md:justify-end perspective-[2000px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 1.2, type: "spring" }}
                        className="relative w-[350px] h-[350px] md:w-[600px] md:h-[600px] transform-style-3d"
                    >
                        {/* Holographic Container with Floating Animation */}
                        <motion.div
                            animate={{ y: [-20, 20, -20] }}
                            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                            className="relative w-full h-full group"
                        >
                            {/* Main Image Layer 1 (Base) - Added mix-blend-screen for perfect transparency */}
                            <div className="absolute inset-0 w-full h-full filter drop-shadow-[0_0_40px_rgba(6,182,212,0.3)] opacity-80 z-10 transition-all duration-300 group-hover:scale-105 mix-blend-screen">
                                <Image
                                    src="/assets/holo-head-v4.png"
                                    alt="AI Head Base"
                                    fill
                                    unoptimized
                                    className="object-contain"
                                    priority
                                />
                            </div>

                            {/* Main Image Layer 2 (Overlay Glow) */}
                            <div className="absolute inset-0 w-full h-full mix-blend-screen opacity-60 z-20 animate-pulse pointer-events-none">
                                <Image
                                    src="/assets/holo-head-v4.png"
                                    alt="AI Head Glow"
                                    fill
                                    unoptimized
                                    className="object-contain filter blur-md opacity-50"
                                    priority
                                />
                            </div>

                            {/* Holographic Projected Cone (Bottom) */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-gradient-to-t from-cyan-500/20 to-transparent blur-xl rounded-[50%] transform rotate-x-[60deg] z-0" />

                            {/* Scanline Effect removed as it was creating a visible rectangular box */}

                            {/* 3D Orbiting Rings */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-cyan-500/30 rounded-full animate-[spin_15s_linear_infinite] border-t-transparent border-l-transparent z-0" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] border border-blue-600/20 rounded-full animate-[spin_25s_linear_infinite_reverse] border-b-transparent border-r-transparent z-0" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-purple-500/20 rounded-full animate-[spin_10s_linear_infinite] border-dotted z-0" />

                            {/* Data Particles */}
                            <motion.div
                                animate={{ opacity: [0, 1, 0], y: [-20, -50] }}
                                transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                                className="absolute top-1/3 right-10 w-1 h-1 bg-cyan-400 rounded-full box-shadow-[0_0_10px_cyan]"
                            />
                            <motion.div
                                animate={{ opacity: [0, 1, 0], y: [-10, -40] }}
                                transition={{ repeat: Infinity, duration: 3, delay: 1 }}
                                className="absolute top-1/2 left-10 w-1 h-1 bg-blue-400 rounded-full box-shadow-[0_0_10px_blue]"
                            />

                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
