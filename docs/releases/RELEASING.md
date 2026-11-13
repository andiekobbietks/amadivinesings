# Release, tag and rollback guide

This repository uses Git tags as immutable pointers to milestone commits. Keep work in branches, validate it, then tag the exact reviewed commit. Creating a GitHub Release is a separate action that attaches notes to a tag.

## Historical checkpoints

| Version | Commit | Description |
|---|---|---|
| `v0.1.0` | `4e396b6` | TheGurlStylez remix baseline |
| `v0.1.1` | `0719859` | Login-data fix |
| `v0.2.0` | `8f50109` | Pivot to Amadivine |
| `v1.0.0` | `3319552` | “Period.” brand milestone plus project North Star |
| `v1.1.0` | Not assigned yet | Only tag after validation and review |

### Resolving the duplicate v1.0.0 descriptions

The repository history contains two adjacent commits with the same “v1.0.0 'Period.'” subject:

- `a2edfd91d7d3262c7a373accde6a9c243d61101d` is the initial milestone commit.
- `3319552e6535e4185f3cdf6a91eb3d148933653f` is its direct child. A GitHub compare confirms it is one commit ahead and adds only `.lovable/north-star/north-star.md`.

The later commit is the complete checkpoint and is the intended target for `v1.0.0`. Do not tag the parent by mistake.

## Create the historical tags from the GitHub website

1. Open the repository on GitHub and select **Releases**.
2. Choose **Draft a new release**.
3. In **Choose a tag**, enter the version (for example `v1.0.0`) and choose **Create new tag**.
4. Set **Target** to the exact commit SHA in the table above. For v1.0.0, use `3319552e6535e4185f3cdf6a91eb3d148933653f`, not `a2edfd9`.
5. Use the matching notes file in `docs/releases/` as the release description.
6. Publish only after confirming the tag target shown by GitHub is the intended SHA.

Repeat for older milestones if you want every historical semantic version to have a GitHub tag and release. Keep v1.0.0 as the latest stable release until v1.1.0 has passed validation.

## Create the tags from a local clone (optional)

```bash
git clone https://github.com/andiekobbietks/amadivinesings.git
cd amadivinesings

git tag -a v0.1.0 4e396b6 -m "Amadivine project: remix baseline"
git tag -a v0.1.1 0719859 -m "Amadivine project: login fix"
git tag -a v0.2.0 8f50109 -m "Amadivine project: pivot to Amadivine"
git tag -a v1.0.0 3319552 -F docs/releases/v1.0.0.md

git push origin --tags
```

If a tag already exists, inspect it before attempting to move or replace it. Do not force-update a published release tag.

To create the GitHub Release after pushing the tag, use **Releases → Draft a new release**, choose the existing tag, and paste the corresponding notes file. With GitHub CLI:

```bash
gh release create v1.0.0 --title "Amadivine. v1.0.0 — Period." --notes-file docs/releases/v1.0.0.md
```

## Verify a tag points to the exact checkpoint

After creating the tag:

```bash
git rev-parse v1.0.0^{commit}
git show --no-patch --format=fuller v1.0.0
git diff --exit-code 3319552 v1.0.0
```

The first command must print:

```text
3319552e6535e4185f3cdf6a91eb3d148933653f
```

The diff command must exit successfully with no output. On GitHub, open the tag and confirm its commit SHA is the same.

## Reverting safely

For inspection without changing a branch:

```bash
git switch --detach v1.0.0
```

To create a new recovery branch at the checkpoint:

```bash
git switch -c recovery/from-v1.0.0 v1.0.0
```

A code rollback does not roll back data already stored in the configured backend. Back up and migrate persistent data separately before any backend changes.
