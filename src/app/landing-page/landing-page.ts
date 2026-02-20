import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Category {
  name: string;
  image: string;
  count?: number;
}

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  discount?: number;
}

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css']

})
export class LandingPageComponent {
  currentYear = new Date().getFullYear();
  categories: Category[] = [
    { name: 'Fruits', image: 'https://images.unsplash.com/photo-1610839553968-9d0d05d6e86d?w=400', count: 45 },
    { name: 'Vegetables', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400', count: 38 },
    { name: 'Dairy', image: 'https://images.unsplash.com/photo-1628088065164-3e4e753a30d3?w=400', count: 22 },
    { name: 'Beverages', image: 'https://images.unsplash.com/photo-1625772299848-361b803ffa25?w=400', count: 31 },
    { name: 'Snacks', image: 'https://images.unsplash.com/photo-1621939517177-4b7c9a0c155a?w=400', count: 67 },
    { name: 'Grains', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', count: 19 },
  ];

  featuredProducts: Product[] = [
    { id: 1, name: 'Fresh Apples', price: 4.99, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300', discount: 10 },
    { id: 2, name: 'Organic Bananas', price: 2.49, image: 'https://images.unsplash.com/photo-1601001435828-419e309a2f53?w=300' },
    { id: 3, name: 'Tomatoes', price: 3.29, image: 'https://images.unsplash.com/photo-1561642830-860ed803a3f3?w=300', discount: 15 },
    { id: 4, name: 'Whole Milk 1L', price: 1.99, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300' },
  ];

  cartCount = 0;
  cart: Product[] = [];
  searchTerm = '';
  selectedCategory: string | null = null;

  trackByName(index: number, item: Category) {
    return item.name;
  }

  trackById(index: number, item: Product) {
    return item.id;
  }

  onSearch(value: string) {
    this.searchTerm = value || '';
  }

  toggleCategory(cat: Category) {
    this.selectedCategory = this.selectedCategory === cat.name ? null : cat.name;
  }

  onLoginClick() {
    window.alert('Login not implemented yet');
  }

  mobileMenuOpen = false;

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  addToCart(p: Product) {
    this.cart.push(p);
    this.cartCount = this.cart.length;
  }

  get filteredProducts(): Product[] {
    let list = this.featuredProducts.slice();
    if (this.searchTerm) {
      const q = this.searchTerm.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    if (this.selectedCategory) {
      // rudimentary category matching by product name
      list = list.filter(p => p.name.toLowerCase().includes(this.selectedCategory!.toLowerCase()) || this.selectedCategory === null);
    }
    return list;
  }
}