import axios, { AxiosError } from 'axios';
import { ErrorKind } from '@/lib/types';
import { StructuredError } from '@/services/apiClient';

const apiServer = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor to attach x-api-key server-side
apiServer.interceptors.request.use(
  (config) => {
    const apiKey = process.env.TICKETE_API_KEY;
    if (apiKey) {
      config.headers['x-api-key'] = apiKey;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to map errors consistently
apiServer.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ error?: string; message?: string }>) => {
    let status = 500;
    let message = 'Backend server communication failed';
    let kind = ErrorKind.Retryable;

    if (error.response) {
      status = error.response.status;
      message = error.response.data?.message || error.response.data?.error || `API error status code ${status}`;
      
      if (status === 409 || status === 429 || status === 500) {
        kind = ErrorKind.Retryable;
      } else {
        kind = ErrorKind.Terminal;
      }
    } else if (error.request) {
      message = 'Failed to connect to backend API server. Network timeout.';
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

export default apiServer;
