const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { describe, it } = require('node:test');
const { findJsFiles, getCategory } = require('../../src/lib/files');

function createFixture(t, files) {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'files-'));
	t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
	for (const file of files) {
		fs.mkdirSync(path.dirname(path.join(directory, file)), { recursive: true });
		fs.writeFileSync(path.join(directory, file), '');
	}
	return directory;
}

describe('findJsFiles', () => {
	it('lists .js files recursively, sorted, skipping "_" files and folders', (t) => {
		const directory = createFixture(t, [
			'utility/ping.js',
			'info/bot-info.js',
			'root.js',
			'utility/_helpers.js',
			'_shared/hidden.js',
			'notes.txt',
		]);

		assert.deepEqual(findJsFiles(directory), [
			path.join(directory, 'info', 'bot-info.js'),
			path.join(directory, 'root.js'),
			path.join(directory, 'utility', 'ping.js'),
		]);
	});

	it('returns an empty list for a folder that does not exist', () => {
		assert.deepEqual(findJsFiles(path.join(os.tmpdir(), 'missing-files')), []);
	});
});

describe('getCategory', () => {
	const baseDirectory = path.join(os.tmpdir(), 'commands');

	it('capitalises the first folder name', () => {
		assert.equal(getCategory(baseDirectory, path.join(baseDirectory, 'utility', 'ping.js')), 'Utility');
		assert.equal(getCategory(baseDirectory, path.join(baseDirectory, 'info', 'sub', 'user.js')), 'Info');
	});

	it('returns General for files directly in the base folder', () => {
		assert.equal(getCategory(baseDirectory, path.join(baseDirectory, 'root.js')), 'General');
	});
});
