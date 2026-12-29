import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-operational-window-form',
  templateUrl: './operational-window-form.component.html',
  styleUrls: ['./operational-window-form.component.css']
})
export class OperationalWindowFormComponent implements OnInit {
  form: FormGroup;
  editMode = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      tipo: ['', Validators.required],
      nome: ['', Validators.required],
      inicio: ['', Validators.required],
      fim: ['', Validators.required],
      vigenciaInicio: ['', Validators.required],
      vigenciaFim: ['', Validators.required],
      nominacaoInicio: ['', Validators.required],
      nominacaoReferenciaInicio: ['', Validators.required],
      nominacaoFim: ['', Validators.required],
      nominacaoReferenciaFim: ['', Validators.required],
      programacaoInicio: ['', Validators.required],
      programacaoReferenciaInicio: ['', Validators.required],
      programacaoFim: ['', Validators.required],
      programacaoReferenciaFim: ['', Validators.required],
      observacao: ['']
    });
  }

  ngOnInit(): void {
    this.editMode = this.route.snapshot.url.some(segment => segment.path === 'editar');
  }

  cancelar(): void {
    this.router.navigate(['/janelas-operacionais']);
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.router.navigate(['/janelas-operacionais']);
  }
}
