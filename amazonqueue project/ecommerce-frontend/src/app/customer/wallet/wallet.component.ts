import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { WalletService, WalletTransaction } from '../../core/services/wallet.service';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatFormFieldModule,
            MatInputModule, MatSnackBarModule, MatTableModule, NavComponent, FooterComponent],
  templateUrl: './wallet.component.html',
  styleUrls: ['./wallet.component.css']
})
export class WalletComponent implements OnInit {
  balance = 0;
  transactions: WalletTransaction[] = [];
  addForm = this.fb.group({ amount: [null, [Validators.required, Validators.min(1)]] });
  displayedColumns = ['date', 'description', 'type', 'amount'];

  constructor(private walletService: WalletService, private fb: FormBuilder, private snack: MatSnackBar) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.walletService.getBalance().subscribe(res => this.balance = res.balance);
    this.walletService.getTransactions().subscribe(txs => this.transactions = txs);
  }

  addMoney() {
    if (this.addForm.invalid) return;
    const amount = this.addForm.value.amount!;
    this.walletService.addMoney(amount).subscribe({
      next: res => {
        this.balance = res.balance;
        this.snack.open(`₹${amount} added to wallet!`, 'Close', { duration: 3000 });
        this.addForm.reset();
        this.walletService.getTransactions().subscribe(txs => this.transactions = txs);
      },
      error: () => this.snack.open('Failed to add money', 'Close', { duration: 3000 })
    });
  }
}
