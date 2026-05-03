'use client';
import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { UserModalProps } from './UserModal.props';
import styles from './UserModal.module.scss';

export const UserModal = ({ user, isOpen, onClose }: UserModalProps) => {
  const t = useTranslations('users');

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen || !user) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        
        <div className={styles.header}>
          <h2>{user.firstName} {user.lastName}</h2>
          <p className={styles.username}>@{user.username}</p>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <h3>{t('personalInfo')}</h3>
            <div className={styles.grid}>
              <div><strong>{t('email')}:</strong> {user.email}</div>
              <div><strong>{t('phone')}:</strong> {user.phone}</div>
              <div><strong>{t('age')}:</strong> {user.age}</div>
              <div><strong>{t('birthDate')}:</strong> {new Date(user.birthDate).toLocaleDateString()}</div>
              <div><strong>{t('bloodGroup')}:</strong> {user.bloodGroup || '—'}</div>
              <div><strong>{t('height')}:</strong> {user.height ? `${user.height} cm` : '—'}</div>
              <div><strong>{t('weight')}:</strong> {user.weight ? `${user.weight} kg` : '—'}</div>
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