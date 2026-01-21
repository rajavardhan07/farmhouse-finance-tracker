import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { PropertySwitcherComponent } from './components/property-switcher/property-switcher.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, PropertySwitcherComponent, RouterOutlet],
  template: `
    <app-header />
    <app-property-switcher />
    <router-outlet />
  `,
})
export class AppComponent {}
