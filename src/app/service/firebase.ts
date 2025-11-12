import { Injectable } from '@angular/core';
import {
  Firestore,
  collectionData,
  collection,
  addDoc,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Contato } from 'src/app/models/contato';

@Injectable({
  providedIn: 'root',
})
export class ContatosService {
  private contatosCollection;

  constructor(private firestore: Firestore) {
    this.contatosCollection = collection(this.firestore, 'contatos');
  }

  getContatos(): Observable<Contato[]> {
    return collectionData(this.contatosCollection, {
      idField: 'id',
    }) as Observable<Contato[]>;
  }

  addContato(contato: Partial<Contato>) {
    return addDoc(this.contatosCollection, contato);
  }
}
