// Next.js checks for NEXT_ prefix in digest to suppress logging
export class UnauthorizedError extends Error {
  readonly digest = 'NEXT_HTTP_ERROR_FALLBACK;401';

  constructor(message = 'Unauthorized') {
    super(message);
    this.name = 'UnauthorizedError';
  }
}
