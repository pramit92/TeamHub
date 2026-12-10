/** Base contract for every persisted entity. */
export interface Entity {
  id: string;
}

export type UserRole = 'admin' | 'manager' | 'member';

export interface User extends Entity {
  name: string;
  email: string;
  role: UserRole;
  title: string;
  department: string;
  avatarColor: string;
  location: string;
  joinedAt: string;
  skills: string[];
}

export type ProjectStatus = 'planning' | 'active' | 'on-hold' | 'completed';

export interface Project extends Entity {
  key: string;
  name: string;
  description: string;
  status: ProjectStatus;
  color: string;
  ownerId: string;
  memberIds: string[];
  tags: string[];
  startDate: string;
  dueDate: string;
  createdAt: string;
}

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task extends Entity {
  key: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string | null;
  reporterId: string;
  estimate: number;
  tags: string[];
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export type ActivityType =
  | 'project_created'
  | 'project_updated'
  | 'task_created'
  | 'task_updated'
  | 'status_changed'
  | 'comment';

export interface Activity extends Entity {
  type: ActivityType;
  userId: string;
  projectId: string | null;
  message: string;
  createdAt: string;
}
