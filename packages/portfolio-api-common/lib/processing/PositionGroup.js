import * as array from '@barchart/common-js/lang/array.js';
import * as assert from '@barchart/common-js/lang/assert.js';
import DisposableStack from '@barchart/common-js/collections/specialized/DisposableStack.js';
import Currency from '@barchart/common-js/lang/Currency.js';
import CurrencyTranslator from '@barchart/common-js/lang/CurrencyTranslator.js';
import Decimal from '@barchart/common-js/lang/Decimal.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import Event from '@barchart/common-js/messaging/Event.js';
import * as formatter from '@barchart/common-js/lang/formatter.js';
import * as is from '@barchart/common-js/lang/is.js';

import fractionFormatter from '@barchart/common-market-js/format/fraction.js';

import InstrumentType from '../data/InstrumentType.js';
import FilterMode from '../data/FilterMode.js';

import PositionLevelDefinition from './definitions/PositionLevelDefinition.js';
import PositionLevelType from './definitions/PositionLevelType.js';

import PositionGroupBinding from './binding/PositionGroupBinding.js';

let counter = 0;

const DAYS_PER_YEAR = 365;

const DIRECTION_DOWN = 'down';
const DIRECTION_UNCHANGED = 'unchanged';
const DIRECTION_UP = 'up';

const FUNDAMENTAL_FIELDS = [ 'percentChange1m', 'percentChange1y', 'percentChange3m', 'percentChangeYtd' ];

/**
 * A grouping of {@link PositionItem} instances. The group aggregates from across
 * all the positions and performs currency translation, as necessary.
 *
 * @public
 * @param {PositionLevelDefinition} definition
 * @param {PositionItem[]} items
 * @param {Currency} currency
 * @param {CurrencyTranslator} currencyTranslator
 * @param {String} key
 * @param {String} description
 * @param {Boolean} calculationsSuspended
 */
export default class PositionGroup {
	#id;

	#definition;

	#items;

	#parentGroup;
	#portfolioGroup;

	#currency;
	#currencyTranslator;
	#bypassCurrencyTranslation;

	#useBarchartPriceFormattingRules;

	#key;
	#description;

	#single;
	#homogeneous;

	#calculationsSuspended;

	#excluded;
	#showClosedPositions;
	#showOpenedPositions;

	#groupExcludedChangeEvent;
	#showClosedPositionsChangeEvent;
	#showOpenedPositionsChangeEvent;

	#filterMode;

	#excludedItems;
	#excludedItemMap;
	#consideredItems;
	#itemBindings;

	#dataFormat;
	#dataActual;

	#binding;

