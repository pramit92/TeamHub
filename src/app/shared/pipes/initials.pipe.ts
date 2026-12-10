import { Pipe, PipeTransform } from '@angular/core';

/** "Ananya Sharma" -> "AS" */
@Pipe({ name: 'initials' })
export class InitialsPipe implements PipeTransform {
  transform(name: string | null | undefined, max = 2): string {
    if (!name) return '?';
    return name
      .trim()
      .split(/\s+/)
      .slice(0, max)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }
}
