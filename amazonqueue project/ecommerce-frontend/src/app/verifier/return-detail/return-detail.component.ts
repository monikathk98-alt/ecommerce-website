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
import { ReturnService, ReturnRequest } from '../../core/services/return.service';

@Component({
  selector: 'app-verifier-return-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatCardModule, MatButtonModule,
            MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule, NavComponent, FooterComponent],
  templateUrl: './return-detail.component.html',
  styleUrls: ['./return-detail.component.css']
})
export class VerifierReturnDetailComponent implements OnInit {
  returnRequest: ReturnRequest | null = null;
  selectedFile: File | null = null;
  submitted = false;

  form = this.fb.group({
    verificationStatus: ['', Validators.required],
    notes: ['', Validators.required]
  });

  constructor(private route: ActivatedRoute, private returnService: ReturnService,
              private fb: FormBuilder, private snack: MatSnackBar) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.returnService.getReturn(id).subscribe(r => this.returnRequest = r);
  }

  onFileSelected(event: Event) {
    this.selectedFile = (event.target as HTMLInputElement).files?.[0] ?? null;
  }

  submit() {
    if (!this.returnRequest || this.form.invalid) return;
    const formData = new FormData();
    formData.append('verificationStatus', this.form.value.verificationStatus!);
    formData.append('notes', this.form.value.notes!);
    if (this.selectedFile) formData.append('file', this.selectedFile);

    this.returnService.submitReport(this.returnRequest.id, formData).subscribe({
      next: r => {
        this.returnRequest = r;
        this.submitted = true;
        this.snack.open('Report submitted successfully!', 'Close', { duration: 3000 });
      },
      error: () => this.snack.open('Failed to submit report', 'Close', { duration: 3000 })
    });
  }
}
