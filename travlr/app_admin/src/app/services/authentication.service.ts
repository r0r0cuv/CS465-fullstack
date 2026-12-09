import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { BROWSER_STORAGE } from '../storage';
import { User } from '../data/user';
import { AuthResponse } from '../data/authresponse';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  private apiUrl = 'http://localhost:3000/api';
  private tokenKey = 'travlr-token';

  constructor(
    private http: HttpClient,
    @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}

  public saveToken(token: string): void {
    this.storage.setItem(this.tokenKey, token);
  }

  public getToken(): string | null {
    return this.storage.getItem(this.tokenKey);
  }

  public login(user: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`, user
    ).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  public logout(): void {
    this.storage.removeItem(this.tokenKey);
  }

  private getPayload(): any {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      const payload = token.split('.')[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  public isLoggedIn(): boolean {
    const payload = this.getPayload();

    return payload !== null &&
      typeof payload.exp === 'number' &&
      payload.exp > Date.now() / 1000;
  }

  public getCurrentUser(): User | null {
    const payload = this.getPayload();

    if (payload && this.isLoggedIn()) {
      return {
        name: payload.name,
        email: payload.email
      };
    }

    return null;
  }
}