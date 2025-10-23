import styles from './Container.module.scss';
import classNames from 'classnames';
import { FC } from 'react';
import { ContainerProps } from 'shared/ui/container/types/types';

export const Container: FC<ContainerProps> = ({ children, className }) => {
  return (
    <div
      className={classNames(styles.container, className && styles.className)}
    >
      {children}
    </div>
  );
};
