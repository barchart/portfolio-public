import * as array from '@barchart/common-js/lang/array.js';
import * as assert from '@barchart/common-js/lang/assert.js';
import ComparatorBuilder from '@barchart/common-js/collections/sorting/ComparatorBuilder.js';
import * as comparators from '@barchart/common-js/collections/sorting/comparators.js';
import Currency from '@barchart/common-js/lang/Currency.js';
import CurrencyTranslator from '@barchart/common-js/lang/CurrencyTranslator.js';
import Day from '@barchart/common-js/lang/Day.js';
import Decimal from '@barchart/common-js/lang/Decimal.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import DisposableStack from '@barchart/common-js/collections/specialized/DisposableStack.js';
import Event from '@barchart/common-js/messaging/Event.js';
import * as is from '@barchart/common-js/lang/is.js';
import Rate from '@barchart/common-js/lang/Rate.js';

import BindingTree from './binding/BindingTree.js';

import PositionSummaryFrame from '../data/PositionSummaryFrame.js';

import PositionLevelDefinition from './definitions/PositionLevelDefinition.js';
import PositionLevelType from './definitions/PositionLevelType.js';
import PositionTreeDefinition from './definitions/PositionTreeDefinition.js';

import PositionGroup from './PositionGroup.js';
import PositionItem from './PositionItem.js';

const DEFAULT_CURRENCY = Currency.USD;

const SUPPORTED_CURRENCIES = [
	Currency.AUD,
	Currency.CAD,
	Currency.CHF,
	Currency.CZK,
	Currency.DKK,
	Currency.GBP,
	Currency.GBX,
	Currency.EUR,
	Currency.HKD,
	Currency.JPY,
	Currency.NOK,
	Currency.SEK,
	Currency.USD
];

const STATIC_RATES = [
	Rate.fromPair(0.01, '^GBXGBP')
];

/**
 * A container for positions which groups the positions into one or more
 * trees for aggregation and display purposes. For example, positions could be
 * grouped first by asset class then by position.
 *
 * Furthermore, the container performs aggregation (driven primarily by price
 * changes) for each level of grouping.
 *
 * @public
 * @param {PositionTreeDefinition[]} definitions
 * @param {Object[]} portfolios - The portfolios.
 * @param {Object[]} positions - The positions (for all portfolios).
 * @param {Object[]} summaries - The positions summaries (for all positions).
 * @param {PositionSummaryFrame=} reportFrame - If specified, locks the current (and previous) periods to a specific frame, use for reporting.
 * @param {Day=} reportDate - The end date for the report frame.
 * @param {Array[]=} currencyPairs - The currency pairs.
 */
export default class PositionContainer {
	#definitions;

	#groupObservers;

	#calculationSuspensions;

	#suspendedForexQuotes;
	#suspendedPositionQuotes;

	#reporting;
	#useBarchartPriceFormattingRules;

	#positionSymbolAddedEvent;
	#positionSymbolRemovedEvent;
	#forexSymbolAddedEvent;

	#exchanges;

	#portfolios;
	#portfolioBindings;

	#reportDate;

	#currentSummaryFrame;
	#currentSummaryRange;

	#previousSummaryFrame;
	#previousSummaryRanges;

	#weekToDateSummaryRange;
	#monthToDateSummaryRange;
	#summariesCurrent;
	#summariesPrevious;
	#summariesWeekToDate;
	#summariesMonthToDate;
	#items;
	#symbols;
	#symbolsDisplay;
	#forexSymbols;
	#currencyTranslator;
	#nodes;

	#trees;

