import { FC, PropsWithChildren } from 'react';

import styled from '@emotion/styled';
import { MotionConfig, motion } from 'framer-motion';

const MotionWrapper = styled(motion.div)`
  // width: 100%;
  // height: 100%;
`;

export const AnimationLayout: FC<PropsWithChildren<unknown>> = ({
  children,
}) => (
  <MotionConfig reducedMotion="user">
    <MotionWrapper
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
    >
      {children}
    </MotionWrapper>
  </MotionConfig>
);
