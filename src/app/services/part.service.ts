import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreatePartDto, Part, PartsResponse, UpdatePartDto} from '../models/part';

@Injectable({ providedIn: 'root' })
export class PartService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/components';
  private apiKey = 'pcbuilder-secret-key';

  getParts() {
    return this.http.get<PartsResponse>(`${this.apiUrl}?limit=50`, {
      headers: {
        'X-API-Key': this.apiKey
      }
    });
  }
  addPart(part: CreatePartDto): Observable<Part> {
    return this.http.post<Part>(this.apiUrl, part, {
      headers: {
        'X-API-Key': this.apiKey
      }
    });
  }
    getPartById(id: string): Observable<Part> {
    return this.http.get<Part>(`${this.apiUrl}/${id}`);
  }

  updatePart(id: string, changes: UpdatePartDto): Observable<Part> {
    return this.http.put<Part>(`${this.apiUrl}/${id}`, changes, {
      headers: {
        'X-API-Key': this.apiKey
      }
    });
  }
  deletePart(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: {
        'X-API-Key': this.apiKey
      }
    });
  }
}