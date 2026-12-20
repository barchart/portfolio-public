import * as assert from '@barchart/common-js/lang/assert.js';
import Currency from '@barchart/common-js/lang/Currency.js';
import Day from '@barchart/common-js/lang/Day.js';
import Decimal from '@barchart/common-js/lang/Decimal.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import Event from '@barchart/common-js/messaging/Event.js';
import * as is from '@barchart/common-js/lang/is.js';

import InstrumentType from '../data/InstrumentType.js';
import PositionDirection from '../data/PositionDirection.js';
import OptionsValuationType from '../data/OptionsValuationType.js';

import AveragePriceCalculator from '../calculators/AveragePriceCalculator.js';
import ValuationCalculator from '../calculators/ValuationCalculator.js';

const DAYS_PER_YEAR = 365;

/**
 * A container for a single position, which handles quote changes and notifies
 * observers -- which are typically parent-level {@link PositionGroup}
 * instances.
 *
 * @public
 * @param {Object} portfolio
 * @param {Object} position
 * @param {Object} currentSummary
 * @param {Object[]} previousSummaries
 * @param {Boolean} reporting
 * @param {Day|null} reportDate
 * @param {Object=} periodSummaries
 */
export default class PositionItem extends Disposable {
	#portfolio;
	#position;

	#priceSelctor;

	#currency;
	#invalid;

	#exchangeStatus;

	#currentSummary;
	#previousSummaries;
	#periodSummaries;

	#reporting;
	#reportDate;

	#today;

	#currentQuote;
	#previousQuote;
	#currentPrice;

	#data;

	#quoteChangedEvent;
	#newsExistsChangedEvent;
	#fundamentalDataChangedEvent;
	#lockChangedEvent;
	#calculatingChangedEvent;
	#portfolioChangedEvent;
	#positionItemDisposeEvent;

	constructor(portfolio, position, currentSummary, previousSummaries, reporting, reportDate, periodSummaries) {
		super();

		this.#portfolio = portfolio;
		this.#position = position;

		this.#priceSelctor = getPriceSelector(this.#portfolio, this.#position);

		const instrument = position.instrument;

		this.#currency = instrument.currency || Currency.CAD;
		this.#invalid = instrument.type.usesSymbols && (!is.object(instrument.symbol) || !is.string(instrument.symbol.barchart));

		this.#exchangeStatus = null;

		this.#currentSummary = currentSummary || null;
		this.#previousSummaries = previousSummaries || [ ];
		this.#periodSummaries = periodSummaries || { };

		this.#reporting = reporting;
		this.#reportDate = reportDate || null;

		this.#today = calculateToday(this.#reportDate, this.#exchangeStatus);

		this.#currentQuote = null;
		this.#previousQuote = null;
		this.#currentPrice = null;

		this.#data = { };

		this.#data.basis = null;

		this.#data.market = null;
		this.#data.marketChange = null;

		this.#data.marketAbsolute = null;
		this.#data.marketAbsoluteChange = null;

		this.#data.todayQuote = null;
		this.#data.todayExchange = null;

		this.#data.todayPrice = null;
		this.#data.todayPricePrevious = null;

		this.#data.realizedToday = null;
		this.#data.realizedTodayChange = null;
		this.#data.gainToday = null;
		this.#data.gainTodayChange = null;
		this.#data.todayDivisor = null;
		this.#data.todayDivisorChange = null;
		this.#data.todaysGainLossPercent = null;

		this.#data.unrealizedToday = null;
		this.#data.unrealizedTodayChange = null;

		this.#data.unrealized = null;
		this.#data.unrealizedChange = null;

		this.#data.marketPrevious = null;
		this.#data.marketPrevious2 = null;

		this.#data.quantity = null;
		this.#data.quantityPrevious = null;

		this.#data.realized = null;
		this.#data.income = null;
		this.#data.dividends = null;

		this.#data.basisPrice = null;
		this.#data.unrealizedPrice = null;

		this.#data.periodIncome = null;
		this.#data.periodIncomePrevious = null;
		this.#data.periodDividends = null;
		this.#data.periodDividendsPrevious = null;
		this.#data.periodRealized = null;

		this.#data.periodUnrealized = null;
		this.#data.periodUnrealizedChange = null;

		this.#data.periodPrice = null;
		this.#data.periodPricePrevious = null;

		this.#data.periodGain = null;
		this.#data.periodGainChange = null;

		this.#data.periodGainPrevious = null;
		this.#data.periodGainPrevious2 = null;

		this.#data.periodDivisor = null;
		this.#data.periodDivisorChange = null;

		this.#data.periodDivisorPrevious = null;
		this.#data.periodDivisorPrevious2 = null;

		this.#data.weekToDateGain = null;
		this.#data.weekToDateGainChange = null;
		this.#data.weekToDateDivisor = null;
		this.#data.weekToDatePercent = null;
		this.#data.weekToDateSummaryExists = false;

		this.#data.monthToDateGain = null;
		this.#data.monthToDateGainChange = null;
		this.#data.monthToDateDivisor = null;
		this.#data.monthToDatePercent = null;
		this.#data.monthToDateSummaryExists = false;

		this.#data.initiate = null;

		this.#data.totalDivisor = null;
		this.#data.totalPercent = null;

		this.#data.daysHeld = null;
		this.#data.weeksHeld = null;
		this.#data.annualizedReturnPercent = null;

		this.#data.newsExists = false;
		this.#data.fundamental = { };
		this.#data.calculating = getIsCalculating(position);
		this.#data.locked = getIsLocked(position);
		this.#data.expired = getIsExpired(position, this.#today);

		this.#quoteChangedEvent = new Event(this);
		this.#newsExistsChangedEvent = new Event(this);
		this.#fundamentalDataChangedEvent = new Event(this);
		this.#lockChangedEvent = new Event(this);
		this.#calculatingChangedEvent = new Event(this);
		this.#portfolioChangedEvent = new Event(this);
		this.#positionItemDisposeEvent = new Event(this);

		this.#calculateStaticData();
		this.#calculatePriceData(null, null, this.#today);
	}

