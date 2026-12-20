import Tree from '@barchart/common-js/collections/Tree.js';

/**
 * A tree data structure. Each instance represents a node, holding
 * an item, a reference to the parent node, and a reference to
 * children nodes. Child nodes and their binding values are kept in the same order.
 *
 * @public
 * @param {*} value - The value of the node.
 * @param {Tree=} parent - The parent node. If not supplied, this will be the root node.
 */
export default class BindingTree extends Tree {
	#children2;

	constructor(value, parent) {
		super(value, parent);

		this.#children2 = [ ];
	}

	/**
	 * Returns the collection of children values.
	 *
	 * @public
	 * @returns {Array<*>}
	 */
	getChildren2() {
		return this.#children2;
	}

	/**
	 * Adds a child node, optionally inserting it according to a comparator.
	 *
	 * @public
	 * @param {*} value - The value of the child.
	 * @param {Function=} comparator - The comparator used to order child values.
	 * @returns {BindingTree}
	 */
	addChild(value, comparator) {
		const childOriginal = new BindingTree(value, this);
		const childBinding = value.binding;

		let index = this._children.length;

		if (comparator) {
			const insertionIndex = this._children.findIndex(child => comparator(value, child.getValue()) < 0);

			if (insertionIndex !== -1) {
				index = insertionIndex;
			}
		}

		this._children.splice(index, 0, childOriginal);
		this.#children2.splice(index, 0, childBinding);

		return childOriginal;
	}

	/**
	 * Removes a child node.
	 *
	 * @public
	 * @param {Tree} node - The child to remove.
	 */
	removeChild(node) {
		for (let i = this._children.length - 1; !(i < 0); i--) {
			const child = this._children[i];

			if (child === node) {
				this._children.splice(i, 1);
				this.#children2.splice(i, 1);

				child._parent = null;

				child._children.splice(0, child._children.length);
				child.#children2.splice(0, child.#children2.length);

				break;
			}
		}
	}

	toString() {
		return '[BindingTree]';
	}
}
