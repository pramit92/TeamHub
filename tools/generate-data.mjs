// One-off generator for the static data set in public/data. Run: node generate-data.mjs <outDir>
import { writeFileSync, mkdirSync } from 'node:fs';
const out = process.argv[2];
mkdirSync(out, { recursive: true });
const write = (name, data) => writeFileSync(`${out}/${name}.json`, JSON.stringify(data, null, 2) + '\n');

const users = [
  ['u1', 'Pramit Das', 'admin', 'Engineering Lead', 'Engineering', '#6366f1', 'Kolkata, IN', '2022-03-14', ['Angular', 'TypeScript', 'Architecture']],
  ['u2', 'Ananya Sharma', 'manager', 'Product Manager', 'Product', '#ec4899', 'Bengaluru, IN', '2021-07-01', ['Roadmapping', 'Analytics', 'Agile']],
  ['u3', 'Rahul Verma', 'member', 'Frontend Engineer', 'Engineering', '#0ea5e9', 'Pune, IN', '2023-01-09', ['Angular', 'RxJS', 'CSS']],
  ['u4', 'Sofia Martinez', 'member', 'UX Designer', 'Design', '#f59e0b', 'Madrid, ES', '2022-10-17', ['Figma', 'Design Systems', 'Research']],
  ['u5', 'Kenji Tanaka', 'member', 'Backend Engineer', 'Engineering', '#10b981', 'Tokyo, JP', '2021-11-22', ['Node.js', 'PostgreSQL', 'APIs']],
  ['u6', 'Priya Nair', 'manager', 'QA Lead', 'Quality', '#8b5cf6', 'Chennai, IN', '2020-05-04', ['Playwright', 'Test Strategy', 'CI']],
  ['u7', "Liam O'Connor", 'member', 'DevOps Engineer', 'Engineering', '#14b8a6', 'Dublin, IE', '2023-06-12', ['Kubernetes', 'Terraform', 'AWS']],
  ['u8', 'Amara Okafor', 'member', 'Data Analyst', 'Analytics', '#ef4444', 'Lagos, NG', '2024-02-19', ['SQL', 'Python', 'Visualization']],
].map(([id, name, role, title, department, avatarColor, location, joinedAt, skills]) => ({
  id, name, email: `${name.split(' ')[0].toLowerCase()}@teamhub.io`, role, title, department, avatarColor, location, joinedAt, skills,
}));

const projects = [
  ['p1', 'WEB', 'Website Redesign', 'Rebuild the marketing website with the new brand language, improved performance and accessibility (WCAG 2.2 AA).', 'active', '#6366f1', 'u2', ['u1', 'u3', 'u4', 'u6'], ['frontend', 'design', 'seo'], '2026-10-01', '2027-01-31'],
  ['p2', 'MOB', 'Mobile App v2', 'Second major version of the customer mobile app with offline support, push notifications and a redesigned onboarding.', 'active', '#0ea5e9', 'u1', ['u3', 'u4', 'u5', 'u7'], ['mobile', 'pwa'], '2026-09-15', '2027-03-15'],
  ['p3', 'API', 'Public API Platform', 'Design and launch a versioned public REST API with developer portal, API keys and usage-based rate limiting.', 'planning', '#10b981', 'u1', ['u5', 'u7', 'u8'], ['backend', 'platform'], '2027-01-05', '2027-05-30'],
  ['p4', 'ANL', 'Analytics Dashboard', 'Self-service analytics for customers: configurable widgets, scheduled reports and CSV exports.', 'active', '#f59e0b', 'u2', ['u3', 'u5', 'u8'], ['data', 'frontend'], '2026-11-01', '2027-02-28'],
  ['p5', 'QA', 'Test Automation Suite', 'End-to-end and visual regression test suite running on every pull request.', 'on-hold', '#ef4444', 'u6', ['u3', 'u6', 'u7'], ['quality', 'ci'], '2026-08-01', '2027-01-15'],
  ['p6', 'OPS', 'Cloud Migration', 'Migrate legacy VM workloads to managed Kubernetes with infrastructure as code.', 'completed', '#8b5cf6', 'u7', ['u1', 'u5', 'u7'], ['infrastructure'], '2026-06-01', '2026-11-15'],
].map(([id, key, name, description, status, color, ownerId, memberIds, tags, startDate, dueDate]) => ({
  id, key, name, description, status, color, ownerId, memberIds, tags, startDate, dueDate, createdAt: `${startDate}T09:00:00.000Z`,
}));

