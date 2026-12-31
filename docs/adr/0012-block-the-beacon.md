# Block the analytics beacon

Shortlife's Content Security Policy blocks the Cloudflare Web Analytics beacon even when the zone adds it. This replaces [ADR 0006](0006-leave-analytics-to-the-proxy.md). Taking the beacon out of the file hadn't kept it out of the browser.

We give up that visit count. Inline code still runs, and scripts and connections to our own origin are allowed. That leaves Cloudflare's bot checks working. It also means we still trust the scripts the zone serves from our own address. They can read the same saved device we can.

## Considered Options

- **Rely on the zone settings.** The page could stay as it was, but the zone had already supplied a third-party script that wasn't in our file.
