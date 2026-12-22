import { FC, PropsWithChildren } from 'react';

import { Footer } from 'Base/components/Footer';
import { AnimationLayout } from 'Base/components/Layout/AnimationLayout';
import { Navbar } from 'Base/components/Navbar';

/** Site shell used by every page: navbar, page content, footer. */
export const Layout: FC<PropsWithChildren<unknown>> = ({ children }) => (
  <>
    <Navbar />
    <AnimationLayout>
      {children}
      <Footer />
    </AnimationLayout>
  </>
);

/** Shell for full-screen canvases (graphs): navbar only, no footer. */
export const FullBleedLayout: FC<PropsWithChildren<unknown>> = ({
  children,
}) => (
  <>
    <Navbar />
    {children}
  </>
);
