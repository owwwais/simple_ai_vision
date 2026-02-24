'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CodeBlock } from '@phosphor-icons/react';
import { LiquidGlassPanel } from '@/components/ui/LiquidGlassPanel';

const generateTokens = (text: string) => text.split(' ');

export default function LLMsPage() {
    const [step, setStep] = useState(0);
    const promptText = "كيف يعمل نموذج اللغة؟";
    const tokens = generateTokens(promptText);

    const responseTokens = generateTokens("يقوم النموذج بتوقع الكلمة التالية بناءً على الاحتماليات والسياق الذي تدرب عليه من ملايين النصوص.");

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((prev) => (prev >= responseTokens.length + tokens.length ? 0 : prev + 1));
        }, 800);
        return () => clearInterval(timer);
    }, [responseTokens.length, tokens.length]);

    return (
        <main className="min-h-screen py-32 px-4 flex flex-col items-center justify-center max-w-7xl mx-auto overflow-hidden">

            {/* Header */}
            <div className="text-center mb-20 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/50 text-emerald-400 mb-6 font-mono text-sm">
                    <CodeBlock weight="bold" />
                    <span>الدرس الثاني</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">
                    سر <span className="accent-gradient">النماذج اللغوية (LLMs)</span>
                </h1>
                <p className="text-zinc-400 text-lg leading-relaxed">
                    النماذج اللغوية لا "تفكر" بالكلمات، بل تقسمها إلى رموز رياضية (Tokens) وتحسب الاحتمالية الرياضية للكلمة التالية في سياق الجملة.
                </p>
            </div>

            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Tokenization Visualization */}
                <LiquidGlassPanel className="p-8 flex flex-col gap-6">
                    <h3 className="text-xl font-bold text-white mb-2 font-mono border-b border-zinc-800 pb-4">1. تحويل النص إلى رموز (Tokenization)</h3>

                    <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 font-mono text-zinc-300">
                        {promptText}
                    </div>

                    <div dir="ltr" className="flex flex-wrap gap-2 mt-4">
                        {tokens.map((token, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: step >= i ? 1 : 0.3, scale: step >= i ? 1 : 0.95 }}
                                className={`px-3 py-1.5 rounded-lg text-sm font-mono border ${step === i ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300' : 'border-zinc-700 bg-zinc-800 text-zinc-400'
                                    }`}
                            >
                                {token}
                            </motion.div>
                        ))}
                    </div>
                </LiquidGlassPanel>

                {/* Prediction Generation */}
                <LiquidGlassPanel className="p-8 flex flex-col gap-6">
                    <h3 className="text-xl font-bold text-white mb-2 font-mono border-b border-zinc-800 pb-4">2. التوليد التنبؤي (Next Token Prediction)</h3>

                    <div className="min-h-[150px] bg-zinc-950 p-6 rounded-2xl border border-zinc-800 flex flex-wrap gap-2 content-start">
                        {responseTokens.map((token, i) => {
                            const globalStepIndex = i + tokens.length;
                            const isVisible = step > globalStepIndex;
                            const isGenerating = step === globalStepIndex;

                            return (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: isVisible || isGenerating ? 1 : 0 }}
                                    className={`text-lg transition-colors duration-300 ${isGenerating ? 'text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]' : 'text-zinc-100'
                                        }`}
                                >
                                    {token}
                                </motion.span>
                            );
                        })}

                        <motion.div
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="w-3 h-6 bg-emerald-500 ml-1 rounded-sm mt-1 inline-block"
                        />
                    </div>
                </LiquidGlassPanel>

            </div>
        </main>
    );
}
