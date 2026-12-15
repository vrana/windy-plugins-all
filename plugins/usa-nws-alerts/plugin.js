const __pluginConfig =  {
  "name": "windy-plugin-usa-nws-alerts",
  "version": "1.0.1",
  "title": "USA NWS Alerts",
  "icon": "⚠️",
  "description": "Displays alerts from the USA National Weather Service.",
  "author": "Ryan Mathewson",
  "repository": "https://github.com/RyanMathewson/windy-plugin-usa-nws-alerts",
  "desktopUI": "rhpane",
  "mobileUI": "small",
  "desktopWidth": 400,
  "routerPath": "/usa-nws-alerts",
  "listenToSingleclick": true,
  "built": 1745363230586,
  "builtReadable": "2025-04-22T23:07:10.586Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { isMobileOrTablet } from '@windy/rootScope';
const { isMobileOrTablet } = W.rootScope;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;


/** @returns {void} */
function noop() {}

function run(fn) {
	return fn();
}

function blank_object() {
	return Object.create(null);
}

/**
 * @param {Function[]} fns
 * @returns {void}
 */
function run_all(fns) {
	fns.forEach(run);
}

/**
 * @param {any} thing
 * @returns {thing is Function}
 */
function is_function(thing) {
	return typeof thing === 'function';
}

/** @returns {boolean} */
function safe_not_equal(a, b) {
	return a != a ? b == b : a !== b || (a && typeof a === 'object') || typeof a === 'function';
}

/** @returns {boolean} */
function is_empty(obj) {
	return Object.keys(obj).length === 0;
}

function action_destroyer(action_result) {
	return action_result && is_function(action_result.destroy) ? action_result.destroy : noop;
}

/**
 * @param {Node} target
 * @param {Node} node
 * @returns {void}
 */
function append(target, node) {
	target.appendChild(node);
}

/**
 * @param {Node} target
 * @param {string} style_sheet_id
 * @param {string} styles
 * @returns {void}
 */
function append_styles(target, style_sheet_id, styles) {
	const append_styles_to = get_root_for_style(target);
	if (!append_styles_to.getElementById(style_sheet_id)) {
		const style = element('style');
		style.id = style_sheet_id;
		style.textContent = styles;
		append_stylesheet(append_styles_to, style);
	}
}

/**
 * @param {Node} node
 * @returns {ShadowRoot | Document}
 */
function get_root_for_style(node) {
	if (!node) return document;
	const root = node.getRootNode ? node.getRootNode() : node.ownerDocument;
	if (root && /** @type {ShadowRoot} */ (root).host) {
		return /** @type {ShadowRoot} */ (root);
	}
	return node.ownerDocument;
}

/**
 * @param {ShadowRoot | Document} node
 * @param {HTMLStyleElement} style
 * @returns {CSSStyleSheet}
 */
function append_stylesheet(node, style) {
	append(/** @type {Document} */ (node).head || node, style);
	return style.sheet;
}

/**
 * @param {Node} target
 * @param {Node} node
 * @param {Node} [anchor]
 * @returns {void}
 */
function insert(target, node, anchor) {
	target.insertBefore(node, anchor || null);
}

/**
 * @param {Node} node
 * @returns {void}
 */
function detach(node) {
	if (node.parentNode) {
		node.parentNode.removeChild(node);
	}
}

/**
 * @returns {void} */
function destroy_each(iterations, detaching) {
	for (let i = 0; i < iterations.length; i += 1) {
		if (iterations[i]) iterations[i].d(detaching);
	}
}

/**
 * @template {keyof HTMLElementTagNameMap} K
 * @param {K} name
 * @returns {HTMLElementTagNameMap[K]}
 */
function element(name) {
	return document.createElement(name);
}

/**
 * @param {string} data
 * @returns {Text}
 */
function text(data) {
	return document.createTextNode(data);
}

/**
 * @returns {Text} */
function space() {
	return text(' ');
}

/**
 * @returns {Text} */
function empty() {
	return text('');
}

/**
 * @param {EventTarget} node
 * @param {string} event
 * @param {EventListenerOrEventListenerObject} handler
 * @param {boolean | AddEventListenerOptions | EventListenerOptions} [options]
 * @returns {() => void}
 */
function listen(node, event, handler, options) {
	node.addEventListener(event, handler, options);
	return () => node.removeEventListener(event, handler, options);
}

/**
 * @param {Element} node
 * @param {string} attribute
 * @param {string} [value]
 * @returns {void}
 */
function attr(node, attribute, value) {
	if (value == null) node.removeAttribute(attribute);
	else if (node.getAttribute(attribute) !== value) node.setAttribute(attribute, value);
}

/**
 * @param {Element} element
 * @returns {ChildNode[]}
 */
function children(element) {
	return Array.from(element.childNodes);
}

/**
 * @param {Text} text
 * @param {unknown} data
 * @returns {void}
 */
function set_data(text, data) {
	data = '' + data;
	if (text.data === data) return;
	text.data = /** @type {string} */ (data);
}

/**
 * @returns {void} */
function set_style(node, key, value, important) {
	if (value == null) {
		node.style.removeProperty(key);
	} else {
		node.style.setProperty(key, value, '');
	}
}

/**
 * @returns {void} */
function toggle_class(element, name, toggle) {
	// The `!!` is required because an `undefined` flag means flipping the current state.
	element.classList.toggle(name, !!toggle);
}

/**
 * @typedef {Node & {
 * 	claim_order?: number;
 * 	hydrate_init?: true;
 * 	actual_end_child?: NodeEx;
 * 	childNodes: NodeListOf<NodeEx>;
 * }} NodeEx
 */

/** @typedef {ChildNode & NodeEx} ChildNodeEx */

/** @typedef {NodeEx & { claim_order: number }} NodeEx2 */

/**
 * @typedef {ChildNodeEx[] & {
 * 	claim_info?: {
 * 		last_index: number;
 * 		total_claimed: number;
 * 	};
 * }} ChildNodeArray
 */

let current_component;

/** @returns {void} */
function set_current_component(component) {
	current_component = component;
}

function get_current_component() {
	if (!current_component) throw new Error('Function called outside component initialization');
	return current_component;
}

/**
 * The `onMount` function schedules a callback to run as soon as the component has been mounted to the DOM.
 * It must be called during the component's initialisation (but doesn't need to live *inside* the component;
 * it can be called from an external module).
 *
 * If a function is returned _synchronously_ from `onMount`, it will be called when the component is unmounted.
 *
 * `onMount` does not run inside a [server-side component](https://svelte.dev/docs#run-time-server-side-component-api).
 *
 * https://svelte.dev/docs/svelte#onmount
 * @template T
 * @param {() => import('./private.js').NotFunction<T> | Promise<import('./private.js').NotFunction<T>> | (() => any)} fn
 * @returns {void}
 */
function onMount(fn) {
	get_current_component().$$.on_mount.push(fn);
}

/**
 * Schedules a callback to run immediately before the component is unmounted.
 *
 * Out of `onMount`, `beforeUpdate`, `afterUpdate` and `onDestroy`, this is the
 * only one that runs inside a server-side component.
 *
 * https://svelte.dev/docs/svelte#ondestroy
 * @param {() => any} fn
 * @returns {void}
 */
function onDestroy(fn) {
	get_current_component().$$.on_destroy.push(fn);
}

const dirty_components = [];
const binding_callbacks = [];

let render_callbacks = [];

const flush_callbacks = [];

const resolved_promise = /* @__PURE__ */ Promise.resolve();

let update_scheduled = false;

/** @returns {void} */
function schedule_update() {
	if (!update_scheduled) {
		update_scheduled = true;
		resolved_promise.then(flush);
	}
}

/** @returns {void} */
function add_render_callback(fn) {
	render_callbacks.push(fn);
}

// flush() calls callbacks in this order:
// 1. All beforeUpdate callbacks, in order: parents before children
// 2. All bind:this callbacks, in reverse order: children before parents.
// 3. All afterUpdate callbacks, in order: parents before children. EXCEPT
//    for afterUpdates called during the initial onMount, which are called in
//    reverse order: children before parents.
// Since callbacks might update component values, which could trigger another
// call to flush(), the following steps guard against this:
// 1. During beforeUpdate, any updated components will be added to the
//    dirty_components array and will cause a reentrant call to flush(). Because
//    the flush index is kept outside the function, the reentrant call will pick
//    up where the earlier call left off and go through all dirty components. The
//    current_component value is saved and restored so that the reentrant call will
//    not interfere with the "parent" flush() call.
// 2. bind:this callbacks cannot trigger new flush() calls.
// 3. During afterUpdate, any updated components will NOT have their afterUpdate
//    callback called a second time; the seen_callbacks set, outside the flush()
//    function, guarantees this behavior.
const seen_callbacks = new Set();

let flushidx = 0; // Do *not* move this inside the flush() function

/** @returns {void} */
function flush() {
	// Do not reenter flush while dirty components are updated, as this can
	// result in an infinite loop. Instead, let the inner flush handle it.
	// Reentrancy is ok afterwards for bindings etc.
	if (flushidx !== 0) {
		return;
	}
	const saved_component = current_component;
	do {
		// first, call beforeUpdate functions
		// and update components
		try {
			while (flushidx < dirty_components.length) {
				const component = dirty_components[flushidx];
				flushidx++;
				set_current_component(component);
				update(component.$$);
			}
		} catch (e) {
			// reset dirty state to not end up in a deadlocked state and then rethrow
			dirty_components.length = 0;
			flushidx = 0;
			throw e;
		}
		set_current_component(null);
		dirty_components.length = 0;
		flushidx = 0;
		while (binding_callbacks.length) binding_callbacks.pop()();
		// then, once components are updated, call
		// afterUpdate functions. This may cause
		// subsequent updates...
		for (let i = 0; i < render_callbacks.length; i += 1) {
			const callback = render_callbacks[i];
			if (!seen_callbacks.has(callback)) {
				// ...so guard against infinite loops
				seen_callbacks.add(callback);
				callback();
			}
		}
		render_callbacks.length = 0;
	} while (dirty_components.length);
	while (flush_callbacks.length) {
		flush_callbacks.pop()();
	}
	update_scheduled = false;
	seen_callbacks.clear();
	set_current_component(saved_component);
}

/** @returns {void} */
function update($$) {
	if ($$.fragment !== null) {
		$$.update();
		run_all($$.before_update);
		const dirty = $$.dirty;
		$$.dirty = [-1];
		$$.fragment && $$.fragment.p($$.ctx, dirty);
		$$.after_update.forEach(add_render_callback);
	}
}

/**
 * Useful for example to execute remaining `afterUpdate` callbacks before executing `destroy`.
 * @param {Function[]} fns
 * @returns {void}
 */
function flush_render_callbacks(fns) {
	const filtered = [];
	const targets = [];
	render_callbacks.forEach((c) => (fns.indexOf(c) === -1 ? filtered.push(c) : targets.push(c)));
	targets.forEach((c) => c());
	render_callbacks = filtered;
}

const outroing = new Set();

/**
 * @param {import('./private.js').Fragment} block
 * @param {0 | 1} [local]
 * @returns {void}
 */
function transition_in(block, local) {
	if (block && block.i) {
		outroing.delete(block);
		block.i(local);
	}
}

/** @typedef {1} INTRO */
/** @typedef {0} OUTRO */
/** @typedef {{ direction: 'in' | 'out' | 'both' }} TransitionOptions */
/** @typedef {(node: Element, params: any, options: TransitionOptions) => import('../transition/public.js').TransitionConfig} TransitionFn */

/**
 * @typedef {Object} Outro
 * @property {number} r
 * @property {Function[]} c
 * @property {Object} p
 */

/**
 * @typedef {Object} PendingProgram
 * @property {number} start
 * @property {INTRO|OUTRO} b
 * @property {Outro} [group]
 */

/**
 * @typedef {Object} Program
 * @property {number} a
 * @property {INTRO|OUTRO} b
 * @property {1|-1} d
 * @property {number} duration
 * @property {number} start
 * @property {number} end
 * @property {Outro} [group]
 */

// general each functions:

function ensure_array_like(array_like_or_iterator) {
	return array_like_or_iterator?.length !== undefined
		? array_like_or_iterator
		: Array.from(array_like_or_iterator);
}

// keyed each functions:

/** @returns {void} */
function destroy_block(block, lookup) {
	block.d(1);
	lookup.delete(block.key);
}

/** @returns {any[]} */
function update_keyed_each(
	old_blocks,
	dirty,
	get_key,
	dynamic,
	ctx,
	list,
	lookup,
	node,
	destroy,
	create_each_block,
	next,
	get_context
) {
	let o = old_blocks.length;
	let n = list.length;
	let i = o;
	const old_indexes = {};
	while (i--) old_indexes[old_blocks[i].key] = i;
	const new_blocks = [];
	const new_lookup = new Map();
	const deltas = new Map();
	const updates = [];
	i = n;
	while (i--) {
		const child_ctx = get_context(ctx, list, i);
		const key = get_key(child_ctx);
		let block = lookup.get(key);
		if (!block) {
			block = create_each_block(key, child_ctx);
			block.c();
		} else {
			// defer updates until all the DOM shuffling is done
			updates.push(() => block.p(child_ctx, dirty));
		}
		new_lookup.set(key, (new_blocks[i] = block));
		if (key in old_indexes) deltas.set(key, Math.abs(i - old_indexes[key]));
	}
	const will_move = new Set();
	const did_move = new Set();
	/** @returns {void} */
	function insert(block) {
		transition_in(block, 1);
		block.m(node, next);
		lookup.set(block.key, block);
		next = block.first;
		n--;
	}
	while (o && n) {
		const new_block = new_blocks[n - 1];
		const old_block = old_blocks[o - 1];
		const new_key = new_block.key;
		const old_key = old_block.key;
		if (new_block === old_block) {
			// do nothing
			next = new_block.first;
			o--;
			n--;
		} else if (!new_lookup.has(old_key)) {
			// remove old block
			destroy(old_block, lookup);
			o--;
		} else if (!lookup.has(new_key) || will_move.has(new_key)) {
			insert(new_block);
		} else if (did_move.has(old_key)) {
			o--;
		} else if (deltas.get(new_key) > deltas.get(old_key)) {
			did_move.add(new_key);
			insert(new_block);
		} else {
			will_move.add(old_key);
			o--;
		}
	}
	while (o--) {
		const old_block = old_blocks[o];
		if (!new_lookup.has(old_block.key)) destroy(old_block, lookup);
	}
	while (n) insert(new_blocks[n - 1]);
	run_all(updates);
	return new_blocks;
}

/** @returns {void} */
function mount_component(component, target, anchor) {
	const { fragment, after_update } = component.$$;
	fragment && fragment.m(target, anchor);
	// onMount happens before the initial afterUpdate
	add_render_callback(() => {
		const new_on_destroy = component.$$.on_mount.map(run).filter(is_function);
		// if the component was destroyed immediately
		// it will update the `$$.on_destroy` reference to `null`.
		// the destructured on_destroy may still reference to the old array
		if (component.$$.on_destroy) {
			component.$$.on_destroy.push(...new_on_destroy);
		} else {
			// Edge case - component was destroyed immediately,
			// most likely as a result of a binding initialising
			run_all(new_on_destroy);
		}
		component.$$.on_mount = [];
	});
	after_update.forEach(add_render_callback);
}

/** @returns {void} */
function destroy_component(component, detaching) {
	const $$ = component.$$;
	if ($$.fragment !== null) {
		flush_render_callbacks($$.after_update);
		run_all($$.on_destroy);
		$$.fragment && $$.fragment.d(detaching);
		// TODO null out other refs, including component.$$ (but need to
		// preserve final state?)
		$$.on_destroy = $$.fragment = null;
		$$.ctx = [];
	}
}

/** @returns {void} */
function make_dirty(component, i) {
	if (component.$$.dirty[0] === -1) {
		dirty_components.push(component);
		schedule_update();
		component.$$.dirty.fill(0);
	}
	component.$$.dirty[(i / 31) | 0] |= 1 << i % 31;
}

// TODO: Document the other params
/**
 * @param {SvelteComponent} component
 * @param {import('./public.js').ComponentConstructorOptions} options
 *
 * @param {import('./utils.js')['not_equal']} not_equal Used to compare props and state values.
 * @param {(target: Element | ShadowRoot) => void} [append_styles] Function that appends styles to the DOM when the component is first initialised.
 * This will be the `add_css` function from the compiled component.
 *
 * @returns {void}
 */
function init(
	component,
	options,
	instance,
	create_fragment,
	not_equal,
	props,
	append_styles = null,
	dirty = [-1]
) {
	const parent_component = current_component;
	set_current_component(component);
	/** @type {import('./private.js').T$$} */
	const $$ = (component.$$ = {
		fragment: null,
		ctx: [],
		// state
		props,
		update: noop,
		not_equal,
		bound: blank_object(),
		// lifecycle
		on_mount: [],
		on_destroy: [],
		on_disconnect: [],
		before_update: [],
		after_update: [],
		context: new Map(options.context || (parent_component ? parent_component.$$.context : [])),
		// everything else
		callbacks: blank_object(),
		dirty,
		skip_bound: false,
		root: options.target || parent_component.$$.root
	});
	append_styles && append_styles($$.root);
	let ready = false;
	$$.ctx = instance
		? instance(component, options.props || {}, (i, ret, ...rest) => {
				const value = rest.length ? rest[0] : ret;
				if ($$.ctx && not_equal($$.ctx[i], ($$.ctx[i] = value))) {
					if (!$$.skip_bound && $$.bound[i]) $$.bound[i](value);
					if (ready) make_dirty(component, i);
				}
				return ret;
		  })
		: [];
	$$.update();
	ready = true;
	run_all($$.before_update);
	// `false` as a special case of no DOM component
	$$.fragment = create_fragment ? create_fragment($$.ctx) : false;
	if (options.target) {
		if (options.hydrate) {
			// TODO: what is the correct type here?
			// @ts-expect-error
			const nodes = children(options.target);
			$$.fragment && $$.fragment.l(nodes);
			nodes.forEach(detach);
		} else {
			// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
			$$.fragment && $$.fragment.c();
		}
		if (options.intro) transition_in(component.$$.fragment);
		mount_component(component, options.target, options.anchor);
		flush();
	}
	set_current_component(parent_component);
}

/**
 * Base class for Svelte components. Used when dev=false.
 *
 * @template {Record<string, any>} [Props=any]
 * @template {Record<string, any>} [Events=any]
 */
class SvelteComponent {
	/**
	 * ### PRIVATE API
	 *
	 * Do not use, may change at any time
	 *
	 * @type {any}
	 */
	$$ = undefined;
	/**
	 * ### PRIVATE API
	 *
	 * Do not use, may change at any time
	 *
	 * @type {any}
	 */
	$$set = undefined;

	/** @returns {void} */
	$destroy() {
		destroy_component(this, 1);
		this.$destroy = noop;
	}

	/**
	 * @template {Extract<keyof Events, string>} K
	 * @param {K} type
	 * @param {((e: Events[K]) => void) | null | undefined} callback
	 * @returns {() => void}
	 */
	$on(type, callback) {
		if (!is_function(callback)) {
			return noop;
		}
		const callbacks = this.$$.callbacks[type] || (this.$$.callbacks[type] = []);
		callbacks.push(callback);
		return () => {
			const index = callbacks.indexOf(callback);
			if (index !== -1) callbacks.splice(index, 1);
		};
	}

	/**
	 * @param {Partial<Props>} props
	 * @returns {void}
	 */
	$set(props) {
		if (this.$$set && !is_empty(props)) {
			this.$$.skip_bound = true;
			this.$$set(props);
			this.$$.skip_bound = false;
		}
	}
}

/**
 * @typedef {Object} CustomElementPropDefinition
 * @property {string} [attribute]
 * @property {boolean} [reflect]
 * @property {'String'|'Boolean'|'Number'|'Array'|'Object'} [type]
 */

// generated during release, do not modify

const PUBLIC_VERSION = '4';

if (typeof window !== 'undefined')
	// @ts-ignore
	(window.__svelte || (window.__svelte = { v: new Set() })).v.add(PUBLIC_VERSION);

/**
 * @module constants
 * @summary Useful constants
 * @description
 * Collection of useful date constants.
 *
 * The constants could be imported from `date-fns/constants`:
 *
 * ```ts
 * import { maxTime, minTime } from "./constants/date-fns/constants";
 *
 * function isAllowedTime(time) {
 *   return time <= maxTime && time >= minTime;
 * }
 * ```
 */


/**
 * @constant
 * @name minutesInMonth
 * @summary Minutes in 1 month.
 */
const minutesInMonth = 43200;

/**
 * @constant
 * @name minutesInDay
 * @summary Minutes in 1 day.
 */
const minutesInDay = 1440;

/**
 * @constant
 * @name constructFromSymbol
 * @summary Symbol enabling Date extensions to inherit properties from the reference date.
 *
 * The symbol is used to enable the `constructFrom` function to construct a date
 * using a reference date and a value. It allows to transfer extra properties
 * from the reference date to the new date. It's useful for extensions like
 * [`TZDate`](https://github.com/date-fns/tz) that accept a time zone as
 * a constructor argument.
 */
const constructFromSymbol = Symbol.for("constructDateFrom");

/**
 * @name constructFrom
 * @category Generic Helpers
 * @summary Constructs a date using the reference date and the value
 *
 * @description
 * The function constructs a new date using the constructor from the reference
 * date and the given value. It helps to build generic functions that accept
 * date extensions.
 *
 * It defaults to `Date` if the passed reference date is a number or a string.
 *
 * Starting from v3.7.0, it allows to construct a date using `[Symbol.for("constructDateFrom")]`
 * enabling to transfer extra properties from the reference date to the new date.
 * It's useful for extensions like [`TZDate`](https://github.com/date-fns/tz)
 * that accept a time zone as a constructor argument.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 *
 * @param date - The reference date to take constructor from
 * @param value - The value to create the date
 *
 * @returns Date initialized using the given date and value
 *
 * @example
 * import { constructFrom } from "./constructFrom/date-fns";
 *
 * // A function that clones a date preserving the original type
 * function cloneDate<DateType extends Date>(date: DateType): DateType {
 *   return constructFrom(
 *     date, // Use constructor from the given date
 *     date.getTime() // Use the date value to create a new date
 *   );
 * }
 */
function constructFrom(date, value) {
  if (typeof date === "function") return date(value);

  if (date && typeof date === "object" && constructFromSymbol in date)
    return date[constructFromSymbol](value);

  if (date instanceof Date) return new date.constructor(value);

  return new Date(value);
}

/**
 * @name toDate
 * @category Common Helpers
 * @summary Convert the given argument to an instance of Date.
 *
 * @description
 * Convert the given argument to an instance of Date.
 *
 * If the argument is an instance of Date, the function returns its clone.
 *
 * If the argument is a number, it is treated as a timestamp.
 *
 * If the argument is none of the above, the function returns Invalid Date.
 *
 * Starting from v3.7.0, it clones a date using `[Symbol.for("constructDateFrom")]`
 * enabling to transfer extra properties from the reference date to the new date.
 * It's useful for extensions like [`TZDate`](https://github.com/date-fns/tz)
 * that accept a time zone as a constructor argument.
 *
 * **Note**: *all* Date arguments passed to any *date-fns* function is processed by `toDate`.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param argument - The value to convert
 *
 * @returns The parsed date in the local time zone
 *
 * @example
 * // Clone the date:
 * const result = toDate(new Date(2014, 1, 11, 11, 30, 30))
 * //=> Tue Feb 11 2014 11:30:30
 *
 * @example
 * // Convert the timestamp to date:
 * const result = toDate(1392098430000)
 * //=> Tue Feb 11 2014 11:30:30
 */
function toDate(argument, context) {
  // [TODO] Get rid of `toDate` or `constructFrom`?
  return constructFrom(argument, argument);
}

let defaultOptions = {};

function getDefaultOptions() {
  return defaultOptions;
}

/**
 * Google Chrome as of 67.0.3396.87 introduced timezones with offset that includes seconds.
 * They usually appear for dates that denote time before the timezones were introduced
 * (e.g. for 'Europe/Prague' timezone the offset is GMT+00:57:44 before 1 October 1891
 * and GMT+01:00:00 after that date)
 *
 * Date#getTimezoneOffset returns the offset in minutes and would return 57 for the example above,
 * which would lead to incorrect calculations.
 *
 * This function returns the timezone offset in milliseconds that takes seconds in account.
 */
function getTimezoneOffsetInMilliseconds(date) {
  const _date = toDate(date);
  const utcDate = new Date(
    Date.UTC(
      _date.getFullYear(),
      _date.getMonth(),
      _date.getDate(),
      _date.getHours(),
      _date.getMinutes(),
      _date.getSeconds(),
      _date.getMilliseconds(),
    ),
  );
  utcDate.setUTCFullYear(_date.getFullYear());
  return +date - +utcDate;
}

function normalizeDates(context, ...dates) {
  const normalize = constructFrom.bind(
    null,
    context || dates.find((date) => typeof date === "object"),
  );
  return dates.map(normalize);
}

/**
 * @name compareAsc
 * @category Common Helpers
 * @summary Compare the two dates and return -1, 0 or 1.
 *
 * @description
 * Compare the two dates and return 1 if the first date is after the second,
 * -1 if the first date is before the second or 0 if dates are equal.
 *
 * @param dateLeft - The first date to compare
 * @param dateRight - The second date to compare
 *
 * @returns The result of the comparison
 *
 * @example
 * // Compare 11 February 1987 and 10 July 1989:
 * const result = compareAsc(new Date(1987, 1, 11), new Date(1989, 6, 10))
 * //=> -1
 *
 * @example
 * // Sort the array of dates:
 * const result = [
 *   new Date(1995, 6, 2),
 *   new Date(1987, 1, 11),
 *   new Date(1989, 6, 10)
 * ].sort(compareAsc)
 * //=> [
 * //   Wed Feb 11 1987 00:00:00,
 * //   Mon Jul 10 1989 00:00:00,
 * //   Sun Jul 02 1995 00:00:00
 * // ]
 */
function compareAsc(dateLeft, dateRight) {
  const diff = +toDate(dateLeft) - +toDate(dateRight);

  if (diff < 0) return -1;
  else if (diff > 0) return 1;

  // Return 0 if diff is 0; return NaN if diff is NaN
  return diff;
}

/**
 * @name constructNow
 * @category Generic Helpers
 * @summary Constructs a new current date using the passed value constructor.
 * @pure false
 *
 * @description
 * The function constructs a new current date using the constructor from
 * the reference date. It helps to build generic functions that accept date
 * extensions and use the current date.
 *
 * It defaults to `Date` if the passed reference date is a number or a string.
 *
 * @param date - The reference date to take constructor from
 *
 * @returns Current date initialized using the given date constructor
 *
 * @example
 * import { constructNow, isSameDay } from 'date-fns'
 *
 * function isToday<DateType extends Date>(
 *   date: DateArg<DateType>,
 * ): boolean {
 *   // If we were to use `new Date()` directly, the function would  behave
 *   // differently in different timezones and return false for the same date.
 *   return isSameDay(date, constructNow(date));
 * }
 */
function constructNow(date) {
  return constructFrom(date, Date.now());
}

/**
 * The {@link differenceInCalendarMonths} function options.
 */

/**
 * @name differenceInCalendarMonths
 * @category Month Helpers
 * @summary Get the number of calendar months between the given dates.
 *
 * @description
 * Get the number of calendar months between the given dates.
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 * @param options - An object with options
 *
 * @returns The number of calendar months
 *
 * @example
 * // How many calendar months are between 31 January 2014 and 1 September 2014?
 * const result = differenceInCalendarMonths(
 *   new Date(2014, 8, 1),
 *   new Date(2014, 0, 31)
 * )
 * //=> 8
 */
function differenceInCalendarMonths(laterDate, earlierDate, options) {
  const [laterDate_, earlierDate_] = normalizeDates(
    options?.in,
    laterDate,
    earlierDate,
  );

  const yearsDiff = laterDate_.getFullYear() - earlierDate_.getFullYear();
  const monthsDiff = laterDate_.getMonth() - earlierDate_.getMonth();

  return yearsDiff * 12 + monthsDiff;
}

function getRoundingMethod(method) {
  return (number) => {
    const round = method ? Math[method] : Math.trunc;
    const result = round(number);
    // Prevent negative zero
    return result === 0 ? 0 : result;
  };
}

/**
 * @name differenceInMilliseconds
 * @category Millisecond Helpers
 * @summary Get the number of milliseconds between the given dates.
 *
 * @description
 * Get the number of milliseconds between the given dates.
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 *
 * @returns The number of milliseconds
 *
 * @example
 * // How many milliseconds are between
 * // 2 July 2014 12:30:20.600 and 2 July 2014 12:30:21.700?
 * const result = differenceInMilliseconds(
 *   new Date(2014, 6, 2, 12, 30, 21, 700),
 *   new Date(2014, 6, 2, 12, 30, 20, 600)
 * )
 * //=> 1100
 */
function differenceInMilliseconds(laterDate, earlierDate) {
  return +toDate(laterDate) - +toDate(earlierDate);
}

/**
 * The {@link endOfDay} function options.
 */

/**
 * @name endOfDay
 * @category Day Helpers
 * @summary Return the end of a day for the given date.
 *
 * @description
 * Return the end of a day for the given date.
 * The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The end of a day
 *
 * @example
 * // The end of a day for 2 September 2014 11:55:00:
 * const result = endOfDay(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 02 2014 23:59:59.999
 */
function endOfDay(date, options) {
  const _date = toDate(date);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

/**
 * The {@link endOfMonth} function options.
 */

/**
 * @name endOfMonth
 * @category Month Helpers
 * @summary Return the end of a month for the given date.
 *
 * @description
 * Return the end of a month for the given date.
 * The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - An object with options
 *
 * @returns The end of a month
 *
 * @example
 * // The end of a month for 2 September 2014 11:55:00:
 * const result = endOfMonth(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Sep 30 2014 23:59:59.999
 */
function endOfMonth(date, options) {
  const _date = toDate(date);
  const month = _date.getMonth();
  _date.setFullYear(_date.getFullYear(), month + 1, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

/**
 * @name isLastDayOfMonth
 * @category Month Helpers
 * @summary Is the given date the last day of a month?
 *
 * @description
 * Is the given date the last day of a month?
 *
 * @param date - The date to check
 * @param options - An object with options
 *
 * @returns The date is the last day of a month
 *
 * @example
 * // Is 28 February 2014 the last day of a month?
 * const result = isLastDayOfMonth(new Date(2014, 1, 28))
 * //=> true
 */
function isLastDayOfMonth(date, options) {
  const _date = toDate(date);
  return +endOfDay(_date) === +endOfMonth(_date);
}

/**
 * The {@link differenceInMonths} function options.
 */

/**
 * @name differenceInMonths
 * @category Month Helpers
 * @summary Get the number of full months between the given dates.
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 * @param options - An object with options
 *
 * @returns The number of full months
 *
 * @example
 * // How many full months are between 31 January 2014 and 1 September 2014?
 * const result = differenceInMonths(new Date(2014, 8, 1), new Date(2014, 0, 31))
 * //=> 7
 */
function differenceInMonths(laterDate, earlierDate, options) {
  const [laterDate_, workingLaterDate, earlierDate_] = normalizeDates(
    options?.in,
    laterDate,
    laterDate,
    earlierDate,
  );

  const sign = compareAsc(workingLaterDate, earlierDate_);
  const difference = Math.abs(
    differenceInCalendarMonths(workingLaterDate, earlierDate_),
  );

  if (difference < 1) return 0;

  if (workingLaterDate.getMonth() === 1 && workingLaterDate.getDate() > 27)
    workingLaterDate.setDate(30);

  workingLaterDate.setMonth(workingLaterDate.getMonth() - sign * difference);

  let isLastMonthNotFull = compareAsc(workingLaterDate, earlierDate_) === -sign;

  if (
    isLastDayOfMonth(laterDate_) &&
    difference === 1 &&
    compareAsc(laterDate_, earlierDate_) === 1
  ) {
    isLastMonthNotFull = false;
  }

  const result = sign * (difference - +isLastMonthNotFull);
  return result === 0 ? 0 : result;
}

/**
 * The {@link differenceInSeconds} function options.
 */

/**
 * @name differenceInSeconds
 * @category Second Helpers
 * @summary Get the number of seconds between the given dates.
 *
 * @description
 * Get the number of seconds between the given dates.
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 * @param options - An object with options.
 *
 * @returns The number of seconds
 *
 * @example
 * // How many seconds are between
 * // 2 July 2014 12:30:07.999 and 2 July 2014 12:30:20.000?
 * const result = differenceInSeconds(
 *   new Date(2014, 6, 2, 12, 30, 20, 0),
 *   new Date(2014, 6, 2, 12, 30, 7, 999)
 * )
 * //=> 12
 */
function differenceInSeconds(laterDate, earlierDate, options) {
  const diff = differenceInMilliseconds(laterDate, earlierDate) / 1000;
  return getRoundingMethod(options?.roundingMethod)(diff);
}

const formatDistanceLocale = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds",
  },

  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds",
  },

  halfAMinute: "half a minute",

  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes",
  },

  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes",
  },

  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours",
  },

  xHours: {
    one: "1 hour",
    other: "{{count}} hours",
  },

  xDays: {
    one: "1 day",
    other: "{{count}} days",
  },

  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks",
  },

  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks",
  },

  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months",
  },

  xMonths: {
    one: "1 month",
    other: "{{count}} months",
  },

  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years",
  },

  xYears: {
    one: "1 year",
    other: "{{count}} years",
  },

  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years",
  },

  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years",
  },
};

