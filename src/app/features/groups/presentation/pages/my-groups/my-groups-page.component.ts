import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { SearchQueryService } from '@core/services/search-query.service';
import { MembershipFacade } from '@features/groups/application/facades/membership.facade';
import { MadCurrencyPipe } from '@shared/pipes/mad-currency.pipe';
import { TranslatePipe } from '@shared/pipes/translate.pipe';
import { AvatarGeneratedComponent } from '@shared/ui/avatar-generated/avatar-generated.component';
import { CardComponent } from '@shared/ui/card/card.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';
import { StatusChipComponent, StatusTone } from '@shared/ui/status-chip/status-chip.component';

type StatusFilter = 'ALL' | 'ACTIVE' | 'DRAFT' | 'COMPLETED';

@Component({
  selector: 'app-my-groups-page',
  imports: [
    RouterLink,
    MatButtonModule,
    MatIconModule,
    TranslatePipe,
    MadCurrencyPipe,
    CardComponent,
    AvatarGeneratedComponent,
    StatusChipComponent,
    EmptyStateComponent,
    SkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './my-groups-page.component.html',
  styleUrl: './my-groups-page.component.scss',
})
export class MyGroupsPageComponent implements OnInit {
  private readonly searchQuery = inject(SearchQueryService);
  protected readonly membershipFacade = inject(MembershipFacade);

  protected readonly selectedFilter = signal<StatusFilter>('ALL');

  protected readonly filters: readonly { value: StatusFilter; labelKey: string }[] = [
    { value: 'ALL', labelKey: 'groups.filterAll' },
    { value: 'ACTIVE', labelKey: 'groups.filterActive' },
    { value: 'DRAFT', labelKey: 'groups.filterDraft' },
    { value: 'COMPLETED', labelKey: 'groups.filterCompleted' },
  ];

  protected readonly filteredGroups = computed(() => {
    const filter = this.selectedFilter();
    const query = this.searchQuery.query().trim().toLowerCase();

    return this.membershipFacade.myGroups().filter((g) => {
      const matchesStatus = filter === 'ALL' || g.status === filter;
      const matchesQuery = !query || g.name.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  });

  ngOnInit(): void {
    void this.membershipFacade.loadMyGroups();
  }

  protected statusKey(status: string): string {
    switch (status) {
      case 'ACTIVE':
        return 'status.active';
      case 'COMPLETED':
        return 'status.completed';
      case 'CANCELLED':
        return 'status.cancelled';
      default:
        return 'status.draft';
    }
  }

  protected statusTone(status: string): StatusTone {
    switch (status) {
      case 'ACTIVE':
        return 'success';
      case 'COMPLETED':
        return 'info';
      case 'CANCELLED':
        return 'danger';
      default:
        return 'warning';
    }
  }
}
