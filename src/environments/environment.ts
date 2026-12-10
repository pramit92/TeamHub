import { AppConfig } from '../app/core/config/app-config';

/** Production configuration. */
export const environment: AppConfig = {
  production: true,
  appName: 'TeamHub',
  version: '1.0.0',
  /**
   * Base URL of the data source. While the project is frontend-only this
   * points at the static JSON data set served from `public/data`.
   * Switch to e.g. `https://api.teamhub.io/v1` once a backend exists.
   */
  apiUrl: '/data',
  useStaticData: true,
  mockLatencyMs: 0,
};
