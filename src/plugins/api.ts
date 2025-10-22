import { App } from 'vue';
import apiClient from '../services/api/apiClient';
import { showErrorNotification } from '../services/api/errorHandler';

// Define the API plugin
export default {
  install: (app: App) => {
    // Add API client to the global properties
    app.config.globalProperties.$api = {
      client: apiClient,
      showError: showErrorNotification,
    };

    // Add API client to the Vue instance
    app.provide('api', {
      client: apiClient,
      showError: showErrorNotification,
    });
  },
};

// Type declarations for TypeScript
declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $api: {
      client: typeof apiClient;
      showError: typeof showErrorNotification;
    };
  }
}