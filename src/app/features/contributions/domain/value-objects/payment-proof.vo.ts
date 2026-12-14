export class PaymentProof {
  private constructor(
    public readonly filename: string,
    public readonly contentType: string,
    public readonly size: number,
    public readonly uploadedAt: string,
  ) {}

  static of(params: {
    filename: string;
    contentType: string;
    size: number;
    uploadedAt: string;
  }): PaymentProof {
    return new PaymentProof(
      params.filename,
      params.contentType,
      params.size,
      params.uploadedAt,
    );
  }

  isImage(): boolean {
    return this.contentType.startsWith('image/');
  }

  isPdf(): boolean {
    return this.contentType === 'application/pdf';
  }

  formattedSize(): string {
    if (this.size < 1024) {
      return `${this.size} o`;
    }
    if (this.size < 1024 * 1024) {
      return `${(this.size / 1024).toFixed(1)} Ko`;
    }
    return `${(this.size / (1024 * 1024)).toFixed(2)} Mo`;
  }
}
