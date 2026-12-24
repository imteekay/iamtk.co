import type { NextPage } from 'next';

import { BackLink } from 'Base/components/BackLink';
import { Head } from 'Base/components/Head';
import { TagInput } from 'Base/components/TagInput';
import { Title } from 'Base/components/Title';

const defaultTags = { tag1: 'tag1', tag2: 'tag2' };

const Page: NextPage = () => {
  return (
    <>
      <Head
        title="TK —— Crafting Frontend — Tag Input"
        description="Learning & Improving with TK —— Crafting Frontend — Tag Input"
        imageUrl="/logo.jpeg"
      />
      <main id="main" className="content">
        <BackLink href="/experiments" label="Experiments" />
        <Title text="Tag Input" />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <TagInput defaultTags={defaultTags} />
        </div>
      </main>
    </>
  );
};

export default Page;
