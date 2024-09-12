'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './style.module.scss';

const ASide = async () => {
  const t = useTranslations('common');

  const currentUrl = usePathname().split('/').at(-1);

  return (
    <aside className='h-full bg-secondary'>
      <div className={`${currentUrl === '' ? styles['actived-link'] : ''}`}>
        <Link
          href={'/'}
          className='block text-nowrap bg-secondary px-6 py-2 text-lg font-semibold'
        >
          {t('publishPosts')}
        </Link>
      </div>
      <div className={`${currentUrl === 'connections' ? styles['actived-link'] : ''}`}>
        <Link
          href={'/connections'}
          className='block text-nowrap bg-secondary px-6 py-2 text-lg font-semibold'
        >
          {t('connections')}
        </Link>
      </div>
    </aside>
  );
};

export default ASide;
