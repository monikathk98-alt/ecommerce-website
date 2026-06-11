import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NavComponent } from '../../shared/nav/nav.component';
import { ProductService, Product } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatCardModule, MatButtonModule,
            MatFormFieldModule, MatInputModule, MatSnackBarModule, MatProgressSpinnerModule, NavComponent],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  quantity = 1;
  loading = false;

  constructor(private route: ActivatedRoute, private productService: ProductService,
              private cartService: CartService, private snack: MatSnackBar) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe(p => this.product = p);
  }

  addToCart() {
    if (!this.product) return;
    this.loading = true;
    this.cartService.addToCart(this.product.id, this.quantity).subscribe({
      next: () => {
        this.loading = false;
        this.snack.open('Added to cart!', 'Close', { duration: 2000 });
      },
      error: () => {
        this.loading = false;
        this.snack.open('Failed to add to cart', 'Close', { duration: 2000 });
      }
    });
  }

  changeQty(delta: number) {
    this.quantity = Math.max(1, Math.min(this.product?.stockQuantity ?? 1, this.quantity + delta));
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
    return map[category] || 'linear-gradient(135deg, #667eea, #764ba2)';
  }
}
