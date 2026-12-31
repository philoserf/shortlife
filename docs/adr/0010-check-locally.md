# Check locally before deploying

We run `task check` locally. This replaces [ADR 0003](0003-check-in-github-actions.md). The GitHub workflow went away with the other hosted automation. Pushing a change neither checks it here nor puts it on the site.

`task deploy` runs the same check before Wrangler uploads anything. That gives us one place to add a check. When we added the persistence tests after the formatting check, every deploy got them too. A reviewer still has to find out whether the author ran them.

## Considered Options

- **Keep GitHub Actions.** A reviewer could see a result on the pull request. We'd have a hosted workflow to maintain alongside the local tools.
