class MockHeaders {
  private headers: Map<string, string> = new Map();

  constructor(init?: HeadersInit | MockHeaders) {
    if (init instanceof MockHeaders) {
      init.headers.forEach((value, key) => {
        this.headers.set(key, value);
      });
    } else if (init && typeof init === 'object') {
      Object.entries(init).forEach(([key, value]) => {
        this.set(key, value);
      });
    }
  }

  get(name: string): string | null {
    return this.headers.get(name.toLowerCase()) || null;
  }

  set(name: string, value: string): void {
    this.headers.set(name.toLowerCase(), value);
  }

  has(name: string): boolean {
    return this.headers.has(name.toLowerCase());
  }
}

class MockRequest {
  url: string;
  method: string;
  headers: MockHeaders;
  body: BodyInit | null;

  constructor(input: string | URL, init?: RequestInit) {
    this.url = input.toString();
    this.method = init?.method || 'GET';
    this.headers = new MockHeaders(init?.headers as HeadersInit | MockHeaders);
    this.body = init?.body || null;
  }

  async json() {
    return JSON.parse(this.body as string);
  }
}

class MockResponse {
  body: string | null;
  status: number;
  headers: MockHeaders;

  constructor(body?: BodyInit | null, init?: ResponseInit) {
    this.body = body as string | null;
    this.status = init?.status || 200;
    this.headers = new MockHeaders(init?.headers as HeadersInit | MockHeaders);
  }

  async json() {
    return JSON.parse(this.body as string);
  }

  async text() {
    return this.body;
  }

  static json(data: unknown, init?: ResponseInit): MockResponse {
    return new MockResponse(JSON.stringify(data), init);
  }
}

export function setupWebApiMocks() {
  global.Headers = MockHeaders as $IntentionalAny;
  global.Request = MockRequest as $IntentionalAny;
  global.Response = MockResponse as $IntentionalAny;
}
