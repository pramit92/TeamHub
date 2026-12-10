import { Component } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { APP_CONFIG } from '@core/config/app-config';
import { User } from '@core/models';
import { AuthService, DEMO_PASSWORD } from './auth.service';

@Component({ template: '' })
class DummyLogin {}

const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Pramit Das',
    email: 'pramit@teamhub.io',
    role: 'admin',
    title: 'Engineering Lead',
    department: 'Engineering',
    avatarColor: '#6366f1',
    location: 'Kolkata, IN',
    joinedAt: '2022-03-14',
    skills: ['Angular'],
  },
];

describe('AuthService', () => {
  let auth: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'login', component: DummyLogin }]),
        {
          provide: APP_CONFIG,
          useValue: {
            production: false,
            appName: 'TeamHub',
            version: '1.0.0',
            apiUrl: '/data',
            useStaticData: true,
            mockLatencyMs: 0,
          },
        },
      ],
    });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('authenticates a valid user and checks roles', () => {
    let loggedIn: User | undefined;
    auth.login({ email: 'pramit@teamhub.io', password: DEMO_PASSWORD }).subscribe((u) => {
      loggedIn = u;
    });
    http.expectOne('/data/users.json').flush(MOCK_USERS);

    expect(loggedIn?.id).toBe('u1');
    expect(auth.isAuthenticated()).toBe(true);
    expect(auth.hasRole('admin')).toBe(true);
    expect(auth.hasRole('member')).toBe(false);

    auth.logout();
    expect(auth.isAuthenticated()).toBe(false);
    expect(auth.currentUser()).toBeNull();
  });

  it('rejects invalid credentials', () => {
    let errorMessage = '';
    auth.login({ email: 'pramit@teamhub.io', password: 'wrong' }).subscribe({
      error: (err: Error) => {
        errorMessage = err.message;
      },
    });
    http.expectOne('/data/users.json').flush(MOCK_USERS);

    expect(errorMessage).toContain('Invalid email or password');
    expect(auth.isAuthenticated()).toBe(false);
  });
});
