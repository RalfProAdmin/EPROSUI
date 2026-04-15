import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap, catchError } from 'rxjs';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'https://localhost:7095/api/Auth/login'; 
  private platformId = inject(PLATFORM_ID);
  
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(private http: HttpClient, private router: Router) { }

  // auth.service.ts
login(credentials: any): Observable<any> {
  return this.http.post(this.apiUrl, credentials).pipe(
    tap((response: any) => {
      // Changed from 'response.token' to 'response.accessToken'
      if (response && response.accessToken) { 
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('jwt_token', response.accessToken);
        }
        this.loggedIn.next(true);
      }
    })
  );
}
  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('jwt_token');
      localStorage.removeItem('user_role');
    }
    this.loggedIn.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('jwt_token');
    }
    return null;
  }

  getUserRole(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('user_role');
    }
    return null;
  }

  getUserId(): number {
    const token = this.getToken();
    if (!token) {
      return 0;
    }

    try {
      // Decode JWT token to get user ID
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      
      // Try different common claims for user ID
      return decoded.sub || decoded.id || decoded.userId || decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] || 0;
    } catch (error) {
      console.error('Error decoding token:', error);
      return 0;
    }
  }

  private hasToken(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('jwt_token');
    }
    return false;
  }
}
