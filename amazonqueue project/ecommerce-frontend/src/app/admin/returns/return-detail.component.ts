import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ReturnService, ReturnRequest } from '../../core/services/return.service';

@Component({
  selector: 'app-admin-return-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatCardModule, MatButtonModule,
            MatFormFieldModule, MatInputModule, MatSnackBarModule, NavComponent, FooterComponent],
  templateUrl: './return-detail.component.html',
  styleUrls: ['./return-detail.component.css']
})
export class AdminReturnDetailComponent implements OnInit {
  returnRequest: ReturnRequest | null = null;
  rejectForm = this.fb.group({ rejectionReason: ['', Validators.required] });
  showRejectForm = false;

  constructor(private route: ActivatedRoute, private returnService: ReturnService,
              private fb: FormBuilder, private snack: MatSnackBar) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.returnService.getReturn(id).subscribe(r => this.returnRequest = r);
  }

  accept() {
    if (!this.returnRequest) return;
    this.returnService.acceptReturn(this.returnRequest.id).subscribe({
      next: r => { this.returnRequest = r; this.snack.open('Return accepted! Refund credited.', 'Close', { duration: 3000 }); },
      error: () => this.snack.open('Failed to accept', 'Close', { duration: 3000 })
    });
  }

  reject() {
    if (!this.returnRequest || this.rejectForm.invalid) return;
    this.returnService.rejectReturn(this.returnRequest.id, this.rejectForm.value.rejectionReason!).subscribe({
      next: r => { this.returnRequest = r; this.showRejectForm = false; this.snack.open('Return rejected.', 'Close', { duration: 3000 }); },
      error: () => this.snack.open('Failed to reject', 'Close', { duration: 3000 })
    });
  }
}
