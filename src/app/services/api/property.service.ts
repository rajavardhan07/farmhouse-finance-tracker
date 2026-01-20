import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Property } from '../../models/property.model';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private API = 'http://localhost:3000/properties';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Property[]>(this.API);
  }
}
