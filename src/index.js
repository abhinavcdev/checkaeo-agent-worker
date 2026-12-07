// CheckAEO agent Worker: serves a markdown twin of every page of your site to
// AI agents, generated on request. Attach it to your domain's route
// (e.g. example.com/*) and it sits in front of whatever hosts your site.
import { env } from "cloudflare:workers";
import { withAgentMarkdown } from "@checkaeo/agent";

// On a route, `fetch(req)` reaches your origin. Set ORIGIN only to try the
// Worker on its workers.dev URL against an existing site.
function origin(req) {
  if (!env.ORIGIN) return fetch(req);
  const u = new URL(req.url);
  return fetch(new Request(env.ORIGIN.replace(/\/$/, "") + u.pathname + u.search, req));
}

export default {
  fetch: withAgentMarkdown(origin, {
    apiKey: env.CHECKAEO_KEY || undefined, // optional: agent analytics in your CheckAEO dashboard
    ...(env.CHECKAEO_ENDPOINT ? { endpoint: env.CHECKAEO_ENDPOINT } : {}),
  }),
};