const formatDistance$1 = (token, count, options) => {
  let result;

  const tokenValue = formatDistanceLocale[token];
  if (typeof tokenValue === "string") {
    result = tokenValue;
  } else if (count === 1) {
    result = tokenValue.one;
  } else {
    result = tokenValue.other.replace("{{count}}", count.toString());
  }

  if (options?.addSuffix) {
    if (options.comparison && options.comparison > 0) {
      return "in " + result;
    } else {
      return result + " ago";
    }
  }

  return result;
};

function buildFormatLongFn(args) {
  return (options = {}) => {
    // TODO: Remove String()
    const width = options.width ? String(options.width) : args.defaultWidth;
    const format = args.formats[width] || args.formats[args.defaultWidth];
    return format;
  };
}

const dateFormats = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy",
};

const timeFormats = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a",
};

const dateTimeFormats = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}",
};

const formatLong = {
  date: buildFormatLongFn({
    formats: dateFormats,
    defaultWidth: "full",
  }),

  time: buildFormatLongFn({
    formats: timeFormats,
    defaultWidth: "full",
  }),

  dateTime: buildFormatLongFn({
    formats: dateTimeFormats,
    defaultWidth: "full",
  }),
};

const formatRelativeLocale = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P",
};

const formatRelative = (token, _date, _baseDate, _options) =>
  formatRelativeLocale[token];

