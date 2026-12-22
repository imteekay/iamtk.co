import { FC, PropsWithChildren } from 'react';

import { motion } from 'framer-motion';

import { useSettings } from 'Base/components/Settings';
import { pageTransition, pageVariants } from 'src/design-system';

export const AnimationLayout: FC<PropsWithChildren<unknown>> = ({
  children,
}) => {
  const { settings } = useSettings();

  if (!settings.fadeIn) {
    return <div>{children}</div>;
  }

  return (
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
};
