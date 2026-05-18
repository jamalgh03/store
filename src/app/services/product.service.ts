import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsUrl = '/assets/data.json';

  private fallbackProducts: Product[] = [
    {
      "id": 1,
      "name": "Book",
      "price": 9.99,
      "url": "/assets/book.jpg",
      "description": "You can read it!"
    },
    {
      "id": 2,
      "name": "Headphones",
      "price": 249.99,
      "url": "/assets/headphones.jpg",
      "description": "Listen to stuff!"
    },
    {
      "id": 3,
      "name": "Backpack",
      "price": 79.99,
      "url": "/assets/backpack.jpg",
      "description": "Carry things around town!"
    },
    {
      "id": 4,
      "name": "Glasses",
      "price": 129.99,
      "url": "/assets/glasses.jpg",
      "description": "Now you can see!"
    },
    {
      "id": 5,
      "name": "Cup",
      "price": 4.99,
      "url": "/assets/cup.jpg",
      "description": "Drink anything with it!"
    },
    {
      "id": 6,
      "name": "Shirt",
      "price": 29.99,
      "url": "/assets/shirt.jpg",
      "description": "Wear it with style!"
    }
  ];

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.productsUrl}?t=${new Date().getTime()}`).pipe(
      catchError((error) => {
        console.warn('HTTP request failed, loading fallback local products:', error);
        return of(this.fallbackProducts);
      })
    );
  }
}
