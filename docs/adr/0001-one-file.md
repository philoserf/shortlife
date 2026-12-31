# The whole clock fits in one file

Open `public/index.html` and the clock runs. The case, the screen, the program and the WHO figures travel together. There's nothing to build and no server to ask how much of a life has gone by.

The figures change at most about once a year. That's little to gain for making a working clock depend on a reply from elsewhere. The price is that a new set of figures takes a new copy of the page.

## Considered Options

- **Fetch the figures.** They could change independently of the page, but we'd need a network call for a table that fits in a few dozen lines.
- **Build the site with Jekyll.** GitHub Pages tried it. Two failed builds left an old clock on the site, so we turned the build off.
