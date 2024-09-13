import { User } from 'next-auth';
import { ENDPOINTS } from '..';
import fetcher from '../fetchet';
import { parseResponseBody } from '../utils';

export const handleLoginSuccess = (userInfo: User) =>
  fetcher(ENDPOINTS.AUTH.LOGIN, { method: 'POST', body: JSON.stringify(userInfo) }).then(parseResponseBody<User>);

export const refreshToken = (refreshToken: string) =>
  fetch(`${process.env.NEXT_PUBLIC_API_URL}${ENDPOINTS.AUTH.REFRESH_TOKEN}`, {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
    headers: {
      'Content-Type': 'application/json',
    },
  }).then(parseResponseBody<User>);

export const getTestData = (query: string) => fetcher(`${ENDPOINTS.TEST_API}${query}`).then(parseResponseBody<User[]>);
