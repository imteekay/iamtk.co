import { ComponentType, createElement, FC, ReactNode } from 'react';

import { motion, useReducedMotion } from 'framer-motion';

import { useSettings } from 'Base/components/Settings';
import { fadeInViewProps } from 'src/design-system';

const HEADERS = ['h2', 'h3', 'h4'];

// Tags that render as top-level "blocks" in an article and should fade in as
// the reader scrolls to them.
const FADE_TAGS = [
  'p',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'blockquote',
  'ul',
  'ol',
  'li',
  'hr',
  'table',
  'pre',
];

interface Text {
  props: {
    children: Text;
  };
}

type Children = string | Text | (string | Text)[];

function slugify(children: Children): string {
  if (children == null) return '';

  if (Array.isArray(children)) {
    return children.map((child) => slugify(child)).join('-');
  }

  if (typeof children === 'object') {
    return slugify(children.props.children);
  }

  return String(children)
    .normalize('NFKD')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\_/g, '-')
    .replace(/\-\-+/g, '-')
    .replace(/^-/, '')
    .replace(/\-$/, '');
}

const motionTags = motion as unknown as Record<
  string,
  ComponentType<Record<string, unknown>>
>;

function createFadeComponent(tag: string) {
  const MotionTag = motionTags[tag];

  const FadeComponent = (props: Record<string, unknown>) => {
    const { settings } = useSettings();
    const prefersReducedMotion = useReducedMotion();

    const id =
      (props.id as string | undefined) ??
      (HEADERS.includes(tag) ? slugify(props.children as Children) : undefined);

    if (!settings.fadeIn || prefersReducedMotion || !MotionTag) {
      return createElement(tag, { ...props, id });
    }

    return <MotionTag {...props} id={id} {...fadeInViewProps} />;
  };

  FadeComponent.displayName = `FadeComponent(${tag})`;

  return FadeComponent;
}

export const fadeComponents: Record<
  string,
  ComponentType<Record<string, unknown>>
> = Object.fromEntries(FADE_TAGS.map((tag) => [tag, createFadeComponent(tag)]));

interface SmoothRenderPropTypes {
  children: ReactNode;
}

export const SmoothRender: FC<SmoothRenderPropTypes> = ({ children }) => (
  <>{children}</>
);
