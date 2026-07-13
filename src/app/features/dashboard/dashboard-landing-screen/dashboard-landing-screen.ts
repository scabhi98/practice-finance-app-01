import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { DashboardService } from '../../../core/services/dashboard';
import { DashboardStats } from '../../../models/dashboard';
import { Subscription } from 'rxjs';
import { Task } from '../../../models/task';

@Component({
  selector: 'app-dashboard-landing-screen',
  imports: [],
  providers: [DashboardService ],
  templateUrl: './dashboard-landing-screen.html',
  styleUrl: './dashboard-landing-screen.css',
})
export class DashboardLandingScreen implements OnInit, OnDestroy {
  dashboardService = inject(DashboardService)

  stats = signal<{title: string; value: number}[]>([]);

  statsMeta: { title: string, key: keyof DashboardStats }[] = [
    { title: 'Total Tasks', key: 'totalTasks' },
    { title: 'Completed', key: 'completed' },
    { title: 'In Progress', key: 'inProgress' },
    // { title: 'Blocked', key: 'blocked' }
  ];

  tasks = signal<Task[]>([])

  quickActions = [
    'Create Task',
    'Generate Report',
    'Manage Users',
    'Project Settings'
  ];

  loadDataSubscription!: Subscription;

  ngOnInit(): void {
    console.log('initialising dashboard')
    this.loadDataSubscription = this.dashboardService.loadDashboardData().subscribe(data => {
      this.stats.set(this.statsMeta.map(meta => ({title: meta.title, value: data.stats[meta.key]})));
      this.tasks.set(data.recentTasks);
    })
  }

  ngOnDestroy(): void {
    this.loadDataSubscription.unsubscribe();
  }

}