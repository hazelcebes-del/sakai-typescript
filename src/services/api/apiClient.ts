import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { ApiResponse, ApiError } from './types';

/**
 * Base API client for handling HTTP requests
 */
export class ApiClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseUrl: string = import.meta.env.VITE_API_BASE_URL || '/api') {
    this.baseURL = baseUrl;
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      timeout: 30000, // 30 seconds
    });

    this.setupInterceptors();
  }

  /**
   * Set up request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config: any) => {
        // Skip adding token for authentication endpoints
        const authEndpoints = ['/auth', '/auth/session', '/auth/refresh', '/auth/logout'];
        const isAuthEndpoint = authEndpoints.some(endpoint => config.url?.includes(endpoint));
        
        if (!isAuthEndpoint) {
          // Get token from sessionStorage or other storage
          const token = sessionStorage.getItem('auth_token');
          if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error : AxiosError) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError) => this.handleApiError(error)
    );
  }

  /**
   * Handle API errors
   */
  private handleApiError(error: AxiosError): Promise<never> {
    const apiError: ApiError = {
      status: error.response?.status || 500,
      message: 'An unexpected error occurred',
    };

    if (error.response) {
      const data = error.response.data as any;
      apiError.message = data.message || error.message || 'An error occurred';
      apiError.errors = data.errors;

      // Handle specific status codes
      if (error.response.status === 401) {
        // Unauthorized - redirect to login or refresh token
        sessionStorage.removeItem('auth_token');
        // Optionally redirect to login
        //window.location.href = '/401';
      }
    } else if (error.request) {
      // Request was made but no response received
      apiError.message = 'No response received from server';
    }

    console.error('API Error:', apiError);
    return Promise.reject(apiError);
  }

  /**
   * Make a GET request
   */
  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.get<ApiResponse<T>>(url, config);
      return this.processResponse<T>(response);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Make a POST request
   */
  public async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.post<ApiResponse<T>>(url, data, config);
      return this.processResponse<T>(response);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Make a PUT request
   */
  public async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.put<ApiResponse<T>>(url, data, config);
      return this.processResponse<T>(response);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Make a PATCH request
   */
  public async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.patch<ApiResponse<T>>(url, data, config);
      return this.processResponse<T>(response);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Make a DELETE request
   */
  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.delete<ApiResponse<T>>(url, config);
      return this.processResponse<T>(response);
    } catch (error) {
      throw error;
    }
  }

  public async download<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<Blob>> {
    try {
      const response = await this.client.get<Blob>(url, { ...config, responseType: 'blob' });
      return this.processResponse<Blob>(response);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Process API response
   */
  private processResponse<T>(response: AxiosResponse<any>): ApiResponse<T> {
    // If the API returns a standard format, use it
    if (response.data && typeof response.data === 'object' && 'data' in response.data) {
      return response.data as ApiResponse<T>;
    }

    // Otherwise, create a standard response
    return {
      data: response.data as T,
      status: response.status,
      message: 'Success',
      success: true,
      headers : response.headers
    };
  }

  /**
   * Set authorization token
   */
  public setAuthToken(token: string): void {
    sessionStorage.setItem('auth_token', token);
  }

  /**
   * Clear authorization token
   */
  public clearAuthToken(): void {
    sessionStorage.removeItem('auth_token');
  }
}

// Create a default instance
const apiClient = new ApiClient();
export default apiClient;