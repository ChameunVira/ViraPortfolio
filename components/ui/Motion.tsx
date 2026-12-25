'use client';

import { useRef, type ReactNode } from 'react';
import { m as motion, useInView } from 'framer-motion';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface MotionProps {
  children: ReactNode;
  className?: string;
  /** Which direction the element slides in from. Default: 'up' */
  from?: Direction;
  /** Delay in seconds before the animation starts. Default: 0 */
  delay?: number;
  /** How much of the element must be visible before animating. Default: 0.15 */
  threshold?: number;
  /** Only trigger once (default) or every time it enters the viewport */
  once?: boolean;
  /** Override the translate distance in pixels. Default: 32 */
  distance?: number;
}

function getInitial(from: Direction, distance: number) {
  switch (from) {
    case 'up':
      return { opacity: 0, y: distance };
    case 'down':
      return { opacity: 0, y: -distance };
    case 'left':
      return { opacity: 0, x: -distance };
    case 'right':
      return { opacity: 0, x: distance };
    case 'none':
      return { opacity: 0 };
  }
}

function getAnimate(from: Direction) {
  switch (from) {
    case 'up':
    case 'down':
      return { opacity: 1, y: 0 };
    case 'left':
    case 'right':
      return { opacity: 1, x: 0 };
    case 'none':
      return { opacity: 1 };
  }
}

export function Motion({
  children,
  className,
  from = 'up',
  delay = 0,
  threshold = 0.15,
  once = true,
  distance = 32,
}: MotionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: threshold, once });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={getInitial(from, distance)}
      animate={inView ? getAnimate(from) : getInitial(from, distance)}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1], // custom ease-out-expo
      }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger children on scroll — wrap a list and each child gets a cascade delay */
interface StaggerMotionProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number; // seconds between each child
  threshold?: number;
  once?: boolean;
}

const containerVariants = (staggerDelay: number) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
    },
  },
});

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export function StaggerMotion({
  children,
  className,
  staggerDelay = 0.08,
  threshold = 0.1,
  once = true,
}: StaggerMotionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: threshold, once });

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants(staggerDelay)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  );
}

/** Individual item used inside StaggerReveal */
export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
