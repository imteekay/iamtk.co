import type { AppProps, NextWebVitalsMetric } from 'next/app';
import { useRouter } from 'next/router';
import Script from 'next/script';
import { ReactNode, useEffect } from 'react';

import '../styles/globals.css';
import '../styles/link-popup.css';
import '../styles/night-owl.min.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { AnimatePresence } from 'framer-motion';
import 'katex/dist/katex.min.css';
import { ThemeProvider, ThemeProviderProps } from 'next-themes';

import { FullBleedLayout, Layout } from 'Base/components/Layout';
import { LinkPopups } from 'Base/components/LinkPopup';
import { SearchBar } from 'Base/components/SearchBar';
import { SettingsProvider, SettingsSidebar } from 'Base/components/Settings';
import { pageview, GA_TRACKING_ID } from 'src/lib/tracking/gtag';

config.autoAddCss = false;

// `next-themes`' types extend `React.PropsWithChildren` without a type
// argument, which the pinned `@types/react` version doesn't accept.
const AppThemeProvider = ThemeProvider as (
  props: ThemeProviderProps & { children?: ReactNode },
) => JSX.Element;

export function reportWebVitals({
  id,
  name,
  label,
  value,
}: NextWebVitalsMetric) {
  if (typeof gtag === 'undefined') return;

  window.gtag('event', name, {
    event_category:
      label === 'web-vital' ? 'Web Vitals' : 'Next.js custom metric',
    value: Math.round(name === 'CLS' ? value * 1000 : value),
    event_label: id,
    non_interaction: true,
  });
}

const MyApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();

  useEffect(() => {
    router.events.on('routeChangeComplete', pageview);
    return () => {
      router.events.off('routeChangeComplete', pageview);
    };
  }, [router.events]);

  const LayoutComponent = [
    '/web-performance-roadmap',
    '/experiments/links-graph',
  ].includes(router.pathname)
    ? FullBleedLayout
    : Layout;

  return (
    <AppThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
      <SettingsProvider>
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}');
          `}
        </Script>
        <SearchBar>
          <LayoutComponent>
            <AnimatePresence mode="wait">
              <Component {...pageProps} />
            </AnimatePresence>
          </LayoutComponent>
        </SearchBar>
        <SettingsSidebar />
        <LinkPopups />
      </SettingsProvider>
    </AppThemeProvider>
  );
};

export default MyApp;
