import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Notfound } from './components/notfound/notfound';
import { Profile } from './components/profile/profile';
import { routeGuard } from './services/route-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'profile',
    component: Profile,
    canActivate: [routeGuard],
  },
  {
    path: '**',
    component: Notfound,
  },
];
