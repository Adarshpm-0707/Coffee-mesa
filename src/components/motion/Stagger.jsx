import { motion, useReducedMotion } from 'framer-motion';

export function Stagger({
  children,
  staggerDelay = 0.08,
  delayChildren = 0.05,
  className = '',
  as = 'div',
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0.03 : staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <Component
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className = '', as = 'div', y = 20 }) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.3 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <Component variants={itemVariants} className={className}>
      {children}
    </Component>
  );
}

