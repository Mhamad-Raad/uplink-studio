// Cloudflare Pages Function: POST /api/contact. The logic and its tests live in src/server/contact.ts.
import { handleContact, type Env } from "../../src/server/contact";

type Context = { request: Request; env: Env };

export const onRequest = ({ request, env }: Context) => handleContact(request, env);
