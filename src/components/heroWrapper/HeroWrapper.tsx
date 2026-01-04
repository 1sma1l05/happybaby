import styles from './HeroWrapper.module.scss';
import { ReactNode } from 'react';
import { Container } from '@/shared/ui';
import classNames from 'classnames';

interface HeroProps {
  background: string;
  type: 'primary' | 'secondary';
  children: ReactNode;
}

export const HeroWrapper = ({ background, type, children }: HeroProps) => {
  return (
    <section className={classNames(styles['hero'], styles[`hero--${type}`])} style={{ backgroundImage: `url(${background})` }}>
      <Container>
        {children}
      </Container>
    </section>
  );
};
