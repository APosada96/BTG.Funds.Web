import { Component } from '@angular/core';
import { Fund } from '../../../core/models/fund.model';
import { FundService } from '../../../core/services/fund';
import { UserService } from '../../../core/services/user';
import { UserAccount } from '../../../core/models/user.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-funds-list',
imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],  templateUrl: './funds-list.html',
  styleUrl: './funds-list.scss',
})
export class FundsList {
  funds: Fund[] = [];
  user: UserAccount | null = null;
  isLoading = true; // 🔄 Indicador de carga

  constructor(
    private fundService: FundService,
    private userService: UserService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  /** Carga inicial de fondos y usuario */
  private loadData(): void {
    this.isLoading = true;

    // Cargar usuario (primero)
    this.userService.loadCurrentUser().subscribe({
      next: (user) => {
        this.user = user;
        // Luego cargar fondos
        this.fundService.getAll().subscribe({
          next: (funds) => {
            this.funds = funds;
            console.log(this.funds);
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error al cargar fondos:', err);
            this.isLoading = false;
            this.showMessage('Error al obtener los fondos.');
          }
        });
      },
      error: (err) => {
        console.error('Error al cargar usuario:', err);
        this.isLoading = false;
        this.showMessage('Error al obtener la información del usuario.');
      }
    });
  }

  /** Verifica si el usuario ya está suscrito a un fondo */
  isSubscribed(fund: Fund): boolean {
    return this.user?.subscribedFunds?.includes(fund.id) ?? false;
  }

  /** Suscribirse a un fondo */
  subscribe(fund: Fund): void {
  this.isLoading = true;

  const pref = {
    type: 'Email',
    destination: 'test@btg.com'
  };

  this.fundService.subscribeToFund(fund.id, pref)
    .pipe(finalize(() => this.isLoading = false))
    .subscribe({
      next: (response) => {
        const msg = typeof response === 'string'
          ? response
          : response.message || `Suscripción exitosa al fondo ${fund.name}`;

        this.showMessage(msg);
        this.userService.refresh();
        this.reload();
      },
      error: (err) => {
        const rawError = err?.error;
        let errorMsg = '';
        if (typeof rawError === 'string') {
          if (rawError.includes('No tiene saldo disponible')) {
            errorMsg = `No tiene saldo disponible para vincularse al fondo ${fund.name}.`;
          } else {
            errorMsg = rawError;
          }
        } else if (rawError?.message) {
          if (rawError.message.includes('No tiene saldo disponible')) {
            errorMsg = `No tiene saldo disponible para vincularse al fondo ${fund.name}.`;
          } else {
            errorMsg = rawError.message;
          }
        } else {
          errorMsg = `Error al suscribirse al fondo ${fund.name}.`;
        }

        this.showMessage(errorMsg);
        this.isLoading = false;
      }
    });
}

/** Cancelar suscripción */
cancel(fund: Fund): void {
  this.isLoading = true;

  this.fundService.cancelSubscription(fund.id)
    .pipe(finalize(() => this.isLoading = false)) // ✅ se ejecuta sí o sí
    .subscribe({
      next: (response) => {
        const msg = typeof response === 'string'
          ? response
          : response.message || 'Cancelación exitosa.';

        this.showMessage(msg);
        this.userService.refresh();
        this.reload();
      },
      error: (err) => {
        console.error('❌ Error al cancelar suscripción:', err);
        this.showMessage(err.error?.message || 'Error al cancelar suscripción.');
      }
    });
}

  /** Recarga el estado completo (usuario + fondos) */
 
  private reload(): void {
  this.userService.loadCurrentUser().subscribe({
    next: (user) => {
      this.user = user;
      this.fundService.getAll().subscribe({
        next: (funds) => (this.funds = funds),
        error: (err) => console.error(err)
      });
    },
    error: (err) => console.error(err)
  });
}

  /** Mostrar mensajes con Angular Material */
  private showMessage(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 2500,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }
}
