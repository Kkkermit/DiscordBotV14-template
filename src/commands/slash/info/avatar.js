const { ApplicationCommandType, ContextMenuCommandBuilder } = require('discord.js');
const { createEmbed } = require('../../../lib/embeds');

module.exports = {
	data: new ContextMenuCommandBuilder().setName('Avatar').setType(ApplicationCommandType.User),

	async execute(interaction, client) {
		const embed = createEmbed(client)
			.setTitle(interaction.targetUser.username)
			.setImage(interaction.targetUser.displayAvatarURL({ size: 1024 }));

		await interaction.reply({ embeds: [embed] });
	},
};
