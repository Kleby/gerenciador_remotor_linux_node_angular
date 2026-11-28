import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { RouterModule } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  iconClass: string;
  badge?: string;
  badgeType?: 'warning' | 'critical' | 'info';
}

interface NavSection {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  sections: NavSection[] = [
    {
      title: 'Operacional',
      items: [
        {
          label: 'Dashboard',
          route: '/dashboard',
          iconClass: 'fas fa-chart-pie',
        },
        {
          label: 'Hosts & Endpoints',
          route: '/hosts',
          iconClass: 'fas fa-desktop',
        },
        { label: 'Servidores', route: '/servers', iconClass: 'fas fa-server' },
        {
          label: 'Rede & Tráfego',
          route: '/network',
          iconClass: 'fas fa-network-wired',
        },
      ],
    },
    {
      title: 'Diagnóstico & Suporte',
      items: [
        {
          label: 'Alertas',
          route: '/alerts',
          iconClass: 'fas fa-bell',
          badge: '1',
          badgeType: 'warning',
        },
        {
          label: 'Acesso Remoto',
          route: '/remote',
          iconClass: 'fas fa-laptop-house',
        },
        {
          label: 'Ferramentas de TI',
          route: '/tools',
          iconClass: 'fas fa-screwdriver',
        },
      ],
    },
    {
      title: 'Gerenciamento',
      items: [
        { label: 'Softwares', route: '/software', iconClass: 'fas fa-boxes' },
        {
          label: 'Implantação SO',
          route: '/deployment',
          iconClass: 'fas fa-compact-disc',
        },
        {
          label: 'Administração',
          route: '/admin',
          iconClass: 'fas fa-toolbox',
        },
      ],
    },
  ];
}
