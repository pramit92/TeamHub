import { ProjectStatus, TaskPriority, TaskStatus, UserRole } from './domain.models';

/** Single source of truth for enum-like option lists used across the UI. */
export const TASK_STATUSES: readonly TaskStatus[] = ['todo', 'in-progress', 'review', 'done'];
export const TASK_PRIORITIES: readonly TaskPriority[] = ['low', 'medium', 'high', 'critical'];
export const PROJECT_STATUSES: readonly ProjectStatus[] = ['planning', 'active', 'on-hold', 'completed'];
export const USER_ROLES: readonly UserRole[] = ['admin', 'manager', 'member'];

export const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export const PROJECT_COLORS = [
  '#6366f1',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
] as const;
