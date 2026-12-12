import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, finalize, map, of, shareReplay, tap } from 'rxjs';
import { LoginUserDto, RegisterUserDto, User } from '../../app/models/user';
import { environment } from '../../environments/environment';

interface authResponse {
    token: string;
}

interface TokenPayload {
    sub: string;
    email: string;
    name: string;
    iat: number;
    exp: number;
}

@Injectable({
    providedIn: 'root',
})
export class AuthCustomService {
    private readonly apiUrl = '${environment.apiUrl}/auth';
    private http = inject(HttpClient);
    private router = inject(Router);

    private readonly _token = signal<string | null>(null);
    private readonly _currentUser = signal<User | null>(null);

    readonly currentUser = this._currentUser.asReadonly();
    readonly isAuthenticated = computed(() => this._token() !== null);

    private refreshTimer?: ReturnType<typeof setTimeout>;
    private refreshInProgress$?: Observable<string>;

    get token(): string | null {
        return this._token();
    }

    addUser(user: RegisterUserDto): Observable<User> {
        return this.http.post<User>('${this.apiUrl}/register', user);
    }

    login(userCredentials: LoginUserDto): Observable<void> {
        return this.http
        .post<AuthResponse>('${this.apiUrl}/login', userCredentials, {withCredentials: true})
        .pipe(
            tap(res => this.setSession(res)),
            map(() => undefined)
        );
    }

    logout(): void {
        this.http
        .post('${this.apiUrl}/logout', {}, {withCredentials: true})
        .subscribe({ error: () => { } });
        this.clearSession();
        this.router.navigate(['/login']);
    }
    