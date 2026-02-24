import React from 'react';
import { Robot, Code, PaintBrush, ChartLineUp } from '@phosphor-icons/react/dist/ssr';
import { PerpetualMotionIcon } from '@/components/ui/PerpetualMotionIcon';
import { LiquidGlassPanel } from '@/components/ui/LiquidGlassPanel';

const useCases = [
    {
        title: "مساعدات البرمجة (Coding Assistants)",
        description: "استخدام النماذج اللغوية (مثل GitHub Copilot) لتحليل السياق واقتراح شفرات برمجية كاملة بشكل فوري.",
        icon: Code,
    },
    {
        title: "التشخيص الطبي وتحليل الصور",
        description: "توظيف الرؤية الحاسوبية (Computer Vision) للكشف المبكر عن الأمراض من خلال تحليل صور الأشعة بدقة تفوق البشر.",
        icon: ChartLineUp,
    },
    {
        title: "التوليد الفني والإبداعي",
        description: "نماذج الانتشار الذكية (Diffusion Models) مثل Midjourney التي تحول الأوصاف النصية إلى لوحات فنية احترافية.",
        icon: PaintBrush,
    },
    {
        title: "تطوير الروبوتات المستقلة",
        description: "التعلم المعزز (Reinforcement Learning) لصناعة آلات تتخذ قراراتها بانسيابية في بيئات معقدة.",
        icon: Robot,
    },
];

export default function UseCasesPage() {
    return (
        <main className="min-h-screen py-32 px-4 flex flex-col items-center justify-center max-w-7xl mx-auto overflow-hidden">

            <div className="text-center mb-20 max-w-3xl">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">
                    تطبيقات <span className="accent-gradient">عملية</span>
                </h1>
                <p className="text-zinc-400 text-lg leading-relaxed">
                    وراء كل هذه الشبكات العصبية والخوارزميات المعقدة، يوجد تطبيقات حقيقية تغير شكل المستقبل وتسهل حياتنا اليومية.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
                {useCases.map((useCase, idx) => (
                    <LiquidGlassPanel key={idx} className="p-8 flex items-start gap-6" interactive>
                        <div className="bg-zinc-800/50 p-4 rounded-2xl shrink-0">
                            <useCase.icon size={32} className="text-emerald-400" weight="duotone" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2 font-mono">{useCase.title}</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">{useCase.description}</p>
                        </div>
                    </LiquidGlassPanel>
                ))}
            </div>
        </main>
    );
}
