import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { AuthService, Usuari } from '../../services/auth.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, AsyncPipe],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  private authService = inject(AuthService);
  usuari$: Observable<Usuari | null> = this.authService.obtenirUsuari();

  logout() {
    this.authService.logout();
  }
}