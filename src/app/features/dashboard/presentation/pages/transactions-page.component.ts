import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { DashboardFacade } from '@features/dashboard/application/facades/dashboard.facade';
import { FrenchDatePipe } from '@shared/pipes/french-date.pipe';
import { MadCurrencyPipe } from '@shared/pipes/mad-currency.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { CardHeaderComponent } from '@shared/ui/card/card-header.component';
import { CardComponent } from '@shared/ui/card/card.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';

@Component({
  selector: 'app-transactions-page',
  imports: [
    TranslatePipe,
    MadCurrencyPipe,
    FrenchDatePipe,
    CardComponent,
    CardHeaderComponent,
    EmptyStateComponent,
    SkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './transactions-page.component.html',
  styleUrl: './transactions-page.component.scss',
})
export class TransactionsPageComponent implements OnInit {
  protected readonly facade = inject(DashboardFacade);

  ngOnInit(): void {
    void this.facade.load();
  }
}
