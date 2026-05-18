import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DesconectadoComponent } from './desconectado/desconectado.component';
import { HomeComponent } from './home/home.component';
import { ProtocoloComponent } from './protocolo/protocolo.component';

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'protocolo', component: ProtocoloComponent },
  { path: 'desconectado', component: DesconectadoComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
