import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem } from '../../models/cart-item.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
  standalone: false
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  fullName: string = '';
  address: string = '';
  creditCard: string = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
  }

  // Handle double-bound quantity changes via ngModelChange
  onQuantityChange(item: CartItem, newQty: number): void {
    if (newQty === null || newQty === undefined || String(newQty) === '') {
      return;
    }
    const quantity = Number(newQty);
    if (quantity <= 0) {
      this.onRemoveItem(item);
    } else {
      this.cartService.updateQuantity(item.product, quantity);
    }
  }

  // Handle manual removal of items
  onRemoveItem(item: CartItem): void {
    this.cartService.removeFromCart(item.product);
    this.cartItems = this.cartService.getCartItems();
  }

  // Get running total price of all cart items
  get totalPrice(): number {
    return this.cartService.getTotalPrice();
  }

  // Handle checkout submission
  onSubmit(): void {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty! Please add some items before checking out.');
      return;
    }
    
    // Finalize order in service
    this.cartService.setOrderDetails(this.fullName, this.totalPrice);
    
    // Clear shopping cart
    this.cartService.clearCart();
    this.cartItems = [];

    // Navigate to confirmation success page
    this.router.navigate(['/confirmation']);
  }
}
