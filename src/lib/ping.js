const { createEmbed } = require('./embeds');

function createPingEmbed(client, roundTrip) {
	const websocket = client.ws.ping >= 0 ? `${Math.round(client.ws.ping)}ms` : 'measuring...';

	return createEmbed(client)
		.setTitle('🏓 Pong!')
		.addFields(
			{ name: 'Round trip', value: `\`${roundTrip}ms\``, inline: true },
			{ name: 'WebSocket', value: `\`${websocket}\``, inline: true },
		);
}

module.exports = { createPingEmbed };
