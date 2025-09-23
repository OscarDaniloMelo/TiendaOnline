import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonIcon } from '@ionic/angular/standalone';
import { NgFor, NgIf } from '@angular/common';
import { AsyncPipe } from '@angular/common';
import { Cart } from '../services/cart';
import { Observable } from 'rxjs';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonIcon, NgFor, NgIf, AsyncPipe, DecimalPipe
  ]
})
export class CartPage implements OnInit {
  cartItems$: Observable<any[]>;
  total$: Observable<number>;

  constructor(private cartService: Cart) {
    this.cartItems$ = this.cartService.getCart();
    this.total$ = this.cartService.getTotal();
    addIcons({ trashOutline });
  }

  ngOnInit() { }

  removeProductFromCart(product: any) {
    this.cartService.removeProduct(product);
  }

  clearCart() {
    this.cartService.clearCart();
  }

  checkout() {
    // Aquí iría la lógica para procesar el pago.
    // Por ahora, solo vaciaremos el carrito.
    this.cartService.clearCart();
    console.log('Compra finalizada. Carrito vaciado.');
  }

}