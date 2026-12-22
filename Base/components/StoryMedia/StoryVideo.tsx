import { FC } from 'react';

type StoryVideoProps = {
  src: string;
  caption?: string;
  poster?: string;
};

export const StoryVideo: FC<StoryVideoProps> = ({ src, caption, poster }) => (
  <figure className="story-figure story-video-figure">
    <video
      controls
      playsInline
      preload="metadata"
      poster={poster}
      className="story-video"
    >
      <source src={src} type="video/mp4" />
    </video>
    {caption && <figcaption className="story-caption">{caption}</figcaption>}
  </figure>
);
