const { createUserInfoPayload } = require('../../../lib/userInfo');

module.exports = {
	name: 'user-info',
	description: 'Show information about a user.',
	aliases: ['ui', 'whois'],
	usage: '[@user]',

	async execute(message, client, args) {
		// Read the user from the first argument, not from any mention: with "@Bot user-info" the bot's mention is the
		// prefix, and replying to someone with a ping also counts as mentioning them.
		const mentionedId = args[0]?.match(/^<@!?(\d+)>$/)?.[1];
		const target = mentionedId ? message.mentions.users.get(mentionedId) : undefined;
		const member = target ? message.mentions.members.get(target.id) : message.member;

		await message.reply(createUserInfoPayload(client, target ?? message.author, member, message.guild.id));
	},
};
