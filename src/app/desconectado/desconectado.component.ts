import { Component } from '@angular/core';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-desconectado',
  templateUrl: './desconectado.component.html',
  styleUrls: ['./desconectado.component.scss'],
})
export class DesconectadoComponent {
  constructor(private readonly auth: AuthService) {}

  entrarNovamente(): void {
    this.auth.login();
  }
}
