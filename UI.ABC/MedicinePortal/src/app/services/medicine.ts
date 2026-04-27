import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Medicine } from '../models/medicine.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MedicineService {
  private apiUrl = 'https://localhost:7223/api/Medicine';

  constructor(private http: HttpClient) { }

  getAllMedicines(): Observable<Medicine[]> {
    return this.http.get<Medicine[]>(`${this.apiUrl}/GetAllMedicine`);
  }

  getMedicineByName(name: string): Observable<Medicine> {
    return this.http.get<Medicine>(`${this.apiUrl}/GetMedicine/${name}`);
  }
}

