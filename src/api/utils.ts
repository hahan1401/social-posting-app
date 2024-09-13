import { ResponseData } from './types';

export const parseResponseBody = <T>(resp: Response): Promise<ResponseData<T>> => {
  try {
    if (!resp.ok && resp.status !== 400) {
      throw new Error('Failed to fetch data');
    }
    return resp.json();
  } catch (error) {
    console.error(error);
    return Promise.resolve({ error: { error } } as ResponseData<T>);
  }
};
