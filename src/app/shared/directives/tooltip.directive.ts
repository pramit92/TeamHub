import { Directive, input } from '@angular/core';

/** Lightweight CSS tooltip (see `[data-tooltip]` in styles/_components.scss). */
@Directive({
  selector: '[appTooltip]',
  host: {
    '[attr.data-tooltip]': 'appTooltip() || null',
    '[attr.aria-label]': 'appTooltip() || null',
  },
})
export class TooltipDirective {
  readonly appTooltip = input<string>('');
}
