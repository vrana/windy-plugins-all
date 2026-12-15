# Windy plugins

The deployed code of all plugins from the Windy plugin catalog, in one place.

**Windy developers: before you change or remove an API, grep this repo to see which plugins use it.**

```sh
git grep -n -e "@windy/store" -e "W\.store\b"   # which plugins use a module
git grep -n "getFavs"                           # a specific function
```

To notify the authors, use `grep.mjs`. For each plugin that matches, it prints a link that opens a new issue in the plugin's repository with the title filled in, and the matching code (only the surroundings of the match on long minified lines):

```sh
node grep.mjs getLatLonInterpolator                           # title: Replace getLatLonInterpolator
node grep.mjs "W\.store\b" "Stop using W.store"               # regex and custom title
node grep.mjs --body-file issue.md getLatLonInterpolator       # also prefill the description
node grep.mjs --create --body-file issue.md getLatLonInterpolator  # file the issues with gh
```

With `--create`, it asks before filing each issue on GitHub with [gh](https://cli.github.com/) (`y` files it, `q` stops). It skips repositories that already have an issue with the same title, so it is safe to run again.

## Layout

- `plugins.json` – the catalog as windy.com gets it.
- `plugins/<name>/plugin.json` (`<name>` without the `windy-plugin-` prefix) – metadata of the deployed version (version, repository, commitSha).
- `plugins/<name>/plugin.js` – the deployed build from windy-plugins.com (`plugin.min.js` if no unminified build exists).

Imports of Windy modules are rewritten by the build to globals and kept as comments, so both forms are searchable:

```js
// transformCode: import { map } from '@windy/map';
const { map } = W.map;
```

Minified builds and some other builds have only the `W.map` form, so grep for both. The builds also contain bundled libraries (Svelte runtime etc.), so not every hit is plugin code.

## Updating

Replace `plugins.json` with the current catalog and run:

```sh
node update.mjs
```

The code is taken from windy-plugins.com rather than from each plugin's `repository`, because that is what actually runs against the Windy API, and many repositories are missing, private or out of date.

## License

The scripts and docs are under the [MIT license](LICENSE). The code in `plugins/` is not: each plugin is copyright its author and distributed under the author's own terms. It is mirrored here only so that Windy developers can check API usage.
