import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/routes').then(m => m.dashboardRoutes),
    }
];
