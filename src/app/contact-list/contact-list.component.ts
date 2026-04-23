import { Component } from '@angular/core';
import { Contact } from '../interface/contact.interface';
import { ContactCardComponent } from '../contact-card/contact-card.component';
import { ContactDetailComponent } from '../contact-detail/contact-detail.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [ContactCardComponent, ContactDetailComponent, NgIf],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.css'
})
export class ContactListComponent {

  
   contactData: Contact[] = [{
    name: "Sebastian",
    surname: "Alban",
    email: "sebas@ejemplo.com",
    status: "Activo",
    date: "2023-05-02"
  },
  {
    name: "Alejandro",
    surname: "Curay",
    email: "alejandro@ejemplo.com",
    status: "Activo",
    date: "2023-01-02"
  },
  {
    name: "Alison",
    surname: "Raza",
    email: "alison@ejemplo.com",
    status: "Activo",
    date: "2023-04-07"
  },
  {
    name: "Abel",
    surname: "Vasquez",
    email: "abel@ejemplo.com",
    status: "Inactivo",
    date: "2023-01-05"
  },
  {
    name: "Byron",
    surname: "Raza",
    email: "byron@ejemplo.com",
    status: "Inactivo",
    date: "2023-06-01"
  }];
  /*
  readonly contactData: Contact[] = [];
  */

  selectedContact: Contact | null = null;

  changeState(email: string) {
    this.contactData = this.contactData.map(contact => {
      if (contact.email === email) {
        return {
          ...contact,
          status: contact.status === 'Activo' ? 'Inactivo' : 'Activo'
        };
      }
      return contact;
    });
  }

  // Función para abrir el detalle
  openDetail(contact: Contact) {
    this.selectedContact = contact;
  }

  // Función para cerrar y "devolver" la nota al tablero
  closeDetail() {
    this.selectedContact = null;
  }
}
