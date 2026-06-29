import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { ComponentsPage } from './components/components-page/components-page';
import { Bindings } from './components/bindings/bindings';
import { RoutingPage } from './components/routing-page/routing-page';
import { ServicesPage } from './components/services-page/services-page';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'components', component: ComponentsPage },
  { path: 'bindings', component: Bindings },
  { path: 'routing', component: RoutingPage },
  { path: 'services', component: ServicesPage },
  { path: '**', redirectTo: '/home' },
];
