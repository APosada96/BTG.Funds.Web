import { inject, Injectable } from '@angular/core';
import { Transaction } from '../models/transaction.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TransactionService  {
   private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/transactions`;

  /**
   * Obtiene el historial de transacciones del usuario actual
   */
 getAll(): Observable<Transaction[]> {
  return this.http.get<Transaction[]>(`${environment.apiUrl}/api/transactions`);
}
}
