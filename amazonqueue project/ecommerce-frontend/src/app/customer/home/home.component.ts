import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ProductService, Product } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatChipsModule, NavComponent, MatSnackBarModule, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  categories: string[] = [];

  constructor(private productService: ProductService, private cartService: CartService,
              private snack: MatSnackBar) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.featuredProducts = products.slice(0, 8);
      this.categories = [...new Set(products.map(p => p.category).filter(Boolean))];
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product.id, 1).subscribe({
      next: () => this.snack.open(`${product.name} added to cart!`, 'Close', { duration: 2000 }),
      error: () => this.snack.open('Failed to add to cart', 'Close', { duration: 2000 })
    });
  }

  getBgColor(category: string): string {
    const map: Record<string, string> = {
      'Electronics': 'linear-gradient(135deg, #667eea, #764ba2)',
      'Laptops': 'linear-gradient(135deg, #f093fb, #f5576c)',
      'Footwear': 'linear-gradient(135deg, #4facfe, #00f2fe)',
      'Clothing': 'linear-gradient(135deg, #43e97b, #38f9d7)',
      'Kitchen': 'linear-gradient(135deg, #fa709a, #fee140)',
      'Furniture': 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
      'Books & Gadgets': 'linear-gradient(135deg, #ffecd2, #fcb69f)',
      'Health & Fitness': 'linear-gradient(135deg, #84fab0, #8fd3f4)'
    };
    return map[category] || 'linear-gradient(135deg, #e0e0e0, #bdbdbd)';
  }
}
