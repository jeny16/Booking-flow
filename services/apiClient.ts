import axios, { AxiosError } from 'axios';
import { ErrorKind } from '@/lib/types';

export interface StructuredError {
  status: number;
  message: string;
  kind: ErrorKind;
}

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Response interceptor to format errors into unified shapes
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ error?: string; message?: string }>) => {
    let status = 500;
    let message = 'An unexpected network error occurred';
    let kind = ErrorKind.Retryable;

    if (error.response) {
      status = error.response.status;
      message = error.response.data?.message || error.response.data?.error || `Request failed with status code ${status}`;
      
      // Classify error kinds
      if (status === 409 || status === 429 || status === 500) {
        kind = ErrorKind.Retryable;
      } else {
        kind = ErrorKind.Terminal;
      }
    } else if (error.request) {
      message = 'Network failure. Please check your internet connection.';
      kind = ErrorKind.Retryable;
    } else {
      message = error.message;
      kind = ErrorKind.Terminal;
    }

    const structuredError: StructuredError = {
      status,
      message,
      kind,
    };

    return Promise.reject(structuredError);
  }
);

export default apiClient;
