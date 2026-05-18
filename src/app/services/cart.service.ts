import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private orderDetails: { name: string; total: number } | null = null;

  constructor() {
    this.loadCart();
  }

  // Load cart from localStorage
  private loadCart(): void {
    const savedCart = localStorage.getItem('mystore_cart');
    if (savedCart) {
      try {
        this.cartItems = JSON.parse(savedCart);
      } catch (e) {
        this.cartItems = [];
      }
    }
  }

  // Save cart to localStorage
  private saveCart(): void {
    localStorage.setItem('mystore_cart', JSON.stringify(this.cartItems));
  }

  // Retrieve current cart items
  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  // Add product to cart (or update quantity if already present)
  addToCart(product: Product, quantity: number): void {
    const existingItem = this.cartItems.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      this.cartItems.push({ product, quantity: Number(quantity) });
    }

    this.saveCart();
    alert(`Success! "${product.name}" (${quantity} item(s)) has been added to your cart.`);
  }

  // Update quantity for a specific product
  updateQuantity(product: Product, quantity: number): void {
    const item = this.cartItems.find(item => item.product.id === product.id);
    if (item) {
      item.quantity = Number(quantity);
      if (item.quantity <= 0) {
        this.removeFromCart(product);
      } else {
        this.saveCart();
      }
    }
  }

  // Remove product from cart
  removeFromCart(product: Product): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== product.id);
    this.saveCart();
    alert(`"${product.name}" has been removed from your cart.`);
  }

  // Clear cart
  clearCart(): void {
    this.cartItems = [];
    this.saveCart();
  }

  // Calculate total price of cart
  getTotalPrice(): number {
    const total = this.cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    return Math.round(total * 100) / 100;
  }

  // Get total count of items (for nav badge)
  getTotalCount(): number {
    return this.cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  // Store completed order details for confirmation page
  setOrderDetails(name: string, total: number): void {
    this.orderDetails = { name, total };
  }

  // Retrieve completed order details
  getOrderDetails(): { name: string; total: number } | null {
    return this.orderDetails;
  }
}