// [projectId, title, status, priority, assignee, reporter, estimate, tags, due, created]
const taskRows = [
  ['p1', 'Define new design tokens', 'done', 'high', 'u4', 'u2', 5, ['design'], '2026-10-20', '2026-10-02'],
  ['p1', 'Build responsive navigation', 'done', 'medium', 'u3', 'u2', 3, ['frontend'], '2026-11-05', '2026-10-10'],
  ['p1', 'Homepage hero section', 'review', 'high', 'u3', 'u4', 5, ['frontend'], '2026-12-12', '2026-11-01'],
  ['p1', 'Accessibility audit', 'in-progress', 'critical', 'u6', 'u1', 8, ['a11y', 'quality'], '2026-12-08', '2026-11-12'],
  ['p1', 'Migrate blog to new CMS', 'todo', 'medium', 'u1', 'u2', 8, ['backend'], '2027-01-10', '2026-11-20'],
  ['p1', 'SEO meta & structured data', 'todo', 'low', 'u3', 'u2', 2, ['seo'], '2027-01-20', '2026-11-25'],
  ['p1', 'Image optimisation pipeline', 'in-progress', 'medium', 'u1', 'u1', 3, ['performance'], '2026-12-18', '2026-11-28'],
  ['p2', 'Offline sync engine', 'in-progress', 'critical', 'u5', 'u1', 13, ['backend', 'offline'], '2026-12-20', '2026-09-20'],
  ['p2', 'Push notification service', 'todo', 'high', 'u7', 'u1', 8, ['infrastructure'], '2027-01-15', '2026-10-01'],
  ['p2', 'Onboarding flow redesign', 'done', 'high', 'u4', 'u1', 5, ['design'], '2026-11-10', '2026-09-25'],
  ['p2', 'Implement onboarding screens', 'review', 'medium', 'u3', 'u4', 5, ['frontend'], '2026-12-15', '2026-11-11'],
  ['p2', 'Biometric login', 'todo', 'medium', 'u3', 'u1', 5, ['security'], '2027-02-01', '2026-11-18'],
  ['p2', 'Crash reporting integration', 'done', 'low', 'u7', 'u5', 2, ['monitoring'], '2026-10-30', '2026-10-05'],
  ['p2', 'App store assets', 'todo', 'low', 'u4', 'u1', 2, ['design'], '2027-03-01', '2026-12-01'],
  ['p3', 'API style guide', 'in-progress', 'high', 'u5', 'u1', 3, ['docs'], '2027-01-10', '2026-12-01'],
  ['p3', 'Rate limiting strategy', 'todo', 'high', 'u7', 'u1', 5, ['platform'], '2027-01-25', '2026-12-02'],
  ['p3', 'Developer portal wireframes', 'todo', 'medium', null, 'u1', 3, ['design'], '2027-02-05', '2026-12-03'],
  ['p3', 'Usage metrics schema', 'todo', 'medium', 'u8', 'u5', 3, ['data'], '2027-02-10', '2026-12-04'],
  ['p4', 'Widget framework', 'in-progress', 'high', 'u3', 'u2', 8, ['frontend'], '2026-12-22', '2026-11-03'],
  ['p4', 'Report scheduling backend', 'todo', 'medium', 'u5', 'u2', 8, ['backend'], '2027-01-18', '2026-11-05'],
  ['p4', 'KPI definitions workshop', 'done', 'medium', 'u8', 'u2', 2, ['data'], '2026-11-15', '2026-11-02'],
  ['p4', 'CSV export', 'review', 'low', 'u5', 'u8', 3, ['backend'], '2026-12-10', '2026-11-20'],
  ['p4', 'Data warehouse views', 'in-progress', 'critical', 'u8', 'u2', 5, ['data'], '2026-12-05', '2026-11-08'],
  ['p5', 'Choose E2E framework', 'done', 'medium', 'u6', 'u6', 2, ['quality'], '2026-08-20', '2026-08-02'],
  ['p5', 'Visual regression baseline', 'todo', 'medium', 'u3', 'u6', 5, ['quality'], '2027-01-10', '2026-09-01'],
  ['p5', 'Parallelise CI test runs', 'todo', 'high', 'u7', 'u6', 5, ['ci'], '2027-01-12', '2026-09-10'],
  ['p6', 'Terraform base modules', 'done', 'high', 'u7', 'u7', 8, ['infrastructure'], '2026-07-15', '2026-06-03'],
  ['p6', 'Migrate auth service', 'done', 'critical', 'u5', 'u7', 8, ['backend'], '2026-09-01', '2026-06-20'],
  ['p6', 'Cut-over runbook', 'done', 'medium', 'u1', 'u7', 3, ['docs'], '2026-10-25', '2026-09-15'],
  ['p6', 'Decommission legacy VMs', 'done', 'low', 'u7', 'u7', 2, ['infrastructure'], '2026-11-12', '2026-10-30'],
];
const counters = {};
const tasks = taskRows.map(([projectId, title, status, priority, assigneeId, reporterId, estimate, tags, dueDate, created], i) => {
  const key = projects.find((p) => p.id === projectId).key;
  counters[key] = (counters[key] ?? 0) + 1;
  return {
    id: `t${i + 1}`, key: `${key}-${counters[key]}`, projectId, title,
    description: `${title}. Acceptance criteria are tracked in the linked spec; coordinate with the reporter before moving to review.`,
    status, priority, assigneeId, reporterId, estimate, tags, dueDate,
    createdAt: `${created}T10:00:00.000Z`, updatedAt: `${created}T10:00:00.000Z`,
  };
});

