import * as array from '@barchart/common-js/lang/array.js';
import * as assert from '@barchart/common-js/lang/assert.js';
import Day from '@barchart/common-js/lang/Day.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import Enum from '@barchart/common-js/lang/Enum.js';
import Event from '@barchart/common-js/messaging/Event.js';
import * as is from '@barchart/common-js/lang/is.js';
import * as promise from '@barchart/common-js/lang/promise.js';
import Timestamp from '@barchart/common-js/lang/Timestamp.js';

import TransactionType from '@barchart/portfolio-api-common/data/TransactionType.js';
import BrokerageReportAvailabilitySchema from '@barchart/portfolio-api-common/serialization/reports/BrokerageReportAvailabilitySchema.js';
import PortfolioSchema from '@barchart/portfolio-api-common/serialization/PortfolioSchema.js';
import PositionSummarySchema from '@barchart/portfolio-api-common/serialization/PositionSummarySchema.js';
import PositionSchema from '@barchart/portfolio-api-common/serialization/PositionSchema.js';
import TransactionSchema from '@barchart/portfolio-api-common/serialization/TransactionSchema.js';
import PositionSummaryFrame from '@barchart/portfolio-api-common/data/PositionSummaryFrame.js';
import SnapTradeLinkMode from '@barchart/portfolio-api-common/data/SnapTradeLinkMode.js';
import SnapTradeLinkStatus from '@barchart/portfolio-api-common/data/SnapTradeLinkStatus.js';

import EndpointBuilder from '@barchart/common-js/api/http/builders/EndpointBuilder.js';
import Gateway from '@barchart/common-js/api/http/Gateway.js';
import FailureReason from '@barchart/common-js/api/failures/FailureReason.js';
import FailureType from '@barchart/common-js/api/failures/FailureType.js';
import ProtocolType from '@barchart/common-js/api/http/definitions/ProtocolType.js';
import ErrorInterceptor from '@barchart/common-js/api/http/interceptors/ErrorInterceptor.js';
import RequestInterceptor from '@barchart/common-js/api/http/interceptors/RequestInterceptor.js';
import ResponseInterceptor from '@barchart/common-js/api/http/interceptors/ResponseInterceptor.js';
import VerbType from '@barchart/common-js/api/http/definitions/VerbType.js';

import Configuration from '../common/Configuration.js';
import JwtProvider from '../security/JwtProvider.js';

const REST_API_VERSION = 'v1';
const REST_API_SECURE_PROTOCOL = 'https';
const REST_API_SECURE_PORT = 443;

/**
 * The **central component of the SDK**. It is responsible for connecting to Barchart's
 * Portfolio Service. It can be used to query, edit, and delete portfolios.
 *
 * @public
 * @param {String} protocol - The protocol of the Portfolio web service (either http or https).
 * @param {String} host - The hostname of the Portfolio web service.
 * @param {Number} port - The TCP port number of the Portfolio web service.
 * @param {String} environment - A description of the environment we're connecting to.
 * @param {String=} product - A code for the product which is using the gateway.
 * @extends {Disposable}
 */
export default class PortfolioGateway extends Disposable {
	#environment;

	#jwtProvider;

	#started;
	#startPromise;

	#authorizationEvent;

	#readInstrumentEndpoint;
	#readPortfoliosEndpoint;
	#createPortfolioEndpoint;
	#updatePortfolioEndpoint;
	#deletePortfolioEndpoint;
	#readPositionsEndpoint;
	#updatePositionEndpoint;
	#deletePositionEndpoint;
	#movePositionEndpoint;
	#readPositionSummariesEndpoint;
	#readPositionValuationsAvailabilityEndpoint;
	#readPositionValuationsEndpoint;
	#updateValuesCurrencyEndpoint;
	#readTransactionsEndpoint;
	#createTransactionEndpoint;
	#editTransactionEndpoint;
	#switchTransactionEndpoint;
	#deleteTransactionEndpoint;
	#readTransactionsReportEndpoint;
	#readBrokerageReportAvailabilityEndpoint;
	#readSnapTradeBrokeragesEndpoint;
	#connectSnapTradeBrokerEndpoint;
	#reconnectSnapTradeBrokerEndpoint;
	#disconnectSnapTradeBrokerEndpoint;
	#readSnapTradeAccountLinkEndpoint;
	#linkSnapTradeAccountEndpoint;
	#unlinkSnapTradeAccountEndpoint;
	#refreshSnapTradeAccountEndpoint;
	#readVersionEndpoint;
	#brokerageReportUrlGenerator;

