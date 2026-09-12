import { memo } from 'react';
import { ToastProps } from './Toast.props';
import styles from './Toast.module.scss';

export const Toast = memo(({ message, type = 'info' }: ToastProps) => {
  return (
    <div className={`${styles.toast} ${styles[type]}`} role="status">
      <span>{message}</span>
    </div>
  );
});

Toast.displayName = 'Toast';
