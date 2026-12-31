# Check formatting in GitHub Actions

GitHub Actions checks the formatting of every pull request and every push to `main`. We'd already managed to have `task check` fail on a clean checkout. Having a formatter in the Brewfile hadn't meant anyone ran it.

We first pinned Prettier in the workflow to match the copy at home. Dependabot couldn't see the version in a shell command and Homebrew kept moving, so we let both follow the latest release. A new release could then turn a green check red without a change here.

Superseded by [ADR 0010](0010-check-locally.md).

## Considered Options

- **Leave the check to the author.** One less place to run Prettier, and no check on a change whose author forgot.
