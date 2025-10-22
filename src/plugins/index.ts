import apiPlugin from './api';

export { apiPlugin };

export default {
  install: (app : any) => {
    app.use(apiPlugin);
    // Add other plugins here as needed
  },
};