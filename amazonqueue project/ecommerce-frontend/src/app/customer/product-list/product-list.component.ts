import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ProductService, Product } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatCardModule, MatButtonModule,
            MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule, MatIconModule, NavComponent, FooterComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  categories: string[] = [];
  loading = false;

  filters = this.fb.group({
    search: [''],
    category: [''],
    minPrice: [null],
    maxPrice: [null],
    sortBy: ['']
  });

  constructor(private fb: FormBuilder, private productService: ProductService,
              private cartService: CartService, private snack: MatSnackBar) {}

  ngOnInit() {
    this.loadProducts();
    this.filters.valueChanges.subscribe(() => this.applyFilters());
  }

  loadProducts() {
    this.loading = true;
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.categories = [...new Set(products.map(p => p.category).filter(Boolean))];
      this.applyFilters();
      this.loading = false;
    });
  }

  applyFilters() {
    const { search, category, minPrice, maxPrice, sortBy } = this.filters.value;
    let result = [...this.products];
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category?.toLowerCase().includes(search.toLowerCase()));
    if (category) result = result.filter(p => p.category === category);
    if (minPrice) result = result.filter(p => p.price >= minPrice);
    if (maxPrice) result = result.filter(p => p.price <= maxPrice);
    if (sortBy === 'price_asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'rating') result.sort((a, b) => b.averageRating - a.averageRating);
    this.filtered = result;
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product.id, 1).subscribe({
      next: () => this.snack.open(`${product.name} added to cart!`, 'Close', { duration: 2000 }),
      error: () => this.snack.open('Failed to add to cart', 'Close', { duration: 2000 })
    });
  }

  clearFilters() {
    this.filters.reset();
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
