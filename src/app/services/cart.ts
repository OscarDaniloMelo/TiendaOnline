import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private cart = new BehaviorSubject<any[]>([]); // Una lista de productos en el carrito
  private total = new BehaviorSubject<number>(0); // El total del carrito

  constructor() {
    this.loadCart(); // Cargar el carrito desde el almacenamiento local al iniciar el servicio
  }

  private loadCart() {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      const parsedCart = JSON.parse(storedCart);
      this.cart.next(parsedCart);
      this.calculateTotal();
    }
  }

  getCart() {
    return this.cart.asObservable();
  }

  getTotal() {
    return this.total.asObservable();
  }

  addProduct(product: any) {
    if (!product || !product.id || !product.price) return;
    const currentCart = [...this.cart.value]; // ← Copia segura
    const existingProduct = currentCart.find(p => p.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      currentCart.push({ ...product, quantity: 1 });
    }

    this.cart.next(currentCart);
    this.saveCart();
    this.calculateTotal();
  }

  removeProduct(product: any) {
    const currentCart = this.cart.value;
    const updatedCart = currentCart.filter(p => p.id !== product.id);

    this.cart.next(updatedCart);
    this.saveCart();
    this.calculateTotal();
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart.value));
  }

  private calculateTotal() {
    const currentTotal = this.cart.value.reduce((acc, p) => acc + (+p.price * p.quantity), 0);
    this.total.next(currentTotal);
  }

  clearCart() {
    this.cart.next([]);
    this.total.next(0);
    localStorage.removeItem('cart');
  }
}
