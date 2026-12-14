import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ContributionsFacade } from '@features/contributions/application/facades/contributions.facade';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { SkeletonComponent } from '@shared/ui/skeleton/skeleton.component';

export interface ProofViewerDialogData {
  readonly contributionId: number;
  readonly filename: string;
  readonly isPdf: boolean;
}

@Component({
  selector: 'app-proof-viewer-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    SkeletonComponent,
    EmptyStateComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './proof-viewer-dialog.component.html',
  styleUrl: './proof-viewer-dialog.component.scss',
})
export class ProofViewerDialogComponent implements OnInit, OnDestroy {
  protected readonly data = inject<ProofViewerDialogData>(MAT_DIALOG_DATA);
  protected readonly facade = inject(ContributionsFacade);
  private readonly sanitizer = inject(DomSanitizer);

  private rawObjectUrl: string | null = null;
  protected readonly safeUrl = signal<SafeResourceUrl | null>(null);

  async ngOnInit(): Promise<void> {
    const blob = await this.facade.viewProof(this.data.contributionId);
    if (blob) {
      this.rawObjectUrl = URL.createObjectURL(blob);
      this.safeUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(this.rawObjectUrl));
    }
  }

  ngOnDestroy(): void {
    if (this.rawObjectUrl) {
      URL.revokeObjectURL(this.rawObjectUrl);
      this.rawObjectUrl = null;
    }
  }
}
