const { SlashCommandBuilder } = require('discord.js');
const { createUptimePayload } = require('../../../lib/uptime');

module.exports = {
	data: new SlashCommandBuilder().setName('uptime').setDescription('Show how long the bot has been online.'),

	async execute(interaction, client) {
		await interaction.reply(createUptimePayload(client));
	},
};
