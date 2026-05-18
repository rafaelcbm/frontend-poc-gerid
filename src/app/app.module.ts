import { HTTP_INTERCEPTORS, HttpClientModule, HttpClientXsrfModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthInterceptor } from './core/auth.interceptor';
import { DesconectadoComponent } from './desconectado/desconectado.component';
import { AbrangenciaModalComponent } from './home/abrangencia-modal/abrangencia-modal.component';
import { HomeComponent } from './home/home.component';
import { ProtocoloComponent } from './protocolo/protocolo.component';
import { MaterialModule } from './shared/material.module';

@NgModule({
  declarations: [AppComponent, HomeComponent, AbrangenciaModalComponent, DesconectadoComponent, ProtocoloComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    HttpClientModule,
    HttpClientXsrfModule.withOptions({
      cookieName: 'XSRF-TOKEN',
      headerName: 'X-XSRF-TOKEN',
    }),
    MaterialModule,
    AppRoutingModule,
  ],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent],
})
export class AppModule {}
