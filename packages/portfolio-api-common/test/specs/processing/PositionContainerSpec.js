import Currency from '@barchart/common-js/lang/Currency.js';

import InstrumentType from '../../../lib/data/InstrumentType.js';
import PositionSummaryFrame from '../../../lib/data/PositionSummaryFrame.js';

import PositionContainer from '../../../lib/processing/PositionContainer.js';
import PositionLevelDefinition from '../../../lib/processing/definitions/PositionLevelDefinition.js';
import PositionLevelType from '../../../lib/processing/definitions/PositionLevelType.js';
import PositionTreeDefinition from '../../../lib/processing/definitions/PositionTreeDefinition.js';

import * as positionTestFactory from '../../utils/processing/PositionTestFactory.js';

describe('When a position container data is gathered', () => {
	'use strict';

	describe('for two portfolios, each with the same position, and the second portfolio with an addition position', () => {
		let portfolios;
		let positions;
		let summaries;

		beforeEach(() => {
			positionTestFactory.resetPositionCounter();

			portfolios = [
				positionTestFactory.createPortfolio('My First Portfolio', 'a'),
				positionTestFactory.createPortfolio('My Second Portfolio', 'b')
			];

			positions = [
				positionTestFactory.createPosition('My First Portfolio', 'AAPL'),
				positionTestFactory.createPosition('My Second Portfolio', 'AAPL'),
				positionTestFactory.createPosition('My Second Portfolio', 'TSLA')
			];

			summaries = positions.reduce((accumulator, position) => {
				accumulator = accumulator.concat(positionTestFactory.createSummaries(position, PositionSummaryFrame.YTD, 1));
				accumulator = accumulator.concat(positionTestFactory.createSummaries(position, PositionSummaryFrame.YEARLY, 3));
				accumulator = accumulator.concat(positionTestFactory.createSummaries(position, PositionSummaryFrame.WTD, 1));
				accumulator = accumulator.concat(positionTestFactory.createSummaries(position, PositionSummaryFrame.MTD, 1));

				return accumulator;
			}, [ ]);
		});

		describe('and a container is created grouping by total, portfolio, and instrument', () => {
			let name;
			let definitions;
			let container;

			beforeEach(() => {
				definitions = [
					new PositionTreeDefinition(name = 'the only tree', [
						new PositionLevelDefinition('Total', PositionLevelType.OTHER, x => 'totals', x => 'Total', x => Currency.CAD),
						new PositionLevelDefinition('Portfolio', PositionLevelType.PORTFOLIO, x => x.portfolio.portfolio, x => x.portfolio.name, x => Currency.CAD),
						new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x =>  x.position.instrument.currency)
					])
				];

				try {
					container = new PositionContainer(definitions, portfolios, positions, summaries);
				} catch (e) {
					console.log(e);
				}
			});

			it('the "Total" group should have two children groups', () => {
				expect(container.getGroups(name, [ 'totals' ]).length).toEqual(2);
			});

			it('the "Total" group should expose binding data, not raw position items', () => {
				const group = container.getGroup(name, [ 'totals' ]);

				expect({
					description: group.formatted.description,
					items: group.items,
					positions: group.formatted.positions
				}).toEqual({
					description: 'Total',
					items: undefined,
					positions: [ ]
				});
			});

			it('The "a" portfolio group should have one child group', () => {
				expect(container.getGroups(name, [ 'totals', 'My First Portfolio' ]).length).toEqual(1);
			});

			it('the "a" position group should expose one formatted position', () => {
				const group = container.getGroup(name, [ 'totals', 'My First Portfolio', positions[0].position ]);

				expect(group.formatted.positions.map(position => position.position)).toEqual([ positions[0].position ]);
			});

			it('the position group should expose current WTD and MTD returns', () => {
				const group = container.getGroup(name, [ 'totals', 'My First Portfolio', positions[0].position ]);

				expect({
					monthToDatePercent: group.formatted.monthToDatePercent,
					weekToDatePercent: group.formatted.weekToDatePercent
				}).toEqual({
					monthToDatePercent: '0.00%',
					weekToDatePercent: '0.00%'
				});
			});

			it('The "b" portfolio group should have two child groups', () => {
				expect(container.getGroups(name, [ 'totals', 'My Second Portfolio' ]).length).toEqual(2);
			});

			it('the "b" portfolio group should expose two child bindings', () => {
				const groups = container.getGroups(name, [ 'totals', 'My Second Portfolio' ]);

				expect(groups.map(group => group.formatted.position)).toEqual([ positions[1].position, positions[2].position ]);
			});

			it('the formatted position group binding should update after a quote change', () => {
				const group = container.getGroup(name, [ 'totals', 'My First Portfolio', positions[0].position ]);

				container.setQuotes([ { lastPrice: 200, symbol: 'AAPL' } ], [ ]);

				expect(group.formatted.currentPrice).toEqual('200.00');
			});

			it('the formatted position group binding should update after a fundamental data change', () => {
				const group = container.getGroup(name, [ 'totals', 'My First Portfolio', positions[0].position ]);

				container.setPositionFundamentalData('AAPL', false, {
					raw: {
						percentChange1m: 0.01,
						percentChange1y: 0.02,
						percentChange3m: 0.03,
						percentChangeYtd: 0.04
					}
				});

				expect({
					fundamental: group.formatted.fundamental,
					percentChange1m: group.formatted.fundamental.raw.percentChange1m
				}).toEqual({
					fundamental: {
						raw: {
							percentChange1m: 0.01,
							percentChange1y: 0.02,
							percentChange3m: 0.03,
							percentChangeYtd: 0.04
						}
					},
					percentChange1m: 0.01
				});
			});
		});
	});
});

