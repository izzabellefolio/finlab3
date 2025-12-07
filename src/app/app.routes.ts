import { Routes } from '@angular/router';
import { Incidentreport } from './incidentreport/incidentreport';
import { Reliefdistribution } from './reliefdistribution/reliefdistribution';
import { Evacuationcenter } from './evacuationcenter/evacuationcenter';

export const routes: Routes = [
  { path: 'incidentreport', component: Incidentreport },
  { path: 'reliefdistribution', component: Reliefdistribution },
  { path: 'evacuationcenter', component: Evacuationcenter },
  { path: '', redirectTo: '/incidentreport', pathMatch: 'full' }
];
