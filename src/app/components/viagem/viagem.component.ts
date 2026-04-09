import { Component, OnInit } from '@angular/core';
import { ViagemService } from '../../services/viagem.service';

@Component({
  selector: 'app-viagem',
  templateUrl: './viagem.component.html'
})
export class ViagemComponent implements OnInit {
  viagens: any[] = [];
  viagem: any = { id: null, nome: '', dataSaida: '', dataChegada: '', valor: null };

  constructor(private service: ViagemService) {}

  ngOnInit() { this.findAll(); }

  findAll() {
    this.service.findAll().subscribe(r => this.viagens = r);
  }

  save() {
    const acao = this.viagem.id
      ? this.service.update(this.viagem)
      : this.service.save(this.viagem);
    acao.subscribe(() => {
      this.limpar();
      this.findAll();
    });
  }

  editar(v: any) {
    this.viagem = { ...v };
  }

  deleteById(id: number) {
    this.service.deleteById(id).subscribe(() => this.findAll());
  }

  limpar() {
    this.viagem = { id: null, nome: '', dataSaida: '', dataChegada: '', valor: null };
  }
}