import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PartsResponse } from '../models/part';

@Injectable({ providedIn: 'root' })
export class PartService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/components';

  getParts() {
    return this.http.get<PartsResponse>(this.apiUrl);
  }
}