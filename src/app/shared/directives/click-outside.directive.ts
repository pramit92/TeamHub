import { Directive, ElementRef, inject, output } from '@angular/core';

/** Emits when a click happens outside of the host element (menus, popovers). */
@Directive({
  selector: '[appClickOutside]',
  host: { '(document:click)': 'onDocumentClick($event)' },
})
export class ClickOutsideDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly appClickOutside = output<void>();

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target as Node)) {
      this.appClickOutside.emit();
    }
  }
}
