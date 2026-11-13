# Tagging releases

| Tag | Commit | Notes |
|---|---|---|
| v0.1.0 | 4e396b6 | Remix baseline |
| v0.1.1 | 0719859 | Login fix |
| v0.2.0 | 8f50109 | Pivot to Amadivine |
| v1.0.0 | a2edfd9 | "Period." — notes in `v1.0.0.md` |

## Option A: on github.com (no terminal)
1. Repo → **Releases** → **Draft a new release**.
2. **Choose a tag** → type `v1.0.0` → **Create new tag on publish**.
3. **Target** → **Recent commits** → pick `a2edfd9` ("v1.0.0 'Period.'…").
4. Title `Amadivine. v1.0.0 — Period.`, paste `docs/releases/v1.0.0.md`, **Publish**.
5. Repeat for the older tags (title only is fine). Tick **Set as the latest release** only on v1.0.0.

## Option B: terminal (Windows: Git Bash or PowerShell)
```bash
git clone <your-repo-url> && cd <repo>
git tag -a v0.1.0 4e396b6 -m "Remix baseline"
git tag -a v0.1.1 0719859 -m "Login fix"
git tag -a v0.2.0 8f50109 -m "Pivot to Amadivine"
git tag -a v1.0.0 a2edfd9 -F docs/releases/v1.0.0.md
git push origin --tags
# optional, with GitHub CLI:
gh release create v1.0.0 --title "Amadivine. v1.0.0 — Period." --notes-file docs/releases/v1.0.0.md
```

## Verify the tag is the exact checkpoint
```bash
git rev-parse --short v1.0.0^{commit}   # must print a2edfd9
git show --stat v1.0.0 | head -20      # commit message "v1.0.0 'Period.'…"
git diff a2edfd9 v1.0.0                 # must print nothing
```
On GitHub, the release page shows the short commit next to the tag icon. It must read `a2edfd9`.
