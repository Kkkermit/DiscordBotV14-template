const { time, TimestampStyles } = require('discord.js');
const { createEmbed } = require('./embeds');
const { formatDuration } = require('./format');

function createUptimePayload(client) {
	const embed = createEmbed(client)
		.setTitle('⏳ Uptime')
		.setThumbnail(client.user.displayAvatarURL())
		.addFields(
			{ name: 'Uptime', value: `\`${formatDuration(client.uptime)}\``, inline: true },
			{ name: 'Online since', value: time(client.readyAt, TimestampStyles.FullDateShortTime), inline: true },
		);

	return { embeds: [embed] };
}

module.exports = { createUptimePayload };
