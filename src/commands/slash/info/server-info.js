const { InteractionContextType, MessageFlags, SlashCommandBuilder, TimestampStyles, time } = require('discord.js');
const { createEmbed } = require('../../../lib/embeds');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('server-info')
		.setDescription('Show information about this server.')
		.setContexts(InteractionContextType.Guild),

	async execute(interaction, client) {
		const { guild } = interaction;
		// Discord offers the command in every server that installed it, also if the bot itself never joined.
		if (!guild) {
			await interaction.reply({
				content: 'I need to be a member of this server to show its information.',
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		// The channel list also holds active threads, and the role list also holds @everyone.
		const channelCount = guild.channels.cache.filter((channel) => !channel.isThread()).size;
		const roleCount = guild.roles.cache.filter((role) => role.id !== guild.id).size;

		const embed = createEmbed(client)
			.setAuthor({ name: guild.name })
			.setThumbnail(guild.iconURL({ size: 256 }))
			.addFields(
				{ name: 'Owner', value: `<@${guild.ownerId}>`, inline: true },
				{ name: 'Members', value: `\`${guild.memberCount}\``, inline: true },
				{ name: 'Created', value: time(guild.createdAt, TimestampStyles.RelativeTime), inline: true },
				{ name: 'Channels', value: `\`${channelCount}\``, inline: true },
				{ name: 'Roles', value: `\`${roleCount}\``, inline: true },
				{
					name: 'Boosts',
					value: `Level \`${guild.premiumTier}\` • \`${guild.premiumSubscriptionCount ?? 0}\` boosts`,
					inline: true,
				},
			);

		await interaction.reply({ embeds: [embed] });
	},
};
