import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss'],
})
export class NavBarComponent {
  constructor(private router: Router) { }

  onNavBarLinkClick(route: string): void {
    this.router.navigateByUrl(route);
  }

  isRoute(route: string): boolean {
    return this.router.url.includes(route);
  }
}
