import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TotalProjectsComponent } from './total-projects/total-projects.component';
import { TrafficByWebsiteComponent } from './traffic-website/traffic-by-website.component';
import { CustomerReviewsComponent } from './customer-reviews/customer-reviews.component';
import { SpendingsComponent } from './spendings/spendings.component';
import { TasksComponent } from './tasks/tasks.component';
import { RecentConversationsComponent } from './conversations/recent-conversations.component';
import { BestsellingComponent } from './bestselling/bestselling.component';
import { ProductMainComponent } from './product-main/product-main.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterOutlet,
    TotalProjectsComponent,
    TrafficByWebsiteComponent,
    CustomerReviewsComponent,
    SpendingsComponent,
    TasksComponent,
    RecentConversationsComponent,
    BestsellingComponent,
    ProductMainComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

}
