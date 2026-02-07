import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Contact {
  name: string;
  avatar: string; // URL or initials
}

@Component({
  selector: 'app-recent-contacts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-contacts.component.html',
  styleUrl: './recent-contacts.component.scss'
})
export class RecentContactsComponent {
  contacts: Contact[] = [
    { name: 'Natali Craig', avatar: 'NC' },
    { name: 'Drew Cano', avatar: 'DC' },
    { name: 'Andi Lane', avatar: 'AL' },
    { name: 'Koray Okumus', avatar: 'KO' },
    { name: 'Kate Morrison', avatar: 'KM' },
    { name: 'Melody Macy', avatar: 'MM' }
  ];
}
