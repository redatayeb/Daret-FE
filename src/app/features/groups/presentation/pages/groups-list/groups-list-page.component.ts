import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';
import { GroupsFacade } from '@features/groups/application/facades/groups.facade';
import { GroupCardComponent } from '../../components/group-card/group-card.component';

@Component({
  selector: 'app-groups-list-page',
  imports: [RouterLink, MatButtonModule, MatIconModule, LoadingSpinnerComponent, GroupCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './groups-list-page.component.html',
  styleUrl: './groups-list-page.component.scss',
})
export class GroupsListPageComponent implements OnInit {
  protected readonly groupsFacade = inject(GroupsFacade);

  ngOnInit(): void {
    void this.groupsFacade.loadGroups();
  }
}
