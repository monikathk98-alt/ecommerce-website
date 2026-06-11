import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AuthResponse {
  token: string;
  role: string;
  email: string;
  name: string;
  userId: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = environment.apiUrl + '/api/auth';
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(this.getStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/login`, { email, password }).pipe(
      tap(res => this.storeUser(res))
    );
  }

  register(name: string, email: string, password: string, contactNumber: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/register`, { name, email, password, contactNumber }).pipe(
      tap(res => this.storeUser(res))
    );
  }

  logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  getRole(): string | null {
    return this.currentUserSubject.value?.role ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private storeUser(res: AuthResponse) {
    localStorage.setItem('auth_token', res.token);
    localStorage.setItem('auth_user', JSON.stringify(res));
    this.currentUserSubject.next(res);
  }

  private getStoredUser(): AuthResponse | null {
    const u = localStorage.getItem('auth_user');
    return u ? JSON.parse(u) : null;
  }
}
