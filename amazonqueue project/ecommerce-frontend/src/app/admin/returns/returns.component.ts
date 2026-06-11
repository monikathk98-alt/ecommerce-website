import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ReturnService, ReturnRequest } from '../../core/services/return.service';

@Component({
  selector: 'app-admin-returns',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, MatCardModule, MatButtonModule,
            MatFormFieldModule, MatSelectModule, NavComponent, FooterComponent],
  templateUrl: './returns.component.html',
  styleUrls: ['./returns.component.css']
})
export class AdminReturnsComponent implements OnInit {
  allReturns: ReturnRequest[] = [];
  filtered: ReturnRequest[] = [];
  statusFilter = '';

  constructor(private returnService: ReturnService) {}

  ngOnInit() {
    this.returnService.getAllReturns().subscribe(r => {
      this.allReturns = r;
      this.applyFilter();
    });
  }

  applyFilter() {
    this.filtered = this.statusFilter
      ? this.allReturns.filter(r => r.status === this.statusFilter)
      : [...this.allReturns];
  }
}
