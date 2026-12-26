const { time, TimestampStyles } = require('discord.js');
const { createEmbed } = require('./embeds');

const MAX_ROLES_SHOWN = 15;

function formatRoles(roles) {
	if (roles.length === 0) return 'None';
	const shown = roles.slice(0, MAX_ROLES_SHOWN).join(' ');
	const hiddenCount = roles.length - MAX_ROLES_SHOWN;
	return hiddenCount > 0 ? `${shown} and ${hiddenCount} more` : shown;
}

function createUserInfoPayload(client, user, member, guildId) {
	const embed = createEmbed(client)
		.setAuthor({ name: user.tag, iconURL: user.displayAvatarURL() })
		.setThumbnail(user.displayAvatarURL({ size: 256 }))
		.addFields(
			{ name: 'User', value: `${user} (\`${user.id}\`)` },
			{ name: 'Account created', value: time(user.createdAt, TimestampStyles.RelativeTime), inline: true },
			{ name: 'Bot', value: user.bot ? 'Yes' : 'No', inline: true },
		);

	if (member) {
		// Every member has the @everyone role, whose ID is the server's ID, so leave it out.
		const roles = member.roles.cache
			.filter((role) => role.id !== guildId)
			.sort((a, b) => b.position - a.position)
			.map((role) => role.toString());

		embed.setColor(member.displayColor || client.config.embedColor).addFields(
			{
				name: 'Joined server',
				value: member.joinedAt ? time(member.joinedAt, TimestampStyles.RelativeTime) : 'Unknown',
				inline: true,
			},
			{ name: 'Nickname', value: member.nickname ?? 'None', inline: true },
			{ name: `Roles (${roles.length})`, value: formatRoles(roles) },
		);
	}

	return { embeds: [embed], allowedMentions: { parse: [] } };
}

module.exports = { createUserInfoPayload };
