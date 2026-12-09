// Cloudflare Pages Function: POST /api/visit. The logic and its tests live in src/server/visit.ts.
import { handleVisit, type Env } from "../../src/server/visit";

type Context = { request: Request & { cf?: { city?: string; country?: string } }; env: Env };

export const onRequest = ({ request, env }: Context) => handleVisit(request, env, request.cf ?? {});
