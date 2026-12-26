const { createUptimePayload } = require('../../../lib/uptime');

module.exports = {
	name: 'uptime',
	description: 'Show how long the bot has been online.',
	aliases: ['botuptime'],

	async execute(message, client) {
		await message.reply(createUptimePayload(client));
	},
};
