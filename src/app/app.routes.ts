import { Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login/login-page.component';
import { SignupComponent } from './pages/signup/signup.component';
import { HomeComponent } from './pages/home/home.component';
import { AuthguardService } from './services/authguard.service';

export const routes: Routes = [


  {path: "login",
    component: LoginPageComponent
},
{path: "signup",
    component: SignupComponent
},

{path: "home",
    component: HomeComponent,
    canActivate: [AuthguardService]
}
];
