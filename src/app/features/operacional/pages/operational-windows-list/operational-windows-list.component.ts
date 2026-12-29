import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-operational-windows-list',
  templateUrl: './operational-windows-list.component.html',
  styleUrls: ['./operational-windows-list.component.css']
})
export class OperationalWindowsListComponent {
  filterOpen = false;

  constructor(private router: Router) {}

  novaJanela(): void {
    this.router.navigate(['/janelas-operacionais/nova']);
  }

  editarJanela(id: string): void {
    this.router.navigate(['/janelas-operacionais', id, 'editar']);
  }
}
