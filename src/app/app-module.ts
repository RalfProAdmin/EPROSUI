import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { QuillModule } from 'ngx-quill';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { EmployeeLogin } from './features/auth/employee-login/employee-login';
import { AdminDashboard } from './features/admin/admin-dashboard/admin-dashboard';
import { PostRequirement } from './features/admin/post-requirement/post-requirement';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UserRegistration } from './features/userfeatures/user-registration/user-registration';
import { ManageMasterData } from './features/admin/manage-master-data/manage-master-data';

@NgModule({
  declarations: [
    App,
    EmployeeLogin,
    AdminDashboard,
    PostRequirement,
    UserRegistration
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    QuillModule.forRoot(),
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    ManageMasterData
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor])
    )
  ],
  bootstrap: [App]
})
export class AppModule { }