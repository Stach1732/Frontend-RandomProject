
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from './auth.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../components/language-switcher/language-switcher.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,TranslateModule,LanguageSwitcherComponent],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';

  constructor(private auth: AuthService) {}

  login() {
    this.message = 'Verificando...';
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.message = '✅ Login correcto',
      error: () => this.message = '❌ Usuario o contraseña incorrectos'
    });
  }
}
