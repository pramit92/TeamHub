import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@core/config/app-config';
import { Task } from '@core/models';
import { TaskStore } from './task.store';

const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    key: 'WEB-1',
    projectId: 'p1',
    title: 'Design tokens',
    description: 'Define tokens',
    status: 'done',
    priority: 'low',
    assigneeId: 'u1',
    reporterId: 'u2',
    estimate: 3,
    tags: ['design'],
    dueDate: '2026-12-20',
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 't2',
    key: 'WEB-2',
    projectId: 'p1',
    title: 'Accessibility audit',
    description: 'Audit WCAG',
    status: 'in-progress',
    priority: 'critical',
    assigneeId: 'u1',
    reporterId: 'u2',
    estimate: 5,
    tags: ['a11y'],
    dueDate: '2020-01-01',
    createdAt: '2026-12-02T00:00:00Z',
    updatedAt: '2026-12-02T00:00:00Z',
  },
];

describe('TaskStore', () => {
  let store: TaskStore;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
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
    store = TestBed.inject(TaskStore);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads tasks, computes progress, creates sequential keys, and moves statuses', () => {
    store.load().subscribe();
    http.expectOne('/data/tasks.json').flush(MOCK_TASKS);

    expect(store.count()).toBe(2);
    expect(store.open().length).toBe(1);
    expect(store.overdue().length).toBe(1);
    expect(store.progressFor('p1')).toEqual({ total: 2, done: 1, percent: 50 });

    const created = store.create(
      {
        projectId: 'p1',
        title: 'Ship release',
        description: '',
        status: 'todo',
        priority: 'high',
        assigneeId: null,
        reporterId: 'u1',
        estimate: 2,
        tags: [],
        dueDate: null,
      },
      'WEB',
    );
    expect(created.key).toBe('WEB-3');
    expect(store.count()).toBe(3);

    store.move(created.id, 'done');
    expect(store.byId(created.id)?.status).toBe('done');
    expect(store.progressFor('p1')).toEqual({ total: 3, done: 2, percent: 67 });
  });

  it('sorts tasks by descending priority', () => {
    const sorted = [...MOCK_TASKS].sort(TaskStore.sortByPriority);
    expect(sorted[0].priority).toBe('critical');
    expect(sorted[1].priority).toBe('low');
  });
});
