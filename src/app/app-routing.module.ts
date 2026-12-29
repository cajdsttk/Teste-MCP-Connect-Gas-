import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OperationalWindowsListComponent } from './features/operacional/pages/operational-windows-list/operational-windows-list.component';
import { OperationalWindowFormComponent } from './features/operacional/pages/operational-window-form/operational-window-form.component';

const routes: Routes = [
  { path: '', redirectTo: 'janelas-operacionais', pathMatch: 'full' },
  { path: 'janelas-operacionais', component: OperationalWindowsListComponent },
  { path: 'janelas-operacionais/nova', component: OperationalWindowFormComponent },
  { path: 'janelas-operacionais/:id/editar', component: OperationalWindowFormComponent },
  { path: '**', redirectTo: 'janelas-operacionais' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
