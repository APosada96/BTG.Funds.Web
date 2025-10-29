import { Routes } from '@angular/router';
import { DashboardComponent } from './layout/dashboard.component/dashboard.component';
import { Transactions } from './pages/transactions/transactions';
import { FundsList } from './pages/funds/funds-list/funds-list';
import { FundSubscribed } from './pages/funds/fund-subscribed/fund-subscribed';
import { FundDetail } from './pages/funds/fund-detail/fund-detail';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      { path: 'funds', component: FundsList },
      { path: 'transactions', component: Transactions },
      { path: 'my-funds', component: FundDetail },
      { path: '', redirectTo: 'funds', pathMatch: 'full' }
    ]
  }
];