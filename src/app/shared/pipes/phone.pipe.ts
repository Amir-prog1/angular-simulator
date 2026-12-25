import { Pipe, PipeTransform } from '@angular/core';

export type PhoneFormat = 'compact' | 'international' | 'national' | 'masked';

@Pipe({
  name: 'phone',
  standalone: true,
  pure: true,
})
export class PhonePipe implements PipeTransform {

  transform(phone: string, format: PhoneFormat = 'international'): string {
    const digits: string = phone.replace(/\D/g, '');

    if (digits.length !== 12) {
      return phone;
    }

    const countryCode: string = digits.slice(0, 2);
    const operatorCode: string = digits.slice(2, 5);
    const firstGroup: string = digits.slice(5, 8);
    const secondGroup: string = digits.slice(8, 10);
    const lastGroup: string = digits.slice(10, 12);

    switch (format) {
      case 'compact':
        return `+${digits}`;

      case 'international':
        return `+${countryCode} ${operatorCode} ${firstGroup} ${secondGroup} ${lastGroup}`;

      case 'national':
        return `${operatorCode} ${firstGroup} ${secondGroup} ${lastGroup}`;

      case 'masked':
        return `+${countryCode} ${operatorCode} *** ** ${lastGroup}`;

      default:
        return phone;
    }
  }

}