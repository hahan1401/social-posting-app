export interface ResponseData<T> {
  responseData?: {
    data: T;
    total?: number;
    [key: string]: unknown;
  };
  error?: {
    message?: string;
    statusCode?: number;
  };
}
