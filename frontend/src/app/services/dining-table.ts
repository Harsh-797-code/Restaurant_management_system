import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DiningTable {

  private apiUrl = 'http://localhost:8080/api/dining-tables';

  constructor(private http: HttpClient) {}

  getAllTables(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getTableById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createTable(table: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, table);
  }

  updateTable(id: number, table: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, table);
  }

  deleteTable(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getActiveTables(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/active`);
  }
}