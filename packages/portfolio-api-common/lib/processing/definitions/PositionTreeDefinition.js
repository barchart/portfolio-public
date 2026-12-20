import * as assert from '@barchart/common-js/lang/assert.js';

import PositionLevelDefinition from './PositionLevelDefinition.js';

/**
 * Defines the structure for a tree of positions.
 *
 * @public
 * @param {String} name
 * @param {PositionLevelDefinition[]} definitions
 * @param {String[]=} exclusionDependencies
 */
export default class PositionTreeDefinitions {
	#name;
	#definitions;
	#exclusionDependencies;

	constructor(name, definitions, exclusionDependencies) {
		assert.argumentIsRequired(name, 'name', String);
		assert.argumentIsArray(definitions, 'definitions', PositionLevelDefinition, 'PositionLevelDefinition');

		if (exclusionDependencies) {
			assert.argumentIsArray(exclusionDependencies, 'exclusionDependencies', String);
		}

		this.#name = name;
		this.#definitions = definitions;
		this.#exclusionDependencies = exclusionDependencies || [ ];
	}

	/**
	 * The name of the tree.
	 *
	 * @public
	 * @returns {String}
	 */
	get name() {
		return this.#name;
	}

	/**
	 * An ordered list of {@link PositionLevelDefinitions} that describes the
	 * levels of the tree. The first item represents the top-most level of the
	 * tree (i.e. the children of the root node) and the last item represents the
	 * bottom-most level of the tree (i.e. leaf nodes).
	 *
	 * @public
	 * @returns {PositionLevelDefinitions[]}
	 */
	get definitions() {
		return this.#definitions;
	}

	/**
	 * Returns the names of other trees which should be impacted when a
	 * group (from the current tree) is excluded.
	 *
	 * @public
	 * @returns {String[]}
	 */
	get exclusionDependencies() {
		return this.#exclusionDependencies;
	}

	toString() {
		return '[PositionTreeDefinitions]';
	}
}
