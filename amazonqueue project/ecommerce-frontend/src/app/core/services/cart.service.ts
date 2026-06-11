import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productImageUrl: string;
  productPrice: number;
  quantity: number;
  subtotal: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private api = environment.apiUrl + '/api/cart';

  constructor(private http: HttpClient) {}

  getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.api);
  }

  addToCart(productId: number, quantity: number): Observable<CartItem> {
    return this.http.post<CartItem>(`${this.api}/add`, { productId, quantity });
  }

  updateQuantity(itemId: number, quantity: number): Observable<CartItem> {
    return this.http.put<CartItem>(`${this.api}/update`, { itemId, quantity });
  }

  removeItem(itemId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/remove/${itemId}`);
  }
}
