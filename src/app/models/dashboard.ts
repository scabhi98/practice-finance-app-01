import { Task } from './task';
import { User } from './user';

export interface DashboardStats {
  totalTasks: number;
  completed: number;
  inProgress: number;
  blocked: number;
}

export interface DashboardSummary {
  stats: DashboardStats;
  recentTasks: Task[];
  users: User[];
}