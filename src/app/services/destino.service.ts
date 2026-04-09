import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DestinoService {
  private url = 'http://localhost:8080/api/destino';
  constructor(private http: HttpClient) {}

  findAll() { return this.http.get<any[]>(this.url); }
  save(d: any) { return this.http.post(this.url, d); }
  update(d: any) { return this.http.put(this.url, d); }
  deleteById(id: number) { return this.http.delete(`${this.url}/${id}`); }
}