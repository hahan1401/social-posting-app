'use client';

import { signInWithGoogle } from '@/actions';
import { Button } from '@/components/ui/Button';

const page = () => {
  return (
    <div className='flex h-full flex-col items-center justify-center'>
      <p className='mb-5'>Management and publish content to your social fanpages simultaneously</p>
      <Button
        onClick={() => {
          signInWithGoogle();
        }}
      >
        Signin with Google
      </Button>
    </div>
  );
};

export default page;
