<samp>

# TK

↳ [iamtk.co](https://www.iamtk.co)\
↳ [Feature Roadmap](https://github.com/imteekay/tk/projects/3)

Personal website, digital garden, essays, commonplace book, interactive bookshelf, and habit tracker built with Next.js, TypeScript, Emotion, MDX, and Framer Motion.

## Development

Requires Node.js (see `.nvmrc`) and Yarn.

```bash
yarn install
yarn dev
```

### Common scripts

| Script                | Description                                                             |
| --------------------- | ----------------------------------------------------------------------- |
| `yarn dev`            | Start Next.js development server                                        |
| `yarn build`          | Generate RSS feeds / `llms.txt` / `.md` twins and build the static site |
| `yarn start`          | Serve the production build                                              |
| `yarn typecheck`      | Run TypeScript (`tsc --noEmit`)                                         |
| `yarn lint`           | Run ESLint (`next lint`)                                                |
| `yarn prettier:check` | Check formatting across `.ts`, `.tsx`, `.js`, `.mjs`, and `.css` files  |
| `yarn test`           | Run Vitest unit & component tests                                       |
| `yarn test:e2e`       | Run Playwright end-to-end tests against `yarn start`                    |

## Documentation

- [Architecture](./docs/architecture.md)
- [Design System](./docs/design-system.md)
- [Testing & CI](./docs/testing.md)
- [Roadmap](./docs/roadmap/README.md)
- [Personal Website Inspiration & Strategy](./docs/personal-website-inspiration.md)

## Licenses

- The source code of iamtk.co is licensed under [MIT](./LICENSE)
- The images, text and assets are licensed under [BY-NC-SA 4.0](./LICENSE-content)

</samp>
