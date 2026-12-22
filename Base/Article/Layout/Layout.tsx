import { CSSProperties, FC, PropsWithChildren, useRef } from 'react';

import { CoverImage } from 'Base/Article/CoverImage';
import { Footer } from 'Base/Article/Layout/Footer';
import { Meta } from 'Base/Article/Meta';
import { SocialLinks } from 'Base/Article/SocialLinks';
import { BackLink } from 'Base/components/BackLink';
import { ReadingProgress } from 'Base/components/ReadingProgress';
import { useSettings } from 'Base/components/Settings';
import { Sidenotes } from 'Base/components/Sidenotes';
import { TableOfContents } from 'Base/components/TableOfContents';
import { Title } from 'Base/components/Title';
import {
  Tag,
  AlternativeArticle as AlternativeArticleType,
  CoverImage as CoverImageType,
} from 'src/lib/getPostMetadata';

type LayoutPropTypes = {
  tags: Tag[];
  title: string;
  date: string;
  showSocialLinks?: boolean;
  applySettings?: boolean;
  alternativeArticle?: AlternativeArticleType;
  coverImage?: CoverImageType;
  minutes: number;
  words?: number;
  /** Parent page for the back link. Defaults to home. */
  backLink?: { href: string; label: string };
  linksOut?: number;
  status?: 'seedling' | 'growing' | 'evergreen';
  updated?: string;
  lang?: string;
};

export const Layout: FC<PropsWithChildren<LayoutPropTypes>> = ({
  children,
  tags,
  title,
  date,
  showSocialLinks = false,
  applySettings = true,
  coverImage,
  alternativeArticle,
  minutes,
  words,
  backLink = { href: '/', label: 'Home' },
  linksOut,
  status,
  updated,
  lang,
}) => {
  const { settings } = useSettings();
  const articleRef = useRef<HTMLElement>(null);

  const contentStyle = applySettings
    ? ({
        fontSize: `${settings.fontSize}px`,
        '--content-max-width': `${settings.contentWidth}px`,
      } as CSSProperties)
    : undefined;

  return (
    <>
      <>
        <ReadingProgress />
        <div className="content" style={contentStyle}>
          <BackLink href={backLink.href} label={backLink.label} />
          <article
            ref={articleRef}
            className="post"
            lang={lang}
            itemScope
            itemType="http://schema.org/BlogPosting"
          >
            <header>
              <Title text={title} variant="article" />
              <Meta
                date={date}
                tags={tags}
                alternativeArticle={alternativeArticle}
                minutes={minutes}
                words={words}
                linksOut={linksOut}
                status={status}
                updated={updated}
              />
            </header>

            {coverImage?.src && (
              <CoverImage
                src={coverImage.src}
                width={coverImage.width}
                height={coverImage.height}
                alt={coverImage.alt}
                authorHref={coverImage.authorHref}
                authorName={coverImage.authorName}
                blurDataURL={coverImage.blurDataURL}
              />
            )}

            <TableOfContents articleRef={articleRef} />

            {children}
            <Sidenotes articleRef={articleRef} />
            {showSocialLinks && <SocialLinks />}
          </article>
          <Footer tags={tags} />
        </div>
      </>
    </>
  );
};
