import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../interface/contact.interface';
import { StateFormatPipe } from '../pipes/state-format.pipe';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [CommonModule, StateFormatPipe],
  templateUrl: './contact-detail.component.html',
  styleUrl: './contact-detail.component.css',
})
export class ContactDetailComponent {
  @Input() contact: Contact | null = null;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
