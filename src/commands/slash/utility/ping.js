const { SlashCommandBuilder } = require('discord.js');
const { createPingEmbed } = require('../../../lib/ping');

module.exports = {
	data: new SlashCommandBuilder().setName('ping').setDescription('Check how fast the bot is responding.'),
	cooldown: 5,

	async execute(interaction, client) {
		const response = await interaction.reply({ content: 'Pinging...', withResponse: true });
		const repliedAt = response.resource?.message?.createdTimestamp ?? Date.now();
		const roundTrip = repliedAt - interaction.createdTimestamp;

		await interaction.editReply({ content: '', embeds: [createPingEmbed(client, roundTrip)] });
	},
};
