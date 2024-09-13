'use client';

import { Button, SplashContent } from 'hahan-ui-lib';

const page = () => {
  return (
    <div className='flex h-full flex-col items-center justify-center'>
      <p className='mb-5 bg-primary text-secondary'>
        Management and publish content to your social fanpages simultaneously
      </p>

      <SplashContent>
        <p className='mb-5 bg-secondary text-secondary-foreground'>
          Management and publish content to your social fanpages simultaneously
        </p>
      </SplashContent>
      <Button
        variant={'default'}
        // backgroundColor='#fff'
        // style={{ '--color-primary': '255 255 255' }}
        // size='small'
        // primary
      >
        asdasd
      </Button>
      {/* <Button
        onClick={() => {
          signInWithGoogle();
        }}
      >
        Signin with Google
      </Button> */}
    </div>
  );
};

export default page;
