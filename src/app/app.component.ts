import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LeftSidebarComponent } from './core/common/left-sidebar/left-sidebar.component';
import { HeaderComponent } from './core/common/left-sidebar/header/header.component';
import { RightSidebarComponent } from './core/common/right-sidebar/right-sidebar.component';
import { LayoutService } from './core/services/layout.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, LeftSidebarComponent, HeaderComponent, RightSidebarComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'microgenesis-assignment';
  layoutService = inject(LayoutService);
}