	constructor(definitions, portfolios, positions, summaries, reportFrame, reportDate, currencyPairs) {
		assert.argumentIsArray(definitions, 'definitions', PositionTreeDefinition, 'PositionTreeDefinition');
		assert.argumentIsArray(portfolios, 'portfolios');
		assert.argumentIsArray(positions, 'positions');
		assert.argumentIsArray(summaries, 'summaries');
		assert.argumentIsOptional(reportFrame, 'reportFrame', PositionSummaryFrame, 'PositionSummaryFrame');

		if (reportFrame) {
			assert.argumentIsRequired(reportDate, 'reportDate', Day, 'Day');
		}

		if (currencyPairs) {
			assert.argumentIsArray(currencyPairs, 'currencyPairs');

			currencyPairs.forEach((currencyPair) => {
				assert.argumentIsArray(currencyPair, 'currencyPair', Currency, 'Currency');
				assert.argumentIsValid(currencyPair.length, 'currencyPair.length', l => l === 2, 'has two items');
			});
		}

		this.#definitions = definitions;

		this.#groupObservers = { };

		this.#calculationSuspensions = new Set();

		this.#suspendedForexQuotes = new Map();
		this.#suspendedPositionQuotes = new Map();

		this.#reporting = reportFrame instanceof PositionSummaryFrame;
		this.#useBarchartPriceFormattingRules = false;

		this.#positionSymbolAddedEvent = new Event(this);
		this.#positionSymbolRemovedEvent = new Event(this);
		this.#forexSymbolAddedEvent = new Event(this);

		this.#exchanges = { };

		this.#portfolios = portfolios.reduce((map, portfolio) => {
			map[portfolio.portfolio] = portfolio;

			return map;
		}, { });

		this.#portfolioBindings = Object.keys(this.#portfolios).map(key => this.#portfolios[key]);

		if (reportFrame) {
			this.#reportDate = reportDate;

			this.#currentSummaryFrame = reportFrame;
			this.#currentSummaryRange = array.last(this.#currentSummaryFrame.getPriorRanges(reportDate, 0));

			this.#previousSummaryFrame = reportFrame;
			this.#previousSummaryRanges = this.#currentSummaryFrame.getPriorRanges(reportDate, 3);

			this.#previousSummaryRanges.pop();

			this.#weekToDateSummaryRange = null;
			this.#monthToDateSummaryRange = null;
		} else {
			this.#reportDate = null;

			this.#currentSummaryFrame = PositionSummaryFrame.YTD;
			this.#currentSummaryRange = array.first(this.#currentSummaryFrame.getRecentRanges(0));

			this.#previousSummaryFrame = PositionSummaryFrame.YEARLY;
			this.#previousSummaryRanges = this.#previousSummaryFrame.getRecentRanges(3);

			this.#previousSummaryRanges.shift();

			this.#weekToDateSummaryRange = array.first(PositionSummaryFrame.WTD.getRecentRanges(0));
			this.#monthToDateSummaryRange = array.first(PositionSummaryFrame.MTD.getRecentRanges(0));
		}

		this.#summariesCurrent = summaries.reduce((map, summary) => {
			addSummaryCurrent(map, summary, this.#currentSummaryFrame, this.#currentSummaryRange);

			return map;
		}, { });

		this.#summariesPrevious = summaries.reduce((map, summary) => {
			addSummaryPrevious(map, summary, this.#previousSummaryFrame, this.#previousSummaryRanges);

			return map;
		}, { });

		this.#summariesWeekToDate = summaries.reduce((map, summary) => {
			addSummaryForRange(map, summary, PositionSummaryFrame.WTD, this.#weekToDateSummaryRange);

			return map;
		}, { });

		this.#summariesMonthToDate = summaries.reduce((map, summary) => {
			addSummaryForRange(map, summary, PositionSummaryFrame.MTD, this.#monthToDateSummaryRange);

			return map;
		}, { });

		this.#items = positions.reduce((items, position) => {
			const item = this.#createPositionItem(position, !!reportFrame);

			if (item) {
				items.push(item);
			}

			return items;
		}, [ ]);

		this.#symbols = this.#items.reduce((map, item) => {
			addBarchartSymbol(map, item);

			return map;
		}, { });

		this.#symbolsDisplay = this.#items.reduce((map, item) => {
			addDisplaySymbol(map, item);

			return map;
		}, { });

		if (is.array(currencyPairs)) {
			currencyPairs.forEach((currencyPair) => {
				currencyPair.sort((a, b) => comparators.compareStrings(a.code, b.code));
			});

			this.#forexSymbols = array.unique(currencyPairs.map((currencyPair) => {
				return `^${currencyPair[0].code}${currencyPair[1].code}`;
			}));
		} else {
			this.#forexSymbols = SUPPORTED_CURRENCIES.reduce((symbols, currency) => {
				if (currency === DEFAULT_CURRENCY || currency === Currency.GBX) {
					return symbols;
				}

				symbols.push(`^${DEFAULT_CURRENCY.code}${currency.code}`);

				return symbols;
			}, [ ]);
		}

		const requiredCurrencies = positions.map(position => position.instrument.currency)
			.concat(portfolios.reduce((currencies, portfolio) => {
				if (portfolio.defaults && portfolio.defaults.currency) {
					currencies.push(portfolio.defaults.currency);
				}

				return currencies;
			}, [ ]));

		requiredCurrencies.forEach((currency) => {
			const symbol = getForexSymbolForTranslation(currency);

			if (symbol !== null && !this.#forexSymbols.includes(symbol)) {
				this.#forexSymbols.push(symbol);
			}
		});

		const forexQuotes = this.#forexSymbols.map((symbol) => {
			return Rate.fromPair(Decimal.ONE, symbol);
		});

		this.#currencyTranslator = new CurrencyTranslator(this.#forexSymbols.concat(STATIC_RATES.map(r => r.getSymbol())));
		this.#currencyTranslator.setRates(forexQuotes.concat(STATIC_RATES));

		this.#nodes = { };

		this.#trees = this.#definitions.reduce((map, treeDefinition) => {
			const tree = new BindingTree();

			this.#createGroups(tree, this.#items, treeDefinition, treeDefinition.definitions);

			map[treeDefinition.name] = tree;

			return map;
		}, { });

		Object.keys(this.#portfolios).forEach(key => this.#updateEmptyPortfolioGroups(this.#portfolios[key]));

		this.#recalculatePercentages();
	}

	/**
	 * Suspends recalculation of aggregated position data.
	 *
	 * @public
	 * @returns {Disposable}
	 */
	suspendCalculations() {
		const token = { };

		const disposable = Disposable.fromAction(() => {
			if (this.#calculationSuspensions.delete(token) && this.#calculationSuspensions.size === 0) {
				const positionQuotes = [ ...this.#suspendedPositionQuotes.values() ];
				const forexQuotes = [ ...this.#suspendedForexQuotes.values() ];

				this.#suspendedPositionQuotes = new Map();
				this.#suspendedForexQuotes = new Map();

				Object.keys(this.#trees).forEach((key) => {
					this.#trees[key].walk(group => group.resumeCalculations(), false, false);
				});

				this.setQuotes(positionQuotes, forexQuotes);
				this.#recalculatePercentages();
			}
		});

		this.#calculationSuspensions.add(token);

		if (this.#calculationSuspensions.size === 1) {
			Object.keys(this.#trees).forEach((key) => {
				this.#trees[key].walk(group => group.suspendCalculations(), false, false);
			});

			this.#recalculatePercentages();
		}

		return disposable;
	}

	getCalculationsSuspended() {
		return this.#calculationSuspensions.size !== 0;
	}

	/**
	 * Rebuilds an existing aggregation tree using a new definition.
	 *
	 * @public
	 * @param {PositionTreeDefinition} definition
	 * @param {Boolean=} preserveTopLevelGroups
	 */
	replaceTree(definition, preserveTopLevelGroups) {
		assert.argumentIsRequired(definition, 'definition', PositionTreeDefinition, 'PositionTreeDefinition');
		assert.argumentIsOptional(preserveTopLevelGroups, 'preserveTopLevelGroups', Boolean);

		const definitionIndex = this.#definitions.findIndex(candidate => candidate.name === definition.name);

		assert.argumentIsValid(definitionIndex, 'definition.name', index => index !== -1, 'matches an existing tree');

		const previousDefinition = this.#definitions[definitionIndex];
		const previousTree = this.#trees[definition.name];

		let tree;

		if (preserveTopLevelGroups) {
			assert.argumentIsValid(definition.definitions[0], 'definition.definitions[0]', candidate => candidate === previousDefinition.definitions[0], 'matches the existing top-level definition');

			tree = previousTree;

			tree.getChildren().forEach(groupTree => {
				groupTree.getChildren().slice().forEach(child => this.#disposeGroupTree(child));

				this.#groupObservers[groupTree.getValue().id].dispose();

				delete this.#groupObservers[groupTree.getValue().id];

				this.#initializeGroupObservers(groupTree, definition);
				this.#createGroups(groupTree, groupTree.getValue().items, definition, array.dropLeft(definition.definitions));
			});
		} else {
			tree = new BindingTree();

			this.#createGroups(tree, this.#items, definition, definition.definitions);
			this.#disposeTree(previousTree);
		}

		this.#definitions.splice(definitionIndex, 1, definition);
		this.#trees[definition.name] = tree;

		Object.keys(this.#portfolios).forEach(key => this.#updateEmptyPortfolioGroups(this.#portfolios[key]));

		this.#recalculatePercentages();
	}

	/**
	 * Returns Barchart's user identifier for the container's portfolios. If
	 * the container has no portfolios, a null value is returned.
	 *
	 * @public
	 * @returns {String|null}
	 */
	getBarchartUserId() {
		const keys = Object.keys(this.#portfolios);

		if (keys.length > 0) {
			const firstKey = keys[0];
			const firstPortfolio = this.#portfolios[firstKey];

			return firstPortfolio.user;
		}

		return null;
	}

	/**
	 * Returns customer's user identifier for the container's portfolios. If
	 * the container has no portfolios, or if the portfolio(s) are not owned
	 * by a remote customer, a null value is returned.
	 *
	 * @public
	 * @returns {String|null}
	 */
	getCustomerUserId() {
		const keys = Object.keys(this.#portfolios);

		if (keys.length > 0) {
			const firstKey = keys[0];
			const firstPortfolio = this.#portfolios[firstKey];

			if (firstPortfolio.legacy && firstPortfolio.legacy.user) {
				return firstPortfolio.legacy.user;
			}
		}

		return null;
	}

	/**
	 * Indicates if a portfolio has been added to the container.
	 *
	 * @public
	 * @param {Object} portfolio
	 * @returns {boolean}
	 */
	hasPortfolio(portfolio) {
		assert.argumentIsRequired(portfolio, 'portfolio', Object);
		assert.argumentIsRequired(portfolio.portfolio, 'portfolio.portfolio', String);

		const key = portfolio.portfolio;

		return Object.prototype.hasOwnProperty.call(this.#portfolios, key);
	}

	/**
	 * Adds a new portfolio to the container, injecting it into aggregation
	 * trees, as necessary.
	 *
	 * @public
	 * @param {Object} portfolio
	 */
	addPortfolio(portfolio) {
		assert.argumentIsRequired(portfolio, 'portfolio', Object);
		assert.argumentIsRequired(portfolio.portfolio, 'portfolio.portfolio', String);
		assert.argumentIsRequired(portfolio.name, 'portfolio.name', String);

		if (this.hasPortfolio(portfolio)) {
			return;
		}

		if (portfolio.defaults && portfolio.defaults.currency) {
			this.#registerCurrencyTranslation(portfolio.defaults.currency);
		}

		const key = portfolio.portfolio;

		this.#portfolios = Object.assign({}, this.#portfolios, { [key]: portfolio });
		this.#portfolioBindings.push(portfolio);

		this.#definitions.forEach((treeDefinition) => {
			const tree = this.#trees[treeDefinition.name];
			const levelDefinitions = treeDefinition.definitions;

			let portfolioRequiredGroup = null;

			let portfolioLevelDefinition = null;
			let portfolioLevelDefinitionIndex = null;

			levelDefinitions.forEach((levelDefinition, i) => {
				if (portfolioRequiredGroup === null) {
					portfolioRequiredGroup = levelDefinition.generateRequiredGroup(portfolio);

					if (portfolioRequiredGroup !== null) {
						portfolioLevelDefinition = levelDefinition;
						portfolioLevelDefinitionIndex = i;
					}
				}
			});

			if (portfolioRequiredGroup !== null) {
				let parentTrees = [ ];

				if (portfolioLevelDefinitionIndex === 0) {
					parentTrees.push(tree);
				} else {
					const parentLevelDefinition = levelDefinitions[ portfolioLevelDefinitionIndex - 1 ];

					tree.walk((group, groupTree) => {
						if (group.definition === parentLevelDefinition) {
							parentTrees.push(groupTree);
						}
					}, false, false);
				}

				const overrideRequiredGroups = [ portfolioRequiredGroup ];

				parentTrees.forEach((t) => {
					this.#createGroups(t, [ ], treeDefinition, levelDefinitions.slice(portfolioLevelDefinitionIndex), overrideRequiredGroups);
				});
			}
		});

		this.#updateEmptyPortfolioGroups(portfolio);
	}

	/**
	 * Updates the portfolio data. For example, a portfolio's name might change.
	 *
	 * @public
	 * @param {Object} portfolio
	 */
	updatePortfolio(portfolio) {
		assert.argumentIsRequired(portfolio, 'portfolio', Object);
		assert.argumentIsRequired(portfolio.portfolio, 'portfolio.portfolio', String);

		if (!this.hasPortfolio(portfolio)) {
			return;
		}

		if (portfolio.defaults && portfolio.defaults.currency) {
			this.#registerCurrencyTranslation(portfolio.defaults.currency);
		}

		this.#portfolios[portfolio.portfolio] = portfolio;

		const portfolioIndex = this.#portfolioBindings.findIndex(candidate => candidate.portfolio === portfolio.portfolio);

		if (!(portfolioIndex < 0)) {
			this.#portfolioBindings.splice(portfolioIndex, 1, portfolio);
		}

		getPositionItemsForPortfolio(this.#items, portfolio.portfolio).forEach(item => item.updatePortfolio(portfolio));

		this.#updateEmptyPortfolioGroups(portfolio);
	}

	/**
	 * Removes an existing portfolio, and all of its positions, from the container. This
	 * also triggers removal of the portfolio and its positions from any applicable
	 * aggregation trees.
	 *
	 * @public
	 * @param {Object} portfolio
	 */
	removePortfolio(portfolio) {
		assert.argumentIsRequired(portfolio, 'portfolio', Object);
		assert.argumentIsRequired(portfolio.portfolio, 'portfolio.portfolio', String);

		if (!this.hasPortfolio(portfolio)) {
			return;
		}

		getPositionItemsForPortfolio(this.#items, portfolio.portfolio).forEach(item => this.#removePositionItem(item));

		delete this.#portfolios[portfolio.portfolio];

		this.#portfolios = Object.assign({}, this.#portfolios);

		array.remove(this.#portfolioBindings, candidate => candidate.portfolio === portfolio.portfolio);

		Object.keys(this.#trees).forEach((key) => {
			this.#trees[key].walk((group, groupNode) => {
				if (group.definition.type === PositionLevelType.PORTFOLIO && group.key === PositionLevelDefinition.getKeyForPortfolioGroup(portfolio)) {
					this.#severGroupNode(groupNode);
				}
			}, true, false);
		});

		this.#recalculatePercentages();
	}

	/**
	 * Adds a new position to the container or updates an existing position already
	 * in the container.
	 *
	 * @public
	 * @param {Object} position
	 * @param {Object[]} summaries
	 */
	updatePosition(position, summaries) {
		assert.argumentIsRequired(position, 'position', Object);
		assert.argumentIsRequired(position.position, 'position.position', String);
		assert.argumentIsRequired(position.portfolio, 'position.portfolio', String);
		assert.argumentIsArray(summaries, 'summaries');

		if (!Object.prototype.hasOwnProperty.call(this.#portfolios, position.portfolio)) {
			return;
		}

		this.#registerCurrencyTranslation(position.instrument.currency);

		const existingBarchartSymbols = this.getPositionSymbols(false, false);

		let exchangeCode = extractExchangeCode(position);
		let exchange = null;

		if (exchangeCode !== null) {
			exchange = this.#exchanges[exchangeCode] || null;
		}

		let currentQuote = null;
		let previousQuote = null;

		if (extractSymbolForBarchart(position)) {
			const similarPositionItem = this.#items.find(item => extractSymbolForBarchart(item.position) === extractSymbolForBarchart(position)) || null;

			if (similarPositionItem !== null) {
				currentQuote = similarPositionItem.quote || null;
				previousQuote = similarPositionItem.previousQuote || null;
			}
		}

		this.#removePositionItem(this.#items.find(item => item.position.position === position.position));

		summaries.forEach((summary) => {
			addSummaryCurrent(this.#summariesCurrent, summary, this.#currentSummaryFrame, this.#currentSummaryRange);
			addSummaryPrevious(this.#summariesPrevious, summary, this.#previousSummaryFrame, this.#previousSummaryRanges);
			addSummaryForRange(this.#summariesWeekToDate, summary, PositionSummaryFrame.WTD, this.#weekToDateSummaryRange);
			addSummaryForRange(this.#summariesMonthToDate, summary, PositionSummaryFrame.MTD, this.#monthToDateSummaryRange);
		});

		const item = this.#createPositionItem(position, false);

		addBarchartSymbol(this.#symbols, item);
		addDisplaySymbol(this.#symbolsDisplay, item);

		this.#items.push(item);

		const createGroupOrInjectItem = (parentTree, treeDefinition, levelDefinitions) => {
			if (levelDefinitions.length === 0) {
				return;
			}

			const levelDefinition = levelDefinitions[0];
			const levelKey = levelDefinition.keySelector(item);

			let groupTree;

			if (parentTree.getChildren().length > 0) {
				groupTree = parentTree.findChild(childGroup => childGroup.key === levelKey) || null;
			} else {
				groupTree = null;
			}

			if (groupTree !== null) {
				groupTree.getValue().addItem(item);

				createGroupOrInjectItem(groupTree, treeDefinition, array.dropLeft(levelDefinitions));
			} else {
				this.#createGroups(parentTree, [ item ], treeDefinition, levelDefinitions, [ ]);
			}
		};

		this.#definitions.forEach(definition => createGroupOrInjectItem(this.#trees[definition.name], definition, definition.definitions));

		const addedBarchartSymbol = extractSymbolForBarchart(item.position);

		if (addedBarchartSymbol !== null && !existingBarchartSymbols.some(existingBarchartSymbol => existingBarchartSymbol === addedBarchartSymbol)) {
			this.#positionSymbolAddedEvent.fire(addedBarchartSymbol);
		}

		if (exchange !== null) {
			item.setExchangeStatus(exchange);
		}

		if (previousQuote !== null) {
			item.setQuote(previousQuote);
		}

		if (currentQuote !== null) {
			item.setQuote(currentQuote);
		}

		this.#recalculatePercentages();
	}

	/**
	 * Removes a single position from the container.
	 *
	 * @public
	 * @param {Object} position
	 */
	removePosition(position) {
		assert.argumentIsRequired(position, 'position', Object);
		assert.argumentIsRequired(position.position, 'position.position', String);

		const positionItemToRemove = this.#items.find(item => item.position.position === position.position);
		const positionToRemove = positionItemToRemove ? positionItemToRemove.position || null : null;

		this.#removePositionItem(positionItemToRemove);

		this.#recalculatePercentages();

		if (positionToRemove) {
			const existingBarchartSymbols = this.getPositionSymbols(false, false);
			const removedBarchartSymbol = extractSymbolForBarchart(positionToRemove);

			if (removedBarchartSymbol !== null && !existingBarchartSymbols.some(existingBarchartSymbol => existingBarchartSymbol === removedBarchartSymbol)) {
				this.#positionSymbolRemovedEvent.fire(removedBarchartSymbol);
			}
		}
	}

	/**
	 * Returns a distinct list of all symbols used by the positions
	 * within the container.
	 *
	 * @public
	 * @param {Boolean} display - If true, all "display" symbols are returned; otherwise Barchart symbols are returned.
	 * @param {Boolean} excludeExpired - If true, only symbols for non-expired positions will be returned.
	 * @returns {String[]}
	 */
	getPositionSymbols(display, excludeExpired) {
		let items = this.#items;

		if (excludeExpired) {
			items = items.filter(item => !item.data.expired);
		}

		const symbols = items.reduce((symbols, item) => {
			const position = item.position;

			let symbol;

			if (display) {
				symbol = extractSymbolForDisplay(position);
			} else {
				symbol = extractSymbolForBarchart(position);
			}

			if (symbol !== null) {
				symbols.push(symbol);
			}

			return symbols;
		}, [ ]);

		return array.unique(symbols);
	}

	/**
	 * Causes a position to be flagged as locked (for editing).
	 *
	 * @public
	 * @param {Object} position
	 */
	setPositionLock(position) {
		if (position) {
			assert.argumentIsRequired(position, 'position', Object);
			assert.argumentIsRequired(position.position, 'position.position', String);

			const item = this.#items.find(i => i.position.position === position.position);

			if (item) {
				item.setPositionLock(position);
			}
		}
	}

	/**
	 * Returns a position's lock status.
	 *
	 * @public
	 * @param {Object} position
	 * @returns {Boolean}
	 */
	getPositionLock(position) {
		assert.argumentIsRequired(position, 'position', Object);
		assert.argumentIsRequired(position.position, 'position.position', String);

		const item = this.#items.find(i => i.position.position === position.position);

		return is.object(item) && item.data.locked;
	}

	/**
	 * Causes a position to be flagged as calculating.
	 *
	 * @public
	 * @param {Object} position
	 */
	setPositionCalculating(position) {
		if (position) {
			assert.argumentIsRequired(position, 'position', Object);
			assert.argumentIsRequired(position.position, 'position.position', String);

			const item = this.#items.find(i => i.position.position === position.position);

			if (item) {
				item.setPositionCalculating(position);
			}
		}
	}

	/**
	 * Returns a position's calculating status.
	 *
	 * @public
	 * @param {Object} position
	 * @returns {Boolean}
	 */
	getPositionCalculating(position) {
		assert.argumentIsRequired(position, 'position', Object);
		assert.argumentIsRequired(position.position, 'position.position', String);

		const item = this.#items.find(i => i.position.position === position.position);

		return is.object(item) && item.data.calculating;
	}

	/**
	 * Performs a batch update of both position quotes and forex quotes,
	 * triggering updates to position(s) and data aggregation(s).
	 *
	 * @public
	 * @param {Quote[]} positionQuotes
	 * @param {Quote[]} forexQuotes
	 * @param {Boolean=} force
	 */
	setQuotes(positionQuotes, forexQuotes, force) {
		assert.argumentIsArray(positionQuotes, 'positionQuotes');
		assert.argumentIsArray(forexQuotes, 'forexQuotes');
		assert.argumentIsOptional(force, 'force', Boolean);

		if (this.getCalculationsSuspended()) {
			forexQuotes.forEach((quote) => {
				const symbol = quote.symbol;

				this.#suspendedForexQuotes.set(symbol, quote);
			});

			positionQuotes.forEach((quote) => {
				const symbol = quote.symbol;

				this.#suspendedPositionQuotes.set(symbol, quote);
			});

			return;
		}

		if (forexQuotes.length !== 0) {
			forexQuotes.forEach((quote) => {
				const symbol = quote.symbol;

				if (symbol) {
					const rate = Rate.fromPair(quote.lastPrice, symbol);

					this.#currencyTranslator.setRate(rate);
				}
			});

			Object.keys(this.#trees).forEach((key) => {
				this.#trees[key].walk(group => group.refreshTranslations(), true, false);
			});
		}

		if (positionQuotes.length !== 0) {
			positionQuotes.forEach((quote) => {
				const symbol = quote.symbol;

				if (symbol) {
					if (Object.prototype.hasOwnProperty.call(this.#symbols, symbol)) {
						this.#symbols[symbol].forEach(item => item.setQuote(quote, force || false));
					}
				}
			});
		}

		if (positionQuotes.length !== 0 || forexQuotes.length !== 0) {
			this.#recalculatePercentages();
		}
	}

	/**
	 * Performs an update of an exchange's status, triggering updates to position(s) and
	 * data aggregation(s).
	 *
	 * @public
	 * @param {ExchangeStatus} exchange
	 */
	setExchangeStatus(exchange) {
		assert.argumentIsRequired(exchange, 'exchange', Object);
		assert.argumentIsRequired(exchange.code, 'exchange.code', String);
		assert.argumentIsRequired(exchange.currentDay, 'exchange.currentDay', Day, 'Day');
		assert.argumentIsRequired(exchange.currentOpened, 'exchange.currentOpened', Boolean);

		const code = exchange.code;

		this.#exchanges[code] = exchange;

		this.#items.forEach((item) => {
			if (extractExchangeCode(item.position) === code) {
				item.setExchangeStatus(exchange);
			}
		});
	}

	/**
	 * Returns current price for symbol provided.
	 *
	 * @public
	 * @param {String} symbol
	 * @returns {null|Number}
	 */
	getCurrentPrice(symbol) {
		assert.argumentIsRequired(symbol, 'symbol', String);

		let price;

		if (Object.prototype.hasOwnProperty.call(this.#symbols, symbol) && this.#symbols[symbol].length > 0) {
			price = this.#symbols[symbol][0].currentPrice;
		} else {
			price = null;
		}

		return price;
	}

	/**
	 * Returns the exchange code for the symbol
	 *
	 * @public
	 * @param {string} symbol
	 * @returns {string|null}
	 */
	getExchangeCode(symbol) {
		assert.argumentIsRequired(symbol, 'symbol', String);

		let code;

		if (Object.prototype.hasOwnProperty.call(this.#symbols, symbol) && this.#symbols[symbol].length > 0) {
			code = extractExchangeCode(this.#symbols[symbol][0].position);
		} else {
			code = null;
		}

		return code;
	}

	/**
	 * Returns all forex symbols that are required to do currency translations.
	 *
	 * @public
	 * @returns {String[]}
	 */
	getForexSymbols() {
		return this.#forexSymbols;
	}

	/**
	 * Updates fundamental data for a single symbol.
	 *
	 * @public
	 * @param {String} symbol
	 * @param {Boolean} display
	 * @param {Object} data
	 */
	setPositionFundamentalData(symbol, display, data) {
		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsRequired(display, 'display', Boolean);
		assert.argumentIsRequired(data, 'data', Object);

		let map;

		if (display) {
			map = this.#symbolsDisplay;
		} else {
			map = this.#symbols;
		}

		if (Object.prototype.hasOwnProperty.call(map, symbol)) {
			map[symbol].forEach(item => item.setPositionFundamentalData(data));
		}
	}

	/**
	 * Indicates if a news article exists for a symbol.
	 *
	 * @public
	 * @param {String} symbol
	 * @param {Boolean} display
	 * @param {Boolean} exists
	 */
	setNewsArticleExists(symbol, display, exists) {
		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsRequired(display, 'display', Boolean);
		assert.argumentIsRequired(exists, 'exists', Boolean);

		let map;

		if (display) {
			map = this.#symbolsDisplay;
		} else {
			map = this.#symbols;
		}

		if (Object.prototype.hasOwnProperty.call(map, symbol)) {
			map[symbol].forEach(item => item.setNewsArticleExists(exists));
		}
	}

	/**
	 * Returns a single level of grouping from one of the internal trees.
	 *
	 * @public
	 * @param {String} name
	 * @param {String[]} keys
	 * @param {Boolean=} actual
	 * @returns {PositionGroupBinding|PositionGroup}
	 */
	getGroup(name, keys, actual) {
		assert.argumentIsRequired(name, 'name', String);
		assert.argumentIsArray(keys, 'keys', String);
		assert.argumentIsOptional(actual, 'actual', Boolean);

		const group = findNode(this.#trees[name], keys).getValue();

		if (is.boolean(actual) && actual) {
			return group;
		} else {
			return group.binding;
		}
	}

	/**
	 * Returns all child groups from a level of grouping within one of
	 * the internal trees.
	 *
	 * @public
	 * @param {String} name
	 * @param {String[]} keys
	 * @param {Boolean=} actual
	 * @returns {PositionGroupBinding[]|PositionGroupBinding}
	 */
	getGroups(name, keys, actual) {
		assert.argumentIsRequired(name, 'name', String);
		assert.argumentIsArray(keys, 'keys', String);
		assert.argumentIsOptional(actual, 'actual', Boolean);

		const node = findNode(this.#trees[name], keys);

		if (is.boolean(actual) && actual) {
			return node.getChildren().map(node => node.getValue());
		} else {
			return node.getChildren2();
		}
	}

	/**
	 * Returns the immediate parent {@link PositionGroup} of a {@link PositionGroup}.
	 *
	 * @public
	 * @param {PositionGroup} group
	 * @returns {PositionGroup|null}
	 */
	getParentGroup(group) {
		assert.argumentIsRequired(group, 'group', PositionGroup, 'PositionGroup');

		return this.#findParentGroup(group, candidate => true);
	}

	/**
	 * Returns the parent {@link PositionGroup} which represents a portfolio.
	 *
	 * @public
	 * @param {PositionGroup} group
	 * @returns {PositionGroup|null}
	 */
	getParentGroupForPortfolio(group) {
		assert.argumentIsRequired(group, 'group', PositionGroup, 'PositionGroup');

		return this.#findParentGroup(group, candidate => candidate.definition.type === PositionLevelType.PORTFOLIO);
	}

	/**
	 * Returns all portfolios in the container.
	 *
	 * @public
	 * @returns {Object[]}
	 */
	getPortfolios() {
		return this.#portfolioBindings;
	}

	/**
	 * Returns all positions for the given portfolio.
	 *
	 * @public
	 * @param {String} portfolio
	 * @returns {Object[]}
	 */
	getPositions(portfolio) {
		assert.argumentIsRequired(portfolio, 'portfolio', String);

		return getPositionItemsForPortfolio(this.#items, portfolio)
			.map((item) => {
				return item.position;
			});
	}

	/**
	 * Returns a single position for a portfolio.
	 *
	 * @public
	 * @param {String} portfolio
	 * @param {String} position
	 * @returns {Object|null}
	 */
	getPosition(portfolio, position) {
		assert.argumentIsRequired(position, 'position', String);

		return this.getPositions(portfolio).find(p => p.position === position) || null;
	}

	/**
	 * Registers an observer for symbol addition (this occurs when a new position is added
	 * for a symbol that does not already exist in the container). This event only fires
	 * after the constructor completes (and initial positions have been added).
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerPositionSymbolAddedHandler(handler) {
		return this.#positionSymbolAddedEvent.register(handler);
	}

	/**
	 * Registers an observer for symbol removal (this occurs when the last position for a
	 * symbol is removed from the container).
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerPositionSymbolRemovedHandler(handler) {
		return this.#positionSymbolRemovedEvent.register(handler);
	}

	/**
	 * Registers an observer for forex symbol addition (this occurs when a position or
	 * portfolio uses a currency that was not registered when the container was created).
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerForexSymbolAddedHandler(handler) {
		return this.#forexSymbolAddedEvent.register(handler);
	}

	/**
	 * Changes rules for price formatting.
	 *
	 * @public
	 * @param {boolean} value
	 */
	setBarchartPriceFormattingRules(value) {
		assert.argumentIsRequired(value, 'value', Boolean);

		if (this.#useBarchartPriceFormattingRules !== value) {
			this.#useBarchartPriceFormattingRules = value;

			Object.keys(this.#trees).forEach((key) => {
				this.#trees[key].walk(group => group.setBarchartPriceFormattingRules(this.#useBarchartPriceFormattingRules));
			});
		}
	}

	#registerCurrencyTranslation(currency) {
		const symbol = getForexSymbolForTranslation(currency);

		if (symbol === null || this.#forexSymbols.includes(symbol)) {
			return;
		}

		this.#forexSymbols.push(symbol);

		this.#currencyTranslator.addSymbol(symbol);
		this.#currencyTranslator.setRate(Rate.fromPair(Decimal.ONE, symbol));

		this.#forexSymbolAddedEvent.fire(symbol);
	}

	#findParentGroup(group, predicate) {
		const groupNode = this.#nodes[group.id];

		if (groupNode) {
			const resultNode = groupNode.findParent((candidateGroup, candidateNode) => !candidateNode.getIsRoot() && predicate(candidateGroup));

			if (resultNode) {
				return resultNode.getValue();
			}
		}

		return null;
	}

	#addGroupObserver(group, disposable) {
		const id = group.id;

		if (!Object.prototype.hasOwnProperty.call(this.#groupObservers, id)) {
			this.#groupObservers[id] = new DisposableStack();
		}

		this.#groupObservers[id].push(disposable);
	}

	#initializeGroupObservers(groupTree, treeDefinition) {
		const group = groupTree.getValue();

		this.#addGroupObserver(group, group.registerGroupExcludedChangeHandler(() => {
			groupTree.climb((parentGroup, parentTree) => {
				if (parentGroup) {
					let excludedItems = [];

					parentTree.walk((childGroup) => {
						if (childGroup.excluded) {
							excludedItems = excludedItems.concat(childGroup.items);
						}
					}, false, false);

					parentGroup.setExcludedItems(array.unique(excludedItems));
				}
			}, false);

			if (treeDefinition.exclusionDependencies.length > 0) {
				const dependantTrees = treeDefinition.exclusionDependencies.reduce((trees, name) => {
					if (Object.prototype.hasOwnProperty.call(this.#trees, name)) {
						trees.push(this.#trees[name]);
					}

					return trees;
				}, [ ]);

				if (dependantTrees.length > 0) {
					let excludedItems = [ ];

					groupTree.getRoot().walk((childGroup) => {
						if (childGroup.excluded) {
							excludedItems = excludedItems.concat(childGroup.items);
						}
					}, false, false);

					dependantTrees.forEach((dependantTrees) => {
						dependantTrees.walk((childGroup) => {
							childGroup.setExcludedItems(excludedItems);
						}, false, false);
					});
				}
			}

			this.#recalculatePercentages();
		}));
	}

	#createGroups(parentTree, items, treeDefinition, levelDefinitions, overrideRequiredGroups) {
		if (levelDefinitions.length === 0) {
			return;
		}

		const currencyTranslator = this.#currencyTranslator;

		const levelDefinition = levelDefinitions[0];

		const populatedObjects = array.groupBy(items, levelDefinition.keySelector);
		const populatedGroups = Object.keys(populatedObjects).reduce((list, key) => {
			const items = populatedObjects[key];
			const first = items[0];

			const group = new PositionGroup(levelDefinition, items, levelDefinition.currencySelector(first), currencyTranslator, key, levelDefinition.descriptionSelector(first), this.getCalculationsSuspended());

			group.setBarchartPriceFormattingRules(this.#useBarchartPriceFormattingRules);

			list.push(group);

			return list;
		}, [ ]);

		const requiredGroupsToUse = overrideRequiredGroups || levelDefinition.requiredGroups;

		const missingGroups = array.difference(requiredGroupsToUse.map(group => group.key), populatedGroups.map(group => group.key))
			.map((key) => {
				return requiredGroupsToUse.find(g => g.key === key);
			});

		const emptyGroups = missingGroups.map((group) => {
			const empty = new PositionGroup(levelDefinition, [ ], group.currency, currencyTranslator, group.key, group.description, this.getCalculationsSuspended());

			empty.setBarchartPriceFormattingRules(this.#useBarchartPriceFormattingRules);

			return empty;
		});

		const compositeGroups = populatedGroups.concat(emptyGroups);

		const comparator = createGroupComparator(levelDefinition.requiredGroups);

		compositeGroups.forEach((group) => {
			const childTree = parentTree.addChild(group, comparator);

			this.#nodes[group.id] = childTree;

			group.setParentGroup(this.getParentGroup(group));
			group.setPortfolioGroup(this.getParentGroupForPortfolio(group));

			this.#initializeGroupObservers(childTree, treeDefinition);

			this.#createGroups(childTree, group.items, treeDefinition, array.dropLeft(levelDefinitions));
		});
	}

	#updateEmptyPortfolioGroups(portfolio) {
		Object.keys(this.#trees).forEach((key) => {
			this.#trees[key].walk((group) => {
				if (group.definition.type === PositionLevelType.PORTFOLIO && group.key === PositionLevelDefinition.getKeyForPortfolioGroup(portfolio) && group.getIsEmpty()) {
					group.updatePortfolio(portfolio);
				}
			}, true, false);
		});
	}

	#createPositionItem(position, requireCurrentSummary) {
		const portfolio = this.#portfolios[position.portfolio];

		if (portfolio) {
			const currentSummary = this.#summariesCurrent[ position.position ] || null;
			const previousSummaries = this.#summariesPrevious[ position.position ] || getSummaryArray(this.#previousSummaryRanges);

			const periodSummaries = {
				weekToDate: this.#summariesWeekToDate[ position.position ] || null,
				monthToDate: this.#summariesMonthToDate[ position.position ] || null
			};

			if (!requireCurrentSummary || currentSummary !== null) {
				return new PositionItem(portfolio, position, currentSummary, previousSummaries, this.#reporting, this.#reportDate, periodSummaries);
			}
		}

		return null;
	}

	#removePositionItem(positionItem) {
		if (!positionItem) {
			return;
		}

		delete this.#summariesCurrent[positionItem.position.position];
		delete this.#summariesPrevious[positionItem.position.position];
		delete this.#summariesWeekToDate[positionItem.position.position];
		delete this.#summariesMonthToDate[positionItem.position.position];

		array.remove(this.#items, i => i === positionItem);

		const barchartSymbol = extractSymbolForBarchart(positionItem.position);

		if (Object.prototype.hasOwnProperty.call(this.#symbols, barchartSymbol)) {
			array.remove(this.#symbols[barchartSymbol], i => i === positionItem);
		}

		const displaySymbol = extractSymbolForDisplay(positionItem.position);

		if (Object.prototype.hasOwnProperty.call(this.#symbolsDisplay, displaySymbol)) {
			array.remove(this.#symbolsDisplay[displaySymbol], i => i === positionItem);
		}

		Object.keys(this.#trees).forEach((key) => {
			this.#trees[key].walk((group, groupNode) => {
				if (group.definition.type === PositionLevelType.POSITION && group.key === positionItem.position.position) {
					this.#severGroupNode(groupNode);
				}
			}, true, false);
		});

		positionItem.dispose();
	}

	#severGroupNode(groupNodeToSever) {
		groupNodeToSever.sever();

		groupNodeToSever.walk(group => {
			delete this.#nodes[group.id];

			if (Object.prototype.hasOwnProperty.call(this.#groupObservers, group.id)) {
				const disposable = this.#groupObservers[group.id];

				delete this.#groupObservers[group.id];

				disposable.dispose();
			}
		}, false, true);
	}

	#disposeTree(tree) {
		tree.getChildren().slice().forEach(child => this.#disposeGroupTree(child));
	}

	#disposeGroupTree(groupTree) {
		groupTree.walk(group => {
			delete this.#nodes[group.id];

			if (Object.prototype.hasOwnProperty.call(this.#groupObservers, group.id)) {
				this.#groupObservers[group.id].dispose();

				delete this.#groupObservers[group.id];
			}

			group.dispose();
		}, false, true);

		groupTree.sever();
	}

	#recalculatePercentages() {
		if (this.getCalculationsSuspended()) {
			return;
		}

		Object.keys(this.#trees).forEach((key) => {
			this.#trees[key].walk(group => group.refreshMarketPercent(), false, false);
		});
	}

	toString() {
		return '[PositionContainer]';
	}
}

function findNode(tree, keys) {
	return keys.reduce((tree, key) => tree.findChild(group => group.key === key), tree);
}

function getForexSymbolForTranslation(currency) {
	if (!(currency instanceof Currency) || currency === DEFAULT_CURRENCY) {
		return null;
	}

	const currencyToUse = currency === Currency.GBX ? Currency.GBP : currency;

	return `^${DEFAULT_CURRENCY.code}${currencyToUse.code}`;
}

function extractSymbolForBarchart(position) {
	if (position.instrument && position.instrument.symbol && position.instrument.symbol.barchart) {
		return position.instrument.symbol.barchart;
	}

	return null;
}

function extractSymbolForDisplay(position) {
	if (position.instrument && position.instrument.symbol && position.instrument.symbol.display) {
		return position.instrument.symbol.display;
	}

	return null;
}

function extractExchangeCode(position) {
	if (position.instrument && position.instrument.exchange) {
		return position.instrument.exchange;
	}

	return null;
}

function createGroupComparator(requiredGroups) {
	let builder;

	if (requiredGroups.length !== 0) {
		const ordering = requiredGroups.reduce((map, group, index) => {
			map[group.description] = index;

			return map;
		}, { });

		const getIndex = (description) => {
			if (Object.prototype.hasOwnProperty.call(ordering, description)) {
				return ordering[description];
			} else {
				return Number.MAX_VALUE;
			}
		};

		builder = ComparatorBuilder.startWith((a, b) => {
			return comparators.compareNumbers(getIndex(a.description), getIndex(b.description));
		}).thenBy((a, b) => {
			return comparators.compareStrings(a.description, b.description);
		});
	} else {
		builder = ComparatorBuilder.startWith((a, b) => {
			return comparators.compareStrings(a.description, b.description);
		});
	}

	return builder.toComparator();
}

function getPositionItemsForPortfolio(items, portfolio) {
	return items.reduce((positionItems, item) => {
		if (item.position.portfolio === portfolio) {
			positionItems.push(item);
		}

		return positionItems;
	}, [ ]);
}

function getSummaryArray(ranges) {
	return ranges.map(range => null);
}

function addSummaryCurrent(map, summary, currentSummaryFrame, currentSummaryRange) {
	if (summary.frame === currentSummaryFrame && currentSummaryRange.start.getIsEqual(summary.start.date) && currentSummaryRange.end.getIsEqual(summary.end.date)) {
		const key = summary.position;

		map[key] = summary;
	}
}

function addSummaryPrevious(map, summary, previousSummaryFrame, previousSummaryRanges) {
	if (summary.frame === previousSummaryFrame) {
		const key = summary.position;

		if (!Object.prototype.hasOwnProperty.call(map, key)) {
			map[key] = getSummaryArray(previousSummaryRanges);
		}

		const index = previousSummaryRanges.findIndex(r => r.start.getIsEqual(summary.start.date) && r.end.getIsEqual(summary.end.date));

		if (!(index < 0)) {
			map[key][index] = summary;
		}
	}
}

function addSummaryForRange(map, summary, frame, range) {
	if (range !== null && summary.frame === frame && range.start.getIsEqual(summary.start.date) && range.end.getIsEqual(summary.end.date)) {
		map[summary.position] = summary;
	}
}

function addBarchartSymbol(map, item) {
	const barchartSymbol = extractSymbolForBarchart(item.position);

	if (barchartSymbol) {
		if (!Object.prototype.hasOwnProperty.call(map, barchartSymbol)) {
			map[barchartSymbol] = [ ];
		}

		map[barchartSymbol].push(item);
	}
}

function addDisplaySymbol(map, item) {
	const displaySymbol = extractSymbolForDisplay(item.position);

	if (displaySymbol) {
		if (!Object.prototype.hasOwnProperty.call(map, displaySymbol)) {
			map[displaySymbol] = [ ];
		}

		map[displaySymbol].push(item);
	}
}

/**
 * @namespace Schema
 */

/**
 * @typedef Quote
 * @memberOf Schema
 * @type Object
 * @property {string} symbol
 * @property {number} lastPrice
 * @property {string} lastPriceDirection
 * @property {number} previousPrice
 * @property {number} priceChange
 * @property {number} percentChange
 * @property {number} openPrice
 * @property {number} highPrice
 * @property {number} lowPrice
 * @property {number} volume
 * @property {string} askPrice
 * @property {string} bidPrice
 * @property {string} timeDisplay
 * @property {Day|null} lastDay
 */

/**
 * @typedef ExchangeStatus
 * @memberOf Schema
 * @type Object
 * @property {string} code
 * @property {Day} currentDay
 * @property {boolean} currentOpened
 */
