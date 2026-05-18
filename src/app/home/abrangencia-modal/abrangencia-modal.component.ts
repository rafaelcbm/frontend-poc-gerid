import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../core/auth.service';

export interface AbrangenciaModalData {
  abrangencias: string[];
}

@Component({
  selector: 'app-abrangencia-modal',
  templateUrl: './abrangencia-modal.component.html',
  styleUrls: ['./abrangencia-modal.component.scss'],
})
export class AbrangenciaModalComponent {
  abrangencias: string[];
  selecionada: string | null = null;
  saving = false;

  constructor(
    private readonly auth: AuthService,
    private readonly dialogRef: MatDialogRef<AbrangenciaModalComponent, string>,
    private readonly snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) data: AbrangenciaModalData
  ) {
    dialogRef.disableClose = true;
    this.abrangencias = data?.abrangencias ?? [];
  }

  confirmar(): void {
    if (!this.selecionada) {
      return;
    }
    this.saving = true;
    this.auth.selecionarAbrangencia(this.selecionada).subscribe({
      next: () => this.dialogRef.close(this.selecionada!),
      error: () => {
        this.saving = false;
        this.snackBar.open('Erro ao selecionar abrangência.', 'Fechar', { duration: 5000 });
      },
    });
  }
}
