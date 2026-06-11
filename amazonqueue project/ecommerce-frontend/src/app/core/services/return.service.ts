import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ReturnRequest {
  id: number;
  orderId: number;
  reason: string;
  description: string;
  status: string;
  rejectionReason: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  verificationStatus: string;
  verifierNotes: string;
  reportFileName: string;
  reportFileData: string;
}

@Injectable({ providedIn: 'root' })
export class ReturnService {
  private api = environment.apiUrl + '/api/returns';

  constructor(private http: HttpClient) {}

  requestReturn(orderId: number, reason: string, description: string): Observable<ReturnRequest> {
    return this.http.post<ReturnRequest>(`${this.api}/request`, { orderId: orderId.toString(), reason, description });
  }

  getMyReturns(): Observable<ReturnRequest[]> {
    return this.http.get<ReturnRequest[]>(`${this.api}/my`);
  }

  getAllReturns(): Observable<ReturnRequest[]> {
    return this.http.get<ReturnRequest[]>(this.api);
  }

  getReturn(id: number): Observable<ReturnRequest> {
    return this.http.get<ReturnRequest>(`${this.api}/${id}`);
  }

  submitReport(id: number, formData: FormData): Observable<ReturnRequest> {
    return this.http.post<ReturnRequest>(`${this.api}/${id}/report`, formData);
  }

  acceptReturn(id: number): Observable<ReturnRequest> {
    return this.http.put<ReturnRequest>(`${this.api}/${id}/accept`, {});
  }

  rejectReturn(id: number, rejectionReason: string): Observable<ReturnRequest> {
    return this.http.put<ReturnRequest>(`${this.api}/${id}/reject`, { rejectionReason });
  }
}