/**
 * The localize function argument callback which allows to convert raw value to
 * the actual type.
 *
 * @param value - The value to convert
 *
 * @returns The converted value
 */

/**
 * The map of localized values for each width.
 */

/**
 * The index type of the locale unit value. It types conversion of units of
 * values that don't start at 0 (i.e. quarters).
 */

/**
 * Converts the unit value to the tuple of values.
 */

/**
 * The tuple of localized era values. The first element represents BC,
 * the second element represents AD.
 */

/**
 * The tuple of localized quarter values. The first element represents Q1.
 */

/**
 * The tuple of localized day values. The first element represents Sunday.
 */

/**
 * The tuple of localized month values. The first element represents January.
 */

function buildLocalizeFn(args) {
  return (value, options) => {
    const context = options?.context ? String(options.context) : "standalone";

    let valuesArray;
    if (context === "formatting" && args.formattingValues) {
      const defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
      const width = options?.width ? String(options.width) : defaultWidth;

      valuesArray =
        args.formattingValues[width] || args.formattingValues[defaultWidth];
    } else {
      const defaultWidth = args.defaultWidth;
      const width = options?.width ? String(options.width) : args.defaultWidth;

      valuesArray = args.values[width] || args.values[defaultWidth];
    }
    const index = args.argumentCallback ? args.argumentCallback(value) : value;

    // @ts-expect-error - For some reason TypeScript just don't want to match it, no matter how hard we try. I challenge you to try to remove it!
    return valuesArray[index];
  };
}

