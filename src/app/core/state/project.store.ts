import { Injectable, computed, inject } from '@angular/core';
import { PROJECT_STATUSES, Project, ProjectStatus } from '../models';
import { generateId } from '../utils/helpers';
import { ActivityStore } from './activity.store';
import { EntityStore } from './entity.store';

export type ProjectDraft = Omit<Project, 'id' | 'createdAt'>;

@Injectable({ providedIn: 'root' })
export class ProjectStore extends EntityStore<Project> {
  protected readonly resource = 'projects';
  private readonly activity = inject(ActivityStore);

  readonly active = computed(() => this.entities().filter((p) => p.status === 'active'));

  readonly countByStatus = computed(() => {
    const counts = Object.fromEntries(PROJECT_STATUSES.map((s) => [s, 0])) as Record<ProjectStatus, number>;
    for (const p of this.entities()) counts[p.status]++;
    return counts;
  });

  readonly keys = computed(() => this.entities().map((p) => p.key));

  create(draft: ProjectDraft): Project {
    const project = this.add({ ...draft, id: generateId('prj'), createdAt: new Date().toISOString() });
    this.activity.log('project_created', `created project ${project.name}`, project.id);
    return project;
  }

  save(id: string, changes: Partial<ProjectDraft>): Project | undefined {
    const project = this.update(id, changes);
    if (project) this.activity.log('project_updated', `updated project ${project.name}`, id);
    return project;
  }

  projectsForUser(userId: string): Project[] {
    return this.entities().filter((p) => p.ownerId === userId || p.memberIds.includes(userId));
  }
}
