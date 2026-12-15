const __pluginConfig =  {
  "name": "windy-plugin-astronomy-seeing",
  "version": "1.2.0",
  "icon": "🔭",
  "title": "Astro Seeing & Transparency",
  "description": "Professional astrophotography decision-making engine based on atmospheric and astronomical conditions.",
  "author": "Edgar Lopez",
  "repository": "https://github.com/coderGo93/windy-plugin-astronomy-seeing",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/astronomy-seeing",
  "private": false,
  "built": 1769987587569,
  "builtReadable": "2026-02-01T23:13:07.569Z",
  "screenshot": "screenshot.png"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import picker from '@windy/picker';
const picker = W.picker;

// transformCode: import { getMeteogramForecastData, getPointForecastData } from '@windy/fetch';
const { getMeteogramForecastData, getPointForecastData } = W.fetch;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;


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

/** @returns {number} */
function to_number(value) {
	return value === '' ? null : +value;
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
function set_input_value(input, value) {
	input.value = value == null ? '' : value;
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
function select_option(select, value, mounting) {
	for (let i = 0; i < select.options.length; i += 1) {
		const option = select.options[i];
		if (option.__value === value) {
			option.selected = true;
			return;
		}
	}
	if (!mounting || value !== undefined) {
		select.selectedIndex = -1; // no option should be selected
	}
}

function select_value(select) {
	const selected_option = select.querySelector(':checked');
	return selected_option && selected_option.__value;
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

// TODO figure out if we still want to support
// shorthand events, or if we want to implement
// a real bubbling mechanism
/**
 * @param component
 * @param event
 * @returns {void}
 */
function bubble(component, event) {
	const callbacks = component.$$.callbacks[event.type];
	if (callbacks) {
		// @ts-ignore
		callbacks.slice().forEach((fn) => fn.call(this, event));
	}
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

var suncalc = {exports: {}};

/*
 (c) 2011-2015, Vladimir Agafonkin
 SunCalc is a JavaScript library for calculating sun/moon position and light phases.
 https://github.com/mourner/suncalc
*/

(function (module, exports$1) {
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

const config = {
    title: 'Astro Seeing & Transparency'};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1x2q7q2", ".astro-plugin.svelte-1x2q7q2.svelte-1x2q7q2{padding:15px;width:100%;max-width:400px;margin:0 auto;position:relative;box-sizing:border-box}.help-section.svelte-1x2q7q2.svelte-1x2q7q2{text-align:right;margin-bottom:15px}.help-btn.svelte-1x2q7q2.svelte-1x2q7q2{background:#333;color:#fff;border:none;border-radius:20px;padding:8px 15px;font-size:12px;cursor:pointer;transition:background 0.3s}.help-btn.svelte-1x2q7q2.svelte-1x2q7q2:hover{background:#007acc}.help-overlay.svelte-1x2q7q2.svelte-1x2q7q2{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0, 0, 0, 0.8);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px}.help-modal.svelte-1x2q7q2.svelte-1x2q7q2{background:#2a2a2a;border-radius:12px;max-width:500px;max-height:80vh;overflow-y:auto;border:2px solid #007acc;box-shadow:0 10px 30px rgba(0, 0, 0, 0.5)}.help-header.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;justify-content:space-between;align-items:center;padding:20px 25px 15px;border-bottom:1px solid #333}.help-header.svelte-1x2q7q2 h3.svelte-1x2q7q2{color:#fff;margin:0;font-size:18px}.help-close.svelte-1x2q7q2.svelte-1x2q7q2{background:none;border:none;color:#fff;font-size:24px;cursor:pointer;padding:0;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:50%;transition:background 0.3s}.help-close.svelte-1x2q7q2.svelte-1x2q7q2:hover{background:#ff0000}.help-content.svelte-1x2q7q2.svelte-1x2q7q2{padding:20px 25px}.help-item.svelte-1x2q7q2.svelte-1x2q7q2{margin-bottom:15px;color:#fff;line-height:1.4;font-size:13px}.help-item.svelte-1x2q7q2 strong.svelte-1x2q7q2{color:#007acc;display:block;margin-bottom:5px}.help-item.svelte-1x2q7q2.svelte-1x2q7q2:last-child{margin-bottom:0}.mode-selector.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;margin-bottom:20px;border-radius:8px;overflow:hidden;border:2px solid #333}.mode-btn.svelte-1x2q7q2.svelte-1x2q7q2{flex:1;padding:12px 20px;background:#2a2a2a;color:#fff;border:none;cursor:pointer;font-weight:bold;transition:background 0.3s}.mode-btn.svelte-1x2q7q2.svelte-1x2q7q2:hover{background:#3a3a3a}.mode-btn.active.svelte-1x2q7q2.svelte-1x2q7q2{background:#007acc}.dso-subcategory.svelte-1x2q7q2.svelte-1x2q7q2{margin-bottom:20px;text-align:center}.dso-subcategory.svelte-1x2q7q2 label.svelte-1x2q7q2{display:block;margin-bottom:8px;color:#fff;font-weight:bold;font-size:14px}.dso-subcategory.svelte-1x2q7q2 select.svelte-1x2q7q2{width:100%;padding:10px;background:#2a2a2a;color:#fff;border:2px solid #333;border-radius:6px;font-size:14px;cursor:pointer}.dso-subcategory.svelte-1x2q7q2 select.svelte-1x2q7q2:focus{outline:none;border-color:#007acc}.dso-subcategory.svelte-1x2q7q2 select option.svelte-1x2q7q2{background:#2a2a2a;color:#fff}.focal-length-section.svelte-1x2q7q2.svelte-1x2q7q2{margin-bottom:30px;text-align:center}.focal-length-section.svelte-1x2q7q2 label.svelte-1x2q7q2{display:block;margin-bottom:10px;color:#fff;font-weight:bold}.score-gauge.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;justify-content:center;margin-bottom:30px}.gauge-circle.svelte-1x2q7q2.svelte-1x2q7q2{width:180px;height:180px;border-radius:50%;background:conic-gradient(from 0deg, #007acc calc(var(--percentage) * 1%), #333 0);position:relative;display:flex;align-items:center;justify-content:center}.gauge-circle.svelte-1x2q7q2.svelte-1x2q7q2::before{content:'';position:absolute;width:140px;height:140px;border-radius:50%;background:#1a1a1a}.gauge-content.svelte-1x2q7q2.svelte-1x2q7q2{position:relative;z-index:1;text-align:center}.score-number.svelte-1x2q7q2.svelte-1x2q7q2{font-size:36px;font-weight:bold;color:#fff;margin-bottom:2px}.trend-simple.svelte-1x2q7q2.svelte-1x2q7q2{font-size:12px;font-weight:500;margin-bottom:5px;padding:2px 8px;border-radius:10px;display:inline-block}.trend-simple.improving.svelte-1x2q7q2.svelte-1x2q7q2{color:#4caf50;background:rgba(76, 175, 80, 0.15)}.trend-simple.worsening.svelte-1x2q7q2.svelte-1x2q7q2{color:#f44336;background:rgba(244, 67, 54, 0.15)}.trend-simple.stable.svelte-1x2q7q2.svelte-1x2q7q2{color:#888;background:rgba(136, 136, 136, 0.15)}.feels-like-inline.svelte-1x2q7q2.svelte-1x2q7q2{font-size:12px;color:#aaa;margin-bottom:5px;display:flex;align-items:center;justify-content:center;gap:5px}.trend-mini.svelte-1x2q7q2.svelte-1x2q7q2{font-size:14px}.trend-mini.improving.svelte-1x2q7q2.svelte-1x2q7q2{color:#4caf50}.trend-mini.worsening.svelte-1x2q7q2.svelte-1x2q7q2{color:#f44336}.trend-mini.stable.svelte-1x2q7q2.svelte-1x2q7q2{color:#ffc107}.astro-status.svelte-1x2q7q2.svelte-1x2q7q2{font-size:14px;font-weight:bold;text-transform:uppercase}.astro-status.excellent.svelte-1x2q7q2.svelte-1x2q7q2{color:#00ff00}.astro-status.good.svelte-1x2q7q2.svelte-1x2q7q2{color:#90ee90}.astro-status.fair.svelte-1x2q7q2.svelte-1x2q7q2{color:#ffff00}.astro-status.poor.svelte-1x2q7q2.svelte-1x2q7q2{color:#ffa500}.astro-status.terrible.svelte-1x2q7q2.svelte-1x2q7q2{color:#ff0000}.metrics-grid.svelte-1x2q7q2.svelte-1x2q7q2{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:20px}.metric-card.svelte-1x2q7q2.svelte-1x2q7q2{background:#2a2a2a;padding:15px;border-radius:8px;text-align:center;border:2px solid transparent}.metric-card.dew-warning.svelte-1x2q7q2.svelte-1x2q7q2{border-color:#ff0000;animation:svelte-1x2q7q2-pulse 2s infinite}.metric-card.svelte-1x2q7q2 .metric-label.svelte-1x2q7q2{color:#aaa;font-size:12px;margin-bottom:5px;text-transform:uppercase}.metric-card.svelte-1x2q7q2 .metric-value.svelte-1x2q7q2{font-size:18px;font-weight:bold}.metric-card.svelte-1x2q7q2 .metric-value.good.svelte-1x2q7q2{color:#00ff00}.metric-card.svelte-1x2q7q2 .metric-value.fair.svelte-1x2q7q2{color:#ffff00}.metric-card.svelte-1x2q7q2 .metric-value.poor.svelte-1x2q7q2{color:#ff0000}@keyframes svelte-1x2q7q2-pulse{0%,100%{opacity:1}50%{opacity:0.5}}.diagnostics-toggle.svelte-1x2q7q2.svelte-1x2q7q2{margin-bottom:15px}.forecast-toggle.svelte-1x2q7q2.svelte-1x2q7q2{margin-bottom:15px}.toggle-btn.svelte-1x2q7q2.svelte-1x2q7q2{width:100%;padding:12px;background:#333;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;text-align:left}.toggle-btn.svelte-1x2q7q2.svelte-1x2q7q2:hover{background:#444}.diagnostics-panel.svelte-1x2q7q2.svelte-1x2q7q2{background:#2a2a2a;border-radius:8px;padding:15px}.diagnostic-row.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #333;color:#fff}.diagnostic-row.svelte-1x2q7q2.svelte-1x2q7q2:last-child{border-bottom:none}.diagnostic-row.svelte-1x2q7q2 span.svelte-1x2q7q2:first-child{color:#aaa;font-size:13px}.diagnostic-row.svelte-1x2q7q2 span.svelte-1x2q7q2:last-child{font-weight:bold;font-size:13px}.diag-section.svelte-1x2q7q2.svelte-1x2q7q2{margin-bottom:20px}.diag-section.svelte-1x2q7q2.svelte-1x2q7q2:last-child{margin-bottom:0}.diag-header.svelte-1x2q7q2.svelte-1x2q7q2{background:#007acc;color:#fff;padding:8px 12px;font-weight:bold;font-size:14px;border-radius:4px;margin-bottom:10px;text-transform:uppercase;letter-spacing:0.5px}.good-value.svelte-1x2q7q2.svelte-1x2q7q2{color:#00ff00 !important}.fair-value.svelte-1x2q7q2.svelte-1x2q7q2{color:#ffff00 !important}.poor-value.svelte-1x2q7q2.svelte-1x2q7q2{color:#ff6666 !important}.forecast-panel.svelte-1x2q7q2.svelte-1x2q7q2{background:#2a2a2a;border-radius:8px;padding:15px;margin-top:0}.forecast-header.svelte-1x2q7q2.svelte-1x2q7q2{display:grid;grid-template-columns:2fr 1fr 1fr 3fr;gap:10px;padding:10px 0;border-bottom:2px solid #007acc;margin-bottom:10px;font-weight:bold;color:#fff;font-size:12px;text-transform:uppercase}.forecast-day.svelte-1x2q7q2.svelte-1x2q7q2{display:grid;grid-template-columns:2fr 1fr 1fr 3fr;gap:10px;padding:12px 0;border-bottom:1px solid #333;color:#fff;transition:background 0.3s}.forecast-day.svelte-1x2q7q2.svelte-1x2q7q2:last-child{border-bottom:none}.forecast-day.svelte-1x2q7q2.svelte-1x2q7q2:hover{background:rgba(255, 255, 255, 0.05)}.forecast-day.good-day.svelte-1x2q7q2.svelte-1x2q7q2{border-left:4px solid #00ff00;padding-left:8px}.forecast-day.fair-day.svelte-1x2q7q2.svelte-1x2q7q2{border-left:4px solid #ffff00;padding-left:8px}.forecast-day.poor-day.svelte-1x2q7q2.svelte-1x2q7q2{border-left:4px solid #ff0000;padding-left:8px}.forecast-date.svelte-1x2q7q2.svelte-1x2q7q2{font-weight:bold;color:#fff}.forecast-score.svelte-1x2q7q2.svelte-1x2q7q2{font-weight:bold;font-size:16px}.forecast-moon.svelte-1x2q7q2.svelte-1x2q7q2{color:#ccc}.forecast-status.svelte-1x2q7q2.svelte-1x2q7q2{font-size:11px;text-transform:uppercase;font-weight:bold}.forecast-window.svelte-1x2q7q2.svelte-1x2q7q2{font-size:11px;line-height:1.2}.window-info.svelte-1x2q7q2.svelte-1x2q7q2{color:#aaa;font-size:9px}.no-window.svelte-1x2q7q2.svelte-1x2q7q2{color:#666;font-style:italic}.hourly-toggle.svelte-1x2q7q2.svelte-1x2q7q2{margin-bottom:15px}.hourly-panel.svelte-1x2q7q2.svelte-1x2q7q2{background:#2a2a2a;border-radius:8px;padding:15px;margin-top:0;max-height:400px;overflow-y:auto}.hourly-header.svelte-1x2q7q2.svelte-1x2q7q2{display:grid;grid-template-columns:1fr 1fr 2fr 1fr;gap:10px;padding:10px 0;border-bottom:2px solid #007acc;margin-bottom:10px;font-weight:bold;color:#fff;font-size:12px;text-transform:uppercase;position:sticky;top:0;background:#2a2a2a;z-index:1}.hourly-row.svelte-1x2q7q2.svelte-1x2q7q2{display:grid;grid-template-columns:1fr 1fr 2fr 1fr;gap:10px;padding:8px 0;border-bottom:1px solid #333;color:#fff;transition:background 0.3s;font-size:12px}.hourly-row.svelte-1x2q7q2.svelte-1x2q7q2:last-child{border-bottom:none}.hourly-row.svelte-1x2q7q2.svelte-1x2q7q2:hover{background:rgba(255, 255, 255, 0.05)}.hourly-row.good-hour.svelte-1x2q7q2.svelte-1x2q7q2{border-left:3px solid #00ff00;padding-left:7px;background:rgba(0, 255, 0, 0.05)}.hourly-row.poor-hour.svelte-1x2q7q2.svelte-1x2q7q2{border-left:3px solid transparent;padding-left:7px}.hourly-time.svelte-1x2q7q2.svelte-1x2q7q2{font-weight:bold;color:#fff}.hourly-score.svelte-1x2q7q2.svelte-1x2q7q2{font-weight:bold;font-size:14px}.hourly-status.svelte-1x2q7q2.svelte-1x2q7q2{font-size:10px;text-transform:uppercase;font-weight:bold}.hourly-conditions.svelte-1x2q7q2.svelte-1x2q7q2{color:#aaa;text-align:center}.help-glossary.svelte-1x2q7q2.svelte-1x2q7q2{background:#2a2a2a;padding:8px;border-radius:6px;margin-bottom:8px;border:1px solid #444}.help-item.svelte-1x2q7q2.svelte-1x2q7q2{font-size:11px;color:#ccc;margin-bottom:4px;line-height:1.3}.help-item.svelte-1x2q7q2 strong.svelte-1x2q7q2{color:#fff;font-weight:600}.score-reasons.svelte-1x2q7q2.svelte-1x2q7q2{margin-top:8px;width:100%;display:flex;flex-direction:column;align-items:center;gap:2px}.reason-item.svelte-1x2q7q2.svelte-1x2q7q2{font-size:11px;color:#ffcccc;background:rgba(255, 0, 0, 0.2);padding:2px 6px;border-radius:4px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}.diag-header.svelte-1x2q7q2.svelte-1x2q7q2{font-size:12px;text-transform:uppercase;color:#e6e6e6;margin-bottom:10px;padding-bottom:4px;border-bottom:1px solid #555;cursor:pointer;text-decoration:underline dotted #999;display:flex;justify-content:space-between;font-weight:600}.diag-header.svelte-1x2q7q2.svelte-1x2q7q2:hover{color:#ffffff;text-decoration-color:#fff}.best-nearby-indicator.svelte-1x2q7q2.svelte-1x2q7q2{background:linear-gradient(135deg, rgba(0, 122, 204, 0.15), rgba(0, 180, 120, 0.15));border:1px solid rgba(0, 122, 204, 0.4);border-radius:10px;padding:12px 15px;margin-bottom:15px;display:flex;flex-wrap:wrap;align-items:center;gap:10px}.nearby-label.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;align-items:center;gap:6px;font-size:12px;color:#aaa}.nearby-icon.svelte-1x2q7q2.svelte-1x2q7q2{font-size:16px}.nearby-value.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;align-items:center;gap:8px}.nearby-score.svelte-1x2q7q2.svelte-1x2q7q2{font-weight:bold;font-size:16px}.nearby-time.svelte-1x2q7q2.svelte-1x2q7q2{font-size:12px;color:#888}.trend-indicator.svelte-1x2q7q2.svelte-1x2q7q2{margin-left:auto;padding:4px 10px;border-radius:12px;font-size:11px;font-weight:600;display:flex;align-items:center;gap:4px}.trend-indicator.improving.svelte-1x2q7q2.svelte-1x2q7q2{background:rgba(76, 175, 80, 0.25);color:#4caf50;border:1px solid rgba(76, 175, 80, 0.4)}.trend-indicator.worsening.svelte-1x2q7q2.svelte-1x2q7q2{background:rgba(244, 67, 54, 0.25);color:#f44336;border:1px solid rgba(244, 67, 54, 0.4)}.trend-indicator.stable.svelte-1x2q7q2.svelte-1x2q7q2{background:rgba(255, 193, 7, 0.2);color:#ffc107;border:1px solid rgba(255, 193, 7, 0.3)}.trend-arrow.svelte-1x2q7q2.svelte-1x2q7q2{font-size:14px}.hourly-trend.svelte-1x2q7q2.svelte-1x2q7q2{font-size:12px;margin-left:4px}.hourly-trend.up.svelte-1x2q7q2.svelte-1x2q7q2{color:#4caf50}.hourly-trend.down.svelte-1x2q7q2.svelte-1x2q7q2{color:#f44336}.hourly-trend.stable.svelte-1x2q7q2.svelte-1x2q7q2{color:#888}.dual-score-container.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;align-items:stretch;justify-content:center;gap:8px;margin-bottom:15px;background:linear-gradient(135deg, rgba(40, 40, 50, 0.8), rgba(30, 30, 40, 0.9));border-radius:12px;padding:15px 10px;border:1px solid rgba(255, 255, 255, 0.1)}.dual-score-item.svelte-1x2q7q2.svelte-1x2q7q2{flex:1;text-align:center;padding:10px 8px;border-radius:10px;background:rgba(0, 0, 0, 0.2)}.dual-score-item.current.svelte-1x2q7q2.svelte-1x2q7q2{border:1px solid rgba(0, 122, 204, 0.4)}.dual-score-item.potential.svelte-1x2q7q2.svelte-1x2q7q2{border:1px solid rgba(0, 180, 120, 0.4);background:rgba(0, 180, 120, 0.05)}.dual-score-label.svelte-1x2q7q2.svelte-1x2q7q2{font-size:11px;color:#aaa;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:5px}.dual-score-value.svelte-1x2q7q2.svelte-1x2q7q2{font-size:28px;font-weight:bold;line-height:1.1}.dual-score-status.svelte-1x2q7q2.svelte-1x2q7q2,.dual-score-time.svelte-1x2q7q2.svelte-1x2q7q2{font-size:10px;color:#888;margin-top:4px}.dual-score-divider.svelte-1x2q7q2.svelte-1x2q7q2{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 5px;min-width:50px}.trend-arrow-big.svelte-1x2q7q2.svelte-1x2q7q2{font-size:24px;font-weight:bold;line-height:1}.trend-arrow-big.improving.svelte-1x2q7q2.svelte-1x2q7q2{color:#4caf50}.trend-arrow-big.worsening.svelte-1x2q7q2.svelte-1x2q7q2{color:#f44336}.trend-arrow-big.stable.svelte-1x2q7q2.svelte-1x2q7q2{color:#ffc107}.trend-label.svelte-1x2q7q2.svelte-1x2q7q2{font-size:9px;text-transform:uppercase;letter-spacing:0.3px;margin-top:4px}.trend-label.improving.svelte-1x2q7q2.svelte-1x2q7q2{color:#4caf50}.trend-label.worsening.svelte-1x2q7q2.svelte-1x2q7q2{color:#f44336}.trend-label.stable.svelte-1x2q7q2.svelte-1x2q7q2{color:#ffc107}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[109] = list[i];
	child_ctx[111] = i;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[112] = list[i];
	child_ctx[111] = i;
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[114] = list[i];
	return child_ctx;
}

// (21:8) {#if showHelp}
function create_if_block_23(ctx) {
	let div19;
	let div18;
	let div0;
	let h3;
	let t1;
	let button;
	let t3;
	let div17;
	let div1;
	let strong0;
	let t5;
	let t6_value = /*t*/ ctx[52]('helpScore') + "";
	let t6;
	let t7;
	let div3;
	let strong1;
	let t11;
	let div2;
	let t13;
	let div4;
	let strong2;
	let t15;
	let t16_value = /*t*/ ctx[52]('helpDSO') + "";
	let t16;
	let t17;
	let div5;
	let strong3;
	let t19;
	let t20_value = /*t*/ ctx[52]('helpPlanetary') + "";
	let t20;
	let t21;
	let div6;
	let strong4;
	let t23;
	let t24_value = /*t*/ ctx[52]('helpSeeing') + "";
	let t24;
	let t25;
	let div7;
	let strong5;
	let t27;
	let t28_value = /*t*/ ctx[52]('helpTransparency') + "";
	let t28;
	let t29;
	let div8;
	let strong6;
	let t31;
	let t32_value = /*t*/ ctx[52]('helpMoon') + "";
	let t32;
	let t33;
	let div10;
	let strong7;
	let t35;
	let t36_value = /*t*/ ctx[52]('helpEquipment') + "";
	let t36;
	let t37;
	let div9;
	let t50;
	let div11;
	let strong11;
	let t52;
	let t53_value = /*t*/ ctx[52]('helpWindows') + "";
	let t53;
	let t54;
	let div12;
	let strong12;
	let t58;
	let t59_value = /*t*/ ctx[52]('helpTrend') + "";
	let t59;
	let t60;
	let div16;
	let strong13;
	let t62;
	let div13;
	let t64;
	let div14;
	let t65_value = /*t*/ ctx[52]('author') + "";
	let t65;
	let t66;
	let strong14;
	let t68;
	let div15;
	let a;
	let mounted;
	let dispose;

	return {
		c() {
			div19 = element("div");
			div18 = element("div");
			div0 = element("div");
			h3 = element("h3");
			h3.textContent = `${/*t*/ ctx[52]('helpTitle')}`;
			t1 = space();
			button = element("button");
			button.textContent = "×";
			t3 = space();
			div17 = element("div");
			div1 = element("div");
			strong0 = element("strong");
			strong0.textContent = "📊 Score:";
			t5 = space();
			t6 = text(t6_value);
			t7 = space();
			div3 = element("div");
			strong1 = element("strong");
			strong1.textContent = `🧮 ${/*t*/ ctx[52]('glossaryCalculation')}:`;
			t11 = space();
			div2 = element("div");
			div2.textContent = `${/*t*/ ctx[52]('glossaryCalcDetails')}`;
			t13 = space();
			div4 = element("div");
			strong2 = element("strong");
			strong2.textContent = "🌌 DSO:";
			t15 = space();
			t16 = text(t16_value);
			t17 = space();
			div5 = element("div");
			strong3 = element("strong");
			strong3.textContent = "🪐 Planetary:";
			t19 = space();
			t20 = text(t20_value);
			t21 = space();
			div6 = element("div");
			strong4 = element("strong");
			strong4.textContent = "👁️ Seeing:";
			t23 = space();
			t24 = text(t24_value);
			t25 = space();
			div7 = element("div");
			strong5 = element("strong");
			strong5.textContent = "🌫️ Transparency:";
			t27 = space();
			t28 = text(t28_value);
			t29 = space();
			div8 = element("div");
			strong6 = element("strong");
			strong6.textContent = "🌙 Moon:";
			t31 = space();
			t32 = text(t32_value);
			t33 = space();
			div10 = element("div");
			strong7 = element("strong");
			strong7.textContent = "📷 Equipment:";
			t35 = space();
			t36 = text(t36_value);
			t37 = space();
			div9 = element("div");

			div9.innerHTML = `<em>Example (EdgeHD 8 + ASI2600):</em><br/> <span style="font-size:0.9em; opacity:0.9; color:#eee;">(Set Pixel: 3.76µm, Aperture: 203mm)</span><br/>
                                • Native (2032mm): <strong class="svelte-1x2q7q2">0.38&quot;/px</strong> (Needs perfect seeing)<br/>
                                • Reducer 0.7x (1422mm): <strong class="svelte-1x2q7q2">0.55&quot;/px</strong> (Needs good
                                seeing)<br/>
                                • Hyperstar (400mm): <strong class="svelte-1x2q7q2">1.94&quot;/px</strong> (Forgiving)`;

			t50 = space();
			div11 = element("div");
			strong11 = element("strong");
			strong11.textContent = "⏰ Windows:";
			t52 = space();
			t53 = text(t53_value);
			t54 = space();
			div12 = element("div");
			strong12 = element("strong");
			strong12.textContent = `↗↘→ ${/*t*/ ctx[52]('trend')}:`;
			t58 = space();
			t59 = text(t59_value);
			t60 = space();
			div16 = element("div");
			strong13 = element("strong");
			strong13.textContent = `${/*t*/ ctx[52]('aboutTitle')}`;
			t62 = space();
			div13 = element("div");
			div13.textContent = `${/*t*/ ctx[52]('aboutDesc')}`;
			t64 = space();
			div14 = element("div");
			t65 = text(t65_value);
			t66 = text(": ");
			strong14 = element("strong");
			strong14.textContent = "Edgar Lopez";
			t68 = space();
			div15 = element("div");
			a = element("a");
			a.textContent = `🔗 ${/*t*/ ctx[52]('visitRepo')}`;
			attr(h3, "class", "svelte-1x2q7q2");
			attr(button, "class", "help-close svelte-1x2q7q2");
			attr(div0, "class", "help-header svelte-1x2q7q2");
			attr(strong0, "class", "svelte-1x2q7q2");
			attr(div1, "class", "help-item svelte-1x2q7q2");
			attr(strong1, "class", "svelte-1x2q7q2");
			set_style(div2, "margin-top", "2px");
			set_style(div2, "font-size", "0.9em");
			set_style(div2, "opacity", "0.85");
			set_style(div2, "line-height", "1.3");
			attr(div3, "class", "help-item svelte-1x2q7q2");
			attr(strong2, "class", "svelte-1x2q7q2");
			attr(div4, "class", "help-item svelte-1x2q7q2");
			attr(strong3, "class", "svelte-1x2q7q2");
			attr(div5, "class", "help-item svelte-1x2q7q2");
			attr(strong4, "class", "svelte-1x2q7q2");
			attr(div6, "class", "help-item svelte-1x2q7q2");
			attr(strong5, "class", "svelte-1x2q7q2");
			attr(div7, "class", "help-item svelte-1x2q7q2");
			attr(strong6, "class", "svelte-1x2q7q2");
			attr(div8, "class", "help-item svelte-1x2q7q2");
			attr(strong7, "class", "svelte-1x2q7q2");
			set_style(div9, "margin-top", "5px");
			set_style(div9, "font-size", "0.85em");
			set_style(div9, "opacity", "0.8");
			set_style(div9, "border-left", "2px solid #ed5");
			set_style(div9, "padding-left", "5px");
			attr(div10, "class", "help-item svelte-1x2q7q2");
			attr(strong11, "class", "svelte-1x2q7q2");
			attr(div11, "class", "help-item svelte-1x2q7q2");
			attr(strong12, "class", "svelte-1x2q7q2");
			attr(div12, "class", "help-item svelte-1x2q7q2");
			set_style(strong13, "font-size", "1.1em");
			set_style(strong13, "color", "#ffd700");
			attr(strong13, "class", "svelte-1x2q7q2");
			set_style(div13, "font-size", "0.9em");
			set_style(div13, "opacity", "0.8");
			set_style(div13, "margin-bottom", "5px");
			attr(strong14, "class", "svelte-1x2q7q2");
			set_style(div14, "font-size", "0.9em");
			attr(a, "href", "https://github.com/coderGo93/windy-plugin-astronomy-seeing");
			attr(a, "target", "_blank");
			set_style(a, "color", "#4da6ff");
			set_style(a, "text-decoration", "none");
			set_style(div15, "margin-top", "5px");
			attr(div16, "class", "help-item help-about svelte-1x2q7q2");
			set_style(div16, "margin-top", "15px");
			set_style(div16, "border-top", "1px solid rgba(255,255,255,0.2)");
			set_style(div16, "padding-top", "10px");
			attr(div17, "class", "help-content svelte-1x2q7q2");
			attr(div18, "class", "help-modal svelte-1x2q7q2");
			attr(div19, "class", "help-overlay svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div19, anchor);
			append(div19, div18);
			append(div18, div0);
			append(div0, h3);
			append(div0, t1);
			append(div0, button);
			append(div18, t3);
			append(div18, div17);
			append(div17, div1);
			append(div1, strong0);
			append(div1, t5);
			append(div1, t6);
			append(div17, t7);
			append(div17, div3);
			append(div3, strong1);
			append(div3, t11);
			append(div3, div2);
			append(div17, t13);
			append(div17, div4);
			append(div4, strong2);
			append(div4, t15);
			append(div4, t16);
			append(div17, t17);
			append(div17, div5);
			append(div5, strong3);
			append(div5, t19);
			append(div5, t20);
			append(div17, t21);
			append(div17, div6);
			append(div6, strong4);
			append(div6, t23);
			append(div6, t24);
			append(div17, t25);
			append(div17, div7);
			append(div7, strong5);
			append(div7, t27);
			append(div7, t28);
			append(div17, t29);
			append(div17, div8);
			append(div8, strong6);
			append(div8, t31);
			append(div8, t32);
			append(div17, t33);
			append(div17, div10);
			append(div10, strong7);
			append(div10, t35);
			append(div10, t36);
			append(div10, t37);
			append(div10, div9);
			append(div17, t50);
			append(div17, div11);
			append(div11, strong11);
			append(div11, t52);
			append(div11, t53);
			append(div17, t54);
			append(div17, div12);
			append(div12, strong12);
			append(div12, t58);
			append(div12, t59);
			append(div17, t60);
			append(div17, div16);
			append(div16, strong13);
			append(div16, t62);
			append(div16, div13);
			append(div16, t64);
			append(div16, div14);
			append(div14, t65);
			append(div14, t66);
			append(div14, strong14);
			append(div16, t68);
			append(div16, div15);
			append(div15, a);

			if (!mounted) {
				dispose = [
					listen(button, "click", /*click_handler_3*/ ctx[61]),
					listen(div18, "click", stop_propagation(/*click_handler*/ ctx[58])),
					listen(div19, "click", /*click_handler_4*/ ctx[62])
				];

				mounted = true;
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div19);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (136:8) {#if imagingMode === 'dso'}
function create_if_block_22(ctx) {
	let div;
	let label;
	let t2;
	let select;
	let option0;
	let option1;
	let option2;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			label = element("label");
			label.textContent = `${/*t*/ ctx[52]('dsoType')}:`;
			t2 = space();
			select = element("select");
			option0 = element("option");
			option0.textContent = `${/*t*/ ctx[52]('galaxies')}`;
			option1 = element("option");
			option1.textContent = `${/*t*/ ctx[52]('nebulae')}`;
			option2 = element("option");
			option2.textContent = `${/*t*/ ctx[52]('starClusters')}`;
			attr(label, "for", "dsoType");
			attr(label, "class", "svelte-1x2q7q2");
			option0.__value = "galaxy";
			set_input_value(option0, option0.__value);
			attr(option0, "class", "svelte-1x2q7q2");
			option1.__value = "nebula";
			set_input_value(option1, option1.__value);
			attr(option1, "class", "svelte-1x2q7q2");
			option2.__value = "cluster";
			set_input_value(option2, option2.__value);
			attr(option2, "class", "svelte-1x2q7q2");
			attr(select, "id", "dsoType");
			attr(select, "class", "svelte-1x2q7q2");
			if (/*dsoType*/ ctx[1] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[65].call(select));
			attr(div, "class", "dso-subcategory svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, label);
			append(div, t2);
			append(div, select);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			select_option(select, /*dsoType*/ ctx[1], true);

			if (!mounted) {
				dispose = listen(select, "change", /*select_change_handler*/ ctx[65]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*dsoType*/ 2) {
				select_option(select, /*dsoType*/ ctx[1]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			mounted = false;
			dispose();
		}
	};
}

// (208:24) {:else}
function create_else_block_2(ctx) {
	let t0;
	let t1_value = /*t*/ ctx[52]('stable') + "";
	let t1;

	return {
		c() {
			t0 = text("→ ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (206:63) 
function create_if_block_21(ctx) {
	let t0;
	let t1_value = /*t*/ ctx[52]('worsening') + "";
	let t1;

	return {
		c() {
			t0 = text("↘ ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (204:24) {#if currentTrend === 'improving'}
function create_if_block_20(ctx) {
	let t0;
	let t1_value = /*t*/ ctx[52]('improving') + "";
	let t1;

	return {
		c() {
			t0 = text("↗ ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (215:20) {#if scoreReasons.length > 0}
function create_if_block_19(ctx) {
	let div;
	let each_value_2 = ensure_array_like(/*scoreReasons*/ ctx[48].slice(0, 2));
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "score-reasons svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[1] & /*scoreReasons*/ 131072) {
				each_value_2 = ensure_array_like(/*scoreReasons*/ ctx[48].slice(0, 2));
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_2.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (217:28) {#each scoreReasons.slice(0, 2) as reason}
function create_each_block_2(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = `${/*reason*/ ctx[114]}`;
			attr(div, "class", "reason-item svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (261:8) {#if showDiagnostics}
function create_if_block_5(ctx) {
	let div45;
	let div4;
	let div0;
	let span0;
	let t2;
	let span1;
	let t3_value = (/*showLocationHelp*/ ctx[8] ? '▼' : '▶') + "";
	let t3;
	let t4;
	let t5;
	let div1;
	let span2;
	let t8;
	let span3;
	let t9_value = /*currentLat*/ ctx[39].toFixed(3) + "";
	let t9;
	let t10;
	let t11_value = /*currentLon*/ ctx[40].toFixed(3) + "";
	let t11;
	let t12;
	let t13;
	let div2;
	let span4;
	let t16;
	let span5;

	let t17_value = /*currentTime*/ ctx[41].toLocaleString('es-ES', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	}) + "";

	let t17;
	let t18;
	let div3;
	let span6;
	let t21;
	let span7;
	let t22_value = /*currentTime*/ ctx[41].toISOString().substring(11, 19) + "";
	let t22;
	let t23;
	let t24;
	let div11;
	let div5;
	let span8;
	let t27;
	let span9;
	let t28_value = (/*showAstroHelp*/ ctx[9] ? '▼' : '▶') + "";
	let t28;
	let t29;
	let t30;
	let div6;
	let span10;
	let t32;
	let span11;
	let t33_value = /*sunAltitude*/ ctx[33].toFixed(1) + "";
	let t33;
	let t34;
	let span11_class_value;
	let t35;
	let div7;
	let span12;
	let t37;
	let span13;
	let t38_value = /*getTwilightPhase*/ ctx[53](/*sunAltitude*/ ctx[33]) + "";
	let t38;
	let span13_class_value;
	let t39;
	let div8;
	let span14;
	let t41;
	let span15;
	let t42_value = /*moonAltitude*/ ctx[31].toFixed(1) + "";
	let t42;
	let t43;

	let t44_value = (/*moonAltitude*/ ctx[31] < 0
	? /*t*/ ctx[52]('belowHorizon')
	: /*t*/ ctx[52]('aboveHorizon')) + "";

	let t44;
	let t45;
	let div9;
	let span16;
	let t47;
	let span17;
	let t48_value = (/*moonIllumination*/ ctx[32] * 100).toFixed(1) + "";
	let t48;
	let t49;
	let t50;
	let div10;
	let span18;
	let t52;
	let span19;
	let t53_value = /*getMoonPhase*/ ctx[54](/*moonIllumination*/ ctx[32]) + "";
	let t53;
	let t54;
	let div19;
	let div12;
	let span20;
	let t56;
	let span21;
	let t57_value = (/*showConditionsHelp*/ ctx[7] ? '▼' : '▶') + "";
	let t57;
	let t58;
	let t59;
	let div13;
	let span22;
	let t61;
	let span23;
	let t62_value = /*formatWindSpeed*/ ctx[51](/*windSpeed250*/ ctx[15]) + "";
	let t62;
	let span23_class_value;
	let t63;
	let div14;
	let span24;
	let t65;
	let span25;
	let t66_value = getSeeingEstimate(/*windSpeed250*/ ctx[15]) + "";
	let t66;
	let t67;
	let span25_class_value;
	let t68;
	let div15;
	let span26;
	let t70;
	let span27;
	let t71_value = /*highClouds*/ ctx[18].toFixed(0) + "";
	let t71;
	let t72;
	let span27_class_value;
	let t73;
	let div16;
	let span28;
	let t75;
	let span29;
	let t76_value = /*midClouds*/ ctx[19].toFixed(0) + "";
	let t76;
	let t77;
	let span29_class_value;
	let t78;
	let div17;
	let span30;
	let t80;
	let span31;
	let t81_value = /*lowClouds*/ ctx[20].toFixed(0) + "";
	let t81;
	let t82;
	let span31_class_value;
	let t83;
	let div18;
	let span32;
	let t85;
	let span33;
	let t86_value = /*totalCloudCover*/ ctx[21].toFixed(0) + "";
	let t86;
	let t87;
	let span33_class_value;
	let t88;
	let div27;
	let div20;
	let span34;
	let t90;
	let span35;
	let t91_value = (/*showEnvironmentHelp*/ ctx[10] ? '▼' : '▶') + "";
	let t91;
	let t92;
	let t93;
	let div21;
	let span36;
	let t95;
	let span37;
	let t96_value = /*formatTemperature*/ ctx[50](/*temperature*/ ctx[22], true) + "";
	let t96;
	let t97;
	let div22;
	let span38;
	let t99;
	let span39;
	let t100_value = /*formatTemperature*/ ctx[50](/*dewPoint*/ ctx[23], true) + "";
	let t100;
	let t101;
	let div23;
	let span40;
	let t104;
	let span41;
	let t105_value = /*humidity*/ ctx[17].toFixed(0) + "";
	let t105;
	let t106;
	let span41_class_value;
	let t107;
	let div24;
	let span42;
	let t110;
	let span43;
	let t111_value = /*formatWindSpeed*/ ctx[51](/*windGusts*/ ctx[16]) + "";
	let t111;
	let span43_class_value;
	let t112;
	let div25;
	let span44;
	let t114;
	let span45;
	let t115_value = /*formatTemperature*/ ctx[50](/*temperature*/ ctx[22] - /*dewPoint*/ ctx[23]) + "";
	let t115;
	let span45_class_value;
	let t116;
	let div26;
	let span46;
	let t118;
	let span47;
	let t119_value = /*getDewFormationTime*/ ctx[55](/*temperature*/ ctx[22], /*dewPoint*/ ctx[23]) + "";
	let t119;
	let t120;
	let t121;
	let div32;
	let div28;
	let span48;
	let t123;
	let span49;
	let t124_value = (/*showAtmosphericHelp*/ ctx[6] ? '▼' : '▶') + "";
	let t124;
	let t125;
	let t126;
	let div29;
	let span50;
	let t128;
	let span51;
	let t129_value = /*thermalGradient*/ ctx[24].toFixed(2) + "";
	let t129;
	let t130;
	let small0;
	let t131;

	let t132_value = (/*thermalGradient*/ ctx[24] < 6.0
	? 'Stable'
	: /*thermalGradient*/ ctx[24] < 7.5
		? 'Moderate'
		: 'Unstable') + "";

	let t132;
	let t133;
	let span51_class_value;
	let t134;
	let div30;
	let span52;
	let t136;
	let span53;
	let t137_value = /*precipitableWater*/ ctx[25].toFixed(1) + "";
	let t137;
	let t138;
	let small1;
	let t139;

	let t140_value = (/*precipitableWater*/ ctx[25] < 10
	? 'Excellent'
	: /*precipitableWater*/ ctx[25] < 20 ? 'Good' : 'Poor') + "";

	let t140;
	let t141;
	let span53_class_value;
	let t142;
	let div31;
	let span54;
	let t144;
	let span55;
	let t145_value = /*stabilityIndex*/ ctx[26].toFixed(1) + "";
	let t145;
	let t146;
	let small2;
	let t147;

	let t148_value = (/*stabilityIndex*/ ctx[26] < 20
	? 'Stable'
	: /*stabilityIndex*/ ctx[26] < 30
		? 'Moderate'
		: 'Unstable') + "";

	let t148;
	let t149;
	let span55_class_value;
	let t150;
	let div38;
	let div33;
	let span56;
	let t153;
	let span57;
	let t154_value = (/*showEquipmentHelp*/ ctx[12] ? '▼' : '▶') + "";
	let t154;
	let t155;
	let t156;
	let div34;
	let span58;
	let t159;
	let span59;

	let t160_value = (/*dewRisk*/ ctx[38] === 'critical'
	? /*t*/ ctx[52]('required')
	: /*t*/ ctx[52]('recommended')) + "";

	let t160;
	let span59_class_value;
	let t161;
	let div35;
	let span60;
	let t164;
	let span61;

	let t165_value = (/*windSpeed250*/ ctx[15] > 40
	? /*t*/ ctx[52]('essential')
	: /*t*/ ctx[52]('standardOk')) + "";

	let t165;
	let span61_class_value;
	let t166;
	let div36;
	let span62;
	let t169;
	let span63;
	let t170_value = getRecommendedExposure(/*windSpeed250*/ ctx[15], /*focalLength*/ ctx[2]) + "";
	let t170;
	let t171;
	let div37;
	let span64;
	let t174;
	let span65;
	let t175_value = getOptimalFocalLength(/*windSpeed250*/ ctx[15]) + "";
	let t175;
	let t176;
	let div44;
	let div39;
	let span66;
	let t179;
	let span67;
	let t180_value = (/*showScoreHelp*/ ctx[13] ? '▼' : '▶') + "";
	let t180;
	let t181;
	let t182;
	let div40;
	let span68;
	let t185;
	let span69;
	let t186_value = Math.round(/*seeingScore*/ ctx[34]) + "";
	let t186;
	let t187;
	let span69_class_value;
	let t188;
	let div41;
	let span70;
	let t191;
	let span71;
	let t192_value = Math.round(/*transparencyScore*/ ctx[35]) + "";
	let t192;
	let t193;
	let span71_class_value;
	let t194;
	let div42;
	let span72;
	let t197;
	let span73;
	let t200;
	let div43;
	let span74;
	let t203;
	let span75;
	let t204_value = Math.round(/*overallScore*/ ctx[36]) + "";
	let t204;
	let t205;
	let span75_class_value;
	let mounted;
	let dispose;
	let if_block0 = /*showLocationHelp*/ ctx[8] && create_if_block_18(ctx);
	let if_block1 = /*showAstroHelp*/ ctx[9] && create_if_block_17();
	let if_block2 = /*showConditionsHelp*/ ctx[7] && create_if_block_16(ctx);
	let if_block3 = /*showEnvironmentHelp*/ ctx[10] && create_if_block_15(ctx);
	let if_block4 = /*hasAirQuality*/ ctx[30] && create_if_block_9(ctx);
	let if_block5 = /*showAtmosphericHelp*/ ctx[6] && create_if_block_8(ctx);
	let if_block6 = /*showEquipmentHelp*/ ctx[12] && create_if_block_7(ctx);
	let if_block7 = /*showScoreHelp*/ ctx[13] && create_if_block_6(ctx);

	return {
		c() {
			div45 = element("div");
			div4 = element("div");
			div0 = element("div");
			span0 = element("span");
			span0.textContent = `📍 ${/*t*/ ctx[52]('locationTime')}`;
			t2 = space();
			span1 = element("span");
			t3 = text(t3_value);
			t4 = space();
			if (if_block0) if_block0.c();
			t5 = space();
			div1 = element("div");
			span2 = element("span");
			span2.textContent = `${/*t*/ ctx[52]('coordinates')}:`;
			t8 = space();
			span3 = element("span");
			t9 = text(t9_value);
			t10 = text("°, ");
			t11 = text(t11_value);
			t12 = text("°");
			t13 = space();
			div2 = element("div");
			span4 = element("span");
			span4.textContent = `${/*t*/ ctx[52]('localTime')}:`;
			t16 = space();
			span5 = element("span");
			t17 = text(t17_value);
			t18 = space();
			div3 = element("div");
			span6 = element("span");
			span6.textContent = `${/*t*/ ctx[52]('utcTime')}:`;
			t21 = space();
			span7 = element("span");
			t22 = text(t22_value);
			t23 = text(" UTC");
			t24 = space();
			div11 = element("div");
			div5 = element("div");
			span8 = element("span");
			span8.textContent = `🌙 ${/*t*/ ctx[52]('astronomicalConditions')}`;
			t27 = space();
			span9 = element("span");
			t28 = text(t28_value);
			t29 = space();
			if (if_block1) if_block1.c();
			t30 = space();
			div6 = element("div");
			span10 = element("span");
			span10.textContent = "Sun Altitude:";
			t32 = space();
			span11 = element("span");
			t33 = text(t33_value);
			t34 = text("°");
			t35 = space();
			div7 = element("div");
			span12 = element("span");
			span12.textContent = "Twilight Phase:";
			t37 = space();
			span13 = element("span");
			t38 = text(t38_value);
			t39 = space();
			div8 = element("div");
			span14 = element("span");
			span14.textContent = "Moon Altitude:";
			t41 = space();
			span15 = element("span");
			t42 = text(t42_value);
			t43 = text("° ");
			t44 = text(t44_value);
			t45 = space();
			div9 = element("div");
			span16 = element("span");
			span16.textContent = "Moon Illumination:";
			t47 = space();
			span17 = element("span");
			t48 = text(t48_value);
			t49 = text("%");
			t50 = space();
			div10 = element("div");
			span18 = element("span");
			span18.textContent = "Moon Phase:";
			t52 = space();
			span19 = element("span");
			t53 = text(t53_value);
			t54 = space();
			div19 = element("div");
			div12 = element("div");
			span20 = element("span");
			span20.textContent = "🌤️ Atmospheric Conditions";
			t56 = space();
			span21 = element("span");
			t57 = text(t57_value);
			t58 = space();
			if (if_block2) if_block2.c();
			t59 = space();
			div13 = element("div");
			span22 = element("span");
			span22.textContent = "Jet Stream (250hPa):";
			t61 = space();
			span23 = element("span");
			t62 = text(t62_value);
			t63 = space();
			div14 = element("div");
			span24 = element("span");
			span24.textContent = "Seeing Estimate:";
			t65 = space();
			span25 = element("span");
			t66 = text(t66_value);
			t67 = text("\"");
			t68 = space();
			div15 = element("div");
			span26 = element("span");
			span26.textContent = "High Clouds:";
			t70 = space();
			span27 = element("span");
			t71 = text(t71_value);
			t72 = text("%");
			t73 = space();
			div16 = element("div");
			span28 = element("span");
			span28.textContent = "Mid Clouds:";
			t75 = space();
			span29 = element("span");
			t76 = text(t76_value);
			t77 = text("%");
			t78 = space();
			div17 = element("div");
			span30 = element("span");
			span30.textContent = "Low Clouds:";
			t80 = space();
			span31 = element("span");
			t81 = text(t81_value);
			t82 = text("%");
			t83 = space();
			div18 = element("div");
			span32 = element("span");
			span32.textContent = "Total Cloud Cover:";
			t85 = space();
			span33 = element("span");
			t86 = text(t86_value);
			t87 = text("%");
			t88 = space();
			div27 = element("div");
			div20 = element("div");
			span34 = element("span");
			span34.textContent = "🌡️ Environmental Conditions";
			t90 = space();
			span35 = element("span");
			t91 = text(t91_value);
			t92 = space();
			if (if_block3) if_block3.c();
			t93 = space();
			div21 = element("div");
			span36 = element("span");
			span36.textContent = "Temperature:";
			t95 = space();
			span37 = element("span");
			t96 = text(t96_value);
			t97 = space();
			div22 = element("div");
			span38 = element("span");
			span38.textContent = "Dew Point:";
			t99 = space();
			span39 = element("span");
			t100 = text(t100_value);
			t101 = space();
			div23 = element("div");
			span40 = element("span");
			span40.textContent = `${/*t*/ ctx[52]('humidity')}:`;
			t104 = space();
			span41 = element("span");
			t105 = text(t105_value);
			t106 = text("%");
			t107 = space();
			div24 = element("div");
			span42 = element("span");
			span42.textContent = `${/*t*/ ctx[52]('windGusts')}:`;
			t110 = space();
			span43 = element("span");
			t111 = text(t111_value);
			t112 = space();
			div25 = element("div");
			span44 = element("span");
			span44.textContent = "Dew Point Gap:";
			t114 = space();
			span45 = element("span");
			t115 = text(t115_value);
			t116 = space();
			div26 = element("div");
			span46 = element("span");
			span46.textContent = "Dew Formation Time:";
			t118 = space();
			span47 = element("span");
			t119 = text(t119_value);
			t120 = space();
			if (if_block4) if_block4.c();
			t121 = space();
			div32 = element("div");
			div28 = element("div");
			span48 = element("span");
			span48.textContent = "🔬 Advanced Atmospheric";
			t123 = space();
			span49 = element("span");
			t124 = text(t124_value);
			t125 = space();
			if (if_block5) if_block5.c();
			t126 = space();
			div29 = element("div");
			span50 = element("span");
			span50.textContent = "Thermal Gradient:";
			t128 = space();
			span51 = element("span");
			t129 = text(t129_value);
			t130 = text(" °C/km\n                            ");
			small0 = element("small");
			t131 = text("(");
			t132 = text(t132_value);
			t133 = text(")");
			t134 = space();
			div30 = element("div");
			span52 = element("span");
			span52.textContent = "Precipitable Water:";
			t136 = space();
			span53 = element("span");
			t137 = text(t137_value);
			t138 = text(" mm\n                            ");
			small1 = element("small");
			t139 = text("(");
			t140 = text(t140_value);
			t141 = text(" transparency)");
			t142 = space();
			div31 = element("div");
			span54 = element("span");
			span54.textContent = "Stability Index:";
			t144 = space();
			span55 = element("span");
			t145 = text(t145_value);
			t146 = space();
			small2 = element("small");
			t147 = text("(");
			t148 = text(t148_value);
			t149 = text(")");
			t150 = space();
			div38 = element("div");
			div33 = element("div");
			span56 = element("span");
			span56.textContent = `🔭 ${/*t*/ ctx[52]('equipmentRecommendations')}`;
			t153 = space();
			span57 = element("span");
			t154 = text(t154_value);
			t155 = space();
			if (if_block6) if_block6.c();
			t156 = space();
			div34 = element("div");
			span58 = element("span");
			span58.textContent = `${/*t*/ ctx[52]('dewHeater')}:`;
			t159 = space();
			span59 = element("span");
			t160 = text(t160_value);
			t161 = space();
			div35 = element("div");
			span60 = element("span");
			span60.textContent = `${/*t*/ ctx[52]('autoguiding')}:`;
			t164 = space();
			span61 = element("span");
			t165 = text(t165_value);
			t166 = space();
			div36 = element("div");
			span62 = element("span");
			span62.textContent = `${/*t*/ ctx[52]('exposureTime')}:`;
			t169 = space();
			span63 = element("span");
			t170 = text(t170_value);
			t171 = space();
			div37 = element("div");
			span64 = element("span");
			span64.textContent = `${/*t*/ ctx[52]('optimalFLRange')}:`;
			t174 = space();
			span65 = element("span");
			t175 = text(t175_value);
			t176 = space();
			div44 = element("div");
			div39 = element("div");
			span66 = element("span");
			span66.textContent = `📊 ${/*t*/ ctx[52]('scoreBreakdown')}`;
			t179 = space();
			span67 = element("span");
			t180 = text(t180_value);
			t181 = space();
			if (if_block7) if_block7.c();
			t182 = space();
			div40 = element("div");
			span68 = element("span");
			span68.textContent = `${/*t*/ ctx[52]('seeingScore')}:`;
			t185 = space();
			span69 = element("span");
			t186 = text(t186_value);
			t187 = text("%");
			t188 = space();
			div41 = element("div");
			span70 = element("span");
			span70.textContent = `${/*t*/ ctx[52]('transparencyScore')}:`;
			t191 = space();
			span71 = element("span");
			t192 = text(t192_value);
			t193 = text("%");
			t194 = space();
			div42 = element("div");
			span72 = element("span");
			span72.textContent = `${/*t*/ ctx[52]('moonImpact')}:`;
			t197 = space();
			span73 = element("span");
			span73.textContent = `${/*getMoonImpact*/ ctx[56]()}%`;
			t200 = space();
			div43 = element("div");
			span74 = element("span");
			span74.textContent = `${/*t*/ ctx[52]('overallScore')}:`;
			t203 = space();
			span75 = element("span");
			t204 = text(t204_value);
			t205 = text("%");
			attr(div0, "class", "diag-header svelte-1x2q7q2");
			attr(span2, "class", "svelte-1x2q7q2");
			attr(span3, "class", "svelte-1x2q7q2");
			attr(div1, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span4, "class", "svelte-1x2q7q2");
			attr(span5, "class", "svelte-1x2q7q2");
			attr(div2, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span6, "class", "svelte-1x2q7q2");
			attr(span7, "class", "svelte-1x2q7q2");
			attr(div3, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div4, "class", "diag-section svelte-1x2q7q2");
			attr(div5, "class", "diag-header svelte-1x2q7q2");
			attr(span10, "class", "svelte-1x2q7q2");

			attr(span11, "class", span11_class_value = "" + (null_to_empty(/*sunAltitude*/ ctx[33] < -18
			? 'good-value'
			: /*sunAltitude*/ ctx[33] < -12
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div6, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span12, "class", "svelte-1x2q7q2");
			attr(span13, "class", span13_class_value = "" + (null_to_empty(getTwilightClass(/*sunAltitude*/ ctx[33])) + " svelte-1x2q7q2"));
			attr(div7, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span14, "class", "svelte-1x2q7q2");
			attr(span15, "class", "svelte-1x2q7q2");
			attr(div8, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span16, "class", "svelte-1x2q7q2");
			attr(span17, "class", "svelte-1x2q7q2");
			attr(div9, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span18, "class", "svelte-1x2q7q2");
			attr(span19, "class", "svelte-1x2q7q2");
			attr(div10, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div11, "class", "diag-section svelte-1x2q7q2");
			attr(div12, "class", "diag-header svelte-1x2q7q2");
			attr(span22, "class", "svelte-1x2q7q2");

			attr(span23, "class", span23_class_value = "" + (null_to_empty(/*windSpeed250*/ ctx[15] < 30
			? 'good-value'
			: /*windSpeed250*/ ctx[15] < 60
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div13, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span24, "class", "svelte-1x2q7q2");
			attr(span25, "class", span25_class_value = "" + (null_to_empty(getSeeingClass(/*seeingScore*/ ctx[34])) + " svelte-1x2q7q2"));
			attr(div14, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span26, "class", "svelte-1x2q7q2");

			attr(span27, "class", span27_class_value = "" + (null_to_empty(/*highClouds*/ ctx[18] < 20
			? 'good-value'
			: /*highClouds*/ ctx[18] < 50
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div15, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span28, "class", "svelte-1x2q7q2");

			attr(span29, "class", span29_class_value = "" + (null_to_empty(/*midClouds*/ ctx[19] < 30
			? 'good-value'
			: /*midClouds*/ ctx[19] < 60 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"));

			attr(div16, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span30, "class", "svelte-1x2q7q2");

			attr(span31, "class", span31_class_value = "" + (null_to_empty(/*lowClouds*/ ctx[20] < 40
			? 'good-value'
			: /*lowClouds*/ ctx[20] < 70 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"));

			attr(div17, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span32, "class", "svelte-1x2q7q2");

			attr(span33, "class", span33_class_value = "" + (null_to_empty(/*totalCloudCover*/ ctx[21] < 20
			? 'good-value'
			: /*totalCloudCover*/ ctx[21] < 50
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div18, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div19, "class", "diag-section svelte-1x2q7q2");
			attr(div20, "class", "diag-header svelte-1x2q7q2");
			attr(span36, "class", "svelte-1x2q7q2");
			attr(span37, "class", "svelte-1x2q7q2");
			attr(div21, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span38, "class", "svelte-1x2q7q2");
			attr(span39, "class", "svelte-1x2q7q2");
			attr(div22, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span40, "class", "svelte-1x2q7q2");
			attr(span41, "class", span41_class_value = "" + (null_to_empty(/*humidity*/ ctx[17] < 85 ? 'good-value' : 'poor-value') + " svelte-1x2q7q2"));
			attr(div23, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span42, "class", "svelte-1x2q7q2");

			attr(span43, "class", span43_class_value = "" + (null_to_empty(/*windGusts*/ ctx[16] < 30
			? 'good-value'
			: /*windGusts*/ ctx[16] < 50 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"));

			attr(div24, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span44, "class", "svelte-1x2q7q2");

			attr(span45, "class", span45_class_value = "" + (null_to_empty(/*temperature*/ ctx[22] - /*dewPoint*/ ctx[23] > 5
			? 'good-value'
			: /*temperature*/ ctx[22] - /*dewPoint*/ ctx[23] > 2
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div25, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span46, "class", "svelte-1x2q7q2");
			attr(span47, "class", "svelte-1x2q7q2");
			attr(div26, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div27, "class", "diag-section svelte-1x2q7q2");
			attr(div28, "class", "diag-header svelte-1x2q7q2");
			attr(span50, "class", "svelte-1x2q7q2");

			attr(span51, "class", span51_class_value = "" + (null_to_empty(/*thermalGradient*/ ctx[24] < 6.0
			? 'good-value'
			: /*thermalGradient*/ ctx[24] < 7.0
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div29, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span52, "class", "svelte-1x2q7q2");

			attr(span53, "class", span53_class_value = "" + (null_to_empty(/*precipitableWater*/ ctx[25] < 10
			? 'good-value'
			: /*precipitableWater*/ ctx[25] < 20
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div30, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span54, "class", "svelte-1x2q7q2");

			attr(span55, "class", span55_class_value = "" + (null_to_empty(/*stabilityIndex*/ ctx[26] < 20
			? 'good-value'
			: /*stabilityIndex*/ ctx[26] < 30
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"));

			attr(div31, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div32, "class", "diag-section svelte-1x2q7q2");
			attr(div33, "class", "diag-header svelte-1x2q7q2");
			attr(span58, "class", "svelte-1x2q7q2");

			attr(span59, "class", span59_class_value = "" + (null_to_empty(/*dewRisk*/ ctx[38] === 'critical'
			? 'poor-value'
			: 'good-value') + " svelte-1x2q7q2"));

			attr(div34, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span60, "class", "svelte-1x2q7q2");

			attr(span61, "class", span61_class_value = "" + (null_to_empty(/*windSpeed250*/ ctx[15] > 40
			? 'poor-value'
			: 'good-value') + " svelte-1x2q7q2"));

			attr(div35, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span62, "class", "svelte-1x2q7q2");
			attr(span63, "class", "svelte-1x2q7q2");
			attr(div36, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span64, "class", "svelte-1x2q7q2");
			attr(span65, "class", "svelte-1x2q7q2");
			attr(div37, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div38, "class", "diag-section svelte-1x2q7q2");
			attr(div39, "class", "diag-header svelte-1x2q7q2");
			attr(span68, "class", "svelte-1x2q7q2");
			attr(span69, "class", span69_class_value = "" + (null_to_empty(getSeeingClass(/*seeingScore*/ ctx[34])) + " svelte-1x2q7q2"));
			attr(div40, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span70, "class", "svelte-1x2q7q2");
			attr(span71, "class", span71_class_value = "" + (null_to_empty(getTransparencyClass(/*transparencyScore*/ ctx[35])) + " svelte-1x2q7q2"));
			attr(div41, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span72, "class", "svelte-1x2q7q2");
			attr(span73, "class", "svelte-1x2q7q2");
			attr(div42, "class", "diagnostic-row svelte-1x2q7q2");
			attr(span74, "class", "svelte-1x2q7q2");
			attr(span75, "class", span75_class_value = "" + (null_to_empty(getStatusClass(/*overallScore*/ ctx[36])) + " svelte-1x2q7q2"));
			attr(div43, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div44, "class", "diag-section svelte-1x2q7q2");
			attr(div45, "class", "diagnostics-panel svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div45, anchor);
			append(div45, div4);
			append(div4, div0);
			append(div0, span0);
			append(div0, t2);
			append(div0, span1);
			append(span1, t3);
			append(div4, t4);
			if (if_block0) if_block0.m(div4, null);
			append(div4, t5);
			append(div4, div1);
			append(div1, span2);
			append(div1, t8);
			append(div1, span3);
			append(span3, t9);
			append(span3, t10);
			append(span3, t11);
			append(span3, t12);
			append(div4, t13);
			append(div4, div2);
			append(div2, span4);
			append(div2, t16);
			append(div2, span5);
			append(span5, t17);
			append(div4, t18);
			append(div4, div3);
			append(div3, span6);
			append(div3, t21);
			append(div3, span7);
			append(span7, t22);
			append(span7, t23);
			append(div45, t24);
			append(div45, div11);
			append(div11, div5);
			append(div5, span8);
			append(div5, t27);
			append(div5, span9);
			append(span9, t28);
			append(div11, t29);
			if (if_block1) if_block1.m(div11, null);
			append(div11, t30);
			append(div11, div6);
			append(div6, span10);
			append(div6, t32);
			append(div6, span11);
			append(span11, t33);
			append(span11, t34);
			append(div11, t35);
			append(div11, div7);
			append(div7, span12);
			append(div7, t37);
			append(div7, span13);
			append(span13, t38);
			append(div11, t39);
			append(div11, div8);
			append(div8, span14);
			append(div8, t41);
			append(div8, span15);
			append(span15, t42);
			append(span15, t43);
			append(span15, t44);
			append(div11, t45);
			append(div11, div9);
			append(div9, span16);
			append(div9, t47);
			append(div9, span17);
			append(span17, t48);
			append(span17, t49);
			append(div11, t50);
			append(div11, div10);
			append(div10, span18);
			append(div10, t52);
			append(div10, span19);
			append(span19, t53);
			append(div45, t54);
			append(div45, div19);
			append(div19, div12);
			append(div12, span20);
			append(div12, t56);
			append(div12, span21);
			append(span21, t57);
			append(div19, t58);
			if (if_block2) if_block2.m(div19, null);
			append(div19, t59);
			append(div19, div13);
			append(div13, span22);
			append(div13, t61);
			append(div13, span23);
			append(span23, t62);
			append(div19, t63);
			append(div19, div14);
			append(div14, span24);
			append(div14, t65);
			append(div14, span25);
			append(span25, t66);
			append(span25, t67);
			append(div19, t68);
			append(div19, div15);
			append(div15, span26);
			append(div15, t70);
			append(div15, span27);
			append(span27, t71);
			append(span27, t72);
			append(div19, t73);
			append(div19, div16);
			append(div16, span28);
			append(div16, t75);
			append(div16, span29);
			append(span29, t76);
			append(span29, t77);
			append(div19, t78);
			append(div19, div17);
			append(div17, span30);
			append(div17, t80);
			append(div17, span31);
			append(span31, t81);
			append(span31, t82);
			append(div19, t83);
			append(div19, div18);
			append(div18, span32);
			append(div18, t85);
			append(div18, span33);
			append(span33, t86);
			append(span33, t87);
			append(div45, t88);
			append(div45, div27);
			append(div27, div20);
			append(div20, span34);
			append(div20, t90);
			append(div20, span35);
			append(span35, t91);
			append(div27, t92);
			if (if_block3) if_block3.m(div27, null);
			append(div27, t93);
			append(div27, div21);
			append(div21, span36);
			append(div21, t95);
			append(div21, span37);
			append(span37, t96);
			append(div27, t97);
			append(div27, div22);
			append(div22, span38);
			append(div22, t99);
			append(div22, span39);
			append(span39, t100);
			append(div27, t101);
			append(div27, div23);
			append(div23, span40);
			append(div23, t104);
			append(div23, span41);
			append(span41, t105);
			append(span41, t106);
			append(div27, t107);
			append(div27, div24);
			append(div24, span42);
			append(div24, t110);
			append(div24, span43);
			append(span43, t111);
			append(div27, t112);
			append(div27, div25);
			append(div25, span44);
			append(div25, t114);
			append(div25, span45);
			append(span45, t115);
			append(div27, t116);
			append(div27, div26);
			append(div26, span46);
			append(div26, t118);
			append(div26, span47);
			append(span47, t119);
			append(div45, t120);
			if (if_block4) if_block4.m(div45, null);
			append(div45, t121);
			append(div45, div32);
			append(div32, div28);
			append(div28, span48);
			append(div28, t123);
			append(div28, span49);
			append(span49, t124);
			append(div32, t125);
			if (if_block5) if_block5.m(div32, null);
			append(div32, t126);
			append(div32, div29);
			append(div29, span50);
			append(div29, t128);
			append(div29, span51);
			append(span51, t129);
			append(span51, t130);
			append(span51, small0);
			append(small0, t131);
			append(small0, t132);
			append(small0, t133);
			append(div32, t134);
			append(div32, div30);
			append(div30, span52);
			append(div30, t136);
			append(div30, span53);
			append(span53, t137);
			append(span53, t138);
			append(span53, small1);
			append(small1, t139);
			append(small1, t140);
			append(small1, t141);
			append(div32, t142);
			append(div32, div31);
			append(div31, span54);
			append(div31, t144);
			append(div31, span55);
			append(span55, t145);
			append(span55, t146);
			append(span55, small2);
			append(small2, t147);
			append(small2, t148);
			append(small2, t149);
			append(div45, t150);
			append(div45, div38);
			append(div38, div33);
			append(div33, span56);
			append(div33, t153);
			append(div33, span57);
			append(span57, t154);
			append(div38, t155);
			if (if_block6) if_block6.m(div38, null);
			append(div38, t156);
			append(div38, div34);
			append(div34, span58);
			append(div34, t159);
			append(div34, span59);
			append(span59, t160);
			append(div38, t161);
			append(div38, div35);
			append(div35, span60);
			append(div35, t164);
			append(div35, span61);
			append(span61, t165);
			append(div38, t166);
			append(div38, div36);
			append(div36, span62);
			append(div36, t169);
			append(div36, span63);
			append(span63, t170);
			append(div38, t171);
			append(div38, div37);
			append(div37, span64);
			append(div37, t174);
			append(div37, span65);
			append(span65, t175);
			append(div45, t176);
			append(div45, div44);
			append(div44, div39);
			append(div39, span66);
			append(div39, t179);
			append(div39, span67);
			append(span67, t180);
			append(div44, t181);
			if (if_block7) if_block7.m(div44, null);
			append(div44, t182);
			append(div44, div40);
			append(div40, span68);
			append(div40, t185);
			append(div40, span69);
			append(span69, t186);
			append(span69, t187);
			append(div44, t188);
			append(div44, div41);
			append(div41, span70);
			append(div41, t191);
			append(div41, span71);
			append(span71, t192);
			append(span71, t193);
			append(div44, t194);
			append(div44, div42);
			append(div42, span72);
			append(div42, t197);
			append(div42, span73);
			append(div44, t200);
			append(div44, div43);
			append(div43, span74);
			append(div43, t203);
			append(div43, span75);
			append(span75, t204);
			append(span75, t205);

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*click_handler_8*/ ctx[70]),
					listen(div5, "click", /*click_handler_9*/ ctx[71]),
					listen(div12, "click", /*click_handler_10*/ ctx[72]),
					listen(div20, "click", /*click_handler_11*/ ctx[73]),
					listen(div28, "click", /*click_handler_13*/ ctx[75]),
					listen(div33, "click", /*click_handler_14*/ ctx[76]),
					listen(div39, "click", /*click_handler_15*/ ctx[77])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*showLocationHelp*/ 256 && t3_value !== (t3_value = (/*showLocationHelp*/ ctx[8] ? '▼' : '▶') + "")) set_data(t3, t3_value);

			if (/*showLocationHelp*/ ctx[8]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_18(ctx);
					if_block0.c();
					if_block0.m(div4, t5);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[1] & /*currentLat*/ 256 && t9_value !== (t9_value = /*currentLat*/ ctx[39].toFixed(3) + "")) set_data(t9, t9_value);
			if (dirty[1] & /*currentLon*/ 512 && t11_value !== (t11_value = /*currentLon*/ ctx[40].toFixed(3) + "")) set_data(t11, t11_value);

			if (dirty[1] & /*currentTime*/ 1024 && t17_value !== (t17_value = /*currentTime*/ ctx[41].toLocaleString('es-ES', {
				year: 'numeric',
				month: '2-digit',
				day: '2-digit',
				hour: '2-digit',
				minute: '2-digit'
			}) + "")) set_data(t17, t17_value);

			if (dirty[1] & /*currentTime*/ 1024 && t22_value !== (t22_value = /*currentTime*/ ctx[41].toISOString().substring(11, 19) + "")) set_data(t22, t22_value);
			if (dirty[0] & /*showAstroHelp*/ 512 && t28_value !== (t28_value = (/*showAstroHelp*/ ctx[9] ? '▼' : '▶') + "")) set_data(t28, t28_value);

			if (/*showAstroHelp*/ ctx[9]) {
				if (if_block1) ; else {
					if_block1 = create_if_block_17();
					if_block1.c();
					if_block1.m(div11, t30);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[1] & /*sunAltitude*/ 4 && t33_value !== (t33_value = /*sunAltitude*/ ctx[33].toFixed(1) + "")) set_data(t33, t33_value);

			if (dirty[1] & /*sunAltitude*/ 4 && span11_class_value !== (span11_class_value = "" + (null_to_empty(/*sunAltitude*/ ctx[33] < -18
			? 'good-value'
			: /*sunAltitude*/ ctx[33] < -12
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span11, "class", span11_class_value);
			}

			if (dirty[1] & /*sunAltitude*/ 4 && t38_value !== (t38_value = /*getTwilightPhase*/ ctx[53](/*sunAltitude*/ ctx[33]) + "")) set_data(t38, t38_value);

			if (dirty[1] & /*sunAltitude*/ 4 && span13_class_value !== (span13_class_value = "" + (null_to_empty(getTwilightClass(/*sunAltitude*/ ctx[33])) + " svelte-1x2q7q2"))) {
				attr(span13, "class", span13_class_value);
			}

			if (dirty[1] & /*moonAltitude*/ 1 && t42_value !== (t42_value = /*moonAltitude*/ ctx[31].toFixed(1) + "")) set_data(t42, t42_value);

			if (dirty[1] & /*moonAltitude*/ 1 && t44_value !== (t44_value = (/*moonAltitude*/ ctx[31] < 0
			? /*t*/ ctx[52]('belowHorizon')
			: /*t*/ ctx[52]('aboveHorizon')) + "")) set_data(t44, t44_value);

			if (dirty[1] & /*moonIllumination*/ 2 && t48_value !== (t48_value = (/*moonIllumination*/ ctx[32] * 100).toFixed(1) + "")) set_data(t48, t48_value);
			if (dirty[1] & /*moonIllumination*/ 2 && t53_value !== (t53_value = /*getMoonPhase*/ ctx[54](/*moonIllumination*/ ctx[32]) + "")) set_data(t53, t53_value);
			if (dirty[0] & /*showConditionsHelp*/ 128 && t57_value !== (t57_value = (/*showConditionsHelp*/ ctx[7] ? '▼' : '▶') + "")) set_data(t57, t57_value);

			if (/*showConditionsHelp*/ ctx[7]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_16(ctx);
					if_block2.c();
					if_block2.m(div19, t59);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*windSpeed250*/ 32768 && t62_value !== (t62_value = /*formatWindSpeed*/ ctx[51](/*windSpeed250*/ ctx[15]) + "")) set_data(t62, t62_value);

			if (dirty[0] & /*windSpeed250*/ 32768 && span23_class_value !== (span23_class_value = "" + (null_to_empty(/*windSpeed250*/ ctx[15] < 30
			? 'good-value'
			: /*windSpeed250*/ ctx[15] < 60
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span23, "class", span23_class_value);
			}

			if (dirty[0] & /*windSpeed250*/ 32768 && t66_value !== (t66_value = getSeeingEstimate(/*windSpeed250*/ ctx[15]) + "")) set_data(t66, t66_value);

			if (dirty[1] & /*seeingScore*/ 8 && span25_class_value !== (span25_class_value = "" + (null_to_empty(getSeeingClass(/*seeingScore*/ ctx[34])) + " svelte-1x2q7q2"))) {
				attr(span25, "class", span25_class_value);
			}

			if (dirty[0] & /*highClouds*/ 262144 && t71_value !== (t71_value = /*highClouds*/ ctx[18].toFixed(0) + "")) set_data(t71, t71_value);

			if (dirty[0] & /*highClouds*/ 262144 && span27_class_value !== (span27_class_value = "" + (null_to_empty(/*highClouds*/ ctx[18] < 20
			? 'good-value'
			: /*highClouds*/ ctx[18] < 50
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span27, "class", span27_class_value);
			}

			if (dirty[0] & /*midClouds*/ 524288 && t76_value !== (t76_value = /*midClouds*/ ctx[19].toFixed(0) + "")) set_data(t76, t76_value);

			if (dirty[0] & /*midClouds*/ 524288 && span29_class_value !== (span29_class_value = "" + (null_to_empty(/*midClouds*/ ctx[19] < 30
			? 'good-value'
			: /*midClouds*/ ctx[19] < 60 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span29, "class", span29_class_value);
			}

			if (dirty[0] & /*lowClouds*/ 1048576 && t81_value !== (t81_value = /*lowClouds*/ ctx[20].toFixed(0) + "")) set_data(t81, t81_value);

			if (dirty[0] & /*lowClouds*/ 1048576 && span31_class_value !== (span31_class_value = "" + (null_to_empty(/*lowClouds*/ ctx[20] < 40
			? 'good-value'
			: /*lowClouds*/ ctx[20] < 70 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span31, "class", span31_class_value);
			}

			if (dirty[0] & /*totalCloudCover*/ 2097152 && t86_value !== (t86_value = /*totalCloudCover*/ ctx[21].toFixed(0) + "")) set_data(t86, t86_value);

			if (dirty[0] & /*totalCloudCover*/ 2097152 && span33_class_value !== (span33_class_value = "" + (null_to_empty(/*totalCloudCover*/ ctx[21] < 20
			? 'good-value'
			: /*totalCloudCover*/ ctx[21] < 50
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span33, "class", span33_class_value);
			}

			if (dirty[0] & /*showEnvironmentHelp*/ 1024 && t91_value !== (t91_value = (/*showEnvironmentHelp*/ ctx[10] ? '▼' : '▶') + "")) set_data(t91, t91_value);

			if (/*showEnvironmentHelp*/ ctx[10]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_15(ctx);
					if_block3.c();
					if_block3.m(div27, t93);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty[0] & /*temperature*/ 4194304 && t96_value !== (t96_value = /*formatTemperature*/ ctx[50](/*temperature*/ ctx[22], true) + "")) set_data(t96, t96_value);
			if (dirty[0] & /*dewPoint*/ 8388608 && t100_value !== (t100_value = /*formatTemperature*/ ctx[50](/*dewPoint*/ ctx[23], true) + "")) set_data(t100, t100_value);
			if (dirty[0] & /*humidity*/ 131072 && t105_value !== (t105_value = /*humidity*/ ctx[17].toFixed(0) + "")) set_data(t105, t105_value);

			if (dirty[0] & /*humidity*/ 131072 && span41_class_value !== (span41_class_value = "" + (null_to_empty(/*humidity*/ ctx[17] < 85 ? 'good-value' : 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span41, "class", span41_class_value);
			}

			if (dirty[0] & /*windGusts*/ 65536 && t111_value !== (t111_value = /*formatWindSpeed*/ ctx[51](/*windGusts*/ ctx[16]) + "")) set_data(t111, t111_value);

			if (dirty[0] & /*windGusts*/ 65536 && span43_class_value !== (span43_class_value = "" + (null_to_empty(/*windGusts*/ ctx[16] < 30
			? 'good-value'
			: /*windGusts*/ ctx[16] < 50 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span43, "class", span43_class_value);
			}

			if (dirty[0] & /*temperature, dewPoint*/ 12582912 && t115_value !== (t115_value = /*formatTemperature*/ ctx[50](/*temperature*/ ctx[22] - /*dewPoint*/ ctx[23]) + "")) set_data(t115, t115_value);

			if (dirty[0] & /*temperature, dewPoint*/ 12582912 && span45_class_value !== (span45_class_value = "" + (null_to_empty(/*temperature*/ ctx[22] - /*dewPoint*/ ctx[23] > 5
			? 'good-value'
			: /*temperature*/ ctx[22] - /*dewPoint*/ ctx[23] > 2
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span45, "class", span45_class_value);
			}

			if (dirty[0] & /*temperature, dewPoint*/ 12582912 && t119_value !== (t119_value = /*getDewFormationTime*/ ctx[55](/*temperature*/ ctx[22], /*dewPoint*/ ctx[23]) + "")) set_data(t119, t119_value);

			if (/*hasAirQuality*/ ctx[30]) {
				if (if_block4) {
					if_block4.p(ctx, dirty);
				} else {
					if_block4 = create_if_block_9(ctx);
					if_block4.c();
					if_block4.m(div45, t121);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}

			if (dirty[0] & /*showAtmosphericHelp*/ 64 && t124_value !== (t124_value = (/*showAtmosphericHelp*/ ctx[6] ? '▼' : '▶') + "")) set_data(t124, t124_value);

			if (/*showAtmosphericHelp*/ ctx[6]) {
				if (if_block5) {
					if_block5.p(ctx, dirty);
				} else {
					if_block5 = create_if_block_8(ctx);
					if_block5.c();
					if_block5.m(div32, t126);
				}
			} else if (if_block5) {
				if_block5.d(1);
				if_block5 = null;
			}

			if (dirty[0] & /*thermalGradient*/ 16777216 && t129_value !== (t129_value = /*thermalGradient*/ ctx[24].toFixed(2) + "")) set_data(t129, t129_value);

			if (dirty[0] & /*thermalGradient*/ 16777216 && t132_value !== (t132_value = (/*thermalGradient*/ ctx[24] < 6.0
			? 'Stable'
			: /*thermalGradient*/ ctx[24] < 7.5
				? 'Moderate'
				: 'Unstable') + "")) set_data(t132, t132_value);

			if (dirty[0] & /*thermalGradient*/ 16777216 && span51_class_value !== (span51_class_value = "" + (null_to_empty(/*thermalGradient*/ ctx[24] < 6.0
			? 'good-value'
			: /*thermalGradient*/ ctx[24] < 7.0
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span51, "class", span51_class_value);
			}

			if (dirty[0] & /*precipitableWater*/ 33554432 && t137_value !== (t137_value = /*precipitableWater*/ ctx[25].toFixed(1) + "")) set_data(t137, t137_value);

			if (dirty[0] & /*precipitableWater*/ 33554432 && t140_value !== (t140_value = (/*precipitableWater*/ ctx[25] < 10
			? 'Excellent'
			: /*precipitableWater*/ ctx[25] < 20 ? 'Good' : 'Poor') + "")) set_data(t140, t140_value);

			if (dirty[0] & /*precipitableWater*/ 33554432 && span53_class_value !== (span53_class_value = "" + (null_to_empty(/*precipitableWater*/ ctx[25] < 10
			? 'good-value'
			: /*precipitableWater*/ ctx[25] < 20
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span53, "class", span53_class_value);
			}

			if (dirty[0] & /*stabilityIndex*/ 67108864 && t145_value !== (t145_value = /*stabilityIndex*/ ctx[26].toFixed(1) + "")) set_data(t145, t145_value);

			if (dirty[0] & /*stabilityIndex*/ 67108864 && t148_value !== (t148_value = (/*stabilityIndex*/ ctx[26] < 20
			? 'Stable'
			: /*stabilityIndex*/ ctx[26] < 30
				? 'Moderate'
				: 'Unstable') + "")) set_data(t148, t148_value);

			if (dirty[0] & /*stabilityIndex*/ 67108864 && span55_class_value !== (span55_class_value = "" + (null_to_empty(/*stabilityIndex*/ ctx[26] < 20
			? 'good-value'
			: /*stabilityIndex*/ ctx[26] < 30
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span55, "class", span55_class_value);
			}

			if (dirty[0] & /*showEquipmentHelp*/ 4096 && t154_value !== (t154_value = (/*showEquipmentHelp*/ ctx[12] ? '▼' : '▶') + "")) set_data(t154, t154_value);

			if (/*showEquipmentHelp*/ ctx[12]) {
				if (if_block6) {
					if_block6.p(ctx, dirty);
				} else {
					if_block6 = create_if_block_7(ctx);
					if_block6.c();
					if_block6.m(div38, t156);
				}
			} else if (if_block6) {
				if_block6.d(1);
				if_block6 = null;
			}

			if (dirty[1] & /*dewRisk*/ 128 && t160_value !== (t160_value = (/*dewRisk*/ ctx[38] === 'critical'
			? /*t*/ ctx[52]('required')
			: /*t*/ ctx[52]('recommended')) + "")) set_data(t160, t160_value);

			if (dirty[1] & /*dewRisk*/ 128 && span59_class_value !== (span59_class_value = "" + (null_to_empty(/*dewRisk*/ ctx[38] === 'critical'
			? 'poor-value'
			: 'good-value') + " svelte-1x2q7q2"))) {
				attr(span59, "class", span59_class_value);
			}

			if (dirty[0] & /*windSpeed250*/ 32768 && t165_value !== (t165_value = (/*windSpeed250*/ ctx[15] > 40
			? /*t*/ ctx[52]('essential')
			: /*t*/ ctx[52]('standardOk')) + "")) set_data(t165, t165_value);

			if (dirty[0] & /*windSpeed250*/ 32768 && span61_class_value !== (span61_class_value = "" + (null_to_empty(/*windSpeed250*/ ctx[15] > 40
			? 'poor-value'
			: 'good-value') + " svelte-1x2q7q2"))) {
				attr(span61, "class", span61_class_value);
			}

			if (dirty[0] & /*windSpeed250, focalLength*/ 32772 && t170_value !== (t170_value = getRecommendedExposure(/*windSpeed250*/ ctx[15], /*focalLength*/ ctx[2]) + "")) set_data(t170, t170_value);
			if (dirty[0] & /*windSpeed250*/ 32768 && t175_value !== (t175_value = getOptimalFocalLength(/*windSpeed250*/ ctx[15]) + "")) set_data(t175, t175_value);
			if (dirty[0] & /*showScoreHelp*/ 8192 && t180_value !== (t180_value = (/*showScoreHelp*/ ctx[13] ? '▼' : '▶') + "")) set_data(t180, t180_value);

			if (/*showScoreHelp*/ ctx[13]) {
				if (if_block7) {
					if_block7.p(ctx, dirty);
				} else {
					if_block7 = create_if_block_6(ctx);
					if_block7.c();
					if_block7.m(div44, t182);
				}
			} else if (if_block7) {
				if_block7.d(1);
				if_block7 = null;
			}

			if (dirty[1] & /*seeingScore*/ 8 && t186_value !== (t186_value = Math.round(/*seeingScore*/ ctx[34]) + "")) set_data(t186, t186_value);

			if (dirty[1] & /*seeingScore*/ 8 && span69_class_value !== (span69_class_value = "" + (null_to_empty(getSeeingClass(/*seeingScore*/ ctx[34])) + " svelte-1x2q7q2"))) {
				attr(span69, "class", span69_class_value);
			}

			if (dirty[1] & /*transparencyScore*/ 16 && t192_value !== (t192_value = Math.round(/*transparencyScore*/ ctx[35]) + "")) set_data(t192, t192_value);

			if (dirty[1] & /*transparencyScore*/ 16 && span71_class_value !== (span71_class_value = "" + (null_to_empty(getTransparencyClass(/*transparencyScore*/ ctx[35])) + " svelte-1x2q7q2"))) {
				attr(span71, "class", span71_class_value);
			}

			if (dirty[1] & /*overallScore*/ 32 && t204_value !== (t204_value = Math.round(/*overallScore*/ ctx[36]) + "")) set_data(t204, t204_value);

			if (dirty[1] & /*overallScore*/ 32 && span75_class_value !== (span75_class_value = "" + (null_to_empty(getStatusClass(/*overallScore*/ ctx[36])) + " svelte-1x2q7q2"))) {
				attr(span75, "class", span75_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div45);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			if (if_block5) if_block5.d();
			if (if_block6) if_block6.d();
			if (if_block7) if_block7.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (274:20) {#if showLocationHelp}
function create_if_block_18(ctx) {
	let div2;
	let div0;
	let t1;
	let div1;

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[52]('glossaryCoords')}`;
			t1 = space();
			div1 = element("div");
			div1.textContent = `${/*t*/ ctx[52]('glossaryTime')}`;
			attr(div0, "class", "help-item svelte-1x2q7q2");
			attr(div1, "class", "help-item svelte-1x2q7q2");
			attr(div2, "class", "help-glossary svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div2, t1);
			append(div2, div1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}
		}
	};
}

// (309:20) {#if showAstroHelp}
function create_if_block_17(ctx) {
	let div2;

	return {
		c() {
			div2 = element("div");

			div2.innerHTML = `<div class="help-item svelte-1x2q7q2"><strong class="svelte-1x2q7q2">Astro Twilight:</strong> Sun &lt; -18°. Pitch black sky needed
                                for DSO.</div> <div class="help-item svelte-1x2q7q2"><strong class="svelte-1x2q7q2">Moon Phase:</strong> New Moon is best (0% illumination). Full
                                Moon washes out DSOs.</div>`;

			attr(div2, "class", "help-glossary svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}
		}
	};
}

// (365:20) {#if showConditionsHelp}
function create_if_block_16(ctx) {
	let div3;
	let div0;
	let t1;
	let div1;
	let t3;
	let div2;

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[52]('glossaryJetStream')}`;
			t1 = space();
			div1 = element("div");
			div1.textContent = `${/*t*/ ctx[52]('glossarySeeingFWHM')}`;
			t3 = space();
			div2 = element("div");
			div2.textContent = `${/*t*/ ctx[52]('glossaryCloudLayers')}`;
			attr(div0, "class", "help-item svelte-1x2q7q2");
			attr(div1, "class", "help-item svelte-1x2q7q2");
			attr(div2, "class", "help-item svelte-1x2q7q2");
			attr(div3, "class", "help-glossary svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div3, t1);
			append(div3, div1);
			append(div3, t3);
			append(div3, div2);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div3);
			}
		}
	};
}

// (440:20) {#if showEnvironmentHelp}
function create_if_block_15(ctx) {
	let div2;
	let div0;
	let t1;
	let div1;

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[52]('glossaryDewPointGap')}`;
			t1 = space();
			div1 = element("div");
			div1.textContent = `${/*t*/ ctx[52]('glossarySurfaceWind')}`;
			attr(div0, "class", "help-item svelte-1x2q7q2");
			attr(div1, "class", "help-item svelte-1x2q7q2");
			attr(div2, "class", "help-glossary svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div2, t1);
			append(div2, div1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}
		}
	};
}

// (487:16) {#if hasAirQuality}
function create_if_block_9(ctx) {
	let div2;
	let div0;
	let span0;
	let t0_value = (/*showAirQualityHelp*/ ctx[11] ? '▼' : '▶') + "";
	let t0;
	let t1;
	let t2;
	let t3;
	let t4;
	let div1;
	let span1;
	let t6;
	let span2;
	let t7_value = /*pm25*/ ctx[28].toFixed(1) + "";
	let t7;
	let t8;
	let span2_class_value;
	let t9;
	let mounted;
	let dispose;
	let if_block0 = /*showAirQualityHelp*/ ctx[11] && create_if_block_12(ctx);
	let if_block1 = /*aod*/ ctx[27] >= 0 && create_if_block_11(ctx);
	let if_block2 = /*dust*/ ctx[29] >= 0 && create_if_block_10(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = text(" Air Quality (CAMS)");
			t2 = space();
			if (if_block0) if_block0.c();
			t3 = space();
			if (if_block1) if_block1.c();
			t4 = space();
			div1 = element("div");
			span1 = element("span");
			span1.textContent = "PM2.5:";
			t6 = space();
			span2 = element("span");
			t7 = text(t7_value);
			t8 = text(" µg/m³");
			t9 = space();
			if (if_block2) if_block2.c();
			attr(div0, "class", "diag-header svelte-1x2q7q2");
			attr(span1, "class", "svelte-1x2q7q2");

			attr(span2, "class", span2_class_value = "" + (null_to_empty(/*pm25*/ ctx[28] < 5
			? 'good-value'
			: /*pm25*/ ctx[28] < 15 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"));

			attr(div1, "class", "diagnostic-row svelte-1x2q7q2");
			attr(div2, "class", "diag-section svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, span0);
			append(span0, t0);
			append(span0, t1);
			append(div2, t2);
			if (if_block0) if_block0.m(div2, null);
			append(div2, t3);
			if (if_block1) if_block1.m(div2, null);
			append(div2, t4);
			append(div2, div1);
			append(div1, span1);
			append(div1, t6);
			append(div1, span2);
			append(span2, t7);
			append(span2, t8);
			append(div2, t9);
			if (if_block2) if_block2.m(div2, null);

			if (!mounted) {
				dispose = listen(div0, "click", /*click_handler_12*/ ctx[74]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*showAirQualityHelp*/ 2048 && t0_value !== (t0_value = (/*showAirQualityHelp*/ ctx[11] ? '▼' : '▶') + "")) set_data(t0, t0_value);

			if (/*showAirQualityHelp*/ ctx[11]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_12(ctx);
					if_block0.c();
					if_block0.m(div2, t3);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*aod*/ ctx[27] >= 0) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_11(ctx);
					if_block1.c();
					if_block1.m(div2, t4);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*pm25*/ 268435456 && t7_value !== (t7_value = /*pm25*/ ctx[28].toFixed(1) + "")) set_data(t7, t7_value);

			if (dirty[0] & /*pm25*/ 268435456 && span2_class_value !== (span2_class_value = "" + (null_to_empty(/*pm25*/ ctx[28] < 5
			? 'good-value'
			: /*pm25*/ ctx[28] < 15 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span2, "class", span2_class_value);
			}

			if (/*dust*/ ctx[29] >= 0) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_10(ctx);
					if_block2.c();
					if_block2.m(div2, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			mounted = false;
			dispose();
		}
	};
}

// (495:24) {#if showAirQualityHelp}
function create_if_block_12(ctx) {
	let div1;
	let t0;
	let div0;
	let t3;
	let if_block0 = /*aod*/ ctx[27] >= 0 && create_if_block_14();
	let if_block1 = /*dust*/ ctx[29] >= 0 && create_if_block_13(ctx);

	return {
		c() {
			div1 = element("div");
			if (if_block0) if_block0.c();
			t0 = space();
			div0 = element("div");

			div0.innerHTML = `<strong class="svelte-1x2q7q2">PM2.5:</strong> Fine particles. Affects transparency near
                                    horizon.`;

			t3 = space();
			if (if_block1) if_block1.c();
			attr(div0, "class", "help-item svelte-1x2q7q2");
			attr(div1, "class", "help-glossary svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			if (if_block0) if_block0.m(div1, null);
			append(div1, t0);
			append(div1, div0);
			append(div1, t3);
			if (if_block1) if_block1.m(div1, null);
		},
		p(ctx, dirty) {
			if (/*aod*/ ctx[27] >= 0) {
				if (if_block0) ; else {
					if_block0 = create_if_block_14();
					if_block0.c();
					if_block0.m(div1, t0);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*dust*/ ctx[29] >= 0) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_13(ctx);
					if_block1.c();
					if_block1.m(div1, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
		}
	};
}

// (497:32) {#if aod >= 0}
function create_if_block_14(ctx) {
	let div;

	return {
		c() {
			div = element("div");

			div.innerHTML = `<strong class="svelte-1x2q7q2">AOD (550nm):</strong> Aerosol Optical Depth. Measures
                                        extinction of light by dust/haze. &lt; 0.1 is Excellent.`;

			attr(div, "class", "help-item svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (507:32) {#if dust >= 0}
function create_if_block_13(ctx) {
	let div;
	let strong;
	let t1;
	let t2_value = /*t*/ ctx[52]('glossaryDust') + "";
	let t2;

	return {
		c() {
			div = element("div");
			strong = element("strong");
			strong.textContent = "Dust Mass:";
			t1 = space();
			t2 = text(t2_value);
			attr(strong, "class", "svelte-1x2q7q2");
			attr(div, "class", "help-item svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, strong);
			append(div, t1);
			append(div, t2);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (515:24) {#if aod >= 0}
function create_if_block_11(ctx) {
	let div;
	let span0;
	let t1;
	let span1;
	let t2_value = /*aod*/ ctx[27].toFixed(2) + "";
	let t2;
	let span1_class_value;

	return {
		c() {
			div = element("div");
			span0 = element("span");
			span0.textContent = "AOD (550nm):";
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			attr(span0, "class", "svelte-1x2q7q2");

			attr(span1, "class", span1_class_value = "" + (null_to_empty(/*aod*/ ctx[27] < 0.1
			? 'good-value'
			: /*aod*/ ctx[27] < 0.3 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"));

			attr(div, "class", "diagnostic-row svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(div, t1);
			append(div, span1);
			append(span1, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*aod*/ 134217728 && t2_value !== (t2_value = /*aod*/ ctx[27].toFixed(2) + "")) set_data(t2, t2_value);

			if (dirty[0] & /*aod*/ 134217728 && span1_class_value !== (span1_class_value = "" + (null_to_empty(/*aod*/ ctx[27] < 0.1
			? 'good-value'
			: /*aod*/ ctx[27] < 0.3 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span1, "class", span1_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (541:24) {#if dust >= 0}
function create_if_block_10(ctx) {
	let div;
	let span0;
	let t1;
	let span1;
	let t2_value = /*dust*/ ctx[29].toFixed(1) + "";
	let t2;
	let t3;
	let span1_class_value;

	return {
		c() {
			div = element("div");
			span0 = element("span");
			span0.textContent = "Dust Mass:";
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = text(" µg/m³");
			attr(span0, "class", "svelte-1x2q7q2");

			attr(span1, "class", span1_class_value = "" + (null_to_empty(/*dust*/ ctx[29] < 10
			? 'good-value'
			: /*dust*/ ctx[29] < 40 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"));

			attr(div, "class", "diagnostic-row svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(div, t1);
			append(div, span1);
			append(span1, t2);
			append(span1, t3);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*dust*/ 536870912 && t2_value !== (t2_value = /*dust*/ ctx[29].toFixed(1) + "")) set_data(t2, t2_value);

			if (dirty[0] & /*dust*/ 536870912 && span1_class_value !== (span1_class_value = "" + (null_to_empty(/*dust*/ ctx[29] < 10
			? 'good-value'
			: /*dust*/ ctx[29] < 40 ? 'fair-value' : 'poor-value') + " svelte-1x2q7q2"))) {
				attr(span1, "class", span1_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (568:20) {#if showAtmosphericHelp}
function create_if_block_8(ctx) {
	let div4;
	let div0;
	let t1;
	let div1;
	let t3;
	let div2;
	let t5;
	let div3;

	return {
		c() {
			div4 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[52]('glossaryThermalGradient')}`;
			t1 = space();
			div1 = element("div");
			div1.textContent = `${/*t*/ ctx[52]('glossaryPrecipWater')}`;
			t3 = space();
			div2 = element("div");
			div2.textContent = `${/*t*/ ctx[52]('glossaryStabilityIndex')}`;
			t5 = space();
			div3 = element("div");
			div3.textContent = `${/*t*/ ctx[52]('glossaryModelDisclaimer')}`;
			attr(div0, "class", "help-item svelte-1x2q7q2");
			attr(div1, "class", "help-item svelte-1x2q7q2");
			attr(div2, "class", "help-item svelte-1x2q7q2");
			attr(div3, "class", "help-item svelte-1x2q7q2");
			set_style(div3, "font-style", "italic");
			set_style(div3, "margin-top", "8px");
			set_style(div3, "opacity", "0.7");
			attr(div4, "class", "help-glossary svelte-1x2q7q2");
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
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div4);
			}
		}
	};
}

// (648:20) {#if showEquipmentHelp}
function create_if_block_7(ctx) {
	let div4;
	let div0;
	let t1;
	let div1;
	let t3;
	let div2;
	let t5;
	let div3;

	return {
		c() {
			div4 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[52]('glossaryHeater')}`;
			t1 = space();
			div1 = element("div");
			div1.textContent = `${/*t*/ ctx[52]('glossaryMaxMag')}`;
			t3 = space();
			div2 = element("div");
			div2.textContent = `${/*t*/ ctx[52]('glossaryExposure')}`;
			t5 = space();
			div3 = element("div");
			div3.textContent = `${/*t*/ ctx[52]('glossaryOptFL')}`;
			attr(div0, "class", "help-item svelte-1x2q7q2");
			attr(div1, "class", "help-item svelte-1x2q7q2");
			attr(div2, "class", "help-item svelte-1x2q7q2");
			attr(div3, "class", "help-item svelte-1x2q7q2");
			attr(div4, "class", "help-glossary svelte-1x2q7q2");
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
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div4);
			}
		}
	};
}

// (685:20) {#if showScoreHelp}
function create_if_block_6(ctx) {
	let div2;
	let div0;
	let t1;
	let div1;

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[52]('glossaryDSOWeight')}`;
			t1 = space();
			div1 = element("div");
			div1.textContent = `${/*t*/ ctx[52]('glossaryPlanetaryWeight')}`;
			attr(div0, "class", "help-item svelte-1x2q7q2");
			attr(div1, "class", "help-item svelte-1x2q7q2");
			attr(div2, "class", "help-glossary svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div2, t1);
			append(div2, div1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}
		}
	};
}

// (732:8) {#if showHourly}
function create_if_block_2(ctx) {
	let div1;
	let div0;
	let span0;
	let t1;
	let span1;
	let t3;
	let span2;
	let t5;
	let span3;
	let t7;
	let each_value_1 = ensure_array_like(/*hourlyData*/ ctx[43]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			span0 = element("span");
			span0.textContent = `${/*t*/ ctx[52]('timeLocal')}`;
			t1 = space();
			span1 = element("span");
			span1.textContent = `${/*t*/ ctx[52]('score')}`;
			t3 = space();
			span2 = element("span");
			span2.textContent = `${/*t*/ ctx[52]('status')}`;
			t5 = space();
			span3 = element("span");
			span3.textContent = `${/*t*/ ctx[52]('sunMoon')}`;
			t7 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "hourly-header svelte-1x2q7q2");
			attr(div1, "class", "hourly-panel svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, span0);
			append(div0, t1);
			append(div0, span1);
			append(div0, t3);
			append(div0, span2);
			append(div0, t5);
			append(div0, span3);
			append(div1, t7);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[1] & /*hourlyData, t*/ 2101248) {
				each_value_1 = ensure_array_like(/*hourlyData*/ ctx[43]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_1.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (752:91) {:else}
function create_else_block_1(ctx) {
	let t_1;

	return {
		c() {
			t_1 = text("→");
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (752:90) 
function create_if_block_4(ctx) {
	let t_1;

	return {
		c() {
			t_1 = text("↘");
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (752:32) {#if hour.trend === 'up'}
function create_if_block_3(ctx) {
	let t_1;

	return {
		c() {
			t_1 = text("↗");
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (740:16) {#each hourlyData as hour, index}
function create_each_block_1(ctx) {
	let div;
	let span0;
	let t0_value = /*hour*/ ctx[112].hour + "";
	let t0;
	let t1;
	let span2;
	let t2_value = /*hour*/ ctx[112].score + "";
	let t2;
	let t3;
	let span1;
	let span1_class_value;
	let span2_class_value;
	let t4;
	let span3;
	let t5_value = /*hour*/ ctx[112].status + "";
	let t5;
	let t6;
	let span4;
	let small;
	let t7_value = /*t*/ ctx[52]('sun') + "";
	let t7;
	let t8;
	let t9_value = /*hour*/ ctx[112].sunAlt.toFixed(0) + "";
	let t9;
	let t10;
	let br;
	let t11;
	let t12_value = /*t*/ ctx[52]('moonAbbr') + "";
	let t12;
	let t13;
	let t14_value = /*hour*/ ctx[112].moonAlt.toFixed(0) + "";
	let t14;
	let t15;
	let t16;
	let div_class_value;

	function select_block_type_1(ctx, dirty) {
		if (/*hour*/ ctx[112].trend === 'up') return create_if_block_3;
		if (/*hour*/ ctx[112].trend === 'down') return create_if_block_4;
		return create_else_block_1;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span2 = element("span");
			t2 = text(t2_value);
			t3 = text("%\n                            ");
			span1 = element("span");
			if_block.c();
			t4 = space();
			span3 = element("span");
			t5 = text(t5_value);
			t6 = space();
			span4 = element("span");
			small = element("small");
			t7 = text(t7_value);
			t8 = text(": ");
			t9 = text(t9_value);
			t10 = text("°");
			br = element("br");
			t11 = space();
			t12 = text(t12_value);
			t13 = text(": ");
			t14 = text(t14_value);
			t15 = text("°");
			t16 = space();
			attr(span0, "class", "hourly-time svelte-1x2q7q2");
			attr(span1, "class", span1_class_value = "hourly-trend " + /*hour*/ ctx[112].trend + " svelte-1x2q7q2");

			attr(span2, "class", span2_class_value = "hourly-score " + (/*hour*/ ctx[112].score >= 60
			? 'good-value'
			: /*hour*/ ctx[112].score >= 40
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2");

			attr(span3, "class", "hourly-status svelte-1x2q7q2");
			attr(span4, "class", "hourly-conditions svelte-1x2q7q2");

			attr(div, "class", div_class_value = "hourly-row " + (/*hour*/ ctx[112].isGoodViewing
			? 'good-hour'
			: 'poor-hour') + " svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(span0, t0);
			append(div, t1);
			append(div, span2);
			append(span2, t2);
			append(span2, t3);
			append(span2, span1);
			if_block.m(span1, null);
			append(div, t4);
			append(div, span3);
			append(span3, t5);
			append(div, t6);
			append(div, span4);
			append(span4, small);
			append(small, t7);
			append(small, t8);
			append(small, t9);
			append(small, t10);
			append(small, br);
			append(small, t11);
			append(small, t12);
			append(small, t13);
			append(small, t14);
			append(small, t15);
			append(div, t16);
		},
		p(ctx, dirty) {
			if (dirty[1] & /*hourlyData*/ 4096 && t0_value !== (t0_value = /*hour*/ ctx[112].hour + "")) set_data(t0, t0_value);
			if (dirty[1] & /*hourlyData*/ 4096 && t2_value !== (t2_value = /*hour*/ ctx[112].score + "")) set_data(t2, t2_value);

			if (current_block_type !== (current_block_type = select_block_type_1(ctx))) {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(span1, null);
				}
			}

			if (dirty[1] & /*hourlyData*/ 4096 && span1_class_value !== (span1_class_value = "hourly-trend " + /*hour*/ ctx[112].trend + " svelte-1x2q7q2")) {
				attr(span1, "class", span1_class_value);
			}

			if (dirty[1] & /*hourlyData*/ 4096 && span2_class_value !== (span2_class_value = "hourly-score " + (/*hour*/ ctx[112].score >= 60
			? 'good-value'
			: /*hour*/ ctx[112].score >= 40
				? 'fair-value'
				: 'poor-value') + " svelte-1x2q7q2")) {
				attr(span2, "class", span2_class_value);
			}

			if (dirty[1] & /*hourlyData*/ 4096 && t5_value !== (t5_value = /*hour*/ ctx[112].status + "")) set_data(t5, t5_value);
			if (dirty[1] & /*hourlyData*/ 4096 && t9_value !== (t9_value = /*hour*/ ctx[112].sunAlt.toFixed(0) + "")) set_data(t9, t9_value);
			if (dirty[1] & /*hourlyData*/ 4096 && t14_value !== (t14_value = /*hour*/ ctx[112].moonAlt.toFixed(0) + "")) set_data(t14, t14_value);

			if (dirty[1] & /*hourlyData*/ 4096 && div_class_value !== (div_class_value = "hourly-row " + (/*hour*/ ctx[112].isGoodViewing
			? 'good-hour'
			: 'poor-hour') + " svelte-1x2q7q2")) {
				attr(div, "class", div_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if_block.d();
		}
	};
}

// (776:8) {#if showForecast}
function create_if_block(ctx) {
	let div1;
	let div0;
	let span0;
	let t1;
	let span1;
	let t3;
	let span2;
	let t5;
	let span3;
	let t7;
	let each_value = ensure_array_like(/*forecastData*/ ctx[42]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			span0 = element("span");
			span0.textContent = `${/*t*/ ctx[52]('date')}`;
			t1 = space();
			span1 = element("span");
			span1.textContent = `${/*t*/ ctx[52]('score')}`;
			t3 = space();
			span2 = element("span");
			span2.textContent = `${/*t*/ ctx[52]('moon')}`;
			t5 = space();
			span3 = element("span");
			span3.textContent = `${/*t*/ ctx[52]('viewingWindow')}`;
			t7 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "forecast-header svelte-1x2q7q2");
			attr(div1, "class", "forecast-panel svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, span0);
			append(div0, t1);
			append(div0, span1);
			append(div0, t3);
			append(div0, span2);
			append(div0, t5);
			append(div0, span3);
			append(div1, t7);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[1] & /*forecastData, t*/ 2099200) {
				each_value = ensure_array_like(/*forecastData*/ ctx[42]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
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
				detach(div1);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (802:28) {:else}
function create_else_block(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = `'${/*t*/ ctx[52]('noGoodWindow')}'`;
			attr(span, "class", "no-window svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (796:28) {#if day.viewingWindow}
function create_if_block_1(ctx) {
	let t0_value = /*day*/ ctx[109].viewingWindow.start + "";
	let t0;
	let br;
	let t1;
	let small;
	let t2;
	let t3_value = /*day*/ ctx[109].viewingWindow.duration + "";
	let t3;
	let t4;
	let t5_value = /*t*/ ctx[52]('best') + "";
	let t5;
	let t6;
	let t7_value = /*day*/ ctx[109].viewingWindow.bestHour + "";
	let t7;
	let t8;

	return {
		c() {
			t0 = text(t0_value);
			br = element("br");
			t1 = space();
			small = element("small");
			t2 = text("(");
			t3 = text(t3_value);
			t4 = text(", ");
			t5 = text(t5_value);
			t6 = text(": ");
			t7 = text(t7_value);
			t8 = text(")");
			attr(small, "class", "window-info svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, br, anchor);
			insert(target, t1, anchor);
			insert(target, small, anchor);
			append(small, t2);
			append(small, t3);
			append(small, t4);
			append(small, t5);
			append(small, t6);
			append(small, t7);
			append(small, t8);
		},
		p(ctx, dirty) {
			if (dirty[1] & /*forecastData*/ 2048 && t0_value !== (t0_value = /*day*/ ctx[109].viewingWindow.start + "")) set_data(t0, t0_value);
			if (dirty[1] & /*forecastData*/ 2048 && t3_value !== (t3_value = /*day*/ ctx[109].viewingWindow.duration + "")) set_data(t3, t3_value);
			if (dirty[1] & /*forecastData*/ 2048 && t7_value !== (t7_value = /*day*/ ctx[109].viewingWindow.bestHour + "")) set_data(t7, t7_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(br);
				detach(t1);
				detach(small);
			}
		}
	};
}

// (784:16) {#each forecastData as day, index}
function create_each_block(ctx) {
	let div;
	let span0;
	let t0_value = /*day*/ ctx[109].date + "";
	let t0;
	let t1;
	let span1;
	let t2_value = /*day*/ ctx[109].score + "";
	let t2;
	let t3;
	let t4;
	let span2;
	let t5_value = (/*day*/ ctx[109].moonIllum * 100).toFixed(0) + "";
	let t5;
	let t6;
	let t7;
	let span3;
	let t8;
	let div_class_value;

	function select_block_type_2(ctx, dirty) {
		if (/*day*/ ctx[109].viewingWindow) return create_if_block_1;
		return create_else_block;
	}

	let current_block_type = select_block_type_2(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = text("%");
			t4 = space();
			span2 = element("span");
			t5 = text(t5_value);
			t6 = text("%");
			t7 = space();
			span3 = element("span");
			if_block.c();
			t8 = space();
			attr(span0, "class", "forecast-date svelte-1x2q7q2");
			attr(span1, "class", "forecast-score svelte-1x2q7q2");
			attr(span2, "class", "forecast-moon svelte-1x2q7q2");
			attr(span3, "class", "forecast-window svelte-1x2q7q2");

			attr(div, "class", div_class_value = "forecast-day " + (/*day*/ ctx[109].score >= 60
			? 'good-day'
			: /*day*/ ctx[109].score >= 40 ? 'fair-day' : 'poor-day') + " svelte-1x2q7q2");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(span0, t0);
			append(div, t1);
			append(div, span1);
			append(span1, t2);
			append(span1, t3);
			append(div, t4);
			append(div, span2);
			append(span2, t5);
			append(span2, t6);
			append(div, t7);
			append(div, span3);
			if_block.m(span3, null);
			append(div, t8);
		},
		p(ctx, dirty) {
			if (dirty[1] & /*forecastData*/ 2048 && t0_value !== (t0_value = /*day*/ ctx[109].date + "")) set_data(t0, t0_value);
			if (dirty[1] & /*forecastData*/ 2048 && t2_value !== (t2_value = /*day*/ ctx[109].score + "")) set_data(t2, t2_value);
			if (dirty[1] & /*forecastData*/ 2048 && t5_value !== (t5_value = (/*day*/ ctx[109].moonIllum * 100).toFixed(0) + "")) set_data(t5, t5_value);

			if (current_block_type === (current_block_type = select_block_type_2(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(span3, null);
				}
			}

			if (dirty[1] & /*forecastData*/ 2048 && div_class_value !== (div_class_value = "forecast-day " + (/*day*/ ctx[109].score >= 60
			? 'good-day'
			: /*day*/ ctx[109].score >= 40 ? 'fair-day' : 'poor-day') + " svelte-1x2q7q2")) {
				attr(div, "class", div_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if_block.d();
		}
	};
}

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t3;
	let div32;
	let div2;
	let button0;
	let t4;
	let t5_value = /*t*/ ctx[52]('help') + "";
	let t5;
	let t6;
	let t7;
	let div3;
	let button1;
	let t8;
	let button1_class_value;
	let t9;
	let button2;
	let t10_value = /*t*/ ctx[52]('planetary') + "";
	let t10;
	let button2_class_value;
	let t11;
	let t12;
	let div8;
	let div4;
	let label0;
	let t13_value = /*t*/ ctx[52]('focalLength') + "";
	let t13;
	let t14;
	let strong0;
	let t15;
	let t16;
	let t17;
	let input0;
	let t18;
	let div5;
	let label1;
	let t19_value = /*t*/ ctx[52]('pixelSizeLabel') + "";
	let t19;
	let t20;
	let strong1;
	let t21;
	let t22;
	let t23;
	let input1;
	let t24;
	let div6;
	let label2;
	let t25_value = /*t*/ ctx[52]('apertureLabel') + "";
	let t25;
	let t26;
	let strong2;
	let t27;
	let t28;
	let t29;
	let input2;
	let t30;
	let div7;
	let t31_value = /*t*/ ctx[52]('resolution') + "";
	let t31;
	let t32;
	let strong3;
	let t33_value = (206.265 * /*pixelSize*/ ctx[3] / /*focalLength*/ ctx[2]).toFixed(2) + "";
	let t33;
	let t34;
	let t35;
	let div15;
	let div14;
	let div9;
	let t36;
	let div13;
	let div10;
	let t37_value = Math.round(/*overallScore*/ ctx[36]) + "";
	let t37;
	let t38;
	let t39;
	let div11;
	let div11_class_value;
	let t40;
	let div12;
	let t41_value = /*getStatusText*/ ctx[49](/*overallScore*/ ctx[36]) + "";
	let t41;
	let div12_class_value;
	let t42;
	let t43;
	let div28;
	let div18;
	let div16;
	let t45;
	let div17;
	let t46_value = Math.round(/*seeingScore*/ ctx[34]) + "";
	let t46;
	let t47;
	let div17_class_value;
	let t48;
	let div21;
	let div19;
	let t50;
	let div20;
	let t51_value = Math.round(/*transparencyScore*/ ctx[35]) + "";
	let t51;
	let t52;
	let div20_class_value;
	let t53;
	let div24;
	let div22;
	let t55;
	let div23;

	let t56_value = (/*isDarkSky*/ ctx[37]
	? /*t*/ ctx[52]('yes')
	: /*t*/ ctx[52]('no')) + "";

	let t56;
	let div23_class_value;
	let t57;
	let div27;
	let div25;
	let t59;
	let div26;

	let t60_value = (/*dewRisk*/ ctx[38] === 'critical'
	? /*t*/ ctx[52]('critical')
	: /*t*/ ctx[52]('low')) + "";

	let t60;
	let div27_class_value;
	let t61;
	let div29;
	let button3;
	let t62_value = (/*showDiagnostics*/ ctx[5] ? '▼' : '▶') + "";
	let t62;
	let t63;
	let t64_value = /*t*/ ctx[52]('advancedDiagnostics') + "";
	let t64;
	let t65;
	let t66;
	let div30;
	let button4;
	let t67_value = (/*showHourly*/ ctx[45] ? '▼' : '▶') + "";
	let t67;
	let t68;
	let t69_value = /*t*/ ctx[52]('next24Hours') + "";
	let t69;
	let t70;
	let t71_value = /*t*/ ctx[52]('from') + "";
	let t71;
	let t72;

	let t73_value = /*currentTime*/ ctx[41].toLocaleDateString('es-ES', {
		weekday: 'short',
		day: '2-digit',
		month: '2-digit'
	}) + "";

	let t73;
	let t74;
	let t75_value = /*currentTime*/ ctx[41].toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) + "";
	let t75;
	let t76;
	let t77;
	let div31;
	let button5;
	let t78_value = (/*showForecast*/ ctx[14] ? '▼' : '▶') + "";
	let t78;
	let t79;
	let t80_value = /*t*/ ctx[52]('sevenDayForecast') + "";
	let t80;
	let t81;
	let mounted;
	let dispose;
	let if_block0 = /*showHelp*/ ctx[46] && create_if_block_23(ctx);
	let if_block1 = /*imagingMode*/ ctx[0] === 'dso' && create_if_block_22(ctx);

	function select_block_type(ctx, dirty) {
		if (/*currentTrend*/ ctx[44] === 'improving') return create_if_block_20;
		if (/*currentTrend*/ ctx[44] === 'worsening') return create_if_block_21;
		return create_else_block_2;
	}

	let current_block_type = select_block_type(ctx);
	let if_block2 = current_block_type(ctx);
	let if_block3 = /*scoreReasons*/ ctx[48].length > 0 && create_if_block_19(ctx);
	let if_block4 = /*showDiagnostics*/ ctx[5] && create_if_block_5(ctx);
	let if_block5 = /*showHourly*/ ctx[45] && create_if_block_2(ctx);
	let if_block6 = /*showForecast*/ ctx[14] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[47]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[47]}`;
			t3 = space();
			div32 = element("div");
			div2 = element("div");
			button0 = element("button");
			t4 = text("ℹ️ ");
			t5 = text(t5_value);
			t6 = space();
			if (if_block0) if_block0.c();
			t7 = space();
			div3 = element("div");
			button1 = element("button");
			t8 = text("DSO");
			t9 = space();
			button2 = element("button");
			t10 = text(t10_value);
			t11 = space();
			if (if_block1) if_block1.c();
			t12 = space();
			div8 = element("div");
			div4 = element("div");
			label0 = element("label");
			t13 = text(t13_value);
			t14 = text(": ");
			strong0 = element("strong");
			t15 = text(/*focalLength*/ ctx[2]);
			t16 = text("mm");
			t17 = space();
			input0 = element("input");
			t18 = space();
			div5 = element("div");
			label1 = element("label");
			t19 = text(t19_value);
			t20 = text(": ");
			strong1 = element("strong");
			t21 = text(/*pixelSize*/ ctx[3]);
			t22 = text("µm");
			t23 = space();
			input1 = element("input");
			t24 = space();
			div6 = element("div");
			label2 = element("label");
			t25 = text(t25_value);
			t26 = text(": ");
			strong2 = element("strong");
			t27 = text(/*aperture*/ ctx[4]);
			t28 = text("mm");
			t29 = space();
			input2 = element("input");
			t30 = space();
			div7 = element("div");
			t31 = text(t31_value);
			t32 = text(":\n                ");
			strong3 = element("strong");
			t33 = text(t33_value);
			t34 = text("\"/px");
			t35 = space();
			div15 = element("div");
			div14 = element("div");
			div9 = element("div");
			t36 = space();
			div13 = element("div");
			div10 = element("div");
			t37 = text(t37_value);
			t38 = text("%");
			t39 = space();
			div11 = element("div");
			if_block2.c();
			t40 = space();
			div12 = element("div");
			t41 = text(t41_value);
			t42 = space();
			if (if_block3) if_block3.c();
			t43 = space();
			div28 = element("div");
			div18 = element("div");
			div16 = element("div");
			div16.textContent = `${/*t*/ ctx[52]('seeing')}`;
			t45 = space();
			div17 = element("div");
			t46 = text(t46_value);
			t47 = text("%");
			t48 = space();
			div21 = element("div");
			div19 = element("div");
			div19.textContent = `${/*t*/ ctx[52]('transparency')}`;
			t50 = space();
			div20 = element("div");
			t51 = text(t51_value);
			t52 = text("%");
			t53 = space();
			div24 = element("div");
			div22 = element("div");
			div22.textContent = `${/*t*/ ctx[52]('darkSky')}`;
			t55 = space();
			div23 = element("div");
			t56 = text(t56_value);
			t57 = space();
			div27 = element("div");
			div25 = element("div");
			div25.textContent = `${/*t*/ ctx[52]('dewRisk')}`;
			t59 = space();
			div26 = element("div");
			t60 = text(t60_value);
			t61 = space();
			div29 = element("div");
			button3 = element("button");
			t62 = text(t62_value);
			t63 = space();
			t64 = text(t64_value);
			t65 = space();
			if (if_block4) if_block4.c();
			t66 = space();
			div30 = element("div");
			button4 = element("button");
			t67 = text(t67_value);
			t68 = space();
			t69 = text(t69_value);
			t70 = text(" - ");
			t71 = text(t71_value);
			t72 = space();
			t73 = text(t73_value);
			t74 = space();
			t75 = text(t75_value);
			t76 = space();
			if (if_block5) if_block5.c();
			t77 = space();
			div31 = element("div");
			button5 = element("button");
			t78 = text(t78_value);
			t79 = space();
			t80 = text(t80_value);
			t81 = space();
			if (if_block6) if_block6.c();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(button0, "class", "help-btn svelte-1x2q7q2");
			attr(button0, "title", /*t*/ ctx[52]('help'));
			attr(div2, "class", "help-section svelte-1x2q7q2");
			attr(button1, "class", button1_class_value = "mode-btn " + (/*imagingMode*/ ctx[0] === 'dso' ? 'active' : '') + " svelte-1x2q7q2");
			attr(button2, "class", button2_class_value = "mode-btn " + (/*imagingMode*/ ctx[0] === 'planetary' ? 'active' : '') + " svelte-1x2q7q2");
			attr(div3, "class", "mode-selector svelte-1x2q7q2");
			attr(label0, "for", "focalLength");
			attr(label0, "class", "svelte-1x2q7q2");
			attr(input0, "type", "range");
			attr(input0, "id", "focalLength");
			attr(input0, "min", "50");
			attr(input0, "max", "3000");
			attr(input0, "step", "50");
			attr(div4, "class", "slider-row");
			attr(label1, "for", "pixelSize");
			attr(label1, "class", "svelte-1x2q7q2");
			attr(input1, "type", "range");
			attr(input1, "id", "pixelSize");
			attr(input1, "min", "1.0");
			attr(input1, "max", "9.0");
			attr(input1, "step", "0.01");
			attr(div5, "class", "slider-row");
			set_style(div5, "margin-top", "5px");
			attr(label2, "for", "aperture");
			attr(label2, "class", "svelte-1x2q7q2");
			attr(input2, "type", "range");
			attr(input2, "id", "aperture");
			attr(input2, "min", "50");
			attr(input2, "max", "400");
			attr(input2, "step", "10");
			attr(div6, "class", "slider-row");
			set_style(div6, "margin-top", "5px");
			set_style(div7, "font-size", "0.85em");
			set_style(div7, "opacity", "0.9");
			set_style(div7, "margin-top", "5px");
			set_style(div7, "text-align", "right");
			set_style(div7, "color", "#ffd700");
			attr(div8, "class", "focal-length-section svelte-1x2q7q2");
			set_style(div8, "margin-bottom", "5px");
			attr(div9, "class", "gauge-fill");
			set_style(div9, "--percentage", /*overallScore*/ ctx[36]);
			attr(div10, "class", "score-number svelte-1x2q7q2");
			attr(div11, "class", div11_class_value = "trend-simple " + /*currentTrend*/ ctx[44] + " svelte-1x2q7q2");
			attr(div12, "class", div12_class_value = "astro-status " + getStatusClass(/*overallScore*/ ctx[36]) + " svelte-1x2q7q2");
			attr(div13, "class", "gauge-content svelte-1x2q7q2");
			attr(div14, "class", "gauge-circle svelte-1x2q7q2");
			attr(div15, "class", "score-gauge svelte-1x2q7q2");
			attr(div16, "class", "metric-label svelte-1x2q7q2");
			attr(div17, "class", div17_class_value = "metric-value " + getSeeingClass(/*seeingScore*/ ctx[34]) + " svelte-1x2q7q2");
			attr(div18, "class", "metric-card svelte-1x2q7q2");
			attr(div19, "class", "metric-label svelte-1x2q7q2");
			attr(div20, "class", div20_class_value = "metric-value " + getTransparencyClass(/*transparencyScore*/ ctx[35]) + " svelte-1x2q7q2");
			attr(div21, "class", "metric-card svelte-1x2q7q2");
			attr(div22, "class", "metric-label svelte-1x2q7q2");
			attr(div23, "class", div23_class_value = "metric-value " + getDarkSkyClass(/*isDarkSky*/ ctx[37]) + " svelte-1x2q7q2");
			attr(div24, "class", "metric-card svelte-1x2q7q2");
			attr(div25, "class", "metric-label svelte-1x2q7q2");
			attr(div26, "class", "metric-value svelte-1x2q7q2");
			attr(div27, "class", div27_class_value = "metric-card " + (/*dewRisk*/ ctx[38] === 'critical' ? 'dew-warning' : '') + " svelte-1x2q7q2");
			attr(div28, "class", "metrics-grid svelte-1x2q7q2");
			attr(button3, "class", "toggle-btn svelte-1x2q7q2");
			attr(div29, "class", "diagnostics-toggle svelte-1x2q7q2");
			attr(button4, "class", "toggle-btn svelte-1x2q7q2");
			attr(div30, "class", "hourly-toggle svelte-1x2q7q2");
			attr(button5, "class", "toggle-btn svelte-1x2q7q2");
			attr(div31, "class", "forecast-toggle svelte-1x2q7q2");
			attr(div32, "class", "astro-plugin svelte-1x2q7q2");
			attr(section, "class", "plugin__content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, div32);
			append(div32, div2);
			append(div2, button0);
			append(button0, t4);
			append(button0, t5);
			append(div32, t6);
			if (if_block0) if_block0.m(div32, null);
			append(div32, t7);
			append(div32, div3);
			append(div3, button1);
			append(button1, t8);
			append(div3, t9);
			append(div3, button2);
			append(button2, t10);
			append(div32, t11);
			if (if_block1) if_block1.m(div32, null);
			append(div32, t12);
			append(div32, div8);
			append(div8, div4);
			append(div4, label0);
			append(label0, t13);
			append(label0, t14);
			append(label0, strong0);
			append(strong0, t15);
			append(strong0, t16);
			append(div4, t17);
			append(div4, input0);
			set_input_value(input0, /*focalLength*/ ctx[2]);
			append(div8, t18);
			append(div8, div5);
			append(div5, label1);
			append(label1, t19);
			append(label1, t20);
			append(label1, strong1);
			append(strong1, t21);
			append(strong1, t22);
			append(div5, t23);
			append(div5, input1);
			set_input_value(input1, /*pixelSize*/ ctx[3]);
			append(div8, t24);
			append(div8, div6);
			append(div6, label2);
			append(label2, t25);
			append(label2, t26);
			append(label2, strong2);
			append(strong2, t27);
			append(strong2, t28);
			append(div6, t29);
			append(div6, input2);
			set_input_value(input2, /*aperture*/ ctx[4]);
			append(div8, t30);
			append(div8, div7);
			append(div7, t31);
			append(div7, t32);
			append(div7, strong3);
			append(strong3, t33);
			append(strong3, t34);
			append(div32, t35);
			append(div32, div15);
			append(div15, div14);
			append(div14, div9);
			append(div14, t36);
			append(div14, div13);
			append(div13, div10);
			append(div10, t37);
			append(div10, t38);
			append(div13, t39);
			append(div13, div11);
			if_block2.m(div11, null);
			append(div13, t40);
			append(div13, div12);
			append(div12, t41);
			append(div13, t42);
			if (if_block3) if_block3.m(div13, null);
			append(div32, t43);
			append(div32, div28);
			append(div28, div18);
			append(div18, div16);
			append(div18, t45);
			append(div18, div17);
			append(div17, t46);
			append(div17, t47);
			append(div28, t48);
			append(div28, div21);
			append(div21, div19);
			append(div21, t50);
			append(div21, div20);
			append(div20, t51);
			append(div20, t52);
			append(div28, t53);
			append(div28, div24);
			append(div24, div22);
			append(div24, t55);
			append(div24, div23);
			append(div23, t56);
			append(div28, t57);
			append(div28, div27);
			append(div27, div25);
			append(div27, t59);
			append(div27, div26);
			append(div26, t60);
			append(div32, t61);
			append(div32, div29);
			append(div29, button3);
			append(button3, t62);
			append(button3, t63);
			append(button3, t64);
			append(div32, t65);
			if (if_block4) if_block4.m(div32, null);
			append(div32, t66);
			append(div32, div30);
			append(div30, button4);
			append(button4, t67);
			append(button4, t68);
			append(button4, t69);
			append(button4, t70);
			append(button4, t71);
			append(button4, t72);
			append(button4, t73);
			append(button4, t74);
			append(button4, t75);
			append(div32, t76);
			if (if_block5) if_block5.m(div32, null);
			append(div32, t77);
			append(div32, div31);
			append(div31, button5);
			append(button5, t78);
			append(button5, t79);
			append(button5, t80);
			append(div32, t81);
			if (if_block6) if_block6.m(div32, null);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler_1*/ ctx[59]),
					listen(button0, "click", /*click_handler_2*/ ctx[60]),
					listen(button1, "click", /*click_handler_5*/ ctx[63]),
					listen(button2, "click", /*click_handler_6*/ ctx[64]),
					listen(input0, "change", /*input0_change_input_handler*/ ctx[66]),
					listen(input0, "input", /*input0_change_input_handler*/ ctx[66]),
					listen(input1, "change", /*input1_change_input_handler*/ ctx[67]),
					listen(input1, "input", /*input1_change_input_handler*/ ctx[67]),
					listen(input2, "change", /*input2_change_input_handler*/ ctx[68]),
					listen(input2, "input", /*input2_change_input_handler*/ ctx[68]),
					listen(button3, "click", /*click_handler_7*/ ctx[69]),
					listen(button4, "click", /*click_handler_16*/ ctx[78]),
					listen(button5, "click", /*click_handler_17*/ ctx[79])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*showHelp*/ ctx[46]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_23(ctx);
					if_block0.c();
					if_block0.m(div32, t7);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*imagingMode*/ 1 && button1_class_value !== (button1_class_value = "mode-btn " + (/*imagingMode*/ ctx[0] === 'dso' ? 'active' : '') + " svelte-1x2q7q2")) {
				attr(button1, "class", button1_class_value);
			}

			if (dirty[0] & /*imagingMode*/ 1 && button2_class_value !== (button2_class_value = "mode-btn " + (/*imagingMode*/ ctx[0] === 'planetary' ? 'active' : '') + " svelte-1x2q7q2")) {
				attr(button2, "class", button2_class_value);
			}

			if (/*imagingMode*/ ctx[0] === 'dso') {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_22(ctx);
					if_block1.c();
					if_block1.m(div32, t12);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*focalLength*/ 4) set_data(t15, /*focalLength*/ ctx[2]);

			if (dirty[0] & /*focalLength*/ 4) {
				set_input_value(input0, /*focalLength*/ ctx[2]);
			}

			if (dirty[0] & /*pixelSize*/ 8) set_data(t21, /*pixelSize*/ ctx[3]);

			if (dirty[0] & /*pixelSize*/ 8) {
				set_input_value(input1, /*pixelSize*/ ctx[3]);
			}

			if (dirty[0] & /*aperture*/ 16) set_data(t27, /*aperture*/ ctx[4]);

			if (dirty[0] & /*aperture*/ 16) {
				set_input_value(input2, /*aperture*/ ctx[4]);
			}

			if (dirty[0] & /*pixelSize, focalLength*/ 12 && t33_value !== (t33_value = (206.265 * /*pixelSize*/ ctx[3] / /*focalLength*/ ctx[2]).toFixed(2) + "")) set_data(t33, t33_value);

			if (dirty[1] & /*overallScore*/ 32) {
				set_style(div9, "--percentage", /*overallScore*/ ctx[36]);
			}

			if (dirty[1] & /*overallScore*/ 32 && t37_value !== (t37_value = Math.round(/*overallScore*/ ctx[36]) + "")) set_data(t37, t37_value);

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block2) {
				if_block2.p(ctx, dirty);
			} else {
				if_block2.d(1);
				if_block2 = current_block_type(ctx);

				if (if_block2) {
					if_block2.c();
					if_block2.m(div11, null);
				}
			}

			if (dirty[1] & /*currentTrend*/ 8192 && div11_class_value !== (div11_class_value = "trend-simple " + /*currentTrend*/ ctx[44] + " svelte-1x2q7q2")) {
				attr(div11, "class", div11_class_value);
			}

			if (dirty[1] & /*overallScore*/ 32 && t41_value !== (t41_value = /*getStatusText*/ ctx[49](/*overallScore*/ ctx[36]) + "")) set_data(t41, t41_value);

			if (dirty[1] & /*overallScore*/ 32 && div12_class_value !== (div12_class_value = "astro-status " + getStatusClass(/*overallScore*/ ctx[36]) + " svelte-1x2q7q2")) {
				attr(div12, "class", div12_class_value);
			}

			if (/*scoreReasons*/ ctx[48].length > 0) if_block3.p(ctx, dirty);
			if (dirty[1] & /*seeingScore*/ 8 && t46_value !== (t46_value = Math.round(/*seeingScore*/ ctx[34]) + "")) set_data(t46, t46_value);

			if (dirty[1] & /*seeingScore*/ 8 && div17_class_value !== (div17_class_value = "metric-value " + getSeeingClass(/*seeingScore*/ ctx[34]) + " svelte-1x2q7q2")) {
				attr(div17, "class", div17_class_value);
			}

			if (dirty[1] & /*transparencyScore*/ 16 && t51_value !== (t51_value = Math.round(/*transparencyScore*/ ctx[35]) + "")) set_data(t51, t51_value);

			if (dirty[1] & /*transparencyScore*/ 16 && div20_class_value !== (div20_class_value = "metric-value " + getTransparencyClass(/*transparencyScore*/ ctx[35]) + " svelte-1x2q7q2")) {
				attr(div20, "class", div20_class_value);
			}

			if (dirty[1] & /*isDarkSky*/ 64 && t56_value !== (t56_value = (/*isDarkSky*/ ctx[37]
			? /*t*/ ctx[52]('yes')
			: /*t*/ ctx[52]('no')) + "")) set_data(t56, t56_value);

			if (dirty[1] & /*isDarkSky*/ 64 && div23_class_value !== (div23_class_value = "metric-value " + getDarkSkyClass(/*isDarkSky*/ ctx[37]) + " svelte-1x2q7q2")) {
				attr(div23, "class", div23_class_value);
			}

			if (dirty[1] & /*dewRisk*/ 128 && t60_value !== (t60_value = (/*dewRisk*/ ctx[38] === 'critical'
			? /*t*/ ctx[52]('critical')
			: /*t*/ ctx[52]('low')) + "")) set_data(t60, t60_value);

			if (dirty[1] & /*dewRisk*/ 128 && div27_class_value !== (div27_class_value = "metric-card " + (/*dewRisk*/ ctx[38] === 'critical' ? 'dew-warning' : '') + " svelte-1x2q7q2")) {
				attr(div27, "class", div27_class_value);
			}

			if (dirty[0] & /*showDiagnostics*/ 32 && t62_value !== (t62_value = (/*showDiagnostics*/ ctx[5] ? '▼' : '▶') + "")) set_data(t62, t62_value);

			if (/*showDiagnostics*/ ctx[5]) {
				if (if_block4) {
					if_block4.p(ctx, dirty);
				} else {
					if_block4 = create_if_block_5(ctx);
					if_block4.c();
					if_block4.m(div32, t66);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}

			if (dirty[1] & /*showHourly*/ 16384 && t67_value !== (t67_value = (/*showHourly*/ ctx[45] ? '▼' : '▶') + "")) set_data(t67, t67_value);

			if (dirty[1] & /*currentTime*/ 1024 && t73_value !== (t73_value = /*currentTime*/ ctx[41].toLocaleDateString('es-ES', {
				weekday: 'short',
				day: '2-digit',
				month: '2-digit'
			}) + "")) set_data(t73, t73_value);

			if (dirty[1] & /*currentTime*/ 1024 && t75_value !== (t75_value = /*currentTime*/ ctx[41].toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) + "")) set_data(t75, t75_value);

			if (/*showHourly*/ ctx[45]) {
				if (if_block5) {
					if_block5.p(ctx, dirty);
				} else {
					if_block5 = create_if_block_2(ctx);
					if_block5.c();
					if_block5.m(div32, t77);
				}
			} else if (if_block5) {
				if_block5.d(1);
				if_block5 = null;
			}

			if (dirty[0] & /*showForecast*/ 16384 && t78_value !== (t78_value = (/*showForecast*/ ctx[14] ? '▼' : '▶') + "")) set_data(t78, t78_value);

			if (/*showForecast*/ ctx[14]) {
				if (if_block6) {
					if_block6.p(ctx, dirty);
				} else {
					if_block6 = create_if_block(ctx);
					if_block6.c();
					if_block6.m(div32, null);
				}
			} else if (if_block6) {
				if_block6.d(1);
				if_block6 = null;
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(section);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			if (if_block5) if_block5.d();
			if (if_block6) if_block6.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function calculateTransparencyScore(
	highClouds,
midClouds,
lowClouds,
humidity = 0,
pwv = 0,
aod = 0,
pm25 = 0,
dustMass = -1
) {
	const cloudPenalty = highClouds * 0.8 + midClouds * 0.6 + lowClouds * 0.4;
	let rhPenalty = 0;

	if (humidity > 85) {
		rhPenalty = (humidity - 85) * 2;
	}

	let pwvPenalty = 0;

	if (pwv > 20) {
		pwvPenalty = (pwv - 20) * 0.5;
	}

	let aodPenalty = 0;

	if (aod > 0.05) {
		aodPenalty = Math.min(30, (aod - 0.05) * 60);
	}

	let pmPenalty = 0;

	if (pm25 > 5) {
		pmPenalty = Math.min(20, (pm25 - 5) * 0.5);
	}

	let dustPenalty = 0;

	if (dustMass > 0 && dustMass > 1) {
		dustPenalty = Math.min(15, (dustMass - 1) * 4);
	}

	let score = 100 - cloudPenalty - rhPenalty - pwvPenalty - aodPenalty - pmPenalty - dustPenalty;
	return Math.max(0, score);
}

function calculateDewRisk(temp, dewPt) {
	const gap = temp - dewPt;
	return gap < 2 ? 'critical' : 'low';
}

function getStatusClass(score) {
	if (score >= 80) return 'excellent';
	if (score >= 60) return 'good';
	if (score >= 40) return 'fair';
	if (score >= 20) return 'poor';
	return 'terrible';
}

function getSeeingClass(score) {
	if (score >= 70) return 'good';
	if (score >= 40) return 'fair';
	return 'poor';
}

function getTransparencyClass(score) {
	if (score >= 70) return 'good';
	if (score >= 40) return 'fair';
	return 'poor';
}

function getDarkSkyClass(isDark) {
	return isDark ? 'good' : 'poor';
}

function getTwilightClass(sunAlt) {
	if (sunAlt > -12) return 'poor-value';
	if (sunAlt > -18) return 'fair-value';
	return 'good-value';
}

function getSeeingEstimate(windSpeed) {
	if (windSpeed < 20) return '1.5-2.5" (Excellent)';
	if (windSpeed < 35) return '2.5-3.5" (Good)';
	if (windSpeed < 50) return '3.5-4.5" (Fair)';
	if (windSpeed < 70) return '4.5-6" (Poor)';
	return '>6" (Very Poor)';
}

function getRecommendedExposure(windSpeed, focalLength) {
	const baseExposure = windSpeed < 30 ? 300 : windSpeed < 50 ? 180 : 120;

	const flFactor = focalLength > 1000
	? 0.7
	: focalLength > 500 ? 0.85 : 1.0;

	const recommended = Math.round(baseExposure * flFactor);
	return `${recommended}s (max recommended)`;
}

function getOptimalFocalLength(windSpeed) {
	if (windSpeed < 25) return '< 2000mm (All FL OK)';
	if (windSpeed < 40) return '< 1200mm (Avoid long FL)';
	if (windSpeed < 60) return '< 600mm (Short FL only)';
	return '< 300mm (Wide field only)';
}

function instance($$self, $$props, $$invalidate) {
	const { title } = config;
	let imagingMode = 'dso';
	let dsoType = 'nebula';
	let focalLength = 2032;
	let pixelSize = 3.76;
	let aperture = 203;
	let showDiagnostics = false;
	let showAtmosphericHelp = false;
	let showConditionsHelp = false;
	let showLocationHelp = false;
	let showAstroHelp = false;
	let showEnvironmentHelp = false;
	let showAirQualityHelp = false;
	let showEquipmentHelp = false;
	let showScoreHelp = false;
	let showForecast = false;
	let tempUnit = 'C';
	let windUnit = 'kmh';
	let distanceUnit = 'metric';
	let currentLanguage = 'en';

	const translations = {
		en: {
			excellent: 'EXCELLENT',
			good: 'GOOD',
			fair: 'FAIR',
			poor: 'POOR',
			stayHome: 'STAY HOME',
			yes: 'YES',
			no: 'NO',
			low: 'LOW',
			critical: 'CRITICAL',
			required: 'REQUIRED',
			recommended: 'Recommended',
			essential: 'Essential (High winds)',
			standardOk: 'Standard setup OK',
			immediateRisk: 'Immediate risk',
			withinHour: 'Within 1 hour',
			hours12: '1-2 hours',
			hours24: '2-4 hours',
			hours4plus: '4+ hours',
			daylight: 'Daylight',
			civilTwilight: 'Civil Twilight',
			nauticalTwilight: 'Nautical Twilight',
			astroTwilight: 'Astronomical Twilight',
			astroNight: 'Astronomical Night',
			newMoon: 'New Moon',
			waxingCrescent: 'Waxing Crescent',
			quarterMoon: 'First/Last Quarter',
			gibbous: 'Waxing/Waning Gibbous',
			fullMoon: 'Full Moon',
			belowHorizon: '(Below horizon)',
			aboveHorizon: '(Above horizon)',
			help: 'Help',
			close: 'Close',
			helpTitle: 'Astro Seeing & Transparency Guide',
			helpScore: 'The overall score (0-100%) indicates imaging conditions. 80%+ = Excellent, 60%+ = Good, 40%+ = Fair, 20%+ = Poor.',
			helpDSO: 'DSO Mode: Prioritizes dark skies and transparency. Moon and high clouds heavily penalize the score. Best for nebulae, galaxies, and clusters.',
			helpPlanetary: 'Planetary Mode: Prioritizes atmospheric seeing (steadiness). Less affected by moon and clouds. Best for planets and double stars.',
			helpSeeing: 'Seeing: Atmospheric steadiness. Affected by jet stream winds (250hPa level). Lower wind = better seeing = sharper images.',
			helpTransparency: 'Transparency: Atmospheric clarity. Affected by clouds and humidity. Higher transparency = better contrast and fainter object visibility.',
			helpMoon: 'Moon Phase: Use "DSO Mode" for deep sky (moon heavily penalized). Use "Planetary Mode" for moon/planets (moon ignored).',
			helpEquipment: 'Resolution = (206.265 * PixelSize) / FocalLength. Matching resolution to seeing is key.',
			helpFocalLength: 'Focal Length: Longer focal lengths are more sensitive to poor seeing. Adjust exposure times and autoguiding based on conditions.',
			helpWindows: 'Best observing times (Score > 70).',
			helpTrend: 'Shows if conditions are improving (↗), worsening (↘), or stable (→) over the next 2 hours based on real forecast data.',
			glossaryCoords: 'Coordinates: Precise location for forecast.',
			glossaryTime: 'Time: Local and UTC time reference.',
			glossaryAstroTwilight: 'Astro Twilight: Sun < -18°. Pitch black sky needed for DSO.',
			glossaryMoonPhase: 'Moon Phase: New Moon is best (0% illumination). Full Moon washes out DSOs.',
			glossaryJetStream: 'Jet Stream: High altitude wind. <20m/s (70km/h) is best for sharp images.',
			glossarySeeingFWHM: 'Seeing (FWHM): Atmospheric blur in arcseconds. <2" is good.',
			glossaryCloudLayers: 'Cloud Layers: High clouds hurt transparency most. Low clouds might be below you.',
			glossaryThermalGradient: 'Thermal Gradient: Lapse rate. >6.5°C/km = unstable air. <6°C/km = stable.',
			glossaryPrecipWater: 'Precipitable Water: Vapor volume. <10mm = excellent transparency. >20mm = poor.',
			glossaryStabilityIndex: 'Stability Index: K-Index approx. <20 = stable viewing. >30 = unstable.',
			glossaryDewPointGap: 'Dew Point Gap: Format T-Dew. <2°C puts your optics at risk of fogging.',
			glossarySurfaceWind: 'Surface Wind: >15km/h causes telescope shake/vibration.',
			glossaryHeater: 'Heater: Essential if dew point gap is <2°C.',
			glossaryMaxMag: 'Max Magnification: Limited by seeing. Poor seeing makes high power views blurry.',
			glossaryDSOWeight: 'DSO Weighting: Clouds (Primary), Transparency (20%), Seeing (10%), Moon Penalty.',
			glossaryPlanetaryWeight: 'Planetary Weighting: Seeing (60%), Clouds (30%), Sun/Moon (Minor).',
			glossaryModelDisclaimer: 'Note: Data derived from global numerical weather models (NWP). Local topography may vary.',
			windGusts: 'Wind Gusts',
			humidity: 'Humidity',
			glossaryDust: 'Dust Mass: Concentration of dust particles. Degrades transparency.',
			glossaryCalculation: 'Calculation Logic',
			glossaryCalcDetails: 'Score = 100% - Penalties (Clouds, Humidity >85%, Wind, PM2.5/Dust, Moon).',
			aboutTitle: 'About',
			aboutDesc: 'Advanced Astronomy seeing & transparency forecast for celestial imaging.',
			author: 'Created by',
			visitRepo: 'Source Code',
			glossaryExposure: 'Max Exposure: Limited by wind stability. High winds shake equipment.',
			glossaryOptFL: 'Optimal FL: High turbulence limits resolution. Use shorter focal lengths in poor seeing.',
			dsoType: 'DSO Type',
			galaxies: 'Galaxies',
			nebulae: 'Nebulae (with filters)',
			starClusters: 'Star Clusters',
			focalLength: 'Focal Length',
			pixelSizeLabel: 'Pixel Size',
			apertureLabel: 'Aperture',
			resolution: 'Resolution',
			viewingWindow: 'Viewing Window',
			noGoodWindow: 'No good window',
			planetary: 'Planetary',
			date: 'Date',
			score: 'Score',
			moon: 'Moon',
			hourlyForecast: 'Hourly Forecast',
			sevenDayForecast: '7-Day Forecast',
			timeLocal: 'Time (Local)',
			status: 'Status',
			sunMoon: 'Sun/Moon',
			now: 'Now',
			seeing: 'Seeing',
			transparency: 'Transparency',
			darkSky: 'Dark Sky',
			dewRisk: 'Dew Risk',
			advancedDiagnostics: 'Advanced Diagnostics',
			locationTime: 'Location & Time',
			coordinates: 'Coordinates',
			localTime: 'Local Time',
			exposureTime: 'Exposure Time',
			optimalFLRange: 'Optimal FL Range',
			atmosphericConditions: 'Atmospheric Conditions',
			astronomicalConditions: 'Astronomical Conditions',
			airQuality: 'Air Quality',
			best: 'best',
			scoreBreakdown: 'Score Breakdown',
			seeingScore: 'Seeing Score',
			transparencyScore: 'Transparency Score',
			moonImpact: 'Moon Impact',
			overallScore: 'Overall Score',
			next24Hours: 'Next 24 Hours',
			equipmentSetup: 'Equipment Setup',
			guidingRequired: 'Guiding Required',
			equipmentRecommendations: 'Equipment Recommendations',
			dewHeater: 'Dew Heater',
			autoguiding: 'Autoguiding',
			from: 'from',
			utcTime: 'UTC Time',
			sun: 'Sun',
			moonAbbr: 'Moon',
			bestNearby: 'Best Nearby',
			trend: 'Trend',
			improving: 'Improving',
			worsening: 'Worsening',
			stable: 'Stable',
			at: 'at',
			in3Hours: 'In next 3h',
			feelsLike: 'Potential'
		},
		es: {
			dsoType: 'Tipo DSO',
			galaxies: 'Galaxias',
			nebulae: 'Nebulosas (con filtros)',
			starClusters: 'Cúmulos Estelares',
			focalLength: 'Distancia Focal',
			pixelSizeLabel: 'Tamaño de Píxel',
			apertureLabel: 'Apertura',
			resolution: 'Resolución',
			viewingWindow: 'Ventana de Observación',
			noGoodWindow: 'Sin ventana buena',
			planetary: 'Planetario',
			date: 'Fecha',
			score: 'Puntaje',
			moon: 'Luna',
			hourlyForecast: 'Pronóstico por Hora',
			sevenDayForecast: 'Pronóstico 7 Días',
			timeLocal: 'Hora (Local)',
			status: 'Estado',
			sunMoon: 'Sol/Luna',
			now: 'Ahora',
			seeing: 'Seeing',
			transparency: 'Transparencia',
			darkSky: 'Cielo Oscuro',
			dewRisk: 'Riesgo de Rocío',
			advancedDiagnostics: 'Diagnósticos Avanzados',
			locationTime: 'Ubicación y Hora',
			coordinates: 'Coordenadas',
			localTime: 'Hora Local',
			exposureTime: 'Tiempo de Exposición',
			optimalFLRange: 'Rango DF Óptimo',
			atmosphericConditions: 'Condiciones Atmosféricas',
			astronomicalConditions: 'Condiciones Astronómicas',
			airQuality: 'Calidad del Aire',
			best: 'mejor',
			scoreBreakdown: 'Desglose de Puntaje',
			seeingScore: 'Puntaje Seeing',
			transparencyScore: 'Puntaje Transparencia',
			moonImpact: 'Impacto Lunar',
			overallScore: 'Puntaje General',
			next24Hours: 'Próximas 24 Horas',
			equipmentSetup: 'Configuración de Equipo',
			guidingRequired: 'Guiado Requerido',
			equipmentRecommendations: 'Recomendaciones de Equipo',
			dewHeater: 'Calentador de Rocío',
			autoguiding: 'Autoguiado',
			from: 'desde',
			utcTime: 'Hora UTC',
			sun: 'Sol',
			moonAbbr: 'Luna',
			bestNearby: 'Mejor Cercana',
			trend: 'Tendencia',
			improving: 'Mejorando',
			worsening: 'Empeorando',
			stable: 'Estable',
			at: 'a las',
			in3Hours: 'En próximas 3h',
			feelsLike: 'Potencial',
			glossaryExposure: 'Exp. Max: Limitada por viento. Vientos fuertes mueven el equipo.',
			glossaryOptFL: 'DF Óptima: Turbulencia limita resolución. Usa DF más corta con mal seeing.',
			aboutTitle: 'Acerca de',
			aboutDesc: 'Pronóstico avanzado de Seeing y Transparencia para astronomía.',
			author: 'Creado por',
			visitRepo: 'Código Fuente',
			excellent: 'EXCELENTE',
			good: 'BUENO',
			fair: 'REGULAR',
			poor: 'MALO',
			stayHome: 'QUÉDATE EN CASA',
			yes: 'SÍ',
			no: 'NO',
			low: 'BAJO',
			critical: 'CRÍTICO',
			required: 'REQUERIDO',
			recommended: 'Recomendado',
			essential: 'Esencial (Vientos fuertes)',
			standardOk: 'Configuración estándar OK',
			immediateRisk: 'Riesgo inmediato',
			withinHour: 'En 1 hora',
			hours12: '1-2 horas',
			hours24: '2-4 horas',
			hours4plus: '4+ horas',
			daylight: 'Luz del día',
			civilTwilight: 'Crepúsculo Civil',
			nauticalTwilight: 'Crepúsculo Náutico',
			astroTwilight: 'Crepúsculo Astronómico',
			astroNight: 'Noche Astronómica',
			newMoon: 'Luna Nueva',
			waxingCrescent: 'Cuarto Creciente',
			quarterMoon: 'Cuarto Menguante',
			gibbous: 'Gibosa Creciente/Menguante',
			fullMoon: 'Luna Llena',
			belowHorizon: '(Bajo horizonte)',
			aboveHorizon: '(Sobre horizonte)',
			help: 'Ayuda',
			close: 'Cerrar',
			helpTitle: 'Guía de Seeing Astronómico',
			helpScore: 'El puntaje general (0-100%) indica las condiciones de imagen. 80%+ = Excelente, 60%+ = Bueno, 40%+ = Regular, 20%+ = Malo.',
			helpDSO: 'Modo DSO: Prioriza cielos oscuros y transparencia. La luna y nubes altas penalizan mucho el puntaje. Mejor para nebulosas, galaxias y cúmulos.',
			helpPlanetary: 'Modo Planetario: Prioriza el seeing atmosférico (estabilidad). Menos afectado por luna y nubes. Mejor para planetas y estrellas dobles.',
			helpSeeing: 'Seeing: Estabilidad atmosférica. Afectado por vientos de corriente en chorro (nivel 250hPa). Menos viento = mejor seeing = imágenes más nítidas.',
			helpTransparency: 'Transparencia: Claridad atmosférica. Afectada por nubes y humedad. Mayor transparencia = mejor contraste y visibilidad de objetos débiles.',
			helpMoon: 'Impacto Lunar: Varía según el tipo de DSO. Las nebulosas (con filtros) se afectan menos. Las galaxias se afectan mucho. Planifica en luna nueva para mejores resultados.',
			helpFocalLength: 'Distancia Focal: Distancias focales largas son más sensibles al mal seeing. Ajusta tiempos de exposición y autoguiado según condiciones.',
			helpWindows: 'Ventanas de Observación: Muestran períodos óptimos con horarios de inicio/fin, duración y hora pico. Barras verdes indican períodos buenos.',
			helpTrend: 'Muestra si las condiciones están mejorando (↗), empeorando (↘), o estables (→) en las próximas 2 horas basado en datos reales del pronóstico.'
		},
		fr: {
			excellent: 'EXCELLENT',
			good: 'BON',
			fair: 'MOYEN',
			poor: 'MAUVAIS',
			stayHome: 'RESTE CHEZ TOI',
			yes: 'OUI',
			no: 'NON',
			low: 'FAIBLE',
			critical: 'CRITIQUE',
			required: 'REQUIS',
			recommended: 'Recommandé',
			essential: 'Essentiel (Vents forts)',
			standardOk: 'Configuration standard OK',
			immediateRisk: 'Risque immédiat',
			withinHour: 'Dans 1 heure',
			hours12: '1-2 heures',
			hours24: '2-4 heures',
			hours4plus: '4+ heures',
			daylight: 'Jour',
			civilTwilight: 'Crépuscule Civil',
			nauticalTwilight: 'Crépuscule Nautique',
			astroTwilight: 'Crépuscule Astronomique',
			astroNight: 'Nuit Astronomique',
			newMoon: 'Nouvelle Lune',
			waxingCrescent: 'Croissant',
			quarterMoon: 'Premier/Dernier Quartier',
			gibbous: 'Gibbeuse',
			fullMoon: 'Pleine Lune',
			belowHorizon: '(Sous horizon)',
			aboveHorizon: '(Au-dessus horizon)'
		},
		de: {
			excellent: 'AUSGEZEICHNET',
			good: 'GUT',
			fair: 'MÄSSIG',
			poor: 'SCHLECHT',
			stayHome: 'ZU HAUSE BLEIBEN',
			yes: 'JA',
			no: 'NEIN',
			low: 'NIEDRIG',
			critical: 'KRITISCH',
			required: 'ERFORDERLICH',
			recommended: 'Empfohlen',
			essential: 'Wesentlich (Starke Winde)',
			standardOk: 'Standard-Setup OK',
			immediateRisk: 'Sofortiges Risiko',
			withinHour: 'Innerhalb 1 Stunde',
			hours12: '1-2 Stunden',
			hours24: '2-4 Stunden',
			hours4plus: '4+ Stunden',
			daylight: 'Tageslicht',
			civilTwilight: 'Bürgerliche Dämmerung',
			nauticalTwilight: 'Nautische Dämmerung',
			astroTwilight: 'Astronomische Dämmerung',
			astroNight: 'Astronomische Nacht',
			newMoon: 'Neumond',
			waxingCrescent: 'Zunehmende Sichel',
			quarterMoon: 'Erstes/Letztes Viertel',
			gibbous: 'Zunehmender/Abnehmender Mond',
			fullMoon: 'Vollmond',
			belowHorizon: '(Unter Horizont)',
			aboveHorizon: '(Über Horizont)'
		},
		it: {
			excellent: 'ECCELLENTE',
			good: 'BUONO',
			fair: 'DISCRETO',
			poor: 'SCARSO',
			stayHome: 'RESTA A CASA',
			yes: 'SÌ',
			no: 'NO',
			low: 'BASSO',
			critical: 'CRITICO',
			required: 'RICHIESTO',
			recommended: 'Raccomandato',
			essential: 'Essenziale (Venti forti)',
			standardOk: 'Configurazione standard OK',
			immediateRisk: 'Rischio immediato',
			withinHour: 'Entro 1 ora',
			hours12: '1-2 ore',
			hours24: '2-4 ore',
			hours4plus: '4+ ore',
			daylight: 'Luce del giorno',
			civilTwilight: 'Crepuscolo Civile',
			nauticalTwilight: 'Crepuscolo Nautico',
			astroTwilight: 'Crepuscolo Astronomico',
			astroNight: 'Notte Astronomica',
			newMoon: 'Luna Nuova',
			waxingCrescent: 'Falce Crescente',
			quarterMoon: 'Primo/Ultimo Quarto',
			gibbous: 'Gibbosa Crescente/Calante',
			fullMoon: 'Luna Piena',
			belowHorizon: '(Sotto orizzonte)',
			aboveHorizon: '(Sopra orizzonte)'
		},
		pt: {
			excellent: 'EXCELENTE',
			good: 'BOM',
			fair: 'REGULAR',
			poor: 'RUIM',
			stayHome: 'FIQUE EM CASA',
			yes: 'SIM',
			no: 'NÃO',
			low: 'BAIXO',
			critical: 'CRÍTICO',
			required: 'NECESSÁRIO',
			recommended: 'Recomendado',
			essential: 'Essencial (Ventos fortes)',
			standardOk: 'Configuração padrão OK',
			immediateRisk: 'Risco imediato',
			withinHour: 'Em 1 hora',
			hours12: '1-2 horas',
			hours24: '2-4 horas',
			hours4plus: '4+ horas',
			daylight: 'Luz do dia',
			civilTwilight: 'Crepúsculo Civil',
			nauticalTwilight: 'Crepúsculo Náutico',
			astroTwilight: 'Crepúsculo Astronômico',
			astroNight: 'Noite Astronômica',
			newMoon: 'Lua Nova',
			waxingCrescent: 'Lua Crescente',
			quarterMoon: 'Quarto Crescente/Minguante',
			gibbous: 'Gibosa Crescente/Minguante',
			fullMoon: 'Lua Cheia',
			belowHorizon: '(Abaixo horizonte)',
			aboveHorizon: '(Acima horizonte)'
		}
	};

	let windSpeed250 = 0;
	let windGusts = 0;
	let humidity = 0;
	let highClouds = 0;
	let midClouds = 0;
	let lowClouds = 0;
	let totalCloudCover = 0;
	let temperature = 10;
	let dewPoint = 5;
	let thermalGradient = 0;
	let precipitableWater = 0;
	let stabilityIndex = 0;
	let aod = -1;
	let pm25 = 0;
	let dust = -1;
	let hasAirQuality = false;
	let scoreReasons = [];
	let meteogramCache = null;
	let airQualityCache = null;
	let moonAltitude = 0;
	let moonIllumination = 0;
	let sunAltitude = 0;
	let seeingScore = 0;
	let transparencyScore = 0;
	let overallScore = 0;
	let isDarkSky = false;
	let dewRisk = 'low';
	let currentLat = 50.0;
	let currentLon = 14.0;
	let currentTime = new Date();
	let forecastData = [];
	let hourlyData = [];
	let currentTrend = 'stable';
	let showHourly = false;
	let showHelp = false;
	let weatherDataInterval;
	let astronomyInterval;
	let mapMoveTimeout;

	const onopen = _params => {
		
	};

	function calculateSeeingScore(windSpeed, focalLength, gusts = 0, thermalGrad = 0) {
		let baseScore;

		if (windSpeed < 70) {
			baseScore = 100 - windSpeed / 70 * 10;
		} else if (windSpeed < 120) {
			baseScore = 90 - (windSpeed - 70) / 50 * 20;
		} else if (windSpeed < 180) {
			baseScore = 70 - (windSpeed - 120) / 60 * 30;
		} else {
			baseScore = Math.max(0, 40 - (windSpeed - 180) / 100 * 40);
		}

		let gustPenalty = 0;

		if (gusts > 15) {
			gustPenalty = Math.min(50, (gusts - 15) * 1.5);
		}

		let thermalPenalty = 0;

		if (thermalGrad > 6.5) {
			thermalPenalty = Math.min(20, (thermalGrad - 6.5) * 10);
		}

		const resolution = 206.265 * pixelSize / focalLength;
		const estimatedSeeing = 1.5 + windSpeed250 / 40 * 2.5;
		let samplingPenalty = 0;

		if (resolution < estimatedSeeing) {
			samplingPenalty = Math.min(25, (estimatedSeeing / resolution - 1) * 8);
		}

		let aperturePenalty = 0;

		if (aperture > 150 && windSpeed250 > 20) {
			aperturePenalty = Math.min(10, (aperture - 150) * 0.05);
		}

		return Math.max(0, Math.min(100, baseScore - gustPenalty - thermalPenalty - samplingPenalty - aperturePenalty));
	}

	function calculateDSOScore() {
		let score = 100;
		let reasons = [];

		if (sunAltitude > 0) {
			return 5;
		} else if (sunAltitude > -18) {
			const twilightProgress = (sunAltitude + 18) / 18;
			const sigmoidPenalty = 95 / (1 + Math.exp(-8 * (twilightProgress - 0.5)));
			score -= sigmoidPenalty;
			reasons.push(`Twilight penalty: -${sigmoidPenalty.toFixed(0)}`);
		}

		const effectiveCloudCover = Math.max(highClouds, midClouds * 0.9, lowClouds * 0.8);

		if (effectiveCloudCover > 0) {
			const penalty = effectiveCloudCover * 0.8;
			score -= penalty;
			reasons.push(`Cloud penalty (${effectiveCloudCover}%): -${penalty.toFixed(0)}`);
		}

		if (moonAltitude > 0) {
			const moonFactor = moonIllumination * (0.3 + Math.max(0, moonAltitude) / 90 * 0.7);
			let moonPenalty = 0;

			switch (dsoType) {
				case 'nebula':
					moonPenalty = moonFactor * 25;
					break;
				case 'galaxy':
					moonPenalty = moonFactor * 50;
					break;
				case 'cluster':
					moonPenalty = moonFactor * 30;
					break;
			}

			score -= moonPenalty;
			reasons.push(`Moon penalty (${(moonIllumination * 100).toFixed(0)}%): -${moonPenalty.toFixed(0)}`);
		}

		const seeingContribution = seeingScore * 0.2;
		const transparencyContribution = transparencyScore * 0.2;
		score = score * 0.6 + seeingContribution + transparencyContribution;
		return Math.max(5, Math.min(100, score));
	}

	function calculatePlanetaryScore() {
		let score = 100;
		score = seeingScore * 0.6;
		const effectiveCloudCover = Math.max(highClouds, midClouds, lowClouds);
		score += (100 - effectiveCloudCover) * 0.3;

		if (sunAltitude > 0) {
			score -= 20;
		} else if (sunAltitude > -6) {
			score -= 10;
		}

		if (sunAltitude < -12) {
			score += 10;
		}

		return Math.max(5, Math.min(100, score));
	}

	function calculateOverallScore() {
		if (imagingMode === 'dso') {
			return calculateDSOScore();
		} else {
			return calculatePlanetaryScore();
		}
	}

	function calculateDarkSky() {
		return sunAltitude < -18;
	}

	function getStatusText(score) {
		if (score >= 80) return t('excellent');
		if (score >= 60) return t('good');
		if (score >= 40) return t('fair');
		if (score >= 20) return t('poor');
		return t('stayHome');
	}

	function formatTemperature(tempC, showBoth = false) {
		const tempK = tempC + 273.15;
		const converted = metrics.temp.convertValue(tempK);

		if (showBoth) {
			const tempF = tempC * 9 / 5 + 32;
			return `${tempC.toFixed(1)}°C / ${tempF.toFixed(1)}°F`;
		}

		return converted;
	}

	function formatWindSpeed(kmh) {
		const ms = kmh / 3.6;
		return metrics.wind.convertValue(ms);
	}

	function detectLanguage() {
		try {
			if (store && store.get) {
				const windyLang = store.get('lang');

				if (windyLang) {
					if (windyLang.startsWith('es')) return 'es';
					if (windyLang.startsWith('fr')) return 'fr';
					if (windyLang.startsWith('de')) return 'de';
					if (windyLang.startsWith('it')) return 'it';
					if (windyLang.startsWith('pt')) return 'pt';
					if (windyLang.startsWith('en')) return 'en';
				}
			}
		} catch(e) {
			
		}

		const locale = navigator.language || 'en-US';
		if (locale.startsWith('es')) return 'es';
		if (locale.startsWith('fr')) return 'fr';
		if (locale.startsWith('de')) return 'de';
		if (locale.startsWith('it')) return 'it';
		if (locale.startsWith('pt')) return 'pt';
		return 'en';
	}

	function t(key) {
		return translations[currentLanguage][key] || translations.en[key];
	}

	function updateUnitsFromWindy() {
		currentLanguage = detectLanguage();

		try {
			if (store && store.get) {
				const tempUnits = store.get('tempUnits');

				if (tempUnits) {
					tempUnit = tempUnits === 'F' ? 'F' : 'C';
					console.log('Temperature unit from Windy:', tempUnit);
				}

				const windUnits = store.get('windUnits');

				if (windUnits) {
					windUnit = windUnits;
					console.log('Wind unit from Windy:', windUnit);
				}

				const units = store.get('units');

				if (units) {
					distanceUnit = units === 'imperial' ? 'imperial' : 'metric';
					console.log('Distance unit from Windy:', distanceUnit);
				}
			}
		} catch(e) {
			console.log('Could not get unit preferences from Windy:', e);
			const locale = navigator.language || 'en-US';

			if (locale.includes('US')) {
				tempUnit = 'F';
				windUnit = 'mph';
				distanceUnit = 'imperial';
				console.log('Using US units as fallback');
			} else if (locale.includes('GB')) {
				tempUnit = 'C';
				windUnit = 'mph';
				distanceUnit = 'imperial';
				console.log('Using UK units as fallback');
			} else {
				tempUnit = 'C';
				windUnit = 'kmh';
				distanceUnit = 'metric';
				console.log('Using metric units as fallback');
			}
		}
	}

	function getTwilightPhase(sunAlt) {
		if (sunAlt > -0.833) return t('daylight');
		if (sunAlt > -6) return t('civilTwilight');
		if (sunAlt > -12) return t('nauticalTwilight');
		if (sunAlt > -18) return t('astroTwilight');
		return t('astroNight');
	}

	function getMoonPhase(illumination) {
		if (illumination < 0.02) return t('newMoon');
		if (illumination < 0.25) return t('waxingCrescent');
		if (illumination < 0.75) return t('quarterMoon');
		if (illumination < 0.98) return t('gibbous');
		return t('fullMoon');
	}

	function updateTotalCloudCover() {
		$$invalidate(21, totalCloudCover = Math.max(highClouds, midClouds, lowClouds));
	}

	function getDewFormationTime(temp, dewPt) {
		const gap = temp - dewPt;
		if (gap < 1) return t('immediateRisk');
		if (gap < 2) return t('withinHour');
		if (gap < 3) return t('hours12');
		if (gap < 5) return t('hours24');
		return t('hours4plus');
	}

	function getMoonImpact() {
		if (moonAltitude <= 0) return 0;
		let impact = 0;

		switch (dsoType) {
			case 'nebula':
				impact = moonIllumination * 20;
				break;
			case 'galaxy':
				impact = moonIllumination * 50;
				break;
			case 'cluster':
				impact = moonIllumination * 35;
				break;
		}

		return Math.round(impact);
	}

	function calculateHourlyScoreForTime(date) {
		const sunPos = suncalcExports.getPosition(date, currentLat, currentLon);
		const moonPos = suncalcExports.getMoonPosition(date, currentLat, currentLon);
		const moonIllum = suncalcExports.getMoonIllumination(date);
		const sunAlt = sunPos.altitude * (180 / Math.PI);
		const moonAlt = moonPos.altitude * (180 / Math.PI);
		let hourWindSpeed = windSpeed250;
		let hourHighClouds = highClouds;
		let hourMidClouds = midClouds;
		let hourLowClouds = lowClouds;

		if (meteogramCache && meteogramCache.hours.length > 0) {
			const targetTs = date.getTime();
			let closestIndex = 0;
			let minDiff = Infinity;

			meteogramCache.hours.forEach((ts, i) => {
				const diff = Math.abs(ts - targetTs);

				if (diff < minDiff) {
					minDiff = diff;
					closestIndex = i;
				}
			});

			const meteoData = meteogramCache.data;
			const windU = meteoData['wind_u-200h']?.[closestIndex] ?? meteoData['wind_u-300h']?.[closestIndex] ?? 0;
			const windV = meteoData['wind_v-200h']?.[closestIndex] ?? meteoData['wind_v-300h']?.[closestIndex] ?? 0;
			hourWindSpeed = Math.sqrt(windU * windU + windV * windV) * 3.6;
			const rhHigh = meteoData['rh-200h']?.[closestIndex] ?? meteoData['rh-300h']?.[closestIndex] ?? 0;
			const rhMid = meteoData['rh-500h']?.[closestIndex] ?? 0;
			const rhLow = meteoData['rh-850h']?.[closestIndex] ?? 0;

			hourHighClouds = rhHigh > 70
			? Math.min(100, (rhHigh - 40) * 1.67)
			: rhHigh > 40 ? (rhHigh - 40) * 1.67 : 0;

			hourMidClouds = rhMid > 70
			? Math.min(100, (rhMid - 40) * 1.67)
			: rhMid > 40 ? (rhMid - 40) * 1.67 : 0;

			hourLowClouds = rhLow > 70
			? Math.min(100, (rhLow - 40) * 1.67)
			: rhLow > 40 ? (rhLow - 40) * 1.67 : 0;
		}

		const seeingScoreHour = calculateSeeingScore(hourWindSpeed, focalLength);
		const transparencyScoreHour = calculateTransparencyScore(hourHighClouds, hourMidClouds, hourLowClouds);
		let score = 100;

		if (imagingMode === 'dso') {
			score -= hourHighClouds * 0.8;
			score -= hourMidClouds * 0.6;
			score -= hourLowClouds * 0.5;

			if (moonAlt > 0) {
				let moonPenalty = 0;

				switch (dsoType) {
					case 'nebula':
						moonPenalty = moonIllum.fraction * 20;
						break;
					case 'galaxy':
						moonPenalty = moonIllum.fraction * 50;
						break;
					case 'cluster':
						moonPenalty = moonIllum.fraction * 35;
						break;
				}

				score -= moonPenalty;
			}

			if (sunAlt > 0) {
				return 5;
			} else if (sunAlt > -18) {
				const twilightProgress = (sunAlt + 18) / 18;
				const sigmoidPenalty = 90 / (1 + Math.exp(-8 * (twilightProgress - 0.5)));
				score -= sigmoidPenalty;
			}

			score = score * 0.7 + transparencyScoreHour * 0.3;
		} else {
			score = seeingScoreHour;
		}

		return Math.max(0, Math.min(100, score));
	}

	function findViewingWindow(date) {
		const sunTimes = suncalcExports.getTimes(date, currentLat, currentLon);
		const nextDay = new Date(date);
		nextDay.setDate(nextDay.getDate() + 1);
		const nextSunTimes = suncalcExports.getTimes(nextDay, currentLat, currentLon);
		const nightStart = sunTimes.sunset;
		const nightEnd = nextSunTimes.sunrise;

		if (!nightStart || !nightEnd || isNaN(nightStart.getTime()) || isNaN(nightEnd.getTime())) {
			return null;
		}

		const scores = [];
		let currentHour = new Date(nightStart);
		currentHour.setMinutes(0, 0, 0);

		while (currentHour <= nightEnd) {
			const score = calculateHourlyScoreForTime(currentHour);
			scores.push({ time: new Date(currentHour), score });
			currentHour.setHours(currentHour.getHours() + 1);
		}

		const goodHours = scores.filter(s => s.score >= 40);
		if (goodHours.length === 0) return null;
		const windows = [];
		let windowStart = goodHours[0].time;
		let windowEnd = goodHours[0].time;

		for (let i = 1; i < goodHours.length; i++) {
			const prevTime = goodHours[i - 1].time.getTime();
			const currTime = goodHours[i].time.getTime();
			const hourDiff = (currTime - prevTime) / (1000 * 60 * 60);

			if (hourDiff <= 1.5) {
				windowEnd = goodHours[i].time;
			} else {
				const duration = Math.round((windowEnd.getTime() - windowStart.getTime()) / (1000 * 60 * 60)) + 1;

				windows.push({
					start: windowStart,
					end: windowEnd,
					duration
				});

				windowStart = goodHours[i].time;
				windowEnd = goodHours[i].time;
			}
		}

		const lastDuration = Math.round((windowEnd.getTime() - windowStart.getTime()) / (1000 * 60 * 60)) + 1;

		windows.push({
			start: windowStart,
			end: windowEnd,
			duration: lastDuration
		});

		const bestHourData = goodHours.reduce((best, current) => current.score > best.score ? current : best);

		const formatTime = d => {
			const h = d.getHours();
			const m = d.getMinutes();
			return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
		};

		const windowStrings = windows.map(w => {
			const endTime = new Date(w.end.getTime() + 60 * 60 * 1000);
			return `${formatTime(w.start)}-${formatTime(endTime)}`;
		});

		const totalDuration = windows.reduce((sum, w) => sum + w.duration, 0);

		return {
			start: windowStrings.join(', '),
			end: '',
			duration: `${totalDuration}h`,
			bestHour: formatTime(bestHourData.time)
		};
	}

	function generateHourlyForecast() {
		const rawScores = [];
		const baseDate = new Date(currentTime);
		const startTime = new Date(baseDate);
		startTime.setMinutes(0, 0, 0);
		console.log('Generating 24-hour forecast starting from:', startTime.toISOString());

		for (let i = 0; i < 24; i++) {
			const hourTime = new Date(startTime);
			hourTime.setHours(startTime.getHours() + i);
			const score = calculateHourlyScoreForTime(hourTime);
			const sunPos = suncalcExports.getPosition(hourTime, currentLat, currentLon);
			const moonPos = suncalcExports.getMoonPosition(hourTime, currentLat, currentLon);
			const now = new Date();
			const daysDiff = Math.floor((hourTime.getTime() - now.getTime()) / (24 * 3600000));
			let timeLabel = hourTime.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

			if (daysDiff > 0) {
				timeLabel += ` (+${daysDiff}d)`;
			} else if (daysDiff < 0) {
				timeLabel += ` (${daysDiff}d)`;
			}

			rawScores.push({
				time: hourTime,
				score: Math.round(score),
				sunAlt: sunPos.altitude * (180 / Math.PI),
				moonAlt: moonPos.altitude * (180 / Math.PI),
				timeLabel
			});
		}

		$$invalidate(43, hourlyData = rawScores.map((data, index) => {
			const prevScore = index > 0 ? rawScores[index - 1].score : data.score;

			const nextScore = index < rawScores.length - 1
			? rawScores[index + 1].score
			: data.score;

			const avgChange = (data.score - prevScore + (nextScore - data.score)) / 2;
			let trend;

			if (avgChange > 5) {
				trend = 'up';
			} else if (avgChange < -5) {
				trend = 'down';
			} else {
				trend = 'stable';
			}

			return {
				hour: data.timeLabel,
				score: data.score,
				status: getStatusText(data.score),
				sunAlt: data.sunAlt,
				moonAlt: data.moonAlt,
				isGoodViewing: data.score >= 40,
				trend
			};
		}));

		if (rawScores.length >= 3) {
			const currentScore = rawScores[0]?.score || 0;
			const in2Hours = rawScores[2]?.score || currentScore;
			const trendDiff = in2Hours - currentScore;

			if (trendDiff > 10) {
				$$invalidate(44, currentTrend = 'improving');
			} else if (trendDiff < -10) {
				$$invalidate(44, currentTrend = 'worsening');
			} else {
				$$invalidate(44, currentTrend = 'stable');
			}
		}

		console.log('Hourly forecast generated: 24 hours starting from', startTime.toLocaleString('es-ES'));
	}

	function generateForecast() {
		$$invalidate(42, forecastData = []);
		const baseDate = currentTime;
		console.log('Generating realistic forecast from:', baseDate.toISOString());

		for (let i = 0; i < 7; i++) {
			const forecastDate = new Date(baseDate);
			forecastDate.setDate(baseDate.getDate() + i);
			forecastDate.setHours(23, 0, 0, 0);
			const moonIllum = suncalcExports.getMoonIllumination(forecastDate);
			const sunPos = suncalcExports.getPosition(forecastDate, currentLat, currentLon);
			const moonPos = suncalcExports.getMoonPosition(forecastDate, currentLat, currentLon);
			const sunAlt = sunPos.altitude * (180 / Math.PI);
			const moonAlt = moonPos.altitude * (180 / Math.PI);
			const score = calculateHourlyScoreForTime(forecastDate);
			console.log(`Day ${i}: Score ${score.toFixed(0)}% (Moon ${(moonIllum.fraction * 100).toFixed(0)}%)`);
			const viewingWindow = findViewingWindow(forecastDate);

			forecastData.push({
				date: forecastDate.toLocaleDateString('es-ES', {
					weekday: 'short',
					month: '2-digit',
					day: '2-digit'
				}),
				score: Math.round(score),
				moonIllum: moonIllum.fraction,
				status: getStatusText(score),
				sunAlt,
				moonAlt,
				viewingWindow: viewingWindow ?? undefined
			});
		}

		const avgScore = forecastData.reduce((sum, day) => sum + day.score, 0) / forecastData.length;
		console.log(`Forecast complete - Average score: ${avgScore.toFixed(1)}%`);
	}

	function updateAstronomicalData() {
		let targetTime = new Date();

		try {
			if (store && store.get) {
				const windyTimestamp = store.get('timestamp');

				if (windyTimestamp) {
					targetTime = new Date(windyTimestamp);
					console.log(`Using Windy timestamp for calculations: ${targetTime.toISOString()}`);
				}
			}
		} catch(e) {
			console.log('Using current time for astronomical calculations:', e);
		}

		$$invalidate(41, currentTime = targetTime);
		const sunPos = suncalcExports.getPosition(targetTime, currentLat, currentLon);
		const moonPos = suncalcExports.getMoonPosition(targetTime, currentLat, currentLon);
		const moonIllum = suncalcExports.getMoonIllumination(targetTime);
		$$invalidate(33, sunAltitude = sunPos.altitude * (180 / Math.PI));
		$$invalidate(31, moonAltitude = moonPos.altitude * (180 / Math.PI));
		$$invalidate(32, moonIllumination = moonIllum.fraction);
		$$invalidate(37, isDarkSky = calculateDarkSky());

		console.log('Astronomical data updated:', {
			time: targetTime.toISOString(),
			location: `${currentLat.toFixed(3)}, ${currentLon.toFixed(3)}`,
			sun: `${sunAltitude.toFixed(1)}°`,
			moon: `${moonAltitude.toFixed(1)}° (${(moonIllumination * 100).toFixed(0)}%)`,
			darkSky: isDarkSky
		});

		updateScores();
	}

	function updateScores() {
		$$invalidate(34, seeingScore = calculateSeeingScore(windSpeed250, focalLength, windGusts, thermalGradient));
		$$invalidate(35, transparencyScore = calculateTransparencyScore(highClouds, midClouds, lowClouds, humidity, precipitableWater, aod, pm25, dust));
		$$invalidate(36, overallScore = calculateOverallScore());
		$$invalidate(38, dewRisk = calculateDewRisk(temperature, dewPoint));
	}

	async function fetchAirQuality(lat, lon) {
		try {
			if (airQualityCache && Math.abs(airQualityCache.lat - lat) < 0.001 && Math.abs(airQualityCache.lon - lon) < 0.001) {
				if (hasAirQuality) refreshWeatherDataFromCache();
				return;
			}

			const result = await getPointForecastData('cams', { lat, lon, step: 3 });
			console.log('CAMS Point Forecast Result:', result);

			if (!result || !result.data) {
				$$invalidate(30, hasAirQuality = false);
				airQualityCache = null;
				return;
			}

			console.log('CAMS Point Forecast Keys:', Object.keys(result.data));
			const dataHash = result.data;
			const actualData = dataHash.data || dataHash;

			if (!actualData['pm2p5'] && !actualData['chemsDustsm']) {
				console.warn('CAMS data missing required keys (pm2p5, chemsDustsm). Got:', Object.keys(actualData));
				$$invalidate(30, hasAirQuality = false);
				return;
			}

			airQualityCache = {
				hours: actualData.ts || actualData.hours,
				data: actualData,
				lat,
				lon
			};

			if (!airQualityCache.hours) {
				console.warn('CAMS data missing timestamp (ts/hours).');
				$$invalidate(30, hasAirQuality = false);
				return;
			}

			$$invalidate(30, hasAirQuality = true);
			console.log('Air Quality (CAMS) cached successfully via PointForecast.');
			refreshWeatherDataFromCache();
		} catch(e) {
			console.warn('Air Quality fetch failed:', e);
			$$invalidate(30, hasAirQuality = false);
			airQualityCache = null;
		}
	}

	function updateWeatherData() {
		const prevLat = currentLat;
		const prevLon = currentLon;
		let newLat = currentLat;
		let newLon = currentLon;
		let sourceUsed = 'none';

		if (picker && picker.getParams) {
			const pickerParams = picker.getParams();

			if (pickerParams && pickerParams.lat !== undefined) {
				newLat = pickerParams.lat;
				newLon = pickerParams.lon;
				sourceUsed = 'picker';
			}
		}

		if (sourceUsed === 'none' && map && map.getCenter) {
			const center = map.getCenter();

			if (center) {
				newLat = center.lat;
				newLon = center.lng;
				sourceUsed = 'map';
			}
		}

		const locationChanged = Math.abs(newLat - prevLat) > 0.001 || Math.abs(newLon - prevLon) > 0.001;

		if (locationChanged) {
			$$invalidate(39, currentLat = newLat);
			$$invalidate(40, currentLon = newLon);
			console.log(`Location changed (${sourceUsed}): ${currentLat.toFixed(3)}, ${currentLon.toFixed(3)}`);
			meteogramCache = null;
			airQualityCache = null;
		} else {
			if (meteogramCache) {
				refreshWeatherDataFromCache();
				return;
			}
		}

		const validModels = [
			'ecmwf',
			'ecmwfAnalysis',
			'ecmwfWaves',
			'ecmwfAifs',
			'gfs',
			'gfsWaves',
			'icon',
			'iconD2',
			'iconEu',
			'iconWaves',
			'nam',
			'namConus',
			'namAlaska',
			'namHawaii',
			'hrrr',
			'hrrrAlaska',
			'arome',
			'aromeAntilles',
			'aromeReunion',
			'ukv',
			'cmc',
			'cmcGem',
			'mblue',
			'nems',
			'naefs'
		];

		const rawProduct = store.get('product') || 'ecmwf';
		const selectedModel = validModels.includes(rawProduct) ? rawProduct : 'ecmwf';

		if (rawProduct !== selectedModel) {
			console.log(`Product "${rawProduct}" is not a forecast model, using "${selectedModel}" instead`);
		} else {
			console.log('Using weather model:', selectedModel);
		}

		console.log('Fetching weather model:', selectedModel);

		getMeteogramForecastData(selectedModel, {
			lat: currentLat,
			lon: currentLon,
			step: 3
		}).then(meteogramResponse => {
			console.log('Meteogram Forecast Data:', meteogramResponse);

			if (meteogramResponse && meteogramResponse.data && meteogramResponse.data.data) {
				const meteoData = meteogramResponse.data.data;

				if (meteoData.hours && Array.isArray(meteoData.hours)) {
					meteogramCache = {
						hours: meteoData.hours,
						data: meteoData,
						lat: currentLat,
						lon: currentLon
					};

					console.log(`Meteogram cached for ${currentLat.toFixed(3)}, ${currentLon.toFixed(3)}`);
					refreshWeatherDataFromCache();
					fetchAirQuality(currentLat, currentLon);
				}
			}

			updateScores();
			generateHourlyForecast();
			generateForecast();
			console.log('Forecasts regenerated with real meteogram data');
		}).catch(err => {
			console.error('Failed to fetch weather data:', err);
			updateScores();
		});

		if (locationChanged) {
			updateAstronomicalData();
		}
	}

	function refreshWeatherDataFromCache() {
		if (!meteogramCache) return;
		let targetTimeMs = Date.now();

		try {
			if (store && store.get) {
				targetTimeMs = store.get('timestamp');
			}
		} catch(e) {
			
		}

		const hours = meteogramCache.hours;
		let closestIndex = 0;
		let minDiff = Infinity;

		hours.forEach((ts, i) => {
			const diff = Math.abs(ts - targetTimeMs);

			if (diff < minDiff) {
				minDiff = diff;
				closestIndex = i;
			}
		});

		const meteoData = meteogramCache.data;
		const meteoTimeIndex = closestIndex;
		const windU = meteoData['wind_u-250h']?.[meteoTimeIndex] ?? meteoData['wind_u-300h']?.[meteoTimeIndex] ?? 0;
		const windV = meteoData['wind_v-250h']?.[meteoTimeIndex] ?? meteoData['wind_v-300h']?.[meteoTimeIndex] ?? 0;
		$$invalidate(15, windSpeed250 = Math.sqrt(windU * windU + windV * windV) * 3.6);
		let temp = meteoData['temp-surface']?.[meteoTimeIndex] ?? 0;
		if (temp > 200) temp -= 273.15;
		$$invalidate(22, temperature = temp);
		let dew = meteoData['dewpoint-surface']?.[meteoTimeIndex] ?? 0;
		if (dew > 200) dew -= 273.15;
		$$invalidate(23, dewPoint = dew);
		const gust = meteoData['gust-surface']?.[meteoTimeIndex] ?? 0;
		$$invalidate(16, windGusts = gust * 3.6);
		const rhSurface = meteoData['rh-surface']?.[meteoTimeIndex];

		if (rhSurface !== undefined) {
			$$invalidate(17, humidity = rhSurface);
		} else {
			const t = temperature;
			const dp = dewPoint;
			$$invalidate(17, humidity = 100 * (Math.exp(17.625 * dp / (243.04 + dp)) / Math.exp(17.625 * t / (243.04 + t))));
			if (humidity > 100) $$invalidate(17, humidity = 100);
		}

		const rhHigh = meteoData['rh-200h']?.[meteoTimeIndex] ?? meteoData['rh-300h']?.[meteoTimeIndex] ?? 0;

		$$invalidate(18, highClouds = rhHigh > 70
		? Math.min(100, (rhHigh - 40) * 1.67)
		: rhHigh > 40 ? (rhHigh - 40) * 1.67 : 0);

		const rhMid = meteoData['rh-500h']?.[meteoTimeIndex] ?? 0;

		$$invalidate(19, midClouds = rhMid > 70
		? Math.min(100, (rhMid - 40) * 1.67)
		: rhMid > 40 ? (rhMid - 40) * 1.67 : 0);

		const rhLow = meteoData['rh-850h']?.[meteoTimeIndex] ?? 0;

		$$invalidate(20, lowClouds = rhLow > 70
		? Math.min(100, (rhLow - 40) * 1.67)
		: rhLow > 40 ? (rhLow - 40) * 1.67 : 0);

		$$invalidate(18, highClouds = Math.round(highClouds));
		$$invalidate(19, midClouds = Math.round(midClouds));
		$$invalidate(20, lowClouds = Math.round(lowClouds));
		updateTotalCloudCover();
		const temp500 = meteoData['temp-500h']?.[meteoTimeIndex];

		if (temp500) {
			const temp500C = temp500 > 200 ? temp500 - 273.15 : temp500;
			$$invalidate(24, thermalGradient = (temperature - temp500C) / 5.5);
		}

		const temp850 = meteoData['temp-850h']?.[meteoTimeIndex];
		const dew850 = meteoData['dewpoint-850h']?.[meteoTimeIndex] ?? (temp850 ? temp850 - 5 : 0);

		if (temp850 && temp500 && dew850) {
			const t850 = temp850 > 200 ? temp850 - 273.15 : temp850;
			const t500 = temp500 > 200 ? temp500 - 273.15 : temp500;
			const td850 = dew850 > 200 ? dew850 - 273.15 : dew850;
			$$invalidate(26, stabilityIndex = t850 - t500 + td850 - (t850 - td850));
		}

		$$invalidate(25, precipitableWater = 0.1 * humidity * Math.exp(0.06 * temperature));

		if (airQualityCache && airQualityCache.hours) {
			let aqIndex = 0;
			let aqMinDiff = Infinity;

			airQualityCache.hours.forEach((ts, i) => {
				const diff = Math.abs(ts - targetTimeMs);

				if (diff < aqMinDiff) {
					aqMinDiff = diff;
					aqIndex = i;
				}
			});

			const aqData = airQualityCache.data;
			const aodVal = aqData['aod550']?.[aqIndex];
			const pm25Val = aqData['pm2p5']?.[aqIndex];
			const dustVal = aqData['chemsDustsm']?.[aqIndex];

			if (aodVal !== undefined || pm25Val !== undefined || dustVal !== undefined) {
				$$invalidate(27, aod = aodVal ?? -1);
				$$invalidate(28, pm25 = pm25Val ?? 0);
				$$invalidate(29, dust = dustVal ?? -1);
				$$invalidate(30, hasAirQuality = true);
			} else {
				$$invalidate(30, hasAirQuality = false);
			}
		}

		updateScores();
	}

	onMount(() => {
		updateUnitsFromWindy();

		try {
			let initialCenter = null;

			if (map && typeof map.getCenter === 'function') {
				initialCenter = map.getCenter();
				console.log('Got initial center from official map API');
			} else if (store && store.get) {
				const storeCenter = store.get('center');

				if (storeCenter) {
					initialCenter = {
						lat: storeCenter.lat,
						lng: storeCenter.lon || storeCenter.lng
					};

					console.log('Got initial center from store API');
				}
			}

			if (initialCenter) {
				$$invalidate(39, currentLat = initialCenter.lat);
				$$invalidate(40, currentLon = initialCenter.lng);
				console.log(`Initial location: ${currentLat.toFixed(3)}, ${currentLon.toFixed(3)}`);
			}

			if (map && typeof map.on === 'function') {
				console.log('Setting up official map event listeners');

				map.on('moveend', () => {
					console.log('Map moveend event (official API)');
					if (mapMoveTimeout) clearTimeout(mapMoveTimeout);

					mapMoveTimeout = window.setTimeout(
						() => {
							updateAstronomicalData();
							updateWeatherData();
						},
						500
					);
				});

				map.on('click', e => {
					if (e && e.latlng) {
						console.log(`Map click at: ${e.latlng.lat.toFixed(3)}, ${e.latlng.lng.toFixed(3)}`);

						setTimeout(
							() => {
								updateAstronomicalData();
								updateWeatherData();
							},
							100
						);
					}
				});
			} else {
				console.log('Official map API not available for events');
			}

			if (store && typeof store.on === 'function') {
				console.log('Setting up official store event listeners');

				store.on('timestamp', () => {
					console.log('Timestamp changed (official API) - updating plugin data');

					setTimeout(
						() => {
							updateAstronomicalData();
							updateWeatherData();
							generateForecast();
							generateHourlyForecast();
						},
						200
					);
				});

				store.on('center', () => {
					console.log('Map center changed (official API)');
					setTimeout(updateWeatherData, 200);
				});

				store.on('timestamp', () => {
					updateAstronomicalData();
					refreshWeatherDataFromCache();
				});

				store.on('overlay', () => {
					console.log('Overlay changed (official API) - refreshing weather data');
					setTimeout(updateWeatherData, 300);
				});

				store.on('level', () => {
					console.log('Level changed (official API) - updating data');
					setTimeout(updateWeatherData, 200);
				});

				store.on('product', () => {
					const model = store.get('product');
					console.log(`Weather model changed to: ${model} - refreshing data`);
					setTimeout(updateWeatherData, 200);
				});

				store.on('metric_temp', () => {
					console.log('Temperature unit changed - updating display');
					updateUnitsFromWindy();
				});

				store.on('metric_wind', () => {
					console.log('Wind unit changed - updating display');
					updateUnitsFromWindy();
				});
			} else {
				console.log('Official store API not available for events');
			}

			if (bcast && typeof bcast.on === 'function') {
				console.log('Setting up official broadcast listeners');

				bcast.on('redrawFinished', () => {
					console.log('Map redraw finished (official API) - checking for updates');
					setTimeout(updateWeatherData, 100);
				});
			} else {
				console.log('Official broadcast API not available');
			}
		} catch(e) {
			console.log('Error setting up official Windy API integration:', e);
			console.log('Using default coordinates - plugin will work with basic functionality');
		}

		updateAstronomicalData();
		updateWeatherData();
		astronomyInterval = window.setInterval(updateAstronomicalData, 60000);
		weatherDataInterval = window.setInterval(updateWeatherData, 30000);
	});

	onDestroy(() => {
		if (astronomyInterval) clearInterval(astronomyInterval);
		if (weatherDataInterval) clearInterval(weatherDataInterval);
		if (mapMoveTimeout) clearTimeout(mapMoveTimeout);

		try {
			if (map && map.off) {
				map.off('moveend');
				map.off('click');
				console.log('Cleaned up map event listeners');
			}

			if (store && store.off) {
				store.off('timestamp');
				store.off('center');
				store.off('overlay');
				store.off('level');
				console.log('Cleaned up store event listeners');
			}

			if (bcast && bcast.off) {
				bcast.off('redrawFinished');
				console.log('Cleaned up broadcast event listeners');
			}
		} catch(e) {
			console.log('Error cleaning up official API event listeners:', e);
		}
	});

	function click_handler(event) {
		bubble.call(this, $$self, event);
	}

	const click_handler_1 = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_2 = () => $$invalidate(46, showHelp = !showHelp);
	const click_handler_3 = () => $$invalidate(46, showHelp = false);
	const click_handler_4 = () => $$invalidate(46, showHelp = false);

	const click_handler_5 = () => {
		$$invalidate(0, imagingMode = 'dso');
	};

	const click_handler_6 = () => {
		$$invalidate(0, imagingMode = 'planetary');
	};

	function select_change_handler() {
		dsoType = select_value(this);
		$$invalidate(1, dsoType);
	}

	function input0_change_input_handler() {
		focalLength = to_number(this.value);
		$$invalidate(2, focalLength);
	}

	function input1_change_input_handler() {
		pixelSize = to_number(this.value);
		$$invalidate(3, pixelSize);
	}

	function input2_change_input_handler() {
		aperture = to_number(this.value);
		$$invalidate(4, aperture);
	}

	const click_handler_7 = () => $$invalidate(5, showDiagnostics = !showDiagnostics);
	const click_handler_8 = () => $$invalidate(8, showLocationHelp = !showLocationHelp);
	const click_handler_9 = () => $$invalidate(9, showAstroHelp = !showAstroHelp);
	const click_handler_10 = () => $$invalidate(7, showConditionsHelp = !showConditionsHelp);
	const click_handler_11 = () => $$invalidate(10, showEnvironmentHelp = !showEnvironmentHelp);
	const click_handler_12 = () => $$invalidate(11, showAirQualityHelp = !showAirQualityHelp);
	const click_handler_13 = () => $$invalidate(6, showAtmosphericHelp = !showAtmosphericHelp);
	const click_handler_14 = () => $$invalidate(12, showEquipmentHelp = !showEquipmentHelp);
	const click_handler_15 = () => $$invalidate(13, showScoreHelp = !showScoreHelp);
	const click_handler_16 = () => $$invalidate(45, showHourly = !showHourly);
	const click_handler_17 = () => $$invalidate(14, showForecast = !showForecast);

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*imagingMode, dsoType, focalLength*/ 7) {
			if (imagingMode || dsoType || focalLength) {
				updateScores();
				generateForecast();
				generateHourlyForecast();
			}
		}
	};

	return [
		imagingMode,
		dsoType,
		focalLength,
		pixelSize,
		aperture,
		showDiagnostics,
		showAtmosphericHelp,
		showConditionsHelp,
		showLocationHelp,
		showAstroHelp,
		showEnvironmentHelp,
		showAirQualityHelp,
		showEquipmentHelp,
		showScoreHelp,
		showForecast,
		windSpeed250,
		windGusts,
		humidity,
		highClouds,
		midClouds,
		lowClouds,
		totalCloudCover,
		temperature,
		dewPoint,
		thermalGradient,
		precipitableWater,
		stabilityIndex,
		aod,
		pm25,
		dust,
		hasAirQuality,
		moonAltitude,
		moonIllumination,
		sunAltitude,
		seeingScore,
		transparencyScore,
		overallScore,
		isDarkSky,
		dewRisk,
		currentLat,
		currentLon,
		currentTime,
		forecastData,
		hourlyData,
		currentTrend,
		showHourly,
		showHelp,
		title,
		scoreReasons,
		getStatusText,
		formatTemperature,
		formatWindSpeed,
		t,
		getTwilightPhase,
		getMoonPhase,
		getDewFormationTime,
		getMoonImpact,
		onopen,
		click_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		click_handler_5,
		click_handler_6,
		select_change_handler,
		input0_change_input_handler,
		input1_change_input_handler,
		input2_change_input_handler,
		click_handler_7,
		click_handler_8,
		click_handler_9,
		click_handler_10,
		click_handler_11,
		click_handler_12,
		click_handler_13,
		click_handler_14,
		click_handler_15,
		click_handler_16,
		click_handler_17
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 57 }, add_css, [-1, -1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[57];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
