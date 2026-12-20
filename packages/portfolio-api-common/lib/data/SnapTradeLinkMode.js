import Enum from '@barchart/common-js/lang/Enum.js';

/**
 * An enumeration item that describes a strategy for importing positions
 * into a SnapTrade-linked account.
 *
 * @public
 * @extends {Enum}
 * @param {String} code
 */
export default class SnapTradeLinkMode extends Enum {
	constructor(code) {
		super(code, code);
	}

	static get STANDARD() {
		return standard;
	}

	static get LIMITED() {
		return limited;
	}

	/**
	 * Given a code, returns the enumeration item.
	 *
	 * @public
	 * @param {String} code
	 * @returns {SnapTradeLinkMode|null}
	 */
	static parse(code) {
		return Enum.fromCode(SnapTradeLinkMode, code);
	}

	toString() {
		return `[SnapTradeLinkMode (code=${this.code})]`;
	}
}

const standard = new SnapTradeLinkMode('STANDARD');
const limited = new SnapTradeLinkMode('LIMITED');
