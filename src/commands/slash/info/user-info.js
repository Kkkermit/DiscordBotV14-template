const { SlashCommandBuilder } = require('discord.js');
const { createUserInfoPayload } = require('../../../lib/userInfo');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('user-info')
		.setDescription('Show information about a user.')
		.addUserOption((option) =>
			option.setName('user').setDescription('The user to look up. Defaults to you.').setRequired(false),
		),

	async execute(interaction, client) {
		const chosenUser = interaction.options.getUser('user');
		const user = chosenUser ?? interaction.user;

		// Server details only exist inside a server. getMember() is null if the chosen user isn't in this one.
		let member = null;
		if (interaction.inCachedGuild()) {
			member = chosenUser ? interaction.options.getMember('user') : interaction.member;
		}

		await interaction.reply(createUserInfoPayload(client, user, member, interaction.guildId));
	},
};
