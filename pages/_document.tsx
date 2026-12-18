import { Html, Head, Main, NextScript } from 'next/document';

// A page shown inside a link popup's frame (a maximized page of this site) hides the
// site's header and footer. Set before anything is drawn, so they never flash.
const EMBEDDED = `if (window.self !== window.top) document.documentElement.classList.add('embedded');`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: EMBEDDED }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
