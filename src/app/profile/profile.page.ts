import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton]
})
export class ProfilePage implements OnInit {
  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() { }

  logout() {
  this.authService.logout();
  localStorage.removeItem('auth'); // ← Asegura que la sesión no persista
  this.router.navigateByUrl('/login', { replaceUrl: true });
}

}