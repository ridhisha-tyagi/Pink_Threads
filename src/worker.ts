import { handleApiRequest, type D1DatabaseLike } from './server/apiHandler';

export interface Env {
  ASSETS: {
    fetch(input: Request | string, init?: RequestInit): Promise<Response>;
  };
  DB?: D1DatabaseLike;
  RESEND_API_KEY?: string;
  OWNER_EMAIL?: string;
  RESEND_FROM_EMAIL?: string;
  NOTIFICATION_WEBHOOK_URL?: string;
  ADMIN_TOKEN?: string;
}

export interface ExecutionContextLike {
  waitUntil(promise: Promise<unknown>): void;
}

export default {
  async fetch(request: Request, env: Env, ctx?: ExecutionContextLike): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      return handleApiRequest(request, {
        DB: env.DB,
        RESEND_API_KEY: env.RESEND_API_KEY,
        OWNER_EMAIL: env.OWNER_EMAIL,
        RESEND_FROM_EMAIL: env.RESEND_FROM_EMAIL,
        NOTIFICATION_WEBHOOK_URL: env.NOTIFICATION_WEBHOOK_URL,
        ADMIN_TOKEN: env.ADMIN_TOKEN,
        waitUntil: ctx?.waitUntil ? (p) => ctx.waitUntil(p) : undefined,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
