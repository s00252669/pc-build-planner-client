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