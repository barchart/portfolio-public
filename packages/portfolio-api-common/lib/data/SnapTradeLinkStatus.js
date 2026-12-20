import * as assert from '@barchart/common-js/lang/assert.js';
import Enum from '@barchart/common-js/lang/Enum.js';

/**
 * An enumeration item that describes a strategy for calculating basis.
 *
 * @public
 * @extends {Enum}
 * @param {String} code
 * @param {String} description
 * @param {Boolean} processing
 */
export default class SnapTradeLinkStatus extends Enum {
	#processing;

	constructor(code, description, processing) {
		super(code, description);

		assert.argumentIsRequired(processing, 'processing', Boolean);

		this.#processing = processing;
	}

	get processing() {
		return this.#processing;
	}

	static get WAITING() {
		return waiting;
	}

	static get LINKING() {
		return linking;
	}

	static get LINKED() {
		return linked;
	}

	static get REFRESHING() {
		return refreshing;
	}

	static get FAILED() {
		return failed;
	}

	/**
	 * Given a code, returns the enumeration item.
	 *
	 * @public
	 * @param {String} code
	 * @returns {SnapTradeLinkStatus|null}
	 */
	static parse(code) {
		return Enum.fromCode(SnapTradeLinkStatus, code);
	}

	toString() {
		return `[SnapTradeLinkStatus (code=${this.code})]`;
	}
}

const waiting = new SnapTradeLinkStatus('WAITING', 'Waiting', false);
const linking = new SnapTradeLinkStatus('LINKING', 'Linking', true);
const linked = new SnapTradeLinkStatus('LINKED', 'Linked', false);
const refreshing = new SnapTradeLinkStatus('REFRESHING', 'Refreshing', true);
const failed = new SnapTradeLinkStatus('FAILED', 'Failed', false);
