import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stateFormat',
  standalone: true
})
export class StateFormatPipe implements PipeTransform {
  
  transform(value: string): string {
    if (!value) return '';

    return `${value.toUpperCase()}`;
  };
}

