import React from 'react';
import { cn } from './Button';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  animate?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass = true, animate = true, children, ...props }, ref) => {
    const Component = animate ? motion.div : 'div';
    
    return (
      <Component
        ref={ref as any}
        initial={animate ? { opacity: 0, y: 20 } : undefined}
        whileInView={animate ? { opacity: 1, y: 0 } : undefined}
        viewport={{ once: true }}
        className={cn(
          'rounded-2xl p-6 border transition-all duration-300',
          glass ? 'glass-card' : 'bg-card text-card-foreground shadow-sm',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';

export { Card };
