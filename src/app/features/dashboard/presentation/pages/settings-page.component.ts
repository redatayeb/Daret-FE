import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateService } from '@core/i18n/translate.service';
import { AppLocale } from '@core/i18n/translations';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { CardHeaderComponent } from '@shared/ui/card/card-header.component';
import { CardComponent } from '@shared/ui/card/card.component';

@Component({
  selector: 'app-settings-page',
  imports: [TranslatePipe, CardComponent, CardHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.scss',
})
export class SettingsPageComponent {
  protected readonly translate = inject(TranslateService);

  protected readonly languages: readonly { code: AppLocale; label: string }[] = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية (RTL)' },
  ];
}
