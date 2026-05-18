import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-item-detail',
  templateUrl: './product-item-detail.component.html',
  styleUrl: './product-item-detail.component.css',
  standalone: false
})
export class ProductItemDetailComponent implements OnInit {
  product: Product | null = null;
  selectedQuantity: number = 1;
  quantities: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      console.log('ProductItemDetailComponent: url id parameter =', idParam);
      
      const id = Number(idParam);
      if (!isNaN(id)) {
        this.productService.getProducts().subscribe({
          next: (products) => {
            console.log('ProductItemDetailComponent: loaded products list =', products);
            this.product = products.find(p => p.id == id) || null;
            console.log('ProductItemDetailComponent: found matching product =', this.product);
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('ProductItemDetailComponent: Error retrieving products from service:', err);
          }
        });
      }
    });
  }

  onAddToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, Number(this.selectedQuantity));
    }
  }
}
