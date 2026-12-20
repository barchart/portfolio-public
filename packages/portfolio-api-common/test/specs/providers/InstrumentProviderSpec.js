import Gateway from '@barchart/common-js/api/http/Gateway.js';

import InstrumentProvider from '../../../lib/providers/InstrumentProvider.js';

describe('After the InstrumentProvider utility is initialized', () => {
	'use strict';

	describe('and a single instrument is requested', () => {
		let provider;
		let result;

		beforeEach(async () => {
			provider = new InstrumentProvider();

			spyOn(Gateway, 'invoke').and.resolveTo({
				instrument: {
					name: 'Bitcoin - USD',
					symbolType: 18
				}
			});

			result = await provider.getInstrument('XDTE');
		});

		it('should call the single-instrument endpoint with a path symbol parameter', () => {
			const endpoint = Gateway.invoke.calls.argsFor(0)[0];
			const payload = Gateway.invoke.calls.argsFor(0)[1];

			expect({
				pathKeys: endpoint.path.parameters.map(parameter => parameter.key),
				queryKeys: endpoint.query.parameters.map(parameter => parameter.key),
				symbol: payload.symbol
			}).toEqual({
				pathKeys: [ 'instruments', 'symbol' ],
				queryKeys: [ ],
				symbol: 'XDTE'
			});
		});

		it('should normalize crypto instrument metadata in single-instrument responses', () => {
			expect(result.instrument).toEqual({
				currency: 'USD',
				name: 'Bitcoin',
				symbolType: 999
			});
		});
	});

	describe('and multiple instruments are requested', () => {
		let provider;
		let result;

		beforeEach(async () => {
			provider = new InstrumentProvider();

			spyOn(Gateway, 'invoke').and.resolveTo([
				{
					symbol: '^BTCUSD',
					instrument: {
						name: 'Bitcoin - USD',
						symbolType: 18,
						currency: null
					}
				},
				{
					symbol: 'TSLA',
					instrument: {
						name: 'Tesla Inc',
						symbolType: 1,
						currency: 'USD'
					}
				},
				{
					symbol: 'MISSING',
					instrument: null
				}
			]);

			result = await provider.getInstruments([ '^BTCUSD', 'TSLA', 'MISSING' ]);
		});

		it('should call the instruments endpoint with a comma-separated symbols query parameter', () => {
			const endpoint = Gateway.invoke.calls.argsFor(0)[0];
			const payload = Gateway.invoke.calls.argsFor(0)[1];

			expect({
				pathKeys: endpoint.path.parameters.map(parameter => parameter.key),
				queryKeys: endpoint.query.parameters.map(parameter => parameter.key),
				symbols: payload.symbols
			}).toEqual({
				pathKeys: [ 'instruments' ],
				queryKeys: [ 'symbols' ],
				symbols: '^BTCUSD,TSLA,MISSING'
			});
		});

		it('should normalize crypto instrument metadata in batch responses', () => {
			expect(result).toEqual([
				{
					symbol: '^BTCUSD',
					instrument: {
						currency: 'USD',
						name: 'Bitcoin',
						symbolType: 999
					}
				},
				{
					symbol: 'TSLA',
					instrument: {
						name: 'Tesla Inc',
						symbolType: 1,
						currency: 'USD'
					}
				},
				{
					symbol: 'MISSING',
					instrument: null
				}
			]);
		});
	});

	it('rejects with the original message when a single instrument is missing', async () => {
		spyOn(Gateway, 'invoke').and.resolveTo({ instrument: null });

		await expectAsync(new InstrumentProvider().getInstrument('MISSING')).toBeRejectedWith('Instrument lookup for [ MISSING ] failed, the instrument does not exist');
	});

	it('rejects when the batch endpoint returns an error object', async () => {
		spyOn(Gateway, 'invoke').and.resolveTo({ error: 'No symbols specified' });

		await expectAsync(new InstrumentProvider().getInstruments([ '' ])).toBeRejectedWith('Instrument lookup for [  ] failed, no instruments were returned');
	});

	it('maps a timeout rejection to the existing timeout message', async () => {
		spyOn(Gateway, 'invoke').and.rejectWith('timeout');

		await expectAsync(new InstrumentProvider().getInstrument('AAPL')).toBeRejectedWith('Instrument lookup for [ AAPL ] failed due to timed out');
	});

	it('maps a batch lookup failure to the existing error message', async () => {
		spyOn(Gateway, 'invoke').and.rejectWith(new Error('Transport failure'));

		await expectAsync(new InstrumentProvider().getInstruments([ 'AAPL', 'TSLA' ])).toBeRejectedWith('Instrument lookup for [ AAPL,TSLA ] failed due to an unspecified error');
	});
});