describe('When an aggregation tree is replaced', () => {
	'use strict';

	const treeName = 'positions';

	const createPortfolioTreeDefinition = () => {
		return new PositionTreeDefinition(treeName, [
			new PositionLevelDefinition('Total', PositionLevelType.OTHER, x => 'totals', x => 'Total', x => Currency.USD),
			new PositionLevelDefinition('Portfolio', PositionLevelType.PORTFOLIO, x => x.portfolio.portfolio, x => x.portfolio.name, x => Currency.USD),
			new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x => x.position.instrument.currency)
		]);
	};

	const createAssetTreeDefinition = () => {
		return new PositionTreeDefinition(treeName, [
			new PositionLevelDefinition('Total', PositionLevelType.OTHER, x => 'totals', x => 'Total', x => Currency.USD),
			new PositionLevelDefinition('Asset', PositionLevelType.OTHER, x => PositionLevelDefinition.getKeyForAssetClassGroup(x.position.instrument.type, x.position.instrument.currency), x => x.position.instrument.type.alternateDescription, x => x.position.instrument.currency),
			new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x => x.position.instrument.currency)
		]);
	};

	beforeEach(() => {
		positionTestFactory.resetPositionCounter();
	});

	for (const preserveTopLevelGroups of [ false, true ]) {
		it(`should preserve cached quote fields after replacing a tree with preserveTopLevelGroups=${preserveTopLevelGroups}`, () => {
			const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');
			const position = positionTestFactory.createPosition(portfolio.portfolio, 'AAPL', Currency.USD);
			const initial = createPortfolioTreeDefinition();
			const assets = createAssetTreeDefinition();
			const replacement = new PositionTreeDefinition(treeName, [ initial.definitions[0], ...assets.definitions.slice(1) ]);
			const container = new PositionContainer([ initial ], [ portfolio ], [ position ], [ ]);
			const fields = [ 'currentPrice', 'quoteLast', 'quoteOpen', 'quoteHigh', 'quoteLow', 'quoteChange', 'quoteChangePercent', 'quoteTime', 'quoteVolume', 'quantity', 'market' ];

			container.setQuotes([ { symbol: 'AAPL', lastPrice: 200, previousPrice: 190, openPrice: 198, highPrice: 205, lowPrice: 195, priceChange: 10, percentChange: 0.05, timeDisplay: '10:30', volume: 5000 } ], [ ]);

			const original = container.getGroup(treeName, [ 'totals', portfolio.portfolio, position.position ]);
			const before = fields.map(field => original.data[field]);

			spyOn(container, 'setQuotes').and.callThrough();
			container.replaceTree(replacement, preserveTopLevelGroups);

			const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);
			const rebuilt = container.getGroup(treeName, [ 'totals', assetKey, position.position ]);

			expect({ values: fields.map(field => rebuilt.data[field]), replays: container.setQuotes.calls.count() }).toEqual({ values: before, replays: 0 });
		});
	}

	it('should expose groups from the replacement definition', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const position = positionTestFactory.createPosition(portfolio.portfolio, 'AAPL', Currency.USD);

		const container = new PositionContainer([ createPortfolioTreeDefinition() ], [ portfolio ], [ position ], [ ]);

		container.replaceTree(createAssetTreeDefinition());

		const groups = container.getGroups(treeName, [ 'totals' ]);

		expect(groups.map(group => group.data.key)).toEqual([
			PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD)
		]);
	});

	it('should inject new positions into the replacement definition', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const position = positionTestFactory.createPosition(portfolio.portfolio, 'AAPL', Currency.USD);

		const container = new PositionContainer([ createPortfolioTreeDefinition() ], [ portfolio ], [ position ], [ ]);

		container.replaceTree(createAssetTreeDefinition());

		const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);

		const groups = container.getGroups(treeName, [ 'totals', assetKey ]);

		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'TSLA', Currency.USD), [ ]);

		expect(groups.length).toEqual(2);
	});

	it('should dispose bindings from the replaced tree', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const position = positionTestFactory.createPosition(portfolio.portfolio, 'AAPL', Currency.USD);

		const container = new PositionContainer([ createPortfolioTreeDefinition() ], [ portfolio ], [ position ], [ ]);

		const group = container.getGroup(treeName, [ 'totals', portfolio.portfolio, position.position ]);

		const currentPrice = group.data.currentPrice;

		container.replaceTree(createAssetTreeDefinition());
		container.setQuotes([ { lastPrice: 200, symbol: 'AAPL' } ], [ ]);

		expect(group.data.currentPrice).toEqual(currentPrice);
	});

	it('should preserve top-level group bindings when requested', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const position = positionTestFactory.createPosition(portfolio.portfolio, 'AAPL', Currency.USD);

		const totalDefinition = new PositionLevelDefinition('Total', PositionLevelType.OTHER, x => 'totals', x => 'Total', x => Currency.USD);

		const initialDefinition = new PositionTreeDefinition(treeName, [
			totalDefinition,
			new PositionLevelDefinition('Portfolio', PositionLevelType.PORTFOLIO, x => x.portfolio.portfolio, x => x.portfolio.name, x => Currency.USD),
			new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x => x.position.instrument.currency)
		]);

		const replacementDefinition = new PositionTreeDefinition(treeName, [
			totalDefinition,
			new PositionLevelDefinition('Asset', PositionLevelType.OTHER, x => PositionLevelDefinition.getKeyForAssetClassGroup(x.position.instrument.type, x.position.instrument.currency), x => x.position.instrument.type.alternateDescription, x => x.position.instrument.currency),
			new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x => x.position.instrument.currency)
		]);

		const container = new PositionContainer([ initialDefinition ], [ portfolio ], [ position ], [ ]);
		const total = container.getGroup(treeName, [ 'totals' ]);

		container.replaceTree(replacementDefinition, true);

		expect(container.getGroup(treeName, [ 'totals' ])).toBe(total);
	});
});

