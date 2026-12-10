import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'progressbar',
    '[attr.aria-valuenow]': 'clamped()',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
  },
  template: `<span class="fill" [style.width.%]="clamped()" [style.background]="color()"></span>`,
  styles: `
    :host { display: block; height: 6px; border-radius: 999px; background: var(--surface-muted); overflow: hidden; }
    .fill { display: block; height: 100%; border-radius: inherit; transition: width 0.4s ease; }
  `,
})
export class ProgressBar {
  readonly value = input.required<number>();
  readonly color = input('var(--primary)');
  protected readonly clamped = computed(() => Math.min(100, Math.max(0, this.value())));
}
