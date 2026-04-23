import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactListComponent } from './contact-list/contact-list.component';
import { Contact } from './interface/contact.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Gestor-de-contactos';

  selectedContact: Contact | null = null;

  openDetail(contact: Contact) {
    this.selectedContact = contact;
  }

  closeDetail() {
    this.selectedContact = null;
  }
}
