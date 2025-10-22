import apiClient from './apiClient';
import { ApiResponse, PaginatedResponse } from './types';

/**
 * Generic API service factory to create services for different endpoints
 */
export function createApiService<T>(endpoint: string) {
  return {
    /**
     * Get all items with optional pagination
     */
    getAll: async (params?: Record<string, any>): Promise<ApiResponse<PaginatedResponse<T>>> => {
      return apiClient.get<PaginatedResponse<T>>(endpoint, { params });
    },

    /**
     * Get a single item by ID
     */
    getById: async (id: string | number): Promise<ApiResponse<T>> => {
      return apiClient.get<T>(`${endpoint}/${id}`);
    },

    /**
     * Create a new item
     */
    create: async (data: Partial<T>): Promise<ApiResponse<T>> => {
      return apiClient.post<T>(endpoint, data);
    },

    /**
     * Update an existing item
     */
    update: async (id: string | number, data: Partial<T>): Promise<ApiResponse<T>> => {
      return apiClient.put<T>(`${endpoint}/${id}`, data);
    },

    /**
     * Partially update an existing item
     */
    patch: async (id: string | number, data: Partial<T>): Promise<ApiResponse<T>> => {
      return apiClient.patch<T>(`${endpoint}/${id}`, data);
    },

    /**
     * Delete an item
     */
    delete: async (id: string | number): Promise<ApiResponse<void>> => {
      return apiClient.delete<void>(`${endpoint}/${id}`);
    },

    /**
     * Custom GET request to a specific path
     */
    customGet: async <R>(path: string, params?: Record<string, any>): Promise<ApiResponse<R>> => {
      return apiClient.get<R>(`${endpoint}/${path}`, { params });
    },

    /**
     * Custom POST request to a specific path
     */
    customPost: async <R>(path: string, data?: any): Promise<ApiResponse<R>> => {
      return apiClient.post<R>(`${endpoint}/${path}`, data);
    },

    /**
     * Download a file from a specific path
     */
    downloadFile: async (path: string, params?: Record<string, any>): Promise<ApiResponse<Blob>> => {
      return apiClient.download<Blob>(`${endpoint}/${path}`, { params });
    }

  };
}