import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.css',
  standalone: false
})
export class ConfirmationComponent implements OnInit {
  fullName: string = '';
  total: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const details = this.cartService.getOrderDetails();
    if (details) {
      this.fullName = details.name;
      this.total = details.total;
    } else {
      // If someone routes manually to /confirmation without an order, route them back to the store
      this.router.navigate(['/']);
    }
  }
}
