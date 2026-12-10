import { AppConfig } from '../app/core/config/app-config';

/** Development configuration (swapped in via `fileReplacements`). */
export const environment: AppConfig = {
  production: false,
  appName: 'TeamHub (dev)',
  version: '1.0.0-dev',
  apiUrl: '/data',
  useStaticData: true,
  /** Simulated network latency so loading states are visible in development. */
  mockLatencyMs: 350,
};
