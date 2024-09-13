import { useQuery } from '@tanstack/react-query';
import { getTestData } from '../auth';

export const useGetTestData = (query: string) =>
  useQuery({
    queryKey: [query],
    queryFn: () => getTestData(query),
    placeholderData: (prev) => prev,
  });
