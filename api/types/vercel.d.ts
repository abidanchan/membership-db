import { IncomingMessage, ServerResponse } from 'http';

declare module '@vercel/node' {
  export interface VercelRequest extends IncomingMessage {
    query: Record<string, string | string[]>;
    cookies: Record<string, string>;
    body?: unknown;
  }

  export interface VercelResponse extends ServerResponse {
    status: (statusCode: number) => VercelResponse;
    json: (body: unknown) => VercelResponse;
  }
}
