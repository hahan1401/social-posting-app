import { auth } from '@/auth';

export default async function Home() {
  const session = await auth();
  console.log('sessawait authon', session);
  return <main></main>;
}
