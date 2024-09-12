import { auth } from '@/auth';
import { UserAvatar } from './UserAvatar';

const Header = async () => {
  const session = await auth();
  return (
    <header className='fixed flex h-16 w-full items-center justify-between bg-secondary px-10 py-2'>
      <p className='text-2xl font-bold'>Hahan</p>
      <UserAvatar session={session} />
    </header>
  );
};

export default Header;
