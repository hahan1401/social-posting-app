import { auth } from '@/auth';

export default async function Home() {
  const session = await auth();
  return <main className='flex h-full w-full min-w-0 flex-1 flex-col'>asd</main>;
}
