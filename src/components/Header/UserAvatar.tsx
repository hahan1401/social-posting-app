'use client';

import { logout } from '@/actions';
import { Session } from 'next-auth';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from '../ui/DropdownMenu';

export const UserAvatar = ({ session }: { session?: Session | null }) => {
  console.log('session', session);
  const t = useTranslations('common');
  return (
    <div
      id='avatar_container'
      className='h-full'
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          {/* <Button variant='outline'>Open</Button> */}
          <button className='relative aspect-square h-full'>
            <Image
              src={session?.user?.avatarUrl ?? ''}
              alt={session?.user?.name ?? ''}
              fill
              className='absolute rounded-2xl'
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuPortal
          forceMount
          // container={document.querySelector('#avatar_container')}
        >
          <DropdownMenuContent className='left-0 w-56'>
            <DropdownMenuItem>
              <button
                onClick={() => {
                  void logout();
                }}
              >
                {t('logout')}
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenuPortal>
      </DropdownMenu>
    </div>
  );
};
