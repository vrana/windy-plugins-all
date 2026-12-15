const __pluginConfig =  {
  "name": "windy-plugin-sun-position",
  "version": "2.0.1",
  "icon": "☼",
  "title": "Sun Position",
  "description": "Shows sun and moon position on the map and gives details about sunset and sunrise times.",
  "author": "jacobsjo (Jochen Jacobs)",
  "repository": "https://github.com/jacobsjo/windy-plugin-sun-position-v2",
  "routerPath": "/sun-position/:lat?/:lon?",
  "desktopUI": "rhpane",
  "desktopWidth": 340,
  "mobileUI": "small",
  "private": false,
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "homepage": "https://community.windy.com/topic/32647/sun-position-plugin-v2",
  "built": 1749338995088,
  "builtReadable": "2025-06-07T23:29:55.088Z",
  "screenshot": "screenshot.png"
};

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { setUrl } from '@windy/location';
const { setUrl } = W.location;

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { isMobileOrTablet } from '@windy/rootScope';
const { isMobileOrTablet } = W.rootScope;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import { get } from '@windy/reverseName';
const { get } = W.reverseName;

// transformCode: import { getPointForecastData } from '@windy/fetch';
const { getPointForecastData } = W.fetch;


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

let src_url_equal_anchor;

/**
 * @param {string} element_src
 * @param {string} url
 * @returns {boolean}
 */
function src_url_equal(element_src, url) {
	if (element_src === url) return true;
	if (!src_url_equal_anchor) {
		src_url_equal_anchor = document.createElement('a');
	}
	// This is actually faster than doing URL(..).href
	src_url_equal_anchor.href = url;
	return element_src === src_url_equal_anchor.href;
}

/** @returns {boolean} */
function is_empty(obj) {
	return Object.keys(obj).length === 0;
}

