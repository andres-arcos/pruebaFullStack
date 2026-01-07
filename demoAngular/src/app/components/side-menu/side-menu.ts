import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

interface MenuItem {
  path: string;
  icon: string;
  label: string;
}

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="menu">
      <ul class="menu-list">
        <li *ngFor="let item of menuItems">
          <a 
            [routerLink]="item.path" 
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            <span class="material-icons">{{ item.icon }}</span>
            <span class="menu-label">{{ item.label }}</span>
          </a>
        </li>
      </ul>
    </nav>
  `,
  styleUrls: ['./side-menu.css']
})
export class SideMenu {
  menuItems: MenuItem[] = [
    { path: '/clientes', icon: 'people', label: 'Clientes' },
    { path: '/cuentas', icon: 'account_balance', label: 'Cuentas' },
    { path: '/movimientos', icon: 'swap_horiz', label: 'Movimientos' }
  ];
}
