// Searches the code of all plugins and prints, for each plugin that matches,
// a link to create an issue in its repository and the matching code.
// With --create, it offers to file each GitHub issue with gh.
// Usage: node grep.mjs [--body-file <file>] [--create] <regex> [issue title]

import { execFile } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { parseArgs, promisify } from 'node:util';

const usage = 'Usage: node grep.mjs [--body-file <file>] [--create] <regex> [issue title]';
let args;
try {
	args = parseArgs({
		allowPositionals: true,
		options: { 'body-file': { type: 'string' }, create: { type: 'boolean' } },
	});
} catch (error) {
	console.error(`${error.message}\n${usage}`);
	process.exit(2);
}
const [pattern, title = `Replace ${pattern}`] = args.positionals;
if (!pattern || args.positionals.length > 2) {
	console.error(usage);
	process.exit(2);
}
const bodyFile = args.values['body-file'] && resolve(args.values['body-file']);
const body = bodyFile ? (await readFile(bodyFile, 'utf8')).trimEnd() : '';
const create = args.values.create;
if (create && !process.stdin.isTTY) {
	console.error('--create asks before filing each issue, so it needs an interactive terminal.');
	process.exit(2);
}
const maxUrlLength = 8000; // GitHub rejects longer URLs
const regex = new RegExp(pattern);
const globalRegex = new RegExp(pattern, 'g');
const maxLineLength = 200; // longer lines (minified code) are printed only around the match
const context = 80;
const maxSnippets = 10; // per plugin

const pluginsDir = 'plugins';
const catalog = JSON.parse(await readFile('plugins.json', 'utf8'));

/** @return {?{host: string, path: string}} path is owner/repo */
function parseRepository(repository) {
	const match = /^(?:git\+)?https?:\/\/(?:www\.)?(github\.com|gitlab\.com)\/([^/]+)\/([^/#?]+)/.exec(repository ?? '');
	return match && { host: match[1], path: `${match[2]}/${match[3].replace(/\.git$/, '')}` };
}

function issueUrl({ host, path }) {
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

const gh = (...ghArgs) => promisify(execFile)('gh', ghArgs).then(({ stdout }) => stdout.trim());
const ghError = error => (error.stderr || error.message).trim();
const rl = create && createInterface({ input: process.stdin });
const answers = rl && rl[Symbol.asyncIterator](); // keeps lines typed ahead; ends on end of input

async function ask(question) {
	process.stdout.write(question);
	const { value, done } = await answers.next();
	return done ? 'q' : value;
}
const handledRepos = new Set(); // several plugins can share a repository
let quit = false;

/** Asks whether to file the issue and files it, unless the repository already has an issue with this title. */
async function createIssue(path) {
	if (handledRepos.has(path)) {
		console.log(`  ${path} was handled above.`);
		return;
	}
	handledRepos.add(path);
	let existing;
	try {
		const issues = JSON.parse(await gh('issue', 'list', '--repo', path, '--state', 'all', '--limit', '100',
			'--search', `"${title.replace(/"/g, '')}" in:title`, '--json', 'title,url,state'));
		existing = issues.find(issue => issue.title === title);
	} catch (error) {
		console.log(`  Can't list issues of ${path}: ${ghError(error)}`);
		return;
	}
	if (existing) {
		console.log(`  Issue already exists (${existing.state.toLowerCase()}): ${existing.url}`);
		return;
	}
	const answer = (await ask(`  Create issue "${title}" in ${path}? [y/N/q] `)).trim().toLowerCase();
	if (answer === 'q') {
		quit = true;
	} else if (answer === 'y') {
		try {
			const url = await gh('issue', 'create', '--repo', path, '--title', title,
				...(bodyFile ? ['--body-file', bodyFile] : ['--body', '']));
			console.log(`  Created: ${url}`);
		} catch (error) {
			console.log(`  Failed: ${ghError(error)}`);
		}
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
	const repo = parseRepository(repository);
	console.log(`\n${plugin.name} ${plugin.version}${plugin.status === 'published' ? '' : ` (${plugin.status})`}`);
	console.log(`  ${repo ? issueUrl(repo) : `no issue tracker (repository: ${repository || 'none'}); author: ${plugin.communityProfileUrl}`}`);
	for (const result of results.slice(0, maxSnippets)) {
		console.log(`  ${result}`);
	}
	if (results.length > maxSnippets) {
		console.log(`  … and ${results.length - maxSnippets} more`);
	}
	if (create && repo?.host === 'github.com') {
		await createIssue(repo.path);
		if (quit) {
			break;
		}
	} else if (create && repo) {
		console.log('  gh can file issues only on GitHub; use the link above.');
	}
}
rl?.close();
console.log(`\n${found} plugin(s) found${quit ? ' before quitting' : ''}.`);
