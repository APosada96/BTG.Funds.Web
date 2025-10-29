import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { UserAccount } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService  {
    // 🔹 Estado reactivo del usuario (compartido en toda la app)
  private userSubject = new BehaviorSubject<UserAccount | null>(null);
  user$ = this.userSubject.asObservable(); // otros componentes pueden suscribirse

  constructor(private http: HttpClient) {}

  /** Cargar usuario actual desde el backend */
  loadCurrentUser(): Observable<UserAccount> {
    return this.http.get<UserAccount>(`${environment.apiUrl}/api/users/current`).pipe(
      tap(user => this.userSubject.next(user)) // 🔄 Actualiza el estado compartido
    );
  }

  /** Obtener el usuario actual desde memoria (sin HTTP) */
  get currentUser(): UserAccount | null {
    return this.userSubject.value;
  }

  /** Forzar actualización del usuario (ej: tras suscribirse o cancelar fondo) */
  refresh(): void {
    this.loadCurrentUser().subscribe({
      next: () => console.log('✅ Usuario actualizado'),
      error: (err) => console.error('❌ Error al actualizar usuario:', err)
    });
  }

  /** Limpiar usuario (ej: al cerrar sesión) */
  clear(): void {
    this.userSubject.next(null);
  }

}
