import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AuthService, SessionInfo, UserInfo } from '../core/auth.service';
import { AbrangenciaModalComponent, AbrangenciaModalData } from './abrangencia-modal/abrangencia-modal.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  user: UserInfo | null = null;
  session: SessionInfo | null = null;

  loadingUser = true;
  loadingSession = true;

  constructor(private readonly auth: AuthService, private readonly dialog: MatDialog) {}

  ngOnInit(): void {
    this.auth.user$.subscribe((u) => (this.user = u));
    // me() resolve a autenticação primeiro (dispara redirect de login se preciso)
    // e já traz abrangencias + abrangenciaId — só depois pedimos session().
    this.auth.me().subscribe((u) => {
      this.loadingUser = false;
      if (!u) {
        return;
      }
      this.auth.session().subscribe({
        next: (s) => {
          this.session = s;
          this.loadingSession = false;
        },
        error: () => (this.loadingSession = false),
      });
      if (!u.abrangenciaId) {
        this.abrirModal();
      }
    });
  }

  alterarAbrangencia(): void {
    this.abrirModal();
  }

  private abrirModal(): void {
    const data: AbrangenciaModalData = { abrangencias: this.user?.abrangencias ?? [] };
    this.dialog
      .open(AbrangenciaModalComponent, { width: '480px', data })
      .afterClosed()
      .subscribe((selecionada) => {
        if (selecionada) {
          // Recarrega /me para atualizar abrangenciaId + roles na UI.
          this.auth.me().subscribe();
        }
      });
  }
}
