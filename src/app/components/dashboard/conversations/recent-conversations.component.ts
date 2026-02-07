import { Component } from '@angular/core';

@Component({
    selector: 'app-conversations',
    standalone: true,
    imports: [],
    templateUrl: './recent-conversations.component.html',
    styleUrl: './recent-conversations.component.scss'
})
export class RecentConversationsComponent {
    messages = [
        { sender: 'Geneva', time: '10:00', text: 'Hello!', type: 'received', avatar: 'https://i.pravatar.cc/150?u=geneva' },
        { sender: 'Dominic', time: '10:01', text: 'Hi, How are you? What about our next meeting?', type: 'sent', avatar: 'https://i.pravatar.cc/150?u=dominic' },
        { sender: 'Geneva', time: '10:01', text: 'Yeah everything is fine', type: 'received', avatar: 'https://i.pravatar.cc/150?u=geneva' },
        { sender: 'Dominic', time: '10:02', text: "Wow that's great", type: 'sent', avatar: 'https://i.pravatar.cc/150?u=dominic' }
    ];
}
