import { HttpEventType, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_BASE_URL } from '@core/config/api.config';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpContributionRepository } from './http-contribution.repository';

describe('HttpContributionRepository (proof)', () => {
  let repository: HttpContributionRepository;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        HttpContributionRepository,
        { provide: API_BASE_URL, useValue: '/api/v1' },
      ],
    });
    repository = TestBed.inject(HttpContributionRepository);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('reports upload progress and maps response to PaymentProof', async () => {
    const file = new File(['hello'], 'receipt.png', { type: 'image/png' });
    const progressValues: number[] = [];

    const promise = repository.uploadProof(15, file, (pct) => progressValues.push(pct));

    const req = httpMock.expectOne('/api/v1/contributions/15/proof');
    expect(req.request.method).toBe('POST');
    expect(req.request.reportProgress).toBe(true);

    req.event({ type: HttpEventType.UploadProgress, loaded: 5, total: 10 });
    req.flush({
      filename: 'receipt.png',
      contentType: 'image/png',
      sizeBytes: 5,
      uploadedAt: '2026-12-07T14:00:00Z',
    });

    const result = await promise;
    expect(progressValues).toEqual([50]);
    expect(result.filename).toBe('receipt.png');
    expect(result.isImage()).toBe(true);
  });

  it('maps 413 error to French size error message', async () => {
    const file = new File(['hello'], 'huge.png', { type: 'image/png' });
    const promise = repository.uploadProof(15, file);

    const req = httpMock.expectOne('/api/v1/contributions/15/proof');
    req.flush({ detail: 'Too large' }, { status: 413, statusText: 'Payload Too Large' });

    await expect(promise).rejects.toThrow('taille maximale autorisée de 5 Mo');
  });
});
