'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    className?: string;
    magneticPull?: number;
}

export const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(
    ({ children, className, magneticPull = 0.3, ...props }, ref) => {
        const buttonRef = useRef<HTMLButtonElement>(null);
        const [isHovered, setIsHovered] = useState(false);

        // Use motion values outside React state cycle for 60fps performance
        const x = useMotionValue(0);
        const y = useMotionValue(0);

        const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
        const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

        const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
            const { clientX, clientY } = e;
            const { height, width, left, top } = buttonRef.current!.getBoundingClientRect();
            const middleX = clientX - (left + width / 2);
            const middleY = clientY - (top + height / 2);
            x.set(middleX * magneticPull);
            y.set(middleY * magneticPull);
        };

        const handleMouseLeave = () => {
            setIsHovered(false);
            x.set(0);
            y.set(0);
        };

        return (
            <motion.button
                ref={buttonRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleMouseLeave}
                whileTap={{ scale: 0.95 }}
                style={{ x: mouseXSpring, y: mouseYSpring }}
                className={cn(
                    "relative overflow-hidden rounded-full font-medium transition-colors duration-300",
                    "bg-white text-zinc-950 hover:bg-zinc-200",
                    "px-8 py-4 flex items-center justify-center gap-2",
                    className
                )}
                {...props}
            >
                {/* Subtle hover gradient/glow inside the button */}
                <motion.div
                    className="absolute inset-0 pointer-events-none opacity-0 mix-blend-overlay"
                    animate={{ opacity: isHovered ? 0.3 : 0 }}
                    style={{
                        background: `radial-gradient(circle at center, rgba(16,185,129,0.5) 0%, transparent 70%)`
                    }}
                />
                <span className="relative z-10">{children}</span>
            </motion.button>
        );
    }
);

MagneticButton.displayName = 'MagneticButton';
