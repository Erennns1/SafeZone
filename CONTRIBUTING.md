# Contributing to SafeZone

## Workflow

1. **Pick an issue** from the [Issues](https://github.com/Erennns1/SafeZone/issues) tab and assign it to yourself.
2. **Update `main`** before starting:
   ```bash
   git checkout main
   git pull
   ```
3. **Create a branch** for your work:
   ```bash
   git checkout -b feature/short-description
   ```
4. **Commit small and often** with clear messages.
5. **Push your branch** and open a **Pull Request** into `main`.
6. **Another team member reviews** the PR. Merge only after approval.

> Never commit directly to `main`.

## Branch names

| Prefix | Use for | Example |
|---|---|---|
| `feature/` | New features | `feature/login` |
| `fix/` | Bug fixes | `fix/map-not-loading` |
| `docs/` | Documentation | `docs/setup-guide` |

## Commit messages

Write what the commit does, in the imperative:

- ✅ `Add street detail page`
- ✅ `Fix average score calculation`
- ❌ `update`, `asdf`, `final final 2`

## Before opening a Pull Request

- The app builds and runs without errors.
- You pulled the latest `main` and resolved any conflicts.
- No secrets (passwords, API keys, `.env` files) are committed.
