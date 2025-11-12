import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
} from '@ionic/angular/standalone';
import { Contato } from '../models/contato';
import { ContatosService } from '../service/firebase';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-adicionar',
  templateUrl: './adicionar.page.html',
  styleUrls: ['./adicionar.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    RouterLink,
  ],
})
export class AdicionarPage implements OnInit {
  contato: Partial<Contato> = { name: '', phone: '', email: '' };
  isSaving = false;
  contatos$!: Observable<Contato[]>;
  constructor(private contatosService: ContatosService) {}

  ngOnInit() {
    this.contatos$ = this.contatosService.getContatos();
  }
  async salvarContato() {
    if (!this.contato || !this.contato.name) {
      alert('Nome é obrigatório');
      return;
    }

    this.isSaving = true;
    try {
      await this.contatosService.addContato(this.contato);
      // limpar formulário
      this.contato = {};
      alert('Contato salvo com sucesso');
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar contato');
    } finally {
      this.isSaving = false;
    }
  }
}
