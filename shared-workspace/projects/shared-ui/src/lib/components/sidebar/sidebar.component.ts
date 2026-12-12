import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SidebarMenuItem {
  label: string;
  icon?: string;
  route?: string;
}

@Component({
  selector: 'shared-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

  @Input() appName = 'Application';

  @Input() menuItems: SidebarMenuItem[] = [];

  @Input() activeItem = 'Dashboard';

  @Output() menuClick = new EventEmitter<SidebarMenuItem>();

  selectMenu(item: SidebarMenuItem): void {
    this.activeItem = item.label;
    this.menuClick.emit(item);
  }
}