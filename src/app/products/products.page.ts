import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common'; // ← IMPORTANTE
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton } from '@ionic/angular/standalone';
import { Cart } from '../services/cart';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton,NgFor]
})
export class ProductsPage implements OnInit {
  products = [
    { id: 1, name: 'Camiseta', price: 25.99 },
    { id: 2, name: 'Pantalón', price: 45.50 },
    { id: 3, name: 'Zapatos', price: 75.00 }
  ];

  constructor(private cartService: Cart) { }

  ngOnInit() { }

  addProductToCart(product: any) {
    if (!product || !product.id) return;
    this.cartService.addProduct(product);
    console.log('Producto agregado:', product.name);
  }
}