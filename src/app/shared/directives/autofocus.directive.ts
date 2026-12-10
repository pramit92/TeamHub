import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Focuses the host element once it has been rendered. */
@Directive({ selector: '[appAutofocus]' })
export class AutofocusDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef);
    afterNextRender(() => el.nativeElement.focus());
  }
}
