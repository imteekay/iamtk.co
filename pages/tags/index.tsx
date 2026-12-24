import fs from 'fs';
import type { GetStaticProps, NextPage } from 'next';
import path from 'path';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { List } from 'Base/components/List';
import { getNestedPaths } from 'src/lib';

type TagItem = { title: string; link: string; description: string };
type Props = { tags: TagItem[] };

const Page: NextPage<Props> = ({ tags }) => (
  <>
    <Head
      title="TK —— Tags"
      description="Learning & Improving with TK —— Tags"
      imageUrl="/logo.jpeg"
    />
    <main id="main">
      <div className="content">
        <BackLink />
        <List
          sectionId="tags"
          titleLink="/tags"
          titleText="Tags"
          list={tags.map((tag) => ({ ...tag, target: '', rel: '' }))}
          openNewTab={false}
          header="h1"
        />
      </div>
    </main>
  </>
);

export const getStaticProps: GetStaticProps<Props> = async () => {
  const tags = getNestedPaths('tags')
    .map(({ params }) => String(params.tag))
    .map((slug) => {
      const metadataPath = path.join(
        process.cwd(),
        'content',
        'tags',
        slug,
        'en',
        'metadata.json',
      );
      const { title } = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
      return { title, link: `/tags/${slug}`, description: '' };
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  return { props: { tags } };
};

export default Page;
