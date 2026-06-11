import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { ProductService, Product } from '../core/services/product.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, MatButtonModule, MatCardModule,
            MatFormFieldModule, MatInputModule, MatSelectModule, MatIconModule, MatChipsModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  categories: string[] = [];
  search = '';
  selectedCategory = '';
  year = new Date().getFullYear();

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(p => {
      this.products = p;
      this.filtered = p;
      this.categories = [...new Set(p.map(x => x.category).filter(Boolean))];
    });
  }

  applyFilter() {
    this.filtered = this.products.filter(p => {
      const matchSearch = !this.search ||
        p.name.toLowerCase().includes(this.search.toLowerCase()) ||
        p.category?.toLowerCase().includes(this.search.toLowerCase());
      const matchCat = !this.selectedCategory || p.category === this.selectedCategory;
      return matchSearch && matchCat;
    });
  }

  getCategoryEmoji(category: string): string {
    const map: Record<string, string> = {
      'Electronics': '📱', 'Laptops': '💻', 'Footwear': '👟',
      'Clothing': '👕', 'Kitchen': '🍳', 'Furniture': '🪑',
      'Books & Gadgets': '📚', 'Health & Fitness': '💪'
    };
    return map[category] || '🛍️';
  }
}
