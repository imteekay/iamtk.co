import { FC, PropsWithChildren } from 'react';

import { motion } from 'framer-motion';

import { pageTransition, pageVariants } from 'src/design-system';

export const AnimationLayout: FC<PropsWithChildren<unknown>> = ({
  children,
}) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={pageTransition}
  >
    {children}
  </motion.div>
);
