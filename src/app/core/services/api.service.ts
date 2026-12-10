import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config/app-config';

/**
 * Thin gateway over HttpClient. Every data access in the app goes through here,
 * so moving from the static JSON data set to a real REST backend only requires
 * changing `apiUrl` / `useStaticData` in the environment files.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(APP_CONFIG);

  get<T>(resource: string, context?: HttpContext): Observable<T> {
    return this.http.get<T>(this.url(resource), { context });
  }

  private url(resource: string): string {
    const base = this.config.apiUrl.replace(/\/$/, '');
    return this.config.useStaticData ? `${base}/${resource}.json` : `${base}/${resource}`;
  }
}
