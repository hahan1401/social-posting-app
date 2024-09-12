import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from '../ui/Table';
import { Trash } from '../ui/icons';

export const ConnectionsTable = () => {
  const data = [
    {
      id: '728ed52f',
      amount: 100,
      status: 'pending',
      email: 'm@example.com',
    },
  ];
  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'status',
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
      data={data}
    />
  );
};
