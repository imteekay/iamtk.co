import { FC } from 'react';

import styled from '@emotion/styled';
import {
  faTwitter,
  faGithub,
  faGoodreads,
  faKaggle,
} from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { CommandHint } from 'Base/components/CommandHint';
import { Divider } from 'Base/components/Divider';

const Wrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const Link = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 19.98px;
  width: 19.98px;
`;

const Socials = () => (
  <Wrapper>
    <Link
      className="icon"
      target="_blank"
      rel="noopener noreferrer"
      href="https://github.com/imteekay"
      title="github"
    >
      <FontAwesomeIcon icon={faGithub} size="lg" />
    </Link>

    <Link
      className="icon"
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.kaggle.com/iamteekay"
      title="kaggle"
    >
      <FontAwesomeIcon icon={faKaggle} size="lg" />
    </Link>

    <Link
      className="icon"
      target="_blank"
      rel="noopener noreferrer"
      href="https://twitter.com/wordsofteekay"
      title="twitter"
    >
      <FontAwesomeIcon icon={faTwitter} size="lg" />
    </Link>

    <Link
      className="icon"
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.goodreads.com/iamteekay"
      title="goodreads"
    >
      <FontAwesomeIcon icon={faGoodreads} size="lg" />
    </Link>

    <Link
      className="icon"
      target="_blank"
      rel="noopener noreferrer"
      href="https://teekay.substack.com"
      title="substack"
    >
      <FontAwesomeIcon icon={faEnvelope} size="lg" />
    </Link>
  </Wrapper>
);

const AboutSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Topics = styled.p`
  color: var(--color-text-muted);
`;

export const About: FC = () => (
  <AboutSection id="about">
    <div>
      <p className="no-margin-top">
        🇯🇵🇧🇷 . ML engineer . ML researcher . writer
      </p>
      <Topics className="no-margin">
        machine learning . mathematics
        <br />
        software engineering . science
      </Topics>
    </div>
    <Socials />
    <CommandHint />
    <Divider />
  </AboutSection>
);
