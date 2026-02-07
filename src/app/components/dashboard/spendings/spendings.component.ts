import { Component } from '@angular/core';

@Component({
    selector: 'app-spendings',
    standalone: true,
    imports: [],
    templateUrl: './spendings.component.html',
    styleUrl: './spendings.component.scss'
})
export class SpendingsComponent {
    spendings = [
        { name: 'SERVER', percentage: 20, color: '#1890FF' },
        { name: 'HOSTING', percentage: 40, color: '#52C41A' },
        { name: 'SERVICES', percentage: 15, color: '#F5222D' },
        { name: 'OTHERS', percentage: 15, color: '#FAAD14' }
    ];
}
