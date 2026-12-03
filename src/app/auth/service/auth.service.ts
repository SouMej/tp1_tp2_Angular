import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API } from '../../config/api';
import { Credentials, LoginResponse } from '../model/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenKey = 'token';

  private readonly _token = signal<string | null>(this.lireToken());

  readonly token = this._token.asReadonly();
  readonly isAuthenticated = computed(() => !!this._token());

  login(credentials: Credentials): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(API.login, credentials)
      .pipe(tap((response) => this.sauvegarderToken(response.id)));
  }

  logout(): void {
    try {
      localStorage.removeItem(this.tokenKey);
    } catch {}
    this._token.set(null);
  }

  private sauvegarderToken(token: string): void {
    try {
      localStorage.setItem(this.tokenKey, token);
    } catch {}
    this._token.set(token);
  }

  private lireToken(): string | null {
    try {
      return localStorage.getItem(this.tokenKey);
    } catch {
      return null;
    }
  }
}