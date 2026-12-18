// Sends the old addresses to lizmartstudio.com and serves the site's files
// for everything else. Preview addresses (anything else on workers.dev) are
// left alone so branch previews keep working.
const PRIMARY = "lizmartstudio.com";
const REDIRECT_HOSTS = new Set([
  "www.lizmartstudio.com",
  "anas-art.zacharylinsenman101.workers.dev",
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (REDIRECT_HOSTS.has(url.hostname)) {
      url.protocol = "https:";
      url.hostname = PRIMARY;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
