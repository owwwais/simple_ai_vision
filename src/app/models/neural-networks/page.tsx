'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, CaretRight } from '@phosphor-icons/react';
import { LiquidGlassPanel } from '@/components/ui/LiquidGlassPanel';

// Node component for the neural network visualization
const NeuralNode = ({ active, delay = 0 }: { active: boolean, delay?: number }) => (
    <motion.div
        initial={false}
        animate={{
            backgroundColor: active ? '#10b981' : '#27272a', /* emerald-500 vs zinc-800 */
            scale: active ? 1.1 : 1,
            boxShadow: active ? '0 0 20px rgba(16,185,129,0.5)' : 'none'
        }}
        transition={{ duration: 0.3, delay: active ? delay : 0 }}
        className="w-12 h-12 rounded-full border-2 border-zinc-700/50 flex flex-shrink-0 items-center justify-center z-10"
    />
);

export default function NeuralNetworksPage() {
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        // Perpetual animation cycle
        const interval = setInterval(() => {
            setIsProcessing(prev => !prev);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="min-h-screen py-32 px-4 flex flex-col items-center justify-center max-w-7xl mx-auto overflow-hidden">

            {/* Header */}
            <div className="text-center mb-20 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/50 text-emerald-400 mb-6 font-mono text-sm">
                    <Network weight="bold" />
                    <span>الدرس الأول</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">
                    كيف تعمل <span className="accent-gradient">الشبكات العصبية؟</span>
                </h1>
                <p className="text-zinc-400 text-lg leading-relaxed">
                    تعتمد الشبكات العصبية على طبقات مترابطة تحاكي الدماغ البشري. تمر البيانات عبر العقد (Nodes) التي تطبق معادلات رياضية (Weights and Biases) لاستخراج الأنماط المعقدة.
                </p>
            </div>

            <LiquidGlassPanel className="w-full max-w-4xl p-12 flex flex-col items-center justify-between gap-12 relative overflow-hidden">
                <div dir="ltr" className="w-full h-64 relative flex items-center justify-between z-10">

                    {/* Animated Connection Lines */}
                    <div className="absolute inset-0 z-0 pointer-events-none origin-left">
                        <svg className="w-full h-full" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="rgba(16,185,129,0)" />
                                    <stop offset="50%" stopColor={isProcessing ? "rgba(16,185,129,0.5)" : "rgba(16,185,129,0.1)"} />
                                    <stop offset="100%" stopColor="rgba(16,185,129,0)" />
                                </linearGradient>
                            </defs>
                            {/* Input to Hidden 1 */}
                            {[20, 50, 80].map((y1, i) =>
                                [15, 38, 62, 85].map((y2, j) => (
                                    <motion.path
                                        key={`in-h1-${i}-${j}`}
                                        d={`M 15%,${y1}% L 50%,${y2}%`}
                                        stroke="url(#lineGrad)"
                                        strokeWidth="1.5"
                                        animate={{ opacity: isProcessing ? [0.2, 0.8, 0.2] : 0.2 }}
                                        transition={{ duration: 1.5, delay: (i + j) * 0.1, repeat: Infinity }}
                                    />
                                ))
                            )}
                            {/* Hidden 1 to Output */}
                            {[15, 38, 62, 85].map((y1, i) =>
                                [35, 65].map((y2, j) => (
                                    <motion.path
                                        key={`h1-out-${i}-${j}`}
                                        d={`M 50%,${y1}% L 85%,${y2}%`}
                                        stroke="url(#lineGrad)"
                                        strokeWidth="1.5"
                                        animate={{ opacity: isProcessing ? [0.2, 0.8, 0.2] : 0.2 }}
                                        transition={{ duration: 1.5, delay: (i + j) * 0.1 + 0.5, repeat: Infinity }}
                                    />
                                ))
                            )}
                        </svg>
                    </div>

                    {/* Input Layer */}
                    <div className="flex flex-col gap-6 z-10 items-center justify-center h-full">
                        <div className="text-zinc-500 font-mono text-xs mb-2 absolute -top-6">Input</div>
                        <NeuralNode active={isProcessing} delay={0} />
                        <NeuralNode active={isProcessing} delay={0.1} />
                        <NeuralNode active={isProcessing} delay={0.2} />
                    </div>

                    {/* Hidden Layer 1 */}
                    <div className="flex flex-col gap-4 z-10 items-center justify-center h-full">
                        <div className="text-zinc-500 font-mono text-xs mb-2 absolute -top-6">Hidden</div>
                        <NeuralNode active={isProcessing} delay={0.3} />
                        <NeuralNode active={isProcessing} delay={0.4} />
                        <NeuralNode active={isProcessing} delay={0.5} />
                        <NeuralNode active={isProcessing} delay={0.6} />
                    </div>

                    {/* Output Layer */}
                    <div className="flex flex-col gap-8 z-10 items-center justify-center h-full">
                        <div className="text-zinc-500 font-mono text-xs mb-2 absolute -top-6">Output</div>
                        <NeuralNode active={isProcessing} delay={0.8} />
                        <NeuralNode active={isProcessing} delay={0.9} />
                    </div>

                </div>
            </LiquidGlassPanel>

            {/* Micro-Interaction Explanation */}
            <motion.div
                className="mt-12 text-center max-w-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl backdrop-blur-sm">
                    <p className="font-mono text-emerald-400 mb-2">حالة المعالجة:</p>
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={isProcessing ? 'active' : 'idle'}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-zinc-300"
                        >
                            {isProcessing
                                ? "يتم الآن تفعيل الأوزان وتمرير البيانات عبر الطبقات للوصول إلى النتيجة."
                                : "الشبكة في وضع الاستعداد بانتظار إدخال البيانات الجديدة."}
                        </motion.p>
                    </AnimatePresence>
                </div>
            </motion.div>

        </main>
    );
}