describe('When positions change while calculations are suspended', () => {
	'use strict';

	const treeName = 'positions';

	it('should refresh market percentages after resuming without queued quotes', () => {
		positionTestFactory.resetPositionCounter();

		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const removed = positionTestFactory.createPosition(portfolio.portfolio, 'AAPL', Currency.USD);
		const retained = positionTestFactory.createPosition(portfolio.portfolio, 'TSLA', Currency.USD);
		const added = positionTestFactory.createPosition(portfolio.portfolio, 'MSFT', Currency.USD);

		const definition = new PositionTreeDefinition(treeName, [
			new PositionLevelDefinition('Portfolio', PositionLevelType.PORTFOLIO, x => x.portfolio.portfolio, x => x.portfolio.name, x => Currency.USD),
			new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x => x.position.instrument.currency)
		]);

		const container = new PositionContainer([ definition ], [ portfolio ], [ removed, retained ], [ ]);
		const suspension = container.suspendCalculations();

		container.updatePosition(added, [ ]);
		container.removePosition(removed);

		suspension.dispose();

		const groups = container.getGroups(treeName, [ portfolio.portfolio ]);

		expect(groups.map(group => group.formatted.marketPercent)).toEqual([ '50.00%', '50.00%' ]);
	});
});

describe('When a position container uses currencies outside its default currency list', () => {
	'use strict';

	const treeName = 'positions';

	const createDefinitions = () => {
		return [
			new PositionTreeDefinition(treeName, [
				new PositionLevelDefinition('Total', PositionLevelType.OTHER, x => 'totals', x => 'Total', x => Currency.USD),
				new PositionLevelDefinition('Portfolio', PositionLevelType.PORTFOLIO, x => x.portfolio.portfolio, x => x.portfolio.name, x => Currency.USD),
				new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x => x.position.instrument.currency)
			])
		];
	};

	const createAssetDefinitions = () => {
		return [
			new PositionTreeDefinition(treeName, [
				new PositionLevelDefinition('Total', PositionLevelType.OTHER, x => 'totals', x => 'Total', x => Currency.USD),
				new PositionLevelDefinition('Portfolio', PositionLevelType.PORTFOLIO, x => x.portfolio.portfolio, x => x.portfolio.name, x => Currency.USD),
				new PositionLevelDefinition('Asset', PositionLevelType.OTHER, x => PositionLevelDefinition.getKeyForAssetClassGroup(x.position.instrument.type, x.position.instrument.currency), x => `${x.position.instrument.type.alternateDescription} (${x.position.instrument.currency.code})`, x => x.position.instrument.currency),
				new PositionLevelDefinition('Position', PositionLevelType.POSITION, x => x.position.position, x => x.position.instrument.symbol.barchart, x => x.position.instrument.currency)
			])
		];
	};

	beforeEach(() => {
		positionTestFactory.resetPositionCounter();
	});

	it('should register the forex symbol required by an initial ILS position', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const position = positionTestFactory.createPosition(portfolio.portfolio, 'ILS', Currency.ILS);

		const container = new PositionContainer(createDefinitions(), [ portfolio ], [ position ], [ ]);

		expect(container.getForexSymbols()).toContain('^USDILS');
	});

	it('should notify observers when an SGD position is added after construction', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const container = new PositionContainer(createDefinitions(), [ portfolio ], [ ], [ ]);

		const symbols = [ ];

		container.registerForexSymbolAddedHandler(symbol => symbols.push(symbol));
		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'SGD', Currency.SGD), [ ]);

		expect(symbols).toEqual([ '^USDSGD' ]);
	});

	it('should expose a new ILS asset group through existing bindings when a position is added', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const initialPosition = positionTestFactory.createPosition(portfolio.portfolio, 'USD', Currency.USD);

		const container = new PositionContainer(createAssetDefinitions(), [ portfolio ], [ initialPosition ], [ ]);

		const assetGroups = container.getGroups(treeName, [ 'totals', portfolio.portfolio ]);

		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'ILS', Currency.ILS), [ ]);

		expect(assetGroups.map(group => ({ key: group.data.key, description: group.data.description }))).toContain({
			key: PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.ILS),
			description: 'Equities (ILS)'
		});
	});

	it('should sort asset groups when a position creates a group after construction', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const initialPosition = positionTestFactory.createPosition(portfolio.portfolio, 'USD', Currency.USD);

		const container = new PositionContainer(createAssetDefinitions(), [ portfolio ], [ initialPosition ], [ ]);

		const assetGroups = container.getGroups(treeName, [ 'totals', portfolio.portfolio ]);

		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'ILS', Currency.ILS), [ ]);

		expect(assetGroups.map(group => group.data.description)).toEqual([ 'Equities (ILS)', 'Equities (USD)' ]);
	});

	it('should sort position groups when a position is added after construction', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const initialPosition = positionTestFactory.createPosition(portfolio.portfolio, 'USD', Currency.USD);

		const container = new PositionContainer(createAssetDefinitions(), [ portfolio ], [ initialPosition ], [ ]);

		const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);

		const positionGroups = container.getGroups(treeName, [ 'totals', portfolio.portfolio, assetKey ]);

		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'AA', Currency.USD), [ ]);

		expect(positionGroups.map(group => group.data.description)).toEqual([ 'AA', 'USD' ]);
	});

	it('should preserve position group ordering when an existing position is updated', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const firstPosition = positionTestFactory.createPosition(portfolio.portfolio, 'AA', Currency.USD);
		const secondPosition = positionTestFactory.createPosition(portfolio.portfolio, 'USD', Currency.USD);

		const container = new PositionContainer(createAssetDefinitions(), [ portfolio ], [ firstPosition, secondPosition ], [ ]);

		const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);

		const positionGroups = container.getGroups(treeName, [ 'totals', portfolio.portfolio, assetKey ]);

		container.updatePosition(firstPosition, [ ]);

		expect(positionGroups.map(group => group.data.description)).toEqual([ 'AA', 'USD' ]);
	});

	it('should preserve required group ordering when a position creates a group after construction', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const requiredGroups = [
			{ key: Currency.USD.code, description: 'Z USD', currency: Currency.USD },
			{ key: Currency.CAD.code, description: 'Y CAD', currency: Currency.CAD }
		];

		const definitions = [
			new PositionTreeDefinition(treeName, [
				new PositionLevelDefinition('Total', PositionLevelType.OTHER, x => 'totals', x => 'Total', x => Currency.USD),
				new PositionLevelDefinition('Currency', PositionLevelType.OTHER, x => x.position.instrument.currency.code, x => `Z ${x.position.instrument.currency.code}`, x => x.position.instrument.currency, requiredGroups)
			])
		];

		const initialPosition = positionTestFactory.createPosition(portfolio.portfolio, 'USD', Currency.USD);

		const container = new PositionContainer(definitions, [ portfolio ], [ initialPosition ], [ ]);

		const groups = container.getGroups(treeName, [ 'totals' ]);

		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'ILS', Currency.ILS), [ ]);

		expect(groups.map(group => group.data.description)).toEqual([ 'Z USD', 'Y CAD', 'Z ILS' ]);
	});

	it('should notify observers only once for multiple positions using the same new currency', () => {
		const portfolio = positionTestFactory.createPortfolio('portfolio', 'Portfolio');

		const container = new PositionContainer(createDefinitions(), [ portfolio ], [ ], [ ]);

		const symbols = [ ];

		container.registerForexSymbolAddedHandler(symbol => symbols.push(symbol));
		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'SGD-1', Currency.SGD), [ ]);
		container.updatePosition(positionTestFactory.createPosition(portfolio.portfolio, 'SGD-2', Currency.SGD), [ ]);

		expect(symbols.length).toEqual(1);
	});

	it('should preserve known exchange rates when a new currency is registered', () => {
		const firstPortfolio = positionTestFactory.createPortfolio('first', 'First');
		const secondPortfolio = positionTestFactory.createPortfolio('second', 'Second');

		const firstPosition = positionTestFactory.createPosition(firstPortfolio.portfolio, 'ILS', Currency.ILS);

		const container = new PositionContainer(createDefinitions(), [ firstPortfolio, secondPortfolio ], [ firstPosition ], [ ]);

		container.setQuotes([ ], [ { symbol: '^USDILS', lastPrice: 4 } ]);
		container.updatePosition(positionTestFactory.createPosition(secondPortfolio.portfolio, 'SGD', Currency.SGD), [ ]);

		const firstPortfolioGroup = container.getGroup(treeName, [ 'totals', firstPortfolio.portfolio ]);

		expect(firstPortfolioGroup.formatted.market).toEqual('114.00');
	});
});
