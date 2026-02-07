import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Notification {
  icon: string;
  title: string;
  subtitle?: string;
  time: string;
}

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss'
})
export class NotificationsComponent {
  notifications: Notification[] = [
    {
      icon: '🐛',
      title: 'You fixed a bug.',
      subtitle: 'Just now',
      time: 'Just now'
    },
    {
      icon: '👤',
      title: 'New user registered.',
      subtitle: '59 minutes ago',
      time: '59 minutes ago'
    },
    {
      icon: '🐛',
      title: 'You fixed a bug.',
      subtitle: '12 hours ago',
      time: '12 hours ago'
    },
    {
      icon: '📻',
      title: 'Andi Lane subscribed to you.',
      subtitle: 'Today, 11:59 AM',
      time: 'Today, 11:59 AM'
    }
  ];
}

