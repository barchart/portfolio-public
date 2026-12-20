import * as assert from '@barchart/common-js/lang/assert.js';
import * as is from '@barchart/common-js/lang/is.js';
import * as promise from '@barchart/common-js/lang/promise.js';

import EndpointBuilder from '@barchart/common-js/api/http/builders/EndpointBuilder.js';
import ErrorInterceptor from '@barchart/common-js/api/http/interceptors/ErrorInterceptor.js';
import Gateway from '@barchart/common-js/api/http/Gateway.js';
import ProtocolType from '@barchart/common-js/api/http/definitions/ProtocolType.js';
import ResponseInterceptor from '@barchart/common-js/api/http/interceptors/ResponseInterceptor.js';
import VerbType from '@barchart/common-js/api/http/definitions/VerbType.js';

const DEFAULT_MAXIMUM_WAIT_BEFORE_TIMEOUT_IN_MILLISECONDS = 3 * 1000;

const regex = { };

regex.crypto = { };
regex.crypto.token = /^(.*) - (USD)$/i;

/**
 * A utility that downloads instrument metadata (i.e. instrument "profile" data).
 *
 * @public
 * @param {Number=} waitInMilliseconds - The maximum amount of time to wait for the response from server.
 */
export default class InstrumentProvider {
	#waitInMilliseconds;

	constructor(waitInMilliseconds) {
		assert.argumentIsOptional(waitInMilliseconds, 'waitInMillis', Number);

		this.#waitInMilliseconds = waitInMilliseconds || DEFAULT_MAXIMUM_WAIT_BEFORE_TIMEOUT_IN_MILLISECONDS;
	}

	/**
	 * Returns a promise for instrument metadata (i.e. "profile" data). If no instrument
	 * can be found with a matching symbol, the promise is rejected.
	 *
	 * @public
	 * @async
	 * @param {String} symbol
	 * @returns {Promise<Object>}
	 */
	async getInstrument(symbol) {
		assert.argumentIsRequired(symbol, 'symbol', String);

		const lookup = promise.timeout(Gateway.invoke(instrumentLookupEndpoint, { symbol }), this.#waitInMilliseconds, 'instrument lookup');
		let result;

		try {
			result = await lookup;
		} catch (e) {
			const reason = e === 'timeout' ? 'timed out' : 'an unspecified error';

			throw `Instrument lookup for [ ${symbol} ] failed due to ${reason}`;
		}

		if (result.instrument === null) {
			throw `Instrument lookup for [ ${symbol} ] failed, the instrument does not exist`;
		}

		normalizeInstrument(result.instrument);

		return result;
	}

	/**
	 * Returns metadata for multiple instruments. Each requested symbol has a result,
	 * with a null instrument when the symbol is not found.
	 *
	 * @public
	 * @async
	 * @param {String[]} symbols
	 * @returns {Promise<Array<{symbol: String, instrument: Object|null}>>}
	 */
	async getInstruments(symbols) {
		assert.argumentIsArray(symbols, 'symbols', String);
		assert.argumentIsValid(symbols.length, 'symbols.length', x => x > 0, 'is greater than zero');

		const symbolList = symbols.join(',');

		const lookup = promise.timeout(Gateway.invoke(instrumentsLookupEndpoint, { symbols: symbolList }), this.#waitInMilliseconds, 'instrument lookup');
		let result;

		try {
			result = await lookup;
		} catch (e) {
			const reason = e === 'timeout' ? 'timed out' : 'an unspecified error';

			throw `Instrument lookup for [ ${symbolList} ] failed due to ${reason}`;
		}

		if (!is.array(result)) {
			throw `Instrument lookup for [ ${symbolList} ] failed, no instruments were returned`;
		}

		result.forEach(row => normalizeInstrument(row.instrument));

		return result;
	}

	toString() {
		return '[InstrumentProvider]';
	}
}

const instrumentLookupEndpoint = EndpointBuilder.for('query-instrument', 'query instrument')
	.withVerb(VerbType.GET)
	.withProtocol(ProtocolType.HTTPS)
	.withHost('instruments-prod.aws.barchart.com')
	.withPort(443)
	.withPathBuilder((pb) => {
		pb.withLiteralParameter('instruments', 'instruments')
			.withVariableParameter('symbol', 'symbol', 'symbol');
	})
	.withResponseInterceptor(ResponseInterceptor.DATA)
	.withErrorInterceptor(ErrorInterceptor.GENERAL)
	.endpoint;

const instrumentsLookupEndpoint = EndpointBuilder.for('query-instruments', 'query instruments')
	.withVerb(VerbType.GET)
	.withProtocol(ProtocolType.HTTPS)
	.withHost('instruments-prod.aws.barchart.com')
	.withPort(443)
	.withPathBuilder((pb) => {
		pb.withLiteralParameter('instruments', 'instruments');
	})
	.withQueryBuilder((qb) => {
		qb.withVariableParameter('symbols', 'symbols', 'symbols');
	})
	.withResponseInterceptor(ResponseInterceptor.DATA)
	.withErrorInterceptor(ErrorInterceptor.GENERAL)
	.endpoint;

function normalizeInstrument(instrument) {
	if (instrument && instrument.symbolType === 18) {
		const match = instrument.name.match(regex.crypto.token) || null;

		if (match !== null) {
			instrument.name = match[1];
			instrument.currency = 'USD';
			instrument.symbolType = 999;
		}
	}
}
