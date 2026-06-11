import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { OrderService, Order } from '../../core/services/order.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatSelectModule,
            MatFormFieldModule, MatTableModule, MatSnackBarModule, NavComponent, FooterComponent],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  filtered: Order[] = [];
  statusFilter = '';
  statuses = ['PLACED','CONFIRMED','SHIPPED','DELIVERED','RETURN_REQUESTED','RETURN_UNDER_REVIEW','RETURN_ACCEPTED','REFUNDED','RETURN_REJECTED'];
  displayedColumns = ['id', 'customer', 'total', 'status', 'date', 'actions'];

  constructor(private orderService: OrderService, private snack: MatSnackBar) {}

  ngOnInit() { this.loadOrders(); }

  loadOrders() {
    this.orderService.getAllOrders().subscribe(orders => {
      this.orders = orders;
      this.applyFilter();
    });
  }

  applyFilter() {
    this.filtered = this.statusFilter
      ? this.orders.filter(o => o.status === this.statusFilter)
      : [...this.orders];
  }

  updateStatus(order: Order, status: string) {
    this.orderService.updateStatus(order.id, status).subscribe({
      next: () => { this.snack.open('Status updated!', 'Close', { duration: 2000 }); this.loadOrders(); },
      error: () => this.snack.open('Failed to update', 'Close', { duration: 2000 })
    });
  }
}
