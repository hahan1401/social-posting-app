import { auth } from '@/auth';
import { getSession } from 'next-auth/react';

const fetcher = async (input: RequestInfo | URL, init?: RequestInit) => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const inputWithBaseUrl = typeof input == 'string' ? apiUrl + input : input;

  const session = await (typeof window === 'undefined' ? auth() : getSession());

  const _init: RequestInit = {
    ...init,
    headers: {
      accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session?.user?.accessToken}`,
      ...init?.headers,
    },
  };

  return fetch(inputWithBaseUrl, _init);
};

export default fetcher;
