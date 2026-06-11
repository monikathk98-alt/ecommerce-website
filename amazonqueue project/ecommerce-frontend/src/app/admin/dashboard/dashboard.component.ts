import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { HttpClient } from '@angular/common/http';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { OrderService, Order } from '../../core/services/order.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatTableModule, NavComponent, FooterComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: any = {};
  recentOrders: Order[] = [];
  displayedColumns = ['id', 'customer', 'total', 'status', 'date'];

  constructor(private http: HttpClient, private orderService: OrderService) {}

  ngOnInit() {
    this.http.get(`${environment.apiUrl}/api/admin/dashboard`).subscribe(s => this.stats = s);
    this.orderService.getAllOrders().subscribe(orders => this.recentOrders = orders.slice(0, 10));
  }
}
