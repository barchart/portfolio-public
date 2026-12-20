(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all4) => {
    for (var name in all4)
      __defProp(target, name, { get: all4[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/is.js
  var require_is = __commonJS({
    "../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/is.js"(exports, module) {
      module.exports = (() => {
        "use strict";
        return {
          /**
           * Returns true if the argument is a number. NaN will return false.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          number(candidate) {
            return typeof candidate === "number" && !isNaN(candidate);
          },
          /**
           * Returns true if the argument is NaN.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          nan(candidate) {
            return typeof candidate === "number" && isNaN(candidate);
          },
          /**
           * Returns true if the argument is a valid 32-bit integer.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          integer(candidate) {
            return typeof candidate === "number" && !isNaN(candidate) && (candidate | 0) === candidate;
          },
          /**
           * Returns true if the argument is a valid integer (which can exceed 32 bits); however,
           * the check can fail above the value of Number.MAX_SAFE_INTEGER.
           *
           * @static
           * @public
           * @param {*) candidate
           * @returns {boolean}
           */
          large(candidate) {
            return typeof candidate === "number" && !isNaN(candidate) && isFinite(candidate) && Math.floor(candidate) === candidate;
          },
          /**
           * Returns true if the argument is a number that is positive.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          positive(candidate) {
            return this.number(candidate) && candidate > 0;
          },
          /**
           * Returns true if the argument is a number that is negative.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          negative(candidate) {
            return this.number(candidate) && candidate < 0;
          },
          /**
           * Returns true if the argument is iterable.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          iterable(candidate) {
            return !this.null(candidate) && !this.undefined(candidate) && this.fn(candidate[Symbol.iterator]);
          },
          /**
           * Returns true if the argument is a string.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          string(candidate) {
            return typeof candidate === "string";
          },
          /**
           * Returns true if the argument is a JavaScript Date instance.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          date(candidate) {
            return candidate instanceof Date;
          },
          /**
           * Returns true if the argument is a function.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          fn(candidate) {
            return typeof candidate === "function";
          },
          /**
           * Returns true if the argument is an array.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          array(candidate) {
            return Array.isArray(candidate);
          },
          /**
           * Returns true if the argument is a Boolean value.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          boolean(candidate) {
            return typeof candidate === "boolean";
          },
          /**
           * Returns true if the argument is an object.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          object(candidate) {
            return typeof candidate === "object" && candidate !== null;
          },
          /**
           * Returns true if the argument is a null value.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          null(candidate) {
            return candidate === null;
          },
          /**
           * Returns true if the argument is an undefined value.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          undefined(candidate) {
            return candidate === void 0;
          },
          /**
           * Returns true if the argument is a zero-length string.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          zeroLengthString(candidate) {
            return this.string(candidate) && candidate.length === 0;
          },
          /**
           * Given two classes, determines if the "child" class extends
           * the "parent" class (without instantiation).
           *
           * @param {Function} parent
           * @param {Function} child
           * @returns {Boolean}
           */
          extension(parent, child) {
            return this.fn(parent) && this.fn(child) && child.prototype instanceof parent;
          }
        };
      })();
    }
  });

  // ../../node_modules/@barchart/marketdata-api-js/lib/utilities/format/fraction.js
  var require_fraction = __commonJS({
    "../../node_modules/@barchart/marketdata-api-js/lib/utilities/format/fraction.js"(exports, module) {
      var is = require_is();
      module.exports = (() => {
        "use strict";
        function getIntegerPart(value, fractionSeparator) {
          const floor = Math.floor(value);
          if (floor === 0 && fractionSeparator === "") {
            return "";
          } else {
            return floor;
          }
        }
        function getDecimalPart(absoluteValue) {
          return absoluteValue - Math.floor(absoluteValue);
        }
        function frontPad(value, digits) {
          return ["000", Math.floor(value)].join("").substr(-1 * digits);
        }
        function formatFraction2(value, fractionFactor, fractionDigits, fractionSeparator, useParenthesis) {
          if (!is.number(value)) {
            return "";
          }
          if (!is.number(fractionFactor)) {
            return "";
          }
          if (!is.number(fractionDigits)) {
            return "";
          }
          if (!is.string(fractionSeparator) || fractionSeparator.length > 1) {
            fractionSeparator = ".";
          }
          const absoluteValue = Math.abs(value);
          const integerPart = getIntegerPart(absoluteValue, fractionSeparator);
          const decimalPart = getDecimalPart(absoluteValue);
          const denominator = fractionFactor;
          const numerator = decimalPart * denominator;
          const roundedNumerator = Math.floor(parseFloat(numerator.toFixed(1)));
          const formattedNumerator = frontPad(roundedNumerator, fractionDigits);
          let prefix;
          let suffix;
          if (value < 0) {
            useParenthesis = is.boolean(useParenthesis) && useParenthesis;
            if (useParenthesis) {
              prefix = "(";
              suffix = ")";
            } else {
              prefix = "-";
              suffix = "";
            }
          } else {
            prefix = "";
            suffix = "";
          }
          return [prefix, integerPart, fractionSeparator, formattedNumerator, suffix].join("");
        }
        return formatFraction2;
      })();
    }
  });

  // ../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/assert.js
  var require_assert = __commonJS({
    "../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/assert.js"(exports, module) {
      var is = require_is();
      module.exports = (() => {
        "use strict";
        function checkArgumentType2(variable, variableName, type, typeDescription, index) {
          if (type === String) {
            if (!is.string(variable)) {
              throwInvalidTypeError2(variableName, "string", index);
            }
          } else if (type === Number) {
            if (!is.number(variable)) {
              throwInvalidTypeError2(variableName, "number", index);
            }
          } else if (type === Function) {
            if (!is.fn(variable)) {
              throwInvalidTypeError2(variableName, "function", index);
            }
          } else if (type === Boolean) {
            if (!is.boolean(variable)) {
              throwInvalidTypeError2(variableName, "boolean", index);
            }
          } else if (type === Date) {
            if (!is.date(variable)) {
              throwInvalidTypeError2(variableName, "date", index);
            }
          } else if (type === Array) {
            if (!is.array(variable)) {
              throwInvalidTypeError2(variableName, "array", index);
            }
          } else if (!(variable instanceof (type || Object))) {
            throwInvalidTypeError2(variableName, typeDescription, index);
          }
        }
        function throwInvalidTypeError2(variableName, typeDescription, index) {
          let message;
          if (typeof index === "number") {
            message = `The argument [ ${variableName || "unspecified"} ], at index [ ${index.toString()} ] must be a [ ${typeDescription || "unknown"} ]`;
          } else {
            message = `The argument [ ${variableName || "unspecified"} ] must be a [ ${typeDescription || "Object"} ]`;
          }
          throw new Error(message);
        }
        function throwCustomValidationError2(variableName, predicateDescription) {
          throw new Error(`The argument [ ${variableName || "unspecified"} ] failed a validation check [ ${predicateDescription || "No description available"} ]`);
        }
        return {
          /**
           * Throws an error if an argument doesn't conform to the desired specification (as
           * determined by a type check).
           *
           * @static
           * @param {*} variable - The value to check.
           * @param {String=} variableName - The name of the value (used for formatting an error message).
           * @param {*=} type - The expected type of the argument.
           * @param {String=} typeDescription - The description of the expected type (used for formatting an error message).
           */
          argumentIsRequired(variable, variableName, type, typeDescription) {
            checkArgumentType2(variable, variableName, type, typeDescription);
          },
          /**
           * A relaxed version of the "argumentIsRequired" function that will not throw if
           * the value is undefined or null.
           *
           * @static
           * @param {*} variable - The value to check.
           * @param {String=} variableName - The name of the value (used for formatting an error message).
           * @param {*=} type - The expected type of the argument.
           * @param {String=} typeDescription - The description of the expected type (used for formatting an error message).
           */
          argumentIsOptional(variable, variableName, type, typeDescription, predicate, predicateDescription) {
            if (variable === null || variable === void 0) {
              return;
            }
            checkArgumentType2(variable, variableName, type, typeDescription);
            if (is.fn(predicate) && !predicate(variable)) {
              throwCustomValidationError2(variableName, predicateDescription);
            }
          },
          argumentIsArray(variable, variableName, itemConstraint, itemConstraintDescription) {
            this.argumentIsRequired(variable, variableName, Array);
            if (itemConstraint) {
              let itemValidator;
              if (typeof itemConstraint === "function" && itemConstraint !== Function) {
                itemValidator = (value, index) => itemConstraint.prototype !== void 0 && value instanceof itemConstraint || itemConstraint(value, `${variableName}[${index}]`);
              } else {
                itemValidator = (value, index) => checkArgumentType2(value, variableName, itemConstraint, itemConstraintDescription, index);
              }
              variable.forEach((v, i) => {
                itemValidator(v, i);
              });
            }
          },
          /**
           * Throws an error if an argument doesn't conform to the desired specification
           * (as determined by a predicate).
           *
           * @static
           * @param {*} variable - The value to check.
           * @param {String=} variableName - The name of the value (used for formatting an error message).
           * @param {Function=} predicate - A function used to validate the item (beyond type checking).
           * @param {String=} predicateDescription - A description of the assertion made by the predicate (e.g. "is an integer") that is used for formatting an error message.
           */
          argumentIsValid(variable, variableName, predicate, predicateDescription) {
            if (!predicate(variable)) {
              throwCustomValidationError2(variableName, predicateDescription);
            }
          },
          areEqual(a, b, descriptionA, descriptionB) {
            if (a !== b) {
              throw new Error(`The objects must be equal [${descriptionA || a.toString()}] and [${descriptionB || b.toString()}]`);
            }
          },
          areNotEqual(a, b, descriptionA, descriptionB) {
            if (a === b) {
              throw new Error(`The objects cannot be equal [${descriptionA || a.toString()}] and [${descriptionB || b.toString()}]`);
            }
          }
        };
      })();
    }
  });

  // ../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Enum.js
  var require_Enum = __commonJS({
    "../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Enum.js"(exports, module) {
      var assert = require_assert();
      var is = require_is();
      module.exports = (() => {
        "use strict";
        const types2 = /* @__PURE__ */ new Map();
        class Enum2 {
          constructor(code, description, mapping) {
            assert.argumentIsRequired(code, "code", String);
            assert.argumentIsRequired(description, "description", String);
            assert.argumentIsOptional(mapping, "mapping", Number);
            if (is.number(mapping)) {
              assert.argumentIsValid(mapping, "mapping", is.integer, "must be an integer");
            }
            this._code = code;
            this._description = description;
            if (is.number(mapping)) {
              this._mapping = mapping;
            } else {
              this._mapping = null;
            }
            const c = this.constructor;
            if (!types2.has(c)) {
              types2.set(c, []);
            }
            const valid = Enum2.fromCode(c, this._code) === null && (this._mapping === null || Enum2.fromMapping(c, this._mapping) === null);
            if (valid) {
              types2.get(c).push(this);
            }
          }
          /**
           * The unique code.
           *
           * @public
           * @returns {String}
           */
          get code() {
            return this._code;
          }
          /**
           * The description.
           *
           * @public
           * @returns {String}
           */
          get description() {
            return this._description;
          }
          /**
           * An alternate key value (used when external systems identify enumeration items
           * using numeric values). This value will not be present for all enumerations.
           *
           * @public
           * @returns {Number|null}
           */
          get mapping() {
            return this._mapping;
          }
          /**
           * Returns true if the provided {@link Enum} argument is equal
           * to the instance.
           *
           * @public
           * @param {Enum} other
           * @returns {boolean}
           */
          equals(other3) {
            return other3 === this || other3 instanceof Enum2 && other3.constructor === this.constructor && other3.code === this.code;
          }
          /**
           * Returns the JSON representation.
           *
           * @public
           * @returns {String}
           */
          toJSON() {
            return this.code;
          }
          /**
           * Looks up a enumeration item; given the enumeration type and the enumeration
           * item's value. If no matching item can be found, a null value is returned.
           *
           * @public
           * @static
           * @param {Function} type - The enumeration type.
           * @param {String} code - The enumeration item's code.
           * @returns {Enum|null}
           */
          static fromCode(type, code) {
            return Enum2.getItems(type).find((x) => x.code === code) || null;
          }
          /**
           * Looks up a enumeration item; given the enumeration type and the enumeration
           * item's value. If no matching item can be found, a null value is returned.
           *
           * @public
           * @static
           * @param {Function} type - The enumeration type.
           * @param {String} mapping - The enumeration item's mapping value.
           * @returns {Enum|null}
           */
          static fromMapping(type, mapping) {
            if (mapping === null) {
              return null;
            }
            return Enum2.getItems(type).find((x) => x.mapping === mapping) || null;
          }
          /**
           * Returns the enumeration's items (given an enumeration type).
           *
           * @public
           * @static
           * @param {Function} type - The enumeration to list.
           * @returns {Array}
           */
          static getItems(type) {
            return types2.get(type) || [];
          }
          toString() {
            return "[Enum]";
          }
        }
        return Enum2;
      })();
    }
  });

  // ../../node_modules/@barchart/marketdata-api-js/node_modules/big.js/big.js
  var require_big = __commonJS({
    "../../node_modules/@barchart/marketdata-api-js/node_modules/big.js/big.js"(exports, module) {
      (function(GLOBAL) {
        "use strict";
        var Big2, DP2 = 20, RM2 = 1, MAX_DP2 = 1e6, MAX_POWER2 = 1e6, NE2 = -7, PE2 = 21, STRICT2 = false, NAME2 = "[big.js] ", INVALID2 = NAME2 + "Invalid ", INVALID_DP2 = INVALID2 + "decimal places", INVALID_RM2 = INVALID2 + "rounding mode", DIV_BY_ZERO2 = NAME2 + "Division by zero", P2 = {}, UNDEFINED2 = void 0, NUMERIC2 = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
        function _Big_2() {
          function Big3(n) {
            var x = this;
            if (!(x instanceof Big3)) return n === UNDEFINED2 ? _Big_2() : new Big3(n);
            if (n instanceof Big3) {
              x.s = n.s;
              x.e = n.e;
              x.c = n.c.slice();
            } else {
              if (typeof n !== "string") {
                if (Big3.strict === true && typeof n !== "bigint") {
                  throw TypeError(INVALID2 + "value");
                }
                n = n === 0 && 1 / n < 0 ? "-0" : String(n);
              }
              parse2(x, n);
            }
            x.constructor = Big3;
          }
          Big3.prototype = P2;
          Big3.DP = DP2;
          Big3.RM = RM2;
          Big3.NE = NE2;
          Big3.PE = PE2;
          Big3.strict = STRICT2;
          Big3.roundDown = 0;
          Big3.roundHalfUp = 1;
          Big3.roundHalfEven = 2;
          Big3.roundUp = 3;
          return Big3;
        }
        function parse2(x, n) {
          var e, i, nl;
          if (!NUMERIC2.test(n)) {
            throw Error(INVALID2 + "number");
          }
          x.s = n.charAt(0) == "-" ? (n = n.slice(1), -1) : 1;
          if ((e = n.indexOf(".")) > -1) n = n.replace(".", "");
          if ((i = n.search(/e/i)) > 0) {
            if (e < 0) e = i;
            e += +n.slice(i + 1);
            n = n.substring(0, i);
          } else if (e < 0) {
            e = n.length;
          }
          nl = n.length;
          for (i = 0; i < nl && n.charAt(i) == "0"; ) ++i;
          if (i == nl) {
            x.c = [x.e = 0];
          } else {
            for (; nl > 0 && n.charAt(--nl) == "0"; ) ;
            x.e = e - i - 1;
            x.c = [];
            for (e = 0; i <= nl; ) x.c[e++] = +n.charAt(i++);
          }
          return x;
        }
        function round2(x, sd, rm, more) {
          var xc = x.c;
          if (rm === UNDEFINED2) rm = x.constructor.RM;
          if (rm !== 0 && rm !== 1 && rm !== 2 && rm !== 3) {
            throw Error(INVALID_RM2);
          }
          if (sd < 1) {
            more = rm === 3 && (more || !!xc[0]) || sd === 0 && (rm === 1 && xc[0] >= 5 || rm === 2 && (xc[0] > 5 || xc[0] === 5 && (more || xc[1] !== UNDEFINED2)));
            xc.length = 1;
            if (more) {
              x.e = x.e - sd + 1;
              xc[0] = 1;
            } else {
              xc[0] = x.e = 0;
            }
          } else if (sd < xc.length) {
            more = rm === 1 && xc[sd] >= 5 || rm === 2 && (xc[sd] > 5 || xc[sd] === 5 && (more || xc[sd + 1] !== UNDEFINED2 || xc[sd - 1] & 1)) || rm === 3 && (more || !!xc[0]);
            xc.length = sd;
            if (more) {
              for (; ++xc[--sd] > 9; ) {
                xc[sd] = 0;
                if (sd === 0) {
                  ++x.e;
                  xc.unshift(1);
                  break;
                }
              }
            }
            for (sd = xc.length; !xc[--sd]; ) xc.pop();
          }
          return x;
        }
        function stringify2(x, doExponential, isNonzero) {
          var e = x.e, s = x.c.join(""), n = s.length;
          if (doExponential) {
            s = s.charAt(0) + (n > 1 ? "." + s.slice(1) : "") + (e < 0 ? "e" : "e+") + e;
          } else if (e < 0) {
            for (; ++e; ) s = "0" + s;
            s = "0." + s;
          } else if (e > 0) {
            if (++e > n) {
              for (e -= n; e--; ) s += "0";
            } else if (e < n) {
              s = s.slice(0, e) + "." + s.slice(e);
            }
          } else if (n > 1) {
            s = s.charAt(0) + "." + s.slice(1);
          }
          return x.s < 0 && isNonzero ? "-" + s : s;
        }
        P2.abs = function() {
          var x = new this.constructor(this);
          x.s = 1;
          return x;
        };
        P2.cmp = function(y) {
          var isneg, x = this, xc = x.c, yc = (y = new x.constructor(y)).c, i = x.s, j = y.s, k = x.e, l = y.e;
          if (!xc[0] || !yc[0]) return !xc[0] ? !yc[0] ? 0 : -j : i;
          if (i != j) return i;
          isneg = i < 0;
          if (k != l) return k > l ^ isneg ? 1 : -1;
          j = (k = xc.length) < (l = yc.length) ? k : l;
          for (i = -1; ++i < j; ) {
            if (xc[i] != yc[i]) return xc[i] > yc[i] ^ isneg ? 1 : -1;
          }
          return k == l ? 0 : k > l ^ isneg ? 1 : -1;
        };
        P2.div = function(y) {
          var x = this, Big3 = x.constructor, a = x.c, b = (y = new Big3(y)).c, k = x.s == y.s ? 1 : -1, dp = Big3.DP;
          if (dp !== ~~dp || dp < 0 || dp > MAX_DP2) {
            throw Error(INVALID_DP2);
          }
          if (!b[0]) {
            throw Error(DIV_BY_ZERO2);
          }
          if (!a[0]) {
            y.s = k;
            y.c = [y.e = 0];
            return y;
          }
          var bl, bt, n, cmp, ri, bz = b.slice(), ai = bl = b.length, al = a.length, r = a.slice(0, bl), rl = r.length, q = y, qc = q.c = [], qi = 0, p = dp + (q.e = x.e - y.e) + 1;
          q.s = k;
          k = p < 0 ? 0 : p;
          bz.unshift(0);
          for (; rl++ < bl; ) r.push(0);
          do {
            for (n = 0; n < 10; n++) {
              if (bl != (rl = r.length)) {
                cmp = bl > rl ? 1 : -1;
              } else {
                for (ri = -1, cmp = 0; ++ri < bl; ) {
                  if (b[ri] != r[ri]) {
                    cmp = b[ri] > r[ri] ? 1 : -1;
                    break;
                  }
                }
              }
              if (cmp < 0) {
                for (bt = rl == bl ? b : bz; rl; ) {
                  if (r[--rl] < bt[rl]) {
                    ri = rl;
                    for (; ri && !r[--ri]; ) r[ri] = 9;
                    --r[ri];
                    r[rl] += 10;
                  }
                  r[rl] -= bt[rl];
                }
                for (; !r[0]; ) r.shift();
              } else {
                break;
              }
            }
            qc[qi++] = cmp ? n : ++n;
            if (r[0] && cmp) r[rl] = a[ai] || 0;
            else r = [a[ai]];
          } while ((ai++ < al || r[0] !== UNDEFINED2) && k--);
          if (!qc[0] && qi != 1) {
            qc.shift();
            q.e--;
            p--;
          }
          if (qi > p) round2(q, p, Big3.RM, r[0] !== UNDEFINED2);
          return q;
        };
        P2.eq = function(y) {
          return this.cmp(y) === 0;
        };
        P2.gt = function(y) {
          return this.cmp(y) > 0;
        };
        P2.gte = function(y) {
          return this.cmp(y) > -1;
        };
        P2.lt = function(y) {
          return this.cmp(y) < 0;
        };
        P2.lte = function(y) {
          return this.cmp(y) < 1;
        };
        P2.minus = P2.sub = function(y) {
          var i, j, t, xlty, x = this, Big3 = x.constructor, a = x.s, b = (y = new Big3(y)).s;
          if (a != b) {
            y.s = -b;
            return x.plus(y);
          }
          var xc = x.c.slice(), xe = x.e, yc = y.c, ye = y.e;
          if (!xc[0] || !yc[0]) {
            if (yc[0]) {
              y.s = -b;
            } else if (xc[0]) {
              y = new Big3(x);
            } else {
              y.s = 1;
            }
            return y;
          }
          if (a = xe - ye) {
            if (xlty = a < 0) {
              a = -a;
              t = xc;
            } else {
              ye = xe;
              t = yc;
            }
            t.reverse();
            for (b = a; b--; ) t.push(0);
            t.reverse();
          } else {
            j = ((xlty = xc.length < yc.length) ? xc : yc).length;
            for (a = b = 0; b < j; b++) {
              if (xc[b] != yc[b]) {
                xlty = xc[b] < yc[b];
                break;
              }
            }
          }
          if (xlty) {
            t = xc;
            xc = yc;
            yc = t;
            y.s = -y.s;
          }
          if ((b = (j = yc.length) - (i = xc.length)) > 0) for (; b--; ) xc[i++] = 0;
          for (b = i; j > a; ) {
            if (xc[--j] < yc[j]) {
              for (i = j; i && !xc[--i]; ) xc[i] = 9;
              --xc[i];
              xc[j] += 10;
            }
            xc[j] -= yc[j];
          }
          for (; xc[--b] === 0; ) xc.pop();
          for (; xc[0] === 0; ) {
            xc.shift();
            --ye;
          }
          if (!xc[0]) {
            y.s = 1;
            xc = [ye = 0];
          }
          y.c = xc;
          y.e = ye;
          return y;
        };
        P2.mod = function(y) {
          var ygtx, x = this, Big3 = x.constructor, a = x.s, b = (y = new Big3(y)).s;
          if (!y.c[0]) {
            throw Error(DIV_BY_ZERO2);
          }
          x.s = y.s = 1;
          ygtx = y.cmp(x) == 1;
          x.s = a;
          y.s = b;
          if (ygtx) return new Big3(x);
          a = Big3.DP;
          b = Big3.RM;
          Big3.DP = Big3.RM = 0;
          x = x.div(y);
          Big3.DP = a;
          Big3.RM = b;
          return this.minus(x.times(y));
        };
        P2.neg = function() {
          var x = new this.constructor(this);
          x.s = -x.s;
          return x;
        };
        P2.plus = P2.add = function(y) {
          var e, k, t, x = this, Big3 = x.constructor;
          y = new Big3(y);
          if (x.s != y.s) {
            y.s = -y.s;
            return x.minus(y);
          }
          var xe = x.e, xc = x.c, ye = y.e, yc = y.c;
          if (!xc[0] || !yc[0]) {
            if (!yc[0]) {
              if (xc[0]) {
                y = new Big3(x);
              } else {
                y.s = x.s;
              }
            }
            return y;
          }
          xc = xc.slice();
          if (e = xe - ye) {
            if (e > 0) {
              ye = xe;
              t = yc;
            } else {
              e = -e;
              t = xc;
            }
            t.reverse();
            for (; e--; ) t.push(0);
            t.reverse();
          }
          if (xc.length - yc.length < 0) {
            t = yc;
            yc = xc;
            xc = t;
          }
          e = yc.length;
          for (k = 0; e; xc[e] %= 10) k = (xc[--e] = xc[e] + yc[e] + k) / 10 | 0;
          if (k) {
            xc.unshift(k);
            ++ye;
          }
          for (e = xc.length; xc[--e] === 0; ) xc.pop();
          y.c = xc;
          y.e = ye;
          return y;
        };
        P2.pow = function(n) {
          var x = this, one = new x.constructor("1"), y = one, isneg = n < 0;
          if (n !== ~~n || n < -MAX_POWER2 || n > MAX_POWER2) {
            throw Error(INVALID2 + "exponent");
          }
          if (isneg) n = -n;
          for (; ; ) {
            if (n & 1) y = y.times(x);
            n >>= 1;
            if (!n) break;
            x = x.times(x);
          }
          return isneg ? one.div(y) : y;
        };
        P2.prec = function(sd, rm) {
          if (sd !== ~~sd || sd < 1 || sd > MAX_DP2) {
            throw Error(INVALID2 + "precision");
          }
          return round2(new this.constructor(this), sd, rm);
        };
        P2.round = function(dp, rm) {
          if (dp === UNDEFINED2) dp = 0;
          else if (dp !== ~~dp || dp < -MAX_DP2 || dp > MAX_DP2) {
            throw Error(INVALID_DP2);
          }
          return round2(new this.constructor(this), dp + this.e + 1, rm);
        };
        P2.sqrt = function() {
          var r, c, t, x = this, Big3 = x.constructor, s = x.s, e = x.e, half = new Big3("0.5");
          if (!x.c[0]) return new Big3(x);
          if (s < 0) {
            throw Error(NAME2 + "No square root");
          }
          s = Math.sqrt(+stringify2(x, true, true));
          if (s === 0 || s === 1 / 0) {
            c = x.c.join("");
            if (!(c.length + e & 1)) c += "0";
            s = Math.sqrt(c);
            e = ((e + 1) / 2 | 0) - (e < 0 || e & 1);
            r = new Big3((s == 1 / 0 ? "5e" : (s = s.toExponential()).slice(0, s.indexOf("e") + 1)) + e);
          } else {
            r = new Big3(s + "");
          }
          e = r.e + (Big3.DP += 4);
          do {
            t = r;
            r = half.times(t.plus(x.div(t)));
          } while (t.c.slice(0, e).join("") !== r.c.slice(0, e).join(""));
          return round2(r, (Big3.DP -= 4) + r.e + 1, Big3.RM);
        };
        P2.times = P2.mul = function(y) {
          var c, x = this, Big3 = x.constructor, xc = x.c, yc = (y = new Big3(y)).c, a = xc.length, b = yc.length, i = x.e, j = y.e;
          y.s = x.s == y.s ? 1 : -1;
          if (!xc[0] || !yc[0]) {
            y.c = [y.e = 0];
            return y;
          }
          y.e = i + j;
          if (a < b) {
            c = xc;
            xc = yc;
            yc = c;
            j = a;
            a = b;
            b = j;
          }
          for (c = new Array(j = a + b); j--; ) c[j] = 0;
          for (i = b; i--; ) {
            b = 0;
            for (j = a + i; j > i; ) {
              b = c[j] + yc[i] * xc[j - i - 1] + b;
              c[j--] = b % 10;
              b = b / 10 | 0;
            }
            c[j] = b;
          }
          if (b) ++y.e;
          else c.shift();
          for (i = c.length; !c[--i]; ) c.pop();
          y.c = c;
          return y;
        };
        P2.toExponential = function(dp, rm) {
          var x = this, n = x.c[0];
          if (dp !== UNDEFINED2) {
            if (dp !== ~~dp || dp < 0 || dp > MAX_DP2) {
              throw Error(INVALID_DP2);
            }
            x = round2(new x.constructor(x), ++dp, rm);
            for (; x.c.length < dp; ) x.c.push(0);
          }
          return stringify2(x, true, !!n);
        };
        P2.toFixed = function(dp, rm) {
          var x = this, n = x.c[0];
          if (dp !== UNDEFINED2) {
            if (dp !== ~~dp || dp < 0 || dp > MAX_DP2) {
              throw Error(INVALID_DP2);
            }
            x = round2(new x.constructor(x), dp + x.e + 1, rm);
            for (dp = dp + x.e + 1; x.c.length < dp; ) x.c.push(0);
          }
          return stringify2(x, false, !!n);
        };
        P2.toJSON = P2.toString = function() {
          var x = this, Big3 = x.constructor;
          return stringify2(x, x.e <= Big3.NE || x.e >= Big3.PE, !!x.c[0]);
        };
        P2.toNumber = function() {
          var n = +stringify2(this, true, true);
          if (this.constructor.strict === true && !this.eq(n.toString())) {
            throw Error(NAME2 + "Imprecise conversion");
          }
          return n;
        };
        P2.toPrecision = function(sd, rm) {
          var x = this, Big3 = x.constructor, n = x.c[0];
          if (sd !== UNDEFINED2) {
            if (sd !== ~~sd || sd < 1 || sd > MAX_DP2) {
              throw Error(INVALID2 + "precision");
            }
            x = round2(new Big3(x), sd, rm);
            for (; x.c.length < sd; ) x.c.push(0);
          }
          return stringify2(x, sd <= x.e || x.e <= Big3.NE || x.e >= Big3.PE, !!n);
        };
        P2.valueOf = function() {
          var x = this, Big3 = x.constructor;
          if (Big3.strict === true) {
            throw Error(NAME2 + "valueOf disallowed");
          }
          return stringify2(x, x.e <= Big3.NE || x.e >= Big3.PE, true);
        };
        Big2 = _Big_2();
        Big2["default"] = Big2.Big = Big2;
        if (typeof define === "function" && define.amd) {
          define(function() {
            return Big2;
          });
        } else if (typeof module !== "undefined" && module.exports) {
          module.exports = Big2;
        } else {
          GLOBAL.Big = Big2;
        }
      })(exports);
    }
  });

  // ../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Decimal.js
  var require_Decimal = __commonJS({
    "../../node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Decimal.js"(exports, module) {
      var assert = require_assert();
      var Enum2 = require_Enum();
      var is = require_is();
      var Big2 = require_big();
      module.exports = (() => {
        "use strict";
        class Decimal2 {
          constructor(value) {
            this._big = getBig(value);
          }
          /**
           * Returns a new {@link Decimal} instance that is the sum of the
           * current instance's value and the value supplied.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to add.
           * @returns {Decimal}
           */
          add(other3) {
            return new Decimal2(this._big.plus(getBig(other3)));
          }
          /**
           * Returns a new {@link Decimal} instance with a value that results
           * from the subtraction of the value supplied from the current instance's
           * value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to subtract.
           * @returns {Decimal}
           */
          subtract(other3) {
            return new Decimal2(this._big.minus(getBig(other3)));
          }
          /**
           * Returns a new {@link Decimal} instance that is the product of the
           * current instance's value and the value supplied.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to multiply the current instance by.
           * @returns {Decimal}
           */
          multiply(other3) {
            return new Decimal2(this._big.times(getBig(other3)));
          }
          /**
           * Returns a new {@link Decimal} instance with a value that results
           * from the division of the current instance's value by the value
           * supplied.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to divide the current instance by.
           * @returns {Decimal}
           */
          divide(other3) {
            return new Decimal2(this._big.div(getBig(other3)));
          }
          /**
           * Returns a new {@link Decimal} instance with a value that results
           * from raising the current instance to the power of the exponent
           * provided.
           *
           * @public
           * @param {Number} exponent
           * @returns {Decimal}
           */
          raise(exponent) {
            assert.argumentIsRequired(exponent, "exponent", Number);
            return new Decimal2(this._big.pow(exponent));
          }
          /**
           * Returns a new {@link Decimal} with a value resulting from a rounding
           * operation on the current value.
           *
           * @public
           * @param {Number} places - The number of decimal places to retain.
           * @param {RoundingMode=} mode - The strategy to use for rounding.
           * @returns {Decimal}
           */
          round(places, mode) {
            assert.argumentIsRequired(places, "places", Number);
            assert.argumentIsOptional(mode, "mode", RoundingMode2, "RoundingMode");
            const modeToUse = mode || RoundingMode2.NORMAL;
            return new Decimal2(this._big.round(places, modeToUse.value));
          }
          /**
           * Returns a new {@link Decimal} instance with of the remainder when
           * dividing the current instance by the value supplied.
           *
           * @public
           * @param {Decimal|Number|String} other
           * @returns {Decimal}
           */
          mod(other3) {
            return new Decimal2(this._big.mod(getBig(other3)));
          }
          /**
           * Returns a new {@link Decimal} instance having the absolute value of
           * the current instance's value.
           *
           * @public
           * @returns {Decimal}
           */
          absolute() {
            return new Decimal2(this._big.abs());
          }
          /**
           * Returns a new {@link Decimal} instance the opposite sign as the
           * current instance's value.
           *
           * @public
           * @returns {Decimal}
           */
          opposite() {
            return this.multiply(-1);
          }
          /**
           * Returns a Boolean value, indicating if the current instance's value is
           * equal to zero (or approximately equal to zero).
           *
           * @public
           * @param {Boolean=} approximate
           * @param {Number=} places
           * @returns {Boolean}
           */
          getIsZero(approximate, places) {
            assert.argumentIsOptional(approximate, "approximate", Boolean);
            assert.argumentIsOptional(places, "places", Number);
            return this._big.eq(zero2) || is.boolean(approximate) && approximate && this.round(places || Big2.DP, RoundingMode2.NORMAL).getIsZero();
          }
          /**
           * Returns true if the current instance is positive; otherwise false.
           *
           * @public
           * @returns {Boolean}
           */
          getIsPositive() {
            return this._big.gt(zero2);
          }
          /**
           * Returns true if the current instance is negative; otherwise false.
           *
           * @public
           * @returns {Boolean}
           */
          getIsNegative() {
            return this._big.lt(zero2);
          }
          /**
           * Returns true if the current instance is greater than the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsGreaterThan(other3) {
            return this._big.gt(getBig(other3));
          }
          /**
           * Returns true if the current instance is greater than or equal to the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsGreaterThanOrEqual(other3) {
            return this._big.gte(getBig(other3));
          }
          /**
           * Returns true if the current instance is less than the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsLessThan(other3) {
            return this._big.lt(getBig(other3));
          }
          /**
           * Returns true if the current instance is less than or equal to the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsLessThanOrEqual(other3) {
            return this._big.lte(getBig(other3));
          }
          /**
           * Returns true if the current instance between two other values. The
           * test is inclusive, by default.
           *
           * @public
           * @param {Decimal|Number|String} minimum - The minimum value.
           * @param {Decimal|Number|String} minimum - The maximum value.
           * @param {Boolean=} exclusive - If true, the value cannot equal the minimum or maximum value and still be considered "between" the other values.
           * @returns {Boolean}
           */
          getIsBetween(minimum, maximum, exclusive) {
            assert.argumentIsOptional(exclusive, "exclusive", Boolean);
            if (is.boolean(exclusive) && exclusive) {
              return this.getIsGreaterThan(minimum) && this.getIsLessThan(maximum);
            } else {
              return this.getIsGreaterThanOrEqual(minimum) && this.getIsLessThanOrEqual(maximum);
            }
          }
          /**
           * Returns true if the current instance is equal to the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsEqual(other3) {
            return this._big.eq(getBig(other3));
          }
          /**
           * Returns true is close to another value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @param {Number} places - The significant digits.
           * @returns {Boolean}
           */
          getIsApproximate(other3, places) {
            if (places === 0) {
              return this.getIsEqual(other3);
            }
            const difference2 = this.subtract(other3).absolute();
            const tolerance = Decimal2.ONE.divide(new Decimal2(10).raise(places));
            return difference2.getIsLessThan(tolerance);
          }
          /**
           * Returns true if the current instance is an integer (i.e. has no decimal
           * component).
           *
           * @public
           * @return {Boolean}
           */
          getIsInteger() {
            return this.getIsEqual(this.round(0));
          }
          /**
           * Returns the number of decimal places used.
           *
           * @public
           * @returns {Number}
           */
          getDecimalPlaces() {
            const matches = this.toFixed().match(/-?\d*\.(\d*)/);
            let returnVal;
            if (matches === null) {
              returnVal = 0;
            } else {
              returnVal = matches[1].length;
            }
            return returnVal;
          }
          /**
           * Emits a floating point value that approximates the value of the current
           * instance.
           *
           * @public
           * @param {Number=} places
           * @returns {Number}
           */
          toFloat(places) {
            assert.argumentIsOptional(places, "places", Number);
            return parseFloat(this._big.toFixed(places || 16));
          }
          /**
           * Returns a string-based representation of the instance's value.
           *
           * @public
           * @returns {String}
           */
          toFixed() {
            return this._big.toFixed();
          }
          /**
           * Returns a {@link Number} that is approximately equal to the value of
           * this {@link Decimal} instance.
           *
           * @public
           * @returns {Number}
           */
          toNumber() {
            return this._big.toNumber();
          }
          /**
           * Returns the JSON representation.
           *
           * @public
           * @returns {String}
           */
          toJSON() {
            return this.toFixed();
          }
          /**
           * Clones a {@link Decimal} instance.
           *
           * @public
           * @static
           * @param {Decimal} value
           * @returns {Decimal}
           */
          static clone(value) {
            assert.argumentIsRequired(value, "value", Decimal2, "Decimal");
            return new Decimal2(value._big);
          }
          /**
           * An alias for the constructor. Creates a new instance. Suitable for
           * use with the value emitted by {@link Decimal#toJSON}.
           *
           * @public
           * @static
           * @param {Decimal|Number|String} value
           * @returns {Decimal}
           */
          static parse(value) {
            return new Decimal2(value);
          }
          /**
           * Returns an instance with the value of zero.
           *
           * @public
           * @static
           * @returns {Decimal}
           */
          static get ZERO() {
            return decimalZero2;
          }
          /**
           * Returns an instance with the value of one.
           *
           * @public
           * @static
           * @returns {Decimal}
           */
          static get ONE() {
            return decimalOne2;
          }
          /**
           * Returns an instance with the value of one.
           *
           * @public
           * @static
           * @returns {Decimal}
           */
          static get NEGATIVE_ONE() {
            return decimalNegativeOne2;
          }
          /**
           * Return the {@link RoundingMode} enumeration.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get ROUNDING_MODE() {
            return RoundingMode2;
          }
          /**
           * Runs {@link Decimal#getIsZero} and returns the result.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsZero(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal2, "Decimal");
            return instance.getIsZero();
          }
          /**
           * Runs {@link Decimal#getIsZero} and returns the inverse.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNotZero(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal2, "Decimal");
            return !instance.getIsZero();
          }
          /**
           * Runs {@link Decimal#getIsPositive} and returns the result.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsPositive(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal2, "Decimal");
            return instance.getIsPositive();
          }
          /**
           * Checks an instance to see if its negative or zero.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNotPositive(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal2, "Decimal");
            return instance.getIsNegative() || instance.getIsZero();
          }
          /**
           * Runs {@link Decimal#getIsNegative} and returns the result.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNegative(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal2, "Decimal");
            return instance.getIsNegative();
          }
          /**
           * Checks an instance to see if its positive or zero.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNotNegative(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal2, "Decimal");
            return instance.getIsPositive() || instance.getIsZero();
          }
          /**
           * A comparator function for {@link Decimal} instances.
           *
           * @public
           * @static
           * @param {Decimal} a
           * @param {Decimal} b
           * @returns {Number}
           */
          static compareDecimals(a, b) {
            assert.argumentIsRequired(a, "a", Decimal2, "Decimal");
            assert.argumentIsRequired(b, "b", Decimal2, "Decimal");
            if (a._big.gt(b._big)) {
              return 1;
            } else if (a._big.lt(b._big)) {
              return -1;
            } else {
              return 0;
            }
          }
          toString() {
            return "[Decimal]";
          }
        }
        const zero2 = new Big2(0);
        const positiveOne2 = new Big2(1);
        const negativeOne2 = new Big2(-1);
        const decimalZero2 = new Decimal2(zero2);
        const decimalOne2 = new Decimal2(positiveOne2);
        const decimalNegativeOne2 = new Decimal2(negativeOne2);
        function getBig(value) {
          if (value instanceof Big2) {
            return value;
          } else if (value instanceof Decimal2) {
            return value._big;
          } else {
            return new Big2(value);
          }
        }
        class RoundingMode2 extends Enum2 {
          constructor(value, description) {
            super(value.toString(), description);
            this._value = value;
          }
          /**
           * The code used by the Big.js library.
           *
           * @ignore
           * @returns {Number}
           */
          get value() {
            return this._value;
          }
          /**
           * Rounds away from zero.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get UP() {
            return up2;
          }
          /**
           * Rounds towards zero.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get DOWN() {
            return down2;
          }
          /**
           * Rounds towards nearest neighbor. If equidistant, rounds away from zero.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get NORMAL() {
            return normal2;
          }
          toString() {
            return "[RoundingMode]";
          }
        }
        const up2 = new RoundingMode2(3, "up");
        const down2 = new RoundingMode2(0, "down");
        const normal2 = new RoundingMode2(1, "normal");
        return Decimal2;
      })();
    }
  });

  // ../../node_modules/@barchart/marketdata-api-js/lib/utilities/data/UnitCode.js
  var require_UnitCode = __commonJS({
    "../../node_modules/@barchart/marketdata-api-js/lib/utilities/data/UnitCode.js"(exports, module) {
      var assert = require_assert();
      var Decimal2 = require_Decimal();
      var is = require_is();
      var Enum2 = require_Enum();
      module.exports = (() => {
        "use strict";
        class UnitCode3 extends Enum2 {
          constructor(code, baseCode, decimalDigits, supportsFractions, fractionFactor, fractionDigits, fractionFactorSpecial, fractionDigitsSpecial) {
            super(code, code);
            this._baseCode = baseCode;
            this._decimalDigits = decimalDigits;
            this._supportsFractions = supportsFractions;
            if (supportsFractions) {
              this._fractionFactor = fractionFactor;
              this._fractionDigits = fractionDigits;
              this._fractionFactorSpecial = fractionFactorSpecial || fractionFactor;
              this._fractionDigitsSpecial = fractionDigitsSpecial || fractionDigits;
            } else {
              this._fractionFactor = void 0;
              this._fractionDigits = void 0;
              this._fractionFactorSpecial = void 0;
              this._fractionDigitsSpecial = void 0;
            }
          }
          /**
           * The numeric counterpart of a "unit" code.
           *
           * @public
           * @returns {Number}
           */
          get baseCode() {
            return this._baseCode;
          }
          /**
           * The single character "unit" code.
           *
           * @public
           * @returns {String}
           */
          get unitCode() {
            return this._code;
          }
          /**
           * When formatting in decimal mode, the number of digits to show after the
           * decimal point.
           *
           * @public
           * @returns {Number}
           */
          get decimalDigits() {
            return this._decimalDigits;
          }
          /**
           * Indicates if formatting can use the alternative to decimal notation -- that
           * is, fractional notation.
           *
           * @public
           * @returns {Boolean}
           */
          get supportsFractions() {
            return this._supportsFractions;
          }
          /**
           * The count of discrete prices which a unit can be divided into (e.g. a US dollar can be divided
           * into 100 cents). By default, this is also the implied denominator in fractional notation (e.g. 3.6875
           * equals 3 and 22/32 — which is represented in fractional notation as "3-22", where the denominator of 32
           * is implied).
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionFactor() {
            return this._fractionFactor;
          }
          /**
           * The number of digits of the fraction's numerator to display (e.g. using two digits, the fraction 22/32 is
           * shown as "0-22"; using three digits, the fraction 22.375/32 is shown as "0-223").
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionDigits() {
            return this._fractionDigits;
          }
          /**
           * Special fraction factors refer to the CME tick notation scheme (read more [here](https://www.cmegroup.com/confluence/display/EPICSANDBOX/Fractional+Pricing+-+Tick+and+Decimal+Conversions)).
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionFactorSpecial() {
            return this._fractionFactorSpecial;
          }
          /**
           * Same as {@link UnitCode#fractionDigits} for "special" fractions.
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionDigitsSpecial() {
            return this._fractionDigitsSpecial;
          }
          /**
           * The number of digits of the fraction's numerator to display, when formatting
           * in CME tick notation. For example, the notation "0-163" (in 1/8ths of 1/32nds) equates
           * to the fraction of 16.375/32. This notation is limited to three digits (163)
           * and omits the trailing two digits (75).
           *
           * @public
           * @param {Boolean=} special
           * @returns {Number|undefined}
           */
          getFractionFactor(special) {
            return special === true ? this._fractionFactorSpecial : this._fractionFactor;
          }
          /**
           * Returns the {@link UnitCode#fractionDigits} or {@link UnitCode#fractionDigitsSpecial} value.
           *
           * @public
           * @param {Boolean=} special
           * @returns {Number|undefined}
           */
          getFractionDigits(special) {
            return special === true ? this._fractionDigitsSpecial : this._fractionDigits;
          }
          /**
           * Determines the minimum price fluctuation. In other words, multiples
           * of this value determine the set of valid quote and trade prices
           * for an instrument.
           *
           * @public
           * @param {Number} tickIncrement - Taken from a {@link Profile} instance.
           * @returns {Number}
           */
          getMinimumTick(tickIncrement) {
            assert.argumentIsValid(tickIncrement, "tickIncrement", is.integer, "must be an integer");
            const one = new Decimal2(1);
            const ten = new Decimal2(10);
            let discretePrice;
            if (this.supportsFractions) {
              discretePrice = one.divide(this._fractionFactor);
            } else {
              discretePrice = one.divide(ten.raise(this._decimalDigits));
            }
            const minimumTick = discretePrice.multiply(tickIncrement);
            return minimumTick.toFloat();
          }
          /**
           * Returns the change in value of a position when the instrument's price moves
           * up by the minimum tick.
           *
           * @public
           * @param {Number} tickIncrement - Taken from a {@link Profile} instance.
           * @param {Number} pointValue - Taken from a {@link Profile} instance.
           * @returns {Number}
           */
          getMinimumTickValue(tickIncrement, pointValue) {
            assert.argumentIsValid(tickIncrement, "tickIncrement", is.integer, "must be an integer");
            assert.argumentIsValid(pointValue, "pointValue", is.number, "must be a number");
            const minimumTick = new Decimal2(this.getMinimumTick(tickIncrement));
            const minimumTickValue = minimumTick.multiply(pointValue);
            return minimumTickValue.toFloat();
          }
          /**
           * Rounds a value to the nearest valid tick.
           *
           * @param {Number|Decimal} value - The price to round.
           * @param {Number|Decimal} minimumTick - The minimum tick size (see {@link UnitCode#getMinimumTick})
           * @param {Boolean=} roundToZero - When true, the rounding will always go towards zero.
           * @returns {Number}
           */
          roundToNearestTick(value, minimumTick, roundToZero) {
            assert.argumentIsValid(value, "value", (x) => is.number(x) || x instanceof Decimal2, "must be a number primitive or a Decimal instance");
            assert.argumentIsValid(minimumTick, "minimumTick", (x) => is.number(x) || x instanceof Decimal2, "must be a number primitive or a Decimal instance");
            assert.argumentIsOptional(roundToZero, "roundToZero", Boolean);
            let valueToUse;
            if (value instanceof Decimal2) {
              valueToUse = value;
            } else {
              valueToUse = new Decimal2(value);
            }
            let ticks = valueToUse.divide(minimumTick);
            let remainder = valueToUse.mod(minimumTick);
            if (!remainder.getIsZero()) {
              ticks = ticks.round(0, is.boolean(roundToZero) && roundToZero ? Decimal2.ROUNDING_MODE.DOWN : Decimal2.ROUNDING_MODE.NORMAL);
            }
            return ticks.multiply(minimumTick).toFloat();
          }
          toString() {
            return `[UnitCode (code=${this.code})]`;
          }
          /**
           * Converts a unit code character into a {@link UnitCode} enumeration item.
           *
           * @public
           * @static
           * @param {String} code
           * @returns {UnitCode|null}
           */
          static parse(code) {
            return Enum2.fromCode(UnitCode3, code);
          }
          /**
           * Converts a numeric "base" code into a {@link UnitCode} item.
           *
           * @public
           * @static
           * @param {Number} code
           * @returns {UnitCode|null}
           */
          static fromBaseCode(code) {
            return Enum2.getItems(UnitCode3).find((x) => x.baseCode === code) || null;
          }
        }
        const TWO = new UnitCode3("2", -1, 3, true, 8, 1);
        const THREE = new UnitCode3("3", -2, 4, true, 16, 2);
        const FOUR = new UnitCode3("4", -3, 5, true, 32, 2);
        const FIVE = new UnitCode3("5", -4, 6, true, 64, 2, 320, 3);
        const SIX = new UnitCode3("6", -5, 7, true, 128, 3, 320, 3);
        const SEVEN = new UnitCode3("7", -6, 8, true, 256, 3, 320, 3);
        const EIGHT = new UnitCode3("8", 0, 0, false);
        const NINE = new UnitCode3("9", 1, 1, false);
        const A = new UnitCode3("A", 2, 2, false);
        const B = new UnitCode3("B", 3, 3, false);
        const C = new UnitCode3("C", 4, 4, false);
        const D = new UnitCode3("D", 5, 5, false);
        const E = new UnitCode3("E", 6, 6, false);
        const F = new UnitCode3("F", 7, 7, false);
        return UnitCode3;
      })();
    }
  });

  // ../../node_modules/@barchart/common-js/lang/is.js
  function number(candidate) {
    return typeof candidate === "number" && !isNaN(candidate);
  }
  function integer(candidate) {
    return typeof candidate === "number" && !isNaN(candidate) && (candidate | 0) === candidate;
  }
  function large(candidate) {
    return typeof candidate === "number" && !isNaN(candidate) && isFinite(candidate) && Math.floor(candidate) === candidate;
  }
  function positive(candidate) {
    return number(candidate) && candidate > 0;
  }
  function string(candidate) {
    return typeof candidate === "string";
  }
  function date(candidate) {
    return candidate instanceof Date;
  }
  function regexp(candidate) {
    return candidate instanceof RegExp;
  }
  function fn(candidate) {
    return typeof candidate === "function";
  }
  function array(candidate) {
    return Array.isArray(candidate);
  }
  function boolean(candidate) {
    return typeof candidate === "boolean";
  }
  function object(candidate) {
    return typeof candidate === "object" && candidate !== null;
  }
  function nil(candidate) {
    return candidate === null;
  }
  function undef(candidate) {
    return candidate === void 0;
  }
  function extension(parent, child) {
    return fn(parent) && fn(child) && child.prototype instanceof parent;
  }

  // ../../node_modules/@barchart/common-js/lang/assert.js
  var nativeTypes = [String, Number, Function, Boolean, Date, Array, Object, RegExp];
  function checkArgumentType(variable, variableName, type, typeDescription, index) {
    if (type === String) {
      if (!string(variable)) {
        throwInvalidTypeError(variableName, "string", index);
      }
    } else if (type === Number) {
      if (!number(variable)) {
        throwInvalidTypeError(variableName, "number", index);
      }
    } else if (type === Function) {
      if (!fn(variable)) {
        throwInvalidTypeError(variableName, "function", index);
      }
    } else if (type === Boolean) {
      if (!boolean(variable)) {
        throwInvalidTypeError(variableName, "boolean", index);
      }
    } else if (type === Date) {
      if (!date(variable)) {
        throwInvalidTypeError(variableName, "date", index);
      }
    } else if (type === RegExp) {
      if (!regexp(variable)) {
        throwInvalidTypeError(variableName, "RegExp", index);
      }
    } else if (type === Array) {
      if (!array(variable)) {
        throwInvalidTypeError(variableName, "array", index);
      }
    } else if (!(variable instanceof (type || Object))) {
      throwInvalidTypeError(variableName, typeDescription, index);
    }
  }
  function throwInvalidTypeError(variableName, typeDescription, index) {
    let message;
    if (typeof index === "number") {
      message = `The argument [ ${variableName || "unspecified"} ], at index [ ${index.toString()} ] must be a [ ${typeDescription || "unknown"} ]`;
    } else {
      message = `The argument [ ${variableName || "unspecified"} ] must be a [ ${typeDescription || "Object"} ]`;
    }
    throw new Error(message);
  }
  function throwCustomValidationError(variableName, predicateDescription) {
    throw new Error(`The argument [ ${variableName || "unspecified"} ] failed a validation check [ ${predicateDescription || "No description available"} ]`);
  }
  function argumentIsRequired(variable, variableName, type, typeDescription) {
    checkArgumentType(variable, variableName, type, typeDescription);
  }
  function argumentIsOptional(variable, variableName, type, typeDescription, predicate, predicateDescription) {
    if (variable === null || variable === void 0) {
      return;
    }
    checkArgumentType(variable, variableName, type, typeDescription);
    if (fn(predicate) && !predicate(variable)) {
      throwCustomValidationError(variableName, predicateDescription);
    }
  }
  function argumentIsArray(variable, variableName, itemConstraint, itemConstraintDescription) {
    argumentIsRequired(variable, variableName, Array);
    if (itemConstraint) {
      let itemValidator;
      if (nativeTypes.includes(itemConstraint)) {
        itemValidator = (value, index) => checkArgumentType(value, variableName, itemConstraint, itemConstraintDescription, index);
      } else {
        itemValidator = (value, index) => {
          if (itemConstraint.prototype !== void 0 && value instanceof itemConstraint) {
            return;
          }
          itemConstraint(value, `${variableName}[${index}]`);
        };
      }
      variable.forEach((v, i) => {
        itemValidator(v, i);
      });
    }
  }
  function argumentIsValid(variable, variableName, predicate, predicateDescription) {
    if (!predicate(variable)) {
      throwCustomValidationError(variableName, predicateDescription);
    }
  }

  // ../../node_modules/@barchart/common-js/lang/Enum.js
  var types = /* @__PURE__ */ new Map();
  var Enum = class _Enum {
    #code;
    #description;
    #mapping;
    /**
     * @param {string} code - The unique code of the enumeration item.
     * @param {string} description - A description of the enumeration item.
     * @param {number=} mapping - An alternate key value (used when external systems identify enumeration items using integer values).
     */
    constructor(code, description, mapping) {
      argumentIsRequired(code, "code", String);
      argumentIsRequired(description, "description", String);
      argumentIsOptional(mapping, "mapping", Number);
      if (number(mapping)) {
        argumentIsValid(mapping, "mapping", integer, "must be an integer");
      }
      this.#code = code;
      this.#description = description;
      if (number(mapping)) {
        this.#mapping = mapping;
      } else {
        this.#mapping = null;
      }
      const c = this.constructor;
      if (!types.has(c)) {
        types.set(c, []);
      }
      const valid = _Enum.fromCode(c, this.#code) === null && (this.#mapping === null || _Enum.fromMapping(c, this.#mapping) === null);
      if (valid) {
        types.get(c).push(this);
      }
    }
    /**
     * The unique code.
     *
     * @public
     * @returns {string}
     */
    get code() {
      return this.#code;
    }
    /**
     * The description.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return this.#description;
    }
    /**
     * An alternate key value (used when external systems identify enumeration items
     * using numeric values). This value will not be present for all enumerations.
     *
     * @public
     * @returns {number|null}
     */
    get mapping() {
      return this.#mapping;
    }
    /**
     * Returns true if the provided {@link Enum} argument is equal
     * to the instance.
     *
     * @public
     * @param {Enum} other
     * @returns {boolean}
     */
    equals(other3) {
      return other3 === this || other3 instanceof _Enum && other3.constructor === this.constructor && other3.code === this.code;
    }
    /**
     * Returns the JSON representation.
     *
     * @public
     * @returns {string}
     */
    toJSON() {
      return this.code;
    }
    /**
     * Looks up an enumeration item; given the enumeration type and the enumeration
     * item's value. If no matching item can be found, a null value is returned.
     *
     * @public
     * @static
     * @param {Function} type - The enumeration type.
     * @param {string} code - The enumeration item's code.
     * @returns {Enum|null}
     */
    static fromCode(type, code) {
      return _Enum.getItems(type).find((x) => x.code === code) || null;
    }
    /**
     * Looks up an enumeration item; given the enumeration type and the enumeration
     * item's value. If no matching item can be found, a null value is returned.
     *
     * @public
     * @static
     * @param {Function} type - The enumeration type.
     * @param {number} mapping - The enumeration item's mapping value.
     * @returns {Enum|null}
     */
    static fromMapping(type, mapping) {
      if (mapping === null) {
        return null;
      }
      return _Enum.getItems(type).find((x) => x.mapping === mapping) || null;
    }
    /**
     * Returns the enumeration's items (given an enumeration type).
     *
     * @public
     * @static
     * @param {Function} type - The enumeration to list.
     * @returns {Array}
     */
    static getItems(type) {
      return types.get(type) || [];
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Enum]";
    }
  };

  // ../../node_modules/@barchart/common-js/lang/Currency.js
  var Currency = class _Currency extends Enum {
    #precision;
    #alternateDescription;
    /**
        * @param {string} code - Currency code (e.g. "USD")
        * @param {string} description - The description (e.g. "US Dollar")
        * @param {number} precision - The number of decimal places possible for by a real world transaction.
        * @param {string=} alternateDescription
        */
    constructor(code, description, precision, alternateDescription) {
      super(code, description);
      argumentIsRequired(precision, "precision", Number);
      argumentIsValid(precision, "precision", integer, "is an integer");
      argumentIsOptional(alternateDescription, "alternateDescription", String);
      this.#precision = precision;
      this.#alternateDescription = alternateDescription || description;
    }
    /**
     * The maximum number of decimal places supported by a real world transaction.
     *
     * @public
     * @returns {number}
     */
    get precision() {
      return this.#precision;
    }
    /**
     * An alternate human-readable description.
     *
     * @public
     * @returns {string}
     */
    get alternateDescription() {
      return this.#alternateDescription;
    }
    /**
     * Given a code, returns the enumeration item.
     *
     * @public
     * @static
     * @param {string} code
     * @returns {Currency|null}
     */
    static parse(code) {
      const value = Enum.fromCode(_Currency, code);
      return value instanceof _Currency ? value : null;
    }
    /**
     * The Argentine Peso.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get ARS() {
      return ars;
    }
    /**
     * The Australian Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get AUD() {
      return aud;
    }
    /**
     * The Bermudian Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get BMD() {
      return bmd;
    }
    /**
     * The Brazilian Real.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get BRL() {
      return brl;
    }
    /**
     * The Bahamian Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get BSD() {
      return bsd;
    }
    /**
     * The Canadian Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get CAD() {
      return cad;
    }
    /**
     * The Swiss Franc.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get CHF() {
      return chf;
    }
    /**
     * The Chinese Yuan.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get CNY() {
      return cny;
    }
    /**
     * The Czech Koruna.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get CZK() {
      return czk;
    }
    /**
     * The Danish Krone.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get DKK() {
      return dkk;
    }
    /**
     * The Euro.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get EUR() {
      return eur;
    }
    /**
     * The Fijian Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get FJD() {
      return fjd;
    }
    /**
     * The British Pound.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get GBP() {
      return gbp;
    }
    /**
     * The British Penny.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get GBX() {
      return gbx;
    }
    /**
     * The Ghanaian Cedi.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get GHS() {
      return ghs;
    }
    /**
     * The Hong Kong Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get HKD() {
      return hkd;
    }
    /**
     * The Hungarian Forint.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get HUF() {
      return huf;
    }
    /**
     * The Indonesian Rupiah.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get IDR() {
      return idr;
    }
    /**
     * The Israeli New Shekel.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get ILS() {
      return ils;
    }
    /**
     * The Jordanian Dinar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get JOD() {
      return jod;
    }
    /**
     * The Japanese Yen.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get JPY() {
      return jpy;
    }
    /**
     * The South Korean Won.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get KRW() {
      return krw;
    }
    /**
     * The Lebanese Pound.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get LBP() {
      return lbp;
    }
    /**
     * The Mexican Peso.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get MXN() {
      return mxn;
    }
    /**
     * The Malaysian Ringgit.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get MYR() {
      return myr;
    }
    /**
     * The Namibian Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get NAD() {
      return nad;
    }
    /**
     * The Nigerian Naira.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get NGN() {
      return ngn;
    }
    /**
     * The Norwegian Krone.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get NOK() {
      return nok;
    }
    /**
     * The New Zealand Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get NZD() {
      return nzd;
    }
    /**
     * The Peruvian Sol.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get PEN() {
      return pen;
    }
    /**
     * The Papua New Guinean Kina.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get PGK() {
      return pgk;
    }
    /**
     * The Philippine peso.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get PHP() {
      return php;
    }
    /**
     * The Polish Zloty.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get PLN() {
      return pln;
    }
    /**
     * The Russian Ruble.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get RUB() {
      return rub;
    }
    /**
     * The Russian Ruble (Old).
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get RUR() {
      return rur;
    }
    /**
     * The Swedish Krona.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get SEK() {
      return sek;
    }
    /**
     * The Singapore Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get SGD() {
      return sgd;
    }
    /**
     * The Thai Baht.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get THB() {
      return thb;
    }
    /**
     * The Turkish Lira.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get TRY() {
      return trx;
    }
    /**
     * The New Taiwan Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get TWD() {
      return twd;
    }
    /**
     * The US Dollar.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get USD() {
      return usd;
    }
    /**
     * The Uruguay Peso.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get UYI() {
      return uyi;
    }
    /**
     * The South African Rand.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get ZAR() {
      return zar;
    }
    /**
     * The Zambian Kwacha.
     *
     * @public
     * @static
     * @returns {Currency}
     */
    static get ZMW() {
      return zmw;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Currency (code=${this.code})]`;
    }
  };
  var ars = new Currency("ARS", "Argentine Peso", 2, "ARS");
  var aud = new Currency("AUD", "Australian Dollar", 2, "AUD$");
  var bmd = new Currency("BMD", "Bermudian Dollar", 2, "BMD");
  var brl = new Currency("BRL", "Brazilian Real", 2, "BRL");
  var bsd = new Currency("BSD", "Bahamian Dollar", 2, "BSD");
  var cad = new Currency("CAD", "Canadian Dollar", 2, "CAD$");
  var chf = new Currency("CHF", "Swiss Franc", 2, "CHF");
  var cny = new Currency("CNY", "Chinese Yuan", 2, "CNY");
  var czk = new Currency("CZK", "Czech Koruna", 2, "CZK");
  var dkk = new Currency("DKK", "Danish Krone", 2, "DKK");
  var eur = new Currency("EUR", "Euro", 2, "EUR");
  var fjd = new Currency("FJD", "Fijian Dollar", 2, "FJD");
  var gbp = new Currency("GBP", "British Pound", 2, "GBP");
  var gbx = new Currency("GBX", "British Penny", 2, "GBX");
  var ghs = new Currency("GHS", "Ghanaian Cedi", 2, "GHS");
  var hkd = new Currency("HKD", "Hong Kong Dollar", 2, "HK$");
  var huf = new Currency("HUF", "Hungarian Forint", 2, "HUF");
  var idr = new Currency("IDR", "Indonesian Rupiah", 2, "IDR");
  var ils = new Currency("ILS", "Israeli New Shekel", 2, "ILS");
  var jod = new Currency("JOD", "Jordanian Dinar", 2, "JOD");
  var jpy = new Currency("JPY", "Japanese Yen", 2, "JPY");
  var krw = new Currency("KRW", "South Korean Won", 2, "KRW");
  var lbp = new Currency("LBP", "Lebanese Pound", 2, "LBP");
  var mxn = new Currency("MXN", "Mexican Peso", 2, "MXN");
  var myr = new Currency("MYR", "Malaysian Ringgit", 2, "MYR");
  var nad = new Currency("NAD", "Namibian Dollar", 2, "NAD");
  var ngn = new Currency("NGN", "Nigerian Naira", 2, "NGN");
  var nok = new Currency("NOK", "Norwegian Krone", 2, "Nkr");
  var nzd = new Currency("NZD", "New Zealand Dollar", 2, "NZD");
  var pen = new Currency("PEN", "Peruvian Sol", 2, "PEN");
  var pgk = new Currency("PGK", "Papua New Guinean Kina", 2, "PGK");
  var php = new Currency("PHP", "Philippine peso", 2, "PHP");
  var pln = new Currency("PLN", "Polish Zloty", 2, "PLN");
  var rub = new Currency("RUB", "Russian Ruble", 2, "RUB");
  var rur = new Currency("RUR", "Russian Ruble (Old)", 2, "RUR");
  var sek = new Currency("SEK", "Swedish Krona", 2, "SEK");
  var sgd = new Currency("SGD", "Singapore Dollar", 2, "SGD");
  var thb = new Currency("THB", "Thai Baht", 2, "THB");
  var trx = new Currency("TRY", "Turkish Lira", 2, "TRY");
  var twd = new Currency("TWD", "New Taiwan Dollar", 2, "TWD");
  var usd = new Currency("USD", "US Dollar", 2, "US$");
  var uyi = new Currency("UYI", "Uruguay Peso", 2, "UYI");
  var zar = new Currency("ZAR", "South African Rand", 2, "ZAR");
  var zmw = new Currency("ZMW", "Zambian Kwacha", 2, "ZMW");

  // ../../node_modules/@barchart/common-js/collections/sorting/comparators.js
  function compareNumbers(a, b) {
    argumentIsRequired(a, "a", Number);
    argumentIsRequired(b, "b", Number);
    return a - b;
  }
  function compareStrings(a, b) {
    argumentIsRequired(a, "a", String);
    argumentIsRequired(b, "b", String);
    return a.localeCompare(b);
  }
  function empty(a, b) {
    return 0;
  }

  // ../../node_modules/@barchart/common-js/collections/sorting/ComparatorBuilder.js
  var ComparatorBuilder = class _ComparatorBuilder {
    #comparator;
    #invert;
    #previous;
    /**
     * @param {Function} comparator - The initial comparator.
     * @param {boolean=} invert - Indicates if the comparator should sort in descending order.
     * @param {ComparatorBuilder=} previous - The previous comparator builder in the chain.
     */
    constructor(comparator2, invert, previous) {
      argumentIsRequired(comparator2, "comparator", Function);
      argumentIsOptional(invert, "invert", Boolean);
      this.#comparator = comparator2;
      this.#invert = invert || false;
      this.#previous = previous || null;
    }
    /**
     * Adds a new comparator to the list of comparators to use.
     *
     * @public
     * @param {Function} comparator - The next comparator function.
     * @param {boolean=} invert - Indicates if the comparator should sort in descending order.
     * @returns {ComparatorBuilder}
     */
    thenBy(comparator2, invert) {
      argumentIsRequired(comparator2, "comparator", Function);
      argumentIsOptional(invert, "invert", Boolean);
      return new _ComparatorBuilder(comparator2, invert, this);
    }
    /**
     * Flips the order of the comparator (e.g. ascending to descending).
     *
     * @public
     * @returns {ComparatorBuilder}
     */
    invert() {
      let previous;
      if (this.#previous) {
        previous = this.#previous.invert();
      } else {
        previous = null;
      }
      return new _ComparatorBuilder(this.#comparator, !this.#invert, previous);
    }
    /**
     * Returns the comparator function.
     *
     * @public
     * @returns {Function}
     */
    toComparator() {
      let previousComparator;
      if (this.#previous) {
        previousComparator = this.#previous.toComparator();
      } else {
        previousComparator = empty;
      }
      return (a, b) => {
        let result = previousComparator(a, b);
        if (result === 0) {
          let sortA;
          let sortB;
          if (this.#invert) {
            sortA = b;
            sortB = a;
          } else {
            sortA = a;
            sortB = b;
          }
          result = this.#comparator(sortA, sortB);
        }
        return result;
      };
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ComparatorBuilder]";
    }
    /**
     * Creates a {@link ComparatorBuilder}, given an initial comparator function.
     *
     * @public
     * @static
     * @param {Function} comparator - The initial comparator.
     * @param {boolean=} invert - Indicates if the comparator should sort in descending order.
     * @returns {ComparatorBuilder}
     */
    static startWith(comparator2, invert) {
      return new _ComparatorBuilder(comparator2, invert);
    }
  };

  // ../../node_modules/@barchart/common-js/lang/DayFormatType.js
  var DayFormatType = class extends Enum {
    #regex;
    #yearIndex;
    #monthIndex;
    #dayIndex;
    #yearShift;
    /**
        * @param {string} description
        * @param {RegExp} regex
        * @param {number} yearIndex
        * @param {number} monthIndex
        * @param {number} dayIndex
        * @param {number} yearShift
        */
    constructor(description, regex2, yearIndex, monthIndex, dayIndex, yearShift) {
      super(description, description);
      this.#regex = regex2;
      this.#yearIndex = yearIndex;
      this.#monthIndex = monthIndex;
      this.#dayIndex = dayIndex;
      this.#yearShift = yearShift;
    }
    /**
     * A regular expression for parsing the day type.
     *
     * @public
     * @returns {RegExp}
     */
    get regex() {
      return this.#regex;
    }
    /**
     * The index used to read the year from a regular expression match.
     *
     * @public
     * @returns {number}
     */
    get yearIndex() {
      return this.#yearIndex;
    }
    /**
     * The index used to read the month from a regular expression match.
     *
     * @public
     * @returns {number}
     */
    get monthIndex() {
      return this.#monthIndex;
    }
    /**
     * The index used to read the day from a regular expression match.
     *
     * @public
     * @returns {number}
     */
    get dayIndex() {
      return this.#dayIndex;
    }
    /**
     * The amount to add to the year (extracted from a formatted string) to get the
     * full year (e.g. for "11-31-25" of an MM-DD-YY string, the value will be 2000).
     *
     * @public
     * @returns {number}
     */
    get yearShift() {
      return this.#yearShift;
    }
    /**
     * Specifies date formatting as four-digit year, then month, then day (e.g. 2025-11-31).
     *
     * @public
     * @static
     * @returns {DayFormatType}
     */
    static get YYYY_MM_DD() {
      return yyyymmdd;
    }
    /**
     * Specifies date formatting as month, then day, then four-digit year (e.g. 11-31-2025).
     *
     * @public
     * @static
     * @returns {DayFormatType}
     */
    static get MM_DD_YYYY() {
      return mmddyyyy;
    }
    /**
     * Specifies date formatting as month, then day, then two-digit year (e.g. 11-31-25).
     *
     * @public
     * @static
     * @returns {DayFormatType}
     */
    static get MM_DD_YY() {
      return mmddyy;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[DayFormatType (description=${this.description})]`;
    }
  };
  function getMillenniumShift() {
    const today = /* @__PURE__ */ new Date();
    return Math.floor(today.getFullYear() / 100) * 100;
  }
  var yyyymmdd = new DayFormatType("YYYY_MM_DD", /^([0-9]{4})[-/.]?([0-9]{1,2})[-/.]?([0-9]{1,2})$/, 1, 2, 3, 0);
  var mmddyyyy = new DayFormatType("MM_DD_YYYY", /^([0-9]{1,2})[-/.]?([0-9]{1,2})[-/.]?([0-9]{4})$/, 3, 1, 2, 0);
  var mmddyy = new DayFormatType("MM_DD_YY", /^([0-9]{1,2})[-/.]?([0-9]{1,2})[-/.]?([0-9]{2})$/, 3, 1, 2, getMillenniumShift());

  // ../../node_modules/@barchart/common-js/lang/Day.js
  var Day = class _Day {
    #year;
    #month;
    #day;
    /**
     * @param {number} year
     * @param {number} month
     * @param {number} day
     */
    constructor(year, month, day) {
      if (!_Day.validate(year, month, day)) {
        throw new Error(`Unable to instantiate [ Day ], input is invalid [ ${year} ], [ ${month} ], [ ${day} ]`);
      }
      this.#year = year;
      this.#month = month;
      this.#day = day;
    }
    /**
     * Calculates a new {@link Day} in the future (or past).
     *
     * @public
     * @param {number} days - The number of days to add (negative numbers can be used for subtraction).
     * @param {boolean=} inverse - If true, the sign of the "days" value will be flipped.
     * @returns {Day}
     */
    addDays(days, inverse) {
      argumentIsRequired(days, "days", Number);
      argumentIsOptional(inverse, "inverse", Boolean);
      argumentIsValid(days, "days", large, "is an integer");
      let totalDaysToShift;
      if (boolean(inverse) && inverse) {
        totalDaysToShift = days * -1;
      } else {
        totalDaysToShift = days;
      }
      const positive2 = positive(totalDaysToShift);
      let shiftedDay = this.#day;
      let shiftedMonth = this.#month;
      let shiftedYear = this.#year;
      while (totalDaysToShift !== 0) {
        let monthDaysAvailable;
        let monthDaysToShift;
        if (positive2) {
          monthDaysAvailable = _Day.getDaysInMonth(shiftedYear, shiftedMonth) - shiftedDay;
          monthDaysToShift = Math.min(totalDaysToShift, monthDaysAvailable);
        } else {
          monthDaysAvailable = 1 - shiftedDay;
          monthDaysToShift = Math.max(totalDaysToShift, monthDaysAvailable);
        }
        totalDaysToShift = totalDaysToShift - monthDaysToShift;
        if (totalDaysToShift === 0) {
          shiftedDay = shiftedDay + monthDaysToShift;
        } else if (positive2) {
          shiftedMonth++;
          if (shiftedMonth > 12) {
            shiftedYear++;
            shiftedMonth = 1;
          }
          shiftedDay = 0;
        } else {
          shiftedMonth--;
          if (shiftedMonth < 1) {
            shiftedYear--;
            shiftedMonth = 12;
          }
          shiftedDay = _Day.getDaysInMonth(shiftedYear, shiftedMonth) + 1;
        }
      }
      return new _Day(shiftedYear, shiftedMonth, shiftedDay);
    }
    /**
     * Calculates a new {@link Day} in the past (or future).
     *
     * @public
     * @param {number} days - The number of days to subtract (negative numbers can be used for addition).
     * @returns {Day}
     */
    subtractDays(days) {
      return this.addDays(days, true);
    }
    /**
     * Calculates a new {@link Day} in the future (or past). If the new date is at the end of
     * the month and the new month has fewer days than the current month, days will be subtracted
     * as necessary (e.g. adding one month to March 31 will return April 30).
     *
     * @public
     * @param {number} months - The number of months to add (negative numbers can be used for subtraction).
     * @param {boolean=} inverse - If true, the sign of the "days" value will be flipped.
     * @returns {Day}
     */
    addMonths(months, inverse) {
      argumentIsRequired(months, "months", Number);
      argumentIsOptional(inverse, "inverse", Boolean);
      argumentIsValid(months, "months", large, "is an integer");
      let totalMonthsToShift;
      if (boolean(inverse) && inverse) {
        totalMonthsToShift = months * -1;
      } else {
        totalMonthsToShift = months;
      }
      const monthsToShift = totalMonthsToShift % 12;
      const yearsToShift = (totalMonthsToShift - monthsToShift) / 12;
      let shiftedYear = this.year + yearsToShift;
      let shiftedMonth = this.month + monthsToShift;
      let shiftedDay = this.day;
      if (shiftedMonth > 12) {
        shiftedYear = shiftedYear + 1;
        shiftedMonth = shiftedMonth - 12;
      }
      if (shiftedMonth < 1) {
        shiftedYear = shiftedYear - 1;
        shiftedMonth = shiftedMonth + 12;
      }
      while (!_Day.validate(shiftedYear, shiftedMonth, shiftedDay)) {
        shiftedDay = shiftedDay - 1;
      }
      return new _Day(shiftedYear, shiftedMonth, shiftedDay);
    }
    /**
     * Calculates a new {@link Day} in the past (or future).
     *
     * @public
     * @param {number} months - The number of months to subtract (negative numbers can be used for addition).
     * @returns {Day}
     */
    subtractMonths(months) {
      return this.addMonths(months, true);
    }
    /**
     * Calculates a new {@link Day} in the future (or past). If the new date is at the end of
     * the month and the new month has fewer days than the current month, days will be subtracted
     * as necessary (e.g. adding one year to February 29 will return February 28).
     *
     * @public
     * @param {number} years - The number of years to add (negative numbers can be used for subtraction).
     * @param {boolean=} inverse - If true, the sign of the "days" value will be flipped.
     * @returns {Day}
     */
    addYears(years, inverse) {
      argumentIsRequired(years, "years", Number);
      argumentIsOptional(inverse, "inverse", Boolean);
      argumentIsValid(years, "years", large, "is an integer");
      let yearsToShift;
      if (boolean(inverse) && inverse) {
        yearsToShift = years * -1;
      } else {
        yearsToShift = years;
      }
      let shiftedYear = this.year + yearsToShift;
      let shiftedMonth = this.month;
      let shiftedDay = this.day;
      while (!_Day.validate(shiftedYear, shiftedMonth, shiftedDay)) {
        shiftedDay = shiftedDay - 1;
      }
      return new _Day(shiftedYear, shiftedMonth, shiftedDay);
    }
    /**
     * Calculates a new {@link Day} in the past (or future).
     *
     * @public
     * @param {number} years - The number of years to subtract (negative numbers can be used for addition).
     * @returns {Day}
     */
    subtractYears(years) {
      return this.addYears(years, true);
    }
    /**
     * Returns a new {@link Day} instance for the start of the month referenced by the current instance.
     *
     * @public
     * @returns {Day}
     */
    getStartOfMonth() {
      return new _Day(this.year, this.month, 1);
    }
    /**
     * Returns a new instance for the {@link Day} end of the month referenced by the current instance.
     *
     * @public
     * @returns {Day}
     */
    getEndOfMonth() {
      return new _Day(this.year, this.month, _Day.getDaysInMonth(this.year, this.month));
    }
    /**
     * Indicates if the current {@link Day} instance occurs before another day.
     *
     * @public
     * @param {Day} other
     * @returns {boolean}
     */
    getIsBefore(other3) {
      return _Day.compareDays(this, other3) < 0;
    }
    /**
     * Indicates if the current {@link Day} instance occurs after another day.
     *
     * @public
     * @param {Day} other
     * @returns {boolean}
     */
    getIsAfter(other3) {
      return _Day.compareDays(this, other3) > 0;
    }
    /**
     * Indicates the current day falls between two other days, inclusive
     * of the range boundaries.
     *
     * @public
     * @param {Day=} first
     * @param {Day=} last
     * @returns {boolean}
     */
    getIsContained(first2, last3) {
      argumentIsOptional(first2, "first", _Day, "Day");
      argumentIsOptional(last3, "last", _Day, "Day");
      let notAfter;
      let notBefore;
      if (first2 && last3 && first2.getIsAfter(last3)) {
        notBefore = false;
        notAfter = false;
      } else {
        notAfter = !(last3 instanceof _Day) || !this.getIsAfter(last3);
        notBefore = !(first2 instanceof _Day) || !this.getIsBefore(first2);
      }
      return notAfter && notBefore;
    }
    /**
     * Indicates if another {@link Day} refers to the same moment.
     *
     * @public
     * @param {Day} other
     * @returns {boolean}
     */
    getIsEqual(other3) {
      return _Day.compareDays(this, other3) === 0;
    }
    /**
     * Calculates and returns name of the day of the week (e.g. Monday, Tuesday, Wednesday, etc.).
     *
     * @public
     * @returns {string}
     */
    getName() {
      const count = _Day.countDaysBetween(REFERENCE_MONDAY, this);
      let index = count % NAMES_OF_DAYS.length;
      if (index < 0) {
        index = index + NAMES_OF_DAYS.length;
      }
      return NAMES_OF_DAYS[index];
    }
    /**
     * The year.
     *
     * @public
     * @returns {number}
     */
    get year() {
      return this.#year;
    }
    /**
     * The month of the year (January is one, December is twelve).
     *
     * @public
     * @returns {number}
     */
    get month() {
      return this.#month;
    }
    /**
     * The day of the month.
     *
     * @public
     * @returns {number}
     */
    get day() {
      return this.#day;
    }
    /**
     * Outputs the date as the formatted string: {year}-{month}-{day}.
     *
     * @public
     * @returns {string}
     */
    format() {
      return `${leftPad(this.#year, 4, "0")}-${leftPad(this.#month, 2, "0")}-${leftPad(this.#day, 2, "0")}`;
    }
    /**
     * Returns the JSON representation.
     *
     * @public
     * @returns {string}
     */
    toJSON() {
      return this.format();
    }
    /**
     * Clones a {@link Day} instance.
     *
     * @public
     * @static
     * @param {Day} value
     * @returns {Day}
     */
    static clone(value) {
      argumentIsRequired(value, "value", _Day, "Day");
      return new _Day(value.year, value.month, value.day);
    }
    /**
     * Converts a string (which matches the output of {@link Day#format}) into
     * a {@link Day} instance.
     *
     * @public
     * @static
     * @param {string} value
     * @param {DayFormatType=} type
     * @returns {Day}
     */
    static parse(value, type) {
      argumentIsRequired(value, "value", String);
      let t;
      if (type instanceof DayFormatType) {
        t = type;
      } else {
        t = DayFormatType.YYYY_MM_DD;
      }
      const match = value.match(t.regex);
      if (match === null) {
        throw new Error(`Unable to parse value as Day [ ${value} ]`);
      }
      return new _Day(parseInt(match[t.yearIndex]) + t.yearShift, parseInt(match[t.monthIndex]), parseInt(match[t.dayIndex]));
    }
    /**
     * Creates a {@link Day} from the year, month, and day properties (in local time)
     * of the {@link Date} argument.
     *
     * @public
     * @static
     * @param {Date} date
     * @returns {Day}
     */
    static fromDate(date2) {
      argumentIsRequired(date2, "date", Date);
      return new _Day(date2.getFullYear(), date2.getMonth() + 1, date2.getDate());
    }
    /**
     * Creates a {@link Day} from the year, month, and day properties (in UTC)
     * of the {@link Date} argument.
     *
     * @public
     * @static
     * @param {Date} date
     * @returns {Day}
     */
    static fromDateUtc(date2) {
      argumentIsRequired(date2, "date", Date);
      return new _Day(date2.getUTCFullYear(), date2.getUTCMonth() + 1, date2.getUTCDate());
    }
    /**
     * Returns a {@link Day} instance using today's local date.
     *
     * @public
     * @static
     * @returns {Day}
     */
    static getToday() {
      return _Day.fromDate(/* @__PURE__ */ new Date());
    }
    /**
     * Returns true if the year, month, and day combination is valid; otherwise false.
     *
     * @public
     * @static
     * @param {number} year
     * @param {number} month
     * @param {number} day
     * @returns {boolean}
     */
    static validate(year, month, day) {
      return integer(year) && integer(month) && integer(day) && !(month < 1) && !(month > 12) && !(day < 1) && !(day > _Day.getDaysInMonth(year, month));
    }
    /**
     * Returns the number of days in a given month.
     *
     * @public
     * @static
     * @param {number} year - The year number (e.g. 2017)
     * @param {number} month - The month number (e.g. 2 is February)
     * @returns {number}
     */
    static getDaysInMonth(year, month) {
      switch (month) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12: {
          return 31;
        }
        case 4:
        case 6:
        case 9:
        case 11: {
          return 30;
        }
        case 2: {
          if (year % 4 === 0 && year % 100 !== 0 || year % 400 === 0) {
            return 29;
          } else {
            return 28;
          }
        }
      }
    }
    /**
     * A comparator function for {@link Day} instances.
     *
     * @public
     * @static
     * @param {Day} a
     * @param {Day} b
     * @returns {number}
     */
    static compareDays(a, b) {
      argumentIsRequired(a, "a", _Day, "Day");
      argumentIsRequired(b, "b", _Day, "Day");
      return comparator(a, b);
    }
    /**
     * Calculates the number of days between two {@link Day} instances (may return
     * a negative value).
     *
     * @public
     * @static
     * @param {Day} a
     * @param {Day} b
     * @returns {number}
     */
    static countDaysBetween(a, b) {
      argumentIsRequired(a, "a", _Day, "Day");
      argumentIsRequired(b, "b", _Day, "Day");
      if (a.getIsEqual(b)) {
        return 0;
      }
      let start;
      let end;
      let reversed = b.getIsBefore(a);
      if (reversed) {
        start = b;
        end = a;
      } else {
        start = a;
        end = b;
      }
      let currentMonth = start.month;
      let currentYear = start.year;
      let counter2 = 0 - start.day;
      while (!(currentMonth === end.month && currentYear === end.year)) {
        counter2 = counter2 + _Day.getDaysInMonth(currentYear, currentMonth);
        if (currentMonth === 12) {
          currentMonth = 1;
          currentYear = currentYear + 1;
        } else {
          currentMonth = currentMonth + 1;
        }
      }
      counter2 = counter2 + end.day;
      if (reversed) {
        counter2 = counter2 * -1;
      }
      return counter2;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Day]";
    }
  };
  function leftPad(value, digits, character) {
    let string2 = value.toString();
    let padding = digits - string2.length;
    return `${character.repeat(padding)}${string2}`;
  }
  var comparator = ComparatorBuilder.startWith((a, b) => compareNumbers(a.year, b.year)).thenBy((a, b) => compareNumbers(a.month, b.month)).thenBy((a, b) => compareNumbers(a.day, b.day)).toComparator();
  var NAMES_OF_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  var REFERENCE_MONDAY = new Day(2024, 1, 1);

  // ../../node_modules/big.js/big.mjs
  var DP = 20;
  var RM = 1;
  var MAX_DP = 1e6;
  var MAX_POWER = 1e6;
  var NE = -7;
  var PE = 21;
  var STRICT = false;
  var NAME = "[big.js] ";
  var INVALID = NAME + "Invalid ";
  var INVALID_DP = INVALID + "decimal places";
  var INVALID_RM = INVALID + "rounding mode";
  var DIV_BY_ZERO = NAME + "Division by zero";
  var P = {};
  var UNDEFINED = void 0;
  var NUMERIC = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
  function _Big_() {
    function Big2(n) {
      var x = this;
      if (!(x instanceof Big2)) {
        return n === UNDEFINED && arguments.length === 0 ? _Big_() : new Big2(n);
      }
      if (n instanceof Big2) {
        x.s = n.s;
        x.e = n.e;
        x.c = n.c.slice();
      } else {
        if (typeof n !== "string") {
          if (Big2.strict === true && typeof n !== "bigint") {
            throw TypeError(INVALID + "value");
          }
          n = n === 0 && 1 / n < 0 ? "-0" : String(n);
        }
        parse(x, n);
      }
      x.constructor = Big2;
    }
    Big2.prototype = P;
    Big2.DP = DP;
    Big2.RM = RM;
    Big2.NE = NE;
    Big2.PE = PE;
    Big2.strict = STRICT;
    Big2.roundDown = 0;
    Big2.roundHalfUp = 1;
    Big2.roundHalfEven = 2;
    Big2.roundUp = 3;
    return Big2;
  }
  function parse(x, n) {
    var e, i, nl;
    if (!NUMERIC.test(n)) {
      throw Error(INVALID + "number");
    }
    x.s = n.charAt(0) == "-" ? (n = n.slice(1), -1) : 1;
    if ((e = n.indexOf(".")) > -1) n = n.replace(".", "");
    if ((i = n.search(/e/i)) > 0) {
      if (e < 0) e = i;
      e += +n.slice(i + 1);
      n = n.substring(0, i);
    } else if (e < 0) {
      e = n.length;
    }
    nl = n.length;
    for (i = 0; i < nl && n.charAt(i) == "0"; ) ++i;
    if (i == nl) {
      x.c = [x.e = 0];
    } else {
      for (; nl > 0 && n.charAt(--nl) == "0"; ) ;
      x.e = e - i - 1;
      x.c = [];
      for (e = 0; i <= nl; ) x.c[e++] = +n.charAt(i++);
    }
    return x;
  }
  function round(x, sd, rm, more) {
    var xc = x.c;
    if (rm === UNDEFINED) rm = x.constructor.RM;
    if (rm !== 0 && rm !== 1 && rm !== 2 && rm !== 3) {
      throw Error(INVALID_RM);
    }
    if (sd < 1) {
      more = rm === 3 && (more || !!xc[0]) || sd === 0 && (rm === 1 && xc[0] >= 5 || rm === 2 && (xc[0] > 5 || xc[0] === 5 && (more || xc[1] !== UNDEFINED)));
      xc.length = 1;
      if (more) {
        x.e = x.e - sd + 1;
        xc[0] = 1;
      } else {
        xc[0] = x.e = 0;
      }
    } else if (sd < xc.length) {
      more = rm === 1 && xc[sd] >= 5 || rm === 2 && (xc[sd] > 5 || xc[sd] === 5 && (more || xc[sd + 1] !== UNDEFINED || xc[sd - 1] & 1)) || rm === 3 && (more || !!xc[0]);
      xc.length = sd;
      if (more) {
        for (; ++xc[--sd] > 9; ) {
          xc[sd] = 0;
          if (sd === 0) {
            ++x.e;
            xc.unshift(1);
            break;
          }
        }
      }
      for (sd = xc.length; !xc[--sd]; ) xc.pop();
    }
    return x;
  }
  function stringify(x, doExponential, isNonzero) {
    var e = x.e, s = x.c.join(""), n = s.length;
    if (doExponential) {
      s = s.charAt(0) + (n > 1 ? "." + s.slice(1) : "") + (e < 0 ? "e" : "e+") + e;
    } else if (e < 0) {
      for (; ++e; ) s = "0" + s;
      s = "0." + s;
    } else if (e > 0) {
      if (++e > n) {
        for (e -= n; e--; ) s += "0";
      } else if (e < n) {
        s = s.slice(0, e) + "." + s.slice(e);
      }
    } else if (n > 1) {
      s = s.charAt(0) + "." + s.slice(1);
    }
    return x.s < 0 && isNonzero ? "-" + s : s;
  }
  P.abs = function() {
    var x = new this.constructor(this);
    x.s = 1;
    return x;
  };
  P.cmp = function(y) {
    var isneg, x = this, xc = x.c, yc = (y = new x.constructor(y)).c, i = x.s, j = y.s, k = x.e, l = y.e;
    if (!xc[0] || !yc[0]) return !xc[0] ? !yc[0] ? 0 : -j : i;
    if (i != j) return i;
    isneg = i < 0;
    if (k != l) return k > l ^ isneg ? 1 : -1;
    j = (k = xc.length) < (l = yc.length) ? k : l;
    for (i = -1; ++i < j; ) {
      if (xc[i] != yc[i]) return xc[i] > yc[i] ^ isneg ? 1 : -1;
    }
    return k == l ? 0 : k > l ^ isneg ? 1 : -1;
  };
  P.div = function(y) {
    var x = this, Big2 = x.constructor, a = x.c, b = (y = new Big2(y)).c, k = x.s == y.s ? 1 : -1, dp = Big2.DP;
    if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
      throw Error(INVALID_DP);
    }
    if (!b[0]) {
      throw Error(DIV_BY_ZERO);
    }
    if (!a[0]) {
      y.s = k;
      y.c = [y.e = 0];
      return y;
    }
    var bl, bt, n, cmp, ri, bz = b.slice(), ai = bl = b.length, al = a.length, r = a.slice(0, bl), rl = r.length, q = y, qc = q.c = [], qi = 0, p = dp + (q.e = x.e - y.e) + 1;
    q.s = k;
    k = p < 0 ? 0 : p;
    bz.unshift(0);
    for (; rl++ < bl; ) r.push(0);
    do {
      for (n = 0; n < 10; n++) {
        if (bl != (rl = r.length)) {
          cmp = bl > rl ? 1 : -1;
        } else {
          for (ri = -1, cmp = 0; ++ri < bl; ) {
            if (b[ri] != r[ri]) {
              cmp = b[ri] > r[ri] ? 1 : -1;
              break;
            }
          }
        }
        if (cmp < 0) {
          for (bt = rl == bl ? b : bz; rl; ) {
            if (r[--rl] < bt[rl]) {
              ri = rl;
              for (; ri && !r[--ri]; ) r[ri] = 9;
              --r[ri];
              r[rl] += 10;
            }
            r[rl] -= bt[rl];
          }
          for (; !r[0]; ) r.shift();
        } else {
          break;
        }
      }
      qc[qi++] = cmp ? n : ++n;
      if (r[0] && cmp) r[rl] = a[ai] || 0;
      else r = [a[ai]];
    } while ((ai++ < al || r[0] !== UNDEFINED) && k--);
    if (!qc[0] && qi != 1) {
      qc.shift();
      q.e--;
      p--;
    }
    if (qi > p) round(q, p, Big2.RM, r[0] !== UNDEFINED);
    return q;
  };
  P.eq = function(y) {
    return this.cmp(y) === 0;
  };
  P.gt = function(y) {
    return this.cmp(y) > 0;
  };
  P.gte = function(y) {
    return this.cmp(y) > -1;
  };
  P.lt = function(y) {
    return this.cmp(y) < 0;
  };
  P.lte = function(y) {
    return this.cmp(y) < 1;
  };
  P.minus = P.sub = function(y) {
    var i, j, t, xlty, x = this, Big2 = x.constructor, a = x.s, b = (y = new Big2(y)).s;
    if (a != b) {
      y.s = -b;
      return x.plus(y);
    }
    var xc = x.c.slice(), xe = x.e, yc = y.c, ye = y.e;
    if (!xc[0] || !yc[0]) {
      if (yc[0]) {
        y.s = -b;
      } else if (xc[0]) {
        y = new Big2(x);
      } else {
        y.s = 1;
      }
      return y;
    }
    if (a = xe - ye) {
      if (xlty = a < 0) {
        a = -a;
        t = xc;
      } else {
        ye = xe;
        t = yc;
      }
      t.reverse();
      for (b = a; b--; ) t.push(0);
      t.reverse();
    } else {
      j = ((xlty = xc.length < yc.length) ? xc : yc).length;
      for (a = b = 0; b < j; b++) {
        if (xc[b] != yc[b]) {
          xlty = xc[b] < yc[b];
          break;
        }
      }
    }
    if (xlty) {
      t = xc;
      xc = yc;
      yc = t;
      y.s = -y.s;
    }
    if ((b = (j = yc.length) - (i = xc.length)) > 0) for (; b--; ) xc[i++] = 0;
    for (b = i; j > a; ) {
      if (xc[--j] < yc[j]) {
        for (i = j; i && !xc[--i]; ) xc[i] = 9;
        --xc[i];
        xc[j] += 10;
      }
      xc[j] -= yc[j];
    }
    for (; xc[--b] === 0; ) xc.pop();
    for (; xc[0] === 0; ) {
      xc.shift();
      --ye;
    }
    if (!xc[0]) {
      y.s = 1;
      xc = [ye = 0];
    }
    y.c = xc;
    y.e = ye;
    return y;
  };
  P.mod = function(y) {
    var ygtx, x = this, Big2 = x.constructor, a = x.s, b = (y = new Big2(y)).s;
    if (!y.c[0]) {
      throw Error(DIV_BY_ZERO);
    }
    x.s = y.s = 1;
    ygtx = y.cmp(x) == 1;
    x.s = a;
    y.s = b;
    if (ygtx) return new Big2(x);
    a = Big2.DP;
    b = Big2.RM;
    Big2.DP = Big2.RM = 0;
    x = x.div(y);
    Big2.DP = a;
    Big2.RM = b;
    return this.minus(x.times(y));
  };
  P.neg = function() {
    var x = new this.constructor(this);
    x.s = -x.s;
    return x;
  };
  P.plus = P.add = function(y) {
    var e, k, t, x = this, Big2 = x.constructor;
    y = new Big2(y);
    if (x.s != y.s) {
      y.s = -y.s;
      return x.minus(y);
    }
    var xe = x.e, xc = x.c, ye = y.e, yc = y.c;
    if (!xc[0] || !yc[0]) {
      if (!yc[0]) {
        if (xc[0]) {
          y = new Big2(x);
        } else {
          y.s = x.s;
        }
      }
      return y;
    }
    xc = xc.slice();
    if (e = xe - ye) {
      if (e > 0) {
        ye = xe;
        t = yc;
      } else {
        e = -e;
        t = xc;
      }
      t.reverse();
      for (; e--; ) t.push(0);
      t.reverse();
    }
    if (xc.length - yc.length < 0) {
      t = yc;
      yc = xc;
      xc = t;
    }
    e = yc.length;
    for (k = 0; e; xc[e] %= 10) k = (xc[--e] = xc[e] + yc[e] + k) / 10 | 0;
    if (k) {
      xc.unshift(k);
      ++ye;
    }
    for (e = xc.length; xc[--e] === 0; ) xc.pop();
    y.c = xc;
    y.e = ye;
    return y;
  };
  P.pow = function(n) {
    var x = this, one = new x.constructor("1"), y = one, isneg = n < 0;
    if (n !== ~~n || n < -MAX_POWER || n > MAX_POWER) {
      throw Error(INVALID + "exponent");
    }
    if (isneg) n = -n;
    for (; ; ) {
      if (n & 1) y = y.times(x);
      n >>= 1;
      if (!n) break;
      x = x.times(x);
    }
    return isneg ? one.div(y) : y;
  };
  P.prec = function(sd, rm) {
    if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
      throw Error(INVALID + "precision");
    }
    return round(new this.constructor(this), sd, rm);
  };
  P.round = function(dp, rm) {
    if (dp === UNDEFINED) dp = 0;
    else if (dp !== ~~dp || dp < -MAX_DP || dp > MAX_DP) {
      throw Error(INVALID_DP);
    }
    return round(new this.constructor(this), dp + this.e + 1, rm);
  };
  P.sqrt = function() {
    var r, c, t, x = this, Big2 = x.constructor, s = x.s, e = x.e, half = new Big2("0.5");
    if (!x.c[0]) return new Big2(x);
    if (s < 0) {
      throw Error(NAME + "No square root");
    }
    s = Math.sqrt(+stringify(x, true, true));
    if (s === 0 || s === 1 / 0) {
      c = x.c.join("");
      if (!(c.length + e & 1)) c += "0";
      s = Math.sqrt(c);
      e = ((e + 1) / 2 | 0) - (e < 0 || e & 1);
      r = new Big2((s == 1 / 0 ? "5e" : (s = s.toExponential()).slice(0, s.indexOf("e") + 1)) + e);
    } else {
      r = new Big2(s + "");
    }
    e = r.e + (Big2.DP += 4);
    do {
      t = r;
      r = half.times(t.plus(x.div(t)));
    } while (t.c.slice(0, e).join("") !== r.c.slice(0, e).join(""));
    return round(r, (Big2.DP -= 4) + r.e + 1, Big2.RM);
  };
  P.times = P.mul = function(y) {
    var c, x = this, Big2 = x.constructor, xc = x.c, yc = (y = new Big2(y)).c, a = xc.length, b = yc.length, i = x.e, j = y.e;
    y.s = x.s == y.s ? 1 : -1;
    if (!xc[0] || !yc[0]) {
      y.c = [y.e = 0];
      return y;
    }
    y.e = i + j;
    if (a < b) {
      c = xc;
      xc = yc;
      yc = c;
      j = a;
      a = b;
      b = j;
    }
    for (c = new Array(j = a + b); j--; ) c[j] = 0;
    for (i = b; i--; ) {
      b = 0;
      for (j = a + i; j > i; ) {
        b = c[j] + yc[i] * xc[j - i - 1] + b;
        c[j--] = b % 10;
        b = b / 10 | 0;
      }
      c[j] = b;
    }
    if (b) ++y.e;
    else c.shift();
    for (i = c.length; !c[--i]; ) c.pop();
    y.c = c;
    return y;
  };
  P.toExponential = function(dp, rm) {
    var x = this, n = x.c[0];
    if (dp !== UNDEFINED) {
      if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
        throw Error(INVALID_DP);
      }
      x = round(new x.constructor(x), ++dp, rm);
      for (; x.c.length < dp; ) x.c.push(0);
    }
    return stringify(x, true, !!n);
  };
  P.toFixed = function(dp, rm) {
    var x = this, n = x.c[0];
    if (dp !== UNDEFINED) {
      if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
        throw Error(INVALID_DP);
      }
      x = round(new x.constructor(x), dp + x.e + 1, rm);
      for (dp = dp + x.e + 1; x.c.length < dp; ) x.c.push(0);
    }
    return stringify(x, false, !!n);
  };
  P.toJSON = P.toString = function() {
    var x = this, Big2 = x.constructor;
    return stringify(x, x.e <= Big2.NE || x.e >= Big2.PE, !!x.c[0]);
  };
  if (typeof Symbol !== "undefined") {
    P[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = P.toJSON;
  }
  P.toNumber = function() {
    var n = +stringify(this, true, true);
    if (this.constructor.strict === true && !this.eq(n.toString())) {
      throw Error(NAME + "Imprecise conversion");
    }
    return n;
  };
  P.toPrecision = function(sd, rm) {
    var x = this, Big2 = x.constructor, n = x.c[0];
    if (sd !== UNDEFINED) {
      if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
        throw Error(INVALID + "precision");
      }
      x = round(new Big2(x), sd, rm);
      for (; x.c.length < sd; ) x.c.push(0);
    }
    return stringify(x, sd <= x.e || x.e <= Big2.NE || x.e >= Big2.PE, !!n);
  };
  P.valueOf = function() {
    var x = this, Big2 = x.constructor;
    if (Big2.strict === true) {
      throw Error(NAME + "valueOf disallowed");
    }
    return stringify(x, x.e <= Big2.NE || x.e >= Big2.PE, true);
  };
  var Big = _Big_();
  var big_default = Big;

  // ../../node_modules/@barchart/common-js/lang/Decimal.js
  var Decimal = class _Decimal {
    #big;
    /**
     * @param {Decimal|number|string} value - The value.
     */
    constructor(value) {
      this.#big = _Decimal.#getBig(value);
    }
    /**
     * Returns a new {@link Decimal} instance that is the sum of the
     * current instance's value and the value supplied.
     *
     * @public
     * @param {Decimal|number|string} other - The value to add.
     * @returns {Decimal}
     */
    add(other3) {
      return new _Decimal(this.#big.plus(_Decimal.#getBig(other3)));
    }
    /**
     * Returns a new {@link Decimal} instance with a value that results
     * from the subtraction of the value supplied from the current instance's
     * value.
     *
     * @public
     * @param {Decimal|number|string} other - The value to subtract.
     * @returns {Decimal}
     */
    subtract(other3) {
      return new _Decimal(this.#big.minus(_Decimal.#getBig(other3)));
    }
    /**
     * Returns a new {@link Decimal} instance that is the product of the
     * current instance's value and the value supplied.
     *
     * @public
     * @param {Decimal|number|string} other - The value to multiply the current instance by.
     * @returns {Decimal}
     */
    multiply(other3) {
      return new _Decimal(this.#big.times(_Decimal.#getBig(other3)));
    }
    /**
     * Returns a new {@link Decimal} instance with a value that results
     * from the division of the current instance's value by the value
     * supplied.
     *
     * @public
     * @param {Decimal|number|string} other - The value to divide the current instance by.
     * @returns {Decimal}
     */
    divide(other3) {
      return new _Decimal(this.#big.div(_Decimal.#getBig(other3)));
    }
    /**
     * Returns a new {@link Decimal} instance with a value that results
     * from raising the current instance to the power of the exponent
     * provided.
     *
     * @public
     * @param {number} exponent
     * @returns {Decimal}
     */
    raise(exponent) {
      argumentIsRequired(exponent, "exponent", Number);
      return new _Decimal(this.#big.pow(exponent));
    }
    /**
     * Returns a new {@link Decimal} with a value resulting from a rounding
     * operation on the current value.
     *
     * @public
     * @param {number} places - The number of decimal places to retain.
     * @param {RoundingMode=} mode - The strategy to use for rounding.
     * @returns {Decimal}
     */
    round(places, mode) {
      argumentIsRequired(places, "places", Number);
      argumentIsOptional(mode, "mode", RoundingMode, "RoundingMode");
      const modeToUse = mode || RoundingMode.NORMAL;
      return new _Decimal(this.#big.round(places, modeToUse.value));
    }
    /**
     * Returns a new {@link Decimal} instance with of the remainder when
     * dividing the current instance by the value supplied.
     *
     * @public
     * @param {Decimal|number|string} other
     * @returns {Decimal}
     */
    mod(other3) {
      return new _Decimal(this.#big.mod(_Decimal.#getBig(other3)));
    }
    /**
     * Returns a new {@link Decimal} instance having the absolute value of
     * the current instance's value.
     *
     * @public
     * @returns {Decimal}
     */
    absolute() {
      return new _Decimal(this.#big.abs());
    }
    /**
     * Returns a new {@link Decimal} instance the opposite sign as the
     * current instance's value.
     *
     * @public
     * @returns {Decimal}
     */
    opposite() {
      return this.multiply(-1);
    }
    /**
     * Returns a boolean value, indicating if the current instance's value is
     * equal to zero (or approximately equal to zero).
     *
     * @public
     * @param {boolean=} approximate
     * @param {number=} places
     * @returns {boolean}
     */
    getIsZero(approximate, places) {
      argumentIsOptional(approximate, "approximate", Boolean);
      argumentIsOptional(places, "places", Number);
      return this.#big.eq(zero) || boolean(approximate) && approximate && this.round(places || big_default.DP, RoundingMode.NORMAL).getIsZero();
    }
    /**
     * Returns true if the current instance is positive; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsPositive() {
      return this.#big.gt(zero);
    }
    /**
     * Returns true if the current instance is negative; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsNegative() {
      return this.#big.lt(zero);
    }
    /**
     * Returns true if the current instance is greater than the value.
     *
     * @public
     * @param {Decimal|number|string} other - The value to compare.
     * @returns {boolean}
     */
    getIsGreaterThan(other3) {
      return this.#big.gt(_Decimal.#getBig(other3));
    }
    /**
     * Returns true if the current instance is greater than or equal to the value.
     *
     * @public
     * @param {Decimal|number|string} other - The value to compare.
     * @returns {boolean}
     */
    getIsGreaterThanOrEqual(other3) {
      return this.#big.gte(_Decimal.#getBig(other3));
    }
    /**
     * Returns true if the current instance is less than the value.
     *
     * @public
     * @param {Decimal|number|string} other - The value to compare.
     * @returns {boolean}
     */
    getIsLessThan(other3) {
      return this.#big.lt(_Decimal.#getBig(other3));
    }
    /**
     * Returns true if the current instance is less than or equal to the value.
     *
     * @public
     * @param {Decimal|number|string} other - The value to compare.
     * @returns {boolean}
     */
    getIsLessThanOrEqual(other3) {
      return this.#big.lte(_Decimal.#getBig(other3));
    }
    /**
     * Returns true if the current instance between two other values. The
     * test is inclusive, by default.
     *
     * @public
     * @param {Decimal|number|string} minimum - The minimum value.
     * @param {Decimal|number|string} maximum - The maximum value.
     * @param {boolean=} exclusive - If true, the value cannot equal the minimum or maximum value and still be considered "between" the other values.
     * @returns {boolean}
     */
    getIsBetween(minimum, maximum, exclusive) {
      argumentIsOptional(exclusive, "exclusive", Boolean);
      if (boolean(exclusive) && exclusive) {
        return this.getIsGreaterThan(minimum) && this.getIsLessThan(maximum);
      } else {
        return this.getIsGreaterThanOrEqual(minimum) && this.getIsLessThanOrEqual(maximum);
      }
    }
    /**
     * Returns true if the current instance is equal to the value.
     *
     * @public
     * @param {Decimal|number|string} other - The value to compare.
     * @returns {boolean}
     */
    getIsEqual(other3) {
      return this.#big.eq(_Decimal.#getBig(other3));
    }
    /**
     * Returns true is close to another value.
     *
     * @public
     * @param {Decimal|number|string} other - The value to compare.
     * @param {number} places - The significant digits.
     * @returns {boolean}
     */
    getIsApproximate(other3, places) {
      if (places === 0) {
        return this.getIsEqual(other3);
      }
      const difference2 = this.subtract(other3).absolute();
      const tolerance = _Decimal.ONE.divide(new _Decimal(10).raise(places));
      return difference2.getIsLessThan(tolerance);
    }
    /**
     * Returns true if the current instance is an integer (i.e. has no decimal
     * component).
     *
     * @public
     * @return {boolean}
     */
    getIsInteger() {
      return this.getIsEqual(this.round(0));
    }
    /**
     * Returns the number of decimal places used.
     *
     * @public
     * @returns {number}
     */
    getDecimalPlaces() {
      const matches = this.toFixed().match(/-?\d*\.(\d*)/);
      let returnVal;
      if (matches === null) {
        returnVal = 0;
      } else {
        returnVal = matches[1].length;
      }
      return returnVal;
    }
    /**
     * Emits a floating point value that approximates the value of the current
     * instance.
     *
     * @public
     * @param {number=} places
     * @returns {number}
     */
    toFloat(places) {
      argumentIsOptional(places, "places", Number);
      return parseFloat(this.#big.toFixed(places || 16));
    }
    /**
     * Returns a string-based representation of the instance's value.
     *
     * @public
     * @returns {string}
     */
    toFixed() {
      return this.#big.toFixed();
    }
    /**
     * Returns a {@link number} that is approximately equal to the value of
     * this {@link Decimal} instance.
     *
     * @public
     * @returns {number}
     */
    toNumber() {
      return this.#big.toNumber();
    }
    /**
     * Returns the JSON representation.
     *
     * @public
     * @returns {string}
     */
    toJSON() {
      return this.toFixed();
    }
    /**
     * Clones a {@link Decimal} instance.
     *
     * @public
     * @static
     * @param {Decimal} value
     * @returns {Decimal}
     */
    static clone(value) {
      argumentIsRequired(value, "value", _Decimal, "Decimal");
      return new _Decimal(value.#big);
    }
    /**
     * An alias for the constructor. Creates a new instance. Suitable for
     * use with the value emitted by {@link Decimal#toJSON}.
     *
     * @public
     * @static
     * @param {Decimal|number|string} value
     * @returns {Decimal}
     */
    static parse(value) {
      return new _Decimal(value);
    }
    /**
     * Returns an instance with the value of zero.
     *
     * @public
     * @static
     * @returns {Decimal}
     */
    static get ZERO() {
      return decimalZero;
    }
    /**
     * Returns an instance with the value of one.
     *
     * @public
     * @static
     * @returns {Decimal}
     */
    static get ONE() {
      return decimalOne;
    }
    /**
     * Returns an instance with the value of one.
     *
     * @public
     * @static
     * @returns {Decimal}
     */
    static get NEGATIVE_ONE() {
      return decimalNegativeOne;
    }
    /**
     * Returns the {@link RoundingMode} enumeration type.
     *
     * @public
     * @static
     * @returns {typeof RoundingMode}
     */
    static get ROUNDING_MODE() {
      return RoundingMode;
    }
    /**
     * Runs {@link Decimal#getIsZero} and returns the result.
     *
     * @public
     * @static
     * @param {Decimal} instance
     * @returns {boolean}
     */
    static getIsZero(instance) {
      argumentIsRequired(instance, "instance", _Decimal, "Decimal");
      return instance.getIsZero();
    }
    /**
     * Runs {@link Decimal#getIsZero} and returns the inverse.
     *
     * @public
     * @static
     * @param {Decimal} instance
     * @returns {boolean}
     */
    static getIsNotZero(instance) {
      argumentIsRequired(instance, "instance", _Decimal, "Decimal");
      return !instance.getIsZero();
    }
    /**
     * Runs {@link Decimal#getIsPositive} and returns the result.
     *
     * @public
     * @static
     * @param {Decimal} instance
     * @returns {boolean}
     */
    static getIsPositive(instance) {
      argumentIsRequired(instance, "instance", _Decimal, "Decimal");
      return instance.getIsPositive();
    }
    /**
     * Checks an instance to see if its negative or zero.
     *
     * @public
     * @static
     * @param {Decimal} instance
     * @returns {boolean}
     */
    static getIsNotPositive(instance) {
      argumentIsRequired(instance, "instance", _Decimal, "Decimal");
      return instance.getIsNegative() || instance.getIsZero();
    }
    /**
     * Runs {@link Decimal#getIsNegative} and returns the result.
     *
     * @public
     * @static
     * @param {Decimal} instance
     * @returns {boolean}
     */
    static getIsNegative(instance) {
      argumentIsRequired(instance, "instance", _Decimal, "Decimal");
      return instance.getIsNegative();
    }
    /**
     * Checks an instance to see if its positive or zero.
     *
     * @public
     * @static
     * @param {Decimal} instance
     * @returns {boolean}
     */
    static getIsNotNegative(instance) {
      argumentIsRequired(instance, "instance", _Decimal, "Decimal");
      return instance.getIsPositive() || instance.getIsZero();
    }
    /**
     * A comparator function for {@link Decimal} instances.
     *
     * @public
     * @static
     * @param {Decimal} a
     * @param {Decimal} b
     * @returns {number}
     */
    static compareDecimals(a, b) {
      argumentIsRequired(a, "a", _Decimal, "Decimal");
      argumentIsRequired(b, "b", _Decimal, "Decimal");
      if (a.#big.gt(b.#big)) {
        return 1;
      } else if (a.#big.lt(b.#big)) {
        return -1;
      } else {
        return 0;
      }
    }
    static #getBig(value) {
      if (value instanceof big_default) {
        return value;
      } else if (value instanceof _Decimal) {
        return value.#big;
      } else {
        return new big_default(value);
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Decimal]";
    }
  };
  var zero = new big_default(0);
  var positiveOne = new big_default(1);
  var negativeOne = new big_default(-1);
  var decimalZero = new Decimal(zero);
  var decimalOne = new Decimal(positiveOne);
  var decimalNegativeOne = new Decimal(negativeOne);
  var RoundingMode = class extends Enum {
    #value;
    /**
        * @param {number} value
        * @param {string} description
        */
    constructor(value, description) {
      super(value.toString(), description);
      this.#value = value;
    }
    /**
     * The code used by the Big.js library.
     *
     * @ignore
     * @returns {number}
     */
    get value() {
      return this.#value;
    }
    /**
     * Rounds away from zero.
     *
     * @public
     * @static
     * @returns {RoundingMode}
     */
    static get UP() {
      return up;
    }
    /**
     * Rounds towards zero.
     *
     * @public
     * @static
     * @returns {RoundingMode}
     */
    static get DOWN() {
      return down;
    }
    /**
     * Rounds towards nearest neighbor. If equidistant, rounds away from zero.
     *
     * @public
     * @static
     * @returns {RoundingMode}
     */
    static get NORMAL() {
      return normal;
    }
    toString() {
      return "[RoundingMode]";
    }
  };
  var up = new RoundingMode(3, "up");
  var down = new RoundingMode(0, "down");
  var normal = new RoundingMode(1, "normal");

  // ../../node_modules/uuid/dist/stringify.js
  var byteToHex = [];
  for (let i = 0; i < 256; ++i) {
    byteToHex.push((i + 256).toString(16).slice(1));
  }
  function unsafeStringify(arr, offset = 0) {
    return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
  }

  // ../../node_modules/uuid/dist/rng.js
  var rnds8 = new Uint8Array(16);
  function rng() {
    return crypto.getRandomValues(rnds8);
  }

  // ../../node_modules/uuid/dist/v4.js
  function v4(options, buf, offset) {
    if (!buf && !options && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return _v4(options, buf, offset);
  }
  function _v4(options, buf, offset) {
    options = options || {};
    const rnds = options.random ?? options.rng?.() ?? rng();
    if (rnds.length < 16) {
      throw new Error("Random bytes length must be >= 16");
    }
    rnds[6] = rnds[6] & 15 | 64;
    rnds[8] = rnds[8] & 63 | 128;
    if (buf) {
      offset = offset || 0;
      if (offset < 0 || offset + 16 > buf.length) {
        throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
      }
      for (let i = 0; i < 16; ++i) {
        buf[offset + i] = rnds[i];
      }
      return buf;
    }
    return unsafeStringify(rnds);
  }
  var v4_default = v4;

  // lib/data/InstrumentType.js
  var InstrumentType = class _InstrumentType extends Enum {
    #alternateDescription;
    #canExistEmpty;
    #canReinvest;
    #canShort;
    #canSwitchDirection;
    #usesSymbols;
    #hasCorporateActions;
    #allowFractional;
    #closeFractional;
    #roundQuantity;
    #strictOrdering;
    #generator;
    constructor(code, description, alternateDescription, canExistEmpty, canReinvest, canShort, canSwitchDirection, usesSymbols, hasCorporateActions, allowFractional, closeFractional, roundQuantity, strictOrdering, generator) {
      super(code, description);
      argumentIsRequired(alternateDescription, "alternateDescription", String);
      argumentIsRequired(canExistEmpty, "canExistEmpty", Boolean);
      argumentIsRequired(canReinvest, "canReinvest", Boolean);
      argumentIsRequired(canShort, "canShort", Boolean);
      argumentIsRequired(canSwitchDirection, "canSwitchDirection", Boolean);
      argumentIsRequired(usesSymbols, "usesSymbols", Boolean);
      argumentIsRequired(hasCorporateActions, "hasCorporateActions", Boolean);
      argumentIsRequired(allowFractional, "allowFractional", Boolean);
      argumentIsRequired(closeFractional, "closeFractional", Boolean);
      argumentIsRequired(roundQuantity, "roundQuantity", Boolean);
      argumentIsRequired(strictOrdering, "strictOrdering", Boolean);
      argumentIsRequired(generator, "generator", Function);
      this.#alternateDescription = alternateDescription;
      this.#canExistEmpty = canExistEmpty;
      this.#canReinvest = canReinvest;
      this.#canShort = canShort;
      this.#canSwitchDirection = canSwitchDirection;
      this.#usesSymbols = usesSymbols;
      this.#hasCorporateActions = hasCorporateActions;
      this.#allowFractional = allowFractional;
      this.#closeFractional = closeFractional;
      this.#roundQuantity = roundQuantity;
      this.#strictOrdering = strictOrdering;
      this.#generator = generator;
    }
    /**
     * A human-readable description.
     *
     * @public
     * @returns {String}
     */
    get alternateDescription() {
      return this.#alternateDescription;
    }
    /**
     * Indicates if the position can exist without any associated transactions.
     *
     * @public
     * @returns {Boolean}
     */
    get canExistEmpty() {
      return this.#canExistEmpty;
    }
    /**
     * Indicates if the instrument type allows automatic reinvestment.
     *
     * @public
     * @returns {Boolean}
     */
    get canReinvest() {
      return this.#canReinvest;
    }
    /**
     * Indicates if short-selling is possible for this instrument type.
     *
     * @public
     * @returns {Boolean}
     */
    get canShort() {
      return this.#canShort;
    }
    /**
     * Indicates if one transaction is allowed to switch a position size from
     * positive to negative (or vice versa).
     *
     * @public
     * @returns {Boolean}
     */
    get canSwitchDirection() {
      return this.#canSwitchDirection;
    }
    /**
     * Indicates if an instrument of this type can be represented by a symbol.
     *
     * @public
     * @returns {Boolean}
     */
    get usesSymbols() {
      return this.#usesSymbols;
    }
    /**
     * Indicates if corporate actions are possible for this type of instrument.
     *
     * @public
     * @returns {Boolean}
     */
    get hasCorporateActions() {
      return this.#hasCorporateActions;
    }
    /**
     * Indicates if a position can have a fractional value; otherwise, only
     * integer values are allowed.
     *
     * @public
     * @returns {Boolean}
     */
    get allowFractional() {
      return this.#allowFractional;
    }
    /**
     * Indicates if fractional shares should be closed when the position
     * size is less than one (or some of the fractional shares are closed).
     *
     * @public
     * @returns {Boolean}
     */
    get closeFractional() {
      return this.#closeFractional;
    }
    /**
     * Indicates if transaction sequences must be honored before calculating position
     * totals.
     *
     * @public
     * @returns {Boolean}
     */
    get strictOrdering() {
      return this.#strictOrdering;
    }
    /**
     * Indicates transaction quantities should be rounded.
     *
     * @public
     * @returns {Boolean}
     */
    get roundQuantity() {
      return this.#roundQuantity;
    }
    /**
     * Indicates if the instrument is a futures contract.
     *
     * @public
     * @returns {boolean}
     */
    get future() {
      return this === future;
    }
    /**
     * Indicates if the instrument is an option contract.
     *
     * @public
     * @returns {boolean}
     */
    get option() {
      return this === equityOption || this === futureOption;
    }
    /**
     * Generates an identifier for the instrument.
     *
     * @public
     * @param {Object} instrument
     * @returns {String}
     */
    generateIdentifier(instrument2) {
      argumentIsRequired(instrument2, "instrument");
      if (instrument2.type !== this) {
        throw new Error("Unable to generate instrument identifier for incompatible type.");
      }
      return this.#generator(instrument2);
    }
    /**
     * Cash.
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get CASH() {
      return cash;
    }
    /**
     * Crypto Tokens.
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get CRYPTO() {
      return crypto2;
    }
    /**
     * An equity issue.
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get EQUITY() {
      return equity;
    }
    /**
     * An option on equity shares.
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get EQUITY_OPTION() {
      return equityOption;
    }
    /**
     * A mutual fund.
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get FUND() {
      return fund;
    }
    /**
     * A futures contract.
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get FUTURE() {
      return future;
    }
    /**
     * An option on a futures contract.
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get FUTURE_OPTION() {
      return futureOption;
    }
    /**
     * An undefined asset (e.g. a house, or a collectible, or a salvaged alien spaceship).
     *
     * @public
     * @static
     * @returns {InstrumentType}
     */
    static get OTHER() {
      return other;
    }
    /**
     * @public
     * @static
     * @param {String} code
     * @returns {InstrumentType|null}
     */
    static parse(code) {
      return Enum.fromCode(_InstrumentType, code);
    }
    /**
     * Generates an identifier for the instrument.
     *
     * @public
     * @static
     * @param {Object} instrument
     * @returns {String}
     */
    static generateIdentifier(instrument2) {
      const type = Enum.fromCode(_InstrumentType, instrument2.type.code);
      return type.generateIdentifier(instrument2);
    }
    /**
     *
     * @public
     * @static
     * @param {Number} code
     * @returns {InstrumentType}
     */
    static fromSymbolType(code) {
      argumentIsRequired(code, "code", Number);
      if (code === 1 || code === 6 || code === 7 || code === 11) {
        return _InstrumentType.EQUITY;
      } else if (code === 34) {
        return _InstrumentType.EQUITY_OPTION;
      } else if (code === 5 || code === 15) {
        return _InstrumentType.FUND;
      } else if (code === 2) {
        return _InstrumentType.FUTURE;
      } else if (code === 12) {
        return _InstrumentType.FUTURE_OPTION;
      } else if (code === 999) {
        return _InstrumentType.CRYPTO;
      } else {
        throw new Error(`Unable to determine InstrumentType for [ ${code} ]`);
      }
    }
    toString() {
      return `[InstrumentType (code=${this.code})]`;
    }
  };
  var cash = new InstrumentType("CASH", "cash", "Cash", true, false, false, true, false, false, true, false, false, false, (instrument2) => `BARCHART-${instrument2.type.code}-${instrument2.currency.code}`);
  var crypto2 = new InstrumentType("CRYPTO", "crypto", "Crypto", false, false, true, false, true, false, true, false, false, true, (instrument2) => `BARCHART-CRYPTO-${instrument2.name.toUpperCase()}`);
  var equity = new InstrumentType("EQUITY", "equity", "Equities", false, true, true, false, true, true, true, true, true, true, (instrument2) => `BARCHART-${instrument2.type.code}-${instrument2.symbol.barchart}`);
  var equityOption = new InstrumentType("EQUITY_OPTION", "equity option", "Equity Options", false, false, true, false, true, false, false, false, false, true, (instrument2) => `BARCHART-${instrument2.type.code}-${instrument2.symbol.barchart}`);
  var fund = new InstrumentType("FUND", "mutual fund", "Funds", false, true, false, false, true, true, true, false, true, true, (instrument2) => `BARCHART-${instrument2.type.code}-${instrument2.symbol.barchart}`);
  var future = new InstrumentType("FUTURE", "futures contract", "Futures", false, false, true, false, true, false, false, false, false, true, (instrument2) => `BARCHART-${instrument2.type.code}-${instrument2.symbol.barchart}`);
  var futureOption = new InstrumentType("FUTURE_OPTION", "futures option", "Futures Options", false, false, true, false, true, false, false, false, false, true, (instrument2) => `BARCHART-${instrument2.type.code}-${instrument2.symbol.barchart}`);
  var other = new InstrumentType("OTHER", "other", "Other", false, false, false, false, false, false, true, false, true, true, (instrument2) => `BARCHART-${instrument2.type.code}-${v4_default()}`);

  // lib/data/TransactionType.js
  var TransactionType = class _TransactionType extends Enum {
    #display;
    #sequence;
    #purchase;
    #sale;
    #income;
    #opening;
    #closing;
    #fee;
    #corporateAction;
    #initial;
    #terminal;
    #significant;
    #chaining;
    #chained;
    #transfer;
    #dividend;
    constructor(code, description, display, sequence, purchase, sale, income3, opening, closing, fee3, corporateAction, initial, terminal, significant, chaining, chained, transfer, dividend2) {
      super(code, description);
      argumentIsRequired(display, "display", String);
      argumentIsRequired(sequence, "sequence", Number);
      argumentIsRequired(purchase, "purchase", Boolean);
      argumentIsRequired(sale, "sale", Boolean);
      argumentIsRequired(income3, "income", Boolean);
      argumentIsRequired(opening, "opening", Boolean);
      argumentIsRequired(closing, "closing", Boolean);
      argumentIsRequired(fee3, "fee", Boolean);
      argumentIsRequired(corporateAction, "corporateAction", Boolean);
      argumentIsRequired(initial, "initial", Boolean);
      argumentIsRequired(terminal, "terminal", Boolean);
      argumentIsRequired(significant, "significant", Boolean);
      argumentIsRequired(chaining, "chaining", Boolean);
      argumentIsRequired(chained, "chained", Boolean);
      argumentIsRequired(transfer, "transfer", Boolean);
      argumentIsRequired(dividend2, "dividend", Boolean);
      this.#display = display;
      this.#sequence = sequence;
      this.#purchase = purchase;
      this.#sale = sale;
      this.#income = income3;
      this.#opening = opening;
      this.#closing = closing;
      this.#fee = fee3;
      this.#corporateAction = corporateAction;
      this.#initial = initial;
      this.#terminal = terminal;
      this.#significant = significant;
      this.#chaining = chaining;
      this.#chained = chained;
      this.#transfer = transfer;
      this.#dividend = dividend2;
    }
    /**
     * A human-readable description of the transaction type.
     *
     * @public
     * @returns {String}
     */
    get display() {
      return this.#display;
    }
    /**
     * Specifies ordering when multiple transactions occur on the same day, for
     * the same position.
     *
     * @public
     * @returns {Number}
     */
    get sequence() {
      return this.#sequence;
    }
    /**
     * Indicates if the transaction was a trade.
     *
     * @public
     * @returns {Boolean}
     */
    get trade() {
      return this.#purchase || this.#sale;
    }
    /**
     * Indicates if the transaction was a purchase.
     *
     * @public
     * @returns {Boolean}
     */
    get purchase() {
      return this.#purchase;
    }
    /**
     * Indicates if the transaction was a sale.
     *
     * @public
     * @returns {Boolean}
     */
    get sale() {
      return this.#sale;
    }
    /**
     * Indicates if the transaction was an income payment.
     *
     * @public
     * @returns {Boolean}
     */
    get income() {
      return this.#income;
    }
    /**
     * Indicates if the transaction opens the position (i.e. increases its
     * magnitude).
     *
     * @public
     * @returns {Boolean}
     */
    get opening() {
      return this.#opening;
    }
    /**
     * Indicates if the transaction closes the position (i.e. decreases its
     * magnitude).
     *
     * @public
     * @returns {Boolean}
     */
    get closing() {
      return this.#closing;
    }
    /**
     * Indicates if the transaction is a chart that neither opens nor
     * closes the position.
     *
     * @public
     * @returns {Boolean}
     */
    get fee() {
      return this.#fee;
    }
    /**
     * Indicates if the transaction is a corporate action.
     *
     * @public
     * @returns {Boolean}
     */
    get corporateAction() {
      return this.#corporateAction;
    }
    /**
     * Indicates if the transaction can be the first transaction for a position.
     *
     * @public
     * @returns {Boolean}
     */
    get initial() {
      return this.#initial;
    }
    /**
     * Indicates if the transaction must be the last
     *
     * @public
     * @returns {Boolean}
     */
    get terminal() {
      return this.#terminal;
    }
    /**
     * Significant transactions cannot be discarded during transaction re-write.
     *
     * @public
     * @returns {Boolean}
     */
    get significant() {
      return this.#significant;
    }
    /**
     * Chain transactions cause another position to be created.
     *
     * @public
     * @returns {Boolean}
     */
    get chaining() {
      return this.#chaining;
    }
    /**
     * Chained transactions are created from another position.
     *
     * @public
     * @returns {Boolean}
     */
    get chained() {
      return this.#chained;
    }
    /**
     * Indicates if the transaction should cause gains and losses to be
     * transferred from the original (chaining) position.
     *
     * @public
     * @returns {Boolean}
     */
    get transfer() {
      return this.#transfer;
    }
    /**
     * Indicates if the transaction represents a dividend or distribution (and
     * should be included in an aggregation of dividends).
     *
     * @public
     * @returns {Boolean}
     */
    get dividend() {
      return this.#dividend;
    }
    /**
     * A purchase.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get BUY() {
      return buy;
    }
    /**
     * A sale.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get SELL() {
      return sell;
    }
    /**
     * A purchase (in a short position).
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get BUY_SHORT() {
      return buyShort;
    }
    /**
     * A short sale.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get SELL_SHORT() {
      return sellShort;
    }
    /**
     * A cash dividend.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DIVIDEND() {
      return dividend;
    }
    /**
     * A cash dividend, reinvested.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DIVIDEND_REINVEST() {
      return dividendReinvest;
    }
    /**
     * A stock dividend.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DIVIDEND_STOCK() {
      return dividendStock;
    }
    /**
     * A mutual fund distribution in cash.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DISTRIBUTION_CASH() {
      return distributionCash;
    }
    /**
     * A mutual fund distribution in units.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DISTRIBUTION_FUND() {
      return distributionFund;
    }
    /**
     * A mutual fund distribution in cash, reinvested.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DISTRIBUTION_REINVEST() {
      return distributionReinvest;
    }
    /**
     * A split.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get SPLIT() {
      return split;
    }
    /**
     * A fee.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get FEE() {
      return fee;
    }
    /**
     * A mutual fund fee, which is paid in units.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get FEE_UNITS() {
      return feeUnits;
    }
    /**
     * A deposit.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DEPOSIT() {
      return deposit;
    }
    /**
     * A withdrawal.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get WITHDRAWAL() {
      return withdrawal;
    }
    /**
     * A system-generated withdrawal, arising from another transaction.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DEBIT() {
      return debit;
    }
    /**
     * A system-generated transaction, indicating the security has stopped active trading.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get DELIST() {
      return delist;
    }
    /**
     * A system-generated deposit, arising from another transaction.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get CREDIT() {
      return credit;
    }
    /**
     * A valuation event.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get VALUATION() {
      return valuation;
    }
    /**
     * Other Income.
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get INCOME() {
      return income;
    }
    /**
     * A closing transaction as a result of a merger (for the acquired company).
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get MERGER_CLOSE() {
      return mergerClose;
    }
    /**
     * A opening transaction as a result of a merger (for the acquiring company).
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get MERGER_OPEN() {
      return mergerOpen;
    }
    /**
     * A spin-off (transaction applies to the original company).
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get SPINOFF() {
      return spinoff;
    }
    /**
     * A spin-off (transaction opens a position in a new company).
     *
     * @public
     * @static
     * @returns {TransactionType}
     */
    static get SPINOFF_OPEN() {
      return spinoffOpen;
    }
    /**
     * @public
     * @static
     * @param {String} code
     * @returns {TransactionType|null}
     */
    static parse(code) {
      return Enum.fromCode(_TransactionType, code);
    }
    toString() {
      return `[TransactionType (code=${this.code})]`;
    }
  };
  var buy = new TransactionType("B", "Buy", "Buy", 0, true, false, false, true, false, false, false, true, false, true, false, false, false, false);
  var sell = new TransactionType("S", "Sell", "Sell", 0, false, true, false, false, true, false, false, false, false, true, false, false, false, false);
  var buyShort = new TransactionType("BS", "Buy To Cover", "Buy To Cover", 0, true, false, false, false, true, false, false, false, false, true, false, false, false, false);
  var sellShort = new TransactionType("SS", "Sell Short", "Sell Short", 0, false, true, false, true, false, false, false, true, false, true, false, false, false, false);
  var dividend = new TransactionType("DV", "Dividend", "Dividend", 1, false, false, true, false, false, false, true, false, false, false, false, false, false, true);
  var dividendReinvest = new TransactionType("DX", "Dividend (Reinvested)", "Dividend Reinvest", 1, false, false, false, true, false, false, true, false, false, false, false, false, false, true);
  var dividendStock = new TransactionType("DS", "Dividend (Stock)", "Dividend Stock", 1, false, false, false, true, false, false, true, false, false, false, false, false, false, false);
  var split = new TransactionType("SP", "Split", "Split", 1, false, false, false, true, false, false, true, false, false, false, false, false, false, false);
  var fee = new TransactionType("F", "Fee", "Fee", 0, false, false, false, false, false, true, false, false, false, false, false, false, false, false);
  var feeUnits = new TransactionType("FU", "Fee Units", "Fee", 0, false, false, false, false, true, false, false, false, false, false, false, false, false, false);
  var delist = new TransactionType("DL", "Delist", "Delist", 1, false, false, false, false, false, false, true, false, true, false, false, false, false, false);
  var mergerClose = new TransactionType("MC", "Merger Close", "Merger Close", 1, false, false, false, false, true, false, true, false, true, false, true, false, false, false);
  var mergerOpen = new TransactionType("MO", "Merger Open", "Merger Open", 1, false, false, false, true, false, false, true, true, false, true, false, true, true, false);
  var spinoff = new TransactionType("SPF", "Spinoff", "Spinoff", 1, false, false, false, false, false, false, true, false, false, false, true, false, false, false);
  var spinoffOpen = new TransactionType("SPFO", "Spinoff Open", "Spinoff Open", 1, false, false, false, true, false, false, true, true, false, true, false, true, true, false);
  var distributionCash = new TransactionType("DC", "Distribution (Cash)", "Cash Distribution", 1, false, false, true, false, false, false, true, false, false, false, false, false, false, true);
  var distributionReinvest = new TransactionType("DY", "Distribution (Reinvested)", "Distribution Reinvest", 1, false, false, false, true, false, false, true, false, false, false, false, false, false, true);
  var distributionFund = new TransactionType("DF", "Distribution (Units)", "Unit Distribution", 1, false, false, false, true, false, false, true, false, false, false, false, false, false, false);
  var deposit = new TransactionType("D", "Deposit", "Deposit", 0, false, false, false, false, false, false, false, true, false, true, false, false, false, false);
  var withdrawal = new TransactionType("W", "Withdrawal", "Withdrawal", 0, false, false, false, false, false, false, false, true, false, true, false, false, false, false);
  var debit = new TransactionType("DR", "Debit", "Debit", 0, false, false, false, false, false, false, false, true, false, true, false, false, false, false);
  var credit = new TransactionType("CR", "Credit", "Credit", 0, false, false, false, false, false, false, false, true, false, true, false, false, false, false);
  var valuation = new TransactionType("V", "Valuation", "Valuation", 0, false, false, false, false, false, false, false, false, false, false, false, false, false, false);
  var income = new TransactionType("I", "Income", "Income", 0, false, false, true, false, false, false, false, false, false, false, false, false, false, false);

  // ../../node_modules/@barchart/common-js/lang/formatter.js
  var FOUR_INTEGER_DIGITS = /^-?\d{4}/;
  function numberToString(value, digits, thousandsSeparator, useParenthesis) {
    if (!number(value)) {
      return "";
    }
    const applyParenthesis = value < 0 && useParenthesis === true;
    if (applyParenthesis) {
      value = 0 - value;
    }
    let fixed = value.toFixed(digits);
    if (thousandsSeparator && FOUR_INTEGER_DIGITS.test(fixed)) {
      const start = fixed.charCodeAt(0) === 45 ? 1 : 0;
      const dot = fixed.indexOf(".", start);
      const end = dot === -1 ? fixed.length : dot;
      let i = start + ((end - start) % 3 || 3);
      let grouped = fixed.slice(0, i);
      while (i < end) {
        grouped += thousandsSeparator + fixed.slice(i, i + 3);
        i += 3;
      }
      fixed = grouped + fixed.slice(end);
    }
    if (applyParenthesis) {
      return `(${fixed})`;
    }
    return fixed;
  }

  // lib/formatters/TransactionFormatter.js
  var import_fraction = __toESM(require_fraction(), 1);

  // lib/calculators/AveragePriceCalculator.js
  var AveragePriceCalculator = class {
    constructor() {
    }
    /**
     * Calculates the average price of a position.
     *
     * @public
     * @static
     * @param {Object} instrument
     * @param {Decimal|Number} basis
     * @param {Decimal|Number} quantity
     * @returns {Decimal|null}
     */
    static calculate(instrument2, basis, quantity) {
      let basisToUse = null;
      if (number(basis)) {
        basisToUse = new Decimal(basis);
      } else if (basis instanceof Decimal) {
        basisToUse = basis;
      }
      let quantityToUse = null;
      if (number(basis)) {
        quantityToUse = new Decimal(quantity);
      } else if (basis instanceof Decimal) {
        quantityToUse = quantity;
      }
      const calculator = calculators.get(instrument2.type);
      return calculator(instrument2, basisToUse, quantityToUse);
    }
    toString() {
      return `[AveragePriceCalculator]`;
    }
  };
  function calculateForCash(instrument2, basis, quantity) {
    return Decimal.ONE;
  }
  function calculateForCrypto(instrument2, basis, quantity) {
    if (basis === null || quantity === null || quantity.getIsZero()) {
      return null;
    }
    return basis.divide(quantity).opposite();
  }
  function calculateForEquity(instrument2, basis, quantity) {
    if (basis === null || quantity === null || quantity.getIsZero()) {
      return null;
    }
    return basis.divide(quantity).opposite();
  }
  function calculateForEquityOption(instrument2, basis, quantity) {
    if (basis === null || quantity === null || quantity.getIsZero()) {
      return null;
    }
    const multiplier = instrument2.option.multiplier;
    return basis.divide(quantity).divide(multiplier).opposite();
  }
  function calculateForFund(instrument2, basis, quantity) {
    if (basis === null || quantity === null || quantity.getIsZero()) {
      return null;
    }
    return basis.divide(quantity).opposite();
  }
  function calculateForFuture(instrument2, basis, quantity) {
    if (basis === null || quantity === null || quantity.getIsZero()) {
      return null;
    }
    const minimumTick = instrument2.future.tick;
    const minimumTickValue = instrument2.future.value;
    return basis.divide(quantity).multiply(minimumTick).divide(minimumTickValue).opposite();
  }
  function calculateForFutureOption(instrument2, basis, quantity) {
    if (basis === null || quantity === null || quantity.getIsZero()) {
      return null;
    }
    const minimumTick = instrument2.option.tick;
    const minimumTickValue = instrument2.option.value;
    return basis.divide(quantity).multiply(minimumTick).divide(minimumTickValue).opposite();
  }
  function calculateForOther(instrument2, basis, quantity) {
    if (basis === null || quantity === null || quantity.getIsZero()) {
      return null;
    }
    return basis.divide(quantity).opposite();
  }
  var calculators = /* @__PURE__ */ new Map();
  calculators.set(InstrumentType.CASH, calculateForCash);
  calculators.set(InstrumentType.CRYPTO, calculateForCrypto);
  calculators.set(InstrumentType.EQUITY, calculateForEquity);
  calculators.set(InstrumentType.EQUITY_OPTION, calculateForEquityOption);
  calculators.set(InstrumentType.FUND, calculateForFund);
  calculators.set(InstrumentType.FUTURE, calculateForFuture);
  calculators.set(InstrumentType.FUTURE_OPTION, calculateForFutureOption);
  calculators.set(InstrumentType.OTHER, calculateForOther);

  // lib/formatters/TransactionFormatter.js
  var TransactionFormatter = class {
    constructor(schema) {
    }
    /**
     * Maps transaction objects into new objects whose properties are human-readable.
     *
     * @public
     * @static
     * @param {Object[]} transactions
     * @param {Object[]} positions
     * @param {Boolean=} descending
     * @param {Boolean=} fractions
     * @returns {Array}
     */
    static format(transactions, positions, descending, fractions) {
      argumentIsArray(transactions, "transactions");
      argumentIsArray(positions, "positions");
      argumentIsOptional(descending, "descending", Boolean);
      argumentIsOptional(fractions, "fractions", Boolean);
      const instruments = positions.reduce((map2, p) => {
        map2[p.position] = Object.assign({}, p.instrument || {});
        return map2;
      }, {});
      const list = transactions.reduce((accumulator, transaction) => {
        const position2 = transaction.position;
        if (Object.prototype.hasOwnProperty.call(instruments, position2)) {
          let instrument2 = instruments[position2];
          let formatted = { instrument: instrument2, raw: {} };
          const formatterFunctions = formatters.get(transaction.type);
          formatterFunctions.forEach((formatterFunction) => {
            formatterFunction(transaction, formatted);
          });
          const code = instrument2.code;
          Object.keys(formatted).forEach((key) => {
            const value = formatted[key];
            if (value instanceof Decimal) {
              if (fractions && code && code.supportsFractions && (instrument2.type === InstrumentType.FUTURE || instrument2.type === InstrumentType.FUTURE_OPTION) && keys.fractions.some((k) => k === key)) {
                const rounded = code.roundToNearestTick(value.toFloat(), instrument2.future ? instrument2.future.tick : instrument2.option.tick, true);
                formatted[key] = (0, import_fraction.default)(rounded, code.fractionFactor, code.fractionDigits, "-", true);
              } else {
                const precision = instrument2.currency.precision;
                formatted[key] = numberToString(value.toFloat(), precision, ",");
              }
            }
          });
          accumulator.push(formatted);
        }
        return accumulator;
      }, []);
      let comparator2;
      if (boolean(descending) && descending) {
        comparator2 = comparatorDescending;
      } else {
        comparator2 = comparatorAscending;
      }
      list.sort(comparator2);
      list.forEach((t) => {
        delete t.instrument.id;
      });
      return list;
    }
    /**
     * Sorts an array of formatted transaction objects.
     *
     * @public
     * @static
     * @param {Object[]} transactions
     * @param {Boolean=} descending
     * @returns {Array}
     */
    sort(transactions, descending) {
      argumentIsArray(transactions, "transactions");
      argumentIsOptional(descending, "descending", Boolean);
      let comparator2;
      if (boolean(descending) && descending) {
        comparator2 = comparatorDescending;
      } else {
        comparator2 = comparatorAscending;
      }
      return transactions.sort(comparator2);
    }
    toString() {
      return "[TransactionFormatter]";
    }
  };
  var keys = {};
  keys.fractions = ["average", "price"];
  var basicFormatter = (t, f) => {
    f.date = t.date;
    f.type = t.type.display;
    f.code = t.type.code;
    f.sequence = t.sequence;
    f.position = t.position;
    f.open = t.snapshot.open;
    f.transaction = t.transaction;
    f.edited = object(t.snaptrade) && boolean(t.snaptrade.edited) && t.snaptrade.edited;
    f.userCreated = !object(t.snaptrade);
    f.raw.open = getRawForDecimal(f.open);
  };
  var gainFormatter = (t, f) => {
    f.gain = t.gain;
    f.raw.gain = getRawForDecimal(f.gain);
  };
  var averageCostFormatter = (t, f) => {
    const basis = t.snapshot.basis;
    const open2 = t.snapshot.open;
    let average;
    if (basis && open2 && !open2.getIsZero()) {
      average = AveragePriceCalculator.calculate(f.instrument, basis, open2);
    } else {
      average = "";
    }
    f.average = average;
    f.raw.average = getRawForDecimal(average);
  };
  var buySellFormatter = (t, f) => {
    const ambiguous = object(t.snaptrade) && boolean(t.snaptrade.ambiguous) && t.snaptrade.ambiguous;
    f.boughtSold = t.quantity;
    f.price = t.trade.price;
    f.fee = t.fee;
    f.total = t.amount;
    f.ambiguous = ambiguous;
    if (t.description) {
      f.description = t.description;
    }
    f.raw.total = getRawForDecimal(f.total);
    f.raw.price = getRawForDecimal(f.price);
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
    f.raw.ambiguous = ambiguous;
  };
  var dividendFormatter = (t, f) => {
    f.total = t.dividend.amount;
    f.raw.total = getRawForDecimal(f.total);
    if (!t.dividend.rate) {
      return;
    }
    f.rate = t.dividend.rate;
    f.raw.rate = getRawForDecimal(f.rate);
    let shares;
    if (t.dividend.open) {
      shares = t.dividend.open;
    } else {
      if (!t.dividend.rate.getIsZero()) {
        if (t.dividend.native) {
          shares = t.dividend.native.divide(t.dividend.rate);
        } else {
          shares = t.dividend.amount.divide(t.dividend.rate);
        }
      } else {
        shares = "";
      }
      if (shares) {
        const rounded = shares.round(0);
        if (rounded.subtract(shares).absolute().getIsLessThan(0.01)) {
          shares = rounded;
        } else {
          shares = shares.round(2);
        }
      }
    }
    f.shares = shares;
    f.raw.shares = getRawForDecimal(f.shares);
    if (t.dividend.currency) {
      f.currency = t.dividend.currency;
    }
    if (t.dividend.native) {
      f.native = t.dividend.native;
      f.raw.native = getRawForDecimal(f.native);
    }
  };
  var distributionCashFormatter = (t, f) => {
    f.total = t.dividend.amount;
    f.raw.total = getRawForDecimal(f.total);
    if (!t.dividend.rate) {
      return;
    }
    f.rate = t.dividend.rate;
    f.raw.rate = getRawForDecimal(f.rate);
    let shares;
    if (t.dividend.open) {
      shares = t.dividend.open;
    } else {
      if (!t.dividend.rate.getIsZero()) {
        if (t.dividend.native) {
          shares = t.dividend.native.divide(t.dividend.rate);
        } else {
          shares = t.dividend.amount.divide(t.dividend.rate);
        }
      } else {
        shares = "";
      }
      if (shares) {
        const rounded = shares.round(0);
        if (rounded.subtract(shares).absolute().getIsLessThan(0.01)) {
          shares = rounded;
        } else {
          shares = shares.round(2);
        }
      }
    }
    f.shares = shares;
    f.raw.shares = getRawForDecimal(f.shares);
    if (t.dividend.currency) {
      f.currency = t.dividend.currency;
    }
    if (t.dividend.native) {
      f.native = t.dividend.native;
      f.raw.native = getRawForDecimal(f.native);
    }
  };
  var dividendReinvestFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    if (f.fee && !f.fee.getIsZero()) {
      f.fee = t.fee;
    }
    if (t.dividend.currency) {
      f.currency = t.dividend.currency;
    }
    f.price = t.dividend.price;
    f.rate = t.dividend.rate;
    f.shares = t.snapshot.open.subtract(t.quantity);
    f.raw.rate = getRawForDecimal(f.rate);
    f.raw.shares = getRawForDecimal(f.shares);
    f.raw.price = getRawForDecimal(f.price);
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
  };
  var distributionReinvestFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    if (f.fee && !f.fee.getIsZero()) {
      f.fee = t.fee;
    }
    if (t.dividend.currency) {
      f.currency = t.dividend.currency;
    }
    f.price = t.dividend.price;
    f.rate = t.dividend.rate;
    f.shares = t.snapshot.open.subtract(t.quantity);
    f.raw.rate = getRawForDecimal(f.rate);
    f.raw.shares = getRawForDecimal(f.shares);
    f.raw.price = getRawForDecimal(f.price);
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
  };
  var dividendStockFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    if (f.fee && !f.fee.getIsZero()) {
      f.fee = t.fee;
    }
    if (t.dividend) {
      let rate;
      if (t.dividend.numerator && t.dividend.denominator) {
        if (!t.dividend.denominator.getIsZero()) {
          rate = t.dividend.numerator.divide(t.dividend.denominator);
        } else {
          rate = "";
        }
      } else if (t.dividend.rate) {
        rate = t.dividend.rate;
      }
      f.rate = rate;
      f.raw.rate = getRawForDecimal(f.rate);
      if (t.dividend.price) {
        f.price = t.dividend.price;
        f.raw.price = getRawForDecimal(f.price);
      }
    }
    f.shares = t.snapshot.open.subtract(t.quantity);
    f.raw.shares = getRawForDecimal(f.shares);
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
  };
  var distributionFundFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    if (f.fee && !f.fee.getIsZero()) {
      f.fee = t.fee;
    }
    if (t.dividend) {
      let rate;
      if (t.dividend.numerator && t.dividend.denominator) {
        if (!t.dividend.denominator.getIsZero()) {
          rate = t.dividend.numerator.divide(t.dividend.denominator);
        } else {
          rate = "";
        }
      } else if (t.dividend.rate) {
        rate = t.dividend.rate;
      }
      f.rate = rate;
      f.raw.rate = getRawForDecimal(f.rate);
      if (t.dividend.price) {
        f.price = t.dividend.price;
        f.raw.price = getRawForDecimal(f.price);
      }
    }
    f.shares = t.snapshot.open.subtract(t.quantity);
    f.raw.shares = getRawForDecimal(f.shares);
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
  };
  var incomeFormatter = (t, f) => {
    f.total = t.income.amount;
    f.raw.total = getRawForDecimal(f.total);
  };
  var feeFormatter = (t, f) => {
    f.fee = t.charge.amount;
    f.total = t.charge.amount;
    f.raw.total = getRawForDecimal(f.total);
  };
  var feeUnitsFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
  };
  var splitFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
    if (!t.split || !t.split.numerator) {
      return;
    }
    let rate;
    if (!t.split.denominator.getIsZero()) {
      rate = t.split.numerator.divide(t.split.denominator);
    } else {
      rate = "";
    }
    f.rate = rate;
    f.raw.rate = getRawForDecimal(f.rate);
    f.shares = t.snapshot.open.subtract(t.quantity);
    f.raw.shares = getRawForDecimal(f.shares);
  };
  var valuationFormatter = (t, f) => {
    let rate;
    if (t.valuation.rate) {
      rate = t.valuation.rate;
    } else if (t.snapshot.open.getIsZero()) {
      rate = null;
    } else {
      if (!t.snapshot.open.getIsZero()) {
        rate = t.valuation.value.divide(t.snapshot.open);
      } else {
        rate = "";
      }
    }
    f.price = rate;
    f.raw.price = getRawForDecimal(f.price);
  };
  var cashFormatter = (t, f) => {
    f.total = t.quantity;
    f.raw.total = getRawForDecimal(f.total);
  };
  var debitFormatter = (t, f) => {
    f.description = t.description;
  };
  var creditFormatter = (t, f) => {
    f.description = t.description;
  };
  var mergerFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    let rate;
    if (!t.merger.denominator.getIsZero()) {
      rate = t.merger.numerator.divide(t.merger.denominator);
    } else {
      rate = "";
    }
    f.rate = rate;
    f.shares = t.snapshot.open.subtract(t.quantity);
    f.raw.rate = getRawForDecimal(f.rate);
    f.raw.shares = getRawForDecimal(f.shares);
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
  };
  var spinoffFormatter = (t, f) => {
    f.boughtSold = t.quantity;
    let rate;
    if (!t.spinoff.denominator.getIsZero()) {
      rate = t.spinoff.numerator.divide(t.spinoff.denominator);
    } else {
      rate = "";
    }
    f.rate = rate;
    f.shares = t.snapshot.open.subtract(t.quantity);
    f.raw.rate = getRawForDecimal(f.rate);
    f.raw.shares = getRawForDecimal(f.shares);
    f.raw.boughtSold = getRawForDecimal(f.boughtSold);
  };
  var formatters = /* @__PURE__ */ new Map();
  formatters.set(TransactionType.BUY, [basicFormatter, buySellFormatter, averageCostFormatter]);
  formatters.set(TransactionType.SELL, [basicFormatter, buySellFormatter, averageCostFormatter, gainFormatter]);
  formatters.set(TransactionType.BUY_SHORT, [basicFormatter, buySellFormatter, averageCostFormatter, gainFormatter]);
  formatters.set(TransactionType.SELL_SHORT, [basicFormatter, buySellFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DIVIDEND, [basicFormatter, dividendFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DIVIDEND_STOCK, [basicFormatter, dividendStockFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DIVIDEND_REINVEST, [basicFormatter, dividendReinvestFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DISTRIBUTION_CASH, [basicFormatter, distributionCashFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DISTRIBUTION_FUND, [basicFormatter, distributionFundFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DISTRIBUTION_REINVEST, [basicFormatter, distributionReinvestFormatter, averageCostFormatter]);
  formatters.set(TransactionType.INCOME, [basicFormatter, incomeFormatter, averageCostFormatter]);
  formatters.set(TransactionType.FEE, [basicFormatter, feeFormatter, averageCostFormatter]);
  formatters.set(TransactionType.FEE_UNITS, [basicFormatter, feeUnitsFormatter, averageCostFormatter]);
  formatters.set(TransactionType.SPLIT, [basicFormatter, splitFormatter, averageCostFormatter]);
  formatters.set(TransactionType.VALUATION, [basicFormatter, valuationFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DELIST, [basicFormatter, averageCostFormatter]);
  formatters.set(TransactionType.DEPOSIT, [basicFormatter, cashFormatter]);
  formatters.set(TransactionType.WITHDRAWAL, [basicFormatter, cashFormatter]);
  formatters.set(TransactionType.DEBIT, [basicFormatter, cashFormatter, debitFormatter]);
  formatters.set(TransactionType.CREDIT, [basicFormatter, cashFormatter, creditFormatter]);
  formatters.set(TransactionType.MERGER_OPEN, [basicFormatter, averageCostFormatter]);
  formatters.set(TransactionType.MERGER_CLOSE, [basicFormatter, mergerFormatter]);
  formatters.set(TransactionType.SPINOFF, [basicFormatter, spinoffFormatter, averageCostFormatter]);
  formatters.set(TransactionType.SPINOFF_OPEN, [basicFormatter, averageCostFormatter]);
  function getInstrumentTypePriority(type) {
    if (type === InstrumentType.CASH) {
      return 1;
    } else {
      return 0;
    }
  }
  function getRawForDecimal(value) {
    return value && value instanceof Decimal ? value.toFloat() : value;
  }
  var comparatorAscending = ComparatorBuilder.startWith((a, b) => Day.compareDays(a.date, b.date)).thenBy((a, b) => compareNumbers(getInstrumentTypePriority(a.instrument.type), getInstrumentTypePriority(b.instrument.type))).thenBy((a, b) => compareStrings(a.instrument.id, b.instrument.id)).thenBy((a, b) => compareNumbers(a.sequence, b.sequence)).toComparator();
  var comparatorDescending = ComparatorBuilder.startWith((a, b) => comparatorAscending(b, a)).toComparator();

  // test/specs/TransactionFormatterSpec.js
  describe("When transactions are formatted", () => {
    "use strict";
    let position2;
    let transaction;
    beforeEach(() => {
      position2 = {
        position: "position",
        instrument: {
          id: "instrument",
          type: InstrumentType.EQUITY,
          currency: Currency.USD
        }
      };
      transaction = {
        position: "position",
        transaction: "transaction",
        sequence: 1,
        type: TransactionType.BUY,
        date: Day.parse("2026-09-10"),
        quantity: new Decimal(1),
        fee: Decimal.ZERO,
        amount: new Decimal(10),
        trade: { price: new Decimal(10) },
        snapshot: { open: new Decimal(1), basis: new Decimal(10) }
      };
    });
    it("should identify a manually created transaction", () => {
      const formatted = TransactionFormatter.format([transaction], [position2]);
      expect(formatted[0].userCreated).toBe(true);
    });
    it("should identify a broker-imported transaction", () => {
      transaction.snaptrade = { instrument: "instrument", transaction: "broker-transaction" };
      const formatted = TransactionFormatter.format([transaction], [position2]);
      expect(formatted[0].userCreated).toBe(false);
    });
    it("should identify an edited broker-imported transaction", () => {
      transaction.snaptrade = { instrument: "instrument", transaction: "broker-transaction", edited: true };
      const formatted = TransactionFormatter.format([transaction], [position2]);
      expect(formatted[0].edited).toBe(true);
    });
    it("should identify an untouched broker-imported transaction as not edited", () => {
      transaction.snaptrade = { instrument: "instrument", transaction: "broker-transaction" };
      const formatted = TransactionFormatter.format([transaction], [position2]);
      expect(formatted[0].edited).toBe(false);
    });
    it("should identify a manually created transaction as not edited", () => {
      const formatted = TransactionFormatter.format([transaction], [position2]);
      expect(formatted[0].edited).toBe(false);
    });
  });

  // test/specs/calculators/AveragePriceCalculatorSpec.js
  describe("When calculating the average price of cash", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.CASH };
    });
    it("A balance of $0 balance should have an average cost of $1", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 0).toFloat()).toEqual(1);
    });
    it("A balance of $100 balance should have an average cost of $1", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 100).toFloat()).toEqual(1);
    });
    it("A balance of ($100) balance should have an average cost of $1", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, -100).toFloat()).toEqual(1);
    });
  });
  describe("When calculating the average price of an equity", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.EQUITY };
    });
    it("An even position should have no average cost", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 0)).toEqual(null);
    });
    it("A long position of 100 shares with a basis of $(5,000) should have an average cost of $50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, -5e3, 100).toFloat()).toEqual(50);
    });
    it("A short position of 100 shares with a basis of $5,000 should have an average cost of $50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 5e3, -100).toFloat()).toEqual(50);
    });
  });
  describe("When calculating the average price of an equity option (with a multiplier of 100)", () => {
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.EQUITY_OPTION, option: { multiplier: 100 } };
    });
    it("An even position should have no average cost", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 0)).toEqual(null);
    });
    it("A long position of 2 contracts with a basis of $(800) should have an average cost of $4", () => {
      expect(AveragePriceCalculator.calculate(instrument2, -800, 2).toFloat()).toEqual(4);
    });
    it("A short position of 2 contracts with a basis of $72,675 should have an average cost of $484.50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 800, -2).toFloat()).toEqual(4);
    });
  });
  describe("When calculating the average price of a fund", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.FUND };
    });
    it("An even position should have no average cost", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 0)).toEqual(null);
    });
    it("A long position of 100 shares with a basis of $(5,000) should have an average cost of $50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, -5e3, 100).toFloat()).toEqual(50);
    });
  });
  describe("When calculating the average price of a future (with a minimum tick of 0.25 tick, and each tick valued at $12.50 each)", () => {
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.FUTURE, future: { tick: 0.25, value: 12.5 } };
    });
    it("An even position should have no average cost", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 0)).toEqual(null);
    });
    it("A long position of 3 contracts with a basis of $(72,675) should have an average cost of $484.50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, -72675, 3).toFloat()).toEqual(484.5);
    });
    it("A short position of 3 contracts with a basis of $72,675 should have an average cost of $484.50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 72675, -3).toFloat()).toEqual(484.5);
    });
  });
  describe("When calculating the average price of a futures option (with a minimum tick of 0.125 tick, and each tick valued at $6.25 each)", () => {
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.FUTURE_OPTION, option: { tick: 0.125, value: 6.25 } };
    });
    it("An even position should have no average cost", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 0)).toEqual(null);
    });
    it("A long position of 5 contracts with a basis of $(4,937.5) should have an average cost of $484.50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, -4937.5, 5).toFloat()).toEqual(19.75);
    });
    it("A short position of 5 contracts with a basis of $4,937.5 should have an average cost of $484.50", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 4937.5, -5).toFloat()).toEqual(19.75);
    });
  });
  describe('When calculating the average price of an "other" item', () => {
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.OTHER };
    });
    it("An even position should have no average cost", () => {
      expect(AveragePriceCalculator.calculate(instrument2, 0, 0)).toEqual(null);
    });
    it("A long position of 2 items with a basis of $(800,000) should have an average cost of $400,000", () => {
      expect(AveragePriceCalculator.calculate(instrument2, -8e5, 2).toFloat()).toEqual(4e5);
    });
  });

  // lib/calculators/ValuationCalculator.js
  var ValuationCalculator = class {
    constructor() {
    }
    /**
     * Calculates the value of a position.
     *
     * @public
     * @static
     * @param {Object} instrument
     * @param {Decimal|Number} price
     * @param {Decimal|Number} quantity
     * @returns {null|Decimal}
     */
    static calculate(instrument2, price, quantity) {
      let priceToUse = null;
      if (number(price)) {
        priceToUse = new Decimal(price);
      } else if (price instanceof Decimal) {
        priceToUse = price;
      }
      if (priceToUse === null) {
        return null;
      }
      const calculator = calculators2.get(instrument2.type);
      return calculator(instrument2, priceToUse, quantity);
    }
    toString() {
      return `[ValuationCalculator]`;
    }
  };
  function calculateForCash2(instrument2, price, quantity) {
    return new Decimal(quantity);
  }
  function calculateForCrypto2(instrument2, price, quantity) {
    return price.multiply(quantity);
  }
  function calculateForEquity2(instrument2, price, quantity) {
    return price.multiply(quantity);
  }
  function calculateForEquityOption2(instrument2, price, quantity) {
    const priceMultiplier = instrument2.option.multiplier;
    return price.multiply(priceMultiplier).multiply(quantity);
  }
  function calculateForFund2(instrument2, price, quantity) {
    return price.multiply(quantity);
  }
  function calculateForFuture2(instrument2, price, quantity) {
    const minimumTick = instrument2.future.tick;
    const minimumTickValue = instrument2.future.value;
    return price.divide(minimumTick).multiply(minimumTickValue).multiply(quantity);
  }
  function calculateForFutureOption2(instrument2, price, quantity) {
    const minimumTick = instrument2.option.tick;
    const minimumTickValue = instrument2.option.value;
    return price.divide(minimumTick).multiply(minimumTickValue).multiply(quantity);
  }
  function calculateForOther2(instrument2, price, quantity) {
    return price.multiply(quantity);
  }
  var calculators2 = /* @__PURE__ */ new Map();
  calculators2.set(InstrumentType.CASH, calculateForCash2);
  calculators2.set(InstrumentType.CRYPTO, calculateForCrypto2);
  calculators2.set(InstrumentType.EQUITY, calculateForEquity2);
  calculators2.set(InstrumentType.EQUITY_OPTION, calculateForEquityOption2);
  calculators2.set(InstrumentType.FUND, calculateForFund2);
  calculators2.set(InstrumentType.FUTURE, calculateForFuture2);
  calculators2.set(InstrumentType.FUTURE_OPTION, calculateForFutureOption2);
  calculators2.set(InstrumentType.OTHER, calculateForOther2);

  // test/specs/calculators/ValuationCalculatorSpec.js
  describe("When calculating the value of a cash", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.CASH };
    });
    it("$100 should equal $100 (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 0, 100).toFloat()).toEqual(100);
    });
    it("$100 should equal $100 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, 0, new Decimal(100)).toFloat()).toEqual(100);
    });
    it("$100 valued at an undefined price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, void 0, 100)).toBe(null);
    });
    it("$100 shares at a null price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, null, 100)).toBe(null);
    });
  });
  describe("When calculating the value of an equity", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.EQUITY };
    });
    it("100 shares (long) @ $17.50 should equal $1,750 (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 17.5, 100).toFloat()).toEqual(1750);
    });
    it("100 shares (long) @ $17.50 should equal $1,750 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(17.5), new Decimal(100)).toFloat()).toEqual(1750);
    });
    it("100 shares (long) @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(100)).toFloat()).toEqual(0);
    });
    it("50 shares (short) @ $17.50 should equal ($875) (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 17.5, -50).toFloat()).toEqual(-875);
    });
    it("50 shares (short) @ $17.50 should equal ($875) (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(17.5), new Decimal(-50)).toFloat()).toEqual(-875);
    });
    it("50 shares (short) @ $0 should equal 0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(-50)).toFloat()).toEqual(0);
    });
    it("100 shares (long) valued at an undefined price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, void 0, 100)).toBe(null);
    });
    it("100 shares (long) valued at a null price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, null, 100)).toBe(null);
    });
  });
  describe("When calculating the value of an equity option (with a multiplier of 100)", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.EQUITY_OPTION, option: { multiplier: 100 } };
    });
    it("2 contracts (long) @ $1.75 should equal $350 (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 1.75, 2).toFloat()).toEqual(350);
    });
    it("2 contracts (long) @ $1.75 should equal $350 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(1.75), new Decimal(2)).toFloat()).toEqual(350);
    });
    it("2 contracts (long) @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(2)).toFloat()).toEqual(0);
    });
    it("2 contracts (short) @ $1.75 should equal ($350) (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 1.75, -2).toFloat()).toEqual(-350);
    });
    it("2 contracts (short) @ $1.75 should equal ($350) (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(1.75), new Decimal(-2)).toFloat()).toEqual(-350);
    });
    it("2 contracts (short) @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(-2)).toFloat()).toEqual(0);
    });
    it("2 contracts (long) valued at an undefined price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, void 0, 2)).toBe(null);
    });
    it("2 contracts (long) valued at a null price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, null, 2)).toBe(null);
    });
  });
  describe("When calculating the value of a fund", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.FUND };
    });
    it("100 units @ $17.50 should equal $1,750 (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 17.5, 100).toFloat()).toEqual(1750);
    });
    it("100 units @ $17.50 should equal $1,750 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(17.5), new Decimal(100)).toFloat()).toEqual(1750);
    });
    it("100 units @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(100)).toFloat()).toEqual(0);
    });
    it("100 units valued at an undefined price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, void 0, 100)).toBe(null);
    });
    it("100 units valued at a null price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, null, 100)).toBe(null);
    });
  });
  describe("When calculating the value of a future (with a minimum tick of 0.25 tick, and each tick valued at $12.50 each)", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.FUTURE, future: { tick: 0.25, value: 12.5 } };
    });
    it("3 contracts (long) @ $461.75 should equal $69,262.50 (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 461.75, 3).toFloat()).toEqual(69262.5);
    });
    it("3 contracts (long) @ $461.75 should equal $69,262.50 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(461.75), new Decimal(3)).toFloat()).toEqual(69262.5);
    });
    it("3 contracts (long) @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(3)).toFloat()).toEqual(0);
    });
    it("3 contracts (short) @ $461.75 should equal ($69,262.50) (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 461.75, -3).toFloat()).toEqual(-69262.5);
    });
    it("3 contracts (short) @ $461.75 should equal ($69,262.50) (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(461.75), new Decimal(-3)).toFloat()).toEqual(-69262.5);
    });
    it("3 contracts (short) @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(-3)).toFloat()).toEqual(0);
    });
    it("3 contracts (long) valued at an undefined price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, void 0, 3)).toBe(null);
    });
    it("3 contracts (long) valued at a null price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, null, 3)).toBe(null);
    });
  });
  describe("When calculating the value of a futures option (with a minimum tick of 0.125 tick, and each tick valued at $6.5 each)", () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.FUTURE_OPTION, option: { tick: 0.125, value: 6.5 } };
    });
    it("5 contracts (long) @ $20.75 should equal $5,395.00 (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 20.75, 5).toFloat()).toEqual(5395);
    });
    it("5 contracts (long) @ $20.75 should equal $5,395.00 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(20.75), new Decimal(5)).toFloat()).toEqual(5395);
    });
    it("5 contracts (long) @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(5)).toFloat()).toEqual(0);
    });
    it("5 contracts (short) @ $20.75 should equal ($5,395.00) (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 20.75, -5).toFloat()).toEqual(-5395);
    });
    it("5 contracts (short) @ $20.75 should equal ($5,395.00) (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(20.75), new Decimal(-5)).toFloat()).toEqual(-5395);
    });
    it("5 contracts (short) @ $0 should equal $0 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(0), new Decimal(-5)).toFloat()).toEqual(0);
    });
    it("5 contracts (long) valued at an undefined price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, void 0, 5)).toBe(null);
    });
    it("5 contracts (long) valued at a null price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, null, 5)).toBe(null);
    });
  });
  describe('When calculating the value of an "other" item"', () => {
    "use strict";
    let instrument2;
    beforeEach(() => {
      instrument2 = { type: InstrumentType.OTHER };
    });
    it("4 units @ $200,000 should equal $800,000 (using numbers)", () => {
      expect(ValuationCalculator.calculate(instrument2, 2e5, 4).toFloat()).toEqual(8e5);
    });
    it("4 units @ $200,000 should equal $1,750 (using decimals)", () => {
      expect(ValuationCalculator.calculate(instrument2, new Decimal(2e5), new Decimal(4)).toFloat()).toEqual(8e5);
    });
    it("4 units valued at an undefined price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, void 0, 4)).toBe(null);
    });
    it("4 units valued at a null price should return null", () => {
      expect(ValuationCalculator.calculate(instrument2, null, 4)).toBe(null);
    });
  });

  // test/specs/data/InstrumentTypeSpec.js
  describe("When generating an identifier for an other instrument", () => {
    "use strict";
    it("includes a version 4 UUID with the Barchart prefix", () => {
      const identifier = InstrumentType.generateIdentifier({ type: InstrumentType.OTHER });
      expect(identifier).toMatch(/^BARCHART-OTHER-[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/);
    });
  });

  // ../../node_modules/@barchart/common-js/lang/array.js
  function unique(a) {
    argumentIsArray(a, "a");
    return uniqueBy(a, (item) => item);
  }
  function uniqueBy(a, keySelector) {
    argumentIsArray(a, "a");
    return a.filter((item, index, array2) => {
      const key = keySelector(item);
      return array2.findIndex((candidate) => key === keySelector(candidate)) === index;
    });
  }
  function groupBy(a, keySelector) {
    argumentIsArray(a, "a");
    argumentIsRequired(keySelector, "keySelector", Function);
    return a.reduce((groups, item) => {
      const key = keySelector(item);
      if (!Object.prototype.hasOwnProperty.call(groups, key)) {
        groups[key] = [];
      }
      groups[key].push(item);
      return groups;
    }, {});
  }
  function dropLeft(a) {
    argumentIsArray(a, "a");
    let returnRef = Array.from(a);
    if (returnRef.length !== 0) {
      returnRef.shift();
    }
    return returnRef;
  }
  function first(a) {
    argumentIsArray(a, "a");
    let returnRef;
    if (a.length !== 0) {
      returnRef = a[0];
    } else {
      returnRef = void 0;
    }
    return returnRef;
  }
  function last(a) {
    argumentIsArray(a, "a");
    let returnRef;
    if (a.length !== 0) {
      returnRef = a[a.length - 1];
    } else {
      returnRef = void 0;
    }
    return returnRef;
  }
  function flatten(a, recursive) {
    argumentIsArray(a, "a");
    argumentIsOptional(recursive, "recursive", Boolean);
    const empty2 = [];
    let flat = empty2.concat.apply(empty2, a);
    if (recursive && flat.some((x) => array(x))) {
      flat = flatten(flat, true);
    }
    return flat;
  }
  function difference(a, b) {
    return differenceBy(a, b, (item) => item);
  }
  function differenceBy(a, b, keySelector) {
    argumentIsArray(a, "a");
    argumentIsArray(b, "b");
    argumentIsRequired(keySelector, "keySelector", Function);
    const returnRef = [];
    a.forEach((candidate) => {
      const candidateKey = keySelector(candidate);
      const exclude = b.some((comparison) => candidateKey === keySelector(comparison));
      if (!exclude) {
        returnRef.push(candidate);
      }
    });
    return returnRef;
  }
  function remove(a, predicate) {
    argumentIsArray(a, "a");
    argumentIsRequired(predicate, "predicate", Function);
    const index = a.findIndex(predicate);
    const found = !(index < 0);
    if (found) {
      a.splice(index, 1);
    }
    return found;
  }

  // lib/data/PositionSummaryFrame.js
  var PositionSummaryFrame = class _PositionSummaryFrame extends Enum {
    #unique;
    #rangeCalculator;
    #startDateCalculator;
    #descriptionCalculator;
    constructor(code, description, unique2, rangeCalculator, startDateCalculator, descriptionCalculator) {
      super(code, description);
      argumentIsRequired(unique2, "unique", Boolean);
      argumentIsRequired(rangeCalculator, "rangeCalculator", Function);
      argumentIsRequired(startDateCalculator, "startDateCalculator", Function);
      argumentIsRequired(descriptionCalculator, "descriptionCalculator", Function);
      this.#unique = unique2;
      this.#rangeCalculator = rangeCalculator;
      this.#startDateCalculator = startDateCalculator;
      this.#descriptionCalculator = descriptionCalculator;
    }
    /**
     * If true, only one summary, of the given type, can exist for a
     * position. If false, multiple summaries, of the given type, can
     * exist for a position.
     *
     * @public
     * @returns {Boolean}
     */
    get unique() {
      return this.#unique;
    }
    /**
     * Returns a human-readable description of the frame, given
     * start and end dates.
     *
     * @public
     * @returns {PositionSummaryRange} range
     * @returns {String}
     */
    describeRange(range) {
      return this.#descriptionCalculator(range.start, range.end);
    }
    /**
     * Returns the most recent ranges for the frame.
     *
     * @public
     * @param {Number} periods
     * @returns {PositionSummaryRange[]}
     */
    getRecentRanges(periods) {
      const startDate = this.getStartDate(periods);
      const transaction = { date: startDate, snapshot: { open: Decimal.ONE } };
      return this.getRanges([transaction]);
    }
    /**
     * Returns the ranges for the set of {@link Transaction} objects.
     *
     * @public
     * @param {Transaction[]} transactions
     * @returns {PositionSummaryRange[]}
     */
    getRanges(transactions) {
      argumentIsArray(transactions, "transactions");
      return this.#rangeCalculator(getFilteredTransactions(transactions));
    }
    /**
     * Returns the range which contains a given date and all subsequent ranges.
     *
     * @public
     * @param {Day} date
     * @returns {PositionSummaryRange[]}
     */
    getRangesFromDate(date2) {
      argumentIsRequired(date2, "date", Day, "Day");
      const transaction = { date: date2, snapshot: { open: Decimal.ONE } };
      return this.getRanges([transaction]);
    }
    /**
     * Returns the range immediately prior to the range containing the
     * date supplied.
     *
     * @public
     * @param {Day} date
     * @param {Number} periods
     * @returns {PositionSummaryRange[]}
     */
    getPriorRanges(date2, periods) {
      argumentIsRequired(date2, "date", Day, "Day");
      argumentIsRequired(periods, "periods", Number, "Number");
      const transactionOne = { date: this.getStartDate(periods - 1, date2), snapshot: { open: Decimal.ONE } };
      const transactionTwo = { date: date2, snapshot: { open: Decimal.ZERO } };
      return this.#rangeCalculator([transactionOne, transactionTwo]);
    }
    /**
     * Returns the start date for a frame, a given number of periods ago.
     *
     * @public
     * @param {Number} periods
     * @param {Day=} start
     * @returns {Day}
     */
    getStartDate(periods, start) {
      argumentIsRequired(periods, "periods", Number);
      argumentIsOptional(start, "start", Day, "Day");
      return this.#startDateCalculator(periods, start);
    }
    /**
     * A summary for a calendar year.
     *
     * @public
     * @static
     * @returns {PositionSummaryFrame}
     */
    static get YEARLY() {
      return yearly;
    }
    /**
     * A summary for a quarter.
     *
     * @public
     * @static
     * @returns {PositionSummaryFrame}
     */
    static get QUARTERLY() {
      return quarterly;
    }
    /**
     * A summary for a calendar month.
     *
     * @public
     * @static
     * @returns {PositionSummaryFrame}
     */
    static get MONTHLY() {
      return monthly;
    }
    /**
     * A summary for the current week (to date).
     *
     * @public
     * @static
     * @returns {PositionSummaryFrame}
     */
    static get WTD() {
      return wtd;
    }
    /**
     * A summary for the current month (to date).
     *
     * @public
     * @static
     * @returns {PositionSummaryFrame}
     */
    static get MTD() {
      return mtd;
    }
    /**
     * A summary the current year (to date).
     *
     * @public
     * @static
     * @returns {PositionSummaryFrame}
     */
    static get YTD() {
      return ytd;
    }
    /**
     * Returns the {@link PositionSummaryFrame} instance that matches the code
     * provided.
     *
     * @public
     * @static
     * @param {String} code
     * @returns {PositionSummaryFrame|null}
     */
    static parse(code) {
      return Enum.fromCode(_PositionSummaryFrame, code);
    }
    toString() {
      return `[PositionSummaryFrame (code=${this.code})]`;
    }
  };
  var yearly = new PositionSummaryFrame("YEARLY", "year", false, getYearlyRanges, getYearlyStartDate, getYearlyRangeDescription);
  var quarterly = new PositionSummaryFrame("QUARTERLY", "quarter", false, getQuarterlyRanges, getQuarterlyStartDate, getQuarterlyRangeDescription);
  var monthly = new PositionSummaryFrame("MONTHLY", "month", false, getMonthlyRanges, getMonthlyStartDate, getMonthlyRangeDescription);
  var wtd = new PositionSummaryFrame("WTD", "week-to-date", true, getWeekToDateRanges, getWeekToDateStartDate, getWeekToDateRangeDescription);
  var mtd = new PositionSummaryFrame("MTD", "month-to-date", true, getMonthToDateRanges, getMonthlyStartDate, getMonthToDateRangeDescription);
  var ytd = new PositionSummaryFrame("YTD", "year-to-date", true, getYearToDateRanges, getYearToDateStartDate, getYearToDateRangeDescription);
  function getRange(start, end) {
    return { start, end };
  }
  function getYearlyRanges(transactions) {
    const ranges = [];
    if (transactions.length !== 0) {
      const first2 = first(transactions);
      const last3 = last(transactions);
      const firstDate = first2.date;
      let lastYear;
      if (last3.snapshot.open.getIsZero()) {
        lastYear = last3.date.year + 1;
      } else {
        lastYear = Day.getToday().year;
      }
      for (let end = new Day(firstDate.year, 12, 31); end.year < lastYear; end = end.addYears(1)) {
        ranges.push(getRange(end.subtractYears(1), end));
      }
    }
    return ranges;
  }
  function getQuarterlyRanges(transactions) {
    return [];
  }
  function getMonthlyRanges(transactions) {
    const ranges = [];
    if (transactions.length !== 0) {
      const today = Day.getToday();
      const first2 = first(transactions);
      const last3 = last(transactions);
      const firstDate = first2.date;
      let lastDate;
      if (last3.snapshot.open.getIsZero()) {
        lastDate = last3.date;
      } else {
        lastDate = today;
      }
      if (today.month === lastDate.month && today.year === lastDate.year) {
        lastDate = lastDate.subtractMonths(1);
      }
      lastDate = lastDate.getEndOfMonth();
      for (let end = firstDate.getEndOfMonth(); !end.getIsAfter(lastDate); end = end.addMonths(1).getEndOfMonth()) {
        ranges.push(getRange(end.subtractMonths(1).getEndOfMonth(), end));
      }
    }
    return ranges;
  }
  function getYearToDateRanges(transactions) {
    const ranges = [];
    if (transactions.length !== 0) {
      const last3 = last(transactions);
      const currentYear = Day.getToday().year;
      if (!last3.snapshot.open.getIsZero() || last3.date.year === currentYear) {
        let end = new Day(currentYear, 12, 31);
        let start = end.subtractYears(1);
        ranges.push(getRange(start, end));
      }
    }
    return ranges;
  }
  function getWeekToDateRanges(transactions) {
    const ranges = [];
    if (transactions.length !== 0) {
      const last3 = last(transactions);
      const start = getWeekToDateStartDate(0);
      const end = start.addDays(7);
      if (!last3.snapshot.open.getIsZero() || last3.date.getIsAfter(start) && !last3.date.getIsAfter(end)) {
        ranges.push(getRange(start, end));
      }
    }
    return ranges;
  }
  function getMonthToDateRanges(transactions) {
    const ranges = [];
    if (transactions.length !== 0) {
      const last3 = last(transactions);
      const start = getMonthlyStartDate(0);
      const end = start.addMonths(1).getEndOfMonth();
      if (!last3.snapshot.open.getIsZero() || last3.date.getIsAfter(start) && !last3.date.getIsAfter(end)) {
        ranges.push(getRange(start, end));
      }
    }
    return ranges;
  }
  function getYearlyStartDate(periods, date2) {
    const today = date2 || Day.getToday();
    return today.subtractMonths(today.month - 1).subtractDays(today.day).subtractYears(periods);
  }
  function getQuarterlyStartDate(periods, date2) {
    return null;
  }
  function getMonthlyStartDate(periods, date2) {
    const today = date2 || Day.getToday();
    return today.subtractMonths(periods).subtractDays(today.day);
  }
  function getYearToDateStartDate(periods, date2) {
    return null;
  }
  function getWeekToDateStartDate(periods, date2) {
    const today = date2 || Day.getToday();
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let daysSinceSunday = dayNames.indexOf(today.getName());
    if (daysSinceSunday === 0) {
      daysSinceSunday = 7;
    }
    return today.subtractDays(daysSinceSunday + periods * 7);
  }
  function getYearlyRangeDescription(start, end) {
    return `Year ended ${end.format()}`;
  }
  function getQuarterlyRangeDescription(start, end) {
    return "";
  }
  function getMonthlyRangeDescription(start, end) {
    return `Month ended ${end.format()}`;
  }
  function getYearToDateRangeDescription(start, end) {
    return `${end.year.toString()} YTD`;
  }
  function getWeekToDateRangeDescription(start, end) {
    return `Week ended ${end.format()} (to date)`;
  }
  function getMonthToDateRangeDescription(start, end) {
    return `${end.year.toString()}-${end.month.toString()} MTD`;
  }
  function getFilteredTransactions(transactions) {
    return transactions.reduce((filtered, transaction) => {
      if (!transaction.snapshot.open.getIsZero() || transaction.type.closing) {
        filtered.push(transaction);
      }
      return filtered;
    }, []);
  }

  // test/specs/data/PositionSummaryFrameSpec.js
  describe("After the PositionSummaryFrame enumeration is initialized", () => {
    "use strict";
    function formatRange(range) {
      return {
        end: range.end.format(),
        start: range.start.format()
      };
    }
    describe("and yearly position summary ranges are processed for a transaction set that does not close", () => {
      let ranges;
      beforeEach(() => {
        let getFullYear = Date.prototype.getFullYear;
        Date.prototype.getFullYear = () => {
          return 2021;
        };
        const transactions = [
          {
            date: new Day(2015, 10, 20),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2016, 11, 21),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          }
        ];
        ranges = PositionSummaryFrame.YEARLY.getRanges(transactions);
        Date.prototype.getFullYear = getFullYear;
      });
      it("should have six ranges (assuming the current year is 2021)", () => {
        expect(ranges.length).toEqual(6);
      });
      it("the first range should be from 12-31-2014 to 12-31-2015", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2015-12-31", start: "2014-12-31" });
      });
      it("the second range should be from 12-31-2015 to 12-31-2016", () => {
        expect(formatRange(ranges[1])).toEqual({ end: "2016-12-31", start: "2015-12-31" });
      });
      it("the third range should be from 12-31-2016 to 12-31-2017", () => {
        expect(formatRange(ranges[2])).toEqual({ end: "2017-12-31", start: "2016-12-31" });
      });
      it("the fourth range should be from 12-31-2017 to 12-31-2018", () => {
        expect(formatRange(ranges[3])).toEqual({ end: "2018-12-31", start: "2017-12-31" });
      });
      it("the fifth range should be from 12-31-2018 to 12-31-2019", () => {
        expect(formatRange(ranges[4])).toEqual({ end: "2019-12-31", start: "2018-12-31" });
      });
    });
    describe("and yearly position summary ranges are processed for a transaction set closes the same year", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2015, 10, 20),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2015, 11, 21),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          }
        ];
        ranges = PositionSummaryFrame.YEARLY.getRanges(transactions);
      });
      it("should have one range", () => {
        expect(ranges.length).toEqual(1);
      });
      it("the first range should be from 12-31-2014 to 12-31-2015", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2015-12-31", start: "2014-12-31" });
      });
    });
    describe("and yearly position summary ranges are processed for a transaction set closes the next year", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2015, 10, 20),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2016, 11, 21),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          }
        ];
        ranges = PositionSummaryFrame.YEARLY.getRanges(transactions);
      });
      it("should have two ranges", () => {
        expect(ranges.length).toEqual(2);
      });
      it("the first range should be from 12-31-2014 to 12-31-2015", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2015-12-31", start: "2014-12-31" });
      });
      it("the second range should be from 12-31-2015 to 12-31-2016", () => {
        expect(formatRange(ranges[1])).toEqual({ end: "2016-12-31", start: "2015-12-31" });
      });
    });
    describe("and yearly position summary ranges are processed for a transaction set that opens in 2015 and closes in 2017", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2015, 10, 20),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2017, 11, 21),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          }
        ];
        ranges = PositionSummaryFrame.YEARLY.getRanges(transactions);
      });
      it("should have three ranges", () => {
        expect(ranges.length).toEqual(3);
      });
      it("the first range should be from 12-31-2014 to 12-31-2015", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2015-12-31", start: "2014-12-31" });
      });
      it("the second range should be from 12-31-2015 to 12-31-2016", () => {
        expect(formatRange(ranges[1])).toEqual({ end: "2016-12-31", start: "2015-12-31" });
      });
      it("the third range should be from 12-31-2015 to 12-31-2016", () => {
        expect(formatRange(ranges[2])).toEqual({ end: "2017-12-31", start: "2016-12-31" });
      });
    });
    describe("and yearly position summary ranges are processed for a transaction set that opens in 2015 and closes in 2016, but has after-the-fact superfluous valuations in 2017 and 2018", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2015, 10, 20),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2016, 11, 21),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          },
          {
            date: new Day(2017, 11, 21),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.VALUATION
          },
          {
            date: new Day(2017, 11, 21),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.VALUATION
          }
        ];
        ranges = PositionSummaryFrame.YEARLY.getRanges(transactions);
      });
      it("should have two ranges", () => {
        expect(ranges.length).toEqual(2);
      });
      it("the first range should be from 12-31-2014 to 12-31-2015", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2015-12-31", start: "2014-12-31" });
      });
      it("the second range should be from 12-31-2015 to 12-31-2016", () => {
        expect(formatRange(ranges[1])).toEqual({ end: "2016-12-31", start: "2015-12-31" });
      });
    });
    describe("and yearly position summary ranges are processed for a transaction set that opens in the current year", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: Day.getToday(),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          }
        ];
        ranges = PositionSummaryFrame.YEARLY.getRanges(transactions);
      });
      it("should have zero ranges", () => {
        expect(ranges.length).toEqual(0);
      });
    });
    describe("and monthly position summary ranges are processed for a transaction set that does not close", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2018, 12, 20),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2019, 2, 21),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          }
        ];
        ranges = PositionSummaryFrame.MONTHLY.getRanges(transactions);
      });
      it("should have at least two ranges", () => {
        expect(ranges.length > 1).toEqual(true);
      });
      it("the first range should be from 11-30-2018 to 12-31-2018", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2018-12-31", start: "2018-11-30" });
      });
      it("the last range should be for the previous month", () => {
        const today = Day.getToday();
        expect(formatRange(ranges[ranges.length - 1])).toEqual({
          end: today.subtractMonths(1).getEndOfMonth().format(),
          start: today.subtractMonths(2).getEndOfMonth().format()
        });
      });
    });
    describe("and monthly position summary ranges are processed for a transaction set closes the same month", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2018, 12, 1),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2018, 12, 31),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          }
        ];
        ranges = PositionSummaryFrame.MONTHLY.getRanges(transactions);
      });
      it("should have one range", () => {
        expect(ranges.length).toEqual(1);
      });
      it("the first range should be from 11-30-2018 to 12-31-2018", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2018-12-31", start: "2018-11-30" });
      });
    });
    describe("and monthly position summary ranges are processed for a transaction set closes the next month", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2015, 10, 20),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2015, 11, 20),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          }
        ];
        ranges = PositionSummaryFrame.MONTHLY.getRanges(transactions);
      });
      it("should have two ranges", () => {
        expect(ranges.length).toEqual(2);
      });
      it("the first range should be from 09-30-2015 to 10-31-2015", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2015-10-31", start: "2015-09-30" });
      });
      it("the second range should be from 10-31-2015 to 11-30-2015", () => {
        expect(formatRange(ranges[1])).toEqual({ end: "2015-11-30", start: "2015-10-31" });
      });
    });
    describe("and monthly position summary ranges are processed for a transaction set that opens in the current month", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: Day.getToday(),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          }
        ];
        ranges = PositionSummaryFrame.MONTHLY.getRanges(transactions);
      });
      it("should have zero ranges", () => {
        expect(ranges.length).toEqual(0);
      });
    });
    describe("and a year-to-date position summary ranges are processed for a transaction set that closed in 2017", () => {
      let ranges;
      beforeEach(() => {
        const transactions = [
          {
            date: new Day(2017, 1, 1),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2017, 1, 2),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          }
        ];
        ranges = PositionSummaryFrame.YTD.getRanges(transactions);
      });
      it("should have no ranges", () => {
        expect(ranges.length).toEqual(0);
      });
    });
    describe("and a year-to-date position summary ranges are processed for a transaction set that opened last year and has not yet closed (assuming its 2021)", () => {
      let ranges;
      beforeEach(() => {
        let getFullYear = Date.prototype.getFullYear;
        Date.prototype.getFullYear = () => {
          return 2021;
        };
        const transactions = [
          {
            date: new Day(2019, 1, 1),
            snapshot: {
              open: new Decimal(100)
            },
            type: TransactionType.BUY
          }
        ];
        ranges = PositionSummaryFrame.YTD.getRanges(transactions);
        Date.prototype.getFullYear = getFullYear;
      });
      it("should have one range", () => {
        expect(ranges.length).toEqual(1);
      });
      it("the first range should be from 12-31-2020 to 12-31-2021", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2021-12-31", start: "2020-12-31" });
      });
    });
    describe("and a year-to-date position summary ranges are processed for a transaction set that that opened and closed in 2020", () => {
      let ranges;
      beforeEach(() => {
        let getFullYear = Date.prototype.getFullYear;
        Date.prototype.getFullYear = () => {
          return 2021;
        };
        const transactions = [
          {
            date: new Day(2021, 1, 1),
            snapshot: {
              open: new Decimal(1)
            },
            type: TransactionType.BUY
          },
          {
            date: new Day(2021, 1, 2),
            snapshot: {
              open: new Decimal(0)
            },
            type: TransactionType.SELL
          }
        ];
        ranges = PositionSummaryFrame.YTD.getRanges(transactions);
        Date.prototype.getFullYear = getFullYear;
      });
      it("should have one range", () => {
        expect(ranges.length).toEqual(1);
      });
      it("the first range should be from 12-31-2020 to 12-31-2021", () => {
        expect(formatRange(ranges[0])).toEqual({ end: "2021-12-31", start: "2020-12-31" });
      });
    });
    describe("and getting the start date for yearly frames", () => {
      describe("for one year ago", () => {
        let start;
        let today;
        beforeEach(() => {
          start = PositionSummaryFrame.YEARLY.getStartDate(1);
          today = /* @__PURE__ */ new Date();
        });
        it("should be in December", () => {
          expect(start.month).toEqual(12);
        });
        it("should be on the 31st", () => {
          expect(start.day).toEqual(31);
        });
        it("should be two years ago", () => {
          expect(start.year).toEqual(today.getFullYear() - 2);
        });
      });
      describe("for two years ago", () => {
        let start;
        let today;
        beforeEach(() => {
          start = PositionSummaryFrame.YEARLY.getStartDate(2);
          today = /* @__PURE__ */ new Date();
        });
        it("should be in December", () => {
          expect(start.month).toEqual(12);
        });
        it("should be on the 31st", () => {
          expect(start.day).toEqual(31);
        });
        it("should be three years ago", () => {
          expect(start.year).toEqual(today.getFullYear() - 3);
        });
      });
    });
    describe("and recent ranges are calculated", () => {
      let todayYear;
      let todayMonth;
      let todayDay;
      beforeEach(() => {
        const today = /* @__PURE__ */ new Date();
        todayYear = today.getFullYear();
        todayMonth = today.getMonth() + 1;
        todayDay = today.getDate();
      });
      describe("the most recent YTD frame", () => {
        let ranges;
        beforeEach(() => {
          ranges = PositionSummaryFrame.YTD.getRecentRanges(0);
        });
        it("should contain one range", () => {
          expect(ranges.length).toEqual(1);
        });
        it("the range should begin at the end of last year", () => {
          expect(ranges[0].start.format()).toEqual(`${todayYear - 1}-12-31`);
        });
        it("the range should end at the end of this year", () => {
          expect(ranges[0].end.format()).toEqual(`${todayYear}-12-31`);
        });
      });
      describe("the three most recent YEARLY frames", () => {
        let ranges;
        beforeEach(() => {
          ranges = PositionSummaryFrame.YEARLY.getRecentRanges(2);
        });
        it("should contain three range", () => {
          expect(ranges.length).toEqual(3);
        });
        it("the first range should begin at the end of this year (minus three years)", () => {
          expect(ranges[0].start.format()).toEqual(`${todayYear - 4}-12-31`);
        });
        it("the first range should end at the end of this year (minus two years)", () => {
          expect(ranges[0].end.format()).toEqual(`${todayYear - 3}-12-31`);
        });
        it("the second range should begin at the end of this year (minus two years)", () => {
          expect(ranges[1].start.format()).toEqual(`${todayYear - 3}-12-31`);
        });
        it("the second range should end at the end of this year (minus one years)", () => {
          expect(ranges[1].end.format()).toEqual(`${todayYear - 2}-12-31`);
        });
        it("the third range should begin at the end of the year before last", () => {
          expect(ranges[2].start.format()).toEqual(`${todayYear - 2}-12-31`);
        });
        it("the third range should end at the end of last year", () => {
          expect(ranges[2].end.format()).toEqual(`${todayYear - 1}-12-31`);
        });
      });
    });
    describe("and current to-date frame boundaries are calculated", () => {
      const thursday = new Day(2026, 7, 16);
      const createClosedTransactions = (closingDate) => [
        {
          date: closingDate.subtractDays(1),
          snapshot: { open: Decimal.ONE },
          type: TransactionType.BUY
        },
        {
          date: closingDate,
          snapshot: { open: Decimal.ZERO },
          type: TransactionType.SELL
        }
      ];
      it("the WTD frame should use the prior Sunday as its opening boundary", () => {
        const start = PositionSummaryFrame.WTD.getStartDate(0, thursday);
        expect(start.format()).toEqual("2026-07-12");
      });
      it("the WTD frame should keep Sunday in the week that just ended", () => {
        const start = PositionSummaryFrame.WTD.getStartDate(0, new Day(2026, 7, 19));
        expect(start.format()).toEqual("2026-07-12");
      });
      it("the WTD range should cover Monday through Sunday", () => {
        const today = Day.getToday();
        const ranges = PositionSummaryFrame.WTD.getRangesFromDate(today);
        const start = PositionSummaryFrame.WTD.getStartDate(0, today);
        expect(formatRange(ranges[0])).toEqual({ end: start.addDays(7).format(), start: start.format() });
      });
      it("the WTD frame should exclude a position closed on its opening boundary", () => {
        const start = PositionSummaryFrame.WTD.getStartDate(0);
        const ranges = PositionSummaryFrame.WTD.getRanges(createClosedTransactions(start));
        expect(ranges.length).toEqual(0);
      });
      it("the MTD frame should use the prior month end as its opening boundary", () => {
        const start = PositionSummaryFrame.MTD.getStartDate(0, thursday);
        expect(start.format()).toEqual("2026-06-30");
      });
      it("the MTD range should end at the current month end", () => {
        const today = Day.getToday();
        const ranges = PositionSummaryFrame.MTD.getRangesFromDate(today);
        const start = PositionSummaryFrame.MTD.getStartDate(0, today);
        expect(formatRange(ranges[0])).toEqual({ end: today.getEndOfMonth().format(), start: start.format() });
      });
      it("the MTD frame should exclude a position closed on its opening boundary", () => {
        const start = PositionSummaryFrame.MTD.getStartDate(0);
        const ranges = PositionSummaryFrame.MTD.getRanges(createClosedTransactions(start));
        expect(ranges.length).toEqual(0);
      });
      it("should parse the new frame codes", () => {
        expect({
          mtd: PositionSummaryFrame.parse("MTD"),
          wtd: PositionSummaryFrame.parse("WTD")
        }).toEqual({
          mtd: PositionSummaryFrame.MTD,
          wtd: PositionSummaryFrame.WTD
        });
      });
    });
    describe("and prior ranges are calculated", () => {
      describe("for YEARLY ranges", () => {
        describe("from 2017-10-10, including one previous ranges", () => {
          let ranges;
          beforeEach(() => {
            ranges = PositionSummaryFrame.YEARLY.getPriorRanges(new Day(2015, 4, 20), 1);
          });
          it("should return two ranges", () => {
            expect(ranges.length).toEqual(2);
          });
          it("the first range should begin on 2013-12-31", () => {
            expect(ranges[0].start.getIsEqual(new Day(2013, 12, 31))).toEqual(true);
          });
          it("the first range should end on 2014-12-31", () => {
            expect(ranges[0].end.getIsEqual(new Day(2014, 12, 31))).toEqual(true);
          });
          it("the second range should begin on 2014-12-31", () => {
            expect(ranges[1].start.getIsEqual(new Day(2014, 12, 31))).toEqual(true);
          });
          it("the second range should end on 2015-12-31", () => {
            expect(ranges[1].end.getIsEqual(new Day(2015, 12, 31))).toEqual(true);
          });
        });
      });
    });
  });

  // test/specs/data/TransactionTypeSpec.js
  describe("When transaction types identify dividend income", () => {
    "use strict";
    it("cash dividends should be identified", () => {
      expect(TransactionType.DIVIDEND.dividend).toBe(true);
    });
    it("reinvested dividends should be identified", () => {
      expect(TransactionType.DIVIDEND_REINVEST.dividend).toBe(true);
    });
    it("cash distributions should be identified", () => {
      expect(TransactionType.DISTRIBUTION_CASH.dividend).toBe(true);
    });
    it("reinvested distributions should be identified", () => {
      expect(TransactionType.DISTRIBUTION_REINVEST.dividend).toBe(true);
    });
    it("stock dividends should not be identified as dividend income", () => {
      expect(TransactionType.DIVIDEND_STOCK.dividend).toBe(false);
    });
    it("unit distributions should not be identified as dividend income", () => {
      expect(TransactionType.DISTRIBUTION_FUND.dividend).toBe(false);
    });
  });

  // lib/data/PositionDirection.js
  var PositionDirection = class _PositionDirection extends Enum {
    #sign;
    constructor(code, description, sign) {
      super(code, description);
      argumentIsRequired(sign, "sign", String);
      this.#sign = sign;
    }
    /**
     * A description of the positiveness or negativeness of the size of the
     * position.
     *
     * @public
     * @returns {String}
     */
    get sign() {
      return this.#sign;
    }
    /**
     * Indicates if the position size is positive (i.e. {@link PositionDirection#LONG}).
     *
     * @public
     * @returns {boolean}
     */
    get positive() {
      return this === long;
    }
    /**
     * Indicates if the position size is negative (i.e. {@link PositionDirection#SHORT}).
     *
     * @public
     * @returns {boolean}
     */
    get negative() {
      return this === short;
    }
    /**
     * Indicates if the position size is zero (i.e. {@link PositionDirection#LONG} or
     * {@link PositionDirection#SHORT}).
     *
     * @public
     * @returns {boolean}
     */
    get open() {
      return this !== even;
    }
    /**
     * Indicates if the position size is zero (i.e. {@link PositionDirection#EVEN}).
     *
     * @public
     * @returns {boolean}
     */
    get closed() {
      return this === even;
    }
    /**
     * A positive quantity position.
     *
     * @public
     * @static
     * @returns {PositionDirection}
     */
    static get LONG() {
      return long;
    }
    /**
     * A positive quantity position.
     *
     * @public
     * @static
     * @returns {PositionDirection}
     */
    static get SHORT() {
      return short;
    }
    /**
     * A zero quantity position.
     *
     * @public
     * @static
     * @returns {PositionDirection}
     */
    static get EVEN() {
      return even;
    }
    /**
     * @public
     * @static
     * @param {String} code
     * @returns {PositionDirection|null}
     */
    static parse(code) {
      return Enum.fromCode(_PositionDirection, code);
    }
    /**
     * Given an open quantity, returns a {@link PositionDirection} that
     * describes the quantity.
     *
     * @public
     * @static
     * @param {Decimal} open
     * @returns {PositionDirection}
     */
    static for(open2) {
      argumentIsRequired(open2, "open", Decimal, "Decimal");
      if (open2.getIsPositive()) {
        return long;
      } else if (open2.getIsNegative()) {
        return short;
      } else {
        return even;
      }
    }
    toString() {
      return `[PositionDirection (code=${this.code})]`;
    }
  };
  var long = new PositionDirection("LONG", "Long", "positive");
  var short = new PositionDirection("SHORT", "Short", "negative");
  var even = new PositionDirection("EVEN", "Even", "zero");

  // lib/data/TransactionValidator.js
  var TransactionValidator = class _TransactionValidator {
    constructor() {
    }
    /**
     * Determines the desired sequence number for a transaction.
     *
     * @public
     * @param {Object} transaction
     * @return {Number}
     */
    static getSortSequence(transaction) {
      let effective;
      if (number(transaction.resequence)) {
        effective = transaction.resequence;
      } else {
        effective = transaction.sequence;
      }
      return effective;
    }
    /**
     * Given an array of transactions, ensures that all sequence numbers and dates
     * are properly ordered.
     *
     * @public
     * @static
     * @param {Object[]} transactions
     * @param {Boolean=} strict
     * @returns {Boolean}
     */
    static validateOrder(transactions, strict) {
      return _TransactionValidator.getInvalidIndex(transactions, strict) < 0;
    }
    /**
     * Given an array of transactions, when transaction references are present, ensures
     * that no transactions within the set reference the same transaction.
     *
     * @public
     * @static
     * @param {Object[]} transactions
     * @returns {Boolean}
     */
    static validateReferences(transactions) {
      argumentIsArray(transactions, "transactions");
      const references = {};
      return transactions.every((t) => {
        let valid = true;
        if (object(t.reference) && string(t.reference.root) && string(t.reference.transaction)) {
          const root = t.reference.root;
          const transaction = t.reference.transaction;
          if (!Object.prototype.hasOwnProperty.call(references, root)) {
            references[root] = [];
          }
          const transactions2 = references[root];
          if (transactions2.some((t2) => t2 === transaction)) {
            valid = false;
          } else {
            transactions2.push(transaction);
          }
        }
        return valid;
      });
    }
    /**
     * Given an array of transactions, returns the index of the first transaction that with an invalid
     * sequence number or date.
     *
     * @public
     * @static
     * @param {Object[]} transactions
     * @param {Boolean=} strict
     * @returns {Number}
     */
    static getInvalidIndex(transactions, strict) {
      argumentIsArray(transactions, "transactions");
      argumentIsOptional(strict, "strict", Boolean);
      return transactions.findIndex((t, i, a) => t.sequence !== i + 1 || i !== 0 && t.date.getIsBefore(a[i - 1].date) || i !== 0 && boolean(strict) && strict && t.date.getIsEqual(a[i - 1].date) && t.type.sequence < a[i - 1].type.sequence);
    }
    /**
     * Given an array of transactions, returns the index of the first transaction that would cause an invalid direction switch.
     *
     * @public
     * @static
     * @param {Object[]} transactions
     * @param {InstrumentType} instrumentType
     * @param {Object=} position
     * @return {Number}
     */
    static getSwitchIndex(transactions, instrumentType, position2) {
      argumentIsArray(transactions, "transactions");
      argumentIsRequired(instrumentType, "instrumentType", InstrumentType, "InstrumentType");
      argumentIsOptional(position2, "position");
      let open2 = position2 ? position2.snapshot.open : Decimal.ZERO;
      let currentDirection = open2.getIsZero() ? null : PositionDirection.for(open2);
      return transactions.findIndex((t) => {
        let quantity = t.quantity.absolute();
        if (t.type.sale) {
          quantity = quantity.opposite();
        }
        const nextOpen = open2.add(quantity);
        const nextDirection = nextOpen.getIsZero() ? PositionDirection.EVEN : PositionDirection.for(nextOpen);
        const isValidSwitch = _TransactionValidator.validateDirectionSwitch(instrumentType, currentDirection, nextDirection);
        if (!isValidSwitch) {
          return true;
        }
        open2 = nextOpen;
        currentDirection = nextDirection;
        return false;
      });
    }
    /**
     * Given an array of transactions, returns the index of the first transaction that would violate position rules.
     *
     * @public
     * @static
     * @param {Object[]} transactions
     * @param {InstrumentType} instrumentType
     * @param {Object=} position
     * @return {Number}
     */
    static getPositionViolationIndex(transactions, instrumentType, position2) {
      argumentIsArray(transactions, "transactions");
      argumentIsRequired(instrumentType, "instrumentType", InstrumentType, "InstrumentType");
      argumentIsOptional(position2, "position");
      let open2 = position2 ? position2.snapshot.open : Decimal.ZERO;
      let currentDirection = open2.getIsZero() ? PositionDirection.EVEN : PositionDirection.for(open2);
      return transactions.findIndex((t) => {
        const quantity = t.quantity.absolute();
        const type = t.type;
        const validTypes = _TransactionValidator.getTransactionTypesFor(instrumentType, true, currentDirection);
        const isValidType = validTypes.includes(type);
        if (!isValidType) {
          return true;
        }
        const delta = type.sale ? quantity.opposite() : quantity;
        const nextOpen = open2.add(delta);
        const nextDirection = nextOpen.getIsZero() ? PositionDirection.EVEN : PositionDirection.for(nextOpen);
        open2 = nextOpen;
        currentDirection = nextDirection;
        return false;
      });
    }
    /**
    * Given an instrument type, returns all valid transaction types.
    *
    * @static
    * @public
    * @param {InstrumentType} instrumentType
    * @param {Boolean=} userInitiated
    * @param {PositionDirection=} currentDirection
    * @returns {TransactionType[]}
    */
    static getTransactionTypesFor(instrumentType, userInitiated, currentDirection) {
      argumentIsRequired(instrumentType, "instrumentType", InstrumentType, "InstrumentType");
      argumentIsOptional(userInitiated, "userInitiated", Boolean);
      let valid = validTransactionTypes[instrumentType.code] || [];
      if (userInitiated) {
        valid = valid.filter((data) => data.user === userInitiated);
      }
      if (currentDirection) {
        valid = valid.filter((data) => data.directions.some((d) => d === currentDirection));
      }
      return valid.map((d) => d.type);
    }
    /**
     * Returns transaction types which can be initiated by the user, regardless
     * of instrument type.
     *
     * @public
     * @static
     * @returns {TransactionType[]}
     */
    static getUserInitiatedTransactionTypes() {
      return unique(Object.keys(validTransactionTypes).reduce((types2, key) => {
        const instrumentTypes = validTransactionTypes[key];
        instrumentTypes.forEach((data) => {
          if (data.user) {
            types2.push(data.type);
          }
        });
        return types2;
      }, []));
    }
    /**
     * Determines if a transaction type is applicable to an instrument type.
     *
     * @static
     * @public
     * @param {InstrumentType} instrumentType
     * @param {TransactionType} transactionType
     * @param {Boolean=} userInitiated
     * @returns {Boolean}
     */
    static validateTransactionType(instrumentType, transactionType, userInitiated) {
      argumentIsRequired(transactionType, "transactionType", TransactionType, "TransactionType");
      const transactionTypes = _TransactionValidator.getTransactionTypesFor(instrumentType, userInitiated);
      return transactionTypes.some((t) => t === transactionType);
    }
    /**
     * Determines if a transaction type is valid as the first transaction of
     * a position.
     *
     * @public
     * @param {TransactionType} transactionType
     * @returns {Boolean}
     */
    static validateInitialTransactionType(transactionType) {
      return transactionType.initial;
    }
    /**
     * Determines if a position for a given instrument type can exist in
     * the given direction.
     *
     * @static
     * @public
     * @param {InstrumentType} instrumentType
     * @param {PositionDirection} direction
     * @returns {Boolean}
     */
    static validateDirection(instrumentType, direction) {
      argumentIsRequired(instrumentType, "instrumentType", InstrumentType, "InstrumentType");
      argumentIsRequired(direction, "direction", PositionDirection, "PositionDirection");
      return validDirections[instrumentType.code].some((d) => d === direction);
    }
    /**
     * Determines if the position switches direction and if the direction switch
     * is valid.
     *
     * @static
     * @public
     * @param {InstrumentType} instrumentType
     * @param {PositionDirection|null|undefined} currentDirection
     * @param {PositionDirection} proposedDirection
     * @returns {Boolean}
     */
    static validateDirectionSwitch(instrumentType, currentDirection, proposedDirection) {
      return currentDirection === null || instrumentType.canSwitchDirection || (currentDirection.closed || proposedDirection.closed || currentDirection.positive === proposedDirection.positive);
    }
    toString() {
      return "[TransactionValidator]";
    }
  };
  var validTransactionTypes = {};
  function associateTypes(instrumentType, transactionType, userInitiated, directions) {
    const instrumentTypeCode = instrumentType.code;
    if (!Object.prototype.hasOwnProperty.call(validTransactionTypes, instrumentTypeCode)) {
      validTransactionTypes[instrumentTypeCode] = [];
    }
    validTransactionTypes[instrumentTypeCode].push({ type: transactionType, user: userInitiated, directions: directions || [PositionDirection.LONG, PositionDirection.SHORT, PositionDirection.EVEN] });
  }
  associateTypes(InstrumentType.CRYPTO, TransactionType.BUY, true, [PositionDirection.LONG, PositionDirection.EVEN]);
  associateTypes(InstrumentType.CRYPTO, TransactionType.SELL, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.CRYPTO, TransactionType.SELL_SHORT, true, [PositionDirection.SHORT, PositionDirection.EVEN]);
  associateTypes(InstrumentType.CRYPTO, TransactionType.BUY_SHORT, true, [PositionDirection.SHORT]);
  associateTypes(InstrumentType.EQUITY, TransactionType.BUY, true, [PositionDirection.LONG, PositionDirection.EVEN]);
  associateTypes(InstrumentType.EQUITY, TransactionType.SELL, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.EQUITY, TransactionType.SELL_SHORT, true, [PositionDirection.SHORT, PositionDirection.EVEN]);
  associateTypes(InstrumentType.EQUITY, TransactionType.BUY_SHORT, true, [PositionDirection.SHORT]);
  associateTypes(InstrumentType.EQUITY, TransactionType.FEE, true, [PositionDirection.LONG, PositionDirection.SHORT]);
  associateTypes(InstrumentType.EQUITY, TransactionType.DIVIDEND, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.DIVIDEND_REINVEST, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.DIVIDEND_STOCK, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.SPLIT, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.DELIST, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.MERGER_OPEN, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.MERGER_CLOSE, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.SPINOFF, false);
  associateTypes(InstrumentType.EQUITY, TransactionType.SPINOFF_OPEN, false);
  associateTypes(InstrumentType.EQUITY_OPTION, TransactionType.BUY, true, [PositionDirection.LONG, PositionDirection.EVEN]);
  associateTypes(InstrumentType.EQUITY_OPTION, TransactionType.SELL, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.EQUITY_OPTION, TransactionType.SELL_SHORT, true, [PositionDirection.SHORT, PositionDirection.EVEN]);
  associateTypes(InstrumentType.EQUITY_OPTION, TransactionType.BUY_SHORT, true, [PositionDirection.SHORT]);
  associateTypes(InstrumentType.FUND, TransactionType.BUY, true, [PositionDirection.LONG, PositionDirection.EVEN]);
  associateTypes(InstrumentType.FUND, TransactionType.SELL, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.FUND, TransactionType.FEE, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.FUND, TransactionType.FEE_UNITS, false);
  associateTypes(InstrumentType.FUND, TransactionType.DISTRIBUTION_CASH, false);
  associateTypes(InstrumentType.FUND, TransactionType.DISTRIBUTION_REINVEST, false);
  associateTypes(InstrumentType.FUND, TransactionType.DISTRIBUTION_FUND, false);
  associateTypes(InstrumentType.FUND, TransactionType.SPLIT, false);
  associateTypes(InstrumentType.FUND, TransactionType.DELIST, false);
  associateTypes(InstrumentType.FUND, TransactionType.MERGER_OPEN, false);
  associateTypes(InstrumentType.FUND, TransactionType.MERGER_CLOSE, false);
  associateTypes(InstrumentType.FUND, TransactionType.SPINOFF, false);
  associateTypes(InstrumentType.FUND, TransactionType.SPINOFF_OPEN, false);
  associateTypes(InstrumentType.FUTURE, TransactionType.BUY, true, [PositionDirection.LONG, PositionDirection.EVEN]);
  associateTypes(InstrumentType.FUTURE, TransactionType.SELL, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.FUTURE, TransactionType.SELL_SHORT, true, [PositionDirection.SHORT, PositionDirection.EVEN]);
  associateTypes(InstrumentType.FUTURE, TransactionType.BUY_SHORT, true, [PositionDirection.SHORT]);
  associateTypes(InstrumentType.FUTURE_OPTION, TransactionType.BUY, true, [PositionDirection.LONG, PositionDirection.EVEN]);
  associateTypes(InstrumentType.FUTURE_OPTION, TransactionType.SELL, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.FUTURE_OPTION, TransactionType.SELL_SHORT, true, [PositionDirection.SHORT, PositionDirection.EVEN]);
  associateTypes(InstrumentType.FUTURE_OPTION, TransactionType.BUY_SHORT, true, [PositionDirection.SHORT]);
  associateTypes(InstrumentType.OTHER, TransactionType.BUY, true, [PositionDirection.LONG, PositionDirection.EVEN]);
  associateTypes(InstrumentType.OTHER, TransactionType.SELL, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.OTHER, TransactionType.INCOME, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.OTHER, TransactionType.FEE, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.OTHER, TransactionType.VALUATION, true, [PositionDirection.LONG]);
  associateTypes(InstrumentType.CASH, TransactionType.DEPOSIT, true);
  associateTypes(InstrumentType.CASH, TransactionType.WITHDRAWAL, true);
  associateTypes(InstrumentType.CASH, TransactionType.DEBIT, false);
  associateTypes(InstrumentType.CASH, TransactionType.CREDIT, false);
  var validDirections = {};
  function associateDirections(instrumentType, positionDirection) {
    const instrumentTypeCode = instrumentType.code;
    if (!Object.prototype.hasOwnProperty.call(validDirections, instrumentTypeCode)) {
      validDirections[instrumentTypeCode] = [];
    }
    validDirections[instrumentTypeCode].push(positionDirection);
  }
  associateDirections(InstrumentType.CRYPTO, PositionDirection.EVEN);
  associateDirections(InstrumentType.CRYPTO, PositionDirection.LONG);
  associateDirections(InstrumentType.CRYPTO, PositionDirection.SHORT);
  associateDirections(InstrumentType.EQUITY, PositionDirection.EVEN);
  associateDirections(InstrumentType.EQUITY, PositionDirection.LONG);
  associateDirections(InstrumentType.EQUITY, PositionDirection.SHORT);
  associateDirections(InstrumentType.EQUITY_OPTION, PositionDirection.EVEN);
  associateDirections(InstrumentType.EQUITY_OPTION, PositionDirection.LONG);
  associateDirections(InstrumentType.EQUITY_OPTION, PositionDirection.SHORT);
  associateDirections(InstrumentType.FUND, PositionDirection.EVEN);
  associateDirections(InstrumentType.FUND, PositionDirection.LONG);
  associateDirections(InstrumentType.FUTURE, PositionDirection.EVEN);
  associateDirections(InstrumentType.FUTURE, PositionDirection.LONG);
  associateDirections(InstrumentType.FUTURE, PositionDirection.SHORT);
  associateDirections(InstrumentType.FUTURE_OPTION, PositionDirection.EVEN);
  associateDirections(InstrumentType.FUTURE_OPTION, PositionDirection.LONG);
  associateDirections(InstrumentType.FUTURE_OPTION, PositionDirection.SHORT);
  associateDirections(InstrumentType.OTHER, PositionDirection.EVEN);
  associateDirections(InstrumentType.OTHER, PositionDirection.LONG);
  associateDirections(InstrumentType.CASH, PositionDirection.EVEN);
  associateDirections(InstrumentType.CASH, PositionDirection.LONG);
  associateDirections(InstrumentType.CASH, PositionDirection.SHORT);

  // test/specs/data/TransactionValidatorSpec.js
  describe("When validating transaction order", () => {
    "use strict";
    const build2 = (sequence, day, type) => {
      return { sequence, date: Day.parse(day), type: type || TransactionType.BUY };
    };
    it("An array of zero transactions should be valid", () => {
      expect(TransactionValidator.validateOrder([])).toEqual(true);
    });
    it("An array of transactions with ordered sequences, on the same day should be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-04-30"), build2(2, "2018-04-30"), build2(3, "2018-04-30")])).toEqual(true);
    });
    it("An array of transactions with ordered sequences, on the same day should be valid, where a dividend occurs last, should be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-04-30"), build2(2, "2018-04-30", TransactionType.DIVIDEND)])).toEqual(true);
    });
    it("An array of transactions with ordered sequences, on the same day should be valid, where a dividend occurs first, in strict mode, should not be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-04-30", TransactionType.DIVIDEND), build2(2, "2018-04-30")], true)).toEqual(false);
    });
    it("An array of transactions with ordered sequences, on the same day should be valid, where a dividend occurs first, in non-strict mode, should be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-04-30", TransactionType.DIVIDEND), build2(2, "2018-04-30")], false)).toEqual(true);
    });
    it("An array of transactions with ordered sequences, on the sequential days should be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-04-30"), build2(2, "2018-05-01"), build2(3, "2018-05-02", TransactionType.DIVIDEND)])).toEqual(true);
    });
    it("An array of transactions with ordered sequences (starting after one), on the same day should not be valid", () => {
      expect(TransactionValidator.validateOrder([build2(3, "2018-04-30"), build2(4, "2018-04-30"), build2(5, "2018-04-30")])).toEqual(false);
    });
    it("An array of transactions with duplicate sequences, on the same day should not be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-04-30"), build2(1, "2018-04-30")])).toEqual(false);
    });
    it("An array of transactions with with a gap in sequences, on the same day should not be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-04-30"), build2(3, "2018-04-30")])).toEqual(false);
    });
    it("An array of transactions with with a reversed sequences, on the same subsequent days should not be valid", () => {
      expect(TransactionValidator.validateOrder([build2(2, "2018-04-30"), build2(1, "2018-05-01")])).toEqual(false);
    });
    it("An array of transactions with ordered sequences, on the reversed days should not be valid", () => {
      expect(TransactionValidator.validateOrder([build2(1, "2018-05-02"), build2(2, "2018-05-01"), build2(3, "2018-04-30")])).toEqual(false);
    });
  });
  describe("When validating transaction references", () => {
    "use strict";
    const build2 = (root, transaction) => {
      return { reference: { root, transaction } };
    };
    it("An array of zero transactions should be valid", () => {
      expect(TransactionValidator.validateReferences([])).toEqual(true);
    });
    it("An array with no references should be valid", () => {
      expect(TransactionValidator.validateReferences([{}, {}])).toEqual(true);
    });
    it("An array with distinct references should be valid", () => {
      expect(TransactionValidator.validateReferences([build2("a", "x"), build2("a", "y"), build2("b", "y")])).toEqual(true);
    });
    it("An array with non-distinct references should be not valid", () => {
      expect(TransactionValidator.validateReferences([build2("a", "x"), build2("a", "y"), build2("b", "x"), build2("a", "y")])).toEqual(false);
    });
  });
  describe("When requesting all the user-initiated transaction types", () => {
    "use strict";
    let userInitiated;
    beforeEach(() => {
      userInitiated = TransactionValidator.getUserInitiatedTransactionTypes();
    });
    it("Only nine types should be returned", () => {
      expect(userInitiated.length).toEqual(9);
    });
  });
  describe("When checking for a transaction that would switch position direction (without a position)", () => {
    "use strict";
    const instrumentType = InstrumentType.EQUITY;
    describe("Where the transaction list only contains BUY transactions", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(1) },
          { type: TransactionType.BUY, quantity: new Decimal(2) },
          { type: TransactionType.BUY, quantity: new Decimal(3) }
        ];
      });
      it("No transaction should be identified which switches the position direction", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("Where the transaction list only contains SELL transactions (with positive quantities)", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(2) },
          { type: TransactionType.SELL, quantity: new Decimal(3) }
        ];
      });
      it("No transaction should be identified which switches the position direction", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("Where the transaction list only contains SELL_SHORT transactions", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(1) },
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(2) },
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(3) }
        ];
      });
      it("No transaction should be identified which switches the position direction", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("Where the transaction list buys 100 shares then sells 50 shares", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(100) },
          { type: TransactionType.SELL, quantity: new Decimal(50) }
        ];
      });
      it("No transaction should be identified", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("Where the transaction list sells 100 shares short then buys 50 shares to cover", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(100) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(50) }
        ];
      });
      it("No transaction should be identified", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("Where the transaction list sells 100 shares short then sells 50 shares short then buys 150 shares to cover", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(100) },
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(50) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(150) }
        ];
      });
      it("No transaction should be identified", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("Where the transaction list buys 100 shares then sells 200 shares", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(100) },
          { type: TransactionType.SELL, quantity: new Decimal(200) }
        ];
      });
      it("The second transaction should be identified as switching the direction", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(1);
      });
    });
    describe("Where the transaction list sells 100 shares short then sells 50 shares short then buys 151 shares to cover", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(100) },
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(50) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(151) }
        ];
      });
      it("The third transaction should be identified as switching the direction", () => {
        expect(TransactionValidator.getSwitchIndex(transactions, instrumentType)).toEqual(2);
      });
    });
  });
  describe("When validating position violations", () => {
    "use strict";
    const instrumentType = InstrumentType.EQUITY;
    describe("With all BUY transactions", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(1) },
          { type: TransactionType.BUY, quantity: new Decimal(2) }
        ];
      });
      it("Should return -1 (no violations)", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("With all SELL transactions", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(2) }
        ];
      });
      it("Should detect violation at index 0", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType)).toEqual(0);
      });
    });
    describe("With invalid transition BUY \u2192 SELL_SHORT", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(10) },
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(5) }
        ];
      });
      it("Should detect violation at index 1", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType)).toEqual(1);
      });
    });
    describe("With valid closing then switch LONG \u2192 SHORT", () => {
      let transactions;
      beforeEach(() => {
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(10) },
          { type: TransactionType.SELL, quantity: new Decimal(10) },
          { type: TransactionType.SELL_SHORT, quantity: new Decimal(5) }
        ];
      });
      it("Should return -1 (no violations)", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType)).toEqual(-1);
      });
    });
    describe("With an open LONG position continuing correctly", () => {
      let transactions;
      let position2;
      beforeEach(() => {
        position2 = {
          snapshot: {
            open: new Decimal(100)
          }
        };
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(20) },
          { type: TransactionType.SELL, quantity: new Decimal(50) }
        ];
      });
      it("Should return -1 (no violations)", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType, position2)).toEqual(-1);
      });
    });
    describe("With an open SHORT position and invalid BUY", () => {
      let transactions;
      let position2;
      beforeEach(() => {
        position2 = {
          snapshot: { open: new Decimal(-50) }
        };
        transactions = [
          { type: TransactionType.BUY, quantity: new Decimal(10) }
        ];
      });
      it("Should detect violation at index 0", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType, position2)).toEqual(0);
      });
    });
    describe("Where the transaction list attempts to BUY_SHORT too many shares", () => {
      let position2;
      let transactions;
      beforeEach(() => {
        position2 = {
          snapshot: {
            open: new Decimal(-5)
          }
        };
        transactions = [
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(1) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(1) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(1) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(1) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(1) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(1) },
          { type: TransactionType.BUY_SHORT, quantity: new Decimal(1) }
        ];
      });
      it("The sixth transaction should be identified as switching the direction", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType, position2)).toEqual(5);
      });
    });
    describe("Where the transaction list attempts to SELL too many shares", () => {
      let position2;
      let transactions;
      beforeEach(() => {
        position2 = {
          snapshot: {
            open: new Decimal(5)
          }
        };
        transactions = [
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(1) },
          { type: TransactionType.SELL, quantity: new Decimal(1) }
        ];
      });
      it("The sixth transaction should be identified as switching the direction", () => {
        expect(TransactionValidator.getPositionViolationIndex(transactions, instrumentType, position2)).toEqual(5);
      });
    });
  });

  // ../../node_modules/@barchart/common-js/lang/memoize.js
  function simple(fn2) {
    const cache = {};
    return (x) => {
      if (!Object.prototype.hasOwnProperty.call(cache, x)) {
        cache[x] = fn2(x);
      }
      return cache[x];
    };
  }

  // ../../node_modules/@barchart/common-js/lang/Rate.js
  var Rate = class _Rate {
    #decimal;
    #float;
    #numerator;
    #denominator;
    /**
     * @param {number|string|Decimal} value - The rate
     * @param {Currency} numerator - The quote currency
     * @param {Currency} denominator - The base currency
     */
    constructor(value, numerator, denominator) {
      argumentIsRequired(numerator, "numerator", Currency, "Currency");
      argumentIsRequired(denominator, "denominator", Currency, "Currency");
      if (numerator === denominator) {
        throw new Error("A rate cannot use two identical currencies.");
      }
      if (number(value)) {
        this.#decimal = null;
        this.#float = value;
      } else if (value instanceof Decimal) {
        this.#decimal = value;
        this.#float = null;
      } else {
        this.#decimal = new Decimal(value);
        this.#float = null;
      }
      if (this.#float !== null && !(this.#float > 0) || this.#decimal !== null && !this.#decimal.getIsPositive()) {
        throw new Error("Rate value must be positive.");
      }
      this.#numerator = numerator;
      this.#denominator = denominator;
    }
    /**
     * The rate (as a {@link Decimal}) instance.
     *
     * @public
     * @returns {Decimal}
     */
    get decimal() {
      if (this.#decimal === null) {
        this.#decimal = new Decimal(this.float);
      }
      return this.#decimal;
    }
    /**
     * The rate (as a floating point number).
     *
     * @public
     * @returns {number}
     */
    get float() {
      if (this.#float === null) {
        this.#float = this.#decimal.toNumber();
      }
      return this.#float;
    }
    /**
     * The numerator (i.e. quote) currency. In other words,
     * this is EUR of the EURUSD pair.
     *
     * @public
     * @returns {Currency}
     */
    get numerator() {
      return this.#numerator;
    }
    /**
     * The quote (i.e. numerator) currency. In other words,
     * this is EUR of the EURUSD pair.
     *
     * @public
     * @returns {Currency}
     */
    get quote() {
      return this.#numerator;
    }
    /**
     * The denominator (i.e. base) currency. In other words,
     * this is USD of the EURUSD pair.
     *
     * @public
     * @returns {Currency}
     */
    get denominator() {
      return this.#denominator;
    }
    /**
     * The base (i.e. denominator) currency. In other words,
     * this is USD of the EURUSD pair.
     *
     * @public
     * @returns {Currency}
     */
    get base() {
      return this.#denominator;
    }
    /**
     * Returns the equivalent rate with the numerator and denominator (i.e. the quote and base)
     * currencies.
     *
     * @public
     * @returns {Rate}
     */
    invert() {
      let inverted;
      if (this.#decimal === null) {
        inverted = 1 / this.#float;
      } else {
        inverted = Decimal.ONE.divide(this.decimal);
      }
      return new _Rate(inverted, this.#denominator, this.#numerator);
    }
    /**
     * Formats the currency pair as a string (e.g. "EURUSD" or "^EURUSD").
     *
     * @public
     * @param {boolean=} useCarat - If true, a carat is used as a prefix to the resulting string.
     * @returns {string}
     */
    formatPair(useCarat) {
      argumentIsOptional(useCarat, "useCarat", Boolean);
      return `${useCarat ? "^" : ""}${this.#numerator.code}${this.#denominator.code}`;
    }
    /**
     * Returns the Barchart symbol for the exchange rate.
     *
     * @public
     * @return {string}
     */
    getSymbol() {
      return `^${this.denominator.code}${this.numerator.code}`;
    }
    /**
     * Creates a {@link Rate} instance, when given a value
     *
     * @public
     * @static
     * @param {number|string|Decimal} value - The rate.
     * @param {string} symbol - A string that can be parsed as a currency pair.
     * @returns {Rate}
     */
    static fromPair(value, symbol) {
      argumentIsRequired(symbol, "symbol", String);
      const pair = parsePair(symbol);
      return new _Rate(value, Currency.parse(pair.numerator), Currency.parse(pair.denominator));
    }
    /**
     * Given a {@link Decimal} value in a known currency, output
     * a {@link Decimal} converted to an alternate currency.
     *
     * @public
     * @static
     * @param {Decimal} amount - The amount to convert.
     * @param {Currency} currency - The currency of the amount.
     * @param {Currency} desiredCurrency - The currency to convert to.
     * @param {...Rate} rates - A list of exchange rates to be used for the conversion.
     * @returns {Decimal}
     */
    static convert(amount, currency, desiredCurrency, ...rates) {
      argumentIsRequired(amount, "amount", Decimal, "Decimal");
      argumentIsRequired(currency, "currency", Currency, "Currency");
      argumentIsRequired(desiredCurrency, "desiredCurrency", Currency, "Currency");
      if (currency === desiredCurrency) {
        return amount;
      }
      if (currency === Currency.GBX) {
        const gbp2 = convert(amount, Currency.GBX, Currency.GBP, [GBPGBX]);
        return convert(gbp2, Currency.GBP, desiredCurrency, rates);
      }
      if (desiredCurrency === Currency.GBX) {
        const gbp2 = convert(amount, currency, Currency.GBP, [GBXGBP, ...rates]);
        return convert(gbp2, Currency.GBP, Currency.GBX, [GBXGBP]);
      }
      return convert(amount, currency, desiredCurrency, rates);
    }
    /**
     * Returns a list of rates which do no change.
     *
     * @public
     * @static
     * @returns {Rate[]}
     */
    static getStaticRates() {
      return [new _Rate(GBXGBP.float, GBXGBP.numerator, GBXGBP.denominator)];
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Rate]`;
    }
  };
  var pairExpression = /^\^?([A-Z]{3})([A-Z]{3})$/;
  var parsePair = simple((symbol) => {
    const match = symbol.match(pairExpression);
    if (match === null) {
      throw new Error('The "pair" argument cannot be parsed.');
    }
    return {
      numerator: match[2],
      denominator: match[1]
    };
  });
  function convert(amount, currency, desiredCurrency, rates) {
    if (currency === desiredCurrency) {
      return amount;
    }
    const numerator = desiredCurrency;
    const denominator = currency;
    let rate = rates.find((r) => r.numerator === numerator && r.denominator === denominator || r.numerator === denominator && r.denominator === numerator);
    if (rate && rate.numerator === denominator) {
      rate = rate.invert();
    }
    if (!rate) {
      throw new Error("Unable to perform conversion, given the rates provided.");
    }
    return amount.multiply(rate.decimal);
  }
  var GBPGBX = Rate.fromPair(100, "^GBPGBX");
  var GBXGBP = Rate.fromPair(0.01, "^GBXGBP");

  // ../../node_modules/@barchart/common-js/collections/graph/Edge.js
  var Edge = class {
    #from;
    #to;
    #data;
    /**
     * @param {Vertex} from
     * @param {Vertex} to
     * @param {*=} data
     */
    constructor(from, to, data) {
      this.#from = from;
      this.#to = to;
      this.#data = data || null;
    }
    /**
     * The starting vertex.
     *
     * @public
     * @returns {Vertex}
     */
    get from() {
      return this.#from;
    }
    /**
     * The end vertex.
     *
     * @public
     * @returns {Vertex}
     */
    get to() {
      return this.#to;
    }
    /**
     * Ad hoc data associated with the edge (in other words the "value"
     * of the edge).
     *
     * @public
     * @returns {*|null}
     */
    get data() {
      return this.#data;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Edge (from=${this.from.data.toString()}, to=${this.to.data.toString()}})]`;
    }
  };

  // ../../node_modules/@barchart/common-js/collections/graph/Vertex.js
  var Vertex = class _Vertex {
    #data;
    #edges;
    /**
     * @param {*=} data
     */
    constructor(data) {
      this.#data = data || null;
      this.#edges = [];
    }
    /**
     * Ad hoc data associated with the vertex (in other words the "value"
     * of the vertex).
     *
     * @public
     * @returns {*}
     */
    get data() {
      return this.#data;
    }
    /**
     * Returns all edges from this vertex to other vertices.
     *
     * @public
     * @returns {Edge[]}
     */
    getEdges() {
      return this.#edges;
    }
    /**
     * Adds an edge.
     *
     * @public
     * @param {Vertex} other
     * @param {*=} data
     * @returns {Edge}
     */
    addEdge(other3, data) {
      argumentIsRequired(other3, "other", _Vertex, "Vertex");
      if (other3 === this) {
        throw new Error("Graph vertex cannot connect to itself.");
      }
      if (this.hasEdge(other3)) {
        throw new Error(`Graph already has edge between [ ${this.data.toString()} ] and [ ${other3.data.toString()} ]`);
      }
      const edge = new Edge(this, other3, data);
      this.#edges.push(edge);
      return edge;
    }
    /**
     * Locates an edge.
     *
     * @public
     * @param {Vertex} other
     * @returns {Edge|null}
     */
    getEdge(other3) {
      return this.#edges.find((e) => e.to === other3) || null;
    }
    /**
     * Indicates if this vertex has an edge.
     *
     * @public
     * @param {Vertex} other
     * @returns {boolean}
     */
    hasEdge(other3) {
      return this.getEdge(other3) !== null;
    }
    /**
     * Finds all possible paths from this vertex (node) to another vertex (node).
     *
     * @public
     * @param {Vertex} other
     * @param {Edge[]=} walk
     * @returns {Edge[][]}
     */
    getPaths(other3, walk) {
      if (walk && this === other3) {
        return [walk];
      }
      if (walk && walk.some((edge) => edge.from === this)) {
        return [];
      }
      let paths = [];
      this.#edges.forEach((edge) => {
        let current;
        if (walk) {
          current = walk.slice(0);
        } else {
          current = [];
        }
        current.push(edge);
        paths = paths.concat(edge.to.getPaths(other3, current));
      });
      return paths;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Vertex (data=${this.data.toString()})]`;
    }
  };

  // ../../node_modules/@barchart/common-js/lang/CurrencyTranslator.js
  var CurrencyTranslator = class {
    #configuration;
    #maps;
    /**
     * @param {string[]} symbols - Forex symbols which will be used for translations.
     */
    constructor(symbols) {
      argumentIsArray(symbols, "symbols", String);
      this.#configuration = {};
      this.#configuration.symbols = symbols;
      this.#maps = {};
      this.#maps.rates = /* @__PURE__ */ new Map();
      this.#maps.translation = /* @__PURE__ */ new Map();
      this.#reset();
    }
    /**
     * Adds the ability to use forex symbol (rates) during translation.
     *
     * This is an expensive operation and should not be used frequently
     * since it causes internal data structures which control which forex
     * rates will be for translation to be regenerated. Whenever possible,
     * supply all forex symbols when the instance is constructed.
     *
     * @public
     * @param {string} symbol
     */
    addSymbol(symbol) {
      argumentIsRequired(symbol, "symbol", String);
      this.addSymbols([symbol]);
    }
    /**
     * Adds the ability to use forex symbols (rates) during translation.
     *
     * This is an expensive operation and should not be used frequently
     * since it causes internal data structures which control which forex
     * rates will be for translation to be regenerated. Whenever possible,
     * supply all forex symbols when the instance is constructed.
     *
     * @public
     * @param {string[]} symbols
     */
    addSymbols(symbols) {
      argumentIsArray(symbols, "symbols", String);
      this.#configuration.symbols = unique([...this.#configuration.symbols, ...symbols]);
      this.#reset();
    }
    /**
     * Indicates if a translation from one currency to another is supported. That said,
     * even if a translation is supported, it may still fail if the required rates have
     * not been set.
     *
     * @public
     * @param {Currency} current
     * @param {Currency} desired
     * @returns {boolean}
     */
    supportsTranslation(current, desired) {
      argumentIsRequired(current, "current", Currency, "Currency");
      argumentIsRequired(desired, "desired", Currency, "Currency");
      if (current === desired) {
        return true;
      }
      const first2 = this.#maps.translation.get(current) || null;
      if (first2 === null) {
        return false;
      }
      const second = first2.get(desired) || null;
      return second !== null;
    }
    /**
     * Updates the calculator with new rates.
     *
     * @public
     * @param {Rate[]} rates
     */
    setRates(rates) {
      rates.forEach((rate) => {
        this.setRate(rate);
      });
    }
    /**
     * Updates the calculator with a new rate.
     *
     * @public
     * @param {Rate} rate
     */
    setRate(rate) {
      argumentIsRequired(rate, "rate", Rate, "Rate");
      if (this.#updateRate(rate, true)) {
        this.#updateRate(rate.invert(), false);
      }
    }
    /**
     * Performs a currency translation, using the rates previously supplied to
     * the calculator.
     *
     * @public
     * @param {number|Decimal} amount
     * @param {Currency} current
     * @param {Currency} desired
     * @returns {number|Decimal}
     */
    translate(amount, current, desired) {
      argumentIsRequired(current, "current", Currency, "Currency");
      argumentIsRequired(desired, "desired", Currency, "Currency");
      if (current === desired) {
        return amount;
      }
      return this.#maps.translation.get(current).get(desired).translate(amount);
    }
    #solve(symbols) {
      const vertices = /* @__PURE__ */ new Map();
      const getVertex = (currency, create2) => {
        if (create2 && !vertices.has(currency)) {
          vertices.set(currency, new Vertex(currency));
        }
        return vertices.get(currency) || null;
      };
      const graph = (currencyA, currencyB) => {
        const vertexA = getVertex(currencyA, true);
        const vertexB = getVertex(currencyB, true);
        if (!vertexA.hasEdge(vertexB)) {
          vertexA.addEdge(vertexB, { rate: null });
        }
      };
      const currencies = /* @__PURE__ */ new Set();
      symbols.forEach((symbol) => {
        const pair = parsePair2(symbol);
        currencies.add(pair.quote);
        currencies.add(pair.base);
        graph(pair.quote, pair.base);
        graph(pair.base, pair.quote);
      });
      const translators = [];
      currencies.forEach((currencyA) => {
        currencies.forEach((currencyB) => {
          if (currencyA === currencyB) {
            return;
          }
          const vertexA = getVertex(currencyA, false);
          const vertexB = getVertex(currencyB, false);
          const candidates = vertexA.getPaths(vertexB);
          if (candidates.length === 0) {
            console.warn(`Unable to find path for [ ${currencyA.code} ] to [ ${currencyB.code} ]`);
            return;
          }
          candidates.sort(pathComparator);
          translators.push(new Translator(candidates[0]));
        });
      });
      return translators;
    }
    #reset() {
      const existing = [];
      for (const first2 of this.#maps.rates) {
        const base = first2[0];
        const map2 = first2[1];
        for (const second of map2) {
          const quote = second[0];
          const data = second[1];
          if (data.edge.data.original) {
            existing.push(new Rate(data.edge.data.rate, quote, base));
          }
        }
      }
      this.#maps = {};
      this.#maps.rates = /* @__PURE__ */ new Map();
      this.#maps.translation = /* @__PURE__ */ new Map();
      const translators = this.#solve(this.#configuration.symbols);
      translators.forEach((translator) => {
        const path = translator.path;
        path.forEach((edge) => {
          const from = edge.from.data;
          const to = edge.to.data;
          if (!this.#maps.rates.has(from)) {
            this.#maps.rates.set(from, /* @__PURE__ */ new Map());
          }
          if (!this.#maps.rates.get(from).has(to)) {
            this.#maps.rates.get(from).set(to, { edge, translators: [] });
          }
          this.#maps.rates.get(from).get(to).translators.push(translator);
        });
      });
      translators.forEach((translator) => {
        const from = translator.from;
        const to = translator.to;
        if (!this.#maps.translation.has(from)) {
          this.#maps.translation.set(from, /* @__PURE__ */ new Map());
        }
        this.#maps.translation.get(from).set(to, translator);
      });
      this.setRates(existing);
    }
    #updateRate(rate, original) {
      const from = rate.base;
      const to = rate.quote;
      const data = this.#maps.rates.get(from).get(to);
      const current = data.edge.data.rate;
      if (current !== null && current === rate.float) {
        return false;
      }
      data.edge.data.rate = rate.float;
      data.edge.data.original = original;
      data.translators.forEach((t) => t.clear());
      return true;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[CurrencyTranslator]`;
    }
  };
  var pairExpression2 = /^\^?([A-Z]{3})([A-Z]{3})$/;
  var parsePair2 = simple((symbol) => {
    const match = symbol.match(pairExpression2);
    if (match === null) {
      throw new Error('The "pair" argument cannot be parsed.');
    }
    return {
      quote: Currency.parse(match[1]),
      base: Currency.parse(match[2])
    };
  });
  var Translator = class {
    #path;
    #factors;
    constructor(path) {
      argumentIsArray(path, "path", Edge, "Edge");
      this.#path = path;
      this.#factors = {};
      this.#factors.float = null;
      this.#factors.decimal = null;
    }
    /**
     * The currency of the input value.
     *
     * @public
     * @returns {Currency}
     */
    get from() {
      return first(this.#path).from.data;
    }
    /**
     * The currency of the output value.
     *
     * @public
     * @returns {Currency}
     */
    get to() {
      return last(this.#path).to.data;
    }
    /**
     * The graph edges (steps) used to convert from the source
     * currency to the desired currency.
     *
     * @public
     * @returns {Edge[]}
     */
    get path() {
      return this.#path.slice(0);
    }
    /**
     * Clears the cached factor used to convert values.
     *
     * @public
     */
    clear() {
      this.#factors.float = null;
      this.#factors.decimal = null;
    }
    /**
     * Translates an amount in the source currency to the desired currency.
     *
     * @public
     * @param {number|Decimal} amount
     * @returns {number|Decimal}
     */
    translate(amount) {
      const ready = this.#checkFactors();
      if (!ready) {
        throw new Error(`Unable to translate from [ ${this.from.code} ] to [ ${this.to.code} ], exchange rate is unknown.`);
      }
      if (amount instanceof Decimal) {
        return amount.multiply(this.#factors.decimal);
      } else {
        return amount * this.#factors.float;
      }
    }
    toString() {
      return `[Translator (path=${this.#path.map((edge) => `${edge.from.code} > ${edge.to.code}`).join()})]`;
    }
    #checkFactors() {
      if (this.#factors.float !== null) {
        return true;
      }
      let factor = 1;
      for (let i = 0; i < this.#path.length; i++) {
        const edge = this.#path[i];
        if (edge.data.rate === null) {
          return false;
        }
        factor = factor * edge.data.rate;
      }
      this.#factors.float = factor;
      this.#factors.decimal = Decimal.parse(factor);
      return true;
    }
  };
  var pathComparator = ComparatorBuilder.startWith((a, b) => compareNumbers(a.length, b.length)).toComparator();

  // ../../node_modules/@barchart/common-js/lang/Disposable.js
  var Disposable = class _Disposable {
    #disposed;
    constructor() {
      this.#disposed = false;
    }
    /**
     * Indicates if the dispose action has been executed.
     *
     * @public
     * @returns {boolean}
     */
    get disposed() {
      return this.#disposed;
    }
    /**
     * Invokes end-of-life logic. Once this function has been
     * invoked, further interaction with the object is not
     * recommended.
     *
     * @public
     */
    dispose() {
      if (this.#disposed) {
        return;
      }
      this.#disposed = true;
      this._onDispose();
    }
    /**
     * @protected
     * @abstract
     * @ignore
     */
    _onDispose() {
    }
    /**
     * Returns true if the {@link Disposable#dispose} function has been invoked.
     *
     * @public
     * @deprecated
     * @returns {boolean}
     */
    getIsDisposed() {
      return this.#disposed;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Disposable]";
    }
    /**
     * Creates and returns a {@link Disposable} object with end-of-life logic
     * delegated to a function.
     *
     * @public
     * @static
     * @param {Function} disposeAction
     * @returns {Disposable}
     */
    static fromAction(disposeAction) {
      argumentIsRequired(disposeAction, "disposeAction", Function);
      return new DisposableAction(disposeAction);
    }
    /**
     * Creates and returns a {@link Disposable} object whose end-of-life
     * logic does nothing.
     *
     * @public
     * @static
     * @returns {Disposable}
     */
    static getEmpty() {
      return _Disposable.fromAction(() => {
      });
    }
  };
  var DisposableAction = class extends Disposable {
    #disposeAction;
    /**
        * @param {Function} disposeAction
        */
    constructor(disposeAction) {
      super();
      this.#disposeAction = disposeAction;
    }
    /**
     * @protected
     * @override
     */
    _onDispose() {
      this.#disposeAction();
      this.#disposeAction = null;
    }
    toString() {
      return "[DisposableAction]";
    }
  };

  // ../../node_modules/@barchart/common-js/collections/Stack.js
  var Stack = class {
    #array;
    constructor() {
      this.#array = [];
    }
    /**
     * Adds an item to the stack.
     *
     * @public
     * @param {object} item
     * @returns {object} - The item added to the stack.
     */
    push(item) {
      this.#array.push(item);
      return item;
    }
    /**
     * Removes and returns an item from the stack. Throws if the stack is empty.
     *
     * @public
     * @returns {object} - The removed from the stack.
     */
    pop() {
      if (this.empty()) {
        throw new Error("Stack is empty");
      }
      return this.#array.pop();
    }
    /**
     * Returns the next item in the stack (without removing it). Throws if the stack is empty.
     *
     * @public
     * @returns {object} - The item added to the stack.
     */
    peek() {
      if (this.empty()) {
        throw new Error("Stack is empty");
      }
      return this.#array[this.#array.length - 1];
    }
    /**
     * Returns true if the stack is empty; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    empty() {
      return this.#array.length === 0;
    }
    /**
     * Runs an action on each item in the stack.
     *
     * @public
     * @param {Function} action - The action to run.
     */
    scan(action) {
      argumentIsRequired(action, "action", Function);
      for (let i = this.#array.length - 1; i >= 0; i--) {
        action(this.#array[i]);
      }
    }
    /**
     * Outputs an array of the stack's items; without affecting the
     * stack's internal state;
     *
     * @public
     * @returns {Array}
     */
    toArray() {
      return this.#array.slice(0).reverse();
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Stack]";
    }
  };

  // ../../node_modules/@barchart/common-js/collections/specialized/DisposableStack.js
  var DisposableStack = class _DisposableStack extends Disposable {
    #stack;
    constructor() {
      super();
      this.#stack = new Stack();
    }
    /**
     * Adds a new {@link Disposable} instance to the stack.
     *
     * @public
     * @param {Disposable} disposable - The item to add.
     */
    push(disposable) {
      argumentIsRequired(disposable, "disposable", Disposable, "Disposable");
      if (this.disposed) {
        throw new Error("Unable to push item onto DisposableStack because it has been disposed.");
      }
      this.#stack.push(disposable);
    }
    /**
     * @protected
     * @override
     */
    _onDispose() {
      while (!this.#stack.empty()) {
        this.#stack.pop().dispose();
      }
    }
    /**
     * @public
     * @static
     * @param {*} bindings
     * @returns {DisposableStack}
     */
    static fromArray(bindings) {
      argumentIsArray(bindings, "bindings", Disposable, "Disposable");
      const returnRef = new _DisposableStack();
      for (let i = 0; i < bindings.length; i++) {
        returnRef.push(bindings[i]);
      }
      return returnRef;
    }
    /**
     * @public
     * @static
     * @async
     * @param {*} stack
     * @param {*} promise
     * @returns {Promise}
     */
    static async pushPromise(stack, promise) {
      argumentIsRequired(stack, "stack", _DisposableStack, "DisposableStack");
      argumentIsRequired(promise, "promise");
      const b = await promise;
      let bindings;
      if (array(b)) {
        bindings = b;
      } else {
        bindings = [b];
      }
      bindings.forEach((binding) => stack.push(binding));
    }
  };

  // ../../node_modules/@barchart/common-js/messaging/Event.js
  var Event = class extends Disposable {
    #sender;
    #observers;
    /**
     * @param {*} sender - The object which owns the event.
     */
    constructor(sender) {
      super();
      this.#sender = sender || null;
      this.#observers = [];
    }
    /**
     * Registers an event handler which will receive a notification when
     * {@link Event#fire} is called.
     *
     * @public
     * @param {Function} handler - The function which will be called each time the event fires. The first argument will be the event data. The second argument will be the event owner (i.e. sender).
     * @returns {Disposable}
     */
    register(handler) {
      argumentIsRequired(handler, "handler", Function);
      this.#addRegistration(handler);
      return Disposable.fromAction(() => {
        if (this.disposed) {
          return;
        }
        this.#removeRegistration(handler);
      });
    }
    /**
     * Removes registration for an event handler. That is, the handler will
     * no longer be called if the event fires.
     *
     * @public
     * @param {Function} handler
     */
    unregister(handler) {
      argumentIsRequired(handler, "handler", Function);
      this.#removeRegistration(handler);
    }
    /**
     * Removes all handlers from the event.
     *
     * @public
     */
    clear() {
      this.#observers = [];
    }
    /**
     * Triggers the event, calling all previously registered handlers.
     *
     * @public
     * @param {*} data - The data to pass each handler.
     */
    fire(data) {
      let observers = this.#observers;
      for (let i = 0; i < observers.length; i++) {
        let observer = observers[i];
        observer(data, this.#sender);
      }
    }
    /**
     * Returns true if no handlers are currently registered.
     *
     * @public
     * @returns {boolean}
     */
    getIsEmpty() {
      return this.#observers.length === 0;
    }
    /**
     * @protected
     * @override
     */
    _onDispose() {
      this.#observers = null;
    }
    #addRegistration(handler) {
      let copiedObservers = this.#observers.slice();
      copiedObservers.push(handler);
      this.#observers = copiedObservers;
    }
    #removeRegistration(handler) {
      const indicesToRemove = [];
      for (let i = 0; i < this.#observers.length; i++) {
        let candidate = this.#observers[i];
        if (candidate === handler) {
          indicesToRemove.push(i);
        }
      }
      if (indicesToRemove.length > 0) {
        const copiedObservers = this.#observers.slice();
        for (let j = indicesToRemove.length - 1; !(j < 0); j--) {
          copiedObservers.splice(indicesToRemove[j], 1);
        }
        this.#observers = copiedObservers;
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Event]";
    }
  };

  // ../../node_modules/@barchart/common-js/collections/Tree.js
  var Tree = class _Tree {
    /**
     * @param {*} value - The value of the node.
     * @param {Tree=} parent - The parent node. If not supplied, this will be the root node.
     */
    constructor(value, parent) {
      this._value = value;
      this._parent = parent || null;
      this._children = [];
    }
    /**
     * Gets the root node.
     *
     * @public
     * @returns {Tree}
     */
    getRoot() {
      if (this.getIsRoot()) {
        return this;
      } else {
        return this._parent.getRoot();
      }
    }
    /**
     * Returns the parent node. If this is the root node, a null value is returned.
     *
     * @public
     * @returns {Tree|null}
     */
    getParent() {
      return this._parent;
    }
    /**
     * Returns the collection of children nodes.
     *
     * @public
     * @returns {Array<Tree>}
     */
    getChildren() {
      return this._children;
    }
    /**
     * Returns the value associated with the current node.
     *
     * @public
     * @returns {*}
     */
    getValue() {
      return this._value;
    }
    /**
     * Returns true if this node has no children; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsLeaf() {
      return this._children.length === 0;
    }
    /**
     * Returns true if this node has children; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsInner() {
      return this._children.length !== 0;
    }
    /**
     * Returns true if this node has no parent; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsRoot() {
      return this._parent === null;
    }
    /**
     * Adds a child node to the current node and returns a reference
     * to the child node.
     *
     * @public
     * @param {*} value - The value of the child.
     * @returns {Tree}
     */
    addChild(value) {
      const returnRef = new _Tree(value, this);
      this._children.push(returnRef);
      return returnRef;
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
          child._parent = null;
          child._children = [];
          break;
        }
      }
    }
    /**
     * Removes the current node from the parent tree. Use on a root node
     * has no effect.
     *
     * @public
     */
    sever() {
      if (this.getIsRoot()) {
        return;
      }
      this.getParent().removeChild(this);
    }
    /**
     * Searches the children nodes for the first child node that matches the
     * predicate.
     *
     * @public
     * @param {nodePredicate} predicate - A predicate that tests each child node. The predicate takes two arguments -- the node's value, and the node itself.
     * @returns {Tree|null}
     */
    findChild(predicate) {
      let returnRef = null;
      for (let i = 0; i < this._children.length; i++) {
        let child = this._children[i];
        if (predicate(child.getValue(), child)) {
          returnRef = child;
          break;
        }
      }
      return returnRef;
    }
    /**
     * Searches the tree recursively, starting with the current node.
     *
     * @public
     * @param {nodePredicate} predicate - A predicate that tests each child node. The predicate takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} parentFirst - If true, the tree will be searched from parent-to-child (breadth first). Otherwise, child-to-parent (depth first).
     * @param {boolean=} includeCurrentNode - True, if the current node should be checked against the predicate.
     * @returns {Tree|null}
     */
    search(predicate, parentFirst, includeCurrentNode) {
      let returnRef = null;
      if (parentFirst && includeCurrentNode && predicate(this.getValue(), this)) {
        returnRef = this;
      }
      if (returnRef === null) {
        for (let i = 0; i < this._children.length; i++) {
          const child = this._children[i];
          returnRef = child.search(predicate, parentFirst, true);
          if (returnRef !== null) {
            break;
          }
        }
      }
      if (returnRef === null && !parentFirst && includeCurrentNode && predicate(this.getValue(), this)) {
        returnRef = this;
      }
      return returnRef;
    }
    /**
     * Walks the children of the current node, running an action on each node.
     *
     * @public
     * @param {nodeAction} walkAction - A action to apply to each node. The action takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} parentFirst - If true, the tree will be searched from parent-to-child (breadth first). Otherwise, child-to-parent (depth first).
     * @param {boolean=} includeCurrentNode - True if the current node should be applied to the action.
     */
    walk(walkAction, parentFirst, includeCurrentNode) {
      const predicate = (value, node) => {
        walkAction(value, node);
        return false;
      };
      this.search(predicate, parentFirst, includeCurrentNode);
    }
    /**
     * Returns the count of all descendant nodes by walking the tree. Consequently, this
     * function is not efficient.
     *
     * @public
     * @returns {number}
     */
    count() {
      let count = 0;
      this.walk(() => count++, true, true);
      return count;
    }
    /**
     * Climbs the parents of the current node -- current node up to the root node, running an action on each node.
     *
     * @public
     * @param {nodeAction} climbAction - A action to apply to each node. The action takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} includeCurrentNode - True if the current node should be applied to the action.
     */
    climb(climbAction, includeCurrentNode) {
      if (includeCurrentNode) {
        climbAction(this.getValue(), this);
      }
      if (this._parent !== null) {
        this._parent.climb(climbAction, true);
      }
    }
    /**
     * Climbs the tree, evaluating each parent until a predicate is matched. Once matched,
     * the {@link Tree} node is returned. Otherwise, if the predicate cannot be matched,
     * a null value is returned.
     *
     * @public
     * @param {nodePredicate} predicate - A predicate that tests each child node. The predicate takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} includeCurrentNode - If true, the predicate will be applied to the current node.
     * @returns {Tree|null}
     */
    findParent(predicate, includeCurrentNode) {
      let returnRef;
      if (boolean(includeCurrentNode) && includeCurrentNode && predicate(this.getValue(), this)) {
        returnRef = this;
      } else if (this._parent !== null) {
        returnRef = this._parent.findParent(predicate, true);
      } else {
        returnRef = null;
      }
      return returnRef;
    }
    /**
     * Creates a representation of the tree using JavaScript objects and arrays.
     *
     * @public
     * @param {Function=} valueConverter - An optional function for converting the value of each node.
     * @param {boolean=} omitEmptyChildren - If true, empty children arrays will be excluded from output.
     * @returns {object}
     */
    toJSObj(valueConverter, omitEmptyChildren) {
      let valueConverterToUse;
      if (fn(valueConverter)) {
        valueConverterToUse = valueConverter;
      } else {
        valueConverterToUse = (x) => x;
      }
      const converted = {
        value: valueConverterToUse(this._value)
      };
      if (!(boolean(omitEmptyChildren) && omitEmptyChildren && this._children.length === 0)) {
        converted.children = this._children.map((child) => child.toJSObj(valueConverter, omitEmptyChildren));
      }
      return converted;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Tree]";
    }
  };

  // lib/processing/binding/BindingTree.js
  var BindingTree = class _BindingTree extends Tree {
    #children2;
    constructor(value, parent) {
      super(value, parent);
      this.#children2 = [];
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
    addChild(value, comparator2) {
      const childOriginal = new _BindingTree(value, this);
      const childBinding = value.binding;
      let index = this._children.length;
      if (comparator2) {
        const insertionIndex = this._children.findIndex((child) => comparator2(value, child.getValue()) < 0);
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
      return "[BindingTree]";
    }
  };

  // lib/processing/definitions/PositionLevelType.js
  var PositionLevelType = class extends Enum {
    constructor(code) {
      super(code, code);
    }
    /**
     * A level of grouping for positions which share the same instrument.
     *
     * @public
     * @static
     * @returns {PositionLevelType}
     */
    static get INSTRUMENT() {
      return instrument;
    }
    /**
     * A level of grouping that represents an entire portfolio's contents.
     *
     * @public
     * @static
     * @returns {PositionLevelType}
     */
    static get PORTFOLIO() {
      return portfolio;
    }
    /**
     * A level of grouping that represents a single positions (i.e. guaranteed to
     * be a leaf node in a grouping tree).
     *
     * @public
     * @static
     * @return {PositionLevelType}
     */
    static get POSITION() {
      return position;
    }
    /**
     * A level of grouping that doesn't fit into any other explicitly defined
     * category. This could be an intermediate level of grouping (e.g. an asset
     * class within a portfolio).
     *
     * @public
     * @static
     * @return {PositionLevelType}
     */
    static get OTHER() {
      return other2;
    }
  };
  var instrument = new PositionLevelType("INSTRUMENT");
  var portfolio = new PositionLevelType("PORTFOLIO");
  var position = new PositionLevelType("POSITION");
  var other2 = new PositionLevelType("OTHER");

  // lib/processing/definitions/PositionLevelDefinition.js
  var PositionLevelDefinition = class _PositionLevelDefinition {
    #name;
    #type;
    #keySelector;
    #descriptionSelector;
    #currencySelector;
    #requiredGroups;
    #single;
    #homogeneous;
    #requiredGroupGenerator;
    constructor(name, type, keySelector, descriptionSelector, currencySelector, requiredGroups, requiredGroupGenerator) {
      argumentIsRequired(name, "name", String);
      argumentIsRequired(type, "type", PositionLevelType, "PositionLevelType");
      argumentIsRequired(keySelector, "keySelector", Function);
      argumentIsRequired(descriptionSelector, "descriptionSelector", Function);
      argumentIsRequired(currencySelector, "currencySelector", Function);
      if (requiredGroups) {
        argumentIsArray(requiredGroups, "requiredGroups", validateRequiredGroup, "RequiredGroup");
      }
      argumentIsOptional(requiredGroupGenerator, "requiredGroupGenerator", Function);
      this.#name = name;
      this.#type = type;
      this.#keySelector = keySelector;
      this.#descriptionSelector = descriptionSelector;
      this.#currencySelector = currencySelector;
      this.#requiredGroups = requiredGroups || [];
      this.#single = type === PositionLevelType.POSITION;
      this.#homogeneous = type === PositionLevelType.INSTRUMENT;
      this.#requiredGroupGenerator = requiredGroupGenerator || ((input) => null);
    }
    /**
     * The name of the grouping level.
     *
     * @public
     * @returns {String}
     */
    get name() {
      return this.#name;
    }
    /**
     * A general description of the type of items grouped together.
     *
     * @public
     * @returns {PositionLevelType}
     */
    get type() {
      return this.#type;
    }
    /**
     * A function, when given a {@link PositionItem}, returns a string that is used
     * to group {@link PositionItem} instances into different groups.
     *
     * @public
     * @returns {PositionLevelDefinition~keySelector}
     */
    get keySelector() {
      return this.#keySelector;
    }
    /**
     * A function, when given a {@link PositionItem}, returns a string used to describe the
     * group.
     *
     * @public
     * @returns {PositionLevelDefinition~descriptionSelector}
     */
    get descriptionSelector() {
      return this.#descriptionSelector;
    }
    /**
     * A function, when given a {@link PositionItem}, returns the {@link Currency} used to
     * display values for the group.
     *
     * @public
     * @returns {PositionLevelDefinition~currencySelector}
     */
    get currencySelector() {
      return this.#currencySelector;
    }
    /**
     * Indicates the required groups. This allows for the creation of empty
     * groups.
     *
     * @public
     * @returns {PositionLevelDefinition~RequiredGroup[]}
     */
    get requiredGroups() {
      return this.#requiredGroups;
    }
    /**
     * Indicates if the grouping level is meant to only contain a single item.
     *
     * @public
     * @returns {Boolean}
     */
    get single() {
      return this.#single;
    }
    /**
     * Indicates if the grouping level only contains items for the same instrument.
     *
     * @public
     * @return {Boolean}
     */
    get homogeneous() {
      return this.#homogeneous;
    }
    /**
     * Given an input, potentially creates a new {@link PositionLevelDefinition~RequiredGroup}.
     *
     * @public
     * @param {*} input
     * @returns {PositionLevelDefinition~RequiredGroup|null}
     */
    generateRequiredGroup(input) {
      const requiredGroup = this.#requiredGroupGenerator(input);
      if (requiredGroup !== null) {
        validateRequiredGroup(requiredGroup, "requiredGroup");
        this.#requiredGroups.push(requiredGroup);
      }
      return requiredGroup;
    }
    /**
     * Builds a {@link PositionLevelDefinition~RequiredGroup} for a portfolio.
     *
     * @public
     * @static
     * @param {Object} portfolio
     * @param {Currency=} currency
     * @returns {PositionLevelDefinition~RequiredGroup}
     */
    static buildRequiredGroupForPortfolio(portfolio2, currency) {
      argumentIsOptional(currency, "currency", Currency, "Currency");
      return {
        key: _PositionLevelDefinition.getKeyForPortfolioGroup(portfolio2),
        description: _PositionLevelDefinition.getDescriptionForPortfolioGroup(portfolio2),
        currency: currency || Currency.CAD
      };
    }
    /**
     * Generates the key for a {@link PositionGroup}, representing a portfolio, held
     * within a {@link PositionContainer}.
     *
     * @public
     * @static
     * @param {Object} portfolio
     * @returns {String}
     */
    static getKeyForPortfolioGroup(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", Object);
      return portfolio2.portfolio;
    }
    static getDescriptionForPortfolioGroup(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", Object);
      return portfolio2.name;
    }
    static getRequiredGroupGeneratorForPortfolio(currency) {
      return (portfolio2) => {
        let requiredGroup;
        if (object(portfolio2) && string(portfolio2.portfolio) && string(portfolio2.name)) {
          requiredGroup = _PositionLevelDefinition.buildRequiredGroupForPortfolio(portfolio2, currency);
        } else {
          requiredGroup = null;
        }
        return requiredGroup;
      };
    }
    /**
     * Builds a {@link PositionLevelDefinition~RequiredGroup} for an asset class.
     *
     * @public
     * @static
     * @param {InstrumentType} type
     * @param {Currency} currency
     * @param {Currency=} defaultCurrency
     * @returns {PositionLevelDefinition~RequiredGroup}
     */
    static buildRequiredGroupForAssetClass(type, currency, defaultCurrency) {
      return {
        key: _PositionLevelDefinition.getKeyForAssetClassGroup(type, currency),
        description: _PositionLevelDefinition.getDescriptionForAssetClassGroup(type, currency, defaultCurrency),
        currency
      };
    }
    /**
     * Generates the key for a {@link PositionGroup}, representing a grouping of positions
     * by asset class, held within a {@link PositionContainer}.
     *
     * @public
     * @static
     * @param {InstrumentType} type
     * @param {Currency} currency
     * @returns {String}
     */
    static getKeyForAssetClassGroup(type, currency) {
      argumentIsRequired(type, "type", InstrumentType, "InstrumentType");
      argumentIsRequired(currency, "currency", Currency, "Currency");
      return `${type.code}|${currency.code}`;
    }
    static getDescriptionForAssetClassGroup(type, currency, defaultCurrency) {
      argumentIsRequired(type, "type", InstrumentType, "InstrumentType");
      argumentIsRequired(currency, "currency", Currency, "Currency");
      argumentIsOptional(defaultCurrency, "defaultCurrency", Currency, "Currency");
      return `${type.alternateDescription}${currency === (defaultCurrency || Currency.CAD) ? "" : ` (${currency.alternateDescription})`}`;
    }
    toString() {
      return "[PositionLevelDefinition]";
    }
  };
  function validateRequiredGroup(requiredGroup, variableName) {
    argumentIsRequired(requiredGroup, variableName, Object);
    argumentIsRequired(requiredGroup.key, `${variableName}.key`, String);
    argumentIsRequired(requiredGroup.description, `${variableName}.description`, String);
    argumentIsRequired(requiredGroup.currency, `${variableName}.currency`, Currency, "Currency");
  }

  // lib/processing/definitions/PositionTreeDefinition.js
  var PositionTreeDefinitions = class {
    #name;
    #definitions;
    #exclusionDependencies;
    constructor(name, definitions, exclusionDependencies) {
      argumentIsRequired(name, "name", String);
      argumentIsArray(definitions, "definitions", PositionLevelDefinition, "PositionLevelDefinition");
      if (exclusionDependencies) {
        argumentIsArray(exclusionDependencies, "exclusionDependencies", String);
      }
      this.#name = name;
      this.#definitions = definitions;
      this.#exclusionDependencies = exclusionDependencies || [];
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
      return "[PositionTreeDefinitions]";
    }
  };

  // lib/processing/PositionGroup.js
  var import_fraction2 = __toESM(require_fraction(), 1);

  // lib/data/FilterMode.js
  var FilterMode = class _FilterMode extends Enum {
    constructor(code, description) {
      super(code, description);
    }
    /**
     * Show open positions only.
     *
     * @returns {FilterMode}
     */
    static get OPEN() {
      return open;
    }
    /**
     * Show closed positions only.
     *
     * @returns {FilterMode}
     */
    static get CLOSED() {
      return closed;
    }
    /**
     * Show open and closed positions.
     *
     * @returns {FilterMode}
     */
    static get ALL() {
      return all;
    }
    /**
     * Given a code, returns the enumeration item.
     *
     * @public
     * @param {String} code
     * @returns {FilterMode|null}
     */
    static parse(code) {
      return Enum.fromCode(_FilterMode, code);
    }
    toString() {
      return `[FilterMode (code=${this.code})]`;
    }
  };
  var open = new FilterMode("OPEN", "Open only");
  var closed = new FilterMode("CLOSED", "Closed only");
  var all = new FilterMode("ALL", "Open and Closed");

  // lib/processing/binding/PositionGroupBinding.js
  var PositionGroupBinding = class {
    #actions;
    constructor(formatted, actions) {
      this.formatted = formatted;
      this.#actions = actions || {};
    }
    /**
     * Returns formatted data.
     *
     * @public
     * @returns {Object}
     */
    get data() {
      return this.formatted;
    }
    /**
     * Returns the binding identifier.
     *
     * @public
     * @returns {Number}
     */
    get id() {
      return this.formatted.id;
    }
    /**
     * Returns the binding key.
     *
     * @public
     * @returns {String}
     */
    get key() {
      return this.formatted.key;
    }
    /**
     * Returns the binding description.
     *
     * @public
     * @returns {String}
     */
    get description() {
      return this.formatted.description;
    }
    /**
     * Set a flag to indicate if parent groups should exclude this group's
     * items from their calculations.
     *
     * @public
     * @param {Boolean} value
     */
    setExcluded(value) {
      return this.#actions.setExcluded(value);
    }
    /**
     * Sets the filter mode for the group.
     *
     * @public
     * @param {FilterMode} mode
     */
    setFilterMode(mode) {
      return this.#actions.setFilterMode(mode);
    }
    /**
     * Changes the group currency.
     *
     * @public
     * @param {Currency} currency
     */
    changeCurrency(currency) {
      return this.#actions.changeCurrency(currency);
    }
    /**
     * Returns a string representation of the binding.
     *
     * @public
     * @returns {String}
     */
    toString() {
      return "[PositionGroupBinding]";
    }
  };

  // lib/processing/PositionGroup.js
  var counter = 0;
  var DAYS_PER_YEAR = 365;
  var DIRECTION_DOWN = "down";
  var DIRECTION_UNCHANGED = "unchanged";
  var DIRECTION_UP = "up";
  var FUNDAMENTAL_FIELDS = ["percentChange1m", "percentChange1y", "percentChange3m", "percentChangeYtd"];
  var PositionGroup = class _PositionGroup {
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
      this.#excludedItems = [];
      this.#excludedItemMap = {};
      this.#consideredItems = this.#items.slice(0);
      this.#itemBindings = /* @__PURE__ */ new Map();
      this.#dataFormat = {};
      this.#dataActual = {};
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
      this.#dataFormat.positions = [];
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
      this.#dataFormat.fundamental = {};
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
        this.#dataFormat.fundamental = item.data.fundamental || {};
      } else {
        this.#dataFormat.portfolio = null;
        this.#dataFormat.position = null;
      }
      if (this.#homogeneous && items.length !== 0) {
        const item = items[0];
        this.#dataFormat.instrument = item.position.instrument;
        this.#dataFormat.fundamental = item.data.fundamental || {};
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
        changeCurrency: (currency2) => this.changeCurrency(currency2),
        setExcluded: (value) => this.setExcluded(value),
        setFilterMode: (mode) => this.setFilterMode(mode)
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
      argumentIsRequired(currency, "currency", Currency, "Currency");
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
      argumentIsOptional(group, "group", _PositionGroup, "PositionGroup");
      if (this.#parentGroup !== null) {
        throw new Error("The parent group has already been set.");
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
      argumentIsOptional(group, "group", _PositionGroup, "PositionGroup");
      if (this.#portfolioGroup !== null) {
        throw new Error("The portfolio group has already been set.");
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
      this.#consideredItems = difference(this.#items, this.#excludedItems);
      this.#excludedItemMap = this.#excludedItems.reduce((map2, item) => {
        const key = item.position.position;
        map2[key] = item;
        return map2;
      }, {});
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
      argumentIsRequired(value, "value", Boolean);
      if (this.#excluded !== value) {
        this.#excluded = value;
        this.#dataFormat.excluded = value;
        this.#groupExcludedChangeEvent.fire(value);
      }
    }
    setShowClosedPositions(value) {
      argumentIsRequired(value, "value", Boolean);
      if (this.#showClosedPositions !== value) {
        this.#showClosedPositionsChangeEvent.fire(this.#showClosedPositions = value);
      }
    }
    setShowOpenedPositions(value) {
      argumentIsRequired(value, "value", Boolean);
      if (this.#showOpenedPositions !== value) {
        this.#showOpenedPositionsChangeEvent.fire(this.#showOpenedPositions = value);
      }
    }
    setFilterMode(mode) {
      argumentIsRequired(mode, "mode", FilterMode);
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
    updatePortfolio(portfolio2) {
      if (this.#definition.type !== PositionLevelType.PORTFOLIO || this.#key !== PositionLevelDefinition.getKeyForPortfolioGroup(portfolio2) || !this.getIsEmpty()) {
        return;
      }
      this.#description = PositionLevelDefinition.getDescriptionForPortfolioGroup(portfolio2);
      this.#dataActual.description = this.#description;
      this.#dataFormat.description = this.#description;
      let portfolioType;
      if (portfolio2.miscellany && portfolio2.miscellany.data.type && portfolio2.miscellany.data.type.value) {
        portfolioType = portfolio2.miscellany.data.type.value;
      } else {
        portfolioType = null;
      }
      this.#dataFormat.portfolioType = formatString(portfolioType);
      this.changeCurrency(this.#definition.currencySelector({ portfolio: portfolio2 }));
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
      this.#itemBindings.forEach((bindings) => bindings.dispose());
      this.#itemBindings.clear();
    }
    /**
     * Changes rules for price formatting.
     *
     * @public
     * @param {boolean} value
     */
    setBarchartPriceFormattingRules(value) {
      argumentIsRequired(value, "value", Boolean);
      if (this.#useBarchartPriceFormattingRules === value) {
        return;
      }
      this.#useBarchartPriceFormattingRules = value;
      if ((this.#single || this.#homogeneous) && this.#dataActual.currentPrice) {
        const item = this.#items[0];
        const instrument2 = item.position.instrument;
        const currency = instrument2.currency;
        this.#dataFormat.currentPrice = formatFraction(this.#dataActual.currentPrice, currency, instrument2, this.#useBarchartPriceFormattingRules);
        this.#dataFormat.quoteLast = formatFraction(this.#dataActual.quoteLast, currency, instrument2, this.#useBarchartPriceFormattingRules);
        this.#dataFormat.quoteOpen = formatFraction(this.#dataActual.quoteOpen, currency, instrument2, this.#useBarchartPriceFormattingRules);
        this.#dataFormat.quoteHigh = formatFraction(this.#dataActual.quoteHigh, currency, instrument2, this.#useBarchartPriceFormattingRules);
        this.#dataFormat.quoteLow = formatFraction(this.#dataActual.quoteLow, currency, instrument2, this.#useBarchartPriceFormattingRules);
        this.#dataFormat.quoteChange = formatFraction(this.#dataActual.quoteChange, currency, instrument2, this.#useBarchartPriceFormattingRules);
      }
    }
    #refreshQuoteData(quote, sender) {
      if (!(this.#single || this.#homogeneous && sender === this.#items[0])) {
        return;
      }
      const instrument2 = sender.position.instrument;
      const currency = instrument2.currency;
      this.#dataActual.currentPrice = number(quote.lastPrice) ? quote.lastPrice : null;
      this.#dataActual.quoteLast = number(quote.previousPrice) ? quote.previousPrice : null;
      this.#dataActual.quoteOpen = number(quote.openPrice) ? quote.openPrice : null;
      this.#dataActual.quoteHigh = number(quote.highPrice) ? quote.highPrice : null;
      this.#dataActual.quoteLow = number(quote.lowPrice) ? quote.lowPrice : null;
      this.#dataFormat.currentPrice = formatFraction(this.#dataActual.currentPrice, currency, instrument2, this.#useBarchartPriceFormattingRules);
      this.#dataFormat.quoteLast = formatFraction(this.#dataActual.quoteLast, currency, instrument2, this.#useBarchartPriceFormattingRules);
      this.#dataFormat.quoteOpen = formatFraction(this.#dataActual.quoteOpen, currency, instrument2, this.#useBarchartPriceFormattingRules);
      this.#dataFormat.quoteHigh = formatFraction(this.#dataActual.quoteHigh, currency, instrument2, this.#useBarchartPriceFormattingRules);
      this.#dataFormat.quoteLow = formatFraction(this.#dataActual.quoteLow, currency, instrument2, this.#useBarchartPriceFormattingRules);
      this.#dataActual.quoteChange = number(quote.priceChange) ? quote.priceChange : null;
      this.#dataActual.quoteChangePercent = number(quote.percentChange) ? quote.percentChange : null;
      this.#dataFormat.quoteChange = formatFraction(this.#dataActual.quoteChange, currency, instrument2, this.#useBarchartPriceFormattingRules);
      this.#dataFormat.quoteChangePercent = formatPercent(new Decimal(this.#dataActual.quoteChangePercent || 0), 2);
      this.#dataActual.quoteTime = quote.timeDisplay;
      this.#dataActual.quoteVolume = number(quote.volume) ? quote.volume : null;
      this.#dataFormat.quoteTime = formatString(this.#dataActual.quoteTime);
      this.#dataFormat.quoteVolume = formatNumber(this.#dataActual.quoteVolume, 0);
      const quoteChangePositive = quote.lastPriceDirection === "up";
      const quoteChangeNegative = quote.lastPriceDirection === "down";
      setTimeout(() => this.#dataFormat.quoteChangeDirection = formatDirection(quoteChangePositive, quoteChangeNegative), 0);
      this.#dataFormat.quoteChangePositive = number(this.#dataActual.quoteChange) && this.#dataActual.quoteChange > 0;
      this.#dataFormat.quoteChangeNegative = number(this.#dataActual.quoteChange) && this.#dataActual.quoteChange < 0;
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
        const fundamentalData = this.items.reduce((sums, item2, i) => {
          if (item2.data && item2.data.fundamental && item2.data.fundamental.raw) {
            const fundamental = item2.data.fundamental.raw;
            FUNDAMENTAL_FIELDS.forEach((fieldName) => {
              const summary = sums[fieldName];
              const value = fundamental[fieldName];
              if (number(value)) {
                summary.total = sums[fieldName].total + value;
                summary.count = sums[fieldName].count + 1;
              }
              if (i + 1 === this.items.length) {
                let averageFormat;
                if (summary.count > 0) {
                  averageFormat = formatPercent(new Decimal(summary.total / summary.count), 2, true);
                } else {
                  averageFormat = "\u2014";
                }
                summary.averageFormat = averageFormat;
              }
            });
          }
          return sums;
        }, FUNDAMENTAL_FIELDS.reduce((sums, fieldName) => {
          sums[fieldName] = { total: 0, count: 0, averageFormat: "\u2014" };
          return sums;
        }, {}));
        this.#dataFormat.fundamental = FUNDAMENTAL_FIELDS.reduce((format, fieldName) => {
          format[fieldName] = fundamentalData[fieldName].averageFormat;
          return format;
        }, {});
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
      const portfolioChangeBinding = item.registerPortfolioChangeHandler((portfolio2) => {
        const descriptionSelector = this.#definition.descriptionSelector;
        this.#description = descriptionSelector(this.#items[0]);
        this.#dataActual.description = this.#description;
        this.#dataFormat.description = this.#description;
        if (this.#definition.type !== PositionLevelType.PORTFOLIO || this.#key !== PositionLevelDefinition.getKeyForPortfolioGroup(portfolio2)) {
          return;
        }
        const currencySelector = this.#definition.currencySelector;
        this.changeCurrency(currencySelector({ portfolio: portfolio2 }));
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
        remove(this.#items, (i) => i === item);
        remove(this.#excludedItems, (i) => i === item);
        remove(this.#consideredItems, (i) => i === item);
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
      this.#bypassCurrencyTranslation = items.every((item) => item.currency === currency);
      const translate = (item, value) => {
        if (item.currency === currency || value.getIsZero()) {
          return value;
        }
        return currencyTranslator.translate(value, item.currency, currency);
      };
      const updates = items.reduce((updates2, item) => {
        updates2.basis = updates2.basis.add(translate(item, item.data.basis));
        if (item.position.instrument.type === InstrumentType.FUTURE) {
          if (this.single) {
            updates2.basis2 = null;
          }
        } else {
          updates2.basis2 = updates2.basis2.add(translate(item, item.data.basis));
        }
        updates2.realized = updates2.realized.add(translate(item, item.data.realized));
        updates2.unrealized = updates2.unrealized.add(translate(item, item.data.unrealized));
        updates2.realizedToday = updates2.realizedToday.add(translate(item, item.data.realizedToday));
        updates2.income = updates2.income.add(translate(item, item.data.income));
        updates2.dividends = updates2.dividends.add(translate(item, item.data.dividends));
        updates2.summaryTotalCurrent = updates2.summaryTotalCurrent.add(translate(item, item.data.periodGain));
        updates2.summaryTotalPrevious = updates2.summaryTotalPrevious.add(translate(item, item.data.periodGainPrevious));
        updates2.summaryTotalPrevious2 = updates2.summaryTotalPrevious2.add(translate(item, item.data.periodGainPrevious2));
        updates2.marketPrevious = updates2.marketPrevious.add(translate(item, item.data.marketPrevious));
        updates2.marketPrevious2 = updates2.marketPrevious2.add(translate(item, item.data.marketPrevious2));
        updates2.periodIncome = updates2.periodIncome.add(translate(item, item.data.periodIncome));
        updates2.periodIncomePrevious = updates2.periodIncomePrevious.add(translate(item, item.data.periodIncomePrevious));
        updates2.periodDividends = updates2.periodDividends.add(translate(item, item.data.periodDividends));
        updates2.periodDividendsPrevious = updates2.periodDividendsPrevious.add(translate(item, item.data.periodDividendsPrevious));
        updates2.periodRealized = updates2.periodRealized.add(translate(item, item.data.periodRealized));
        updates2.periodUnrealized = updates2.periodUnrealized.add(translate(item, item.data.periodUnrealized));
        if (item.position.instrument.type === InstrumentType.CASH) {
          updates2.cashTotal = updates2.cashTotal.add(translate(item, item.data.market));
        }
        updates2.totalDivisor = updates2.totalDivisor.add(translate(item, item.data.totalDivisor));
        updates2.periodDivisorCurrent = updates2.periodDivisorCurrent.add(translate(item, item.data.periodDivisor));
        updates2.periodDivisorPrevious = updates2.periodDivisorPrevious.add(translate(item, item.data.periodDivisorPrevious));
        updates2.periodDivisorPrevious2 = updates2.periodDivisorPrevious2.add(translate(item, item.data.periodDivisorPrevious2));
        updates2.weekToDateGain = updates2.weekToDateGain.add(translate(item, item.data.weekToDateGain));
        updates2.weekToDateDivisor = updates2.weekToDateDivisor.add(translate(item, item.data.weekToDateDivisor));
        updates2.monthToDateGain = updates2.monthToDateGain.add(translate(item, item.data.monthToDateGain));
        updates2.monthToDateDivisor = updates2.monthToDateDivisor.add(translate(item, item.data.monthToDateDivisor));
        if (this.homogeneous) {
          updates2.quantity = updates2.quantity.add(item.data.quantity);
        }
        return updates2;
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
      const nonCashItems = items.filter((item) => item.position.instrument.type !== InstrumentType.CASH);
      actual.holdingPeriodComplete = nonCashItems.length !== 0 && nonCashItems.every((item) => item.data.daysHeld !== null);
      actual.annualizedDaysHeld = nonCashItems.reduce((daysHeld, item) => {
        if (item.data.daysHeld === null) {
          return daysHeld;
        }
        return daysHeld === null ? item.data.daysHeld : Math.max(daysHeld, item.data.daysHeld);
      }, null);
      actual.weekToDateComplete = nonCashItems.every((item) => item.data.weekToDateSummaryExists);
      actual.monthToDateComplete = nonCashItems.every((item) => item.data.monthToDateSummaryExists);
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
        const instrument2 = item.position.instrument;
        actual.quantity = item.data.quantity;
        actual.quantityPrevious = item.data.quantityPrevious;
        format.quantity = formatDecimal(actual.quantity, 2);
        format.quantityZero = actual.quantity.getIsZero();
        format.quantityPrevious = formatDecimal(actual.quantityPrevious, 2);
        actual.basisPrice = item.data.basisPrice;
        format.basisPrice = formatFractionSpecial(actual.basisPrice, currency, instrument2);
        actual.periodPrice = item.data.periodPrice;
        actual.periodPricePrevious = item.data.periodPricePrevious;
        format.periodPrice = formatCurrency(actual.periodPrice, currency);
        format.periodPricePrevious = formatCurrency(actual.periodPricePrevious, currency);
        actual.unrealizedPrice = item.data.unrealizedPrice;
        format.unrealizedPrice = formatFractionSpecial(actual.unrealizedPrice, currency, instrument2);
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
        const portfolio2 = groupItems[0].portfolio;
        if (groupItems.every((i) => i.portfolio.portfolio === portfolio2.portfolio)) {
          if (portfolio2.miscellany && portfolio2.miscellany.data.type && portfolio2.miscellany.data.type.value) {
            portfolioType = portfolio2.miscellany.data.type.value;
          }
        }
      }
      format.portfolioType = formatString(portfolioType);
      format.todayQuote = "\u2014";
      format.todayExchange = "\u2014";
      format.todayPrice = "\u2014";
      format.todayPricePrevious = "\u2014";
      format.unrealizedToday = "\u2014";
      format.gainToday = "\u2014";
    }
    #calculatePriceData(item, forceRefresh) {
      const currency = this.currency;
      const actual = this.#dataActual;
      const format = this.#dataFormat;
      const refresh = boolean(forceRefresh) && forceRefresh || (actual.market === null || actual.unrealizedToday === null || actual.total === null);
      if (!refresh && Object.prototype.hasOwnProperty.call(this.#excludedItemMap, item.position.position)) {
        return;
      }
      const currencyTranslator = this.#currencyTranslator;
      const translate = (item2, value) => {
        if (item2.currency === currency || value.getIsZero()) {
          return value;
        }
        return currencyTranslator.translate(value, item2.currency, currency);
      };
      let updates;
      if (refresh) {
        const items = this.#consideredItems;
        updates = items.reduce((updates2, item2) => {
          updates2.market = updates2.market.add(translate(item2, item2.data.market));
          if (item2.position.instrument.type === InstrumentType.FUTURE) {
            updates2.market2 = updates2.market2.add(translate(item2, item2.data.unrealized));
          } else {
            updates2.market2 = updates2.market2.add(translate(item2, item2.data.market));
          }
          updates2.marketAbsolute = updates2.marketAbsolute.add(translate(item2, item2.data.marketAbsolute));
          updates2.unrealized = updates2.unrealized.add(translate(item2, item2.data.unrealized));
          updates2.unrealizedToday = updates2.unrealizedToday.add(translate(item2, item2.data.unrealizedToday));
          updates2.realizedToday = updates2.realizedToday.add(translate(item2, item2.data.realizedToday));
          updates2.gainToday = updates2.gainToday.add(translate(item2, item2.data.gainToday));
          updates2.todayDivisor = updates2.todayDivisor.add(translate(item2, item2.data.todayDivisor));
          updates2.summaryTotalCurrent = updates2.summaryTotalCurrent.add(translate(item2, item2.data.periodGain));
          updates2.periodUnrealized = updates2.periodUnrealized.add(translate(item2, item2.data.periodUnrealized));
          updates2.weekToDateGain = updates2.weekToDateGain.add(translate(item2, item2.data.weekToDateGain));
          updates2.monthToDateGain = updates2.monthToDateGain.add(translate(item2, item2.data.monthToDateGain));
          return updates2;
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
        updates = {};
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
      const annualizedReturnExists = this.#consideredItems.some((item2) => item2.data.annualizedReturnPercent !== null);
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
        format.todayQuote = actual.todayQuote === null ? "\u2014" : actual.todayQuote.format();
        format.todayExchange = actual.todayExchange === null ? "\u2014" : actual.todayExchange.format();
        actual.todayPrice = priceItem.data.todayPrice;
        actual.todayPricePrevious = priceItem.data.todayPricePrevious;
        format.todayPrice = actual.todayPrice === null ? "\u2014" : formatFractionSpecial(actual.todayPrice, currency, priceItem.position.instrument);
        format.todayPricePrevious = actual.todayPricePrevious === null ? "\u2014" : formatFractionSpecial(actual.todayPricePrevious, currency, priceItem.position.instrument);
        if (actual.todayPrice === null) {
          format.unrealizedToday = "\u2014";
          if (actual.realizedToday.getIsEqual(Decimal.ZERO)) {
            format.gainToday = "\u2014";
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
      return "[PositionGroup]";
    }
  };
  function setPositionsFormat(format, items) {
    const includePositions = format.single || format.homogeneous;
    const positions = [];
    let open2 = false;
    let linked = items.length !== 0;
    let hasLinked = false;
    let hasManual = false;
    items.forEach((item) => {
      const position2 = item.position;
      const portfolio2 = item.portfolio;
      const instrument2 = position2.instrument;
      const positionLinked = portfolio2 ? !!portfolio2.snaptrade : false;
      const positionOpen = position2.snapshot ? position2.snapshot.direction.open : false;
      open2 = open2 || positionOpen;
      linked = linked && positionLinked;
      hasLinked = hasLinked || positionLinked;
      hasManual = hasManual || !positionLinked;
      if (!includePositions) {
        return;
      }
      positions.push({
        portfolio: position2.portfolio,
        portfolioName: portfolio2 ? portfolio2.name : null,
        position: position2.position,
        cash: position2.cash,
        linked: positionLinked,
        open: positionOpen,
        quantity: formatDecimal(item.data.quantity, 2),
        instrument: instrument2
      });
    });
    format.open = open2;
    format.linked = linked;
    format.hasLinked = hasLinked;
    format.hasManual = hasManual;
    format.positions = positions;
  }
  function formatDirection(up2, down2) {
    if (up2) {
      return DIRECTION_UP;
    }
    if (down2) {
      return DIRECTION_DOWN;
    }
    return DIRECTION_UNCHANGED;
  }
  function formatString(value) {
    if (value === null || value === void 0) {
      return null;
    }
    if (string(value)) {
      return value;
    }
    if (number(value) || boolean(value)) {
      return value.toString();
    }
    return null;
  }
  function formatNumber(number2, precision) {
    if (!number(number2)) {
      return "\u2014";
    }
    return numberToString(number2, precision, ",", false);
  }
  function formatDecimal(decimal, precision) {
    if (decimal === null) {
      return "\u2014";
    }
    return formatNumber(decimal.toFloat(), precision);
  }
  function formatPercent(decimal, precision, plus) {
    if (decimal === null) {
      return "\u2014";
    }
    let prefix;
    if (boolean(plus) && plus && !Decimal.getIsNegative(decimal)) {
      prefix = "+";
    } else {
      prefix = "";
    }
    return `${prefix}${formatDecimal(decimal.multiply(100), precision)}%`;
  }
  function formatFraction(value, currency, instrument2, useBarchartPriceFormattingRules) {
    let decimal = value instanceof Decimal;
    let precision = currency.precision;
    if (instrument2 && value !== null) {
      const type = instrument2.type;
      const code = instrument2.code;
      if (code && code.supportsFractions && (type === InstrumentType.FUTURE || type === InstrumentType.FUTURE_OPTION)) {
        const rounded = code.roundToNearestTick(decimal ? value.toFloat() : value, instrument2.future ? instrument2.future.tick : instrument2.option.tick, true);
        return (0, import_fraction2.default)(rounded, code.fractionFactor, code.fractionDigits, "-", true);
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
  function formatFractionSpecial(value, currency, instrument2) {
    let translated = value;
    let desired = currency;
    if (desired === Currency.GBX) {
      desired = Currency.GBP;
      if (number(value)) {
        translated = new Decimal(value);
      }
      if (translated !== null) {
        translated = translated.multiply(0.01);
      }
    }
    return formatFraction(translated, desired, instrument2);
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
  var unchanged = { up: false, down: false };

  // lib/data/OptionsValuationType.js
  var OptionsValuationType = class _OptionsValuationType extends Enum {
    constructor(code, description) {
      super(code, description);
    }
    /**
     * Value based on the midpoint between Bid and Ask prices.
     * Default behavior.
     *
     * @public
     * @static
     * @returns {OptionsValuationType}
     */
    static get MIDPOINT() {
      return MIDPOINT;
    }
    /**
     * Value based on the Last Traded price.
     *
     * @public
     * @static
     * @returns {OptionsValuationType}
     */
    static get LAST_TRADE() {
      return LAST_TRADE;
    }
    /**
     * @public
     * @static
     * @param {String} code
     * @returns {OptionsValuationType|null}
     */
    static parse(code) {
      return Enum.fromCode(_OptionsValuationType, code);
    }
    toString() {
      return `[OptionsValuationType (code=${this.code})]`;
    }
  };
  var MIDPOINT = new OptionsValuationType("MIDPOINT", "Bid/Ask Midpoint");
  var LAST_TRADE = new OptionsValuationType("LAST_TRADE", "Last Trade");

  // lib/processing/PositionItem.js
  var DAYS_PER_YEAR2 = 365;
  var PositionItem = class extends Disposable {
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
    constructor(portfolio2, position2, currentSummary, previousSummaries, reporting, reportDate, periodSummaries) {
      super();
      this.#portfolio = portfolio2;
      this.#position = position2;
      this.#priceSelctor = getPriceSelector(this.#portfolio, this.#position);
      const instrument2 = position2.instrument;
      this.#currency = instrument2.currency || Currency.CAD;
      this.#invalid = instrument2.type.usesSymbols && (!object(instrument2.symbol) || !string(instrument2.symbol.barchart));
      this.#exchangeStatus = null;
      this.#currentSummary = currentSummary || null;
      this.#previousSummaries = previousSummaries || [];
      this.#periodSummaries = periodSummaries || {};
      this.#reporting = reporting;
      this.#reportDate = reportDate || null;
      this.#today = calculateToday(this.#reportDate, this.#exchangeStatus);
      this.#currentQuote = null;
      this.#previousQuote = null;
      this.#currentPrice = null;
      this.#data = {};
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
      this.#data.fundamental = {};
      this.#data.calculating = getIsCalculating(position2);
      this.#data.locked = getIsLocked(position2);
      this.#data.expired = getIsExpired(position2, this.#today);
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
    updatePortfolio(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", Object);
      argumentIsRequired(portfolio2.portfolio, "portfolio.portfolio", String);
      if (portfolio2.portfolio !== this.#portfolio.portfolio) {
        throw new Error("Unable to move position into new portfolio.");
      }
      if (this.#portfolio !== portfolio2) {
        this.#portfolioChangedEvent.fire(this.#portfolio = portfolio2);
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
      argumentIsRequired(quote, "quote", Object);
      argumentIsOptional(force, "force", Boolean);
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
      argumentIsRequired(exchange, "exchange", Object);
      argumentIsRequired(exchange.code, "exchange.code", String);
      argumentIsRequired(exchange.currentDay, "exchange.currentDay", Day, "Day");
      argumentIsRequired(exchange.currentOpened, "exchange.currentOpened", Boolean);
      if (this.#exchangeStatus === null || !(exchange.currentDay.getIsEqual(this.#exchangeStatus.currentDay) && exchange.currentOpened === this.#exchangeStatus.currentOpened)) {
        this.#exchangeStatus = exchange;
        this.#today = calculateToday(this.#reportDate, this.#exchangeStatus);
        this.#calculateHoldingPeriodData();
        if (this.#currentQuote) {
          this.setQuote(this.#currentQuote, true);
        } else {
          this.#data.annualizedReturnPercent = calculateAnnualizedReturnPercent2(this.#position.instrument.type, this.#data.totalPercent, this.#data.totalDivisor, this.#data.daysHeld);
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
      argumentIsRequired(value, "value", Boolean);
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
      argumentIsRequired(data, "data", Object);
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
    setPositionLock(position2) {
      argumentIsRequired(position2, "position");
      if (this.disposed) {
        return;
      }
      const value = getIsLocked(position2);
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
    setPositionCalculating(position2) {
      argumentIsRequired(position2, "position", Object);
      if (this.disposed) {
        return;
      }
      const value = getIsCalculating(position2);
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
      const position2 = this.position;
      const currentSummary = this.currentSummary;
      const previousSummary1 = getPreviousSummary(this.previousSummaries, 1);
      const previousSummary2 = getPreviousSummary(this.previousSummaries, 2);
      const previousSummary3 = getPreviousSummary(this.previousSummaries, 3);
      const weekToDateSummary = this.#periodSummaries.weekToDate || null;
      const monthToDateSummary = this.#periodSummaries.monthToDate || null;
      const snapshot = getSnapshot(position2, currentSummary, this.#reporting);
      const data = this.#data;
      data.initiate = guessInitialDirection(position2, this.previousSummaries, this.currentSummary);
      data.quantity = snapshot.open;
      data.previousPrice = position2.previous || null;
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
      data.periodGain = calculatePeriodGain(position2.instrument, data.initiate, currentSummary, previousSummary1);
      data.periodGainPrevious = calculatePeriodGain(position2.instrument, data.initiate, previousSummary1, previousSummary2);
      data.periodGainPrevious2 = calculatePeriodGain(position2.instrument, data.initiate, previousSummary2, previousSummary3);
      data.periodIncome = currentSummary !== null ? currentSummary.period.income : Decimal.ZERO;
      data.periodIncomePrevious = previousSummary1 !== null ? previousSummary1.period.income : Decimal.ZERO;
      data.periodDividends = currentSummary !== null ? currentSummary.period.dividends || Decimal.ZERO : Decimal.ZERO;
      data.periodDividendsPrevious = previousSummary1 !== null ? previousSummary1.period.dividends || Decimal.ZERO : Decimal.ZERO;
      data.periodRealized = currentSummary !== null ? currentSummary.period.realized : Decimal.ZERO;
      data.periodUnrealized = calculatePeriodUnrealized(position2.instrument.type, data.periodGain, data.periodRealized, data.periodIncome);
      data.periodDivisor = calculatePeriodDivisor(position2.instrument.type, data.initiate, currentSummary, previousSummary1);
      data.periodDivisorPrevious = calculatePeriodDivisor(position2.instrument.type, data.initiate, previousSummary1, previousSummary2);
      data.periodDivisorPrevious2 = calculatePeriodDivisor(position2.instrument.type, data.initiate, previousSummary2, previousSummary3);
      data.weekToDateGain = calculatePeriodGain(position2.instrument, data.initiate, weekToDateSummary, null, null, true);
      data.weekToDateDivisor = calculatePeriodDivisor(position2.instrument.type, data.initiate, weekToDateSummary, null, true);
      data.weekToDateSummaryExists = weekToDateSummary !== null;
      data.weekToDatePercent = data.weekToDateSummaryExists ? calculateGainPercent2(data.weekToDateGain, data.weekToDateDivisor) : null;
      data.monthToDateGain = calculatePeriodGain(position2.instrument, data.initiate, monthToDateSummary, null, null, true);
      data.monthToDateDivisor = calculatePeriodDivisor(position2.instrument.type, data.initiate, monthToDateSummary, null, true);
      data.monthToDateSummaryExists = monthToDateSummary !== null;
      data.monthToDatePercent = data.monthToDateSummaryExists ? calculateGainPercent2(data.monthToDateGain, data.monthToDateDivisor) : null;
      data.basisPrice = AveragePriceCalculator.calculate(position2.instrument, data.basis, snapshot.open) || Decimal.ZERO;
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
      data.totalDivisor = calculateTotalDivisor(position2.instrument.type, data.initiate, position2);
      this.#calculateHoldingPeriodData(snapshot);
    }
    #calculateHoldingPeriodData(snapshot) {
      const data = this.#data;
      const openingDate = object(this.position.opening) ? this.position.opening.date : null;
      const closingDate = object(this.position.closing) ? this.position.closing.date : null;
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
      const position2 = this.position;
      const snapshot = getSnapshot(position2, this.currentSummary, this.#reporting);
      const data = this.#data;
      const worthless = data.expired && (position2.instrument.type === InstrumentType.EQUITY_OPTION || position2.instrument.type === InstrumentType.FUTURE_OPTION);
      let market;
      if (position2.instrument.type === InstrumentType.OTHER) {
        market = snapshot.value;
      } else if (position2.instrument.type === InstrumentType.CASH) {
        market = snapshot.open;
      } else {
        let priceToUse;
        if (worthless) {
          priceToUse = Decimal.ZERO;
        } else {
          priceToUse = price;
        }
        market = ValuationCalculator.calculate(position2.instrument, priceToUse, snapshot.open) || snapshot.value;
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
      const priceIsToday = day && today.getIsEqual(day);
      if (priceIsToday && data.previousPrice && price) {
        const unrealizedTodayBase = ValuationCalculator.calculate(position2.instrument, data.previousPrice, snapshot.open);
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
      if (position2.latest && position2.latest.gain && position2.latest.date && today && position2.latest.date.getIsEqual(today)) {
        realizedToday = position2.latest.gain;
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
      data.todaysGainLossPercent = calculateGainPercent2(data.gainToday, data.todayDivisor);
      const currentSummary = this.currentSummary;
      const previousSummary = getPreviousSummary(this.previousSummaries, 1);
      const weekToDateSummary = this.#periodSummaries.weekToDate || null;
      const monthToDateSummary = this.#periodSummaries.monthToDate || null;
      let currentPriceToUse = null;
      if (currentSummary && position2.instrument.type !== InstrumentType.CASH) {
        let priceToUse;
        if (worthless) {
          priceToUse = Decimal.ZERO;
        } else if (price) {
          priceToUse = price;
        } else if (data.previousPrice) {
          priceToUse = new Decimal(data.previousPrice);
        } else if (!currentSummary.end.open.getIsZero()) {
          priceToUse = AveragePriceCalculator.calculate(position2.instrument, currentSummary.end.value, currentSummary.end.open) || Decimal.ZERO;
          priceToUse = priceToUse.opposite();
        } else {
          priceToUse = null;
        }
        if (priceToUse !== null) {
          currentPriceToUse = priceToUse;
          const unrealized = ValuationCalculator.calculate(position2.instrument, priceToUse, currentSummary.end.open).add(currentSummary.end.basis);
          let unrealizedChange;
          if (data.unrealized !== null) {
            unrealizedChange = unrealized.subtract(data.unrealized);
          } else {
            unrealizedChange = Decimal.ZERO;
          }
          data.unrealized = unrealized;
          data.unrealizedChange = unrealizedChange;
          let periodGain = calculatePeriodGain(position2.instrument, data.initiate, currentSummary, previousSummary, priceToUse);
          let periodGainChange;
          if (data.periodGain !== null) {
            periodGainChange = periodGain.subtract(data.periodGain);
          } else {
            periodGainChange = Decimal.ZERO;
          }
          data.periodGain = periodGain;
          data.periodGainChange = periodGainChange;
          let periodUnrealized = calculatePeriodUnrealized(position2.instrument.type, data.periodGain, data.periodRealized, data.periodIncome);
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
      if (position2.instrument.type !== InstrumentType.CASH) {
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
          const weekToDateData = calculateCurrentPeriodData(position2.instrument, data.initiate, weekToDateSummary, currentPriceToUse, data.weekToDateGain, data.weekToDateDivisor);
          const monthToDateData = calculateCurrentPeriodData(position2.instrument, data.initiate, monthToDateSummary, currentPriceToUse, data.monthToDateGain, data.monthToDateDivisor);
          data.weekToDateGain = weekToDateData.gain;
          data.weekToDateGainChange = weekToDateData.gainChange;
          data.weekToDatePercent = weekToDateData.percent;
          data.monthToDateGain = monthToDateData.gain;
          data.monthToDateGainChange = monthToDateData.gainChange;
          data.monthToDatePercent = monthToDateData.percent;
        }
      }
      data.totalPercent = calculateGainPercent2(data.unrealized.add(data.realized).add(data.income), data.totalDivisor);
      data.annualizedReturnPercent = calculateAnnualizedReturnPercent2(position2.instrument.type, data.totalPercent, data.totalDivisor, data.daysHeld);
    }
    toString() {
      return "[PositionItem]";
    }
  };
  function calculateCurrentPeriodData(instrument2, direction, summary, price, previousGain, divisor) {
    const gain = calculatePeriodGain(instrument2, direction, summary, null, price, true);
    return {
      gain,
      gainChange: gain.subtract(previousGain),
      percent: summary === null ? null : calculateGainPercent2(gain, divisor)
    };
  }
  function guessInitialDirection(position2, previousSummaries, currentSummary) {
    if (position2.snapshot.initial) {
      return position2.snapshot.initial;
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
  function calculatePeriodGain(instrument2, direction, currentSummary, previousSummary, overridePrice, useCurrentStart) {
    let returnRef;
    const type = instrument2.type;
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
        endValue = ValuationCalculator.calculate(instrument2, overridePrice, currentSummary.end.open);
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
  function calculateTotalDivisor(type, direction, position2) {
    if (type === InstrumentType.CASH) {
      return Decimal.ZERO;
    }
    let divisor;
    if (direction === PositionDirection.SHORT) {
      divisor = position2.snapshot.sells;
    } else if (direction === PositionDirection.LONG) {
      divisor = position2.snapshot.buys.opposite();
    } else {
      divisor = Decimal.ZERO;
    }
    return divisor;
  }
  function calculateGainPercent2(gain, divisor) {
    return divisor.getIsApproximate(Decimal.ZERO, 4) ? Decimal.ZERO : gain.divide(divisor);
  }
  function calculateAnnualizedReturnPercent2(type, totalPercent, totalDivisor, daysHeld) {
    if (type === InstrumentType.CASH || totalDivisor.getIsApproximate(Decimal.ZERO, 4) || daysHeld === null || daysHeld < DAYS_PER_YEAR2 || totalPercent.toFloat() < -1) {
      return null;
    }
    const annualizedReturn = Math.pow(1 + totalPercent.toFloat(), DAYS_PER_YEAR2 / daysHeld) - 1;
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
  function getIsLocked(position2) {
    argumentIsRequired(position2, "position");
    return object(position2.system) && boolean(position2.system.locked) && position2.system.locked;
  }
  function getIsCalculating(position2) {
    argumentIsRequired(position2, "position");
    return object(position2.system) && object(position2.system.calculate) && number(position2.system.calculate.processors) && position2.system.calculate.processors > 0;
  }
  function getIsExpired(position2, day) {
    argumentIsRequired(position2, "position");
    const type = position2.instrument.type;
    let expiration;
    if (type === InstrumentType.FUTURE) {
      expiration = position2.instrument.future.expiration;
    } else if (type === InstrumentType.FUTURE_OPTION || type === InstrumentType.EQUITY_OPTION) {
      expiration = position2.instrument.option.expiration;
    } else {
      expiration = null;
    }
    return expiration !== null && expiration.getIsBefore(day);
  }
  function getSnapshot(position2, currentSummary, reporting) {
    let snapshot;
    if (reporting) {
      snapshot = {};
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
      snapshot = position2.snapshot;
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
    if (number(quote.askPrice) && number(quote.bidPrice)) {
      price = (quote.askPrice + quote.bidPrice) / 2;
    }
    if (price === null || price === 0) {
      price = quote.lastPrice;
    }
    return price;
  }
  function getPriceSelector(portfolio2, position2) {
    let type = null;
    if (portfolio2.miscellany && portfolio2.miscellany.data && portfolio2.miscellany.data.optionsValuation) {
      type = OptionsValuationType.parse(portfolio2.miscellany.data.optionsValuation);
    }
    if (type === null) {
      type = OptionsValuationType.LAST_TRADE;
    }
    if (position2.instrument.type.option && type === OptionsValuationType.MIDPOINT) {
      return selectPriceFromMidpoint;
    }
    return selectPriceFromLastPrice;
  }

  // lib/processing/PositionContainer.js
  var DEFAULT_CURRENCY = Currency.USD;
  var SUPPORTED_CURRENCIES = [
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
  var STATIC_RATES = [
    Rate.fromPair(0.01, "^GBXGBP")
  ];
  var PositionContainer = class {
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
      argumentIsArray(definitions, "definitions", PositionTreeDefinitions, "PositionTreeDefinition");
      argumentIsArray(portfolios, "portfolios");
      argumentIsArray(positions, "positions");
      argumentIsArray(summaries, "summaries");
      argumentIsOptional(reportFrame, "reportFrame", PositionSummaryFrame, "PositionSummaryFrame");
      if (reportFrame) {
        argumentIsRequired(reportDate, "reportDate", Day, "Day");
      }
      if (currencyPairs) {
        argumentIsArray(currencyPairs, "currencyPairs");
        currencyPairs.forEach((currencyPair) => {
          argumentIsArray(currencyPair, "currencyPair", Currency, "Currency");
          argumentIsValid(currencyPair.length, "currencyPair.length", (l) => l === 2, "has two items");
        });
      }
      this.#definitions = definitions;
      this.#groupObservers = {};
      this.#calculationSuspensions = /* @__PURE__ */ new Set();
      this.#suspendedForexQuotes = /* @__PURE__ */ new Map();
      this.#suspendedPositionQuotes = /* @__PURE__ */ new Map();
      this.#reporting = reportFrame instanceof PositionSummaryFrame;
      this.#useBarchartPriceFormattingRules = false;
      this.#positionSymbolAddedEvent = new Event(this);
      this.#positionSymbolRemovedEvent = new Event(this);
      this.#forexSymbolAddedEvent = new Event(this);
      this.#exchanges = {};
      this.#portfolios = portfolios.reduce((map2, portfolio2) => {
        map2[portfolio2.portfolio] = portfolio2;
        return map2;
      }, {});
      this.#portfolioBindings = Object.keys(this.#portfolios).map((key) => this.#portfolios[key]);
      if (reportFrame) {
        this.#reportDate = reportDate;
        this.#currentSummaryFrame = reportFrame;
        this.#currentSummaryRange = last(this.#currentSummaryFrame.getPriorRanges(reportDate, 0));
        this.#previousSummaryFrame = reportFrame;
        this.#previousSummaryRanges = this.#currentSummaryFrame.getPriorRanges(reportDate, 3);
        this.#previousSummaryRanges.pop();
        this.#weekToDateSummaryRange = null;
        this.#monthToDateSummaryRange = null;
      } else {
        this.#reportDate = null;
        this.#currentSummaryFrame = PositionSummaryFrame.YTD;
        this.#currentSummaryRange = first(this.#currentSummaryFrame.getRecentRanges(0));
        this.#previousSummaryFrame = PositionSummaryFrame.YEARLY;
        this.#previousSummaryRanges = this.#previousSummaryFrame.getRecentRanges(3);
        this.#previousSummaryRanges.shift();
        this.#weekToDateSummaryRange = first(PositionSummaryFrame.WTD.getRecentRanges(0));
        this.#monthToDateSummaryRange = first(PositionSummaryFrame.MTD.getRecentRanges(0));
      }
      this.#summariesCurrent = summaries.reduce((map2, summary) => {
        addSummaryCurrent(map2, summary, this.#currentSummaryFrame, this.#currentSummaryRange);
        return map2;
      }, {});
      this.#summariesPrevious = summaries.reduce((map2, summary) => {
        addSummaryPrevious(map2, summary, this.#previousSummaryFrame, this.#previousSummaryRanges);
        return map2;
      }, {});
      this.#summariesWeekToDate = summaries.reduce((map2, summary) => {
        addSummaryForRange(map2, summary, PositionSummaryFrame.WTD, this.#weekToDateSummaryRange);
        return map2;
      }, {});
      this.#summariesMonthToDate = summaries.reduce((map2, summary) => {
        addSummaryForRange(map2, summary, PositionSummaryFrame.MTD, this.#monthToDateSummaryRange);
        return map2;
      }, {});
      this.#items = positions.reduce((items, position2) => {
        const item = this.#createPositionItem(position2, !!reportFrame);
        if (item) {
          items.push(item);
        }
        return items;
      }, []);
      this.#symbols = this.#items.reduce((map2, item) => {
        addBarchartSymbol(map2, item);
        return map2;
      }, {});
      this.#symbolsDisplay = this.#items.reduce((map2, item) => {
        addDisplaySymbol(map2, item);
        return map2;
      }, {});
      if (array(currencyPairs)) {
        currencyPairs.forEach((currencyPair) => {
          currencyPair.sort((a, b) => compareStrings(a.code, b.code));
        });
        this.#forexSymbols = unique(currencyPairs.map((currencyPair) => {
          return `^${currencyPair[0].code}${currencyPair[1].code}`;
        }));
      } else {
        this.#forexSymbols = SUPPORTED_CURRENCIES.reduce((symbols, currency) => {
          if (currency === DEFAULT_CURRENCY || currency === Currency.GBX) {
            return symbols;
          }
          symbols.push(`^${DEFAULT_CURRENCY.code}${currency.code}`);
          return symbols;
        }, []);
      }
      const requiredCurrencies = positions.map((position2) => position2.instrument.currency).concat(portfolios.reduce((currencies, portfolio2) => {
        if (portfolio2.defaults && portfolio2.defaults.currency) {
          currencies.push(portfolio2.defaults.currency);
        }
        return currencies;
      }, []));
      requiredCurrencies.forEach((currency) => {
        const symbol = getForexSymbolForTranslation(currency);
        if (symbol !== null && !this.#forexSymbols.includes(symbol)) {
          this.#forexSymbols.push(symbol);
        }
      });
      const forexQuotes = this.#forexSymbols.map((symbol) => {
        return Rate.fromPair(Decimal.ONE, symbol);
      });
      this.#currencyTranslator = new CurrencyTranslator(this.#forexSymbols.concat(STATIC_RATES.map((r) => r.getSymbol())));
      this.#currencyTranslator.setRates(forexQuotes.concat(STATIC_RATES));
      this.#nodes = {};
      this.#trees = this.#definitions.reduce((map2, treeDefinition) => {
        const tree = new BindingTree();
        this.#createGroups(tree, this.#items, treeDefinition, treeDefinition.definitions);
        map2[treeDefinition.name] = tree;
        return map2;
      }, {});
      Object.keys(this.#portfolios).forEach((key) => this.#updateEmptyPortfolioGroups(this.#portfolios[key]));
      this.#recalculatePercentages();
    }
    /**
     * Suspends recalculation of aggregated position data.
     *
     * @public
     * @returns {Disposable}
     */
    suspendCalculations() {
      const token = {};
      const disposable = Disposable.fromAction(() => {
        if (this.#calculationSuspensions.delete(token) && this.#calculationSuspensions.size === 0) {
          const positionQuotes = [...this.#suspendedPositionQuotes.values()];
          const forexQuotes = [...this.#suspendedForexQuotes.values()];
          this.#suspendedPositionQuotes = /* @__PURE__ */ new Map();
          this.#suspendedForexQuotes = /* @__PURE__ */ new Map();
          Object.keys(this.#trees).forEach((key) => {
            this.#trees[key].walk((group) => group.resumeCalculations(), false, false);
          });
          this.setQuotes(positionQuotes, forexQuotes);
        }
      });
      this.#calculationSuspensions.add(token);
      if (this.#calculationSuspensions.size === 1) {
        Object.keys(this.#trees).forEach((key) => {
          this.#trees[key].walk((group) => group.suspendCalculations(), false, false);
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
      argumentIsRequired(definition, "definition", PositionTreeDefinitions, "PositionTreeDefinition");
      argumentIsOptional(preserveTopLevelGroups, "preserveTopLevelGroups", Boolean);
      const definitionIndex = this.#definitions.findIndex((candidate) => candidate.name === definition.name);
      argumentIsValid(definitionIndex, "definition.name", (index) => index !== -1, "matches an existing tree");
      const previousDefinition = this.#definitions[definitionIndex];
      const previousTree = this.#trees[definition.name];
      let tree;
      if (preserveTopLevelGroups) {
        argumentIsValid(definition.definitions[0], "definition.definitions[0]", (candidate) => candidate === previousDefinition.definitions[0], "matches the existing top-level definition");
        tree = previousTree;
        tree.getChildren().forEach((groupTree) => {
          groupTree.getChildren().slice().forEach((child) => this.#disposeGroupTree(child));
          this.#groupObservers[groupTree.getValue().id].dispose();
          delete this.#groupObservers[groupTree.getValue().id];
          this.#initializeGroupObservers(groupTree, definition);
          this.#createGroups(groupTree, groupTree.getValue().items, definition, dropLeft(definition.definitions));
        });
      } else {
        tree = new BindingTree();
        this.#createGroups(tree, this.#items, definition, definition.definitions);
        this.#disposeTree(previousTree);
      }
      this.#definitions.splice(definitionIndex, 1, definition);
      this.#trees[definition.name] = tree;
      Object.keys(this.#portfolios).forEach((key) => this.#updateEmptyPortfolioGroups(this.#portfolios[key]));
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
      const keys2 = Object.keys(this.#portfolios);
      if (keys2.length > 0) {
        const firstKey = keys2[0];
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
      const keys2 = Object.keys(this.#portfolios);
      if (keys2.length > 0) {
        const firstKey = keys2[0];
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
    hasPortfolio(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", Object);
      argumentIsRequired(portfolio2.portfolio, "portfolio.portfolio", String);
      const key = portfolio2.portfolio;
      return Object.prototype.hasOwnProperty.call(this.#portfolios, key);
    }
    /**
     * Adds a new portfolio to the container, injecting it into aggregation
     * trees, as necessary.
     *
     * @public
     * @param {Object} portfolio
     */
    addPortfolio(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", Object);
      argumentIsRequired(portfolio2.portfolio, "portfolio.portfolio", String);
      argumentIsRequired(portfolio2.name, "portfolio.name", String);
      if (this.hasPortfolio(portfolio2)) {
        return;
      }
      if (portfolio2.defaults && portfolio2.defaults.currency) {
        this.#registerCurrencyTranslation(portfolio2.defaults.currency);
      }
      const key = portfolio2.portfolio;
      this.#portfolios = Object.assign({}, this.#portfolios, { [key]: portfolio2 });
      this.#portfolioBindings.push(portfolio2);
      this.#definitions.forEach((treeDefinition) => {
        const tree = this.#trees[treeDefinition.name];
        const levelDefinitions = treeDefinition.definitions;
        let portfolioRequiredGroup = null;
        let portfolioLevelDefinition = null;
        let portfolioLevelDefinitionIndex = null;
        levelDefinitions.forEach((levelDefinition, i) => {
          if (portfolioRequiredGroup === null) {
            portfolioRequiredGroup = levelDefinition.generateRequiredGroup(portfolio2);
            if (portfolioRequiredGroup !== null) {
              portfolioLevelDefinition = levelDefinition;
              portfolioLevelDefinitionIndex = i;
            }
          }
        });
        if (portfolioRequiredGroup !== null) {
          let parentTrees = [];
          if (portfolioLevelDefinitionIndex === 0) {
            parentTrees.push(tree);
          } else {
            const parentLevelDefinition = levelDefinitions[portfolioLevelDefinitionIndex - 1];
            tree.walk((group, groupTree) => {
              if (group.definition === parentLevelDefinition) {
                parentTrees.push(groupTree);
              }
            }, false, false);
          }
          const overrideRequiredGroups = [portfolioRequiredGroup];
          parentTrees.forEach((t) => {
            this.#createGroups(t, [], treeDefinition, levelDefinitions.slice(portfolioLevelDefinitionIndex), overrideRequiredGroups);
          });
        }
      });
      this.#updateEmptyPortfolioGroups(portfolio2);
    }
    /**
     * Updates the portfolio data. For example, a portfolio's name might change.
     *
     * @public
     * @param {Object} portfolio
     */
    updatePortfolio(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", Object);
      argumentIsRequired(portfolio2.portfolio, "portfolio.portfolio", String);
      if (!this.hasPortfolio(portfolio2)) {
        return;
      }
      if (portfolio2.defaults && portfolio2.defaults.currency) {
        this.#registerCurrencyTranslation(portfolio2.defaults.currency);
      }
      this.#portfolios[portfolio2.portfolio] = portfolio2;
      const portfolioIndex = this.#portfolioBindings.findIndex((candidate) => candidate.portfolio === portfolio2.portfolio);
      if (!(portfolioIndex < 0)) {
        this.#portfolioBindings.splice(portfolioIndex, 1, portfolio2);
      }
      getPositionItemsForPortfolio(this.#items, portfolio2.portfolio).forEach((item) => item.updatePortfolio(portfolio2));
      this.#updateEmptyPortfolioGroups(portfolio2);
    }
    /**
     * Removes an existing portfolio, and all of its positions, from the container. This
     * also triggers removal of the portfolio and its positions from any applicable
     * aggregation trees.
     *
     * @public
     * @param {Object} portfolio
     */
    removePortfolio(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", Object);
      argumentIsRequired(portfolio2.portfolio, "portfolio.portfolio", String);
      if (!this.hasPortfolio(portfolio2)) {
        return;
      }
      getPositionItemsForPortfolio(this.#items, portfolio2.portfolio).forEach((item) => this.#removePositionItem(item));
      delete this.#portfolios[portfolio2.portfolio];
      this.#portfolios = Object.assign({}, this.#portfolios);
      remove(this.#portfolioBindings, (candidate) => candidate.portfolio === portfolio2.portfolio);
      Object.keys(this.#trees).forEach((key) => {
        this.#trees[key].walk((group, groupNode) => {
          if (group.definition.type === PositionLevelType.PORTFOLIO && group.key === PositionLevelDefinition.getKeyForPortfolioGroup(portfolio2)) {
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
    updatePosition(position2, summaries) {
      argumentIsRequired(position2, "position", Object);
      argumentIsRequired(position2.position, "position.position", String);
      argumentIsRequired(position2.portfolio, "position.portfolio", String);
      argumentIsArray(summaries, "summaries");
      if (!Object.prototype.hasOwnProperty.call(this.#portfolios, position2.portfolio)) {
        return;
      }
      this.#registerCurrencyTranslation(position2.instrument.currency);
      const existingBarchartSymbols = this.getPositionSymbols(false, false);
      let exchangeCode = extractExchangeCode(position2);
      let exchange = null;
      if (exchangeCode !== null) {
        exchange = this.#exchanges[exchangeCode] || null;
      }
      let currentQuote = null;
      let previousQuote = null;
      if (extractSymbolForBarchart(position2)) {
        const similarPositionItem = this.#items.find((item2) => extractSymbolForBarchart(item2.position) === extractSymbolForBarchart(position2)) || null;
        if (similarPositionItem !== null) {
          currentQuote = similarPositionItem.quote || null;
          previousQuote = similarPositionItem.previousQuote || null;
        }
      }
      this.#removePositionItem(this.#items.find((item2) => item2.position.position === position2.position));
      summaries.forEach((summary) => {
        addSummaryCurrent(this.#summariesCurrent, summary, this.#currentSummaryFrame, this.#currentSummaryRange);
        addSummaryPrevious(this.#summariesPrevious, summary, this.#previousSummaryFrame, this.#previousSummaryRanges);
        addSummaryForRange(this.#summariesWeekToDate, summary, PositionSummaryFrame.WTD, this.#weekToDateSummaryRange);
        addSummaryForRange(this.#summariesMonthToDate, summary, PositionSummaryFrame.MTD, this.#monthToDateSummaryRange);
      });
      const item = this.#createPositionItem(position2, false);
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
          groupTree = parentTree.findChild((childGroup) => childGroup.key === levelKey) || null;
        } else {
          groupTree = null;
        }
        if (groupTree !== null) {
          groupTree.getValue().addItem(item);
          createGroupOrInjectItem(groupTree, treeDefinition, dropLeft(levelDefinitions));
        } else {
          this.#createGroups(parentTree, [item], treeDefinition, levelDefinitions, []);
        }
      };
      this.#definitions.forEach((definition) => createGroupOrInjectItem(this.#trees[definition.name], definition, definition.definitions));
      const addedBarchartSymbol = extractSymbolForBarchart(item.position);
      if (addedBarchartSymbol !== null && !existingBarchartSymbols.some((existingBarchartSymbol) => existingBarchartSymbol === addedBarchartSymbol)) {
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
    removePosition(position2) {
      argumentIsRequired(position2, "position", Object);
      argumentIsRequired(position2.position, "position.position", String);
      const positionItemToRemove = this.#items.find((item) => item.position.position === position2.position);
      const positionToRemove = positionItemToRemove ? positionItemToRemove.position || null : null;
      this.#removePositionItem(positionItemToRemove);
      this.#recalculatePercentages();
      if (positionToRemove) {
        const existingBarchartSymbols = this.getPositionSymbols(false, false);
        const removedBarchartSymbol = extractSymbolForBarchart(positionToRemove);
        if (removedBarchartSymbol !== null && !existingBarchartSymbols.some((existingBarchartSymbol) => existingBarchartSymbol === removedBarchartSymbol)) {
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
        items = items.filter((item) => !item.data.expired);
      }
      const symbols = items.reduce((symbols2, item) => {
        const position2 = item.position;
        let symbol;
        if (display) {
          symbol = extractSymbolForDisplay(position2);
        } else {
          symbol = extractSymbolForBarchart(position2);
        }
        if (symbol !== null) {
          symbols2.push(symbol);
        }
        return symbols2;
      }, []);
      return unique(symbols);
    }
    /**
     * Causes a position to be flagged as locked (for editing).
     *
     * @public
     * @param {Object} position
     */
    setPositionLock(position2) {
      if (position2) {
        argumentIsRequired(position2, "position", Object);
        argumentIsRequired(position2.position, "position.position", String);
        const item = this.#items.find((i) => i.position.position === position2.position);
        if (item) {
          item.setPositionLock(position2);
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
    getPositionLock(position2) {
      argumentIsRequired(position2, "position", Object);
      argumentIsRequired(position2.position, "position.position", String);
      const item = this.#items.find((i) => i.position.position === position2.position);
      return object(item) && item.data.locked;
    }
    /**
     * Causes a position to be flagged as calculating.
     *
     * @public
     * @param {Object} position
     */
    setPositionCalculating(position2) {
      if (position2) {
        argumentIsRequired(position2, "position", Object);
        argumentIsRequired(position2.position, "position.position", String);
        const item = this.#items.find((i) => i.position.position === position2.position);
        if (item) {
          item.setPositionCalculating(position2);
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
    getPositionCalculating(position2) {
      argumentIsRequired(position2, "position", Object);
      argumentIsRequired(position2.position, "position.position", String);
      const item = this.#items.find((i) => i.position.position === position2.position);
      return object(item) && item.data.calculating;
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
      argumentIsArray(positionQuotes, "positionQuotes");
      argumentIsArray(forexQuotes, "forexQuotes");
      argumentIsOptional(force, "force", Boolean);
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
          this.#trees[key].walk((group) => group.refreshTranslations(), true, false);
        });
      }
      if (positionQuotes.length !== 0) {
        positionQuotes.forEach((quote) => {
          const symbol = quote.symbol;
          if (symbol) {
            if (Object.prototype.hasOwnProperty.call(this.#symbols, symbol)) {
              this.#symbols[symbol].forEach((item) => item.setQuote(quote, force || false));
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
      argumentIsRequired(exchange, "exchange", Object);
      argumentIsRequired(exchange.code, "exchange.code", String);
      argumentIsRequired(exchange.currentDay, "exchange.currentDay", Day, "Day");
      argumentIsRequired(exchange.currentOpened, "exchange.currentOpened", Boolean);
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
      argumentIsRequired(symbol, "symbol", String);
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
      argumentIsRequired(symbol, "symbol", String);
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
      argumentIsRequired(symbol, "symbol", String);
      argumentIsRequired(display, "display", Boolean);
      argumentIsRequired(data, "data", Object);
      let map2;
      if (display) {
        map2 = this.#symbolsDisplay;
      } else {
        map2 = this.#symbols;
      }
      if (Object.prototype.hasOwnProperty.call(map2, symbol)) {
        map2[symbol].forEach((item) => item.setPositionFundamentalData(data));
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
      argumentIsRequired(symbol, "symbol", String);
      argumentIsRequired(display, "display", Boolean);
      argumentIsRequired(exists, "exists", Boolean);
      let map2;
      if (display) {
        map2 = this.#symbolsDisplay;
      } else {
        map2 = this.#symbols;
      }
      if (Object.prototype.hasOwnProperty.call(map2, symbol)) {
        map2[symbol].forEach((item) => item.setNewsArticleExists(exists));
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
    getGroup(name, keys2, actual) {
      argumentIsRequired(name, "name", String);
      argumentIsArray(keys2, "keys", String);
      argumentIsOptional(actual, "actual", Boolean);
      const group = findNode(this.#trees[name], keys2).getValue();
      if (boolean(actual) && actual) {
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
    getGroups(name, keys2, actual) {
      argumentIsRequired(name, "name", String);
      argumentIsArray(keys2, "keys", String);
      argumentIsOptional(actual, "actual", Boolean);
      const node = findNode(this.#trees[name], keys2);
      if (boolean(actual) && actual) {
        return node.getChildren().map((node2) => node2.getValue());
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
      argumentIsRequired(group, "group", PositionGroup, "PositionGroup");
      return this.#findParentGroup(group, (candidate) => true);
    }
    /**
     * Returns the parent {@link PositionGroup} which represents a portfolio.
     *
     * @public
     * @param {PositionGroup} group
     * @returns {PositionGroup|null}
     */
    getParentGroupForPortfolio(group) {
      argumentIsRequired(group, "group", PositionGroup, "PositionGroup");
      return this.#findParentGroup(group, (candidate) => candidate.definition.type === PositionLevelType.PORTFOLIO);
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
    getPositions(portfolio2) {
      argumentIsRequired(portfolio2, "portfolio", String);
      return getPositionItemsForPortfolio(this.#items, portfolio2).map((item) => {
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
    getPosition(portfolio2, position2) {
      argumentIsRequired(position2, "position", String);
      return this.getPositions(portfolio2).find((p) => p.position === position2) || null;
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
      argumentIsRequired(value, "value", Boolean);
      if (this.#useBarchartPriceFormattingRules !== value) {
        this.#useBarchartPriceFormattingRules = value;
        Object.keys(this.#trees).forEach((key) => {
          this.#trees[key].walk((group) => group.setBarchartPriceFormattingRules(this.#useBarchartPriceFormattingRules));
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
            parentGroup.setExcludedItems(unique(excludedItems));
          }
        }, false);
        if (treeDefinition.exclusionDependencies.length > 0) {
          const dependantTrees = treeDefinition.exclusionDependencies.reduce((trees, name) => {
            if (Object.prototype.hasOwnProperty.call(this.#trees, name)) {
              trees.push(this.#trees[name]);
            }
            return trees;
          }, []);
          if (dependantTrees.length > 0) {
            let excludedItems = [];
            groupTree.getRoot().walk((childGroup) => {
              if (childGroup.excluded) {
                excludedItems = excludedItems.concat(childGroup.items);
              }
            }, false, false);
            dependantTrees.forEach((dependantTrees2) => {
              dependantTrees2.walk((childGroup) => {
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
      const populatedObjects = groupBy(items, levelDefinition.keySelector);
      const populatedGroups = Object.keys(populatedObjects).reduce((list, key) => {
        const items2 = populatedObjects[key];
        const first2 = items2[0];
        const group = new PositionGroup(levelDefinition, items2, levelDefinition.currencySelector(first2), currencyTranslator, key, levelDefinition.descriptionSelector(first2), this.getCalculationsSuspended());
        group.setBarchartPriceFormattingRules(this.#useBarchartPriceFormattingRules);
        list.push(group);
        return list;
      }, []);
      const requiredGroupsToUse = overrideRequiredGroups || levelDefinition.requiredGroups;
      const missingGroups = difference(requiredGroupsToUse.map((group) => group.key), populatedGroups.map((group) => group.key)).map((key) => {
        return requiredGroupsToUse.find((g) => g.key === key);
      });
      const emptyGroups = missingGroups.map((group) => {
        const empty2 = new PositionGroup(levelDefinition, [], group.currency, currencyTranslator, group.key, group.description, this.getCalculationsSuspended());
        empty2.setBarchartPriceFormattingRules(this.#useBarchartPriceFormattingRules);
        return empty2;
      });
      const compositeGroups = populatedGroups.concat(emptyGroups);
      const comparator2 = createGroupComparator(levelDefinition.requiredGroups);
      compositeGroups.forEach((group) => {
        const childTree = parentTree.addChild(group, comparator2);
        this.#nodes[group.id] = childTree;
        group.setParentGroup(this.getParentGroup(group));
        group.setPortfolioGroup(this.getParentGroupForPortfolio(group));
        this.#initializeGroupObservers(childTree, treeDefinition);
        this.#createGroups(childTree, group.items, treeDefinition, dropLeft(levelDefinitions));
      });
    }
    #updateEmptyPortfolioGroups(portfolio2) {
      Object.keys(this.#trees).forEach((key) => {
        this.#trees[key].walk((group) => {
          if (group.definition.type === PositionLevelType.PORTFOLIO && group.key === PositionLevelDefinition.getKeyForPortfolioGroup(portfolio2) && group.getIsEmpty()) {
            group.updatePortfolio(portfolio2);
          }
        }, true, false);
      });
    }
    #createPositionItem(position2, requireCurrentSummary) {
      const portfolio2 = this.#portfolios[position2.portfolio];
      if (portfolio2) {
        const currentSummary = this.#summariesCurrent[position2.position] || null;
        const previousSummaries = this.#summariesPrevious[position2.position] || getSummaryArray(this.#previousSummaryRanges);
        const periodSummaries = {
          weekToDate: this.#summariesWeekToDate[position2.position] || null,
          monthToDate: this.#summariesMonthToDate[position2.position] || null
        };
        if (!requireCurrentSummary || currentSummary !== null) {
          return new PositionItem(portfolio2, position2, currentSummary, previousSummaries, this.#reporting, this.#reportDate, periodSummaries);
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
      remove(this.#items, (i) => i === positionItem);
      const barchartSymbol = extractSymbolForBarchart(positionItem.position);
      if (Object.prototype.hasOwnProperty.call(this.#symbols, barchartSymbol)) {
        remove(this.#symbols[barchartSymbol], (i) => i === positionItem);
      }
      const displaySymbol = extractSymbolForDisplay(positionItem.position);
      if (Object.prototype.hasOwnProperty.call(this.#symbolsDisplay, displaySymbol)) {
        remove(this.#symbolsDisplay[displaySymbol], (i) => i === positionItem);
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
      groupNodeToSever.walk((group) => {
        delete this.#nodes[group.id];
        if (Object.prototype.hasOwnProperty.call(this.#groupObservers, group.id)) {
          const disposable = this.#groupObservers[group.id];
          delete this.#groupObservers[group.id];
          disposable.dispose();
        }
      }, false, true);
    }
    #disposeTree(tree) {
      tree.getChildren().slice().forEach((child) => this.#disposeGroupTree(child));
    }
    #disposeGroupTree(groupTree) {
      groupTree.walk((group) => {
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
        this.#trees[key].walk((group) => group.refreshMarketPercent(), false, false);
      });
    }
    toString() {
      return "[PositionContainer]";
    }
  };
  function findNode(tree, keys2) {
    return keys2.reduce((tree2, key) => tree2.findChild((group) => group.key === key), tree);
  }
  function getForexSymbolForTranslation(currency) {
    if (!(currency instanceof Currency) || currency === DEFAULT_CURRENCY) {
      return null;
    }
    const currencyToUse = currency === Currency.GBX ? Currency.GBP : currency;
    return `^${DEFAULT_CURRENCY.code}${currencyToUse.code}`;
  }
  function extractSymbolForBarchart(position2) {
    if (position2.instrument && position2.instrument.symbol && position2.instrument.symbol.barchart) {
      return position2.instrument.symbol.barchart;
    }
    return null;
  }
  function extractSymbolForDisplay(position2) {
    if (position2.instrument && position2.instrument.symbol && position2.instrument.symbol.display) {
      return position2.instrument.symbol.display;
    }
    return null;
  }
  function extractExchangeCode(position2) {
    if (position2.instrument && position2.instrument.exchange) {
      return position2.instrument.exchange;
    }
    return null;
  }
  function createGroupComparator(requiredGroups) {
    let builder;
    if (requiredGroups.length !== 0) {
      const ordering = requiredGroups.reduce((map2, group, index) => {
        map2[group.description] = index;
        return map2;
      }, {});
      const getIndex = (description) => {
        if (Object.prototype.hasOwnProperty.call(ordering, description)) {
          return ordering[description];
        } else {
          return Number.MAX_VALUE;
        }
      };
      builder = ComparatorBuilder.startWith((a, b) => {
        return compareNumbers(getIndex(a.description), getIndex(b.description));
      }).thenBy((a, b) => {
        return compareStrings(a.description, b.description);
      });
    } else {
      builder = ComparatorBuilder.startWith((a, b) => {
        return compareStrings(a.description, b.description);
      });
    }
    return builder.toComparator();
  }
  function getPositionItemsForPortfolio(items, portfolio2) {
    return items.reduce((positionItems, item) => {
      if (item.position.portfolio === portfolio2) {
        positionItems.push(item);
      }
      return positionItems;
    }, []);
  }
  function getSummaryArray(ranges) {
    return ranges.map((range) => null);
  }
  function addSummaryCurrent(map2, summary, currentSummaryFrame, currentSummaryRange) {
    if (summary.frame === currentSummaryFrame && currentSummaryRange.start.getIsEqual(summary.start.date) && currentSummaryRange.end.getIsEqual(summary.end.date)) {
      const key = summary.position;
      map2[key] = summary;
    }
  }
  function addSummaryPrevious(map2, summary, previousSummaryFrame, previousSummaryRanges) {
    if (summary.frame === previousSummaryFrame) {
      const key = summary.position;
      if (!Object.prototype.hasOwnProperty.call(map2, key)) {
        map2[key] = getSummaryArray(previousSummaryRanges);
      }
      const index = previousSummaryRanges.findIndex((r) => r.start.getIsEqual(summary.start.date) && r.end.getIsEqual(summary.end.date));
      if (!(index < 0)) {
        map2[key][index] = summary;
      }
    }
  }
  function addSummaryForRange(map2, summary, frame, range) {
    if (range !== null && summary.frame === frame && range.start.getIsEqual(summary.start.date) && range.end.getIsEqual(summary.end.date)) {
      map2[summary.position] = summary;
    }
  }
  function addBarchartSymbol(map2, item) {
    const barchartSymbol = extractSymbolForBarchart(item.position);
    if (barchartSymbol) {
      if (!Object.prototype.hasOwnProperty.call(map2, barchartSymbol)) {
        map2[barchartSymbol] = [];
      }
      map2[barchartSymbol].push(item);
    }
  }
  function addDisplaySymbol(map2, item) {
    const displaySymbol = extractSymbolForDisplay(item.position);
    if (displaySymbol) {
      if (!Object.prototype.hasOwnProperty.call(map2, displaySymbol)) {
        map2[displaySymbol] = [];
      }
      map2[displaySymbol].push(item);
    }
  }

  // test/utils/processing/PositionTestFactory.js
  var positionCounter = 0;
  function resetPositionCounter() {
    positionCounter = 0;
  }
  function createPortfolio(portfolio2, name, overrides) {
    return Object.assign({
      portfolio: portfolio2 || "My Portfolio",
      name: name || "Portfolio"
    }, overrides || {});
  }
  function createPosition(portfolio2, symbol, currency, overrides) {
    return Object.assign({
      portfolio: portfolio2,
      position: (positionCounter++).toString(),
      instrument: {
        symbol: {
          barchart: symbol
        },
        currency: currency || Currency.USD,
        type: InstrumentType.EQUITY
      },
      snapshot: {
        basis: new Decimal(123),
        value: new Decimal(456),
        open: new Decimal(1),
        direction: PositionDirection.LONG,
        income: new Decimal(0),
        gain: new Decimal(0),
        buys: new Decimal(50),
        sells: new Decimal(0)
      }
    }, overrides || {});
  }
  function createSummaries(position2, frame, count) {
    const ranges = frame.getRecentRanges(count - 1);
    return ranges.map((range) => {
      return {
        portfolio: position2.portfolio,
        position: position2.position,
        frame,
        start: {
          date: range.start,
          open: position2.snapshot.open,
          value: position2.snapshot.value,
          basis: position2.snapshot.basis
        },
        end: {
          date: range.end,
          open: position2.snapshot.open,
          value: position2.snapshot.value,
          basis: position2.snapshot.basis
        },
        period: {
          buys: new Decimal(0),
          sells: new Decimal(0),
          income: new Decimal(0),
          realized: new Decimal(0),
          unrealized: new Decimal(0)
        }
      };
    });
  }

  // test/specs/processing/PositionContainerSpec.js
  describe("When a position container data is gathered", () => {
    "use strict";
    describe("for two portfolios, each with the same position, and the second portfolio with an addition position", () => {
      let portfolios;
      let positions;
      let summaries;
      beforeEach(() => {
        resetPositionCounter();
        portfolios = [
          createPortfolio("My First Portfolio", "a"),
          createPortfolio("My Second Portfolio", "b")
        ];
        positions = [
          createPosition("My First Portfolio", "AAPL"),
          createPosition("My Second Portfolio", "AAPL"),
          createPosition("My Second Portfolio", "TSLA")
        ];
        summaries = positions.reduce((accumulator, position2) => {
          accumulator = accumulator.concat(createSummaries(position2, PositionSummaryFrame.YTD, 1));
          accumulator = accumulator.concat(createSummaries(position2, PositionSummaryFrame.YEARLY, 3));
          accumulator = accumulator.concat(createSummaries(position2, PositionSummaryFrame.WTD, 1));
          accumulator = accumulator.concat(createSummaries(position2, PositionSummaryFrame.MTD, 1));
          return accumulator;
        }, []);
      });
      describe("and a container is created grouping by total, portfolio, and instrument", () => {
        let name;
        let definitions;
        let container;
        beforeEach(() => {
          definitions = [
            new PositionTreeDefinitions(name = "the only tree", [
              new PositionLevelDefinition("Total", PositionLevelType.OTHER, (x) => "totals", (x) => "Total", (x) => Currency.CAD),
              new PositionLevelDefinition("Portfolio", PositionLevelType.PORTFOLIO, (x) => x.portfolio.portfolio, (x) => x.portfolio.name, (x) => Currency.CAD),
              new PositionLevelDefinition("Position", PositionLevelType.POSITION, (x) => x.position.position, (x) => x.position.instrument.symbol.barchart, (x) => x.position.instrument.currency)
            ])
          ];
          try {
            container = new PositionContainer(definitions, portfolios, positions, summaries);
          } catch (e) {
            console.log(e);
          }
        });
        it('the "Total" group should have two children groups', () => {
          expect(container.getGroups(name, ["totals"]).length).toEqual(2);
        });
        it('the "Total" group should expose binding data, not raw position items', () => {
          const group = container.getGroup(name, ["totals"]);
          expect({
            description: group.formatted.description,
            items: group.items,
            positions: group.formatted.positions
          }).toEqual({
            description: "Total",
            items: void 0,
            positions: []
          });
        });
        it('The "a" portfolio group should have one child group', () => {
          expect(container.getGroups(name, ["totals", "My First Portfolio"]).length).toEqual(1);
        });
        it('the "a" position group should expose one formatted position', () => {
          const group = container.getGroup(name, ["totals", "My First Portfolio", positions[0].position]);
          expect(group.formatted.positions.map((position2) => position2.position)).toEqual([positions[0].position]);
        });
        it("the position group should expose current WTD and MTD returns", () => {
          const group = container.getGroup(name, ["totals", "My First Portfolio", positions[0].position]);
          expect({
            monthToDatePercent: group.formatted.monthToDatePercent,
            weekToDatePercent: group.formatted.weekToDatePercent
          }).toEqual({
            monthToDatePercent: "0.00%",
            weekToDatePercent: "0.00%"
          });
        });
        it('The "b" portfolio group should have two child groups', () => {
          expect(container.getGroups(name, ["totals", "My Second Portfolio"]).length).toEqual(2);
        });
        it('the "b" portfolio group should expose two child bindings', () => {
          const groups = container.getGroups(name, ["totals", "My Second Portfolio"]);
          expect(groups.map((group) => group.formatted.position)).toEqual([positions[1].position, positions[2].position]);
        });
        it("the formatted position group binding should update after a quote change", () => {
          const group = container.getGroup(name, ["totals", "My First Portfolio", positions[0].position]);
          container.setQuotes([{ lastPrice: 200, symbol: "AAPL" }], []);
          expect(group.formatted.currentPrice).toEqual("200.00");
        });
        it("the formatted position group binding should update after a fundamental data change", () => {
          const group = container.getGroup(name, ["totals", "My First Portfolio", positions[0].position]);
          container.setPositionFundamentalData("AAPL", false, {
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
  describe("When an aggregation tree is replaced", () => {
    "use strict";
    const treeName = "positions";
    const createPortfolioTreeDefinition = () => {
      return new PositionTreeDefinitions(treeName, [
        new PositionLevelDefinition("Total", PositionLevelType.OTHER, (x) => "totals", (x) => "Total", (x) => Currency.USD),
        new PositionLevelDefinition("Portfolio", PositionLevelType.PORTFOLIO, (x) => x.portfolio.portfolio, (x) => x.portfolio.name, (x) => Currency.USD),
        new PositionLevelDefinition("Position", PositionLevelType.POSITION, (x) => x.position.position, (x) => x.position.instrument.symbol.barchart, (x) => x.position.instrument.currency)
      ]);
    };
    const createAssetTreeDefinition = () => {
      return new PositionTreeDefinitions(treeName, [
        new PositionLevelDefinition("Total", PositionLevelType.OTHER, (x) => "totals", (x) => "Total", (x) => Currency.USD),
        new PositionLevelDefinition("Asset", PositionLevelType.OTHER, (x) => PositionLevelDefinition.getKeyForAssetClassGroup(x.position.instrument.type, x.position.instrument.currency), (x) => x.position.instrument.type.alternateDescription, (x) => x.position.instrument.currency),
        new PositionLevelDefinition("Position", PositionLevelType.POSITION, (x) => x.position.position, (x) => x.position.instrument.symbol.barchart, (x) => x.position.instrument.currency)
      ]);
    };
    beforeEach(() => {
      resetPositionCounter();
    });
    for (const preserveTopLevelGroups of [false, true]) {
      it(`should preserve cached quote fields after replacing a tree with preserveTopLevelGroups=${preserveTopLevelGroups}`, () => {
        const portfolio2 = createPortfolio("portfolio", "Portfolio");
        const position2 = createPosition(portfolio2.portfolio, "AAPL", Currency.USD);
        const initial = createPortfolioTreeDefinition();
        const assets = createAssetTreeDefinition();
        const replacement = new PositionTreeDefinitions(treeName, [initial.definitions[0], ...assets.definitions.slice(1)]);
        const container = new PositionContainer([initial], [portfolio2], [position2], []);
        const fields = ["currentPrice", "quoteLast", "quoteOpen", "quoteHigh", "quoteLow", "quoteChange", "quoteChangePercent", "quoteTime", "quoteVolume", "quantity", "market"];
        container.setQuotes([{ symbol: "AAPL", lastPrice: 200, previousPrice: 190, openPrice: 198, highPrice: 205, lowPrice: 195, priceChange: 10, percentChange: 0.05, timeDisplay: "10:30", volume: 5e3 }], []);
        const original = container.getGroup(treeName, ["totals", portfolio2.portfolio, position2.position]);
        const before = fields.map((field) => original.data[field]);
        spyOn(container, "setQuotes").and.callThrough();
        container.replaceTree(replacement, preserveTopLevelGroups);
        const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);
        const rebuilt = container.getGroup(treeName, ["totals", assetKey, position2.position]);
        expect({ values: fields.map((field) => rebuilt.data[field]), replays: container.setQuotes.calls.count() }).toEqual({ values: before, replays: 0 });
      });
    }
    it("should expose groups from the replacement definition", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const position2 = createPosition(portfolio2.portfolio, "AAPL", Currency.USD);
      const container = new PositionContainer([createPortfolioTreeDefinition()], [portfolio2], [position2], []);
      container.replaceTree(createAssetTreeDefinition());
      const groups = container.getGroups(treeName, ["totals"]);
      expect(groups.map((group) => group.data.key)).toEqual([
        PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD)
      ]);
    });
    it("should inject new positions into the replacement definition", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const position2 = createPosition(portfolio2.portfolio, "AAPL", Currency.USD);
      const container = new PositionContainer([createPortfolioTreeDefinition()], [portfolio2], [position2], []);
      container.replaceTree(createAssetTreeDefinition());
      const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);
      const groups = container.getGroups(treeName, ["totals", assetKey]);
      container.updatePosition(createPosition(portfolio2.portfolio, "TSLA", Currency.USD), []);
      expect(groups.length).toEqual(2);
    });
    it("should dispose bindings from the replaced tree", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const position2 = createPosition(portfolio2.portfolio, "AAPL", Currency.USD);
      const container = new PositionContainer([createPortfolioTreeDefinition()], [portfolio2], [position2], []);
      const group = container.getGroup(treeName, ["totals", portfolio2.portfolio, position2.position]);
      const currentPrice = group.data.currentPrice;
      container.replaceTree(createAssetTreeDefinition());
      container.setQuotes([{ lastPrice: 200, symbol: "AAPL" }], []);
      expect(group.data.currentPrice).toEqual(currentPrice);
    });
    it("should preserve top-level group bindings when requested", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const position2 = createPosition(portfolio2.portfolio, "AAPL", Currency.USD);
      const totalDefinition = new PositionLevelDefinition("Total", PositionLevelType.OTHER, (x) => "totals", (x) => "Total", (x) => Currency.USD);
      const initialDefinition = new PositionTreeDefinitions(treeName, [
        totalDefinition,
        new PositionLevelDefinition("Portfolio", PositionLevelType.PORTFOLIO, (x) => x.portfolio.portfolio, (x) => x.portfolio.name, (x) => Currency.USD),
        new PositionLevelDefinition("Position", PositionLevelType.POSITION, (x) => x.position.position, (x) => x.position.instrument.symbol.barchart, (x) => x.position.instrument.currency)
      ]);
      const replacementDefinition = new PositionTreeDefinitions(treeName, [
        totalDefinition,
        new PositionLevelDefinition("Asset", PositionLevelType.OTHER, (x) => PositionLevelDefinition.getKeyForAssetClassGroup(x.position.instrument.type, x.position.instrument.currency), (x) => x.position.instrument.type.alternateDescription, (x) => x.position.instrument.currency),
        new PositionLevelDefinition("Position", PositionLevelType.POSITION, (x) => x.position.position, (x) => x.position.instrument.symbol.barchart, (x) => x.position.instrument.currency)
      ]);
      const container = new PositionContainer([initialDefinition], [portfolio2], [position2], []);
      const total = container.getGroup(treeName, ["totals"]);
      container.replaceTree(replacementDefinition, true);
      expect(container.getGroup(treeName, ["totals"])).toBe(total);
    });
  });
  describe("When a position container uses currencies outside its default currency list", () => {
    "use strict";
    const treeName = "positions";
    const createDefinitions = () => {
      return [
        new PositionTreeDefinitions(treeName, [
          new PositionLevelDefinition("Total", PositionLevelType.OTHER, (x) => "totals", (x) => "Total", (x) => Currency.USD),
          new PositionLevelDefinition("Portfolio", PositionLevelType.PORTFOLIO, (x) => x.portfolio.portfolio, (x) => x.portfolio.name, (x) => Currency.USD),
          new PositionLevelDefinition("Position", PositionLevelType.POSITION, (x) => x.position.position, (x) => x.position.instrument.symbol.barchart, (x) => x.position.instrument.currency)
        ])
      ];
    };
    const createAssetDefinitions = () => {
      return [
        new PositionTreeDefinitions(treeName, [
          new PositionLevelDefinition("Total", PositionLevelType.OTHER, (x) => "totals", (x) => "Total", (x) => Currency.USD),
          new PositionLevelDefinition("Portfolio", PositionLevelType.PORTFOLIO, (x) => x.portfolio.portfolio, (x) => x.portfolio.name, (x) => Currency.USD),
          new PositionLevelDefinition("Asset", PositionLevelType.OTHER, (x) => PositionLevelDefinition.getKeyForAssetClassGroup(x.position.instrument.type, x.position.instrument.currency), (x) => `${x.position.instrument.type.alternateDescription} (${x.position.instrument.currency.code})`, (x) => x.position.instrument.currency),
          new PositionLevelDefinition("Position", PositionLevelType.POSITION, (x) => x.position.position, (x) => x.position.instrument.symbol.barchart, (x) => x.position.instrument.currency)
        ])
      ];
    };
    beforeEach(() => {
      resetPositionCounter();
    });
    it("should register the forex symbol required by an initial ILS position", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const position2 = createPosition(portfolio2.portfolio, "ILS", Currency.ILS);
      const container = new PositionContainer(createDefinitions(), [portfolio2], [position2], []);
      expect(container.getForexSymbols()).toContain("^USDILS");
    });
    it("should notify observers when an SGD position is added after construction", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const container = new PositionContainer(createDefinitions(), [portfolio2], [], []);
      const symbols = [];
      container.registerForexSymbolAddedHandler((symbol) => symbols.push(symbol));
      container.updatePosition(createPosition(portfolio2.portfolio, "SGD", Currency.SGD), []);
      expect(symbols).toEqual(["^USDSGD"]);
    });
    it("should expose a new ILS asset group through existing bindings when a position is added", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const initialPosition = createPosition(portfolio2.portfolio, "USD", Currency.USD);
      const container = new PositionContainer(createAssetDefinitions(), [portfolio2], [initialPosition], []);
      const assetGroups = container.getGroups(treeName, ["totals", portfolio2.portfolio]);
      container.updatePosition(createPosition(portfolio2.portfolio, "ILS", Currency.ILS), []);
      expect(assetGroups.map((group) => ({ key: group.data.key, description: group.data.description }))).toContain({
        key: PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.ILS),
        description: "Equities (ILS)"
      });
    });
    it("should sort asset groups when a position creates a group after construction", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const initialPosition = createPosition(portfolio2.portfolio, "USD", Currency.USD);
      const container = new PositionContainer(createAssetDefinitions(), [portfolio2], [initialPosition], []);
      const assetGroups = container.getGroups(treeName, ["totals", portfolio2.portfolio]);
      container.updatePosition(createPosition(portfolio2.portfolio, "ILS", Currency.ILS), []);
      expect(assetGroups.map((group) => group.data.description)).toEqual(["Equities (ILS)", "Equities (USD)"]);
    });
    it("should sort position groups when a position is added after construction", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const initialPosition = createPosition(portfolio2.portfolio, "USD", Currency.USD);
      const container = new PositionContainer(createAssetDefinitions(), [portfolio2], [initialPosition], []);
      const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);
      const positionGroups = container.getGroups(treeName, ["totals", portfolio2.portfolio, assetKey]);
      container.updatePosition(createPosition(portfolio2.portfolio, "AA", Currency.USD), []);
      expect(positionGroups.map((group) => group.data.description)).toEqual(["AA", "USD"]);
    });
    it("should preserve position group ordering when an existing position is updated", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const firstPosition = createPosition(portfolio2.portfolio, "AA", Currency.USD);
      const secondPosition = createPosition(portfolio2.portfolio, "USD", Currency.USD);
      const container = new PositionContainer(createAssetDefinitions(), [portfolio2], [firstPosition, secondPosition], []);
      const assetKey = PositionLevelDefinition.getKeyForAssetClassGroup(InstrumentType.EQUITY, Currency.USD);
      const positionGroups = container.getGroups(treeName, ["totals", portfolio2.portfolio, assetKey]);
      container.updatePosition(firstPosition, []);
      expect(positionGroups.map((group) => group.data.description)).toEqual(["AA", "USD"]);
    });
    it("should preserve required group ordering when a position creates a group after construction", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const requiredGroups = [
        { key: Currency.USD.code, description: "Z USD", currency: Currency.USD },
        { key: Currency.CAD.code, description: "Y CAD", currency: Currency.CAD }
      ];
      const definitions = [
        new PositionTreeDefinitions(treeName, [
          new PositionLevelDefinition("Total", PositionLevelType.OTHER, (x) => "totals", (x) => "Total", (x) => Currency.USD),
          new PositionLevelDefinition("Currency", PositionLevelType.OTHER, (x) => x.position.instrument.currency.code, (x) => `Z ${x.position.instrument.currency.code}`, (x) => x.position.instrument.currency, requiredGroups)
        ])
      ];
      const initialPosition = createPosition(portfolio2.portfolio, "USD", Currency.USD);
      const container = new PositionContainer(definitions, [portfolio2], [initialPosition], []);
      const groups = container.getGroups(treeName, ["totals"]);
      container.updatePosition(createPosition(portfolio2.portfolio, "ILS", Currency.ILS), []);
      expect(groups.map((group) => group.data.description)).toEqual(["Z USD", "Y CAD", "Z ILS"]);
    });
    it("should notify observers only once for multiple positions using the same new currency", () => {
      const portfolio2 = createPortfolio("portfolio", "Portfolio");
      const container = new PositionContainer(createDefinitions(), [portfolio2], [], []);
      const symbols = [];
      container.registerForexSymbolAddedHandler((symbol) => symbols.push(symbol));
      container.updatePosition(createPosition(portfolio2.portfolio, "SGD-1", Currency.SGD), []);
      container.updatePosition(createPosition(portfolio2.portfolio, "SGD-2", Currency.SGD), []);
      expect(symbols.length).toEqual(1);
    });
    it("should preserve known exchange rates when a new currency is registered", () => {
      const firstPortfolio = createPortfolio("first", "First");
      const secondPortfolio = createPortfolio("second", "Second");
      const firstPosition = createPosition(firstPortfolio.portfolio, "ILS", Currency.ILS);
      const container = new PositionContainer(createDefinitions(), [firstPortfolio, secondPortfolio], [firstPosition], []);
      container.setQuotes([], [{ symbol: "^USDILS", lastPrice: 4 }]);
      container.updatePosition(createPosition(secondPortfolio.portfolio, "SGD", Currency.SGD), []);
      const firstPortfolioGroup = container.getGroup(treeName, ["totals", firstPortfolio.portfolio]);
      expect(firstPortfolioGroup.formatted.market).toEqual("114.00");
    });
  });

  // test/specs/processing/PositionGroupSpec.js
  describe("When a position group is used", () => {
    "use strict";
    function createItem(symbol, portfolioName) {
      const portfolio2 = createPortfolio(portfolioName || "My Portfolio", portfolioName || "Portfolio");
      const position2 = createPosition(portfolio2.portfolio, symbol);
      const currentSummary = createSummaries(position2, PositionSummaryFrame.YTD, 1)[0];
      const previousSummaries = createSummaries(position2, PositionSummaryFrame.YEARLY, 3);
      return new PositionItem(portfolio2, position2, currentSummary, previousSummaries);
    }
    function createReturnItem(symbol, daysHeld, buys) {
      const today = new Day(2026, 7, 16);
      const portfolio2 = createPortfolio(`${symbol} Portfolio`, `${symbol} Portfolio`);
      const position2 = createPosition(portfolio2.portfolio, symbol);
      const currentSummary = createSummaries(position2, PositionSummaryFrame.YTD, 1)[0];
      const previousSummaries = createSummaries(position2, PositionSummaryFrame.YEARLY, 3);
      const createCurrentPeriodSummary = (frame) => {
        const summary = createSummaries(position2, frame, 1)[0];
        summary.start.value = new Decimal(100);
        summary.end.value = new Decimal(100);
        summary.end.basis = new Decimal(-100);
        return summary;
      };
      position2.opening = { date: today.subtractDays(daysHeld) };
      position2.snapshot.basis = new Decimal(-100);
      position2.snapshot.buys = buys || new Decimal(-100);
      position2.snapshot.open = new Decimal(1);
      position2.snapshot.value = new Decimal(100);
      currentSummary.start.value = new Decimal(100);
      currentSummary.end.value = new Decimal(100);
      currentSummary.end.basis = new Decimal(-100);
      currentSummary.end.open = new Decimal(1);
      const item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today, {
        weekToDate: createCurrentPeriodSummary(PositionSummaryFrame.WTD),
        monthToDate: createCurrentPeriodSummary(PositionSummaryFrame.MTD)
      });
      item.setQuote({
        lastDay: today,
        lastPrice: 110,
        previousPrice: 100,
        symbol
      });
      return item;
    }
    function createIncomeItem(symbol, currentIncome, previousIncome) {
      const portfolio2 = createPortfolio(`${symbol} Portfolio`, `${symbol} Portfolio`);
      const position2 = createPosition(portfolio2.portfolio, symbol);
      const currentSummary = createSummaries(position2, PositionSummaryFrame.YTD, 1)[0];
      const previousSummaries = createSummaries(position2, PositionSummaryFrame.YEARLY, 3);
      currentSummary.period.income = currentIncome;
      previousSummaries[previousSummaries.length - 1].period.income = previousIncome;
      return new PositionItem(portfolio2, position2, currentSummary, previousSummaries);
    }
    function createDividendItem(symbol, dividends, currentDividends, previousDividends) {
      const portfolio2 = createPortfolio(`${symbol} Portfolio`, `${symbol} Portfolio`);
      const position2 = createPosition(portfolio2.portfolio, symbol);
      const currentSummary = createSummaries(position2, PositionSummaryFrame.YTD, 1)[0];
      const previousSummaries = createSummaries(position2, PositionSummaryFrame.YEARLY, 3);
      position2.snapshot.dividends = dividends;
      currentSummary.period.dividends = currentDividends;
      previousSummaries[previousSummaries.length - 1].period.dividends = previousDividends;
      return new PositionItem(portfolio2, position2, currentSummary, previousSummaries);
    }
    function createDefinition(type) {
      return new PositionLevelDefinition(
        type.description,
        type,
        (item) => item.position.position,
        (item) => item.position.instrument.symbol.barchart,
        (item) => item.position.instrument.currency
      );
    }
    function createGroup(type, items) {
      const firstItem = items[0] || null;
      const key = firstItem ? firstItem.position.position : "group";
      const description = firstItem ? firstItem.position.instrument.symbol.barchart : "Group";
      return new PositionGroup(createDefinition(type), items, Currency.USD, new CurrencyTranslator([]), key, description, false);
    }
    beforeEach(() => {
      resetPositionCounter();
    });
    it("should expose binding data for the formatted group payload", () => {
      const item = createItem("AAPL");
      const group = createGroup(PositionLevelType.POSITION, [item]);
      expect({
        data: group.binding.data,
        description: group.binding.description,
        formatted: group.binding.formatted,
        key: group.binding.key
      }).toEqual({
        data: group.data,
        description: group.description,
        formatted: group.data,
        key: group.key
      });
    });
    it("should execute group actions from the binding", () => {
      const item = createItem("AAPL");
      const group = createGroup(PositionLevelType.POSITION, [item]);
      const excludedChanges = [];
      group.registerGroupExcludedChangeHandler((value) => excludedChanges.push(value));
      group.binding.setExcluded(true);
      group.binding.setFilterMode(FilterMode.CLOSED);
      expect({
        excluded: group.excluded,
        excludedChanges,
        formattedExcluded: group.data.excluded,
        filterModeCode: group.data.filterModeCode
      }).toEqual({
        excluded: true,
        excludedChanges: [true],
        formattedExcluded: true,
        filterModeCode: FilterMode.CLOSED.code
      });
    });
    it("should expose formatted position data for a single-position group", () => {
      const item = createItem("AAPL");
      const group = createGroup(PositionLevelType.POSITION, [item]);
      expect({
        instruments: group.data.positions.map((position2) => position2.instrument),
        positions: group.data.positions.map((position2) => position2.position),
        single: group.single
      }).toEqual({
        instruments: [item.position.instrument],
        positions: [item.position.position],
        single: true
      });
    });
    for (const type of [PositionLevelType.POSITION, PositionLevelType.INSTRUMENT]) {
      it(`should initialize cached quote fields for a ${type.code} group without replaying quotes`, () => {
        const item = createItem("AAPL");
        const quote = { symbol: "AAPL", lastPrice: 200, previousPrice: 190, openPrice: 198, highPrice: 205, lowPrice: 195, priceChange: 10, percentChange: 0.05, timeDisplay: "10:30", volume: 5e3 };
        item.setQuote(quote);
        const original = createGroup(type, [item]);
        const fields = ["currentPrice", "quoteLast", "quoteOpen", "quoteHigh", "quoteLow", "quoteChange", "quoteChangePercent", "quoteTime", "quoteVolume"];
        item.setQuote(quote, true);
        const changes = [];
        item.registerQuoteChangeHandler((value) => changes.push(value));
        const rebuilt = createGroup(type, [item]);
        expect({ values: fields.map((field) => rebuilt.data[field]), changes }).toEqual({ values: fields.map((field) => original.data[field]), changes: [] });
      });
    }
    it("should restore cached quote fields when group calculations resume", () => {
      const item = createItem("AAPL");
      const group = createGroup(PositionLevelType.POSITION, [item]);
      group.suspendCalculations();
      item.setQuote({ symbol: "AAPL", lastPrice: 200, openPrice: 198 });
      group.resumeCalculations();
      expect(group.data.quoteOpen).toEqual("198.00");
    });
    it("should update quote fields when an item quote changes", () => {
      const item = createItem("AAPL");
      const group = createGroup(PositionLevelType.POSITION, [item]);
      item.setQuote({
        highPrice: 205,
        lastPrice: 200,
        lowPrice: 195,
        openPrice: 198,
        previousPrice: 190,
        priceChange: 10,
        symbol: "AAPL"
      });
      expect({
        currentPrice: group.data.currentPrice,
        quoteChange: group.data.quoteChange,
        quoteHigh: group.data.quoteHigh,
        quoteLow: group.data.quoteLow,
        quoteOpen: group.data.quoteOpen
      }).toEqual({
        currentPrice: "200.00",
        quoteChange: "10.00",
        quoteHigh: "205.00",
        quoteLow: "195.00",
        quoteOpen: "198.00"
      });
    });
    it("should update today price fields for a homogeneous group when item quotes change", () => {
      const firstItem = createItem("AAPL", "First Portfolio");
      const secondItem = createItem("AAPL", "Second Portfolio");
      const group = createGroup(PositionLevelType.INSTRUMENT, [firstItem, secondItem]);
      const today = Day.getToday();
      const quote = {
        lastDay: today,
        lastPrice: 200,
        previousPrice: 190,
        symbol: "AAPL"
      };
      const exchange = {
        code: "NYSE",
        currentDay: today,
        currentOpened: true
      };
      firstItem.setExchangeStatus(exchange);
      secondItem.setExchangeStatus(exchange);
      firstItem.setQuote(quote);
      secondItem.setQuote(quote);
      expect({
        gainToday: group.data.gainToday,
        homogeneous: group.homogeneous,
        single: group.single,
        todayExchange: group.data.todayExchange,
        todayPrice: group.data.todayPrice,
        todayPricePrevious: group.data.todayPricePrevious,
        todayQuote: group.data.todayQuote,
        unrealizedToday: group.data.unrealizedToday
      }).toEqual({
        gainToday: "20.00",
        homogeneous: true,
        single: false,
        todayExchange: today.format(),
        todayPrice: "200.00",
        todayPricePrevious: "190.00",
        todayQuote: today.format(),
        unrealizedToday: "20.00"
      });
    });
    it("should format fundamental data for a single-position group", () => {
      const item = createItem("AAPL");
      const group = createGroup(PositionLevelType.POSITION, [item]);
      item.setPositionFundamentalData({
        raw: {
          percentChange1m: 0.01,
          percentChange1y: 0.02,
          percentChange3m: 0.03,
          percentChangeYtd: 0.04
        }
      });
      expect({
        fundamental: group.data.fundamental,
        percentChange1m: group.data.fundamental.raw.percentChange1m,
        percentChange1y: group.data.fundamental.raw.percentChange1y,
        percentChange3m: group.data.fundamental.raw.percentChange3m,
        percentChangeYtd: group.data.fundamental.raw.percentChangeYtd
      }).toEqual({
        fundamental: {
          raw: {
            percentChange1m: 0.01,
            percentChange1y: 0.02,
            percentChange3m: 0.03,
            percentChangeYtd: 0.04
          }
        },
        percentChange1m: 0.01,
        percentChange1y: 0.02,
        percentChange3m: 0.03,
        percentChangeYtd: 0.04
      });
    });
    it("should average fundamental data for multi-position groups", () => {
      const firstItem = createItem("AAPL", "First Portfolio");
      const secondItem = createItem("MSFT", "Second Portfolio");
      const group = createGroup(PositionLevelType.OTHER, [firstItem, secondItem]);
      firstItem.setPositionFundamentalData({
        raw: {
          percentChange1m: 0.01
        }
      });
      secondItem.setPositionFundamentalData({
        raw: {
          percentChange1m: 0.03
        }
      });
      expect({
        homogeneous: group.homogeneous,
        percentChange1m: group.data.fundamental.percentChange1m,
        single: group.single
      }).toEqual({
        homogeneous: false,
        percentChange1m: "+2.00%",
        single: false
      });
    });
    it("should expose holding-period data for a single-position group", () => {
      const item = createReturnItem("AAPL", 365);
      const group = createGroup(PositionLevelType.POSITION, [item]);
      expect({
        daysHeldActual: group.actual.daysHeld,
        daysHeldFormatted: group.data.daysHeld,
        weeksHeldActual: group.actual.weeksHeld,
        weeksHeldFormatted: group.data.weeksHeld
      }).toEqual({
        daysHeldActual: 365,
        daysHeldFormatted: "365",
        weeksHeldActual: 52,
        weeksHeldFormatted: "52"
      });
    });
    it("should aggregate current and previous annual income", () => {
      const group = createGroup(PositionLevelType.OTHER, [
        createIncomeItem("AAPL", new Decimal(10), new Decimal(30)),
        createIncomeItem("MSFT", new Decimal(20), new Decimal(40))
      ]);
      expect({
        current: group.data.periodIncome,
        previous: group.data.periodIncomePrevious
      }).toEqual({
        current: "30.00",
        previous: "70.00"
      });
    });
    it("should aggregate position and summary dividends", () => {
      const group = createGroup(PositionLevelType.OTHER, [
        createDividendItem("AAPL", new Decimal(50), new Decimal(10), new Decimal(30)),
        createDividendItem("MSFT", new Decimal(70), new Decimal(20), new Decimal(40))
      ]);
      expect({
        current: group.data.periodDividends,
        inception: group.data.dividends,
        previous: group.data.periodDividendsPrevious
      }).toEqual({
        current: "30.00",
        inception: "120.00",
        previous: "70.00"
      });
    });
    it("should aggregate group dividends when a position is missing dividend data", () => {
      const group = createGroup(PositionLevelType.OTHER, [
        createDividendItem("AAPL", new Decimal(50), new Decimal(10), new Decimal(30)),
        createItem("MSFT")
      ]);
      expect({
        current: group.data.periodDividends,
        inception: group.data.dividends,
        previous: group.data.periodDividendsPrevious
      }).toEqual({
        current: "10.00",
        inception: "50.00",
        previous: "30.00"
      });
    });
    it("should aggregate return data without exposing a group holding period", () => {
      const firstItem = createReturnItem("AAPL", 365);
      const secondItem = createReturnItem("MSFT", 730);
      const group = createGroup(PositionLevelType.OTHER, [firstItem, secondItem]);
      expect({
        actualDaysHeld: group.actual.daysHeld,
        actualMonthToDatePercent: group.actual.monthToDatePercent.toFloat(),
        actualTodaysGainLossPercent: group.actual.todaysGainLossPercent.toFloat(),
        actualWeekToDatePercent: group.actual.weekToDatePercent.toFloat(),
        annualizedReturnPercent: group.data.annualizedReturnPercent,
        daysHeld: group.data.daysHeld,
        monthToDatePercent: group.data.monthToDatePercent,
        todaysGainLossPercent: group.data.todaysGainLossPercent,
        weekToDatePercent: group.data.weekToDatePercent,
        weeksHeld: group.data.weeksHeld
      }).toEqual({
        actualDaysHeld: null,
        actualMonthToDatePercent: 0.1,
        actualTodaysGainLossPercent: 0.1,
        actualWeekToDatePercent: 0.1,
        annualizedReturnPercent: "4.88%",
        daysHeld: "\u2014",
        monthToDatePercent: "10.00%",
        todaysGainLossPercent: "10.00%",
        weekToDatePercent: "10.00%",
        weeksHeld: "\u2014"
      });
    });
    it("should not annualize group returns held for less than one year", () => {
      const group = createGroup(PositionLevelType.OTHER, [createReturnItem("AAPL", 3)]);
      expect({
        actual: group.actual.annualizedReturnPercent,
        formatted: group.data.annualizedReturnPercent
      }).toEqual({
        actual: null,
        formatted: "\u2014"
      });
    });
    it("should not annualize group returns when all item annualized returns are unavailable", () => {
      const items = [
        createReturnItem("AAPL", 3),
        createReturnItem("MSFT", 365, Decimal.ZERO)
      ];
      const group = createGroup(PositionLevelType.OTHER, items);
      expect({
        actual: group.actual.annualizedReturnPercent,
        formatted: group.data.annualizedReturnPercent,
        items: items.map((item) => item.data.annualizedReturnPercent)
      }).toEqual({
        actual: null,
        formatted: "\u2014",
        items: [null, null]
      });
    });
  });

  // test/specs/processing/PositionItemSpec.js
  describe("When a position item is used", () => {
    "use strict";
    let portfolio2;
    let position2;
    let currentSummary;
    let previousSummaries;
    let item;
    beforeEach(() => {
      resetPositionCounter();
      portfolio2 = createPortfolio("My Portfolio", "Portfolio");
      position2 = createPosition(portfolio2.portfolio, "AAPL");
      currentSummary = createSummaries(position2, PositionSummaryFrame.YTD, 1)[0];
      previousSummaries = createSummaries(position2, PositionSummaryFrame.YEARLY, 3);
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries);
    });
    it("should expose the portfolio, position, currency, and summaries supplied to the constructor", () => {
      expect({
        currency: item.currency,
        currentSummary: item.currentSummary,
        portfolio: item.portfolio,
        position: item.position,
        previousSummaries: item.previousSummaries
      }).toEqual({
        currency: position2.instrument.currency,
        currentSummary,
        portfolio: portfolio2,
        position: position2,
        previousSummaries
      });
    });
    it("should expose position and summary dividend values", () => {
      position2.snapshot.dividends = new Decimal(100);
      currentSummary.period.dividends = new Decimal(20);
      previousSummaries[previousSummaries.length - 1].period.dividends = new Decimal(30);
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries);
      expect({
        dividends: item.data.dividends,
        periodDividends: item.data.periodDividends,
        periodDividendsPrevious: item.data.periodDividendsPrevious
      }).toEqual({
        dividends: new Decimal(100),
        periodDividends: new Decimal(20),
        periodDividendsPrevious: new Decimal(30)
      });
    });
    it("should expose zero dividend values when they are absent", () => {
      expect({
        dividends: item.data.dividends,
        periodDividends: item.data.periodDividends,
        periodDividendsPrevious: item.data.periodDividendsPrevious
      }).toEqual({
        dividends: Decimal.ZERO,
        periodDividends: Decimal.ZERO,
        periodDividendsPrevious: Decimal.ZERO
      });
    });
    it("should expose summary dividends as position dividends while reporting", () => {
      currentSummary.period.dividends = new Decimal(20);
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, true, currentSummary.end.date);
      expect(item.data.dividends).toEqual(new Decimal(20));
    });
    it("should update quote state and notify quote observers", () => {
      const changes = [];
      const firstQuote = { lastPrice: 200, symbol: "AAPL" };
      const duplicateQuote = { lastPrice: 200, symbol: "AAPL" };
      const secondQuote = { lastPrice: 201, symbol: "AAPL" };
      item.registerQuoteChangeHandler((quote) => changes.push(quote));
      item.setQuote(firstQuote);
      item.setQuote(duplicateQuote);
      item.setQuote(secondQuote);
      expect({
        changes,
        currentPrice: item.currentPrice,
        previousQuote: item.previousQuote,
        quote: item.quote
      }).toEqual({
        changes: [firstQuote, secondQuote],
        currentPrice: 201,
        previousQuote: firstQuote,
        quote: secondQuote
      });
    });
    it("should force a quote update when requested", () => {
      const changes = [];
      const firstQuote = { lastPrice: 200, symbol: "AAPL" };
      const duplicateQuote = { lastPrice: 200, symbol: "AAPL" };
      item.registerQuoteChangeHandler((quote) => changes.push(quote));
      item.setQuote(firstQuote);
      item.setQuote(duplicateQuote, true);
      expect({
        changes,
        previousQuote: item.previousQuote,
        quote: item.quote
      }).toEqual({
        changes: [firstQuote, duplicateQuote],
        previousQuote: firstQuote,
        quote: duplicateQuote
      });
    });
    it("should update observable status fields", () => {
      const newsChanges = [];
      const fundamentalChanges = [];
      const lockChanges = [];
      const calculatingChanges = [];
      const fundamental = {
        raw: {
          percentChange1m: 0.01
        }
      };
      item.registerNewsExistsChangeHandler((value) => newsChanges.push(value));
      item.registerFundamentalDataChangeHandler((value) => fundamentalChanges.push(value));
      item.registerLockChangeHandler((value) => lockChanges.push(value));
      item.registerCalculatingChangeHandler((value) => calculatingChanges.push(value));
      item.setNewsArticleExists(true);
      item.setPositionFundamentalData(fundamental);
      item.setPositionLock(Object.assign({}, position2, { system: { locked: true } }));
      item.setPositionCalculating(Object.assign({}, position2, { system: { calculate: { processors: 1 } } }));
      expect({
        calculating: item.data.calculating,
        calculatingChanges,
        fundamental: item.data.fundamental,
        fundamentalChanges,
        locked: item.data.locked,
        lockChanges,
        newsChanges,
        newsExists: item.data.newsExists
      }).toEqual({
        calculating: true,
        calculatingChanges: [true],
        fundamental,
        fundamentalChanges: [fundamental],
        locked: true,
        lockChanges: [true],
        newsChanges: [true],
        newsExists: true
      });
    });
    it("should reject portfolio updates which move the position to another portfolio", () => {
      expect(() => item.updatePortfolio(createPortfolio("Other Portfolio", "Other"))).toThrow();
    });
    it("should calculate holding-period and current-period return data", () => {
      const today = new Day(2026, 7, 16);
      const openingDate = today.subtractDays(365);
      const createCurrentPeriodSummary = (frame) => {
        const summary = createSummaries(position2, frame, 1)[0];
        summary.start.value = new Decimal(100);
        summary.end.value = new Decimal(100);
        summary.end.basis = new Decimal(-100);
        return summary;
      };
      position2.opening = { date: openingDate };
      position2.snapshot.basis = new Decimal(-100);
      position2.snapshot.buys = new Decimal(-100);
      position2.snapshot.open = new Decimal(1);
      position2.snapshot.value = new Decimal(100);
      currentSummary.start.value = new Decimal(100);
      currentSummary.end.value = new Decimal(100);
      currentSummary.end.basis = new Decimal(-100);
      currentSummary.end.open = new Decimal(1);
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today, {
        weekToDate: createCurrentPeriodSummary(PositionSummaryFrame.WTD),
        monthToDate: createCurrentPeriodSummary(PositionSummaryFrame.MTD)
      });
      item.setQuote({
        lastDay: today,
        lastPrice: 110,
        previousPrice: 100,
        symbol: "AAPL"
      });
      expect({
        annualizedReturnPercent: Number(item.data.annualizedReturnPercent.toFloat().toFixed(10)),
        daysHeld: item.data.daysHeld,
        monthToDatePercent: item.data.monthToDatePercent.toFloat(),
        todaysGainLossPercent: item.data.todaysGainLossPercent.toFloat(),
        weekToDatePercent: item.data.weekToDatePercent.toFloat(),
        weeksHeld: item.data.weeksHeld
      }).toEqual({
        annualizedReturnPercent: 0.1,
        daysHeld: 365,
        monthToDatePercent: 0.1,
        todaysGainLossPercent: 0.1,
        weekToDatePercent: 0.1,
        weeksHeld: 52
      });
    });
    it("should leave holding-period data unavailable without a reliable opening date", () => {
      expect({
        annualizedReturnPercent: item.data.annualizedReturnPercent,
        daysHeld: item.data.daysHeld,
        monthToDatePercent: item.data.monthToDatePercent,
        weekToDatePercent: item.data.weekToDatePercent,
        weeksHeld: item.data.weeksHeld
      }).toEqual({
        annualizedReturnPercent: null,
        daysHeld: null,
        monthToDatePercent: null,
        weekToDatePercent: null,
        weeksHeld: null
      });
    });
    it("should calculate a closed position holding period through its closing date", () => {
      const today = new Day(2026, 7, 16);
      position2.opening = { date: today.subtractDays(100) };
      position2.closing = { date: today.subtractDays(40) };
      position2.snapshot.open = Decimal.ZERO;
      currentSummary.end.open = Decimal.ZERO;
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today);
      expect({
        daysHeld: item.data.daysHeld,
        weeksHeld: item.data.weeksHeld
      }).toEqual({
        daysHeld: 60,
        weeksHeld: 8
      });
    });
    it("should leave a closed position holding period unavailable without a reliable closing date", () => {
      const today = new Day(2026, 7, 16);
      position2.opening = { date: today.subtractDays(100) };
      position2.snapshot.open = Decimal.ZERO;
      currentSummary.end.open = Decimal.ZERO;
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today);
      expect({
        daysHeld: item.data.daysHeld,
        weeksHeld: item.data.weeksHeld
      }).toEqual({
        daysHeld: null,
        weeksHeld: null
      });
    });
    it("should use the absolute previous value for short-position today returns", () => {
      const today = new Day(2026, 7, 16);
      position2.snapshot.initial = PositionDirection.SHORT;
      position2.snapshot.open = new Decimal(-1);
      currentSummary.end.open = new Decimal(-1);
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today);
      item.setQuote({
        lastDay: today,
        lastPrice: 90,
        previousPrice: 100,
        symbol: "AAPL"
      });
      expect(item.data.todaysGainLossPercent.toFloat()).toEqual(0.1);
    });
    it("should safely return zero for a closed position without a previous-value denominator", () => {
      const today = new Day(2026, 7, 16);
      position2.snapshot.open = Decimal.ZERO;
      position2.latest = { date: today, gain: new Decimal(10) };
      currentSummary.end.open = Decimal.ZERO;
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today);
      item.setQuote({
        lastDay: today,
        lastPrice: 110,
        previousPrice: 100,
        symbol: "AAPL"
      });
      expect(item.data.todaysGainLossPercent.toFloat()).toEqual(0);
    });
    it("should not annualize CASH positions", () => {
      const today = new Day(2026, 7, 16);
      position2.opening = { date: today.subtractDays(365) };
      position2.instrument.type = InstrumentType.CASH;
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today);
      expect({
        annualizedReturnPercent: item.data.annualizedReturnPercent,
        daysHeld: item.data.daysHeld
      }).toEqual({
        annualizedReturnPercent: null,
        daysHeld: 365
      });
    });
    it("should not annualize positions held for less than one year", () => {
      const today = new Day(2026, 7, 16);
      position2.opening = { date: today.subtractDays(3) };
      position2.snapshot.basis = new Decimal(-1);
      position2.snapshot.buys = new Decimal(-1);
      position2.snapshot.value = new Decimal(1);
      currentSummary.end.basis = new Decimal(-1);
      currentSummary.end.open = Decimal.ONE;
      currentSummary.end.value = Decimal.ONE;
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today);
      item.setQuote({ lastDay: today, lastPrice: 48.04, symbol: "AAPL" });
      expect({
        annualizedReturnPercent: item.data.annualizedReturnPercent,
        daysHeld: item.data.daysHeld,
        totalPercent: Number(item.data.totalPercent.toFloat().toFixed(10))
      }).toEqual({
        annualizedReturnPercent: null,
        daysHeld: 3,
        totalPercent: 47.04
      });
    });
    it("should not annualize a return with a zero since-inception divisor", () => {
      const today = new Day(2026, 7, 16);
      position2.opening = { date: today.subtractDays(365) };
      position2.snapshot.buys = Decimal.ZERO;
      item = new PositionItem(portfolio2, position2, currentSummary, previousSummaries, false, today);
      expect(item.data.annualizedReturnPercent).toEqual(null);
    });
  });

  // test/specs/processing/binding/BindingTreeSpec.js
  describe("When a binding tree is used", () => {
    "use strict";
    function createValue(key) {
      return {
        key,
        binding: {
          key
        }
      };
    }
    it("should keep child nodes and child bindings in the same order", () => {
      const tree = new BindingTree();
      const valueA = createValue("a");
      const valueB = createValue("b");
      const childA = tree.addChild(valueA);
      const childB = tree.addChild(valueB);
      expect({
        children: tree.getChildren(),
        bindings: tree.getChildren2()
      }).toEqual({
        children: [childA, childB],
        bindings: [valueA.binding, valueB.binding]
      });
    });
    it("should insert child nodes and child bindings in sorted order", () => {
      const tree = new BindingTree();
      const valueA = createValue("a");
      const valueB = createValue("b");
      const comparator2 = (a, b) => a.key.localeCompare(b.key);
      const childB = tree.addChild(valueB, comparator2);
      const childA = tree.addChild(valueA, comparator2);
      expect({
        children: tree.getChildren(),
        bindings: tree.getChildren2()
      }).toEqual({
        children: [childA, childB],
        bindings: [valueA.binding, valueB.binding]
      });
    });
    it("should retain the child bindings array when children are inserted in sorted order", () => {
      const tree = new BindingTree();
      const bindings = tree.getChildren2();
      const comparator2 = (a, b) => a.key.localeCompare(b.key);
      tree.addChild(createValue("b"), comparator2);
      tree.addChild(createValue("a"), comparator2);
      expect(tree.getChildren2()).toBe(bindings);
    });
    it("should remove the matching binding when a child node is removed", () => {
      const tree = new BindingTree();
      const value = createValue("a");
      const child = tree.addChild(value);
      child.addChild(createValue("a-1"));
      tree.removeChild(child);
      expect({
        childBindings: child.getChildren2(),
        childChildren: child.getChildren(),
        childParent: child.getParent(),
        treeBindings: tree.getChildren2(),
        treeChildren: tree.getChildren()
      }).toEqual({
        childBindings: [],
        childChildren: [],
        childParent: null,
        treeBindings: [],
        treeChildren: []
      });
    });
    it("should ignore removal of a node which is not a child", () => {
      const tree = new BindingTree();
      const child = tree.addChild(createValue("a"));
      const other3 = new BindingTree(createValue("b"));
      tree.removeChild(other3);
      expect({
        children: tree.getChildren(),
        bindings: tree.getChildren2()
      }).toEqual({
        children: [child],
        bindings: [child.getValue().binding]
      });
    });
  });

  // test/specs/processing/definitions/PositionLevelDefinitionSpec.js
  describe("When a position level definition is created", () => {
    "use strict";
    function createDefinition(requiredGroups, requiredGroupGenerator) {
      return new PositionLevelDefinition(
        "Total",
        PositionLevelType.OTHER,
        (item) => item.key,
        (item) => item.description,
        (item) => item.currency,
        requiredGroups,
        requiredGroupGenerator
      );
    }
    describe("with required groups", () => {
      it("should accept groups with a key, description, and currency", () => {
        const requiredGroups = [
          {
            key: "totals",
            description: "Total",
            currency: Currency.USD
          }
        ];
        expect(() => createDefinition(requiredGroups)).not.toThrow();
      });
      it("should reject a group without a key", () => {
        const requiredGroups = [
          {
            description: "Total",
            currency: Currency.USD
          }
        ];
        expect(() => createDefinition(requiredGroups)).toThrow();
      });
      it("should reject a group without a description", () => {
        const requiredGroups = [
          {
            key: "totals",
            currency: Currency.USD
          }
        ];
        expect(() => createDefinition(requiredGroups)).toThrow();
      });
      it("should reject a group without a valid currency", () => {
        const requiredGroups = [
          {
            key: "totals",
            description: "Total",
            currency: "USD"
          }
        ];
        expect(() => createDefinition(requiredGroups)).toThrow();
      });
    });
    describe("with a required group generator", () => {
      it("should add a valid generated group", () => {
        const requiredGroup = {
          key: "totals",
          description: "Total",
          currency: Currency.USD
        };
        const definition = createDefinition([], () => requiredGroup);
        expect({
          generated: definition.generateRequiredGroup(),
          requiredGroups: definition.requiredGroups
        }).toEqual({
          generated: requiredGroup,
          requiredGroups: [requiredGroup]
        });
      });
      it("should reject an invalid generated group", () => {
        const definition = createDefinition([], () => {
          return {
            key: "totals",
            description: "Total",
            currency: "USD"
          };
        });
        expect(() => {
          try {
            definition.generateRequiredGroup();
          } finally {
            if (definition.requiredGroups.length !== 0) {
              throw new Error("Required groups were updated.");
            }
          }
        }).toThrow();
      });
    });
  });

  // test/specs/processing/definitions/PositionTreeDefinitionSpec.js
  describe("When a position tree definition is created", () => {
    "use strict";
    function createLevelDefinition() {
      return new PositionLevelDefinition(
        "Total",
        PositionLevelType.OTHER,
        (item) => item.key,
        (item) => item.description,
        (item) => item.currency || Currency.USD
      );
    }
    it("should expose the configured name, level definitions, and exclusion dependencies", () => {
      const definitions = [createLevelDefinition()];
      const exclusionDependencies = ["by portfolio"];
      const treeDefinition = new PositionTreeDefinitions("by position", definitions, exclusionDependencies);
      expect({
        definitions: treeDefinition.definitions,
        exclusionDependencies: treeDefinition.exclusionDependencies,
        name: treeDefinition.name
      }).toEqual({
        definitions,
        exclusionDependencies,
        name: "by position"
      });
    });
    it("should default exclusion dependencies to an empty array", () => {
      const treeDefinition = new PositionTreeDefinitions("by position", [createLevelDefinition()]);
      expect(treeDefinition.exclusionDependencies).toEqual([]);
    });
    it("should reject invalid level definitions", () => {
      expect(() => new PositionTreeDefinitions("by position", [{}])).toThrow();
    });
    it("should reject invalid exclusion dependencies", () => {
      expect(() => new PositionTreeDefinitions("by position", [createLevelDefinition()], "by portfolio")).toThrow();
    });
    it("should provide a string representation", () => {
      const treeDefinition = new PositionTreeDefinitions("by position", [createLevelDefinition()]);
      expect(treeDefinition.toString()).toEqual("[PositionTreeDefinitions]");
    });
  });

  // ../../node_modules/@barchart/common-js/lang/promise.js
  async function timeout(promise, milliseconds, description) {
    argumentIsRequired(promise, "promise", Promise, "Promise");
    argumentIsRequired(milliseconds, "milliseconds", Number);
    argumentIsOptional(description, "description", String);
    if (!(milliseconds > 0)) {
      throw 'Unable to configure promise timeout, the "milliseconds" argument must be positive';
    }
    let timeoutToken = null;
    const timeoutPromise = build((resolveCallback, rejectCallback) => {
      timeoutToken = setTimeout(() => {
        rejectCallback(description || `Promise timed out after ${milliseconds} milliseconds`);
      }, milliseconds);
    });
    const userPromise = (async () => {
      try {
        const result = await promise;
        if (timeoutToken !== null) {
          clearTimeout(timeoutToken);
        }
        return result;
      } catch (e) {
        if (timeoutToken !== null) {
          clearTimeout(timeoutToken);
        }
        throw e;
      }
    })();
    return Promise.race([userPromise, timeoutPromise]);
  }
  async function map(items, mapper, concurrency) {
    argumentIsArray(items, "items");
    argumentIsRequired(mapper, "mapper", Function);
    argumentIsOptional(concurrency, "concurrency", Number);
    const c = Math.max(0, concurrency || 0);
    let mapPromise;
    if (c === 0 || items.length === 0) {
      mapPromise = Promise.all(items.map((item) => mapper(item)));
    } else {
      const total = items.length;
      let active = 0;
      let complete3 = 0;
      let failure = false;
      const results = new Array(total);
      const executors = items.map((item, index) => {
        return async () => {
          const result = await mapper(item);
          results[index] = result;
        };
      });
      mapPromise = build((resolveCallback, rejectCallback) => {
        const execute = () => {
          if (!(executors.length > 0 && c > active && !failure)) {
            return;
          }
          active = active + 1;
          const executor = executors.shift();
          (async () => {
            try {
              await executor();
              if (failure) {
                return;
              }
              active = active - 1;
              complete3 = complete3 + 1;
              if (complete3 < total) {
                execute();
              } else {
                resolveCallback(results);
              }
            } catch (error) {
              failure = true;
              rejectCallback(error);
            }
          })();
          execute();
        };
        execute();
      });
    }
    return mapPromise;
  }
  async function pipeline(functions, input) {
    argumentIsArray(functions, "functions", Function);
    let result = await input;
    for (let i = 0; i < functions.length; i++) {
      result = await functions[i](result);
    }
    return result;
  }
  async function build(executor) {
    return new Promise((resolve, reject) => {
      try {
        executor(resolve, reject);
      } catch (e) {
        reject(e);
      }
    });
  }

  // ../../node_modules/@barchart/common-js/api/http/definitions/Credentials.js
  var Credentials = class {
    #usernameExtractor;
    #passwordExtractor;
    /**
     * @param {Function=} usernameExtractor
     * @param {Function=} passwordExtractor
     */
    constructor(usernameExtractor, passwordExtractor) {
      this.#usernameExtractor = usernameExtractor;
      this.#passwordExtractor = passwordExtractor;
    }
    /**
     * The password extractor.
     *
     * @public
     * @returns {Function}
     */
    get usernameExtractor() {
      return this.#usernameExtractor;
    }
    /**
     * The password extractor.
     *
     * @public
     * @returns {Function}
     */
    get passwordExtractor() {
      return this.#passwordExtractor;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!fn(this.usernameExtractor)) {
        throw new Error("Credentials username extractor must be a function.");
      }
      if (!fn(this.passwordExtractor)) {
        throw new Error("Credentials password extractor must be a function.");
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Credentials]`;
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/builders/CredentialsBuilder.js
  var CredentialsBuilder = class {
    #credentials;
    constructor() {
      this.#credentials = new Credentials();
    }
    /**
     * The {@link Credentials} object, given all the information provided thus far.
     *
     * @public
     * @returns {Credentials}
     */
    get credentials() {
      return this.#credentials;
    }
    /**
     * Sets a literal username.
     *
     * @public
     * @param {string} username
     * @returns {CredentialsBuilder}
     */
    withLiteralUsername(username) {
      argumentIsOptional(username, "username", String);
      return this.withDelegateUsername((ignored) => username);
    }
    /**
     * Sets a function which returns a username.
     *
     * @public
     * @param {Function} delegate
     * @returns {CredentialsBuilder}
     */
    withDelegateUsername(delegate) {
      this.#credentials = new Credentials(delegate, this.#credentials.passwordExtractor);
      return this;
    }
    /**
     * Sets a literal password.
     *
     * @public
     * @param {string} password
     * @returns {CredentialsBuilder}
     */
    withLiteralPassword(password) {
      argumentIsOptional(password, "password", String);
      return this.withDelegatePassword((ignored) => password);
    }
    /**
     * Sets a function which returns a password.
     *
     * @public
     * @param {Function} delegate
     * @returns {CredentialsBuilder}
     */
    withDelegatePassword(delegate) {
      this.#credentials = new Credentials(this.#credentials.usernameExtractor, delegate);
      return this;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CredentialsBuilder]";
    }
  };

  // ../../node_modules/@barchart/common-js/lang/attributes.js
  function getPropertyNameArray(propertyNames, separator = ".") {
    let returnRef;
    if (array(propertyNames)) {
      returnRef = propertyNames;
    } else {
      returnRef = propertyNames.split(separator);
    }
    return returnRef;
  }
  function getPropertyTarget(target, propertyNameArray, create2) {
    let propertyTarget = target;
    for (let i = 0; i < propertyNameArray.length - 1; i++) {
      let propertyName = propertyNameArray[i];
      if (Object.prototype.hasOwnProperty.call(propertyTarget, propertyName) && !nil(propertyTarget[propertyName]) && !undef(propertyTarget[propertyName])) {
        propertyTarget = propertyTarget[propertyName];
      } else if (create2) {
        propertyTarget = propertyTarget[propertyName] = {};
      } else {
        propertyTarget = null;
        break;
      }
    }
    return propertyTarget;
  }
  function last2(array2) {
    if (array2.length !== 0) {
      return array2[array2.length - 1];
    } else {
      return null;
    }
  }
  function has(target, propertyNames, separator) {
    argumentIsRequired(target, "target", Object);
    if (array(propertyNames)) {
      argumentIsArray(propertyNames, "propertyNames", String);
    } else {
      argumentIsRequired(propertyNames, "propertyNames", String);
    }
    const propertyNameArray = getPropertyNameArray(propertyNames, separator);
    const propertyTarget = getPropertyTarget(target, propertyNameArray, false);
    return propertyTarget !== null && Object.prototype.hasOwnProperty.call(propertyTarget, last2(propertyNameArray));
  }
  function read(target, propertyNames, separator) {
    argumentIsRequired(target, "target", Object);
    if (array(propertyNames)) {
      argumentIsArray(propertyNames, "propertyNames", String);
    } else {
      argumentIsRequired(propertyNames, "propertyNames", String);
    }
    const propertyNameArray = getPropertyNameArray(propertyNames, separator);
    const propertyTarget = getPropertyTarget(target, propertyNameArray, false);
    let returnRef;
    if (propertyTarget) {
      const propertyName = last2(propertyNameArray);
      returnRef = propertyTarget[propertyName];
    } else {
      returnRef = void 0;
    }
    return returnRef;
  }
  function write(target, propertyNames, value, separator) {
    argumentIsRequired(target, "target", Object);
    if (array(propertyNames)) {
      argumentIsArray(propertyNames, "propertyNames", String);
    } else {
      argumentIsRequired(propertyNames, "propertyNames", String);
    }
    const propertyNameArray = getPropertyNameArray(propertyNames, separator);
    const propertyTarget = getPropertyTarget(target, propertyNameArray, true);
    const propertyName = last2(propertyNameArray);
    propertyTarget[propertyName] = value;
  }

  // ../../node_modules/@barchart/common-js/api/http/definitions/Parameter.js
  var Parameter = class {
    #description;
    #key;
    #extractor;
    #optional;
    /**
     * @param {string} description
     * @param {string} key
     * @param {parameterValueCallback} extractor
     * @param {boolean=} optional
     */
    constructor(description, key, extractor, optional) {
      this.#description = description || null;
      this.#key = key || null;
      this.#extractor = extractor || null;
      this.#optional = boolean(optional) && optional;
    }
    /**
     * The human-readable description of the parameter.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return this.#description;
    }
    /**
     * The name of the parameter.
     *
     * @public
     * @returns {string}
     */
    get key() {
      return this.#key;
    }
    /**
     * A function for extracting the parameter's value.
     *
     * @public
     * @returns {parameterValueCallback}
     */
    get extractor() {
      return this.#extractor;
    }
    /**
     * Indicates if the parameter is required.
     *
     * @public
     * @returns {boolean}
     */
    get optional() {
      return this.#optional;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!string(this.key) || this.key.length === 0) {
        throw new Error("Parameter key must be a non-zero length string");
      }
      if (!fn(this.#extractor)) {
        throw new Error("Parameter extractor must be a function.");
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Parameter]`;
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/definitions/Parameters.js
  var Parameters = class _Parameters {
    #parameters;
    /**
     * @param {Parameter[]=} parameters
     */
    constructor(parameters) {
      this.#parameters = parameters || [];
    }
    /**
     * The list of {@link Parameter} items.
     *
     * @public
     * @returns {Parameter[]}
     */
    get parameters() {
      return this.#parameters;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!array(this.#parameters)) {
        throw new Error("Parameters must be an array.");
      }
      if (this.#parameters.some((p) => !(p instanceof Parameter))) {
        throw new Error("All parameter items must be instances of Parameters.");
      }
      this.#parameters.forEach((p) => p.validate());
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Parameters]`;
    }
    /**
     * Merges two {@link Parameters} collections.
     *
     * @public
     * @static
     * @param {Parameters} a
     * @param {Parameters} b
     * @returns {Parameters}
     */
    static merge(a, b) {
      return new _Parameters(a.parameters.slice(0).concat(b.parameters.filter((candidate) => !a.parameters.some((existing) => existing.key === candidate.key))));
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/builders/ParametersBuilder.js
  var ParametersBuilder = class {
    #parameters;
    #required;
    /**
     * @param {boolean=} required - If true, all parameters will be marked as required.
     */
    constructor(required) {
      this.#parameters = new Parameters();
      this.#required = boolean(required) && required;
    }
    /**
     * The {@link Parameters} collection, given all the information provided thus far.
     *
     * @public
     * @returns {Parameters}
     */
    get parameters() {
      return this.#parameters;
    }
    /**
     * Adds a new parameter that extracts its value from a delegate.
     *
     * @param {string} description
     * @param {string} key
     * @param {Function} delegate
     * @param {boolean=} optional
     * @param {Function=} serializer
     * @returns {ParametersBuilder}
     */
    withDelegateParameter(description, key, delegate, optional, serializer) {
      this.#addParameter(new Parameter(description, key, buildDelegateExtractor(delegate, buildSerializer(serializer)), optional || this.#required));
      return this;
    }
    /**
     * Adds a new parameter with a literal value.
     *
     * @param {string} description
     * @param {string} key
     * @param {*=} value
     * @param {boolean=} optional
     * @returns {ParametersBuilder}
     */
    withLiteralParameter(description, key, value, optional) {
      this.#addParameter(new Parameter(description, key, buildLiteralExtractor(value || key), optional || this.#required));
      return this;
    }
    /**
     * Adds a new parameter that reads its value from the variable
     * on the request payload.
     *
     * @param {string} description
     * @param {string} key
     * @param {string} variable
     * @param {boolean=} optional
     * @param {Function=} serializer
     * @returns {ParametersBuilder}
     */
    withVariableParameter(description, key, variable, optional, serializer) {
      this.#addParameter(new Parameter(description, key, buildVariableExtractor(variable, buildSerializer(serializer)), optional || this.#required));
      return this;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ParametersBuilder]";
    }
    #addParameter(parameter) {
      const items = this.#parameters.parameters.slice(0);
      items.push(parameter);
      this.#parameters = new Parameters(items);
    }
  };
  function buildSerializer(serializer) {
    let returnRef;
    if (fn(serializer)) {
      returnRef = serializer;
    } else {
      returnRef = (x) => x;
    }
    return returnRef;
  }
  function buildDelegateExtractor(fn2, serializer) {
    argumentIsRequired(fn2, "fn", Function);
    return async (payload) => {
      return serializer(fn2(payload));
    };
  }
  function buildLiteralExtractor(value) {
    argumentIsRequired(value, "value", String);
    return async () => value;
  }
  function buildVariableExtractor(variable, serializer) {
    argumentIsRequired(variable, "variable", String);
    return buildDelegateExtractor((payload) => {
      if (object(payload) && has(payload, variable)) {
        return read(payload, variable);
      } else {
        return null;
      }
    }, serializer);
  }

  // ../../node_modules/@barchart/common-js/api/http/definitions/ProtocolType.js
  var ProtocolType = class _ProtocolType extends Enum {
    #defaultPort;
    #prefix;
    /**
     * @param {string} code
     * @param {number} defaultPort
     * @param {string} prefix
     */
    constructor(code, defaultPort, prefix) {
      super(code, code);
      argumentIsRequired(prefix, "prefix", String);
      argumentIsValid(defaultPort, "defaultPort", (p) => integer(p) && !(p < 0 || p > 65535));
      this.#defaultPort = defaultPort;
      this.#prefix = prefix;
    }
    /**
     * Returns the default TCP port used by the protocol.
     *
     * @public
     * @returns {number}
     */
    get defaultPort() {
      return this.#defaultPort;
    }
    /**
     * Returns the prefix used to compose a URL.
     *
     * @public
     * @returns {string}
     */
    get prefix() {
      return this.#prefix;
    }
    /**
     * Returns the {@link ProtocolType} associated with a specific code.
     *
     * @public
     * @static
     * @param {string} code
     * @returns {ProtocolType|null}
     */
    static parse(code) {
      const value = Enum.fromCode(_ProtocolType, code);
      return value instanceof _ProtocolType ? value : null;
    }
    /**
     * HTTP.
     *
     * @static
     * @returns {ProtocolType}
     */
    static get HTTP() {
      return protocolTypeHttp;
    }
    /**
     * HTTPS.
     *
     * @static
     * @returns {ProtocolType}
     */
    static get HTTPS() {
      return protocolTypeHttps;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[ProtocolType (description=${this.description})]`;
    }
  };
  var protocolTypeHttp = new ProtocolType("HTTP", 80, "http://");
  var protocolTypeHttps = new ProtocolType("HTTPS", 443, "https://");

  // ../../node_modules/@barchart/common-js/api/http/definitions/VerbType.js
  var VerbType = class extends Enum {
    /**
     * @param {string} description
     */
    constructor(description) {
      super(description, description);
    }
    /**
     * DELETE.
     *
     * @static
     * @returns {VerbType}
     */
    static get DELETE() {
      return verbTypeDelete;
    }
    /**
     * GET.
     *
     * @static
     * @returns {VerbType}
     */
    static get GET() {
      return verbTypeGet;
    }
    /**
     * POST.
     *
     * @static
     * @returns {VerbType}
     */
    static get POST() {
      return verbTypePost;
    }
    /**
     * PUT.
     *
     * @static
     * @returns {VerbType}
     */
    static get PUT() {
      return verbTypePut;
    }
    /**
     * PATCH.
     *
     * @static
     * @returns {VerbType}
     */
    static get PATCH() {
      return verbTypePatch;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[VerbType (description=${this.description})]`;
    }
  };
  var verbTypeDelete = new VerbType("DELETE");
  var verbTypeGet = new VerbType("GET");
  var verbTypePost = new VerbType("POST");
  var verbTypePut = new VerbType("PUT");
  var verbTypePatch = new VerbType("PATCH");

  // ../../node_modules/@barchart/common-js/api/failures/FailureType.js
  var FailureType = class _FailureType extends Enum {
    #template;
    #severe;
    #error;
    #verbose;
    /**
     * @param {string} code - The enumeration code (and description).
     * @param {string} template - The template string for formatting human-readable messages.
     * @param {boolean=} severe - Indicates if the failure is severe (default is true).
     * @param {number=} error - The HTTP error code which should be used as part of an HTTP response.
     * @param {boolean=} verbose - Indicates if data object should be included when serialized.
     */
    constructor(code, template, severe, error, verbose) {
      super(code, code);
      argumentIsRequired(template, "template", String);
      argumentIsOptional(severe, "severe", Boolean);
      argumentIsOptional(error, "error", Number);
      argumentIsOptional(verbose, "verbose", Boolean);
      this.#template = template;
      if (boolean(severe)) {
        this.#severe = severe;
      } else {
        this.#severe = true;
      }
      this.#error = error || null;
      this.#verbose = verbose || false;
    }
    /**
     * The template string for formatting human-readable messages.
     *
     * @public
     * @returns {string}
     */
    get template() {
      return this.#template;
    }
    /**
     * Indicates if the failure is serious.
     *
     * @public
     * @return {boolean}
     */
    get severe() {
      return this.#severe;
    }
    /**
     * The HTTP error code which should be used as part of an HTTP response.
     *
     * @public
     * @return {number|null}
     */
    get error() {
      return this.#error;
    }
    /**
     * Indicates if data object should be included when serialized.
     *
     * @public
     * @return {boolean}
     */
    get verbose() {
      return this.#verbose;
    }
    /**
     * One or more data points is missing.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_CONSTRUCTION_FAILURE() {
      return requestConstructionFailure;
    }
    /**
     * A data point is missing.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_PARAMETER_MISSING() {
      return requestParameterMissing;
    }
    /**
     * A data point is malformed.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_PARAMETER_MALFORMED() {
      return requestParameterMalformed;
    }
    /**
     * User identity could not be determined.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_IDENTITY_FAILURE() {
      return requestIdentifyFailure;
    }
    /**
     * User authorization failed.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_AUTHORIZATION_FAILURE() {
      return requestAuthorizationFailure;
    }
    /**
     * The request data cannot be parsed or interpreted.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_INPUT_MALFORMED() {
      return requestInputMalformed;
    }
    /**
     * The request failed for unspecified reasons.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get SCHEMA_VALIDATION_FAILURE() {
      return schemaValidationFailure;
    }
    /**
     * The request failed for unspecified reasons.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_GENERAL_FAILURE() {
      return requestGeneralFailure;
    }
    /**
     * Insufficient permission level to access the resource.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get ENTITLEMENTS_FAILED() {
      return entitlementsFailed;
    }
    /**
     * Returns an HTTP status code that would be suitable for use with the
     * failure type.
     *
     * @public
     * @static
     * @param {FailureType} type
     * @returns {number}
     */
    static getHttpStatusCode(type) {
      argumentIsRequired(type, "type", _FailureType, "FailureType");
      let returnVal;
      if (type === _FailureType.REQUEST_IDENTITY_FAILURE) {
        returnVal = 401;
      } else if (type === _FailureType.REQUEST_AUTHORIZATION_FAILURE) {
        returnVal = 403;
      } else {
        returnVal = 400;
      }
      return returnVal;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[FailureType (code=${this.code})]`;
    }
  };
  var requestConstructionFailure = new FailureType("REQUEST_CONSTRUCTION_FAILURE", "An attempt to {L|root.endpoint.description} failed because some required information is missing.");
  var requestParameterMissing = new FailureType("REQUEST_PARAMETER_MISSING", 'The "{L|name}" field is required.');
  var requestParameterMalformed = new FailureType("REQUEST_PARAMETER_MALFORMED", 'The "{L|name}" field cannot be interpreted.');
  var requestIdentifyFailure = new FailureType("REQUEST_IDENTITY_FAILURE", "An attempt to {L|root.endpoint.description} failed because your identity could not be determined.");
  var requestAuthorizationFailure = new FailureType("REQUEST_AUTHORIZATION_FAILURE", "An attempt to {L|root.endpoint.description} failed. You are not authorized to perform this action.");
  var requestInputMalformed = new FailureType("REQUEST_INPUT_MALFORMED", "An attempt to {L|root.endpoint.description} failed, the data structure is invalid.");
  var schemaValidationFailure = new FailureType("SCHEMA_VALIDATION_FAILURE", 'An attempt to read {U|schema} data failed (found "{L|key}" when expecting "{L|name}")');
  var requestGeneralFailure = new FailureType("REQUEST_GENERAL_FAILURE", "An attempt to {L|root.endpoint.description} failed for unspecified reason(s).");
  var entitlementsFailed = new FailureType("ENTITLEMENTS_FAILED", "Action blocked. The current user requires elevated permissions or the current user has exceeded a quota.", false, 403, true);

  // ../../node_modules/@barchart/common-js/api/failures/FailureReasonItem.js
  var FailureReasonItem = class {
    #type;
    #data;
    /**
     * @param {FailureType} type
     * @param {object=} data
     */
    constructor(type, data) {
      argumentIsRequired(type, "type", FailureType, "FailureType");
      this.#type = type;
      this.#data = data || null;
    }
    /**
     * The {@link FailureType} of the item.
     *
     * @public
     * @returns {FailureType}
     */
    get type() {
      return this.#type;
    }
    /**
     * The data.
     *
     * @public
     * @return {object}
     */
    get data() {
      return this.#data;
    }
    /**
     * Formats a human-readable message, describing the failure.
     *
     * @public
     * @param {object=} root - Root data from the {@link FailureReason}.
     * @returns {string}
     */
    format(root) {
      return this.#type.template.replace(tokenRegex, (full, ignored, casing, token) => {
        let tokenToUse;
        let dataToRead;
        if (token.startsWith(rootPrefix)) {
          tokenToUse = token.slice(rootLength);
          dataToRead = root;
        } else {
          tokenToUse = token;
          dataToRead = this.#data;
        }
        let replacement = read(dataToRead, tokenToUse);
        if (replacement) {
          if (casing === "l") {
            replacement = `${replacement.slice(0, 1).toLowerCase()}${replacement.slice(1)}`;
          } else if (casing === "u") {
            replacement = `${replacement.slice(0, 1).toUpperCase()}${replacement.slice(1)}`;
          } else if (casing === "U") {
            replacement = `${replacement.toUpperCase()}`;
          } else if (casing === "L") {
            replacement = `${replacement.toLowerCase()}`;
          }
        }
        return replacement;
      });
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[FailureReasonItem]";
    }
  };
  var tokenRegex = /{(([U|L|l|u])\|)?([a-zA-Z.]*)}/g;
  var rootPrefix = "root.";
  var rootLength = rootPrefix.length;

  // ../../node_modules/@barchart/common-js/lang/functions.js
  function tautology(x) {
    return x;
  }
  function getTautology() {
    return tautology;
  }

  // ../../node_modules/@barchart/common-js/collections/LinkedList.js
  var LinkedList = class _LinkedList {
    #value;
    #next;
    /**
     * @param {*} value - The value of current node.
     */
    constructor(value) {
      this.#value = value;
      this.#next = null;
    }
    /**
     * Returns the value associated with the current node.
     *
     * @public
     * @returns {*}
     */
    getValue() {
      return this.#value;
    }
    /**
     * Returns the next node, if it exists; otherwise a null value is returned.
     *
     * @public
     * @returns {LinkedList|null}
     */
    getNext() {
      return this.#next;
    }
    /**
     * Returns true, if the node is the last one in the list.
     *
     * @public
     * @returns {boolean}
     */
    getIsTail() {
      return this.#next === null;
    }
    /**
     * Adds (or inserts) a value after the current node and returns
     * the newly added node.
     *
     * @public
     * @param {*} value
     * @returns {LinkedList}
     */
    insert(value) {
      const next = new _LinkedList(value);
      if (this.#next) {
        next.#next = this.#next;
      }
      this.#next = next;
      return next;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[LinkedList]";
    }
  };

  // ../../node_modules/@barchart/common-js/serialization/json/Schema.js
  var Schema = class {
    #name;
    #fields;
    #components;
    #strict;
    #revivers;
    /**
     * @param {string} name - The name of the schema
     * @param {Field[]=} fields
     * @param {Component[]=} components
     * @param {boolean=} strict
     */
    constructor(name, fields, components, strict) {
      this.#name = name;
      this.#fields = fields || [];
      this.#components = components || [];
      this.#strict = boolean(strict) && strict;
      this.#revivers = getReviverItems(this.#fields, this.#components);
    }
    /**
     * Accepts data and returns a new object which (should) conform to
     * the schema.
     *
     * @public
     * @param {object} data
     * @returns {object}
     */
    format(data) {
      const returnRef = {};
      this.#fields.forEach((field) => {
        formatField(returnRef, field, data);
      });
      this.#components.forEach((component) => {
        component.fields.forEach((field) => {
          formatField(returnRef, field, data);
        });
      });
      return returnRef;
    }
    /**
     * Name of the table.
     *
     * @public
     * @returns {string}
     */
    get name() {
      return this.#name;
    }
    /**
     * The fields of the table.
     *
     * @public
     * @returns {Array<Field>}
     */
    get fields() {
      return [...this.#fields];
    }
    /**
     * The components of the table.
     *
     * @public
     * @returns {Array<Component>}
     */
    get components() {
      return [...this.#components];
    }
    /**
     * If true, only the explicitly defined fields and components will
     * be serialized.
     *
     * @public
     * @returns {boolean}
     */
    get strict() {
      return this.#strict;
    }
    /**
     * Returns true, if an object complies with the schema.
     *
     * @public
     * @param {*} candidate
     * @returns {boolean}
     */
    validate(candidate) {
      return !getCandidateIsInvalid(candidate) && this.getInvalidFields(candidate).length === 0;
    }
    /**
     * Returns an array of {@link Field} objects from the schema for which the
     * candidate object does not comply with.
     *
     * @public
     * @param {*} candidate
     * @returns {Field[]}
     */
    getInvalidFields(candidate) {
      if (getCandidateIsInvalid(candidate)) {
        return this.fields.filter((f) => !f.optional);
      }
      return this.fields.reduce((problems, field) => {
        let check = !field.optional || has(candidate, field.name);
        if (check) {
          const valid = field.dataType.validator.call(this, read(candidate, field.name));
          if (!valid) {
            problems.push(field);
          }
        }
        return problems;
      }, []);
    }
    /**
     * Generates a function suitable for use by {@link JSON.parse}.
     *
     * @public
     * @returns {Function}
     */
    getReviver() {
      let head = this.#revivers;
      let node = null;
      const advance = (key) => {
        const previous = node;
        if (node === null) {
          node = head;
        } else {
          node = node.getNext();
        }
        const item = node.getValue();
        if (key === item.name) {
          return item;
        } else if (item.reset || key === "" && node === head) {
          node = null;
          return item;
        } else if (item.array && integer(parseInt(key))) {
          node = previous;
          return item;
        } else if (item.optional) {
          return advance(key);
        } else {
          throw new SchemaError(key, item.name, `Schema parsing is using strict mode, unexpected key found [ found: ${key}, expected: ${item.name} ]`);
        }
      };
      return (key, value) => {
        const item = advance(key);
        if (key === "" || item.array && key === item.name) {
          return value;
        } else {
          return item.reviver(value);
        }
      };
    }
    /**
     * Returns a function that will generate a *new* reviver function
     * (see {@link Schema#getReviver}).
     *
     * @public
     * @returns {Function}
     */
    getReviverFactory() {
      return () => this.getReviver();
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Schema (name=${this.#name})]`;
    }
  };
  var SchemaError = class extends Error {
    constructor(key, name, message) {
      super(message);
      this.key = key;
      this.name = name;
    }
    toString() {
      return `[SchemaError]`;
    }
  };
  var ReviverItem = class {
    #name;
    #reviver;
    #optional;
    #reset;
    #array;
    constructor(name, reviver, optional, reset, array2) {
      this.#name = name;
      this.#reviver = reviver || getTautology();
      this.#optional = boolean(optional) && optional;
      this.#reset = boolean(reset) && reset;
      this.#array = boolean(array2) && array2;
    }
    get name() {
      return this.#name;
    }
    get reviver() {
      return this.#reviver;
    }
    get optional() {
      return this.#optional;
    }
    get reset() {
      return this.#reset;
    }
    get array() {
      return this.#array;
    }
  };
  function getReviverItems(fields, components) {
    const root = new Tree(new ReviverItem(null, null, false, true));
    fields.forEach((field) => {
      const names = field.name.split(".");
      let node = root;
      names.forEach((name, i) => {
        if (names.length === i + 1) {
          node.addChild(new ReviverItem(name, field.dataType.reviver, field.optional, false, field.array));
        } else {
          let child = node.findChild((n) => n.name === name);
          if (!child) {
            child = node.addChild(new ReviverItem(name));
          }
          node = child;
        }
      });
    });
    components.forEach((component) => {
      let node = root;
      const names = component.name.split(".");
      names.forEach((name, i) => {
        if (names.length === i + 1) {
          node = node.addChild(new ReviverItem(name, component.reviver));
        } else {
          let child = node.findChild((n) => n.name === name);
          if (!child) {
            child = node.addChild(new ReviverItem(name));
          }
          node = child;
        }
      });
      component.fields.forEach((f) => node.addChild(new ReviverItem(f.name, f.dataType.reviver)));
    });
    let head = null;
    let current = null;
    const addItemToList = (item, node) => {
      let itemToUse = item;
      if (!node.getIsLeaf()) {
        const required = node.search((i, n) => n.getIsLeaf() && !i.optional, true, false) !== null;
        if (!required) {
          itemToUse = new ReviverItem(item.name, item.reviver, true, item.reset, item.array);
        }
      } else {
        itemToUse = item;
      }
      if (current === null) {
        current = head = new LinkedList(itemToUse);
      } else {
        current = current.insert(itemToUse);
      }
    };
    root.walk(addItemToList, false, true);
    return head;
  }
  function formatField(target, field, data) {
    if (has(data, field.name)) {
      const value = read(data, field.name);
      const formatted = field.array && array(value) ? value.map((item) => field.dataType.convert(item)) : field.dataType.convert(value);
      write(target, field.name, formatted);
    }
  }
  function getCandidateIsInvalid(candidate) {
    return undef(candidate) || nil(candidate) || !object(candidate);
  }

  // ../../node_modules/@barchart/common-js/api/failures/FailureReason.js
  var FailureReason = class _FailureReason {
    #data;
    #root;
    #current;
    /**
     * @param {object=} data - Data regarding the API request itself, likely independent of the failure data maintained in the tree structure.
     */
    constructor(data) {
      this.#data = data || null;
      this.#root = new Tree(null);
      this.#current = this.#root;
    }
    /**
     * Adds a {@link FailureReasonItem} to the tree of reasons at the current node.
     *
     * @public
     * @param {FailureType} type - The failure type.
     * @param {object=} data - The data associated with the failure type.
     * @param {boolean=} group - Whether the newly added item is expected to have children.
     * @returns {FailureReason} The current instance, allowing for method chaining.
     */
    addItem(type, data, group) {
      argumentIsRequired(type, "type", FailureType, "FailureType");
      argumentIsOptional(group, "group", Boolean);
      const node = this.#current.addChild(new FailureReasonItem(type, data));
      if (boolean(group) && group) {
        this.#current = node;
      }
      return this;
    }
    /**
     * Resets the current node to the head of the tree.
     *
     * @public
     * @param {boolean=} previous
     * @returns {FailureReason} The current instance, allowing for method chaining.
     */
    reset(previous) {
      argumentIsOptional(previous, "previous", Boolean);
      let node;
      if (previous && this.#current.getIsInner()) {
        node = this.#current.getParent();
      } else {
        node = this.#root;
      }
      this.#current = node;
      return this;
    }
    /**
     * Returns a tree of strings describing the reasons for API failure.
     *
     * @public
     * @returns {Array}
     */
    format() {
      const reasons = this.#root.toJSObj((item) => {
        const formatted = {};
        formatted.code = item ? item.type.code : null;
        formatted.message = item ? item.format(this.#data) : null;
        if (item && item.type.verbose) {
          formatted.data = item.data;
        }
        return formatted;
      }, true);
      return reasons.children;
    }
    /**
     * Indicates whether the tree of {@link FailureReasonItem} instances
     * contains at least one item with a matching {@link FailureType}.
     *
     * @public
     * @param {FailureType} type
     * @returns {boolean}
     */
    hasFailureType(type) {
      argumentIsRequired(type, "type", FailureType, "FailureType");
      return this.#root.search((item) => item.type === type, false, false) !== null;
    }
    /**
     * Indicates whether the tree of {@link FailureReasonItem} instances
     * contains at least one item considered severe.
     *
     * @public
     * @returns {boolean}
     */
    getIsSevere() {
      return this.#root.search((item) => item.type.severe, false, false) !== null;
    }
    /**
     * Searches the tree of {@link FailureReasonItem} instances for a
     * non-standard HTTP error code.
     *
     * @public
     * @returns {number|null}
     */
    getErrorCode() {
      const node = this.#root.search((item) => item.type.error !== null, true, false);
      if (node === null) {
        return null;
      }
      return node.getValue().type.error;
    }
    /**
     * A convenience function for creating a new {@link FailureReason}
     * with a single {@link FailureType}.
     *
     * @public
     * @static
     * @param {FailureType} type
     * @param {object=} data
     * @returns {FailureReason}
     */
    static from(type, data) {
      const reason = new _FailureReason();
      return reason.addItem(type, data);
    }
    /**
     * Factory function for creating instances of {@link FailureReason}.
     *
     * @public
     * @static
     * @param {object=} data
     * @returns {FailureReason}
     */
    static forRequest(data) {
      return new _FailureReason(data);
    }
    /**
     * Returns a JSON representation of the failure reason.
     *
     * @public
     * @returns {Array}
     */
    toJSON() {
      return this.format();
    }
    /**
     * Returns an HTTP status code suitable for use with the failure reason.
     *
     * @public
     * @static
     * @param {FailureReason} reason
     * @returns {number|null}
     */
    static getHttpStatusCode(reason) {
      argumentIsRequired(reason, "reason", _FailureReason, "FailureReason");
      let returnValue = null;
      reason.#root.walk((item) => {
        const code = FailureType.getHttpStatusCode(item.type);
        if (returnValue === null || returnValue !== 400) {
          returnValue = code;
        }
      }, false, false);
      return returnValue;
    }
    /**
     * Validates that a candidate conforms to a schema, returning a rejected
     * promise with a serialized {@link FailureReason} if a problem exists.
     *
     * The schema argument can be either a {@link Schema} instance or an
     * {@link Enum} instance that exposes a Schema through its schema property.
     *
     * @public
     * @static
     * @async
     * @param {Schema|EnumWithSchema} schema
     * @param {object} candidate
     * @param {string=} description
     * @returns {Promise<null>}
     */
    static async validateSchema(schema, candidate, description) {
      let schemaToUse;
      if (schema instanceof Schema) {
        schemaToUse = schema;
      } else if (schema.schema && schema.schema instanceof Schema) {
        schemaToUse = schema.schema;
      } else {
        throw new TypeError("The schema argument must be a Schema instance or an Enum instance containing a Schema.");
      }
      const fields = schemaToUse.getInvalidFields(candidate);
      if (fields.length === 0) {
        return null;
      }
      let failure = _FailureReason.forRequest({ endpoint: { description: description || `serialize data into ${schemaToUse.name}` } }).addItem(FailureType.REQUEST_INPUT_MALFORMED, {}, true);
      failure = fields.reduce((accumulator, field) => {
        accumulator.addItem(FailureType.REQUEST_PARAMETER_MALFORMED, { name: field.name });
        return accumulator;
      }, failure);
      throw failure.format();
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[FailureReason]";
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/interceptors/ErrorInterceptor.js
  var ErrorInterceptor = class {
    constructor() {
    }
    /**
     * Adjusts incoming error before the response is forwarded
     * back to the original caller.
     *
     * @public
     * @async
     * @param {object} error
     * @param {Endpoint} endpoint - The endpoint which is originating the request.
     * @returns {Promise<*>}
     */
    async process(error, endpoint) {
      return this._onProcess(error, endpoint);
    }
    /**
     * @protected
     * @async
     * @param {object} error
     * @param {Endpoint} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(error, endpoint) {
      throw error;
    }
    /**
     * A no-op error interceptor which rejects using raw response data.
     *
     * @public
     * @static
     * @returns {ErrorInterceptor}
     */
    static get EMPTY() {
      return errorInterceptorEmpty;
    }
    /**
     * An error interceptor that handles most server-side issues and rejects
     * using formatted {@link FailureReason} when an error is detected.
     *
     * @public
     * @static
     * @returns {ErrorInterceptor}
     */
    static get GENERAL() {
      return errorInterceptorGeneral;
    }
    /**
     * Returns a new {@link ErrorInterceptor} which delegates its work to another function.
     *
     * @public
     * @static
     * @param {Function} delegate
     * @returns {ErrorInterceptor}
     */
    static fromDelegate(delegate) {
      return new DelegateErrorInterceptor(delegate);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ErrorInterceptor]";
    }
  };
  var DelegateErrorInterceptor = class extends ErrorInterceptor {
    #delegate;
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      argumentIsRequired(delegate, "delegate", Function);
      this.#delegate = delegate;
    }
    /**
     * @protected
     * @override
     * @param {object} error
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(error, endpoint) {
      return this.#delegate(error, endpoint);
    }
    toString() {
      return "[DelegateErrorInterceptor]";
    }
  };
  var errorInterceptorEmpty = new ErrorInterceptor();
  var errorInterceptorGeneral = new DelegateErrorInterceptor(async (error, endpoint) => {
    const response = error.response;
    let rejection = null;
    if (object(response) && object(response.headers) && response.headers["content-type"] === "application/json") {
      let deserialized = null;
      if (object(response.data)) {
        deserialized = response.data;
      } else {
        try {
          deserialized = JSON.parse(response.data);
        } catch {
          deserialized = null;
        }
      }
      if (deserialized !== null) {
        rejection = deserialized;
      }
    }
    if (rejection === null && undef(response) && error.message === "Network Error") {
      rejection = FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_AUTHORIZATION_FAILURE).format();
    }
    if (rejection === null) {
      rejection = FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_GENERAL_FAILURE).format();
    }
    throw rejection;
  });

  // ../../node_modules/@barchart/common-js/api/http/interceptors/RequestInterceptor.js
  var RequestInterceptor = class {
    constructor() {
    }
    /**
     * Adjusts outgoing requests data before the request is transmitted.
     *
     * @public
     * @async
     * @param {object} request
     * @param {Endpoint} endpoint - The endpoint which is originating the request.
     * @returns {Promise<*>}
     */
    async process(request, endpoint) {
      return this._onProcess(request, endpoint);
    }
    /**
     * @protected
     * @param {object} request
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(request, endpoint) {
      return request;
    }
    /**
     * A no-op request interceptor.
     *
     * @public
     * @static
     * @returns {RequestInterceptor}
     */
    static get EMPTY() {
      return requestInterceptorEmpty;
    }
    /**
     * Returns a new {@link RequestInterceptor} which delegates its work to another function.
     *
     * @public
     * @static
     * @param {Function} delegate
     * @returns {RequestInterceptor}
     */
    static fromDelegate(delegate) {
      return new DelegateRequestInterceptor(delegate);
    }
    /**
     * A request interceptor that instructs the framework to skip parsing
     * of the response's data.
     *
     * @public
     * @static
     * @returns {RequestInterceptor}
     */
    static get PLAIN_TEXT_RESPONSE() {
      return requestInterceptorPlain;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[RequestInterceptor]";
    }
  };
  var DelegateRequestInterceptor = class extends RequestInterceptor {
    #delegate;
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      argumentIsRequired(delegate, "delegate", Function);
      this.#delegate = delegate;
    }
    /**
     * @protected
     * @override
     * @param {object} request
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(request, endpoint) {
      return this.#delegate(request, endpoint);
    }
    toString() {
      return "[DelegateRequestInterceptor]";
    }
  };
  var requestInterceptorEmpty = new RequestInterceptor();
  var requestInterceptorPlain = new DelegateRequestInterceptor((request) => {
    request.transformResponse = (data) => data;
    return request;
  });

  // ../../node_modules/@barchart/common-js/api/http/interceptors/ResponseInterceptor.js
  var ResponseInterceptor = class {
    constructor() {
    }
    /**
     * Adjusts incoming response data before the response is forwarded
     * back to the original caller.
     *
     * @public
     * @async
     * @param {object} response
     * @param {Endpoint} endpoint - The endpoint which is originating the request.
     * @returns {Promise<*>}
     */
    async process(response, endpoint) {
      return this._onProcess(response, endpoint);
    }
    /**
     * @protected
     * @param {object} response
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(response, endpoint) {
      return response;
    }
    /**
     * A no-op request interceptor (which will return the raw response).
     *
     * @public
     * @static
     * @returns {ResponseInterceptor}
     */
    static get EMPTY() {
      return responseInterceptorEmpty;
    }
    /**
     * A response interceptor returns only the data payload in the format
     * specified by the response's "content-type" header.
     *
     * @public
     * @static
     * @returns {ResponseInterceptor}
     */
    static get DATA() {
      return responseInterceptorData;
    }
    /**
     * Returns a new {@link ResponseInterceptor} which delegates its work to another function.
     *
     * @public
     * @static
     * @param {Function} delegate
     * @returns {ResponseInterceptor}
     */
    static fromDelegate(delegate) {
      return new DelegateResponseInterceptor(delegate);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ResponseInterceptor]";
    }
  };
  var DelegateResponseInterceptor = class extends ResponseInterceptor {
    #delegate;
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      argumentIsRequired(delegate, "delegate", Function);
      this.#delegate = delegate;
    }
    /**
     * @protected
     * @override
     * @param {object} response
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(response, endpoint) {
      return this.#delegate(response, endpoint);
    }
    toString() {
      return "[DelegateResponseInterceptor]";
    }
  };
  var responseInterceptorEmpty = new ResponseInterceptor();
  var responseInterceptorData = new DelegateResponseInterceptor((response, ignored) => {
    return response.data;
  });

  // ../../node_modules/@barchart/common-js/api/http/definitions/Endpoint.js
  var Endpoint = class {
    #name;
    #description;
    #verb;
    #protocol;
    #host;
    #port;
    #path;
    #query;
    #headers;
    #body;
    #credentials;
    #requestInterceptor;
    #responseInterceptor;
    #errorInterceptor;
    /**
     * @param {string=} name
     * @param {string=} description
     * @param {VerbType=} verb
     * @param {ProtocolType=} protocol
     * @param {string=} host
     * @param {number=} port
     * @param {Parameters=} path
     * @param {Parameters=} query
     * @param {Parameters=} headers
     * @param {Parameters=} body
     * @param {Credentials=} credentials
     * @param {RequestInterceptor=} requestInterceptor
     * @param {ResponseInterceptor=} responseInterceptor
     * @param {ErrorInterceptor=} errorInterceptor
     */
    constructor(name, description, verb, protocol, host, port, path, query, headers, body, credentials, requestInterceptor, responseInterceptor, errorInterceptor) {
      this.#name = name || null;
      this.#description = description || null;
      this.#verb = verb || VerbType.GET;
      this.#protocol = protocol || ProtocolType.HTTPS;
      this.#host = host || null;
      this.#port = port || this.#protocol.defaultPort;
      this.#path = path || new Parameters();
      this.#query = query || new Parameters();
      this.#headers = headers || new Parameters();
      this.#body = body || new Parameters();
      this.#credentials = credentials || null;
      this.#requestInterceptor = requestInterceptor || RequestInterceptor.EMPTY;
      this.#responseInterceptor = responseInterceptor || ResponseInterceptor.EMPTY;
      this.#errorInterceptor = errorInterceptor || ErrorInterceptor.EMPTY;
    }
    /**
     * The name of the endpoint (used for internal purposes only).
     *
     * @public
     * @returns {string}
     */
    get name() {
      return this.#name;
    }
    /**
     * A description of the action performed by the endpoint, suitable for display to users.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return this.#description;
    }
    /**
     * The verb to use when making the request.
     *
     * @public
     * @returns {VerbType}
     */
    get verb() {
      return this.#verb;
    }
    /**
     * The protocol to use with the endpoint.
     *
     * @public
     * @returns {ProtocolType}
     */
    get protocol() {
      return this.#protocol;
    }
    /**
     * The host of the endpoint.
     *
     * @public
     * @returns {string}
     */
    get host() {
      return this.#host;
    }
    /**
     * The host of the endpoint.
     *
     * @public
     * @returns {number}
     */
    get port() {
      return this.#port;
    }
    /**
     * The path definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get path() {
      return this.#path;
    }
    /**
     * The query definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get query() {
      return this.#query;
    }
    /**
     * The header definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get headers() {
      return this.#headers;
    }
    /**
     * The body definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get body() {
      return this.#body;
    }
    /**
     * Credentials for the request.
     *
     * @public
     * @return {Credentials}
     */
    get credentials() {
      return this.#credentials;
    }
    /**
     * The request interceptor of the endpoint.
     *
     * @public
     * @returns {RequestInterceptor|null}
     */
    get requestInterceptor() {
      return this.#requestInterceptor;
    }
    /**
     * The response interceptor of the endpoint.
     *
     * @public
     * @returns {ResponseInterceptor|null}
     */
    get responseInterceptor() {
      return this.#responseInterceptor;
    }
    /**
     * The error interceptor of the endpoint.
     *
     * @public
     * @returns {ErrorInterceptor|null}
     */
    get errorInterceptor() {
      return this.#errorInterceptor;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!(this.protocol instanceof ProtocolType)) {
        throw new Error("Endpoint protocol must be an instance of ProtocolType.");
      }
      if (!string(this.#host) || this.#host.length === 0) {
        throw new Error("Endpoint host is invalid.");
      }
      if (!integer(this.#port) || this.#port < 0 || this.#port > 65535) {
        throw new Error("Endpoint port range is invalid.");
      }
      if (!(this.path instanceof Parameters)) {
        throw new Error("The path must be a Parameters collection.");
      }
      this.path.validate();
      if (!(this.query instanceof Parameters)) {
        throw new Error("The query must be a Parameters collection.");
      }
      this.query.validate();
      if (!(this.headers instanceof Parameters)) {
        throw new Error("The headers must be a Parameters collection.");
      }
      this.headers.validate();
      if (!(this.body instanceof Parameters)) {
        throw new Error("The body must be a Parameters collection.");
      }
      this.body.validate();
      if (this.credentials) {
        this.credentials.validate();
      }
      if (this.requestInterceptor && !(this.requestInterceptor instanceof RequestInterceptor)) {
        throw new Error("Endpoint request interceptor must be an instance of RequestInterceptor.");
      }
      if (this.responseInterceptor && !(this.responseInterceptor instanceof ResponseInterceptor)) {
        throw new Error("Endpoint response interceptor must be an instance of ResponseInterceptor.");
      }
      if (this.errorInterceptor && !(this.errorInterceptor instanceof ErrorInterceptor)) {
        throw new Error("Endpoint error interceptor must be an instance of ErrorInterceptor.");
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Endpoint (name=${this.#name})]`;
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/interceptors/CompositeErrorInterceptor.js
  var CompositeErrorInterceptor = class extends ErrorInterceptor {
    #a;
    #b;
    /**
     * @param {ErrorInterceptor} a - The first interceptor to process.
     * @param {ErrorInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      argumentIsRequired(a, "a", ErrorInterceptor, "ErrorInterceptor");
      argumentIsRequired(b, "b", ErrorInterceptor, "ErrorInterceptor");
      this.#a = a;
      this.#b = b;
    }
    /**
     * @protected
     * @override
     * @async
     * @param {object} error
     * @param {*} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(error, endpoint) {
      try {
        const result = await this.#a.process(error, endpoint);
        return result;
      } catch (adjusted) {
        return this.#b.process(adjusted, endpoint);
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CompositeErrorInterceptor]";
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/interceptors/CompositeResponseInterceptor.js
  var CompositeResponseInterceptor = class extends ResponseInterceptor {
    #a;
    #b;
    /**
     * @param {ResponseInterceptor} a - The first interceptor to process.
     * @param {ResponseInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      argumentIsRequired(a, "a", ResponseInterceptor, "ResponseInterceptor");
      argumentIsRequired(b, "b", ResponseInterceptor, "ResponseInterceptor");
      this.#a = a;
      this.#b = b;
    }
    /**
     * @protected
     * @override
     * @async
     * @param {object} response
     * @param {Endpoint} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(response, endpoint) {
      const adjusted = await this.#a.process(response, endpoint);
      return this.#b.process(adjusted, endpoint);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CompositeResponseInterceptor]";
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/interceptors/CompositeRequestInterceptor.js
  var CompositeRequestInterceptor = class extends RequestInterceptor {
    #a;
    #b;
    /**
     * @param {RequestInterceptor} a - The first interceptor to process.
     * @param {RequestInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      argumentIsRequired(a, "a", RequestInterceptor, "RequestInterceptor");
      argumentIsRequired(b, "b", RequestInterceptor, "RequestInterceptor");
      this.#a = a;
      this.#b = b;
    }
    /**
     * @protected
     * @override
     * @async
     * @param {object} request
     * @param {Endpoint} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(request, endpoint) {
      const adjusted = await this.#a.process(request, endpoint);
      return this.#b.process(adjusted, endpoint);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CompositeRequestInterceptor]";
    }
  };

  // ../../node_modules/@barchart/common-js/api/http/builders/EndpointBuilder.js
  var EndpointBuilder = class _EndpointBuilder {
    #endpoint;
    /**
     * @param {string} name
     * @param {string=} description
     */
    constructor(name, description) {
      argumentIsRequired(name, "name", String);
      argumentIsOptional(description, "description", String);
      this.#endpoint = new Endpoint(name, description);
    }
    /**
     * The {@link Endpoint}, given all the information provided thus far.
     *
     * @public
     * @returns {Endpoint}
     */
    get endpoint() {
      return this.#endpoint;
    }
    /**
     * Sets the verb.
     *
     * @public
     * @param {VerbType} verb
     * @returns {EndpointBuilder}
     */
    withVerb(verb) {
      argumentIsRequired(verb, "verb", VerbType, "VerbType");
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Sets the host.
     *
     * @public
     * @param {ProtocolType} protocol
     * @returns {EndpointBuilder}
     */
    withProtocol(protocol) {
      argumentIsRequired(protocol, "protocol", ProtocolType, "ProtocolType");
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Sets the host.
     *
     * @public
     * @param {string} host
     * @returns {EndpointBuilder}
     */
    withHost(host) {
      argumentIsRequired(host, "host", String);
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Sets the port.
     *
     * @public
     * @param {number} port
     * @returns {EndpointBuilder}
     */
    withPort(port) {
      argumentIsRequired(port, "port", Number);
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request headers, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withHeadersBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder();
      callback(builder);
      const headers = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request path, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withPathBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder(true);
      callback(builder);
      const path = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request querystring, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withQueryBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder();
      callback(builder);
      const query = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request body, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withBodyBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder();
      callback(builder);
      const body = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a body to the request.
     *
     * @public
     * @param {string=} description - The human-readable description of the request body.
     * @returns {EndpointBuilder}
     */
    withBody(description) {
      argumentIsOptional(description, "description", String);
      return this.withBodyBuilder((bodyBuilder) => {
        bodyBuilder.withDelegateParameter(description || "request payload", "body", (x) => x);
      });
    }
    /**
     * Adds basic authentication to the request.
     *
     * @public
     * @param {string} username
     * @param {string} password
     * @returns {EndpointBuilder}
     */
    withBasicAuthentication(username, password) {
      argumentIsRequired(username, "username", String);
      argumentIsRequired(password, "password", String);
      return this.withBasicAuthenticationBuilder((credentialsBuilder) => {
        credentialsBuilder.withLiteralUsername(username);
        credentialsBuilder.withLiteralPassword(password);
      });
    }
    /**
     * Adds basic authentication to the request, using a callback.
     *
     * @public
     * @param {Function} callback
     * @returns {EndpointBuilder}
     */
    withBasicAuthenticationBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new CredentialsBuilder();
      callback(builder);
      const credentials = builder.credentials;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link RequestInterceptor}.
     *
     * @public
     * @param {RequestInterceptor} requestInterceptor
     * @returns {EndpointBuilder}
     */
    withRequestInterceptor(requestInterceptor) {
      argumentIsRequired(requestInterceptor, "requestInterceptor", RequestInterceptor, "RequestInterceptor");
      let existingRequestInterceptor = this.endpoint.requestInterceptor;
      let updatedRequestInterceptor;
      if (existingRequestInterceptor && existingRequestInterceptor !== RequestInterceptor.EMPTY) {
        updatedRequestInterceptor = new CompositeRequestInterceptor(existingRequestInterceptor, requestInterceptor);
      } else {
        updatedRequestInterceptor = requestInterceptor;
      }
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, updatedRequestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link ResponseInterceptor} for successful web service responses.
     *
     * @public
     * @param {ResponseInterceptor} responseInterceptor
     * @returns {EndpointBuilder}
     */
    withResponseInterceptor(responseInterceptor) {
      argumentIsRequired(responseInterceptor, "responseInterceptor", ResponseInterceptor, "ResponseInterceptor");
      let existingResponseInterceptor = this.endpoint.responseInterceptor;
      let updatedResponseInterceptor;
      if (existingResponseInterceptor && existingResponseInterceptor !== ResponseInterceptor.EMPTY) {
        updatedResponseInterceptor = new CompositeResponseInterceptor(existingResponseInterceptor, responseInterceptor);
      } else {
        updatedResponseInterceptor = responseInterceptor;
      }
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, updatedResponseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link ErrorInterceptor} for handling remote web service errors.
     *
     * @public
     * @param {ErrorInterceptor} errorInterceptor
     * @returns {EndpointBuilder}
     */
    withErrorInterceptor(errorInterceptor) {
      argumentIsRequired(errorInterceptor, "errorInterceptor", ErrorInterceptor, "ErrorInterceptor");
      let existingErrorInterceptor = this.endpoint.errorInterceptor;
      let updatedErrorInterceptor;
      if (existingErrorInterceptor && existingErrorInterceptor !== ErrorInterceptor.EMPTY) {
        updatedErrorInterceptor = new CompositeErrorInterceptor(existingErrorInterceptor, errorInterceptor);
      } else {
        updatedErrorInterceptor = errorInterceptor;
      }
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, updatedErrorInterceptor);
      return this;
    }
    /**
     * Factory function for creating an {@link EndpointBuilder} instance.
     *
     * @public
     * @static
     * @param {string} name
     * @param {string=} description
     * @returns {EndpointBuilder}
     */
    static for(name, description) {
      return new _EndpointBuilder(name, description);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[EndpointBuilder]";
    }
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/bind.js
  function bind(fn2, thisArg) {
    return function wrap() {
      return fn2.apply(thisArg, arguments);
    };
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/utils.js
  var { toString } = Object.prototype;
  var { getPrototypeOf } = Object;
  var { iterator, toStringTag } = Symbol;
  var hasOwnProperty = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
  var isUnsafeObjectKey = (prop) => typeof prop === "string" && (prop === "__proto__" || prop === "constructor" || prop === "prototype");
  var isPrototypeBoundary = (obj, prototype2, source) => obj === Object.prototype || !source && prototype2 === null;
  var isSafeAndFullyMutable = (obj) => {
    if (!Object.isExtensible(obj)) {
      return false;
    }
    const props = Object.getOwnPropertyNames(obj);
    if (Object.getOwnPropertySymbols) {
      props.push(...Object.getOwnPropertySymbols(obj));
    }
    return props.every((prop) => {
      if (isUnsafeObjectKey(prop)) {
        return false;
      }
      const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
      return !!descriptor && descriptor.configurable && descriptor.writable === true;
    });
  };
  var hasOwnInPrototypeChain = (thing, prop) => {
    let obj = thing;
    const seen = [];
    while (obj != null) {
      if (seen.indexOf(obj) !== -1) {
        return false;
      }
      seen.push(obj);
      const prototype2 = getPrototypeOf(obj);
      if (isPrototypeBoundary(obj, prototype2, obj === thing)) {
        return false;
      }
      if (hasOwnProperty(obj, prop)) {
        return true;
      }
      obj = prototype2;
    }
    return false;
  };
  var getSafeProp = (obj, prop) => obj != null && hasOwnInPrototypeChain(obj, prop) ? obj[prop] : void 0;
  var toSafeFlatObject = (thing) => {
    if (thing == null || typeof thing !== "object" && typeof thing !== "function") {
      return thing;
    }
    const sourcePrototype = getPrototypeOf(thing);
    if (sourcePrototype === null && isSafeAndFullyMutable(thing)) {
      return thing;
    }
    const result = /* @__PURE__ */ Object.create(null);
    const merged = /* @__PURE__ */ Object.create(null);
    const seen = [];
    let current = thing;
    while (current != null) {
      if (seen.indexOf(current) !== -1) {
        break;
      }
      seen.push(current);
      const prototype2 = current === thing ? sourcePrototype : getPrototypeOf(current);
      if (isPrototypeBoundary(current, prototype2, current === thing)) {
        break;
      }
      const props = Object.getOwnPropertyNames(current);
      if (Object.getOwnPropertySymbols) {
        props.push(...Object.getOwnPropertySymbols(current));
      }
      for (const prop of props) {
        if (isUnsafeObjectKey(prop)) {
          continue;
        }
        if (!hasOwnProperty(merged, prop)) {
          result[prop] = thing[prop];
          merged[prop] = true;
        }
      }
      current = prototype2;
    }
    return result;
  };
  var kindOf = /* @__PURE__ */ ((cache) => (thing) => {
    const str = toString.call(thing);
    return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
  })(/* @__PURE__ */ Object.create(null));
  var kindOfTest = (type) => {
    type = type.toLowerCase();
    return (thing) => kindOf(thing) === type;
  };
  var typeOfTest = (type) => (thing) => typeof thing === type;
  var { isArray } = Array;
  var isUndefined = typeOfTest("undefined");
  function isBuffer(val) {
    return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction(val.constructor.isBuffer) && val.constructor.isBuffer(val);
  }
  var isArrayBuffer = kindOfTest("ArrayBuffer");
  function isArrayBufferView(val) {
    let result;
    if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
      result = ArrayBuffer.isView(val);
    } else {
      result = val && val.buffer && isArrayBuffer(val.buffer);
    }
    return result;
  }
  var isString = typeOfTest("string");
  var isFunction = typeOfTest("function");
  var isNumber = typeOfTest("number");
  var isObject = (thing) => thing !== null && typeof thing === "object";
  var isBoolean = (thing) => thing === true || thing === false;
  var isPlainObject = (val) => {
    if (!isObject(val)) {
      return false;
    }
    const prototype2 = getPrototypeOf(val);
    return (prototype2 === null || prototype2 === Object.prototype || getPrototypeOf(prototype2) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
    // value is tagged/iterable, ignoring members reachable only through shared
    // or terminal prototype boundaries. This is exactly what
    // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
    // above (null, Object.prototype, or a terminal null-prototype template) is
    // a boundary, so the walk never inspects anything but `val`'s own members,
    // and stops before even those when `val` is itself the boundary
    // Object.prototype. Checking that inline avoids allocating the walker's
    // `seen` list twice per call on the mergeConfig / merge hot path.
    (isPrototypeBoundary(val, prototype2, true) || !hasOwnProperty(val, toStringTag) && !hasOwnProperty(val, iterator));
  };
  var isEmptyObject = (val) => {
    if (!isObject(val) || isBuffer(val)) {
      return false;
    }
    try {
      return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
    } catch (e) {
      return false;
    }
  };
  var isDate = kindOfTest("Date");
  var isFile = kindOfTest("File");
  var isReactNativeBlob = (value) => {
    return !!(value && typeof value.uri !== "undefined");
  };
  var isReactNative = (formData) => formData && typeof formData.getParts !== "undefined";
  var isBlob = kindOfTest("Blob");
  var isFileList = kindOfTest("FileList");
  var isSet = kindOfTest("Set");
  var isStream = (val) => isObject(val) && isFunction(val.pipe);
  function getGlobal() {
    if (typeof globalThis !== "undefined") return globalThis;
    if (typeof self !== "undefined") return self;
    if (typeof window !== "undefined") return window;
    if (typeof global !== "undefined") return global;
    return {};
  }
  var G = getGlobal();
  var FormDataCtor = typeof G.FormData !== "undefined" ? G.FormData : void 0;
  var isFormData = (thing) => {
    if (!thing) return false;
    if (FormDataCtor && thing instanceof FormDataCtor) return true;
    const proto = getPrototypeOf(thing);
    if (!proto || proto === Object.prototype) return false;
    if (!isFunction(thing.append)) return false;
    const kind = kindOf(thing);
    return kind === "formdata" || // detect form-data instance
    kind === "object" && isFunction(thing.toString) && thing.toString() === "[object FormData]";
  };
  var isURLSearchParams = kindOfTest("URLSearchParams");
  var [isReadableStream, isRequest, isResponse, isHeaders] = [
    "ReadableStream",
    "Request",
    "Response",
    "Headers"
  ].map(kindOfTest);
  var trim = (str) => {
    return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  };
  function forEach(obj, fn2, { allOwnKeys = false } = {}) {
    if (obj === null || typeof obj === "undefined") {
      return;
    }
    let i;
    let l;
    if (typeof obj !== "object") {
      obj = [obj];
    }
    if (isArray(obj)) {
      for (i = 0, l = obj.length; i < l; i++) {
        fn2.call(null, obj[i], i, obj);
      }
    } else {
      if (isBuffer(obj)) {
        return;
      }
      const keys2 = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
      const len = keys2.length;
      let key;
      for (i = 0; i < len; i++) {
        key = keys2[i];
        fn2.call(null, obj[key], key, obj);
      }
    }
  }
  function findKey(obj, key) {
    if (isBuffer(obj)) {
      return null;
    }
    key = key.toLowerCase();
    const keys2 = Object.keys(obj);
    let i = keys2.length;
    let _key;
    while (i-- > 0) {
      _key = keys2[i];
      if (key === _key.toLowerCase()) {
        return _key;
      }
    }
    return null;
  }
  var _global = (() => {
    if (typeof globalThis !== "undefined") return globalThis;
    return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
  })();
  var isContextDefined = (context) => !isUndefined(context) && context !== _global;
  function merge(...objs) {
    const { caseless, skipUndefined } = isContextDefined(this) && this || {};
    const result = {};
    const lowerCaseKeys = caseless ? /* @__PURE__ */ Object.create(null) : null;
    const assignValue = (val, key) => {
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        return;
      }
      let targetKey = key;
      if (lowerCaseKeys && typeof key === "string") {
        const lowerKey = key.toLowerCase();
        const knownKey = lowerCaseKeys[lowerKey];
        if (knownKey !== void 0 && hasOwnProperty(result, knownKey)) {
          targetKey = knownKey;
        } else {
          lowerCaseKeys[lowerKey] = key;
        }
      }
      const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
      if (isPlainObject(existing) && isPlainObject(val)) {
        result[targetKey] = merge(existing, val);
      } else if (isPlainObject(val)) {
        result[targetKey] = merge({}, val);
      } else if (isArray(val)) {
        result[targetKey] = val.slice();
      } else if (!skipUndefined || !isUndefined(val)) {
        result[targetKey] = val;
      }
    };
    for (let i = 0, l = objs.length; i < l; i++) {
      const source = objs[i];
      if (!source || isBuffer(source)) {
        continue;
      }
      forEach(source, assignValue);
      if (typeof source !== "object" || isArray(source) || !Object.getOwnPropertySymbols) {
        continue;
      }
      const symbols = Object.getOwnPropertySymbols(source);
      for (let j = 0; j < symbols.length; j++) {
        const symbol = symbols[j];
        if (propertyIsEnumerable.call(source, symbol)) {
          assignValue(source[symbol], symbol);
        }
      }
    }
    return result;
  }
  var extend = (a, b, thisArg, { allOwnKeys } = {}) => {
    forEach(
      b,
      (val, key) => {
        if (thisArg && isFunction(val)) {
          Object.defineProperty(a, key, {
            // Null-proto descriptor so a polluted Object.prototype.get cannot
            // hijack defineProperty's accessor-vs-data resolution.
            __proto__: null,
            value: bind(val, thisArg),
            writable: true,
            enumerable: true,
            configurable: true
          });
        } else {
          Object.defineProperty(a, key, {
            __proto__: null,
            value: val,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      },
      { allOwnKeys }
    );
    return a;
  };
  var stripBOM = (content) => {
    if (content.charCodeAt(0) === 65279) {
      content = content.slice(1);
    }
    return content;
  };
  var inherits = (constructor, superConstructor, props, descriptors) => {
    constructor.prototype = Object.create(superConstructor.prototype, descriptors);
    Object.defineProperty(constructor.prototype, "constructor", {
      __proto__: null,
      value: constructor,
      writable: true,
      enumerable: false,
      configurable: true
    });
    Object.defineProperty(constructor, "super", {
      __proto__: null,
      value: superConstructor.prototype
    });
    props && Object.assign(constructor.prototype, props);
  };
  var toFlatObject = (sourceObj, destObj, filter2, propFilter) => {
    let props;
    let i;
    let prop;
    const merged = {};
    destObj = destObj || {};
    if (sourceObj == null) return destObj;
    do {
      props = Object.getOwnPropertyNames(sourceObj);
      i = props.length;
      while (i-- > 0) {
        prop = props[i];
        if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
          destObj[prop] = sourceObj[prop];
          merged[prop] = true;
        }
      }
      sourceObj = filter2 !== false && getPrototypeOf(sourceObj);
    } while (sourceObj && (!filter2 || filter2(sourceObj, destObj)) && sourceObj !== Object.prototype);
    return destObj;
  };
  var endsWith = (str, searchString, position2) => {
    str = String(str);
    if (position2 === void 0 || position2 > str.length) {
      position2 = str.length;
    }
    position2 -= searchString.length;
    const lastIndex = str.indexOf(searchString, position2);
    return lastIndex !== -1 && lastIndex === position2;
  };
  var toArray = (thing) => {
    if (!thing) return null;
    if (isArray(thing)) return thing;
    let i = thing.length;
    if (!Number.isSafeInteger(i) || i < 0 || i > 4294967295) return null;
    const indexes = /* @__PURE__ */ new Set();
    const seen = /* @__PURE__ */ new Set();
    let source = thing;
    while (source != null && indexes.size < i) {
      if (seen.has(source)) return null;
      seen.add(source);
      const prototype2 = getPrototypeOf(source);
      if (isPrototypeBoundary(source, prototype2, source === thing)) break;
      Object.getOwnPropertyNames(source).forEach((key) => {
        const index = +key;
        if (Number.isInteger(index) && index >= 0 && index < i && String(index) === key && hasOwnProperty(source, key)) {
          indexes.add(index);
        }
      });
      source = prototype2;
    }
    if (indexes.size !== i) return null;
    const arr = new Array(i);
    while (i-- > 0) {
      arr[i] = thing[i];
    }
    return arr;
  };
  var isTypedArray = /* @__PURE__ */ ((TypedArray) => {
    return (thing) => {
      return TypedArray && thing instanceof TypedArray;
    };
  })(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
  var forEachEntry = (obj, fn2) => {
    const generator = obj && obj[iterator];
    const _iterator = generator.call(obj);
    let result;
    while ((result = _iterator.next()) && !result.done) {
      const pair = result.value;
      fn2.call(obj, pair[0], pair[1]);
    }
  };
  var matchAll = (regExp, str) => {
    let matches;
    const arr = [];
    while ((matches = regExp.exec(str)) !== null) {
      arr.push(matches);
    }
    return arr;
  };
  var isHTMLForm = kindOfTest("HTMLFormElement");
  var toCamelCase = (str) => {
    return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m, p1, p2) {
      return p1.toUpperCase() + p2;
    });
  };
  var { propertyIsEnumerable } = Object.prototype;
  var isRegExp = kindOfTest("RegExp");
  var reduceDescriptors = (obj, reducer) => {
    const descriptors = Object.getOwnPropertyDescriptors(obj);
    const reducedDescriptors = {};
    forEach(descriptors, (descriptor, name) => {
      let ret;
      if ((ret = reducer(descriptor, name, obj)) !== false) {
        reducedDescriptors[name] = ret || descriptor;
      }
    });
    Object.defineProperties(obj, reducedDescriptors);
  };
  var freezeMethods = (obj) => {
    reduceDescriptors(obj, (descriptor, name) => {
      if (isFunction(obj) && ["arguments", "caller", "callee"].includes(name)) {
        return false;
      }
      const value = obj[name];
      if (!isFunction(value)) return;
      descriptor.enumerable = false;
      if ("writable" in descriptor) {
        descriptor.writable = false;
        return;
      }
      if (!descriptor.set) {
        descriptor.set = () => {
          throw Error("Can not rewrite read-only method '" + name + "'");
        };
      }
    });
  };
  var toObjectSet = (arrayOrString, delimiter) => {
    const obj = {};
    const define2 = (arr) => {
      arr.forEach((value) => {
        obj[value] = true;
      });
    };
    isArray(arrayOrString) ? define2(arrayOrString) : define2(String(arrayOrString).split(delimiter));
    return obj;
  };
  var noop = () => {
  };
  var toFiniteNumber = (value, defaultValue) => {
    return value != null && Number.isFinite(value = +value) ? value : defaultValue;
  };
  function isSpecCompliantForm(thing) {
    return !!(thing && isFunction(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
  }
  var toJSONObject = (obj) => {
    const visited = /* @__PURE__ */ new WeakSet();
    const visit = (source) => {
      if (isObject(source)) {
        if (visited.has(source)) {
          return;
        }
        if (isBuffer(source)) {
          return source;
        }
        if (!("toJSON" in source)) {
          visited.add(source);
          let target;
          if (isSet(source)) {
            target = [];
            for (const value of source) {
              const reducedValue = visit(value);
              !isUndefined(reducedValue) && target.push(reducedValue);
            }
          } else {
            target = isArray(source) ? [] : {};
            forEach(source, (value, key) => {
              const reducedValue = visit(value);
              !isUndefined(reducedValue) && (target[key] = reducedValue);
            });
          }
          visited.delete(source);
          return target;
        }
      }
      return source;
    };
    return visit(obj);
  };
  var isAsyncFn = kindOfTest("AsyncFunction");
  var isThenable = (thing) => thing && (isObject(thing) || isFunction(thing)) && isFunction(thing.then) && isFunction(thing.catch);
  var _setImmediate = ((setImmediateSupported, postMessageSupported) => {
    if (setImmediateSupported) {
      return setImmediate;
    }
    return postMessageSupported ? ((token, callbacks) => {
      _global.addEventListener(
        "message",
        ({ source, data }) => {
          if (source === _global && data === token) {
            callbacks.length && callbacks.shift()();
          }
        },
        false
      );
      return (cb) => {
        callbacks.push(cb);
        _global.postMessage(token, "*");
      };
    })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
  })(typeof setImmediate === "function", isFunction(_global.postMessage));
  var asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
  var isIterable = (thing) => thing != null && isFunction(thing[iterator]);
  var isSafeIterable = (thing) => thing != null && hasOwnInPrototypeChain(thing, iterator) && isIterable(thing);
  var utils_default = {
    isArray,
    isArrayBuffer,
    isBuffer,
    isFormData,
    isArrayBufferView,
    isString,
    isNumber,
    isBoolean,
    isObject,
    isPlainObject,
    isEmptyObject,
    isReadableStream,
    isRequest,
    isResponse,
    isHeaders,
    isUndefined,
    isDate,
    isFile,
    isReactNativeBlob,
    isReactNative,
    isBlob,
    isRegExp,
    isFunction,
    isStream,
    isURLSearchParams,
    isTypedArray,
    isFileList,
    forEach,
    merge,
    extend,
    trim,
    stripBOM,
    inherits,
    toFlatObject,
    kindOf,
    kindOfTest,
    endsWith,
    toArray,
    forEachEntry,
    matchAll,
    isHTMLForm,
    hasOwnProperty,
    hasOwnProp: hasOwnProperty,
    // an alias to avoid ESLint no-prototype-builtins detection
    hasOwnInPrototypeChain,
    getSafeProp,
    toSafeFlatObject,
    reduceDescriptors,
    freezeMethods,
    toObjectSet,
    toCamelCase,
    noop,
    toFiniteNumber,
    findKey,
    global: _global,
    isContextDefined,
    isSpecCompliantForm,
    toJSONObject,
    isAsyncFn,
    isThenable,
    setImmediate: _setImmediate,
    asap,
    isIterable,
    isSafeIterable
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/parseHeaders.js
  var ignoreDuplicateOf = utils_default.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent"
  ]);
  var parseHeaders_default = (rawHeaders) => {
    const parsed = /* @__PURE__ */ Object.create(null);
    let key;
    let val;
    let i;
    rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
      i = line.indexOf(":");
      key = line.substring(0, i).trim().toLowerCase();
      val = line.substring(i + 1).trim();
      const hasKey = utils_default.hasOwnProp(parsed, key);
      if (!key || hasKey && utils_default.hasOwnProp(ignoreDuplicateOf, key)) {
        return;
      }
      if (key === "set-cookie") {
        if (hasKey) {
          parsed[key].push(val);
        } else {
          parsed[key] = [val];
        }
      } else {
        parsed[key] = hasKey ? parsed[key] + ", " + val : val;
      }
    });
    return parsed;
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/sanitizeHeaderValue.js
  function trimSPorHTAB(str) {
    let start = 0;
    let end = str.length;
    while (start < end) {
      const code = str.charCodeAt(start);
      if (code !== 9 && code !== 32) {
        break;
      }
      start += 1;
    }
    while (end > start) {
      const code = str.charCodeAt(end - 1);
      if (code !== 9 && code !== 32) {
        break;
      }
      end -= 1;
    }
    return start === 0 && end === str.length ? str : str.slice(start, end);
  }
  var INVALID_UNICODE_HEADER_VALUE_CHARS = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g");
  var INVALID_BYTE_STRING_HEADER_VALUE_CHARS = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
  function sanitizeValue(value, invalidChars) {
    if (utils_default.isArray(value)) {
      return value.map((item) => sanitizeValue(item, invalidChars));
    }
    return trimSPorHTAB(String(value).replace(invalidChars, ""));
  }
  var sanitizeHeaderValue = (value) => sanitizeValue(value, INVALID_UNICODE_HEADER_VALUE_CHARS);
  var sanitizeByteStringHeaderValue = (value) => sanitizeValue(value, INVALID_BYTE_STRING_HEADER_VALUE_CHARS);
  function toByteStringHeaderObject(headers) {
    const byteStringHeaders = /* @__PURE__ */ Object.create(null);
    utils_default.forEach(headers.toJSON(), (value, header) => {
      byteStringHeaders[header] = sanitizeByteStringHeaderValue(value);
    });
    return byteStringHeaders;
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/AxiosHeaders.js
  var $internals = /* @__PURE__ */ Symbol("internals");
  function normalizeHeader(header) {
    return header && String(header).trim().toLowerCase();
  }
  function normalizeValue(value) {
    if (value === false || value == null) {
      return value;
    }
    return utils_default.isArray(value) ? value.map(normalizeValue) : sanitizeHeaderValue(String(value));
  }
  function parseTokens(str) {
    const tokens = /* @__PURE__ */ Object.create(null);
    const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let match;
    while (match = tokensRE.exec(str)) {
      tokens[match[1]] = match[2];
    }
    return tokens;
  }
  var parameterNameRE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
  function trimOWS(value) {
    let start = 0;
    let end = value.length;
    while (start < end) {
      const code = value.charCodeAt(start);
      if (code !== 9 && code !== 32) {
        break;
      }
      start += 1;
    }
    while (end > start) {
      const code = value.charCodeAt(end - 1);
      if (code !== 9 && code !== 32) {
        break;
      }
      end -= 1;
    }
    return start === 0 && end === value.length ? value : value.slice(start, end);
  }
  function decodeQuotedString(value) {
    const last3 = value.length - 1;
    if (last3 < 1 || value.charCodeAt(0) !== 34 || value.charCodeAt(last3) !== 34) {
      return value;
    }
    let decoded = "";
    for (let i = 1; i < last3; i++) {
      const code = value.charCodeAt(i);
      if (code === 34) {
        return value;
      }
      if (code === 92) {
        i += 1;
        if (i >= last3) {
          return value;
        }
      }
      decoded += value[i];
    }
    return decoded;
  }
  function parseParameters(value) {
    const parameters = /* @__PURE__ */ Object.create(null);
    const str = String(value);
    let start = 0;
    let quoted = false;
    let escaped = false;
    function parseParameter(end) {
      const part = trimOWS(str.slice(start, end));
      const equals = part.indexOf("=");
      if (equals < 1) {
        return;
      }
      const name = trimOWS(part.slice(0, equals));
      if (!parameterNameRE.test(name)) {
        return;
      }
      const normalizedName = name.toLowerCase();
      if (normalizedName === "__proto__" || normalizedName === "constructor" || normalizedName === "prototype") {
        return;
      }
      const parameterValue = trimOWS(part.slice(equals + 1));
      parameters[normalizedName] = decodeQuotedString(parameterValue);
    }
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (quoted) {
        if (escaped) {
          escaped = false;
        } else if (code === 92) {
          escaped = true;
        } else if (code === 34) {
          quoted = false;
        }
      } else if (code === 34) {
        quoted = true;
      } else if (code === 44 || code === 59) {
        parseParameter(i);
        start = i + 1;
      }
    }
    parseParameter(str.length);
    return parameters;
  }
  var isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
  var PROTO_HEADER_SLOT = "__Proto__";
  var headerSlot = (name) => name === "__proto__" ? PROTO_HEADER_SLOT : name;
  function matchHeaderValue(context, value, header, filter2, isHeaderNameFilter) {
    if (utils_default.isFunction(filter2)) {
      return filter2.call(context, value, header);
    }
    if (isHeaderNameFilter) {
      value = header;
    }
    if (!utils_default.isString(value)) return;
    if (utils_default.isString(filter2)) {
      return value.indexOf(filter2) !== -1;
    }
    if (utils_default.isRegExp(filter2)) {
      return filter2.test(value);
    }
  }
  function formatHeader(header) {
    return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
      return char.toUpperCase() + str;
    });
  }
  function buildAccessors(obj, header) {
    const accessorName = utils_default.toCamelCase(" " + header);
    ["get", "set", "has"].forEach((methodName) => {
      Object.defineProperty(obj, methodName + accessorName, {
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
        __proto__: null,
        value: function(arg1, arg2, arg3) {
          return this[methodName].call(this, header, arg1, arg2, arg3);
        },
        configurable: true
      });
    });
  }
  var AxiosHeaders = class {
    constructor(headers) {
      headers && this.set(headers);
    }
    set(header, valueOrRewrite, rewrite) {
      const self2 = this;
      function setHeader(_value, _header, _rewrite) {
        const lHeader = normalizeHeader(_header);
        if (!lHeader) {
          return;
        }
        const key = utils_default.findKey(self2, lHeader);
        if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
          self2[headerSlot(key || _header)] = normalizeValue(_value);
        }
      }
      const setHeaders = (headers, _rewrite) => utils_default.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
      if (utils_default.isPlainObject(header) || header instanceof this.constructor) {
        setHeaders(header, valueOrRewrite);
      } else if (utils_default.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
        setHeaders(parseHeaders_default(header), valueOrRewrite);
      } else if (utils_default.isObject(header) && utils_default.isSafeIterable(header)) {
        let obj = /* @__PURE__ */ Object.create(null), dest, key;
        for (const entry of header) {
          if (!utils_default.isArray(entry)) {
            throw new TypeError("Object iterator must return a key-value pair");
          }
          key = entry[0];
          if (utils_default.hasOwnProp(obj, key)) {
            dest = obj[key];
            obj[key] = utils_default.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]];
          } else {
            obj[key] = entry[1];
          }
        }
        setHeaders(obj, valueOrRewrite);
      } else {
        header != null && setHeader(valueOrRewrite, header, rewrite);
      }
      return this;
    }
    get(header, parser) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils_default.findKey(this, header);
        if (key) {
          const value = this[key];
          if (!parser) {
            return value;
          }
          if (parser === true) {
            return parseTokens(value);
          }
          if (utils_default.isFunction(parser)) {
            return parser.call(this, value, key);
          }
          if (utils_default.isRegExp(parser)) {
            return parser.exec(value);
          }
          throw new TypeError("parser must be boolean|regexp|function");
        }
      }
    }
    has(header, matcher) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils_default.findKey(this, header);
        return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
      }
      return false;
    }
    delete(header, matcher) {
      const self2 = this;
      let deleted = false;
      function deleteHeader(_header) {
        _header = normalizeHeader(_header);
        if (_header) {
          const key = utils_default.findKey(self2, _header);
          if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
            delete self2[key];
            deleted = true;
          }
        }
      }
      if (utils_default.isArray(header)) {
        header.forEach(deleteHeader);
      } else {
        deleteHeader(header);
      }
      return deleted;
    }
    clear(matcher) {
      const keys2 = Object.keys(this);
      let i = keys2.length;
      let deleted = false;
      while (i--) {
        const key = keys2[i];
        if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
          delete this[key];
          deleted = true;
        }
      }
      return deleted;
    }
    normalize(format) {
      const self2 = this;
      const headers = /* @__PURE__ */ Object.create(null);
      utils_default.forEach(this, (value, header) => {
        const key = utils_default.findKey(headers, header);
        if (key) {
          self2[key] = normalizeValue(value);
          delete self2[header];
          return;
        }
        const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
        if (normalized !== header) {
          delete self2[header];
        }
        self2[normalized] = normalizeValue(value);
        headers[normalized] = true;
      });
      return this;
    }
    concat(...targets) {
      return this.constructor.concat(this, ...targets);
    }
    toJSON(asStrings) {
      const obj = /* @__PURE__ */ Object.create(null);
      utils_default.forEach(this, (value, header) => {
        value != null && value !== false && (obj[header] = asStrings && utils_default.isArray(value) ? value.join(", ") : value);
      });
      return obj;
    }
    [Symbol.iterator]() {
      return Object.entries(this.toJSON())[Symbol.iterator]();
    }
    toString() {
      return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
    }
    getSetCookie() {
      const value = this.get("set-cookie");
      return utils_default.isArray(value) ? value : value == null || value === false ? [] : [value];
    }
    get [Symbol.toStringTag]() {
      return "AxiosHeaders";
    }
    static from(thing) {
      return thing instanceof this ? thing : new this(thing);
    }
    static parseParameters(value) {
      return parseParameters(value);
    }
    static concat(first2, ...targets) {
      const computed = new this(first2);
      targets.forEach((target) => computed.set(target));
      return computed;
    }
    static accessor(header) {
      const internals = this[$internals] = this[$internals] = {
        accessors: {}
      };
      const accessors = internals.accessors;
      const prototype2 = this.prototype;
      function defineAccessor(_header) {
        const lHeader = normalizeHeader(_header);
        if (!accessors[lHeader]) {
          buildAccessors(prototype2, _header);
          accessors[lHeader] = true;
        }
      }
      utils_default.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
      return this;
    }
  };
  AxiosHeaders.accessor([
    "Content-Type",
    "Content-Length",
    "Content-Encoding",
    "Accept",
    "Accept-Encoding",
    "User-Agent",
    "Authorization"
  ]);
  utils_default.reduceDescriptors(AxiosHeaders.prototype, ({ value }, key) => {
    let mapped = key[0].toUpperCase() + key.slice(1);
    return {
      get: () => value,
      set(headerValue) {
        this[mapped] = headerValue;
      }
    };
  });
  utils_default.freezeMethods(AxiosHeaders);
  var AxiosHeaders_default = AxiosHeaders;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/AxiosError.js
  var REDACTED = "[REDACTED ****]";
  function hasOwnOrPrototypeToJSON(source) {
    if (utils_default.hasOwnProp(source, "toJSON")) {
      return true;
    }
    let prototype2 = Object.getPrototypeOf(source);
    while (prototype2 && prototype2 !== Object.prototype) {
      if (utils_default.hasOwnProp(prototype2, "toJSON")) {
        return true;
      }
      prototype2 = Object.getPrototypeOf(prototype2);
    }
    return false;
  }
  function redactConfig(config, redactKeys) {
    const lowerKeys = new Set(redactKeys.map((k) => String(k).toLowerCase()));
    const seen = [];
    const visit = (source) => {
      if (source === null || typeof source !== "object") return source;
      if (utils_default.isBuffer(source)) return source;
      if (seen.indexOf(source) !== -1) return void 0;
      if (source instanceof AxiosHeaders_default) {
        source = source.toJSON();
      }
      seen.push(source);
      let result;
      if (utils_default.isArray(source)) {
        result = [];
        source.forEach((v, i) => {
          const reducedValue = visit(v);
          if (!utils_default.isUndefined(reducedValue)) {
            result[i] = reducedValue;
          }
        });
      } else {
        if (!utils_default.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
          seen.pop();
          return source;
        }
        result = /* @__PURE__ */ Object.create(null);
        for (const [key, value] of Object.entries(source)) {
          const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
          if (!utils_default.isUndefined(reducedValue)) {
            result[key] = reducedValue;
          }
        }
      }
      seen.pop();
      return result;
    };
    return visit(config);
  }
  function stringifySafely(value) {
    try {
      return String(value);
    } catch (err) {
      return "";
    }
  }
  function aggregateErrorMessage(error) {
    const message = error.errors.map((entry) => {
      try {
        return entry && entry.message ? stringifySafely(entry.message) : stringifySafely(entry);
      } catch (err) {
        return "";
      }
    }).filter(Boolean).join("; ");
    return message || error.name || "AggregateError";
  }
  var CAUSED_BY_SEPARATOR = "\nCaused by: ";
  var $causeStack = /* @__PURE__ */ Symbol("causeStack");
  function getCauseStackIndex(error, stack) {
    const causeStack = utils_default.hasOwnProp(error, $causeStack) && error[$causeStack];
    return causeStack && stack.endsWith(causeStack) ? stack.length - causeStack.length : -1;
  }
  function appendCauseStack(target, source) {
    try {
      const sourceStack = source && source.stack;
      if (typeof sourceStack !== "string" || !sourceStack) {
        return;
      }
      const targetStack = target.stack;
      if (typeof targetStack !== "string" || !targetStack) {
        return;
      }
      const causeStack = CAUSED_BY_SEPARATOR + sourceStack;
      target.stack = targetStack + causeStack;
      Object.defineProperty(target, $causeStack, { __proto__: null, value: causeStack });
    } catch (e) {
    }
  }
  var AxiosError = class _AxiosError extends Error {
    static from(error, code, config, request, response, customProps) {
      let message = error.message;
      if (!message && utils_default.isArray(error.errors) && error.errors.length) {
        message = aggregateErrorMessage(error);
      }
      const axiosError = new _AxiosError(message, code || error.code, config, request, response);
      Object.defineProperty(axiosError, "cause", {
        __proto__: null,
        value: error,
        writable: true,
        enumerable: false,
        configurable: true
      });
      axiosError.name = error.name;
      appendCauseStack(axiosError, error);
      if (error.status != null && axiosError.status == null) {
        axiosError.status = error.status;
      }
      customProps && Object.assign(axiosError, customProps);
      return axiosError;
    }
    /**
     * Create an Error with the specified message, config, error code, request and response.
     *
     * @param {string} message The error message.
     * @param {string} [code] The error code (for example, 'ECONNABORTED').
     * @param {Object} [config] The config.
     * @param {Object} [request] The request.
     * @param {Object} [response] The response.
     *
     * @returns {Error} The created error.
     */
    constructor(message, code, config, request, response) {
      super(message);
      Object.defineProperty(this, "message", {
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
        __proto__: null,
        value: message,
        enumerable: true,
        writable: true,
        configurable: true
      });
      this.name = "AxiosError";
      this.isAxiosError = true;
      code && (this.code = code);
      config && (this.config = config);
      request && (this.request = request);
      if (response) {
        this.response = response;
        this.status = response.status;
      }
    }
    toJSON() {
      const config = this.config;
      const redactKeys = config && utils_default.hasOwnProp(config, "redact") ? config.redact : void 0;
      const serializedConfig = utils_default.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys) : utils_default.toJSONObject(config);
      return {
        // Standard
        message: this.message,
        name: this.name,
        // Microsoft
        description: this.description,
        number: this.number,
        // Mozilla
        fileName: this.fileName,
        lineNumber: this.lineNumber,
        columnNumber: this.columnNumber,
        stack: this.stack,
        // Axios
        config: serializedConfig,
        code: this.code,
        status: this.status
      };
    }
  };
  AxiosError.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
  AxiosError.ERR_BAD_OPTION = "ERR_BAD_OPTION";
  AxiosError.ECONNABORTED = "ECONNABORTED";
  AxiosError.ETIMEDOUT = "ETIMEDOUT";
  AxiosError.ECONNREFUSED = "ECONNREFUSED";
  AxiosError.ERR_NETWORK = "ERR_NETWORK";
  AxiosError.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
  AxiosError.ERR_DEPRECATED = "ERR_DEPRECATED";
  AxiosError.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
  AxiosError.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
  AxiosError.ERR_CANCELED = "ERR_CANCELED";
  AxiosError.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
  AxiosError.ERR_INVALID_URL = "ERR_INVALID_URL";
  AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
  var AxiosError_default = AxiosError;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/null.js
  var null_default = null;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/toFormData.js
  var DEFAULT_FORM_DATA_MAX_DEPTH = 100;
  function isVisitable(thing) {
    return utils_default.isPlainObject(thing) || utils_default.isArray(thing);
  }
  function removeBrackets(key) {
    return utils_default.endsWith(key, "[]") ? key.slice(0, -2) : key;
  }
  function renderKey(path, key, dots) {
    if (!path) return key;
    return path.concat(key).map(function each(token, i) {
      token = removeBrackets(token);
      return !dots && i ? "[" + token + "]" : token;
    }).join(dots ? "." : "");
  }
  function isFlatArray(arr) {
    return utils_default.isArray(arr) && !arr.some(isVisitable);
  }
  var predicates = utils_default.toFlatObject(utils_default, {}, null, function filter(prop) {
    return /^is[A-Z]/.test(prop);
  });
  function toFormData(obj, formData, options) {
    if (!utils_default.isObject(obj)) {
      throw new TypeError("target must be an object");
    }
    formData = formData || new (null_default || FormData)();
    const option = (name, fallback) => {
      const value = utils_default.getSafeProp(options, name);
      return utils_default.isUndefined(value) ? fallback : value;
    };
    const metaTokens = option("metaTokens", true);
    const visitor = option("visitor") || defaultVisitor;
    const dots = option("dots", false);
    const indexes = option("indexes", false);
    const _Blob = option("Blob") || typeof Blob !== "undefined" && Blob;
    const maxDepth = option("maxDepth", DEFAULT_FORM_DATA_MAX_DEPTH);
    const useBlob = _Blob && utils_default.isSpecCompliantForm(formData);
    const stack = [];
    if (!utils_default.isFunction(visitor)) {
      throw new TypeError("visitor must be a function");
    }
    function convertValue(value) {
      if (value === null) return "";
      if (utils_default.isDate(value)) {
        return value.toISOString();
      }
      if (utils_default.isBoolean(value)) {
        return value.toString();
      }
      if (!useBlob && utils_default.isBlob(value)) {
        throw new AxiosError_default("Blob is not supported. Use a Buffer instead.");
      }
      if (utils_default.isArrayBuffer(value) || utils_default.isTypedArray(value)) {
        if (useBlob && typeof _Blob === "function") {
          return new _Blob([value]);
        }
        if (null_default && null_default.isBufferAvailable()) {
          return null_default.from(value);
        }
        throw new AxiosError_default(
          "Blob is not supported. Use a Buffer instead.",
          AxiosError_default.ERR_NOT_SUPPORT
        );
      }
      return value;
    }
    function throwIfMaxDepthExceeded(depth) {
      if (depth > maxDepth) {
        throw new AxiosError_default(
          "Object is too deeply nested (" + depth + " levels). Max depth: " + maxDepth,
          AxiosError_default.ERR_FORM_DATA_DEPTH_EXCEEDED
        );
      }
    }
    function stringifyWithDepthLimit(value, depth) {
      if (maxDepth === Infinity) {
        return JSON.stringify(value);
      }
      const ancestors = [];
      return JSON.stringify(value, function limitDepth(_key, currentValue) {
        if (!utils_default.isObject(currentValue)) {
          return currentValue;
        }
        while (ancestors.length && ancestors[ancestors.length - 1] !== this) {
          ancestors.pop();
        }
        ancestors.push(currentValue);
        throwIfMaxDepthExceeded(depth + ancestors.length - 1);
        return currentValue;
      });
    }
    function defaultVisitor(value, key, path) {
      let arr = value;
      if (utils_default.isReactNative(formData) && utils_default.isReactNativeBlob(value)) {
        formData.append(renderKey(path, key, dots), convertValue(value));
        return false;
      }
      if (value && !path && typeof value === "object") {
        if (utils_default.endsWith(key, "{}")) {
          key = metaTokens ? key : key.slice(0, -2);
          value = stringifyWithDepthLimit(value, 1);
        } else if (utils_default.isArray(value) && isFlatArray(value) || (utils_default.isFileList(value) || utils_default.endsWith(key, "[]")) && (arr = utils_default.toArray(value))) {
          key = removeBrackets(key);
          arr.forEach(function each(el, index) {
            !(utils_default.isUndefined(el) || el === null) && formData.append(
              // eslint-disable-next-line no-nested-ternary
              indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
              convertValue(el)
            );
          });
          return false;
        }
      }
      if (isVisitable(value)) {
        return true;
      }
      formData.append(renderKey(path, key, dots), convertValue(value));
      return false;
    }
    const exposedHelpers = Object.assign(predicates, {
      defaultVisitor,
      convertValue,
      isVisitable
    });
    function build2(value, path, depth = 0) {
      if (utils_default.isUndefined(value)) return;
      throwIfMaxDepthExceeded(depth);
      if (stack.indexOf(value) !== -1) {
        throw new Error("Circular reference detected in " + path.join("."));
      }
      stack.push(value);
      utils_default.forEach(value, function each(el, key) {
        const result = !(utils_default.isUndefined(el) || el === null) && visitor.call(formData, el, utils_default.isString(key) ? key.trim() : key, path, exposedHelpers);
        if (result === true) {
          build2(el, path ? path.concat(key) : [key], depth + 1);
        }
      });
      stack.pop();
    }
    if (!utils_default.isObject(obj)) {
      throw new TypeError("data must be an object");
    }
    build2(obj);
    return formData;
  }
  var toFormData_default = toFormData;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/AxiosURLSearchParams.js
  function encode(str) {
    const charMap = {
      "!": "%21",
      "'": "%27",
      "(": "%28",
      ")": "%29",
      "~": "%7E",
      "%20": "+"
    };
    return encodeURIComponent(str).replace(/[!'()~]|%20/g, function replacer(match) {
      return charMap[match];
    });
  }
  function AxiosURLSearchParams(params, options) {
    this._pairs = [];
    params && toFormData_default(params, this, options);
  }
  var prototype = AxiosURLSearchParams.prototype;
  prototype.append = function append(name, value) {
    this._pairs.push([name, value]);
  };
  prototype.toString = function toString2(encoder) {
    const _encode = encoder ? (value) => encoder.call(this, value, encode) : encode;
    return this._pairs.map(function each(pair) {
      return _encode(pair[0]) + "=" + _encode(pair[1]);
    }, "").join("&");
  };
  var AxiosURLSearchParams_default = AxiosURLSearchParams;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/buildURL.js
  function encode2(val) {
    return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
  }
  function buildURL(url, params, options) {
    if (!params) {
      return url;
    }
    url = url || "";
    const _options = utils_default.isFunction(options) ? {
      serialize: options
    } : options;
    const _encode = utils_default.getSafeProp(_options, "encode") || encode2;
    const serializeFn = utils_default.getSafeProp(_options, "serialize");
    let serializedParams;
    if (serializeFn) {
      serializedParams = serializeFn(params, _options);
    } else {
      serializedParams = utils_default.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams_default(params, _options).toString(_encode);
    }
    if (serializedParams) {
      const hashmarkIndex = url.indexOf("#");
      if (hashmarkIndex !== -1) {
        url = url.slice(0, hashmarkIndex);
      }
      url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
    }
    return url;
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/InterceptorManager.js
  var $internals2 = /* @__PURE__ */ Symbol("internals");
  function countHandlers(handlers) {
    return handlers ? handlers.length : 0;
  }
  function trimHandlers(handlers) {
    if (!handlers) {
      return;
    }
    while (handlers.length && handlers[handlers.length - 1] === null) {
      handlers.pop();
    }
  }
  function normalizeHandlerId(id) {
    if (typeof id === "string" && id !== "" && String(Number(id)) === id) {
      return Number(id);
    }
    return id;
  }
  function syncHandlerEntries(manager, internals) {
    const handlers = manager.handlers;
    const length = countHandlers(handlers);
    if (handlers !== internals.handlersRef) {
      internals.handlersRef = handlers;
      internals.handlerEntries.clear();
    } else if (length !== internals.handlersLength) {
      if (!length) {
        internals.handlerEntries.clear();
      } else {
        internals.handlerEntries.forEach(function removeStaleEntry(entry, id) {
          if (handlers[entry.index] !== entry.handler) {
            internals.handlerEntries.delete(id);
          }
        });
      }
    }
    internals.handlersLength = length;
  }
  var InterceptorManager = class {
    constructor() {
      this.handlers = [];
      this[$internals2] = {
        handlersRef: this.handlers,
        handlersLength: this.handlers.length,
        handlerEntries: /* @__PURE__ */ new Map(),
        iterationDepth: 0,
        nextId: 0
      };
    }
    /**
     * Add a new interceptor to the stack
     *
     * @param {Function} fulfilled The function to handle `then` for a `Promise`
     * @param {Function} rejected The function to handle `reject` for a `Promise`
     * @param {Object} options The options for the interceptor, synchronous and runWhen
     *
     * @return {Number} An ID used to remove interceptor later
     */
    use(fulfilled, rejected, options) {
      const handler = {
        fulfilled,
        rejected,
        // Options from a class or template object are read as usual; a value
        // only inherited from Object.prototype is ignored.
        synchronous: options && utils_default.hasOwnInPrototypeChain(options, "synchronous") ? options.synchronous : false,
        runWhen: options && utils_default.hasOwnInPrototypeChain(options, "runWhen") ? options.runWhen : null
      };
      const internals = this[$internals2];
      if (this.handlers == null) {
        this.handlers = [];
      }
      syncHandlerEntries(this, internals);
      const id = internals.nextId++;
      this.handlers.push(handler);
      internals.handlerEntries.set(id, {
        handler,
        index: this.handlers.length - 1
      });
      internals.handlersLength = this.handlers.length;
      return id;
    }
    /**
     * Remove an interceptor from the stack
     *
     * @param {Number} id The ID that was returned by `use`
     *
     * @returns {void}
     */
    eject(id) {
      const internals = this[$internals2];
      syncHandlerEntries(this, internals);
      const handlerId = normalizeHandlerId(id);
      const entry = internals.handlerEntries.get(handlerId);
      if (entry) {
        internals.handlerEntries.delete(handlerId);
        if (this.handlers[entry.index] !== entry.handler) {
          return;
        }
        this.handlers[entry.index] = null;
        if (!internals.iterationDepth) {
          trimHandlers(this.handlers);
          internals.handlersLength = this.handlers.length;
        }
      }
    }
    /**
     * Clear all interceptors from the stack
     *
     * @returns {void}
     */
    clear() {
      if (this.handlers) {
        this.handlers = [];
        syncHandlerEntries(this, this[$internals2]);
      }
    }
    /**
     * Iterate over all the registered interceptors
     *
     * This method is particularly useful for skipping over any
     * interceptors that may have become `null` calling `eject`.
     *
     * @param {Function} fn The function to call for each interceptor
     *
     * @returns {void}
     */
    forEach(fn2) {
      const internals = this[$internals2];
      syncHandlerEntries(this, internals);
      internals.iterationDepth++;
      try {
        utils_default.forEach(this.handlers, function forEachHandler(h) {
          if (h !== null) {
            fn2(h);
          }
        });
      } finally {
        if (!--internals.iterationDepth) {
          syncHandlerEntries(this, internals);
          trimHandlers(this.handlers);
          internals.handlersLength = countHandlers(this.handlers);
        }
      }
    }
  };
  var InterceptorManager_default = InterceptorManager;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/defaults/transitional.js
  var transitional_default = {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false,
    legacyInterceptorReqResOrdering: true,
    advertiseZstdAcceptEncoding: false,
    validateStatusUndefinedResolves: true,
    encodeBasicAuthUsername: false
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/classes/URLSearchParams.js
  var URLSearchParams_default = typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams_default;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/classes/FormData.js
  var FormData_default = typeof FormData !== "undefined" ? FormData : null;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/classes/Blob.js
  var Blob_default = typeof Blob !== "undefined" ? Blob : null;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/index.js
  var browser_default = {
    isBrowser: true,
    classes: {
      URLSearchParams: URLSearchParams_default,
      FormData: FormData_default,
      Blob: Blob_default
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/platform/common/utils.js
  var utils_exports = {};
  __export(utils_exports, {
    hasBrowserEnv: () => hasBrowserEnv,
    hasStandardBrowserEnv: () => hasStandardBrowserEnv,
    hasStandardBrowserWebWorkerEnv: () => hasStandardBrowserWebWorkerEnv,
    navigator: () => _navigator,
    origin: () => origin
  });
  var hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
  var _navigator = typeof navigator === "object" && navigator || void 0;
  var hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
  var hasStandardBrowserWebWorkerEnv = (() => {
    return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
  })();
  var origin = hasBrowserEnv && window.location.href || "http://localhost";

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/platform/index.js
  var platform_default = {
    ...utils_exports,
    ...browser_default
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/toURLEncodedForm.js
  function toURLEncodedForm(data, options) {
    return toFormData_default(data, new platform_default.classes.URLSearchParams(), {
      visitor: function(value, key, path, helpers) {
        if (platform_default.isNode && utils_default.isBuffer(value)) {
          this.append(key, value.toString("base64"));
          return false;
        }
        return helpers.defaultVisitor.apply(this, arguments);
      },
      ...options
    });
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/formDataToJSON.js
  var MAX_DEPTH = DEFAULT_FORM_DATA_MAX_DEPTH;
  function throwIfDepthExceeded(index) {
    if (index > MAX_DEPTH) {
      throw new AxiosError_default(
        "FormData field is too deeply nested (" + index + " levels). Max depth: " + MAX_DEPTH,
        AxiosError_default.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
    }
  }
  function parsePropPath(name) {
    const path = [];
    const pattern = /[^.[\]]+|\[([^.[\]]*)]/g;
    let match;
    while ((match = pattern.exec(name)) !== null) {
      throwIfDepthExceeded(path.length);
      path.push(match[0] === "[]" ? "" : match[1] || match[0]);
    }
    return path;
  }
  function arrayToObject(arr) {
    const obj = {};
    const keys2 = Object.keys(arr);
    let i;
    const len = keys2.length;
    let key;
    for (i = 0; i < len; i++) {
      key = keys2[i];
      obj[key] = arr[key];
    }
    return obj;
  }
  function normalizeArray(value) {
    if (!utils_default.isArray(value)) return value;
    const keys2 = Object.keys(value);
    return keys2.length !== value.length || keys2.some((key, index) => key !== String(index)) ? arrayToObject(value) : value;
  }
  function normalizeArrays(obj) {
    const pending = [obj];
    while (pending.length) {
      const target = pending.pop();
      Object.keys(target).forEach((key) => {
        const value = target[key] = normalizeArray(target[key]);
        if (utils_default.isArray(value) || utils_default.isPlainObject(value)) {
          pending.push(value);
        }
      });
    }
    return obj;
  }
  function formDataToJSON(formData) {
    function buildPath(path, value, target, index) {
      throwIfDepthExceeded(index);
      let name = path[index++];
      if (name === "__proto__") return true;
      const isNumericKey = Number.isFinite(+name);
      const isLast = index >= path.length;
      name = !name && utils_default.isArray(target) ? target.length : name;
      if (isLast) {
        if (utils_default.hasOwnProp(target, name)) {
          target[name] = normalizeArray(target[name]);
          target[name] = utils_default.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
        } else {
          target[name] = value;
        }
        return !isNumericKey;
      }
      if (!utils_default.hasOwnProp(target, name) || !utils_default.isObject(target[name])) {
        target[name] = [];
      }
      const result = buildPath(path, value, target[name], index);
      if (result && utils_default.isArray(target[name])) {
        target[name] = arrayToObject(target[name]);
      }
      return !isNumericKey;
    }
    if (utils_default.isFormData(formData) && utils_default.isFunction(formData.entries)) {
      const obj = {};
      utils_default.forEachEntry(formData, (name, value) => {
        buildPath(parsePropPath(name), value, obj, 0);
      });
      return normalizeArrays(obj);
    }
    return null;
  }
  var formDataToJSON_default = formDataToJSON;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/methodList.js
  var methodList = Object.freeze([
    "get",
    "delete",
    "head",
    "options",
    "post",
    "put",
    "patch",
    "purge",
    "link",
    "unlink",
    "query"
  ]);
  var methodList_default = methodList;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/defaults/index.js
  var own = (obj, key) => obj != null && utils_default.hasOwnProp(obj, key) ? obj[key] : void 0;
  function stringifySafely2(rawValue, parser, encoder) {
    if (utils_default.isString(rawValue)) {
      try {
        (parser || JSON.parse)(rawValue);
        return utils_default.trim(rawValue);
      } catch (e) {
        if (e.name !== "SyntaxError") {
          throw e;
        }
      }
    }
    return (encoder || JSON.stringify)(rawValue);
  }
  var defaults = {
    transitional: transitional_default,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [
      function transformRequest(data, headers) {
        const contentType = headers.getContentType() || "";
        const hasJSONContentType = contentType.indexOf("application/json") > -1;
        const isObjectPayload = utils_default.isObject(data);
        if (isObjectPayload && utils_default.isHTMLForm(data)) {
          data = new FormData(data);
        }
        const isFormData2 = utils_default.isFormData(data);
        if (isFormData2) {
          return hasJSONContentType ? JSON.stringify(formDataToJSON_default(data)) : data;
        }
        if (utils_default.isArrayBuffer(data) || utils_default.isBuffer(data) || utils_default.isStream(data) || utils_default.isFile(data) || utils_default.isBlob(data) || utils_default.isReadableStream(data)) {
          return data;
        }
        if (utils_default.isArrayBufferView(data)) {
          return data.buffer;
        }
        if (utils_default.isURLSearchParams(data)) {
          headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
          return data.toString();
        }
        let isFileList2;
        if (isObjectPayload) {
          const formSerializer = own(this, "formSerializer");
          if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
            return toURLEncodedForm(data, formSerializer).toString();
          }
          if ((isFileList2 = utils_default.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
            const env = own(this, "env");
            const _FormData = env && env.FormData;
            return toFormData_default(
              isFileList2 ? { "files[]": data } : data,
              _FormData && new _FormData(),
              formSerializer
            );
          }
        }
        if (isObjectPayload || hasJSONContentType) {
          headers.setContentType("application/json", false);
          return stringifySafely2(data);
        }
        return data;
      }
    ],
    transformResponse: [
      function transformResponse(data) {
        const transitional2 = own(this, "transitional") || defaults.transitional;
        const forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
        const responseType = own(this, "responseType");
        const JSONRequested = responseType === "json";
        if (utils_default.isResponse(data) || utils_default.isReadableStream(data)) {
          return data;
        }
        if (data && utils_default.isString(data) && (forcedJSONParsing && !responseType || JSONRequested)) {
          const silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
          const strictJSONParsing = !silentJSONParsing && JSONRequested;
          try {
            return JSON.parse(data, own(this, "parseReviver"));
          } catch (e) {
            if (strictJSONParsing) {
              if (e.name === "SyntaxError") {
                throw AxiosError_default.from(e, AxiosError_default.ERR_BAD_RESPONSE, this, null, own(this, "response"));
              }
              throw e;
            }
          }
        }
        return data;
      }
    ],
    /**
     * A timeout in milliseconds to abort a request. If set to 0 (default) a
     * timeout is not created.
     */
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
      FormData: platform_default.classes.FormData,
      Blob: platform_default.classes.Blob
    },
    validateStatus: function validateStatus(status) {
      return status >= 200 && status < 300;
    },
    headers: {
      common: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": void 0
      }
    }
  };
  utils_default.forEach(methodList_default, (method) => {
    defaults.headers[method] = {};
  });
  var defaults_default = defaults;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/transformData.js
  function transformData(fns, response) {
    const config = this || defaults_default;
    const context = response || config;
    const headers = AxiosHeaders_default.from(context.headers);
    let data = context.data;
    utils_default.forEach(fns, function transform(fn2) {
      data = fn2.call(config, data, headers.normalize(), response ? response.status : void 0);
    });
    headers.normalize();
    return data;
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/cancel/isCancel.js
  function isCancel(value) {
    return !!(value && value.__CANCEL__);
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/cancel/CanceledError.js
  var CanceledError = class extends AxiosError_default {
    /**
     * A `CanceledError` is an object that is thrown when an operation is canceled.
     *
     * @param {string=} message The message.
     * @param {Object=} config The config.
     * @param {Object=} request The request.
     *
     * @returns {CanceledError} The created error.
     */
    constructor(message, config, request) {
      super(message == null ? "canceled" : message, AxiosError_default.ERR_CANCELED, config, request);
      this.name = "CanceledError";
      this.__CANCEL__ = true;
    }
  };
  var CanceledError_default = CanceledError;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/settle.js
  function settle(resolve, reject, response) {
    const validateStatus2 = response.config.validateStatus;
    if (!response.status || !validateStatus2 || validateStatus2(response.status)) {
      resolve(response);
    } else {
      reject(new AxiosError_default(
        "Request failed with status code " + response.status,
        response.status >= 400 && response.status < 500 ? AxiosError_default.ERR_BAD_REQUEST : AxiosError_default.ERR_BAD_RESPONSE,
        response.config,
        response.request,
        response
      ));
    }
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/normalizeURLForProtocolCheck.js
  var urlParserControlCharacters = /[\t\n\r]/g;
  function normalizeURLForProtocolCheck(url) {
    if (typeof url !== "string") {
      return url;
    }
    let start = 0;
    while (start < url.length && url.charCodeAt(start) <= 32) {
      start++;
    }
    return url.slice(start).replace(urlParserControlCharacters, "");
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/parseProtocol.js
  function parseProtocol(url) {
    const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
    return match && match[1].toLowerCase() || "";
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/cookies.js
  var decodeCookieValue = (value) => {
    try {
      return decodeURIComponent(value);
    } catch (e) {
      return value;
    }
  };
  var cookies_default = platform_default.hasStandardBrowserEnv ? (
    // Standard browser envs support document.cookie
    {
      write(name, value, expires, path, domain, secure, sameSite) {
        if (typeof document === "undefined") return;
        const cookie = [`${name}=${encodeURIComponent(value)}`];
        if (utils_default.isNumber(expires)) {
          cookie.push(`expires=${new Date(expires).toUTCString()}`);
        }
        if (utils_default.isString(path)) {
          cookie.push(`path=${path}`);
        }
        if (utils_default.isString(domain)) {
          cookie.push(`domain=${domain}`);
        }
        if (secure === true) {
          cookie.push("secure");
        }
        if (utils_default.isString(sameSite)) {
          cookie.push(`SameSite=${sameSite}`);
        }
        document.cookie = cookie.join("; ");
      },
      read(name) {
        if (typeof document === "undefined") return null;
        const cookieString = document.cookie;
        if (!cookieString) return null;
        const cookies = cookieString.split(";");
        for (let i = 0; i < cookies.length; i++) {
          const cookie = cookies[i].replace(/^\s+/, "");
          const eq = cookie.indexOf("=");
          if (eq !== -1 && cookie.slice(0, eq) === name) {
            return decodeCookieValue(cookie.slice(eq + 1));
          }
        }
        return null;
      },
      async readAsync(name) {
        try {
          const store = typeof window !== "undefined" && window.cookieStore;
          if (store && utils_default.isFunction(store.get)) {
            const cookie = await store.get(name);
            return cookie ? decodeCookieValue(cookie.value) : null;
          }
        } catch (e) {
        }
        return this.read(name);
      },
      remove(name) {
        this.write(name, "", Date.now() - 864e5, "/");
      }
    }
  ) : (
    // Non-standard browser env (web workers, react-native) lack needed support.
    {
      write() {
      },
      read() {
        return null;
      },
      async readAsync() {
        return null;
      },
      remove() {
      }
    }
  );

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/speedometer.js
  function speedometer(samplesCount, min) {
    samplesCount = samplesCount || 10;
    const bytes = new Array(samplesCount);
    const timestamps = new Array(samplesCount);
    let head = 0;
    let tail = 0;
    let firstSampleTS;
    min = min !== void 0 ? min : 1e3;
    return function push(chunkLength) {
      const now = Date.now();
      const startedAt = timestamps[tail];
      if (!firstSampleTS) {
        firstSampleTS = now;
      }
      bytes[head] = chunkLength;
      timestamps[head] = now;
      let i = tail;
      let bytesCount = 0;
      while (i !== head) {
        bytesCount += bytes[i++];
        i = i % samplesCount;
      }
      head = (head + 1) % samplesCount;
      if (head === tail) {
        tail = (tail + 1) % samplesCount;
      }
      if (now - firstSampleTS < min) {
        return;
      }
      const passed = startedAt && now - startedAt;
      return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
    };
  }
  var speedometer_default = speedometer;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/throttle.js
  function throttle(fn2, freq) {
    let timestamp = 0;
    let threshold = 1e3 / freq;
    let lastArgs;
    let timer;
    const invoke = (args, now = Date.now()) => {
      timestamp = now;
      lastArgs = null;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      fn2(...args);
    };
    const throttled = (...args) => {
      const now = Date.now();
      const passed = now - timestamp;
      if (passed >= threshold) {
        invoke(args, now);
      } else {
        lastArgs = args;
        if (!timer) {
          timer = setTimeout(() => {
            timer = null;
            invoke(lastArgs);
          }, threshold - passed);
        }
      }
    };
    const flush = () => lastArgs && invoke(lastArgs);
    const flushWith = (...args) => invoke(args);
    return [throttled, flush, flushWith];
  }
  var throttle_default = throttle;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/progressEventReducer.js
  var progressEventReducer = (listener, isDownloadStream, freq = 3) => {
    let bytesNotified = 0;
    const _speedometer = speedometer_default(50, 250);
    return throttle_default((e) => {
      if (!e || !utils_default.isNumber(e.loaded)) {
        return;
      }
      const rawLoaded = e.loaded;
      const total = e.lengthComputable ? e.total : void 0;
      const loaded = Math.max(0, total != null ? Math.min(rawLoaded, total) : rawLoaded);
      const progressBytes = Math.max(0, loaded - bytesNotified);
      const rate = _speedometer(progressBytes);
      bytesNotified = Math.max(bytesNotified, loaded);
      const data = {
        loaded,
        total,
        progress: total ? loaded / total : void 0,
        bytes: progressBytes,
        rate: rate ? rate : void 0,
        estimated: rate && total ? (total - loaded) / rate : void 0,
        event: e,
        lengthComputable: total != null,
        [isDownloadStream ? "download" : "upload"]: true
      };
      listener(data);
    }, freq);
  };
  var progressEventDecorator = (total, throttled) => {
    const lengthComputable = total != null;
    return [
      (loaded) => throttled[0]({
        lengthComputable,
        total,
        loaded
      }),
      throttled[1]
    ];
  };
  var asyncDecorator = (fn2, scheduler = utils_default.asap) => (...args) => scheduler(() => fn2(...args));

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/isURLSameOrigin.js
  var isURLSameOrigin_default = platform_default.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2) => (url) => {
    url = new URL(url, document.baseURI || platform_default.origin);
    return origin2.protocol === url.protocol && origin2.host === url.host && origin2.port === url.port;
  })(new URL(platform_default.origin)) : () => true;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/isAbsoluteURL.js
  function isAbsoluteURL(url) {
    if (typeof url !== "string") {
      return false;
    }
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/combineURLs.js
  function combineURLs(baseURL, relativeURL) {
    if (!relativeURL) {
      return baseURL;
    }
    let end = baseURL.length;
    while (end > 0 && baseURL.charCodeAt(end - 1) === 47) {
      end--;
    }
    if (end === 0) {
      return "/" + relativeURL.replace(/^[/\\\t\n\r]+/, "");
    }
    return baseURL.slice(0, end) + "/" + relativeURL.replace(/^\/+/, "");
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/buildFullPath.js
  var malformedHttpProtocol = /^https?:(?!\/\/)/i;
  function redactFragment(fragment) {
    if (!fragment) {
      return fragment;
    }
    return fragment.replace(/(^|&)([^=&]*=)?[^&]+/g, (match, separator, parameterName = "") => {
      return `${separator}${parameterName}${REDACTED}`;
    });
  }
  function redactSensitiveURLParts(url) {
    const redactedURL = url.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${REDACTED}@`);
    const fragmentIndex = redactedURL.indexOf("#");
    const urlWithoutFragment = fragmentIndex === -1 ? redactedURL : redactedURL.slice(0, fragmentIndex);
    const redactedURLWithoutFragment = urlWithoutFragment.replace(
      /([?&][^=&#]*=)[^&#]*/g,
      `$1${REDACTED}`
    );
    if (fragmentIndex === -1) {
      return redactedURLWithoutFragment;
    }
    return `${redactedURLWithoutFragment}#${redactFragment(redactedURL.slice(fragmentIndex + 1))}`;
  }
  function assertValidHttpProtocolURL(url, config) {
    if (typeof url === "string") {
      const normalizedURL = normalizeURLForProtocolCheck(url);
      if (malformedHttpProtocol.test(normalizedURL)) {
        throw new AxiosError_default(
          `Invalid URL ${JSON.stringify(redactSensitiveURLParts(normalizedURL))}: missing "//" after protocol`,
          AxiosError_default.ERR_INVALID_URL,
          config
        );
      }
    }
  }
  function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls, config) {
    assertValidHttpProtocolURL(requestedURL, config);
    let isRelativeUrl = !isAbsoluteURL(requestedURL);
    if (baseURL && (isRelativeUrl || allowAbsoluteUrls === false)) {
      assertValidHttpProtocolURL(baseURL, config);
      return combineURLs(baseURL, requestedURL);
    }
    return requestedURL;
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/assertParamsAcyclic.js
  function assertParamsAcyclic(params) {
    const pending = [{ value: params }];
    const active = /* @__PURE__ */ new WeakSet();
    const visited = /* @__PURE__ */ new WeakSet();
    while (pending.length) {
      const { value, done } = pending.pop();
      if (!utils_default.isPlainObject(value) && !utils_default.isArray(value)) continue;
      if (done) {
        active.delete(value);
        continue;
      }
      if (active.has(value)) {
        throw new AxiosError_default(
          "Circular reference detected in params",
          AxiosError_default.ERR_BAD_OPTION_VALUE
        );
      }
      if (visited.has(value)) continue;
      visited.add(value);
      active.add(value);
      pending.push({ value, done: true });
      const keys2 = Object.keys(value);
      if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
        Object.getOwnPropertySymbols(value).forEach((key) => {
          const descriptor = Object.getOwnPropertyDescriptor(value, key);
          if (descriptor && descriptor.enumerable) keys2.push(key);
        });
      }
      keys2.forEach((key) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") {
          const descriptor = Object.getOwnPropertyDescriptor(value, key);
          if (descriptor && utils_default.hasOwnProp(descriptor, "value")) {
            pending.push({ value: descriptor.value });
          }
        } else {
          pending.push({ value: value[key] });
        }
      });
    }
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/mergeConfig.js
  var headersToObject = (thing) => thing instanceof AxiosHeaders_default ? { ...thing } : thing;
  var ownEnumerableKeys = (thing) => {
    if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
      return Object.keys(thing).concat(
        Object.getOwnPropertySymbols(thing).filter((symbol) => {
          const descriptor = Object.getOwnPropertyDescriptor(thing, symbol);
          return descriptor && descriptor.enumerable;
        })
      );
    }
    return Object.keys(thing);
  };
  function mergeParams(a, b) {
    const pending = [];
    const copies = /* @__PURE__ */ new WeakMap();
    const empty2 = {};
    function copy(target, source) {
      if (!utils_default.isPlainObject(source)) {
        return utils_default.isArray(source) ? source.slice() : source;
      }
      const base = utils_default.isPlainObject(target) ? target : empty2;
      let bases = copies.get(source);
      if (!bases) {
        bases = /* @__PURE__ */ new WeakMap();
        copies.set(source, bases);
      }
      if (bases.has(base)) return bases.get(base);
      const result2 = {};
      bases.set(base, result2);
      pending.push({ base, source, result: result2 });
      return result2;
    }
    const result = utils_default.isUndefined(b) ? copy(void 0, a) : copy(a, b);
    while (pending.length) {
      const { base, source, result: target } = pending.pop();
      const baseKeys = new Set(ownEnumerableKeys(base));
      const sourceKeys = new Set(ownEnumerableKeys(source));
      const keys2 = /* @__PURE__ */ new Set([...baseKeys, ...sourceKeys]);
      keys2.forEach((key) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") return;
        const hasSource = sourceKeys.has(key);
        const value = hasSource ? source[key] : void 0;
        const previous = (!hasSource || utils_default.isPlainObject(value)) && baseKeys.has(key) ? base[key] : void 0;
        target[key] = hasSource ? copy(previous, value) : copy(void 0, previous);
      });
    }
    assertParamsAcyclic(result);
    return result;
  }
  function getMergedValue(target, source, prop, caseless) {
    if (utils_default.isPlainObject(target) && utils_default.isPlainObject(source)) {
      return utils_default.merge.call({ caseless }, target, source);
    } else if (utils_default.isPlainObject(source)) {
      return utils_default.merge({}, source);
    } else if (utils_default.isArray(source)) {
      return source.slice();
    }
    return source;
  }
  function mergeDeepProperties(a, b, prop, caseless) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(a, b, prop, caseless);
    } else if (!utils_default.isUndefined(a)) {
      return getMergedValue(void 0, a, prop, caseless);
    }
  }
  function valueFromConfig2(a, b) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(void 0, b);
    }
  }
  function defaultToConfig2(a, b) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(void 0, b);
    } else if (!utils_default.isUndefined(a)) {
      return getMergedValue(void 0, a);
    }
  }
  function getMergedTransitionalOption(config1, config2, prop) {
    const transitional2 = utils_default.hasOwnProp(config2, "transitional") ? config2.transitional : void 0;
    if (!utils_default.isUndefined(transitional2)) {
      if (utils_default.isPlainObject(transitional2)) {
        if (utils_default.hasOwnProp(transitional2, prop)) {
          return transitional2[prop];
        }
      } else {
        return void 0;
      }
    }
    const transitional1 = utils_default.hasOwnProp(config1, "transitional") ? config1.transitional : void 0;
    if (utils_default.isPlainObject(transitional1) && utils_default.hasOwnProp(transitional1, prop)) {
      return transitional1[prop];
    }
    return void 0;
  }
  function mergeDirectKeys(a, b, prop, config1, config2) {
    if (utils_default.hasOwnProp(config2, prop)) {
      return getMergedValue(a, b);
    } else if (utils_default.hasOwnProp(config1, prop)) {
      return getMergedValue(void 0, a);
    }
  }
  function mergeHeaders(a, b, prop) {
    return mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true);
  }
  var hasOwnPropertyDescriptor = Object.freeze({
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: false,
    writable: true,
    configurable: true
  });
  var mergeMap = {
    url: valueFromConfig2,
    method: valueFromConfig2,
    data: valueFromConfig2,
    baseURL: defaultToConfig2,
    transformRequest: defaultToConfig2,
    transformResponse: defaultToConfig2,
    params: mergeParams,
    paramsSerializer: defaultToConfig2,
    timeout: defaultToConfig2,
    timeoutErrorMessage: defaultToConfig2,
    withCredentials: defaultToConfig2,
    withXSRFToken: defaultToConfig2,
    adapter: defaultToConfig2,
    responseType: defaultToConfig2,
    xsrfCookieName: defaultToConfig2,
    xsrfHeaderName: defaultToConfig2,
    onUploadProgress: defaultToConfig2,
    onDownloadProgress: defaultToConfig2,
    decompress: defaultToConfig2,
    maxContentLength: defaultToConfig2,
    maxBodyLength: defaultToConfig2,
    beforeRedirect: defaultToConfig2,
    transport: defaultToConfig2,
    httpAgent: defaultToConfig2,
    httpsAgent: defaultToConfig2,
    cancelToken: defaultToConfig2,
    socketPath: defaultToConfig2,
    allowedSocketPaths: defaultToConfig2,
    responseEncoding: defaultToConfig2,
    validateStatus: mergeDirectKeys,
    headers: mergeHeaders
  };
  function mergeConfig(config1, config2) {
    config1 = config1 || {};
    config2 = config2 || {};
    const config = /* @__PURE__ */ Object.create(null);
    Object.defineProperty(config, "hasOwnProperty", hasOwnPropertyDescriptor);
    const keys2 = ownEnumerableKeys({ ...config1, ...config2 });
    for (let i = 0, len = keys2.length; i < len; i++) {
      const prop = keys2[i];
      if (prop === "__proto__" || prop === "constructor" || prop === "prototype") continue;
      const merge2 = utils_default.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
      const a = utils_default.hasOwnProp(config1, prop) ? config1[prop] : void 0;
      const b = utils_default.hasOwnProp(config2, prop) ? config2[prop] : void 0;
      const configValue = merge2 === mergeDirectKeys ? merge2(a, b, prop, config1, config2) : merge2(a, b, prop);
      utils_default.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
    }
    if (utils_default.hasOwnProp(config2, "validateStatus") && utils_default.isUndefined(config2.validateStatus) && getMergedTransitionalOption(config1, config2, "validateStatusUndefinedResolves") === false) {
      if (utils_default.hasOwnProp(config1, "validateStatus")) {
        config.validateStatus = getMergedValue(void 0, config1.validateStatus);
      } else {
        delete config.validateStatus;
      }
    }
    return config;
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/setFormDataHeaders.js
  var FORM_DATA_CONTENT_HEADERS = ["content-type", "content-length"];
  function setFormDataHeaders(headers, formHeaders, policy) {
    if (policy !== "content-only") {
      headers.set(formHeaders);
      return;
    }
    Object.entries(formHeaders || {}).forEach(([key, val]) => {
      if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) {
        headers.set(key, val);
      }
    });
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/resolveConfig.js
  var encodeUTF8 = (str) => encodeURIComponent(str).replace(
    /%([0-9A-F]{2})/gi,
    (_, hex) => String.fromCharCode(parseInt(hex, 16))
  );
  var readCookie = (name) => cookies_default.read(name);
  function resolveConfig(config, readXsrfCookie = readCookie) {
    const newConfig = mergeConfig({}, config);
    const own2 = (key) => utils_default.hasOwnProp(newConfig, key) ? newConfig[key] : void 0;
    const data = own2("data");
    let withXSRFToken = own2("withXSRFToken");
    const xsrfHeaderName = own2("xsrfHeaderName");
    const xsrfCookieName = own2("xsrfCookieName");
    let headers = own2("headers");
    const auth = own2("auth");
    const baseURL = own2("baseURL");
    const allowAbsoluteUrls = own2("allowAbsoluteUrls");
    const url = own2("url");
    newConfig.headers = headers = AxiosHeaders_default.from(headers);
    newConfig.url = buildURL(
      buildFullPath(baseURL, url, allowAbsoluteUrls, newConfig),
      own2("params"),
      own2("paramsSerializer")
    );
    if (auth) {
      const username = utils_default.getSafeProp(auth, "username") || "";
      const password = utils_default.getSafeProp(auth, "password") || "";
      const transitional2 = own2("transitional");
      const encodeUsername = transitional2 && utils_default.hasOwnProp(transitional2, "encodeBasicAuthUsername") && transitional2.encodeBasicAuthUsername === true;
      try {
        headers.set(
          "Authorization",
          // Preserve legacy username bytes unless the caller opts in to UTF-8.
          "Basic " + btoa(
            (encodeUsername ? encodeUTF8(username) : username) + ":" + (password ? encodeUTF8(password) : "")
          )
        );
      } catch (e) {
        throw AxiosError_default.from(e, AxiosError_default.ERR_BAD_OPTION_VALUE, config);
      }
    }
    if (utils_default.isFormData(data)) {
      const getHeaders = utils_default.getSafeProp(data, "getHeaders");
      if (platform_default.hasStandardBrowserEnv || platform_default.hasStandardBrowserWebWorkerEnv || utils_default.isReactNative(data)) {
        headers.setContentType(void 0);
      } else if (utils_default.isFunction(getHeaders)) {
        setFormDataHeaders(headers, getHeaders.call(data), own2("formDataHeaderPolicy"));
      }
    }
    if (platform_default.hasStandardBrowserEnv) {
      if (utils_default.isFunction(withXSRFToken)) {
        withXSRFToken = withXSRFToken(newConfig);
      }
      const shouldSendXSRF = withXSRFToken === true || withXSRFToken == null && isURLSameOrigin_default(newConfig.url);
      if (shouldSendXSRF) {
        const xsrfValue = xsrfHeaderName && xsrfCookieName && readXsrfCookie(xsrfCookieName);
        if (xsrfValue) {
          headers.set(xsrfHeaderName, xsrfValue);
        }
      }
    }
    return newConfig;
  }
  var resolveConfig_default = resolveConfig;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/adapters/xhr.js
  var isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
  var xhr_default = isXHRAdapterSupported && function(config) {
    return new Promise(function dispatchXhrRequest(resolve, reject) {
      let useAsyncXsrf;
      try {
        const store = platform_default.hasStandardBrowserEnv && typeof window !== "undefined" && window.cookieStore;
        useAsyncXsrf = store && utils_default.isFunction(store.get);
      } catch (e) {
      }
      let xsrfCookieName;
      const _config = resolveConfig_default(
        config,
        useAsyncXsrf ? (name) => {
          xsrfCookieName = name;
          return null;
        } : void 0
      );
      let requestData = _config.data;
      const requestHeaders = AxiosHeaders_default.from(_config.headers).normalize();
      let { responseType, onUploadProgress, onDownloadProgress } = _config;
      let onCanceled;
      let timeoutId;
      let uploadThrottled, downloadThrottled;
      let flushUpload, flushDownload, flushDownloadWithEvent;
      function done() {
        clearTimeout(timeoutId);
        try {
          flushUpload && flushUpload();
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        try {
          flushDownload && flushDownload();
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        if (request) {
          downloadThrottled && request.removeEventListener("progress", downloadThrottled);
          if (request.upload) {
            uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
            flushUpload && request.upload.removeEventListener("loadend", flushUpload);
          }
        }
        _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
        _config.signal && _config.signal.removeEventListener("abort", onCanceled);
      }
      let request = new XMLHttpRequest();
      request.open(_config.method.toUpperCase(), _config.url, true);
      request.timeout = _config.timeout;
      function onloadend(event) {
        if (!request) {
          return;
        }
        if (request.status === 0 && (parseProtocol(normalizeURLForProtocolCheck(_config.url)) || parseProtocol(platform_default.origin)) !== "file" && !(request.responseURL && request.responseURL.startsWith("file:"))) {
          reject(new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request));
          done();
          request = null;
          return;
        }
        try {
          if (event) {
            flushDownloadWithEvent && flushDownloadWithEvent(event);
          } else {
            flushDownload && flushDownload();
          }
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        if (!request) {
          return;
        }
        const responseHeaders = AxiosHeaders_default.from(
          "getAllResponseHeaders" in request && request.getAllResponseHeaders()
        );
        const responseData = !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response;
        const response = {
          data: responseData,
          status: request.status,
          statusText: request.statusText,
          headers: responseHeaders,
          config,
          request
        };
        settle(
          function _resolve(value) {
            resolve(value);
            done();
          },
          function _reject(err) {
            reject(err);
            done();
          },
          response
        );
        request = null;
      }
      if ("onloadend" in request) {
        request.onloadend = onloadend;
      } else {
        request.onreadystatechange = function handleLoad() {
          if (!request || request.readyState !== 4) {
            return;
          }
          if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith("file:"))) {
            return;
          }
          setTimeout(onloadend);
        };
      }
      request.onabort = function handleAbort() {
        if (!request) {
          return;
        }
        reject(new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request));
        done();
        request = null;
      };
      request.onerror = function handleError(event) {
        const msg = event && event.message ? event.message : "Network Error";
        const err = new AxiosError_default(msg, AxiosError_default.ERR_NETWORK, config, request);
        err.event = event || null;
        reject(err);
        done();
        request = null;
      };
      request.ontimeout = function handleTimeout() {
        if (!request) return;
        let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
        const transitional2 = _config.transitional || transitional_default;
        if (_config.timeoutErrorMessage) {
          timeoutErrorMessage = _config.timeoutErrorMessage;
        }
        reject(
          new AxiosError_default(
            timeoutErrorMessage,
            transitional2.clarifyTimeoutError ? AxiosError_default.ETIMEDOUT : AxiosError_default.ECONNABORTED,
            config,
            request
          )
        );
        done();
        request = null;
      };
      requestData === void 0 && requestHeaders.setContentType(null);
      if (!utils_default.isUndefined(_config.withCredentials)) {
        request.withCredentials = !!_config.withCredentials;
      }
      if (responseType && responseType !== "json") {
        request.responseType = _config.responseType;
      }
      if (onDownloadProgress) {
        [downloadThrottled, flushDownload, flushDownloadWithEvent] = progressEventReducer(
          onDownloadProgress,
          true
        );
        request.addEventListener("progress", downloadThrottled);
      }
      if (onUploadProgress && request.upload) {
        [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
        request.upload.addEventListener("progress", uploadThrottled);
        request.upload.addEventListener("loadend", flushUpload);
      }
      if (_config.cancelToken || _config.signal) {
        onCanceled = (cancel) => {
          if (!request) {
            return;
          }
          reject(!cancel || cancel.type ? new CanceledError_default(null, config, request) : cancel);
          const xhr = request;
          done();
          request = null;
          xhr.abort();
        };
        _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
        if (!request) return;
        if (_config.signal) {
          _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
        }
      }
      if (!request) return;
      const protocol = parseProtocol(_config.url);
      if (protocol && !platform_default.protocols.includes(protocol)) {
        reject(
          new AxiosError_default(
            "Unsupported protocol " + protocol + ":",
            AxiosError_default.ERR_BAD_REQUEST,
            config
          )
        );
        done();
        return;
      }
      const sendRequest = () => {
        if (!request) return;
        if ("setRequestHeader" in request) {
          utils_default.forEach(
            toByteStringHeaderObject(requestHeaders),
            function setRequestHeader(val, key) {
              request.setRequestHeader(key, val);
            }
          );
        }
        request.send(requestData || null);
      };
      if (xsrfCookieName) {
        const now = typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
        const deadline = request.timeout > 0 ? now() + Number(request.timeout) : void 0;
        const abortOnTimeout = () => {
          if (!request) return;
          const xhr = request;
          xhr.ontimeout();
          xhr.abort();
        };
        if (deadline !== void 0) {
          const scheduleTimeout = () => {
            const remaining = deadline - now();
            if (remaining > 0) {
              timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
            } else {
              abortOnTimeout();
            }
          };
          scheduleTimeout();
        }
        cookies_default.readAsync(xsrfCookieName).then((value) => {
          if (!request) return;
          if (deadline !== void 0 && now() >= deadline) {
            abortOnTimeout();
            return;
          }
          if (value) {
            const headerName = utils_default.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
            requestHeaders.set(headerName, value);
          }
          sendRequest();
        }).catch((error) => {
          if (!request) return;
          reject(AxiosError_default.from(error, null, config, request));
          done();
          request = null;
        });
      } else {
        sendRequest();
      }
    });
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/composeSignals.js
  var composeSignals = (signals, timeout2) => {
    signals = signals ? signals.filter(Boolean) : [];
    if (!timeout2 && !signals.length) {
      return;
    }
    const controller = new AbortController();
    let aborted = false;
    const onabort = function(reason) {
      if (!aborted) {
        aborted = true;
        unsubscribe();
        const err = reason instanceof Error ? reason : this.reason;
        controller.abort(
          err instanceof AxiosError_default ? err : new CanceledError_default(err instanceof Error ? err.message : err)
        );
      }
    };
    let timer = timeout2 && setTimeout(() => {
      timer = null;
      onabort(new AxiosError_default(`timeout of ${timeout2}ms exceeded`, AxiosError_default.ETIMEDOUT));
    }, timeout2);
    const unsubscribe = () => {
      if (!signals) {
        return;
      }
      timer && clearTimeout(timer);
      timer = null;
      signals.forEach((signal2) => {
        const unsubscribeSignal = utils_default.getSafeProp(signal2, "unsubscribe");
        utils_default.isFunction(unsubscribeSignal) ? unsubscribeSignal.call(signal2, onabort) : signal2.removeEventListener("abort", onabort);
      });
      signals = null;
    };
    signals.forEach((signal2) => {
      if (aborted) {
        return;
      }
      if (signal2.aborted) {
        onabort.call(signal2);
        return;
      }
      signal2.addEventListener("abort", onabort, { once: true });
    });
    const { signal } = controller;
    signal.unsubscribe = () => utils_default.asap(unsubscribe);
    return signal;
  };
  var composeSignals_default = composeSignals;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/trackStream.js
  var streamChunk = function* (chunk, chunkSize) {
    let len = chunk.byteLength;
    if (!chunkSize || len < chunkSize) {
      yield chunk;
      return;
    }
    let pos = 0;
    let end;
    while (pos < len) {
      end = pos + chunkSize;
      yield chunk.slice(pos, end);
      pos = end;
    }
  };
  var readBytes = async function* (iterable, chunkSize) {
    for await (const chunk of readStream(iterable)) {
      yield* streamChunk(chunk, chunkSize);
    }
  };
  var readStream = async function* (stream) {
    if (stream[Symbol.asyncIterator]) {
      yield* stream;
      return;
    }
    const reader = stream.getReader();
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        yield value;
      }
    } finally {
      await reader.cancel();
    }
  };
  var trackStream = (stream, chunkSize, onProgress, onFinish) => {
    const iterator2 = readBytes(stream, chunkSize);
    let bytes = 0;
    let done;
    let _onFinish = (e) => {
      if (!done) {
        done = true;
        onFinish && onFinish(e);
      }
    };
    return new ReadableStream(
      {
        async pull(controller) {
          try {
            const { done: done2, value } = await iterator2.next();
            if (done2) {
              _onFinish();
              controller.close();
              return;
            }
            let len = value.byteLength;
            if (onProgress) {
              let loadedBytes = bytes += len;
              onProgress(loadedBytes);
            }
            controller.enqueue(new Uint8Array(value));
          } catch (err) {
            iterator2.return().catch(() => {
            });
            _onFinish(err);
            throw err;
          }
        },
        cancel(reason) {
          _onFinish(reason);
          return iterator2.return();
        }
      },
      {
        highWaterMark: 2
      }
    );
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/formDataToBlob.js
  var CRLF = "\r\n";
  var normalizeLines = (value) => String(value).replace(/\r\n|\r|\n/g, CRLF);
  var escapeName = (value) => String(value).replace(
    /[\r\n"]/g,
    (char) => char === "\r" ? "%0D" : char === "\n" ? "%0A" : "%22"
  );
  var stringBytes = (value, normalize) => {
    let length = 0;
    for (let i = 0; i < value.length; i++) {
      const code = value.charCodeAt(i);
      if (normalize && (code === 13 || code === 10)) {
        if (code === 13 && value.charCodeAt(i + 1) === 10) i++;
        length += 2;
      } else if (code < 128) {
        length++;
      } else if (code < 2048) {
        length += 2;
      } else if (code >= 55296 && code <= 56319 && value.charCodeAt(i + 1) >= 56320 && value.charCodeAt(i + 1) <= 57343) {
        length += 4;
        i++;
      } else {
        length += 3;
      }
    }
    return length;
  };
  var FormDataError = class extends TypeError {
    constructor(message, reason) {
      super(message);
      this.name = "FormDataError";
      this.reason = reason;
    }
  };
  function formDataToBlob(form, Blob2, limit, limitError, boundary) {
    if (!utils_default.isFunction(Blob2)) {
      throw new FormDataError("Blob is not supported", "blob");
    }
    if (!utils_default.isString(boundary) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(boundary) || / $/.test(boundary)) {
      throw new FormDataError("Invalid multipart boundary", "boundary");
    }
    const footer = "--" + boundary + "--" + CRLF;
    let length = footer.length;
    const parts = [];
    const checkLength = (extra) => {
      if (length + extra > limit) throw limitError();
    };
    checkLength(0);
    for (const [name, value] of form) {
      const isString2 = utils_default.isString(value);
      const valueLength = isString2 ? stringBytes(value, true) : value.size;
      if (!Number.isFinite(valueLength) || valueLength < 0) {
        throw new FormDataError("Unsupported FormData part size", "part");
      }
      checkLength(
        valueLength + stringBytes(name, true) + (!isString2 && value.name ? stringBytes(value.name, false) : 0) + (!isString2 && value.type ? stringBytes(value.type, false) : 0)
      );
      let header = "--" + boundary + CRLF + 'Content-Disposition: form-data; name="' + escapeName(normalizeLines(name)) + '"';
      if (!isString2) {
        header += '; filename="' + escapeName(utils_default.isString(value.name) ? value.name : "blob") + '"' + CRLF + "Content-Type: " + String(value.type || "application/octet-stream").replace(/[\r\n]/g, "");
      }
      header += CRLF + CRLF;
      const partLength = stringBytes(header, false) + valueLength + CRLF.length;
      checkLength(partLength);
      length += partLength;
      parts.push({ header, value, isString: isString2 });
    }
    const blobParts = [];
    for (const part of parts) {
      blobParts.push(part.header, part.isString ? normalizeLines(part.value) : part.value, CRLF);
    }
    blobParts.push(footer);
    return new Blob2(blobParts, { type: "multipart/form-data; boundary=" + boundary });
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/createMultipartBody.js
  function createMultipartBody(form, Blob2, limit, limitError, boundary) {
    if (!utils_default.isFunction(Blob2)) {
      throw new AxiosError_default("Blob is not supported", AxiosError_default.ERR_NOT_SUPPORT);
    }
    if (boundary === void 0) {
      if (utils_default.isFunction(platform_default.generateString)) {
        boundary = "axios-" + platform_default.generateString(36, "0123456789abcdef");
      } else {
        const crypto3 = utils_default.global.crypto;
        if (!crypto3 || !utils_default.isFunction(crypto3.getRandomValues)) {
          throw new AxiosError_default("Random byte generation is not supported", AxiosError_default.ERR_NOT_SUPPORT);
        }
        const random = new Uint8Array(18);
        crypto3.getRandomValues(random);
        boundary = "axios-" + Array.from(random, (value) => ("0" + value.toString(16)).slice(-2)).join("");
      }
    }
    try {
      return formDataToBlob(form, Blob2, limit, limitError, boundary);
    } catch (error) {
      if (error instanceof FormDataError) {
        const code = error.reason === "boundary" ? AxiosError_default.ERR_BAD_OPTION_VALUE : AxiosError_default.ERR_BAD_REQUEST;
        throw new AxiosError_default(error.message, code);
      }
      throw error;
    }
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/estimateDataURLDecodedBytes.js
  var isHexDigit = (charCode) => charCode >= 48 && charCode <= 57 || charCode >= 65 && charCode <= 70 || charCode >= 97 && charCode <= 102;
  var isPercentEncodedByte = (str, i, len) => i + 2 < len && isHexDigit(str.charCodeAt(i + 1)) && isHexDigit(str.charCodeAt(i + 2));
  var hexValue = (charCode) => charCode <= 57 ? charCode - 48 : (charCode & 223) - 55;
  var isBase64Char = (charCode) => charCode >= 65 && charCode <= 90 || // A-Z
  charCode >= 97 && charCode <= 122 || // a-z
  charCode >= 48 && charCode <= 57 || // 0-9
  charCode === 43 || // +
  charCode === 47 || // /
  charCode === 45 || // - (base64url)
  charCode === 95;
  var isBase64Whitespace = (charCode) => charCode === 9 || charCode === 10 || charCode === 12 || charCode === 13 || charCode === 32;
  var base64Bytes = (significant) => {
    const groups = Math.floor(significant / 4);
    const remainder = significant % 4;
    return groups * 3 + (remainder === 2 ? 1 : remainder === 3 ? 2 : 0);
  };
  var estimateBase64BufferAllocation = (body) => {
    const len = body.length;
    let padding = 0;
    if (len > 0 && body.charCodeAt(len - 1) === 61) {
      padding++;
      if (len > 1 && body.charCodeAt(len - 2) === 61) {
        padding++;
      }
    }
    return Math.floor((len - padding) * 3 / 4);
  };
  var estimatePercentDecodedBase64Bytes = (body) => {
    const len = body.length;
    let significant = 0;
    let padding = 0;
    let invalid = false;
    for (let i = 0; i < len; i++) {
      let code = body.charCodeAt(i);
      if (code === 37 && isPercentEncodedByte(body, i, len)) {
        code = hexValue(body.charCodeAt(i + 1)) * 16 + hexValue(body.charCodeAt(i + 2));
        i += 2;
      }
      if (isBase64Whitespace(code)) {
        continue;
      }
      if (code === 61) {
        padding++;
        continue;
      }
      if (!isBase64Char(code) || padding > 0) {
        invalid = true;
        continue;
      }
      significant++;
    }
    if (invalid || padding > 2 || padding > 0 && (significant + padding) % 4 !== 0 || significant % 4 === 1) {
      return estimateBase64BufferAllocation(body);
    }
    return base64Bytes(significant);
  };
  var estimateDataURLBytes = (url, estimateBase64, base64Pattern) => {
    if (!url || typeof url !== "string") return 0;
    if (!/^data:/i.test(url)) return 0;
    const comma = url.indexOf(",");
    if (comma < 0) return 0;
    const meta = url.slice(5, comma);
    const body = url.slice(comma + 1);
    const isBase64 = base64Pattern.test(meta);
    if (isBase64) {
      return estimateBase64(body);
    }
    let bytes = 0;
    for (let i = 0, len = body.length; i < len; i++) {
      const c = body.charCodeAt(i);
      if (c === 37 && isPercentEncodedByte(body, i, len)) {
        bytes += 1;
        i += 2;
      } else if (c < 128) {
        bytes += 1;
      } else if (c < 2048) {
        bytes += 2;
      } else if (c >= 55296 && c <= 56319 && i + 1 < len) {
        const next = body.charCodeAt(i + 1);
        if (next >= 56320 && next <= 57343) {
          bytes += 4;
          i++;
        } else {
          bytes += 3;
        }
      } else {
        bytes += 3;
      }
    }
    return bytes;
  };
  function estimateDataURLDecodedBytes(url) {
    const fragmentIndex = typeof url === "string" ? url.indexOf("#") : -1;
    return estimateDataURLBytes(
      fragmentIndex === -1 ? url : url.slice(0, fragmentIndex),
      estimatePercentDecodedBase64Bytes,
      /; *base64[\t\n\f\r ]*$/i
    );
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/env/data.js
  var VERSION = "1.22.0";

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/adapters/fetch.js
  var DEFAULT_CHUNK_SIZE = 64 * 1024;
  var DEFAULT_REQUEST_OPTIONS = {
    cache: "default",
    redirect: "follow",
    referrer: "about:client",
    referrerPolicy: "",
    mode: "cors",
    integrity: "",
    keepalive: false,
    priority: "auto",
    window: null
  };
  var { isFunction: isFunction2 } = utils_default;
  var encodeUTF82 = (str) => encodeURIComponent(str).replace(
    /%([0-9A-F]{2})/gi,
    (_, hex) => String.fromCharCode(parseInt(hex, 16))
  );
  var decodeURIComponentSafe = (value) => {
    if (!utils_default.isString(value)) {
      return value;
    }
    try {
      return decodeURIComponent(value);
    } catch (error) {
      return value;
    }
  };
  var test = (fn2, ...args) => {
    try {
      return !!fn2(...args);
    } catch (e) {
      return false;
    }
  };
  var ignoreRejection = (result) => {
    try {
      if (result !== null && (typeof result === "object" || typeof result === "function")) {
        const then = result.then;
        if (isFunction2(then)) {
          then.call(result, void 0, utils_default.noop);
        }
      }
    } catch (e) {
    }
  };
  var cancelProbeBody = (body) => {
    if (body == null) {
      return;
    }
    try {
      const cancel = body.cancel;
      if (isFunction2(cancel)) {
        ignoreRejection(cancel.call(body));
      }
    } catch (e) {
    }
  };
  var maybeWithAuthCredentials = (url) => {
    const protocolIndex = url.indexOf("://");
    let urlToCheck = url;
    if (protocolIndex !== -1) {
      urlToCheck = urlToCheck.slice(protocolIndex + 3);
    }
    return urlToCheck.includes("@") || urlToCheck.includes(":");
  };
  var factory = (env) => {
    const globalObject = utils_default.global !== void 0 && utils_default.global !== null ? utils_default.global : globalThis;
    const { ReadableStream: ReadableStream2, TextEncoder } = globalObject;
    env = utils_default.merge.call(
      {
        skipUndefined: true
      },
      {
        Request: globalObject.Request,
        Response: globalObject.Response,
        Blob: globalObject.Blob
      },
      env
    );
    const envFetch = utils_default.hasOwnProp(env, "fetch") ? env.fetch : void 0;
    const { Request, Response, Blob: Blob2 } = env;
    const isFetchSupported = envFetch ? isFunction2(envFetch) : typeof fetch === "function";
    const isRequestSupported = isFunction2(Request);
    const isResponseSupported = isFunction2(Response);
    if (!isFetchSupported) {
      return false;
    }
    const isReadableStreamSupported = isFetchSupported && isFunction2(ReadableStream2);
    const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
    const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
      let duplexAccessed = false;
      const request = new Request(platform_default.origin, {
        body: new ReadableStream2(),
        method: "POST",
        get duplex() {
          duplexAccessed = true;
          return "half";
        }
      });
      const hasContentType = request.headers.has("Content-Type");
      if (request.body != null) {
        ignoreRejection(request.body.cancel());
      }
      return duplexAccessed && !hasContentType;
    });
    const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => {
      const probeBody = new Response("").body;
      try {
        return utils_default.isReadableStream(probeBody);
      } finally {
        cancelProbeBody(probeBody);
      }
    });
    const requestDefaults = Object.assign(/* @__PURE__ */ Object.create(null), DEFAULT_REQUEST_OPTIONS);
    if (isRequestSupported && !test(() => new Request(platform_default.origin, requestDefaults))) {
      delete requestDefaults.cache;
      if (!test(() => new Request(platform_default.origin, requestDefaults))) {
        requestDefaults.cache = DEFAULT_REQUEST_OPTIONS.cache;
      }
    }
    const resolvers = {
      stream: supportsResponseStream && ((res) => res.body)
    };
    isFetchSupported && (() => {
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
        !resolvers[type] && (resolvers[type] = (res, config) => {
          let method = res && res[type];
          if (method) {
            return method.call(res);
          }
          throw new AxiosError_default(
            `Response type '${type}' is not supported`,
            AxiosError_default.ERR_NOT_SUPPORT,
            config
          );
        });
      });
    })();
    const getBodyLength = async (body) => {
      if (body == null) {
        return 0;
      }
      if (utils_default.isBlob(body)) {
        return body.size;
      }
      if (utils_default.isArrayBufferView(body) || utils_default.isArrayBuffer(body)) {
        return body.byteLength;
      }
      if (utils_default.isURLSearchParams(body)) {
        body = body + "";
      }
      if (utils_default.isString(body)) {
        return (await encodeText(body)).byteLength;
      }
    };
    const resolveBodyLength = async (headers, body) => {
      const length = utils_default.toFiniteNumber(headers.getContentLength());
      return length == null ? getBodyLength(body) : length;
    };
    return async (config) => {
      let {
        url,
        method,
        data,
        signal,
        cancelToken,
        timeout: timeout2,
        onDownloadProgress,
        onUploadProgress,
        responseType,
        headers,
        withCredentials = "same-origin",
        fetchOptions,
        maxContentLength,
        maxBodyLength,
        maxRedirects
      } = resolveConfig_default(config);
      const hasMaxContentLength = utils_default.isNumber(maxContentLength) && maxContentLength > -1;
      const hasMaxBodyLength = utils_default.isNumber(maxBodyLength) && maxBodyLength > -1;
      const own2 = (key) => utils_default.hasOwnProp(config, key) ? config[key] : void 0;
      let _fetch = envFetch || fetch;
      responseType = responseType ? (responseType + "").toLowerCase() : "text";
      let composedSignal = composeSignals_default(
        [signal, cancelToken && cancelToken.toAbortSignal()],
        timeout2
      );
      let request = null;
      const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
        composedSignal.unsubscribe();
      });
      let requestContentLength;
      let pendingBodyError = null;
      let pendingResponseError = null;
      const maxBodyLengthError = () => new AxiosError_default(
        "Request body larger than maxBodyLength limit",
        AxiosError_default.ERR_BAD_REQUEST,
        config,
        request
      );
      try {
        let auth = void 0;
        const configAuth = own2("auth");
        if (configAuth) {
          const username = utils_default.getSafeProp(configAuth, "username") || "";
          const password = utils_default.getSafeProp(configAuth, "password") || "";
          auth = {
            username,
            password
          };
        }
        let parsedURL;
        if (maybeWithAuthCredentials(url)) {
          parsedURL = new URL(url, platform_default.origin);
          if (!auth && (parsedURL.username || parsedURL.password)) {
            const urlUsername = decodeURIComponentSafe(parsedURL.username);
            const urlPassword = decodeURIComponentSafe(parsedURL.password);
            auth = {
              username: urlUsername,
              password: urlPassword
            };
          }
          if (parsedURL.username || parsedURL.password) {
            parsedURL.username = "";
            parsedURL.password = "";
            url = parsedURL.href;
          }
        }
        if (auth) {
          headers.delete("authorization");
          headers.set(
            "Authorization",
            "Basic " + btoa(encodeUTF82((auth.username || "") + ":" + (auth.password || "")))
          );
        }
        if (hasMaxContentLength && parsedURL && parsedURL.protocol === "data:") {
          const estimated = estimateDataURLDecodedBytes(parsedURL.href);
          if (estimated > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        const formContentType = utils_default.isSpecCompliantForm(data) && AxiosHeaders_default.from(own2("headers")).getContentType();
        let formBoundary;
        if (utils_default.isString(formContentType) && /^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())) {
          const parameters = AxiosHeaders_default.parseParameters(formContentType);
          if (utils_default.hasOwnProp(parameters, "boundary")) formBoundary = parameters.boundary;
        }
        if (utils_default.isSpecCompliantForm(data) && method !== "get" && method !== "head" && (hasMaxBodyLength || onUploadProgress && supportsRequestStream || formBoundary !== void 0)) {
          data = createMultipartBody(
            data,
            Blob2,
            hasMaxBodyLength ? maxBodyLength : Infinity,
            maxBodyLengthError,
            formBoundary
          );
          headers.setContentType(formBoundary === void 0 ? data.type : formContentType);
          requestContentLength = data.size;
        }
        if (hasMaxBodyLength && method !== "get" && method !== "head") {
          const outboundLength = await getBodyLength(data);
          if (typeof outboundLength === "number" && isFinite(outboundLength)) {
            requestContentLength = outboundLength;
            if (outboundLength > maxBodyLength) {
              throw maxBodyLengthError();
            }
          }
        }
        const mustEnforceStreamBody = hasMaxBodyLength && (utils_default.isReadableStream(data) || utils_default.isStream(data));
        const trackRequestStream = (stream, onProgress, flush) => trackStream(
          stream,
          DEFAULT_CHUNK_SIZE,
          (loadedBytes) => {
            if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
              throw pendingBodyError = maxBodyLengthError();
            }
            onProgress && onProgress(loadedBytes);
          },
          flush
        );
        if (supportsRequestStream && method !== "get" && method !== "head" && (onUploadProgress || mustEnforceStreamBody)) {
          requestContentLength = requestContentLength == null ? await resolveBodyLength(headers, data) : requestContentLength;
          if (requestContentLength !== 0 || mustEnforceStreamBody) {
            let _request = new Request(url, {
              method: "POST",
              body: data,
              duplex: "half"
            });
            let contentTypeHeader;
            if (utils_default.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
              headers.setContentType(contentTypeHeader);
            }
            if (_request.body) {
              const [onProgress, flush] = onUploadProgress && progressEventDecorator(
                requestContentLength,
                progressEventReducer(asyncDecorator(onUploadProgress))
              ) || [];
              data = trackRequestStream(_request.body, onProgress, flush);
            }
          }
        } else if (mustEnforceStreamBody && !isRequestSupported && isReadableStreamSupported && method !== "get" && method !== "head") {
          data = trackRequestStream(data);
        } else if (mustEnforceStreamBody && isRequestSupported && !supportsRequestStream && method !== "get" && method !== "head") {
          throw new AxiosError_default(
            "Stream request bodies are not supported by the current fetch implementation",
            AxiosError_default.ERR_NOT_SUPPORT,
            config,
            request
          );
        }
        if (!utils_default.isString(withCredentials)) {
          withCredentials = withCredentials ? "include" : "omit";
        }
        const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
        if (utils_default.isFormData(data)) {
          const contentType = headers.getContentType();
          if (contentType && /^multipart\/form-data/i.test(contentType) && !/boundary=/i.test(contentType)) {
            headers.delete("content-type");
          }
        }
        headers.set("User-Agent", "axios/" + VERSION, false);
        const safeFetchOptions = fetchOptions == null ? fetchOptions : Object.assign(/* @__PURE__ */ Object.create(null), fetchOptions);
        if (safeFetchOptions) {
          delete safeFetchOptions.body;
          delete safeFetchOptions.headers;
          delete safeFetchOptions.method;
          delete safeFetchOptions.signal;
          delete safeFetchOptions.duplex;
          delete safeFetchOptions.credentials;
        }
        const resolvedOptions = Object.assign(/* @__PURE__ */ Object.create(null), safeFetchOptions, {
          signal: composedSignal,
          method: method.toUpperCase(),
          headers: toByteStringHeaderObject(headers.normalize()),
          body: data,
          duplex: "half",
          credentials: isCredentialsSupported ? withCredentials : void 0
        });
        if (isRequestSupported) {
          utils_default.forEach(requestDefaults, (value, key) => {
            if (resolvedOptions[key] === void 0) {
              resolvedOptions[key] = value;
            }
          });
          if (resolvedOptions.signal === void 0) {
            resolvedOptions.signal = null;
          }
          if (resolvedOptions.body === void 0) {
            resolvedOptions.body = null;
          }
        }
        if (maxRedirects === 0) {
          resolvedOptions.redirect = "manual";
          if (safeFetchOptions) {
            safeFetchOptions.redirect = "manual";
          }
        }
        request = isRequestSupported && new Request(url, resolvedOptions);
        let response = await (isRequestSupported ? _fetch(request, safeFetchOptions) : _fetch(url, resolvedOptions));
        const responseHeaders = AxiosHeaders_default.from(response.headers);
        if (hasMaxContentLength) {
          const declaredLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
          if (declaredLength != null && declaredLength > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
        if (supportsResponseStream && response.body && (onDownloadProgress || hasMaxContentLength || isStreamResponse && unsubscribe)) {
          const options = {};
          ["status", "statusText", "headers"].forEach((prop) => {
            options[prop] = response[prop];
          });
          const responseContentLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
          const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
            responseContentLength,
            progressEventReducer(asyncDecorator(onDownloadProgress), true)
          ) || [];
          let bytesRead = 0;
          const onChunkProgress = (loadedBytes) => {
            if (hasMaxContentLength) {
              bytesRead = loadedBytes;
              if (bytesRead > maxContentLength) {
                throw pendingResponseError = new AxiosError_default(
                  "maxContentLength size of " + maxContentLength + " exceeded",
                  AxiosError_default.ERR_BAD_RESPONSE,
                  config,
                  request
                );
              }
            }
            onProgress && onProgress(loadedBytes);
          };
          response = new Response(
            trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
              flush && flush();
              unsubscribe && unsubscribe();
            }),
            options
          );
        }
        responseType = responseType || "text";
        let responseData = await resolvers[utils_default.findKey(resolvers, responseType) || "text"](
          response,
          config
        );
        if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
          let materializedSize;
          if (responseData != null) {
            if (typeof responseData.byteLength === "number") {
              materializedSize = responseData.byteLength;
            } else if (typeof responseData.size === "number") {
              materializedSize = responseData.size;
            } else if (typeof responseData === "string") {
              materializedSize = typeof TextEncoder === "function" ? new TextEncoder().encode(responseData).byteLength : responseData.length;
            }
          }
          if (typeof materializedSize === "number" && materializedSize > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        !isStreamResponse && unsubscribe && unsubscribe();
        return await new Promise((resolve, reject) => {
          settle(resolve, reject, {
            data: responseData,
            headers: AxiosHeaders_default.from(response.headers),
            status: response.status,
            statusText: response.statusText,
            config,
            request
          });
        });
      } catch (err) {
        unsubscribe && unsubscribe();
        if (composedSignal && composedSignal.aborted && composedSignal.reason instanceof AxiosError_default) {
          const canceledError = composedSignal.reason;
          canceledError.config = config;
          request && (canceledError.request = request);
          if (err !== canceledError) {
            Object.defineProperty(canceledError, "cause", {
              __proto__: null,
              value: err,
              writable: true,
              enumerable: false,
              configurable: true
            });
          }
          throw canceledError;
        }
        if (pendingBodyError) {
          request && !pendingBodyError.request && (pendingBodyError.request = request);
          throw pendingBodyError;
        }
        if (pendingResponseError) {
          throw pendingResponseError;
        }
        if (err instanceof AxiosError_default) {
          request && !err.request && (err.request = request);
          throw err;
        }
        if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
          const networkError = new AxiosError_default(
            "Network Error",
            AxiosError_default.ERR_NETWORK,
            config,
            request,
            err && err.response
          );
          Object.defineProperty(networkError, "cause", {
            __proto__: null,
            value: err.cause || err,
            writable: true,
            enumerable: false,
            configurable: true
          });
          throw networkError;
        }
        throw AxiosError_default.from(err, err && err.code, config, request, err && err.response);
      }
    };
  };
  var seedCache = /* @__PURE__ */ new Map();
  var createdAdapters = /* @__PURE__ */ new WeakSet();
  var createAdapter = (env) => {
    const adapter2 = factory(env);
    adapter2 && createdAdapters.add(adapter2);
    return adapter2;
  };
  var isFetchAdapter = (adapter2) => createdAdapters.has(adapter2);
  var getFetch = (config) => {
    const env = /* @__PURE__ */ Object.create(null);
    const configuredEnv = config && utils_default.hasOwnProp(config, "env") && config.env;
    ["fetch", "Request", "Response", "Blob"].forEach((key) => {
      if (configuredEnv && utils_default.hasOwnProp(configuredEnv, key)) {
        env[key] = configuredEnv[key];
      }
    });
    const { fetch: fetch2, Request, Response, Blob: Blob2 } = env;
    const seeds = [Request, Response, fetch2, Blob2];
    let len = seeds.length, i = len, seed, target, map2 = seedCache;
    while (i--) {
      seed = seeds[i];
      target = map2.get(seed);
      target === void 0 && map2.set(seed, target = i ? /* @__PURE__ */ new Map() : createAdapter(env));
      map2 = target;
    }
    return target;
  };
  var adapter = getFetch();

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/adapters/adapters.js
  var knownAdapters = {
    http: null_default,
    xhr: xhr_default,
    fetch: {
      get: getFetch
    }
  };
  utils_default.forEach(knownAdapters, (fn2, value) => {
    if (fn2) {
      try {
        Object.defineProperty(fn2, "name", { __proto__: null, value });
      } catch (e) {
      }
      Object.defineProperty(fn2, "adapterName", { __proto__: null, value });
    }
  });
  var renderReason = (reason) => `- ${reason}`;
  var isResolvedHandle = (adapter2) => utils_default.isFunction(adapter2) || adapter2 === null || adapter2 === false;
  function getAdapter(adapters, config) {
    adapters = utils_default.isArray(adapters) ? adapters : [adapters];
    const { length } = adapters;
    let nameOrAdapter;
    let adapter2;
    const rejectedReasons = {};
    for (let i = 0; i < length; i++) {
      nameOrAdapter = adapters[i];
      let id;
      adapter2 = nameOrAdapter;
      if (!isResolvedHandle(nameOrAdapter)) {
        adapter2 = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
        if (adapter2 === void 0) {
          throw new AxiosError_default(`Unknown adapter '${id}'`);
        }
      }
      if (adapter2 && (utils_default.isFunction(adapter2) || (adapter2 = adapter2.get(config)))) {
        break;
      }
      rejectedReasons[id || "#" + i] = adapter2;
    }
    if (!adapter2) {
      const reasons = Object.entries(rejectedReasons).map(
        ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
      );
      let s = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
      throw new AxiosError_default(
        `There is no suitable adapter to dispatch the request ` + s,
        AxiosError_default.ERR_NOT_SUPPORT
      );
    }
    return adapter2;
  }
  function isBuiltinAdapter(adapter2) {
    return !!adapter2 && (adapter2 === knownAdapters.xhr || adapter2 === knownAdapters.http || isFetchAdapter(adapter2));
  }
  var adapters_default = {
    /**
     * Resolve an adapter from a list of adapter names or functions.
     * @type {Function}
     */
    getAdapter,
    /**
     * Check whether a resolved adapter is a built-in one.
     * @type {Function}
     */
    isBuiltinAdapter,
    /**
     * Exposes all known adapters
     * @type {Object<string, Function|Object>}
     */
    adapters: knownAdapters
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/assertValidRequestUrl.js
  function assertValidRequestUrl(config, resolveAdapter) {
    const url = utils_default.getSafeProp(config, "url");
    if (url !== null && url !== void 0) {
      return;
    }
    if (utils_default.getSafeProp(config, "baseURL")) {
      return;
    }
    const adapter2 = resolveAdapter();
    const httpAdapter = adapters_default.adapters.http;
    if (httpAdapter && adapter2 === httpAdapter && utils_default.getSafeProp(config, "socketPath")) {
      return;
    }
    if (!adapters_default.isBuiltinAdapter(adapter2)) {
      return;
    }
    throw new AxiosError_default(
      `Invalid URL: url cannot be ${url === null ? "null" : "undefined"} when baseURL is not set`,
      AxiosError_default.ERR_INVALID_URL,
      config
    );
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/dispatchRequest.js
  function throwIfCancellationRequested(config) {
    if (config.cancelToken) {
      config.cancelToken.throwIfRequested();
    }
    if (config.signal && config.signal.aborted) {
      throw new CanceledError_default(null, config);
    }
  }
  function resolveClock() {
    return typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
  }
  function elapsedSince(now, start) {
    return Math.max(0, Math.round(now() - start));
  }
  function dispatchRequest(_config) {
    const config = utils_default.toSafeFlatObject(_config);
    throwIfCancellationRequested(config);
    config.headers = AxiosHeaders_default.from(utils_default.getSafeProp(config, "headers"));
    config.data = transformData.call(config, config.transformRequest);
    if (["post", "put", "patch"].indexOf(config.method) !== -1) {
      config.headers.setContentType("application/x-www-form-urlencoded", false);
    }
    const adapter2 = adapters_default.getAdapter(config.adapter || defaults_default.adapter, config);
    assertValidRequestUrl(config, () => adapter2);
    const now = resolveClock();
    const start = now();
    return adapter2(config).then(
      function onAdapterResolution(response) {
        throwIfCancellationRequested(config);
        response.duration = elapsedSince(now, start);
        config.response = response;
        try {
          response.data = transformData.call(config, config.transformResponse, response);
        } finally {
          delete config.response;
        }
        response.headers = AxiosHeaders_default.from(response.headers);
        return response;
      },
      function onAdapterRejection(reason) {
        if (!isCancel(reason)) {
          throwIfCancellationRequested(config);
          if (reason && reason.response) {
            reason.response.duration = elapsedSince(now, start);
            config.response = reason.response;
            try {
              reason.response.data = transformData.call(
                config,
                config.transformResponse,
                reason.response
              );
            } finally {
              delete config.response;
            }
            reason.response.headers = AxiosHeaders_default.from(reason.response.headers);
          }
        }
        return Promise.reject(reason);
      }
    );
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/validator.js
  var validators = {};
  ["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i) => {
    validators[type] = function validator(thing) {
      return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
    };
  });
  var deprecatedWarnings = {};
  validators.transitional = function transitional(validator, version, message) {
    function formatMessage(opt, desc) {
      return "[Axios v" + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
    }
    return (value, opt, opts) => {
      if (validator === false) {
        throw new AxiosError_default(
          formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
          AxiosError_default.ERR_DEPRECATED
        );
      }
      if (version && !deprecatedWarnings[opt]) {
        deprecatedWarnings[opt] = true;
        console.warn(
          formatMessage(
            opt,
            " has been deprecated since v" + version + " and will be removed in the near future"
          )
        );
      }
      return validator ? validator(value, opt, opts) : true;
    };
  };
  validators.spelling = function spelling(correctSpelling) {
    return (value, opt) => {
      console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
      return true;
    };
  };
  function assertOptions(options, schema, allowUnknown) {
    if (typeof options !== "object" || options === null) {
      throw new AxiosError_default("options must be an object", AxiosError_default.ERR_BAD_OPTION_VALUE);
    }
    const keys2 = Object.keys(options);
    let i = keys2.length;
    while (i-- > 0) {
      const opt = keys2[i];
      const validator = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
      if (validator) {
        const value = options[opt];
        const result = value === void 0 || validator(value, opt, options);
        if (result !== true) {
          throw new AxiosError_default(
            "option " + opt + " must be " + result,
            AxiosError_default.ERR_BAD_OPTION_VALUE
          );
        }
        continue;
      }
      if (allowUnknown !== true) {
        throw new AxiosError_default("Unknown option " + opt, AxiosError_default.ERR_BAD_OPTION);
      }
    }
  }
  var validator_default = {
    assertOptions,
    validators
  };

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/core/Axios.js
  var validators2 = validator_default.validators;
  var isHeadersBucket = (value) => {
    if (value == null || utils_default.isPlainObject(value) || value instanceof AxiosHeaders_default) {
      return true;
    }
    try {
      return utils_default.isObject(value) && utils_default.getSafeProp(value, Symbol.toStringTag) === "AxiosHeaders" && [
        "toJSON",
        "set",
        "get",
        "has",
        "delete",
        "clear",
        "normalize",
        "concat",
        "toString",
        Symbol.iterator
      ].every((method) => utils_default.isFunction(utils_default.getSafeProp(value, method)));
    } catch (e) {
      return false;
    }
  };
  var Axios = class {
    constructor(instanceConfig) {
      this.defaults = instanceConfig || {};
      this.interceptors = {
        request: new InterceptorManager_default(),
        response: new InterceptorManager_default()
      };
    }
    /**
     * Dispatch a request
     *
     * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
     * @param {?Object} config
     *
     * @returns {Promise} The Promise to be fulfilled
     */
    async request(configOrUrl, config) {
      try {
        return await this._request(configOrUrl, config);
      } catch (err) {
        if (err instanceof Error) {
          try {
            let dummy = {};
            Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
            const dummyStack = dummy.stack;
            let stack = "";
            if (typeof dummyStack === "string") {
              const firstNewlineIndex = dummyStack.indexOf("\n");
              stack = firstNewlineIndex === -1 ? "" : dummyStack.slice(firstNewlineIndex + 1);
            }
            if (!err.stack) {
              err.stack = stack;
            } else if (stack) {
              const firstNewlineIndex = stack.indexOf("\n");
              const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
              const duplicateCheckSuffix = secondNewlineIndex === -1 ? stack : stack.slice(secondNewlineIndex + 1);
              const currentStack = String(err.stack);
              const causeIndex = getCauseStackIndex(err, currentStack);
              const stackHead = causeIndex === -1 ? currentStack : currentStack.slice(0, causeIndex);
              const causeSection = causeIndex === -1 ? "" : currentStack.slice(causeIndex);
              if (!stackHead.endsWith(duplicateCheckSuffix)) {
                err.stack = stackHead + "\n" + stack + causeSection;
              }
            }
          } catch (e) {
          }
        }
        throw err;
      }
    }
    _request(configOrUrl, config) {
      if (typeof configOrUrl === "string") {
        config = config || {};
        config.url = configOrUrl;
      } else {
        config = configOrUrl || {};
      }
      config = mergeConfig(this.defaults, config);
      const { transitional: transitional2, paramsSerializer, headers } = config;
      if (transitional2 !== void 0) {
        validator_default.assertOptions(
          transitional2,
          {
            silentJSONParsing: validators2.transitional(validators2.boolean),
            forcedJSONParsing: validators2.transitional(validators2.boolean),
            clarifyTimeoutError: validators2.transitional(validators2.boolean),
            legacyInterceptorReqResOrdering: validators2.transitional(validators2.boolean),
            advertiseZstdAcceptEncoding: validators2.transitional(validators2.boolean),
            validateStatusUndefinedResolves: validators2.transitional(validators2.boolean),
            encodeBasicAuthUsername: validators2.transitional(validators2.boolean)
          },
          false
        );
      }
      if (paramsSerializer != null) {
        if (utils_default.isFunction(paramsSerializer)) {
          config.paramsSerializer = {
            serialize: paramsSerializer
          };
        } else {
          validator_default.assertOptions(
            paramsSerializer,
            {
              encode: validators2.function,
              serialize: validators2.function
            },
            true
          );
        }
      }
      if (config.allowAbsoluteUrls !== void 0) {
      } else if (utils_default.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0) {
        config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
      } else {
        config.allowAbsoluteUrls = true;
      }
      validator_default.assertOptions(
        config,
        {
          baseUrl: validators2.spelling("baseURL"),
          withXsrfToken: validators2.spelling("withXSRFToken")
        },
        true
      );
      config.method = (utils_default.getSafeProp(config, "method") || utils_default.getSafeProp(this.defaults, "method") || "get").toLowerCase();
      const commonHeaders = utils_default.getSafeProp(headers, "common");
      const methodHeaders = utils_default.getSafeProp(headers, config.method);
      const contextHeaders = headers && utils_default.merge(
        isHeadersBucket(commonHeaders) ? commonHeaders : void 0,
        isHeadersBucket(methodHeaders) ? methodHeaders : void 0
      );
      headers && utils_default.forEach(methodList_default.concat("common"), (method) => {
        if (isHeadersBucket(utils_default.getSafeProp(headers, method))) {
          delete headers[method];
        }
      });
      config.headers = AxiosHeaders_default.concat(contextHeaders, headers);
      const requestInterceptorChain = [];
      let synchronousRequestInterceptors = true;
      this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
        if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
          return;
        }
        synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
        const transitional3 = config.transitional || transitional_default;
        const legacyInterceptorReqResOrdering = transitional3 && transitional3.legacyInterceptorReqResOrdering;
        if (legacyInterceptorReqResOrdering) {
          requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
        } else {
          requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
        }
      });
      const responseInterceptorChain = [];
      this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
        responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
      });
      let promise;
      let i = 0;
      let len;
      if (!synchronousRequestInterceptors) {
        const chain = [dispatchRequest.bind(this), void 0];
        chain.unshift(...requestInterceptorChain);
        chain.push(...responseInterceptorChain);
        len = chain.length;
        promise = Promise.resolve(config);
        while (i < len) {
          promise = promise.then(chain[i++], chain[i++]);
        }
        return promise;
      }
      len = requestInterceptorChain.length;
      let newConfig = config;
      while (i < len) {
        const onFulfilled = requestInterceptorChain[i++];
        const onRejected = requestInterceptorChain[i++];
        try {
          newConfig = onFulfilled ? onFulfilled(newConfig) : newConfig;
        } catch (error) {
          if (!onRejected) {
            promise = Promise.reject(error);
            break;
          }
          try {
            const rejectedResult = onRejected.call(this, error);
            if (utils_default.isThenable(rejectedResult)) {
              promise = Promise.resolve(rejectedResult).then(
                () => dispatchRequest.call(this, newConfig)
              );
            }
          } catch (rejectedError) {
            promise = Promise.reject(rejectedError);
          }
          break;
        }
      }
      if (!promise) {
        try {
          promise = dispatchRequest.call(this, newConfig);
        } catch (error) {
          promise = Promise.reject(error);
        }
      }
      i = 0;
      len = responseInterceptorChain.length;
      while (i < len) {
        promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
      }
      return promise;
    }
    getUri(config) {
      config = mergeConfig(this.defaults, config);
      assertValidRequestUrl(
        config,
        () => adapters_default.getAdapter(config.adapter || defaults_default.adapter, config)
      );
      const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls, config);
      return buildURL(fullPath, config.params, config.paramsSerializer);
    }
  };
  utils_default.forEach(["delete", "get", "head", "options"], function forEachMethodNoData(method) {
    Axios.prototype[method] = async function(url, config) {
      return this.request(
        mergeConfig(config || {}, {
          method,
          url,
          data: config && utils_default.hasOwnProp(config, "data") ? config.data : void 0
        })
      );
    };
  });
  utils_default.forEach(["post", "put", "patch", "query"], function forEachMethodWithData(method) {
    function generateHTTPMethod(isForm) {
      return async function httpMethod(url, data, config) {
        return this.request(
          mergeConfig(config || {}, {
            method,
            headers: isForm ? {
              "Content-Type": "multipart/form-data"
            } : {},
            url,
            data
          })
        );
      };
    }
    Axios.prototype[method] = generateHTTPMethod();
    if (method !== "query") {
      Axios.prototype[method + "Form"] = generateHTTPMethod(true);
    }
  });
  var Axios_default = Axios;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/cancel/CancelToken.js
  var CancelToken = class _CancelToken {
    constructor(executor) {
      if (typeof executor !== "function") {
        throw new TypeError("executor must be a function.");
      }
      let resolvePromise;
      this.promise = new Promise(function promiseExecutor(resolve) {
        resolvePromise = resolve;
      });
      const token = this;
      this.promise.then((cancel) => {
        if (!token._listeners) return;
        let i = token._listeners.length;
        while (i-- > 0) {
          token._listeners[i](cancel);
        }
        token._listeners = null;
      });
      this.promise.then = (onfulfilled) => {
        let _resolve;
        const promise = new Promise((resolve) => {
          token.subscribe(resolve);
          _resolve = resolve;
        }).then(onfulfilled);
        promise.cancel = function reject() {
          token.unsubscribe(_resolve);
        };
        return promise;
      };
      executor(function cancel(message, config, request) {
        if (token.reason) {
          return;
        }
        token.reason = new CanceledError_default(message, config, request);
        resolvePromise(token.reason);
      });
    }
    /**
     * Throws a `CanceledError` if cancellation has been requested.
     */
    throwIfRequested() {
      if (this.reason) {
        throw this.reason;
      }
    }
    /**
     * Subscribe to the cancel signal
     */
    subscribe(listener) {
      if (this.reason) {
        listener(this.reason);
        return;
      }
      if (this._listeners) {
        this._listeners.push(listener);
      } else {
        this._listeners = [listener];
      }
    }
    /**
     * Unsubscribe from the cancel signal
     */
    unsubscribe(listener) {
      if (!this._listeners) {
        return;
      }
      const index = this._listeners.indexOf(listener);
      if (index !== -1) {
        this._listeners.splice(index, 1);
      }
    }
    toAbortSignal() {
      const controller = new AbortController();
      const abort = (err) => {
        controller.abort(err);
      };
      this.subscribe(abort);
      controller.signal.unsubscribe = () => this.unsubscribe(abort);
      return controller.signal;
    }
    /**
     * Returns an object that contains a new `CancelToken` and a function that, when called,
     * cancels the `CancelToken`.
     */
    static source() {
      let cancel;
      const token = new _CancelToken(function executor(c) {
        cancel = c;
      });
      return {
        token,
        cancel
      };
    }
  };
  var CancelToken_default = CancelToken;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/spread.js
  function spread(callback) {
    return function wrap(arr) {
      return callback.apply(null, arr);
    };
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/isAxiosError.js
  function isAxiosError(payload) {
    return utils_default.isObject(payload) && payload.isAxiosError === true;
  }

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/helpers/HttpStatusCode.js
  var HttpStatusCode = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    /**
     * @deprecated Use `ContentTooLarge` instead.
     */
    PayloadTooLarge: 413,
    ContentTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    /**
     * @deprecated Use `UnprocessableContent` instead.
     */
    UnprocessableEntity: 422,
    UnprocessableContent: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerReturnsAnUnknownError: 520,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
  };
  Object.entries(HttpStatusCode).forEach(([key, value]) => {
    if (HttpStatusCode[value] === void 0) {
      HttpStatusCode[value] = key;
    }
  });
  var HttpStatusCode_default = HttpStatusCode;

  // ../../node_modules/@barchart/common-js/node_modules/axios/lib/axios.js
  function createInstance(defaultConfig) {
    const context = new Axios_default(defaultConfig);
    const instance = bind(Axios_default.prototype.request, context);
    utils_default.extend(instance, Axios_default.prototype, context, { allOwnKeys: true });
    utils_default.extend(instance, context, null, { allOwnKeys: true });
    instance.create = function create2(instanceConfig) {
      return createInstance(mergeConfig(defaultConfig, instanceConfig));
    };
    return instance;
  }
  var axios = createInstance(defaults_default);
  axios.Axios = Axios_default;
  axios.CanceledError = CanceledError_default;
  axios.CancelToken = CancelToken_default;
  axios.isCancel = isCancel;
  axios.VERSION = VERSION;
  axios.toFormData = toFormData_default;
  axios.AxiosError = AxiosError_default;
  axios.Cancel = axios.CanceledError;
  axios.all = function all2(promises) {
    return Promise.all(promises);
  };
  axios.spread = spread;
  axios.isAxiosError = isAxiosError;
  axios.mergeConfig = mergeConfig;
  axios.AxiosHeaders = AxiosHeaders_default;
  axios.formToJSON = (thing) => formDataToJSON_default(utils_default.isHTMLForm(thing) ? new FormData(thing) : thing);
  axios.getAdapter = adapters_default.getAdapter;
  axios.HttpStatusCode = HttpStatusCode_default;
  axios.default = axios;
  var axios_default = axios;

  // ../../node_modules/@barchart/common-js/node_modules/axios/index.js
  var {
    Axios: Axios2,
    AxiosError: AxiosError2,
    CanceledError: CanceledError2,
    isCancel: isCancel2,
    CancelToken: CancelToken2,
    VERSION: VERSION2,
    all: all3,
    Cancel,
    isAxiosError: isAxiosError2,
    spread: spread2,
    toFormData: toFormData2,
    AxiosHeaders: AxiosHeaders2,
    HttpStatusCode: HttpStatusCode2,
    formToJSON,
    getAdapter: getAdapter2,
    mergeConfig: mergeConfig2,
    create
  } = axios_default;

  // ../../node_modules/@barchart/common-js/api/http/Gateway.js
  var Gateway = class {
    constructor() {
    }
    /**
     * Invokes a web service endpoint, given the payload supplied.
     *
     * @public
     * @static
     * @async
     * @param {Endpoint} endpoint
     * @param {*=} payload
     * @returns {Promise<object>}
     */
    static async invoke(endpoint, payload) {
      argumentIsRequired(endpoint, "endpoint", Endpoint, "Endpoint");
      const pathParameters = endpoint.path.parameters;
      const headerParameters = endpoint.headers.parameters;
      const queryParameters = endpoint.query.parameters;
      const bodyParameters = endpoint.body.parameters;
      const extractParameter = async (parameter) => {
        try {
          const value = await parameter.extractor(payload);
          return value;
        } catch {
          return null;
        }
      };
      const groups = await Promise.all([
        map(pathParameters, extractParameter),
        map(headerParameters, extractParameter),
        map(queryParameters, extractParameter),
        map(bodyParameters, extractParameter)
      ]);
      const pathValues = groups[0];
      const headerValues = groups[1];
      const queryValues = groups[2];
      const bodyValues = groups[3];
      const parameters = flatten([pathParameters, headerParameters, queryParameters, bodyParameters]);
      const values = flatten([pathValues, headerValues, queryValues, bodyValues]);
      const failure = values.reduce((accumulator, value, index) => {
        let updatedFailure = accumulator;
        const parameter = parameters[index];
        if (value === null && !parameter.optional) {
          if (accumulator === null) {
            updatedFailure = FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_CONSTRUCTION_FAILURE, null, true);
          }
          updatedFailure.addItem(FailureType.REQUEST_PARAMETER_MISSING, { name: parameter.description });
        }
        return updatedFailure;
      }, null);
      if (failure !== null) {
        throw failure.format();
      }
      const options = {};
      const url = [];
      url.push(endpoint.protocol.prefix);
      url.push(endpoint.host);
      if (endpoint.port !== endpoint.protocol.defaultPort) {
        url.push(":");
        url.push(endpoint.port);
      }
      url.push("/");
      const paths = await pipeline(pathValues.map((value) => (previous) => {
        let encodedValue;
        if (nil(value) || undef(value)) {
          encodedValue = value;
        } else {
          encodedValue = value.toString().replace(/\//g, "%2F");
        }
        previous.push(encodedValue);
        return previous;
      }), []);
      url.push(paths.join("/"));
      options.method = verbs.get(endpoint.verb);
      options.url = url.join("");
      if (headerParameters.length !== 0) {
        const headers = await pipeline(headerValues.map((value, i) => (accumulator) => {
          const parameter = headerParameters[i];
          accumulator[parameter.key] = value;
          return accumulator;
        }), {});
        options.headers = headers;
      }
      if (queryParameters.length !== 0) {
        const query = await pipeline(queryValues.map((value, i) => (accumulator) => {
          const parameter = queryParameters[i];
          accumulator[parameter.key] = value;
          return accumulator;
        }), {});
        options.params = query;
      }
      if (bodyParameters.length !== 0) {
        const body = await pipeline(bodyValues.map((value, i) => (accumulator) => {
          const parameter = bodyParameters[i];
          write(accumulator, parameter.key, value);
          return accumulator;
        }), {});
        options.data = body.body;
      }
      if (endpoint.credentials) {
        const credentials = await Promise.all([
          endpoint.credentials.usernameExtractor(payload),
          endpoint.credentials.passwordExtractor(payload)
        ]);
        options.auth = {
          username: credentials[0],
          password: credentials[1]
        };
      }
      const request = endpoint.requestInterceptor ? await endpoint.requestInterceptor.process(options, endpoint) : options;
      try {
        const response = await axios_default.request(request);
        if (endpoint.responseInterceptor) {
          return await endpoint.responseInterceptor.process(response, endpoint);
        }
        return response;
      } catch (error) {
        if (endpoint.errorInterceptor) {
          return await endpoint.errorInterceptor.process(error, endpoint);
        }
        throw error;
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Gateway]";
    }
  };
  var verbs = /* @__PURE__ */ new Map();
  verbs.set(VerbType.GET, "get");
  verbs.set(VerbType.DELETE, "delete");
  verbs.set(VerbType.POST, "post");
  verbs.set(VerbType.PUT, "put");
  verbs.set(VerbType.PATCH, "patch");

  // lib/providers/InstrumentProvider.js
  var DEFAULT_MAXIMUM_WAIT_BEFORE_TIMEOUT_IN_MILLISECONDS = 3 * 1e3;
  var regex = {};
  regex.crypto = {};
  regex.crypto.token = /^(.*) - (USD)$/i;
  var InstrumentProvider = class {
    #waitInMilliseconds;
    constructor(waitInMilliseconds) {
      argumentIsOptional(waitInMilliseconds, "waitInMillis", Number);
      this.#waitInMilliseconds = waitInMilliseconds || DEFAULT_MAXIMUM_WAIT_BEFORE_TIMEOUT_IN_MILLISECONDS;
    }
    /**
     * Returns a promise for instrument metadata (i.e. "profile" data). If no instrument
     * can be found with a matching symbol, the promise is rejected.
     *
     * @public
     * @async
     * @param {String} symbol
     * @returns {Promise<Object>}
     */
    async getInstrument(symbol) {
      argumentIsRequired(symbol, "symbol", String);
      const lookup = timeout(Gateway.invoke(instrumentLookupEndpoint, { symbol }), this.#waitInMilliseconds, "instrument lookup");
      let result;
      try {
        result = await lookup;
      } catch (e) {
        const reason = e === "timeout" ? "timed out" : "an unspecified error";
        throw `Instrument lookup for [ ${symbol} ] failed due to ${reason}`;
      }
      if (result.instrument === null) {
        throw `Instrument lookup for [ ${symbol} ] failed, the instrument does not exist`;
      }
      normalizeInstrument(result.instrument);
      return result;
    }
    /**
     * Returns a promise for metadata for multiple instruments.
     *
     * @public
     * @async
     * @param {String[]} symbols
     * @returns {Promise<Object>}
     */
    async getInstruments(symbols) {
      argumentIsArray(symbols, "symbols", String);
      argumentIsValid(symbols.length, "symbols.length", (x) => x > 0, "is greater than zero");
      const symbolList = symbols.join(",");
      const lookup = timeout(Gateway.invoke(instrumentsLookupEndpoint, { symbols: symbolList }), this.#waitInMilliseconds, "instrument lookup");
      let result;
      try {
        result = await lookup;
      } catch (e) {
        const reason = e === "timeout" ? "timed out" : "an unspecified error";
        throw `Instrument lookup for [ ${symbolList} ] failed due to ${reason}`;
      }
      if (result.instruments === null) {
        throw `Instrument lookup for [ ${symbolList} ] failed, no instruments were returned`;
      }
      if (array(result.instruments)) {
        result.instruments.forEach(normalizeInstrument);
      }
      return result;
    }
    toString() {
      return "[InstrumentProvider]";
    }
  };
  var instrumentLookupEndpoint = EndpointBuilder.for("query-instrument", "query instrument").withVerb(VerbType.GET).withProtocol(ProtocolType.HTTPS).withHost("instruments-prod.aws.barchart.com").withPort(443).withPathBuilder((pb) => {
    pb.withLiteralParameter("instruments", "instruments").withVariableParameter("symbol", "symbol", "symbol");
  }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
  var instrumentsLookupEndpoint = EndpointBuilder.for("query-instruments", "query instruments").withVerb(VerbType.GET).withProtocol(ProtocolType.HTTPS).withHost("instruments-prod.aws.barchart.com").withPort(443).withPathBuilder((pb) => {
    pb.withLiteralParameter("instruments", "instruments");
  }).withQueryBuilder((qb) => {
    qb.withVariableParameter("symbols", "symbols", "symbols");
  }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
  function normalizeInstrument(instrument2) {
    if (instrument2 && instrument2.symbolType === 18) {
      const match = instrument2.name.match(regex.crypto.token) || null;
      if (match !== null) {
        instrument2.name = match[1];
        instrument2.currency = "USD";
        instrument2.symbolType = 999;
      }
    }
  }

  // ../../node_modules/@barchart/common-js/collections/specialized/TimeMap.js
  var TimeMap = class {
    #duration;
    #map;
    /**
     * @param {number} duration - The time to live, in milliseconds.
     */
    constructor(duration) {
      argumentIsValid(duration, "duration", (x) => positive(x), "is positive");
      this.#duration = duration;
      this.#map = {};
    }
    /**
     * Returns true, if the map contains the item; otherwise false.
     *
     * @public
     * @param {string} key
     * @returns {boolean}
     */
    has(key) {
      argumentIsRequired(key, "key", String);
      let exists = Object.prototype.hasOwnProperty.call(this.#map, key);
      if (exists) {
        const item = this.#map[key];
        if (!item.valid) {
          this.remove(key);
          exists = false;
        }
      }
      return exists;
    }
    /**
     * Puts an item into the map.
     *
     * @public
     * @param {string} key
     * @param {*} value
     */
    put(key, value) {
      argumentIsRequired(key, "key", String);
      this.#map[key] = new Item(key, value, (/* @__PURE__ */ new Date()).getTime() + this.#duration);
    }
    /**
     * Puts an item into the map.
     *
     * @public
     * @param {string} key
     * @param {*} value
     */
    set(key, value) {
      this.put(key, value);
    }
    /**
     * Gets an item from the map, returning a null value if the no item
     * for the given key exists.
     *
     * @public
     * @param {string} key
     * @returns {*|null}
     */
    get(key) {
      argumentIsRequired(key, "key", String);
      let returnRef = null;
      if (this.has(key)) {
        returnRef = this.#map[key].value;
      }
      return returnRef;
    }
    /**
     * Removes an item from the map.
     *
     * @public
     * @param {string} key
     */
    remove(key) {
      argumentIsRequired(key, "key", String);
      delete this.#map[key];
    }
    /**
     * Removes an item from the map.
     *
     * @public
     * @param {string} key
     */
    delete(key) {
      this.remove(key);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[TimeMap]";
    }
  };
  var Item = class {
    #key;
    #value;
    #expiration;
    constructor(key, value, expiration) {
      this.#key = key;
      this.#value = value;
      this.#expiration = expiration;
    }
    get key() {
      return this.#key;
    }
    get value() {
      return this.#value;
    }
    get valid() {
      return this.#expiration > (/* @__PURE__ */ new Date()).getTime();
    }
  };

  // lib/providers/InstrumentProviderCache.js
  var MAXIMUM_CACHE_AGE_IN_MILLISECONDS = 15 * 60 * 1e3;
  var InstrumentProviderCache = class {
    #provider;
    #cache;
    constructor(provider, cacheDuration) {
      argumentIsRequired(provider, "provider", InstrumentProvider, "InstrumentProvider");
      this.#provider = provider;
      this.#cache = new TimeMap(cacheDuration || MAXIMUM_CACHE_AGE_IN_MILLISECONDS);
    }
    /**
     * Returns a promise for instrument metadata from an internal cache. If the instrument
     * does not exist in the cache, or the data has expired, then a new request for the
     * instrument is made using the {@link InstrumentProvider}.
     *
     * @public
     * @async
     * @param {String} symbol
     * @returns {Promise<Object>}
     */
    async getInstrument(symbol) {
      argumentIsRequired(symbol, "symbol", String);
      const cached = this.#cache.get(symbol);
      if (cached !== null) {
        return cached;
      }
      const profile = await this.#provider.getInstrument(symbol);
      if (profile) {
        this.#cache.put(symbol, profile);
        return profile;
      }
    }
    toString() {
      return "[InstrumentProviderCache]";
    }
  };

  // test/specs/providers/InstrumentProviderCacheSpec.js
  describe("When reading through the instrument cache", () => {
    "use strict";
    it("reuses a successfully resolved profile", async () => {
      const provider = new InstrumentProvider();
      const cache = new InstrumentProviderCache(provider);
      const profile = { instrument: { symbol: "AAPL" } };
      spyOn(provider, "getInstrument").and.resolveTo(profile);
      await cache.getInstrument("AAPL");
      expect(await cache.getInstrument("AAPL")).toBe(profile);
      expect(provider.getInstrument).toHaveBeenCalledTimes(1);
    });
    it("returns undefined for an empty result and retries the next lookup", async () => {
      const provider = new InstrumentProvider();
      const cache = new InstrumentProviderCache(provider);
      const profile = { instrument: { symbol: "AAPL" } };
      spyOn(provider, "getInstrument").and.resolveTo(null);
      expect(await cache.getInstrument("AAPL")).toBeUndefined();
      provider.getInstrument.and.resolveTo(profile);
      expect(await cache.getInstrument("AAPL")).toBe(profile);
    });
  });

  // test/specs/providers/InstrumentProviderSpec.js
  describe("After the InstrumentProvider utility is initialized", () => {
    "use strict";
    describe("and a single instrument is requested", () => {
      let provider;
      let result;
      beforeEach(async () => {
        provider = new InstrumentProvider();
        spyOn(Gateway, "invoke").and.resolveTo({
          instrument: {
            name: "Bitcoin - USD",
            symbolType: 18
          }
        });
        result = await provider.getInstrument("XDTE");
      });
      it("should call the single-instrument endpoint with a path symbol parameter", () => {
        const endpoint = Gateway.invoke.calls.argsFor(0)[0];
        const payload = Gateway.invoke.calls.argsFor(0)[1];
        expect({
          pathKeys: endpoint.path.parameters.map((parameter) => parameter.key),
          queryKeys: endpoint.query.parameters.map((parameter) => parameter.key),
          symbol: payload.symbol
        }).toEqual({
          pathKeys: ["instruments", "symbol"],
          queryKeys: [],
          symbol: "XDTE"
        });
      });
      it("should normalize crypto instrument metadata in single-instrument responses", () => {
        expect(result.instrument).toEqual({
          currency: "USD",
          name: "Bitcoin",
          symbolType: 999
        });
      });
    });
    describe("and multiple instruments are requested", () => {
      let provider;
      let result;
      beforeEach(async () => {
        provider = new InstrumentProvider();
        spyOn(Gateway, "invoke").and.resolveTo({
          instruments: [
            {
              name: "Bitcoin - USD",
              symbolType: 18
            },
            {
              name: "Tesla Inc.",
              symbolType: 1
            }
          ]
        });
        result = await provider.getInstruments(["XDTE", "TSLA", "OIY00"]);
      });
      it("should call the instruments endpoint with a comma-separated symbols query parameter", () => {
        const endpoint = Gateway.invoke.calls.argsFor(0)[0];
        const payload = Gateway.invoke.calls.argsFor(0)[1];
        expect({
          pathKeys: endpoint.path.parameters.map((parameter) => parameter.key),
          queryKeys: endpoint.query.parameters.map((parameter) => parameter.key),
          symbols: payload.symbols
        }).toEqual({
          pathKeys: ["instruments"],
          queryKeys: ["symbols"],
          symbols: "XDTE,TSLA,OIY00"
        });
      });
      it("should normalize crypto instrument metadata in batch responses", () => {
        expect(result.instruments).toEqual([
          {
            currency: "USD",
            name: "Bitcoin",
            symbolType: 999
          },
          {
            name: "Tesla Inc.",
            symbolType: 1
          }
        ]);
      });
    });
    it("rejects with the original message when a single instrument is missing", async () => {
      spyOn(Gateway, "invoke").and.resolveTo({ instrument: null });
      await expectAsync(new InstrumentProvider().getInstrument("MISSING")).toBeRejectedWith("Instrument lookup for [ MISSING ] failed, the instrument does not exist");
    });
    it("rejects with the original message when a batch response has no instruments", async () => {
      spyOn(Gateway, "invoke").and.resolveTo({ instruments: null });
      await expectAsync(new InstrumentProvider().getInstruments(["AAPL", "TSLA"])).toBeRejectedWith("Instrument lookup for [ AAPL,TSLA ] failed, no instruments were returned");
    });
    it("maps a timeout rejection to the existing timeout message", async () => {
      spyOn(Gateway, "invoke").and.rejectWith("timeout");
      await expectAsync(new InstrumentProvider().getInstrument("AAPL")).toBeRejectedWith("Instrument lookup for [ AAPL ] failed due to timed out");
    });
    it("maps a batch lookup failure to the existing error message", async () => {
      spyOn(Gateway, "invoke").and.rejectWith(new Error("Transport failure"));
      await expectAsync(new InstrumentProvider().getInstruments(["AAPL", "TSLA"])).toBeRejectedWith("Instrument lookup for [ AAPL,TSLA ] failed due to an unspecified error");
    });
  });

  // test/specs/serialization/PositionSchemaSpec.js
  var import_UnitCode2 = __toESM(require_UnitCode(), 1);

  // ../../node_modules/@barchart/common-js/lang/AdHoc.js
  var AdHoc = class _AdHoc {
    #data;
    /**
     * @param {object} data
     */
    constructor(data) {
      this.#data = data || {};
    }
    /**
     * The data.
     *
     * @public
     * @returns {object}
     */
    get data() {
      return this.#data;
    }
    /**
     * The data.
     *
     * @public
     * @param {object} data
     */
    set data(data) {
      argumentIsRequired(data, "data", Object);
      this.#data = data;
    }
    /**
     * Returns the JSON representation.
     *
     * @public
     * @returns {*}
     */
    toJSON() {
      return JSON.stringify(this.#data);
    }
    /**
     * Converts a JSON-serialized object into an {@link AdHoc} instance.
     *
     * @public
     * @static
     * @param {string} serialized
     * @returns {AdHoc}
     */
    static parse(serialized) {
      return new _AdHoc(JSON.parse(serialized));
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[AdHoc]";
    }
  };

  // ../../node_modules/@barchart/common-js/lang/Timestamp.js
  var MILLISECONDS_PER_SECOND = 1e3;
  var Timestamp = class _Timestamp {
    #timestamp;
    /**
     * @param {number} timestamp
     */
    constructor(timestamp) {
      argumentIsValid(timestamp, "timestamp", large, "is an integer");
      this.#timestamp = timestamp;
    }
    /**
     * The timestamp (milliseconds since epoch).
     *
     * @public
     * @returns {number}
     */
    get timestamp() {
      return this.#timestamp;
    }
    /**
     * Returns a new {@link Timestamp} instance shifted forward by a specific
     * number of milliseconds.
     *
     * @public
     * @param {number} milliseconds
     * @returns {Timestamp}
     */
    add(milliseconds) {
      argumentIsRequired(milliseconds, "milliseconds", Number);
      return new _Timestamp(this.#timestamp + milliseconds);
    }
    /**
     * Returns a new {@link Timestamp} instance shifted backwards by a specific
     * number of milliseconds.
     *
     * @public
     * @param {number} milliseconds
     * @returns {Timestamp}
     */
    subtract(milliseconds) {
      argumentIsRequired(milliseconds, "milliseconds", Number);
      return new _Timestamp(this.#timestamp - milliseconds);
    }
    /**
     * Returns a new {@link Timestamp} instance shifted forward by a specific
     * number of seconds.
     *
     * @public
     * @param {number} seconds
     * @returns {Timestamp}
     */
    addSeconds(seconds) {
      argumentIsRequired(seconds, "seconds", Number);
      return this.add(seconds * MILLISECONDS_PER_SECOND);
    }
    /**
     * Returns a new {@link Timestamp} instance shifted backwards by a specific
     * number of seconds.
     *
     * @public
     * @param {number} seconds
     * @returns {Timestamp}
     */
    subtractSeconds(seconds) {
      argumentIsRequired(seconds, "seconds", Number);
      return this.subtract(seconds * MILLISECONDS_PER_SECOND);
    }
    /**
     * Indicates if the current {@link Timestamp} instance occurs before another timestamp.
     *
     * @public
     * @param {Timestamp} other
     * @returns {boolean}
     */
    getIsBefore(other3) {
      return _Timestamp.compareTimestamps(this, other3) < 0;
    }
    /**
     * Indicates if the current {@link Timestamp} instance occurs after another timestamp.
     *
     * @public
     * @param {Timestamp} other
     * @returns {boolean}
     */
    getIsAfter(other3) {
      return _Timestamp.compareTimestamps(this, other3) > 0;
    }
    /**
     * Indicates if another {@link Timestamp} refers to the same moment.
     *
     * @public
     * @param {Timestamp} other
     * @returns {boolean}
     */
    getIsEqual(other3) {
      return _Timestamp.compareTimestamps(this, other3) === 0;
    }
    /**
     * Returns the JSON representation.
     *
     * @public
     * @returns {number}
     */
    toJSON() {
      return this.timestamp;
    }
    /**
     * Clones a {@link Timestamp} instance.
     *
     * @public
     * @static
     * @param {Timestamp} other
     * @returns {Timestamp}
     */
    static clone(other3) {
      argumentIsRequired(other3, "other", _Timestamp, "Timestamp");
      return new _Timestamp(other3.#timestamp);
    }
    /**
     * Parses the value emitted by {@link Timestamp#toJSON}.
     *
     * @public
     * @static
     * @param {number} value
     * @returns {Timestamp}
     */
    static parse(value) {
      return new _Timestamp(value);
    }
    /**
     * Returns a new {@link Timestamp} instance, representing the current moment.
     *
     * @public
     * @static
     * @returns {Timestamp}
     */
    static now() {
      return new _Timestamp((/* @__PURE__ */ new Date()).getTime());
    }
    /**
     * A comparator function for {@link Timestamp} instances.
     *
     * @public
     * @static
     * @param {Timestamp} a
     * @param {Timestamp} b
     * @returns {number}
     */
    static compareTimestamps(a, b) {
      argumentIsRequired(a, "a", _Timestamp, "Timestamp");
      argumentIsRequired(b, "b", _Timestamp, "Timestamp");
      return a.timestamp - b.timestamp;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Timestamp]";
    }
  };

  // ../../node_modules/@barchart/common-js/serialization/json/DataType.js
  var DataType = class _DataType {
    #description;
    #enumerationType;
    #reviver;
    #validator;
    #builder;
    /**
     * @param {string} description
     * @param {Function=} enumerationType
     * @param {Function=} reviver
     * @param {Function=} validator
     * @param {Function=} builder
     */
    constructor(description, enumerationType, reviver, validator, builder) {
      argumentIsRequired(description, "description", String);
      argumentIsOptional(enumerationType, "enumerationType", Function);
      argumentIsOptional(reviver, "reviver", Function);
      argumentIsOptional(validator, "validator", Function);
      argumentIsOptional(builder, "builder", Function);
      if (enumerationType) {
        argumentIsValid(enumerationType, "enumerationType", extendsEnumeration, "is an enumeration");
      }
      this.#description = description;
      this.#enumerationType = enumerationType || null;
      let reviverToUse;
      if (reviver) {
        reviverToUse = reviver;
      } else if (enumerationType) {
        reviverToUse = (x) => Enum.fromCode(enumerationType, x);
      } else {
        reviverToUse = (x) => x;
      }
      this.#reviver = reviverToUse;
      let validatorToUse;
      if (validator) {
        validatorToUse = validator;
      } else {
        validatorToUse = (candidate) => true;
      }
      this.#validator = validatorToUse;
      let builderToUse;
      if (builder) {
        builderToUse = builder;
      } else {
        builderToUse = (data) => data;
      }
      this.#builder = builderToUse;
    }
    /**
     * A function that converts data into the desired format.
     *
     * @public
     * @param {*} data
     * @returns {*}
     */
    convert(data) {
      return this.#builder(data);
    }
    /**
     * Description of the data type.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return this.#description;
    }
    /**
     * The {@Enum} type, if applicable.
     *
     * @public
     * @returns {Function|null}
     */
    get enumerationType() {
      return this.#enumerationType;
    }
    /**
     * A function which "revives" a value after serialization to JSON.
     *
     * @public
     * @returns {Function}
     */
    get reviver() {
      return this.#reviver;
    }
    /**
     * A function validates data, returning true or false.
     *
     * @public
     * @returns {Function}
     */
    get validator() {
      return this.#validator;
    }
    /**
     * Return a {@link DataType} instance for use with an {@link @Enum}.
     *
     * @public
     * @static
     * @param {Function} enumerationType - A class that extends {@link Enum}
     * @param description - The description
     * @returns {DataType}
     */
    static forEnum(enumerationType, description) {
      return new _DataType(description, enumerationType, null, (x) => x instanceof enumerationType, getBuilder(getEnumerationBuilder(enumerationType)));
    }
    /**
     * References a string.
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get STRING() {
      return dataTypeString;
    }
    /**
     * References a number.
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get NUMBER() {
      return dataTypeNumber;
    }
    /**
     * References a boolean value.
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get BOOLEAN() {
      return dataTypeBoolean;
    }
    /**
     * References an object (serialized as JSON).
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get OBJECT() {
      return dataTypeObject;
    }
    /**
     * References an array.
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get ARRAY() {
      return dataTypeArray;
    }
    /**
     * References a {@link Decimal} instance.
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get DECIMAL() {
      return dataTypeDecimal;
    }
    /**
     * References a {@link Day} instance.
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get DAY() {
      return dataTypeDay;
    }
    /**
     * References a {@link Timestamp} instance.
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get TIMESTAMP() {
      return dataTypeTimestamp;
    }
    /**
     * References an object whose internal properties are not important (for
     * serialization and deserialization purposes).
     *
     * @public
     * @static
     * @returns {DataType}
     */
    static get AD_HOC() {
      return dataTypeAdHoc;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[DataType (description=${this.#description})]`;
    }
  };
  function extendsEnumeration(EnumerationType) {
    return extension(Enum, EnumerationType);
  }
  var dataTypeString = new DataType("String", null, null, string);
  var dataTypeNumber = new DataType("Number", null, null, number);
  var dataTypeBoolean = new DataType("Boolean", null, null, boolean);
  var dataTypeObject = new DataType("Object", null, null, object);
  var dataTypeArray = new DataType("Array", null, null, array);
  var dataTypeDecimal = new DataType("Decimal", null, (x) => Decimal.parse(x), (x) => x instanceof Decimal, getBuilder(buildDecimal));
  var dataTypeDay = new DataType("Day", null, (x) => Day.parse(x), (x) => x instanceof Day, getBuilder(buildDay));
  var dataTypeTimestamp = new DataType("Timestamp", null, (x) => Timestamp.parse(x), (x) => x instanceof Timestamp, getBuilder(buildTimestamp));
  var dataTypeAdHoc = new DataType("AdHoc", null, (x) => AdHoc.parse(x), (x) => x instanceof AdHoc, getBuilder(buildAdHoc));
  function getBuilder(builder) {
    return (data) => {
      try {
        return builder(data);
      } catch (e) {
        return data;
      }
    };
  }
  function buildDecimal(data) {
    return new Decimal(data);
  }
  function buildDay(data) {
    if (data instanceof Day) {
      return new Day(data.year, data.month, data.day);
    } else if (date(data)) {
      return Day.fromDate(data);
    } else if (string(data)) {
      return Day.parse(data);
    } else {
      return data;
    }
  }
  function buildTimestamp(data) {
    return new Timestamp(data);
  }
  function buildAdHoc(data) {
    if (data instanceof AdHoc) {
      return new AdHoc(data.data);
    } else if (object(data)) {
      return new AdHoc(data);
    }
  }
  function getEnumerationBuilder(enumerationType) {
    return (data) => {
      if (string(data)) {
        return Enum.fromCode(enumerationType, data);
      } else {
        return data;
      }
    };
  }

  // ../../node_modules/@barchart/common-js/lang/Money.js
  var Money = class _Money {
    #decimal;
    #currency;
    /**
     * @param {Decimal|number|string} value - A amount, which can be parsed as a {@link Decimal}
     * @param {Currency} currency - The currency.
     */
    constructor(value, currency) {
      argumentIsRequired(currency, "currency", Currency, "Currency");
      this.#decimal = getDecimal(value);
      this.#currency = currency;
    }
    /**
     * The currency amount.
     *
     * @public
     * @returns {Decimal}
     */
    get decimal() {
      return this.#decimal;
    }
    /**
     * The currency.
     *
     * @public
     * @returns {Currency}
     */
    get currency() {
      return this.#currency;
    }
    /**
     * @public
     * @param {*} places
     * @param {*} mode
     * @returns {Money}
     */
    toAmount(places, mode) {
      return new _Money(this.#decimal.round(getPlaces(places), mode), this.#currency);
    }
    /**
     * Returns the JSON representation.
     *
     * @public
     * @returns {object}
     */
    toJSON() {
      return {
        decimal: this.#decimal,
        currency: this.#currency
      };
    }
    /**
     * Parses the value emitted by {@link Decimal#toJSON}.
     *
     * @public
     * @static
     * @param {object} value
     * @returns {Money}
     */
    static parse(value) {
      return new _Money(value.decimal, value.currency);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Money]`;
    }
  };
  function getDecimal(value) {
    if (value instanceof Decimal) {
      return value;
    } else {
      return new Decimal(value);
    }
  }
  function getPlaces(value) {
    if (integer(value) && !(value < 0)) {
      return value;
    } else {
      return 2;
    }
  }

  // ../../node_modules/@barchart/common-js/serialization/json/Field.js
  var Field = class {
    #name;
    #dataType;
    #optional;
    #array;
    /**
     * @param {string} name
     * @param {DataType} dataType
     * @param {boolean=} optional
     * @param {boolean=} array
     */
    constructor(name, dataType, optional, array2) {
      argumentIsRequired(name, "name", String);
      argumentIsRequired(dataType, "dataType", DataType, "DataType");
      argumentIsOptional(optional, "optional", Boolean);
      argumentIsOptional(array2, "array", Boolean);
      this.#name = name;
      this.#dataType = dataType;
      this.#optional = boolean(optional) && optional;
      this.#array = boolean(array2) && array2;
    }
    /**
     * Name of the field.
     *
     * @public
     * @returns {string}
     */
    get name() {
      return this.#name;
    }
    /**
     * Type of the field.
     *
     * @public
     * @returns {DataType}
     */
    get dataType() {
      return this.#dataType;
    }
    /**
     * Indicates if the field can be omitted without violating the schema.
     *
     * @public
     * @returns {boolean}
     */
    get optional() {
      return this.#optional;
    }
    /**
     * Indicates if the field is an array.
     *
     * @public
     * @returns {boolean}
     */
    get array() {
      return this.#array;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Field (name=${this.#name})]`;
    }
  };

  // ../../node_modules/@barchart/common-js/serialization/json/Component.js
  var Component = class _Component {
    #name;
    #fields;
    #reviver;
    /**
     * @param {string} name
     * @param {Array<Field>=} fields
     * @param {Function=} reviver
     */
    constructor(name, fields, reviver) {
      this.#name = name;
      this.#fields = fields || [];
      this.#reviver = reviver;
    }
    /**
     * Name of the component.
     *
     * @public
     * @returns {string}
     */
    get name() {
      return this.#name;
    }
    /**
     * Type of the component.
     *
     * @public
     * @returns {Array<Field>}
     */
    get fields() {
      return this.#fields;
    }
    /**
     * The reviver used to rebuild the entire component.
     *
     * @returns {Function}
     */
    get reviver() {
      return this.#reviver;
    }
    /**
     * The builds a {@link Component} for {@link Money}.
     *
     * @public
     * @static
     * @param {string} name
     * @returns {Component}
     */
    static forMoney(name) {
      return new _Component(name, [new Field("decimal", DataType.DECIMAL), new Field("currency", DataType.forEnum(Currency, "Currency"))], (x) => Money.parse(x));
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Component (name=${this.#name})]`;
    }
  };

  // ../../node_modules/@barchart/common-js/serialization/json/builders/ComponentBuilder.js
  var ComponentBuilder = class {
    #component;
    /**
     * @param {string} name - The name of the schema
     */
    constructor(name) {
      this.#component = new Component(name);
    }
    /**
     * The {@link Schema} current schema instance.
     *
     * @public
     * @returns {Component}
     */
    get component() {
      return this.#component;
    }
    /**
     * Adds a new {@link Field} to the schema and returns the current instance.
     *
     * @public
     * @param {string} name
     * @param {DataType} dataType
     * @returns {ComponentBuilder}
     */
    withField(name, dataType) {
      argumentIsRequired(name, "name", String);
      argumentIsRequired(dataType, "dataType", DataType, "DataType");
      const fields = this.#component.fields.concat([new Field(name, dataType)]);
      this.#component = new Component(this.#component.name, fields, this.#component.reviver);
      return this;
    }
    /**
     * Adds a "reviver" function for use with JSON.parse.
     *
     * @public
     * @param {Function} reviver
     * @returns {ComponentBuilder}
     */
    withReviver(reviver) {
      argumentIsRequired(reviver, "reviver", Function);
      this.#component = new Component(this.#component.name, this.#component.fields, reviver);
      return this;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[ComponentBuilder (name=${this.#component.name})]`;
    }
  };

  // ../../node_modules/@barchart/common-js/serialization/json/builders/SchemaBuilder.js
  var SchemaBuilder = class _SchemaBuilder {
    #schema;
    #name;
    /**
     * @param {string} name - The name of the schema
     */
    constructor(name) {
      this.#name = name;
      this.#schema = new Schema(name);
    }
    /**
     * The {@link Schema} current schema instance.
     *
     * @public
     * @returns {Schema}
     */
    get schema() {
      return this.#schema;
    }
    /**
     * Adds a new {@link Field} to the schema and returns the current instance.
     *
     * @public
     * @param {string} name - The name of the new field.
     * @param {DataType} dataType - The type of the new field.
     * @param {boolean=} optional - If true, the field is not required and may be omitted.
     * @returns {SchemaBuilder}
     */
    withField(name, dataType, optional) {
      argumentIsRequired(name, "name", String);
      argumentIsRequired(dataType, "dataType", DataType, "DataType");
      argumentIsOptional(optional, "optional", Boolean);
      const fields = this.#schema.fields.concat([new Field(name, dataType, optional, false)]);
      this.#schema = new Schema(this.#schema.name, fields, this.#schema.components, this.#schema.strict);
      return this;
    }
    /**
     * Adds a new {@link Field} to the schema (where the field is an array) and returns the current instance.
     *
     * @public
     * @param {string} name - The name of the new field.
     * @param {DataType} dataType - The type of the new field.
     * @param {boolean=} optional - If true, the field is not required and may be omitted.
     * @returns {SchemaBuilder}
     */
    withArray(name, dataType, optional) {
      argumentIsRequired(name, "name", String);
      argumentIsRequired(dataType, "dataType", DataType, "DataType");
      argumentIsOptional(optional, "optional", Boolean);
      const fields = this.#schema.fields.concat([new Field(name, dataType, optional, true)]);
      this.#schema = new Schema(this.#schema.name, fields, this.#schema.components, this.#schema.strict);
      return this;
    }
    /**
     * Adds a new {@link Component} to the schema and returns the current instance.
     *
     * @public
     * @param {Component} component - The new component to add.
     * @returns {SchemaBuilder}
     */
    withComponent(component) {
      argumentIsRequired(component, "component", Component, "Component");
      const components = this.#schema.components.concat([component]);
      this.#schema = new Schema(this.#schema.name, this.#schema.fields, components, this.#schema.strict);
      return this;
    }
    /**
     * Adds a new {@link Component} to the schema, using a {@link ComponentBuilder}
     * and returns the current instance.
     *
     * @public
     * @param {string} name - The name of the new component.
     * @param {Function} callback - A callback to which the {@link ComponentBuilder} is passed synchronously.
     * @returns {SchemaBuilder}
     */
    withComponentBuilder(name, callback) {
      argumentIsRequired(name, "name", String);
      const componentBuilder = new ComponentBuilder(name);
      callback(componentBuilder);
      return this.withComponent(componentBuilder.component);
    }
    /**
     * Creates a new {@link SchemaBuilder}.
     *
     * @public
     * @static
     * @param {string} name
     * @returns {SchemaBuilder}
     */
    static withName(name) {
      argumentIsRequired(name, "name", String);
      return new _SchemaBuilder(name);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[SchemaBuilder (name=${this.#name})]`;
    }
  };

  // lib/serialization/PositionSchema.js
  var import_UnitCode = __toESM(require_UnitCode(), 1);

  // lib/data/OptionSide.js
  var OptionSide = class _OptionSide extends Enum {
    constructor(code, description) {
      super(code, description);
    }
    /**
     * The right to buy the underlying instrument.
     *
     * @public
     * @static
     * @returns {OptionSide}
     */
    static get CALL() {
      return call;
    }
    /**
     * The right to sell the underlying instrument.
     *
     * @public
     * @static
     * @returns {OptionSide}
     */
    static get PUT() {
      return put;
    }
    /**
     * @public
     * @static
     * @param {String} code
     * @returns {OptionSide|null}
     */
    static parse(code) {
      return Enum.fromCode(_OptionSide, code);
    }
    toString() {
      return `[OptionSide (code=${this.code})]`;
    }
  };
  var put = new OptionSide("PUT", "Put");
  var call = new OptionSide("CALL", "Call");

  // lib/data/ValuationType.js
  var ValuationType = class _ValuationType extends Enum {
    constructor(code, description) {
      super(code, description);
    }
    /**
     * A valuation method that uses average costing.
     *
     * @public
     * @returns {ValuationType}
     */
    static get AVERAGE_COST() {
      return averageCost;
    }
    /**
     * A valuation method that uses first-in, first-out methodology.
     *
     * @public
     * @returns {ValuationType}
     */
    static get FIFO() {
      return fifo;
    }
    /**
     * Given a code, returns the enumeration item.
     *
     * @public
     * @param {String} code
     * @returns {ValuationType|null}
     */
    static parse(code) {
      return Enum.fromCode(_ValuationType, code);
    }
    toString() {
      return `[ValuationType (code=${this.code})]`;
    }
  };
  var fifo = new ValuationType("FIFO", "first in, first out");
  var averageCost = new ValuationType("AVG", "average cost");

  // lib/serialization/PositionSchema.js
  var PositionSchema = class extends Enum {
    #schema;
    constructor(schema) {
      super(schema.name, schema.name);
      this.#schema = schema;
    }
    /**
     * The actual {@link Schema}.
     *
     * @public
     * @returns {Schema}
     */
    get schema() {
      return this.#schema;
    }
    /**
     * The complete position schema.
     *
     * @static
     * @public
     * @returns {PositionSchema}
     */
    static get COMPLETE() {
      return complete;
    }
    /**
     * Position data transmitted to the client, omitting some system data.
     *
     * @static
     * @public
     * @returns {PositionSchema}
     */
    static get CLIENT() {
      return client;
    }
    /**
     * Data required to update a position.
     *
     * @static
     * @public
     * @returns {PositionSchema}
     */
    static get UPDATE() {
      return update;
    }
    /**
     * Result item for query of positions by symbol.
     *
     * @static
     * @public
     * @returns {PositionSchema}
     */
    static get SIMPLE() {
      return simple2;
    }
    toString() {
      return "[PositionSchema]";
    }
  };
  var UnitCodeDataType = class extends DataType {
    constructor() {
      super(
        "UnitCode",
        null,
        import_UnitCode.default.parse,
        (value) => value instanceof import_UnitCode.default,
        (value) => typeof value === "string" ? import_UnitCode.default.parse(value) : value
      );
    }
    get enumerationType() {
      return import_UnitCode.default;
    }
  };
  var unitCodeDataType = new UnitCodeDataType();
  var complete = new PositionSchema(
    SchemaBuilder.withName("complete").withField("user", DataType.STRING).withField("portfolio", DataType.STRING).withField("instrument.id", DataType.STRING).withField("instrument.name", DataType.STRING).withField("instrument.type", DataType.forEnum(InstrumentType, "InstrumentType")).withField("instrument.code", unitCodeDataType, true).withField("instrument.currency", DataType.forEnum(Currency, "Currency")).withField("instrument.exchange", DataType.STRING, true).withField("instrument.delist", DataType.DAY, true).withField("instrument.future.expiration", DataType.DAY, true).withField("instrument.future.tick", DataType.DECIMAL, true).withField("instrument.future.value", DataType.DECIMAL, true).withField("instrument.option.underlying", DataType.STRING, true).withField("instrument.option.expiration", DataType.DAY, true).withField("instrument.option.side", DataType.forEnum(OptionSide, "OptionSide"), true).withField("instrument.option.strike", DataType.DECIMAL, true).withField("instrument.option.multiplier", DataType.DECIMAL, true).withField("instrument.option.tick", DataType.DECIMAL, true).withField("instrument.option.value", DataType.DECIMAL, true).withField("instrument.symbol.barchart", DataType.STRING, true).withField("instrument.symbol.display", DataType.STRING, true).withField("position", DataType.STRING).withField("transaction", DataType.NUMBER).withField("opening.date", DataType.DAY, true).withField("closing.date", DataType.DAY, true).withField("cash", DataType.BOOLEAN, true).withField("reinvest", DataType.BOOLEAN, true).withField("valuation", DataType.forEnum(ValuationType, "ValuationType")).withField("snapshot.date", DataType.DAY).withField("snapshot.open", DataType.DECIMAL).withField("snapshot.direction", DataType.forEnum(PositionDirection, "PositionDirection")).withField("snapshot.buys", DataType.DECIMAL).withField("snapshot.sells", DataType.DECIMAL).withField("snapshot.gain", DataType.DECIMAL).withField("snapshot.basis", DataType.DECIMAL).withField("snapshot.income", DataType.DECIMAL).withField("snapshot.dividends", DataType.DECIMAL, true).withField("snapshot.value", DataType.DECIMAL).withField("snapshot.initial", DataType.forEnum(PositionDirection, "PositionDirection"), true).withField("latest.date", DataType.DAY).withField("latest.gain", DataType.DECIMAL).withField("legacy.system", DataType.STRING, true).withField("legacy.user", DataType.STRING, true).withField("legacy.portfolio", DataType.STRING, true).withField("legacy.position", DataType.STRING, true).withField("system.version", DataType.NUMBER, true).withField("system.calculate.processors", DataType.NUMBER, true).withField("system.locked", DataType.BOOLEAN, true).withField("root", DataType.STRING, true).schema
  );
  var client = new PositionSchema(
    SchemaBuilder.withName("client").withField("user", DataType.STRING).withField("portfolio", DataType.STRING).withField("instrument.id", DataType.STRING).withField("instrument.name", DataType.STRING).withField("instrument.type", DataType.forEnum(InstrumentType, "InstrumentType")).withField("instrument.code", unitCodeDataType, true).withField("instrument.currency", DataType.forEnum(Currency, "Currency")).withField("instrument.exchange", DataType.STRING, true).withField("instrument.delist", DataType.DAY, true).withField("instrument.future.expiration", DataType.DAY, true).withField("instrument.future.tick", DataType.DECIMAL, true).withField("instrument.future.value", DataType.DECIMAL, true).withField("instrument.option.underlying", DataType.STRING, true).withField("instrument.option.expiration", DataType.DAY, true).withField("instrument.option.side", DataType.forEnum(OptionSide, "OptionSide"), true).withField("instrument.option.strike", DataType.DECIMAL, true).withField("instrument.option.multiplier", DataType.DECIMAL, true).withField("instrument.option.tick", DataType.DECIMAL, true).withField("instrument.option.value", DataType.DECIMAL, true).withField("instrument.symbol.barchart", DataType.STRING, true).withField("instrument.symbol.display", DataType.STRING, true).withField("position", DataType.STRING).withField("transaction", DataType.NUMBER).withField("opening.date", DataType.DAY, true).withField("closing.date", DataType.DAY, true).withField("cash", DataType.BOOLEAN, true).withField("reinvest", DataType.BOOLEAN, true).withField("valuation", DataType.forEnum(ValuationType, "ValuationType")).withField("snapshot.date", DataType.DAY).withField("snapshot.open", DataType.DECIMAL).withField("snapshot.direction", DataType.forEnum(PositionDirection, "PositionDirection")).withField("snapshot.buys", DataType.DECIMAL).withField("snapshot.sells", DataType.DECIMAL).withField("snapshot.gain", DataType.DECIMAL).withField("snapshot.basis", DataType.DECIMAL).withField("snapshot.income", DataType.DECIMAL).withField("snapshot.dividends", DataType.DECIMAL, true).withField("snapshot.value", DataType.DECIMAL).withField("snapshot.initial", DataType.forEnum(PositionDirection, "PositionDirection"), true).withField("latest.date", DataType.DAY).withField("latest.gain", DataType.DECIMAL).withField("system.calculate.processors", DataType.NUMBER, true).withField("system.locked", DataType.BOOLEAN, true).withField("previous", DataType.NUMBER, true).schema
  );
  var update = new PositionSchema(
    SchemaBuilder.withName("update").withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("mapping.name", DataType.STRING, true).withField("mapping.type", DataType.forEnum(InstrumentType, "InstrumentType"), true).withField("mapping.currency", DataType.forEnum(Currency, "Currency"), true).withField("mapping.symbol.barchart", DataType.STRING, true).withField("mapping.symbol.display", DataType.STRING, true).withField("cash", DataType.BOOLEAN, true).withField("reinvest", DataType.BOOLEAN, true).schema
  );
  var simple2 = new PositionSchema(
    SchemaBuilder.withName("simple").withField("user", DataType.STRING).withField("portfolio", DataType.STRING).withField("instrument.id", DataType.STRING).withField("instrument.name", DataType.STRING).withField("instrument.symbol.barchart", DataType.STRING, true).withField("instrument.symbol.display", DataType.STRING, true).withField("position", DataType.STRING).schema
  );

  // test/specs/serialization/PositionSchemaSpec.js
  describe("When positions are serialized", () => {
    "use strict";
    describe("for a read operation (user error #1)", () => {
      let position2;
      let serialized;
      beforeEach(() => {
        position2 = {
          "user": "855e15c0-9e32-40ac-9bd9-5f0cc2780111",
          "portfolio": "c2a743e8-8efa-4a88-9a6c-9202d3fec29f",
          "instrument": {
            "id": "TGAM-CASH-USD",
            "name": "US Dollar",
            "type": "CASH",
            "currency": "USD"
          },
          "position": "a5cdc2e8-d9c6-4a1f-8f05-e271a5824f87",
          "transaction": 2987,
          "opening": {
            "date": "2019-04-15"
          },
          "closing": {
            "date": "2020-06-11"
          },
          "cash": true,
          "valuation": "AVG",
          "snapshot": {
            "date": "2020-06-11",
            "open": "222105.56",
            "direction": "LONG",
            "buys": "0",
            "sells": "0",
            "gain": "0",
            "basis": "0",
            "income": "0",
            "dividends": "0",
            "value": "0"
          },
          latest: {
            date: "2020-06-11",
            gain: "0"
          },
          "system": {
            "calculate": {
              "processors": 1
            },
            "locked": false
          }
        };
        serialized = JSON.stringify(position2);
      });
      [PositionSchema.COMPLETE, PositionSchema.CLIENT].forEach((schema) => {
        it(`should restore a market data unit code through the ${schema.code} schema`, () => {
          const { currency, ...instrument2 } = position2.instrument;
          const futurePosition = { ...position2, instrument: { ...instrument2, type: "FUTURE", code: "2", currency } };
          const restored = JSON.parse(JSON.stringify(futurePosition), schema.schema.getReviver());
          const formatted = schema.schema.format(futurePosition);
          const expected = import_UnitCode2.default.parse("2");
          expect(expected).toBeInstanceOf(import_UnitCode2.default);
          expect(restored.instrument.code).toBe(expected);
          expect(formatted.instrument.code).toBe(expected);
        });
        it(`should preserve the option underlying through the ${schema.code} schema`, () => {
          const optionPosition = JSON.parse(serialized, PositionSchema.CLIENT.schema.getReviver());
          optionPosition.instrument.type = InstrumentType.EQUITY_OPTION;
          optionPosition.instrument.option = { underlying: "NVDA" };
          const formatted = schema.schema.format(optionPosition);
          const restored = JSON.parse(JSON.stringify(formatted), schema.schema.getReviver());
          expect(restored.instrument.option.underlying).toEqual("NVDA");
        });
        it(`should accept an older option without an underlying through the ${schema.code} schema`, () => {
          const optionPosition = JSON.parse(serialized, PositionSchema.CLIENT.schema.getReviver());
          optionPosition.instrument.type = InstrumentType.EQUITY_OPTION;
          optionPosition.instrument.option = { expiration: new Day(2026, 9, 18) };
          const formatted = schema.schema.format(optionPosition);
          const restored = JSON.parse(JSON.stringify(formatted), schema.schema.getReviver());
          expect(restored.instrument.option).toEqual(optionPosition.instrument.option);
        });
      });
      describe("and the data is deserialized", () => {
        let deserialized;
        beforeEach(() => {
          const reviver = PositionSchema.CLIENT.schema.getReviver();
          deserialized = JSON.parse(serialized, reviver);
        });
        it("the deserialized data should be an object", () => {
          expect(typeof deserialized).toEqual("object");
        });
        it("the deserialized data should be correct", () => {
          expect({
            closingDate: deserialized.closing.date,
            openingDate: deserialized.opening.date,
            position: deserialized.position
          }).toEqual({
            closingDate: new Day(2020, 6, 11),
            openingDate: new Day(2019, 4, 15),
            position: position2.position
          });
        });
      });
    });
  });

  // lib/serialization/TransactionSchema.js
  var TransactionSchema = class _TransactionSchema extends Enum {
    #schema;
    constructor(schema) {
      super(schema.name, schema.name);
      this.#schema = schema;
    }
    /**
     * The actual {@link Schema}.
     *
     * @public
     * @returns {Schema}
     */
    get schema() {
      return this.#schema;
    }
    /**
     * Returns the appropriate schema for creating a transaction of the
     * supplied type.
     *
     * @public
     * @static
     * @param {String|TransactionType} transactionType
     * @returns {TransactionSchema|null}
     */
    static forCreate(transactionType) {
      let code;
      if (transactionType instanceof TransactionType) {
        code = transactionType.code;
      } else {
        code = transactionType;
      }
      let schema;
      if (string(code)) {
        schema = Enum.fromCode(_TransactionSchema, code);
      } else {
        schema = null;
      }
      return schema;
    }
    /**
     * The complete transaction schema.
     *
     * @static
     * @public
     * @returns {TransactionSchema}
     */
    static get COMPLETE() {
      return complete2;
    }
    /**
     * Transaction data transmitted to the client, omitting some system data.
     *
     * @static
     * @public
     * @returns {TransactionSchema}
     */
    static get CLIENT() {
      return client2;
    }
    static get BUY() {
      return buy2;
    }
    static get SELL() {
      return sell2;
    }
    static get BUY_SHORT() {
      return buyShort2;
    }
    static get SELL_SHORT() {
      return sellShort2;
    }
    static get DEPOSIT() {
      return deposit2;
    }
    static get WITHDRAWAL() {
      return withdrawal2;
    }
    static get VALUATION() {
      return valuation2;
    }
    static get DELIST() {
      return delist2;
    }
    static get INCOME() {
      return income2;
    }
    toString() {
      return `[TransactionSchema (code=${this.code})]`;
    }
  };
  var complete2 = new TransactionSchema(
    SchemaBuilder.withName("complete").withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("transaction", DataType.STRING).withField("sequence", DataType.NUMBER).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("description", DataType.STRING, true).withField("amount", DataType.DECIMAL).withField("quantity", DataType.DECIMAL).withField("fee", DataType.DECIMAL, true).withField("gain", DataType.DECIMAL).withField("reference.position", DataType.STRING, true).withField("reference.transaction", DataType.STRING, true).withField("snapshot.open", DataType.DECIMAL).withField("snapshot.direction", DataType.forEnum(PositionDirection, "PositionDirection")).withField("snapshot.buys", DataType.DECIMAL).withField("snapshot.sells", DataType.DECIMAL).withField("snapshot.gain", DataType.DECIMAL).withField("snapshot.basis", DataType.DECIMAL).withField("snapshot.income", DataType.DECIMAL).withField("snapshot.dividends", DataType.DECIMAL, true).withField("snapshot.value", DataType.DECIMAL).withField("legacy.system", DataType.STRING, true).withField("legacy.user", DataType.STRING, true).withField("legacy.portfolio", DataType.STRING).withField("legacy.position", DataType.STRING, true).withField("legacy.transaction", DataType.STRING, true).withField("trade.price", DataType.DECIMAL, true).withField("dividend.rate", DataType.DECIMAL, true).withField("dividend.effective", DataType.DAY, true).withField("dividend.price", DataType.DECIMAL, true).withField("dividend.amount", DataType.DECIMAL, true).withField("dividend.reference", DataType.STRING, true).withField("split.numerator", DataType.DECIMAL, true).withField("split.denominator", DataType.DECIMAL, true).withField("split.effective", DataType.DAY, true).withField("split.reference", DataType.STRING, true).withField("merger.numerator", DataType.DECIMAL, true).withField("merger.denominator", DataType.DECIMAL, true).withField("spinoff.numerator", DataType.DECIMAL, true).withField("spinoff.denominator", DataType.DECIMAL, true).withField("charge.amount", DataType.DECIMAL, true).withField("income.amount", DataType.DECIMAL, true).withField("valuation.rate", DataType.DECIMAL, true).withField("valuation.value", DataType.DECIMAL, true).withField("system.sequence", DataType.NUMBER).withField("system.version", DataType.STRING).withField("system.timestamp", DataType.TIMESTAMP).schema
  );
  var client2 = new TransactionSchema(
    SchemaBuilder.withName("client").withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("transaction", DataType.STRING).withField("sequence", DataType.NUMBER).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("description", DataType.STRING, true).withField("amount", DataType.DECIMAL).withField("quantity", DataType.DECIMAL).withField("fee", DataType.DECIMAL, true).withField("gain", DataType.DECIMAL).withField("reference.position", DataType.STRING, true).withField("reference.transaction", DataType.NUMBER, true).withField("snapshot.open", DataType.DECIMAL).withField("snapshot.direction", DataType.forEnum(PositionDirection, "PositionDirection")).withField("snapshot.buys", DataType.DECIMAL).withField("snapshot.sells", DataType.DECIMAL).withField("snapshot.gain", DataType.DECIMAL).withField("snapshot.basis", DataType.DECIMAL).withField("snapshot.income", DataType.DECIMAL).withField("snapshot.dividends", DataType.DECIMAL, true).withField("snapshot.value", DataType.DECIMAL).withField("trade.price", DataType.DECIMAL, true).withField("dividend.rate", DataType.DECIMAL, true).withField("dividend.effective", DataType.DAY, true).withField("dividend.price", DataType.DECIMAL, true).withField("dividend.amount", DataType.DECIMAL, true).withField("split.numerator", DataType.DECIMAL, true).withField("split.denominator", DataType.DECIMAL, true).withField("split.effective", DataType.DAY, true).withField("split.reference", DataType.STRING, true).withField("merger.numerator", DataType.DECIMAL, true).withField("merger.denominator", DataType.DECIMAL, true).withField("spinoff.numerator", DataType.DECIMAL, true).withField("spinoff.denominator", DataType.DECIMAL, true).withField("charge.amount", DataType.DECIMAL, true).withField("income.amount", DataType.DECIMAL, true).withField("valuation.rate", DataType.DECIMAL, true).withField("valuation.value", DataType.DECIMAL, true).schema
  );
  var buy2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.BUY.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("instrument.id", DataType.STRING, true).withField("instrument.name", DataType.STRING, true).withField("instrument.exchange", DataType.STRING, true).withField("instrument.code", DataType.NUMBER, true).withField("instrument.type", DataType.forEnum(InstrumentType, "InstrumentType"), true).withField("instrument.currency", DataType.forEnum(Currency, "Currency"), true).withField("instrument.exchange", DataType.STRING, true).withField("instrument.symbol.barchart", DataType.STRING, true).withField("instrument.symbol.display", DataType.STRING, true).withField("date", DataType.DAY).withField("price", DataType.DECIMAL, true).withField("quantity", DataType.DECIMAL).withField("fee", DataType.DECIMAL, true).withField("reinvest", DataType.BOOLEAN, true).withField("cash", DataType.BOOLEAN, true).withField("force", DataType.BOOLEAN, true).schema
  );
  var sell2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.SELL.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("price", DataType.DECIMAL, true).withField("quantity", DataType.DECIMAL, true).withField("fee", DataType.DECIMAL, true).withField("force", DataType.BOOLEAN, true).withField("close", DataType.BOOLEAN, true).schema
  );
  var buyShort2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.BUY_SHORT.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("price", DataType.DECIMAL).withField("quantity", DataType.DECIMAL, true).withField("fee", DataType.DECIMAL, true).withField("force", DataType.BOOLEAN, true).withField("close", DataType.BOOLEAN, true).schema
  );
  var sellShort2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.SELL_SHORT.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("instrument.id", DataType.STRING, true).withField("instrument.name", DataType.STRING, true).withField("instrument.exchange", DataType.STRING, true).withField("instrument.code", DataType.NUMBER, true).withField("instrument.type", DataType.forEnum(InstrumentType, "InstrumentType"), true).withField("instrument.currency", DataType.forEnum(Currency, "Currency"), true).withField("instrument.exchange", DataType.STRING, true).withField("instrument.symbol.barchart", DataType.STRING, true).withField("instrument.symbol.display", DataType.STRING, true).withField("date", DataType.DAY).withField("price", DataType.DECIMAL).withField("quantity", DataType.DECIMAL).withField("fee", DataType.DECIMAL, true).withField("reinvest", DataType.BOOLEAN, true).withField("cash", DataType.BOOLEAN, true).withField("force", DataType.BOOLEAN, true).schema
  );
  var fee2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.FEE.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("fee", DataType.DECIMAL).withField("force", DataType.BOOLEAN, true).schema
  );
  var deposit2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.DEPOSIT.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("instrument.type", DataType.forEnum(InstrumentType, "InstrumentType"), true).withField("instrument.currency", DataType.forEnum(Currency, "Currency"), true).withField("date", DataType.DAY).withField("amount", DataType.DECIMAL).withField("force", DataType.BOOLEAN, true).schema
  );
  var withdrawal2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.WITHDRAWAL.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("instrument.type", DataType.forEnum(InstrumentType, "InstrumentType"), true).withField("instrument.currency", DataType.forEnum(Currency, "Currency"), true).withField("date", DataType.DAY).withField("amount", DataType.DECIMAL).withField("force", DataType.BOOLEAN, true).schema
  );
  var valuation2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.VALUATION.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("rate", DataType.DECIMAL, true).withField("value", DataType.DECIMAL, true).withField("force", DataType.BOOLEAN, true).schema
  );
  var delist2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.DELIST.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("force", DataType.BOOLEAN, true).schema
  );
  var income2 = new TransactionSchema(
    SchemaBuilder.withName(TransactionType.INCOME.code).withField("portfolio", DataType.STRING).withField("position", DataType.STRING).withField("sequence", DataType.NUMBER, true).withField("type", DataType.forEnum(TransactionType, "TransactionType")).withField("date", DataType.DAY).withField("income", DataType.DECIMAL).withField("fee", DataType.DECIMAL, true).withField("force", DataType.BOOLEAN, true).schema
  );

  // test/specs/serialization/TransactionSchemaSpec.js
  describe("When transactions are serialized", () => {
    "use strict";
    describe("using a snapshot schema", () => {
      it("the complete schema should include dividends", () => {
        const fields = TransactionSchema.COMPLETE.schema.fields.map((field) => field.name);
        expect(fields).toContain("snapshot.dividends");
      });
      it("the client schema should include dividends", () => {
        const fields = TransactionSchema.CLIENT.schema.fields.map((field) => field.name);
        expect(fields).toContain("snapshot.dividends");
      });
    });
    function normalizeTransaction(transaction) {
      return {
        cash: transaction.cash,
        date: transaction.date.format(),
        fee: transaction.fee.toString(),
        portfolio: transaction.portfolio,
        position: transaction.position,
        price: transaction.price.toString(),
        quantity: transaction.quantity.toString(),
        reinvest: transaction.reinvest,
        sequence: transaction.sequence,
        type: transaction.type
      };
    }
    describe("for an edit operation (user error #1)", () => {
      let transaction;
      let serialized;
      beforeEach(() => {
        transaction = {};
        transaction.portfolio = "063e00ea-8d1b-4faa-aedf-f43bdf23590e";
        transaction.position = "c2eefcde-f8d0-438d-9414-28f307d7b544";
        transaction.sequence = 1;
        transaction.type = TransactionType.BUY;
        transaction.date = new Day(2018, 7, 9);
        transaction.price = new Decimal(15.92);
        transaction.quantity = new Decimal(100);
        transaction.fee = new Decimal(9.95);
        transaction.reinvest = "default";
        transaction.cash = "default";
        const formatted = TransactionSchema.BUY.schema.format(transaction);
        serialized = JSON.stringify(formatted);
      });
      it("the serialized data should be correct", () => {
        expect(typeof serialized === "string").toEqual(true);
      });
      describe("and the data is deserialized", () => {
        let deserialized;
        beforeEach(() => {
          const reviver = TransactionSchema.BUY.schema.getReviver();
          deserialized = JSON.parse(serialized, reviver);
        });
        it("the deserialized data should be correct", () => {
          expect(normalizeTransaction(deserialized)).toEqual(normalizeTransaction(transaction));
        });
      });
    });
  });
})();
