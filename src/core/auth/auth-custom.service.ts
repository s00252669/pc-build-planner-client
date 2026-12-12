import { computed, inject, injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { router } from '@angular/router';
import { Observable, finalize, map, of, shareReplay, tap } from 'rxjs';
import { LoginUserDto, RegisterUserDto, User } from '../../app/models/user';
import { environment } from '../../environments/environment';