import metadata from '../package.json' with { type: 'json' };

import JwtProvider from './security/JwtProvider.js';
import PortfolioGateway from './gateway/PortfolioGateway.js';

const version = metadata.version;

export { JwtProvider, PortfolioGateway, version };
