# Let the clock run without storage

Shortlife keeps one device in this browser. If the browser won't remember it, the clock still runs. A blocked read used to throw before we could even show the panel. Now a failed read looks like an empty store.

A failed write is different. Program starts the clock but leaves the panel facing you so you can see that the settings didn't stick. Reset clears the running device even if it can't remove an earlier one, and warns you. Brightness has its own key and survives Reset.

## Considered Options

- **Use localStorage directly.** That worked until a browser refused site data and left the clock blank.
- **Ignore failed writes.** Our first guard did. The clock ran, but we told people their settings would persist even when we knew no such thing.
