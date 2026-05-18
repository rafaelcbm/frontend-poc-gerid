import { Component } from '@angular/core';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  readonly user$;

  constructor(private readonly auth: AuthService) {
    this.user$ = this.auth.user$;
  }

  sair(): void {
    this.auth.logout();
  }
}