	constructor(definition, items, currency, currencyTranslator, key, description, calculationsSuspended) {
		this.#id = counter++;

		this.#definition = definition;

		this.#items = items;

		this.#parentGroup = null;
		this.#portfolioGroup = null;

		this.#currency = currency || Currency.CAD;
		this.#currencyTranslator = currencyTranslator;
		this.#bypassCurrencyTranslation = false;

		this.#useBarchartPriceFormattingRules = false;

		this.#key = key;
		this.#description = description;

		this.#single = this.#definition.single;
		this.#homogeneous = this.#definition.homogeneous;

		this.#calculationsSuspended = calculationsSuspended;

		this.#excluded = false;
		this.#showClosedPositions = false;
		this.#showOpenedPositions = false;

		this.#groupExcludedChangeEvent = new Event(this);
		this.#showClosedPositionsChangeEvent = new Event(this);
		this.#showOpenedPositionsChangeEvent = new Event(this);

		this.#filterMode = FilterMode.OPEN;

		this.#excludedItems = [ ];
		this.#excludedItemMap = { };
		this.#consideredItems = this.#items.slice(0);
		this.#itemBindings = new Map();

		this.#dataFormat = { };
		this.#dataActual = { };

		this.#dataFormat.key = this.#key;
		this.#dataFormat.id = this.#id;
		this.#dataFormat.description = this.#description;
		this.#dataFormat.levelTypeCode = this.#definition.type.code;
		this.#dataFormat.single = this.#single;
		this.#dataFormat.homogeneous = this.#homogeneous;
		this.#dataFormat.currencyCode = this.#currency.code;
		this.#dataFormat.filterModeCode = this.#filterMode.code;
		this.#dataFormat.open = false;
		this.#dataFormat.linked = false;
		this.#dataFormat.hasLinked = false;
		this.#dataFormat.hasManual = false;
		this.#dataFormat.positions = [ ];
		this.#dataFormat.excluded = this.#excluded;
		this.#dataFormat.hide = false;
		this.#dataFormat.invalid = false;
		this.#dataFormat.locked = false;
		this.#dataFormat.calculating = false;
		this.#dataFormat.expired = false;
		this.#dataFormat.empty = this.#items.length === 0;
		this.#dataFormat.newsExists = false;
		this.#dataFormat.quantity = null;
		this.#dataFormat.quantityZero = true;
		this.#dataFormat.quantityPrevious = null;
		this.#dataFormat.basisPrice = null;
		this.#dataFormat.unrealizedPrice = null;
		this.#dataFormat.unrealizedPricePercent = null;
		this.#dataFormat.unrealizedPricePositive = false;
		this.#dataFormat.unrealizedPriceNegative = false;
		this.#dataFormat.instrument = null;
		this.#dataFormat.fundamental = { };

		this.#dataActual.key = this.#key;
		this.#dataActual.description = this.#description;
		this.#dataActual.newsExists = false;
		this.#dataActual.quantity = null;
		this.#dataActual.quantityPrevious = null;
		this.#dataActual.basisPrice = null;
		this.#dataActual.unrealizedPrice = null;
		this.#dataActual.unrealizedPricePercent = null;

		if (this.#single && items.length === 1) {
			const item = items[0];

			this.#dataFormat.portfolio = item.portfolio.portfolio;
			this.#dataFormat.position = item.position.position;

			this.#dataFormat.instrument = item.position.instrument;
			this.#dataFormat.fundamental = item.data.fundamental || { };
		} else {
			this.#dataFormat.portfolio = null;
			this.#dataFormat.position = null;
		}

		if (this.#homogeneous && items.length !== 0) {
			const item = items[0];

			this.#dataFormat.instrument = item.position.instrument;
			this.#dataFormat.fundamental = item.data.fundamental || { };
		}

		this.#dataActual.quoteLast = null;
		this.#dataActual.quoteOpen = null;
		this.#dataActual.quoteHigh = null;
		this.#dataActual.quoteLow = null;
		this.#dataActual.quoteChange = null;
		this.#dataActual.quoteChangePercent = null;
		this.#dataActual.quoteTime = null;
		this.#dataActual.quoteVolume = null;

		this.#dataFormat.quoteLast = null;
		this.#dataFormat.quoteOpen = null;
		this.#dataFormat.quoteHigh = null;
		this.#dataFormat.quoteLow = null;
		this.#dataFormat.quoteChange = null;
		this.#dataFormat.quoteChangePercent = null;
		this.#dataFormat.quoteTime = null;
		this.#dataFormat.quoteVolume = null;
		this.#dataFormat.quoteChangeDirection = DIRECTION_UNCHANGED;
		this.#dataFormat.quoteChangePositive = false;
		this.#dataFormat.quoteChangeNegative = false;

		this.#dataActual.currentPrice = null;
		this.#dataActual.basis = null;
		this.#dataActual.basis2 = null;
		this.#dataActual.realized = null;
		this.#dataActual.realizedToday = null;
		this.#dataActual.income = null;
		this.#dataActual.dividends = null;
		this.#dataActual.market = null;
		this.#dataActual.market2 = null;
		this.#dataActual.marketPercent = null;
		this.#dataActual.marketPercentPortfolio = null;
		this.#dataActual.unrealized = null;
		this.#dataActual.unrealizedToday = null;
		this.#dataActual.gainToday = null;
		this.#dataActual.todayDivisor = null;
		this.#dataActual.todaysGainLossPercent = null;
		this.#dataActual.total = null;
		this.#dataActual.summaryTotalCurrent = null;
		this.#dataActual.summaryTotalPrevious = null;
		this.#dataActual.summaryTotalPrevious2 = null;
		this.#dataActual.marketPrevious = null;
		this.#dataActual.marketPrevious2 = null;
		this.#dataActual.marketChange = null;
		this.#dataActual.marketChangePercent = null;
		this.#dataActual.cashTotal = null;
		this.#dataActual.totalDivisor = null;
		this.#dataActual.periodDivisorCurrent = null;
		this.#dataActual.periodDivisorPrevious = null;
		this.#dataActual.periodDivisorPrevious2 = null;
		this.#dataActual.weekToDateGain = null;
		this.#dataActual.weekToDateDivisor = null;
		this.#dataActual.weekToDatePercent = null;
		this.#dataActual.weekToDateComplete = false;
		this.#dataActual.monthToDateGain = null;
		this.#dataActual.monthToDateDivisor = null;
		this.#dataActual.monthToDatePercent = null;
		this.#dataActual.monthToDateComplete = false;
		this.#dataActual.daysHeld = null;
		this.#dataActual.weeksHeld = null;
		this.#dataActual.holdingPeriodComplete = false;
		this.#dataActual.annualizedDaysHeld = null;
		this.#dataActual.annualizedReturnPercent = null;

		this.#dataFormat.currentPrice = null;
		this.#dataFormat.basis = null;
		this.#dataFormat.basis2 = null;
		this.#dataFormat.realized = null;
		this.#dataFormat.realizedPercent = null;
		this.#dataFormat.realizedPositive = false;
		this.#dataFormat.realizedNegative = false;
		this.#dataFormat.realizedToday = null;
		this.#dataFormat.realizedTodayPositive = false;
		this.#dataFormat.realizedTodayNegative = false;
		this.#dataFormat.income = null;
		this.#dataFormat.dividends = null;
		this.#dataFormat.market = null;
		this.#dataFormat.market2 = null;
		this.#dataFormat.marketPercent = null;
		this.#dataFormat.marketPercentPortfolio = null;
		this.#dataFormat.marketDirection = DIRECTION_UNCHANGED;
		this.#dataFormat.unrealized = null;
		this.#dataFormat.unrealizedPercent = null;
		this.#dataFormat.unrealizedPositive = false;
		this.#dataFormat.unrealizedNegative = false;
		this.#dataFormat.unrealizedToday = null;
		this.#dataFormat.unrealizedTodayPositive = false;
		this.#dataFormat.unrealizedTodayNegative = false;
		this.#dataFormat.gainToday = null;
		this.#dataFormat.gainTodayPositive = false;
		this.#dataFormat.gainTodayNegative = false;
		this.#dataFormat.todaysGainLossPercent = null;
		this.#dataFormat.total = null;
		this.#dataFormat.totalPositive = false;
		this.#dataFormat.totalNegative = false;
		this.#dataFormat.summaryTotalCurrent = null;
		this.#dataFormat.summaryTotalCurrentPositive = false;
		this.#dataFormat.summaryTotalCurrentNegative = false;
		this.#dataFormat.summaryTotalPrevious = null;
		this.#dataFormat.summaryTotalPreviousPositive = false;
		this.#dataFormat.summaryTotalPreviousNegative = false;
		this.#dataFormat.summaryTotalPrevious2 = null;
		this.#dataFormat.summaryTotalPrevious2Positive = false;
		this.#dataFormat.summaryTotalPrevious2Negative = false;
		this.#dataFormat.marketPrevious = null;
		this.#dataFormat.marketPrevious2 = null;
		this.#dataFormat.marketChange = null;
		this.#dataFormat.marketChangePercent = null;
		this.#dataFormat.cashTotal = null;
		this.#dataFormat.portfolioType = null;

		this.#dataActual.periodPrice = null;
		this.#dataActual.periodPricePrevious = null;

		this.#dataFormat.periodPrice = null;
		this.#dataFormat.periodPricePrevious = null;

		this.#dataActual.periodIncome = null;
		this.#dataActual.periodIncomePrevious = null;
		this.#dataActual.periodDividends = null;
		this.#dataActual.periodDividendsPrevious = null;
		this.#dataActual.periodRealized = null;
		this.#dataActual.periodUnrealized = null;

		this.#dataFormat.periodIncome = null;
		this.#dataFormat.periodIncomePrevious = null;
		this.#dataFormat.periodDividends = null;
		this.#dataFormat.periodDividendsPrevious = null;
		this.#dataFormat.periodRealized = null;
		this.#dataFormat.periodUnrealized = null;

		this.#dataActual.totalPercent = null;
		this.#dataActual.periodPercent = null;
		this.#dataActual.periodPercentPrevious = null;
		this.#dataActual.periodPercentPrevious2 = null;

		this.#dataFormat.totalPercent = null;
		this.#dataFormat.periodPercent = null;
		this.#dataFormat.periodPercentPrevious = null;
		this.#dataFormat.periodPercentPrevious2 = null;
		this.#dataFormat.weekToDateGain = null;
		this.#dataFormat.weekToDatePercent = null;
		this.#dataFormat.monthToDateGain = null;
		this.#dataFormat.monthToDatePercent = null;
		this.#dataFormat.daysHeld = null;
		this.#dataFormat.weeksHeld = null;
		this.#dataFormat.annualizedReturnPercent = null;

		this.#dataActual.todayQuote = null;
		this.#dataActual.todayExchange = null;

		this.#dataFormat.todayQuote = null;
		this.#dataFormat.todayExchange = null;

		this.#dataActual.todayPrice = null;
		this.#dataActual.todayPricePrevious = null;

		this.#dataFormat.todayPrice = null;
		this.#dataFormat.todayPricePrevious = null;

		this.#binding = new PositionGroupBinding(this.#dataFormat, {
			changeCurrency: currency => this.changeCurrency(currency),
			setExcluded: value => this.setExcluded(value),
			setFilterMode: mode => this.setFilterMode(mode)
		});

		this.#items.forEach((item) => {
			this.#bindItem(item);
		});

		this.refresh();
	}

	/**
	 * A unique (and otherwise meaningless) identifier for the group.
	 *
	 * @public
	 * @returns {Number}
	 */
	get id() {
		return this.#id;
	}

	/**
	 * The {@link PositionLevelDefinition} which was used to generate this group.
	 *
	 * @public
	 * @returns {PositionLevelDefinition}
	 */
	get definition() {
		return this.#definition;
	}

	/**
	 * The key of the group.
	 *
	 * @public
	 * @returns {String}
	 */
	get key() {
		return this.#key;
	}

	/**
	 * The description of the group.
	 *
	 * @public
	 * @returns {String}
	 */
	get description() {
		return this.#description;
	}

	/**
	 * The {@link Currency} which all aggregated data is presented in.
	 *
	 * @public
	 * @returns {Currency}
	 */
	get currency() {
		return this.#currency;
	}

	/**
	 * The {@link PositionItem} instances which for which aggregated data is compiled.
	 *
	 * @public
	 * @returns {PositionItem[]}
	 */
	get items() {
		return this.#items;
	}

	/**
	 * The string-based, human-readable aggregated data for the group.
	 *
	 * @public
	 * @returns {Object}
	 */
	get data() {
		return this.#dataFormat;
	}

	/**
	 * The raw aggregated data for the group (typically {@link Decimal} instances).
	 *
	 * @public
	 * @returns {Object}
	 */
	get actual() {
		return this.#dataActual;
	}

	/**
	 * The binding data for the group.
	 *
	 * @public
	 * @returns {PositionGroupBinding}
	 */
	get binding() {
		return this.#binding;
	}

	/**
	 * Indicates if the group will only contain one {@link PositionItem} — that is,
	 * indicates if the group represents a single position.
	 *
	 * @public
	 * @returns {Boolean}
	 */
	get single() {
		return this.#single;
	}

	/**
	 * Indicates if the group will only contain {@link PositionItem} instances
	 * that share the same instrument.
	 *
	 * @public
	 * @returns {Boolean}
	 */
	get homogeneous() {
		return this.#homogeneous;
	}

	/**
	 * Indicates if the group should be excluded from higher-level aggregations.
	 *
	 * @public
	 * @returns {Boolean}
	 */
	get excluded() {
		return this.#excluded;
	}

	/**
	 * Suspends recalculation of aggregated group data.
	 *
	 * @public
	 */
	suspendCalculations() {
		this.#calculationsSuspended = true;
	}

	/**
	 * Resumes recalculation of aggregated group data.
	 *
	 * @public
	 */
	resumeCalculations() {
		if (this.#calculationsSuspended) {
			this.#calculationsSuspended = false;

			this.refresh();
		}
	}

	/**
	 * Changes the group currency.
	 *
	 * @public
	 * @param {Currency} currency
	 */
	changeCurrency(currency) {
		assert.argumentIsRequired(currency, 'currency', Currency, 'Currency');

		if (this.#currency !== currency) {
			this.#currency = currency;

			this.refresh();
		}
	}

	/**
	 * Sets the immediate parent group (allowing for calculation of relative
	 * percentages).
	 *
	 * @public
	 * @param {PositionGroup} group
	 */
	setParentGroup(group) {
		assert.argumentIsOptional(group, 'group', PositionGroup, 'PositionGroup');

		if (this.#parentGroup !== null) {
			throw new Error('The parent group has already been set.');
		}

		this.#parentGroup = group;
	}

	/**
	 * Sets the nearest parent group for a portfolio (allowing for calculation
	 * of relative percentages).
	 *
	 * @public
	 * @param {PositionGroup} group
	 */
	setPortfolioGroup(group) {
		assert.argumentIsOptional(group, 'group', PositionGroup, 'PositionGroup');

		if (this.#portfolioGroup !== null) {
			throw new Error('The portfolio group has already been set.');
		}

		this.#portfolioGroup = group;
	}

	/**
	 * Adds a new {@link PositionItem} to the group.
	 *
	 * @public
	 * @param {PositionItem} item
	 */
	addItem(item) {
		this.#items.push(item);
		this.#consideredItems.push(item);

		this.#dataFormat.empty = false;

		this.#bindItem(item);

		this.refresh();

		if (this.#excluded) {
			this.setExcluded(false);
			this.setExcluded(true);
		}
	}

	/**
	 * Sets the list of items which are excluded from group aggregation calculations.
	 *
	 * @public
	 * @param {Object[]} items
	 */
	setExcludedItems(items) {
		this.#excludedItems = items;
		this.#consideredItems = array.difference(this.#items, this.#excludedItems);

		this.#excludedItemMap = this.#excludedItems.reduce((map, item) => {
			const key = item.position.position;

			map[key] = item;

			return map;
		}, { });

		this.refresh();
	}

	/**
	 * Set a flag to indicate if parent groups should exclude this group's
	 * items from their calculations.
	 *
	 * @public
	 * @param {Boolean} value
	 */
	setExcluded(value) {
		assert.argumentIsRequired(value, 'value', Boolean);

		if (this.#excluded !== value) {
			this.#excluded = value;
			this.#dataFormat.excluded = value;

			this.#groupExcludedChangeEvent.fire(value);
		}
	}

	setShowClosedPositions(value) {
		assert.argumentIsRequired(value, 'value', Boolean);

		if (this.#showClosedPositions !== value) {
			this.#showClosedPositionsChangeEvent.fire(this.#showClosedPositions = value);
		}
	}

	setShowOpenedPositions(value) {
		assert.argumentIsRequired(value, 'value', Boolean);

		if (this.#showOpenedPositions !== value) {
			this.#showOpenedPositionsChangeEvent.fire(this.#showOpenedPositions = value);
		}
	}

	setFilterMode(mode) {
		assert.argumentIsRequired(mode, 'mode', FilterMode);

		const showClosed = mode !== FilterMode.OPEN;
		const showOpen = mode !== FilterMode.CLOSED;

		this.#filterMode = mode;
		this.#dataFormat.filterModeCode = mode.code;

		this.setShowClosedPositions(showClosed);
		this.setShowOpenedPositions(showOpen);
	}

	/**
	 * Updates the portfolio data. For example, a portfolio's name might change. This
	 * function only affects {@link PositionLevelType.PORTFOLIO} groups.
	 *
	 * @public
	 * @param {Object} portfolio
	 */
	updatePortfolio(portfolio) {
		if (this.#definition.type !== PositionLevelType.PORTFOLIO || this.#key !== PositionLevelDefinition.getKeyForPortfolioGroup(portfolio) || !this.getIsEmpty()) {
			return;
		}

		this.#description = PositionLevelDefinition.getDescriptionForPortfolioGroup(portfolio);

		this.#dataActual.description = this.#description;
		this.#dataFormat.description = this.#description;

		let portfolioType;

		if (portfolio.miscellany && portfolio.miscellany.data.type && portfolio.miscellany.data.type.value) {
			portfolioType = portfolio.miscellany.data.type.value;
		} else {
			portfolioType = null;
		}

		this.#dataFormat.portfolioType = formatString(portfolioType);

		this.changeCurrency(this.#definition.currencySelector({ portfolio }));
	}

	/**
	 * Causes all aggregated data to be recalculated.
	 *
	 * @public
	 */
	refresh() {
		if (this.#calculationsSuspended) {
			return;
		}

		this.#calculateStaticData(this.#definition);

		const item = this.#items[0];

		if (item && item.quote !== null) {
			this.#refreshQuoteData(item.quote, item);
		}

		this.#calculatePriceData(null, true);
	}

	/**
	 * Causes the percent of the group, with respect to the parent group's
	 * total, to be recalculated.
	 *
	 * @public
	 */
	refreshMarketPercent() {
		if (this.#calculationsSuspended) {
			return;
		}

		this.#calculateMarketPercent(this.#parentGroup, this.#portfolioGroup);
	}

	/**
	 * Causes aggregated data to be recalculated using a new exchange rate.
	 *
	 * @public
	 */
	refreshTranslations() {
		if (this.#bypassCurrencyTranslation) {
			return;
		}

		this.refresh();
	}

	/**
	 * Indicates if the group contains any items.
	 *
	 * @public
	 * @returns {boolean}
	 */
	getIsEmpty() {
		return this.#items.length === 0;
	}

	/**
	 * Adds an observer for changes to the exclusion of the group
	 * from higher level aggregations.
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerGroupExcludedChangeHandler(handler) {
		return this.#groupExcludedChangeEvent.register(handler);
	}

	/**
	 * Releases bindings to the group's position items.
	 *
	 * @public
	 */
	dispose() {
		this.#itemBindings.forEach(bindings => bindings.dispose());
		this.#itemBindings.clear();
	}

	/**
	 * Changes rules for price formatting.
	 *
	 * @public
	 * @param {boolean} value
	 */
	setBarchartPriceFormattingRules(value) {
		assert.argumentIsRequired(value, 'value', Boolean);

		if (this.#useBarchartPriceFormattingRules === value) {
			return;
		}

		this.#useBarchartPriceFormattingRules = value;

		if ((this.#single || this.#homogeneous) && this.#dataActual.currentPrice) {
			const item = this.#items[0];

			const instrument = item.position.instrument;
			const currency = instrument.currency;

			this.#dataFormat.currentPrice = formatFraction(this.#dataActual.currentPrice, currency, instrument, this.#useBarchartPriceFormattingRules);

			this.#dataFormat.quoteLast = formatFraction(this.#dataActual.quoteLast, currency, instrument, this.#useBarchartPriceFormattingRules);
			this.#dataFormat.quoteOpen = formatFraction(this.#dataActual.quoteOpen, currency, instrument, this.#useBarchartPriceFormattingRules);
			this.#dataFormat.quoteHigh = formatFraction(this.#dataActual.quoteHigh, currency, instrument, this.#useBarchartPriceFormattingRules);
			this.#dataFormat.quoteLow = formatFraction(this.#dataActual.quoteLow, currency, instrument, this.#useBarchartPriceFormattingRules);

			this.#dataFormat.quoteChange = formatFraction(this.#dataActual.quoteChange, currency, instrument, this.#useBarchartPriceFormattingRules);
		}
	}

	#refreshQuoteData(quote, sender) {
		if (!(this.#single || (this.#homogeneous && sender === this.#items[0]))) {
			return;
		}

		const instrument = sender.position.instrument;
		const currency = instrument.currency;

		this.#dataActual.currentPrice = is.number(quote.lastPrice) ? quote.lastPrice : null;
		this.#dataActual.quoteLast = is.number(quote.previousPrice) ? quote.previousPrice : null;
		this.#dataActual.quoteOpen = is.number(quote.openPrice) ? quote.openPrice : null;
		this.#dataActual.quoteHigh = is.number(quote.highPrice) ? quote.highPrice : null;
		this.#dataActual.quoteLow = is.number(quote.lowPrice) ? quote.lowPrice : null;

		this.#dataFormat.currentPrice = formatFraction(this.#dataActual.currentPrice, currency, instrument, this.#useBarchartPriceFormattingRules);
		this.#dataFormat.quoteLast = formatFraction(this.#dataActual.quoteLast, currency, instrument, this.#useBarchartPriceFormattingRules);
		this.#dataFormat.quoteOpen = formatFraction(this.#dataActual.quoteOpen, currency, instrument, this.#useBarchartPriceFormattingRules);
		this.#dataFormat.quoteHigh = formatFraction(this.#dataActual.quoteHigh, currency, instrument, this.#useBarchartPriceFormattingRules);
		this.#dataFormat.quoteLow = formatFraction(this.#dataActual.quoteLow, currency, instrument, this.#useBarchartPriceFormattingRules);

		this.#dataActual.quoteChange = is.number(quote.priceChange) ? quote.priceChange : null;
		this.#dataActual.quoteChangePercent = is.number(quote.percentChange) ? quote.percentChange : null;

		this.#dataFormat.quoteChange = formatFraction(this.#dataActual.quoteChange, currency, instrument, this.#useBarchartPriceFormattingRules);
		this.#dataFormat.quoteChangePercent = formatPercent(new Decimal(this.#dataActual.quoteChangePercent || 0), 2);

		this.#dataActual.quoteTime = quote.timeDisplay;
		this.#dataActual.quoteVolume = is.number(quote.volume) ? quote.volume : null;

		this.#dataFormat.quoteTime = formatString(this.#dataActual.quoteTime);
		this.#dataFormat.quoteVolume = formatNumber(this.#dataActual.quoteVolume, 0);

		const quoteChangePositive = quote.lastPriceDirection === 'up';
		const quoteChangeNegative = quote.lastPriceDirection === 'down';

		setTimeout(() => this.#dataFormat.quoteChangeDirection = formatDirection(quoteChangePositive, quoteChangeNegative), 0);

		this.#dataFormat.quoteChangePositive = is.number(this.#dataActual.quoteChange) && this.#dataActual.quoteChange > 0;
		this.#dataFormat.quoteChangeNegative = is.number(this.#dataActual.quoteChange) && this.#dataActual.quoteChange < 0;
	}

	#bindItem(item) {
		const quoteBinding = item.registerQuoteChangeHandler((quote, sender) => {
			if (this.#calculationsSuspended) {
				return;
			}

			this.#refreshQuoteData(quote, sender);

			this.#calculatePriceData(sender, false);
		});

		const fundamentalBinding = item.registerFundamentalDataChangeHandler((data) => {
			if (this.#single || this.#homogeneous) {
				this.#dataFormat.fundamental = data;

				return;
			}

			const fundamentalData = this.items.reduce((sums, item, i) => {
				if (item.data && item.data.fundamental && item.data.fundamental.raw) {
					const fundamental = item.data.fundamental.raw;

					FUNDAMENTAL_FIELDS.forEach((fieldName) => {
						const summary = sums[fieldName];
						const value = fundamental[fieldName];

						if (is.number(value)) {
							summary.total = sums[fieldName].total + value;
							summary.count = sums[fieldName].count + 1;
						}

						if ((i + 1) === this.items.length) {
							let averageFormat;

							if (summary.count > 0) {
								averageFormat = formatPercent(new Decimal(summary.total / summary.count), 2, true);
							} else {
								averageFormat = '—';
							}

							summary.averageFormat = averageFormat;
						}
					});
				}

				return sums;
			}, FUNDAMENTAL_FIELDS.reduce((sums, fieldName) => {
				sums[fieldName] = { total: 0, count: 0, averageFormat: '—' };

				return sums;
			}, { }));

			this.#dataFormat.fundamental = FUNDAMENTAL_FIELDS.reduce((format, fieldName) => {
				format[fieldName] = fundamentalData[fieldName].averageFormat;

				return format;
			}, { });
		});

		let newsBinding = Disposable.getEmpty();
		let lockedBinding = Disposable.getEmpty();
		let calculatingBinding = Disposable.getEmpty();

		if (this.#single || this.#homogeneous) {
			newsBinding = item.registerNewsExistsChangeHandler((exists) => {
				this.#dataActual.newsExists = exists;
				this.#dataFormat.newsExists = exists;
			});
		}

		if (this.#single) {
			lockedBinding = item.registerLockChangeHandler((locked) => {
				this.#dataFormat.locked = locked;
			});

			calculatingBinding = item.registerCalculatingChangeHandler((calculating) => {
				this.#dataFormat.calculating = calculating;
			});
		}

		const portfolioChangeBinding = item.registerPortfolioChangeHandler((portfolio) => {
			const descriptionSelector = this.#definition.descriptionSelector;

			this.#description = descriptionSelector(this.#items[0]);

			this.#dataActual.description = this.#description;
			this.#dataFormat.description = this.#description;

			if (this.#definition.type !== PositionLevelType.PORTFOLIO || this.#key !== PositionLevelDefinition.getKeyForPortfolioGroup(portfolio)) {
				return;
			}

			const currencySelector = this.#definition.currencySelector;

			this.changeCurrency(currencySelector({ portfolio }));
		});

		const bindings = DisposableStack.fromArray([
			quoteBinding,
			fundamentalBinding,
			newsBinding,
			lockedBinding,
			calculatingBinding,
			portfolioChangeBinding
		]);

		let disposalBinding;

		disposalBinding = item.registerPositionItemDisposeHandler(() => {
			bindings.dispose();

			this.#itemBindings.delete(item);

			array.remove(this.#items, i => i === item);
			array.remove(this.#excludedItems, i => i === item);
			array.remove(this.#consideredItems, i => i === item);

			delete this.#excludedItemMap[item.position.position];

			this.#dataFormat.empty = this.#items.length === 0;

			this.refresh();
		});

		bindings.push(disposalBinding);

		this.#itemBindings.set(item, bindings);
	}

	#calculateStaticData(definition) {
		const actual = this.#dataActual;
		const format = this.#dataFormat;

		const currency = this.currency;
		const currencyTranslator = this.#currencyTranslator;

		const items = this.#consideredItems;

		format.currencyCode = currency.code;

		setPositionsFormat(format, this.#items);

		this.#bypassCurrencyTranslation = items.every(item => item.currency === currency);

		const translate = (item, value) => {
			if (item.currency === currency || value.getIsZero()) {
				return value;
			}

			return currencyTranslator.translate(value, item.currency, currency);
		};
		const updates = items.reduce((updates, item) => {
			updates.basis = updates.basis.add(translate(item, item.data.basis));

			if (item.position.instrument.type === InstrumentType.FUTURE) {
				if (this.single) {
					updates.basis2 = null;
				}
			} else {
				updates.basis2 = updates.basis2.add(translate(item, item.data.basis));
			}

			updates.realized = updates.realized.add(translate(item, item.data.realized));
			updates.unrealized = updates.unrealized.add(translate(item, item.data.unrealized));
			updates.realizedToday = updates.realizedToday.add(translate(item, item.data.realizedToday));
			updates.income = updates.income.add(translate(item, item.data.income));
			updates.dividends = updates.dividends.add(translate(item, item.data.dividends));
			updates.summaryTotalCurrent = updates.summaryTotalCurrent.add(translate(item, item.data.periodGain));
			updates.summaryTotalPrevious = updates.summaryTotalPrevious.add(translate(item, item.data.periodGainPrevious));
			updates.summaryTotalPrevious2 = updates.summaryTotalPrevious2.add(translate(item, item.data.periodGainPrevious2));
			updates.marketPrevious = updates.marketPrevious.add(translate(item, item.data.marketPrevious));
			updates.marketPrevious2 = updates.marketPrevious2.add(translate(item, item.data.marketPrevious2));

			updates.periodIncome = updates.periodIncome.add(translate(item, item.data.periodIncome));
			updates.periodIncomePrevious = updates.periodIncomePrevious.add(translate(item, item.data.periodIncomePrevious));
			updates.periodDividends = updates.periodDividends.add(translate(item, item.data.periodDividends));
			updates.periodDividendsPrevious = updates.periodDividendsPrevious.add(translate(item, item.data.periodDividendsPrevious));
			updates.periodRealized = updates.periodRealized.add(translate(item, item.data.periodRealized));
			updates.periodUnrealized = updates.periodUnrealized.add(translate(item, item.data.periodUnrealized));

			if (item.position.instrument.type === InstrumentType.CASH) {
				updates.cashTotal = updates.cashTotal.add(translate(item, item.data.market));
			}

			updates.totalDivisor = updates.totalDivisor.add(translate(item, item.data.totalDivisor));
			updates.periodDivisorCurrent = updates.periodDivisorCurrent.add(translate(item, item.data.periodDivisor));
			updates.periodDivisorPrevious = updates.periodDivisorPrevious.add(translate(item, item.data.periodDivisorPrevious));
			updates.periodDivisorPrevious2 = updates.periodDivisorPrevious2.add(translate(item, item.data.periodDivisorPrevious2));
			updates.weekToDateGain = updates.weekToDateGain.add(translate(item, item.data.weekToDateGain));
			updates.weekToDateDivisor = updates.weekToDateDivisor.add(translate(item, item.data.weekToDateDivisor));
			updates.monthToDateGain = updates.monthToDateGain.add(translate(item, item.data.monthToDateGain));
			updates.monthToDateDivisor = updates.monthToDateDivisor.add(translate(item, item.data.monthToDateDivisor));

			if (this.homogeneous) {
				updates.quantity = updates.quantity.add(item.data.quantity);
			}

			return updates;
		}, {
			basis: Decimal.ZERO,
			basis2: Decimal.ZERO,
			realized: Decimal.ZERO,
			unrealized: Decimal.ZERO,
			realizedToday: Decimal.ZERO,
			income: Decimal.ZERO,
			dividends: Decimal.ZERO,
			summaryTotalCurrent: Decimal.ZERO,
			summaryTotalPrevious: Decimal.ZERO,
			summaryTotalPrevious2: Decimal.ZERO,
			marketPrevious: Decimal.ZERO,
			marketPrevious2: Decimal.ZERO,
			periodIncome: Decimal.ZERO,
			periodIncomePrevious: Decimal.ZERO,
			periodDividends: Decimal.ZERO,
			periodDividendsPrevious: Decimal.ZERO,
			periodRealized: Decimal.ZERO,
			periodUnrealized: Decimal.ZERO,
			cashTotal: Decimal.ZERO,
			totalDivisor: Decimal.ZERO,
			periodDivisorCurrent: Decimal.ZERO,
			periodDivisorPrevious: Decimal.ZERO,
			periodDivisorPrevious2: Decimal.ZERO,
			weekToDateGain: Decimal.ZERO,
			weekToDateDivisor: Decimal.ZERO,
			monthToDateGain: Decimal.ZERO,
			monthToDateDivisor: Decimal.ZERO,
			quantity: Decimal.ZERO
		});

		actual.basis = updates.basis;
		actual.basis2 = updates.basis2;
		actual.realized = updates.realized;
		actual.unrealized = updates.unrealized;
		actual.realizedToday = updates.realizedToday;
		actual.income = updates.income;
		actual.dividends = updates.dividends;
		actual.summaryTotalCurrent = updates.summaryTotalCurrent;
		actual.summaryTotalPrevious = updates.summaryTotalPrevious;
		actual.summaryTotalPrevious2 = updates.summaryTotalPrevious2;
		actual.marketPrevious = updates.marketPrevious;
		actual.marketPrevious2 = updates.marketPrevious2;
		actual.periodIncome = updates.periodIncome;
		actual.periodIncomePrevious = updates.periodIncomePrevious;
		actual.periodDividends = updates.periodDividends;
		actual.periodDividendsPrevious = updates.periodDividendsPrevious;
		actual.periodRealized = updates.periodRealized;
		actual.periodUnrealized = updates.periodUnrealized;
		actual.cashTotal = updates.cashTotal;
		actual.totalDivisor = updates.totalDivisor;
		actual.periodDivisorCurrent = updates.periodDivisorCurrent;
		actual.periodDivisorPrevious = updates.periodDivisorPrevious;
		actual.periodDivisorPrevious2 = updates.periodDivisorPrevious2;
		actual.weekToDateGain = updates.weekToDateGain;
		actual.weekToDateDivisor = updates.weekToDateDivisor;
		actual.monthToDateGain = updates.monthToDateGain;
		actual.monthToDateDivisor = updates.monthToDateDivisor;

		const holdingItem = this.single && items.length === 1 ? items[0] : null;

		actual.daysHeld = holdingItem === null ? null : holdingItem.data.daysHeld;
		actual.weeksHeld = holdingItem === null ? null : holdingItem.data.weeksHeld;

		const nonCashItems = items.filter(item => item.position.instrument.type !== InstrumentType.CASH);

		actual.holdingPeriodComplete = nonCashItems.length !== 0 && nonCashItems.every(item => item.data.daysHeld !== null);

		actual.annualizedDaysHeld = nonCashItems.reduce((daysHeld, item) => {
			if (item.data.daysHeld === null) {
				return daysHeld;
			}

			return daysHeld === null ? item.data.daysHeld : Math.max(daysHeld, item.data.daysHeld);
		}, null);

		actual.weekToDateComplete = nonCashItems.every(item => item.data.weekToDateSummaryExists);
		actual.monthToDateComplete = nonCashItems.every(item => item.data.monthToDateSummaryExists);

		if (this.homogeneous) {
			actual.quantity = updates.quantity;
		}

		format.basis = formatCurrency(actual.basis, currency);
		format.basis2 = formatCurrency(actual.basis2, currency);
		format.realized = formatCurrency(actual.realized, currency);
		format.realizedPositive = actual.realized.getIsPositive();
		format.realizedNegative = actual.realized.getIsNegative();
		format.unrealized = formatCurrency(actual.unrealized, currency);
		format.realizedToday = formatCurrency(actual.realizedToday, currency);
		format.realizedTodayPositive = actual.realizedToday.getIsPositive();
		format.realizedTodayNegative = actual.realizedToday.getIsNegative();
		format.income = formatCurrency(actual.income, currency);
		format.dividends = formatCurrency(actual.dividends, currency);
		format.summaryTotalCurrent = formatCurrency(updates.summaryTotalCurrent, currency);
		format.summaryTotalCurrentPositive = updates.summaryTotalCurrent.getIsPositive();
		format.summaryTotalCurrentNegative = updates.summaryTotalCurrent.getIsNegative();
		format.summaryTotalPrevious = formatCurrency(updates.summaryTotalPrevious, currency);
		format.summaryTotalPreviousPositive = updates.summaryTotalPrevious.getIsPositive();
		format.summaryTotalPreviousNegative = updates.summaryTotalPrevious.getIsNegative();
		format.summaryTotalPrevious2 = formatCurrency(updates.summaryTotalPrevious2, currency);
		format.summaryTotalPrevious2Positive = updates.summaryTotalPrevious2.getIsPositive();
		format.summaryTotalPrevious2Negative = updates.summaryTotalPrevious2.getIsNegative();
		format.marketPrevious = formatCurrency(updates.marketPrevious, currency);
		format.marketPrevious2 = formatCurrency(updates.marketPrevious2, currency);
		format.periodIncome = formatCurrency(updates.periodIncome, currency);
		format.periodIncomePrevious = formatCurrency(updates.periodIncomePrevious, currency);
		format.periodDividends = formatCurrency(updates.periodDividends, currency);
		format.periodDividendsPrevious = formatCurrency(updates.periodDividendsPrevious, currency);
		format.periodRealized = formatCurrency(updates.periodRealized, currency);
		format.periodUnrealized = formatCurrency(updates.periodUnrealized, currency);
		format.cashTotal = formatCurrency(updates.cashTotal, currency);
		format.daysHeld = formatNumber(actual.daysHeld, 0);
		format.weeksHeld = formatNumber(actual.weeksHeld, 0);

		if (this.homogeneous) {
			format.quantity = formatDecimal(actual.quantity, 2);
			format.quantityZero = actual.quantity.getIsZero();
		}

		this.#calculateRealizedPercent();
		this.#calculateUnrealizedPercent();

		actual.periodPercent = calculateGainPercent(actual.summaryTotalCurrent, actual.periodDivisorCurrent);
		actual.periodPercentPrevious = calculateGainPercent(actual.summaryTotalPrevious, actual.periodDivisorPrevious);
		actual.periodPercentPrevious2 = calculateGainPercent(actual.summaryTotalPrevious2, actual.periodDivisorPrevious2);
		actual.weekToDatePercent = actual.weekToDateComplete ? calculateGainPercent(actual.weekToDateGain, actual.weekToDateDivisor) : null;
		actual.monthToDatePercent = actual.monthToDateComplete ? calculateGainPercent(actual.monthToDateGain, actual.monthToDateDivisor) : null;

		format.periodPercent = formatPercent(actual.periodPercent, 2);
		format.periodPercentPrevious = formatPercent(actual.periodPercentPrevious, 2);
		format.periodPercentPrevious2 = formatPercent(actual.periodPercentPrevious2, 2);
		format.weekToDateGain = formatCurrency(actual.weekToDateComplete ? actual.weekToDateGain : null, currency);
		format.weekToDatePercent = formatPercent(actual.weekToDatePercent, 2);
		format.monthToDateGain = formatCurrency(actual.monthToDateComplete ? actual.monthToDateGain : null, currency);
		format.monthToDatePercent = formatPercent(actual.monthToDatePercent, 2);

		const groupItems = this.#items;

		if (this.single && groupItems.length === 1) {
			const item = groupItems[0];
			const instrument = item.position.instrument;

			actual.quantity = item.data.quantity;
			actual.quantityPrevious = item.data.quantityPrevious;

			format.quantity = formatDecimal(actual.quantity, 2);
			format.quantityZero = actual.quantity.getIsZero();
			format.quantityPrevious = formatDecimal(actual.quantityPrevious, 2);

			actual.basisPrice = item.data.basisPrice;
			format.basisPrice = formatFractionSpecial(actual.basisPrice, currency, instrument);

			actual.periodPrice = item.data.periodPrice;
			actual.periodPricePrevious = item.data.periodPricePrevious;

			format.periodPrice = formatCurrency(actual.periodPrice, currency);
			format.periodPricePrevious = formatCurrency(actual.periodPricePrevious, currency);

			actual.unrealizedPrice = item.data.unrealizedPrice;
			format.unrealizedPrice = formatFractionSpecial(actual.unrealizedPrice, currency, instrument);
			actual.unrealizedPricePercent = calculateUnrealizedPricePercent(actual.unrealizedPrice, actual.basisPrice);
			format.unrealizedPricePercent = formatPercent(actual.unrealizedPricePercent, 2);
			format.unrealizedPricePositive = actual.unrealizedPrice !== null && actual.unrealizedPrice.getIsPositive();
			format.unrealizedPriceNegative = actual.unrealizedPrice !== null && actual.unrealizedPrice.getIsNegative();

			format.invalid = definition.type === PositionLevelType.POSITION && item.invalid;
			format.locked = definition.type === PositionLevelType.POSITION && item.data.locked;
			format.calculating = definition.type === PositionLevelType.POSITION && item.data.calculating;
			format.expired = definition.type === PositionLevelType.POSITION && item.data.expired;
		}

		if (this.homogeneous && groupItems.length !== 0) {
			const item = groupItems[0];

			format.expired = item.data.expired;
		}

		let portfolioType = null;

		if (groupItems.length > 0) {
			const portfolio = groupItems[0].portfolio;

			if (groupItems.every(i => i.portfolio.portfolio === portfolio.portfolio)) {
				if (portfolio.miscellany && portfolio.miscellany.data.type && portfolio.miscellany.data.type.value) {
					portfolioType = portfolio.miscellany.data.type.value;
				}
			}
		}

		format.portfolioType = formatString(portfolioType);
		format.todayQuote = '—';
		format.todayExchange = '—';

		format.todayPrice = '—';
		format.todayPricePrevious = '—';

		format.unrealizedToday = '—';
		format.gainToday = '—';
	}

	#calculatePriceData(item, forceRefresh) {
		const currency = this.currency;

		const actual = this.#dataActual;
		const format = this.#dataFormat;

		const refresh = (is.boolean(forceRefresh) && forceRefresh) || (actual.market === null || actual.unrealizedToday === null || actual.total === null);

		if (!refresh && Object.prototype.hasOwnProperty.call(this.#excludedItemMap, item.position.position)) {
			return;
		}

		const currencyTranslator = this.#currencyTranslator;

		const translate = (item, value) => {
			if (item.currency === currency || value.getIsZero()) {
				return value;
			}

			return currencyTranslator.translate(value, item.currency, currency);
		};

		let updates;

		if (refresh) {
			const items = this.#consideredItems;

			updates = items.reduce((updates, item) => {
				updates.market = updates.market.add(translate(item, item.data.market));

				if (item.position.instrument.type === InstrumentType.FUTURE) {
					updates.market2 = updates.market2.add(translate(item, item.data.unrealized));
				} else {
					updates.market2 = updates.market2.add(translate(item, item.data.market));
				}

				updates.marketAbsolute = updates.marketAbsolute.add(translate(item, item.data.marketAbsolute));
				updates.unrealized = updates.unrealized.add(translate(item, item.data.unrealized));
				updates.unrealizedToday = updates.unrealizedToday.add(translate(item, item.data.unrealizedToday));
				updates.realizedToday = updates.realizedToday.add(translate(item, item.data.realizedToday));
				updates.gainToday = updates.gainToday.add(translate(item, item.data.gainToday));
				updates.todayDivisor = updates.todayDivisor.add(translate(item, item.data.todayDivisor));
				updates.summaryTotalCurrent = updates.summaryTotalCurrent.add(translate(item, item.data.periodGain));
				updates.periodUnrealized = updates.periodUnrealized.add(translate(item, item.data.periodUnrealized));
				updates.weekToDateGain = updates.weekToDateGain.add(translate(item, item.data.weekToDateGain));
				updates.monthToDateGain = updates.monthToDateGain.add(translate(item, item.data.monthToDateGain));

				return updates;
			}, {
				market: Decimal.ZERO,
				market2: Decimal.ZERO,
				marketAbsolute: Decimal.ZERO,
				marketDirection: unchanged,
				unrealized: Decimal.ZERO,
				unrealizedToday: Decimal.ZERO,
				realizedToday: Decimal.ZERO,
				gainToday: Decimal.ZERO,
				todayDivisor: Decimal.ZERO,
				summaryTotalCurrent: Decimal.ZERO,
				periodUnrealized: Decimal.ZERO,
				weekToDateGain: Decimal.ZERO,
				monthToDateGain: Decimal.ZERO
			});
		} else {
			updates = { };

			updates.market = actual.market.add(translate(item, item.data.marketChange));

			if (item.position.instrument.type === InstrumentType.FUTURE) {
				updates.market2 = actual.market2.add(translate(item, item.data.unrealizedChange));
			} else {
				updates.market2 = actual.market2.add(translate(item, item.data.marketChange));
			}

			updates.marketAbsolute = actual.marketAbsolute.add(translate(item, item.data.marketAbsoluteChange));
			updates.marketDirection = { up: item.data.marketChange.getIsPositive(), down: item.data.marketChange.getIsNegative() };
			updates.unrealized = actual.unrealized.add(translate(item, item.data.unrealizedChange));
			updates.unrealizedToday = actual.unrealizedToday.add(translate(item, item.data.unrealizedTodayChange));
			updates.realizedToday = actual.realizedToday.add(translate(item, item.data.realizedTodayChange));
			updates.gainToday = actual.gainToday.add(translate(item, item.data.gainTodayChange));
			updates.todayDivisor = actual.todayDivisor.add(translate(item, item.data.todayDivisorChange));
			updates.summaryTotalCurrent = actual.summaryTotalCurrent.add(translate(item, item.data.periodGainChange));
			updates.periodUnrealized = actual.periodUnrealized.add(translate(item, item.data.periodUnrealizedChange));
			updates.weekToDateGain = actual.weekToDateGain.add(translate(item, item.data.weekToDateGainChange));
			updates.monthToDateGain = actual.monthToDateGain.add(translate(item, item.data.monthToDateGainChange));
		}

		actual.market = updates.market;
		actual.market2 = updates.market2;
		actual.marketAbsolute = updates.marketAbsolute;
		actual.unrealized = updates.unrealized;
		actual.unrealizedToday = updates.unrealizedToday;
		actual.realizedToday = updates.realizedToday;
		actual.gainToday = updates.gainToday;
		actual.todayDivisor = updates.todayDivisor;
		actual.summaryTotalCurrent = updates.summaryTotalCurrent;
		actual.periodUnrealized = updates.periodUnrealized;
		actual.weekToDateGain = updates.weekToDateGain;
		actual.monthToDateGain = updates.monthToDateGain;

		actual.total = updates.unrealized.add(actual.realized).add(actual.income);
		actual.totalPercent = calculateGainPercent(actual.total, actual.totalDivisor);
		actual.todaysGainLossPercent = calculateGainPercent(actual.gainToday, actual.todayDivisor);
		actual.weekToDatePercent = actual.weekToDateComplete ? calculateGainPercent(actual.weekToDateGain, actual.weekToDateDivisor) : null;
		actual.monthToDatePercent = actual.monthToDateComplete ? calculateGainPercent(actual.monthToDateGain, actual.monthToDateDivisor) : null;

		const annualizedReturnExists = this.#consideredItems.some(item => item.data.annualizedReturnPercent !== null);

		actual.annualizedReturnPercent = annualizedReturnExists ? calculateAnnualizedReturnPercent(actual.totalPercent, actual.totalDivisor, actual.annualizedDaysHeld, actual.holdingPeriodComplete) : null;

		let marketChange = updates.market.subtract(actual.marketPrevious);
		let marketChangePercent;

		if (actual.marketPrevious.getIsApproximate(Decimal.ZERO, 4)) {
			if (marketChange.getIsPositive()) {
				marketChangePercent = Decimal.ONE;
			} else if (marketChange.getIsNegative()) {
				marketChangePercent = Decimal.NEGATIVE_ONE;
			} else {
				marketChangePercent = Decimal.ZERO;
			}
		} else {
			marketChangePercent = marketChange.divide(actual.marketPrevious);
		}

		actual.marketChange = marketChange;
		actual.marketChangePercent = marketChangePercent;

		format.market = formatCurrency(actual.market, currency);
		format.market2 = formatCurrency(actual.market2, currency);

		if (updates.marketDirection.up || updates.marketDirection.down) {
			format.marketDirection = DIRECTION_UNCHANGED;

			setTimeout(() => format.marketDirection = formatDirection(updates.marketDirection.up, updates.marketDirection.down), 0);
		}

		format.unrealized = formatCurrency(actual.unrealized, currency);
		format.unrealizedPositive = actual.unrealized.getIsPositive();
		format.unrealizedNegative = actual.unrealized.getIsNegative();

		format.unrealizedToday = formatCurrency(actual.unrealizedToday, currency);
		format.unrealizedTodayPositive = actual.unrealizedToday.getIsPositive();
		format.unrealizedTodayNegative = actual.unrealizedToday.getIsNegative();

		format.realizedToday = formatCurrency(actual.realizedToday, currency);
		format.realizedTodayPositive = actual.realizedToday.getIsPositive();
		format.realizedTodayNegative = actual.realizedToday.getIsNegative();

		format.gainToday = formatCurrency(actual.gainToday, currency);
		format.gainTodayPositive = actual.gainToday.getIsPositive();
		format.gainTodayNegative = actual.gainToday.getIsNegative();
		format.todaysGainLossPercent = formatPercent(actual.todaysGainLossPercent, 2);

		format.summaryTotalCurrent = formatCurrency(actual.summaryTotalCurrent, currency);
		format.summaryTotalCurrentPositive = actual.summaryTotalCurrent.getIsPositive();
		format.summaryTotalCurrentNegative = actual.summaryTotalCurrent.getIsNegative();

		format.periodUnrealized = formatCurrency(actual.periodUnrealized, currency);

		format.total = formatCurrency(actual.total, currency);
		format.totalPositive = actual.total.getIsPositive();
		format.totalNegative = actual.total.getIsNegative();
		format.totalPercent = formatPercent(actual.totalPercent, 2);
		format.weekToDateGain = formatCurrency(actual.weekToDateComplete ? actual.weekToDateGain : null, currency);
		format.weekToDatePercent = formatPercent(actual.weekToDatePercent, 2);
		format.monthToDateGain = formatCurrency(actual.monthToDateComplete ? actual.monthToDateGain : null, currency);
		format.monthToDatePercent = formatPercent(actual.monthToDatePercent, 2);
		format.annualizedReturnPercent = formatPercent(actual.annualizedReturnPercent, 2);

		format.marketChange = formatCurrency(actual.marketChange, currency);
		format.marketChangePercent = formatPercent(actual.marketChangePercent, 2);

		this.#calculateRealizedPercent();
		this.#calculateUnrealizedPercent();

		actual.periodPercent = calculateGainPercent(actual.summaryTotalCurrent, actual.periodDivisorCurrent);
		format.periodPercent = formatPercent(actual.periodPercent, 2);

		let priceItem = null;

		if (this.single && item) {
			priceItem = item;
		} else if (this.homogeneous && this.#consideredItems.length !== 0) {
			priceItem = this.#consideredItems[0];
		}

		if (priceItem) {
			actual.unrealizedPrice = priceItem.data.unrealizedPrice;
			format.unrealizedPrice = formatFractionSpecial(actual.unrealizedPrice, currency, priceItem.position.instrument);
			actual.unrealizedPricePercent = calculateUnrealizedPricePercent(actual.unrealizedPrice, priceItem.data.basisPrice);
			format.unrealizedPricePercent = formatPercent(actual.unrealizedPricePercent, 2);

			format.unrealizedPricePositive = actual.unrealizedPrice !== null && actual.unrealizedPrice.getIsPositive();
			format.unrealizedPriceNegative = actual.unrealizedPrice !== null && actual.unrealizedPrice.getIsNegative();

			actual.todayQuote = priceItem.data.todayQuote;
			actual.todayExchange = priceItem.data.todayExchange;

			format.todayQuote = actual.todayQuote === null ? '—' : actual.todayQuote.format();
			format.todayExchange = actual.todayExchange === null ? '—' : actual.todayExchange.format();

			actual.todayPrice = priceItem.data.todayPrice;
			actual.todayPricePrevious = priceItem.data.todayPricePrevious;

			format.todayPrice = actual.todayPrice === null ? '—' : formatFractionSpecial(actual.todayPrice, currency, priceItem.position.instrument);
			format.todayPricePrevious = actual.todayPricePrevious === null ? '—' : formatFractionSpecial(actual.todayPricePrevious, currency, priceItem.position.instrument);

			if (actual.todayPrice === null) {
				format.unrealizedToday = '—';

				if (actual.realizedToday.getIsEqual(Decimal.ZERO)) {
					format.gainToday = '—';
				}
			}
		}
	}

	#calculateMarketPercent(parentGroup, portfolioGroup) {
		const actual = this.#dataActual;
		const format = this.#dataFormat;
		const excluded = this.#excluded;

		const currencyTranslator = this.#currencyTranslator;

		const calculatePercent = (parent) => {
			if (!parent || excluded) {
				return null;
			}

			const parentData = parent.#dataActual;

			if (parentData.marketAbsolute === null || parentData.marketAbsolute.getIsApproximate(Decimal.ZERO, 4)) {
				return null;
			}

			let numerator;

			if (this.currency === parent.currency) {
				numerator = actual.marketAbsolute;
			} else {
				numerator = currencyTranslator.translate(actual.marketAbsolute, this.currency, parent.currency);
			}

			return numerator.divide(parentData.marketAbsolute);
		};

		actual.marketPercent = calculatePercent(parentGroup);
		format.marketPercent = formatPercent(actual.marketPercent, 2);

		if (parentGroup === portfolioGroup) {
			actual.marketPercentPortfolio = actual.marketPercent;
			format.marketPercentPortfolio = format.marketPercent;
		} else {
			actual.marketPercentPortfolio = calculatePercent(portfolioGroup);
			format.marketPercentPortfolio = formatPercent(actual.marketPercentPortfolio, 2);
		}
	}

	#calculateRealizedPercent() {
		const actual = this.#dataActual;
		const format = this.#dataFormat;

		const openBasis = actual.basis;
		const totalBasis = actual.totalDivisor;

		const numerator = actual.realized;
		const denominator = totalBasis.subtract(openBasis);

		if (denominator.getIsApproximate(Decimal.ZERO, 4)) {
			actual.realizedPercent = Decimal.ZERO;
		} else {
			actual.realizedPercent = numerator.divide(denominator);
		}

		format.realizedPercent = formatPercent(actual.realizedPercent, 2);
	}

	#calculateUnrealizedPercent() {
		const actual = this.#dataActual;
		const format = this.#dataFormat;

		const numerator = actual.unrealized;
		const denominator = actual.basis.absolute();

		if (denominator.getIsApproximate(Decimal.ZERO, 4)) {
			actual.unrealizedPercent = Decimal.ZERO;
		} else {
			actual.unrealizedPercent = numerator.divide(denominator);
		}

		format.unrealizedPercent = formatPercent(actual.unrealizedPercent, 2);
	}

	toString() {
		return '[PositionGroup]';
	}
}

