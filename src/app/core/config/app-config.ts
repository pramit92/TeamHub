import { InjectionToken } from '@angular/core';
import { environment } from '@env/environment';

/** Strongly-typed runtime configuration for the application. */
export interface AppConfig {
  production: boolean;
  appName: string;
  version: string;
  apiUrl: string;
  /** When true, resources are fetched as `<apiUrl>/<resource>.json`. */
  useStaticData: boolean;
  /** Artificial latency (ms) added to every HTTP call. 0 disables it. */
  mockLatencyMs: number;
}

/**
 * DI token for the app configuration. Defaults to the build-time environment,
 * but can be overridden in tests or per-feature via `{ provide: APP_CONFIG, useValue }`.
 */
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG', {
  providedIn: 'root',
  factory: () => environment,
});
