export interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Todo' | 'In Progress' | 'Completed' | 'Blocked';
  assigneeId: number;
  reporterId: number;
  storyPoints: number;
  estimatedHours: number;
  loggedHours: number;
  createdAt: string;
  updatedAt: string;
  dueDate: string;
  tags: string[];
  attachments: string[];
  comments: unknown[];
  checklist: unknown[];
}