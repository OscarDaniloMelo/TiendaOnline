import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonSpinner } from '@ionic/angular/standalone';
import { NgFor, NgIf, AsyncPipe } from '@angular/common'; // Importa AsyncPipe
import { Cart } from '../services/cart';
import { Products } from '../services/products'; // Importa esto
import { Observable } from 'rxjs';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonSpinner,
    NgFor, NgIf, AsyncPipe
  ]
})
export class ProductsPage implements OnInit {
  products$!: Observable<any[]>;

  constructor(
    private cartService: Cart,
    private productsService: Products // Inyecta el nuevo servicio
  ) { }

  ngOnInit() {
    this.products$ = this.productsService.getProducts();
  }

  addProductToCart(product: any) {
    this.cartService.addProduct(product);
    console.log('Producto agregado:', product.name);
  }
}