# Keep the clock at one address

Shortlife stays at `https://shortlife.philoserf.com` whoever serves it. The browser keeps the device under that origin. When we left `philoserf.github.io/shortlife/`, a redirect could take someone to the new address but couldn't bring their device along.

We kept the address when we moved from GitHub Pages to a Cloudflare Worker. The Worker serves only `public/`, with preview URLs and `workers.dev` turned off. We use Wrangler locally too, so a file outside that directory is as unreachable there as it is on the site.

## Considered Options

- **Give the Worker another address.** Handy for a preview, but a clock programmed there would be invisible at the usual address.
- **Serve the checkout locally.** Our Python server did. It made files available that the Worker won't publish.
