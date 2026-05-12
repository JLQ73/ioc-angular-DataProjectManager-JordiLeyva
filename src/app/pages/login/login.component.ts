import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = '';
  contrasenya = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  enviar() {
    const ok = this.authService.login(this.email, this.contrasenya);
    if (ok) {
      this.router.navigate(['/preferits']);
    } else {
      this.error = 'Credencials incorrectes. Prova admin@test.com / 1234';
    }
  }
}