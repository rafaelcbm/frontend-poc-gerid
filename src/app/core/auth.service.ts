import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface UserInfo {
  cpf: string;
  nome: string;
  email: string;
  abrangencias: string[];
  abrangenciaId: string | null;
  roles: string[] | null;
}

export interface SessionInfo {
  sessionId: string;
  isNew: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSubject = new BehaviorSubject<UserInfo | null>(null);
  readonly user$ = this.userSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  get currentUser(): UserInfo | null {
    return this.userSubject.value;
  }

  me(): Observable<UserInfo | null> {
    return this.http.get<UserInfo>('/gateway/me').pipe(
      tap((u) => this.userSubject.next(u)),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          this.login();
        }
        return of(null);
      })
    );
  }

  session(): Observable<SessionInfo> {
    return this.http.get<SessionInfo>('/gateway/session');
  }

  // O gateway aceita o LABEL da abrangência no body (resolve para ID internamente).
  selecionarAbrangencia(label: string): Observable<void> {
    return this.http.post<void>('/gateway/selecionar-abrangencia', label, {
      headers: { 'Content-Type': 'text/plain' },
    });
  }

  login(): void {
    window.location.href = '/oauth2/authorization/gerid';
  }

  // Submete um <form> POST para /logout em vez de XHR. Necessário porque o gateway responde
  // 302 para o logout do CAS — XHR seguiria o redirect silenciosamente sem trocar a aba do
  // browser, o que impediria o CAS de receber seus próprios cookies e encerrar o SSO.
  logout(): void {
    const form = document.createElement('form');
    form.method = 'post';
    form.action = '/logout';
    form.style.display = 'none';

    const csrf = this.readCookie('XSRF-TOKEN');
    if (csrf) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = '_csrf';
      input.value = csrf;
      form.appendChild(input);
    }

    document.body.appendChild(form);
    this.userSubject.next(null);
    form.submit();
  }

  private readCookie(name: string): string | null {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }
}
