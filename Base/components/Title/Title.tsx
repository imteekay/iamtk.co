import { FC } from 'react';

import { cx } from '@emotion/css';
import Balancer from 'react-wrap-balancer';

import { articleTitleStyle, titleStyle } from './style';

type TitleProps = {
  text: string;
  /** `page` for index/section pages, `article` for post headers. */
  variant?: 'page' | 'article';
  className?: string;
};

export const Title: FC<TitleProps> = ({
  text,
  variant = 'page',
  className,
}) => (
  <h1
    className={cx(
      variant === 'article' ? articleTitleStyle : titleStyle,
      className,
    )}
  >
    <Balancer>{text}</Balancer>
  </h1>
);
