import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  standalone: false
})
export class HeaderComponent {
  constructor(private cartService: CartService) {}

  get cartCount(): number {
    return this.cartService.getTotalCount();
  }
}