	/**
	 * The portfolio of the encapsulated position.
	 *
	 * @public
	 * @returns {Object}
	 */
	get portfolio() {
		return this.#portfolio;
	}

	/**
	 * The encapsulated position.
	 *
	 * @public
	 * @returns {Object}
	 */
	get position() {
		return this.#position;
	}

	/**
	 * The {@link Currency} of the encapsulated position.
	 *
	 * @public
	 * @returns {Object}
	 */
	get currency() {
		return this.#currency;
	}

	/**
	 * Indicates if the position's symbol is invalid.
	 *
	 * @public
	 * @returns {Boolean}
	 */
	get invalid() {
		return this.#invalid;
	}

	/**
	 * The current summary of the encapsulated position.
	 *
	 * @public
	 * @returns {Object}
	 */
	get currentSummary() {
		return this.#currentSummary;
	}

	/**
	 * Previous summaries for the encapsulated position.
	 *
	 * @public
	 * @returns {Object}
	 */
	get previousSummaries() {
		return this.#previousSummaries;
	}

	/**
	 * Various data regarding the encapsulated position.
	 *
	 * @public
	 * @returns {Object}
	 */
	get data() {
		return this.#data;
	}

	/**
	 * The most recent quote for the symbol of the encapsulated position.
	 *
	 * @public
	 * @returns {null|Object}
	 */
	get quote() {
		return this.#currentQuote;
	}

	/**
	 * The second most recent quote for the symbol of the encapsulated position.
	 *
	 * @public
	 * @returns {null|Object}
	 */
	get previousQuote() {
		return this.#previousQuote;
	}

	/**
	 * The current price.
	 *
	 * @public
	 * @return {null|Number}
	 */
	get currentPrice() {
		return this.#currentPrice;
	}

