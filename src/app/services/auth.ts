import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = false;

  constructor() { }

  login(credentials: any): Observable<boolean> {
    // Simula la llamada a una API exitosa con un retraso de 1 segundo
    return of(true).pipe(
      delay(1000),
      tap(() => {
        this.isAuthenticated = true;
        localStorage.setItem('auth', 'true');
      })
    );
  }

  logout() {
    this.isAuthenticated = false;
    localStorage.removeItem('auth');
    // En un futuro, podrías agregar aquí la lógica para limpiar datos
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated;
  }
}