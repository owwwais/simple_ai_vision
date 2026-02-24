'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain } from '@phosphor-icons/react';
import { LiquidGlassPanel } from '@/components/ui/LiquidGlassPanel';

export default function ReinforcementLearningPage() {
    const [agentPosition, setAgentPosition] = useState(0); // 0 to 4
    const targetPosition = 4;

    useEffect(() => {
        const interval = setInterval(() => {
            setAgentPosition((prev) => {
                if (prev === targetPosition) {
                    return 0; // Reset after reaching goal
                }
                // Simulate exploration (sometimes random, mostly targeted)
                const moveForward = Math.random() > 0.2;
                return moveForward ? Math.min(prev + 1, targetPosition) : Math.max(prev - 1, 0);
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="min-h-screen py-32 px-4 flex flex-col items-center justify-center max-w-7xl mx-auto overflow-hidden">

            <div className="text-center mb-20 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/50 text-emerald-400 mb-6 font-mono text-sm">
                    <Brain weight="bold" />
                    <span>الدرس الرابع</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">
                    مبدأ <span className="accent-gradient">التعلم المعزز (RL)</span>
                </h1>
                <p className="text-zinc-400 text-lg leading-relaxed">
                    كيف تتعلم الآلة مثل الطفل الصغير؟ عن طريق التجربة والخطأ في البيئة المحيطة، حيث تحصل على "مكافأة" عند اتخاذ قرار صحيح و "عقاب" عند الخطأ.
                </p>
            </div>

            <LiquidGlassPanel className="w-full max-w-4xl p-12 flex flex-col items-center justify-center gap-12 relative overflow-hidden">

                <h3 className="text-xl font-bold text-white mb-8 font-mono self-start border-b border-zinc-800 pb-4 w-full">محاكاة مبسطة للوكيل (Agent) والبيئة (Environment)</h3>

                <div dir="ltr" className="w-full flex items-center justify-between relative bg-zinc-950 p-8 rounded-2xl border border-zinc-800">

                    {/* The Path */}
                    <div className="absolute left-8 right-8 h-2 bg-zinc-800 top-1/2 -translate-y-1/2 rounded-full" />

                    {/* Tiles */}
                    {[0, 1, 2, 3, 4].map((pos) => (
                        <div key={pos} className="relative z-10 flex flex-col items-center gap-4">
                            <div className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center font-mono text-sm
                                ${pos === targetPosition ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400' : 'border-zinc-700 bg-zinc-900 text-zinc-500'}
                            `}>
                                {pos === targetPosition ? '+10' : '-1'}
                            </div>
                            <div className="text-xs text-zinc-600 font-mono">
                                {pos === targetPosition ? 'المكافأة' : 'عقوبة صغيرة'}
                            </div>
                        </div>
                    ))}

                    {/* The Agent */}
                    <motion.div
                        className="absolute z-20 w-12 h-12 bg-white rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.5)] flex items-center justify-center"
                        style={{ top: '32px' }}
                        animate={{
                            left: `calc(2rem + ${agentPosition * 25}% - ${agentPosition * 12}px)`
                        }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    >
                        <Brain weight="fill" className="text-zinc-950" size={24} />
                    </motion.div>

                </div>

                {/* Status Indicator */}
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl w-full flex items-center justify-between">
                    <div>
                        <p className="text-sm text-zinc-400 mb-1">القرار الحالي للوكيل:</p>
                        <p className="font-bold text-white">
                            {agentPosition === targetPosition ? "تم الوصول للهدف! تحديث سياسة اتخاذ القرار." : "استكشاف البيئة واتخاذ خطوة..."}
                        </p>
                    </div>
                    <div className="text-left font-mono">
                        <p className="text-sm text-zinc-400 mb-1">إجمالي المكافأة:</p>
                        <p className={`text-2xl font-bold ${agentPosition === targetPosition ? 'text-emerald-400' : 'text-zinc-500'}`}>
                            {agentPosition === targetPosition ? '+10' : `-${agentPosition}`}
                        </p>
                    </div>
                </div>

            </LiquidGlassPanel>

        </main>
    );
}
