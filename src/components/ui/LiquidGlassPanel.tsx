'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LiquidGlassPanelProps extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    className?: string;
    interactive?: boolean;
}

export const LiquidGlassPanel = React.forwardRef<HTMLDivElement, LiquidGlassPanelProps>(
    ({ children, className, interactive = false, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                className={cn(
                    "glass-panel relative overflow-hidden",
                    interactive && "cursor-pointer hover:bg-zinc-800/50 transition-colors duration-300",
                    className
                )}
                whileHover={interactive ? { scale: 0.99 } : {}}
                whileTap={interactive ? { scale: 0.98 } : {}}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                {...props}
            >
                {/* Subtle inner top highlight to enhance the glass refractive effect */}
                <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none border border-white/10 [mask-image:linear-gradient(to_bottom,white_0%,transparent_20%)]" />
                {children}
            </motion.div>
        );
    }
);

LiquidGlassPanel.displayName = 'LiquidGlassPanel';
