import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'plural',
  standalone: true,
  pure: true,
})
export class PluralPipe implements PipeTransform {

  transform(
    value: number | string,
    one: string,
    few: string,
    many: string,
  ): string {
    const numberValue: number = Number(value);

    if (!Number.isFinite(numberValue)) {
      return `${value} ${many}`;
    }

    const absoluteValue: number = Math.abs(Math.trunc(numberValue));
    const lastTwoDigits: number = absoluteValue % 100;
    const lastDigit: number = absoluteValue % 10;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return `${value} ${many}`;
    }

    if (lastDigit === 1) {
      return `${value} ${one}`;
    }

    if (lastDigit >= 2 && lastDigit <= 4) {
      return `${value} ${few}`;
    }

    return `${value} ${many}`;
  }

}