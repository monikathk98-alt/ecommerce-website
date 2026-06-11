import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ReturnService, ReturnRequest } from '../../core/services/return.service';

@Component({
  selector: 'app-returns',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, NavComponent, FooterComponent],
  templateUrl: './returns.component.html',
  styleUrls: ['./returns.component.css']
})
export class ReturnsComponent implements OnInit {
  returns: ReturnRequest[] = [];

  constructor(private returnService: ReturnService) {}

  ngOnInit() {
    this.returnService.getMyReturns().subscribe(r => this.returns = r);
  }
}
