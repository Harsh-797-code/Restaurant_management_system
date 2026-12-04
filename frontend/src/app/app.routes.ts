
import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { Customer } from './components/customer/customer';
import { MenuCategory } from './components/menu-category/menu-category';
import { MenuItem } from './components/menu-item/menu-item';
import { DiningTable } from './components/dining-table/dining-table';
import { Reservation } from './components/reservation/reservation';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'dashboard', component: Dashboard },
  { path: 'customers', component: Customer },
  { path: 'menu-categories', component: MenuCategory },
  { path: 'menu-items', component: MenuItem },
  { path: 'dining-tables', component: DiningTable },
  { path: 'reservations', component: Reservation }
];