function null_to_empty(value) {
	return value == null ? '' : value;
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
 * @template {keyof SVGElementTagNameMap} K
 * @param {K} name
 * @returns {SVGElement}
 */
function svg_element(name) {
	return document.createElementNS('http://www.w3.org/2000/svg', name);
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
 * @returns {(event: any) => any} */
function stop_propagation(fn) {
	return function (event) {
		event.stopPropagation();
		// @ts-ignore
		return fn.call(this, event);
	};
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
function toggle_class(element, name, toggle) {
	// The `!!` is required because an `undefined` flag means flipping the current state.
	element.classList.toggle(name, !!toggle);
}

/**
 * @template T
 * @param {string} type
 * @param {T} [detail]
 * @param {{ bubbles?: boolean, cancelable?: boolean }} [options]
 * @returns {CustomEvent<T>}
 */
function custom_event(type, detail, { bubbles = false, cancelable = false } = {}) {
	return new CustomEvent(type, { detail, bubbles, cancelable });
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

/**
 * Creates an event dispatcher that can be used to dispatch [component events](https://svelte.dev/docs#template-syntax-component-directives-on-eventname).
 * Event dispatchers are functions that can take two arguments: `name` and `detail`.
 *
 * Component events created with `createEventDispatcher` create a
 * [CustomEvent](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent).
 * These events do not [bubble](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events#Event_bubbling_and_capture).
 * The `detail` argument corresponds to the [CustomEvent.detail](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent/detail)
 * property and can contain any type of data.
 *
 * The event dispatcher can be typed to narrow the allowed event names and the type of the `detail` argument:
 * ```ts
 * const dispatch = createEventDispatcher<{
 *  loaded: never; // does not take a detail argument
 *  change: string; // takes a detail argument of type string, which is required
 *  optional: number | null; // takes an optional detail argument of type number
 * }>();
 * ```
 *
 * https://svelte.dev/docs/svelte#createeventdispatcher
 * @template {Record<string, any>} [EventMap=any]
 * @returns {import('./public.js').EventDispatcher<EventMap>}
 */
function createEventDispatcher() {
	const component = get_current_component();
	return (type, detail, { cancelable = false } = {}) => {
		const callbacks = component.$$.callbacks[type];
		if (callbacks) {
			// TODO are there situations where events could be dispatched
			// in a server (non-DOM) environment?
			const event = custom_event(/** @type {string} */ (type), detail, { cancelable });
			callbacks.slice().forEach((fn) => {
				fn.call(component, event);
			});
			return !event.defaultPrevented;
		}
		return true;
	};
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
 * @type {Outro}
 */
let outros;

/**
 * @returns {void} */
function group_outros() {
	outros = {
		r: 0,
		c: [],
		p: outros // parent group
	};
}

/**
 * @returns {void} */
function check_outros() {
	if (!outros.r) {
		run_all(outros.c);
	}
	outros = outros.p;
}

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

/**
 * @param {import('./private.js').Fragment} block
 * @param {0 | 1} local
 * @param {0 | 1} [detach]
 * @param {() => void} [callback]
 * @returns {void}
 */
function transition_out(block, local, detach, callback) {
	if (block && block.o) {
		if (outroing.has(block)) return;
		outroing.add(block);
		outros.c.push(() => {
			outroing.delete(block);
			if (callback) {
				if (detach) block.d(1);
				callback();
			}
		});
		block.o(local);
	} else if (callback) {
		callback();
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

/** @returns {void} */
function create_component(block) {
	block && block.c();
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

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

var suncalc = {exports: {}};

/*
 (c) 2011-2015, Vladimir Agafonkin
 SunCalc is a JavaScript library for calculating sun/moon position and light phases.
 https://github.com/mourner/suncalc
*/

(function (module, exports) {
	(function () {
	// shortcuts for easier to read formulas

	var PI   = Math.PI,
	    sin  = Math.sin,
	    cos  = Math.cos,
	    tan  = Math.tan,
	    asin = Math.asin,
	    atan = Math.atan2,
	    acos = Math.acos,
	    rad  = PI / 180;

	// sun calculations are based on http://aa.quae.nl/en/reken/zonpositie.html formulas


	// date/time constants and conversions

	var dayMs = 1000 * 60 * 60 * 24,
	    J1970 = 2440588,
	    J2000 = 2451545;

	function toJulian(date) { return date.valueOf() / dayMs - 0.5 + J1970; }
	function fromJulian(j)  { return new Date((j + 0.5 - J1970) * dayMs); }
	function toDays(date)   { return toJulian(date) - J2000; }


	// general calculations for position

	var e = rad * 23.4397; // obliquity of the Earth

	function rightAscension(l, b) { return atan(sin(l) * cos(e) - tan(b) * sin(e), cos(l)); }
	function declination(l, b)    { return asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l)); }

	function azimuth(H, phi, dec)  { return atan(sin(H), cos(H) * sin(phi) - tan(dec) * cos(phi)); }
	function altitude(H, phi, dec) { return asin(sin(phi) * sin(dec) + cos(phi) * cos(dec) * cos(H)); }

	function siderealTime(d, lw) { return rad * (280.16 + 360.9856235 * d) - lw; }

	function astroRefraction(h) {
	    if (h < 0) // the following formula works for positive altitudes only.
	        h = 0; // if h = -0.08901179 a div/0 would occur.

	    // formula 16.4 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.
	    // 1.02 / tan(h + 10.26 / (h + 5.10)) h in degrees, result in arc minutes -> converted to rad:
	    return 0.0002967 / Math.tan(h + 0.00312536 / (h + 0.08901179));
	}

	// general sun calculations

	function solarMeanAnomaly(d) { return rad * (357.5291 + 0.98560028 * d); }

	function eclipticLongitude(M) {

	    var C = rad * (1.9148 * sin(M) + 0.02 * sin(2 * M) + 0.0003 * sin(3 * M)), // equation of center
	        P = rad * 102.9372; // perihelion of the Earth

	    return M + C + P + PI;
	}

	function sunCoords(d) {

	    var M = solarMeanAnomaly(d),
	        L = eclipticLongitude(M);

	    return {
	        dec: declination(L, 0),
	        ra: rightAscension(L, 0)
	    };
	}


	var SunCalc = {};


	// calculates sun position for a given date and latitude/longitude

	SunCalc.getPosition = function (date, lat, lng) {

	    var lw  = rad * -lng,
	        phi = rad * lat,
	        d   = toDays(date),

	        c  = sunCoords(d),
	        H  = siderealTime(d, lw) - c.ra;

	    return {
	        azimuth: azimuth(H, phi, c.dec),
	        altitude: altitude(H, phi, c.dec)
	    };
	};


	// sun times configuration (angle, morning name, evening name)

	var times = SunCalc.times = [
	    [-0.833, 'sunrise',       'sunset'      ],
	    [  -0.3, 'sunriseEnd',    'sunsetStart' ],
	    [    -6, 'dawn',          'dusk'        ],
	    [   -12, 'nauticalDawn',  'nauticalDusk'],
	    [   -18, 'nightEnd',      'night'       ],
	    [     6, 'goldenHourEnd', 'goldenHour'  ]
	];

	// adds a custom time to the times config

	SunCalc.addTime = function (angle, riseName, setName) {
	    times.push([angle, riseName, setName]);
	};


	// calculations for sun times

	var J0 = 0.0009;

	function julianCycle(d, lw) { return Math.round(d - J0 - lw / (2 * PI)); }

	function approxTransit(Ht, lw, n) { return J0 + (Ht + lw) / (2 * PI) + n; }
	function solarTransitJ(ds, M, L)  { return J2000 + ds + 0.0053 * sin(M) - 0.0069 * sin(2 * L); }

	function hourAngle(h, phi, d) { return acos((sin(h) - sin(phi) * sin(d)) / (cos(phi) * cos(d))); }
	function observerAngle(height) { return -2.076 * Math.sqrt(height) / 60; }

	// returns set time for the given sun altitude
	function getSetJ(h, lw, phi, dec, n, M, L) {

	    var w = hourAngle(h, phi, dec),
	        a = approxTransit(w, lw, n);
	    return solarTransitJ(a, M, L);
	}


	// calculates sun times for a given date, latitude/longitude, and, optionally,
	// the observer height (in meters) relative to the horizon

	SunCalc.getTimes = function (date, lat, lng, height) {

	    height = height || 0;

	    var lw = rad * -lng,
	        phi = rad * lat,

	        dh = observerAngle(height),

	        d = toDays(date),
	        n = julianCycle(d, lw),
	        ds = approxTransit(0, lw, n),

	        M = solarMeanAnomaly(ds),
	        L = eclipticLongitude(M),
	        dec = declination(L, 0),

	        Jnoon = solarTransitJ(ds, M, L),

	        i, len, time, h0, Jset, Jrise;


	    var result = {
	        solarNoon: fromJulian(Jnoon),
	        nadir: fromJulian(Jnoon - 0.5)
	    };

	    for (i = 0, len = times.length; i < len; i += 1) {
	        time = times[i];
	        h0 = (time[0] + dh) * rad;

	        Jset = getSetJ(h0, lw, phi, dec, n, M, L);
	        Jrise = Jnoon - (Jset - Jnoon);

	        result[time[1]] = fromJulian(Jrise);
	        result[time[2]] = fromJulian(Jset);
	    }

	    return result;
	};


	// moon calculations, based on http://aa.quae.nl/en/reken/hemelpositie.html formulas

	function moonCoords(d) { // geocentric ecliptic coordinates of the moon

	    var L = rad * (218.316 + 13.176396 * d), // ecliptic longitude
	        M = rad * (134.963 + 13.064993 * d), // mean anomaly
	        F = rad * (93.272 + 13.229350 * d),  // mean distance

	        l  = L + rad * 6.289 * sin(M), // longitude
	        b  = rad * 5.128 * sin(F),     // latitude
	        dt = 385001 - 20905 * cos(M);  // distance to the moon in km

	    return {
	        ra: rightAscension(l, b),
	        dec: declination(l, b),
	        dist: dt
	    };
	}

	SunCalc.getMoonPosition = function (date, lat, lng) {

	    var lw  = rad * -lng,
	        phi = rad * lat,
	        d   = toDays(date),

	        c = moonCoords(d),
	        H = siderealTime(d, lw) - c.ra,
	        h = altitude(H, phi, c.dec),
	        // formula 14.1 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.
	        pa = atan(sin(H), tan(phi) * cos(c.dec) - sin(c.dec) * cos(H));

	    h = h + astroRefraction(h); // altitude correction for refraction

	    return {
	        azimuth: azimuth(H, phi, c.dec),
	        altitude: h,
	        distance: c.dist,
	        parallacticAngle: pa
	    };
	};


	// calculations for illumination parameters of the moon,
	// based on http://idlastro.gsfc.nasa.gov/ftp/pro/astro/mphase.pro formulas and
	// Chapter 48 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.

	SunCalc.getMoonIllumination = function (date) {

	    var d = toDays(date || new Date()),
	        s = sunCoords(d),
	        m = moonCoords(d),

	        sdist = 149598000, // distance from Earth to Sun in km

	        phi = acos(sin(s.dec) * sin(m.dec) + cos(s.dec) * cos(m.dec) * cos(s.ra - m.ra)),
	        inc = atan(sdist * sin(phi), m.dist - sdist * cos(phi)),
	        angle = atan(cos(s.dec) * sin(s.ra - m.ra), sin(s.dec) * cos(m.dec) -
	                cos(s.dec) * sin(m.dec) * cos(s.ra - m.ra));

	    return {
	        fraction: (1 + cos(inc)) / 2,
	        phase: 0.5 + 0.5 * inc * (angle < 0 ? -1 : 1) / Math.PI,
	        angle: angle
	    };
	};


	function hoursLater(date, h) {
	    return new Date(date.valueOf() + h * dayMs / 24);
	}

	// calculations for moon rise/set times are based on http://www.stargazing.net/kepler/moonrise.html article

	SunCalc.getMoonTimes = function (date, lat, lng, inUTC) {
	    var t = new Date(date);
	    if (inUTC) t.setUTCHours(0, 0, 0, 0);
	    else t.setHours(0, 0, 0, 0);

	    var hc = 0.133 * rad,
	        h0 = SunCalc.getMoonPosition(t, lat, lng).altitude - hc,
	        h1, h2, rise, set, a, b, xe, ye, d, roots, x1, x2, dx;

	    // go in 2-hour chunks, each time seeing if a 3-point quadratic curve crosses zero (which means rise or set)
	    for (var i = 1; i <= 24; i += 2) {
	        h1 = SunCalc.getMoonPosition(hoursLater(t, i), lat, lng).altitude - hc;
	        h2 = SunCalc.getMoonPosition(hoursLater(t, i + 1), lat, lng).altitude - hc;

	        a = (h0 + h2) / 2 - h1;
	        b = (h2 - h0) / 2;
	        xe = -b / (2 * a);
	        ye = (a * xe + b) * xe + h1;
	        d = b * b - 4 * a * h1;
	        roots = 0;

	        if (d >= 0) {
	            dx = Math.sqrt(d) / (Math.abs(a) * 2);
	            x1 = xe - dx;
	            x2 = xe + dx;
	            if (Math.abs(x1) <= 1) roots++;
	            if (Math.abs(x2) <= 1) roots++;
	            if (x1 < -1) x1 = x2;
	        }

	        if (roots === 1) {
	            if (h0 < 0) rise = i + x1;
	            else set = i + x1;

	        } else if (roots === 2) {
	            rise = i + (ye < 0 ? x2 : x1);
	            set = i + (ye < 0 ? x1 : x2);
	        }

	        if (rise && set) break;

	        h0 = h2;
	    }

	    var result = {};

	    if (rise) result.rise = hoursLater(t, rise);
	    if (set) result.set = hoursLater(t, set);

	    if (!rise && !set) result[ye > 0 ? 'alwaysUp' : 'alwaysDown'] = true;

	    return result;
	};


	// export as Node module / AMD module / browser variable
	module.exports = SunCalc;

	}()); 
} (suncalc));

var suncalcExports = suncalc.exports;
var SunCalc = /*@__PURE__*/getDefaultExportFromCjs(suncalcExports);

var tz = {exports: {}};

(function (module) {
	function tzlookup(Y,W){var U="XIXHXHXGXGXQXQXPXPXOXOXN##U6U6UW#$U%U%U%U%U%XFXEXEXRXRXVXVXWXWXXXXXYXYXZXZY#Y#Y$Y$Y%Y%XSXSXTXTXUXIXHXHXGXGXQXQVAVA#%#&V'#'U6#(#)U%U%U%U%U%#*U%XEXEVLVLVLVLYGYGYGYG#+W=W=W=W=W=W=Y$X+X+X+X+X+XTXUVPUQ#,T*T*#-VAVA#.#/#0#1#2U6U6UWU%U%U%U%U%#3VLVLXEYH#4#5#6YGYGYG#7X.#8W=W=W=#9X,X,#:#;#<#=#>VPVP#?#@#AT*T*#B#C#D#E#F#GV'#H#I#JUWU%U%U%U%X6X6#K#LYH#M#N#O#PYG#Q#R#SX.#T#UW=W=#V#WX,#X#Y#Z$#$$$%$&T)$'$(T*T*$)$*$+TW$,$-$.$/$0$1$2$3U%U%XJXJXF$4$5$6$7$8$9$:YG$;$<$=$>$?$@$A$BW3$C$D$E$F$G$HW8$IT)T)T)XHXGXGXQV=$J$K$L$M$N$O$P$Q$R$SV2XKXJXJXFY4$T$U$V$W$X$Y$Z%#%$%%VN%&%'%(%)%*%+%,%-%.%/%0W8XTT)XIXHXHXGXGXQXQU>%1%2%3TL%4%5%6%7U-XKXKX0X0XF%8%9%:%;%<%=%>%?%@%A%B%C%DX(%E%F%GWU%H%I%J%KXSXTXTXUXIXHXHXGXGXQXQU>%L%M%NTL%OUPXMX1XLXKXKXJX0X5%P%QS0%R%S%T%U%V%W%X%Y%Z&#WUWUWUWUWU&$&%X%XSXSXTXTXU&&ZDZDXGXGXQXQXP&'&(&)&*&+&,UOXLXLXKXKXJXJ&-&.&/S0&0T&&1&2WQ&3&4&5&6&7&8&9&:&;&<&=X%X%XSX%XTXTXUXIZDZDZDXGXQXQXPUI&>&?&@&A&B&C&DXLXKXKXJX3&E&F&G&H&I&J&K&L&M&N&OWEW<W<&P&Q&R&S&T&UY%X%ZUXSXTZYXUXIXHXHXGXGXQXQXPXPXOXO&V&W&X&Y&Z'#XKXKXJX3'$'%'&'''(')'*'+','-VMXXW<'.XZ'/'0'1'2WDZPZ9'3'4ZH'5XUXIXHZEZEXGXQXQXPXPXOXOZ@'6'7'8'9':';XKXJXJXF'<'='>'?'@'A'B'C'DXXXXZ1W'XZ'E'F'G'H'I'JW5Z9'K'L'MZWZ<Z<XHZEXGXQXQXPXPXOXOZ@'N'O'PUB'Q'R'S'TXJXFXFXESQ'U'V'W'X'YXWZ0XX'ZXYXZXZW4(#($(%W5(&ZS('ZB((()(*(+ZTZE(,(-XQXPXPXOXOXNU=U=(.(/(0(1(2(3XJXFX8XEXESN(4(5(6(7(8Z2XXZ+XYXZZ-Y#(9(:(;(<(=(>(?ZB(@(A(BZLZT(CZV(DXQXPXPXOXOXNXNU=(E(F(G(H(IXJXJXFXFX8XE(J(K(L(M(NZ*(OZ2XYXYXZXZY#Y#XCXC(P(QX;X;ZN(RZ>(SXHXHZVZVZA(TZQXPZ:XOXNXNV,(U(V(WV.V.XJXJXFXFXEXET((X(Y(ZZ*Z*XXXXXYXYXZXZY#Y#XCXC)#)$)%)&XT)'XUZ6XHXHXGXGXQXQXPXPXOXOXNXNV,)()))*V.XKXJXJXFX8XEXEXRSE)+SEXWXWXXXXXYXYXZXZY#Y#XC),)-).)/XDXAZ6Z6Z8XHXHXGXGXQXQXPXPXOXOXNXNV,)0)1T.XKXKXJXJXFX8XEXEXRXRXVXVXWXWXXXXXYZ/XZXZY#Y#Y$Y$Y%)2)3XDXTZ6Z6XIXHXHXGXGXQXQXPXPXOXOXNXN)4)5)6X9XKXKXJXJXFXFXEXEXRXRXVSESEZ/Z/XXZ/XYXZXZY#Y#Y$Y$Y%Y%XSXSXTZ6Z6XIXHXHXGXGXQXQXPXPXOXOXNXNV&)7)8X9XKX7X7X7XFXFXEXEXRXRXVXVXWXWXXXXXYXYXZXZY#Y#Y$Y$Y%Y%XSXSVEZ6XUXIXHXHXGXGXQXQXPXPXOXOXNXNVHVH)9):T9T9XJXJXFXFXEXEXRXRVIVIVIVI);VFVFVC)<VKVBVBVBVDVDVDVDVD)=VGXUXIXHXHXGXGXQXQXPXPXOXOXNXNVHVHT9T9T9T9)>VH)?Y&)@VJVJVJ)AVIVIVI)BVFVF)C)DVK)E)F)G)H)I)J)K)L)MVGVGVGVGVGVGXGXQXQXPXPXOXOXNXNVHVHT9T9T9T9)NVH)OY&)PVJVJVJ)QVIVIVI)RVFVF)S)TVKVKVK)UXCXCXCXCXC)VVGVGVGVGVGVGVGVGVGVGVGVGVGVGVG)W)X)Y)Z*#*$*%*&*'*(*)***+*,*-*.*/*0*1*2*3*4*5*6*7*8*9*:*;*<*=*>*?VGVGXNXNV'*?XLXLUWU%*>TF*?TFTFV'TFV'V'*>V'*?U6*?V8V8*?U%V8*@U%U%U%*@XYW=YGXYXHT*UQT*XQXQ*>*?VAVA*?*@*@TF*ATFTF*ATFTF*AV'TFTFV'*A*B*C*CTRV/XFVLVLYH*CYHYH*C*DXVXV*DYGYGX.YG*D*DW=X.*EW=*E*F*GX,X+X,*GX+X+X+*G*G*HWWWW*HWWWWWWXTXTWW*HVPVPVPUQ*GUQUQUQUQT*UQT**FV>*GV>*GVAV>*HVAVA*HVAVA*HVAVA*H*IVAVATFV'VAV'V'*HV'*IU6U6U6*IU6U6*IU6X6XFXFX4XEXEX4Y@YH*GYH*HYUYUYU*H*HY7Y7*I*IYGYGYGYGYG*IYGYGYG*I*J*J*KX.X.X.X.*K*L*LW=*MW=*MX,*N*OX,X,*OX,X,*OX,*P*P*QW;*R*RWW*SWB*S*TWBWB*T*UWB*VVPVPW8*VVPVP*VVPUQUQT)UQ*UT*UQT**U*VXQV0*VV=*WV=*W*XV=*Y*YV)*ZV)V)V?*ZV?V?*ZV?V?V'*ZV;+#U6+#U6V;V;+#V;V;+#U&+$U&XLXLU&V2Y@Y@XF+#Y@Y@+#Y@XEYHY@+#+#+$+%+&YU+&+'+(+(+)+*++YGYG++YG+++,+-+.+.X.+/X.X.X.+/+0X.+0+1+2+2+3+4+5+5+6+7+8W=W=W=+8+8+9W3W3W3+9+:W%X,X,+:+;X,+;X,X+X+X+X++;X+WBWRXSWB+:XSW8W8W8W8T)V=+9+:+;+;+<+=+>+>V)TTTTV)V?+>+?V?V?TL+?V;V;+?+@+@V;V;V;V;V;V;+@V;+@+A+B+BV2+CV2+C+DYIYI+D+EYI+F+F+G+H+I+I+J+K+L+L+M+N+O+O+P+Q+R+R+S+T+U+U+V+W+X+X+Y+ZVR+Z,#,$,%VN,%VNVN,%,&,'X(,',(,)W2X',),*X',*,+X'X',+,,W&,-,-,.WUWU,.,/,0,1X+,1X+,2WRXSWRX)WW,1,2WW,2,3U>,4,4TTTTTTTT,4TTTL,4,5,6,7,7,8UPUP,8UPUPUP,8U-XLXLXF,8XFY>,8,9,:YB,:,;YBYB,;,<YMYM,<,=YM,>,>,?,@,A,A,BY9Y9,B,CY9,D,D,E,F,G,G,HVS,I,I,J,K,L,L,M,N,O,O,P,QX(X(,QWUWU,Q,RWUWU,R,SWUWUWU,SWU,T,TX+,UY%X+X%X%X%,TX)XSXSU>,T,U,V,VTT,W,X,XTL,YTLTL,YTL,ZXF,ZXFS:,Z-#S:-$-$-%-&-'YMY*T&T&Y*-&-'S9-'-(S9-)-)-*-+-,-,X#--X#---.X#X#-.-/-0-1-1-2-3-4-4-5-6-7WUWTWUWT-6X%X%X%ZJZDXIZDV:-5XPUF-5-6UF-7-7-8-9-:TLTL-:UHTL-:UH-;-;UO-<UOXFX2XFSA-;-<-=SZS0S0-=->->T&-?-@-@S9-AS9S9-AS9-B-B-CWQ-DX#-D-E-F-FW9-GW9-G-H-IW<W<-IW<W<-I-JW<-K-K-L-M-N-NWU-O-PWUWU-PWUWUWU-P-QWUX%-QX%UI-QUIXO-Q-RUIUIUIUHUI-R-RU.-SV7-S-T-U-V-VV--W-XV<T+-X-YXF-YX3-Z-ZSZ.#SZ.#S2.$S2.$.%S2SY.%SYSYSYSX.%SXSX.%SH.&SH.&SHSH.'.'WQ.(.)WQWQ.)VM.)WE.*WEW<.*W<XZ.*X-X-X-.*.+.,.-.-WU..././WXWU.0.0Y$WDY$XN.0XNXN.0UAXNTNTDTDUV.0TD.0.1TITI.1TI.2T?XLU,XLXF.1XFS5.1.2.3.4.4.5.6.7.7.8.9SK.9.:SK.;.;SX.<.=SHSH.=.>SH.>.?S/.?.@S/.A.A.BSUSUW<W<W<.BW<.BW<.C.C.D.E.F.FW0W0W0W0WD.FWDZCXSZ9Z9XSXSZ9ZRZHZH.DZHTNXNZ@XN.CTD.DTDTD.DTD.ETI.E.F.G.G.H.I.J.JXKT@T@SB.JXFXFS-.JXEXE.JSKXET%.JS@.K.L.L.M.NSJ.N.O.P.QSF.Q.R.SS/.SSWSU.SSUSUXWW<.SXZW4.S.TW4.UW4W4W4.U.U.V.WWCWD.WWC.XY%ZP.X.YZ9ZRXSZRZRZFXTXTZHZHXTZWZ@U=XNU=.U.V.WU=.W.X.Y.Z.ZV+/#V+T@/#T@/$U#U#U#/$XJURU#URSL/#SL/$/$/%/&/'/'/(SO/)/)/*S>S>/*/+/,XWXYZ1Z+Z+W4/+W4/,/,WC/-WCWCW5WC/-W5/-W5/.ZSZ7ZS/.ZKZWXTXTZWZWZ?Z?Z?Z=ZZ/,/,ZT/-ZTZEXGZVZVZIZIZVZV/+/,U=/-/-/.U</////0TPTP/0/1/2/3/3/4T=/5/5XJT=XJSN/5SNSNSO/5/6/7/7S>/8/9S>Z.SR/9Z0Z0/9Z*/9W4Y#Y#/9WCY$Y$WC/9XCXC/9/:/;X>/;/<X>X;/<ZSX;XSZS/<ZSZSZBXT/<ZBXUZ?XUZ>Z>ZX/;ZXZVZV/;ZVZVZVZV/;U=/;U=/<U<U</</=/=/>/?/@/@V./AV.V./AV.V.XR/AXRT(/ASNT(/B/B/CSC/D/D/E/FSRSRZ*XWZ*XXZ2Z4Z2/DX>/EX>X>X;/EX;Z;Z;ZN/EZXZXZ6XIZAZQXQXQXMV,V,/C/C/D/ET0/E/F/G/HT(/H/I/J/J/KSE/L/LSR/MXV/MX>/NX:X>X;X:/NX;X;/N/OX;XS/OXSZNZNZMXTV,/NV,/O/O/P/Q/R/R/S/T/USE/USESEXC/UXCXC/UX:Y%X:X:/UX:/VXDXD/V/W/W/X/YT/T5/Y/ZT5Y%/ZY%Y%/Z0#X@X@XMV,XMV&/Z0#0$0%0%XLT4X9V&0%XMV&T90%XLXLV&V&T9T90$T9T9T9XXXX0$VFXZXZVCVKXTXT0#VGXJXJ0#VHXF0#VH0$0$SE0%SE0%VI0&VI0&VF0'VF0'VC0(VCVCVKVCVK0'0(VKVK0(0)VKVK0)0*0+XC0+0,XCXC0,0-XCXC0-0.XCXC0.0/XCXC0/00XCXC00VG01VG01VH02VHVH02VH0303SE04SE04VI05VI05VF06VF06VC07VCVCVKVCVK06XC07XC07VG08VG08VHVGVGVHVHVGVGT9T9VGVGT9T9VGVGT9T9VGVGT9T9VGVG03VHVGVGVHVHVGVGVH02VGVGY&Y&VGVG01SEVGVGVJVJVGVGVJVJVGVGVJVJVGVG0.VIVGVGVIVIVGVGVIVIVGVGVIVIVGVG0+VFVGVGVFVFVGVGVFVFVGVG0)VCVGVGVCVKVGVGVKVKVGVGVKVKVGVGVKVKVGVG0%XCVGVGXCXCVGVGXCXCVGVGXCXCVGVGXCXCVGVGXCXCVGVG/XVGVGVGXNXNV'U6XOXOVATFVATFVATFV'U6V'U6V'U6V'U6U6U6U6V8UWUWU%U%V8U%V8U%U%U%U%TRT*V>T*V>V>VAV>VAVAVATFTFVAVATFTFVATFVATFVATFTFTFV'V'TFTFV'V'TFTFV'U6V'U6V'V'TFV'V'U6V'U6TRTRU%TRYHYHYUYUYHYH/BY7YHYHY7YG/AYGYGYGYGX./AX.X.W=X.X.X.W=X.X.W=X,W=X,W=W=W=X,W=X,X,X,X,X+X,X+X+X+X+WWX+X+X+WWX+X+WWWWX+XSWWWWWWVPVPVPVPVPVPUQT*V>T*V>T*V>T*V>V>VAV>V>V>VAV>V>VAVAV>VATFTFVAVATFTFVAVATFTFVATFV'U6T<T<V'U6V'U6U6U6U6V;U6U6V;V;YHYH/)YUYUYU/)YUYU/)/*/+YUY7/+Y7Y7Y7/+/,YGYG/,YGYGYGYG/,YGYGYGX.YGYGX.X.YGYGX.X./)X.X.X.X.X.X./)X.X./)X.W=W=X.W=X.W=X.W=W=X,W=X,W=W3W3W3X,X,W3X,X,X,X,/$X+X+X,W;X,/#X,W;X+X+W;W;WWWWW;X)W;X)X+X+WWWWX)WWX)WBX+X+WWWWWWWBWWWWWBWBWWVPWBWBVPVPWBW8WBW8W8W8W8VPW8W8VPVPW8VPUQT*XHXHT*V@XQXQV=U8U8V0.LV=V0V=V0V0V=V=TZTZV=V=TZTZTSTSV=TSV=V=TWV)TWV)TWV)TW.GV).GV).HV'V'V?V'V'U6V'U6V;U6V;V;V;V;U6V;V;U6V;V;UWV;V;V;V;V;U&U&Y4.AY4Y4.AY@.B.CXEXEY'.CYH.C.D.E.EYU.FYU.F.GY,Y,.G.HY,.I.I.JYU.K.K.LZ&Z&.L.MZ&Z&.MYV.N.O.O.P.QYG.Q.R.S.T.T.UYEYE.UYG.V.WYGY=YG.W.W.X.Y.Z.Z/#/$/%YG/%/&/'/'X./(/)/)X./*X.X.X./*WOX.X.WOVNX.X.WIWI/(/)VNVNWIWIVNVN/(X&/)/*X&X&/*X&/*WHVN/+WHWHVY/+X&X&X&/+X&W=X&W=/*/+/,/-WG/-/.//W=//W=W=W=W=//W3W=W=W3W3W3X,W%W%W3W3W3W%W%X,W%/,X,X,/,X,X,X+X+X+X+WRX+WRWBWBW8W8V=V=/)V=V=U>XPU>/(U>U>U>V=/(/)/*TWTW/*/+U>U>U>/+TTTTU>TTTWV)TWV)TT/)TTTTTLTL/)TL/)TLTL/*/*TU/+/,V;V;/,/-V;U6V;V;V;/,/-/.V;TBV;TB/-UKUK/.U-U-U-/.TB/.V2V2V2V2U$UJ/-Y@Y@/.Y@Y@/./////0YI/1/1/2/3/4YI/4YI/5Y,Y,/5Y,Y,/5/6/7/7/8/9/:/:/;/</=/=Z&/>/?Z&Z&/?/@/@/A/B/C/C/D/E/F/F/G/HY</H/IY<Y</I/JY/Y//J/KY//L/L/MY<Y</MYG/N/OY<Y<Y</O/O/P/Q/RYGYG/R/S/S/T/UZ%/U/VYGYG/V/WYGYG/WYQZ%/X/X/YWJWJ/Y/ZYG0#VTVTVT0#0#X.WJVR0#0$VRVRVTVR0$0%X.WOVRWOWOVNWOWOVRVRWPWPVNVNWPWPVY/YVNVNVYVYVNVNVYW=VYVYVNVN/WX(W=W=W2W2W=W=W2W2W2W2X(W2W3W3X'X'W2X'X'X'W3W3/RX'/RW%W%W%W%W%W&W&W%W%/Q/RW&WUWUWU/QWUWUWUWUWUWU/QX,X,/QX,/QX+X+X+WU/QWUWU/QWU/R/SX+WRX+WRX+WRX+/RWWW8WWWWX)WWX)X)U>/PU>U>TETE/P/QU>/QU>TT/QTT/RTT/RTLTLTLTL/RTL/STUTU/S/TTL/TTL/U/UUP/VUPV;/V/W/X/X/YUPUP/YUPUPUP/YU-XLXLYBYBYB/YYBYB/YYBYB/YYB/Z/ZYB0#YBYIYI0#0$YI0$YIYI0$YM0%0&0&0'YMYM0'0(0)0*0*0+0,0-0-0.Y*Y*0.0/000101020304Y*04Y*05Y9Y905Y9XVYRY9Y9YR04Y9Y9YG04Y905YGYG0506Y906Y907YGYG0708VQVQVWVQ0708090:VWVW0:XWVQVQVSVQWSWSWS09VSVS090:WSWP0:WSWPWPWSVNVS09VS0:WS0:0;0<0<VN0=0>VNVN0>0?0?0@0A0B0B0CW,W,VNVN0C0DVNX(X(X(0CX(X(X(X(W2WUWUX'X'WUWUX'X'WUX'X'X'X'0@X'WU0@WUWUWUWU0@0@0AWM0BWU0B0C0DWMWM0DWTX%0DX%X%0D0E0F0GU>0GXPV:0GUYV:U/0GTT0H0IUY0I0J0KTTTTUU0KTT0KTTTLTT0KTLTL0KUP0LUP0LUP0MUPXFY>XFS:0L0MS:S:YB0M0N0OS:0OS0S00OT'0PT'YM0PT'YC0PT'S0T&0PT&T&T&0P0QY*XVT&T&T&S9Y9Y9XV0P0P0Q0R0S0S0T0UVO0U0VW(0W0W0XVUVUVOVUWQ0XVUVUWQVU0WX#0XX#0X0YVU0Z0ZX#X#X#X#0ZX#X#0ZVS1#1$1$1%W7W7W7W71%W7W7W7W71%1%1&W71'1'1(1)1*1*1+W9W9W91+W91,X(X(W9W<X(WUWUWU1*W<W<W<WUWUW<WUWTWT1)1*V:1*UFUFU/U/1*U/TM1*TM1+UFULUF1+1+UE1,1-1-TL1.1/ULUL1/UI1/1011UL11XNULXN11UPXNUPXNUPU.U.UPUPUP10UP1011UOX2S:1112S:S:SA12SASASASZSZS0SZS2S0S0S2S0S0T&S0T&S0T&S0S0T&T&SYT&T&1,T&S9T&S9T&S91+1,1-WQS91-S9S91-1.WQWQ1.X#1/X#1/10WQWQX#X#10X#1011W+1212X#WEWE12W9X#13X#W9WEXXW9W9W9121213W<W<W913W<W<13W:W<1414WU1516WUWU16171718W<19WUWU19W<W<WU19X-191:1;W<1;X-X-X-WUWUX-WU1:WU1;WUWUWUWU1;WUWU1;WUWUWU1;1<WU1<WU1=1=1>WXX%UF1>XOUI1>UIUIUIUI1>UIUIUI1>UIU*UH1>1?TH1?TAU*V7U.U.TKTKU.UOU.U.XMXMV7TDU71<U7XMUOU'U.UZUZ1;XMXMV-1;XMXMV%1;XLTI1;T,UN1<1<SASASZXFSZS=1<SASZSZSZSZSZS=SZSZS2SZS2SZS2SZS2S0S0S2S2S0S0S017S0SYSYSYSXT&SXSXT&SHSXSHSXSHSXSH13SHSHSHSHSHSH1313WQSHWQ13WQS1S1WQ1314VMWQWQVMVMWQWQWQWEWEWEVMWEW<11W<XZW)11XZX-X-111213X*VXX*X*12VX13VX1314VX15VX15VX1616W0X*17WUWUW0WU16WUY$Y$Y$WDWUWD15WDWDWD15U*XNXN1516TYUAUVTDUVTDXMXM1516TD16TD17XL17TIU(TI17TITIS=17S=18S=18S5S<S2S2S218S<S<18SBS<1819S<S2S2S21919T#T#T#191:S-S-T#1:1;S.1;SYT#SY1;SY1<SK1<T$1=1>SYSYSK1>SYSXSK1>SK1>1?S@SXSX1?SX1?SXSX1@SXSXS3S3SHSHS3SFSH1>SFSFSH1>SHS/SHSFSFSF1=1>S/S/1>VM1?1@S/SUS/S/VMVMVMSUVMVMSUSU1=W'1>W'W<XZW<X-XZX-W<VXX-VXX-1<1<1=1>WK1>VXVXVXWKWKVXW0WK1=WK1>WDWDW0Y$ZHZGZHZGUVUVTDXMXMTDU+U+TD1:TDTDTDTDTDUBTIU,TITCTITIUBUBTCTCUBTCU,16U,UXUXUXUXTJU,U,TCV+UXTJV+T@XKXK13XKSV13SVSV13S.14S.1415S.XESK1516S@SQS@SL16S@S@SLS7S3S3S315S3S3SJS3S@S7S714S3S314SOSFSFSO1414SOSOSOSOSOSO14S/S/SFS/13SG14SGSGSW14SWS/S/S/SUS/SUSUSUW<W4W4W4VX11W4W>11W>W>W>11W>1213W4W?13WLY$W?1314W?WD14W?W?WCWLWCWD13WCWCWCWCWCW5W5ZPW5W5ZPY%W5W5U+U+1011U+U+11U=U=11U=U=TDTDU=U=TDUBTDUBU=U=U=TXTXUBTXUBUBV+UBUBUBV+UBV+T@U#T@U#1*U#1+U#U#U#1+U#SL1+S7S71+1,1-1.S71.S7SJSJSJSJSO1-SJSNSJ1-SOSJSOSJSOSOSOSO1,SO1-SO1-SOSO1-SG1.S>1.SWS>1/SWSW1/SWSUSUSWXW1.1/S>S>1/WLWLWLW4WLW4W4WLWLWL1.WLWCW4W4WCW5WCW5W5Y%W5ZSW5ZSW5ZSZ7Z7Z7ZBZZXIZZZ5Z=XHZOXHZOXHZ5ZO1&V*U=U=V*TXV*1&U=U<U=U<UB1%U<V$V$UBV$TPV$1$U<U<UBV+TPTPV+V+TPTPT@T@TPT-T-U#T-U#TPT-TPV.T-0W0XT=U#U#T=T=0W0X0Y0ZT=0ZT=T=0Z1#U@U@SNSNSN1#SOSOSOSPSNSPSPSP0Y0ZSPSP0Z1#SPSPSP1#SP1$1$SR1%SRZ.Z.XWZ3Z3Z*Z3Z*W4W4Z,Y#W40ZY$Y$WCW*WCW*W5W5Y%X>W5Y%X>Y%Y%X>XCX>Y%W5X>Y%W5ZSY%X;ZSZSX;XSZBZBZSXSZBZBZ;Z;Z>Z>Z>ZXZTXGXGZVZVZVZVZAU=U<0NU<V,0NV,0OU<U<U<0OU<T;0OT;TPTPU<TGTPTPTGTGT;0MT;TGTGTG0MTG0MV.V.V.0MV.0NV.0NT=0OT=SNSNT(T(SNSN0NT(T(SCT(SCSPSPSC0MSP0M0NSDSDSD0N0OSDSRSDSD0NSRSRSRSD0N0OSRXCX>XCX>XCX>XCX>X>0MX>X>Z;XTZNZNV,T/0L0MT10MT50N0NT;T0T00N0O0P0QT;T;0Q0R0R0S0TV.T0T;T00T0T0U0VV.T(SCT(SCT(T(T(SET(SESESESCSCSC0S0SSESESESESE0S0TSESR0TSR0TSESESEXCX>XCX>XCX:XCX:X:X;X:XDX;X;XDXDX;X;XD0PX;X;0P0Q0QT60R0S0ST30T0UT2T0T70UT0T0T00UT70UT5T50U0V0WT.T00W0X0Y0YV.UM0Z0Z1#T.T.UMUMT.XL0ZSESESEXCXCXCX?0YX:X?Y%X:XDX:0YX:0YX:0ZXDXDXB0ZXDXD0ZXDV,V,V,0Z0ZT5T5T5V,0ZV,V,T.T.0ZT.T/0ZT/T/X:0ZY%Y%XBXBX=0ZXBXBX@X@V,0YV,T40Y0ZT4T4V&T4V&V&T4T40YT40YT/T4T4V&T9V&V&XLX9T9XLT9T9V&T9VIVFVIVFVDVGVDVGXJXJT9VHXFXFVHY&VHY&VHY&Y&SEY&SEY&SEY&SEVJVIVJVIVJVIVJVIVIVFVIVFVIVFVIVFVFVCVFVCVFVCVFVCVBVBVKVKVBVBVKVKVBVBVKVKVBVBVKVKVBVBVKXCVBVBXCXCVKXCVKXCVDVDXCXCVDVDXCXCVDVDXCXCVDVDXCXCVDVDXCXCVDVDXCXCVDVDXCXCVDVDXCXCVDVDXCXCVDVDXCXCVDVGXCVGXCVGXCVGT9VHT9VHT9VHT9VHVHY&VHY&VHY&VHY&Y&SEY&SEY&SEY&SEVJVIVJVIVJVIVJVIVIVFVIVFVIVFVIVFVFVCVFVCVFVCVFVCVKXCVKXCVKXCVKXCXCVGXCVGXCVGXCVGXMVHVGVHT9VHT9VHVHY&VHY&Y&SEY&SEVJVIVJVIVIVFVIVFVFVCVFVCVKXCVKXCXCVGXCVGYHYH/U/VYHYH/VYGYGX.YGYGYHYHYH/UYH/UYHYU/UY7Y7Y7XRY7/UYDY7Y7/UY7YU/UY7Y7Y7Y7/U/VY7/VYGYGYGYG/VYGYGYG/VY=YGX.X.X.X.X./U/VX.X.X&X&X,X,/UW3X,W;X,X,V=V=U8V=TWV)TWV)V)V?V)V?V)/QV)V)Y4Y4Y4/QY@Y@/QY@/Q/RY4Y4Y8/RY@Y@Y'Y,Y'/RYHYHYH/RYHY3Y3Y3Y3/QY3Y3/QYUYUYUYUYUY3YUY3Y3/P/QY3Y3/Q/RY3/RY3Y3YUYU/R/SY,/SY,/TYUYDYUYUYDY7YVYV/R/SYL/T/TYUY3Z&YUXRZ&Z&XRY;/SY;/SZ$Y;/TY7/TYVYVYLYLYL/TYL/TYLYL/T/UYVYG/UYGYGYG/UYGYL/VZ$Z$/VZ$Z$Z$Z$/V/V/WZ&/X/X/YYEYE/YYEYEYE/YYEYEYEYGYGYEYGYE/XYEYEYGYG/XYG/XY=/YYG/YY=Y=Y=Y=Y=Y=/YY=Y=YGY=Y=YN/XYNYGYGYG/XYGYGYG/XYG/XYGYGYXYXYX/X/X/Y/Z0#0#0$YNYNYN0$YN0%Y=X.0%X.YN0%0&0'X.X.0'X.0'0(0)0*0*X.X.X.X.0*X.WOX.X.VNVNX.WIVN0)0)0*0+X&WIX&WIWHX&X&WHWHX&X&WHX&WHWHWIWHWH0'VN0(0(WHVYVYX&X&X&0(WH0(WHWH0(WG0)WGWH0)VYVYVY0)VYVY0)0*W=W=0*WGVYWGWGW=WGW=W=0)W=W30)W3W3W3X,X,WUWUX,X,WUWUV=V=0'0(0(U>U>U>TWTWV=TWV=V=0'0(V=V=0(TOTWTW0(TWTWTWTW0(U>U>U>0(TLTL0(US0(TLTTTL0(TLTLTLTL0(TLTL0(V;TUTU0(TUTLTL0(TU0)0*TU0*TUTU0*V;TU0+V;V;UP0+V;UPV;UPUP0*UP0+V;V;UKUKUKU-UKU-U-0)U-U-U&V20)V2Y4Y4XEY@Y@Y@YIYIY@0'YI0(Y@Y@YIYIY@Y@Y@0'Y@Y'0'0(YI0(YIYIY'Y'0(0)0)0*0+Y,0+0,YIYI0,Y,0-0.YIYIYI0.0.0/YI00Y,Y,00Y,Y,000102Y,02Y,0303YK04YK04Y,0506Y,Y,06070708YM09090:YMYMY,0:0;0<0<0=Z#Z#YM0=YMYM0=0>0?0@Z&Z&0@Z&YK0@0A0B0B0C0D0EZ&Z&0E0FZ&Z&0F0GZ#0GZ#0H0HY-0I0J0J0K0L0M0MY00N0O0O0PY0Y00P0QY00R0R0S0TY+0TY/0UY/0U0VZ&0W0W0XY<Y<0X0YY<Y<0YYEY<Y<YEYEY<Y<0X0YY/Y/Y<0YY/Y/0Y0ZY/1#1#Y<Y21$1$1%1&1'1'1(1)Y<1)Y<Y<Y<YGYGY<1)Y<1)Y<Y<1)1*Y<Y<Y<1*YRYRY<1*1+1,1,Y<Z(1-1-1.YRYRZ(1.YRYG1.1/Y<Y<YGYG1/YGYG1/101111121314Z%Z%YGZ%Y<Y<131414YGYGYGYG14YG15Z%1516YG16YQ171818YQWJWJYQ18YQWJ18X.WJWJ1819YGYGWJWJY)19Y)Y)YGY)VTVTVQVQX.X.17WJX.X.X.17X.X.17X.1718VQVQ18VQVQVQVYVY18VYX(X(18X(X'18X'X'W3W318W%18W%WU1919WUWUWUW%WUWUWUWU18WUWU18X,WUWUX,X+X+X+WUX+WUWUX+X+WUWUWUWU15WU15X+16X+WRWRX%16U>TETETETETEU>U>TETETTTT13TTTTTTTETTTETETETE12TT12TLTLTLTL12TLTUTLTUTL12TUTU12TUTU121314141516U016171819U019U01:U01:1;UPV;V;V;1;1;V;1<UP1<1=UPUPV;V;1=1>V;1>UPUP1>UPUPUP1>U-XLU-YBYB1>1?YBYB1?1@YIYI1@YI1@1AYBYB1AYB1BYB1BYBYBYB1B1CYBYB1C1DYBYBYI1DYI1E1EYM1FYMYIYIYI1F1FYM1GYMYMYMYM1GZ'Z'YMZ'1F1GZ'Z'YPYP1GYPZ'Z'YMYM1F1GYMYJ1GY+YPY+Y+1GY+1H1H1I1J1KY+1K1LYSYWYWY*Y*1K1LY*Y*1LY/1M1NY/Y/1N1OYTYT1O1PYTYT1PYT1P1Q1R1SY/Y/1SXVYTYT1SY9YTXVY9Y9Y*1RY*Y*Y*Y*Y*1R1RY91SY9YRYGXVXVYGYG1RYGWZWZY9Y9WZWZWZ1QWZ1QWZWZ1QX/1R1SY91SY91T1TYG1UWZYGYG1U1V1VVW1W1XVWVWVW1X1X1YX#X#1Y1ZX#X#1ZXW2#X#2#2$VSVSVSVSX#2$VSVS2$2%WSWS2%WSWSWS2%2&VS2&VSVSWSWYWS2&2&2'VSVSWSWSVSWS2&VN2'VNVNVNVN2'VNVN2'2(2(2)2*W#2*2+W#W#WY2+2,2-2-2.2/2020W,21W,W,W,21W7212223W#W#W#W#X(22W#W#W#W#22W#W#W#W#X(X(X'X'WUWUX'WUWUWUWUWUWU2/WU2/20WM20WMWMWMWMWM2021WU21WUWUWUWU21WM2122WMWM22WT23WTX%X)X%X)U>U>U>2222TTUYUYU>22U>U>UYUY22UYU>U>2223U>U>2324TT24UYTTUY24UYUYUY24UY25UY25UYUYU/25U/U/2526U/U/26TTTMUUTTTLTLTLTLTL25TL2526TL272728TLUPTL28TL29TL29TL2:2:YBYB2;YBYB2;YBYBYBS0S02:2;S:S:2;S02<S0S0S0S:S0S0T'2;T'2;T'2<T'YMYMYCYCT'T'S0T'2:T&T&T&Y*2:Y*2;Y9Y92;2<2<2=WFWFY9Y92=Y9Y92=2>2?2?W(WFVZW(W(2?W(XV2?W62@2@W(2A2B2B2CS9W62CY9W(W(2C2DW(W(W(2DW(2E2E2F2GVU2GVUVUVUWQ2GWQWQ2GX#2H2IVU2I2JX#VU2JVUVUX#X#2JX#2JX#VU2KX#2KX#X#X#2KX#X#2K2LX#2MX#W72MW72MW7W7W7VS2MW7W7W72MW7W7X#2MX#X#W7W7W7W9W72LW7W72LW7W7W7W7W72L2MW,W,2MW9W7W9W9W92LW9W9W9W9W9W9W<W7W7W72K2KW92LW92L2MW92NW92N2O2PW<W<2PW<WT2PWTX%2PX%X%X%V:U/V:V:UFU/UFUFTMUUTMTMTMTMTM2MUFULUFUF2LTLTMUETM2L2M2NUEULULULTLTL2MTLUL2MULULTLTL2MTLULUIULUIULUL2LULUL2LULUL2LULUIUL2LXNUEXN2LUPXNXNUPUOUPUOUPUOUPUOUPU.U.U.X2SASASAS:S:SASASAS0SASZ2FS9T&S9S9VO2F2GVOWQWQWQS9WQS9S9WQWQS9WQVUVUWQWQW@2CWQ2DX#X#WQX#WQWQWQ2CWQ2CWQWQ2CWN2D2EX#X#2EX#WNX#W+W+X#2DW+2EW+2EW+WE2EX#2FXXX#2FX#2GX#W9X#W92FW<W<W<W92FW92G2GW<W<W<W9W<W9W9W<2FW<2GW<2GW<W<W:WUW:W:W:W:W<W<W:W:2EW:2EW:W:2FW<X$2F2GW<W<W<2G2G2H2IW)2IW)W<W)X$X$2IW<W<W<W<2IW<W<W)2IW<W<2IW<W)2IW)2JW<X-W<X-X-WU2IWU2IWUX-X-WUWUWU2IWUWUVXWUWUWUWU2HWUWU2HWUWUWU2HWUWUWXY$WXWUWX2GWXWXY$2GX%UFUFUF2GUFUI2GUIUI2GUIUIUHUHUIU*UHTH2FTHUH2FUHTHUH2FU*TAU7UZU7U7UZV-XMV-V-V%XMXM2CV<V5V52CV1U;2DU)U)TVUDXFSAXF2C2CS=S=S=S0SYSYSYS92BSHSHSHS1SHS1XWWQSHWQSHSHS1S1WQWQVM2?WQ2?VMVMW<W)W<W)W)X-2>X-WUWUX-X*X-X-VXVX2<X*VXVXVXVXX-VXX-2;X-VXX*2;VXVXVXX*VX2;VX2;VXVXWUWUVXVXVXVXY#WU29VXX*VX29W0X*W0WU29WUWUWXWXWXWDUI28XNXNU*V7TYTYV7V72728TI28TITITQU;28TITDTITITITITI27TIUDUDV6V4V#V#26TIS=S=262727S=S5S5S=S2S=S2S2S2S<S2XF25XFSBS<S2S<S-SBS<24SVS2T#S2T#S2S2S2T#S2S2S-S-T#T#21T#S.21S.S.S-S.S-21SYSY21SYSYSYSY2121SKSKSK21T$SMT$S.21S.SMT$SKT$SK20SKSKSKSKS@SK2020S@21SXSK21SKS@SXSX21SX21SX22SXSXSXSXS3SHSHSHSFSHS1SHS/S/2/S/S/2/S1S/S/S1VMS1S1S/2.S/S?VMVM2.XWW<W<2.W'W<W'W'W'VXVX2-Y#VXVXVXWK2,VXWKWKVX2,VXVXX-2,X-VXX*W0WKW0WKW0W0W0TITITD2*U,XLU,UXTJXKTJT@SV2(SVSV2(S.S-S.2(S.XES.2(2)2*2+2+SK2,SKSKSKS@S@SKS@2+2,SQSQSLSLS3S3S32+S7SJS7SJ2*S3SOSOSFSF2*SOSOSOSJSOSOSOSO2)SOSGSO2)2)SGSGSGSG2)2*SWVXVXW>2*VXVXVXW>W>W>2)W>W42)W4W42)W4W4W4WL2)WLWLY$W$W?2)2)W?W?W?W?W?WC2)WDWDWDWCXMU+U=U+U+U+2'U+U+U+2'U=U=U+U=U=T@U#T@2&T-U#T-U#U#U#U#2%SLS7SLS7S72$2%2&S7S7SJ2&SN2&XRSN2&SNSNSNS7SJSJSJ2%SJSJSJSJSJSJSOSO2$SO2%2%2&SO2'SOS8SO2'SGSG2'S>2'S>S8S>2'SW2(2)S>SWS>S>SWSW2(SWS>SWS>S>SWXW2'XWWLWLW4WLWLWC2&WCU=V*U=U=V*V*V*U<UBUBUB2$V$V$V$2$T-T=T-T=2#V.V.V.U#V(2#T=V(V(T=2#2#T=T=T=T=2#T=U@T=2#T=T=2#2$2%2&V(V(2&XJSNSNSN2&SO2&SP2'SPSP2'SOSOS>SPSPS>S>2&S>SPSPSP2&2&2'SR2(S6SRS6SRS6SR2'S6WCWC2'WCU=U=2'2(2(U<V,U<V,U<V,U<U<U<2'U<U<U<2'T;2'TGTGTGTGTG2'TG2'V.V.V.TGV.TG2'2'V.V.V.T=T=V.2'V.T=V.V.2&SNT(T(SPSPSC2&SPSPSPSDSPSDSDSDSC2$SCSCSDSDSC2$SRS6SR2$2$SRSDSRSDSD2$SDX>X;X>X;V,V,V,T6T2T2T6T2T1T5T1T51XT5T5T5T51XT5T5T/T/T/1XT8T01XT0T21XT2T21XT0T/T0T0T0T01X1XT;1YT;1YTGT;TGTGV.V.V.T;T;T;1XT0T0T01XT;T01X1YT0V.V.V.1XV.V.V.SC1XSE1YSC1YSCSESE1YSE1Z1ZSESSSESESESE1ZSESTSESEX;X;XDXDX;X;XDXD1W1XXDXDV,T6V,T6V,T6V,T31VT3T3T3V,T3V,T3V,T3T51UT3T31UT51UT01VT0T0T0T01VT7T0T71VT01V1WT.1WT.T.T.1WT.T.T.1W1X1YUMT01Y1Z2#2#UMUMUM2#V.UM2$2$2%UMV.T.2%T.T.2%UMT.2&SE2&SESEXCXCX?2&2&XDXDXDXB2&XBXBXBXB2&XB2&2'XBXB2'XBXBXBV,2'V,2(2(T5T5T5V,T5V,T/T.T.2'T.T5T5T/T/2&XBXBXBX=XSX@X@V,2%V,T4T/T/T42%T/T/2%2&T4T4V&T4T/T/T4T4YU2$YUYU2$Y72%Y7YHYH2%2&YHYHYHYUYUYUYH2%YUY7Y7Y7YUYDYUYDYDY7YDY7YUY7Y7Y7Y7Y7Y71YY7Y7YGYGY7Y7YGYGYGYGY7YG1VY=Y=Y=1V1WX&X&X&1WX&X&X,X,X,W3V?V?V)V?Y4Y4Y41U1UY@Y@1V1V1WY4Y4Y@Y@Y4Y4Y8Y8Y@Y@1U1V1W1XYH1XYUYUY3YUY3Y3YHYU1WYUY,1WY,Y,1WY3Y,1XY3Y31XY,Y3Y3Y31X1XYUY31YYUYUY,Y,Y3Y3Y,Y3Z&Z&1WZ&1WZ&1X1YXRYVYLYLYVYVYLYLYLYLYL1WYUYUY3YUZ&Y;Z&Z&Z$1UZ$Z$Y;Z$Y;Y;Y7Y7YVYVYLYL1SYLYL1SYLYLYVYGYVYVYGYGYV1RYGYG1RYGYVYVYLYLYLYGYLYLZ$Z$Y;Z$Z$Z$Z$YEZ&1NZ&Z&Z$Z$1NYE1NYEZ&YEZ$1NYEYE1NYEYEYEYLYLZ$YEYEYGYEYEYEYGYE1LYEYGYGYG1KY=Y=Y=Y=Y=YGYGYGYGY=1JY=Y=Y=1JY=Y=Y=1JYGYGYG1JYGYGYX1JYGYX1JYX1J1KYQYN1K1LYGYGYN1LYGYGYGYGYG1LYGYGYG1LYXYX1LYNYXYN1LYNYNYNYN1LYNX.X.X.Y=Y=1KYNYNX.YNYNYNYN1J1KYN1KYN1LX.X.1LX.1LYGYGYGYN1LYG1MYGYGYG1MX.X.1MX.X.1MX.X.X.1MX.WOVN1MVNVNX.X.X.1MX.X.X&X&X.1LX&X&WHWH1LWHVYVYVN1LVYWHVYVYX&X&X&WGX&WHWHWHWGWG1IWGWHWGWHWGWHVYVYVYVY1GVYVYWGWGWGW=W=W=1FW=WGWG1FWGW=1FW=W3W=W=1FW3V=V=V=1FV=V=1F1GV=1GU>U>V=V=U>U>V=V=U>1FV=V=1FU>TWTWTTTTTWTWTTTTU>TEU>1DTT1DTTTT1D1ETLTL1ETLTLTLTL1ETLTLV;1EV;V;1ETU1F1GTUTUUGTU1FUG1G1HTUTUTLTLTU1GTUTU1GV;TUV;V;V;TUTU1FUKUPUKUP1FUPUKUP1FUPUPU-U-U-1FTBTBTBV2Y@Y@Y61E1EY6YI1FY@Y@1FYIYI1FYI1G1G1H1IY.YI1IYIYI1I1JY.Y.1J1KY.Y.Y'Y'1K1L1L1M1NY,1N1O1P1Q1QY.YI1RY.Y.1RY.Y.Y,1R1S1S1TYIYI1TY,1U1V1V1WZ)Z)YI1W1X1Y1YZ)1ZZ)1Z2#2$2%Y,Y,2%2&Y,2&Y,2'Y,Y,Y,2'Y,2'2(2)2)2*2+YKY,YKY,Y,2*YKYKYKYKYKY,YK2)Y,2*Y,2*2+Z)Z)2+2,Z)Z)2,2-2.Z#2.Y,Z#2/Z)Z)Z)2/Z)Z)2/20YM20YMYMZ)20212222YMYMYMY,Y,Y,2222232425Z#25Z#Z#25Z#Z#Z#2526Z#Z#2627YMYM2728292:2:2;Y?Y?2;2<Z'Z'Y?Y?Z'Z'Z&Z&2;2<YKZ&YKYKYKYKYK2;YKYK2;2<2<Z&YKYKZ&Z&2<2=YKYK2=2>YK2>2?Y-2?2@Y-Y-Z&Z&Y-Y-2?2@Y-Y-2@Z&Y-Y-Z#2@Z#Z#Z#2@2A2B2BY-2C2DY02DY0Y02D2EY0Y0Y?2EY?Y?2E2FZ'Z'2F2GZ'Z'Z'Z'2G2HY0Y0Y02HZ'Z'Z'2HZ'2H2I2JY-Y-2J2KY-2K2L2M2M2NY0Y02N2OY0Y0Y0Y/2OY/Y0Y02O2PY0Y02P2Q2QY+2RY+Y02RY/2SY/Y/Y+2SZ&2SZ&Z&2SYEYEYE2SY<Z&2TYEYE2TY<YEYEY<Y<Z&Z&2SY<2SY<Y<Y<YEYEY<YEYYYY2RYYYYY<2R2SY<Y<Y<2SY<Y<Y/Y/Y<2RY2Y2Y2Y2Y/2RY<Y<2R2S2SY<Y22TY2Y2Y22TY22TY<Y<2TY<2U2VY<Y<2VY/YEYEYE2VYEYEY<Y<2U2VY<Y<YGY<Y<Y<YGYGY<Y<Y<2TY<Y<2T2UY<Y<2UY<Y<Y<Y<Y<Y<2UY<Y<2U2VY<2VY<Y<2VZ(Z(Z(Y<Y<Z(Y<Z(Y<Z(Y<Y<Y<2TY<Z(Z(Y<Z(Z(Y<XVXVYGYGY<2RYGYGY<YGY<2QY<YGYGYGYGYQYGYG2PZ%2P2QZ%Z%YQ2QYQYQ2QYQYQYQYQYQZ%2QYQYQZ%Z%Y<2PY<Y<2PYGYGYGY<2P2Q2R2RZ%Z%Z%YG2RYGYGZ%Z%Z%YG2QYGYGYG2QYQYQYQYQYQ2Q2RYQYQ2RYQZ%WJ2RWJYNYNYQYQYNYNYN2Q2Q2RYGY)Y)WJY)Y)Y)VTY)Y)WJ2PWJWJX.X.VRVR2OX.VRX.VTVTVT2OVTVT2O2PVTVT2PVQVYVYVNVNX(X(2OX(2O2PX'X'2PW%W%W%W%W%W&W%2O2PWUWUW%W%2PWUWU2PWUWU2PX,X,X,WUWUWUX+WUWUWUX+2NX+X+X+WRWRX%X%2MTT2NTTTT2NTTTTTTTTTT2NTLTUTLTU2M2NTL2O2OTUU0U0TUTU2O2PTU2PUPUP2PV;UPUPTLTLTLU0TLU0U0U0TL2NTL2OTLU0TL2OU0U0U5U0TL2NTLTL2NU22OTLU0UPU0UPU02NU02OU0UPUPUP2N2OUPUPV;V;V;2O2OV;V;V;V;UPUPUPV;V;V;UPV;2MUPUPV;V;UPUPV;V;UPUP2KUPUPUP2KUPUPUPUPUKUPUKYB2JY>Y>Y>2JY>Y>2J2KY>Y>YBYB2KYBYIYI2KYIYB2KYBYBYIYIYBYBY>2JY>2KY>2KY>YBY>2KY>YBYIYIYBYBYIYIYB2JYIYI2J2KYIYI2K2L2LYM2M2NYI2NYIYIYMYM2NYM2NYMYIXRYIYIYI2N2NYMYIYMYIYMYIXR2MYMYMYMZ'2MZ'Z'YPYP2MYPYPYPZ'2MZ'2MZ'Z'2M2N2O2P2P2Q2R2SY/Y/Y+Y+Y+2RY+Y+YJYJYJ2RYJ2RYW2SYJ2SXRYWYWYWYW2SY+Y+2SY+2S2TYSYS2T2UYWY*2UY*Y*Y*2UY/Y/Y/2U2V2WYTY/Y/YTYTY/2VYTYT2V2WYTYTYSYTYSYTYTYTYTY*YTYT2UYTY/Y/2UY/Y/Y/2UY/2UYTYTYTYT2UYTYT2U2VYTYT2VY92WY9Y*Y*Y*Y9Y*2VY*Y*Y*Y9Y9Y92UY9Y*Y*YGYGYG2UWZWZY9WZYGYGWZWZY92SY92TY92TY9Y92T2U2VX#2VX#X#X#Y9X#Y9X#YGYGWZYGWZWZ2TWZYGYG2TYGYG2TYGVWX/VWX/VWX/X/2SX/VWVWX/VWVWVW2RVW2R2SX#X#2S2TX#X#2TX#X#X#X#VWX#2TVWVW2TVWX#VWX#X#WSWSVSVSWSWS2R2SVSVSX#X#VSVS2RVSVSVS2RVS2RWS2SWSVS2SVSVSWSWSVSWSVS2RVSVSWSWYWS2R2R2SVS2TWSWS2TWSVNVN2TVNWP2TWPVNVNVNVN2TVNVN2TWYWYW#W#W#2SVNW#W#VNVNW#W#W#W#2R2SVNW#W#W#W#2RW#W#2R2S2TWYWYWY2T2U2U2V2WW,WY2W2X2Y2Y2Z3#3$3$3%W#3&3&3'W#W#W,3'WS3(WS3(WSW,W,W,3(W,3(3)3*3+3+3,3-3.3.3/W#W#3/30W#W#VNVNW#W#3/WUWMWMWUWU3/WMWU3/30WMWU30WMWMWMWMWM30303132WTWUWUWU32WUWUWU32WU32WMWM32X+WMX+WMWMWM323233WTWTU>U>U>33U>TTU>UYU>32U>3333UYUYUYU>33XPV:3334V:V:V:34V:V:V:34V:U/TTTT34TT34TTUYUYTTTTUYTTUYTTUY33UYTTUYTTUYUYU/32UYUYU/U/UYTT31U/3132UUUU32TLTLTLTL32TLTLUPUP3233TLUPTLUPTLTLTL3232UPUPUPUPUP32UP32UP33UP33UPTLUPTLUPUPUP32YBYBYBYBYBS:3232YB33S:S:33S:S:S:S0S:33S0S033S033S0S0S0S033S034S0S0S034S034T'T'T'T&34T&Y9Y93435Y*35Y*Y*35Y9Y*XV35Y9Y*Y9WFW-WFWFW-34WF35Y9Y9W-W-Y9Y93435Y935363737W(W(W(W-W-37WF3738393:VZVZ3:3;3;3<3=W/3=W(3>W(3>3?VOVOW(W(VOVOW.3>S93?3?3@W63AY9Y93A3BY9Y9Y9W(Y93AW(W(W(W(W(3AW(3AVUVU3AY9W(W(3A3BVUVU3BVUVUVU3B3CVUVUWQVUWQWQX#X#3BX#3BX#VU3CX#X#3CX#3CX#X#X#VU3C3D3E3EX#3FX#3FX#VU3GVUVUVU3G3GX#3H3IVSX#X#X#3HVSX#X#VSVSVS3HVSVS3HVS3HVSX#VSX#X#X#W7VSVSW7W73F3GW7W7W73GW7W7W7W7X#3GW,3GW7W73GW7W7W7W7W7W73GW7W73G3HW7W93HW9W7W9W9W9W73GW7W7W73G3H3I3IW9W9W9W93IW93J3JW<3KW<W93KW9W9W93K3L3MW93MW93N3NW<W<W<W<W<3NW<WTWTWT3NWTY%X%Y%TMTMULULUU3LUUUUULUEUL3LTM3LTMUL3LULULULUE3LULUEUETLUE3LTLTLUE3LULUL3LUL3L3MUEUEUIULUI3M3MTLUEUETL3MXNUPT&S9T&3MS9S9S93M3MWQWQWQW@3MW@W@W@W@WQ3MWQWQWQ3MWQ3MWQWQVVWN3MWNWNWNWQWNWNWNW+W+X#X#WEX#X#3JW+3KW+W+W+WE3J3KWEWEWEX#3KX#3KXXWEWE3KW7X#3LX#3LX#X#W9W9W9W<W9W9W93KW9W<W<W<3JW<W<W<W<W<3JW:3JW:W<W<W<W:W<W<3I3JW<W<W:3JW:W:W:W:3JW:W<W<3JW<X$X$W<W<W<W<W<3IW)W)3I3J3JW<W)W)3J3K3LW)3L3MW<W)X$X$W<W<W<W<W<X-W)3KW)W)3KW<W)W<W)W)3KW<W)W<W)W)X-WUWUWU3IWUX-X-WUWUVXVXWUWUWU3HWUWU3HWUWUWU3HWUWUWXWXWXWXY$WXX%UFUFT>3FUFUFUIUIUI3EUIUIUH3EUH3FUHUH3FTHTH3FTHTAV%3FV%V5T+T+T+3FV3T,3FT,XFSASA3FSZSZ3FS=S9S9SHSH3EWQVMVMWQWQVMVM3DX-W)X-X-3DVXVXVXVXX-VXX*X*3C3DVX3DVXVXVX3DVXVXVXVXX*VXW0W0X*W03B3CWUWUUI3CUIU*TYV7TYV7V7V7V7UAT:T:3AT:3ATQTITITDTDTD3A3AV#TITIS=S=3AS4S=3A3B3CS=S=S=3CS<S<XFSBSBSBSBSVS-T#S-S-T#3@S.S.3@S.S.S.T#SYT#T#SYSYSKSKSYSKSKSKSMT#SM3=SMT$SMT$SYSKSKSKSK3;SKS@SKS@SKS@3:S@S@S@SKS@SKS@39SXSXSXSXSX39SX39SXSXSXS1S1S/S/S1S1S/S/S1S1S?S?S?S?36SUW<W<W<W'35VXVXVXVXVXWKWKVXWKVXWKX-VXX-VXTITITD3232S-S-S-S-S-S-S.S-S-S-S.S.30S.31SMSMSM31S.31S.S.313233SMT$T$T$33T$33T$XESKSKXRSQS@S@SQS@S331S3S3S3S331S331SOSOSOSOSOSO3131SG32SGSOSO32SGSGSWSWSW3132SGSWW>VXW>W>W>W>W431W431W4W4W>31W432W?W?WLW?W?31W?W?Y$W?W$31W?W?WCWCU+U+U=U+U+U+U+U=U#U#3.U#U#U#U#3.S7S7S73.S73.XRSNSNSJ3.SJ3.SJSJSJ3.SJSNSN3.SJSNSNS7S73.SJSOSGSO3.SO3.3/SISOSOSO3/SISISI3/S8S83/S8SOS>SOS>3.S>SISISI3.3/3030SWSWSWS>30S>S>30SWS>SWSWSW30SW30S>S>S>30WCWCWCUB30V$V$V$V$V$30V.30V.V.V(V(T=30V(V(30U@T=30T=T=30U@T=U@T=U@T=T=V(U#3/V(3/U#V(V(V(V(3/V(V(V(V(U@3.V(U@U@SN3.SNSOSOSO3.SOSP3.SPSP3.SO3/30S>S>SP30SPS6S6S6SPSPSP3/S6S6S63/SR3/SR30S630SRSRW4WCW4WCU=U=U=3/U=V,V,V,V,U<V,V,U<U<3-T5U<U<T5T53,TGTGTGTGTGTG3,TPTP3,V.TGV.3,V.TG3,TGV.V.T=T=T=SNSNT(T(SD3*SCSDSCSDSCSDSDSDSE3)S6S63)SRSD3)SDSDSDSD3)SDT53)T5T5T5T;T53)T/3)T/T/T83)T8T0T/T/T2T/T/T03(3)T0T0T03)T;T;3)T;3)3*T;T;T;3*T;TGT;3*T;T0T03*3+V.3+T0T0T0T0T0V.V.T0V.3*V.SC3*3+SESCSESESESCSCSC3*SESESE3*3*SSSSSSSESESSSSSESE3)ST3)XDXDXDXD3)XDXDT3T6T3T3T53(T53)T3T33)3*3*3+T73,T7T0T7T0T0T0T03+T0T0T5T5T0T03*T.T0T.T5T.T03)T.T.T5T.T5T.T03(3)UMUM3)UMUM3)UM3*UMT03*T03+T0T03+T0T03+T0UM3+UMUMUMV.V.V.3+V.V.UMUMUMV.UMUMV.V.3)V.3)UMT.T.UMUM3)UMUMUMT.T.3(SSSESEXCX:X?X:X:3'X:XDXD3'XBXBX:XB3'XBXDXD3'XBXDXDXBXBXD3&XB3'V,T5V,T5V,T5V,T5T5T5V,T5T5T.T53$3$XBX:XBV,V,V,T/T43#T4T43#T4T4T4T43#T4T4Y7Y73#3$Y7Y73$Y73$Y7Y7Y7YHYH3$YGYHYH3$3%YHYUYUYUY7Y7YGYGYGY=Y=Y=2Z3#X.X&3#3$X&X&3$X.X&X&Y43$3%Y@Y4Y43%Y@Y@Y@3%Y@Y@Y43%Y4Y43%Y4Y4Y'3%Y'Y'3%Y,3&Y,Y'Y'Y'3&3&Y,3'Y,YH3'YUYUYHYH3'YHY3Y3Y,Y,Y3Y3Y,3&Y,3&Y,Y,3&Y,Y,Y,Y3Y3Y,Y,Y33%Y3Y33%YUYUYUY,Z&Y,Z&Y,3$3%3&3&Z&Y,Y,Z&Z&3&Z&YLYL3&3'YLZ$Z$Z$YLYL3&YLYVYV3&3'YV3'YVYG3'YGYGYGZ&Z$Z&Z&Z&YEZ&YEZ&YEZ&Z&Z$Z$YEYEYEZ$YEYEYE2ZYEYE2Z3#YGYGY=YGY=Y=Y=Y=YNYNYNYN2YYN2YYGYXYXYGYGYXYXYG2XYGYGYXYNYX2XYNYN2XYNYG2XYGYG2XYNYGYGYNYN2XYGYGYGYNYNYGYGYG2WYXYNYNYNYN2VYNYNYN2V2WX.Y=Y=YNYNYN2VYNYG2VYNYNYNYNYN2VX.2VX.YNYNX.X.2VX.YNYGYGYGYN2UX.X.2UX.X.X.YGYGYG2U2UX.2VX.2VYGX.2WX.X.2WX.WIWIVNWIX.X.2V2WX.X&X&X&WHWHWHVYVYVYVNVYWHWGWHWHWGWGVYWG2RW=W=W=WGWGVYWG2QW=W3W3W=W32QW3V=2QV=U>2Q2RU>U>2RV=U>U>U>U>2RU>2RV=U>U>V=V=U>U>2QTETETETLTLTTTTUT2PUTUTTLTLUTTLV?2OTLTLTLTUTL2OV;V;2O2PTUTUUGTUTL2OTLTLUG2OTLTL2OUGTLUGTLTLTL2OUGTU2OTLV;V;TU2OV;V;2OV;UKUK2OUKUPUK2OUKUPUKUP2O2OU$U$U$Y6YIY6YIY6Y6Y62NY:Y:YIYIY@2MY@YIY.Y.2MY.2MY.YI2NY.2NY.Y.2NY'2O2PY.Y.2P2Q2Q2RYI2SY'Y'2S2T2T2UY.Y.2U2VY.Y.Y'Y'2V2WY'2WY'2X2X2Y2ZY,2Z3#Y'3$3$Y,3%Y,3%Y,Y,Y,Y'Y'3%3&3&Y,3'Y,3'3(3)3*Y,Y,3*Y,Y.Y.3*3+Y.Y.YIYI3*Y.YI3+Y.YA3+3,Y,Y,YAY,3+3,YIYI3,3-YIYIY,Y,3-Y,3-3.YIYI3.YIYIYIYIYIYI3.YIYIZ)YIYIZ)Z)3-YI3-YI3.3.YI3/YIZ)Z)3/Z)YIZ)YI3/YI3/YI3030YM31YMYIYI3132YMYM32YM3233YIYI33Y,343535Z&36Z&36Z&37Z&Y,Y,3738Y,Y,Y,38Y,3839YK393:YKYKY,Y,Y,YKY,39YKYK39YKY,YK39YKYKYKYI39YI3:3:Y,3;Y,3;3<3=3>3>3?3@Z)3@3AZ)Z)3A3BZ)Z)3BY,3C3DY,Y,Z#Y,3CZ#Z)Z)Y,Y,Y,Z#Z#Z#Z#3B3BYM3CYMZ)Z)YM3CZ)YM3CYM3CYMYMYMZ)Z)3C3D3DYMYMYM3D3EYMYMZ)YM3EYM3E3FY,3GY,Y,Y,3GY,Y,Z#Z#Z#Z#Z#YMZ#Z#YMYMY,3DZ#Z#Y,3D3EZ#YKYKZ#Z#YKZ#Z#Z#YMZ#YMYMZ#Z#YMYMZ#Z#YMYMZ#Z#3@3AYMY?YM3AY?Y?3AY?Z#Z#3AZ#Z#Z#Z#Y?YM3@3A3B3BY?3C3DYKZ&YKYKZ&Z&3CZ&YKYKZ#YKYKYK3BYKYKYK3B3CZ&Z&YKYK3B3CYKYK3CZ&3D3EYKYK3E3FYKYK3FY-YKYKY-Y-YK3EY-Y-Z&Z&Y-Y-3DZ&Y-Y-Z&Z&Y-Y-Z&Z&Y-Y-Z&Z&Y-Y-Z#3AZ#Z#3A3BZ#Y0Z#Z#Z#3B3BY03CY03CY-Y-Y-3CY-3D3EY-Y-3EY-Y03EY0Y03E3FY0Y03F3GY0Y03GZ#Y?Y?3G3HY?3I3IY03JY0Y?Y?Y?Z'3IZ'Z'Z'Z'Z'YPZ'Z'Z'YPYPY0Y03GY0Z'Z'YPZ'Y0Z'Z'Z'Z'Z'3E3FZ'Z'Z'3FY-Y-3FY03FY0Y0Y0Y-Y-Y-3F3FY0Y0Y03FY0Y0Y0Y-Y-Y0Y0Y-Y-Y0Y0Y-Y-3D3E3E3F3G3HY03H3IY/Y0Y0Y03IY03IY03J3JY0Y+Y+Y03J3K3LZ'Y+Z'Y+Z'Y+Z'3KY0Y03KY/3KY/Y/Y/Y/Y/Y+3KZ&YEZ&3KYEYE3KYEZ&Y<Z&Y<Y<Y<Z&Y<YE3IY<Y<Z&Z&Z&3IZ&Z&Z&Y<YYYYY03HYYYYY/3HYYYY3HYYY<Y<Y/Y/Y<Y<3GY<3GY2Y/Y/3GY<Y2Y2Y<Y<Y23G3GY<3HY<Y<Y<3HY<Y23HY2Y2Y23HY23IY2Y23IY23IY<Y/Y/3I3J3KY/3KY/Y/Y/YEY<Y<Y<3JYEY<Y<YEY<Y<Y<Y<YGY<Y<YGYGY<Y<3GYG3HY<YGYGYG3HY<Y<Y<3HY<Y<Y<Z(Y<Y<Z(Z(Y<Y<3F3GY<Z(3GZ(Y<Y<YRYRYGY<Y<Y<Y<YGY<3EYG3EZ%Z%YGYG3EYGYQYQZ%YQ3D3EYQYQ3EYQYQYQ3EZ%Z%Z%Y<Y<Y<YG3D3EYGYGYGYG3EYGY<Y<Y<3E3EYGYGYGYG3EZ%Z%YGZ%YGYGZ%Z%YGYGYG3CYQYQZ%YQZ%YQYQYQYQZ%YQYQ3AYQZ%Z%WJWJ3@X.X.X.Z%Z%Y)Y)3?3@Y)Y)WJ3@WJWJX.X.3@X.VTVTVT3@VTVT3@VQVT3@VQVQ3@VQVQVQ3@X(3AX(W3W33AX'W3W33AX'W3W%W%W%3@3AWUWU3AWUWUWUW%W%W%WUWUX,WU3@X,X,3@X,WUWUWU3@U>TTU>3@U>3@U>TTTETETTTTTTTLTLTLTUTUTU3>TUTUTU3>3>U0U1U0TUTU3>3?TUTUTU3?TUV;3?V;TUTU3?3@TU3@3AUP3AU0TLU03AU03BU03BU53CU5TLU3TLTLU5U5TL3BTL3BTLTLUPUP3BUP3BUPUPUPU9U9U93B3B3C3D3EV;UP3EUP3EV;3FV;3F3G3H3IV;V;3I3J3JUPUPUPYB3J3KY>YBYBY>3KYBYB3KY>YBYBY>Y>Y>3JY>3K3KYI3LYBYBYIYBYBY>YBY>YBY>YBY>YBYBYBY>YBYBYB3HYB3H3IYBYB3IYI3JYBYIYI3JYB3J3KYBYBYIYBYBYB3J3KYIYIYIYMYIYIYMYM3JYMYIYIYI3JYMYM3JYM3JYM3KYMYIYIYI3KYIYMYIYI3J3KYMYMZ'YPZ'Z'Z'YPZ'3JYPYP3JYPZ'3JZ'Z'YPYP3J3KYPYJYPYJZ'3JZ'Z'3JYJZ'YJZ'3JYP3K3KY+3LY+YP3LYPYPY+Y+YPY+Y+3KY+3LYJYJ3LYWY+Y+3LY+Y+Y+3L3M3MYW3NYWYW3NYWYWY+Y+3NYSY+3NYSYS3NYSYSYSYSYSYWYSYSYS3M3NYSYSY*Y*Y/Y/3MY/YT3MYTYT3MY/YTYTYTYTY+Y+Y/Y/YT3LY/Y/3LY/3L3M3NYTYTYTY*Y*Y/Y/Y/3MY/Y/3MY/YT3MYTYTYTY/YTYTY/Y/YT3LY/Y/3LY/YTYTYT3LY*3LY*3MY*3MY*Y*Y9Y9Y*Y93LWZWZWZWZX/3LX/Y9X/X/X/X/X/Y93KX/X/3K3LX/X/3LX/Y9Y9Y93LX#X#Y9X#WZWZWZVWVWYGVW3JYGYGYGVWX/X/3IVW3IVWX#X#3IVWX#X#VWVW3IVWX/X/VWX/3HVWX/X#VWX#X#X#VWVW3GVWVWVW3GVWWSWSVS3GWSWS3GWSVSVSX#X#VSVS3FVSWSWS3FWSVSWSVS3F3FWSVSWSVS3FVSVSWS3FWS3GWSWSVS3GWSWS3GWSVS3GVSVS3GWSVSVSVNVNWP3G3GVNVNVNVNVN3G3H3HWY3IWYVNVN3I3JW#W#3J3KW#W#3KW#3K3LW#W#VNVN3L3M3MWYWYWYVNWYWYWY3L3MW,W,WYWY3M3N3N3OWYWY3O3PW,W,WYW,3PW,WYWYWY3PW,3PW,W,3PW,W,W,WYWY3P3QWY3QWYWYW,3Q3R3S3SWYWY3T3T3UW#W#3UW,W#W#W#W#W,W,W,3T3U3V3V3WW#3XW,W,3XW,WSW,3XW,3XW,WSWSW,W,3XW,3XWYWYWY3X3YWYWYWYWY3YWYWYWYWY3Y3YW#WY3ZW#W#3Z4#4#4$4%W#4%4&W#W#W#4&W#W#4&4'W#W#VNVN4'4(VNVN4(4)WUWUWU4)WUWUWUWM4(4)4*WMWU4*WUWM4*WMWMWMWM4*WTWTWMWMWM4*4*4+WTWT4+WTWTWTWU4+WUWUWUWM4+WM4+WUWMWMWUWU4+X+WMWMWM4+WT4+WTWT4+WTWTWT4+UYU>UYU>UYU>4+4+4,U>UYUYUYU>UYU>U>V:V:U>U>4*4+U>U>V:V:4*4+V:V:4+4,4-UY4-TTTTTTUYTTUYTT4,TTUYTT4,U/U/U/4,U/U/U/UU4,UUUU4,TT4-TT4-TLTLTLTL4-TLTLTL4-TLU:4-UPU:UPTL4-TLUPTLUP4-UPUPUP4-UPUPUP4-4.TLUP4.UP4.UPTLUPYBYB4.YBYBYBS:S:YBYBYB4-YB4-S:S:S:S:S:4-4-4.S:4/S0S04/S04/S0S:S0S0T'S0S0S0T'S0T'S0S0S0T'S0T'T'T'T'T&T'T&4*Y9Y9Y9Y9Y94*Y9Y*4*Y*Y*Y*Y9Y*XVY9Y9Y94)W-W-4)W-4)4*WFWFY9Y9W(W(Y9Y94)Y9Y9Y9Y94)W(4)W(W(Y9W(W(W(W(W(4(W(4(WFWFWFVZ4(VZVZ4(4)VZVZVZVZVZ4)VZVZ4)W(W6VZW6W6VZ4(W6W6W6W6W64(W6W64(4)W64)W64*VZ4*4+W(4+W(W6W(4+4,VO4-W(W(4-W(W6W6W.4-4-W6W6W6W6W6W6W/4,W/W/VOW6VOW64,Y9Y9W(W(4+Y9W(W(Y9Y9Y94+W(4+W(W(W(VU4+VUY9Y94+Y9Y9Y9W(4+Y9Y9VUVU4*VUVUVUY9Y9VU4*Y9Y94*VUX#X#4*X#VUX#VU4*X#X#VUVUX#X#VUX#4(X#VUX#4(X#X#X#VU4(VU4)4)X#4*X#X#X#VUX#4)X#VUVUX#X#VU4)VUX#VUVUVUX#VUVUVUX#VUX#VU4&4'VU4'X#4(X#X#VSX#X#VSVS4'4(VSVS4(4)4)4*X#VSVSVSVSW7VSVSW7W74(WS4)4*X#W7X#X#4)W,4*4+4+W7W7W7W7W74+W9W7W7W9W9W74*W9W9W9W9W7W9W7W7W74)4)4*W7W74*4+4,W9W7W9W9W94+W9W9W9W94+W9W9W94+W9W9W<W<4+W<W<W<W9W<4*W<4+W9W<W<4+W<W9W9W94+W<W<4+W<W9W9W94+W94+W9W<W9W<W<W<W9W<W<W<WTWTWTX%TLTL4(TLUEUEULUETMTMTM4'TM4'TM4(UETLUE4(UE4(UEUETLTL4(TLULUL4(UI4(4)UEUETLTLUE4)UIULUIULTLTL4(UETL4(UPUPS9S9T&S9S94'S9WQ4'WQWQWQ4'4(W@VU4(WQWQWQWQVV4(VV4(VVWQVVVVWNWNWNW+WEW+4'W+4'W+W+W+4'W+WE4'WEWEWE4'W+W+W+4'W+4(WEW7W74(W9W9W94(W94(W9X#W9W9W9W94(W9W<4(W<W<W<W<4(W<4(W<W<W<4(W<W<4(W:W<W:4(WUW:W:W:W:4(W<W<4(W<W)W<4(W<W<W<4(W<W<W)W)W<W)W)W<W)W)W<W<4&W)4&4'W)W)W)W)4'W)W<4'W<W<4'W)W<W)W<W<W)W)W<W<W)W)4%4&4'4(X-WUX-4(WUWU4(4)WUWU4)WUWUWU4)4*UFUF4*UIULUL4*UIUHTH4*TH4*THTHTHUHTHTHTHTHTHTA4)V5V<V54)4)4*4+4,V3V3V3T,SA4+SASZSZSZS=4+WQWQ4+WQW)W)W)X-4*X*VXVXX*X*VX4*X*X*4*VXX*X*4*4+VXX*4+X*WU4+4,WU4,W14-4.4.U*UIU*T:T:TI4.TQTQTITI4-TITDTIV#V#TITIS4S4S44,S=S=4,S4S44,S=S=S4S=S=S=S=S=S5S54*4+S.S.S-S.4+S.SMT$SMT$S@4*S@S@SKS@SKS@4)SXSXSXS@SX4)SXS@4)SXS@4)SUSUSUX-VXX-VXTDTDTD4(S-S-SVS-S.SM4'SM4'SM4(SMSMT$SMT$S.SMS.S.SMSM4&4'SM4'4(4)S.SMS.S.T$T$T$4(T$4(T$T$S3S3S34(S3S3S34(SFSFSOSFSO4'SOSGSGSG4'SG4'SGSOSGSOSOSOSGSGSGSG4&4&SW4'SWW>W>W4W4W>W>W4W>W>W>4%4&4&4'W4W4W?W$W?W?W$W?4&W$U#U#T-4&U#U#V(U#S7S7SNS7S7S7S7SNSNSJSNSJSJ3ZSJSJ3ZSJ4#4$SJSJSNSN4#4$4%SJ4%SG4&SGSGSGSG4&SO4&4'SISO4'SO4(SI4(SISI4(S8SOS8SGSG4(SISISISI4(4(S8S84)S>4)S>S>SGSWSGSWSWSWS>4(SWSW4(SW4(SWS>SWSWS>S>S>WLWC4'WCUBV$V$V$V$4&V$TPV.T-V.V.V(V(4%4&V(V(4&4'4'4(T=T=T=4(T=T=V(U#V(V(U#U#U#4'V(V(U@4'V(V(4'V(SNSOSNSO4&SOSPSO4&SOSPSPSOSOSPSOSPSPSP4%SOSOSPSOS>S>SP4$SP4$SPSPS6S64$S64$S6SR4%SR4%SRSRS6S64%S6U=4%V,V,4%T1T1T5U<U<U<4%TGTG4%TGTPTPTP4%TGTGV.V.TG4$TGV.4$SPSDSDSESDSESES64#SRS6SD4#SDSDSDSD4#SE4#T1T5T5T04#T0T0T8T8T/T8T8T0T8T0T/3YT/T/3YT0T/T0T0T0T03YT;T;T03YT03YT0T03YT;T;T;3YTGT;TG3Y3ZT;4#4#V.V.V.4#V.V.V.T;4#T0T04#V.V.V.SCSC4#SESCSCSC4#SCSESESESESE3Z4#SE4#SE4$SESTSTSTX;X;X;XD3Z4#XDXDT3T34#T34#4$T5T54$T3T54%T3T34%T3T74%T7T7T0T04%T0T7T0T7T04$4%T.T.4%T0T.T.T04%T.T.4%V.4&UMT0UMT0UMV.V.4%4&T0UM4&UM4&UMUMUMT0T0T04&T04&T0T04&T0T.4'T0T0T0UMUMUM4&UMV.V.4&4'V.V.4'V.T0T0T.T.4&UMT.UM4&SSSESSX<X<XDX<XDXD4%XDX:XBX:XBXB4$XBXBXDXD4$4%4%XBXBXBT54%T5T5X:XBX:XB4$4%T4T44%4&T4T4T44&T4T4YU4&YUYU4&4'YU4(Y7Y74(Y74(4)Y7Y7YHYGYGYGYHYHYGYGYHYHYGYGX.4&X.X.4&X.X&X&X.X.4&4'X.X.X&X&X.X.X&4&Y44&Y@Y@Y44&Y@Y@Y44&Y@Y@Y@Y@4&Y@Y44&Y4Y4Y@Y@4&Y@Y'4&Y'Y'Y,Y,Y'Y,Y'Y,Y'Y,4$Y'Y,Y,Y'Y,4$Y,4$Y,Y,Y,YHYUYUYUYHYH4#4$Y3Y3Y34$Y,4$Y,Y,4$Y,Y,Y,4$YUY34%Y3YUY3Y3Y,Z&Y,Z&Y,Y,Y,4#4#Z&4$Z&4$Z&Y,Y,Z&Z&4$Z&4$4%Z$Z$YLYLZ$Z$YLYLZ$Z$YL4#YLYL4#YV4$YVYVYGYVYVYGYG4#YGYEYGYEYEY=Y=YGYGY=Y=YGYGY=YNY=Y=YGYGYGYXYXYXYGYXYXYNYXYXYNYN3TYNYGY=YGYGY=Y=YGYGYNYGYGYGYGYGYGYNYXYNYNYNYNX.3OX.YN3OYNX.YNYNYN3OYNYN3O3PYNYN3P3Q3QX.YNYNX.X.3QX.3QX.X.X.YG3QYGYGYG3QYG3RYGYG3RX.3RX.X.X.3R3SYGYG3SYGX.X.3SX.WOWOX.3SX.X.3S3TX&X&3T3UW=W=W=W=W=3U3UW3W3W3V=V=V=3UV=V=3UV=V=V=V=3UV=V=3UV=V=U>V=U>V=V=3T3UU>TETETEUT3TUTUTV?V?3T3UUGUG3UUGV;V9V;3UV93U3VV;UGUGTLTLTUTUUGUG3TUG3UTLTL3UTLTL3UTU3VTLV;V;TUTUV;V;3UTUUKUK3U3VUPUPUP3VUK3VUPUPU-U$U$U$Y6Y6Y6Y:Y@Y@Y@YIYIY.YI3SYI3SYIYIYIY.YIYIY.Y'Y.Y.Y'Y'3QY'Y.Y'Y.Y.3PY.Y.Y.Y.3P3Q3R3R3SYI3TY.3TYIYIY.Y.3T3UYI3UYIYI3UY'Y.Y.3U3VY.Y.Y'Y'3V3W3WY'Y.Y.3WY'Y.3XY'Y'3X3Y3Y3ZY.Y.3Z4#Y.Y.Y'Y'Y'4#4#4$Y'4%Y'Y'4%4&Y'Y'4&Y,Y,Y,4&Y,Y'4&Y'Y'Y'4&Y'Y'4&4'4(Y,4(Y,Y,Y,4(Y,Y,Y,Y'4(4)4*Y'Y'4*4+Y'4+Y'4,4,4-4.4/4/Y,40Y,Y.40414242Y,Y'434344Y.Y.Y'44Y.Y.Y,Y,44Y,YI44YIYI4445YIYI4546YIY.Y.Y.YIYIY.YAY.45YAYA45YAY.45464747YA4849YAYA49YA49Y,4:Y,Y,Y,4:4;YI4;YIYI4;4<YIYI4<Y,YIYIYIYIYIZ)Z)Z)Z)4;YIYIYI4;YI4;YIYI4;4<4=4>4>YIYIYIZ)Z)4>4?Z)Z)YIYIYI4>YMYMYIYMYI4>4>YMYMYMYMYM4>YMYI4>4?YMYIYMYMYM4>YMYMYMY,Y,YIYIY,Y,YI4=Y,Y,4=Y,YI4=4>4?4?Y,Y,Y,4?Z&4@Z&Y,4@Y,4AY,4A4BZ&Y,4BY,Y,Y,Y,YKYKY,YK4AYKY,Y,Y,4A4A4BYKYK4BYKYKYK4BY,4CY,Y,4C4D4EY,Y,Y,YKYKYKY,Y,Y,YKYKYK4B4C4DY,4DY,Y,Y,YIY,4DY,4DY,4EY,4EY,4F4GY,Y,4GY,4G4HZ)Z)4H4IZ)Z)Y,Y,Y,4IY,Y,4IY,4IZ)Z)Z)Z)4IZ)4J4J4KZ)4LY,Y,4LZ)Y,Y,4LZ)Y,Y,4LY,Z)4LZ)Z)4LZ#4MZ#Z)4MZ)4NZ#Z#4NYMZ)Z)Z)YM4MYMYMYM4M4NYMZ)Z)4N4OYM4O4PYMYMZ)4PZ)Z)4PYMYMYM4PZ)YMYMYMZ)YMYMYMYM4OYM4O4PYMYMY,4PY,4Q4Q4RZ#Z#Z#Z#4RZ#Y,Z#Z#Z#4QZ#Y,Y,Y,Y,4Q4RY,Y,Y,4RZ#Z#YMY?Z#Z#Y?4QYM4QYM4RY?Y?4RY?Z#Z#4RZ#YM4RYMYMYMYMYMZ'YMYMZ'4Q4QY?4R4SYM4SY?Y?4SY?Y?Y?Z&Z&YKYKYKYK4RYKYKYK4R4SYKYK4SYKZ&Z&4S4TZ&Z&YK4TZ&Z&4T4UYK4UYKYK4UZ&4V4WYKYKYK4W4WYK4X4YYKYKY-Y-YKY-4XY-Z&Z&Y-Y-Z#4WZ#Z#4W4X4Y4Z4ZZ#Y0Y0Z#4Z5#Y0Z#Y0Y0Y0Z#Y0Y0Y04YY-Z#Y-4YY-Z#4ZZ#4ZZ#5#5#5$Y0Y0Y-Y-Y05$5$5%Y0Y0Y-5%Y0Y05%5&Y0Y05&5'Y0Y05'5(Y0Y0Z#Z#Z#5(Z#Y?5(Y?Y?Y0Y?Y?Y?Y?Y?Z'Y0Y05&Y05&Y0Z'Z'Y?5&Z'Z'Y0Y05&Y0Z'5&Z'YP5&Z'YPYPZ'Z'YP5&Y0Y05&Y0Y-Y-5&Y-Y-Y0Y0Y0Y-Y-5%Y05%5&Y0Y0Y0Y-Y0Y0Y-Y-Y0Y0Y-5$Y-5%5%YYYYYY5%5&5'Y0YYYY5'YYY0Y/5'Y/Y05'Y0Y/Y0Y0Y0Y+Y0Y0Y05&5&Y+Y+Y+Y0Y05&Y0Y0Y05&Y0Y+Y/Y+5&Y/Y/5&Y/Z'Z'Z'Y+Y05%Y0Y0Y0Y/Y/Y/Y+Y/5$Y/Z&YEZ&Z&YEYEZ&5#YEYE5#5$Z&Z&Z&Y<Y0YY5#Y/Y/5#Y/Y/5#YYY/Y/5#5$Y2Y2Y2Y2Y/5$Y25$Y25%Y2Y<Y2Y2Y2Y<Y2Y<Y2Y<Y2Y2Y2Y<4Z5#Y25#Y2Y2Y25#Y25$Y25$Y2Y2Y2Y2Y25$Y/5$Y/Y/Y<Y<Y<5$Y<Y<5$Y/Y/5$Y/Y/Y<5$Y/Y/YEYEY<Y<YGYG5#YGY<5#Y<Y<5#5$Y<Y<Y<YRYRYR5#5$Z(Z(5$5%Z(Z(5%Z(Z(Z(5%YGY<YGYGYGZ%Z%YGYG5$YGYGYGYQYQYGYGYQYQYGYGYQYG4YZ%Z%Z%Y<Y<YGYGY<YGYGYG4WYG4X4YY<Y<Y<4YY<YG4YYGYGYG4YYGYGYGYQYQYQYQ4XYQYNX.X.X.Z%Z%Y)Y)4VY)Y)Y)X.4VWJWJX.X.X.4VVTVT4V4WVTVTVQVQVTVTVQ4VVTVT4VVQX(X(4VX(4VX(X(X(X'4VX'X'4VX'X'X'WU4VWUWU4V4WWUWUW%W%4W4XWUX,WU4XX,X,4XX,WUX+X+X+U>TT4WTT4WTTU>TTTUTU4WTUTUTUTU4WTL4WTLTLTUTU4WTUTUTU4WTUTU4W4XV;4X4YV;V;TUTUTU4YTUTU4Y4Z4ZV;TUV;TUTU4ZUPTLU0TLU0TLU0TLU0TLU0TLU0TLU5TL4W4WU5U5TLTLU4TL4WTL4WTLTLUPUP4WUP4WUPUPUPU9U9U9UPU94VU9U9UPUP4VUPU9U9UPUPU9UPUPUPV;UPV;4T4TV;4UV;4UV;4VV;V;4VV;V;UPUP4VUPV;V;UPUP4UUPUPUPV;V;V;4UV;V;4UUP4UUPUPUPYBYB4UY>4UY>Y>Y>YBYBY>Y>YBYBY>Y>YBYB4SYB4SYBYBYBYBYI4SYI4S4TYBYBYBYB4TYBY(4TY(Y(4TYIYBYBYIYI4T4U4UYIYBYBYBYIYBYBYIYI4T4UYIYI4U4VYI4VYIYIYMYMYIYIYM4UYIYIYI4UYIYIYMYMYIYIYIYM4TYM4TYMYIYMYIYIYIYMYM4SYM4T4TYM4UYMYPYPZ'YPYPYPZ'YP4SYPZ'YPZ'YPZ'Z'YPYP4RYPZ'4RZ'Z'Z'YPZ'4RZ'Y+YPYPYPYPYP4QY+Y+YPY+4PY+Y+Y+YP4PYPY+Y+Y+Y+YTY+YTY+Y+YJYJYJYWYJY+Y+Y+YWY+YWYWY+Y+YWY+YJYWYJYWYJYWYJYWYWYS4H4IY+Y+YS4IY+YSYSYSYSY+YSYSYSYSY*Y*YSYSY*Y*4EY/4F4GYT4GYTY/4GY/Y/Y/Y/Y/YT4GY/Y/4GY/Y/Y/Y/4GY/Y/4GYTY/4GYTYTY/Y/Y/4GY/Y/4GY/YT4GYTYTY/Y/YTYTY/Y/YTYTYTY9Y9Y94DY94EY9Y*Y9Y9Y9Y*4DY*4EYGYGYG4EX/X/Y9X/Y94DY9Y94DY9Y9Y9Y9X/Y9Y9X/X/4CX/Y9X#4C4DVWYGVWVWVWVW4CVWVWVW4C4D4DVWX#X#VWVW4D4EX/VW4EVWVWVWX#X#VWVW4DVW4DWSVSVSWSWSVSVSVSVS4CVS4CWS4DWSWSWSVSWS4CWSVSWSVSWSVS4CWSWSWSWYWS4BWSWSWSWSVSVSWSWSVS4AVS4AVS4BWSWS4BWSVNVN4B4CWPVNVNVNVN4BVN4C4C4DWYWYVNVNVN4D4DWYWYWYVNVNW#W#VNVNW#W#W#W#W#4BW#W#4B4CW#W#WY4CW#4CW#W#VNVN4C4DVNWYVNWY4CWYWYWY4CWYWYWYWYWYWY4CWYWY4CWY4C4DW,W,4D4EW,W,WYWY4E4FWY4FW,W,4F4GW,W,4G4HW,W,WYW,W,W,WYWYWYW,WY4FW,W,4FW,W,W,WYW,W,W,WYWYW,WY4D4EWYWYW,4E4F4GW,WY4G4HWYWY4HWY4HWYWYWYWYWY4H4IW,W,W,4IW,W,4I4JW,W,W#W#WYWY4I4JW#4JW#W#4JW#W#W#4JWY4KW#4KW#4LW#4L4M4N4OW,W,WSWSWSW,WSW,4M4NWSWSW,W,W,4NW#4NWYWYWY4NWYWYW#4N4O4PWYWY4PWYWY4P4QW#W#W#W#4Q4Q4RWYWYW#W#4R4SW#W#4S4TWYWYWY4TWYWY4TWY4TWYW#W#4T4U4V4W4W4XW#W#4X4YW#4ZWY4Z5#W#5#W#W#W#W#5#W#W#5#W#W#W#W#5#W#W#5#W#W#W#WUWU5#5$WUWUWU5$WUWM5$WMWU5$WMWMWU5$WUWMWUWU5$WMWMWMWT5$WM5$WTWTWM5$5%5&WMWMWTWTWMWT5%5&WUX+WU5&WU5&WMWMWUWU5&WMWUWUWUX+WMWT5%WTWM5%WTWTWM5%5&WTU>UYU>UYUYUY5%UYU>5%U>U>5%UYUYUY5%5&V:V:5&V:V:V:U>U>V:5&U>U>5&5'U>5'V:UY5'UYUYUY5'UYU/U/5'5(5)5*UYTTUYTT5)5*U/U/5*5+U/U/5+5,UU5-TTTT5-TT5-TTUUUU5-TLTTTLUPUPTLUPTLTLU:U:U:UPU:U:TL5*UPUPTLUPUPUPTLUP5)UPTLUPTLTLUPUP5(UPTLTLTL5(TL5(TLTL5(YBY>YBYBYB5(YBYBS:5(S:5(S:S:S:S:S0S:5(S0S05(S0S:S0S:S:S0S05'S05'S0S:S0Y9Y9Y*Y*Y9Y9Y*Y*Y*Y9Y*Y*Y9Y9Y9Y*W-W-5#5$WF5$WFWFW-W-WFWFY9Y95#W(Y95#W(W(Y9Y9W(Y94ZW(W(W(W-4ZWFWF4Z5#VZVZ5#5$VZVZ5$5%VZW(VZVZVZ5%VZVZ5%W(VZ5%VZW6W6W6W6W/5$5%W/W/W6W6W6VOW6W/5$W/W6W/W6W6VZW(VZW(VZVZ4Z5#W65#W6W6W6W(VOVOW(W(VO4ZVO4ZVOVO4Z5#VOVO5#W65$W6W.5$S9W6W6W/5$W/5$VO5%VOY9Y9Y9W(Y9Y9W(5$W(W(W(5$W(5$VUVUY9Y95$Y9Y95$VUVUW(VUW(VUVU5#VUVU5#VUVUVU5#X#5$X#X#X#VUX#VUX#VUX#VUVU4Z5#VUVUVU5#VU5#VUVUVUX#5#X#5#X#VUX#VUVUVU5#5#5$VUVU5$5%VU5&VUVU5&VUX#X#5&X#VUX#VU5&VSVSX#5&VSVS5&X#VSVSX#5&VSVS5&VSX#5&X#X#5&VSVSVSWSWSW7WSW75%W7W75%W7W7W7W,W,5%W,W75%W7W75%W,5&W7W7W75&W75&W95'W95'W95(W9W7W9W7W9W75'W7W75'W9W7W9W7W7W75'W7W7W75'W75'5(5)5)W95*W9W9W<W95*W95*W9W9W9W<5*W<W9W<W9W<W9W<W9W95(W<W9W<W95(W95)W<W<5)W<W9W95)5*5*W<W9W<TLTL5*5+TMTMULTMULUL5*UL5*ULTMUL5*TL5+TL5+TL5,5-TLTLUETLUI5,UIUI5,TLUE5-TLTL5-TLUE5-UE5.TLTL5.UETL5.UPUPS9S9S9WQ5-WQWQWQVU5-W@VU5-X#VUVUW@5-WQWQWQWQWQVVWQVVWQVVW+WEW+WEW+WEW+5*W+5*W+5+5+WE5,WEWEWE5,W+5,W+W+W+W+W+W+WEX#W9X#W9W9W95*W95*W9X#X#W9W9W9W<W9W9W9W<W<W<W<5(W<5(W<W:W<W:W<5(W:W:5(W:WUWUW:5(5(5)W<W<W<W<W)W<W<W<W<W)W)W)W<W)W<W<W)W<W<W<W)W)W<W)W)W)W)W)W<W<W<4ZW<W<4ZW)W<W)W)W)W)4Z4ZW<5#W<W)5#W)W)5#W<5$W<WUWU5$5%WUWU5%5&WUWU5&5'WUWU5'WUWUWU5'WX5'WUWXWUT>T>T>5'5'5(UIUIUHTHUHTHUHTHUHTH5&THTATAV<V<V5V5T+T+T+5%T+T+5%UCUCU?U?U?5$V1V1V1SASZ5$SZSZSZS=S=WQWQWQVMX-X-4ZX-X*4ZVX5#X*5#5$VXVX5$VX5%X*X*5%X*VX5%VXVXWU5%WUWU5%5&5'5(5(W1W1W1W1W1WUWUW1W1WUWUUIUIUIU*T:T:TITITD5$TD5%S4S45%S4S=S4S4S4S45$S4S4T#T#S.S.T#T#S.S.S-S-S-S.S@4YS@S@4YSX4ZSXS@4ZS@S@4Z5#S@S@S?S?S?SUTDTI4ZTIS.SMS.SMS.SMS.SMS.SMS.S.4WSMS.4XSMSM4XSM4XT$SMT$SM4XSMSM4XT$T$T$T$4XT$4YT$4YT$4Z4Z5#SJSJS3S35#5$SO5$SOSGSGSG5$SGSO5$SOSOSG5$SGSWSGSGSGSW5#SWSWSWW>W>5#5$W>W>5$5%5%WVWVWVWVWV5%5&W$5&W?W?5&U#5'U#SJS75'S7SNSNSJSJSJSJSNSJSJSJSJSNS75$S75%5%5&SJSJS7SJSJSJSOSG5%5&5&SGSOSGSGSGSISGSOSO5%SISO5%SOSISOSI5%SI5%SISOSOSISISIS8SO5$SOS8SGSGSG5$SIS>SIS>5#5$S8S8S85$S8S85$S>S>S>SWSWS>5$SWSW5$SWS>S>5$SWWLWCWCWCV$5#V$TPT=V(V(V(V(V(4ZV(T=V(T=4ZV(U@U@U@V(4YT=T=4YT=T=T=4YU@T=T=U#V(V(V(V(V(U@U@V(V(U@U@4VSOSPSPSOSPSPSPSP4USPSPS>S>SP4U4US6SPSPS6S64US64US6SRS6S6S6SR4USR4USRSR4US64V4WU=V,V,V,4VT1T1T1U<4VTGTGTGTG4VTGTPTP4VTPTGTGTG4V4VSPSDSPS6S6S64VSDSDSD4V4VSESESET1T1T5T1T0T;T0T0T/4TT/T/4TT0T/T0T0T0T04TT0T;T04TT04TT0T04TT;4UT;4UTGT;TGT;T;T;4UV.V.4UV.4UV.T0T0T04UT0V.T0T04U4VT;T;4V4WT04WV.V.SCSCSCSESCSCSC4VSE4VSSSS4VSSSSSSSESE4VSS4VSSSSSSX;4VXDXD4VXDXDXDT3T3T5T3T54UT5T5T3T34UT5T3T3T54U4U4VT5T5T3T34VT5T0T0T7T0T0T04U4VT04VT0T.4V4WT.4XT0T0T.T.4WT.T.T.T0T04WV.4WUMUMUMUMV.UM4WV.V.4WV.T0T0T04W4WUMT0UMT04WT0T0T04WT04XT0T04XT0T0T0T.4XUMUM4XUMV.V.V.4XV.V.4XV.4XUMUMUMUMUMT.4XSESSSE4XXDXD4X4YXB4YXBXBXDXD4Y4ZXDXD4ZXBXB4ZXBXB4ZT.T5T54Z5#T4T4T/T/T4T4T/4ZT4T44ZT/T4T4T/4ZT4T4YUY7YU4ZY7Y7YUYUY7Y74YY7YU4YYUYU4YY7YUYUYUYUYUY7YU4XY7Y7X.X.X.4XX.X.4X4YX&4YX&X&4YX&X&X&4Y4ZX&X&Y4Y44Z5#5#5$5%Y@5%5&Y@Y@Y@Y@5&5'5'Y4Y4Y4Y@Y@5'5(Y,Y,5(Y,Y'Y'Y,Y,5'Y,5(Y,5(Y,5)Y,YHYH5)5*YHYH5*YHY3Y3Y,Y,Y35)Y,Y,5)Y,Y,Y,YUYUY3YUY3YUY35(Y,Y,Y,Z&Y,Z&Y,Z&5&Z&Z&Z&Y,Z&Y,5&Y,5&Y,Z&YLYLZ$Z$YLYLZ$5%YV5%YLYLYVYV5%YV5%YLYLYL5%5&5'YG5'5(YXYNYNX.X.X.YN5'YNX.YNYNYN5'YNYN5'5(YNYN5(YNYNYN5(5)5)X.5*X.X.X.YNYNX.X.5)X.YNYN5)X.5)5*YGYGYGYGYG5*YG5*YGX.YGYGYG5*5*X.X.X.YG5*X.X.YGYGX.YGYGYGX.5)X.X.WO5)X.X.X.X&5(5)X&X&5)X&X&X&WGWGW=5)5)WGW=W=W35)W3W3W=W=W=W3V=V=V=5(V=V=5(V=V=V=V=5(V=V=5(5)V=V=V=5)V=V=5)V=5)TLUT5*5*5+V?TL5+TLTLTL5+UG5,5-5-V9V;5.5.V;V;V;5.5/V;V;UGUG5/UG5/50TLTLTLUGTL50UGUG50TU50TLTLTL5051TUTUUKUKUK51UKUK51UKUPUKUPUKUKUK50UKY.Y.YI50YI50YIYIY.Y'Y.50Y'Y'Y.Y.Y.Y.5/505051YIYI51YIYIYIY.Y.5152Y.Y.52Y.5253YI54Y.Y.Y.545455YIYI55Y.56Y.56Y.YIYIY'Y'56Y'Y'Y'56575758Y.Y.Y'Y'5859Y'Y.595:Y'Y'Y.Y'Y'Y'Y'Y.Y.Y'Y.Y.57Y.Y.Y.Y.Y'Y.57Y.57Y.Y.Y'Y'57Y.Y'57Y.Y.57Y'5859Y'Y'Y,Y,Y'58Y'Y'Y,Y,Y'Y,Y'57Y'Y'Y'57Y,Y,5758Y,Y,Y'Y'Y,Y,Y,Y,57Y,Y'Y,Y'Y'Y,56Y'57Y'Y'Y'57Y'5758Y,Y'Y,Y,Y,Y,Y,57Y,57Y,Y,Y,Y'57Y'Y'5758Y,Y,58Y,Y,Y,58Y.Y.Y.Y'58Y.59Y'Y'Y'59Y'59Y'5:Y'5:Y'Y'Y,Y,5:Y,Y'Y'Y'5:Y,Y,5:Y,5:5;Y,Y,5;Y,5<Y,5<Y'5=Y'Y.5=5>5?5?Y'Y'Y'5?Y'5@5A5A5BY'5C5C5DY.5EY'Y'5EY'5E5FY'Y,Y,Y,Y.Y,Y.Y.YIYIY.Y.YI5DY.Y.5DY.Y.5DYIYIYIY.YIY.Y.YAY.5CYAYA5CYAY.Y.Y.5CYI5CYIYI5C5DYIYI5DYAYAYAYAYA5D5EYAYAYA5EYAYA5EYIYAYA5E5F5FY,YAY,YI5FYI5GY,Y,5GY,5GY,YIYI5G5H5IYI5I5JYIYIY,Y,5J5KZ)Z)YIYIYI5JZ)Z)Z)5JYIYI5J5K5LZ)5L5MYIYI5MZ)Z)5NZ)YI5N5O5O5PYIYIZ)Z)YIYIZ)Z)YIYIYIYIYMYMYIYMYI5MZ)Z)YMYMYMYM5LYMYIYI5L5MYIYMYIYI5LYMYMYMY,5LYIYIY,Y,5LY,YI5L5M5NYIYI5NY,5NY,Y,Y,5NY,Y,Y,Y,Z&5NZ&5NZ&5OZ&Y,Z&5OZ&5OZ&Y,Y,Y,5OY,5PY,Y,Y,Z&5OZ&5PZ&5PYKYKYKY,Y,Y,5PY,Y,YKYKY,Y,YKYKY,YKYKYKY,Y,5MY,YKY,YKYKY,5L5MZ&Y,5MY,5N5NZ&Z&Z&YIYIYI5NYI5N5OY,YI5OYI5P5P5Q5RY,YIYIYI5RYI5RYIYIYIY,5RY,5RY,YIY,5RY,YI5SY,Y,5SY,Y,Y,Y,5S5SZ)Z)Z)5S5TZ)Z)5T5UZ)Z)Z)5UZ)Z)Y,Y,Y,5UY,Y,5UY,5U5VZ)Z)Z)Y,Z)Z)5UZ)Z)Z)Y,Y,5UY,Y,Y,5UY,Z)Y,Z)Z)Y,Z)Z)Z)5S5TZ)Z)Y,Y,Z)Y,Y,Y,Z)5SY,Y,Z#Z#5RZ#5SZ#Z)Z#Z)5S5SZ#5TYZZ#Z#Z#YMZ)Z)Z)YMZ)Z)YMYMZ)Z)YMZ)Z)Z)Z)YMZ)Z)Z)5O5OZ)5P5QZ)YM5QYMZ)Z)Z)5Q5QYM5RYMYM5RYMYMZ)5RYMYMZ)Z)Z)5RZ)YM5RYMY,Y,Y,5R5RZ#Z#Z#Y,Y,Z#Z#5QZ#Z#Z#Y,Z#Y,5QY,5QY,Z#Y,Y,Y,5QY,Y,5QZ#Y,Y,Y,Z#Y?Z#Y?Y?YMYMYMY?5NY?5O5PY?Y?5PY?Z#Z#Y?Y?YMYMYM5OY?Y?Z'5O5OY?Y?Y?5O5PYMYMY?Y?5P5QYMYM5QYM5QY?5R5SYKYKZ#YKYKYKYKZ#YKYKZ#5QYKYK5QYKZ&Z&YKYKZ&YKYKYKZ&Z&YK5OZ&Z&5O5PZ&Z&5PZ&YK5PYKYK5PZ&YK5QYK5QYKYKZ&Z&5QZ&YKYKYKY-YKYKYK5P5PY-Y-Y-5PY-Y-Y-YKY-Y-Y-YK5OZ#Z#Z#Z#Z#5OZ#Z#5OY0Z#Y0Z#Z#Y0Y0Z#Z#Z#Z#5MZ#Z#Z#5MZ#Z#5MY0Y05MYKZ#YKZ#5MZ#5N5N5OZ#5PZ#5PZ#5QZ#5QZ#Y05QY-Y0Y0Y-Y-Y0Y0Y-Y-Y05PY05PY0Y0Y-Y-Y0Y0Y-Y-Y0Y0Y-Y-Y05NY-Y-5N5OY-Y-5O5PY-5PY0Y05PY-Y0Y05P5QY0Y0Z#5QY?Y?Z#5Q5R5SY0Y05SY05SY0Y?Y?Y?Y?Y?5SY0Y05SY0Z'Z'5S5TZ'Z'5TZ'5TZ'YP5UY0Y05UY0Y-Y-5U5VY05VY0Y0Y-Y0Y0Y05UY0Y0Y0Y-Y-Y-5UY-YYYYYYY-YY5TYYY-Y-Y-5TYYYY5T5U5U5VY0Y0YYYYY0YYY0Y/Y/Y/Y0Y/Y/Y/Y0Y0Y05SY05SY+Y+Y0Y05SY0Y0Y0Y05SY+Y/Y+Y+Y/Y/5R5SY05SY0Y/Y+Y+Y+Y/5RYEZ&5SY<5SY<Y<5SY<Y<Y<Y0Y/Y/Y/YYYYY/5RYYYY5RY/Y<Y<Y2Y2Y<Y<5QY<5QY2Y/Y2Y<Y<Y2Y2Y25PY2Y2Y2Y<Y2Y2Y<Y<Y2Y<5NY<5OY<Y<Y<Y25OY25OY25PY25PY2Y<Y2Y2Y<Y<5OY<5PY<Y<5PY<Y/5PY<Y/Y/5PY/Y/Y/Y<5PY/Y/YGYGY<5P5PYGY<YGYGYGY<Y<YGYGY<Y<Y<Y<Z(Z(Y<5MZ(Z(5MZ(Z(Z(5M5NZ(Z(Y<Y<Z(Z(YGYG5M5NYGYGZ%Z%YQZ%Z%Z%YGYGY<YGY<5K5L5MYGYG5MYGY<YGYGYGY<YG5LYGYGYGYG5LYQYQZ%Z%Z%Z%5KY)X.X.WJWJX.X.VRVRVTVTVQVQVTVTVQVQVT5GVQVQ5GVQVQVQVNX(VN5G5G5HX(X(5HW3X'X'W35H5I5JW%W%WUWUW%W%WU5IW%W%5IW%WUW%WUWUW%W%WUWUWU5GWUWU5G5HWUWUU>U>U>5H5H5IU>U>TUTU5I5JTUTU5J5KTL5KTL5LTUTU5L5MTUTU5M5NTUTU5N5OTU5OTU5PTUTU5PV;TUV;V;V;TUTUTU5OTUTU5O5PTUTU5P5QTU5QTU5RTUTU5RUPTLU55RU5TLU5U5U5TLU4TLU4TL5PTLTLU0UP5PUP5PUPU0UPU9UPU95P5PUPU9U95PUP5QUPTUTUTU5QTU5Q5RV;5RV;5SV;5SV;V;V;5SUPV;V;5SUPV;5TV;UPUPUPV;V;V;5SV;UP5SUPUP5SUPUP5S5TY>Y>YB5T5UY>Y>Y>Y>5U5UYBYBYBYBYBYB5UYB5UYBYB5UYIYBYBY>YB5UYBY(5UY(Y(YIYIY(Y(YI5T5U5VYIYI5VYIYB5VYBYBYIYI5V5WYIYIYBYBYIYI5V5WYIYI5WYIYIYMYIYMYMYM5VYMYIYI5V5WYIYM5WYM5WYMYIYMYMYMYM5WYM5WYMYMYMYM5W5X5X5YYMYM5Y5ZZ'6#6#YPZ'6$6$YPZ'Z'6$YJZ'6%YPYPYP6%YPYPYPY+YPY+YPY+YW6#YW6$6$YSYSYSY+Y+YSYSY/Y/6#Y/Y+6#Y+Y+6#6$Y+Y+YTYT6$Y/YTY/Y/Y/YTY/YTYTY/Y/5Z6#Y/Y/6#6$6$YTYTYT6$YTYTYTY/Y/Y/6$Y/Y/YT6$6$YTYTYT6$Y96%Y9Y*6%Y*6&Y*Y*Y*Y9Y*Y9Y*Y9YGWZYGWZX/X/Y9Y9X/X/Y9Y9X/X/Y9X/Y9Y95X5YX#X#5YX#VWVW5YVWVWVWX#X#5XVWX#X#X#5XX#X#VWVWX#X#VWVW5W5XX/X/5XVWVWVW5X5YWSWSVSVSX#VSX#X#5WWSVSVSVSVSVSWS5VWS5WWSVSWSVSVSWSWS5VW,5VWSVS5WWSWS5WWSVS5WVSVS5WWSVSVSWP5WWPWPVNVNWP5WVNVNVN5WWY5WWYWY5W5X5YWY5Y5ZWYWYVNWYWYWY5Y5ZWYWYW#W#W#5ZW#W#5Z6#6#WYWYWY6#W#WYW#VNVN6#6$W#6$W#W#VNVNW#W#6#6$WYWYVNVNWYWYWYWYWY6#WYWY6#W,W,6#W,W,WYWYW,W,WYWYW,W,WYWYW,W,WY5XWY5Y5YW,W,W,WYWYWY5YWYWY5YWYWYWYW,5YWY5Y5Z6#6#W,6$W,WYWYWY6$WYWYW,W,W#W#WY6#W#W#6#WYW,W,W,6#W,6#W,WY6#6$WYWYW,WYW,W,WYWY6#6$WYWY6$WY6$WYWYWYWYWYWY6$WYWYWY6$W,W,W,W#W,W,W#W#5Z6#W#W#W,6#W,W,6#6$6%W#W#W,W#6%W,W,6%6&WYWY6&W,6&W#W#W#6&W#6'W#6'W#WYW#WYWYW#6'W#W#6'W#W#6'W#W#6'W#W#W#WS6'WSWS6'W,WSWSW,6'W7W7W#6'W#WY6'W#WYW#W#W#6'6(WY6(WYWY6(6)WYWYWYWY6)WYWYWYWYW#WYWY6(6)W#W#6)6*WY6*WYWYW#W#6*W#W#6*WYWY6*W#WYWYW#W#6*6+W#W#WYWYWYWYWYW#WYWYW#WYWYWYW#6(WYWYWY6(WYWY6(6)WY6)6*6+6+W#W#W#6+6,W#W#6,W#W#W#6,WYW#6-6-WY6.W#W#6.W#W#WYWYW#W#6-W#W#W#6-6.W#W#W#6.W#W#6.6/W#W#VNVN6/60VNW#60W#WU60WUWM60WUWMWMWU6061WM61WMWMWM61WM62WMWUWMWUWMWU61WMWM61WMWT6262WT63WTWMWMWM63WM63WTWT63WTWTWTWM63646565WTWTWTWUX+WUX+WUWUWU6464WMWMWMWM64WMWMWMWM64WMWMWM64WTWT64WTWT64UY65UYU>65U>6666UYUYUYU>66V:V:6667V:V:6768V:V:U>68V:V:6869V:V:696:V:V:U>U>6:6;U>UY6;UY6;UY6<6=TTTTUYUYTTTT6<TTUY6<TTTT6<TTTTTTUYUYU/6<UYUY6<6=UYUYU/6=UYUY6=U/TTTT6=6>TTTT6>TT6>6?UUUU6?TTUU6@UU6@UUUUTTTLTTTLTLUPTLUPTLUPTLUPUPUPUP6=TLTLTL6=TLUPTLUPY>6<Y>6=YBYBY5Y5S:S:6<6=S:S:S:6=S:6=S:S:S0S06=S0S:S0S:S:S:S0S:S0W-W-6;6<W-W-6<W-6<W-WFWF6<6=W(W(Y9Y9Y96=Y9Y96=Y96=W-WF6>W(W(VZVZ6=W(VZVZ6=W(VZVZW(W(VZVZVZW(VZ6<W(W(6<W(VZ6<6=W(VZW(W(W(VZW66<W6W6W6W/W/W6W6W/W66:W6W6W6VZVZVZW6VZW(W6W(6869W66:W(W(6:6;VO6;VOVOW(W(VOVOW(W(VOW(69W6W.W.69W6W6W669W6W.W6696:W/W/W6VO6:VO6:VOVOVOY9Y9W(6:W(W(W(6:W(6:VUVUY9Y96:W(Y9Y96:VUVU6:VUVU6:Y9VUVUX#X#VUX#VUX#VUX#VU68VUX#68X#X#X#VUVUVU68VU68VUVU68X#X#X#68X#VUX#VU68VU69X#X#69X#X#X#696:VU6:VUVUX#X#6:X#6:6;VUVUVUVUW@6;6;X#VU6<X#X#6<X#VSVSX#X#VSVSX#X#VS6:X#6;VSVS6;VSX#6;X#X#6;VSVSVS6;6<W76=WSWS6=W7W,W,W76=6=6>W76?W,W,6?W,6?6@W7W76@W76AW76AW96B6CW76CW7W7W7W7W76CW7W9W9W9W76BW7W76B6CW76DW7W7W7W96CW7W9W96CW9W9W9W7W7W76CW9W96CW9W9W96CW9W7W9W7W9W9W<W9W9W96AW9W9W9W96A6B6BW<W9W<W96BW9W9W9W96B6C6CW<W<W<W9W9W96CW9W96CW<W96CW9W<UUTLUUUUTLTL6BTLTMUL6BULULUL6BULTLTL6BTL6BTLUEUETL6BUE6CUE6CUEUE6CTL6DTLUIULUIUITLTLUE6C6CTLUEUETLTLUEUETLTL6B6CUE6CUEUE6CTLUEUE6CTL6DUPS9WQS9WQVU6CVUVU6CX#VUVUW@WQWQWQW+WEW+W+W+W+W+6AW+6AW+W+W+WE6AWE6A6BW+W+6B6CW+W+WE6CW+W+W9W9X#6CX#6CX#X#W<W<W<6CW<6CW<W:W:W:W<W<W:W:6BW:W:6BW:W:W:W:W<W:W:W:W:W<W)W)W<W<W)W)W<W<W)W)W)6>W)6>W)6?W)W<6?W<W)6?W)W)6?W<W<W<W)W<W)W<WUWUWUX-6=X-X-X-WUWUWU6=WUWU6=6>WUWU6>W1WUWUW1W1WUWUW1WUWU6<6=WXWUWUWXWXT>T>T>6<UI6<UIUI6<UIUIUI6<6=TATAT+6=UC6>UCUC6>UCU?UCU?V1SASZ6=SZX-6=6>VXX*X*6>6?VX6?VXX*X*X*6?VX6?6@6AVXX*X*VX6AVX6AVXVX6AX*6BX*VXVXVX6BWUWUWU6BWU6BWU6CWUWUWAWUWU6BWUWU6BWUWUWU6B6CW1W1TD6CTD6DTDTITDTIS4S4S=S=S46BS4S4SXSXS@6BSXSX6BSXS@SXS@SX6ASXS@S@S@6AS@S@6ASX6BSXTDTDTD6BS.SMS.6B6B6CS.S.6CSM6DSM6DT$SMSMSMSMSM6DSMSM6DT$T$SKT$6D6DSK6ESK6ESK6FSKSKSK6FSKS3S3S36FS3S36FSJS3S36F6G6GSO6HSO6HSGSGSGSGSGSO6H6HSG6I6JSGSGSG6JSGSWSWSWW>W>W>6IW>6I6J6K6KW>6L6MW>W>6MWVW>WV6MWVWVWVWVW4WVW4W4W46KW$6LW$U#U#T-U#T-6KT-T-SJ6KSJ6LS7S7S76LS7SJSJSJS7S76KSJS7S7SJSJSOSOSO6J6JSGSGSGSO6JSOSOSOSISISISO6ISOSISOSISO6ISO6ISOSI6IS86JS86JSISISIS8SIS8S8SI6ISIS8S86IS8S>6I6JS>S>S>SWS>6JSWSW6JSWS>6JS>S>6JTP6KTPV(V(V(6KT=V(T=6KV(V(V(6K6K6LT=T=6LU@T=T=6LSO6M6NSP6NSPSP6N6OSP6PSP6PSPSPS6S66PS6SRS6S6S6S6S6S66OS66O6PSRS6S6S66P6PSRSRSRSRS6SRSR6O6PT1T1U<6PTGTGT;TG6PTGTPTP6PV.TGV.TGV.SPSP6O6PS66PS6S6SRSR6PSRSE6PSESET/6PT/T/6PT06QT0T06QT06R6RT;6S6TT06TT0T0T;T;6T6UT06UT0T;6UTGT;6VT;6VT;T;V.V.6VV.6V6W6XT0T06X6YV.T0T0T06Y6YV.6ZV.T;6ZT0T06ZT;7#T;T07#V.V.SCSESCSESESESS6Z6ZSESSSSSESESE6Z6ZSSSSSSX;6ZXDXD6ZXDXDXDT3T36Z7#T57#T5T5T5T3T5T5T56ZT57#T3T3T37#7#T5T5T5T0T0T07#T0T07#T0T07#T.T.7#T0T.7$T0T07$T0T.T0T.7$T0T0T0T.T0T07#7$7$7%UMUMUM7%UMUM7%V.7&7'7'UM7(UMT07(T0UMT0UMT07(T0UM7(UM7(UMT0UMT0T07(T07(T.T.T.7(UM7)UMV.7)UMUMV.V.7)V.UM7)UMUMUMUMT.UMSE7(SE7)XDXDXB7)7)XD7*7+7+7,XBXBXDXDXB7,XDXD7,XDXDXD7,XDXB7,XBXB7,7-T5T5T/T/T4T4T/T/T4T4T/T/T4T4T/T/T4T4T/T/T4T47(YUYUYUY7Y77(Y7Y7Y7YU7(Y7Y77(Y7YUY7YUY7X.X.X.X&7&7'X&X&X.X.X&X&7&7'X&X&7'X&X&X&X.X.7'7(X.X.X.7(Y4Y4Y@7(7(Y@7)Y@Y4Y4Y47)Y47)Y@Y@7)Y@Y@Y@Y4Y47)Y@Y4Y4Y@Y@Y@Y@Y4Y4Y@Y@7'Y@7'7(Y4Y4Y47(Y4Y47(Y4Y4Y4Y'Y,Y'Y'Y'Y'Y'7'Y'7'Y'Y,Y'Y,Y'Y,Y'Y,Y,Y,YH7%YUYU7%YUYUYUYHYHYUYHY3Y37$Y,Y,7$Y,Y,Y3YUY3Y3Y,Y,7#Z&Y,7#7$Z&7$Z&Y,7%7%YLZ$Z$YVYVYLYLYLYV7$YVYL7$YLYLYV7$YVYV7$YG7%YGYV7%YVYG7%7&YXYXYNYN7&YNYN7&7'X.YN7'YNYG7'7(YGYG7(7)YGYG7)YNYNYNX.7)X.X.YNYNX.X.YNYNYN7(7(X.X.X.YNX.7(X.YNX.X.X.X.YGYGYGYGX.YGYGYG7%YG7&YG7&YGX.YGYGYGX.YG7%X.X.YGYGX.7%X.YGX.YGX.X.WOX.X.X.X.7#X.X.7#X&X.X&X&X&WGW=W=W=WGWG6Y6ZW=W=W3W=V=V=U>U>V=V=U>U>V=V=U>U>V=V=U>U>V=V=U>U>V=V=U>U>V=V=U>U>6RTLUT6S6STLTLTLV?V?V?6SV?V?6STLV?V?TLTLUGUGTL6RTL6RTLTLUGUGTLUGV;V9V;V9V96PV;V;V;V;6PV;V9V96P6QV9V9V9V;TL6P6QUG6QUGTLTLUGUGTLTLUGUGTL6PUGUGUG6P6P6QTLTLV;6QTUTUV;V;TUTUUKUK6P6QUKUK6QUKUKUKUPUKY.Y.6PY.YI6PYIYI6PY'Y.Y'Y.Y.Y.6PY.Y.6PYIY.Y.YIYIY.Y.6O6P6PYIYIYI6P6QYIYI6Q6RYIYIY.Y.6RY.YI6RYIYIY.Y.YIY.6QY.YIY.Y.Y.YIYIYI6PYIYI6P6QYIYIY.Y.6QY.YI6QYI6RYIY.YIY.Y.6QY.6RY'Y'Y.Y.Y'6QY.Y.Y'Y'Y'6QY'6QY.Y.Y.6Q6RY.6R6SY.Y.Y'Y'Y.Y.Y'Y.Y.Y.Y'Y'Y.Y.6PY'Y.Y'Y'Y'6PY'6PY.Y.Y.Y'Y'6PY.Y'Y'6PY'Y.6PY.6QY'Y'6QY'Y'Y'Y'6QY'Y,Y'Y'Y,Y'Y,6PY'Y'6P6QY'Y'6QY'Y,Y,Y'6QY,Y,Y'Y,Y'6PY'Y'Y'Y'Y'Y,Y'Y'Y,6OY'6OY,Y,Y,Y,6OY,6OY,6PY,Y'Y,Y'Y'Y'6OY,Y,6OY,Y,Y,Y,Y'Y,Y,Y.Y'Y.Y.Y'Y'6MY'Y.6M6NY'Y'Y'Y'Y,Y'Y,Y'6MY'Y'6MY,Y'Y,Y'6M6MY,6NY,Y'Y'Y'6N6NY,Y,Y,Y'Y'Y'6N6NY,Y,Y,Y,Y,6NY'6N6OY,Y,Y.Y.Y.Y'Y.Y'6NY'Y.6NY.6OY.Y.6O6P6P6QY'Y'6QY'Y'Y'Y'Y'6Q6R6RY,Y'6SY,Y,6SY,Y'6SY'6TY,Y,6TY,Y'6TY'6U6UY'Y.6VY'Y'6VY'6VY'6W6X6XY'Y.Y.Y'6XY'Y,6X6YY,Y,YI6YYIYIY.Y.6YY.Y.6YYIYIY.YAY.Y.YAYA6XYAY.Y.Y.6XY.Y.YIYI6W6XYIYI6X6YYI6Z6Z7#Y.7$7$7%YIYI7%7&YIYIYAYA7&7'YAYA7'YIYAYAYA7'YAY,Y,Y,YA7&YAY,Y,Y,7&Y,YI7&YIYIY,Y,7&Y,YI7&YI7'Y,7'Y,7(YI7(YIYIYI7(YIYIYI7(YIYI7(Y,YIYI7(Y,7)7*7*7+YIYIYIYI7+7,7,7-YIYIYIZ)YIYIZ)Z)7,Z)YI7,YIZ)Z)Z)Z)7,Z)YIYIYI7+Z)7,Z)Z)Z)Z)7,Z)7,YIYI7,YIYIYIZ)Z)YIYI7+YIYIYIYIYMYIYIYMYM7*YMYIYIYM7*YIYIYMYMYMYIYMYMY,Y,Y,7(7(Y,YIYIYI7(YIY,YIYIYI7(7(Y,Y,Y,YIYI7(YIYIY,YIY,7'Y,Y,Y,Y,Z&7'Z&7'Z&Y,Z&Y,7'Y,Y,Y,7'Y,7(Y,Z&Y,Y,7'Z&7(Z&7(Z&Z&Z&Z&Z&7(Z&7(Z&Y,Y,Y,YKYKYKY,Y,Y,7'Y,Y,YK7'Y,7'Y,Z&Y,Y,Y,7'Y,Y,Y,7'7'Z&7(7)7)Z&7*Z&YIYIYI7*YIYIYIY,YIYI7)Y,YI7)7*Y,7*Y,7+Y,YI7+YIY,7+Y,Y,Y,YIY,Y,Y,7*Y,7+Y,7+Y,YIYIYIYIYI7+YI7+YIY,7+Y,YI7,7,Y,YI7-Y,Y,7-7.Y,Y,Y,7.YI7.Z)Z)Z)7.Z)7/Y,Y,7/70Y,Y,Z)Z)7/Z)Z)Z)Y,7/Z)Z)Y,7/Z)Z)7/Y,Z)Z)Y,Y,Z)Z)7.7/Z)Z)Z)Z)Y,Y,Z)Z)7.Z)Y,Y,Z)Z)Y,Y,Z)7-Y,Y,7-Z)7-Z#Z)7.Z)7.Z)7/Z)Z)7/Z#Z#Z#7/Z#7/YZYZYZ7/YZ70YZ70YMZ)Z)Z)Z)70Z)YMZ)7071Z)Z)71Z)Z)YM71YMZ)Z)Z)YMZ)Z)70YM70YMYMYMYMZ)YM70Z)YM70YMZ)Z)YMYMZ)Z)7/70Y,7071Z#Y,71Z#Z#7172Z#Z#Y,72Y,7373Z#Z#Z#7374Y,Z#74Z#Z#Z#YMY?74Y?74Y?YMYMY?74YMYM7475YM76YM76YM77Y?Y?Z'77YM7778Y?78Y?YMYMY?Y?YM78YM78YMYM78Y?YM79YMYM797:7:Y?YM7;YMYMYM7;7;Y?Y?Y?YKYKZ#Z#YKYKZ#YKYKZ&YKYKZ&Z&78Z&Z&Z&7879Z&Z&797:7:7;YKYK7;YKYKYK7;Z&7<Z&7<Z&YK7=Z&Z&YK7=YKYKYK7=YK7=Y-Y-Y-7=Y-Y-YKYKZ#Z#Z#Z#Z#7<7<Y07=Y07=7>Y0Y0Z#Z#7>Z#Z#7>7?Y0YKYKZ#YKY-Y-7>Y-Z#Y-Z#Z#7=Y-Z#Z#Y-Y-7=Y-Z#7=Z#Y-Z#Y-Z#Z#Z#Z#Z#7<Z#7<Z#Y0Y-Y-Z#Y07;Y-Y0Y-Y-Y-Y07;Y07;Y0Y07;7<Y0Y07<7=Y0Y07=Y-Y0Y07=Y0Y0Y0Y-Y-7=Y-Y-Y-7=Y-Y-Y-Y-7=Y-7=Y0Y0Z#Z#7=Z#Y?Y?7=Y?7=7>Y?Y?Z#7>Y?Y?Y?Y07>Y07>Y0Y?Y?Y?Y?Z'7>7>Y07?7@Z'Z'Z'7@Z'Z'YP7@Z'Z'YPZ'Z'Z'Z'7?7?Z'YPZ'Y-Y-Y-7?Y-Y-Y-Y07>7?Y0Y0Y07?Y0Y07?7@Y0Y0Y-Y-Y-7@Y-7@YYYYY-7@Y-7AYYYY7A7BYYYY7BYYY-Y-Y0Y07A7BY0Y0Y0Y07B7CY07CY+Y+Y0Y07CY0Y0Y0Y07CY/Y/Y+Y+Y/Y/7BY/Y07BY0Y/YEYEZ&Z&Z&7AZ&YEYE7AY<Y<YEYEY<Y<YYYYYY7@YYYY7@7A7AY<Y2Y27AY2Y/Y2Y<Y<Y2Y2Y<Y<Y2Y<Y27?Y2Y<Y<Y<Y2Y<Y2Y<Y2Y<Y2Y<7=Y<7=Y<Y2Y<7=Y<Y/7>Y/7>Y/Y/7>7?Y<Y/Y<Y<Y/Y/7>Y/Y/Y/Y<Y<Y/Y/YGYG7=7>YGYGY<Y<Y<Y<7=Y<Y<Y<Y<Z(Y<Y<Z(Z(Y<Y<Z(Z(Y<7:Y<Y<7:YGY<Y<7:YG7;YGYGYGY<Y<YGYG7:7;YGYGY<YGY<YG7:YGYGYGYG7:Z%Y)Y)Y)VT79VQVQ797:VQVQVNX(VNX(VNVN797:7:X(X(X(X'W3X'W3W3W3W379W379X'X'79X'X'X'797:WUWUW%W%WUW%797:WUWU7:X,WUWUX,X,WU7:U>TTU>7:U>U>U>TTU>79TTTTTUTUTLTLTUTUTLTLTUTUU0U07677U0U0TLU077U07778TLTL78TUU0U0TUTUU0U07778U0U0TUTUU0U0TUTU7778TUTUV;V;TU77TU7878V;79V;797:V;V;TUTUTU7:TUTU7:7;TUTU7;7<TUTU7<7=TUTU7=7>7>V;7?V;7?V;V;V;TUTUUPUP7>U57?U5U4U4TLU4U0UPU0UPU0UPU0UPUPUPU97<U97<U9U9V;7<V;7=V;7=V;7>TUTUTU7>7>V;7?V;TU7?TU7@TUV;TUV;7?V;TUV;TUV;TUV;V;7>V;7?UPUP7?7@7@UP7AUPV;V;V;UP7@UPUPUPV;UPUPUPYB7?YBY>7?YBY>Y>YBYB7?Y>YB7?Y>Y>Y>YB7?YBY>7?Y>YBYBYBYBYIYB7>YBYBYIYIYBYIY>YBYBYBYIYIY(Y(YIYIYI7;YIYIYBYBYIYB7:YI7:YIYIYIYBYIYBYIYIYIYBYBYIYIYBYBYIYIYBYIYIYI7677YIYI77YIYMYMYI77YI77YI78YIYIYFYIYMYM77YM77YMYIYMYMYMYM77YM77YMYMYMYM77YO77YMYOYMYOYO777878YMYMYM78YPZ'Z'YPYP78YP78YPZ'YPYPYPZ'YPYPYPZ'77Z'YPZ'Z'Z'YJZ'7676YJZ'YJYP76YPY+YWYWYW76YSYSYWYSYW7576YS76Y/Y+7777Y/Y+Y+Y/Y/Y+Y+Y/Y/Y+Y/YT7576Y/76Y/YTYTY/Y/YTYTY/Y/Y/7575YTYTYTY/Y/757676YTYTYTY/Y/76Y/YTY/YTYT75YTYTYTY9Y975Y9Y*Y9Y*Y*Y*Y*Y*74Y*74Y*Y*Y9Y9Y9X#Y973X#X#73X#X#X#VWVWX#73VW7374X#74VWX#VWX#74X#X#7475X#X#X/VWX/X/VWVWVW74VWVW7475VSWSVS75VSVSVS75VS75VSVS75WSWSW,WSWS75WSWSWSVSWSWSWS74757576VSVSWSWSVSWSWPVNWPWP74VNWP75VNVN75WY75WYWYWYVNVN7576VN76WYWY76WYWYWYVNVN7677VN77WYWY7778WYWYVNWYWYWYW#77W#WYWY77WYWY7778WYWYW#WYWYWYW#WYWYWYVNVNW#W#VNVN75VNW#VNW#W#VNVNVN7474WY75WYWY75W,W,75WYW,W,WYWYW,W,WYWYWY74WY74WYWYWYWYW,W,WYWY7374WYWY74W,WYWYW,W,WYWYWY73WYWY7374WYWY747575WYW,W,WY75WY76WYWYW,W,W#W#WY75W#W#75WYW,W,7576W,W,W,7676WYWYWY76WYWYWYW,76W,W,76WYW,W,WYWYW,WYWYWY75WYWYWYWY75WYWYW#W#W,W,W#W#73W#W#W#7374W,W,7475W,W,75W,W,W,W,W,W#W#W#W#W#74W#W,74W,W,W,W,W#WYWY73WYW,W,W,W#WYWYW#W#71W#W#W#7172WYWYW#727374WYWYWYW#W#WYWYWY72WYWYWYWS72WS73W,W,73WSW,W,7374W#WYW#WYWY73WYW#W#W#W#73W#W#WYW#WY72WYWY72WYWYWYWYW#WYWYWYWY7172WYWY72W#72W#W#W#W#W#WYWYW#W#71W#W#W#717272W#WYWYW#W#W#72W#W#727373W#WY747475WYWYWYWYW#WYWYWYWY74WYWYWY74WY7475W#WYWYWY757576W#W#7677W#W#77W#W#W#WYWYWY77WY7778W#78W#W#W#WYWYW#WYWYWYW#W#WYWY767777W#W#W#W#77W#W#WY7778W#WY78WY7979W#7:W#VNVNW#W#VNVNW#W#VNVNW#78W#78W#W#78VNW#W#VNW#W#W#WUWUWU77WUWU77WUWUWUWU77WUWU77WM77WMWMWMWMWM77WMWUWMWMWMWU76WMWMWMWMWT76WT76WTWTWMWMWM767677WTWTWMWMWM77WM7778WT78WTWTWTWMWMWM78WM78WTWT78WTWTWT78WTWTWTWU78WMWMWUWM7879WM79WM7:WMWMWM7:WMWM7:7;WT7;WTWTU>UYU>UYU>7:U>7;U>U>U>7;U>7;U>U>U>UYUYUYU>U>7:7;U>U>7;V:U>U>V:V:U>U>V:V:U>79V:V:U>U>79V:U>U>V:V:U>U>V:V:U>77V:V:77U>V:V:U>77UYUY77U>UYUY7778UYUYV:UYV:78V:UY78U/UYUY7879UYUYUYTTUYUYTTTT77TTTTTTUY77U/U/7778U/U/78U/U/U/U/78U/U/7879U/U/TTTTUUUUTTTTUUUUTTTT77TTUU77UUUUUU77UUUU77TTUU78TTTT78TTUUTTUUUUUPUP77UPTLUP77UP77YBY>YBY>YBY>777778S:79797:S:S:S:7:7;S;S0S07;7<7<S0S:S:W-W-7<7=W-7=7>WFW-W-7>W-WFW-WFWFY9Y9W(7=7=W(W(W(Y9Y9W(7=Y9Y97=Y9W-W-WFW-W-W-WFWFW(W(7;7<W(W(7<7=VZ7=VZW(7=W(W(W(VZVZVZW(VZVZVZW(VZW6VZW6W6W6W6W/W679W6W6W(W(79W(79W(W6W(VO79VOVOW(W(79W(VOW(VOW(W6W6W.78W.W.78W6W.W.W.W6W6W6W/W/W6W/W/W/W6W6W675W6VOW6VO7475W(W(W(VUW(VUW(74W(VU74W(W(W(Y9Y9Y974VU74VUVUY9Y9VUY9X#73X#X#7374X#X#VUVU747575X#VUVU75X#76X#X#X#VUX#VU7576X#X#X#VUX#X#X#7576X#X#X#76X#X#VUVUX#X#VU7575X#VUX#VUX#VUVU7475VUVUVUVUW@W@X#X#74X#X#X#VUX#VU73VU74VSVSX#VSX#73X#X#VSVS73VSX#X#X#7373VSVSVSW773W7W773WSW7WSW773W7W77374W7W77475W77676W,W777W,W,77W,77W,W778W,W,78W,W778W7W778W,W7W,W7W7W,W7W,W7W,W,W7W9W7W9W775W7W7W9W975W975W9W7W7W775W9W97576W7W7W9W9W7W7W9W975W975W9W7W9W7W775W975W9W9W9W7W9W7W974W9W9W9W7W9W7W773W<W<W<W9W9W97373W<W<W<73W<W9W9W9W<W9W9W9W9W972W972W<W<W9W<W<W<W9W9W971W9W9W9W<W970W9W970TLUU71TM7172UL72UL737474TLUE75UE75UEUETLTL75TL75TLUE76UETLUE76TLTL76TL76TLTLTLTLTLUE767677UE78UE78UEUE78TL79TLUE79UEUE797:UEUETLUPTL7:TL7:UPUP7:X#VUVUX#X#7:7;W+W+W+7;W+WEW+W+7:WE7;WEWEWE7;7<WEWE7<7=WEWE7=W+WEW+W+W+WE7<WEW+W9W97<W9X#7<X#W9W<7<W<7=W<W:W<W:7<W:W<W<7<WUW:7=W)W<W)7=W<W<7=W<7=W<W<W<W<W<7=W<W)7=W)7>7>W<W<W<WU7>7?7@WUWUWU7@WUWUWU7@WU7@W1W17@W1W1W1WUWUWUWXWUWXWXWX7>UIUIUIULUL7>7?UL7?7@UITHTHTATATHTHTATHT+T+UCUCUCUCUC7=UCUC7=UCSA7=SASZX-X-X-7=7=VXVXVX7=X*VXVXX*X*7=X*7=X*X*X*X*X*7=X*X*X*X*7=X*X*7=7>X*VXX*VXX*X*VXX*VX7<VXVXX*X*7<X*VX7<VX7=VXX*VXX*WUW1WUW1WUWUWU7;WU7;WU7<WU7<WUWUWAWA7<WAWU7<W1W17<W1W1W17<TI7=TI7=TITDTI7=S4S4S4SX7=S@7>7>SXS@7?S@7?S@S@S@7?S@S@SXSX7?SXS@7?S@S@TD7?TD7@S.SMS.S.S.SMS.S.SMSM7>7?SMSM7?SMS.SMS.SMSM7>SMSMSMSMSM7>7>7?T$T$T$SK7?SKT$7?T$7@T$7@T$7AT$7A7BSKT$SKSKSK7ASKT$SKS3S37A7BS3S3SJSJS3S3S37A7AS3SO7BS3SOS3SO7ASOSOSOSO7A7BSG7BSGSOSOSOSGSOSGSO7ASOSO7ASOSOSOSGSGSWSWW>W>W>WVW>W>W>7?WV7?WVWV7?WVWVWVW>W>7?W>WV7?WVWVW>W>7?7@W>W>WVWVW>WVW>WVW$W$W$W?W$W?W?W?7<U#T-U#SJSJSJ7<SJ7<SJSJS7S77<7=S77=7>SJSOSOSO7>SGSG7>SGSO7>SOSG7>SISISISISI7>SISISISOSISOS8SOS8SOS8SOS8SG7;SG7<SISISIS8S8S8S8S>SISIS>S>SISIS>S>S>78S>S>78SWS>79S>S>S>SWV$TPV$78V$TPV$TPV(V(V(7777U@T=78V(V(T=T=V(V(77T=V(7778T=U@U@78U@SPSOSP78SP78SPSP78SOSPSPSP78SPSPS>S>SPSPS>S>77S>SP77SPSPSPS6SPSPS6S6SRS6S6S6S6SRSRSR74SR7475SRSRS6S67576S676SRSRU<U<U<76U<U<76U<U<TGTGTGT;TGT;TG747576V.SD76SDSDSPSP76SPS6S6S676SRSR76SRSESDSESET/75T/7676T077T077T0T/T0T0T0T077T077T0T0T0T;T077T077T0T0T;T;77T;T0T;T0T07677T0T0T;T;77T;T077T0T;T;77T;78T;TGT;T;T;T;T;7777V.78V.78V.797:V.V.7:V.T0T0T;T0T0T079V.79V.V.V.T0T079V.T0T0T0V.78V.V.V.T;T;7879T;T;79T;T079T0T0T0T079V.SESESSSSSESESESSSESE7778SE78SESSX;X;7879X;X;797:T57:T5T5T3T37:7;7;7<T5T5T5T3T5T3T5T3T5T5T3T37:T3T57:T5T5T0T0T7T7T0T0T7T7T0T.T.T.T.T0T.T.7677T.T.T0T077T0T.77T.T.UMUMT0UMV.V.UMV.T075T0UMUMV.UMUMUMV.UM74V.V.74V.UM74UMUMV.V.UMV.T0UMT0UM72UM73UM7374UMUM74UMT075T0T0T0UMT0UMT0T073T.T.T.T0T073T073UMT0UMT0UM73UMV.V.UM7373V.UM747475UMUMSSSSSE75SESSSSSS74XBXBXBXDXD74XD7475XBXB75XD76XD76XDXBXBXDXBXBXBXDXDXB75XDXD7576XDXD76XD7677XBXB7778T5T5T.T.T5T.YUY7YUYUYUY7YUYUY7Y7YUYUY7Y7YUY7X.X.X&X&X.X.X&X&X&X.X&X&X.X.X&X&X.X&X&X&X.X.X&X&X.X.X&X&X.X.X.X&Y4Y4Y@Y@Y4Y@Y4Y@Y4Y@Y@Y@Y4Y4Y@Y@Y4Y4Y@Y@Y4Y@Y@Y@Y4Y@Y@Y@Y4Y@Y4Y4Y@Y@Y4Y4Y@Y@Y4Y4Y4Y@Y4Y4Y@Y@Y4Y4Y'Y,Y'Y,Y'Y,Y'Y,YHYHYUYUYHYHYUYUY3Y3Y,Y,Y,Y3Y,Y,Y,Y,Y,Z&Z&Z&Y,Z&Y,Y,Y,Z&Z&Z&Y,Z&Z&Z&Y,Z&YLYLZ$Z$YLYVYLYVYVYVYLYLYVYGYVYVYGYGYVYGYVYVYVYGYVYVYVYGYNYNYXYXYNYNYXYNYXYXYXYNYNYNX.X.YNYNYNX.YNYGYNYNYGYNYGYGYNYNYGYGYGYNYGYGYNYNYGYGYNYNYNYGYNYNX.X.YNX.X.X.YNYNX.X.YNX.YNX.YGYGYGX.YGX.YGX.YGYGYGX.YGYGX.X.X.YGX.YGX.X.X.X&X.X&X&X&WGWGW=W=WGWGW=W=UTTLUTUTUTTLUTUTUTTLUTTLV?V?V?TLV?V?TLTLUGUGTLUGTLUGTLTLV9V;V9V;V9V9V9V;V9V9V;V;V9V9V;V;TLUGUGUGTLUGUGUGUGUGTLUGUGUGTLUGUGUGUGTUUGUGTLTLUGTUTLTLV;V;TUV;UKUKUKUPUKUKUPUPUKUKUPUPY.Y.YIY.Y.Y.YIY.Y.Y'Y.Y.Y.Y.YIYIY.YIYIYIY.Y.YIYIY.Y.YIYIY.YIYIYIY.Y.YIY.Y.Y.Y.YIY.Y.YIYIY.Y.YIY.Y.Y.YIY.Y.Y.YIY.YIYIYIY.Y.Y.YIYIY.Y.YIYIY.Y.YIY.Y.Y.YIYIY.Y.YIY.YIY.YIY.Y'Y'Y.Y'Y.Y'Y.Y'Y'Y'Y.Y.Y'Y'Y.Y.Y'Y.Y.Y.Y'Y'Y.Y.Y'Y.Y.Y.Y'Y'Y.Y.Y'Y'Y.Y.Y'Y'Y.Y'Y.Y'Y.Y'Y.Y'Y.Y.Y'Y'Y.Y.Y.Y'Y.Y.Y.Y'Y.Y'Y.Y'Y.Y.Y'Y'Y.Y'Y'Y'Y,Y,Y,Y'Y,Y,Y'Y'Y,Y,Y'Y'Y,Y,Y'Y'Y,Y,Y,Y,Y'Y'Y'Y,Y'Y,Y'Y'Y,Y,Y'Y'Y'Y,Y,Y,Y'Y'Y'Y,Y'Y'Y'Y,Y,Y,Y'Y'Y,Y,Y'Y'Y,Y,Y'Y'Y.Y.Y.Y'Y'Y'Y.Y'Y.Y.Y'Y,Y'Y'Y'Y'Y'Y,Y'Y,Y'Y'Y,Y,Y'Y,Y'Y,Y'Y,Y'Y'Y,Y,Y'Y,Y'Y,Y'Y,Y,Y,Y'Y,Y,Y,Y,Y'Y'Y'Y'Y'Y,Y,Y'Y,Y,Y,Y.Y.Y.Y'Y.Y'Y.Y.Y.Y.Y.Y'Y.Y.Y.Y'Y.Y'Y'Y'Y.Y'Y.Y'Y.Y'Y'Y'Y'Y'Y.Y'Y'Y'Y'Y,Y'Y,Y,Y,Y'Y,Y'Y'Y'Y,Y'Y,Y,Y,Y,Y'Y'Y,Y,Y,Y'Y,Y'Y'Y,Y,Y'Y,Y'Y,Y'Y,Y'Y,Y'Y,Y.Y'Y.Y'Y'Y'Y.Y.Y'Y'Y.Y'Y.Y'Y.Y'Y'Y'Y.Y.Y'Y'Y.Y.Y'Y'Y'Y.Y'Y'Y'Y,Y'Y,Y,Y,Y'Y,Y,Y,Y.Y.YIYIYIY.YIYIY.Y.YIYIY.Y.Y.YAY.YAY.Y.Y.Y.Y.YIY.Y.YIYIY.Y.YIYAY.YAYAYAYIYAYIYAYAYAY.Y.YAYAY.YAY.YAY.YAYAYAYIYIYAYAYIYIYAYAYIYIYAYAYIYAYAYAYAYIYAYAYIYAYAYAYIYIYAY,YAY,YAY,YAY,Y,Y,YIYIYIY,YIYIYIY,YIY,YIY,YIY,Y,Y,YIYIY,YIY,Y,Y,Y,Y,YIY,YIYIYIY,YIYIYIY,Y,YIYIY,Y,YIYIY,Y,YIY,YIY,YIYIY,YIYIYIYIY,YIYIY,Y,YIY,YIYIYIZ)YIYIZ)Z)Z)Z)Z)YIZ)Z)Z)YIYIZ)Z)Z)YIZ)YIZ)Z)Z)Z)YIYIZ)YIZ)YIYIZ)Z)Z)Z)Z)YIZ)Z)Z)YIZ)YIYIYIZ)Z)YIYIYIYMYIYMYMYIYMYMY,Y,YIY,Y,Y,YIYIYIY,YIYIYIY,YIY,YIY,Y,Y,YIYIY,Y,Y,Y,YIY,Y,Z&Z&Z&Y,Z&Y,Z&Y,Z&Y,Z&Y,Z&Y,Z&Y,Y,Y,Z&Y,Y,Y,Z&Y,Z&Z&Z&Z&Z&Y,Z&Y,Z&Y,Z&Y,Z&Y,Y,Y,Z&Y,Z&YKY,YKYKY,Z&Z&Z&Y,Z&Z&Z&Y,Y,Y,Z&Y,Y,Y,Z&Z&Z&YKYKZ&Z&YKYKY,Y,Y,Z&Y,Z&Z&Z&YIYIYIY,YIY,Y,Y,YIY,Y,Y,YIY,YIY,YIY,YIY,YIY,YIY,YIYIYIY,YIY,Y,Y,YIY,YIY,YIY,YIY,YIY,YIY,YIYIYIY,YIY,Y,Y,YIY,YIY,Y,Y,YIY,YIY,YIY,Y,Y,Z)Y,Y,Y,Y,Z)Y,Y,Z)Z)Y,Y,Z)Y,YIYIZ)Z)Z)Z)Y,Y,Z)Y,Z)Z)Y,Y,Z)Z)Y,Z)Z)Z)Y,Z)Z)Z)Y,Y,Y,Z)Y,Y,Y,Z)Y,Y,Z)Y,Y,Y,Y,Z)Y,Y,Z)Z)Z)Z)Y1Y1Y,Y,Z)Z)Y,Y,Z)Z)Z)Z#Z)Z#Z#Z#Z)Z#Z)Z#Z)Z#Z)Z#Z)Z#Z)Z#Z#Z#YZZ#YZZ#Z)YZYZYZYZYZZ)YZZ)YZZ)Z)Z)Z)YMZ)YMZ)YMYMYMZ)YMYMZ)Z)YMYMZ)Z)YMYMZ)YMZ)YMZ)Z)Z)YMZ)YMYMYMYMZ)YMYMZ)Z)Z)YMZ)Z)YMYMZ)YMYMYMY,Y,Y,Z#Y,Y,Y,Z#Y,Y,Z#Z#Y,Y,Y,Z#Y,Y,Z#Z#Y,Z#Y,Y,Y,Z#Z#Z#Y,Z#Z#Z#Y,Y,Y,Z#Y,Y,Z#Z#Y,Z#Z#Z#YMY?Y?Y?YMY?YMYMY?Y?Y?YMY?Y?YMYMY?Y?YMY?YMY?YMY?YMYMYMY?YMY?YMYMZ'Y?Z'Z'YMY?Y?Y?YMY?Y?Y?Y?Y?YMYMYMY?YMYMYMY?YMYMY?Y?YMYMYMY?YMYMYMYMY?Y?YMYMY?YMY?Y?YMY?Y?Y?YMYMYMY?Y?Y?YMYMYMY?Z&Z&YKZ&Z&Z&YKYKZ&Z&YKYKZ&Z&YKYKZ&Z&YKZ&YKZ&YKYKZ&Z&YKYKZ&Z&YKYKYKYKYKZ&Z&Z&YKZ&YKZ&YKYKZ&Z&YKZ&Z&Z&YKYKYKYKY-YKYKYKYKY-Y-YKY-Y-Z#Z#Y0Y0Z#Z#Z#Y0Z#Y0Y0Y0Z#Z#Y0Y0Z#Z#Y0Y0Z#Z#Y0Y0Z#Y0Z#Y0Z#Y0Y0Y0Z#Y-Z#Y-Z#Y-Z#Z#Z#Y-Z#Z#Z#Y-Y-Y-Z#Z#Z#Y0Z#Z#Z#Y0Y0Y-Y0Y0Y0Y-Y0Y0Y0Y-Y0Y0Y-Y-Y0Y0Y-Y-Y0Y0Y-Y-Y0Y0Y-Y-Y0Y0Y-Y-Y-Y0Y-Y-Y0Y0Y-Y-Y0Y-Y-Y-Y-Y0Y-Y-Y0Y0Y-Y0Y0Y0Z#Z#Z#Y?Y?Y?Z#Z#Z#Z#Y?Y?Z#Z#Y?Y?Z#Y?Z#Y?Y?Y0Y0Y0Y0Y0Y?Y0Y?Z'Z'Z'Y0Z'Z'Z'Z'Y0Y0Y0Y0Y0Z'Y0Z'Z'Z'YPYPZ'YPYPYPYPYPZ'Z'Z'YPYPY-Y-Y0Y0Y-Y-Y-Y0Y-Y-Y0Y0Y0Y-Y0Y0Y-Y-Y0Y0Y-Y0Y0Y0Y-Y-Y-YYY-Y-YYYYY-YYY-YYY-YYY-Y-YYYYY0Y0YYY0Y0Y0Y0YYY0Y0Y-Y-Y0Y0Y-Y0Y0Y0Y0Y0Y0Y+Y0Y0Y+Y+Y0Y+Y+Y+Y0Y0Y+Y+Y0Y0Y0Y/Y+Y/Y+Y+Y0Y0Y0Y/YEYEZ&YEYEYEY<Y<YYYYY/Y/YYYYY/Y/YYY/Y/Y/Y<Y<Y2Y2Y2Y2Y/Y2Y2Y<Y2Y2Y2Y<Y<Y<Y2Y<Y2Y<Y<Y<Y/Y/Y/Y<Y/Y<Y/Y<Y/Y/Y<Y<Y<Y/Y<Y<Y/Y/Y<Y/Y/Y/Y<YGY<Y<YGYGY<YGY<Y<Z(Z(YGYGY<Y<YGYGY<YGY<YGY<YGY<Y<Y<YGYGYGY<YGYGYGY<Y<YGYGY<YGYGYGZ%Z%VTVTVTVQVTVTVQVQVTVQVQVQVNVNX(X(VNX(X(X(VNVNVNX(W3W3W3X'W3W3X'X'W3W3X'X'W%W%WUWUW%W%WUW%WUX,WUWUX,X,WUWUX,X,WUWUWUX,WUX,U>TTU>TTU>TTTTTTTUTUU0U0TUTUU0U0TLU0TLU0TLU0TLTLU0U0TLTLTUTUU0U0TUTUU0U0TUTUU0U0TUTUTUV;TUTUV;V;TUTUTUV;TUV;V;V;TUV;TUV;TUV;TUV;TUTUTUV;TUTUV;V;TUTUTUUPTUTUUPUPTUTUUPUPTUTUUPUPTUTUUPUPTUTUUPUPTUTUUPUPTUTUUPUPTUTUUPUPTUV;TUV;TUV;TUV;TUTUTUV;TLTLTLU5TLU5U5U5UPUPU9U9UPUPU9U9V;UPV;UPV;UPV;UPV;UPV;V;V;V;V;UPTUV;V;V;TUV;TUV;TUTUTUV;TUTUTUV;TUV;V;V;TUTUTUV;V;UPV;UPUPUPV;V;UPUPV;V;UPUPV;UPV;UPV;UPV;UPV;UPV;V;UPUPYBYBYBY>YBYBY>Y>YBYBYBY>YBYBYBY>Y>YBYBYBY>YBYBYBYIYIYBYBYIYIYIYBYBYIYBYIYIYIYBYIYIYIYBYBYIYIYBYBYIYIYBYBYMYMYIYMYIYIYIYFYFYFYIYFYMYMYIYMYIYMYIYMYMYMYMYOYMYOYMYOYMYMYOYOYMYMYOYOYOYOYMYMYOYOYMYMYOYOYOYMYPYPZ'Z'YPYPZ'YPZ'YPZ'Z'YPYPZ'YPZ'YJZ'YJYJYJZ'YJYPY+Y+Y+YWYWYSYSYWYSYWYSYWYSYSYSY/Y/Y+Y/Y/Y/Y+Y/Y+Y/Y+Y+YTYTY/Y/YTYTYTY/Y/Y/YTYTY/YTYTYTY/Y/YTYTY/Y/Y/YTY/YTYTYTY/YTYTYTY/Y/Y/YTY/YTYTYTY9Y9Y*Y9Y*Y9Y*Y*Y*Y*Y*Y9Y9Y9X#X#Y9X#X#X#VWVWX#VWVWVWVWX#VWVWX#X#VWVWX#X#VWVWX#X#VWVWX#X#VWVWX#X#VWVWX#X#VWVWX#X#VWVWX#X#WSWSVSVSVSWSVSWSVSWSVSWSWSWSWSW,WSWSVSVSVSWSVSVSWSWSVSWSVSWSVSVSWSWSVSWSVNVNWPVNVNVNWPWPVNVNVNWYVNWYWYWYVNVNVNWYVNWYWYWYVNVNVNWYVNWYVNVNWYVNWYWYVNVNWYWYVNVNWYWYVNVNWYWYVNVNWYWYW#WYWYWYWYW#WYWYW#W#WYWYW#WYWYWYVNVNW#VNVNVNWYWYVNWYVNWYVNWYWYWYWYWYW,W,WYWYW,WYWYWYWYW,W,W,WYW,WYWYW,W,WYWYW,W,WYW,W,W,WYW,WYWYWYWYW,W,WYWYW,W,WYWYW,W,WYWYW,W,WYWYW,W,W,W,WYW,W,W,WYW,W#W#WYWYW#WYWYWYW,W,W,WYW,WYWYWYW,WYWYWYW,W,W,WYW,WYWYWYWYWYW,W,WYWYW,W,WYWYW,WYWYWYW#W#W,W,W#W#W,WYW,W,WYWYW,W,WYWYW,W,WYW,W,W,W,WYW,W,W#W#W#W,W#W,W,W,WYWYWYW,W#WYW#WYW#W#WYWYW#W#WYW#W#WYW#WYW#WYW#W#WYWYW#WYWYW#WYWYWSWSWSW,W,W,WSWSW,W,WSWSW,W,W7W7W,W,W7W7WYW#WYW#W#W#WYWYWYW#WYWYW#WYWYWYWYW#W#W#W#WYW#WYWYWYWYW#WYWYW#W#WYW#WYWYWYW#WYWYW#W#WYW#WYW#WYWYW#W#WYWYW#W#WYWYW#W#WYWYW#W#WYW#WYW#WYWYW#W#W#WYW#WYWYWYWYWYWYW#WYWYW#W#WYWYW#W#WYWYW#W#WYW#WYW#WYWYWYW#WYWYW#W#WYWYW#WYW#W#WYW#WYW#W#W#WYWYWYW#WYWYW#W#WYW#W#W#WYWYW#W#WYWYWYW#WYWYW#W#WYW#WYW#WYWYW#W#WYW#W#W#WYW#W#W#W#W#WYWYWYWYW#W#W#W#WYWYWYWYW#W#W#VNW#W#VNVNW#W#VNVNW#VNWUWUWMWMWMWMWMWUWUWUWUWMWUWUWUWMWUWUWUWMWUWMWUWUWUWUWMWMWMWMWTWTWMWMWTWTWMWTWMWTWMWMWMWTWMWTWTWTWMWMWTWMWMWMWTWTWMWTWTWTWMWMWTWTWMWTWTWTWMWMWMWTWMWMWTWTWMWTWTWTWUWUWMWMWUWMWMWMWMWUWMWMWMWTWMWMWMWTWMWTWMWMWTWMWMWMWMWTWMWMWTWTWMWTWTWTUYUYU>UYU>UYU>UYU>UYUYUYU>UYU>U>U>U>V:V:U>U>V:V:U>U>V:V:U>U>V:V:U>U>V:V:U>U>U>V:U>U>V:V:U>U>UYUYU>U>UYUYU>U>UYUYU>UYUYUYV:UYV:UYV:V:U/U/U/UYU/U/UYUYU/U/UYUYUYTTUYUYU/U/UYUYU/U/UYUYU/U/UYUYU/U/UYUYU/U/UYUYU/U/UYUYU/U/TTTTUUTTTTUUUUUUUUTTUUUUTTTTUUTTTTTTUUTTUUTTUUUUUPUPTLUPTLTLUPUPY>YBY>YBY>YBY>YBS:S;S:S;S:S:S;S;S;S;S:S:S:S:S;S:S:S:S;S:S:S:S;S:S:S;S:S:S:S0S:S:S0S0S:S0S0S0S:S0W-W-WFWFW-WFWFWFW-W-W-WFWFW-WFWFWFW-WFW-Y9Y9W(W(Y9Y9Y9W(W(Y9W(W(W(Y9W(W(W(W(VZVZW(W(VZW(W(W(W(VZW(W(VZW(VZVZW(VZVZW(VZW(W6W(W6W6W6W(W6W(W6W(W6W6VOW(VOW(W(W(VOW(W6W6W.W6W.W.W.W6W6W6W6VOY9Y9W(Y9Y9Y9W(W(W(W(W(VUY9Y9W(W(Y9VUY9VUY9Y9VUY9X#VUX#X#VUVUX#X#VUVUX#X#VUVUVUX#VUX#X#X#X#X#VUX#VUVUVUX#X#X#VUX#VUVUVUX#VUVUX#X#VUX#VUVUX#X#VUX#X#VUVUVUVUX#VUVUVUX#VUX#X#X#X#VUX#X#VUVUVUX#VUVUVUX#VUX#VUX#VUX#X#VSX#X#VSVSX#VSX#X#X#VSX#VSVSVSW7WSW7W7WSWSW7WSWSWSW7WSWSWSWSW7WSWSW7W7W7W,W7W7W,W,W7W,W7W,W7W7W,W,W7W,W7W,W7W7W,W,W7W,W7W,W7W7W7W,W7W7W,W,W7W,W7W,W7W7W,W,W7W,W7W9W7W7W7W9W7W9W7W9W7W7W7W9W9W9W9W9W7W7W9W9W7W9W9W9W7W9W7W9W7W9W7W7W7W9W7W7W7W9W7W9W9W9W9W9W9W<W9W9W<W<W9W9W9W<W9W<W9W<W9W<W<W<W9W9W9W<W9W9W9W<W9W<W9W<TLTLUUTLTLTLUUTLTMULTMULTMTMTMULULULTMULTMULTMTMULULTMULUETLUEUEUETLUETLTLTLUETLTLTLUETLUETLUEUEUETLTLTLTLTLUEUETLTLUETLUETLTLTLUETLUETLTLTLUEUETLTLUETLUETLUEUETLTLUETLTLTLUETLUETLUEUEUETLUEUETLTLUEUETLTLUETLTLUPTLUPTLUPUPUPX#X#VUVUX#X#VUVUX#X#VUX#W+W+W+WEW+W+W+WEW+WEWEWEW+WEW+W+WEWEW+WEWEWEW+W+WEWEW+W+WEW+WEW+W+W+WEW+X#W9X#X#X#W9W9W9W<W<W<W:W<W:W:W:W<W:W<W:WUWUW:W:W:WUW:W:W)W<W)W)W)W<W)W<W)W)W)W<W<W<W)W)W)W)W)W<W)W<W)W<W)W)W<W)WUX-X-X-WUWUX-X-WUX-X-X-WUWUW1WUWUW1W1W1WUWUWUW1WUW1W1W1T>UIUIUIUIULUIUIULULUIULULULUIUIULUIULUIUCUCU?U?UCUCU?U?SASZSASZX-X-X-VXX-VXX-VXX*X*VXVXVXX*VXX*VXX*VXX*X*X*X*VXX*X*X*VXX*X*VXVXX*VXVXVXVXX*VXVXVXX*VXVXX*X*VXX*VXX*VXX*WUWUWUWAWUWAWAWAWUWAWUWAWUWUWUWAWAWAWUWAWUWUWUW1WUW1W1W1TDTITITITITITDTITDTITDTDS4S=S4S4SXSXSXS@SXSXS@S@SXSXS@S@SXSXS@SXSXSXS@SXSXSXS@S@S@SXS@S@S@SXS@SXTDTITDTITDTITDTISMSMS.S.SMSMS.S.SMSMS.S.SMT$SMSMSMT$SMSMSMSMSMT$SMSMT$T$T$T$T$SKT$T$T$SKT$SKT$SKT$SKT$SKT$SKT$T$T$SKSKSKT$SKT$SKT$SKT$SKS3SJSJSJSJS3SJSJS3SOS3SOS3S3SOSOSOS3SOSOS3SOS3SOSOSGSGSGSOSOSOSGSOSGSOSOSOSGSOSOSGSGSOSOW>W>WVWVW>W>WVWVW>WVWVWVW>W>WVW>WVW>WVWVWVW>WVWVW>WVWVWVT-U#T-U#SJS7SJS7SJS7SJSJS7S7S7SJS7S7SJSJS7S7S7SJS7S7SJSJSOSGSOSGSOSGSGSGSOSGSOSGSOSOSOSISISISOSISGSGSGSISGSISGSIS>SWS>S>SWSWS>SWSWSWS>S>V$TPTPTPV(V(V(T=T=V(T=T=T=U@T=T=V(V(T=T=V(T=T=T=V(V(T=T=U@U@T=T=SOSOSPSOSPSOSPSPSOSOSOSPSOSPSPSPS>S>SPS>SPS>SPSPS6S6S6SRSRS6SRSRS6S6S6SRS6S6S6SRS6S6SRSRS6S6SRSRU<U<U<T1U<U<T1U<TPTPTPV.TPTPV.V.TPV.V.V.SPSPSDSPSDSPSDSPS6SRS6S6SDSRSDSRT/T/T0T0T/T0T/T/T/T/T0T0T0T0T/T0T/T0T/T0T0T0T;T;T0T;T0T0T;T;T0T;T0T;T0T0T0T;T0T;T0T;T0T0T;T;T0T;T;T;T0T;T;T;T0T;TGTGT;TGT;TGT;T;T;V.T;T;V.V.T;V.T;V.T;V.T;V.T;V.T;V.T;T0V.V.T0T0V.V.T0V.T0T0V.V.T0V.V.V.T0T0T0V.T0V.V.V.T;T;T0T0T;T;T0T0T;T;T0T;T;T;T0T;T0V.V.V.SESESESSSESSSSSSSESSSESSX;XDXDXDXDX;XDXDX;X;XDXDX;XDXDXDT3T3T5T3T5T3T5T5T3T3T5T3T3T3T5T3T3T3T5T5T3T3T5T5T3T3T5T5T.T0T.T.T0T0T.T0T.T0T.T.T.T0T.T.UMUMT0UMUMV.UMUMV.UMUMUMV.V.UMV.T0UMT0UMT0T0T0UMT0T0T0UMT0UMUMUMT0UMT0T0T0UMT0T0T0T0T.T.T.T0T.T.T0UMT0UMT0UMUMUMUMV.UMV.V.V.UMUMUMV.UMUMUMV.UMUMV.V.UMUMSESSSSSSXDXDXBXBXDXDXBXDXBXDXBXDXDXDXBXDXDXDXBXDXBXDXBXBXDXDXBXDXBXDXBXBXDXDXBXBXDXDXBXDXDXDXBXDXBXDXBXBXDXDXBXBT5T.T5T5T.T.T5T5",T=["Africa/Abidjan","Africa/Accra","Africa/Addis_Ababa","Africa/Algiers","Africa/Asmara","Africa/Bamako","Africa/Bangui","Africa/Banjul","Africa/Bissau","Africa/Blantyre","Africa/Brazzaville","Africa/Bujumbura","Africa/Cairo","Africa/Casablanca","Africa/Ceuta","Africa/Conakry","Africa/Dakar","Africa/Dar_es_Salaam","Africa/Djibouti","Africa/Douala","Africa/El_Aaiun","Africa/Freetown","Africa/Gaborone","Africa/Harare","Africa/Johannesburg","Africa/Juba","Africa/Kampala","Africa/Khartoum","Africa/Kigali","Africa/Kinshasa","Africa/Lagos","Africa/Libreville","Africa/Lome","Africa/Luanda","Africa/Lubumbashi","Africa/Lusaka","Africa/Malabo","Africa/Maputo","Africa/Maseru","Africa/Mbabane","Africa/Mogadishu","Africa/Monrovia","Africa/Nairobi","Africa/Ndjamena","Africa/Niamey","Africa/Nouakchott","Africa/Ouagadougou","Africa/Porto-Novo","Africa/Sao_Tome","Africa/Tripoli","Africa/Tunis","Africa/Windhoek","America/Adak","America/Anchorage","America/Anguilla","America/Antigua","America/Araguaina","America/Argentina/Buenos_Aires","America/Argentina/Catamarca","America/Argentina/Cordoba","America/Argentina/Jujuy","America/Argentina/La_Rioja","America/Argentina/Mendoza","America/Argentina/Rio_Gallegos","America/Argentina/Salta","America/Argentina/San_Juan","America/Argentina/San_Luis","America/Argentina/Tucuman","America/Argentina/Ushuaia","America/Aruba","America/Asuncion","America/Atikokan","America/Bahia","America/Bahia_Banderas","America/Barbados","America/Belem","America/Belize","America/Blanc-Sablon","America/Boa_Vista","America/Bogota","America/Boise","America/Cambridge_Bay","America/Campo_Grande","America/Cancun","America/Caracas","America/Cayenne","America/Cayman","America/Chicago","America/Chihuahua","America/Costa_Rica","America/Creston","America/Cuiaba","America/Curacao","America/Danmarkshavn","America/Dawson_Creek","America/Denver","America/Detroit","America/Dominica","America/Edmonton","America/Eirunepe","America/El_Salvador","America/Fort_Nelson","America/Fortaleza","America/Glace_Bay","America/Godthab","America/Goose_Bay","America/Grand_Turk","America/Grenada","America/Guadeloupe","America/Guatemala","America/Guayaquil","America/Guyana","America/Halifax","America/Havana","America/Hermosillo","America/Indiana/Indianapolis","America/Indiana/Knox","America/Indiana/Marengo","America/Indiana/Petersburg","America/Indiana/Tell_City","America/Indiana/Vincennes","America/Iqaluit","America/Jamaica","America/Juneau","America/Kentucky/Louisville","America/Kentucky/Monticello","America/Kralendijk","America/La_Paz","America/Lima","America/Los_Angeles","America/Lower_Princes","America/Maceio","America/Managua","America/Manaus","America/Marigot","America/Martinique","America/Matamoros","America/Mazatlan","America/Menominee","America/Merida","America/Mexico_City","America/Miquelon","America/Moncton","America/Monterrey","America/Montevideo","America/Montserrat","America/Nassau","America/New_York","America/Nome","America/Noronha","America/North_Dakota/Beulah","America/North_Dakota/New_Salem","America/Ojinaga","America/Panama","America/Pangnirtung","America/Paramaribo","America/Phoenix","America/Port-au-Prince","America/Port_of_Spain","America/Porto_Velho","America/Puerto_Rico","America/Punta_Arenas","America/Rankin_Inlet","America/Recife","America/Regina","America/Rio_Branco","America/Santarem","America/Santiago","America/Santo_Domingo","America/Sao_Paulo","America/Scoresbysund","America/Sitka","America/St_Barthelemy","America/St_Johns","America/St_Kitts","America/St_Lucia","America/St_Thomas","America/St_Vincent","America/Tegucigalpa","America/Thule","America/Thunder_Bay","America/Tijuana","America/Toronto","America/Tortola","America/Vancouver","America/Whitehorse","America/Winnipeg","America/Yakutat","America/Yellowknife","Antarctica/Casey","Antarctica/Davis","Antarctica/DumontDUrville","Antarctica/Macquarie","Antarctica/Mawson","Antarctica/McMurdo","Antarctica/Rothera","Antarctica/Syowa","Antarctica/Troll","Antarctica/Vostok","Arctic/Longyearbyen","Asia/Aden","Asia/Almaty","Asia/Amman","Asia/Anadyr","Asia/Aqtau","Asia/Aqtobe","Asia/Ashgabat","Asia/Atyrau","Asia/Baghdad","Asia/Bahrain","Asia/Baku","Asia/Bangkok","Asia/Barnaul","Asia/Beirut","Asia/Bishkek","Asia/Brunei","Asia/Chita","Asia/Choibalsan","Asia/Colombo","Asia/Damascus","Asia/Dhaka","Asia/Dili","Asia/Dubai","Asia/Dushanbe","Asia/Famagusta","Asia/Gaza","Asia/Hebron","Asia/Ho_Chi_Minh","Asia/Hong_Kong","Asia/Hovd","Asia/Irkutsk","Asia/Jakarta","Asia/Jayapura","Asia/Jerusalem","Asia/Kabul","Asia/Kamchatka","Asia/Karachi","Asia/Kathmandu","Asia/Khandyga","Asia/Kolkata","Asia/Krasnoyarsk","Asia/Kuala_Lumpur","Asia/Kuching","Asia/Kuwait","Asia/Macau","Asia/Magadan","Asia/Makassar","Asia/Manila","Asia/Muscat","Asia/Nicosia","Asia/Novokuznetsk","Asia/Novosibirsk","Asia/Omsk","Asia/Oral","Asia/Phnom_Penh","Asia/Pontianak","Asia/Pyongyang","Asia/Qatar","Asia/Qostanay","Asia/Qyzylorda","Asia/Riyadh","Asia/Sakhalin","Asia/Samarkand","Asia/Seoul","Asia/Shanghai","Asia/Singapore","Asia/Srednekolymsk","Asia/Taipei","Asia/Tashkent","Asia/Tbilisi","Asia/Tehran","Asia/Thimphu","Asia/Tokyo","Asia/Tomsk","Asia/Ulaanbaatar","Asia/Urumqi","Asia/Ust-Nera","Asia/Vientiane","Asia/Vladivostok","Asia/Yakutsk","Asia/Yangon","Asia/Yekaterinburg","Asia/Yerevan","Atlantic/Azores","Atlantic/Bermuda","Atlantic/Canary","Atlantic/Cape_Verde","Atlantic/Faroe","Atlantic/Madeira","Atlantic/Reykjavik","Atlantic/South_Georgia","Atlantic/St_Helena","Atlantic/Stanley","Australia/Adelaide","Australia/Brisbane","Australia/Broken_Hill","Australia/Currie","Australia/Darwin","Australia/Eucla","Australia/Hobart","Australia/Lord_Howe","Australia/Melbourne","Australia/Perth","Australia/Sydney","Etc/GMT","Etc/GMT+1","Etc/GMT+10","Etc/GMT+11","Etc/GMT+12","Etc/GMT+2","Etc/GMT+3","Etc/GMT+4","Etc/GMT+5","Etc/GMT+6","Etc/GMT+7","Etc/GMT+8","Etc/GMT+9","Etc/GMT-1","Etc/GMT-10","Etc/GMT-11","Etc/GMT-12","Etc/GMT-2","Etc/GMT-3","Etc/GMT-4","Etc/GMT-5","Etc/GMT-6","Etc/GMT-7","Etc/GMT-8","Etc/GMT-9","Etc/UTC","Europe/Amsterdam","Europe/Andorra","Europe/Astrakhan","Europe/Athens","Europe/Belgrade","Europe/Berlin","Europe/Bratislava","Europe/Brussels","Europe/Bucharest","Europe/Budapest","Europe/Busingen","Europe/Chisinau","Europe/Copenhagen","Europe/Dublin","Europe/Gibraltar","Europe/Guernsey","Europe/Helsinki","Europe/Isle_of_Man","Europe/Istanbul","Europe/Jersey","Europe/Kaliningrad","Europe/Kiev","Europe/Kirov","Europe/Lisbon","Europe/Ljubljana","Europe/London","Europe/Luxembourg","Europe/Madrid","Europe/Malta","Europe/Mariehamn","Europe/Minsk","Europe/Monaco","Europe/Moscow","Europe/Oslo","Europe/Paris","Europe/Podgorica","Europe/Prague","Europe/Riga","Europe/Rome","Europe/Samara","Europe/San_Marino","Europe/Sarajevo","Europe/Saratov","Europe/Simferopol","Europe/Skopje","Europe/Sofia","Europe/Stockholm","Europe/Tallinn","Europe/Tirane","Europe/Ulyanovsk","Europe/Uzhgorod","Europe/Vaduz","Europe/Vienna","Europe/Vilnius","Europe/Volgograd","Europe/Warsaw","Europe/Zagreb","Europe/Zaporozhye","Europe/Zurich","Indian/Antananarivo","Indian/Chagos","Indian/Christmas","Indian/Cocos","Indian/Comoro","Indian/Kerguelen","Indian/Mahe","Indian/Maldives","Indian/Mauritius","Indian/Mayotte","Indian/Reunion","Pacific/Apia","Pacific/Auckland","Pacific/Bougainville","Pacific/Chatham","Pacific/Chuuk","Pacific/Easter","Pacific/Efate","Pacific/Enderbury","Pacific/Fakaofo","Pacific/Fiji","Pacific/Funafuti","Pacific/Galapagos","Pacific/Gambier","Pacific/Guadalcanal","Pacific/Guam","Pacific/Honolulu","Pacific/Kiritimati","Pacific/Kosrae","Pacific/Kwajalein","Pacific/Majuro","Pacific/Marquesas","Pacific/Midway","Pacific/Nauru","Pacific/Niue","Pacific/Norfolk","Pacific/Noumea","Pacific/Pago_Pago","Pacific/Palau","Pacific/Pitcairn","Pacific/Pohnpei","Pacific/Port_Moresby","Pacific/Rarotonga","Pacific/Saipan","Pacific/Tahiti","Pacific/Tarawa","Pacific/Tongatapu","Pacific/Wake","Pacific/Wallis"];if(W=+W,!(-90<=(Y=+Y)&&Y<=90&&-180<=W&&W<=180))throw new RangeError("invalid coordinates");if(90<=Y)return "Etc/GMT";var S=-1,V=48*(180+W)/360.00000000000006,X=24*(90-Y)/180.00000000000003,Z=0|V,M=0|X,G=96*M+2*Z;for(G=56*U.charCodeAt(G)+U.charCodeAt(G+1)-1995;G+T.length<3136;)G=56*U.charCodeAt(G=8*(S=S+G+1)+4*(M=0|(X=2*(X-M)%2))+2*(Z=0|(V=2*(V-Z)%2))+2304)+U.charCodeAt(G+1)-1995;return T[G+T.length-3136]}(module.exports=tzlookup); 
} (tz));

var tzExports = tz.exports;
var tzlookup = /*@__PURE__*/getDefaultExportFromCjs(tzExports);

const config = {
    name: 'windy-plugin-sun-position',
    version: '2.0.1',
    icon: '☼',
    title: 'Sun Position',
    description: 'Shows sun and moon position on the map and gives details about sunset and sunrise times.',
    author: 'jacobsjo (Jochen Jacobs)',
    repository: 'https://github.com/jacobsjo/windy-plugin-sun-position-v2',
    routerPath: '/sun-position/:lat?/:lon?',
    desktopUI: 'rhpane',
    desktopWidth: 340,
    mobileUI: 'small',
    private: false,
    addToContextmenu: true,
    listenToSingleclick: true,
    homepage: 'https://community.windy.com/topic/32647/sun-position-plugin-v2'
};

function time_format(d, timezone, zuluMode) {
    if (isNaN(d)) {
        return "--:--" + (zuluMode ? "Z" : "");
    }
    const d_local = new Date(new Date(d).toLocaleString("en-US", {
        timeZone: zuluMode ? "UTC" : timezone
    }));
    const hours = format_two_digits(d_local.getHours());
    const minutes = format_two_digits(d_local.getMinutes());
    return hours + ":" + minutes + (zuluMode ? "Z" : "");
}
function format_two_digits(n) {
    return n < 10 ? '0' + n : n;
}
const QUARTER_OFFSET = 0.02;
const PHASES = [
    "New Moon",
    "First Quarter",
    "Full Moon",
    "Last Quarter",
    "New Moon"
];
const INBETWEEN_PHASES = [
    "Waxing Crescent",
    "Waxing Gibbous",
    "Waning Gibbous",
    "Waning Crescent"
];
function getMoonPhaseName(phase) {
    const inPhase = phase % 0.25;
    if (inPhase < QUARTER_OFFSET) {
        return PHASES[Math.floor(phase * 4)];
    }
    if (inPhase > 0.25 - QUARTER_OFFSET) {
        return PHASES[Math.ceil(phase * 4)];
    }
    return INBETWEEN_PHASES[Math.floor(phase * 4)];
}
function getSunlightName(altitude) {
    if (altitude < -18) {
        return [
            "night",
            "Nighttime"
        ];
    } else if (altitude < -12) {
        return [
            "astro",
            "Astronomical Twilight"
        ];
    } else if (altitude < -6) {
        return [
            "nautical",
            "Nautical Twilight"
        ];
    } else if (altitude < -4) {
        return [
            "blue",
            "Blue Hour"
        ];
    } else if (altitude < 6) {
        return [
            "golden",
            "Golden Hour"
        ];
    } else {
        return [
            "day",
            "Daytime"
        ];
    }
}
function isNight(id) {
    return id === "night" || id === "astro" || id === "nautical" || id === "blue";
}
function radsToDeg(rad) {
    return rad / Math.PI * 180;
}
function setTime(time, UIident) {
    if (time) {
        if (typeof time === "object" && time instanceof Date) {
            time = time.getTime();
        }
        let timestampStore = 'timestamp';
        const overlay = store.get('overlay');
        if (overlay === "radar" || overlay === "satellite") {
            timestampStore = `${overlay}Timestamp`;
            const calendar = store.get(`${overlay}Calendar`);
            if (time > calendar.end) {
                time = calendar.end;
            } else if (time < calendar.start && !calendar.isArchive) {
                store.set(`${overlay}Range`, 'long');
                const minTime = (calendar.now ?? calendar.end) - 1000 * 60 * 60 * 12;
                if (time < minTime) {
                    time = minTime;
                }
            }
        }
        store.set(timestampStore, time, {
            UIident: `${config.name}-${UIident}`
        });
    }
}

/* src/components/AltitudeDiagram.svelte generated by Svelte v4.2.10 */

function add_css$9(target) {
	append_styles(target, "svelte-1qktf3g", "svg.svelte-1qktf3g.svelte-1qktf3g{width:100%;max-height:100%;min-height:100px}svg.svelte-1qktf3g path.svelte-1qktf3g{fill:none;stroke:#b1b1b1;stroke-width:2px}svg.svelte-1qktf3g #sun_path.svelte-1qktf3g{stroke-dasharray:10 2 1 2}svg.svelte-1qktf3g #moon_path.svelte-1qktf3g{stroke-dasharray:0 1 2 2 3 2 3 1}svg.svelte-1qktf3g #sun.svelte-1qktf3g{fill:yellow}svg.svelte-1qktf3g #moon.svelte-1qktf3g{fill:gray}");
}

function create_fragment$9(ctx) {
	let svg;
	let path0;
	let path0_d_value;
	let path1;
	let path1_d_value;
	let path2;
	let circle0;
	let circle1;

	return {
		c() {
			svg = svg_element("svg");
			path0 = svg_element("path");
			path1 = svg_element("path");
			path2 = svg_element("path");
			circle0 = svg_element("circle");
			circle1 = svg_element("circle");
			attr(path0, "id", "sun_path");
			attr(path0, "d", path0_d_value = LINE(/*sunData*/ ctx[1]));
			attr(path0, "class", "svelte-1qktf3g");
			attr(path1, "id", "moon_path");
			attr(path1, "d", path1_d_value = LINE(/*moonData*/ ctx[0]));
			attr(path1, "class", "svelte-1qktf3g");
			attr(path2, "id", "horizon");
			attr(path2, "d", "M 0 " + HEIGHT / 2 + " H " + WIDTH);
			attr(path2, "class", "svelte-1qktf3g");
			attr(circle0, "id", "moon");
			attr(circle0, "cx", /*markerXPos*/ ctx[4]);
			attr(circle0, "cy", /*moonYPos*/ ctx[2]);
			attr(circle0, "r", "6");
			attr(circle0, "class", "svelte-1qktf3g");
			attr(circle1, "id", "sun");
			attr(circle1, "cx", /*markerXPos*/ ctx[4]);
			attr(circle1, "cy", /*sunYPos*/ ctx[3]);
			attr(circle1, "r", "6");
			attr(circle1, "class", "svelte-1qktf3g");
			attr(svg, "viewBox", "0 0 " + WIDTH + " " + HEIGHT);
			attr(svg, "class", "sun-path svelte-1qktf3g");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, path0);
			append(svg, path1);
			append(svg, path2);
			append(svg, circle0);
			append(svg, circle1);
		},
		p(ctx, [dirty]) {
			if (dirty & /*sunData*/ 2 && path0_d_value !== (path0_d_value = LINE(/*sunData*/ ctx[1]))) {
				attr(path0, "d", path0_d_value);
			}

			if (dirty & /*moonData*/ 1 && path1_d_value !== (path1_d_value = LINE(/*moonData*/ ctx[0]))) {
				attr(path1, "d", path1_d_value);
			}

			if (dirty & /*markerXPos*/ 16) {
				attr(circle0, "cx", /*markerXPos*/ ctx[4]);
			}

			if (dirty & /*moonYPos*/ 4) {
				attr(circle0, "cy", /*moonYPos*/ ctx[2]);
			}

			if (dirty & /*markerXPos*/ 16) {
				attr(circle1, "cx", /*markerXPos*/ ctx[4]);
			}

			if (dirty & /*sunYPos*/ 8) {
				attr(circle1, "cy", /*sunYPos*/ ctx[3]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(svg);
			}
		}
	};
}

const WIDTH = 400;
const HEIGHT = 150;
const STEPS = 100;

function LINE(data) {
	return 'M' + data.map(d => d[0] * WIDTH + "," + (d[1] / Math.PI + 0.5) * HEIGHT).join('L');
}

function instance$8($$self, $$props, $$invalidate) {
	let markerXPos;
	let sunYPos;
	let moonYPos;
	let sunData;
	let moonData;
	const SECONDS_IN_DAY = 24 * 60 * 60 * 1000;
	const STEP_SIZE = 24.0 * 60 * 60 * 1000 / STEPS;
	let { nadir } = $$props;
	let { time } = $$props;
	let { pos } = $$props;
	let { sunAltitude } = $$props;
	let { moonAltitude } = $$props;

	$$self.$$set = $$props => {
		if ('nadir' in $$props) $$invalidate(5, nadir = $$props.nadir);
		if ('time' in $$props) $$invalidate(6, time = $$props.time);
		if ('pos' in $$props) $$invalidate(7, pos = $$props.pos);
		if ('sunAltitude' in $$props) $$invalidate(8, sunAltitude = $$props.sunAltitude);
		if ('moonAltitude' in $$props) $$invalidate(9, moonAltitude = $$props.moonAltitude);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*time, nadir*/ 96) {
			$$invalidate(4, markerXPos = (time - nadir) / SECONDS_IN_DAY * WIDTH);
		}

		if ($$self.$$.dirty & /*sunAltitude*/ 256) {
			$$invalidate(3, sunYPos = -(sunAltitude / Math.PI - 0.5) * HEIGHT);
		}

		if ($$self.$$.dirty & /*moonAltitude*/ 512) {
			$$invalidate(2, moonYPos = -(moonAltitude / Math.PI - 0.5) * HEIGHT);
		}

		if ($$self.$$.dirty & /*nadir, pos*/ 160) {
			$$invalidate(1, sunData = Array(STEPS).fill(0).map((_, i) => [
				1.0 * i / STEPS,
				-SunCalc.getPosition(new Date(nadir + STEP_SIZE * i), pos.lat, pos.lon).altitude
			]));
		}

		if ($$self.$$.dirty & /*nadir, pos*/ 160) {
			$$invalidate(0, moonData = Array(STEPS).fill(0).map((_, i) => [
				1.0 * i / STEPS,
				-SunCalc.getMoonPosition(new Date(nadir + STEP_SIZE * i), pos.lat, pos.lon).altitude
			]));
		}
	};

	return [
		moonData,
		sunData,
		moonYPos,
		sunYPos,
		markerXPos,
		nadir,
		time,
		pos,
		sunAltitude,
		moonAltitude
	];
}

class AltitudeDiagram extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$8,
			create_fragment$9,
			safe_not_equal,
			{
				nadir: 5,
				time: 6,
				pos: 7,
				sunAltitude: 8,
				moonAltitude: 9
			},
			add_css$9
		);
	}
}

/* src/components/CurrentPosInfobox.svelte generated by Svelte v4.2.10 */

function add_css$8(target) {
	append_styles(target, "svelte-1umwx8f", ".box.svelte-1umwx8f{border-radius:10pt;background-color:#535353;border:0.1rem solid #b3b3b3;width:0;flex-grow:1;max-width:10rem;display:flex;padding:0.2rem;padding-top:0.4rem;gap:0.15rem;flex-direction:column;align-items:center}.title.svelte-1umwx8f{display:inline-block}.title.svelte-1umwx8f::before{content:' ';display:inline-block;width:15pt;height:15pt;margin-bottom:-4pt;border-radius:7pt;margin-right:10pt;background-color:yellow}.title.moon.svelte-1umwx8f::before{background-color:gray}.line.svelte-1umwx8f{width:100%;display:flex;gap:0.4rem;align-items:center}.value.svelte-1umwx8f{display:inline-block;text-align:left;width:2.5rem;max-width:2.5rem;min-width:2.5rem;flex-grow:0}.linked.svelte-1umwx8f{text-decoration:underline;cursor:pointer}.linked.svelte-1umwx8f:hover{color:#fdfd8d}.label.svelte-1umwx8f{display:inline-block;width:8rem;text-align:right}.small-label.svelte-1umwx8f{display:inline-block;width:2rem}.value.svelte-1umwx8f,.large-value.svelte-1umwx8f{color:#ffffc9;white-space:nowrap}.sunlight.svelte-1umwx8f{color:var(--color)}");
}

// (29:4) {#if isMoon && moonIlumination !== undefined}
function create_if_block_1$4(ctx) {
	let div;
	let span0;
	let t1;
	let span1;
	let t2_value = (/*moonIlumination*/ ctx[7].fraction * 100).toFixed(1) + "";
	let t2;
	let t3;
	let t4;
	let span2;
	let t5;

	return {
		c() {
			div = element("div");
			span0 = element("span");
			span0.textContent = "Illumination";
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = text("%");
			t4 = space();
			span2 = element("span");
			t5 = text(/*moonPhase*/ ctx[9]);
			attr(span0, "class", "label svelte-1umwx8f");
			attr(span1, "class", "value svelte-1umwx8f");
			attr(div, "class", "line svelte-1umwx8f");
			attr(span2, "class", "large-value svelte-1umwx8f");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(div, t1);
			append(div, span1);
			append(span1, t2);
			append(span1, t3);
			insert(target, t4, anchor);
			insert(target, span2, anchor);
			append(span2, t5);
		},
		p(ctx, dirty) {
			if (dirty & /*moonIlumination*/ 128 && t2_value !== (t2_value = (/*moonIlumination*/ ctx[7].fraction * 100).toFixed(1) + "")) set_data(t2, t2_value);
			if (dirty & /*moonPhase*/ 512) set_data(t5, /*moonPhase*/ ctx[9]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t4);
				detach(span2);
			}
		}
	};
}

// (36:4) {#if !isMoon}
function create_if_block$4(ctx) {
	let span;

	let t_value = (/*sunlight*/ ctx[8][0] == "astro"
	? "Astron. Twilight"
	: /*sunlight*/ ctx[8][1]) + "";

	let t;
	let span_data_sunphase_value;

	return {
		c() {
			span = element("span");
			t = text(t_value);
			attr(span, "class", "large-value sunlight svelte-1umwx8f");
			attr(span, "data-sunphase", span_data_sunphase_value = /*sunlight*/ ctx[8][0]);
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty & /*sunlight*/ 256 && t_value !== (t_value = (/*sunlight*/ ctx[8][0] == "astro"
			? "Astron. Twilight"
			: /*sunlight*/ ctx[8][1]) + "")) set_data(t, t_value);

			if (dirty & /*sunlight*/ 256 && span_data_sunphase_value !== (span_data_sunphase_value = /*sunlight*/ ctx[8][0])) {
				attr(span, "data-sunphase", span_data_sunphase_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

function create_fragment$8(ctx) {
	let div2;
	let span0;
	let t0;
	let t1;
	let div0;
	let span1;
	let t2;
	let span1_title_value;
	let t3;
	let span2;
	let t4_value = time_format(/*rise*/ ctx[5]?.getTime() ?? NaN, /*timezone*/ ctx[1], /*zuluMode*/ ctx[2]) + "";
	let t4;
	let t5;
	let span3;
	let t6;
	let span3_title_value;
	let t7;
	let span4;
	let t8_value = time_format(/*set*/ ctx[6]?.getTime() ?? NaN, /*timezone*/ ctx[1], /*zuluMode*/ ctx[2]) + "";
	let t8;
	let t9;
	let div1;
	let span5;
	let t11;
	let span6;
	let t12_value = (radsToDeg(/*pos*/ ctx[4].azimuth) + 180).toFixed(1) + "";
	let t12;
	let t13;
	let t14;
	let span7;
	let t16;
	let span8;
	let t17_value = radsToDeg(/*pos*/ ctx[4].altitude).toFixed(1) + "";
	let t17;
	let t18;
	let t19;
	let t20;
	let mounted;
	let dispose;
	let if_block0 = /*isMoon*/ ctx[0] && /*moonIlumination*/ ctx[7] !== undefined && create_if_block_1$4(ctx);
	let if_block1 = !/*isMoon*/ ctx[0] && create_if_block$4(ctx);

	return {
		c() {
			div2 = element("div");
			span0 = element("span");
			t0 = text(/*title*/ ctx[3]);
			t1 = space();
			div0 = element("div");
			span1 = element("span");
			t2 = text("↗");
			t3 = space();
			span2 = element("span");
			t4 = text(t4_value);
			t5 = space();
			span3 = element("span");
			t6 = text("↘");
			t7 = space();
			span4 = element("span");
			t8 = text(t8_value);
			t9 = space();
			div1 = element("div");
			span5 = element("span");
			span5.textContent = "🧭";
			t11 = space();
			span6 = element("span");
			t12 = text(t12_value);
			t13 = text("°");
			t14 = space();
			span7 = element("span");
			span7.textContent = "∡";
			t16 = space();
			span8 = element("span");
			t17 = text(t17_value);
			t18 = text("°");
			t19 = space();
			if (if_block0) if_block0.c();
			t20 = space();
			if (if_block1) if_block1.c();
			attr(span0, "class", "title svelte-1umwx8f");
			toggle_class(span0, "moon", /*isMoon*/ ctx[0]);
			attr(span1, "class", "small-label svelte-1umwx8f");
			attr(span1, "title", span1_title_value = "" + (/*title*/ ctx[3] + "rise"));
			attr(span2, "class", "value linked svelte-1umwx8f");
			attr(span3, "class", "small-label svelte-1umwx8f");
			attr(span3, "title", span3_title_value = "" + (/*title*/ ctx[3] + "set"));
			attr(span4, "class", "value linked svelte-1umwx8f");
			attr(div0, "class", "line svelte-1umwx8f");
			attr(span5, "class", "small-label svelte-1umwx8f");
			attr(span5, "title", "Azimith");
			attr(span6, "class", "value svelte-1umwx8f");
			attr(span7, "class", "small-label svelte-1umwx8f");
			attr(span7, "title", "Altitude");
			attr(span8, "class", "value svelte-1umwx8f");
			attr(div1, "class", "line svelte-1umwx8f");
			attr(div2, "class", "box svelte-1umwx8f");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, span0);
			append(span0, t0);
			append(div2, t1);
			append(div2, div0);
			append(div0, span1);
			append(span1, t2);
			append(div0, t3);
			append(div0, span2);
			append(span2, t4);
			append(div0, t5);
			append(div0, span3);
			append(span3, t6);
			append(div0, t7);
			append(div0, span4);
			append(span4, t8);
			append(div2, t9);
			append(div2, div1);
			append(div1, span5);
			append(div1, t11);
			append(div1, span6);
			append(span6, t12);
			append(span6, t13);
			append(div1, t14);
			append(div1, span7);
			append(div1, t16);
			append(div1, span8);
			append(span8, t17);
			append(span8, t18);
			append(div2, t19);
			if (if_block0) if_block0.m(div2, null);
			append(div2, t20);
			if (if_block1) if_block1.m(div2, null);

			if (!mounted) {
				dispose = [
					listen(span2, "click", /*click_handler*/ ctx[10]),
					listen(span4, "click", /*click_handler_1*/ ctx[11])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*title*/ 8) set_data(t0, /*title*/ ctx[3]);

			if (dirty & /*isMoon*/ 1) {
				toggle_class(span0, "moon", /*isMoon*/ ctx[0]);
			}

			if (dirty & /*title*/ 8 && span1_title_value !== (span1_title_value = "" + (/*title*/ ctx[3] + "rise"))) {
				attr(span1, "title", span1_title_value);
			}

			if (dirty & /*rise, timezone, zuluMode*/ 38 && t4_value !== (t4_value = time_format(/*rise*/ ctx[5]?.getTime() ?? NaN, /*timezone*/ ctx[1], /*zuluMode*/ ctx[2]) + "")) set_data(t4, t4_value);

			if (dirty & /*title*/ 8 && span3_title_value !== (span3_title_value = "" + (/*title*/ ctx[3] + "set"))) {
				attr(span3, "title", span3_title_value);
			}

			if (dirty & /*set, timezone, zuluMode*/ 70 && t8_value !== (t8_value = time_format(/*set*/ ctx[6]?.getTime() ?? NaN, /*timezone*/ ctx[1], /*zuluMode*/ ctx[2]) + "")) set_data(t8, t8_value);
			if (dirty & /*pos*/ 16 && t12_value !== (t12_value = (radsToDeg(/*pos*/ ctx[4].azimuth) + 180).toFixed(1) + "")) set_data(t12, t12_value);
			if (dirty & /*pos*/ 16 && t17_value !== (t17_value = radsToDeg(/*pos*/ ctx[4].altitude).toFixed(1) + "")) set_data(t17, t17_value);

			if (/*isMoon*/ ctx[0] && /*moonIlumination*/ ctx[7] !== undefined) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_1$4(ctx);
					if_block0.c();
					if_block0.m(div2, t20);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (!/*isMoon*/ ctx[0]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block$4(ctx);
					if_block1.c();
					if_block1.m(div2, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$7($$self, $$props, $$invalidate) {
	let moonPhase;
	let sunlight;
	let { isMoon = false } = $$props;
	let { timezone } = $$props;
	let { zuluMode } = $$props;
	let { title } = $$props;
	let { pos } = $$props;
	let { rise } = $$props;
	let { set } = $$props;
	let { moonIlumination = undefined } = $$props;
	const click_handler = () => setTime(rise, `current`);
	const click_handler_1 = () => setTime(set, `current`);

	$$self.$$set = $$props => {
		if ('isMoon' in $$props) $$invalidate(0, isMoon = $$props.isMoon);
		if ('timezone' in $$props) $$invalidate(1, timezone = $$props.timezone);
		if ('zuluMode' in $$props) $$invalidate(2, zuluMode = $$props.zuluMode);
		if ('title' in $$props) $$invalidate(3, title = $$props.title);
		if ('pos' in $$props) $$invalidate(4, pos = $$props.pos);
		if ('rise' in $$props) $$invalidate(5, rise = $$props.rise);
		if ('set' in $$props) $$invalidate(6, set = $$props.set);
		if ('moonIlumination' in $$props) $$invalidate(7, moonIlumination = $$props.moonIlumination);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*moonIlumination*/ 128) {
			$$invalidate(9, moonPhase = getMoonPhaseName(moonIlumination?.phase ?? 0));
		}

		if ($$self.$$.dirty & /*pos*/ 16) {
			$$invalidate(8, sunlight = getSunlightName(radsToDeg(pos.altitude)));
		}
	};

	return [
		isMoon,
		timezone,
		zuluMode,
		title,
		pos,
		rise,
		set,
		moonIlumination,
		sunlight,
		moonPhase,
		click_handler,
		click_handler_1
	];
}

class CurrentPosInfobox extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$7,
			create_fragment$8,
			safe_not_equal,
			{
				isMoon: 0,
				timezone: 1,
				zuluMode: 2,
				title: 3,
				pos: 4,
				rise: 5,
				set: 6,
				moonIlumination: 7
			},
			add_css$8
		);
	}
}

/* src/components/SunDial.svelte generated by Svelte v4.2.10 */

function add_css$7(target) {
	append_styles(target, "svelte-1824yd", "svg.svelte-1824yd.svelte-1824yd{z-index:1000000;position:absolute;left:calc(-150px + 15px);top:calc(-150px + 15px);width:300px;height:300px;pointer-events:none !important;filter:drop-shadow(0px 0px 1px #b1b1b1)}svg.svelte-1824yd .svelte-1824yd{pointer-events:none !important}svg.svelte-1824yd .sunLine.svelte-1824yd{stroke:#353535;stroke-width:3}svg.svelte-1824yd .moonLine.svelte-1824yd{stroke:#353535;stroke-width:3}svg.svelte-1824yd .sunCircle.svelte-1824yd{fill:yellow}svg.svelte-1824yd .moonCircle.svelte-1824yd{fill:gray}svg.svelte-1824yd .center.svelte-1824yd{fill:#353535}svg.svelte-1824yd .sunRiseSet.svelte-1824yd,svg.svelte-1824yd .moonRiseSet.svelte-1824yd{stroke:#353535;stroke-width:2;stroke-dasharray:10 2 1 2;pointer-events:auto}svg.svelte-1824yd .moonRiseSet.svelte-1824yd{stroke-dasharray:0 1 2 2 3 2 3 1}");
}

// (20:4) {#if sunrisePos}
function create_if_block_3$1(ctx) {
	let line;
	let line_x__value;
	let line_y__value;

	return {
		c() {
			line = svg_element("line");
			attr(line, "class", "sunRiseSet svelte-1824yd");
			attr(line, "x1", /*MID*/ ctx[10]);
			attr(line, "y1", /*MID*/ ctx[10]);
			attr(line, "x2", line_x__value = /*MID*/ ctx[10] - Math.sin(/*sunrisePos*/ ctx[0].azimuth) * /*MID*/ ctx[10]);
			attr(line, "y2", line_y__value = /*MID*/ ctx[10] + Math.cos(/*sunrisePos*/ ctx[0].azimuth) * /*MID*/ ctx[10]);
		},
		m(target, anchor) {
			insert(target, line, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*sunrisePos*/ 1 && line_x__value !== (line_x__value = /*MID*/ ctx[10] - Math.sin(/*sunrisePos*/ ctx[0].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "x2", line_x__value);
			}

			if (dirty & /*sunrisePos*/ 1 && line_y__value !== (line_y__value = /*MID*/ ctx[10] + Math.cos(/*sunrisePos*/ ctx[0].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "y2", line_y__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(line);
			}
		}
	};
}

// (21:4) {#if sunsetPos}
function create_if_block_2$2(ctx) {
	let line;
	let line_x__value;
	let line_y__value;

	return {
		c() {
			line = svg_element("line");
			attr(line, "class", "sunRiseSet svelte-1824yd");
			attr(line, "x1", /*MID*/ ctx[10]);
			attr(line, "y1", /*MID*/ ctx[10]);
			attr(line, "x2", line_x__value = /*MID*/ ctx[10] - Math.sin(/*sunsetPos*/ ctx[1].azimuth) * /*MID*/ ctx[10]);
			attr(line, "y2", line_y__value = /*MID*/ ctx[10] + Math.cos(/*sunsetPos*/ ctx[1].azimuth) * /*MID*/ ctx[10]);
		},
		m(target, anchor) {
			insert(target, line, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*sunsetPos*/ 2 && line_x__value !== (line_x__value = /*MID*/ ctx[10] - Math.sin(/*sunsetPos*/ ctx[1].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "x2", line_x__value);
			}

			if (dirty & /*sunsetPos*/ 2 && line_y__value !== (line_y__value = /*MID*/ ctx[10] + Math.cos(/*sunsetPos*/ ctx[1].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "y2", line_y__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(line);
			}
		}
	};
}

// (22:4) {#if moonrisePos}
function create_if_block_1$3(ctx) {
	let line;
	let line_x__value;
	let line_y__value;

	return {
		c() {
			line = svg_element("line");
			attr(line, "class", "moonRiseSet svelte-1824yd");
			attr(line, "x1", /*MID*/ ctx[10]);
			attr(line, "y1", /*MID*/ ctx[10]);
			attr(line, "x2", line_x__value = /*MID*/ ctx[10] - Math.sin(/*moonrisePos*/ ctx[2].azimuth) * /*MID*/ ctx[10]);
			attr(line, "y2", line_y__value = /*MID*/ ctx[10] + Math.cos(/*moonrisePos*/ ctx[2].azimuth) * /*MID*/ ctx[10]);
		},
		m(target, anchor) {
			insert(target, line, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*moonrisePos*/ 4 && line_x__value !== (line_x__value = /*MID*/ ctx[10] - Math.sin(/*moonrisePos*/ ctx[2].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "x2", line_x__value);
			}

			if (dirty & /*moonrisePos*/ 4 && line_y__value !== (line_y__value = /*MID*/ ctx[10] + Math.cos(/*moonrisePos*/ ctx[2].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "y2", line_y__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(line);
			}
		}
	};
}

// (23:4) {#if moonsetPos}
function create_if_block$3(ctx) {
	let line;
	let line_x__value;
	let line_y__value;

	return {
		c() {
			line = svg_element("line");
			attr(line, "class", "moonRiseSet svelte-1824yd");
			attr(line, "x1", /*MID*/ ctx[10]);
			attr(line, "y1", /*MID*/ ctx[10]);
			attr(line, "x2", line_x__value = /*MID*/ ctx[10] - Math.sin(/*moonsetPos*/ ctx[3].azimuth) * /*MID*/ ctx[10]);
			attr(line, "y2", line_y__value = /*MID*/ ctx[10] + Math.cos(/*moonsetPos*/ ctx[3].azimuth) * /*MID*/ ctx[10]);
		},
		m(target, anchor) {
			insert(target, line, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*moonsetPos*/ 8 && line_x__value !== (line_x__value = /*MID*/ ctx[10] - Math.sin(/*moonsetPos*/ ctx[3].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "x2", line_x__value);
			}

			if (dirty & /*moonsetPos*/ 8 && line_y__value !== (line_y__value = /*MID*/ ctx[10] + Math.cos(/*moonsetPos*/ ctx[3].azimuth) * /*MID*/ ctx[10])) {
				attr(line, "y2", line_y__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(line);
			}
		}
	};
}

function create_fragment$7(ctx) {
	let svg;
	let if_block0_anchor;
	let if_block1_anchor;
	let if_block2_anchor;
	let line0;
	let line1;
	let circle0;
	let circle1;
	let circle2;
	let if_block0 = /*sunrisePos*/ ctx[0] && create_if_block_3$1(ctx);
	let if_block1 = /*sunsetPos*/ ctx[1] && create_if_block_2$2(ctx);
	let if_block2 = /*moonrisePos*/ ctx[2] && create_if_block_1$3(ctx);
	let if_block3 = /*moonsetPos*/ ctx[3] && create_if_block$3(ctx);

	return {
		c() {
			svg = svg_element("svg");
			if (if_block0) if_block0.c();
			if_block0_anchor = empty();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			if (if_block3) if_block3.c();
			line0 = svg_element("line");
			line1 = svg_element("line");
			circle0 = svg_element("circle");
			circle1 = svg_element("circle");
			circle2 = svg_element("circle");
			attr(line0, "class", "sunLine svelte-1824yd");
			attr(line0, "x1", /*MID*/ ctx[10]);
			attr(line0, "y1", /*MID*/ ctx[10]);
			attr(line0, "x2", /*sunX*/ ctx[7]);
			attr(line0, "y2", /*sunY*/ ctx[6]);
			attr(line0, "stroke-opacity", /*sunOppacity*/ ctx[9]);
			attr(line1, "class", "moonLine svelte-1824yd");
			attr(line1, "x1", /*MID*/ ctx[10]);
			attr(line1, "y1", /*MID*/ ctx[10]);
			attr(line1, "x2", /*moonX*/ ctx[5]);
			attr(line1, "y2", /*moonY*/ ctx[4]);
			attr(line1, "stroke-opacity", /*moonOppacity*/ ctx[8]);
			attr(circle0, "class", "sunCircle svelte-1824yd");
			attr(circle0, "r", "4");
			attr(circle0, "cx", /*sunX*/ ctx[7]);
			attr(circle0, "cy", /*sunY*/ ctx[6]);
			attr(circle0, "fill-opacity", /*sunOppacity*/ ctx[9]);
			attr(circle1, "class", "moonCircle svelte-1824yd");
			attr(circle1, "r", "4");
			attr(circle1, "cx", /*moonX*/ ctx[5]);
			attr(circle1, "cy", /*moonY*/ ctx[4]);
			attr(circle1, "fill-opacity", /*moonOppacity*/ ctx[8]);
			attr(circle2, "class", "center svelte-1824yd");
			attr(circle2, "r", "6");
			attr(circle2, "cx", /*MID*/ ctx[10]);
			attr(circle2, "cy", /*MID*/ ctx[10]);
			attr(svg, "width", SIZE);
			attr(svg, "height", SIZE);
			attr(svg, "class", "svelte-1824yd");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			if (if_block0) if_block0.m(svg, null);
			append(svg, if_block0_anchor);
			if (if_block1) if_block1.m(svg, null);
			append(svg, if_block1_anchor);
			if (if_block2) if_block2.m(svg, null);
			append(svg, if_block2_anchor);
			if (if_block3) if_block3.m(svg, null);
			append(svg, line0);
			append(svg, line1);
			append(svg, circle0);
			append(svg, circle1);
			append(svg, circle2);
		},
		p(ctx, [dirty]) {
			if (/*sunrisePos*/ ctx[0]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_3$1(ctx);
					if_block0.c();
					if_block0.m(svg, if_block0_anchor);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*sunsetPos*/ ctx[1]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_2$2(ctx);
					if_block1.c();
					if_block1.m(svg, if_block1_anchor);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*moonrisePos*/ ctx[2]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_1$3(ctx);
					if_block2.c();
					if_block2.m(svg, if_block2_anchor);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*moonsetPos*/ ctx[3]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block$3(ctx);
					if_block3.c();
					if_block3.m(svg, line0);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty & /*sunX*/ 128) {
				attr(line0, "x2", /*sunX*/ ctx[7]);
			}

			if (dirty & /*sunY*/ 64) {
				attr(line0, "y2", /*sunY*/ ctx[6]);
			}

			if (dirty & /*sunOppacity*/ 512) {
				attr(line0, "stroke-opacity", /*sunOppacity*/ ctx[9]);
			}

			if (dirty & /*moonX*/ 32) {
				attr(line1, "x2", /*moonX*/ ctx[5]);
			}

			if (dirty & /*moonY*/ 16) {
				attr(line1, "y2", /*moonY*/ ctx[4]);
			}

			if (dirty & /*moonOppacity*/ 256) {
				attr(line1, "stroke-opacity", /*moonOppacity*/ ctx[8]);
			}

			if (dirty & /*sunX*/ 128) {
				attr(circle0, "cx", /*sunX*/ ctx[7]);
			}

			if (dirty & /*sunY*/ 64) {
				attr(circle0, "cy", /*sunY*/ ctx[6]);
			}

			if (dirty & /*sunOppacity*/ 512) {
				attr(circle0, "fill-opacity", /*sunOppacity*/ ctx[9]);
			}

			if (dirty & /*moonX*/ 32) {
				attr(circle1, "cx", /*moonX*/ ctx[5]);
			}

			if (dirty & /*moonY*/ 16) {
				attr(circle1, "cy", /*moonY*/ ctx[4]);
			}

			if (dirty & /*moonOppacity*/ 256) {
				attr(circle1, "fill-opacity", /*moonOppacity*/ ctx[8]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(svg);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
		}
	};
}

const SIZE = 300;

function instance$6($$self, $$props, $$invalidate) {
	let sunLineLenght;
	let sunOppacity;
	let moonLineLenght;
	let moonOppacity;
	let sunX;
	let sunY;
	let moonX;
	let moonY;
	const MID = SIZE / 2;
	let { sunrisePos } = $$props;
	let { sunsetPos } = $$props;
	let { moonrisePos } = $$props;
	let { moonsetPos } = $$props;
	let { sunPos } = $$props;
	let { moonPos } = $$props;

	$$self.$$set = $$props => {
		if ('sunrisePos' in $$props) $$invalidate(0, sunrisePos = $$props.sunrisePos);
		if ('sunsetPos' in $$props) $$invalidate(1, sunsetPos = $$props.sunsetPos);
		if ('moonrisePos' in $$props) $$invalidate(2, moonrisePos = $$props.moonrisePos);
		if ('moonsetPos' in $$props) $$invalidate(3, moonsetPos = $$props.moonsetPos);
		if ('sunPos' in $$props) $$invalidate(11, sunPos = $$props.sunPos);
		if ('moonPos' in $$props) $$invalidate(12, moonPos = $$props.moonPos);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*sunPos*/ 2048) {
			$$invalidate(14, sunLineLenght = sunPos.altitude > 0
			? Math.cos(sunPos.altitude) * MID
			: MID);
		}

		if ($$self.$$.dirty & /*sunPos*/ 2048) {
			$$invalidate(9, sunOppacity = sunPos.altitude > 0
			? 1
			: sunPos.altitude > -0.1 ? 1 + 10 * sunPos.altitude : 0);
		}

		if ($$self.$$.dirty & /*moonPos*/ 4096) {
			$$invalidate(13, moonLineLenght = moonPos.altitude > 0
			? Math.cos(moonPos.altitude) * MID
			: MID);
		}

		if ($$self.$$.dirty & /*moonPos*/ 4096) {
			$$invalidate(8, moonOppacity = moonPos.altitude > 0
			? 1
			: moonPos.altitude > -0.1 ? 1 + 10 * moonPos.altitude : 0);
		}

		if ($$self.$$.dirty & /*sunPos, sunLineLenght*/ 18432) {
			$$invalidate(7, sunX = MID - Math.sin(sunPos.azimuth) * sunLineLenght);
		}

		if ($$self.$$.dirty & /*sunPos, sunLineLenght*/ 18432) {
			$$invalidate(6, sunY = MID + Math.cos(sunPos.azimuth) * sunLineLenght);
		}

		if ($$self.$$.dirty & /*moonPos, moonLineLenght*/ 12288) {
			$$invalidate(5, moonX = MID - Math.sin(moonPos.azimuth) * moonLineLenght);
		}

		if ($$self.$$.dirty & /*moonPos, moonLineLenght*/ 12288) {
			$$invalidate(4, moonY = MID + Math.cos(moonPos.azimuth) * moonLineLenght);
		}
	};

	return [
		sunrisePos,
		sunsetPos,
		moonrisePos,
		moonsetPos,
		moonY,
		moonX,
		sunY,
		sunX,
		moonOppacity,
		sunOppacity,
		MID,
		sunPos,
		moonPos,
		moonLineLenght,
		sunLineLenght
	];
}

class SunDial extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$6,
			create_fragment$7,
			safe_not_equal,
			{
				sunrisePos: 0,
				sunsetPos: 1,
				moonrisePos: 2,
				moonsetPos: 3,
				sunPos: 11,
				moonPos: 12
			},
			add_css$7
		);
	}
}

/* src/components/Tabber.svelte generated by Svelte v4.2.10 */

function add_css$6(target) {
	append_styles(target, "svelte-s4zr5y", ".tabber.svelte-s4zr5y{display:flex;gap:2px;border:2px solid black;border-top:0;background-color:black;border-radius:0 0 1rem 1rem;overflow:hidden;z-index:100}.tabber-button.svelte-s4zr5y{width:5rem;height:1.1rem;text-align:center;color:#000000;background-color:gray;cursor:pointer;transition:background-color 0.2s}.tabber-button.svelte-s4zr5y:hover{background-color:#a8a8a8}.tabber-button.active.svelte-s4zr5y{background-color:#c0c0c0}");
}

function create_fragment$6(ctx) {
	let div4;
	let div0;
	let t1;
	let div1;
	let t3;
	let div2;
	let t5;
	let div3;
	let mounted;
	let dispose;

	return {
		c() {
			div4 = element("div");
			div0 = element("div");
			div0.textContent = "Current";
			t1 = space();
			div1 = element("div");
			div1.textContent = "Diagram";
			t3 = space();
			div2 = element("div");
			div2.textContent = "Timeline";
			t5 = space();
			div3 = element("div");
			div3.textContent = "About";
			attr(div0, "class", "tabber-button svelte-s4zr5y");
			toggle_class(div0, "active", /*active_tab*/ ctx[0] === "current");
			attr(div1, "class", "tabber-button svelte-s4zr5y");
			toggle_class(div1, "active", /*active_tab*/ ctx[0] === "diagram");
			attr(div2, "class", "tabber-button svelte-s4zr5y");
			toggle_class(div2, "active", /*active_tab*/ ctx[0] === "timeline");
			attr(div3, "class", "tabber-button svelte-s4zr5y");
			toggle_class(div3, "active", /*active_tab*/ ctx[0] === "about");
			attr(div4, "class", "tabber svelte-s4zr5y");
		},
		m(target, anchor) {
			insert(target, div4, anchor);
			append(div4, div0);
			append(div4, t1);
			append(div4, div1);
			append(div4, t3);
			append(div4, div2);
			append(div4, t5);
			append(div4, div3);

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*click_handler*/ ctx[2]),
					listen(div1, "click", /*click_handler_1*/ ctx[3]),
					listen(div2, "click", /*click_handler_2*/ ctx[4]),
					listen(div3, "click", /*click_handler_3*/ ctx[5])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*active_tab*/ 1) {
				toggle_class(div0, "active", /*active_tab*/ ctx[0] === "current");
			}

			if (dirty & /*active_tab*/ 1) {
				toggle_class(div1, "active", /*active_tab*/ ctx[0] === "diagram");
			}

			if (dirty & /*active_tab*/ 1) {
				toggle_class(div2, "active", /*active_tab*/ ctx[0] === "timeline");
			}

			if (dirty & /*active_tab*/ 1) {
				toggle_class(div3, "active", /*active_tab*/ ctx[0] === "about");
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div4);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$5($$self, $$props, $$invalidate) {
	let { active_tab = "current" } = $$props;
	const dispatch = createEventDispatcher();
	const click_handler = () => dispatch("setTab", "current");
	const click_handler_1 = () => dispatch("setTab", "diagram");
	const click_handler_2 = () => dispatch("setTab", "timeline");
	const click_handler_3 = () => dispatch("setTab", "about");

	$$self.$$set = $$props => {
		if ('active_tab' in $$props) $$invalidate(0, active_tab = $$props.active_tab);
	};

	return [
		active_tab,
		dispatch,
		click_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3
	];
}

class Tabber extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$5, create_fragment$6, safe_not_equal, { active_tab: 0 }, add_css$6);
	}
}

/* src/components/TimelineEntry.svelte generated by Svelte v4.2.10 */

function add_css$5(target) {
	append_styles(target, "svelte-c7ljx9", ".timelineEntry.svelte-c7ljx9.svelte-c7ljx9{display:flex;gap:0.2rem;height:18px;color:var(--color);align-items:center;position:relative;--markerColor:var(--color);z-index:0}.timelineEntry.snap-align.svelte-c7ljx9.svelte-c7ljx9{scroll-snap-align:center}.timelineEntry.moon.svelte-c7ljx9.svelte-c7ljx9{color:#e2e2e2;--markerColor:#e2e2e2}.icon.svelte-c7ljx9.svelte-c7ljx9{width:1rem;height:1rem}.icon.svelte-c7ljx9 img.svelte-c7ljx9{width:1rem}.time.svelte-c7ljx9.svelte-c7ljx9{width:3rem;text-align:center}.time.svelte-c7ljx9 a.svelte-c7ljx9{text-decoration:underline;text-align:right;cursor:pointer}.marker.svelte-c7ljx9.svelte-c7ljx9{height:0rem;width:0.8rem;position:relative;z-index:10}.marker.major.svelte-c7ljx9.svelte-c7ljx9::after{content:\" \";position:absolute;height:0.8rem;width:0.8rem;top:-0.4rem;border-radius:1rem;background-color:var(--markerColor)}.marker.minor.svelte-c7ljx9.svelte-c7ljx9::after{content:\" \";position:absolute;height:0.25rem;width:0.6rem;top:-0.125rem;left:0.075rem;background-color:var(--markerColor)}.marker.svelte-c7ljx9.svelte-c7ljx9::before{content:\" \";position:absolute;width:0.2rem;height:1.3rem;left:calc(0.4rem - 0.1rem);top:0rem;background-color:var(--color)}");
}

// (26:8) {#if !isNaN(time)}
function create_if_block_1$2(ctx) {
	let a;
	let t_value = time_format(/*time*/ ctx[1], /*timezone*/ ctx[6], /*zuluMode*/ ctx[7]) + "";
	let t;
	let mounted;
	let dispose;

	return {
		c() {
			a = element("a");
			t = text(t_value);
			attr(a, "class", "svelte-c7ljx9");
		},
		m(target, anchor) {
			insert(target, a, anchor);
			append(a, t);

			if (!mounted) {
				dispose = listen(a, "click", stop_propagation(/*click_handler*/ ctx[13]));
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*time, timezone, zuluMode*/ 194 && t_value !== (t_value = time_format(/*time*/ ctx[1], /*timezone*/ ctx[6], /*zuluMode*/ ctx[7]) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(a);
			}

			mounted = false;
			dispose();
		}
	};
}

// (32:8) {#if icon_string}
function create_if_block$2(ctx) {
	let img;
	let img_src_value;

	return {
		c() {
			img = element("img");
			if (!src_url_equal(img.src, img_src_value = "/img/icons6/png_25px/" + /*icon_string*/ ctx[8] + ".png")) attr(img, "src", img_src_value);
			attr(img, "class", "svelte-c7ljx9");
		},
		m(target, anchor) {
			insert(target, img, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*icon_string*/ 256 && !src_url_equal(img.src, img_src_value = "/img/icons6/png_25px/" + /*icon_string*/ ctx[8] + ".png")) {
				attr(img, "src", img_src_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(img);
			}
		}
	};
}

function create_fragment$5(ctx) {
	let div;
	let span0;
	let show_if = !isNaN(/*time*/ ctx[1]);
	let t0;
	let span1;
	let span1_class_value;
	let t1;
	let span2;
	let t2;
	let span3;
	let t3;
	let mounted;
	let dispose;
	let if_block0 = show_if && create_if_block_1$2(ctx);
	let if_block1 = /*icon_string*/ ctx[8] && create_if_block$2(ctx);

	return {
		c() {
			div = element("div");
			span0 = element("span");
			if (if_block0) if_block0.c();
			t0 = space();
			span1 = element("span");
			t1 = space();
			span2 = element("span");
			if (if_block1) if_block1.c();
			t2 = space();
			span3 = element("span");
			t3 = text(/*name*/ ctx[0]);
			attr(span0, "class", "time svelte-c7ljx9");
			attr(span1, "class", span1_class_value = "" + (null_to_empty(/*marker*/ ctx[3]) + " svelte-c7ljx9"));
			toggle_class(span1, "marker", true);
			attr(span2, "class", "icon svelte-c7ljx9");
			attr(span3, "class", "name");
			attr(div, "class", "timelineEntry svelte-c7ljx9");
			attr(div, "data-sunphase", /*data*/ ctx[2]);
			attr(div, "data-timestamp", /*time*/ ctx[1]);
			attr(div, "data-current", /*isCurrent*/ ctx[5]);
			toggle_class(div, "moon", /*moon*/ ctx[4]);
			toggle_class(div, "snap-align", !isNaN(/*time*/ ctx[1]));
			toggle_class(div, "current", /*isCurrent*/ ctx[5]);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			if (if_block0) if_block0.m(span0, null);
			append(div, t0);
			append(div, span1);
			append(div, t1);
			append(div, span2);
			if (if_block1) if_block1.m(span2, null);
			append(div, t2);
			append(div, span3);
			append(span3, t3);

			if (!mounted) {
				dispose = listen(div, "click", /*click_handler_1*/ ctx[14]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*time*/ 2) show_if = !isNaN(/*time*/ ctx[1]);

			if (show_if) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_1$2(ctx);
					if_block0.c();
					if_block0.m(span0, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty & /*marker*/ 8 && span1_class_value !== (span1_class_value = "" + (null_to_empty(/*marker*/ ctx[3]) + " svelte-c7ljx9"))) {
				attr(span1, "class", span1_class_value);
			}

			if (dirty & /*marker*/ 8) {
				toggle_class(span1, "marker", true);
			}

			if (/*icon_string*/ ctx[8]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block$2(ctx);
					if_block1.c();
					if_block1.m(span2, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty & /*name*/ 1) set_data(t3, /*name*/ ctx[0]);

			if (dirty & /*data*/ 4) {
				attr(div, "data-sunphase", /*data*/ ctx[2]);
			}

			if (dirty & /*time*/ 2) {
				attr(div, "data-timestamp", /*time*/ ctx[1]);
			}

			if (dirty & /*isCurrent*/ 32) {
				attr(div, "data-current", /*isCurrent*/ ctx[5]);
			}

			if (dirty & /*moon*/ 16) {
				toggle_class(div, "moon", /*moon*/ ctx[4]);
			}

			if (dirty & /*isNaN, time*/ 2) {
				toggle_class(div, "snap-align", !isNaN(/*time*/ ctx[1]));
			}

			if (dirty & /*isCurrent*/ 32) {
				toggle_class(div, "current", /*isCurrent*/ ctx[5]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			dispose();
		}
	};
}

function instance$4($$self, $$props, $$invalidate) {
	let selected_icon;
	let icon_string;
	let { name } = $$props;
	let { time } = $$props;
	let { data } = $$props;
	let { marker = "none" } = $$props;
	let { moon = false } = $$props;
	let { moonPhase = 6 } = $$props;
	let { isCurrent = false } = $$props;
	let { timezone } = $$props;
	let { zuluMode } = $$props;
	let { iconByDate } = $$props;

	function updateTimestamp() {
		if (!isNaN(time)) {
			setTime(time, 'timeline');
		}
	}

	const click_handler = () => {
		updateTimestamp();
	};

	const click_handler_1 = () => {
		if (!isCurrent) updateTimestamp();
	};

	$$self.$$set = $$props => {
		if ('name' in $$props) $$invalidate(0, name = $$props.name);
		if ('time' in $$props) $$invalidate(1, time = $$props.time);
		if ('data' in $$props) $$invalidate(2, data = $$props.data);
		if ('marker' in $$props) $$invalidate(3, marker = $$props.marker);
		if ('moon' in $$props) $$invalidate(4, moon = $$props.moon);
		if ('moonPhase' in $$props) $$invalidate(10, moonPhase = $$props.moonPhase);
		if ('isCurrent' in $$props) $$invalidate(5, isCurrent = $$props.isCurrent);
		if ('timezone' in $$props) $$invalidate(6, timezone = $$props.timezone);
		if ('zuluMode' in $$props) $$invalidate(7, zuluMode = $$props.zuluMode);
		if ('iconByDate' in $$props) $$invalidate(11, iconByDate = $$props.iconByDate);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*iconByDate, time*/ 2050) {
			$$invalidate(12, selected_icon = iconByDate && !isNaN(time)
			? Array.from(iconByDate).reduce((closest, current) => {
					return Math.abs(closest[0] - time) < Math.abs(current[0] - time)
					? closest
					: current;
				})
			: undefined);
		}

		if ($$self.$$.dirty & /*selected_icon, time, data*/ 4102) {
			$$invalidate(8, icon_string = selected_icon && Math.abs(selected_icon[0] - time) < 60 * 60 * 1000
			? selected_icon[1][0].toString() + (isNight(data)
				? "_night_" + ((selected_icon[1][1] + 3) % 8 + 1).toString()
				: "")
			: undefined);
		}
	};

	return [
		name,
		time,
		data,
		marker,
		moon,
		isCurrent,
		timezone,
		zuluMode,
		icon_string,
		updateTimestamp,
		moonPhase,
		iconByDate,
		selected_icon,
		click_handler,
		click_handler_1
	];
}

class TimelineEntry extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$4,
			create_fragment$5,
			safe_not_equal,
			{
				name: 0,
				time: 1,
				data: 2,
				marker: 3,
				moon: 4,
				moonPhase: 10,
				isCurrent: 5,
				timezone: 6,
				zuluMode: 7,
				iconByDate: 11
			},
			add_css$5
		);
	}
}

/* src/components/Timeline.svelte generated by Svelte v4.2.10 */

function add_css$4(target) {
	append_styles(target, "svelte-1r5ic17", ".timeline.svelte-1r5ic17{display:flex;flex-direction:column;gap:0rem;padding-bottom:1.1rem}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[12] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[15] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[12] = list[i];
	return child_ctx;
}

// (67:4) {#each Array(extend) as _}
function create_each_block_2(ctx) {
	let timelineentry;
	let current;

	timelineentry = new TimelineEntry({
			props: {
				timezone: /*timezone*/ ctx[1],
				zuluMode: /*zuluMode*/ ctx[2],
				iconByDate: /*iconByDate*/ ctx[3],
				name: "",
				time: NaN,
				data: /*sortedTimes*/ ctx[4][0].id ?? '',
				marker: "none"
			}
		});

	return {
		c() {
			create_component(timelineentry.$$.fragment);
		},
		m(target, anchor) {
			mount_component(timelineentry, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const timelineentry_changes = {};
			if (dirty & /*timezone*/ 2) timelineentry_changes.timezone = /*timezone*/ ctx[1];
			if (dirty & /*zuluMode*/ 4) timelineentry_changes.zuluMode = /*zuluMode*/ ctx[2];
			if (dirty & /*iconByDate*/ 8) timelineentry_changes.iconByDate = /*iconByDate*/ ctx[3];
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.data = /*sortedTimes*/ ctx[4][0].id ?? '';
			timelineentry.$set(timelineentry_changes);
		},
		i(local) {
			if (current) return;
			transition_in(timelineentry.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(timelineentry.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(timelineentry, detaching);
		}
	};
}

// (71:8) {#if timeframe.minor}
function create_if_block_2$1(ctx) {
	let timelineentry;
	let current;

	timelineentry = new TimelineEntry({
			props: {
				isCurrent: /*timeframe*/ ctx[15].time === /*selectedTimestamp*/ ctx[5],
				timezone: /*timezone*/ ctx[1],
				zuluMode: /*zuluMode*/ ctx[2],
				iconByDate: /*iconByDate*/ ctx[3],
				name: /*timeframe*/ ctx[15].name,
				time: /*timeframe*/ ctx[15].time,
				data: /*timeframe*/ ctx[15].id ?? '',
				moon: /*timeframe*/ ctx[15].moon ?? false,
				marker: "minor"
			}
		});

	return {
		c() {
			create_component(timelineentry.$$.fragment);
		},
		m(target, anchor) {
			mount_component(timelineentry, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const timelineentry_changes = {};
			if (dirty & /*sortedTimes, selectedTimestamp*/ 48) timelineentry_changes.isCurrent = /*timeframe*/ ctx[15].time === /*selectedTimestamp*/ ctx[5];
			if (dirty & /*timezone*/ 2) timelineentry_changes.timezone = /*timezone*/ ctx[1];
			if (dirty & /*zuluMode*/ 4) timelineentry_changes.zuluMode = /*zuluMode*/ ctx[2];
			if (dirty & /*iconByDate*/ 8) timelineentry_changes.iconByDate = /*iconByDate*/ ctx[3];
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.name = /*timeframe*/ ctx[15].name;
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.time = /*timeframe*/ ctx[15].time;
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.data = /*timeframe*/ ctx[15].id ?? '';
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.moon = /*timeframe*/ ctx[15].moon ?? false;
			timelineentry.$set(timelineentry_changes);
		},
		i(local) {
			if (current) return;
			transition_in(timelineentry.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(timelineentry.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(timelineentry, detaching);
		}
	};
}

// (74:8) {#if !timeframe.minor}
function create_if_block$1(ctx) {
	let show_if = !isNaN(/*timeframe*/ ctx[15].time);
	let t;
	let timelineentry;
	let current;
	let if_block = show_if && create_if_block_1$1(ctx);

	timelineentry = new TimelineEntry({
			props: {
				timezone: /*timezone*/ ctx[1],
				zuluMode: /*zuluMode*/ ctx[2],
				iconByDate: /*iconByDate*/ ctx[3],
				name: /*timeframe*/ ctx[15].name,
				time: NaN,
				data: /*timeframe*/ ctx[15].id ?? '',
				marker: "none"
			}
		});

	return {
		c() {
			if (if_block) if_block.c();
			t = space();
			create_component(timelineentry.$$.fragment);
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, t, anchor);
			mount_component(timelineentry, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			if (dirty & /*sortedTimes*/ 16) show_if = !isNaN(/*timeframe*/ ctx[15].time);

			if (show_if) {
				if (if_block) {
					if_block.p(ctx, dirty);

					if (dirty & /*sortedTimes*/ 16) {
						transition_in(if_block, 1);
					}
				} else {
					if_block = create_if_block_1$1(ctx);
					if_block.c();
					transition_in(if_block, 1);
					if_block.m(t.parentNode, t);
				}
			} else if (if_block) {
				group_outros();

				transition_out(if_block, 1, 1, () => {
					if_block = null;
				});

				check_outros();
			}

			const timelineentry_changes = {};
			if (dirty & /*timezone*/ 2) timelineentry_changes.timezone = /*timezone*/ ctx[1];
			if (dirty & /*zuluMode*/ 4) timelineentry_changes.zuluMode = /*zuluMode*/ ctx[2];
			if (dirty & /*iconByDate*/ 8) timelineentry_changes.iconByDate = /*iconByDate*/ ctx[3];
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.name = /*timeframe*/ ctx[15].name;
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.data = /*timeframe*/ ctx[15].id ?? '';
			timelineentry.$set(timelineentry_changes);
		},
		i(local) {
			if (current) return;
			transition_in(if_block);
			transition_in(timelineentry.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			transition_out(timelineentry.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}

			if (if_block) if_block.d(detaching);
			destroy_component(timelineentry, detaching);
		}
	};
}

// (75:12) {#if !isNaN(timeframe.time)}
function create_if_block_1$1(ctx) {
	let timelineentry;
	let current;

	timelineentry = new TimelineEntry({
			props: {
				isCurrent: /*timeframe*/ ctx[15].time === /*selectedTimestamp*/ ctx[5],
				timezone: /*timezone*/ ctx[1],
				zuluMode: /*zuluMode*/ ctx[2],
				iconByDate: /*iconByDate*/ ctx[3],
				name: "",
				time: /*timeframe*/ ctx[15].time,
				data: /*timeframe*/ ctx[15].id ?? '',
				marker: "major"
			}
		});

	return {
		c() {
			create_component(timelineentry.$$.fragment);
		},
		m(target, anchor) {
			mount_component(timelineentry, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const timelineentry_changes = {};
			if (dirty & /*sortedTimes, selectedTimestamp*/ 48) timelineentry_changes.isCurrent = /*timeframe*/ ctx[15].time === /*selectedTimestamp*/ ctx[5];
			if (dirty & /*timezone*/ 2) timelineentry_changes.timezone = /*timezone*/ ctx[1];
			if (dirty & /*zuluMode*/ 4) timelineentry_changes.zuluMode = /*zuluMode*/ ctx[2];
			if (dirty & /*iconByDate*/ 8) timelineentry_changes.iconByDate = /*iconByDate*/ ctx[3];
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.time = /*timeframe*/ ctx[15].time;
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.data = /*timeframe*/ ctx[15].id ?? '';
			timelineentry.$set(timelineentry_changes);
		},
		i(local) {
			if (current) return;
			transition_in(timelineentry.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(timelineentry.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(timelineentry, detaching);
		}
	};
}

// (70:4) {#each sortedTimes as timeframe}
function create_each_block_1(ctx) {
	let t;
	let if_block1_anchor;
	let current;
	let if_block0 = /*timeframe*/ ctx[15].minor && create_if_block_2$1(ctx);
	let if_block1 = !/*timeframe*/ ctx[15].minor && create_if_block$1(ctx);

	return {
		c() {
			if (if_block0) if_block0.c();
			t = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
		},
		m(target, anchor) {
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
			current = true;
		},
		p(ctx, dirty) {
			if (/*timeframe*/ ctx[15].minor) {
				if (if_block0) {
					if_block0.p(ctx, dirty);

					if (dirty & /*sortedTimes*/ 16) {
						transition_in(if_block0, 1);
					}
				} else {
					if_block0 = create_if_block_2$1(ctx);
					if_block0.c();
					transition_in(if_block0, 1);
					if_block0.m(t.parentNode, t);
				}
			} else if (if_block0) {
				group_outros();

				transition_out(if_block0, 1, 1, () => {
					if_block0 = null;
				});

				check_outros();
			}

			if (!/*timeframe*/ ctx[15].minor) {
				if (if_block1) {
					if_block1.p(ctx, dirty);

					if (dirty & /*sortedTimes*/ 16) {
						transition_in(if_block1, 1);
					}
				} else {
					if_block1 = create_if_block$1(ctx);
					if_block1.c();
					transition_in(if_block1, 1);
					if_block1.m(if_block1_anchor.parentNode, if_block1_anchor);
				}
			} else if (if_block1) {
				group_outros();

				transition_out(if_block1, 1, 1, () => {
					if_block1 = null;
				});

				check_outros();
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block0);
			transition_in(if_block1);
			current = true;
		},
		o(local) {
			transition_out(if_block0);
			transition_out(if_block1);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t);
				detach(if_block1_anchor);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
		}
	};
}

// (82:4) {#each Array(extend - 1) as _}
function create_each_block(ctx) {
	let timelineentry;
	let current;

	timelineentry = new TimelineEntry({
			props: {
				timezone: /*timezone*/ ctx[1],
				zuluMode: /*zuluMode*/ ctx[2],
				iconByDate: /*iconByDate*/ ctx[3],
				name: "",
				time: NaN,
				data: /*sortedTimes*/ ctx[4][/*sortedTimes*/ ctx[4].length - 1].id ?? '',
				marker: "none"
			}
		});

	return {
		c() {
			create_component(timelineentry.$$.fragment);
		},
		m(target, anchor) {
			mount_component(timelineentry, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const timelineentry_changes = {};
			if (dirty & /*timezone*/ 2) timelineentry_changes.timezone = /*timezone*/ ctx[1];
			if (dirty & /*zuluMode*/ 4) timelineentry_changes.zuluMode = /*zuluMode*/ ctx[2];
			if (dirty & /*iconByDate*/ 8) timelineentry_changes.iconByDate = /*iconByDate*/ ctx[3];
			if (dirty & /*sortedTimes*/ 16) timelineentry_changes.data = /*sortedTimes*/ ctx[4][/*sortedTimes*/ ctx[4].length - 1].id ?? '';
			timelineentry.$set(timelineentry_changes);
		},
		i(local) {
			if (current) return;
			transition_in(timelineentry.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(timelineentry.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(timelineentry, detaching);
		}
	};
}

function create_fragment$4(ctx) {
	let div;
	let t0;
	let t1;
	let current;
	let each_value_2 = ensure_array_like(Array(/*extend*/ ctx[0]));
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks_2[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	const out = i => transition_out(each_blocks_2[i], 1, 1, () => {
		each_blocks_2[i] = null;
	});

	let each_value_1 = ensure_array_like(/*sortedTimes*/ ctx[4]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	const out_1 = i => transition_out(each_blocks_1[i], 1, 1, () => {
		each_blocks_1[i] = null;
	});

	let each_value = ensure_array_like(Array(/*extend*/ ctx[0] - 1));
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	const out_2 = i => transition_out(each_blocks[i], 1, 1, () => {
		each_blocks[i] = null;
	});

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t0 = space();

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t1 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "timeline svelte-1r5ic17");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(div, null);
				}
			}

			append(div, t0);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div, null);
				}
			}

			append(div, t1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}

			current = true;
		},
		p(ctx, [dirty]) {
			if (dirty & /*timezone, zuluMode, iconByDate, NaN, sortedTimes, extend*/ 31) {
				each_value_2 = ensure_array_like(Array(/*extend*/ ctx[0]));
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
						transition_in(each_blocks_2[i], 1);
					} else {
						each_blocks_2[i] = create_each_block_2(child_ctx);
						each_blocks_2[i].c();
						transition_in(each_blocks_2[i], 1);
						each_blocks_2[i].m(div, t0);
					}
				}

				group_outros();

				for (i = each_value_2.length; i < each_blocks_2.length; i += 1) {
					out(i);
				}

				check_outros();
			}

			if (dirty & /*timezone, zuluMode, iconByDate, sortedTimes, NaN, selectedTimestamp, isNaN*/ 62) {
				each_value_1 = ensure_array_like(/*sortedTimes*/ ctx[4]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
						transition_in(each_blocks_1[i], 1);
					} else {
						each_blocks_1[i] = create_each_block_1(child_ctx);
						each_blocks_1[i].c();
						transition_in(each_blocks_1[i], 1);
						each_blocks_1[i].m(div, t1);
					}
				}

				group_outros();

				for (i = each_value_1.length; i < each_blocks_1.length; i += 1) {
					out_1(i);
				}

				check_outros();
			}

			if (dirty & /*timezone, zuluMode, iconByDate, NaN, sortedTimes, extend*/ 31) {
				each_value = ensure_array_like(Array(/*extend*/ ctx[0] - 1));
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
						transition_in(each_blocks[i], 1);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						transition_in(each_blocks[i], 1);
						each_blocks[i].m(div, null);
					}
				}

				group_outros();

				for (i = each_value.length; i < each_blocks.length; i += 1) {
					out_2(i);
				}

				check_outros();
			}
		},
		i(local) {
			if (current) return;

			for (let i = 0; i < each_value_2.length; i += 1) {
				transition_in(each_blocks_2[i]);
			}

			for (let i = 0; i < each_value_1.length; i += 1) {
				transition_in(each_blocks_1[i]);
			}

			for (let i = 0; i < each_value.length; i += 1) {
				transition_in(each_blocks[i]);
			}

			current = true;
		},
		o(local) {
			each_blocks_2 = each_blocks_2.filter(Boolean);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				transition_out(each_blocks_2[i]);
			}

			each_blocks_1 = each_blocks_1.filter(Boolean);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				transition_out(each_blocks_1[i]);
			}

			each_blocks = each_blocks.filter(Boolean);

			for (let i = 0; i < each_blocks.length; i += 1) {
				transition_out(each_blocks[i]);
			}

			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
		}
	};
}

function instance$3($$self, $$props, $$invalidate) {
	let sortedTimes;
	let selectedTimestamp;
	let { extend } = $$props;
	let { timezone } = $$props;
	let { zuluMode } = $$props;
	let { times } = $$props;
	let { noonDaytime } = $$props;
	let { moonTimes } = $$props;
	let { current } = $$props;
	let { iconByDate } = $$props;
	let { tolerance = 100 } = $$props;

	function composeTimes(times) {
		const t = [
			{
				id: 'night',
				name: 'Nighttime',
				time: NaN
			},
			{
				id: 'astro',
				name: 'Astronomical Twilight',
				time: times.nightEnd.getTime()
			},
			{
				id: 'nautical',
				name: 'Nautical Twilight',
				time: times.nauticalDawn.getTime()
			},
			{
				id: 'blue',
				name: 'Blue Hour',
				time: times.dawn.getTime()
			},
			{
				id: 'golden',
				name: 'Golden Hour',
				time: times.blueHourEnd.getTime()
			},
			{
				id: 'day',
				name: 'Daytime',
				time: times.goldenHourEnd.getTime()
			},
			{
				id: 'golden',
				name: 'Golden Hour',
				time: times.goldenHour.getTime()
			},
			{
				id: 'blue',
				name: 'Blue Hour',
				time: times.blueHour.getTime()
			},
			{
				id: 'nautical',
				name: 'Nautical Twilight',
				time: times.dusk.getTime()
			},
			{
				id: 'astro',
				name: 'Astronomical Twilight',
				time: times.nauticalDusk.getTime()
			},
			{
				id: 'night',
				name: 'Nighttime',
				time: times.night.getTime()
			}
		];

		const mt = [
			{
				name: 'Moonrise',
				time: moonTimes.rise?.getTime() ?? NaN,
				moon: true
			},
			{
				name: 'Moonset',
				time: moonTimes.set?.getTime() ?? NaN,
				moon: true
			},
			{
				name: 'Nadir',
				time: times.nadir.getTime()
			},
			{
				name: 'Sunrise',
				time: times.sunrise.getTime()
			},
			{
				name: 'Solar noon',
				time: times.solarNoon.getTime()
			},
			{
				name: 'Sunset',
				time: times.sunset.getTime()
			}
		].filter(a => !isNaN(a.time)).sort((a, b) => a.time - b.time);

		var sortedTimes = [];
		var isStart = true;
		var lastId = undefined;

		for (var i = 0; i < t.length; i++) {
			if (isNaN(t[i].time) && (!isStart || isNaN(t[i + 1]?.time))) {
				continue;
			}

			isStart = false;
			const time = isNaN(t[i].time) ? 0 : t[i].time;

			while (mt.length > 0 && time > mt[0].time) {
				sortedTimes.push({
					id: lastId,
					name: mt[0].name,
					time: mt[0].time,
					moon: mt[0].moon,
					minor: true
				});

				mt.shift();
			}

			sortedTimes.push({
				id: t[i].id,
				name: t[i].name,
				time: t[i].time
			});

			lastId = t[i].id;
		}

		if (lastId === undefined) {
			if (noonDaytime) {
				sortedTimes.push({ id: 'day', name: 'Daytime', time: NaN });
				lastId = 'day';
			} else {
				sortedTimes.push({
					id: 'night',
					name: 'Nighttime',
					time: NaN
				});

				lastId = 'night';
			}
		}

		mt.forEach(a => sortedTimes.push({
			id: lastId,
			name: a.name,
			time: a.time,
			moon: a.moon,
			minor: true
		}));

		return sortedTimes;
	}

	$$self.$$set = $$props => {
		if ('extend' in $$props) $$invalidate(0, extend = $$props.extend);
		if ('timezone' in $$props) $$invalidate(1, timezone = $$props.timezone);
		if ('zuluMode' in $$props) $$invalidate(2, zuluMode = $$props.zuluMode);
		if ('times' in $$props) $$invalidate(6, times = $$props.times);
		if ('noonDaytime' in $$props) $$invalidate(7, noonDaytime = $$props.noonDaytime);
		if ('moonTimes' in $$props) $$invalidate(8, moonTimes = $$props.moonTimes);
		if ('current' in $$props) $$invalidate(9, current = $$props.current);
		if ('iconByDate' in $$props) $$invalidate(3, iconByDate = $$props.iconByDate);
		if ('tolerance' in $$props) $$invalidate(10, tolerance = $$props.tolerance);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*times*/ 64) {
			$$invalidate(4, sortedTimes = composeTimes(times));
		}

		if ($$self.$$.dirty & /*sortedTimes, current, tolerance*/ 1552) {
			$$invalidate(5, selectedTimestamp = sortedTimes.reduce(
				(last, t) => !isNaN(t.time) && (t.time <= current + tolerance || last === undefined)
				? t
				: last,
				undefined
			)?.time);
		}
	};

	return [
		extend,
		timezone,
		zuluMode,
		iconByDate,
		sortedTimes,
		selectedTimestamp,
		times,
		noonDaytime,
		moonTimes,
		current,
		tolerance
	];
}

class Timeline extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$3,
			create_fragment$4,
			safe_not_equal,
			{
				extend: 0,
				timezone: 1,
				zuluMode: 2,
				times: 6,
				noonDaytime: 7,
				moonTimes: 8,
				current: 9,
				iconByDate: 3,
				tolerance: 10
			},
			add_css$4
		);
	}
}

/* src/components/DesktopTimeline.svelte generated by Svelte v4.2.10 */

function add_css$3(target) {
	append_styles(target, "svelte-1wnp14k", ".timeline-box.svelte-1wnp14k{background-color:#5a5a5a;padding:0.1rem 1rem;border-radius:10px;border:0.1rem solid #b3b3b3;width:95%;position:relative}.timeline-hightlight.svelte-1wnp14k{position:absolute;left:0.25rem;width:calc(100% - 0.5rem);height:1.5rem;background-color:#686868;border:2px solid #3a3a3a;border-radius:2rem;transform:translateY(-0.1rem);transition:top 0.5s}");
}

function create_fragment$3(ctx) {
	let div1;
	let div0;
	let t;
	let timeline;
	let current;

	timeline = new Timeline({
			props: {
				current: /*time*/ ctx[0],
				timezone: /*timezone*/ ctx[1],
				zuluMode: /*zuluMode*/ ctx[2],
				times: /*times*/ ctx[3],
				moonTimes: /*moonTimes*/ ctx[4],
				noonDaytime: /*noonDaytime*/ ctx[5],
				iconByDate: /*iconByDate*/ ctx[6],
				extend: 1
			}
		});

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			t = space();
			create_component(timeline.$$.fragment);
			attr(div0, "class", "timeline-hightlight svelte-1wnp14k");
			attr(div1, "class", "timeline-box svelte-1wnp14k");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			/*div0_binding*/ ctx[8](div0);
			append(div1, t);
			mount_component(timeline, div1, null);
			current = true;
		},
		p(ctx, [dirty]) {
			const timeline_changes = {};
			if (dirty & /*time*/ 1) timeline_changes.current = /*time*/ ctx[0];
			if (dirty & /*timezone*/ 2) timeline_changes.timezone = /*timezone*/ ctx[1];
			if (dirty & /*zuluMode*/ 4) timeline_changes.zuluMode = /*zuluMode*/ ctx[2];
			if (dirty & /*times*/ 8) timeline_changes.times = /*times*/ ctx[3];
			if (dirty & /*moonTimes*/ 16) timeline_changes.moonTimes = /*moonTimes*/ ctx[4];
			if (dirty & /*noonDaytime*/ 32) timeline_changes.noonDaytime = /*noonDaytime*/ ctx[5];
			if (dirty & /*iconByDate*/ 64) timeline_changes.iconByDate = /*iconByDate*/ ctx[6];
			timeline.$set(timeline_changes);
		},
		i(local) {
			if (current) return;
			transition_in(timeline.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(timeline.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			/*div0_binding*/ ctx[8](null);
			destroy_component(timeline);
		}
	};
}

function instance$2($$self, $$props, $$invalidate) {
	let { time } = $$props;
	let { timezone } = $$props;
	let { zuluMode } = $$props;
	let { times } = $$props;
	let { moonTimes } = $$props;
	let { noonDaytime } = $$props;
	let { iconByDate } = $$props;
	var hightlightElement;

	function setHeighlight() {
		const current = document.querySelector(".timelineEntry.current");
		if (!current) return;
		$$invalidate(7, hightlightElement.style.top = current.offsetTop + "px", hightlightElement);
	}

	function div0_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			hightlightElement = $$value;
			$$invalidate(7, hightlightElement);
		});
	}

	$$self.$$set = $$props => {
		if ('time' in $$props) $$invalidate(0, time = $$props.time);
		if ('timezone' in $$props) $$invalidate(1, timezone = $$props.timezone);
		if ('zuluMode' in $$props) $$invalidate(2, zuluMode = $$props.zuluMode);
		if ('times' in $$props) $$invalidate(3, times = $$props.times);
		if ('moonTimes' in $$props) $$invalidate(4, moonTimes = $$props.moonTimes);
		if ('noonDaytime' in $$props) $$invalidate(5, noonDaytime = $$props.noonDaytime);
		if ('iconByDate' in $$props) $$invalidate(6, iconByDate = $$props.iconByDate);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*time*/ 1) {
			(setTimeout(setHeighlight, 0));
		}
	};

	return [
		time,
		timezone,
		zuluMode,
		times,
		moonTimes,
		noonDaytime,
		iconByDate,
		hightlightElement,
		div0_binding
	];
}

class DesktopTimeline extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$2,
			create_fragment$3,
			safe_not_equal,
			{
				time: 0,
				timezone: 1,
				zuluMode: 2,
				times: 3,
				moonTimes: 4,
				noonDaytime: 5,
				iconByDate: 6
			},
			add_css$3
		);
	}
}

/* src/components/Footer.svelte generated by Svelte v4.2.10 */

function add_css$2(target) {
	append_styles(target, "svelte-z1xfh5", ".footer.svelte-z1xfh5.svelte-z1xfh5{margin-top:0.6rem;background-color:#242424;border:0.1rem solid #b3b3b3;border-radius:1rem;padding:0.3rem 1rem;display:flex;gap:0.3rem;flex-direction:column;align-items:center}.footer.svelte-z1xfh5 .svelte-z1xfh5{user-select:text}.footer.svelte-z1xfh5 p.svelte-z1xfh5{padding:0;margin:0}.footer.svelte-z1xfh5 a.svelte-z1xfh5{text-decoration:underline}.footer.svelte-z1xfh5 .support.svelte-z1xfh5{color:#ffffc2;text-decoration:none}.footer.svelte-z1xfh5 .links.svelte-z1xfh5{display:flex;gap:0.3rem;flex-wrap:wrap;row-gap:0}.footer.svelte-z1xfh5 .links a.svelte-z1xfh5{padding:0 0.3rem;white-space:nowrap}.footer.svelte-z1xfh5 .fineprint.svelte-z1xfh5{color:#acacac;font-size:10px}");
}

function create_fragment$2(ctx) {
	let div;
	let p0;
	let t2;
	let p1;
	let t7;
	let p2;
	let t13;
	let p3;

	return {
		c() {
			div = element("div");
			p0 = element("p");
			p0.innerHTML = `Sun Position Plugin made by <a href="https://jacobsjo.eu" target="_blank" class="svelte-z1xfh5">jacobsjo</a>`;
			t2 = space();
			p1 = element("p");

			p1.innerHTML = `Support me:
        <a href="https://ko-fi.com/jacobsjo" class="svelte-z1xfh5">Ko-fi</a> <a href="https://github.com/sponsors/jacobsjo" class="svelte-z1xfh5">GitHub Sponsors</a>`;

			t7 = space();
			p2 = element("p");
			p2.innerHTML = `<a href="https://community.windy.com/topic/32647/sun-position-plugin-v2" target="_blank" class="svelte-z1xfh5">Community Post</a> <a href="https://github.com/jacobsjo/windy-plugin-sun-position-v2" target="_blank" class="svelte-z1xfh5">Source</a> <a href="https://github.com/jacobsjo/windy-plugin-sun-position-v2/issues" target="_blank" class="svelte-z1xfh5">Issues</a>`;
			t13 = space();
			p3 = element("p");
			p3.textContent = `windy-plugin-sun-position-v2@${config.version}`;
			attr(p0, "class", "main svelte-z1xfh5");
			attr(p1, "class", "links support svelte-z1xfh5");
			attr(p2, "class", "links svelte-z1xfh5");
			attr(p3, "class", "fineprint svelte-z1xfh5");
			attr(div, "class", "footer svelte-z1xfh5");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, p0);
			append(div, t2);
			append(div, p1);
			append(div, t7);
			append(div, p2);
			append(div, t13);
			append(div, p3);
		},
		p: noop,
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

class Footer extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, null, create_fragment$2, safe_not_equal, {}, add_css$2);
	}
}

/* src/components/SimpleMobileTimeline.svelte generated by Svelte v4.2.10 */

function add_css$1(target) {
	append_styles(target, "svelte-aypd00", ".timeline-box.svelte-aypd00{width:100%;overflow:scroll;position:relative}.timeline.svelte-aypd00{max-width:15rem;margin:auto}.timeline-hightlight.svelte-aypd00{position:absolute;left:0.25rem;width:calc(100% - 0.5rem);height:1.5rem;background-color:#686868;border:2px solid #3a3a3a;border-radius:2rem;transform:translateY(-0.1rem);transition:top 0.5s}");
}

function create_fragment$1(ctx) {
	let div2;
	let div0;
	let t;
	let div1;
	let timeline;
	let current;

	timeline = new Timeline({
			props: {
				current: /*time*/ ctx[0],
				timezone: /*timezone*/ ctx[1],
				zuluMode: /*zuluMode*/ ctx[2],
				times: /*times*/ ctx[3],
				moonTimes: /*moonTimes*/ ctx[4],
				noonDaytime: /*noonDaytime*/ ctx[5],
				iconByDate: /*iconByDate*/ ctx[6],
				extend: 1,
				tolerance: 600000
			}
		});

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			t = space();
			div1 = element("div");
			create_component(timeline.$$.fragment);
			attr(div0, "class", "timeline-hightlight svelte-aypd00");
			attr(div1, "class", "timeline svelte-aypd00");
			attr(div2, "class", "timeline-box svelte-aypd00");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			/*div0_binding*/ ctx[8](div0);
			append(div2, t);
			append(div2, div1);
			mount_component(timeline, div1, null);
			current = true;
		},
		p(ctx, [dirty]) {
			const timeline_changes = {};
			if (dirty & /*time*/ 1) timeline_changes.current = /*time*/ ctx[0];
			if (dirty & /*timezone*/ 2) timeline_changes.timezone = /*timezone*/ ctx[1];
			if (dirty & /*zuluMode*/ 4) timeline_changes.zuluMode = /*zuluMode*/ ctx[2];
			if (dirty & /*times*/ 8) timeline_changes.times = /*times*/ ctx[3];
			if (dirty & /*moonTimes*/ 16) timeline_changes.moonTimes = /*moonTimes*/ ctx[4];
			if (dirty & /*noonDaytime*/ 32) timeline_changes.noonDaytime = /*noonDaytime*/ ctx[5];
			if (dirty & /*iconByDate*/ 64) timeline_changes.iconByDate = /*iconByDate*/ ctx[6];
			timeline.$set(timeline_changes);
		},
		i(local) {
			if (current) return;
			transition_in(timeline.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(timeline.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			/*div0_binding*/ ctx[8](null);
			destroy_component(timeline);
		}
	};
}

function instance$1($$self, $$props, $$invalidate) {
	let { time } = $$props;
	let { timezone } = $$props;
	let { zuluMode } = $$props;
	let { times } = $$props;
	let { moonTimes } = $$props;
	let { noonDaytime } = $$props;
	let { iconByDate } = $$props;
	var hightlightElement;

	function setHeighlight() {
		const current = document.querySelector(".timelineEntry.current");
		if (!current) return;
		$$invalidate(7, hightlightElement.style.top = current.offsetTop + "px", hightlightElement);

		current.scrollIntoView({
			behavior: "smooth",
			block: "center",
			inline: "center"
		});
	}

	function div0_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			hightlightElement = $$value;
			$$invalidate(7, hightlightElement);
		});
	}

	$$self.$$set = $$props => {
		if ('time' in $$props) $$invalidate(0, time = $$props.time);
		if ('timezone' in $$props) $$invalidate(1, timezone = $$props.timezone);
		if ('zuluMode' in $$props) $$invalidate(2, zuluMode = $$props.zuluMode);
		if ('times' in $$props) $$invalidate(3, times = $$props.times);
		if ('moonTimes' in $$props) $$invalidate(4, moonTimes = $$props.moonTimes);
		if ('noonDaytime' in $$props) $$invalidate(5, noonDaytime = $$props.noonDaytime);
		if ('iconByDate' in $$props) $$invalidate(6, iconByDate = $$props.iconByDate);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*time*/ 1) {
			(setTimeout(setHeighlight, 0));
		}
	};

	return [
		time,
		timezone,
		zuluMode,
		times,
		moonTimes,
		noonDaytime,
		iconByDate,
		hightlightElement,
		div0_binding
	];
}

