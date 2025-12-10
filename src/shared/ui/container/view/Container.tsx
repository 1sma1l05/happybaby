import styles from './Container.module.scss';
import classNames from 'classnames';
import { FC } from 'react';
import { ContainerProps } from 'shared/ui/container/types/types';

export const Container: FC<ContainerProps> = ({ children, className, classNameWrapper }) => {
  return <div className={classNames(styles.container__wrapper, classNameWrapper)}>
    <div className={classNames(styles.container, className)}>{children}</div>
  </div>;
};
