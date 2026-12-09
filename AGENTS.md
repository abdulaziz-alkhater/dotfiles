# AGENTS.md

macOS-only **dotfiles** repo. It used to be shared with Linux/Omarchy machines; that stack was deleted in commit `4ae3ba1` and the remaining Linux-era packages (`zshrc/`, top-level `kanata/`, `scripts/`) were removed in a follow-up cleanup. Mostly config, not code — there is no build/test harness. Read this before editing.

## Layout & deploy

- **Repo root mirrors `$HOME`.** Each top-level dir is a deploy unit whose contents are `$HOME`-relative paths: `nvim/.config/nvim/init.lua` → `~/.config/nvim/init.lua`, `mac/.zshrc` → `~/.zshrc`.
- **Deploy is manual via GNU Stow** — no installer, Makefile, CI, or hooks. Contents start with `.config`/`.zshrc`, so Stow needs `--dotfiles`: run `stow --dotfiles --target="$HOME" <pkg>` from the repo root, by hand.
- **The live view is `~/.config`** — a dir of relative symlinks into this repo (`~/.config/AGENTS.md` documents which entries are symlinked vs local-only). Editing a symlinked file here edits the live file directly — no redeploy step. New files/dirs need re-stowing or a manual symlink.
- **Edits don't take effect until the owning app/service reloads or restarts.**

## What's live on this machine

- `~/.zshrc` → `mac/.zshrc` (Zinit, oh-my-posh `negligible` theme, fzf-tab, eza aliases).
- `~/.config/` symlinks: `aerospace`, `fastfetch`, `kanata`, `kitty`, `nvim`, `oh-my-posh`, `tmux`, `yazi`, `zed` — note `aerospace`/`kanata` come from the `mac/` package. `opencode` is NOT symlinked into this repo anymore (see below).
- **OpenCode**: config moved out of this repo on 2026-12-08 into the standalone **`opencode-config`** repo (github: `abdulaziz-alkhater/opencode-config`, private). It is cloned at `~/src/opencode-config` and `~/.config/opencode` symlinks there; it syncs across mac/Linux via git (event-driven watcher + trantor bare remote fan-out). The old `opencode/` package (and its `opencode.json` localhost variant) is gone from this repo — history/backup: `~/backups/opencode-sync-migration-2026-12-08/`.

## Not deployed here (kept, but dormant)

- `avatar/` (6.7 MB `.face`) and `leaf/` (terminal-UI config) — neither is stowed on this Mac (`~/.face` and `~/.config/leaf` don't exist; `leaf` isn't on PATH).

## Footguns

- **`mac/.zshrc` leaks Linux paths**: its PATH line still contains `/home/abdulaziz/.local/bin` alongside the macOS entries. Harmless but wrong — fix it if you touch that line.
- **Kanata runs as a root LaunchDaemon**: `/Library/LaunchDaemons/com.example.kanata.plist` (staged from `~/configs/`), currently running `/opt/homebrew/bin/kanata -c ~/.config/kanata/keychron-K3-Max.kbd --port 10000 --debug`. The repo's `mac/.config/kanata/com.example.kanata.plist` is **stale** (points at `~/.cargo/bin/kanata` + `mac2.kbd`) — don't trust it as what runs. `.kbd` files are per-keyboard; only the daemon's `-c` target counts. Switching configs = edit the daemon plist (root) + `sudo launchctl bootout system/com.example.kanata` → `bootstrap`; `KeepAlive` restarts kanata on any exit.
- **Vendored / tool-managed — don't hand-edit or commit**: `kitty/.config/kitty/kitty-themes/` (vendored upstream clone, tracked), `tmux/.config/tmux/plugins/` (gitignored; TPM itself lives at `~/.tmux/plugins/tpm`), `yazi/.config/yazi/{flavors,plugins}/` (fetched by `ya pack`, pinned in `package.toml` by rev+hash) — except `moss.yazi`, which is a custom theme.
- **`rex/` package is older than live**: `~/.config/rex` is a real local dir that has diverged from the repo's `rex/` copy. Don't assume the repo copy is what runs.
- **oh-my-posh**: the live zshrc uses the built-in `negligible` theme; the repo's `oh-my-posh/.config/oh-my-posh/themes/abdulaziz.json` is only referenced from a commented-out line.

## Verify / commit

- No test/lint/build/CI steps. Verify by reloading the owning app and inspecting.
- Lua (nvim): `stylua` per `nvim/.config/nvim/stylua.toml` (2-space, 120-col) — not installed on this machine right now; `brew install stylua` if needed. Then `:checkhealth` inside Neovim.
- Shell: `zsh -n <file>` is the cheap smoke test.
- Commits: conventional prefixes (`feat:`/`fix:`) — history is mixed, nothing enforces it.
- **"Moss"** is the user's custom theme, reused across tools: nvim `colors/moss.lua`, zed `themes/moss.json`, yazi `flavors/moss.yazi`, `rex` themes, `leaf/moss.toml`. A `moss-theme` skill exists.
- Per-tool guidance: `nvim/.config/nvim/CLAUDE.md` (LazyVim/plugin patterns) is current — consult it before rewriting nvim config.
