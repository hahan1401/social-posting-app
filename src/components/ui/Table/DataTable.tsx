'use client';

import { ColumnDef, flexRender, getCoreRowModel, getPaginationRowModel, useReactTable } from '@tanstack/react-table';

import { useState } from 'react';
import { Button } from '../Button';
import LoadingIndicator from '../LoadingIndicator/LoadingIndicator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './Table';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  isLoading?: boolean;
  total?: number;
}

export function DataTable<TData, TValue>({ columns, data, isLoading, total }: DataTableProps<TData, TValue>) {
  const [pagination, setPagination] = useState({
    pageIndex: 1, //initial page index
    pageSize: 20, //default page size
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    onPaginationChange: setPagination, //update the pagination state when internal APIs mutate the pagination state
    state: {
      //...
      pagination,
    },
  });

  return (
    <div className='flex min-h-0 flex-col'>
      <div className='relative flex min-h-0 flex-col rounded-md border'>
        <Table isLoading={isLoading}>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {isLoading ? <LoadingIndicator /> : <></>}
      </div>
      <div className='flex items-center justify-end space-x-2 pt-4'>
        <Button
          size='sm'
          onClick={() => {
            const url = new URL(window.location.toString());
            url.searchParams.set('pageIndex', (pagination.pageIndex - 1).toString());
            window.history.pushState({}, '', url);
            setPagination((prev) => ({ ...prev, pageIndex: prev.pageIndex - 1 }));
          }}
          disabled={pagination.pageIndex === 1}
        >
          Previous
        </Button>
        <Button
          size='sm'
          onClick={() => {
            const url = new URL(window.location.toString());
            url.searchParams.set('pageIndex', (pagination.pageIndex + 1).toString());
            window.history.pushState({}, '', url);
            setPagination((prev) => ({ ...prev, pageIndex: prev.pageIndex + 1 }));
          }}
          disabled={pagination.pageIndex * 30 > (total ?? 0)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
