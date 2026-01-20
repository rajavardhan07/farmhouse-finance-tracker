import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyService } from '../../services/api/property.service';
import { PropertyStateService } from '../../services/state/property-state.service';

@Component({
  selector: 'app-property-switcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './property-switcher.component.html',
  styleUrl: './property-switcher.component.css',
})
export class PropertySwitcherComponent {
  properties$ = this.propertyService.getAll();

  constructor(
    private propertyService: PropertyService,
    private state: PropertyStateService,
  ) {}

  change(id: string) {
    this.state.set(+id);
  }
}
