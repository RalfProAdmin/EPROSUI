import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeLogin } from './features/auth/employee-login/employee-login';
import { AdminDashboard } from './features/admin/admin-dashboard/admin-dashboard';
import { PostRequirement } from './features/admin/post-requirement/post-requirement';
import { UserRegistration } from './features/userfeatures/user-registration/user-registration';
import { authGuard } from './core/guards/auth-guard';
import { ManageMasterData } from './features/admin/manage-master-data/manage-master-data';

const routes: Routes = [
  { path: 'login', component: EmployeeLogin },
  { 
    path: 'admin', 
    canActivate: [authGuard], // <--- Protect all admin routes
    children: [
      { path: 'dashboard', component: AdminDashboard },
      { path: 'post-requirement', component: PostRequirement },
  {path: 'managemasterdata', component: ManageMasterData}
    ]
  },
  { path: 'user/user-registration', component: UserRegistration },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