const eraValues = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"],
};

const quarterValues = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"],
};

// Note: in English, the names of days of the week and months are capitalized.
// If you are making a new locale based on this one, check if the same is true for the language you're working on.
// Generally, formatted dates should look like they are in the middle of a sentence,
// e.g. in Spanish language the weekdays and months should be in the lowercase.
const monthValues = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],

  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

const dayValues = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
};

const dayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night",
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night",
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night",
  },
};

const formattingDayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night",
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night",
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night",
  },
};

const ordinalNumber = (dirtyNumber, _options) => {
  const number = Number(dirtyNumber);

  // If ordinal numbers depend on context, for example,
  // if they are different for different grammatical genders,
  // use `options.unit`.
  //
  // `unit` can be 'year', 'quarter', 'month', 'week', 'date', 'dayOfYear',
  // 'day', 'hour', 'minute', 'second'.

  const rem100 = number % 100;
  if (rem100 > 20 || rem100 < 10) {
    switch (rem100 % 10) {
      case 1:
        return number + "st";
      case 2:
        return number + "nd";
      case 3:
        return number + "rd";
    }
  }
  return number + "th";
};

const localize = {
  ordinalNumber,

  era: buildLocalizeFn({
    values: eraValues,
    defaultWidth: "wide",
  }),

  quarter: buildLocalizeFn({
    values: quarterValues,
    defaultWidth: "wide",
    argumentCallback: (quarter) => quarter - 1,
  }),

  month: buildLocalizeFn({
    values: monthValues,
    defaultWidth: "wide",
  }),

  day: buildLocalizeFn({
    values: dayValues,
    defaultWidth: "wide",
  }),

  dayPeriod: buildLocalizeFn({
    values: dayPeriodValues,
    defaultWidth: "wide",
    formattingValues: formattingDayPeriodValues,
    defaultFormattingWidth: "wide",
  }),
};

function buildMatchFn(args) {
  return (string, options = {}) => {
    const width = options.width;

    const matchPattern =
      (width && args.matchPatterns[width]) ||
      args.matchPatterns[args.defaultMatchWidth];
    const matchResult = string.match(matchPattern);

    if (!matchResult) {
      return null;
    }
    const matchedString = matchResult[0];

    const parsePatterns =
      (width && args.parsePatterns[width]) ||
      args.parsePatterns[args.defaultParseWidth];

    const key = Array.isArray(parsePatterns)
      ? findIndex(parsePatterns, (pattern) => pattern.test(matchedString))
      : // [TODO] -- I challenge you to fix the type
        findKey(parsePatterns, (pattern) => pattern.test(matchedString));

    let value;

    value = args.valueCallback ? args.valueCallback(key) : key;
    value = options.valueCallback
      ? // [TODO] -- I challenge you to fix the type
        options.valueCallback(value)
      : value;

    const rest = string.slice(matchedString.length);

    return { value, rest };
  };
}

function findKey(object, predicate) {
  for (const key in object) {
    if (
      Object.prototype.hasOwnProperty.call(object, key) &&
      predicate(object[key])
    ) {
      return key;
    }
  }
  return undefined;
}

function findIndex(array, predicate) {
  for (let key = 0; key < array.length; key++) {
    if (predicate(array[key])) {
      return key;
    }
  }
  return undefined;
}

function buildMatchPatternFn(args) {
  return (string, options = {}) => {
    const matchResult = string.match(args.matchPattern);
    if (!matchResult) return null;
    const matchedString = matchResult[0];

    const parseResult = string.match(args.parsePattern);
    if (!parseResult) return null;
    let value = args.valueCallback
      ? args.valueCallback(parseResult[0])
      : parseResult[0];

    // [TODO] I challenge you to fix the type
    value = options.valueCallback ? options.valueCallback(value) : value;

    const rest = string.slice(matchedString.length);

    return { value, rest };
  };
}

const matchOrdinalNumberPattern = /^(\d+)(th|st|nd|rd)?/i;
const parseOrdinalNumberPattern = /\d+/i;

const matchEraPatterns = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i,
};
const parseEraPatterns = {
  any: [/^b/i, /^(a|c)/i],
};

const matchQuarterPatterns = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i,
};
const parseQuarterPatterns = {
  any: [/1/i, /2/i, /3/i, /4/i],
};

const matchMonthPatterns = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
};
const parseMonthPatterns = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i,
  ],

  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i,
  ],
};

const matchDayPatterns = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
};
const parseDayPatterns = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
};

const matchDayPeriodPatterns = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
};
const parseDayPeriodPatterns = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i,
  },
};

const match = {
  ordinalNumber: buildMatchPatternFn({
    matchPattern: matchOrdinalNumberPattern,
    parsePattern: parseOrdinalNumberPattern,
    valueCallback: (value) => parseInt(value, 10),
  }),

  era: buildMatchFn({
    matchPatterns: matchEraPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseEraPatterns,
    defaultParseWidth: "any",
  }),

  quarter: buildMatchFn({
    matchPatterns: matchQuarterPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseQuarterPatterns,
    defaultParseWidth: "any",
    valueCallback: (index) => index + 1,
  }),

  month: buildMatchFn({
    matchPatterns: matchMonthPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseMonthPatterns,
    defaultParseWidth: "any",
  }),

  day: buildMatchFn({
    matchPatterns: matchDayPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseDayPatterns,
    defaultParseWidth: "any",
  }),

  dayPeriod: buildMatchFn({
    matchPatterns: matchDayPeriodPatterns,
    defaultMatchWidth: "any",
    parsePatterns: parseDayPeriodPatterns,
    defaultParseWidth: "any",
  }),
};

/**
 * @category Locales
 * @summary English locale (United States).
 * @language English
 * @iso-639-2 eng
 * @author Sasha Koss [@kossnocorp](https://github.com/kossnocorp)
 * @author Lesha Koss [@leshakoss](https://github.com/leshakoss)
 */
const enUS = {
  code: "en-US",
  formatDistance: formatDistance$1,
  formatLong: formatLong,
  formatRelative: formatRelative,
  localize: localize,
  match: match,
  options: {
    weekStartsOn: 0 /* Sunday */,
    firstWeekContainsDate: 1,
  },
};

/**
 * The {@link formatDistance} function options.
 */

