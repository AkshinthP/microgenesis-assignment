import { Component } from '@angular/core';

@Component({
    selector: 'app-traffic-website',
    standalone: true,
    imports: [],
    templateUrl: './traffic-by-website.component.html',
    styleUrl: './traffic-by-website.component.scss'
})
export class TrafficByWebsiteComponent {
    trafficData = [
        { name: 'Google', value: 80 },
        { name: 'YouTube', value: 60 },
        { name: 'Instagram', value: 40 },
        { name: 'Pinterest', value: 90 },
        { name: 'Facebook', value: 30 },
        { name: 'Twitter', value: 50 }
    ];
}
