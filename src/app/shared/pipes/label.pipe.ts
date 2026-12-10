import { Pipe, PipeTransform } from '@angular/core';

const OVERRIDES: Record<string, string> = {
  todo: 'To do',
  review: 'In review',
};

/** Converts machine values to human labels: "in-progress" -> "In progress". */
@Pipe({ name: 'label' })
export class LabelPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';
    if (OVERRIDES[value]) return OVERRIDES[value];
    const text = value.replace(/[-_]+/g, ' ').trim();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}