class SimpleMobileTimeline extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$1,
			create_fragment$1,
			safe_not_equal,
			{
				time: 0,
				timezone: 1,
				zuluMode: 2,
				times: 3,
				moonTimes: 4,
				noonDaytime: 5,
				iconByDate: 6
			},
			add_css$1
		);
	}
}

/* src/plugin.svelte generated by Svelte v4.2.10 */

function add_css(target) {
	append_styles(target, "svelte-zk9a2h", ".timecode :nth-child(2).box{display:none}.plugin__content.svelte-zk9a2h{display:flex;flex-direction:column;align-items:center;gap:0.5rem;overflow:scroll;padding-bottom:25pt !important}.plugin-mobile-bottom-small#plugin-windy-plugin-sun-position{padding:0}.mobile_ui.svelte-zk9a2h{display:flex;flex-direction:column;gap:0rem;align-items:center;margin-top:-4pt;height:150px}.mobile_ui.light_background.svelte-zk9a2h{background-color:#5a5a5a}.mobile_content.svelte-zk9a2h{height:0;flex-grow:1;width:100%;display:flex;flex-direction:column;align-items:center;padding:0.3rem}[data-sunphase='night']{--color:black}[data-sunphase='astro']{--color:#040438}[data-sunphase='nautical']{--color:#1c1c75}[data-sunphase='blue']{--color:#0348c7}[data-sunphase='golden']{--color:orange}[data-sunphase='day']{--color:yellow}h3.svelte-zk9a2h{font-size:large;color:#ffe3a1;min-height:2.6rem;max-height:2.6rem;margin:0}h3.outdated.svelte-zk9a2h{color:#9e9584}.current-time.svelte-zk9a2h{font-size:17pt}.infoboxes.svelte-zk9a2h{width:100%;display:flex;gap:1rem;justify-content:center}.sun-position-dial{cursor:move !important}");
}

