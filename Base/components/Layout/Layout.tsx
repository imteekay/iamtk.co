import { useRouter } from 'next/router';
import { FC, PropsWithChildren, useEffect, useRef } from 'react';

import { Footer } from 'Base/components/Footer';
import { AnimationLayout } from 'Base/components/Layout/AnimationLayout';
import { Navbar } from 'Base/components/Navbar';

/** Site shell used by every page: stationary navbar/footer around animated content. */
export const Layout: FC<PropsWithChildren<unknown>> = ({ children }) => {
  const { asPath } = useRouter();
  const routeKey = asPath.split(/[?#]/)[0];
  // The server-rendered page shows as is; only later navigations fade in.
  const isFirstPage = useRef(routeKey);
  useEffect(() => {
    if (isFirstPage.current !== routeKey) isFirstPage.current = '';
  }, [routeKey]);

  return (
    <>
      <Navbar />
      {/* No exit animation: Next scrolls to the top as soon as the route
          changes, which would visibly move a page that is still fading out. */}
      <AnimationLayout
        key={routeKey}
        animateIn={isFirstPage.current !== routeKey}
      >
        {children}
      </AnimationLayout>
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
