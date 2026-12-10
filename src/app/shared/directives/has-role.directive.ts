import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { AuthService } from '@core/auth/auth.service';
import { UserRole } from '@core/models';

/**
 * Structural directive that renders its content only for the given role(s).
 *
 *   <button *appHasRole="['admin', 'manager']">Delete</button>
 */
@Directive({ selector: '[appHasRole]' })
export class HasRoleDirective {
  private readonly template = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly auth = inject(AuthService);

  readonly appHasRole = input.required<UserRole | UserRole[]>();
  private rendered = false;

  constructor() {
    effect(() => {
      const roles = ([] as UserRole[]).concat(this.appHasRole());
      const allowed = this.auth.hasRole(...roles);
      if (allowed && !this.rendered) {
        this.viewContainer.createEmbeddedView(this.template);
        this.rendered = true;
      } else if (!allowed && this.rendered) {
        this.viewContainer.clear();
        this.rendered = false;
      }
    });
  }
}