// (193:0) {:else}
function create_else_block(ctx) {
	let section;
	let tabber;
	let t;
	let div;
	let current_block_type_index;
	let if_block;
	let current;

	tabber = new Tabber({
			props: { active_tab: /*active_mobile_tab*/ ctx[7] }
		});

	tabber.$on("setTab", /*setTab_handler*/ ctx[24]);
	const if_block_creators = [create_if_block_1, create_if_block_2, create_if_block_3, create_else_block_1];
	const if_blocks = [];

	function select_block_type_1(ctx, dirty) {
		if (/*active_mobile_tab*/ ctx[7] === "current") return 0;
		if (/*active_mobile_tab*/ ctx[7] === "diagram") return 1;
		if (/*active_mobile_tab*/ ctx[7] === "timeline") return 2;
		return 3;
	}

	current_block_type_index = select_block_type_1(ctx);
	if_block = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);

	return {
		c() {
			section = element("section");
			create_component(tabber.$$.fragment);
			t = space();
			div = element("div");
			if_block.c();
			attr(div, "class", "mobile_content svelte-zk9a2h");
			attr(section, "class", "mobile_ui svelte-zk9a2h");
			toggle_class(section, "light_background", /*active_mobile_tab*/ ctx[7] === "timeline");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			mount_component(tabber, section, null);
			append(section, t);
			append(section, div);
			if_blocks[current_block_type_index].m(div, null);
			current = true;
		},
		p(ctx, dirty) {
			const tabber_changes = {};
			if (dirty[0] & /*active_mobile_tab*/ 128) tabber_changes.active_tab = /*active_mobile_tab*/ ctx[7];
			tabber.$set(tabber_changes);
			let previous_block_index = current_block_type_index;
			current_block_type_index = select_block_type_1(ctx);

			if (current_block_type_index === previous_block_index) {
				if_blocks[current_block_type_index].p(ctx, dirty);
			} else {
				group_outros();

				transition_out(if_blocks[previous_block_index], 1, 1, () => {
					if_blocks[previous_block_index] = null;
				});

				check_outros();
				if_block = if_blocks[current_block_type_index];

				if (!if_block) {
					if_block = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
					if_block.c();
				} else {
					if_block.p(ctx, dirty);
				}

				transition_in(if_block, 1);
				if_block.m(div, null);
			}

			if (!current || dirty[0] & /*active_mobile_tab*/ 128) {
				toggle_class(section, "light_background", /*active_mobile_tab*/ ctx[7] === "timeline");
			}
		},
		i(local) {
			if (current) return;
			transition_in(tabber.$$.fragment, local);
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(tabber.$$.fragment, local);
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			destroy_component(tabber);
			if_blocks[current_block_type_index].d();
		}
	};
}

