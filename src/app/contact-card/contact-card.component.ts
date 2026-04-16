import { Component, Input, Output } from '@angular/core';
import { Contact } from '../interface/contact.interface';
import { NgFor, NgIf, NgClass, CommonModule } from '@angular/common';
import { EventEmitter } from '@angular/core';
import { StateFormatPipe } from '../pipes/state-format.pipe';

@Component({
  selector: 'app-contact-card',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, CommonModule, StateFormatPipe],
  templateUrl: './contact-card.component.html',
  styleUrl: './contact-card.component.css'
})
export class ContactCardComponent {
  @Input() contactData: Contact[] = [];
  @Output() stateChange = new EventEmitter<string>();

  changeState(email: string){
    this.stateChange.emit(email);
  }
}
