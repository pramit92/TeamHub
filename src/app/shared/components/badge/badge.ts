import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LabelPipe } from '../../pipes/label.pipe';

/**
 * Colored pill for statuses and priorities. Colors are driven by the
 * `.badge--<value>` classes in styles/_components.scss.
 */
@Component({
  selector: 'app-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LabelPipe],
  template: `<span class="badge badge--{{ value() }}">{{ value() | label }}</span>`,
})
export class Badge {
  readonly value = input.required<string>();
}
