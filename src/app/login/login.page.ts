import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // Asegúrate de importar el Router
import { IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonItem, IonButton } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth'; // Importa el servicio

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonItem, IonButton, FormsModule]
})
export class LoginPage implements OnInit {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() { }

  onLogin() {
  if (!this.email || !this.password) {
    console.log('Campos vacíos. No se puede iniciar sesión.');
    return; // ← NUEVO
  }

  this.authService.login({ email: this.email, password: this.password }).subscribe({
  next: success => {
    if (success) {
      this.router.navigateByUrl('/tabs/products', { replaceUrl: true });
    }
  },
  error: err => {
    console.error('Error en login:', err); // ← NUEVO
  }
});
}
}
