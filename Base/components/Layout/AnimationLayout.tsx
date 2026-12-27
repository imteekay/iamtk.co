import { FC, PropsWithChildren } from 'react';

import { motion } from 'framer-motion';

import { pageTransition, pageVariants } from 'src/design-system';

export const AnimationLayout: FC<PropsWithChildren<{ animateIn: boolean }>> = ({
  children,
  animateIn,
}) => (
  <motion.div
    variants={pageVariants}
    initial={animateIn ? 'initial' : false}
    animate="animate"
    transition={pageTransition}
  >
    {children}
  </motion.div>
);
