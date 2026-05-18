import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.css',
  standalone: false
})
export class ProductItemComponent {
  @Input() product!: Product;
  @Output() addToCartEvent = new EventEmitter<{ product: Product; quantity: number }>();

  selectedQuantity: number = 1;
  quantities: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  onAddToCart(): void {
    this.addToCartEvent.emit({
      product: this.product,
      quantity: Number(this.selectedQuantity)
    });
  }
}
