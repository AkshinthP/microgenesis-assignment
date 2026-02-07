import { Component } from '@angular/core';

@Component({
    selector: 'app-total-projects',
    standalone: true,
    imports: [],
    templateUrl: './total-projects.component.html',
    styleUrl: './total-projects.component.scss'
})
export class TotalProjectsComponent {
    tabs = ['Total Users', 'Total Projects', 'Operating Status'];
    activeTab = 'Total Projects';
}
