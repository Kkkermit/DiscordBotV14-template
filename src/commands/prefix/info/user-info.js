const { createUserInfoPayload } = require('../../../lib/userInfo');

module.exports = {
	name: 'user-info',
	description: 'Show information about a user.',
	aliases: ['ui', 'whois'],

	async execute(message, client) {
		// The bot itself can be mentioned as the command prefix.
		const target = message.mentions.users.find((user) => user.id !== client.user.id);
		const member = target ? message.mentions.members.get(target.id) : message.member;

		await message.reply(createUserInfoPayload(client, target ?? message.author, member, message.guild.id));
	},
};
