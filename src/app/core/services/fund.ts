import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Fund } from '../models/fund.model';
import { environment } from '../../../environments/environment';
import { NotificationPreference } from '../models/notification-preference';

@Injectable({
  providedIn: 'root'
})
export class FundService {
 constructor(private http: HttpClient) {}

  /** 🔹 Obtener todos los fondos disponibles */
  getAll(): Observable<Fund[]> {
    return this.http.get<Fund[]>(`${environment.apiUrl}/api/Funds`);
  }

  /** 🔹 Obtener los fondos suscritos del usuario actual */
  getSubscribedFunds(): Observable<Fund[]> {
    return this.http
      .get<any>(`${environment.apiUrl}/api/users/current`)
      .pipe(
        map(response => response.subscribedFunds || [])
      );
  }

  /** 🔹 Suscribir al usuario a un fondo */
  subscribeToFund(fundId: string, pref: NotificationPreference): Observable<any> {
    return this.http.post(`${environment.apiUrl}/api/Funds/subscribe/${fundId}`, pref);
  }

  /** 🔹 Cancelar suscripción */
  cancelSubscription(fundId: string): Observable<any> {
    return this.http.post(`${environment.apiUrl}/api/Funds/cancel/${fundId}`, {});
  }
}
