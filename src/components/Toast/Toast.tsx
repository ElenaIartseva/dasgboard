import { memo, useEffect, useState } from 'react';
import { ToastProps } from './Toast.props';
import styles from './Toast.module.scss';

export const Toast = memo(({ message, type = 'info', duration = 3000 }: ToastProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null;

  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span>{message}</span>
    </div>
  );
});

Toast.displayName = 'Toast';
