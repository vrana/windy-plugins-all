// Searches the code of all plugins and prints, for each plugin that matches,
// a link to create an issue in its repository and the matching code.
// Usage: node grep.mjs [--body-file <file>] <regex> [issue title]

import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const usage = 'Usage: node grep.mjs [--body-file <file>] <regex> [issue title]';
let args;
try {
	args = parseArgs({ allowPositionals: true, options: { 'body-file': { type: 'string' } } });
} catch (error) {
	console.error(`${error.message}\n${usage}`);
	process.exit(2);
}
const [pattern, title = `Replace ${pattern}`] = args.positionals;
if (!pattern || args.positionals.length > 2) {
	console.error(usage);
	process.exit(2);
}
const body = args.values['body-file'] ? (await readFile(args.values['body-file'], 'utf8')).trimEnd() : '';
const maxUrlLength = 8000; // GitHub rejects longer URLs
const regex = new RegExp(pattern);
const globalRegex = new RegExp(pattern, 'g');
const maxLineLength = 200; // longer lines (minified code) are printed only around the match
const context = 80;
const maxSnippets = 10; // per plugin

const pluginsDir = 'plugins';
const catalog = JSON.parse(await readFile('plugins.json', 'utf8'));

function issueUrl(repository) {
	const match = /^(?:git\+)?https?:\/\/(?:www\.)?(github\.com|gitlab\.com)\/([^/]+)\/([^/#?]+)/.exec(repository ?? '');
	if (!match) {
		return null;
	}
	const [, host, owner, repo] = match;
	const path = `${owner}/${repo.replace(/\.git$/, '')}`;
	const params = host === 'github.com'
		? { title, body }
		: { 'issue[title]': title, 'issue[description]': body };
	const query = Object.entries(params)
		.filter(([, value]) => value)
		// encodeURIComponent keeps ( ) ' and *, which break links in Markdown, HTML attributes and some terminals.
		.map(([key, value]) => `${key}=${encodeURIComponent(value).replace(/[()'*]/g, char => `%${char.charCodeAt(0).toString(16).toUpperCase()}`)}`)
		.join('&');
	return host === 'github.com'
		? `https://github.com/${path}/issues/new?${query}`
		: `https://gitlab.com/${path}/-/issues/new?${query}`;
}

function snippets(line) {
	if (line.length <= maxLineLength) {
		return [line.trim()];
	}
	return Array.from(line.matchAll(globalRegex), match => {
		const start = Math.max(0, match.index - context);
		const end = Math.min(line.length, match.index + match[0].length + context);
		return (start > 0 ? '…' : '') + line.slice(start, end) + (end < line.length ? '…' : '');
	});
}

async function readJson(path) {
	try {
		return JSON.parse(await readFile(path, 'utf8'));
	} catch {
		return {};
	}
}

const encodedLength = encodeURIComponent(title).length + encodeURIComponent(body).length;
if (encodedLength > maxUrlLength - 200) {
	console.error(`Warning: the title and body are ${encodedLength} characters encoded; links over ${maxUrlLength} characters may not open.`);
}

let found = 0;
for (const plugin of [...catalog].sort((a, b) => a.name.localeCompare(b.name))) {
	const dir = join(pluginsDir, plugin.name.replace(/^windy-plugin-/, ''));
	const files = await readdir(dir).catch(() => []);
	const results = [];
	for (const file of files.filter(file => /\.js$/.test(file))) {
		const lines = (await readFile(join(dir, file), 'utf8')).split('\n');
		lines.forEach((line, i) => {
			if (regex.test(line)) {
				for (const snippet of snippets(line)) {
					results.push(`${file}:${i + 1}: ${snippet}`);
				}
			}
		});
	}
	if (!results.length) {
		continue;
	}
	found++;
	// plugin.json has the repository as the author wrote it; the catalog sometimes mangles it.
	const pluginJson = await readJson(join(dir, 'plugin.json'));
	const repository = pluginJson.repository || plugin.repository;
	console.log(`\n${plugin.name} ${plugin.version}${plugin.status === 'published' ? '' : ` (${plugin.status})`}`);
	console.log(`  ${issueUrl(repository) ?? `no issue tracker (repository: ${repository || 'none'}); author: ${plugin.communityProfileUrl}`}`);
	for (const result of results.slice(0, maxSnippets)) {
		console.log(`  ${result}`);
	}
	if (results.length > maxSnippets) {
		console.log(`  … and ${results.length - maxSnippets} more`);
	}
}
console.log(`\n${found} plugin(s) found.`);
