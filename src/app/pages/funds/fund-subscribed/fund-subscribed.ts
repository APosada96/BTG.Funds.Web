import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FundService } from '../../../core/services/fund';
import { Fund } from '../../../core/models/fund.model';
import { UserAccount } from '../../../core/models/user.model';
import { UserService } from '../../../core/services/user';

@Component({
  selector: 'app-fund-subscribed',
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './fund-subscribed.html',
  styleUrl: './fund-subscribed.scss',
})
export class FundSubscribed implements OnInit {
  funds: Fund[] = [];
  user: UserAccount | null = null;

constructor(private fundService: FundService, private userService: UserService) {}

  ngOnInit(): void {
    this.userService.user$.subscribe({
  next: (u) => {
    this.user = u;
    if (u?.subscribedFunds?.length) {
      this.fundService.getAll().subscribe({
        next: (allFunds) => {
          this.funds = allFunds.filter(f => u.subscribedFunds.includes(f.id));
        }
      });
    }
  }
});
  }

  cancel(fund: Fund) {
    this.fundService.cancelSubscription(fund.id).subscribe({
      next: (msg) => alert(msg),
      error: (err) => alert(err.error)
    });
  }
}
