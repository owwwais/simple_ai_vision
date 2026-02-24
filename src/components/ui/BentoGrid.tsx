import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export const BentoGrid = ({
    className,
    children,
}: {
    className?: string;
    children?: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "grid md:auto-rows-[25rem] grid-cols-1 md:grid-cols-3 gap-6",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoGridItem = ({
    className,
    title,
    description,
    header,
    icon,
}: {
    className?: string;
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
    header?: React.ReactNode;
    icon?: React.ReactNode;
}) => {
    return (
        <motion.div
            className={cn(
                "row-span-1 rounded-[2.5rem] group/bento transition duration-200 shadow-input dark:shadow-none p-8 dark:bg-zinc-900/40 bg-zinc-50 border border-transparent justify-between flex flex-col space-y-4",
                "backdrop-blur-xl border-white/5 shadow-bento",
                className
            )}
            style={{
                boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 20px 40px -15px rgba(0, 0, 0, 0.4)",
            }}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            {header}
            <div className="group-hover/bento:translate-x-[-0.5rem] transition duration-200">
                <div className="text-zinc-400 mb-4">{icon}</div>
                <div className="font-sans font-bold text-zinc-50 tracking-tight text-xl mb-2 mt-2">
                    {title}
                </div>
                <div className="font-sans font-normal text-zinc-400 text-sm leading-relaxed max-w-[90%]">
                    {description}
                </div>
            </div>
        </motion.div>
    );
};
