import styles from './HeroWrapper.module.scss';
import { ReactNode } from 'react';
import classNames from 'classnames';
import { Container } from '@/shared/ui';

interface HeroProps {
  background: string | null;
  heroType: 'primary' | 'secondary';
  heroPage:
    | 'home'
    | 'about'
    | 'projects'
    | 'project-details'
    | 'news'
    | 'news-details'
    | 'reports'
    | 'gallery'
    | 'gallery-details';
  children: ReactNode;
}

export const HeroWrapper = ({ background, heroType, heroPage, children }: HeroProps) => {
  return (
    <section
      className={classNames(
        styles['hero'],
        styles[`hero-type--${heroType}`],
        styles[`hero-page--${heroPage}`],
      )}
      style={{ backgroundImage: `url(${background})` }}>
      <Container>{children}</Container>
    </section>
  );
};