function setPositionsFormat(format, items) {
	const includePositions = format.single || format.homogeneous;

	const positions = [ ];
	let open = false;
	let linked = items.length !== 0;
	let hasLinked = false;
	let hasManual = false;

	items.forEach((item) => {
		const position = item.position;
		const portfolio = item.portfolio;
		const instrument = position.instrument;
		const positionLinked = portfolio ? !!portfolio.snaptrade : false;
		const positionOpen = position.snapshot ? position.snapshot.direction.open : false;

		open = open || positionOpen;
		linked = linked && positionLinked;
		hasLinked = hasLinked || positionLinked;
		hasManual = hasManual || !positionLinked;

		if (!includePositions) {
			return;
		}

		positions.push({
			portfolio: position.portfolio,
			portfolioName: portfolio ? portfolio.name : null,
			position: position.position,
			cash: position.cash,
			linked: positionLinked,
			open: positionOpen,
			quantity: formatDecimal(item.data.quantity, 2),
			instrument: instrument
		});
	});

	format.open = open;
	format.linked = linked;
	format.hasLinked = hasLinked;
	format.hasManual = hasManual;
	format.positions = positions;
}

function formatDirection(up, down) {
	if (up) {
		return DIRECTION_UP;
	}

	if (down) {
		return DIRECTION_DOWN;
	}

	return DIRECTION_UNCHANGED;
}

