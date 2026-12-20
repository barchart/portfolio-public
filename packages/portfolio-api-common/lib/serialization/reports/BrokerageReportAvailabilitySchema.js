import DataType from '@barchart/common-js/serialization/json/DataType.js';
import Enum from '@barchart/common-js/lang/Enum.js';
import Schema from '@barchart/common-js/serialization/json/Schema.js';
import SchemaBuilder from '@barchart/common-js/serialization/json/builders/SchemaBuilder.js';

import PositionSummaryFrame from '../../data/PositionSummaryFrame.js';

/**
 * Schema used to represent availability of a brokerage report.
 *
 * @public
 * @extends {Enum}
 */
export default class BrokerageReportAvailabilitySchema extends Enum {
	#schema;

	constructor(schema) {
		super(schema.name, schema.name);

		this.#schema = schema;
	}

	/**
	 * The actual {@link Schema}.
	 *
	 * @public
	 * @returns {Schema}
	 */
	get schema() {
		return this.#schema;
	}

	/**
	 * The complete position summary definition schema.
	 *
	 * @static
	 * @public
	 * @returns {BrokerageReportAvailabilitySchema}
	 */
	static get COMPLETE() {
		return complete;
	}

	toString() {
		return '[BrokerageReportAvailabilitySchema]';
	}
}

const complete = new BrokerageReportAvailabilitySchema(SchemaBuilder.withName('complete')
	.withField('start', DataType.DAY)
	.withField('end', DataType.DAY)
	.withField('frame', DataType.forEnum(PositionSummaryFrame, 'PositionSummaryFrame'))
	.schema
);
