import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContributionsFacade } from '@features/contributions/application/facades/contributions.facade';
import { ProofViewModel } from '@features/contributions/application/models/contribution-view.model';
import { ProgressBarComponent } from '@shared/ui/progress-bar/progress-bar.component';

@Component({
  selector: 'app-proof-uploader',
  imports: [MatButtonModule, MatIconModule, ProgressBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './proof-uploader.component.html',
  styleUrl: './proof-uploader.component.scss',
})
export class ProofUploaderComponent implements OnDestroy {
  protected readonly facade = inject(ContributionsFacade);

  readonly contributionId = input.required<number>();
  readonly existingProof = input<ProofViewModel | null>(null);
  readonly autoUpload = input<boolean>(true);

  readonly fileSelected = output<File | null>();
  readonly uploaded = output<void>();
  readonly deleted = output<void>();

  protected readonly isDragging = signal(false);
  protected readonly previewFile = signal<File | null>(null);
  protected readonly previewImageUrl = signal<string | null>(null);
  protected readonly localError = signal<string | null>(null);

  protected openFilePicker(inputEl: HTMLInputElement): void {
    inputEl.value = '';
    inputEl.click();
  }

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(true);
  }

  protected onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
    const file = event.dataTransfer?.files.item(0);
    if (file) {
      void this.handleFile(file);
    }
  }

  protected onFileInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const file = target.files?.item(0);
    if (file) {
      void this.handleFile(file);
    }
  }

  protected clearLocalFile(): void {
    this.revokePreviewUrl();
    this.previewFile.set(null);
    this.localError.set(null);
    this.fileSelected.emit(null);
  }

  protected async onRemoveExisting(): Promise<void> {
    const ok = await this.facade.deleteProof(this.contributionId());
    if (ok) {
      this.deleted.emit();
    }
  }

  protected formatBytes(size: number): string {
    if (size < 1024) {
      return `${size} o`;
    }
    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} Ko`;
    }
    return `${(size / (1024 * 1024)).toFixed(2)} Mo`;
  }

  ngOnDestroy(): void {
    this.revokePreviewUrl();
  }

  private async handleFile(file: File): Promise<void> {
    this.localError.set(null);
    this.facade.clearProofError();

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type)) {
      this.localError.set('Format non supporté. Formats acceptés : JPEG, PNG, WEBP ou PDF.');
      return;
    }
    if (file.size <= 0 || file.size > 5 * 1024 * 1024) {
      this.localError.set('Le fichier doit être non vide et inférieur à 5 Mo.');
      return;
    }

    this.revokePreviewUrl();
    this.previewFile.set(file);
    if (file.type.startsWith('image/')) {
      this.previewImageUrl.set(URL.createObjectURL(file));
    }

    if (this.autoUpload()) {
      const saved = await this.facade.uploadProof(this.contributionId(), file);
      if (saved) {
        this.uploaded.emit();
      }
    } else {
      this.fileSelected.emit(file);
    }
  }

  private revokePreviewUrl(): void {
    const current = this.previewImageUrl();
    if (current) {
      URL.revokeObjectURL(current);
      this.previewImageUrl.set(null);
    }
  }
}