	updatePortfolio(portfolio) {
		assert.argumentIsRequired(portfolio, 'portfolio', Object);
		assert.argumentIsRequired(portfolio.portfolio, 'portfolio.portfolio', String);

		if (portfolio.portfolio !== this.#portfolio.portfolio) {
			throw new Error('Unable to move position into new portfolio.');
		}

		if (this.#portfolio !== portfolio) {
			this.#portfolioChangedEvent.fire(this.#portfolio = portfolio);
		}

		this.#priceSelctor = getPriceSelector(this.#portfolio, this.#position);

		if (this.#currentQuote) {
			this.setQuote(this.#currentQuote, true);
		}
	}

	/**
	 * Sets the current quote -- causing position-level data (e.g. market value) to
	 * be recalculated.
	 *
	 * @public
	 * @param {Quote} quote
	 * @param {Boolean=} force
	 */
	setQuote(quote, force) {
		assert.argumentIsRequired(quote, 'quote', Object);
		assert.argumentIsOptional(force, 'force', Boolean);

		if (this.disposed) {
			return;
		}

		const priceToUse = this.#priceSelctor(quote);

		if (!(this.#currentPrice !== priceToUse || force)) {
			return;
		}

		if (quote.previousPrice) {
			this.#data.previousPrice = quote.previousPrice;
		}

		this.#calculatePriceData(priceToUse, calculateQuoteDay(quote), this.#today);

		this.#currentPrice = priceToUse;

		this.#previousQuote = this.#currentQuote;
		this.#currentQuote = quote;

		this.#quoteChangedEvent.fire(this.#currentQuote);
	}

	/**
	 * Sets the current exchange status -- causing position-level data (e.g. today's gain) to
	 * be recalculated.
	 *
	 * @public
	 * @param {ExchangeStatus} exchange
	 */
	setExchangeStatus(exchange) {
		assert.argumentIsRequired(exchange, 'exchange', Object);
		assert.argumentIsRequired(exchange.code, 'exchange.code', String);
		assert.argumentIsRequired(exchange.currentDay, 'exchange.currentDay', Day, 'Day');
		assert.argumentIsRequired(exchange.currentOpened, 'exchange.currentOpened', Boolean);

		if (this.#exchangeStatus === null || !(exchange.currentDay.getIsEqual(this.#exchangeStatus.currentDay) && exchange.currentOpened === this.#exchangeStatus.currentOpened)) {
			this.#exchangeStatus = exchange;

			this.#today = calculateToday(this.#reportDate, this.#exchangeStatus);

			this.#calculateHoldingPeriodData();

			if (this.#currentQuote) {
				this.setQuote(this.#currentQuote, true);
			} else {
				this.#data.annualizedReturnPercent = calculateAnnualizedReturnPercent(this.#position.instrument.type, this.#data.totalPercent, this.#data.totalDivisor, this.#data.daysHeld);
			}
		}
	}

	/**
	 * Sets a flag which indicates if news article(s) exist for the encapsulated position's
	 * symbol.
	 *
	 * @public
	 * @param {Boolean} value
	 */
	setNewsArticleExists(value) {
		assert.argumentIsRequired(value, 'value', Boolean);

		if (this.disposed) {
			return;
		}

		if (this.#data.newsExists !== value) {
			this.#newsExistsChangedEvent.fire(this.#data.newsExists = value);
		}
	}

	/**
	 * Sets fundamental data for the position.
	 *
	 * @public
	 * @param {Object} data
	 */
	setPositionFundamentalData(data) {
		assert.argumentIsRequired(data, 'data', Object);

		if (this.disposed) {
			return;
		}

		this.#fundamentalDataChangedEvent.fire(this.#data.fundamental = data);
	}

	/**
	 * Sets a position's lock status.
	 *
	 * @public
	 * @param {Object} position
	 */
	setPositionLock(position) {
		assert.argumentIsRequired(position, 'position');

		if (this.disposed) {
			return;
		}

		const value = getIsLocked(position);

		if (this.#data.locked !== value) {
			this.#lockChangedEvent.fire(this.#data.locked = value);
		}
	}

	/**
	 * Sets a position's calculating status.
	 *
	 * @public
	 * @param {Object} position
	 */
	setPositionCalculating(position) {
		assert.argumentIsRequired(position, 'position', Object);

		if (this.disposed) {
			return;
		}

		const value = getIsCalculating(position);

		if (this.#data.calculating !== value) {
			this.#calculatingChangedEvent.fire(this.#data.calculating = value);
		}
	}

	/**
	 * Registers an observer for quote changes, which is fired after internal recalculations
	 * of position data are complete.
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerQuoteChangeHandler(handler) {
		return this.#quoteChangedEvent.register(handler);
	}

	/**
	 * Registers an observer changes to the status of news existence.
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerNewsExistsChangeHandler(handler) {
		return this.#newsExistsChangedEvent.register(handler);
	}

	/**
	 * Registers an observer for fundamental data changes.
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerFundamentalDataChangeHandler(handler) {
		return this.#fundamentalDataChangedEvent.register(handler);
	}

	/**
	 * Registers an observer for position lock changes.
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerLockChangeHandler(handler) {
		return this.#lockChangedEvent.register(handler);
	}

	/**
	 * Registers an observer for position calculating changes.
	 *
	 * @public
	 * @param {Function} handler
	 * @return {Disposable}
	 */
	registerCalculatingChangeHandler(handler) {
		return this.#calculatingChangedEvent.register(handler);
	}

	/**
	 * Registers an observer for changes to portfolio metadata.
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerPortfolioChangeHandler(handler) {
		return this.#portfolioChangedEvent.register(handler);
	}

	/**
	 * Registers an observer for object disposal.
	 *
	 * @public
	 * @param {Function} handler
	 * @returns {Disposable}
	 */
	registerPositionItemDisposeHandler(handler) {
		return this.#positionItemDisposeEvent.register(handler);
	}

	_onDispose() {
		this.#positionItemDisposeEvent.fire(this);

		this.#quoteChangedEvent.clear();
		this.#newsExistsChangedEvent.clear();
		this.#fundamentalDataChangedEvent.clear();
		this.#lockChangedEvent.clear();
		this.#calculatingChangedEvent.clear();
		this.#portfolioChangedEvent.clear();
		this.#positionItemDisposeEvent.clear();
	}

	/**
	 * @private
	 */
	#calculateStaticData() {
		const position = this.position;

		const currentSummary = this.currentSummary;

		const previousSummary1 = getPreviousSummary(this.previousSummaries, 1);
		const previousSummary2 = getPreviousSummary(this.previousSummaries, 2);
		const previousSummary3 = getPreviousSummary(this.previousSummaries, 3);

		const weekToDateSummary = this.#periodSummaries.weekToDate || null;
		const monthToDateSummary = this.#periodSummaries.monthToDate || null;

		const snapshot = getSnapshot(position, currentSummary, this.#reporting);

		const data = this.#data;

		data.initiate = guessInitialDirection(position, this.previousSummaries, this.currentSummary);

		data.quantity = snapshot.open;
		data.previousPrice = position.previous || null;

		let basis;

		if (snapshot.basis) {
			basis = snapshot.basis.opposite();
		} else {
			basis = Decimal.ZERO;
		}

		data.basis = basis;

		data.realized = snapshot.gain;
		data.unrealized = Decimal.ZERO;

		data.income = snapshot.income;
		data.dividends = snapshot.dividends || Decimal.ZERO;

		data.marketPrevious = previousSummary1 === null ? Decimal.ZERO : previousSummary1.end.value;
		data.marketPrevious2 = previousSummary2 === null ? Decimal.ZERO : previousSummary2.end.value;
		data.quantityPrevious = previousSummary1 === null ? Decimal.ZERO : previousSummary1.end.open;

		data.periodGain = calculatePeriodGain(position.instrument, data.initiate, currentSummary, previousSummary1);
		data.periodGainPrevious = calculatePeriodGain(position.instrument, data.initiate, previousSummary1, previousSummary2);
		data.periodGainPrevious2 = calculatePeriodGain(position.instrument, data.initiate, previousSummary2, previousSummary3);

		data.periodIncome = currentSummary !== null ? currentSummary.period.income : Decimal.ZERO;
		data.periodIncomePrevious = previousSummary1 !== null ? previousSummary1.period.income : Decimal.ZERO;
		data.periodDividends = currentSummary !== null ? (currentSummary.period.dividends || Decimal.ZERO) : Decimal.ZERO;
		data.periodDividendsPrevious = previousSummary1 !== null ? (previousSummary1.period.dividends || Decimal.ZERO) : Decimal.ZERO;
		data.periodRealized = currentSummary !== null ? currentSummary.period.realized : Decimal.ZERO;
		data.periodUnrealized = calculatePeriodUnrealized(position.instrument.type, data.periodGain, data.periodRealized, data.periodIncome);

		data.periodDivisor = calculatePeriodDivisor(position.instrument.type, data.initiate, currentSummary, previousSummary1);
		data.periodDivisorPrevious = calculatePeriodDivisor(position.instrument.type, data.initiate, previousSummary1, previousSummary2);
		data.periodDivisorPrevious2 = calculatePeriodDivisor(position.instrument.type, data.initiate, previousSummary2, previousSummary3);

		data.weekToDateGain = calculatePeriodGain(position.instrument, data.initiate, weekToDateSummary, null, null, true);
		data.weekToDateDivisor = calculatePeriodDivisor(position.instrument.type, data.initiate, weekToDateSummary, null, true);
		data.weekToDateSummaryExists = weekToDateSummary !== null;
		data.weekToDatePercent = data.weekToDateSummaryExists ? calculateGainPercent(data.weekToDateGain, data.weekToDateDivisor) : null;

		data.monthToDateGain = calculatePeriodGain(position.instrument, data.initiate, monthToDateSummary, null, null, true);
		data.monthToDateDivisor = calculatePeriodDivisor(position.instrument.type, data.initiate, monthToDateSummary, null, true);
		data.monthToDateSummaryExists = monthToDateSummary !== null;
		data.monthToDatePercent = data.monthToDateSummaryExists ? calculateGainPercent(data.monthToDateGain, data.monthToDateDivisor) : null;

		data.basisPrice = AveragePriceCalculator.calculate(position.instrument, data.basis, snapshot.open) || Decimal.ZERO;
		data.basisPrice = data.basisPrice.opposite();

		if (currentSummary && !currentSummary.end.open.getIsZero()) {
			data.periodPrice = currentSummary.end.value.divide(currentSummary.end.open);
		} else {
			data.periodPrice = null;
		}

		if (previousSummary1 && !previousSummary1.end.open.getIsZero()) {
			data.periodPricePrevious = previousSummary1.end.value.divide(previousSummary1.end.open);
		} else {
			data.periodPricePrevious = null;
		}

		data.totalDivisor = calculateTotalDivisor(position.instrument.type, data.initiate, position);

		this.#calculateHoldingPeriodData(snapshot);
	}

	#calculateHoldingPeriodData(snapshot) {
		const data = this.#data;

		const openingDate = is.object(this.position.opening) ? this.position.opening.date : null;
		const closingDate = is.object(this.position.closing) ? this.position.closing.date : null;

		const currentSnapshot = snapshot || getSnapshot(this.position, this.currentSummary, this.#reporting);

		data.daysHeld = null;
		data.weeksHeld = null;

		if (openingDate instanceof Day && !openingDate.getIsAfter(this.#today)) {
			let heldUntil;

			if (currentSnapshot.open.getIsZero()) {
				heldUntil = closingDate instanceof Day && !closingDate.getIsBefore(openingDate) && !closingDate.getIsAfter(this.#today) ? closingDate : null;
			} else {
				heldUntil = this.#today;
			}

			if (heldUntil !== null) {
				data.daysHeld = Day.countDaysBetween(openingDate, heldUntil);
				data.weeksHeld = Math.floor(data.daysHeld / 7);
			}
		}
	}

	/**
	 * @private
	 * @param {Decimal|number|null} price
	 * @param {Day|null} day
	 * @param {Day} today
	 */
	#calculatePriceData(price, day, today) {
		const position = this.position;
		const snapshot = getSnapshot(position, this.currentSummary, this.#reporting);

		const data = this.#data;

		// 2023/11/28, BRI. Futures contracts do not have their value set to zero
		// after expiration. At expiration, the contract would have been closed
		// (but the price would not have been zero). On the other hand, option
		// contracts can expire worthless, and we attempt to represent that here.

		const worthless = data.expired && (position.instrument.type === InstrumentType.EQUITY_OPTION || position.instrument.type === InstrumentType.FUTURE_OPTION);

		let market;

		if (position.instrument.type === InstrumentType.OTHER) {
			market = snapshot.value;
		} else if (position.instrument.type === InstrumentType.CASH) {
			market = snapshot.open;
		} else {
			let priceToUse;

			if (worthless) {
				priceToUse = Decimal.ZERO;
			} else {
				priceToUse = price;
			}

			market = ValuationCalculator.calculate(position.instrument, priceToUse, snapshot.open) || snapshot.value;
		}

		let marketChange;

		if (data.market === null) {
			marketChange = market;
		} else {
			marketChange = market.subtract(data.market);
		}

		data.market = market;
		data.marketChange = marketChange;

		let marketAbsolute = market.absolute();
		let marketAbsoluteChange;

		if (data.marketAbsolute === null) {
			marketAbsoluteChange = marketAbsolute;
		} else {
			marketAbsoluteChange = marketAbsolute.subtract(data.marketAbsolute);
		}

		data.marketAbsolute = marketAbsolute;
		data.marketAbsoluteChange = marketAbsoluteChange;

		data.todayQuote = day || null;
		data.todayExchange = today || null;

		let unrealizedToday;
		let unrealizedTodayChange;
		let todayDivisor;

		// 2025/07/20, BRI. The unrealized gain should only be calculated if the position
		// has quoted today. That means the position item is date-aware at this point. In
		// words, the phrase "today" is literal. It does not mean the gain on the last known
		// price change (e.g. friday, last week, sometime in the past when the instrument
		// was delisted, etc).

		const priceIsToday = day && today.getIsEqual(day);

		if (priceIsToday && data.previousPrice && price) {
			const unrealizedTodayBase = ValuationCalculator.calculate(position.instrument, data.previousPrice, snapshot.open);

			unrealizedToday = market.subtract(unrealizedTodayBase);
			todayDivisor = unrealizedTodayBase.absolute();
		} else {
			unrealizedToday = Decimal.ZERO;
			todayDivisor = Decimal.ZERO;
		}

		if (data.unrealizedToday !== null) {
			unrealizedTodayChange = unrealizedToday.subtract(data.unrealizedToday);
		} else {
			unrealizedTodayChange = unrealizedToday;
		}

		data.unrealizedToday = unrealizedToday;
		data.unrealizedTodayChange = unrealizedTodayChange;

		if (data.todayDivisor !== null) {
			data.todayDivisorChange = todayDivisor.subtract(data.todayDivisor);
		} else {
			data.todayDivisorChange = todayDivisor;
		}

		data.todayDivisor = todayDivisor;

		if (priceIsToday && price) {
			data.todayPrice = price;

			if (data.previousPrice) {
				data.todayPricePrevious = data.previousPrice;
			}
		} else {
			data.todayPrice = null;
			data.todayPricePrevious = null;
		}

		let realizedToday;
		let realizedTodayChange;

		if (position.latest && position.latest.gain && position.latest.date && today && position.latest.date.getIsEqual(today)) {
			realizedToday = position.latest.gain;
		} else {
			realizedToday = Decimal.ZERO;
		}

		if (data.realizedToday) {
			realizedTodayChange = realizedToday.subtract(data.realizedToday);
		} else {
			realizedTodayChange = realizedToday;
		}

		data.realizedToday = realizedToday;
		data.realizedTodayChange = realizedTodayChange;

		const gainToday = unrealizedToday.add(realizedToday);

		if (data.gainToday !== null) {
			data.gainTodayChange = gainToday.subtract(data.gainToday);
		} else {
			data.gainTodayChange = gainToday;
		}

		data.gainToday = gainToday;
		data.todaysGainLossPercent = calculateGainPercent(data.gainToday, data.todayDivisor);

		const currentSummary = this.currentSummary;
		const previousSummary = getPreviousSummary(this.previousSummaries, 1);

		const weekToDateSummary = this.#periodSummaries.weekToDate || null;
		const monthToDateSummary = this.#periodSummaries.monthToDate || null;

		let currentPriceToUse = null;

		if (currentSummary && position.instrument.type !== InstrumentType.CASH) {
			let priceToUse;

			if (worthless) {
				priceToUse = Decimal.ZERO;
			} else if (price) {
				priceToUse = price;
			} else if (data.previousPrice) {
				priceToUse = new Decimal(data.previousPrice);
			} else if (!currentSummary.end.open.getIsZero()) {
				priceToUse = AveragePriceCalculator.calculate(position.instrument, currentSummary.end.value, currentSummary.end.open) || Decimal.ZERO;
				priceToUse = priceToUse.opposite();
			} else {
				priceToUse = null;
			}

			if (priceToUse !== null) {
				currentPriceToUse = priceToUse;

				const unrealized = ValuationCalculator.calculate(position.instrument, priceToUse, currentSummary.end.open).add(currentSummary.end.basis);

				let unrealizedChange;

				if (data.unrealized !== null) {
					unrealizedChange = unrealized.subtract(data.unrealized);
				} else {
					unrealizedChange = Decimal.ZERO;
				}

				data.unrealized = unrealized;
				data.unrealizedChange = unrealizedChange;

				let periodGain = calculatePeriodGain(position.instrument, data.initiate, currentSummary, previousSummary, priceToUse);
				let periodGainChange;

				if (data.periodGain !== null) {
					periodGainChange = periodGain.subtract(data.periodGain);
				} else {
					periodGainChange = Decimal.ZERO;
				}

				data.periodGain = periodGain;
				data.periodGainChange = periodGainChange;

				let periodUnrealized = calculatePeriodUnrealized(position.instrument.type, data.periodGain, data.periodRealized, data.periodIncome);
				let periodUnrealizedChange;

				if (data.periodUnrealized !== null) {
					periodUnrealizedChange = periodUnrealized.subtract(data.periodUnrealized);
				} else {
					periodUnrealizedChange = Decimal.ZERO;
				}

				data.periodUnrealized = periodUnrealized;
				data.periodUnrealizedChange = periodUnrealizedChange;

				if (snapshot.open.getIsZero()) {
					data.unrealizedPrice = null;
				} else {
					data.unrealizedPrice = data.basisPrice.opposite().add(priceToUse);
				}
			} else {
				data.unrealizedChange = Decimal.ZERO;
				data.periodUnrealizedChange = Decimal.ZERO;
				data.periodGainChange = Decimal.ZERO;
				data.weekToDateGainChange = Decimal.ZERO;
				data.monthToDateGainChange = Decimal.ZERO;
			}
		} else {
			data.unrealizedChange = Decimal.ZERO;
			data.periodUnrealizedChange = Decimal.ZERO;
			data.periodGainChange = Decimal.ZERO;
			data.weekToDateGainChange = Decimal.ZERO;
			data.monthToDateGainChange = Decimal.ZERO;
		}

		if (position.instrument.type !== InstrumentType.CASH) {
			if (currentPriceToUse === null) {
				if (worthless) {
					currentPriceToUse = Decimal.ZERO;
				} else if (price) {
					currentPriceToUse = price;
				} else if (data.previousPrice) {
					currentPriceToUse = new Decimal(data.previousPrice);
				}
			}

			if (currentPriceToUse !== null) {
				const weekToDateData = calculateCurrentPeriodData(position.instrument, data.initiate, weekToDateSummary, currentPriceToUse, data.weekToDateGain, data.weekToDateDivisor);

				const monthToDateData = calculateCurrentPeriodData(position.instrument, data.initiate, monthToDateSummary, currentPriceToUse, data.monthToDateGain, data.monthToDateDivisor);

				data.weekToDateGain = weekToDateData.gain;
				data.weekToDateGainChange = weekToDateData.gainChange;
				data.weekToDatePercent = weekToDateData.percent;

				data.monthToDateGain = monthToDateData.gain;
				data.monthToDateGainChange = monthToDateData.gainChange;
				data.monthToDatePercent = monthToDateData.percent;
			}
		}

		data.totalPercent = calculateGainPercent(data.unrealized.add(data.realized).add(data.income), data.totalDivisor);
		data.annualizedReturnPercent = calculateAnnualizedReturnPercent(position.instrument.type, data.totalPercent, data.totalDivisor, data.daysHeld);
	}

	toString() {
		return '[PositionItem]';
	}
}

function calculateCurrentPeriodData(instrument, direction, summary, price, previousGain, divisor) {
	const gain = calculatePeriodGain(instrument, direction, summary, null, price, true);

	return {
		gain: gain,
		gainChange: gain.subtract(previousGain),
		percent: summary === null ? null : calculateGainPercent(gain, divisor)
	};
}

function guessInitialDirection(position, previousSummaries, currentSummary) {
	if (position.snapshot.initial) {
		return position.snapshot.initial;
	}

	const summaries = previousSummaries.concat(currentSummary);

	const direction = summaries.reduce((accumulator, summary) => {
		let returnRef = accumulator;

		if (summary !== null && summary.start.direction !== PositionDirection.EVEN) {
			returnRef = summary.start.direction;
		}

		if (summary !== null && summary.end.direction !== PositionDirection.EVEN) {
			returnRef = summary.end.direction;
		}

		return returnRef;
	}, null);

	return direction || PositionDirection.LONG;
}

function calculatePeriodGain(instrument, direction, currentSummary, previousSummary, overridePrice, useCurrentStart) {
	let returnRef;

	const type = instrument.type;

	if (currentSummary && type !== InstrumentType.CASH) {
		let startValue;

		if (previousSummary) {
			startValue = previousSummary.end.value;
		} else if (useCurrentStart) {
			startValue = currentSummary.start.value;
		} else {
			startValue = Decimal.ZERO;
		}

		let endValue;

		if (overridePrice) {
			endValue = ValuationCalculator.calculate(instrument, overridePrice, currentSummary.end.open);
		} else {
			endValue = currentSummary.end.value;
		}

		const valueChange = endValue.subtract(startValue);
		const tradeChange = currentSummary.period.sells.subtract(currentSummary.period.buys.opposite());
		const incomeChange = currentSummary.period.income;

		returnRef = valueChange.add(tradeChange).add(incomeChange);
	} else {
		returnRef = Decimal.ZERO;
	}

	return returnRef;
}

function calculatePeriodDivisor(type, direction, currentSummary, previousSummary, useCurrentStart) {
	let returnRef;

	if (currentSummary && type !== InstrumentType.CASH) {
		let startValue;

		if (previousSummary) {
			startValue = previousSummary.end.value;
		} else if (useCurrentStart) {
			startValue = currentSummary.start.value;
		} else {
			startValue = Decimal.ZERO;
		}

		if (direction === PositionDirection.SHORT) {
			returnRef = startValue.opposite().add(currentSummary.period.sells);
		} else {
			returnRef = startValue.add(currentSummary.period.buys.opposite());
		}
	} else {
		returnRef = Decimal.ZERO;
	}

	return returnRef;
}

function calculatePeriodUnrealized(type, periodGain, periodRealized, periodIncome) {
	let returnRef;

	if (type !== InstrumentType.CASH) {
		returnRef = periodRealized.add(periodIncome).subtract(periodGain).opposite();
	} else {
		returnRef = Decimal.ZERO;
	}

	return returnRef;
}

function calculateTotalDivisor(type, direction, position) {
	if (type === InstrumentType.CASH) {
		return Decimal.ZERO;
	}

	let divisor;

	if (direction === PositionDirection.SHORT) {
		divisor = position.snapshot.sells;
	} else if (direction === PositionDirection.LONG) {
		divisor = position.snapshot.buys.opposite();
	} else {
		divisor = Decimal.ZERO;
	}

	return divisor;
}

function calculateGainPercent(gain, divisor) {
	return divisor.getIsApproximate(Decimal.ZERO, 4) ? Decimal.ZERO : gain.divide(divisor);
}

function calculateAnnualizedReturnPercent(type, totalPercent, totalDivisor, daysHeld) {
	if (type === InstrumentType.CASH || totalDivisor.getIsApproximate(Decimal.ZERO, 4) || daysHeld === null || daysHeld < DAYS_PER_YEAR || totalPercent.toFloat() < -1) {
		return null;
	}

	const annualizedReturn = Math.pow(1 + totalPercent.toFloat(), DAYS_PER_YEAR / daysHeld) - 1;

	return Number.isFinite(annualizedReturn) ? new Decimal(annualizedReturn) : null;
}

function getPreviousSummary(previousSummaries, count) {
	const index = previousSummaries.length - count;

	let summary;

	if (!(index < 0)) {
		summary = previousSummaries[index];
	} else {
		summary = null;
	}

	return summary;
}

function getIsLocked(position) {
	assert.argumentIsRequired(position, 'position');

	return is.object(position.system) && is.boolean(position.system.locked) && position.system.locked;
}

function getIsCalculating(position) {
	assert.argumentIsRequired(position, 'position');

	return is.object(position.system) && is.object(position.system.calculate) && is.number(position.system.calculate.processors) &&	position.system.calculate.processors > 0;
}

function getIsExpired(position, day) {
	assert.argumentIsRequired(position, 'position');

	const type = position.instrument.type;

	let expiration;

	if (type === InstrumentType.FUTURE) {
		expiration = position.instrument.future.expiration;
	} else if (type === InstrumentType.FUTURE_OPTION || type === InstrumentType.EQUITY_OPTION) {
		expiration = position.instrument.option.expiration;
	} else {
		expiration = null;
	}

	return expiration !== null && expiration.getIsBefore(day);
}

function getSnapshot(position, currentSummary, reporting) {
	let snapshot;

	if (reporting) {
		snapshot = { };

		snapshot.date = currentSummary.end.date;
		snapshot.open = currentSummary.end.open;
		snapshot.direction = currentSummary.end.direction;
		snapshot.buys = currentSummary.period.buys;
		snapshot.sells = currentSummary.period.sells;
		snapshot.gain = currentSummary.period.realized;
		snapshot.basis = currentSummary.end.basis;
		snapshot.income = currentSummary.period.income;
		snapshot.dividends = currentSummary.period.dividends;
		snapshot.value = currentSummary.end.value;
	} else {
		snapshot = position.snapshot;
	}

	return snapshot;
}

function calculateToday(reportDate, exchangeStatus) {
	if (reportDate instanceof Day) {
		return reportDate;
	}

	if (exchangeStatus && exchangeStatus.currentDay instanceof Day) {
		return exchangeStatus.currentDay;
	}

	return Day.getToday();
}

function calculateQuoteDay(quote) {
	if (quote && quote.lastDay instanceof Day) {
		return quote.lastDay;
	}

	return null;
}

function selectPriceFromLastPrice(quote) {
	return quote.lastPrice;
}

function selectPriceFromMidpoint(quote) {
	let price = null;

	if (is.number(quote.askPrice) && is.number(quote.bidPrice)) {
		price = (quote.askPrice + quote.bidPrice) / 2;
	}

	if (price === null || price === 0) {
		price = quote.lastPrice;
	}

	return price;
}

function getPriceSelector(portfolio, position) {
	let type = null;

	if (portfolio.miscellany && portfolio.miscellany.data && portfolio.miscellany.data.optionsValuation) {
		type = OptionsValuationType.parse(portfolio.miscellany.data.optionsValuation);
	}

	if (type === null) {
		type = OptionsValuationType.LAST_TRADE;
	}

	if (position.instrument.type.option && type === OptionsValuationType.MIDPOINT) {
		return selectPriceFromMidpoint;
	}

	return selectPriceFromLastPrice;
}
