import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreatePartDto, Part, PartsResponse, UpdatePartDto} from '../models/part';

@Injectable({ providedIn: 'root' })
export class PartService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/components';


  getParts() {
    return this.http.get<PartsResponse>(`${this.apiUrl}?limit=50`, {
    
    });
  }
  addPart(part: CreatePartDto): Observable<Part> {
    return this.http.post<Part>(this.apiUrl, part, {
   
    });
  }
    getPartById(id: string): Observable<Part> {
    return this.http.get<Part>(`${this.apiUrl}/${id}`);
  }

  updatePart(id: string, changes: UpdatePartDto): Observable<Part> {
    return this.http.put<Part>(`${this.apiUrl}/${id}`, changes, {
  
    });
  }
  deletePart(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}