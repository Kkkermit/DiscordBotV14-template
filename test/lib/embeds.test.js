const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { resolveColor } = require('discord.js');
const { createEmbed, createNoticeEmbed } = require('../../src/lib/embeds');
const { createClient } = require('../helpers/fakes');

describe('createEmbed', () => {
	it('uses the configured colour and footer', (t) => {
		const client = createClient();
		t.after(() => client.destroy());

		const embed = createEmbed(client);
		assert.equal(embed.data.color, resolveColor(client.config.embedColor));
		assert.equal(embed.data.footer.text, `${client.user.username} • Developed by ${client.config.developerName}`);
	});
});

describe('createNoticeEmbed', () => {
	it('is red by default', () => {
		const embed = createNoticeEmbed('Something went wrong');
		assert.equal(embed.data.color, resolveColor('Red'));
		assert.equal(embed.data.description, 'Something went wrong');
	});

	it('accepts another colour', () => {
		const embed = createNoticeEmbed('All good', 'Green');
		assert.equal(embed.data.color, resolveColor('Green'));
		assert.equal(embed.data.description, 'All good');
	});
});