function formatString(value) {
	if (value === null || value === undefined) {
		return null;
	}

	if (is.string(value)) {
		return value;
	}

	if (is.number(value) || is.boolean(value)) {
		return value.toString();
	}

	return null;
}

function formatNumber(number, precision) {
	if (!is.number(number)) {
		return '—';
	}

	return formatter.numberToString(number, precision, ',', false);
}

function formatDecimal(decimal, precision) {
	if (decimal === null) {
		return '—';
	}

	return formatNumber(decimal.toFloat(), precision);
}

function formatPercent(decimal, precision, plus) {
	if (decimal === null) {
		return '—';
	}

	let prefix;

	if (is.boolean(plus) && plus && !Decimal.getIsNegative(decimal)) {
		prefix = '+';
	} else {
		prefix = '';
	}

	return `${prefix}${formatDecimal(decimal.multiply(100), precision)}%`;
}

function formatFraction(value, currency, instrument, useBarchartPriceFormattingRules) {
	let decimal = value instanceof Decimal;

	let precision = currency.precision;

	if (instrument && value !== null) {
		const type = instrument.type;
		const code = instrument.code;

		if (code && code.supportsFractions && (type === InstrumentType.FUTURE || type === InstrumentType.FUTURE_OPTION)) {
			const rounded = code.roundToNearestTick(decimal ? value.toFloat() : value, instrument.future ? instrument.future.tick : instrument.option.tick, true);

			return fractionFormatter(rounded, code.fractionFactor, code.fractionDigits, '-', true);
		}

		if (code && useBarchartPriceFormattingRules) {
			precision = code.decimalDigits;
		}
	}

	if (decimal) {
		return formatDecimal(value, precision);
	} else {
		return formatNumber(value, precision);
	}
}

