import { getTestData } from '@/api/auth';
import { AddNewButton, ConnectionsTable } from '@/components/ConnectionsPage';
import { toQueryString } from '@/lib/utils';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

const ConnectionsPage = async ({ searchParams }: { searchParams: { pageIndex: string } }) => {
  const queryClient = new QueryClient();
  const queryString = toQueryString(searchParams);

  await queryClient.prefetchQuery({
    queryKey: [queryString],
    queryFn: () => getTestData(queryString),
  });

  return (
    <>
      <div className='mb-4 text-right'>
        <AddNewButton />
      </div>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ConnectionsTable />
      </HydrationBoundary>
    </>
  );
};

export default ConnectionsPage;
