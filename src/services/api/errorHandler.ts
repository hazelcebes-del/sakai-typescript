import { ApiError } from './types';

/**
 * Format error message for display
 */
export function formatErrorMessage(error: ApiError): string {
  if (error.errors && Object.keys(error.errors).length > 0) {
    // Format validation errors
    const messages = Object.entries(error.errors)
      .map(([field, errors]) => {
        const fieldName = field.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
        return `${fieldName}: ${errors.join(', ')}`;
      })
      .join('\n');
    
    return messages;
  }
  
  return error.message || 'An unexpected error occurred';
}

/**
 * Handle API error and return user-friendly message
 */
export function handleApiError(error: any): string {
  console.error('API Error:', error);
  
  if (error && typeof error === 'object' && 'status' in error) {
    const apiError = error as ApiError;
    return formatErrorMessage(apiError);
  }
  
  return error?.message || 'An unexpected error occurred. Please try again later.';
}

/**
 * Show error notification
 * This function can be customized to use your preferred notification system
 */
export function showErrorNotification(error: any): void {
  const message = handleApiError(error);
  
  // This is a placeholder - replace with your actual notification system
  // For example, using a toast library or DevExtreme notifications
  console.error('Error Notification:', message);
  
}