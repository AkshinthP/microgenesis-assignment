import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Review {
    name: string;
    time: string;
    avatar: string;
    text: string;
    rating: number;
}

@Component({
    selector: 'app-customer-reviews',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './customer-reviews.component.html',
    styleUrl: './customer-reviews.component.scss'
})
export class CustomerReviewsComponent {
    reviews: Review[] = Array.from({ length: 20 }, (_, i) => ({
        name: 'Jons Sena',
        time: '2 days ago',
        avatar: 'assets/avatars/user1.png', // Placeholder
        text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text',
        rating: 4.5
    }));
}
