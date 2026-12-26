const { createPingEmbed } = require('../../../lib/ping');

module.exports = {
	name: 'ping',
	description: 'Check how fast the bot is responding.',
	aliases: ['latency'],
	cooldown: 5,

	async execute(message, client) {
		const reply = await message.reply('Pinging...');
		const roundTrip = reply.createdTimestamp - message.createdTimestamp;

		await reply.edit({ content: '', embeds: [createPingEmbed(client, roundTrip)] });
	},
};
