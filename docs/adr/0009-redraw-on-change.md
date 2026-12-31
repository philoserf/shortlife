# Redraw only what changes

The clock reads the time every animation frame and writes only the readings that changed. At seven decimal places the last digit of an 80-year life turns about once every two and a half seconds. The age line can go a day without changing.

We keep the last readings alongside the display. Blanking the screen has to clear those copies too, or programming the same device again can leave it blank.

## Considered Options

- **Rebuild the display every frame.** Simple, but in two seconds we counted 360 changes to the page where the new loop made none.
- **Set a timer for the last digit.** A shorter life ticks faster. One interval won't keep time with both.
