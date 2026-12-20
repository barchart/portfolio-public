import Day from '@barchart/common-js/lang/Day.js';
import UnitCode from '@barchart/common-market-js/data/UnitCode.js';

import PositionSchema from '../../../lib/serialization/PositionSchema.js';
import InstrumentType from '../../../lib/data/InstrumentType.js';

describe('When positions are serialized', () => {
	'use strict';

	describe('for a read operation (user error #1)', () => {
		let position;
		let serialized;

		beforeEach(() => {
			position = {
				"user": "855e15c0-9e32-40ac-9bd9-5f0cc2780111",
				"portfolio": "c2a743e8-8efa-4a88-9a6c-9202d3fec29f",
				"instrument": {
					"id": "TGAM-CASH-USD",
					"name": "US Dollar",
					"type": "CASH",
					"currency": "USD",
				},
				"position": "a5cdc2e8-d9c6-4a1f-8f05-e271a5824f87",
				"transaction": 2987,
				"opening": {
					"date": "2019-04-15"
				},
				"closing": {
					"date": "2020-06-11"
				},
				"cash": true,
				"valuation": "AVG",
				"snapshot": {
					"date": "2020-06-11",
					"open": "222105.56",
					"direction": "LONG",
					"buys": "0",
					"sells": "0",
					"gain": "0",
					"basis": "0",
					"income": "0",
					"dividends": "0",
					"value": "0"
				},
				latest: {
					date: "2020-06-11",
					gain: "0"
				},
				"system": {
					"calculate": {
						"processors": 1
					},
					"locked": false
				}
			};

			serialized = JSON.stringify(position);
		});

		[ PositionSchema.COMPLETE, PositionSchema.CLIENT ].forEach((schema) => {
			it(`should expose the market data unit code type through the ${schema.code} schema`, () => {
				const field = schema.schema.fields.find(field => field.name === 'instrument.code');

				expect(field.dataType.enumerationType).toBe(UnitCode);
			});

			it(`should restore a market data unit code through the ${schema.code} schema`, () => {
				const { currency, ...instrument } = position.instrument;
				const futurePosition = { ...position, instrument: { ...instrument, type: 'FUTURE', code: '2', currency } };
				const restored = JSON.parse(JSON.stringify(futurePosition), schema.schema.getReviver());
				const formatted = schema.schema.format(futurePosition);

				const expected = UnitCode.parse('2');

				expect(expected).toBeInstanceOf(UnitCode);
				expect(restored.instrument.code).toBe(expected);
				expect(formatted.instrument.code).toBe(expected);
			});

			it(`should serialize a market data unit code as a string through the ${schema.code} schema`, () => {
				const futurePosition = { ...position, instrument: { ...position.instrument, type: InstrumentType.FUTURE, code: UnitCode.parse('2') } };
				const serialized = JSON.stringify(schema.schema.format(futurePosition));

				expect(JSON.parse(serialized).instrument.code).toBe('2');
			});

			it(`should preserve the option underlying through the ${schema.code} schema`, () => {
				const optionPosition = JSON.parse(serialized, PositionSchema.CLIENT.schema.getReviver());

				optionPosition.instrument.type = InstrumentType.EQUITY_OPTION;
				optionPosition.instrument.option = { underlying: 'NVDA' };

				const formatted = schema.schema.format(optionPosition);
				const restored = JSON.parse(JSON.stringify(formatted), schema.schema.getReviver());

				expect(restored.instrument.option.underlying).toEqual('NVDA');
			});

			it(`should accept an older option without an underlying through the ${schema.code} schema`, () => {
				const optionPosition = JSON.parse(serialized, PositionSchema.CLIENT.schema.getReviver());

				optionPosition.instrument.type = InstrumentType.EQUITY_OPTION;
				optionPosition.instrument.option = { expiration: new Day(2026, 9, 18) };

				const formatted = schema.schema.format(optionPosition);
				const restored = JSON.parse(JSON.stringify(formatted), schema.schema.getReviver());

				expect(restored.instrument.option).toEqual(optionPosition.instrument.option);
			});
		});

		describe('and the data is deserialized', () => {
			let deserialized;

			beforeEach(() => {
				const reviver = PositionSchema.CLIENT.schema.getReviver();

				deserialized = JSON.parse(serialized, reviver);
			});

			it('the deserialized data should be an object', () => {
				expect(typeof deserialized).toEqual('object');
			});

			it('the deserialized data should be correct', () => {
				expect({
					closingDate: deserialized.closing.date,
					openingDate: deserialized.opening.date,
					position: deserialized.position
				}).toEqual({
					closingDate: new Day(2020, 6, 11),
					openingDate: new Day(2019, 4, 15),
					position: position.position
				});
			});
		});
	});
});