const activities = [
  ['status_changed', 'u3', 'p1', 'moved WEB-3 to In review', '2026-12-10T16:20:00.000Z'],
  ['comment', 'u6', 'p1', 'commented on WEB-4 "Contrast issues logged in the audit sheet"', '2026-12-10T12:05:00.000Z'],
  ['task_created', 'u1', 'p3', 'created API-4 "Usage metrics schema"', '2026-12-04T09:40:00.000Z'],
  ['status_changed', 'u5', 'p4', 'moved ANL-4 to In review', '2026-12-09T14:10:00.000Z'],
  ['project_created', 'u1', 'p3', 'created project Public API Platform', '2026-12-01T08:00:00.000Z'],
  ['status_changed', 'u8', 'p4', 'moved ANL-3 to Done', '2026-11-15T17:45:00.000Z'],
  ['task_updated', 'u2', 'p1', 'updated WEB-5', '2026-12-08T11:30:00.000Z'],
  ['status_changed', 'u7', 'p6', 'moved OPS-4 to Done', '2026-11-12T15:00:00.000Z'],
  ['project_updated', 'u7', 'p6', 'updated project Cloud Migration', '2026-11-15T18:00:00.000Z'],
  ['comment', 'u4', 'p2', 'commented on MOB-5 "Updated illustrations are in Figma"', '2026-12-09T10:15:00.000Z'],
  ['status_changed', 'u3', 'p2', 'moved MOB-5 to In review', '2026-12-09T18:25:00.000Z'],
  ['task_created', 'u1', 'p2', 'created MOB-7 "App store assets"', '2026-12-01T13:00:00.000Z'],
].map(([type, userId, projectId, message, createdAt], i) => ({ id: `a${i + 1}`, type, userId, projectId, message, createdAt }));

write('users', users);
write('projects', projects);
write('tasks', tasks);
write('activities', activities);
console.log(`users=${users.length} projects=${projects.length} tasks=${tasks.length} activities=${activities.length}`);
