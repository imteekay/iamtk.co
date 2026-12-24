import { useRouter } from 'next/router';
import { FC, PropsWithChildren } from 'react';

import { AnimatePresence } from 'framer-motion';

import { Footer } from 'Base/components/Footer';
import { AnimationLayout } from 'Base/components/Layout/AnimationLayout';
import { Navbar } from 'Base/components/Navbar';

/** Site shell used by every page: stationary navbar/footer around animated content. */
export const Layout: FC<PropsWithChildren<unknown>> = ({ children }) => {
  const { asPath } = useRouter();
  const routeKey = asPath.split(/[?#]/)[0];

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <AnimationLayout key={routeKey}>{children}</AnimationLayout>
      </AnimatePresence>
      <Footer />
    </>
  );
};

/** Shell for full-screen canvases (graphs): navbar only, no footer. */
export const FullBleedLayout: FC<PropsWithChildren<unknown>> = ({
  children,
}) => (
  <>
    <Navbar />
    {children}
  </>
);
