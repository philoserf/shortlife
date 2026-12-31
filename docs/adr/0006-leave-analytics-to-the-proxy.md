# Leave analytics to the proxy

Cloudflare adds the beacon in front of the site. This replaces [ADR 0005](0005-count-visits.md). We took the script out of the file and kept the promise about personal data.

Open the file on its own and it makes no requests. Visit the site and the same script can still run. What reaches a visitor now depends on the zone settings.

Superseded by [ADR 0012](0012-block-the-beacon.md).

## Considered Options

- **Keep the beacon in the file.** We could see it in the checkout, but the proxy already supplied it.