// (175:0) {#if !isMobileOrTablet}
function create_if_block(ctx) {
	let section;
	let div0;
	let t1;
	let h3;
	let t2_value = (/*reverseName*/ ctx[8] ?? "...") + "";
	let t2;
	let t3;
	let div1;
	let t4_value = time_format(/*time*/ ctx[0], /*timezone*/ ctx[6], /*zuluMode*/ ctx[13]) + "";
	let t4;
	let t5;
	let div2;
	let currentposinfobox0;
	let t6;
	let currentposinfobox1;
	let t7;
	let altitudediagram;
	let t8;
	let desktoptimeline;
	let t9;
	let footer;
	let current;
	let mounted;
	let dispose;

	currentposinfobox0 = new CurrentPosInfobox({
			props: {
				title: "Sun",
				timezone: /*timezone*/ ctx[6],
				zuluMode: /*zuluMode*/ ctx[13],
				rise: /*times*/ ctx[4].sunrise,
				set: /*times*/ ctx[4].sunset,
				pos: /*sunPos*/ ctx[5]
			}
		});

	currentposinfobox1 = new CurrentPosInfobox({
			props: {
				isMoon: true,
				title: "Moon",
				timezone: /*timezone*/ ctx[6],
				zuluMode: /*zuluMode*/ ctx[13],
				rise: /*moonTimes*/ ctx[2].rise,
				set: /*moonTimes*/ ctx[2].set,
				pos: /*moonPos*/ ctx[3],
				moonIlumination: /*moonIllumination*/ ctx[11]
			}
		});

	altitudediagram = new AltitudeDiagram({
			props: {
				nadir: /*times*/ ctx[4].nadir.getTime(),
				pos: /*pos*/ ctx[1],
				time: /*time*/ ctx[0],
				moonAltitude: /*moonPos*/ ctx[3].altitude,
				sunAltitude: /*sunPos*/ ctx[5].altitude
			}
		});

	desktoptimeline = new DesktopTimeline({
			props: {
				time: /*time*/ ctx[0],
				timezone: /*timezone*/ ctx[6],
				zuluMode: /*zuluMode*/ ctx[13],
				times: /*times*/ ctx[4],
				moonTimes: /*moonTimes*/ ctx[2],
				noonDaytime: /*noonAltitude*/ ctx[12] > 0,
				iconByDate: /*iconByDate*/ ctx[10]
			}
		});

	footer = new Footer({});

	return {
		c() {
			section = element("section");
			div0 = element("div");
			div0.textContent = `${config.title}`;
			t1 = space();
			h3 = element("h3");
			t2 = text(t2_value);
			t3 = space();
			div1 = element("div");
			t4 = text(t4_value);
			t5 = space();
			div2 = element("div");
			create_component(currentposinfobox0.$$.fragment);
			t6 = space();
			create_component(currentposinfobox1.$$.fragment);
			t7 = space();
			create_component(altitudediagram.$$.fragment);
			t8 = space();
			create_component(desktoptimeline.$$.fragment);
			t9 = space();
			create_component(footer.$$.fragment);
			attr(div0, "class", "plugin__title plugin__title--chevron-back");
			attr(h3, "class", "svelte-zk9a2h");
			toggle_class(h3, "outdated", /*reverseNameOutdated*/ ctx[9]);
			attr(div1, "class", "current-time svelte-zk9a2h");
			attr(div1, "id", "current_time");
			attr(div2, "class", "infoboxes svelte-zk9a2h");
			attr(section, "class", "plugin__content svelte-zk9a2h");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, div0);
			append(section, t1);
			append(section, h3);
			append(h3, t2);
			append(section, t3);
			append(section, div1);
			append(div1, t4);
			append(section, t5);
			append(section, div2);
			mount_component(currentposinfobox0, div2, null);
			append(div2, t6);
			mount_component(currentposinfobox1, div2, null);
			append(section, t7);
			mount_component(altitudediagram, section, null);
			append(section, t8);
			mount_component(desktoptimeline, section, null);
			append(section, t9);
			mount_component(footer, section, null);
			current = true;

			if (!mounted) {
				dispose = listen(div0, "click", /*click_handler*/ ctx[23]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if ((!current || dirty[0] & /*reverseName*/ 256) && t2_value !== (t2_value = (/*reverseName*/ ctx[8] ?? "...") + "")) set_data(t2, t2_value);

			if (!current || dirty[0] & /*reverseNameOutdated*/ 512) {
				toggle_class(h3, "outdated", /*reverseNameOutdated*/ ctx[9]);
			}

			if ((!current || dirty[0] & /*time, timezone*/ 65) && t4_value !== (t4_value = time_format(/*time*/ ctx[0], /*timezone*/ ctx[6], /*zuluMode*/ ctx[13]) + "")) set_data(t4, t4_value);
			const currentposinfobox0_changes = {};
			if (dirty[0] & /*timezone*/ 64) currentposinfobox0_changes.timezone = /*timezone*/ ctx[6];
			if (dirty[0] & /*times*/ 16) currentposinfobox0_changes.rise = /*times*/ ctx[4].sunrise;
			if (dirty[0] & /*times*/ 16) currentposinfobox0_changes.set = /*times*/ ctx[4].sunset;
			if (dirty[0] & /*sunPos*/ 32) currentposinfobox0_changes.pos = /*sunPos*/ ctx[5];
			currentposinfobox0.$set(currentposinfobox0_changes);
			const currentposinfobox1_changes = {};
			if (dirty[0] & /*timezone*/ 64) currentposinfobox1_changes.timezone = /*timezone*/ ctx[6];
			if (dirty[0] & /*moonTimes*/ 4) currentposinfobox1_changes.rise = /*moonTimes*/ ctx[2].rise;
			if (dirty[0] & /*moonTimes*/ 4) currentposinfobox1_changes.set = /*moonTimes*/ ctx[2].set;
			if (dirty[0] & /*moonPos*/ 8) currentposinfobox1_changes.pos = /*moonPos*/ ctx[3];
			if (dirty[0] & /*moonIllumination*/ 2048) currentposinfobox1_changes.moonIlumination = /*moonIllumination*/ ctx[11];
			currentposinfobox1.$set(currentposinfobox1_changes);
			const altitudediagram_changes = {};
			if (dirty[0] & /*times*/ 16) altitudediagram_changes.nadir = /*times*/ ctx[4].nadir.getTime();
			if (dirty[0] & /*pos*/ 2) altitudediagram_changes.pos = /*pos*/ ctx[1];
			if (dirty[0] & /*time*/ 1) altitudediagram_changes.time = /*time*/ ctx[0];
			if (dirty[0] & /*moonPos*/ 8) altitudediagram_changes.moonAltitude = /*moonPos*/ ctx[3].altitude;
			if (dirty[0] & /*sunPos*/ 32) altitudediagram_changes.sunAltitude = /*sunPos*/ ctx[5].altitude;
			altitudediagram.$set(altitudediagram_changes);
			const desktoptimeline_changes = {};
			if (dirty[0] & /*time*/ 1) desktoptimeline_changes.time = /*time*/ ctx[0];
			if (dirty[0] & /*timezone*/ 64) desktoptimeline_changes.timezone = /*timezone*/ ctx[6];
			if (dirty[0] & /*times*/ 16) desktoptimeline_changes.times = /*times*/ ctx[4];
			if (dirty[0] & /*moonTimes*/ 4) desktoptimeline_changes.moonTimes = /*moonTimes*/ ctx[2];
			if (dirty[0] & /*noonAltitude*/ 4096) desktoptimeline_changes.noonDaytime = /*noonAltitude*/ ctx[12] > 0;
			if (dirty[0] & /*iconByDate*/ 1024) desktoptimeline_changes.iconByDate = /*iconByDate*/ ctx[10];
			desktoptimeline.$set(desktoptimeline_changes);
		},
		i(local) {
			if (current) return;
			transition_in(currentposinfobox0.$$.fragment, local);
			transition_in(currentposinfobox1.$$.fragment, local);
			transition_in(altitudediagram.$$.fragment, local);
			transition_in(desktoptimeline.$$.fragment, local);
			transition_in(footer.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(currentposinfobox0.$$.fragment, local);
			transition_out(currentposinfobox1.$$.fragment, local);
			transition_out(altitudediagram.$$.fragment, local);
			transition_out(desktoptimeline.$$.fragment, local);
			transition_out(footer.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			destroy_component(currentposinfobox0);
			destroy_component(currentposinfobox1);
			destroy_component(altitudediagram);
			destroy_component(desktoptimeline);
			destroy_component(footer);
			mounted = false;
			dispose();
		}
	};
}

// (206:8) {:else}
function create_else_block_1(ctx) {
	let footer;
	let current;
	footer = new Footer({});

	return {
		c() {
			create_component(footer.$$.fragment);
		},
		m(target, anchor) {
			mount_component(footer, target, anchor);
			current = true;
		},
		p: noop,
		i(local) {
			if (current) return;
			transition_in(footer.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(footer.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(footer, detaching);
		}
	};
}

// (204:51) 
function create_if_block_3(ctx) {
	let simplemobiletimeline;
	let current;

	simplemobiletimeline = new SimpleMobileTimeline({
			props: {
				time: /*time*/ ctx[0],
				timezone: /*timezone*/ ctx[6],
				zuluMode: /*zuluMode*/ ctx[13],
				times: /*times*/ ctx[4],
				moonTimes: /*moonTimes*/ ctx[2],
				noonDaytime: /*noonAltitude*/ ctx[12] > 0,
				iconByDate: /*iconByDate*/ ctx[10]
			}
		});

	return {
		c() {
			create_component(simplemobiletimeline.$$.fragment);
		},
		m(target, anchor) {
			mount_component(simplemobiletimeline, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const simplemobiletimeline_changes = {};
			if (dirty[0] & /*time*/ 1) simplemobiletimeline_changes.time = /*time*/ ctx[0];
			if (dirty[0] & /*timezone*/ 64) simplemobiletimeline_changes.timezone = /*timezone*/ ctx[6];
			if (dirty[0] & /*times*/ 16) simplemobiletimeline_changes.times = /*times*/ ctx[4];
			if (dirty[0] & /*moonTimes*/ 4) simplemobiletimeline_changes.moonTimes = /*moonTimes*/ ctx[2];
			if (dirty[0] & /*noonAltitude*/ 4096) simplemobiletimeline_changes.noonDaytime = /*noonAltitude*/ ctx[12] > 0;
			if (dirty[0] & /*iconByDate*/ 1024) simplemobiletimeline_changes.iconByDate = /*iconByDate*/ ctx[10];
			simplemobiletimeline.$set(simplemobiletimeline_changes);
		},
		i(local) {
			if (current) return;
			transition_in(simplemobiletimeline.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(simplemobiletimeline.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(simplemobiletimeline, detaching);
		}
	};
}

// (202:50) 
function create_if_block_2(ctx) {
	let altitudediagram;
	let current;

	altitudediagram = new AltitudeDiagram({
			props: {
				nadir: /*times*/ ctx[4].nadir.getTime(),
				pos: /*pos*/ ctx[1],
				time: /*time*/ ctx[0],
				moonAltitude: /*moonPos*/ ctx[3].altitude,
				sunAltitude: /*sunPos*/ ctx[5].altitude
			}
		});

	return {
		c() {
			create_component(altitudediagram.$$.fragment);
		},
		m(target, anchor) {
			mount_component(altitudediagram, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const altitudediagram_changes = {};
			if (dirty[0] & /*times*/ 16) altitudediagram_changes.nadir = /*times*/ ctx[4].nadir.getTime();
			if (dirty[0] & /*pos*/ 2) altitudediagram_changes.pos = /*pos*/ ctx[1];
			if (dirty[0] & /*time*/ 1) altitudediagram_changes.time = /*time*/ ctx[0];
			if (dirty[0] & /*moonPos*/ 8) altitudediagram_changes.moonAltitude = /*moonPos*/ ctx[3].altitude;
			if (dirty[0] & /*sunPos*/ 32) altitudediagram_changes.sunAltitude = /*sunPos*/ ctx[5].altitude;
			altitudediagram.$set(altitudediagram_changes);
		},
		i(local) {
			if (current) return;
			transition_in(altitudediagram.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(altitudediagram.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(altitudediagram, detaching);
		}
	};
}

// (197:8) {#if active_mobile_tab === "current"}
function create_if_block_1(ctx) {
	let div;
	let currentposinfobox0;
	let t;
	let currentposinfobox1;
	let current;

	currentposinfobox0 = new CurrentPosInfobox({
			props: {
				title: "Sun",
				timezone: /*timezone*/ ctx[6],
				zuluMode: /*zuluMode*/ ctx[13],
				rise: /*times*/ ctx[4].sunrise,
				set: /*times*/ ctx[4].sunset,
				pos: /*sunPos*/ ctx[5]
			}
		});

	currentposinfobox1 = new CurrentPosInfobox({
			props: {
				isMoon: true,
				title: "Moon",
				timezone: /*timezone*/ ctx[6],
				zuluMode: /*zuluMode*/ ctx[13],
				rise: /*moonTimes*/ ctx[2].rise,
				set: /*moonTimes*/ ctx[2].set,
				pos: /*moonPos*/ ctx[3],
				moonIlumination: /*moonIllumination*/ ctx[11]
			}
		});

	return {
		c() {
			div = element("div");
			create_component(currentposinfobox0.$$.fragment);
			t = space();
			create_component(currentposinfobox1.$$.fragment);
			attr(div, "class", "infoboxes svelte-zk9a2h");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(currentposinfobox0, div, null);
			append(div, t);
			mount_component(currentposinfobox1, div, null);
			current = true;
		},
		p(ctx, dirty) {
			const currentposinfobox0_changes = {};
			if (dirty[0] & /*timezone*/ 64) currentposinfobox0_changes.timezone = /*timezone*/ ctx[6];
			if (dirty[0] & /*times*/ 16) currentposinfobox0_changes.rise = /*times*/ ctx[4].sunrise;
			if (dirty[0] & /*times*/ 16) currentposinfobox0_changes.set = /*times*/ ctx[4].sunset;
			if (dirty[0] & /*sunPos*/ 32) currentposinfobox0_changes.pos = /*sunPos*/ ctx[5];
			currentposinfobox0.$set(currentposinfobox0_changes);
			const currentposinfobox1_changes = {};
			if (dirty[0] & /*timezone*/ 64) currentposinfobox1_changes.timezone = /*timezone*/ ctx[6];
			if (dirty[0] & /*moonTimes*/ 4) currentposinfobox1_changes.rise = /*moonTimes*/ ctx[2].rise;
			if (dirty[0] & /*moonTimes*/ 4) currentposinfobox1_changes.set = /*moonTimes*/ ctx[2].set;
			if (dirty[0] & /*moonPos*/ 8) currentposinfobox1_changes.pos = /*moonPos*/ ctx[3];
			if (dirty[0] & /*moonIllumination*/ 2048) currentposinfobox1_changes.moonIlumination = /*moonIllumination*/ ctx[11];
			currentposinfobox1.$set(currentposinfobox1_changes);
		},
		i(local) {
			if (current) return;
			transition_in(currentposinfobox0.$$.fragment, local);
			transition_in(currentposinfobox1.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(currentposinfobox0.$$.fragment, local);
			transition_out(currentposinfobox1.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_component(currentposinfobox0);
			destroy_component(currentposinfobox1);
		}
	};
}

function create_fragment(ctx) {
	let current_block_type_index;
	let if_block;
	let if_block_anchor;
	let current;
	const if_block_creators = [create_if_block, create_else_block];
	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (!isMobileOrTablet) return 0;
		return 1;
	}

	current_block_type_index = select_block_type();
	if_block = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);

	return {
		c() {
			if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if_blocks[current_block_type_index].m(target, anchor);
			insert(target, if_block_anchor, anchor);
			current = true;
		},
		p(ctx, dirty) {
			if_block.p(ctx, dirty);
		},
		i(local) {
			if (current) return;
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if_blocks[current_block_type_index].d(detaching);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	let timezone;
	let times;
	let sunPos;
	let sunrisePos;
	let sunsetPos;
	let noonAltitude;
	let nextNadir;
	let moonTimes1;
	let moonTimes2;
	let moonTimes;
	let moonPos;
	let moonrisePos;
	let moonsetPos;
	let moonIllumination;
	SunCalc.addTime(-4, "blueHourEnd", "blueHour");
	var mounted = false;
	var active_mobile_tab = "current";
	let time = store.get('timestamp');
	let model = store.get('product');
	var customTimecodeElement = document.createElement('div');
	customTimecodeElement.className = "box";
	customTimecodeElement.id = "custom_timecode";

	function changeTime(_tm, context) {
		$$invalidate(0, time = _tm);
	}

	function updateTimecodeElement(time, timezone, zuluMode) {
		if (isMobileOrTablet) {
			const timecodeElement = document.getElementsByClassName("timecode")[0];

			if (!timecodeElement) {
				return;
			}

			if (!timecodeElement.children.namedItem('custom_timecode')) {
				timecodeElement.insertBefore(customTimecodeElement, timecodeElement.firstChild);
			}

			customTimecodeElement.innerHTML = time_format(time, timezone, zuluMode);
		}
	}

	let pos = { lat: 0, lon: 0 };
	let reverseName = null;
	let reverseNameOutdated = true;
	let iconByDate = undefined;

	function setPosition(setPos, isDrag = false) {
		if (setPos && setPos.lat && (setPos.lon || setPos.lng)) {
			$$invalidate(1, pos = {
				lat: setPos.lat,
				lon: setPos.lon ?? setPos.lng
			});

			updateMarker();

			if (!isDrag) {
				setUrl(config.name, pos);

				get(pos).then(({ name, region }) => {
					$$invalidate(8, reverseName = region && region !== name ? `${name}, ${region}` : name);
					$$invalidate(9, reverseNameOutdated = false);
					updateForecastData();
				});
			} else {
				$$invalidate(9, reverseNameOutdated = true);
				$$invalidate(10, iconByDate = undefined);
			}

			return true;
		}

		return false;
	}

	function setModel(setModel) {
		model = setModel;
		updateForecastData();
	}

	function updateForecastData() {
		getPointForecastData(
			model,
			{
				lat: pos.lat,
				lon: pos.lon,
				step: 1,
				interpolate: true
			},
			config.name
		).then(forecast => {
			const data = forecast.data.data;
			const map = new Map();

			for (var i = 0; i < data.icon.length; i++) {
				map.set(data.origTs[i], [data.icon[i], data.moonPhase[i]]);
			}

			$$invalidate(10, iconByDate = map);
		}).catch(reason => {
			$$invalidate(10, iconByDate = undefined);
		});
	}

	const dialIcon = L.divIcon({
		className: 'dial',
		iconAnchor: [15, 15],
		iconSize: [30, 30]
	});

	const dialMarker = L.marker({ lat: 0, lng: 0 }, { icon: dialIcon, draggable: true });

	dialMarker.on('drag', evt => {
		setPosition(dialMarker.getLatLng(), true);
	});

	dialMarker.on('dragend', evt => {
		setPosition(dialMarker.getLatLng());
	});

	let zuluMode = store.get('zuluMode');
	var dialDiv;
	var dial;

	function updateMarker() {
		if (mounted) {
			dialMarker.addTo(map);
			dialMarker.setLatLng({ lat: pos?.lat ?? 0, lng: pos?.lon ?? 0 });
			L.DomUtil.addClass(dialMarker._icon, "sun-position-dial");
			dialDiv = document.getElementsByClassName('dial').item(0);

			if (!dial) {
				$$invalidate(15, dial = new SunDial({
						target: dialDiv,
						props: {
							sunrisePos,
							sunsetPos,
							moonrisePos,
							moonsetPos,
							sunPos,
							moonPos
						}
					}));
			}
		}
	}

	const onopen = params => {
		if (setPosition(params)) return;
		if (setPosition(store.get('pickerLocation'))) return;
		const mapCenter = map.getCenter();
		setPosition({ lat: mapCenter.lat, lon: mapCenter.lng });
	};

	onMount(() => {
		mounted = true;
		singleclick.on(config.name, setPosition);
		store.on('timestamp', changeTime);
		store.on('radarTimestamp', changeTime);
		store.on('satelliteTimestamp', changeTime);
		store.on('radsatTimestamp', changeTime);
		store.on('product', setModel);
	});

	onDestroy(() => {
		singleclick.off(config.name, setPosition);
		store.off('timestamp', changeTime);
		store.off('radarTimestamp', changeTime);
		store.off('satelliteTimestamp', changeTime);
		store.off('radsatTimestamp', changeTime);
		store.off('product', setModel);
		mounted = false;
		dialMarker.remove();
		dialDiv = null;

		if (isMobileOrTablet) {
			document.getElementsByClassName("timecode")[0].removeChild(customTimecodeElement);
		}
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	const setTab_handler = tab => $$invalidate(7, active_mobile_tab = tab.detail);

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*pos*/ 2) {
			$$invalidate(6, timezone = tzlookup(pos.lat, pos.lon));
		}

		if ($$self.$$.dirty[0] & /*time, timezone*/ 65) {
			updateTimecodeElement(time, timezone, zuluMode);
		}

		if ($$self.$$.dirty[0] & /*time, pos*/ 3) {
			$$invalidate(4, times = SunCalc.getTimes(time + 1000 * 60 * 5, pos.lat, pos.lon));
		}

		if ($$self.$$.dirty[0] & /*times, pos*/ 18) {
			$$invalidate(22, sunrisePos = !isNaN(times.sunrise.getTime())
			? SunCalc.getPosition(times.sunrise, pos.lat, pos.lon)
			: undefined);
		}

		if ($$self.$$.dirty[0] & /*times, pos*/ 18) {
			$$invalidate(21, sunsetPos = !isNaN(times.sunset.getTime())
			? SunCalc.getPosition(times.sunset, pos.lat, pos.lon)
			: undefined);
		}

		if ($$self.$$.dirty[0] & /*times, pos*/ 18) {
			$$invalidate(20, moonTimes1 = SunCalc.getMoonTimes(times.nadir, pos.lat, pos.lon));
		}

		if ($$self.$$.dirty[0] & /*times*/ 16) {
			$$invalidate(19, nextNadir = new Date(times.nadir.getTime() + 24 * 60 * 60 * 1000));
		}

		if ($$self.$$.dirty[0] & /*nextNadir, pos*/ 524290) {
			$$invalidate(18, moonTimes2 = SunCalc.getMoonTimes(nextNadir, pos.lat, pos.lon));
		}

		if ($$self.$$.dirty[0] & /*moonTimes1, times, moonTimes2, nextNadir*/ 1835024) {
			$$invalidate(2, moonTimes = {
				rise: moonTimes1.rise >= times.nadir
				? moonTimes1.rise
				: moonTimes2.rise <= nextNadir
					? moonTimes2.rise
					: undefined,
				set: moonTimes1.set >= times.nadir
				? moonTimes1.set
				: moonTimes2.set <= nextNadir ? moonTimes2.set : undefined
			});
		}

		if ($$self.$$.dirty[0] & /*moonTimes, pos*/ 6) {
			$$invalidate(17, moonrisePos = moonTimes.rise
			? SunCalc.getMoonPosition(moonTimes.rise, pos.lat, pos.lon)
			: undefined);
		}

		if ($$self.$$.dirty[0] & /*moonTimes, pos*/ 6) {
			$$invalidate(16, moonsetPos = moonTimes.set
			? SunCalc.getMoonPosition(moonTimes.set, pos.lat, pos.lon)
			: undefined);
		}

		if ($$self.$$.dirty[0] & /*time, pos*/ 3) {
			$$invalidate(5, sunPos = SunCalc.getPosition(time, pos.lat, pos.lon));
		}

		if ($$self.$$.dirty[0] & /*time, pos*/ 3) {
			$$invalidate(3, moonPos = SunCalc.getMoonPosition(time, pos.lat, pos.lon));
		}

		if ($$self.$$.dirty[0] & /*dial, sunrisePos, sunsetPos, moonrisePos, moonsetPos, sunPos, moonPos*/ 6520872) {
			dial?.$set({
				sunrisePos,
				sunsetPos,
				moonrisePos,
				moonsetPos,
				sunPos,
				moonPos
			});
		}

		if ($$self.$$.dirty[0] & /*times, pos*/ 18) {
			$$invalidate(12, noonAltitude = SunCalc.getPosition(times.solarNoon, pos.lat, pos.lon).altitude);
		}

		if ($$self.$$.dirty[0] & /*time*/ 1) {
			$$invalidate(11, moonIllumination = SunCalc.getMoonIllumination(time));
		}
	};

	return [
		time,
		pos,
		moonTimes,
		moonPos,
		times,
		sunPos,
		timezone,
		active_mobile_tab,
		reverseName,
		reverseNameOutdated,
		iconByDate,
		moonIllumination,
		noonAltitude,
		zuluMode,
		onopen,
		dial,
		moonsetPos,
		moonrisePos,
		moonTimes2,
		nextNadir,
		moonTimes1,
		sunsetPos,
		sunrisePos,
		click_handler,
		setTab_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 14 }, add_css, [-1, -1]);
	}

	get onopen() {
		return this.$$.ctx[14];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
