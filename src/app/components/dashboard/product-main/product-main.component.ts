import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  name: string;
  avatar: string;
  date: string;
  amount: number;
  status: 'In Progress' | 'Complete' | 'Pending' | 'Approved' | 'Rejected';
}

@Component({
  selector: 'app-product-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-main.component.html',
  styleUrl: './product-main.component.scss'
})
export class ProductMainComponent {
  products: Product[] = [
    {
      name: 'ByeWind',
      avatar: 'BW',
      date: 'Jun 24, 2022',
      amount: 942.00,
      status: 'In Progress'
    },
    {
      name: 'Natali Craig',
      avatar: 'NC',
      date: 'Mar 10, 2022',
      amount: 891.00,
      status: 'Complete'
    },
    {
      name: 'Drew Cano',
      avatar: 'DC',
      date: 'Nov 10, 2022',
      amount: 409.00,
      status: 'Pending'
    },
    {
      name: 'Orlando Diggs',
      avatar: 'OD',
      date: 'Dec 20, 2022',
      amount: 953.00,
      status: 'Approved'
    },
    {
      name: 'Andi Lane',
      avatar: 'AL',
      date: 'Jul 25, 2022',
      amount: 907.00,
      status: 'Rejected'
    }
  ];

  getStatusClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'In Progress': 'status-progress',
      'Complete': 'status-complete',
      'Pending': 'status-pending',
      'Approved': 'status-approved',
      'Rejected': 'status-rejected'
    };
    return statusMap[status] || '';
  }
}