	constructor(protocol, host, port, environment, product) {
		super();

		this.#environment = environment;

		this.#jwtProvider = null;

		this.#started = false;
		this.#startPromise = null;

		this.#authorizationEvent = new Event(this);

		const requestInterceptor = RequestInterceptor.fromDelegate(async (options, endpoint) => {
			let token;

			try {
				token = await this.#jwtProvider.getToken();
			} catch (e) {
				const failure = FailureReason.forRequest({ endpoint: endpoint })
					.addItem(FailureType.REQUEST_IDENTITY_FAILURE)
					.format();

				throw failure;
			}

			options.headers = options.headers || {};
			options.headers.Authorization = `Bearer ${token}`;

			if (is.string(product) && product.length > 0) {
				options.headers['X-Barchart-Product'] = product;
			}

			return options;
		});

		const errorInterceptor = ErrorInterceptor.fromDelegate(async (error, endpoint) => {
			const processed = ErrorInterceptor.GENERAL.process(error, endpoint);

			try {
				return await processed;
			} catch (e) {
				try {
					if (is.array(e)) {
						const item = e.find((i) => i.value && i.value.code === 'ENTITLEMENTS_FAILED') || null;

						if (item !== null && item.value && item.value.data) {
							this.#authorizationEvent.fire(item.value.data);
						}
					}
				} catch (ignored) {
					// Authorization observers cannot replace the request failure.
				}

				throw e;
			}
		});

		const protocolType = Enum.fromCode(ProtocolType, protocol.toUpperCase());

		this.#readInstrumentEndpoint = EndpointBuilder.for('read-instrument', 'read instrument')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('instruments', 'instruments')
					.withVariableParameter('symbol', 'symbol', 'symbol', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('day', 'day', 'day', true, x => x.format())
					.withVariableParameter('closing', 'closing', 'closing', true, x => is.boolean(x) && x ? 'true' : x);
			})
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readPortfoliosEndpoint = EndpointBuilder.for('read-portfolios', 'read portfolios')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false);
			})
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPortfolioDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#createPortfolioEndpoint = EndpointBuilder.for('create-portfolio', 'create portfolio')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios');
			})
			.withBody('portfolio')
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(RequestInterceptor.fromDelegate(createPortfolioRequestInterceptor))
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPortfolioDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#updatePortfolioEndpoint = EndpointBuilder.for('update-portfolio', 'update portfolio')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false);
			})
			.withBody('portfolio')
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(RequestInterceptor.fromDelegate(updatePortfolioRequestInterceptor))
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPortfolioDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#deletePortfolioEndpoint = EndpointBuilder.for('delete-portfolio', 'delete portfolio')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false);
			})
			.withRequestInterceptor(requestInterceptor)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readPositionsEndpoint = EndpointBuilder.for('read-positions', 'read positions')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('open', 'open', 'open', true)
					.withVariableParameter('symbol', 'symbol', 'symbol', true)
					.withVariableParameter('includePreviousPrice', 'includePreviousPrice', 'includePreviousPrice', true);
			})
			.withRequestInterceptor(requestInterceptor)
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withResponseInterceptor(responseInterceptorForPositionDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#updatePositionEndpoint = EndpointBuilder.for('update-position', 'update position')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false);
			})
			.withBody('portfolio')
			.withRequestInterceptor(RequestInterceptor.fromDelegate(updatePositionRequestInterceptor))
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPositionMutateDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#deletePositionEndpoint = EndpointBuilder.for('delete-position', 'delete position')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false);
			})
			.withBody('transaction')
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPositionMutateDeserializationForRemoval)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#movePositionEndpoint = EndpointBuilder.for('move-position', 'move position')
			.withVerb(VerbType.PATCH)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('target', 'target', 'target', false);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPositionMutateDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readPositionSummariesEndpoint = EndpointBuilder.for('read-position-summaries', 'read position summaries')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('summaries', 'summaries')
					.withVariableParameter('position', 'position', 'position',  false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('frames', 'frames', 'frames', true, frames => frames.map(f => f.code).join())
					.withVariableParameter('periods', 'periods', 'periods', true)
					.withVariableParameter('start', 'start', 'start', true, x => x.format());
			})
			.withRequestInterceptor(requestInterceptor)
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withResponseInterceptor(responseInterceptorForPositionSummaryDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readPositionValuationsAvailabilityEndpoint = EndpointBuilder.for('read-position-valuations-availability', 'read position valuations availability')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('values', 'values')
					.withLiteralParameter('availability', 'availability');
			})
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readPositionValuationsEndpoint = EndpointBuilder.for('read-position-valuations', 'read position valuations')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position',  false)
					.withLiteralParameter('values', 'values');
			})
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#updateValuesCurrencyEndpoint = EndpointBuilder.for('update-values-currency', 'update values currency')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false)
					.withLiteralParameter('values', 'values')
					.withLiteralParameter('settings', 'settings');
			})
			.withBody('currency')
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readTransactionsEndpoint = EndpointBuilder.for('read-transactions', 'read transactions')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false)
					.withLiteralParameter('transactions', 'transactions')
					.withVariableParameter('sequence', 'sequence', 'sequence', false);
			})
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForTransactionDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#createTransactionEndpoint = EndpointBuilder.for('create-transaction', 'create transaction')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'transaction.portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'transaction.position', false)
					.withLiteralParameter('transactions', 'transactions');
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('type', 'type', 'transaction.type', false, x => x.code)
					.withVariableParameter('suppressCorporateActions', 'suppressCorporateActions', 'options.suppressCorporateActions', true, x => is.boolean(x) && x ? 'true' : x)
					.withVariableParameter('strictInstrumentResolution', 'strictInstrumentResolution', 'options.strictInstrumentResolution', true, x => is.boolean(x) && x ? 'true' : x)
					.withVariableParameter('correctInvalidTicks', 'correctInvalidTicks', 'options.correctInvalidTicks', true, x => is.boolean(x) && x ? 'true' : x);
			})
			.withBodyBuilder((bb) => {
				bb.withVariableParameter('body', 'body', 'transaction', false);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPositionMutateDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#editTransactionEndpoint = EndpointBuilder.for('edit-transaction', 'edit transaction')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false)
					.withLiteralParameter('transactions', 'transactions')
					.withVariableParameter('sequence', 'sequence', 'sequence', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('type', 'type', 'type', false, x => x.code);
			})
			.withBody('transaction')
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPositionMutateDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#switchTransactionEndpoint = EndpointBuilder.for('switch-transaction', 'switch transaction')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false)
					.withLiteralParameter('transactions', 'transactions')
					.withVariableParameter('sequence', 'sequence', 'sequence', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('switch', 'switch', 'switch', false, x => x.code);
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPositionMutateDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#deleteTransactionEndpoint = EndpointBuilder.for('delete-transaction', 'delete transaction')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', false)
					.withLiteralParameter('transactions', 'transactions')
					.withVariableParameter('sequence', 'sequence', 'sequence', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('force', 'force', 'force', false)
					.withVariableParameter('echoStart', 'echoStart', 'echoStart', true, x => x.format())
					.withVariableParameter('echoEnd', 'echoEnd', 'echoEnd', true, x => x.format());
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForPositionMutateDeserializationForRemoval)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readTransactionsReportEndpoint = EndpointBuilder.for('read-transaction-report', 'read transaction report')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('positions', 'positions')
					.withVariableParameter('position', 'position', 'position', true)
					.withLiteralParameter('transactions-formatted', 'transactions-formatted');
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('start', 'start', 'start', true, x => x.format())
					.withVariableParameter('end', 'end', 'end', true, x => x.format())
					.withVariableParameter('page', 'page', 'page', true)
					.withVariableParameter('sequence', 'sequence', 'sequence', true)
					.withVariableParameter('count', 'count', 'count', true)
					.withVariableParameter('descending', 'descending', 'descending', true);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readBrokerageReportAvailabilityEndpoint = EndpointBuilder.for('read-brokerage-report-availability', 'read brokerage report availability')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('portfolios', 'portfolios')
					.withVariableParameter('portfolio', 'portfolio', 'portfolio', false)
					.withLiteralParameter('reports', 'reports')
					.withLiteralParameter('brokerage', 'brokerage')
					.withLiteralParameter('availability', 'availability');
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('frames', 'frames', 'frames', true, frames => frames.map(f => f.code).join());
			})
			.withRequestInterceptor(requestInterceptor)
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withResponseInterceptor(responseInterceptorForBrokerageReportAvailabilityDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readSnapTradeBrokeragesEndpoint = EndpointBuilder.for('query-snaptrade-brokerages', 'query-snaptrade-accounts')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('brokerages', 'brokerages');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForSnapTradeBrokerages)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#connectSnapTradeBrokerEndpoint = EndpointBuilder.for('connect-snaptrade-broker', 'connect-snaptrade-connection')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('connections', 'connections');
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('brokerage', 'brokerage', 'brokerage', true);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#reconnectSnapTradeBrokerEndpoint = EndpointBuilder.for('reconnect-snaptrade-broker', 'reconnect-snaptrade-connection')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('connections', 'connections')
					.withVariableParameter('connection', 'connection', 'connection', false);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#disconnectSnapTradeBrokerEndpoint = EndpointBuilder.for('disconnect-snaptrade-broker', 'disconnect-snaptrade-connection')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('connections', 'connections')
					.withVariableParameter('connection', 'connection', 'connection', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('remove', 'remove', 'remove', true);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForSnapTradeAccountLinkResponse)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readSnapTradeAccountLinkEndpoint = EndpointBuilder.for('query-snaptrade-account-link', 'query-snaptrade-account-link')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('connections', 'connections')
					.withVariableParameter('connection', 'connection', 'connection', false)
					.withLiteralParameter('accounts', 'accounts')
					.withVariableParameter('account', 'account', 'account', false);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForSnapTradeAccountLinkSnapshot)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#linkSnapTradeAccountEndpoint = EndpointBuilder.for('link-snaptrade-account', 'link-snaptrade-account')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('connections', 'connections')
					.withVariableParameter('connection', 'connection', 'connection', false)
					.withLiteralParameter('accounts', 'accounts')
					.withVariableParameter('account', 'account', 'account', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('mode', 'mode', 'mode', true, mode => mode.code);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForSnapTradeAccountLinkResponse)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#unlinkSnapTradeAccountEndpoint = EndpointBuilder.for('unlink-snaptrade-account', 'unlink-snaptrade-account')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('connections', 'connections')
					.withVariableParameter('connection', 'connection', 'connection', false)
					.withLiteralParameter('accounts', 'accounts')
					.withVariableParameter('account', 'account', 'account', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('remove', 'remove', 'remove', true);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForSnapTradeAccountLinkResponse)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#refreshSnapTradeAccountEndpoint = EndpointBuilder.for('refresh-snaptrade-account', 'refresh-snaptrade-account')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('snaptrade', 'snaptrade')
					.withLiteralParameter('connections', 'connections')
					.withVariableParameter('connection', 'connection', 'connection', false)
					.withLiteralParameter('accounts', 'accounts')
					.withVariableParameter('account', 'account', 'account', false);
			})
			.withQueryBuilder((qb) => {
				qb.withVariableParameter('mode', 'mode', 'mode', true, mode => mode.code);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(responseInterceptorForSnapTradeAccountLinkResponse)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#readVersionEndpoint = EndpointBuilder.for('read-api-version', 'read api version')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('version', REST_API_VERSION)
					.withLiteralParameter('system', 'system')
					.withLiteralParameter('version', 'version');
			})
			.withRequestInterceptor(requestInterceptor)
			.withRequestInterceptor(RequestInterceptor.PLAIN_TEXT_RESPONSE)
			.withResponseInterceptor(responseInterceptorForDeserialization)
			.withErrorInterceptor(errorInterceptor)
			.endpoint;

		this.#brokerageReportUrlGenerator = (user, portfolio, frame, end) => {
			return `https://${Configuration.getBrokerageHost(host)}/reports/portfolios/${portfolio}/frames/${frame.code}/date/${end.format()}/${user}`;
		};
	}

	/**
	 * Returns a description of the environment (e.g. development or production).
	 *
	 * @public
	 * @returns {String}
	 */
	get environment() {
		return this.#environment;
	}

	/**
	 * Attempts to establish a connection to the backend. This function should be invoked
	 * immediately following instantiation. Once the resulting promise resolves, a
	 * connection has been established and other instance methods can be used.
	 *
	 * @public
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @returns {Promise<PortfolioGateway>}
	 */
	async connect(jwtProvider) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');

		if (this.#startPromise === null) {
			this.#startPromise = (async () => {
				this.#started = true;

				this.#jwtProvider = jwtProvider;

				return this;
			})();
		}

		return this.#startPromise;
	}

	/**
	 * Resolves an instrument.
	 *
	 * @public
	 * @async
	 * @param {String} symbol - The symbol used to resolve the instrument.
	 * @param {Day=} day - The day used for symbol resolution.
	 * @returns {Promise<Object>}
	 */
	async readInstrument(symbol, day) {
		this.#checkStart();

		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsOptional(day, 'day', Day, 'Day');

		const payload = { symbol };

		if (day) {
			payload.day = day;
		}

		return Gateway.invoke(this.#readInstrumentEndpoint, payload);
	}

	/**
	 * Resolves an instrument closing price.
	 *
	 * @public
	 * @async
	 * @param {String} symbol - The instrument symbol.
	 * @param {Day} day - The date the closing price is requested.
	 * @returns {Promise<Object>}
	 */
	async readInstrumentClosing(symbol, day) {
		this.#checkStart();

		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsRequired(day, 'day', Day, 'Day');

		return Gateway.invoke(this.#readInstrumentEndpoint, { symbol, day, closing: true });
	}

	/**
	 * Creates a new portfolio for the current user.
	 *
	 * @public
	 * @async
	 * @param {Schema.PortfolioCreate} portfolio - Data regarding the portfolio to create.
	 * @returns {Promise<Schema.Portfolio>}
	 */
	async createPortfolio(portfolio) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', Object);

		return Gateway.invoke(this.#createPortfolioEndpoint, PortfolioSchema.CREATE.schema.format(portfolio));
	}

	/**
	 * Updates a portfolio.
	 *
	 * @public
	 * @async
	 * @param {Schema.PortfolioUpdate} portfolio
	 * @returns {Promise<Schema.Portfolio>}
	 */
	async updatePortfolio(portfolio) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', Object);

		return Gateway.invoke(this.#updatePortfolioEndpoint, PortfolioSchema.UPDATE.schema.format(portfolio));
	}

	/**
	 * Deletes a portfolio. All data associated with the portfolio will also be
	 * deleted (e.g. positions, transactions, etc).
	 *
	 * @public
	 * @async
	 * @param {String} portfolio - The identifier of the portfolio to delete.
	 * @returns {Promise}
	 */
	async deletePortfolio(portfolio) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);

		return Gateway.invoke(this.#deletePortfolioEndpoint, { portfolio });
	}

	/**
	 * Reads all portfolios (or a single portfolio) for the current user.
	 *
	 * @public
	 * @async
	 * @param {String=} portfolio - A portfolio identifier. If omitted, all portfolios for the current user will be returned.
	 * @returns {Promise<Schema.Portfolio[]>}
	 */
	async readPortfolios(portfolio) {
		this.#checkStart();

		assert.argumentIsOptional(portfolio, 'portfolio', String);

		return Gateway.invoke(this.#readPortfoliosEndpoint, { portfolio: portfolio || '*' });
	}

	/**
	 * Updates a position.
	 *
	 * @public
	 * @async
	 * @param {Schema.PositionUpdate} position
	 * @returns {Promise<Schema.Position>}
	 */
	async updatePosition(position) {
		this.#checkStart();

		assert.argumentIsRequired(position, 'position', Object);

		return Gateway.invoke(this.#updatePositionEndpoint, PositionSchema.UPDATE.schema.format(position));
	}

	/**
	 * Deletes a position (and all associated data, including transactions and summaries).
	 * An array of deleted  positions is returned (in some rare cases, deleting one position
	 * may cause other positions to be be deleted — for example, a position which was spun-off).
	 *
	 * @public
	 * @async
	 * @param {String} portfolio - The identifier of the portfolio which contains the position to delete.
	 * @param {String} position - The identifier of the position to delete.
	 * @returns {Promise<Schema.Position[]>}
	 */
	async deletePosition(portfolio, position) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);
		assert.argumentIsRequired(position, 'position', String);

		return Gateway.invoke(this.#deletePositionEndpoint, { portfolio: portfolio, position: position });
	}

	/**
	 * Moves a position from the current portfolio to a target portfolio.
	 *
	 * @public
	 * @async
	 * @param {String} portfolio - The identifier of the source portfolio.
	 * @param {String} position - The identifier of the position to move.
	 * @param {String} target - The identifier of the destination portfolio.
	 * @returns {Promise<Schema.PositionMutateResult>}
	 */
	async movePosition(portfolio, position, target) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);
		assert.argumentIsRequired(position, 'position', String);
		assert.argumentIsRequired(target, 'target', String);

		return Gateway.invoke(this.#movePositionEndpoint, { portfolio: portfolio, position: position, target: target });
	}

	/**
	 * Retrieves all positions for a user, a user's portfolio, or a single position.
	 *
	 * @public
	 * @async
	 * @param {String=} portfolio - The identifier of the portfolio containing the desired positions. If omitted, all positions for the current user, regardless of portfolio, will be returned.
	 * @param {String=} position - The identifier of the specific position to read. If included, the "portfolio" parameter must be specified.
	 * @param {Boolean=} includePreviousPrice
	 * @returns {Promise<Schema.Position[]>}
	 */
	async readPositions(portfolio, position, includePreviousPrice) {
		this.#checkStart();

		assert.argumentIsOptional(portfolio, 'portfolio', String);
		assert.argumentIsOptional(position, 'position', String);
		assert.argumentIsOptional(includePreviousPrice, 'includePreviousPrice', Boolean);

		return Gateway.invoke(this.#readPositionsEndpoint, { portfolio: portfolio || '*', position: position || '*', includePreviousPrice: includePreviousPrice || false });
	}

	/**
	 * Queries positions.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String} symbol
	 * @param {Boolean=} open
	 * @param {PositionSchema=} schema
	 * @returns {Promise<Schema.Position[]>}
	 */
	async queryPositionsForSymbol(symbol, open, schema) {
		this.#checkStart();

		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsOptional(open, 'open', Boolean);

		const payload = { };

		payload.portfolio = '*';
		payload.position = '*';

		payload.symbol = symbol;

		if (open) {
			payload.open = open;
		}

		return Gateway.invoke(this.#readPositionsEndpoint, payload);
	}

	/**
	 * Returns a promise which resolves as soon as the position's lock status
	 * changes to false.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String} portfolio
	 * @param {String} position
	 * @returns {Promise}
	 */
	async observePositionLock(portfolio, position) {
		return promise.build((resolveCallback) => {
			assert.argumentIsRequired(portfolio, 'portfolio', String);
			assert.argumentIsRequired(position, 'position', String);

			const scheduleCheck = (delay) => {
				const process = async () => {
					let positions;

					try {
						positions = await Gateway.invoke(this.#readPositionsEndpoint, { portfolio: portfolio, position: position, includePreviousPrice: false });
					} catch (e) {
						scheduleCheck(delay + 5000);

						return;
					}

					const p = positions.find(p => p.position === position);

					if (!is.object(p)) {
						resolveCallback(null);

						return;
					}

					if (is.object(p.system) && is.boolean(p.system.locked) && p.system.locked) {
						scheduleCheck(delay + 1000);
					} else {
						resolveCallback(p);
					}
				};

				setTimeout(process, Math.min(delay, 15000));
			};

			scheduleCheck(2500);
		});
	}

	/**
	 * Retrieves summaries for a user, a user's portfolio, or a single position.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String=} portfolio
	 * @param {String=} position
	 * @param {Array<PositionSummaryFrame>=|Array<String>=} frames
	 * @param {Number=} periods
	 * @param {Day=|String=} start
	 * @returns {Promise<Schema.Position[]>}
	 */
	async readPositionSummaries(portfolio, position, frames, periods, start) {
		this.#checkStart();

		assert.argumentIsOptional(portfolio, 'portfolio', String);
		assert.argumentIsOptional(position, 'position', String);

		if (is.array(frames)) {
			if (frames.length > 0 && is.string(frames[ 0 ])) {
				assert.argumentIsArray(frames, 'frames', String);
			} else {
				assert.argumentIsArray(frames, 'frames', PositionSummaryFrame, 'PositionSummaryFrame');
			}
		} else {
			if (is.string(frames)) {
				assert.argumentIsOptional(frames, 'frames', String);
			} else {
				assert.argumentIsOptional(frames, 'frames', PositionSummaryFrame, 'PositionSummaryFrame');
			}
		}

		assert.argumentIsOptional(periods, 'periods', Number);
		assert.argumentIsOptional(start, 'start', Day);

		const payload = {
			portfolio: portfolio || '*',
			position: position || '*'
		};

		if (frames) {
			payload.frames = frames.map((frame) => {
				if (is.string(frame)) {
					return Enum.fromCode(PositionSummaryFrame, frame);
				} else {
					return frame;
				}
			});
		}

		if (periods) {
			payload.periods = periods;
		}

		if (start) {
			let s;

			if (is.string(start)) {
				s = Day.parse(start);
			} else {
				s = start;
			}

			payload.start = s;
		}

		return Gateway.invoke(this.#readPositionSummariesEndpoint, payload);
	}

	/**
	 * Retrieves end-of-day valuations for the entire portfolio (or a single position).
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String=} portfolio - The identifier of the portfolio.
	 * @param {String=} position - The identifier of the position. If omitted, that valuation history will be returned for the entire portfolio (i.e. sum of valuations for all positions contained in the portfolio).
	 * @param {Boolean=} parse - If true, the result will be a {@link Schema.ValuationContainer} object. Otherwise, the result will be a JSON-formatted string.
	 * @returns {Promise<String|Schema.ValuationContainer>}
	 */
	async readPositionValuations(portfolio, position, parse) {
		this.#checkStart();

		assert.argumentIsOptional(portfolio, 'portfolio', String);
		assert.argumentIsOptional(position, 'position', String);

		const payload = { };

		payload.portfolio = portfolio || '*';

		if (portfolio) {
			payload.position = position || '*';
		} else {
			payload.position = '*';
		}

		const json = await Gateway.invoke(this.#readPositionValuationsEndpoint, payload);

		if (parse) {
			return JSON.parse(json);
		} else {
			return json;
		}
	}

	/**
	 * Retrieves values availability of the portfolio and it's positions.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String} portfolio
	 * @return {Promise<Schema.ValuationsAvailabilityResult>}
	 */
	async readPositionValuationsAvailability(portfolio) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);

		return Gateway.invoke(this.#readPositionValuationsAvailabilityEndpoint, { portfolio });
	}

	/**
	 * Recalculates aggregate values for the authorized user in the requested currency.
	 *
	 * @public
	 * @async
	 * @param {String} currency - The target currency code (e.g. `USD`).
	 * @returns {Promise<Schema.UpdateValuesCurrencyResult>}
	 */
	async updateValuesCurrency(currency) {
		this.#checkStart();

		assert.argumentIsRequired(currency, 'currency', String);

		return Gateway.invoke(this.#updateValuesCurrencyEndpoint, { portfolio: '*', position: '*', currency });
	}

	/**
	 * Creates a new transaction.
	 *
	 * @public
	 * @async
	 * @param {Schema.TransactionCreate} transaction
	 * @param {Object=} options
	 * @returns {Promise<Schema.TransactionMutateResult>}
	 */
	async createTransaction(transaction, options) {
		this.#checkStart();

		assert.argumentIsRequired(transaction, 'transaction', Object);
		assert.argumentIsRequired(transaction.portfolio, 'transaction.portfolio', String);
		assert.argumentIsOptional(transaction.position, 'transaction.position', String);
		assert.argumentIsOptional(options, 'options', Object);

		if (!transaction.position) {
			transaction.position = 'new';
		}

		const schema = getTransactionSchema(transaction);

		const payload = { };

		payload.transaction = schema.schema.format(transaction);
		payload.options = options || { };

		return Gateway.invoke(this.#createTransactionEndpoint, payload);
	}

	/**
	 * Edits a transaction (e.g. change the date, price, quantity, etc).
	 *
	 * @public
	 * @async
	 * @param {Schema.Transaction} transaction
	 * @returns {Promise<Schema.TransactionMutateResult>}
	 */
	async editTransaction(transaction) {
		this.#checkStart();

		assert.argumentIsRequired(transaction, 'transaction', Object);
		assert.argumentIsRequired(transaction.portfolio, 'transaction.portfolio', String);
		assert.argumentIsRequired(transaction.position, 'transaction.position', String);
		assert.argumentIsRequired(transaction.sequence, 'transaction.sequence', Number);

		const schema = getTransactionSchema(transaction);

		return Gateway.invoke(this.#editTransactionEndpoint, schema.schema.format(transaction));
	}

	/**
	 * Switch the reinvestment strategy for a single transaction.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {Schema.Transaction} transaction
	 * @param {TransactionType} type
	 * @returns {Promise<Schema.TransactionMutateResult>}
	 */
	async switchTransaction(transaction, type) {
		this.#checkStart();

		assert.argumentIsRequired(transaction, 'transaction', Object);
		assert.argumentIsRequired(transaction.portfolio, 'transaction.portfolio', String);
		assert.argumentIsRequired(transaction.position, 'transaction.position', String);
		assert.argumentIsRequired(transaction.sequence, 'transaction.sequence', Number);
		assert.argumentIsRequired(type, type, TransactionType, 'TransactionType');

		const schema = getTransactionSchema(transaction);
		const payload = schema.schema.format(transaction);

		payload.switch = type;

		return Gateway.invoke(this.#switchTransactionEndpoint, payload);
	}

	/**
	 * Deletes a transaction.
	 *
	 * @public
	 * @async
	 * @param {String} portfolio - The identifier of the portfolio which contains the targeted position.
	 * @param {String} position - The identifier of the targeted position.
	 * @param {Number} sequence - The sequence number of the transaction to delete.
	 * @param {Boolean=} force
	 * @param {Day=} echoStart
	 * @param {Day=} echoEnd
	 * @returns {Promise<Schema.TransactionMutateResult>}
	 */
	async deleteTransaction(portfolio, position, sequence, force, echoStart, echoEnd) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);
		assert.argumentIsRequired(position, 'position', String);
		assert.argumentIsRequired(sequence, 'sequence', Number);
		assert.argumentIsOptional(force, 'force', Boolean);
		assert.argumentIsOptional(echoStart, 'echoStart', Day, 'Day');
		assert.argumentIsOptional(echoEnd, 'echoEnd', Day, 'Day');

		let payload = { };

		payload.portfolio = portfolio;
		payload.position = position;
		payload.sequence = sequence;
		payload.force = is.boolean(force) && force;

		if (echoStart) {
			payload.echoStart = echoStart;
		}

		if (echoEnd) {
			payload.echoEnd = echoEnd;
		}

		return Gateway.invoke(this.#deleteTransactionEndpoint, payload);
	}

	/**
	 * Retrieves transactions for a portfolio, or a single position.
	 *
	 * @public
	 * @async
	 * @param {String} portfolio - The identifier of the portfolio containing the desired transactions.
	 * @param {String=} position - The identifier for the position to read transactions for. If included, the resulting transactions will be limited to the specified position. Otherwise, transactions for all positions in the portfolio, will be returned.
	 * @param {Number=} sequence - The sequence number of the specific transaction to read. If included, both the "portfolio" and "position" parameters must be specified.
	 * @returns {Promise<Schema.Transaction[]>}
	 */
	async readTransactions(portfolio, position, sequence) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);
		assert.argumentIsOptional(position, 'position', String);
		assert.argumentIsOptional(sequence, 'sequence', Number);

		return Gateway.invoke(this.#readTransactionsEndpoint, { portfolio: portfolio, position: position || '*', sequence: is.number(sequence) ? sequence.toString() : '*' });
	}

	/**
	 * Retrieves transactions, where the property values are suitable for display,
	 * for a portfolio, or a single position.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String} portfolio
	 * @param {String=} position
	 * @param {Day=} startDay
	 * @param {Day=} endDay
	 * @param {Boolean=} descending
	 * @returns {Promise<Object[]>}
	 */
	async readTransactionsFormatted(portfolio, position, startDay, endDay, descending) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);
		assert.argumentIsOptional(position, 'position', String);
		assert.argumentIsOptional(startDay, 'startDay', Day, 'Day');
		assert.argumentIsOptional(endDay, 'endDay', Day, 'Day');
		assert.argumentIsOptional(descending, 'descending', Boolean);

		const payload = { };

		payload.portfolio = portfolio;
		payload.position = position || '*';

		if (startDay) {
			payload.start = startDay;
		}

		if (endDay) {
			payload.end = endDay;
		}

		payload.descending = is.boolean(descending) && descending;

		return Gateway.invoke(this.#readTransactionsReportEndpoint, payload);
	}

	/**
	 * Reads a single page of formatted transactions.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String} portfolio
	 * @param {String} position
	 * @param {Number=} sequence
	 * @param {Number=} count
	 * @param {Boolean=} descending
	 * @returns {Promise<Object[]>}
	 */
	async readTransactionsFormattedPage(portfolio, position, sequence, count, descending) {
		this.#checkStart();

		assert.argumentIsRequired(portfolio, 'portfolio', String);
		assert.argumentIsRequired(position, 'position', String);
		assert.argumentIsOptional(sequence, 'sequence', Number);
		assert.argumentIsOptional(count, 'count', Number);
		assert.argumentIsOptional(descending, 'descending', Boolean);

		const payload = { };

		payload.portfolio = portfolio;
		payload.position = position;

		payload.page = true;

		if (sequence) {
			payload.sequence = sequence;
		}

		if (count) {
			payload.count = count;
		}

		payload.descending = is.boolean(descending) && descending;

		return Gateway.invoke(this.#readTransactionsReportEndpoint, payload);
	}

	/**
	 * Retrieves end-of-day valuations for the entire portfolio (or a single position).
	 *
	 * @public
	 * @async
	 * @param {String} portfolio - The identifier of the portfolio.
	 * @param {String=} position - The identifier of the position. If omitted, that valuation history will be returned for the entire portfolio (i.e. sum of valuations for all positions contained in the portfolio).
	 * @returns {Promise<Schema.ValuationContainer>}
	 */
	async readValuations(portfolio, position) {
		return this.readPositionValuations(portfolio, position, true);
	}

	/**
	 * Retrieves the status of end-of-day valuations for all positions contained
	 * within a portfolio.
	 *
	 * @public
	 * @async
	 * @param {String} portfolio - The identifier of the portfolio.
	 * @returns {Promise<Schema.ValuationsAvailabilityResult>}
	 */
	async checkValuations(portfolio) {
		return this.readPositionValuationsAvailability(portfolio);
	}

	/**
	 * Returns all position summary definitions for a portfolio.
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String} portfolio
	 */
	async readBrokerageReportAvailability(portfolio) {
		assert.argumentIsRequired(portfolio, 'portfolio', String);

		return Gateway.invoke(this.#readBrokerageReportAvailabilityEndpoint, { portfolio });
	}

	/**
	 * Generates a URL suitable for downloading a brokerage report (as a PDF).
	 *
	 * @public
	 * @async
	 * @ignore
	 * @param {String} user
	 * @param {String} portfolio
	 * @param {PositionSummaryFrame} frame
	 * @param {Day} end
	 * @return {Promise<String>}
	 */
	async getBrokerageReportUrl(user, portfolio, frame, end) {
		this.#checkStart();

		assert.argumentIsRequired(user, 'user', String);
		assert.argumentIsRequired(portfolio, 'portfolio', String);
		assert.argumentIsRequired(frame, 'frame', PositionSummaryFrame, 'PositionSummaryFrame');
		assert.argumentIsRequired(end, 'end', Day, 'Day');

		return this.#brokerageReportUrlGenerator(user, portfolio, frame, end);
	}

	/**
	 * Read the list of available SnapTrade brokerages (excluding account information).
	 *
	 * @public
	 * @async
	 * @returns {Promise<Schema.SnapTradeBrokerage[]>}
	 */
	async readSnapTradeBrokerages() {
		this.#checkStart();

		return Gateway.invoke(this.#readSnapTradeBrokeragesEndpoint, { });
	}

	/**
	 * Generates connection instructions for a SnapTrade brokerage.
	 *
	 * @public
	 * @async
	 * @param {String} brokerage - The SnapTrade identifier for the brokerage.
	 * @returns {Promise<Schema.SnapTradeConnectInstructions>}
	 */
	async connectSnapTradeBrokerage(brokerage) {
		this.#checkStart();

		assert.argumentIsRequired(brokerage, 'brokerage', String);

		return Gateway.invoke(this.#connectSnapTradeBrokerEndpoint, { brokerage });
	}

	/**
	 * Generates reconnect instructions for a SnapTrade brokerage.
	 *
	 * @public
	 * @async
	 * @param {String} connection - The SnapTrade identifier for the brokerage connection.
	 * @returns {Promise<Schema.SnapTradeConnectInstructions>}
	 */
	async reconnectSnapTradeBrokerage(connection) {
		this.#checkStart();

		assert.argumentIsRequired(connection, 'connection', String);

		return Gateway.invoke(this.#reconnectSnapTradeBrokerEndpoint, { connection });
	}

	/**
	 * Removes the connection to a SnapTrade brokerage.
	 *
	 * @public
	 * @async
	 * @param {String} connection - The SnapTrade identifier for the brokerage connection.
	 * @param {Boolean=} remove - Causes all linked portfolios to be deleted.
	 * @returns {Promise<SnapTradeLinkingReport>}
	 */
	async disconnectSnapTradeBrokerage(connection, remove) {
		this.#checkStart();

		assert.argumentIsRequired(connection, 'connection', String);

		return Gateway.invoke(this.#disconnectSnapTradeBrokerEndpoint, { connection, remove: remove || false });
	}

	/**
	 * Repeatedly queries the SnapTrade account linking status (until disposed or until
	 * the status reaches 100%).
	 *
	 * @public
	 * @param {String} connection - The SnapTrade identifier for the brokerage connection.
	 * @param {String} account - The SnapTrade identifier for the brokerage account.
	 * @param {SnapTradeLinkStatusCallback} callback
	 * @param {Number=} interval - The polling interval, in milliseconds. Default is 2500 ms.
	 * @returns {Disposable}
	 */
	subscribeSnapTradeAccountLink(connection, account, callback, interval = 2500) {
		this.#checkStart();

		assert.argumentIsRequired(connection, 'connection', String);
		assert.argumentIsRequired(account, 'account', String);
		assert.argumentIsRequired(callback, 'callback', Function);
		assert.argumentIsOptional(interval, 'interval', Number);

		let disposable;

		const poll = async () => {
			try {
				const status = await Gateway.invoke(this.#readSnapTradeAccountLinkEndpoint, { connection, account });

				if (status && status.progress === 100) {
					disposable.dispose();
				}

				callback(status);
			} catch (e) {

			}
		};

		const token = setInterval(poll, interval);

		disposable = Disposable.fromAction(() => {
			clearInterval(token);
		});

		return disposable;
	}

	/**
	 * @public
	 * @async
	 * @param {String} connection - The SnapTrade identifier for the brokerage connection.
	 * @param {String} account - The SnapTrade identifier for the brokerage account.
	 * @param {SnapTradeLinkMode=} mode - The strategy used when importing positions into the linked portfolio.
	 * @returns {Promise<Schema.SnapTradeLinkingReport>}
	 */
	async linkSnapTradeAccount(connection, account, mode) {
		this.#checkStart();

		assert.argumentIsRequired(connection, 'connection', String);
		assert.argumentIsRequired(account, 'account', String);
		assert.argumentIsOptional(mode, 'mode', SnapTradeLinkMode, 'SnapTradeLinkMode');

		const payload = { connection, account };

		if (mode) {
			payload.mode = mode;
		}

		return Gateway.invoke(this.#linkSnapTradeAccountEndpoint, payload);
	}

	/**
	 * @public
	 * @async
	 * @param {String} connection - The SnapTrade identifier for the brokerage connection.
	 * @param {String} account - The SnapTrade identifier for the brokerage account.
	 * @param {Boolean=} remove - Causes the linked portfolio to be deleted.
	 * @returns {Promise<Schema.SnapTradeLinkingReport>}
	 */
	async unlinkSnapTradeAccount(connection, account, remove) {
		this.#checkStart();

		assert.argumentIsRequired(connection, 'connection', String);
		assert.argumentIsRequired(account, 'account', String);
		assert.argumentIsOptional(remove, 'remove', Boolean);

		return Gateway.invoke(this.#unlinkSnapTradeAccountEndpoint, { connection, account, remove: remove || false });
	}

	/**
	 * @public
	 * @async
	 * @param {String} connection - The SnapTrade identifier for the brokerage connection.
	 * @param {String} account - The SnapTrade identifier for the brokerage account.
	 * @param {SnapTradeLinkMode=} mode - The strategy used when importing positions into the linked portfolio.
	 * @returns {Promise<Schema.SnapTradeLinkingReport>}
	 */
	async refreshSnapTradeAccount(connection, account, mode) {
		this.#checkStart();

		assert.argumentIsRequired(connection, 'connection', String);
		assert.argumentIsRequired(account, 'account', String);
		assert.argumentIsOptional(mode, 'mode', SnapTradeLinkMode, 'SnapTradeLinkMode');

		const payload = { connection, account };

		if (mode) {
			payload.mode = mode;
		}

		return Gateway.invoke(this.#refreshSnapTradeAccountEndpoint, payload);
	}

	/**
	 * Returns current version of the Portfolio Service.
	 *
	 * @public
	 * @async
	 * @returns {Promise<Object>}
	 */
	async readVersion() {
		return Gateway.invoke(this.#readVersionEndpoint);
	}

	/**
	 * Registers a callback which will be notified when an authorization event occurs.
	 *
	 * @public
	 * @param {Function} authorizationObserver
	 * @returns {Disposable}
	 */
	registerAuthorizationObserver(authorizationObserver) {
		assert.argumentIsRequired(authorizationObserver, 'authorizationObserver', Function);

		if (this.getIsDisposed()) {
			throw new Error('Unable to use gateway, the gateway has been disposed.');
		}

		const wrappedAuthorizationObserver = (result) => {
			try {
				authorizationObserver(result.request, result.response);
			} catch (e) {

			}
		};

		return this.#authorizationEvent.register(wrappedAuthorizationObserver);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the public test environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forTest(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.testHost, REST_API_SECURE_PORT, 'test', product), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the private development environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @ignore
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forDevelopment(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.developmentHost, REST_API_SECURE_PORT, 'development', product), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the private staging environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @ignore
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forStaging(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.stagingHost, REST_API_SECURE_PORT, 'staging', product), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the private staging WWW environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @ignore
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forStagingWww(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.stagingWwwHost, REST_API_SECURE_PORT, 'www-staging', product), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the public demo environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forDemo(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.demoHost, REST_API_SECURE_PORT, 'demo', product), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the public production environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forProduction(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.productionHost, REST_API_SECURE_PORT, 'production', product), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the private production WWW environment.
	 *
	 * @public
	 * @ignore
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forProductionWww(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.productionWwwHost, REST_API_SECURE_PORT, 'www-production', product), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link PortfolioGateway} for use in the private admin environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @ignore
	 * @param {JwtProvider} jwtProvider
	 * @param {String=} product
	 * @returns {Promise<PortfolioGateway>}
	 */
	static async forAdmin(jwtProvider, product) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsOptional(product, 'product', String);

		return start(new PortfolioGateway(REST_API_SECURE_PROTOCOL, Configuration.adminHost, REST_API_SECURE_PORT, 'admin', product), jwtProvider);
	}

	_onDispose() {
		this.#authorizationEvent.clear();
		this.#authorizationEvent = null;
	}

	#checkStart() {
		if (this.disposed) {
			throw new Error('Unable to use gateway, the gateway has been disposed.');
		}

		if (!this.#started) {
			throw new Error('Unable to use gateway, the gateway has not started.');
		}
	}

	toString() {
		return '[PortfolioGateway]';
	}
}

function getTransactionTypeCode(transaction) {
	let code;

	if (is.string(transaction.type)) {
		assert.argumentIsRequired(transaction.type, 'transaction.type', String);

		code = transaction.type;
	} else {
		assert.argumentIsRequired(transaction.type, 'transaction.type', TransactionType, 'TransactionType');

		code = transaction.type.code;
	}

	return code;
}

function getTransactionSchema(transaction) {
	return TransactionSchema.forCreate(Enum.fromCode(TransactionType, getTransactionTypeCode(transaction)));
}

const createPortfolioRequestInterceptor = async (request) => {
	await FailureReason.validateSchema(PortfolioSchema.CREATE, request.data);

	return request;
};

const updatePortfolioRequestInterceptor = async (request) => {
	await FailureReason.validateSchema(PortfolioSchema.UPDATE, request.data);

	return request;
};

const updatePositionRequestInterceptor = async (request) => {
	await FailureReason.validateSchema(PositionSchema.UPDATE, request.data);

	return request;
};

const responseInterceptorForPortfolioDeserialization = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return JSON.parse(response.data, PortfolioSchema.CLIENT.schema.getReviver());
	} catch (e) {
		console.log('Error deserializing portfolios', e);
	}
});

const responseInterceptorForPositionDeserialization = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return JSON.parse(response.data, PositionSchema.CLIENT.schema.getReviver());
	} catch (e) {
		console.log('Error deserializing positions', e);
	}
});

const responseInterceptorForPositionSummaryDeserialization = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return JSON.parse(response.data, PositionSummarySchema.CLIENT.schema.getReviver());
	} catch (e) {
		console.log('Error deserializing position summaries', e);
	}
});

const responseInterceptorForBrokerageReportAvailabilityDeserialization = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return JSON.parse(response.data, BrokerageReportAvailabilitySchema.COMPLETE.schema.getReviver());
	} catch (e) {
		console.log('Error deserializing brokerage report availability definition', e);
	}
});

const responseInterceptorForTransactionDeserialization = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return JSON.parse(response.data, TransactionSchema.CLIENT.schema.getReviver());
	} catch (e) {
		console.error('Error deserializing transaction data', e);
	}
});

