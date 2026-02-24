'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MagicWand } from '@phosphor-icons/react';
import { LiquidGlassPanel } from '@/components/ui/LiquidGlassPanel';

export default function DiffusionModelsPage() {
    const [step, setStep] = useState(0);

    // 0: Initial text prompt
    // 1: Maximum noise
    // 2: Partial denoising
    // 3: Final image (Clear shape)

    useEffect(() => {
        const interval = setInterval(() => {
            setStep((prev) => (prev >= 3 ? 0 : prev + 1));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const renderNoise = () => {
        // High noise
        if (step === 1) {
            return (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-80 mix-blend-overlay"
                />
            );
        }
        // Medium noise
        if (step === 2) {
            return (
                <motion.div
                    animate={{ opacity: 0.4 }}
                    className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"
                />
            );
        }
        // No noise
        return null;
    };

    return (
        <main className="min-h-screen py-32 px-4 flex flex-col items-center justify-center max-w-7xl mx-auto overflow-hidden">

            <div className="text-center mb-20 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/50 text-emerald-400 mb-6 font-mono text-sm">
                    <MagicWand weight="bold" />
                    <span>الدرس الثالث</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">
                    كيف ترسم <span className="accent-gradient">نماذج الانتشار؟</span>
                </h1>
                <p className="text-zinc-400 text-lg leading-relaxed">
                    لا تقم النماذج (مثل Midjourney) برسم الصور من فراغ؛ بل تبدأ بلوحة مليئة بالتشويش العشوائي (Noise) وتتعلم كيفية تنظيفها تدريجياً بناءً على الوصف النصي.
                </p>
            </div>

            <LiquidGlassPanel className="w-full max-w-4xl p-12 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">

                {/* Left: Input Prompt */}
                <div className="flex-1 w-full space-y-6">
                    <h3 className="text-xl font-bold text-white mb-2 font-mono">المدخل النصي (Prompt)</h3>
                    <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 font-mono text-zinc-300">
                        "صورة مشعة لمجرة بالأخضر والأسود"
                    </div>

                    {/* Status Indicator */}
                    <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl mt-8">
                        <p className="text-sm text-zinc-400 mb-2">حالة المعالجة:</p>
                        <p className="font-bold text-emerald-400">
                            {step === 0 && "بانتظار الإدخال..."}
                            {step === 1 && "إضافة تشويش كامل (Forward Diffusion)"}
                            {step === 2 && "إزالة التشويش التدريجي (Reverse Diffusion)"}
                            {step === 3 && "اكتمال الصورة!"}
                        </p>
                    </div>
                </div>

                {/* Right: Visual Pipeline */}
                <div dir="ltr" className="flex-1 w-full flex items-center justify-center">
                    <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center">

                        {/* The core shape that gets revealed */}
                        <motion.div
                            animate={{
                                opacity: step >= 2 ? 1 : 0,
                                scale: step === 3 ? 1 : 0.8,
                                filter: step === 2 ? "blur(10px)" : "blur(0px)"
                            }}
                            className="absolute w-40 h-40 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-300"
                        />

                        {/* The noise layer */}
                        {renderNoise()}

                        {/* Step 0 Empty state text */}
                        <motion.div
                            animate={{ opacity: step === 0 ? 1 : 0 }}
                            className="absolute text-zinc-600 font-mono text-sm"
                        >
                            لوحة فارغة
                        </motion.div>
                    </div>
                </div>

            </LiquidGlassPanel>

        </main>
    );
}
