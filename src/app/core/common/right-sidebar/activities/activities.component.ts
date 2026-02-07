import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Activity {
  avatar: string;
  action: string;
  time: string;
}

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activities.component.html',
  styleUrl: './activities.component.scss'
})
export class ActivitiesComponent {
  activities: Activity[] = [
    {
      avatar: 'CS',
      action: 'Changed the style.',
      time: 'Just now'
    },
    {
      avatar: 'NV',
      action: 'Released a new version.',
      time: '59 minutes ago'
    },
    {
      avatar: 'SB',
      action: 'Submitted a bug.',
      time: '12 hours ago'
    },
    {
      avatar: 'MP',
      action: 'Modified A data in Page X.',
      time: 'Today, 11:59 AM'
    },
    {
      avatar: 'DP',
      action: 'Deleted a page in Project X.',
      time: 'Feb 2, 2024'
    }
  ];
}

