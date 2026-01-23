import { Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login/login-page.component';
import { SignupComponent } from './pages/signup/signup.component';
import { HomeComponent } from './pages/home/home.component';
import { AuthguardService } from './services/authguard.service';
import { VmcreateComponent } from './pages/vmcreate/vmcreate.component';
import { VmupdateComponent } from './pages/vmupdate/vmupdate.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { WelcomepageComponent } from './pages/welcomepage/welcomepage.component';

export const routes: Routes = [


  {
    path: "login",
    component: LoginPageComponent
  },
  {
    path: "signup",
    component: SignupComponent
  },

  {
    path: "home",
    component: HomeComponent,
    canActivate: [AuthguardService]
  },

  {
    path: "vmcreate",
    component: VmcreateComponent,
    canActivate: [AuthguardService]
  },

  {
    path: 'vmupdate/:id',
    loadComponent: () =>
      import('./pages/vmupdate/vmupdate.component')
        .then(m => m.VmupdateComponent),
    canActivate: [AuthguardService]
  },

  {
    path: "dashboard",
    component: DashboardComponent,
    canActivate: [AuthguardService]
  },
  {
    path: "tasklist",
    component: TaskListComponent
  },

    {
    path: "",
    component: WelcomepageComponent
  },


];
