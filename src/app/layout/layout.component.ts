import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  isAdminOpen = false;
  isWebsiteOpen = false;

  constructor(private router: Router) {}

  toggleAdminMenu() {
    this.isAdminOpen = !this.isAdminOpen;
  }

  toggleWebsiteMenu() {
    this.isWebsiteOpen = !this.isWebsiteOpen;
  }

  navigate(route: string) {
    this.router.navigate([route]);
    this.isAdminOpen = false;
    this.isWebsiteOpen = false;
  }
}
