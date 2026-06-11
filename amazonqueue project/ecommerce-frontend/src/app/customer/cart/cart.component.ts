import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { CartService, CartItem } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatSnackBarModule, NavComponent, FooterComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  loading = false;

  constructor(private cartService: CartService, private snack: MatSnackBar) {}

  ngOnInit() { this.loadCart(); }

  loadCart() {
    this.loading = true;
    this.cartService.getCart().subscribe(items => { this.items = items; this.loading = false; });
  }

  get total(): number {
    return this.items.reduce((sum, i) => sum + i.subtotal, 0);
  }

  updateQty(item: CartItem, delta: number) {
    const newQty = item.quantity + delta;
    if (newQty <= 0) { this.removeItem(item); return; }
    this.cartService.updateQuantity(item.id, newQty).subscribe(() => this.loadCart());
  }

  removeItem(item: CartItem) {
    this.cartService.removeItem(item.id).subscribe(() => {
      this.items = this.items.filter(i => i.id !== item.id);
      this.snack.open('Item removed', 'Close', { duration: 2000 });
    });
  }
}
