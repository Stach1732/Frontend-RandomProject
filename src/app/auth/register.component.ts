
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from './auth.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../components/language-switcher/language-switcher.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,TranslateModule,LanguageSwitcherComponent],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  username = '';
  password = '';
  email = '';
  level = 1;
  message = '';

  constructor(private auth: AuthService) {}

  register() {
    this.message = 'Creando usuario...';
    this.auth.register(this.username, this.password, this.email, this.level).subscribe({
      next: () => this.message = 'Usuario registrado correctamente',
      error: () => this.message = 'Error al registrar usuario'
    });
  }
}