function formatCurrency(decimal, currency) {
	let translated = decimal;
	let desired = currency;

	if (desired === Currency.GBX) {
		desired = Currency.GBP;

		if (translated !== null) {
			translated = translated.multiply(0.01);
		}
	}

	return formatDecimal(translated, desired.precision);
}

function formatFractionSpecial(value, currency, instrument) {
	let translated = value;
	let desired = currency;

	if (desired === Currency.GBX) {
		desired = Currency.GBP;

		if (is.number(value)) {
			translated = new Decimal(value);
		}

		if (translated !== null) {
			translated = translated.multiply(0.01);
		}
	}

	return formatFraction(translated, desired, instrument);
}

function calculateUnrealizedPricePercent(priceChange, basisPrice) {
	if (priceChange === null || basisPrice === null || basisPrice.getIsApproximate(Decimal.ZERO, 4)) {
		return null;
	}

	return priceChange.divide(basisPrice.absolute());
}

function calculateGainPercent(gain, basis) {
	return basis.getIsApproximate(Decimal.ZERO, 4) ? Decimal.ZERO : gain.divide(basis);
}

function calculateAnnualizedReturnPercent(totalPercent, totalDivisor, daysHeld, holdingPeriodComplete) {
	if (!holdingPeriodComplete || totalDivisor.getIsApproximate(Decimal.ZERO, 4) || daysHeld < DAYS_PER_YEAR || totalPercent.toFloat() < -1) {
		return null;
	}

	const annualizedReturn = Math.pow(1 + totalPercent.toFloat(), DAYS_PER_YEAR / daysHeld) - 1;

	return Number.isFinite(annualizedReturn) ? new Decimal(annualizedReturn) : null;
}

const unchanged = { up: false, down: false };
