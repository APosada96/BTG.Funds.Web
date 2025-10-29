import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Fund } from '../../../core/models/fund.model';
import { FundService } from '../../../core/services/fund';
import { UserService } from '../../../core/services/user';
import { UserAccount } from '../../../core/models/user.model';

@Component({
  selector: 'app-fund-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './fund-detail.html',
  styleUrl: './fund-detail.scss',
})
export class FundDetail implements OnInit {
  myFunds: Fund[] = [];
  loading = true;
  error: string | null = null;
  user: UserAccount | null = null;

  constructor(
    private userService: UserService,
    private fundService: FundService
  ) {}

  ngOnInit(): void {
    this.loadSubscribedFunds();
  }

  /** Carga solo los fondos suscritos por el usuario actual */
  loadSubscribedFunds() {
    this.loading = true;
    this.error = null;

    this.userService.loadCurrentUser().subscribe({
      next: (user) => {
        this.user = user;

        // Si no hay fondos suscritos
        if (!user.subscribedFunds || user.subscribedFunds.length === 0) {
          this.myFunds = [];
          this.loading = false;
          return;
        }

        // Cargar todos los fondos y filtrar los suscritos
        this.fundService.getAll().subscribe({
          next: (funds) => {
            const subscribedIds = user.subscribedFunds.map(id => id.toString());
            this.myFunds = funds.filter(f => subscribedIds.includes(f.id?.toString()));
            this.loading = false;
          },
          error: (err) => {
            console.error('Error al cargar fondos:', err);
            this.error = 'Error al cargar los fondos disponibles.';
            this.loading = false;
          }
        });
      },
      error: (err) => {
        console.error('Error al cargar usuario:', err);
        this.error = 'Error al obtener la información del usuario.';
        this.loading = false;
      }
    });
  }

  /** Cancelar suscripción */
  cancelSubscription(fund: Fund) {
    if (!confirm(`¿Deseas cancelar tu suscripción al fondo ${fund.name}?`)) return;

    this.loading = true;

    this.fundService.cancelSubscription(fund.id).subscribe({
      next: (response) => {
        const msg = typeof response === 'string'
          ? response
          : response.message || `Has cancelado la suscripción al fondo ${fund.name}.`;

        alert(msg);

        // 🔄 Recargar usuario y fondos suscritos
        this.userService.refresh();
        this.loadSubscribedFunds();
      },
      error: (err) => {
        console.error('Error al cancelar suscripción:', err);
        alert('No se pudo cancelar la suscripción.');
        this.loading = false;
      }
    });
  }
}
