# Count visits from the page

The page loads Cloudflare Web Analytics to count visits. The beacon adds a network request to a page that made none. It carries no device settings, so we narrowed the promise to what we could still say about the owner. Personal data stays in the browser.

Superseded by [ADR 0006](0006-leave-analytics-to-the-proxy.md).

## Considered Options

- **Leave the page alone.** No outside script to load, and no count from the page.
