import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { OverviewMainComponent } from './components/dashboard/overview-main/overview-main.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard/overview', pathMatch: 'full' },
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
            { path: 'overview', component: OverviewMainComponent }
        ]
    }
];
