'use client';

import React from "react";
import { motion } from "framer-motion";
import { Brain, Sparkle, CodeBlock, Network, MagicWand } from "@phosphor-icons/react";
import { LiquidGlassPanel } from "@/components/ui/LiquidGlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import { PerpetualMotionIcon } from "@/components/ui/PerpetualMotionIcon";
import Link from "next/link";

const HeroVisual = () => {
  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-full flex items-center justify-center">
      {/* Abstract Animated Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[80%] h-[80%] rounded-full bg-emerald-500/20 blur-[100px]"
      />
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute w-[60%] h-[60%] rounded-full border border-emerald-400/10 border-dashed"
      />

      {/* Central Floating Element */}
      <LiquidGlassPanel className="w-64 h-64 flex items-center justify-center rounded-full z-10">
        <PerpetualMotionIcon icon={Brain} size={80} className="text-emerald-400" animationType="breathe" />
      </LiquidGlassPanel>
    </div>
  );
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start overflow-hidden pt-20 pb-32">
      {/* HERO SECTION */}
      <section className="w-full max-w-7xl mx-auto px-4 lg:px-8 mb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-8 z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-sm text-zinc-300">
            <Sparkle weight="fill" className="text-emerald-400" />
            <span>استكشف عقول الآلات</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] text-white">
            كيف تفكر <br />
            <span className="accent-gradient">النماذج الذكية؟</span>
          </h1>

          <p className="text-lg text-zinc-400 max-w-[50ch] leading-relaxed">
            من الشبكات العصبية المعقدة إلى النماذج اللغوية الضخمة، نقدم لك منصة بصرية تفاعلية تفكك سحر الذكاء الاصطناعي وتجعله قابلاً للفهم.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <Link href="/models/neural-networks">
              <MagneticButton magneticPull={0.2} className="bg-emerald-500 text-zinc-950 hover:bg-emerald-400 font-bold px-8">
                ابدأ الاستكشاف
              </MagneticButton>
            </Link>
            <Link href="/models/llms">
              <MagneticButton magneticPull={0.1} className="bg-transparent text-white border border-zinc-800 hover:bg-zinc-900 hover:border-zinc-700">
                تصفح النماذج
              </MagneticButton>
            </Link>
          </div>
        </motion.div>

        {/* Right: Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-full w-full"
        >
          <HeroVisual />
        </motion.div>
      </section>

      {/* BENTO GRID SECTION */}
      <section className="w-full max-w-7xl mx-auto px-4 lg:px-8">
        <div className="mb-16 flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            رحلة في أعماق <span className="text-emerald-400">البيانات</span>
          </h2>
          <p className="text-zinc-400 max-w-[60ch]">
            اكتشف المفاهيم الأساسية التي تقف خلف ثورة الذكاء الاصطناعي الحديثة من خلال تجارب مرئية حية.
          </p>
        </div>

        <BentoGrid className="max-w-6xl mx-auto">
          {items.map((item, i) => (
            <Link key={i} href={item.link} className={i === 0 || i === 3 ? "md:col-span-2" : ""}>
              <BentoGridItem
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
                className="h-full"
              />
            </Link>
          ))}
        </BentoGrid>
      </section>
    </main>
  );
}

const NeuralNetGraphic = () => (
  <div dir="ltr" className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-zinc-800/20 shadow-[0_0_15px_rgba(0,0,0,0.1)] border border-white/5 relative overflow-hidden items-center justify-center gap-4">
    <div className="flex flex-col gap-2">
      {[...Array(3)].map((_, i) => (
        <motion.div key={i} animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }} className="w-2 h-2 rounded-full bg-emerald-500" />
      ))}
    </div>
    <div className="w-8 h-[1px] bg-gradient-to-r from-emerald-500/50 to-transparent" />
    <div className="flex flex-col gap-3">
      {[...Array(2)].map((_, i) => (
        <motion.div key={i} animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, delay: i * 0.3 + 0.5, repeat: Infinity, ease: "easeInOut" }} className="w-3 h-3 rounded-full border border-emerald-400" />
      ))}
    </div>
  </div>
);

const LLMGraphic = () => (
  <div dir="ltr" className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-zinc-800/20 shadow-[0_0_15px_rgba(0,0,0,0.1)] border border-white/5 relative overflow-hidden flex-col justify-end p-4">
    <div className="flex items-center gap-2 mb-2">
      <div className="w-2 h-2 rounded-full bg-zinc-600" />
      <div className="w-8 h-1 rounded-sm bg-zinc-700" />
    </div>
    <motion.div
      initial={{ width: "0%" }}
      animate={{ width: "100%" }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="overflow-hidden flex gap-1 whitespace-nowrap"
    >
      <div className="w-[30%] h-2 shrink-0 rounded-sm bg-zinc-600" />
      <div className="w-[40%] h-2 shrink-0 rounded-sm bg-emerald-500/50" />
      <div className="w-[20%] h-2 shrink-0 rounded-sm bg-zinc-500 opacity-50" />
    </motion.div>
  </div>
);

const VisionGraphic = () => (
  <div dir="ltr" className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-zinc-800/20 shadow-[0_0_15px_rgba(0,0,0,0.1)] border border-white/5 relative overflow-hidden items-center justify-center">
    <motion.div
      animate={{ filter: ["blur(10px)", "blur(0px)", "blur(10px)"], scale: [0.8, 1, 0.8], rotate: [0, 10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-700 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
    />
  </div>
);

const AnalyticsGraphic = () => (
  <div dir="ltr" className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-zinc-800/20 shadow-[0_0_15px_rgba(0,0,0,0.1)] border border-white/5 relative overflow-hidden items-end justify-center p-4 gap-2">
    {[40, 70, 45, 90, 60].map((height, i) => (
      <motion.div
        key={i}
        animate={{ height: [`10%`, `${height}%`, `10%`] }}
        transition={{ duration: 3, delay: i * 0.15, repeat: Infinity, ease: "easeInOut" }}
        className="w-3 bg-emerald-500/40 rounded-t-sm"
      />
    ))}
  </div>
);

const items = [
  {
    title: "الشبكات العصبية (Neural Networks)",
    description: "كيف تتعلم الآلة من خلال العقد والطبقات المخفية لمحاكاة العقل البشري.",
    header: <NeuralNetGraphic />,
    icon: <Network className="h-6 w-6 text-emerald-400" />,
    link: "/models/neural-networks"
  },
  {
    title: "النماذج اللغوية الضخمة (LLMs)",
    description: "تفكيك النصوص وفهم السياق لتوليد لغة طبيعية تشبه لغة البشر.",
    header: <LLMGraphic />,
    icon: <CodeBlock className="h-6 w-6 text-emerald-400" />,
    link: "/models/llms"
  },
  {
    title: "توليد الصور والفن (Diffusion)",
    description: "كيف تحول نماذج الانتشار الكلمات إلى صور فنية مبهرة عبر إزالة التشويش تدريجياً.",
    header: <VisionGraphic />,
    icon: <MagicWand className="h-6 w-6 text-emerald-400" />,
    link: "/models/diffusion"
  },
  {
    title: "التعلم المعزز (RL)",
    description: "كيف تتعلم الآلة اتخاذ القرارات المثلى في بيئات معقدة بناءً على مبدأ الثواب والعقاب.",
    header: <AnalyticsGraphic />,
    icon: <Brain className="h-6 w-6 text-emerald-400" />,
    link: "/models/rl"
  },
];
