import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DateUtilsService {
  getMonth(date: string): number {
    return new Date(date).getMonth() + 1;
  }
}
