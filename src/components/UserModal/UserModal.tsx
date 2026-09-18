'use client';
import { useEffect, useRef, useId } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { UserModalProps } from './UserModal.props';
import styles from './UserModal.module.scss';

const FOCUSABLE_SELECTOR =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export const UserModal = ({ user, isOpen, onClose }: UserModalProps) => {
  const t = useTranslations('users');
  const locale = useLocale();
  const modalRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const modal = modalRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    modal?.focus();
    document.body.style.overflow = 'hidden';

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !modal) return;

      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => !el.hasAttribute('disabled'));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    modal?.addEventListener('keydown', handleTab);

    return () => {
      document.body.style.overflow = '';
      previouslyFocused?.focus();
      modal?.removeEventListener('keydown', handleTab);
    };
  }, [isOpen]);

  if (!isOpen || !user) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label={t('closeModal')}
        >
          ×
        </button>

        <div className={styles.header}>
          <Image
            src={user.image}
            alt=""
            className={styles.avatar}
            width={100}
            height={100}
          />
          <h2 id={titleId}>{user.firstName} {user.lastName}</h2>
          <p className={styles.username}>@{user.username}</p>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <h3>{t('personalInfo')}</h3>
            <div className={styles.grid}>
              <div><strong>{t('email')}:</strong> {user.email}</div>
              <div><strong>{t('phone')}:</strong> {user.phone}</div>
              <div><strong>{t('age')}:</strong> {user.age}</div>
              <div><strong>{t('birthDate')}:</strong> {new Date(user.birthDate).toLocaleDateString(locale)}</div>
              <div><strong>{t('bloodGroup')}:</strong> {user.bloodGroup || '—'}</div>
              <div><strong>{t('height')}:</strong> {user.height ? t('heightValue', { value: user.height }) : '—'}</div>
              <div><strong>{t('weight')}:</strong> {user.weight ? t('weightValue', { value: user.weight }) : '—'}</div>
            </div>
          </div>

          {user.address && (
            <div className={styles.section}>
              <h3>{t('address')}</h3>
              <div className={styles.grid}>
                <div><strong>{t('street')}:</strong> {user.address.address}</div>
                <div><strong>{t('city')}:</strong> {user.address.city}</div>
                <div><strong>{t('state')}:</strong> {user.address.state}</div>
                <div><strong>{t('postalCode')}:</strong> {user.address.postalCode}</div>
                <div><strong>{t('country')}:</strong> {user.address.country}</div>
              </div>
            </div>
          )}

          {user.company && (
            <div className={styles.section}>
              <h3>{t('company')}</h3>
              <div className={styles.grid}>
                <div><strong>{t('companyName')}:</strong> {user.company.name}</div>
                <div><strong>{t('title')}:</strong> {user.company.title}</div>
                <div><strong>{t('department')}:</strong> {user.company.department}</div>
              </div>
            </div>
          )}

          {user.university && (
            <div className={styles.section}>
              <h3>{t('university')}</h3>
              <div>{user.university}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
