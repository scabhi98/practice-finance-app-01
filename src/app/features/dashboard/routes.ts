import { Routes } from "@angular/router";
import { DashboardLandingScreen } from "./dashboard-landing-screen/dashboard-landing-screen";

export const dashboardRoutes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        component: DashboardLandingScreen,
    }
]