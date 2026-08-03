import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { DatePipe } from '@angular/common'; 

@Component({
  selector: 'app-admin',
  imports: [RouterLink, RouterLinkActive, FormsModule, DatePipe], 
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  abaAtiva: string = 'dashboard'; 
  modalAberto: boolean = false;
  menuUsuarioAberto: boolean = false;

  novoEvento = {
    nome: '',
    data: '',
    lote: '1º Lote', 
    preco: ''
  };

  listaDeEventos: any[] = [];

  mudarAba(nomeDaAba: string) {
    this.abaAtiva = nomeDaAba;
  }

  abrirModal() {
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
  }

  salvarEvento() {
    if (!this.novoEvento.nome.trim()) {
      alert('Por favor, preencha o nome do evento!');
      return;
    }

    this.listaDeEventos.push({ ...this.novoEvento });
    
    this.novoEvento = { nome: '', data: '', lote: '1º Lote', preco: '' };
    this.fecharModal();
  }

  deletarEvento(index: number) {
    const confirmar = confirm('Tem certeza que deseja remover este evento?');
    if (confirmar) {
      this.listaDeEventos.splice(index, 1);
    }
  }

  atualizarLote(index: number, novoLote: string) {
    this.listaDeEventos[index].lote = novoLote;
    console.log(`Lote atualizado para: ${novoLote}`);
  }

  // ======= FUNÇÃO ADICIONADA PARA CORRIGIR O ERRO TS2551 =======
  atualizarPrecoLote(index: number, novoPreco: string) {
    this.listaDeEventos[index].preco = novoPreco;
    console.log(`Preço atualizado para: R$ ${novoPreco}`);
  }
}