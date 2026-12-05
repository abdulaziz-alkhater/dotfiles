---
name: ghgrab-fetch
description: Fetch files from remote Git repos (GitHub, GitLab, Codeberg, Gitea, Forgejo) with ghgrab instead of git clone. Use whenever a task needs files, directories, or an overview of a remote repository — reading reference code, pulling examples, downloading subtrees — and a working tree or git history is NOT required.
---

# Fetch remote repos with ghgrab

Do NOT `git clone` unless the task genuinely needs a working tree or git history
(e.g. contributing changes back, running `git log`/`git blame`, building the
project in place). For everything else, use `ghgrab`.

Docs: https://github.com/abhixdd/ghgrab

## Workflow

1. **Inspect** the repository tree first:

   ```sh
   ghgrab agent tree <repo-url> --token auto
   ```

2. **Parse the JSON envelope.** Output is a stable envelope with
   `api_version`, `ok`, `command`, and either `data` or `error`. Check `ok`
   and read `data` (tree listing) or surface `error` to the user.

3. **Download only what you need** — never the whole repo unless asked:

   ```sh
   # Specific files/dirs
   ghgrab agent download <repo-url> <path> [<path> ...] --out . --cwd --no-folder --token auto

   # An explicit subtree
   ghgrab agent download <repo-url> --subtree <dir> --out . --cwd --no-folder --token auto
   ```

   Adjust `--out`, `--cwd`, and `--no-folder` to fit the task's target
   directory (drop `--cwd`/`--no-folder` when a repo-named subfolder is fine).

4. **Failure handling.** If `ghgrab` is not installed, or the command fails
   (missing binary, auth error, network error, `ok: false`), say so
   explicitly. Do NOT silently fall back to `git clone`. Only clone after
   telling the user ghgrab failed and getting confirmation, or when the task
   requires a working tree/history.

## Notes

- `--token auto` resolves credentials via `gh auth token` at runtime; also
  honors `GHGRAB_GITHUB_TOKEN` / `GITHUB_TOKEN` env vars.
- Repository browsing/downloading works for GitHub, GitLab, Codeberg, Gitea,
  and Forgejo URLs.
