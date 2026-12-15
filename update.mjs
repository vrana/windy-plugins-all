// Downloads the deployed code of every plugin listed in plugins.json into plugins/<name>/
// (<name> without the windy-plugin- prefix).
// Usage: node update.mjs [path/to/plugins.json]

import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const catalogPath = process.argv[2] ?? 'plugins.json';
const outDir = 'plugins';
const concurrency = 8;

const catalog = JSON.parse(await readFile(catalogPath, 'utf8'));
const namePattern = /^[\w.-]+$/;

async function fetchFile(url) {
	const response = await fetch(url);
	if (response.status === 404 || response.status === 403) {
		return null;
	}
	if (!response.ok) {
		throw new Error(`${url}: HTTP ${response.status}`);
	}
	return Buffer.from(await response.arrayBuffer());
}

const dirName = plugin => plugin.name.replace(/^windy-plugin-/, '');

async function updatePlugin(plugin) {
	const dir = join(outDir, dirName(plugin));
	const base = plugin.url.replace(/\/$/, '');
	const pluginJson = await fetchFile(`${base}/plugin.json`);
	let file = 'plugin.js';
	let code = await fetchFile(`${base}/${file}`);
	if (!code) {
		file = 'plugin.min.js';
		code = await fetchFile(`${base}/${file}`);
	}
	if (!code) {
		throw new Error(`${base}: neither plugin.js nor plugin.min.js found`);
	}
	await rm(dir, { recursive: true, force: true });
	await mkdir(dir, { recursive: true });
	if (pluginJson) {
		await writeFile(join(dir, 'plugin.json'), pluginJson);
	}
	await writeFile(join(dir, file), code);
	return file;
}

const plugins = catalog.filter(plugin => {
	if (!namePattern.test(plugin.name ?? '') || !/^https:\/\//.test(plugin.url ?? '')) {
		console.error(`Skipping invalid entry: ${JSON.stringify(plugin.name)} ${JSON.stringify(plugin.url)}`);
		return false;
	}
	return true;
});

const summary = {};
const failed = [];
const queue = [...plugins];
await Promise.all(Array.from({ length: concurrency }, async () => {
	for (let plugin; (plugin = queue.shift()); ) {
		try {
			const file = await updatePlugin(plugin);
			summary[file] = (summary[file] ?? 0) + 1;
		} catch (error) {
			failed.push(`${plugin.name}: ${error.message}`);
		}
	}
}));

// Remove plugins that are no longer in the catalog.
const wanted = new Set(plugins.map(dirName));
for (const entry of await readdir(outDir, { withFileTypes: true }).catch(() => [])) {
	if (entry.isDirectory() && !wanted.has(entry.name)) {
		await rm(join(outDir, entry.name), { recursive: true, force: true });
		console.log(`Removed ${entry.name}`);
	}
}

console.log(`Plugins: ${plugins.length}`, summary);
if (failed.length) {
	console.error(`Failed (${failed.length}):\n${failed.join('\n')}`);
	process.exitCode = 1;
}
