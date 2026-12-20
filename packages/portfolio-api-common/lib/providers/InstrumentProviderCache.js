import * as assert from '@barchart/common-js/lang/assert.js';
import TimeMap from '@barchart/common-js/collections/specialized/TimeMap.js';

import InstrumentProvider from './InstrumentProvider.js';

const MAXIMUM_CACHE_AGE_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * A caching layer on top of the {@link InstrumentProvider}.
 *
 * @public
 * @param {InstrumentProvider} provider
 * @param {Number=} cacheDuration - The maximum number of milliseconds to cache an instrument.
 */
export default class InstrumentProviderCache {
	#provider;
	#cache;

	constructor(provider, cacheDuration) {
		assert.argumentIsRequired(provider, 'provider', InstrumentProvider, 'InstrumentProvider');

		this.#provider = provider;
		this.#cache = new TimeMap(cacheDuration || MAXIMUM_CACHE_AGE_IN_MILLISECONDS);
	}

	/**
	 * Returns a promise for instrument metadata from an internal cache. If the instrument
	 * does not exist in the cache, or the data has expired, then a new request for the
	 * instrument is made using the {@link InstrumentProvider}.
	 *
	 * @public
	 * @async
	 * @param {String} symbol
	 * @returns {Promise<Object>}
	 */
	async getInstrument(symbol) {
		assert.argumentIsRequired(symbol, 'symbol', String);

		const cached = this.#cache.get(symbol);

		if (cached !== null) {
			return cached;
		}

		const profile = await this.#provider.getInstrument(symbol);

		if (profile) {
			this.#cache.put(symbol, profile);

			return profile;
		}
	}

	toString() {
		return '[InstrumentProviderCache]';
	}
}
