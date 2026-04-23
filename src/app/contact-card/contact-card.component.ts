import { Component, Input, Output } from '@angular/core';
import { Contact } from '../interface/contact.interface';
import { NgClass, CommonModule } from '@angular/common';
import { EventEmitter } from '@angular/core';
import { StateFormatPipe } from '../pipes/state-format.pipe';

@Component({
  selector: 'app-contact-card',
  standalone: true,
  imports: [ NgClass, CommonModule, StateFormatPipe],
  templateUrl: './contact-card.component.html',
  styleUrl: './contact-card.component.css',
})
export class ContactCardComponent {
  @Input() contact!: Contact;
  @Output() stateChange = new EventEmitter<string>();
  @Output() selectContact = new EventEmitter<Contact>();

  viewDetail() { // Ya no necesita recibir el contacto por parámetro
    this.selectContact.emit(this.contact);
  }
  changeState() { // Usa la propiedad interna
    this.stateChange.emit(this.contact.email);
  }
}
