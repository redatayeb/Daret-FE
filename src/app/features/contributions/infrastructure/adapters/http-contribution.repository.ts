import { HttpClient, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_BASE_URL } from '@core/config/api.config';
import { catchError, firstValueFrom, map, tap, throwError } from 'rxjs';
import { Contribution, DeclareContributionInput } from '../../domain/models/contribution.model';
import { ContributionRepository } from '../../domain/ports/contribution.repository';
import { PaymentProof } from '../../domain/value-objects/payment-proof.vo';
import {
  ContributionApiResponse,
  DeclareContributionApiRequest,
  ProofMetadataApiDto,
  RejectContributionApiRequest,
} from '../dto/contribution-api.dto';
import {
  mapContributionApiToDomain,
  mapProofApiToDomain,
} from '../mappers/contribution-api.mapper';

@Injectable()
export class HttpContributionRepository implements ContributionRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  async listRoundContributions(roundId: number): Promise<readonly Contribution[]> {
    const dtos = await firstValueFrom(
      this.http.get<readonly ContributionApiResponse[]>(
        `${this.apiBaseUrl}/rounds/${roundId}/contributions`,
      ),
    );
    return dtos.map(mapContributionApiToDomain);
  }

  async listMyContributions(groupId: number): Promise<readonly Contribution[]> {
    const dtos = await firstValueFrom(
      this.http.get<readonly ContributionApiResponse[]>(
        `${this.apiBaseUrl}/groups/${groupId}/me/contributions`,
      ),
    );
    return dtos.map(mapContributionApiToDomain);
  }

  async declare(contributionId: number, input: DeclareContributionInput): Promise<Contribution> {
    const body: DeclareContributionApiRequest = {
      note: input.note,
      paymentDate: input.paymentDate,
    };
    const dto = await firstValueFrom(
      this.http.post<ContributionApiResponse>(
        `${this.apiBaseUrl}/contributions/${contributionId}/declare`,
        body,
      ),
    );
    return mapContributionApiToDomain(dto);
  }

  async confirm(contributionId: number): Promise<Contribution> {
    const dto = await firstValueFrom(
      this.http.post<ContributionApiResponse>(
        `${this.apiBaseUrl}/contributions/${contributionId}/confirm`,
        {},
      ),
    );
    return mapContributionApiToDomain(dto);
  }

  async reject(contributionId: number, reason: string): Promise<Contribution> {
    const body: RejectContributionApiRequest = { reason };
    const dto = await firstValueFrom(
      this.http.post<ContributionApiResponse>(
        `${this.apiBaseUrl}/contributions/${contributionId}/reject`,
        body,
      ),
    );
    return mapContributionApiToDomain(dto);
  }

  async closeRound(roundId: number): Promise<void> {
    await firstValueFrom(
      this.http.post<void>(`${this.apiBaseUrl}/rounds/${roundId}/close`, {}),
    );
  }

  async uploadProof(
    contributionId: number,
    file: File,
    onProgress?: (percent: number) => void,
  ): Promise<PaymentProof> {
    const formData = new FormData();
    formData.append('file', file);

    const events$ = this.http
      .post<ProofMetadataApiDto>(
        `${this.apiBaseUrl}/contributions/${contributionId}/proof`,
        formData,
        { reportProgress: true, observe: 'events' },
      )
      .pipe(
        tap((event) => {
          if (event.type === HttpEventType.UploadProgress && onProgress) {
            const total = event.total ?? file.size;
            const percent = total > 0 ? Math.min(100, Math.round((event.loaded / total) * 100)) : 0;
            onProgress(percent);
          }
        }),
        catchError((err: unknown) => throwError(() => this.mapProofError(err))),
      );

    return new Promise<PaymentProof>((resolve, reject) => {
      events$.subscribe({
        next: (event) => {
          if (event.type === HttpEventType.Response && event.body) {
            resolve(mapProofApiToDomain(event.body));
          }
        },
        error: (err: unknown) => reject(err),
      });
    });
  }

  async downloadProof(contributionId: number): Promise<Blob> {
    return firstValueFrom(
      this.http
        .get(`${this.apiBaseUrl}/contributions/${contributionId}/proof`, {
          responseType: 'blob',
        })
        .pipe(
          map((blob) => blob),
          catchError((err: unknown) => throwError(() => this.mapProofError(err))),
        ),
    );
  }

  async deleteProof(contributionId: number): Promise<void> {
    await firstValueFrom(
      this.http
        .delete<void>(`${this.apiBaseUrl}/contributions/${contributionId}/proof`)
        .pipe(catchError((err: unknown) => throwError(() => this.mapProofError(err)))),
    );
  }

  private mapProofError(err: unknown): Error {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 413) {
        return new Error('Le fichier dépasse la taille maximale autorisée de 5 Mo.');
      }
      if (err.status === 400) {
        return new Error('Fichier invalide ou format non supporté (JPEG, PNG, WEBP, PDF).');
      }
      if (err.status === 403) {
        return new Error("Vous n'êtes pas autorisé à accéder à cette preuve.");
      }
      if (err.status === 409) {
        return new Error('Impossible de modifier la preuve : la cotisation est déjà confirmée.');
      }
    }
    return err instanceof Error ? err : new Error('Erreur lors du traitement de la preuve.');
  }
}
