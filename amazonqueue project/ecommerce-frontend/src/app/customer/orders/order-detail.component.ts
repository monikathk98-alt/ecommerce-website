import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { OrderService, Order } from '../../core/services/order.service';
import { ReturnService, ReturnRequest } from '../../core/services/return.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatCardModule, MatButtonModule,
            MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule, NavComponent, FooterComponent],
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.css']
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  returnRequest: ReturnRequest | null = null;
  showReturnForm = false;
  returnForm = this.fb.group({
    reason: ['', Validators.required],
    description: ['', Validators.required]
  });

  constructor(private route: ActivatedRoute, private orderService: OrderService,
              private returnService: ReturnService, private fb: FormBuilder, private snack: MatSnackBar) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadOrder(id);
  }

  loadOrder(id: number) {
    this.orderService.getOrder(id).subscribe(o => {
      this.order = o;
      // Load return request if order has return status
      const returnStatuses = ['RETURN_REQUESTED','RETURN_UNDER_REVIEW','RETURN_ACCEPTED','REFUNDED','RETURN_REJECTED'];
      if (returnStatuses.includes(o.status)) {
        this.returnService.getMyReturns().subscribe(returns => {
          this.returnRequest = returns.find(r => Number(r.orderId) === Number(o.id)) ?? null;
        });
      }
    });
  }

  submitReturn() {
    if (!this.order || this.returnForm.invalid) return;
    const { reason, description } = this.returnForm.value;
    this.returnService.requestReturn(this.order.id, reason!, description!).subscribe({
      next: () => {
        this.snack.open('Return request submitted! Awaiting verification.', 'Close', { duration: 4000 });
        this.showReturnForm = false;
        this.loadOrder(this.order!.id);
      },
      error: err => this.snack.open(err.error?.message || 'Failed to submit return', 'Close', { duration: 3000 })
    });
  }
}
