import { inject, Service } from '@angular/core';
import { TaskService } from './task';
import { forkJoin, map, Observable } from 'rxjs';
import { DashboardStats, DashboardSummary } from '../../models/dashboard';
import { UserService } from './user';

@Service()
export class DashboardService {
    private taskService = inject(TaskService);
    private userService = inject(UserService);

    loadDashboardData(): Observable<DashboardSummary> {
        return forkJoin({
            tasks: this.taskService.getAll(),
            users: this.userService.getAll(),
        }).pipe(
            map(({tasks, users}) => {
                return {
                    recentTasks: tasks.sort((t2,t1) => new Date(t1.createdAt).valueOf() - (new Date(t2.createdAt)).valueOf())
                        .slice(0, 5),
                    users: users,
                    stats: {
                        totalTasks: tasks.length,
                        completed: 0,
                        inProgress: 0,
                        blocked: 0,
                    }
                }
            })
        );
    }
}
