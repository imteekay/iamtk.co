import { CSSProperties, FC } from 'react';

import { NewsletterAlert } from '../Newsletter/NewsletterAlert';

import { CoverImage } from 'Base/Article/CoverImage';
import { Footer } from 'Base/Article/Layout/Footer';
import { Meta } from 'Base/Article/Meta';
import { SocialLinks } from 'Base/Article/SocialLinks';
import { BackLink } from 'Base/components/BackLink';
import { useSettings } from 'Base/components/Settings';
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
  alternativeArticle: AlternativeArticleType;
  coverImage?: CoverImageType;
  minutes: number;
  /** Parent page for the back link. Defaults to home. */
  backLink?: { href: string; label: string };
  showNewsletter?: boolean;
  linksOut?: number;
};

export const Layout: FC<LayoutPropTypes> = ({
  children,
  tags,
  title,
  date,
  showSocialLinks = false,
  applySettings = true,
  coverImage,
  alternativeArticle,
  minutes,
  backLink = { href: '/', label: 'Home' },
  showNewsletter = true,
  linksOut,
}) => {
  const { settings } = useSettings();

  const contentStyle = applySettings
    ? ({
        fontSize: `${settings.fontSize}px`,
        '--content-max-width': `${settings.contentWidth}px`,
      } as CSSProperties)
    : undefined;

  return (
    <>
      <>
        <div className="content" style={contentStyle}>
          <BackLink href={backLink.href} label={backLink.label} />
          <article
            className="post"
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
                linksOut={linksOut}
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

            {children}
            {showNewsletter && <NewsletterAlert />}
            {showSocialLinks && <SocialLinks />}
          </article>
          <Footer tags={tags} />
        </div>
      </>
    </>
  );
};
