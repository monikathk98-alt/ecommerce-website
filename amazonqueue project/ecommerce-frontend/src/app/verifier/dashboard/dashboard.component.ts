import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ReturnService, ReturnRequest } from '../../core/services/return.service';

@Component({
  selector: 'app-verifier-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, NavComponent, FooterComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class VerifierDashboardComponent implements OnInit {
  returns: ReturnRequest[] = [];

  constructor(private returnService: ReturnService) {}

  ngOnInit() {
    this.returnService.getAllReturns().subscribe(returns => {
      this.returns = returns.filter(r => r.status === 'REQUESTED');
    });
  }
}
