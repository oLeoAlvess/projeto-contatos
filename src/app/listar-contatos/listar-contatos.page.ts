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
  IonSpinner,
  IonButtons,
  IonIcon,
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { Contato } from '../models/contato';
import { ApiService } from '../service/api.service';
import { ContatosService } from '../service/firebase';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-listar-contatos',
  templateUrl: './listar-contatos.page.html',
  styleUrls: ['./listar-contatos.page.scss'],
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
    IonSpinner,
    RouterLink,
    IonButtons,
    IonIcon,
  ],
})
export class ListarContatosPage implements OnInit {
  contatos$!: Observable<Contato[]>;
  constructor(
    private apiService: ApiService,
    private contatosService: ContatosService
  ) {}

  ngOnInit() {
    this.contatos$ = this.apiService.getContato();
    this.contatos$ = this.contatosService.getContatos();
  }
}
