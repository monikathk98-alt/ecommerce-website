import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { NavComponent } from '../../shared/nav/nav.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ProductService, Product } from '../../core/services/product.service';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatFormFieldModule,
            MatInputModule, MatDialogModule, MatSnackBarModule, MatIconModule, MatTableModule, NavComponent, FooterComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  showForm = false;
  editingProduct: Product | null = null;
  displayedColumns = ['image', 'name', 'category', 'price', 'stock', 'actions'];

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    price: [null, [Validators.required, Validators.min(0)]],
    stockQuantity: [null, [Validators.required, Validators.min(0)]],
    category: [''],
    imageUrl: [''],
    averageRating: [0]
  });

  constructor(private productService: ProductService, private fb: FormBuilder, private snack: MatSnackBar) {}

  ngOnInit() { this.loadProducts(); }

  loadProducts() {
    this.productService.getProducts().subscribe(p => this.products = p);
  }

  openAddForm() {
    this.editingProduct = null;
    this.form.reset({ averageRating: 0 });
    this.showForm = true;
  }

  openEditForm(product: Product) {
    this.editingProduct = product;
    this.form.patchValue({
      name: product.name,
      description: product.description,
      price: product.price as any,
      stockQuantity: product.stockQuantity as any,
      category: product.category,
      imageUrl: product.imageUrl,
      averageRating: product.averageRating
    });
    this.showForm = true;
  }

  onImageSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.form.patchValue({ imageUrl: reader.result as string });
    reader.readAsDataURL(file);
  }

  save() {
    if (this.form.invalid) return;
    const data = this.form.value as any;
    const obs = this.editingProduct
      ? this.productService.updateProduct(this.editingProduct.id, data)
      : this.productService.createProduct(data);
    obs.subscribe({
      next: () => {
        this.snack.open('Product saved!', 'Close', { duration: 2000 });
        this.showForm = false;
        this.loadProducts();
      },
      error: () => this.snack.open('Failed to save product', 'Close', { duration: 2000 })
    });
  }

  delete(id: number) {
    if (!confirm('Delete this product?')) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => { this.snack.open('Deleted!', 'Close', { duration: 2000 }); this.loadProducts(); },
      error: () => this.snack.open('Failed to delete', 'Close', { duration: 2000 })
    });
  }
}
