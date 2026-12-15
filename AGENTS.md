# AGENTS.md

This file provides guidance to coding agents working in this repository.

## Purpose

A mirror of the deployed code of every plugin in the Windy plugin catalog, so Windy developers can grep for API usage before changing or removing an API. There is no build, lint or test step.

## Updating

```sh
node update.mjs [path/to/plugins.json]   # default: ./plugins.json
```

`plugins.json` is the catalog as windy.com gets it; replace it with a fresh copy, run the script, commit. The script needs Node with global `fetch` and has no dependencies. A re-run with an unchanged catalog must leave `git status` clean.

## How update.mjs works

- For each catalog entry, it downloads `plugin.json` and `plugin.js` from the entry's `url` on windy-plugins.com. If there is no `plugin.js`, it downloads `plugin.min.js` instead. It writes them to `plugins/<name>/`, where `<name>` is the catalog name without the `windy-plugin-` prefix.
- Each plugin directory is deleted and rewritten. Directories of plugins no longer in the catalog are removed.
- Catalog data is untrusted. Entries with a `name` that is not `^[\w.-]+$`, or a `url` that is not `https://`, are skipped.

## Design decisions

- Code comes from the deployed bundle, not from the catalog's `repository` field. The bundle is what actually runs against the Windy API, and many `repository` values are missing, private, mistyped or point to the template repo.
- Source maps (`plugin.js.map`, available for most plugins) are deliberately not fetched for now.
- `.gitattributes` has `* -text` so files are stored byte-for-byte as served, without line-ending conversion. Keep it.

## Grepping for API usage

The build rewrites Windy imports to globals and keeps the original as a comment:

```js
// transformCode: import { map } from '@windy/map';
const { map } = W.map;
```

Minified builds and some others have only the `W.map` form, so search both, e.g. `git grep -n -e "@windy/store" -e "W\.store\b"`. Bundles include library code (Svelte runtime etc.), so not every hit is plugin code.

`node grep.mjs [--body-file <file>] [--create] <regex> [issue title]` searches the `.js` files of each plugin and prints a prefilled new-issue link (GitHub or GitLab; title defaults to `Replace <regex>`, description is the file's content) plus the matches. The option is named like `gh issue create --body-file`. It warns when the encoded title and body approach 8000 characters, the URL length GitHub accepts. Lines over 200 characters are printed only ±80 characters around each match, at most 10 snippets per plugin. It takes `repository` from the plugin's own `plugin.json` rather than from `plugins.json`, because the catalog mangles some URLs (`www.github.com` becomes `wwwhub.com`). Plugins without a GitHub or GitLab repository get the author's community profile link instead. With `--create`, it asks on stdin before filing each GitHub issue with `gh issue create` (several plugins can share a repository; each repository is asked once) and skips repositories that already have an issue with the exact title, so re-runs are safe. It needs an interactive terminal; end of input means quit.
