import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { CartService, CartItem } from '../../core/services/cart.service';
import { OrderService, Order } from '../../core/services/order.service';
import { WalletService } from '../../core/services/wallet.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatSnackBarModule, MatProgressSpinnerModule, NavComponent, FooterComponent],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  walletBalance = 0;
  loading = false;
  placedOrder: Order | null = null;

  constructor(private cartService: CartService, private orderService: OrderService,
              private walletService: WalletService, private router: Router, private snack: MatSnackBar) {}

  ngOnInit() {
    this.cartService.getCart().subscribe(items => this.cartItems = items);
    this.walletService.getBalance().subscribe(res => this.walletBalance = res.balance);
  }

  get total(): number {
    return this.cartItems.reduce((sum, i) => sum + i.subtotal, 0);
  }

  get hasEnoughBalance(): boolean {
    return this.walletBalance >= this.total;
  }

  placeOrder() {
    if (!this.hasEnoughBalance) {
      this.snack.open('Insufficient wallet balance. Please add money.', 'Close', { duration: 4000 });
      return;
    }
    this.loading = true;
    this.orderService.placeOrder().subscribe({
      next: order => {
        this.loading = false;
        this.placedOrder = order;
        this.snack.open('Order placed successfully!', 'Close', { duration: 3000 });
      },
      error: err => {
        this.loading = false;
        this.snack.open(err.error?.message || 'Failed to place order', 'Close', { duration: 4000 });
      }
    });
  }
}
