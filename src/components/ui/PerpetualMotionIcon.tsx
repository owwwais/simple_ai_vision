'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { IconProps } from '@phosphor-icons/react';

interface PerpetualMotionIconProps {
    icon: React.ElementType<IconProps>;
    animationType?: 'pulse' | 'float' | 'spin' | 'breathe';
    className?: string;
    size?: number | string;
    color?: string;
}

export const PerpetualMotionIcon = React.memo(({
    icon: Icon,
    animationType = 'breathe',
    className,
    size = 32,
    color = "currentColor"
}: PerpetualMotionIconProps) => {

    const variants: Variants = {
        pulse: {
            scale: [1, 1.1, 1],
            opacity: [0.7, 1, 0.7],
            transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        },
        float: {
            y: [0, -6, 0],
            transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        },
        spin: {
            rotate: 360,
            transition: { duration: 8, repeat: Infinity, ease: "linear" }
        },
        breathe: {
            scale: [1, 1.05, 1],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
    };

    return (
        <motion.div
            variants={variants}
            animate={animationType}
            className={`inline-flex items-center justify-center ${className}`}
        >
            <Icon size={size} color={color} weight="duotone" />
        </motion.div>
    );
});

PerpetualMotionIcon.displayName = 'PerpetualMotionIcon';
