import { Component } from '@angular/core';
import { NotificationsComponent } from './notifications/notifications.component';
import { ActivitiesComponent } from './activities/activities.component';
import { RecentContactsComponent } from './recent-contacts/recent-contacts.component';

@Component({
  selector: 'app-right-sidebar',
  standalone: true,
  imports: [NotificationsComponent, ActivitiesComponent, RecentContactsComponent],
  templateUrl: './right-sidebar.component.html',
  styleUrl: './right-sidebar.component.scss'
})
export class RightSidebarComponent {

}
