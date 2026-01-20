import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Transaction } from '../../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private API = 'http://localhost:3000/transactions';

  constructor(private http: HttpClient) {}

  getByProperty(propertyId: number) {
    return this.http.get<Transaction[]>(`${this.API}?propertyId=${propertyId}`);
  }

  add(txn: Transaction) {
    return this.http.post<Transaction>(this.API, txn);
  }

  update(id: number, txn: Transaction) {
    return this.http.put<Transaction>(`${this.API}/${id}`, txn);
  }

  delete(id: number) {
    return this.http.delete(`${this.API}/${id}`);
  }

  getById(id: number) {
    return this.http.get<Transaction>(`${this.API}/${id}`);
  }
}