const responseInterceptorForPositionMutateDeserialization = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return deserializePositionMutateData(response.data, false);
	} catch (e) {
		console.error('Error deserializing position mutate data', e);
	}
});

const responseInterceptorForPositionMutateDeserializationForRemoval = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return deserializePositionMutateData(response.data, true);
	} catch (e) {
		console.error('Error deserializing position mutate data', e);
	}
});

const responseInterceptorForSnapTradeBrokerages = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return deserializeSnapTradeBrokeragesData(response.data);
	} catch (e) {
		console.error('Error deserializing snaptrade brokerage data', e);
	}
});

const responseInterceptorForSnapTradeAccountLinkResponse = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return deserializeSnapTradeAccountLinkResponseData(response.data);
	} catch (e) {
		console.error('Error deserializing snaptrade account link response data', e);
	}
});

const responseInterceptorForSnapTradeAccountLinkSnapshot = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return deserializeSnapTradeAccountLinkSnapshotData(response.data);
	} catch (e) {
		console.error('Error deserializing snaptrade account link snapshot data', e);
	}
});

const responseInterceptorForDeserialization = ResponseInterceptor.fromDelegate((response, ignored) => {
	try {
		return JSON.parse(response.data);
	} catch (e) {
		console.error('Error deserializing data', e);
	}
});

