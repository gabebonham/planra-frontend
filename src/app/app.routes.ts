import { Routes } from '@angular/router';
import { RegisterComponent } from './auth/register/register.component';
import { AuthComponent } from './auth/auth.component';
import { LoginComponent } from './auth/login/login.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { guestGuard } from './guards/guest.guard';
import { authGuard } from './guards/auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectsComponent } from './dashboard/projects/projects.component';
import { HomeComponent } from './dashboard/home/home.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard/home', pathMatch: 'full' },
    {
        path: '',
        component: AuthComponent,
        children: [
            {
                path: 'register',
                component: RegisterComponent,
            },
            {
                path: 'login',
                component: LoginComponent,
            },
            {
                path: 'forgot-password',
                component: ForgotPasswordComponent,
            },
        ],
        canActivate: [guestGuard],
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [

            {
                path: 'home',
                component: HomeComponent,
            },

            {
                path: 'projects',
                component: ProjectsComponent,
            },
        ],
        canActivate: [authGuard],
    },
];
