import { Routes } from '@angular/router';
import { About } from './Components/about/about';
import { Whyus } from './Components/whyus/whyus';
import { Sarvices } from './Components/sarvices/sarvices';
import { Sectors } from './Components/sectors/sectors';
import { Klients } from './Components/klients/klients';
import { Contact } from './Components/contact/contact';
import { Blogs } from './Components/blogs/blogs';
import { Home } from './Components/home/home';
import { Careers } from './Components/careers/careers';
import { Login } from './Components/login/login';
import { AdminDashboard } from './Components/admin-dashboard/admin-dashboard';
import { authGuard } from './AuthGaurd/auth-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'about-us', component: About },
  { path: 'why-us', component: Whyus },
  { path: 'whyus', component: Whyus },
  { path: 'sarvices', component: Sarvices },
  { path: 'sectors', component: Sectors },
  { path: 'sectors-list', component: Sectors },
  { path: 'klients', component: Klients },
  { path: 'blogs', component: Blogs },
  { path: 'contact', component: Contact },
  { path: 'careers', component: Careers },

  // Admin
  { path: 'login', component: Login },
  { path: 'admin', component: AdminDashboard, canActivate: [authGuard] }
];
