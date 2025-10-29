import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BreakpointObserver, Breakpoints, LayoutModule } from '@angular/cdk/layout';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Observable, map, shareReplay } from 'rxjs';
import { UserService } from '../../core/services/user';
import { TransactionService } from '../../core/services/transaction';

@Component({
  selector: 'app-dashboard',
   imports: [
    CommonModule,
    RouterModule,
    LayoutModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  isHandset$: Observable<boolean>;
  subscribedFunds = 0;
  balance = 0;
  transactions = 0;

  constructor(
    private breakpointObserver: BreakpointObserver,
    private userService: UserService,
    private txService: TransactionService
  ) {
    this.isHandset$ = this.breakpointObserver
      .observe([Breakpoints.Handset])
      .pipe(map(result => result.matches), shareReplay());
  }

  ngOnInit(): void {
    this.loadUserData();
    this.loadTransactions();
  }

  private loadUserData(): void {
    this.userService.loadCurrentUser().subscribe({
      next: (user) => {
        this.balance = user.balance;
        this.subscribedFunds = user.subscribedFunds?.length ?? 0;
      },
      error: (err) => console.error('Error al cargar usuario', err)
    });
  }

  private loadTransactions(): void {
    this.txService.getAll().subscribe({
      next: (tx) => (this.transactions = tx.length),
      error: (err) => console.error('Error al cargar transacciones', err)
    });
  }
}
