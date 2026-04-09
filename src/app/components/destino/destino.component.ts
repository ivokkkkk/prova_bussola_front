import { Component, OnInit } from '@angular/core';
import { DestinoService } from '../../services/destino.service';
import { ViagemService } from '../../services/viagem.service';

@Component({
  selector: 'app-destino',
  templateUrl: './destino.component.html'
})
export class DestinoComponent implements OnInit {
  destinos: any[] = [];
  viagens: any[] = [];
  destino: any = { id: null, nome: '', viagem: { id: null } };

  constructor(private service: DestinoService, private viagemService: ViagemService) {}

  ngOnInit() {
    this.findAll();
    this.viagemService.findAll().subscribe(r => this.viagens = r);
  }

  findAll() {
    this.service.findAll().subscribe(r => this.destinos = r);
  }

  save() {
    const acao = this.destino.id
      ? this.service.update(this.destino)
      : this.service.save(this.destino);
    acao.subscribe(() => {
      this.limpar();
      this.findAll();
    });
  }

  editar(d: any) {
    this.destino = { ...d, viagem: d.viagem ? { id: d.viagem.id } : { id: null } };
  }

  deleteById(id: number) {
    this.service.deleteById(id).subscribe(() => this.findAll());
  }

  limpar() {
    this.destino = { id: null, nome: '', viagem: { id: null } };
  }
}