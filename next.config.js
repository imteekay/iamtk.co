/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  experimental: {
    esmExternals: false,
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/commonplace/mastery',
        destination: '/commonplace/learning',
        permanent: true,
      },
      {
        source: '/notes/building-a-good-life',
        destination: '/building-a-good-life',
        permanent: true,
      },
      {
        source: '/notes/how-to-learn-complex-skills-quickly',
        destination: '/how-to-learn-complex-skills-quickly',
        permanent: true,
      },
      {
        source: '/notes/how-typescript-is-integrated-in-your-editor',
        destination: '/how-typescript-is-integrated-in-your-editor',
        permanent: true,
      },
      {
        source: '/notes/starting-a-dedicated-web-performance-team',
        destination: '/starting-a-dedicated-web-performance-team',
        permanent: true,
      },
      {
        source: '/wip-bookshelf',
        destination: '/bookshelf',
        permanent: true,
      },
      {
        source: '/github',
        destination: 'https://github.com/imteekay',
        permanent: false,
      },
      {
        source: '/twitter',
        destination: 'https://twitter.com/wordsofteekay',
        permanent: false,
      },
      {
        source: '/newsletter',
        destination: 'https://teekay.substack.com',
        permanent: false,
      },
    ];
  },
};
