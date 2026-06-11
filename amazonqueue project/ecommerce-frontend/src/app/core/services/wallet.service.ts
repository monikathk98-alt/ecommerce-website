import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface WalletTransaction {
  id: number;
  amount: number;
  type: string;
  description: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class WalletService {
  private api = environment.apiUrl + '/api/wallet';

  constructor(private http: HttpClient) {}

  getBalance(): Observable<{ balance: number }> {
    return this.http.get<{ balance: number }>(`${this.api}/balance`);
  }

  addMoney(amount: number): Observable<{ balance: number }> {
    return this.http.post<{ balance: number }>(`${this.api}/add`, { amount });
  }

  getTransactions(): Observable<WalletTransaction[]> {
    return this.http.get<WalletTransaction[]>(`${this.api}/transactions`);
  }
}
