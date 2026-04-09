import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ViagemService {
  private url = 'http://localhost:8080/api/viagem';
  constructor(private http: HttpClient) {}

  findAll() { return this.http.get<any[]>(this.url); }
  save(v: any) { return this.http.post(this.url, v); }
  update(v: any) { return this.http.put(this.url, v); }
  deleteById(id: number) { return this.http.delete(`${this.url}/${id}`); }
}