async function start(gateway, jwtProvider) {
	await gateway.connect(jwtProvider);

	return gateway;
}

function extractInstrumentId(position) {
	return position.instrument.id;
}

function deserializePositionMutateData(data, removing) {
	const saved = data.positions.saved.map(p => JSON.parse(p, PositionSchema.CLIENT.schema.getReviver()));
	const deleted = data.positions.deleted.map(p => JSON.parse(p, PositionSchema.CLIENT.schema.getReviver()));
	const summaries = data.summaries.map(s => JSON.parse(s, PositionSummarySchema.CLIENT.schema.getReviver()));

	const created = array.differenceBy(saved, deleted, extractInstrumentId).filter(p => p.transaction === 1 && !removing);
	const removed = array.differenceBy(deleted, saved, extractInstrumentId);
	const edited = array.differenceBy(array.unionBy(saved, deleted, extractInstrumentId), array.unionBy(created, removed, extractInstrumentId), extractInstrumentId);

	const deserialized = {
		actions: {
			created: created,
			removed: removed,
			edited: edited
		},
		positions: {
			saved: saved,
			deleted: deleted
		},
		summaries: summaries
	};

	if (data.transactions) {
		deserialized.transactions = data.transactions;
	}

	return deserialized;
}

function deserializeSnapTradeBrokeragesData(data) {
	const brokerages = data;

	brokerages.forEach((brokerage) => {
		const accounts = brokerage.accounts || [ ];

		accounts.forEach((account) => {
			if (account.link) {
				account.link.mode = SnapTradeLinkMode.parse(account.link.mode);
				account.link.status = SnapTradeLinkStatus.parse(account.link.status);
				account.link.timestamp = Timestamp.parse(account.link.timestamp);
			}
		});
	});

	return brokerages;
}

function deserializeSnapTradeAccountLinkResponseData(data) {
	const brokerages = deserializeSnapTradeBrokeragesData(data.brokerages);

	const saved = data.portfolios.saved.map(p => JSON.parse(p, PortfolioSchema.CLIENT.schema.getReviver()));
	const deleted = data.portfolios.deleted.map(p => JSON.parse(p, PortfolioSchema.CLIENT.schema.getReviver()));

	return { brokerages, portfolios: { saved, deleted } };
}

function deserializeSnapTradeAccountLinkSnapshotData(data) {
	const status = data;

	if (status) {
		status.status = SnapTradeLinkStatus.parse(status.status);
		status.timestamp = Timestamp.parse(status.timestamp);
	}

	return status;
}

/**
 * A callback return a {@link SnapTradeLinkStatus}.
 *
 * @public
 * @callback SnapTradeLinkStatusCallback
 * @param {SnapTradeLinkProgress} status
 */
