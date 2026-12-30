export interface API_RESPONSE<T = any> {
  error: string[];
  result: boolean;
  data: T;
  message: string;
}
