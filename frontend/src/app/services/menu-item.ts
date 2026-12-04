import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MenuItem {

  private apiUrl = 'http://localhost:8080/api/menu-items';

  constructor(private http: HttpClient) {}

  getAllMenuItems(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getMenuItemById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createMenuItem(item: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, item);
  }

  updateMenuItem(id: number, item: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, item);
  }

  deleteMenuItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getMenuItemsByCategory(categoryId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/category/${categoryId}`
    );
  }
}