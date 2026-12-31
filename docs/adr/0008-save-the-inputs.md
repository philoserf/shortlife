# Save only what the owner entered

We save the name, sex, birthday and country. Program and restore both pass those four through `derive()`, which makes a fresh object for the clock. The birth instant and lifespan belong to that object alone. A new table reaches an old device as soon as the page loads again.

An unfamiliar country gives us World. We leave the saved name of the country alone, so it works again if the entry comes back. There's no equivalent of World for a bad sex or a birthday we can't use. Those open the panel.

## Considered Options

- **Trust the saved device.** We did, until a missing country stopped the display and a bad birthday gave us `NaN.undefined%`.
- **Check on restore and fill in the object as we go.** That left three places parsing birthdays and the clock looking up the same expectancy every frame.
