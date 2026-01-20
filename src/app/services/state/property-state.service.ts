import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PropertyStateService {
  private selectedProperty$ = new BehaviorSubject<number>(1);

  set(id: number) {
    this.selectedProperty$.next(id);
  }

  get() {
    return this.selectedProperty$.asObservable();
  }
}
