import ASide from '@/components/ASide';
import Header from '@/components/Header';

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className='h-full'>
      <Header />
      <div className='flex h-full pt-16'>
        <ASide />
        <div className='flex min-h-0 w-full flex-col p-4'>{children}</div>
      </div>
    </div>
  );
};

export default layout;