/**
 * @name formatDistance
 * @category Common Helpers
 * @summary Return the distance between the given dates in words.
 *
 * @description
 * Return the distance between the given dates in words.
 *
 * | Distance between dates                                            | Result              |
 * |-------------------------------------------------------------------|---------------------|
 * | 0 ... 30 secs                                                     | less than a minute  |
 * | 30 secs ... 1 min 30 secs                                         | 1 minute            |
 * | 1 min 30 secs ... 44 mins 30 secs                                 | [2..44] minutes     |
 * | 44 mins ... 30 secs ... 89 mins 30 secs                           | about 1 hour        |
 * | 89 mins 30 secs ... 23 hrs 59 mins 30 secs                        | about [2..24] hours |
 * | 23 hrs 59 mins 30 secs ... 41 hrs 59 mins 30 secs                 | 1 day               |
 * | 41 hrs 59 mins 30 secs ... 29 days 23 hrs 59 mins 30 secs         | [2..30] days        |
 * | 29 days 23 hrs 59 mins 30 secs ... 44 days 23 hrs 59 mins 30 secs | about 1 month       |
 * | 44 days 23 hrs 59 mins 30 secs ... 59 days 23 hrs 59 mins 30 secs | about 2 months      |
 * | 59 days 23 hrs 59 mins 30 secs ... 1 yr                           | [2..12] months      |
 * | 1 yr ... 1 yr 3 months                                            | about 1 year        |
 * | 1 yr 3 months ... 1 yr 9 month s                                  | over 1 year         |
 * | 1 yr 9 months ... 2 yrs                                           | almost 2 years      |
 * | N yrs ... N yrs 3 months                                          | about N years       |
 * | N yrs 3 months ... N yrs 9 months                                 | over N years        |
 * | N yrs 9 months ... N+1 yrs                                        | almost N+1 years    |
 *
 * With `options.includeSeconds == true`:
 * | Distance between dates | Result               |
 * |------------------------|----------------------|
 * | 0 secs ... 5 secs      | less than 5 seconds  |
 * | 5 secs ... 10 secs     | less than 10 seconds |
 * | 10 secs ... 20 secs    | less than 20 seconds |
 * | 20 secs ... 40 secs    | half a minute        |
 * | 40 secs ... 60 secs    | less than a minute   |
 * | 60 secs ... 90 secs    | 1 minute             |
 *
 * @param laterDate - The date
 * @param earlierDate - The date to compare with
 * @param options - An object with options
 *
 * @returns The distance in words
 *
 * @throws `date` must not be Invalid Date
 * @throws `baseDate` must not be Invalid Date
 * @throws `options.locale` must contain `formatDistance` property
 *
 * @example
 * // What is the distance between 2 July 2014 and 1 January 2015?
 * const result = formatDistance(new Date(2014, 6, 2), new Date(2015, 0, 1))
 * //=> '6 months'
 *
 * @example
 * // What is the distance between 1 January 2015 00:00:15
 * // and 1 January 2015 00:00:00, including seconds?
 * const result = formatDistance(
 *   new Date(2015, 0, 1, 0, 0, 15),
 *   new Date(2015, 0, 1, 0, 0, 0),
 *   { includeSeconds: true }
 * )
 * //=> 'less than 20 seconds'
 *
 * @example
 * // What is the distance from 1 January 2016
 * // to 1 January 2015, with a suffix?
 * const result = formatDistance(new Date(2015, 0, 1), new Date(2016, 0, 1), {
 *   addSuffix: true
 * })
 * //=> 'about 1 year ago'
 *
 * @example
 * // What is the distance between 1 August 2016 and 1 January 2015 in Esperanto?
 * import { eoLocale } from 'date-fns/locale/eo'
 * const result = formatDistance(new Date(2016, 7, 1), new Date(2015, 0, 1), {
 *   locale: eoLocale
 * })
 * //=> 'pli ol 1 jaro'
 */
function formatDistance(laterDate, earlierDate, options) {
  const defaultOptions = getDefaultOptions();
  const locale = options?.locale ?? defaultOptions.locale ?? enUS;
  const minutesInAlmostTwoDays = 2520;

  const comparison = compareAsc(laterDate, earlierDate);

  if (isNaN(comparison)) throw new RangeError("Invalid time value");

  const localizeOptions = Object.assign({}, options, {
    addSuffix: options?.addSuffix,
    comparison: comparison,
  });

  const [laterDate_, earlierDate_] = normalizeDates(
    options?.in,
    ...(comparison > 0 ? [earlierDate, laterDate] : [laterDate, earlierDate]),
  );

  const seconds = differenceInSeconds(earlierDate_, laterDate_);
  const offsetInSeconds =
    (getTimezoneOffsetInMilliseconds(earlierDate_) -
      getTimezoneOffsetInMilliseconds(laterDate_)) /
    1000;
  const minutes = Math.round((seconds - offsetInSeconds) / 60);
  let months;

  // 0 up to 2 mins
  if (minutes < 2) {
    if (options?.includeSeconds) {
      if (seconds < 5) {
        return locale.formatDistance("lessThanXSeconds", 5, localizeOptions);
      } else if (seconds < 10) {
        return locale.formatDistance("lessThanXSeconds", 10, localizeOptions);
      } else if (seconds < 20) {
        return locale.formatDistance("lessThanXSeconds", 20, localizeOptions);
      } else if (seconds < 40) {
        return locale.formatDistance("halfAMinute", 0, localizeOptions);
      } else if (seconds < 60) {
        return locale.formatDistance("lessThanXMinutes", 1, localizeOptions);
      } else {
        return locale.formatDistance("xMinutes", 1, localizeOptions);
      }
    } else {
      if (minutes === 0) {
        return locale.formatDistance("lessThanXMinutes", 1, localizeOptions);
      } else {
        return locale.formatDistance("xMinutes", minutes, localizeOptions);
      }
    }

    // 2 mins up to 0.75 hrs
  } else if (minutes < 45) {
    return locale.formatDistance("xMinutes", minutes, localizeOptions);

    // 0.75 hrs up to 1.5 hrs
  } else if (minutes < 90) {
    return locale.formatDistance("aboutXHours", 1, localizeOptions);

    // 1.5 hrs up to 24 hrs
  } else if (minutes < minutesInDay) {
    const hours = Math.round(minutes / 60);
    return locale.formatDistance("aboutXHours", hours, localizeOptions);

    // 1 day up to 1.75 days
  } else if (minutes < minutesInAlmostTwoDays) {
    return locale.formatDistance("xDays", 1, localizeOptions);

    // 1.75 days up to 30 days
  } else if (minutes < minutesInMonth) {
    const days = Math.round(minutes / minutesInDay);
    return locale.formatDistance("xDays", days, localizeOptions);

    // 1 month up to 2 months
  } else if (minutes < minutesInMonth * 2) {
    months = Math.round(minutes / minutesInMonth);
    return locale.formatDistance("aboutXMonths", months, localizeOptions);
  }

  months = differenceInMonths(earlierDate_, laterDate_);

  // 2 months up to 12 months
  if (months < 12) {
    const nearestMonth = Math.round(minutes / minutesInMonth);
    return locale.formatDistance("xMonths", nearestMonth, localizeOptions);

    // 1 year up to max Date
  } else {
    const monthsSinceStartOfYear = months % 12;
    const years = Math.trunc(months / 12);

    // N years up to 1 years 3 months
    if (monthsSinceStartOfYear < 3) {
      return locale.formatDistance("aboutXYears", years, localizeOptions);

      // N years 3 months up to N years 9 months
    } else if (monthsSinceStartOfYear < 9) {
      return locale.formatDistance("overXYears", years, localizeOptions);

      // N years 9 months up to N year 12 months
    } else {
      return locale.formatDistance("almostXYears", years + 1, localizeOptions);
    }
  }
}

/**
 * The {@link formatDistanceToNow} function options.
 */

/**
 * @name formatDistanceToNow
 * @category Common Helpers
 * @summary Return the distance between the given date and now in words.
 * @pure false
 *
 * @description
 * Return the distance between the given date and now in words.
 *
 * | Distance to now                                                   | Result              |
 * |-------------------------------------------------------------------|---------------------|
 * | 0 ... 30 secs                                                     | less than a minute  |
 * | 30 secs ... 1 min 30 secs                                         | 1 minute            |
 * | 1 min 30 secs ... 44 mins 30 secs                                 | [2..44] minutes     |
 * | 44 mins ... 30 secs ... 89 mins 30 secs                           | about 1 hour        |
 * | 89 mins 30 secs ... 23 hrs 59 mins 30 secs                        | about [2..24] hours |
 * | 23 hrs 59 mins 30 secs ... 41 hrs 59 mins 30 secs                 | 1 day               |
 * | 41 hrs 59 mins 30 secs ... 29 days 23 hrs 59 mins 30 secs         | [2..30] days        |
 * | 29 days 23 hrs 59 mins 30 secs ... 44 days 23 hrs 59 mins 30 secs | about 1 month       |
 * | 44 days 23 hrs 59 mins 30 secs ... 59 days 23 hrs 59 mins 30 secs | about 2 months      |
 * | 59 days 23 hrs 59 mins 30 secs ... 1 yr                           | [2..12] months      |
 * | 1 yr ... 1 yr 3 months                                            | about 1 year        |
 * | 1 yr 3 months ... 1 yr 9 month s                                  | over 1 year         |
 * | 1 yr 9 months ... 2 yrs                                           | almost 2 years      |
 * | N yrs ... N yrs 3 months                                          | about N years       |
 * | N yrs 3 months ... N yrs 9 months                                 | over N years        |
 * | N yrs 9 months ... N+1 yrs                                        | almost N+1 years    |
 *
 * With `options.includeSeconds == true`:
 * | Distance to now     | Result               |
 * |---------------------|----------------------|
 * | 0 secs ... 5 secs   | less than 5 seconds  |
 * | 5 secs ... 10 secs  | less than 10 seconds |
 * | 10 secs ... 20 secs | less than 20 seconds |
 * | 20 secs ... 40 secs | half a minute        |
 * | 40 secs ... 60 secs | less than a minute   |
 * | 60 secs ... 90 secs | 1 minute             |
 *
 * @param date - The given date
 * @param options - The object with options
 *
 * @returns The distance in words
 *
 * @throws `date` must not be Invalid Date
 * @throws `options.locale` must contain `formatDistance` property
 *
 * @example
 * // If today is 1 January 2015, what is the distance to 2 July 2014?
 * const result = formatDistanceToNow(
 *   new Date(2014, 6, 2)
 * )
 * //=> '6 months'
 *
 * @example
 * // If now is 1 January 2015 00:00:00,
 * // what is the distance to 1 January 2015 00:00:15, including seconds?
 * const result = formatDistanceToNow(
 *   new Date(2015, 0, 1, 0, 0, 15),
 *   {includeSeconds: true}
 * )
 * //=> 'less than 20 seconds'
 *
 * @example
 * // If today is 1 January 2015,
 * // what is the distance to 1 January 2016, with a suffix?
 * const result = formatDistanceToNow(
 *   new Date(2016, 0, 1),
 *   {addSuffix: true}
 * )
 * //=> 'in about 1 year'
 *
 * @example
 * // If today is 1 January 2015,
 * // what is the distance to 1 August 2016 in Esperanto?
 * const eoLocale = require('date-fns/locale/eo')
 * const result = formatDistanceToNow(
 *   new Date(2016, 7, 1),
 *   {locale: eoLocale}
 * )
 * //=> 'pli ol 1 jaro'
 */
function formatDistanceToNow(date, options) {
  return formatDistance(date, constructNow(date), options);
}

