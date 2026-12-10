import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthService } from '@core/auth/auth.service';
import { APP_CONFIG } from '@core/config/app-config';
import { NotificationService } from '@core/services/notification.service';
import { PreferencesService, UserPreferences } from '@core/services/preferences.service';
import { ThemeMode, ThemeService } from '@core/services/theme.service';
import { Avatar } from '@shared/components/avatar/avatar';
import { Badge } from '@shared/components/badge/badge';
import { ConfirmDialogService } from '@shared/components/confirm-dialog/confirm-dialog.service';
import { Icon } from '@shared/components/icon/icon';
import { PageHeader } from '@shared/components/page-header/page-header';
import { LabelPipe } from '@shared/pipes/label.pipe';

@Component({
  selector: 'app-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, Avatar, Badge, Icon, LabelPipe],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {
  protected readonly auth = inject(AuthService);
  protected readonly theme = inject(ThemeService);
  protected readonly prefs = inject(PreferencesService);
  protected readonly config = inject(APP_CONFIG);
  private readonly confirm = inject(ConfirmDialogService);
  private readonly notifications = inject(NotificationService);

  protected readonly themeModes: readonly ThemeMode[] = ['light', 'dark', 'system'];

  protected togglePref(key: keyof UserPreferences, checked: boolean): void {
    this.prefs.update({ [key]: checked });
  }

  protected resetPreferences(): void {
    this.confirm
      .confirm({
        title: 'Reset preferences?',
        message: 'Restore theme and workspace settings back to their default values.',
        confirmText: 'Reset',
      })
      .subscribe((ok) => {
        if (!ok) return;
        this.prefs.reset();
        this.theme.mode.set('system');
        this.notifications.info('Preferences restored to defaults.');
      });
  }
}
