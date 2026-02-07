import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LayoutService {
    // Signal to track sidebar visibility, default to true (visible)
    rightSidebarOpen = signal<boolean>(true);

    toggleRightSidebar() {
        this.rightSidebarOpen.update(value => !value);
    }
}