const config = {
    name: 'windy-plugin-usa-nws-alerts',
    title: 'USA NWS Alerts'};

/* src/plugin.svelte generated by Svelte v4.2.19 */

function add_css(target) {
	append_styles(target, "svelte-1t7fif2", ".plugin__content.svelte-1t7fif2{padding-top:5px}.alert.svelte-1t7fif2{padding-left:7px;border-left:5px solid;padding-left:10px}.highlightedAlert.svelte-1t7fif2{border-left:10px solid;padding-left:5px}.mobile-alert-ui.svelte-1t7fif2{display:flex;flex-direction:row;align-items:stretch;overflow:auto}.noWrap.svelte-1t7fif2{text-wrap:nowrap}.hasTitle.svelte-1t7fif2{text-decoration:underline dotted}");
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[45] = list[i];
	return child_ctx;
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[45] = list[i];
	return child_ctx;
}

// (71:0) {:else}
function create_else_block(ctx) {
	let section;
	let div0;
	let t1;
	let div9;
	let div3;
	let div1;
	let t3;
	let div2;
	let t4;
	let t5;
	let t6;
	let div4;
	let t7;
	let div4_class_value;
	let t8;
	let div5;
	let t9;
	let div5_class_value;
	let t10;
	let div6;
	let t11;
	let div6_class_value;
	let t12;
	let div7;
	let t13;
	let div7_class_value;
	let t14;
	let div8;
	let t15;
	let div8_class_value;
	let t16;
	let each_blocks = [];
	let each_1_lookup = new Map();
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(/*displayedAlerts*/ ctx[0]);
	const get_key = ctx => /*alert*/ ctx[45].id;

	for (let i = 0; i < each_value_1.length; i += 1) {
		let child_ctx = get_each_context_1(ctx, each_value_1, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block_1(key, child_ctx));
	}

	return {
		c() {
			section = element("section");
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[7]}`;
			t1 = space();
			div9 = element("div");
			div3 = element("div");
			div1 = element("div");
			div1.textContent = "Refresh";
			t3 = space();
			div2 = element("div");
			t4 = text("Last Refresh: ");
			t5 = text(/*timeAgo*/ ctx[1]);
			t6 = space();
			div4 = element("div");
			t7 = text("Storms & Tornados");
			t8 = space();
			div5 = element("div");
			t9 = text("Wind & Dust");
			t10 = space();
			div6 = element("div");
			t11 = text("Floods");
			t12 = space();
			div7 = element("div");
			t13 = text("Winter & Snow");
			t14 = space();
			div8 = element("div");
			t15 = text("Other");
			t16 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "plugin__title plugin__title--chevron-back");
			attr(div1, "class", "button button--variant-orange size-s");
			set_style(div1, "display", "inline");
			attr(div2, "class", "size-s");
			set_style(div2, "display", "inline");
			attr(div3, "class", "mb-10");
			attr(div4, "class", div4_class_value = "noWrap checkbox " + (/*includeStormEvents*/ ctx[2] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div5, "class", div5_class_value = "noWrap checkbox " + (/*includeWindEvents*/ ctx[4] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div6, "class", div6_class_value = "noWrap checkbox " + (/*includeFloodEvents*/ ctx[3] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div7, "class", div7_class_value = "noWrap checkbox " + (/*includeWinterEvents*/ ctx[5] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div8, "class", div8_class_value = "noWrap checkbox " + (/*includeOtherEvents*/ ctx[6] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div9, "class", "menu-top rounded-box rounded-box--with-border mm-section mb-10");
			attr(section, "class", "plugin__content svelte-1t7fif2");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, div0);
			append(section, t1);
			append(section, div9);
			append(div9, div3);
			append(div3, div1);
			append(div3, t3);
			append(div3, div2);
			append(div2, t4);
			append(div2, t5);
			append(div9, t6);
			append(div9, div4);
			append(div4, t7);
			append(div9, t8);
			append(div9, div5);
			append(div5, t9);
			append(div9, t10);
			append(div9, div6);
			append(div6, t11);
			append(div9, t12);
			append(div9, div7);
			append(div7, t13);
			append(div9, t14);
			append(div9, div8);
			append(div8, t15);
			append(section, t16);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(section, null);
				}
			}

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*click_handler_7*/ ctx[21]),
					listen(div1, "click", /*click_handler_8*/ ctx[22]),
					listen(div4, "click", /*click_handler_9*/ ctx[23]),
					listen(div5, "click", /*click_handler_10*/ ctx[24]),
					listen(div6, "click", /*click_handler_11*/ ctx[25]),
					listen(div7, "click", /*click_handler_12*/ ctx[26]),
					listen(div8, "click", /*click_handler_13*/ ctx[27])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*timeAgo*/ 2) set_data(t5, /*timeAgo*/ ctx[1]);

			if (dirty[0] & /*includeStormEvents*/ 4 && div4_class_value !== (div4_class_value = "noWrap checkbox " + (/*includeStormEvents*/ ctx[2] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div4, "class", div4_class_value);
			}

			if (dirty[0] & /*includeWindEvents*/ 16 && div5_class_value !== (div5_class_value = "noWrap checkbox " + (/*includeWindEvents*/ ctx[4] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div5, "class", div5_class_value);
			}

			if (dirty[0] & /*includeFloodEvents*/ 8 && div6_class_value !== (div6_class_value = "noWrap checkbox " + (/*includeFloodEvents*/ ctx[3] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div6, "class", div6_class_value);
			}

			if (dirty[0] & /*includeWinterEvents*/ 32 && div7_class_value !== (div7_class_value = "noWrap checkbox " + (/*includeWinterEvents*/ ctx[5] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div7, "class", div7_class_value);
			}

			if (dirty[0] & /*includeOtherEvents*/ 64 && div8_class_value !== (div8_class_value = "noWrap checkbox " + (/*includeOtherEvents*/ ctx[6] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div8, "class", div8_class_value);
			}

			if (dirty[0] & /*displayedAlerts, focusOnAlert, highlightAlert, unHighlightAlert*/ 1793) {
				each_value_1 = ensure_array_like(/*displayedAlerts*/ ctx[0]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value_1, each_1_lookup, section, destroy_block, create_each_block_1, null, get_each_context_1);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (1:0) {#if isMobileOrTablet}
function create_if_block(ctx) {
	let section;
	let div7;
	let div0;
	let t1;
	let div1;
	let t2;
	let t3;
	let t4;
	let div2;
	let t5;
	let div2_class_value;
	let t6;
	let div3;
	let t7;
	let div3_class_value;
	let t8;
	let div4;
	let t9;
	let div4_class_value;
	let t10;
	let div5;
	let t11;
	let div5_class_value;
	let t12;
	let div6;
	let t13;
	let div6_class_value;
	let t14;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(/*displayedAlerts*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			section = element("section");
			div7 = element("div");
			div0 = element("div");
			div0.textContent = "Refresh";
			t1 = space();
			div1 = element("div");
			t2 = text("Last Refresh: ");
			t3 = text(/*timeAgo*/ ctx[1]);
			t4 = space();
			div2 = element("div");
			t5 = text("Storms & Tornados");
			t6 = space();
			div3 = element("div");
			t7 = text("Wind & Dust");
			t8 = space();
			div4 = element("div");
			t9 = text("Floods");
			t10 = space();
			div5 = element("div");
			t11 = text("Winter & Snow");
			t12 = space();
			div6 = element("div");
			t13 = text("Other");
			t14 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "button button--variant-orange size-s");
			attr(div1, "class", "size-s");
			attr(div2, "class", div2_class_value = "noWrap checkbox " + (/*includeStormEvents*/ ctx[2] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div3, "class", div3_class_value = "noWrap checkbox " + (/*includeWindEvents*/ ctx[4] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div4, "class", div4_class_value = "noWrap checkbox " + (/*includeFloodEvents*/ ctx[3] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div5, "class", div5_class_value = "noWrap checkbox " + (/*includeWinterEvents*/ ctx[5] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div6, "class", div6_class_value = "noWrap checkbox " + (/*includeOtherEvents*/ ctx[6] ? '' : 'checkbox--off') + " svelte-1t7fif2");
			attr(div7, "class", "mb-10");
			attr(section, "class", "mobile-alert-ui horizontal-scroll svelte-1t7fif2");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, div7);
			append(div7, div0);
			append(div7, t1);
			append(div7, div1);
			append(div1, t2);
			append(div1, t3);
			append(div7, t4);
			append(div7, div2);
			append(div2, t5);
			append(div7, t6);
			append(div7, div3);
			append(div3, t7);
			append(div7, t8);
			append(div7, div4);
			append(div4, t9);
			append(div7, t10);
			append(div7, div5);
			append(div5, t11);
			append(div7, t12);
			append(div7, div6);
			append(div6, t13);
			append(section, t14);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(section, null);
				}
			}

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*click_handler*/ ctx[14]),
					listen(div2, "click", /*click_handler_1*/ ctx[15]),
					listen(div3, "click", /*click_handler_2*/ ctx[16]),
					listen(div4, "click", /*click_handler_3*/ ctx[17]),
					listen(div5, "click", /*click_handler_4*/ ctx[18]),
					listen(div6, "click", /*click_handler_5*/ ctx[19])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*timeAgo*/ 2) set_data(t3, /*timeAgo*/ ctx[1]);

			if (dirty[0] & /*includeStormEvents*/ 4 && div2_class_value !== (div2_class_value = "noWrap checkbox " + (/*includeStormEvents*/ ctx[2] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div2, "class", div2_class_value);
			}

			if (dirty[0] & /*includeWindEvents*/ 16 && div3_class_value !== (div3_class_value = "noWrap checkbox " + (/*includeWindEvents*/ ctx[4] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div3, "class", div3_class_value);
			}

			if (dirty[0] & /*includeFloodEvents*/ 8 && div4_class_value !== (div4_class_value = "noWrap checkbox " + (/*includeFloodEvents*/ ctx[3] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div4, "class", div4_class_value);
			}

			if (dirty[0] & /*includeWinterEvents*/ 32 && div5_class_value !== (div5_class_value = "noWrap checkbox " + (/*includeWinterEvents*/ ctx[5] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div5, "class", div5_class_value);
			}

			if (dirty[0] & /*includeOtherEvents*/ 64 && div6_class_value !== (div6_class_value = "noWrap checkbox " + (/*includeOtherEvents*/ ctx[6] ? '' : 'checkbox--off') + " svelte-1t7fif2")) {
				attr(div6, "class", div6_class_value);
			}

			if (dirty[0] & /*displayedAlerts, focusOnAlert*/ 257) {
				each_value = ensure_array_like(/*displayedAlerts*/ ctx[0]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(section, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (138:8) {#each displayedAlerts as alert (alert.id)}
function create_each_block_1(key_1, ctx) {
	let div10;
	let div0;
	let t0_value = /*alert*/ ctx[45].event + "";
	let t0;
	let t1;
	let div4;
	let div1;
	let t2;
	let t3_value = /*alert*/ ctx[45].certainty + "";
	let t3;
	let t4;
	let div2;
	let t5;
	let t6_value = /*alert*/ ctx[45].urgency + "";
	let t6;
	let t7;
	let div3;
	let t8;
	let t9_value = /*alert*/ ctx[45].status + "";
	let t9;
	let t10;
	let div5;
	let t11;
	let t12_value = /*alert*/ ctx[45].areaDesc + "";
	let t12;
	let t13;
	let div6;
	let t14;
	let t15_value = formatDate(/*alert*/ ctx[45].effective) + "";
	let t15;
	let t16;
	let t17_value = formatDate(/*alert*/ ctx[45].expires) + "";
	let t17;
	let t18;
	let div7;
	let t19;
	let t20_value = /*alert*/ ctx[45].senderName + "";
	let t20;
	let t21;
	let t22_value = /*alert*/ ctx[45].sender + "";
	let t22;
	let t23;
	let div7_title_value;
	let t24;
	let div8;
	let t25;
	let span0;
	let t26_value = /*alert*/ ctx[45].description + "";
	let t26;
	let div8_title_value;
	let t27;
	let div9;
	let t28;
	let span1;
	let t29_value = (/*alert*/ ctx[45].instruction ?? 'None') + "";
	let t29;
	let div9_title_value;
	let t30;
	let setDivElement_action;
	let mounted;
	let dispose;

	function click_handler_14() {
		return /*click_handler_14*/ ctx[28](/*alert*/ ctx[45]);
	}

	function mouseenter_handler() {
		return /*mouseenter_handler*/ ctx[29](/*alert*/ ctx[45]);
	}

	function mouseleave_handler() {
		return /*mouseleave_handler*/ ctx[30](/*alert*/ ctx[45]);
	}

	return {
		key: key_1,
		first: null,
		c() {
			div10 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			div4 = element("div");
			div1 = element("div");
			t2 = text("Certainty: ");
			t3 = text(t3_value);
			t4 = space();
			div2 = element("div");
			t5 = text("Urgency: ");
			t6 = text(t6_value);
			t7 = space();
			div3 = element("div");
			t8 = text("Status: ");
			t9 = text(t9_value);
			t10 = space();
			div5 = element("div");
			t11 = text("Area: ");
			t12 = text(t12_value);
			t13 = space();
			div6 = element("div");
			t14 = text("Time: ");
			t15 = text(t15_value);
			t16 = text(" - ");
			t17 = text(t17_value);
			t18 = space();
			div7 = element("div");
			t19 = text("Sender: ");
			t20 = text(t20_value);
			t21 = text(" (");
			t22 = text(t22_value);
			t23 = text(")");
			t24 = space();
			div8 = element("div");
			t25 = text("Description: ");
			span0 = element("span");
			t26 = text(t26_value);
			t27 = space();
			div9 = element("div");
			t28 = text("Instruction: ");
			span1 = element("span");
			t29 = text(t29_value);
			t30 = space();
			attr(div0, "class", "size-l mb-5");
			set_style(div4, "display", "grid");
			set_style(div4, "grid-template-columns", "repeat(3, minmax(0, 1fr))");
			set_style(div4, "grid-auto-flow", "column");
			attr(div5, "class", "noWrap svelte-1t7fif2");
			attr(div6, "class", "noWrap svelte-1t7fif2");
			attr(div7, "class", "noWrap svelte-1t7fif2");
			attr(div7, "title", div7_title_value = 'Sent: ' + formatDate(/*alert*/ ctx[45].sent));
			attr(span0, "class", "hasTitle svelte-1t7fif2");
			attr(div8, "class", "noWrap svelte-1t7fif2");
			attr(div8, "title", div8_title_value = /*alert*/ ctx[45].description);
			attr(span1, "class", "hasTitle svelte-1t7fif2");
			attr(div9, "class", "noWrap svelte-1t7fif2");
			attr(div9, "title", div9_title_value = /*alert*/ ctx[45].instruction);
			attr(div10, "class", "alert mb-20 size-xs clickable svelte-1t7fif2");
			toggle_class(div10, "highlightedAlert", /*alert*/ ctx[45].isHighlighted);
			set_style(div10, "border-left-color", colorFromSeverity(/*alert*/ ctx[45].severity));
			this.first = div10;
		},
		m(target, anchor) {
			insert(target, div10, anchor);
			append(div10, div0);
			append(div0, t0);
			append(div10, t1);
			append(div10, div4);
			append(div4, div1);
			append(div1, t2);
			append(div1, t3);
			append(div4, t4);
			append(div4, div2);
			append(div2, t5);
			append(div2, t6);
			append(div4, t7);
			append(div4, div3);
			append(div3, t8);
			append(div3, t9);
			append(div10, t10);
			append(div10, div5);
			append(div5, t11);
			append(div5, t12);
			append(div10, t13);
			append(div10, div6);
			append(div6, t14);
			append(div6, t15);
			append(div6, t16);
			append(div6, t17);
			append(div10, t18);
			append(div10, div7);
			append(div7, t19);
			append(div7, t20);
			append(div7, t21);
			append(div7, t22);
			append(div7, t23);
			append(div10, t24);
			append(div10, div8);
			append(div8, t25);
			append(div8, span0);
			append(span0, t26);
			append(div10, t27);
			append(div10, div9);
			append(div9, t28);
			append(div9, span1);
			append(span1, t29);
			append(div10, t30);

			if (!mounted) {
				dispose = [
					action_destroyer(setDivElement_action = setDivElement.call(null, div10, /*alert*/ ctx[45])),
					listen(div10, "click", click_handler_14),
					listen(div10, "mouseenter", mouseenter_handler),
					listen(div10, "mouseleave", mouseleave_handler)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*displayedAlerts*/ 1 && t0_value !== (t0_value = /*alert*/ ctx[45].event + "")) set_data(t0, t0_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t3_value !== (t3_value = /*alert*/ ctx[45].certainty + "")) set_data(t3, t3_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t6_value !== (t6_value = /*alert*/ ctx[45].urgency + "")) set_data(t6, t6_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t9_value !== (t9_value = /*alert*/ ctx[45].status + "")) set_data(t9, t9_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t12_value !== (t12_value = /*alert*/ ctx[45].areaDesc + "")) set_data(t12, t12_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t15_value !== (t15_value = formatDate(/*alert*/ ctx[45].effective) + "")) set_data(t15, t15_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t17_value !== (t17_value = formatDate(/*alert*/ ctx[45].expires) + "")) set_data(t17, t17_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t20_value !== (t20_value = /*alert*/ ctx[45].senderName + "")) set_data(t20, t20_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t22_value !== (t22_value = /*alert*/ ctx[45].sender + "")) set_data(t22, t22_value);

			if (dirty[0] & /*displayedAlerts*/ 1 && div7_title_value !== (div7_title_value = 'Sent: ' + formatDate(/*alert*/ ctx[45].sent))) {
				attr(div7, "title", div7_title_value);
			}

			if (dirty[0] & /*displayedAlerts*/ 1 && t26_value !== (t26_value = /*alert*/ ctx[45].description + "")) set_data(t26, t26_value);

			if (dirty[0] & /*displayedAlerts*/ 1 && div8_title_value !== (div8_title_value = /*alert*/ ctx[45].description)) {
				attr(div8, "title", div8_title_value);
			}

			if (dirty[0] & /*displayedAlerts*/ 1 && t29_value !== (t29_value = (/*alert*/ ctx[45].instruction ?? 'None') + "")) set_data(t29, t29_value);

			if (dirty[0] & /*displayedAlerts*/ 1 && div9_title_value !== (div9_title_value = /*alert*/ ctx[45].instruction)) {
				attr(div9, "title", div9_title_value);
			}

			if (setDivElement_action && is_function(setDivElement_action.update) && dirty[0] & /*displayedAlerts*/ 1) setDivElement_action.update.call(null, /*alert*/ ctx[45]);

			if (dirty[0] & /*displayedAlerts*/ 1) {
				toggle_class(div10, "highlightedAlert", /*alert*/ ctx[45].isHighlighted);
			}

			if (dirty[0] & /*displayedAlerts*/ 1) {
				set_style(div10, "border-left-color", colorFromSeverity(/*alert*/ ctx[45].severity));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div10);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (56:8) {#each displayedAlerts as alert}
function create_each_block(ctx) {
	let div2;
	let div0;
	let t0_value = /*alert*/ ctx[45].event + "";
	let t0;
	let t1;
	let div1;
	let t2_value = /*alert*/ ctx[45].headline + "";
	let t2;
	let t3;
	let mounted;
	let dispose;

	function click_handler_6() {
		return /*click_handler_6*/ ctx[20](/*alert*/ ctx[45]);
	}

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			div1 = element("div");
			t2 = text(t2_value);
			t3 = space();
			attr(div0, "class", "size-l mb-5");
			attr(div1, "class", "nowrap");
			attr(div2, "class", "alert mr-20 size-xs clickable svelte-1t7fif2");
			set_style(div2, "border-left-color", colorFromSeverity(/*alert*/ ctx[45].severity));
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, t0);
			append(div2, t1);
			append(div2, div1);
			append(div1, t2);
			append(div2, t3);

			if (!mounted) {
				dispose = listen(div2, "click", click_handler_6);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*displayedAlerts*/ 1 && t0_value !== (t0_value = /*alert*/ ctx[45].event + "")) set_data(t0, t0_value);
			if (dirty[0] & /*displayedAlerts*/ 1 && t2_value !== (t2_value = /*alert*/ ctx[45].headline + "")) set_data(t2, t2_value);

			if (dirty[0] & /*displayedAlerts*/ 1) {
				set_style(div2, "border-left-color", colorFromSeverity(/*alert*/ ctx[45].severity));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			mounted = false;
			dispose();
		}
	};
}

function create_fragment(ctx) {
	let if_block_anchor;

	function select_block_type(ctx, dirty) {
		if (isMobileOrTablet) return create_if_block;
		return create_else_block;
	}

	let current_block_type = select_block_type();
	let if_block = current_block_type(ctx);

	return {
		c() {
			if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if_block.p(ctx, dirty);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if_block.d(detaching);
		}
	};
}

function setDivElement(node, alert) {
	alert.divElement = node;

	return {
		destroy() {
			alert.divElement = null;
		}
	};
}

function colorFromSeverity(severity) {
	let hue = 0;

	if (severity === 'Extreme') {
		hue = 300;
	} else if (severity === 'Severe') {
		hue = 0;
	} else if (severity === 'Moderate') {
		hue = 59;
	} else if (severity === 'Minor') {
		hue = 147;
	} else {
		hue = 214;
	}

	const color = `hsl(${hue}, 100%, 50%)`;
	return color;
}

function levelFromSeverity(severity) {
	if (severity === 'Extreme') {
		return 1;
	} else if (severity === 'Severe') {
		return 2;
	} else if (severity === 'Moderate') {
		return 3;
	} else if (severity === 'Minor') {
		return 4;
	} else {
		return 5;
	}
}

function formatDate(date) {
	const options = {
		year: 'numeric',
		month: 'numeric',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		timeZoneName: 'short'
	};

	return new Intl.DateTimeFormat(undefined, options).format(date).replace(',', '');
}

function instance($$self, $$props, $$invalidate) {
	const { name, title } = config;
	let allAlerts = [];
	let filteredAlerts = [];
	let displayedAlerts = [];
	let openedPopup = null;
	let lastRefresh = null;
	let timeAgo = 'Loading...';
	let includeStormEvents = true;

	const stormAlertEvents = [
		'Severe Thunderstorm Watch',
		'Severe Thunderstorm Warning',
		'Severe Weather Statement',
		'Special Weather Statement',
		'Tornado Watch',
		'Tornado Warning',
		'Tropical Storm Watch',
		'Tropical Storm Warning',
		'Hurricane Watch',
		'Hurricane Warning',
		'Hurricane Statement'
	];

	let includeFloodEvents = true;

	const floodAlertEvents = [
		'Coastal Flood Watch',
		'Coastal Flood Warning',
		'Flash Flood Watch',
		'Flash Flood Warning',
		'Flash Flood Statement',
		'Flood Watch',
		'Flood Warning',
		'Flood Statement',
		'Storm Surge Watch',
		'Storm Surge Warning',
		'Tsunami Watch',
		'Tsunami Warning'
	];

	let includeWindEvents = true;

	const windAlertEvents = [
		'Extreme Wind Warning',
		'High Wind Watch',
		'High Wind Warning',
		'Dust Storm Warning'
	];

	let includeWinterEvents = true;

	const winterAlertEvents = [
		'Winter Storm Watch',
		'Winter Storm Warning',
		'Blizzard Warning',
		'Snow Squall Warning',
		'Avalanche Watch',
		'Avalanche Warning'
	];

	let includeOtherEvents = true;

	const otherAlertEvents = [
		'Special Marine Warning',
		'Blue Alert',
		'Child Abduction Emergency',
		'Civil Danger Warning',
		'Civil Emergency Message',
		'Earthquake Warning',
		'Evacuation Immediate',
		'Fire Warning',
		'Hazardous Materials Warning',
		'Law Enforcement Warning',
		'Local Area Emergency',
		'911 Telephone Outage Emergency',
		'Nuclear Power Plant Warning',
		'Radiological Hazard Warning',
		'Shelter in Place Warning',
		'Volcano Warning'
	];

	const displayPopup = (message, location) => {
		openedPopup?.remove();
		openedPopup = new L.Popup({ autoClose: false, closeOnClick: false }).setLatLng(location).setContent(message).openOn(map);
	};

	const focusOnAlert = alert => {
		openedPopup?.remove();

		if (alert.bounds) {
			map.flyToBounds(alert.bounds, { duration: 1 });
		}
	};

	const highlightAlert = alert => {
		if (alert.isAddedToMap) {
			for (let layer of alert.layers) {
				layer.setStyle({ weight: 4 });
			}

			alert.isHighlighted = true;
			$$invalidate(0, displayedAlerts = [...displayedAlerts]);
		}
	};

	const unHighlightAlert = alert => {
		if (alert.isAddedToMap) {
			for (let layer of alert.layers) {
				layer.setStyle({ weight: 2 });
			}

			alert.isHighlighted = false;
			$$invalidate(0, displayedAlerts = [...displayedAlerts]);
		}
	};

	const loadAlerts = () => {
		removeAllMapFeatures();
		allAlerts = [];
		$$invalidate(0, displayedAlerts = []);
		lastRefresh = null;
		const fetchURL = 'https://api.weather.gov/alerts/active';

		fetch(fetchURL).then(response => response.json()).then(result => result.features).then(nwsAlerts => {
			lastRefresh = new Date();
			const temporaryListOfAlerts = [];

			for (var nwsAlert of nwsAlerts) {
				const color = colorFromSeverity(nwsAlert.properties.severity);

				const alert = {
					id: nwsAlert.properties['@id'],
					severity: nwsAlert.properties.severity,
					severityLevel: levelFromSeverity(nwsAlert.properties.severity),
					event: nwsAlert.properties.event,
					description: nwsAlert.properties.description,
					areaDesc: nwsAlert.properties.areaDesc,
					headline: nwsAlert.properties.headline,
					effective: new Date(nwsAlert.properties.effective),
					expires: new Date(nwsAlert.properties.expires),
					sent: new Date(nwsAlert.properties.sent),
					ends: new Date(nwsAlert.properties.ends),
					sender: nwsAlert.properties.sender,
					senderName: nwsAlert.properties.senderName,
					certainty: nwsAlert.properties.certainty,
					category: nwsAlert.properties.category,
					instruction: nwsAlert.properties.instruction,
					messageType: nwsAlert.properties.messageType,
					urgency: nwsAlert.properties.urgency,
					status: nwsAlert.properties.status,
					layers: [],
					isAddedToMap: true,
					isHighlighted: false
				};

				if (nwsAlert.geometry && nwsAlert.geometry.type === 'Polygon') {
					for (var geometry of nwsAlert.geometry.coordinates) {
						const track = [];

						for (var point of geometry) {
							track.push([point[1], point[0]]);
						}

						alert.layers.push(new L.Polyline(track));
					}
				} else if (nwsAlert.properties.affectedZones) ; else {
					console.log('Unsupported alert geometry: ', nwsAlert);
					continue;
				}

				temporaryListOfAlerts.push(alert);

				for (let layer of alert.layers) {
					layer.setStyle({ color, weight: 2 });
					layer.on('mouseover', () => highlightAlert(alert));
					layer.on('mouseout', () => unHighlightAlert(alert));
					const description = nwsAlert.properties.description;

					layer.on('click', () => {
						displayPopup(description, layer.getBounds().getCenter());

						if (alert.divElement) {
							alert.divElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
						}
					});

					map.addLayer(layer);
					alert.center = layer.getCenter();
					alert.bounds = layer.getBounds();
				}
			}

			allAlerts = temporaryListOfAlerts.sort((a, b) => a.severityLevel - b.severityLevel);
			filtersChanged();
		}).catch(reason => {
			lastRefresh = null;
			$$invalidate(1, timeAgo = 'Error fetching alerts. Try again later.');
			console.error(reason);
		});
	};

	const removeAllMapFeatures = () => {
		openedPopup?.remove();

		for (var alert of allAlerts) {
			if (!alert.isAddedToMap) {
				continue;
			}

			for (var layer of alert.layers) {
				layer.removeFrom(map);
			}

			alert.isAddedToMap = false;
		}
	};

	const filtersChanged = () => {
		let anyChanges = false;
		let includedAlerts = [];

		for (let alert of allAlerts) {
			if (includeFloodEvents && floodAlertEvents.includes(alert.event) || includeStormEvents && stormAlertEvents.includes(alert.event) || includeWindEvents && windAlertEvents.includes(alert.event) || includeWinterEvents && winterAlertEvents.includes(alert.event) || includeOtherEvents && otherAlertEvents.includes(alert.event)) {
				includedAlerts.push(alert);

				if (!alert.isAddedToMap) {
					anyChanges = true;

					for (let layer of alert.layers) {
						layer.addTo(map);
					}

					alert.isAddedToMap = true;
				}
			} else {
				if (alert.isAddedToMap) {
					anyChanges = true;

					for (let layer of alert.layers) {
						layer.removeFrom(map);
					}

					alert.isAddedToMap = false;
				}
			}
		}

		if (anyChanges) {
			filteredAlerts = includedAlerts;
			mapMoved();
		}
	};

	const mapMoved = () => {
		const mapBounds = map.getBounds();
		$$invalidate(0, displayedAlerts = filteredAlerts.filter(alert => alert.bounds && mapBounds.intersects(alert.bounds)));
	};

	const lastUpdatedRefreshInterval = setInterval(
		() => {
			if (lastRefresh) {
				$$invalidate(1, timeAgo = formatDistanceToNow(lastRefresh, { addSuffix: true }));
			}
		},
		1000
	);

	const onopen = () => {
		loadAlerts();
	};

	onMount(() => {
		map.on('zoomend', mapMoved);
		map.on('moveend', mapMoved);

		singleclick.on(name, ev => {
			
		});
	});

	onDestroy(() => {
		map.off('zoomend', mapMoved);
		map.off('moveend', mapMoved);
		removeAllMapFeatures();
		clearInterval(lastUpdatedRefreshInterval);
	});

	const click_handler = () => loadAlerts();

	const click_handler_1 = () => {
		$$invalidate(2, includeStormEvents = !includeStormEvents);
		filtersChanged();
	};

	const click_handler_2 = () => {
		$$invalidate(4, includeWindEvents = !includeWindEvents);
		filtersChanged();
	};

	const click_handler_3 = () => {
		$$invalidate(3, includeFloodEvents = !includeFloodEvents);
		filtersChanged();
	};

	const click_handler_4 = () => {
		$$invalidate(5, includeWinterEvents = !includeWinterEvents);
		filtersChanged();
	};

	const click_handler_5 = () => {
		$$invalidate(6, includeOtherEvents = !includeOtherEvents);
		filtersChanged();
	};

	const click_handler_6 = alert => focusOnAlert(alert);
	const click_handler_7 = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_8 = () => loadAlerts();

	const click_handler_9 = () => {
		$$invalidate(2, includeStormEvents = !includeStormEvents);
		filtersChanged();
	};

	const click_handler_10 = () => {
		$$invalidate(4, includeWindEvents = !includeWindEvents);
		filtersChanged();
	};

	const click_handler_11 = () => {
		$$invalidate(3, includeFloodEvents = !includeFloodEvents);
		filtersChanged();
	};

	const click_handler_12 = () => {
		$$invalidate(5, includeWinterEvents = !includeWinterEvents);
		filtersChanged();
	};

	const click_handler_13 = () => {
		$$invalidate(6, includeOtherEvents = !includeOtherEvents);
		filtersChanged();
	};

	const click_handler_14 = alert => focusOnAlert(alert);
	const mouseenter_handler = alert => highlightAlert(alert);
	const mouseleave_handler = alert => unHighlightAlert(alert);

	return [
		displayedAlerts,
		timeAgo,
		includeStormEvents,
		includeFloodEvents,
		includeWindEvents,
		includeWinterEvents,
		includeOtherEvents,
		title,
		focusOnAlert,
		highlightAlert,
		unHighlightAlert,
		loadAlerts,
		filtersChanged,
		onopen,
		click_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		click_handler_5,
		click_handler_6,
		click_handler_7,
		click_handler_8,
		click_handler_9,
		click_handler_10,
		click_handler_11,
		click_handler_12,
		click_handler_13,
		click_handler_14,
		mouseenter_handler,
		mouseleave_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 13 }, add_css, [-1, -1]);
	}

	get onopen() {
		return this.$$.ctx[13];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
