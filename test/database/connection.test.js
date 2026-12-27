const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const mongoose = require('mongoose');
require('../helpers/fakes'); // Silences the logger.

const URI = 'mongodb://localhost:27017/test';
const EVENTS = ['disconnected', 'reconnected', 'error'];
const { connected, connecting, disconnected } = mongoose.ConnectionStates;

// The module remembers whether it added its listeners, so every test loads a fresh copy.
function setUp(t) {
	const before = Object.fromEntries(EVENTS.map((event) => [event, mongoose.connection.listeners(event)]));
	t.after(() => {
		for (const event of EVENTS) {
			for (const listener of mongoose.connection.listeners(event)) {
				if (!before[event].includes(listener)) mongoose.connection.removeListener(event, listener);
			}
		}
	});
	delete require.cache[require.resolve('../../src/database/connection')];
	return {
		...require('../../src/database/connection'),
		connect: t.mock.method(mongoose, 'connect', async () => {}),
		disconnect: t.mock.method(mongoose, 'disconnect', async () => {}),
		addedListeners: () => EVENTS.map((event) => mongoose.connection.listenerCount(event) - before[event].length),
	};
}

// Mongoose's own setter: it changes the state without a server. `readyState` cannot be mocked, only set.
function setState(t, state) {
	t.after(() => (mongoose.connection.readyState = disconnected));
	mongoose.connection.readyState = state;
}

describe('connectDatabase', () => {
	it('connects with the URI and gives up after 10 seconds without a server', async (t) => {
		const { connect, connectDatabase } = setUp(t);

		await connectDatabase(URI);
		assert.deepEqual(
			connect.mock.calls.map((call) => call.arguments),
			[[URI, { serverSelectionTimeoutMS: 10_000 }]],
		);
	});

	it('adds its connection listeners only once', async (t) => {
		const { addedListeners, connectDatabase } = setUp(t);

		await connectDatabase(URI);
		assert.deepEqual(addedListeners(), [1, 1, 1]);
		await connectDatabase(URI);
		assert.deepEqual(addedListeners(), [1, 1, 1]);
	});

	it('passes on a failed connection and adds the listeners when a later one works', async (t) => {
		const { addedListeners, connect, connectDatabase } = setUp(t);
		connect.mock.mockImplementationOnce(async () => {
			throw new Error('no server');
		});

		await assert.rejects(connectDatabase(URI), /no server/);
		assert.deepEqual(addedListeners(), [0, 0, 0]);
		await connectDatabase(URI);
		assert.deepEqual(addedListeners(), [1, 1, 1]);
	});
});

describe('disconnectDatabase', () => {
	it('does nothing when nothing is connected', async (t) => {
		const { disconnect, disconnectDatabase } = setUp(t);

		await disconnectDatabase();
		assert.equal(disconnect.mock.callCount(), 0);
	});

	for (const state of [connected, connecting]) {
		it(`disconnects when the connection is ${mongoose.ConnectionStates[state]}`, async (t) => {
			const { disconnect, disconnectDatabase } = setUp(t);
			setState(t, state);

			await disconnectDatabase();
			assert.equal(disconnect.mock.callCount(), 1);
		});
	}
});

describe('isDatabaseConnected', () => {
	it('is false when nothing is connected', (t) => {
		assert.equal(setUp(t).isDatabaseConnected(), false);
	});

	it('is true only for an open connection', (t) => {
		const { isDatabaseConnected } = setUp(t);

		for (const [state, expected] of [
			[connected, true],
			[connecting, false],
			[disconnected, false],
		]) {
			setState(t, state);
			assert.equal(isDatabaseConnected(), expected, mongoose.ConnectionStates[state]);
		}
	});
});
