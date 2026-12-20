import process from 'node:process';

import PortfolioGateway from '../../lib/gateway/PortfolioGateway.js';
import JwtProvider from '../../lib/security/JwtProvider.js';

import Day from '@barchart/common-js/lang/Day.js';
import Decimal from '@barchart/common-js/lang/Decimal.js';
import Currency from '@barchart/common-js/lang/Currency.js';
import Timezones from '@barchart/common-js/lang/Timezones.js';

import TransactionType from '@barchart/portfolio-api-common/data/TransactionType.js';

console.info(`Example: Starting Node.js example script #3 (create portfolio and execute transaction)`);

let portfolioGateway = null;

process.on('SIGINT', () => {
	console.info('Example: Processing SIGINT');

	if (portfolioGateway !== null) {
		portfolioGateway.dispose();
	}

	process.exit();
});

process.on('unhandledRejection', (error) => {
	console.error('Unhandled Promise Rejection', error);
});

process.on('uncaughtException', (error) => {
	console.error('Unhandled Error', error);
});

const userId = process.argv[2];
const contextId = process.argv[3];

if (typeof(userId) !== 'string' || userId.length === 0) {
	console.error('A user identifier must be specified. Usage example: "node example3.js user-123 barchart"');
	process.exit();
}

if (typeof(contextId) !== 'string' || contextId.length === 0) {
	console.error('A context identifier must be specified. Usage example: "node example1.js user-123 barchart"');
	process.exit();
}

console.info(`Example: Initializing PortfolioGateway and connecting to test environment as [ ${userId}@${contextId} ].`);

async function main() {
	try {
		portfolioGateway = await PortfolioGateway.forTest(JwtProvider.forTest(userId, contextId));

		console.info(`Example: Creating a new portfolio for user [ ${userId}@${contextId} ].`);

		const portfolioData = {
			name: 'My Second Portfolio',
			timezone: Timezones.AMERICA_NEW_YORK,
			defaults: {
				cash: false,
				currency: Currency.USD,
				reinvest: false
			}
		};

		const portfolio = await portfolioGateway.createPortfolio(portfolioData);

		console.info(`Example: Created portfolio [ ${portfolio.portfolio} ].`);
		console.info(`Example: Executing a BUY transaction (for a new position) in portfolio [ ${portfolio.portfolio} ].`);

		const transactionData = {
			portfolio: portfolio.portfolio,
			position: 'new',
			type: TransactionType.BUY,
			instrument: {
				symbol: {
					barchart: 'AAPL',
					display: 'AAPL'
				}
			},
			date: new Day(2022, 1, 3),
			price: new Decimal(182.56),
			quantity: new Decimal(100)
		};

		const result = await portfolioGateway.createTransaction(transactionData);
		const position = result.positions.saved.find(p => p.instrument.symbol.barchart === transactionData.instrument.symbol.barchart);

		console.info(`Example: Transaction executed; new position identifier [ ${position.position} ]`);

		console.info(`Example: Node.js example script #3 completing normally.`);
	} catch (e) {
		console.info(`Example: Node.js example script #3 failed.`, e);
	} finally {
		if (portfolioGateway !== null) {
			console.info(`Example: Disposing [ PortfolioGateway ] instance.`);

			portfolioGateway.dispose();
		}

		console.info(`Example: Node.js example script #3 terminating.`);
	}
}

main();
