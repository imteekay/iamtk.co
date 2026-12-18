// `serializeMDX` is server only: import it from 'Base/components/MDX/serialize'
// (in getStaticProps), so its file reads never reach the browser bundle.
export { linksOutCount, MDX } from './MDX';
export type { Content } from './MDX';
