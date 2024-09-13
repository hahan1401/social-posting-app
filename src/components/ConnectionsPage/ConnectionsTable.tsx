'use client';

import { useGetTestData } from '@/api/queries';
import { toQueryString } from '@/lib/utils';
import { ColumnDef } from '@tanstack/react-table';
import { useSearchParams } from 'next/navigation';
import { DataTable } from '../ui/Table';
import { Trash } from '../ui/icons';

export const ConnectionsTable = () => {
  const searchParams = useSearchParams();

  const { data, isFetching } = useGetTestData(toQueryString(searchParams));

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'index',
      header: 'Status',
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        return <Trash className='text-white' />;
      },
    },
  ];
  return (
    <DataTable
      columns={columns}
      data={data?.responseData?.data ?? []}
      isLoading={isFetching}
      total={data?.responseData?.total ?? 0}
    />
  );
};
