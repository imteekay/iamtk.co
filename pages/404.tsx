import Link from 'next/link';

import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { NAV_LINKS } from 'Base/components/Navbar/Navbar';
import { Title } from 'Base/components/Title';

const NotFound: NextPage = () => (
  <>
    <Head
      title="TK —— Page not found"
      description="This page doesn't exist."
      imageUrl="/logo.jpeg"
      noindex
    />
    <main id="main">
      <div className="content">
        <BackLink />
        <Title text="page not found" />
        <p>
          This page doesn&apos;t exist, or it moved. Press <kbd>⌘K</kbd> (
          <kbd>Ctrl+K</kbd>) to search, or try one of these:
        </p>
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  </>
);

export default NotFound;
