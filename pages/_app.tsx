import type { AppProps, NextWebVitalsMetric } from 'next/app';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import Script from 'next/script';
import { useEffect } from 'react';

import '../styles/globals.css';
import '../styles/link-popup.css';
import '../styles/syntax.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from 'next-themes';

import { FullBleedLayout, Layout } from 'Base/components/Layout';
import { SearchBar } from 'Base/components/SearchBar';
import { SettingsProvider } from 'Base/components/Settings';
import { pageview, GA_TRACKING_ID } from 'src/lib/tracking/gtag';

config.autoAddCss = false;

const LinkPopups = dynamic(
  async () => (await import('Base/components/LinkPopup')).LinkPopups,
  { ssr: false },
);

const SettingsSidebar = dynamic(
  async () =>
    (await import('Base/components/Settings/SettingsSidebar')).SettingsSidebar,
  { ssr: false },
);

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
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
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
              <Component {...pageProps} />
            </LayoutComponent>
          </SearchBar>
          <SettingsSidebar />
          <LinkPopups />
        </SettingsProvider>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default MyApp;
