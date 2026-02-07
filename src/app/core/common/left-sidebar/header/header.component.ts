import { Component, inject } from '@angular/core';
import { LayoutService } from '../../../services/layout.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  layoutService = inject(LayoutService);

  toggleSidebar() {
    this.layoutService.toggleRightSidebar();
  }
}
