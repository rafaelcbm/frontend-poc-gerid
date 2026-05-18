import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NovoProtocoloRequest, ProtocoloCriado, ProtocoloService, ProtocoloSumario } from '../core/protocolo.service';

@Component({
  selector: 'app-protocolo',
  templateUrl: './protocolo.component.html',
  styleUrls: ['./protocolo.component.scss'],
})
export class ProtocoloComponent implements OnInit {
  sumario: ProtocoloSumario | null = null;
  loading = true;
  erro: string | null = null;

  novo: NovoProtocoloRequest = { tipo: '', descricao: '' };
  enviando = false;
  protocoloCriado: ProtocoloCriado | null = null;
  erroCriacao: string | null = null;

  constructor(private readonly service: ProtocoloService) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.loading = true;
    this.erro = null;
    this.sumario = null;
    this.service.sumario().subscribe({
      next: (s) => {
        this.sumario = s;
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.erro = this.mensagemErro(err, 'consultar');
      },
    });
  }

  criar(): void {
    if (!this.novo.tipo.trim() || !this.novo.descricao.trim()) {
      return;
    }
    this.enviando = true;
    this.erroCriacao = null;
    this.protocoloCriado = null;
    this.service.criar(this.novo).subscribe({
      next: (p) => {
        this.protocoloCriado = p;
        this.enviando = false;
        this.novo = { tipo: '', descricao: '' };
      },
      error: (err: HttpErrorResponse) => {
        this.enviando = false;
        this.erroCriacao = this.mensagemErro(err, 'criar');
      },
    });
  }

  private mensagemErro(err: HttpErrorResponse, acao: 'consultar' | 'criar'): string {
    const gatewayError = err.headers?.get?.('X-Gateway-Error');
    if (err.status === 403 && gatewayError === 'agrangencia-nao-selecionada') {
      return 'Selecione uma abrangência antes de acessar este endpoint.';
    }
    if (err.status === 403 && gatewayError === 'permissao-insuficiente') {
      const roleNecessaria = acao === 'consultar' ? 'CONSULTAR_PAB' : 'CRIAR_PAB_DG';
      return `Você não tem permissão para ${acao} protocolos nesta abrangência (requer ${roleNecessaria}).`;
    }
    if (err.status === 401) {
      return 'Sessão expirada. Recarregue a página para refazer o login.';
    }
    return `Falha ao ${acao} (${err.status || 'sem resposta'}).`;
  }
}
