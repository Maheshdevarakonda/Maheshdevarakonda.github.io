import { useMemo, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type MotionTag =
  | 'div'
  | 'section'
  | 'header'
  | 'nav'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'p'
  | 'span'
  | 'article'
  | 'footer';

interface FadeInProps extends Omit<HTMLMotionProps<'div'>, 'children' | 'initial' | 'whileInView' | 'viewport' | 'transition'> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: MotionTag;
  className?: string;
}

const motionTagCache = new Map<MotionTag, typeof motion.div>();

function getMotionComponent(tag: MotionTag): typeof motion.div {
  let cached = motionTagCache.get(tag);
  if (!cached) {
    cached = motion.create(tag) as unknown as typeof motion.div;
    motionTagCache.set(tag, cached);
  }
  return cached;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  ...rest
}: FadeInProps) {
  const MotionComponent = useMemo(() => getMotionComponent(as), [as]);

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </MotionComponent>
  );
}
