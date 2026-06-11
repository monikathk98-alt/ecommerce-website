import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { customerGuard } from './core/guards/customer.guard';
import { verifierGuard } from './core/guards/verifier.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent) },
  { path: 'login', loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent) },

  { path: 'customer/home', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/home/home.component').then(m => m.HomeComponent) },
  { path: 'customer/products', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/product-list/product-list.component').then(m => m.ProductListComponent) },
  { path: 'customer/products/:id', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },
  { path: 'customer/cart', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/cart/cart.component').then(m => m.CartComponent) },
  { path: 'customer/checkout', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'customer/orders', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/orders/orders.component').then(m => m.OrdersComponent) },
  { path: 'customer/orders/:id', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/orders/order-detail.component').then(m => m.OrderDetailComponent) },
  { path: 'customer/wallet', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/wallet/wallet.component').then(m => m.WalletComponent) },
  { path: 'customer/returns', canActivate: [authGuard, customerGuard], loadComponent: () => import('./customer/returns/returns.component').then(m => m.ReturnsComponent) },

  { path: 'admin/dashboard', canActivate: [authGuard, adminGuard], loadComponent: () => import('./admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'admin/products', canActivate: [authGuard, adminGuard], loadComponent: () => import('./admin/products/products.component').then(m => m.AdminProductsComponent) },
  { path: 'admin/orders', canActivate: [authGuard, adminGuard], loadComponent: () => import('./admin/orders/orders.component').then(m => m.AdminOrdersComponent) },
  { path: 'admin/returns', canActivate: [authGuard, adminGuard], loadComponent: () => import('./admin/returns/returns.component').then(m => m.AdminReturnsComponent) },
  { path: 'admin/returns/:id', canActivate: [authGuard, adminGuard], loadComponent: () => import('./admin/returns/return-detail.component').then(m => m.AdminReturnDetailComponent) },

  { path: 'verifier/dashboard', canActivate: [authGuard, verifierGuard], loadComponent: () => import('./verifier/dashboard/dashboard.component').then(m => m.VerifierDashboardComponent) },
  { path: 'verifier/returns/:id', canActivate: [authGuard, verifierGuard], loadComponent: () => import('./verifier/return-detail/return-detail.component').then(m => m.VerifierReturnDetailComponent) },

  { path: '**', redirectTo: '/login' }
];
