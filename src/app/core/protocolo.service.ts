import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ProtocoloRecente {
  numero: string;
  tipo: string;
  dataAbertura: string;
  status: string;
}

export interface ProtocoloSumario {
  totalProtocolos: number;
  abertos: number;
  emAnalise: number;
  concluidos: number;
  ultimoProtocolo: ProtocoloRecente;
  atendidoPor: string;
  rolesDoAtendente: string[];
}

export interface NovoProtocoloRequest {
  tipo: string;
  descricao: string;
}

export interface ProtocoloCriado {
  numero: string;
  tipo: string;
  descricao: string;
  dataAbertura: string;
  status: string;
  criadoPor: string;
}

@Injectable({ providedIn: 'root' })
export class ProtocoloService {
  constructor(private readonly http: HttpClient) {}

  sumario(): Observable<ProtocoloSumario> {
    return this.http.get<ProtocoloSumario>('/apis/protocolo/sumario');
  }

  criar(payload: NovoProtocoloRequest): Observable<ProtocoloCriado> {
    return this.http.post<ProtocoloCriado>('/apis/protocolo/sumario', payload);
  }
}
