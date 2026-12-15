const __pluginConfig =  {
  "name": "windy-plugin-soarcalc",
  "version": "1.3.17",
  "title": "SoarCalc",
  "icon": "🌤️",
  "description": "Displays Thermal Soaring parameters as per RASP for any location on map.",
  "author": "@tomA27",
  "repository": "https://github.com/tomgooch/windy-plugin-soarcalc",
  "homepage": "https://tomgooch.github.io/windy-plugin-soarcalc/",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "desktopWidth": 400,
  "addToContextmenu": true,
  "routerPath": "/soarcalc/:lat?/:lon?",
  "listenToSingleclick": true,
  "private": false,
  "built": 1778067783531,
  "builtReadable": "2026-05-06T11:43:03.531Z",
  "screenshot": "screenshot.png"
};

// transformCode: import { isMobile } from '@windy/rootScope';
const { isMobile } = W.rootScope;

// transformCode: import { getMeteogramForecastData } from '@windy/fetch';
const { getMeteogramForecastData } = W.fetch;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { isValidLatLonObj } from '@windy/utils';
const { isValidLatLonObj } = W.utils;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;

// transformCode: import { getLatLonInterpolator } from '@windy/interpolator';
const { getLatLonInterpolator } = W.interpolator;

// transformCode: import broadcast from '@windy/broadcast';
const broadcast = W.broadcast;

// transformCode: import plugins from '@windy/plugins';
const plugins = W.plugins;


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

const config = {
    name: 'windy-plugin-soarcalc',
    version: '1.3.17',
    title: 'SoarCalc',
    icon: '🌤️',
    description: 'Displays Thermal Soaring parameters as per RASP for any location on map.',
    author: '@tomA27',
    repository: 'https://github.com/tomgooch/windy-plugin-soarcalc',
    homepage: 'https://tomgooch.github.io/windy-plugin-soarcalc/',
    desktopUI: 'embedded',
    mobileUI: 'small',
    desktopWidth: 400,
    addToContextmenu: true,
    routerPath: '/soarcalc/:lat?/:lon?',
    listenToSingleclick: true,
    private: false
};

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

const Rd = 287;
const Rv = 462;
const g = 9.81;
const Cp = 1004.67;
const rho = 1.21;
const zeroC = 273.16;
const adiabaticLapseRate = -0.00975;
class Sounding {
    message = null;
    toolTip = null;
    hour = null;
    model = null;
    refTime = null;
    overlay = null;
    Loc;
    latitude;
    longitude;
    modelElevation;
    actualElevation;
    Qs0;
    Qs;
    cloud;
    levels;
    surface = null;
    blTop = null;
    odBase = null;
    cuBase = null;
    blShear = null;
    blDepth = null;
    Wstar = null;
    Wstar0 = null;
    Wcrit = 0.9;
    Climb = null;
    Climb0 = null;
    Hcrit = null;
    Hcrit0 = null;
    Ri = null;
    blU = null;
    blVx = null;
    blVy = null;
    cuPossible = false;
    odPossible = false;
    Tcon = null;
    ccl = null;
    lcl = null;
    constructor(meteogramForecast, model, loc, timestamp, overlay, Qs, cloud){
        console.log("SoarCalc: Sounding.constructor:", model, overlay, timestamp, loc, Qs, cloud, meteogramForecast);
        try {
            this.Qs = Qs;
            this.cloud = cloud;
            this.Loc = loc;
            this.model = model;
            this.overlay = overlay;
            if (loc == null) {
                this.message = 'no current location';
                this.toolTip = 'Soaring parameters can only be calculated when a location has been selected';
                return;
            }
            if (meteogramForecast == null) {
                this.message = 'no forecast available';
                this.toolTip = 'The currently selected forecast model is not available at this location';
                return;
            }
            if (meteogramForecast.status != 200) {
                this.message = 'invalid forecast, status=' + meteogramForecast.status;
                this.toolTip = 'Invalid forecast data has been returned';
                return;
            }
            const md = meteogramForecast.data.data;
            const t = getHourIndex(timestamp, md.hours);
            if (t < 0) {
                this.message = 'time point unavailable';
                this.toolTip = 'The requested time is beyond the limit of the forecast availability';
                return;
            }
            this.hour = md.hours[t];
            this.refTime = new Date(meteogramForecast.data.header.refTime).getTime();
            this.actualElevation = meteogramForecast.data.header.elevation;
            this.modelElevation = meteogramForecast.data.header.modelElevation;
            var gh;
            if (this.modelElevation == null) {
                this.message = 'model elevation unavailable';
                this.toolTip = 'All height parameters the forecast thermal strength are relative to the model elevation.  ' + 'The current model has not made this available so we are forced to use the actual elevation. ' + 'In mountianus regions this may differ considerably';
                this.modelElevation = null;
                gh = meteogramForecast.data.header.elevation;
            } else {
                this.modelElevation = meteogramForecast.data.header.modelElevation;
                gh = meteogramForecast.data.header.modelElevation;
            }
            this.Qs0 = getQs0(this.hour, this.Loc);
            if (cloud != null) {
                if (cloud >= 1.0) {
                    this.cloud = 1.0;
                    this.Qs = 0.0;
                } else {
                    this.cloud = cloud;
                    this.Qs = (1 - cloud) * this.Qs0;
                }
            } else if (Qs != null) {
                this.Qs = Qs;
                this.cloud = 1 - this.Qs / this.Qs0;
                if (this.cloud < 0) this.cloud = 0;
            } else {
                this.message = 'only available in Clouds layer';
                this.toolTip = 'This data is only available when the "Clouds" (or "Solar power") layer is active';
                this.cloud = null;
                this.Qs = null;
            }
            const seaLevelPressure = getSeaLevelPressure(95000, md['gh-950h'][t]);
            const p = getPressure(seaLevelPressure, gh);
            this.surface = new SoundingLevel('surface', gh, p, md['temp-surface'][t], md['rh-surface'][t] / 100, md['dewpoint-surface'][t], md['wind_u-surface'][t], md['wind_v-surface'][t]);
            this.levels = Array();
            this.levels[0] = this.surface;
            for (const x of [
                '1000h',
                '950h',
                '925h',
                '900h',
                '850h',
                '800h',
                '700h',
                '600h',
                '500h',
                '400h',
                '300h',
                '200h',
                '150h'
            ]){
                const gh = md['gh-' + x][t];
                if (gh > this.levels[0].gh) {
                    const p = Number(x.substring(0, x.length - 1)) * 100;
                    this.levels[this.levels.length] = new SoundingLevel(x, gh, p, md['temp-' + x][t], md['rh-' + x][t] / 100, md['dewpoint-' + x][t], md['wind_u-' + x][t], md['wind_v-' + x][t]);
                }
            }
            if (this.levels.length == 1) {
                this.message = 'surface data only';
                this.toolTip = 'The current forecast model only provides surface data - no calculation of thermal parameters is possible.';
                return;
            }
            for(var i = 1; i < this.levels.length; i++){
                const level1 = this.levels[i];
                const level0 = this.levels[i - 1];
                const packetTv = this.surface.Tv + adiabaticLapseRate * (level1.gh - this.surface.gh);
                const eLR = (level1.Tv - level0.Tv) / (level1.gh - level0.gh);
                if (level1.Tv > packetTv) {
                    const gh = (this.surface.Tv - level0.Tv + level0.gh * eLR - this.surface.gh * adiabaticLapseRate) / (eLR - adiabaticLapseRate);
                    if (gh - this.surface.gh > 10) this.blTop = getInterpolatedLevel(level1, level0, gh, 'blTop');
                    else this.blTop = this.surface;
                    break;
                }
            }
            if (this.blTop == null) this.blTop = this.levels[this.levels.length - 1];
            this.getBlAverageWindAndMixingRatio();
            this.ccl = getCCLFromDewPoint(this.levels, 'ccl');
            this.Tcon = getPotentialTemperature(this.ccl.T, this.ccl.P, this.surface.P);
            if (this.blU != null) this.odBase = getCondensationLevel(this.levels, this.blU, 'odbase');
            this.blDepth = this.blTop.gh - this.surface.gh;
            if (this.blDepth <= 0) this.blDepth = 0;
            const cuBase = this.surface.gh + getCuBase(this.surface.T, this.surface.dewPoint);
            this.lcl = getInterpolatedLevel2(this.levels, cuBase, 'lcl');
            this.cuBase = this.lcl;
            this.Wstar0 = getWstar(this.Qs0, this.blDepth, this.surface.U);
            this.Hcrit0 = this.surface.gh + getZcrit(this.Wcrit, this.Wstar0) * this.blDepth;
            this.Climb0 = this.Wstar0 > this.Wcrit ? this.Wstar0 - this.Wcrit : 0;
            if (this.Qs != null) {
                this.Wstar = getWstar(this.Qs, this.blDepth, this.surface.U);
                this.Climb = this.Wstar > this.Wcrit ? this.Wstar - this.Wcrit : 0;
                this.Hcrit = this.surface.gh + getZcrit(this.Wcrit, this.Wstar) * this.blDepth;
            }
            const dVx = this.blTop.Vx - this.surface.Vx;
            const dVy = this.blTop.Vy - this.surface.Vy;
            const dV2 = dVx * dVx + dVy * dVy;
            this.blShear = Math.sqrt(dV2);
            if (this.Wstar != null) {
                if (this.Wstar == 0) this.Ri = 0;
                else if (dV2 > 0.000001) this.Ri = this.Wstar * this.Wstar / (4 * dV2);
            }
            this.cuPossible = this.cuBase.gh < this.blTop.gh;
            if (this.odBase != null) this.odPossible = this.odBase.gh < this.blTop.gh;
        } catch (error) {
            console.log("SoarCalc: error: ", error);
            this.message = "error";
            this.toolTip = error.toString();
        }
        console.log("SoarCalc: /Sounding.constructor:", this);
    }
    getBlAverageWindAndMixingRatio() {
        this.blVx = this.levels[0].Vx;
        this.blVy = this.levels[0].Vy;
        this.blU = this.levels[0].U;
        if (this.blTop == null) return;
        const blDepth = this.blTop.gh - this.levels[0].gh;
        if (blDepth < 10) return;
        var sigmaVx = 0;
        var sigmaVy = 0;
        var sigmaU = 0;
        var levelDepth;
        for(var i = 1; i < this.levels.length; i++){
            if (this.levels[i].gh > this.blTop.gh) {
                levelDepth = this.blTop.gh - this.levels[i - 1].gh;
                sigmaVx += levelDepth * (this.blTop.Vx + this.levels[i - 1].Vx) / 2;
                sigmaVy += levelDepth * (this.blTop.Vy + this.levels[i - 1].Vy) / 2;
                sigmaU += levelDepth * (this.blTop.U + this.levels[i - 1].U) / 2;
                break;
            }
            levelDepth = this.levels[i].gh - this.levels[i - 1].gh;
            sigmaVx += levelDepth * (this.levels[i].Vx + this.levels[i - 1].Vx) / 2;
            sigmaVy += levelDepth * (this.levels[i].Vy + this.levels[i - 1].Vy) / 2;
            sigmaU += levelDepth * (this.levels[i].U + this.levels[i - 1].U) / 2;
        }
        this.blVx = sigmaVx / blDepth;
        this.blVy = sigmaVy / blDepth;
        this.blU = sigmaU / blDepth;
    }
}
class SoundingLevel {
    name;
    gh;
    P;
    T;
    rh;
    dewPoint;
    U;
    Tv;
    Us;
    Vx;
    Vy;
    constructor(name, gh, p, T, rh, dewPoint, Vx, Vy){
        this.name = name;
        this.gh = gh;
        this.P = p;
        this.T = T;
        this.rh = rh;
        this.dewPoint = dewPoint;
        this.Vx = Vx;
        this.Vy = Vy;
        this.U = getMixingRatio(rh, T, p);
        this.Tv = getVirtualTemp(T, this.U);
        this.Us = getSaturationMixingRatio(T, p);
    }
}
function getHourIndex(timestamp, hours) {
    if (timestamp == null || hours == null) return -1;
    var dt0 = Math.abs(timestamp - hours[0]);
    for(var i = 1; i < hours.length; i++){
        var dt = Math.abs(timestamp - hours[i]);
        if (dt > dt0) {
            return i - 1;
        }
        dt0 = dt;
    }
    if (dt0 < hours[hours.length - 1] - hours[hours.length - 2]) {
        return hours.length - 1;
    }
    return -1;
}
function getQs0(hour, loc) {
    var sunAltitude = SunCalc.getPosition(new Date(hour), loc.lat, loc.lon).altitude;
    if (sunAltitude <= 0) sunAltitude = 0;
    const Qs0 = 1000 * Math.sin(sunAltitude);
    return Qs0;
}
function getInterpolatedLevel2(levels, gh, name) {
    for(var i = 1; i < levels.length; i++){
        if (gh < levels[i].gh) return getInterpolatedLevel(levels[i], levels[i - 1], gh, name);
    }
    return levels[levels.length - 1];
}
function getInterpolatedLevel(level1, level0, gh, name) {
    const x = (gh - level0.gh) / (level1.gh - level0.gh);
    const P = level0.P + (level1.P - level0.P) * x;
    const T = level0.T + (level1.T - level0.T) * x;
    const rh = level0.rh + (level1.rh - level0.rh) * x;
    const dewPoint = level0.dewPoint + (level1.dewPoint - level0.dewPoint) * x;
    const Vx = level0.Vx + (level1.Vx - level0.Vx) * x;
    const Vy = level0.Vy + (level1.Vy - level0.Vy) * x;
    return new SoundingLevel(name, gh, P, T, rh, dewPoint, Vx, Vy);
}
function getPressure(P0, h) {
    return P0 * Math.pow(1 - 0.0000225577 * h, 5.25588);
}
function getSeaLevelPressure(P, h) {
    return P * Math.pow(1 - 0.0000225577 * h, -5.25588);
}
function getCuBase(surfaceTemp, surfaceDewPoint) {
    return 125 * (surfaceTemp - surfaceDewPoint);
}
function getMixingRatio(relativeHumidity, temperature, pressure) {
    const vapourPressure = relativeHumidity * getSaturatedVapourPressure(temperature);
    return Rd / Rv * vapourPressure / (pressure - vapourPressure);
}
function getSaturationMixingRatio(temperature, pressure) {
    const saturatedVapourPressure = getSaturatedVapourPressure(temperature);
    return Rd / Rv * saturatedVapourPressure / (pressure - saturatedVapourPressure);
}
function getVirtualTemp(actualTemp, mixingRatio) {
    return actualTemp * (1 + (Rv - Rd) / Rd * mixingRatio);
}
function getSaturatedVapourPressure(T) {
    const Tc = T - zeroC;
    return 610.78 * Math.exp(17.27 * Tc / (Tc + 237.3));
}
function getWstar(Qs, blDepth, mixingRatio) {
    const temperatureBar = 288;
    const beta = 6;
    const Qg = 0.1 * Qs;
    const QhTilde = beta * (Qs - Qg) / (1 + beta);
    const Qh = QhTilde / (rho * Cp);
    const Qov = Qh * (1 + (Rv - Rd) / Rd * mixingRatio);
    const Wstar = Math.pow(Qov * blDepth * g / temperatureBar, 1 / 3);
    return Wstar;
}
function getPotentialTemperature(T, P, P0) {
    return T * Math.pow(P0 / P, Rd / Cp);
}
function getZcrit(wCrit, wStar) {
    var z;
    if (wCrit > wStar) {
        z = 0;
    } else {
        const w0 = wCrit / wStar;
        var w;
        var dwdz;
        var dz;
        z = 0.9;
        do {
            w = 2.2 * Math.pow(z, 1 / 3) * (1 - 1.1 * z);
            dwdz = 2.2 * (1 / 3 * Math.pow(z, -2 / 3) * (1 - 1.1 * z) - 1.1 * Math.pow(z, 1 / 3));
            dz = (w - w0) / dwdz;
            z = z - dz;
        }while (Math.abs(dz) > 0.001)
    }
    return z;
}
function getCondensationLevel(levels, U, name) {
    for(var i = 1; i < levels.length; i++){
        if (levels[i].Us < U) {
            const gh = levels[i - 1].gh + (levels[i].gh - levels[i - 1].gh) * (U - levels[i - 1].Us) / (levels[i].Us - levels[i - 1].Us);
            return getInterpolatedLevel(levels[i], levels[i - 1], gh, name);
        }
    }
    return levels[levels.length - 1];
}
function getCCLFromDewPoint(levels, name) {
    const dpLR = -0.002;
    const dps = levels[0].dewPoint;
    const hs = levels[0].gh;
    for(var i = 1; i < levels.length; i++){
        if (levels[i].T < dps + dpLR * (levels[i].gh - hs)) {
            const eLR = (levels[i].T - levels[i - 1].T) / (levels[i].gh - levels[i - 1].gh);
            const gh = (levels[i - 1].T - dps + hs * dpLR - levels[i - 1].gh * eLR) / (dpLR - eLR);
            return getInterpolatedLevel(levels[i], levels[i - 1], gh, name);
        }
    }
    return levels[levels.length - 1];
}

/* src/plugin.svelte generated by Svelte v4.2.19 */

function add_css(target) {
	append_styles(target, "svelte-smszas", ".wp-mb-mg-cursor-move{z-index:1000;cursor:move}.tooltip.svelte-smszas.svelte-smszas{position:relative;display:inline-block}.tooltip.svelte-smszas .tooltiptext.svelte-smszas{visibility:hidden;width:200px;background-color:black;color:#fff;text-align:center;border-radius:6px;padding:5px 0;position:absolute;z-index:1;bottom:100%;left:50%;margin-left:-100px}.tooltip.svelte-smszas:hover .tooltiptext.svelte-smszas{visibility:visible}.tooltipL.svelte-smszas.svelte-smszas{position:relative;display:inline-block}.tooltipL.svelte-smszas .tooltiptext.svelte-smszas{visibility:hidden;width:200px;background-color:black;color:#fff;text-align:center;border-radius:6px;padding:5px 0;position:absolute;z-index:1;bottom:100%;left:100%;margin-left:-200px}.tooltipL.svelte-smszas:hover .tooltiptext.svelte-smszas{visibility:visible}.tooltipR.svelte-smszas.svelte-smszas{position:relative;display:inline-block}.tooltipR.svelte-smszas .tooltiptext.svelte-smszas{visibility:hidden;width:200px;background-color:black;color:#fff;text-align:center;border-radius:6px;padding:5px 0;position:absolute;z-index:1;bottom:100%;right:100%;margin-right:-200px}.tooltipR.svelte-smszas:hover .tooltiptext.svelte-smszas{visibility:visible}");
}

// (33:3) {:else}
function create_else_block_6(ctx) {
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].blTop?.gh) + "";
	let t;

	return {
		c() {
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].blTop?.gh) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (31:3) {#if _sounding.blTop?.gh == _sounding.surface?.gh}
function create_if_block_6(ctx) {
	let span;
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].blTop?.gh) + "";
	let t;

	return {
		c() {
			span = element("span");
			t = text(t_value);
			set_style(span, "opacity", "0.6");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].blTop?.gh) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (41:3) {:else}
function create_else_block_5(ctx) {
	let span;
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].cuBase?.gh) + "";
	let t;

	return {
		c() {
			span = element("span");
			t = text(t_value);
			set_style(span, "opacity", "0.6");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].cuBase?.gh) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (39:3) {#if _sounding.cuPossible}
function create_if_block_5(ctx) {
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].cuBase?.gh) + "";
	let t;

	return {
		c() {
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].cuBase?.gh) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (49:3) {:else}
function create_else_block_4(ctx) {
	let span;
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].odBase?.gh) + "";
	let t;

	return {
		c() {
			span = element("span");
			t = text(t_value);
			set_style(span, "opacity", "0.6");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].odBase?.gh) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (47:3) {#if _sounding.odPossible}
function create_if_block_4(ctx) {
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].odBase?.gh) + "";
	let t;

	return {
		c() {
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].odBase?.gh) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (64:4) {:else}
function create_else_block_3(ctx) {
	let t0;
	let t1_value = format_number(/*_sounding*/ ctx[0].Qs, 0) + "";
	let t1;
	let t2;

	return {
		c() {
			t0 = text("[Surface insolation Qs ");
			t1 = text(t1_value);
			t2 = text("W/m2]");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t1_value !== (t1_value = format_number(/*_sounding*/ ctx[0].Qs, 0) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(t2);
			}
		}
	};
}

// (62:4) {#if (_sounding.cloud == null)}
function create_if_block_3(ctx) {
	let t0;
	let t1_value = format_number(/*_sounding*/ ctx[0].Qs0, 0) + "";
	let t1;
	let t2;
	let t3_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Climb0, 1) + "";
	let t3;
	let t4;
	let t5_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].Hcrit0) + "";
	let t5;
	let t6;

	return {
		c() {
			t0 = text("[0% cloud would give Qs ");
			t1 = text(t1_value);
			t2 = text(", climb ");
			t3 = text(t3_value);
			t4 = text(", Hcrit ");
			t5 = text(t5_value);
			t6 = text("]");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
			insert(target, t3, anchor);
			insert(target, t4, anchor);
			insert(target, t5, anchor);
			insert(target, t6, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t1_value !== (t1_value = format_number(/*_sounding*/ ctx[0].Qs0, 0) + "")) set_data(t1, t1_value);
			if (dirty[0] & /*_sounding*/ 1 && t3_value !== (t3_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Climb0, 1) + "")) set_data(t3, t3_value);
			if (dirty[0] & /*_sounding*/ 1 && t5_value !== (t5_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].Hcrit0) + "")) set_data(t5, t5_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(t2);
				detach(t3);
				detach(t4);
				detach(t5);
				detach(t6);
			}
		}
	};
}

// (72:3) {:else}
function create_else_block_2(ctx) {
	let t_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Climb, 1) + "";
	let t;

	return {
		c() {
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Climb, 1) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (70:3) {#if _sounding.Climb == 0}
function create_if_block_2(ctx) {
	let span;
	let t_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Climb, 1) + "";
	let t;

	return {
		c() {
			span = element("span");
			t = text(t_value);
			set_style(span, "opacity", "0.6");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Climb, 1) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (82:3) {:else}
function create_else_block_1(ctx) {
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].Hcrit) + "";
	let t;

	return {
		c() {
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].Hcrit) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (80:3) {#if _sounding.Hcrit == _sounding.surface?.gh}
function create_if_block_1(ctx) {
	let span;
	let t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].Hcrit) + "";
	let t;

	return {
		c() {
			span = element("span");
			t = text(t_value);
			set_style(span, "opacity", "0.6");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t_value !== (t_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].Hcrit) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (98:2) {:else}
function create_else_block(ctx) {
	let span0;
	let t2;
	let span1;

	return {
		c() {
			span0 = element("span");
			span0.textContent = `${isMobile ? 'Tap' : 'Hover'} for details`;
			t2 = space();
			span1 = element("span");
			span1.textContent = `${isMobile ? 'Tap' : 'Hover'} individual parameters for details`;
			set_style(span0, "color", "yellow");
			set_style(span0, "font-size", "10px");
			set_style(span0, "vertical-align", "top");
			attr(span1, "class", "tooltiptext svelte-smszas");
		},
		m(target, anchor) {
			insert(target, span0, anchor);
			insert(target, t2, anchor);
			insert(target, span1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(span0);
				detach(t2);
				detach(span1);
			}
		}
	};
}

// (95:2) {#if _sounding.message != null}
function create_if_block(ctx) {
	let t0_value = format_na() + "";
	let t0;
	let t1;
	let span0;
	let t2_value = /*_sounding*/ ctx[0].message + "";
	let t2;
	let t3;
	let span1;
	let t4_value = /*_sounding*/ ctx[0].toolTip + "";
	let t4;

	return {
		c() {
			t0 = text(t0_value);
			t1 = space();
			span0 = element("span");
			t2 = text(t2_value);
			t3 = space();
			span1 = element("span");
			t4 = text(t4_value);
			set_style(span0, "color", "yellow");
			set_style(span0, "vertical-align", "top");
			attr(span1, "class", "tooltiptext svelte-smszas");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, span0, anchor);
			append(span0, t2);
			insert(target, t3, anchor);
			insert(target, span1, anchor);
			append(span1, t4);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t2_value !== (t2_value = /*_sounding*/ ctx[0].message + "")) set_data(t2, t2_value);
			if (dirty[0] & /*_sounding*/ 1 && t4_value !== (t4_value = /*_sounding*/ ctx[0].toolTip + "")) set_data(t4, t4_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(span0);
				detach(t3);
				detach(span1);
			}
		}
	};
}

function create_fragment(ctx) {
	let div15;
	let div0;
	let t0;
	let t1;
	let t2;
	let t3;
	let t4_value = /*_sounding*/ ctx[0].model + "";
	let t4;
	let t5;
	let t6_value = format_refTime(/*_sounding*/ ctx[0].refTime) + "";
	let t6;
	let t7;
	let span0;
	let t9;
	let br0;
	let div1;
	let span1;
	let t10_value = format_time(/*_sounding*/ ctx[0].hour) + "";
	let t10;
	let t11;
	let t12_value = format_latlon(/*_sounding*/ ctx[0].Loc) + "";
	let t12;
	let t13;
	let span2;
	let t14_value = format_status(/*_stsOpenType*/ ctx[1], /*_stsUpdateType*/ ctx[2]) + "";
	let t14;
	let t15;
	let table;
	let tr;
	let td0;
	let div2;
	let t16;
	let t17_value = /*format_temp*/ ctx[6](/*_sounding*/ ctx[0].surface?.T) + "";
	let t17;
	let t18;
	let span3;
	let t22;
	let br1;
	let div3;
	let t23;
	let t24_value = /*format_temp*/ ctx[6](/*_sounding*/ ctx[0].surface?.dewPoint) + "";
	let t24;
	let t25;
	let span4;
	let t29;
	let br2;
	let div4;
	let t30;
	let t31_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].actualElevation) + "";
	let t31;
	let t32;
	let span5;
	let t33;
	let t34_value = metrics.altitude.metric + "";
	let t34;
	let t35;
	let t36_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].modelElevation) + "";
	let t36;
	let t37_value = metrics.altitude.metric + "";
	let t37;
	let t38;
	let t39;
	let br3;
	let div5;
	let t40;
	let t41_value = /*format_vector_wind*/ ctx[8](/*_sounding*/ ctx[0].blVx, /*_sounding*/ ctx[0].blVy) + "";
	let t41;
	let t42;
	let span6;
	let t46;
	let td1;
	let div6;
	let t47;
	let t48;
	let span7;
	let t52;
	let br4;
	let div7;
	let t53;
	let t54;
	let span8;
	let t58;
	let br5;
	let div8;
	let t59;
	let t60;
	let span9;
	let t64;
	let br6;
	let div9;
	let t65;
	let t66_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].blShear, 0) + "";
	let t66;
	let t67;
	let span10;
	let t71;
	let td2;
	let div10;
	let t72;
	let t73_value = format_percent(/*_sounding*/ ctx[0].cloud) + "";
	let t73;
	let t74;
	let span11;
	let t75;
	let t76;
	let br7;
	let div11;
	let t77;
	let t78;
	let span12;
	let t79;
	let t80_value = metrics.wind.metric + "";
	let t80;
	let t81;
	let t82_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Wstar, 1) + "";
	let t82;
	let t83_value = metrics.wind.metric + "";
	let t83;
	let t84;
	let t85_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Wcrit, 1) + "";
	let t85;
	let t86_value = metrics.wind.metric + "";
	let t86;
	let t87;
	let t88;
	let br8;
	let div12;
	let t89;
	let t90;
	let span13;
	let t94;
	let br9;
	let div13;
	let t95;
	let t96_value = format_number(/*_sounding*/ ctx[0].Ri, 2) + "";
	let t96;
	let t97;
	let span14;
	let t99;
	let br10;
	let t100;
	let div14;

	function select_block_type(ctx, dirty) {
		if (/*_sounding*/ ctx[0].blTop?.gh == /*_sounding*/ ctx[0].surface?.gh) return create_if_block_6;
		return create_else_block_6;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);

	function select_block_type_1(ctx, dirty) {
		if (/*_sounding*/ ctx[0].cuPossible) return create_if_block_5;
		return create_else_block_5;
	}

	let current_block_type_1 = select_block_type_1(ctx);
	let if_block1 = current_block_type_1(ctx);

	function select_block_type_2(ctx, dirty) {
		if (/*_sounding*/ ctx[0].odPossible) return create_if_block_4;
		return create_else_block_4;
	}

	let current_block_type_2 = select_block_type_2(ctx);
	let if_block2 = current_block_type_2(ctx);

	function select_block_type_3(ctx, dirty) {
		if (/*_sounding*/ ctx[0].cloud == null) return create_if_block_3;
		return create_else_block_3;
	}

	let current_block_type_3 = select_block_type_3(ctx);
	let if_block3 = current_block_type_3(ctx);

	function select_block_type_4(ctx, dirty) {
		if (/*_sounding*/ ctx[0].Climb == 0) return create_if_block_2;
		return create_else_block_2;
	}

	let current_block_type_4 = select_block_type_4(ctx);
	let if_block4 = current_block_type_4(ctx);

	function select_block_type_5(ctx, dirty) {
		if (/*_sounding*/ ctx[0].Hcrit == /*_sounding*/ ctx[0].surface?.gh) return create_if_block_1;
		return create_else_block_1;
	}

	let current_block_type_5 = select_block_type_5(ctx);
	let if_block5 = current_block_type_5(ctx);

	function select_block_type_6(ctx, dirty) {
		if (/*_sounding*/ ctx[0].message != null) return create_if_block;
		return create_else_block;
	}

	let current_block_type_6 = select_block_type_6(ctx);
	let if_block6 = current_block_type_6(ctx);

	return {
		c() {
			div15 = element("div");
			div0 = element("div");
			t0 = text(/*title*/ ctx[3]);
			t1 = text(" v");
			t2 = text(/*version*/ ctx[4]);
			t3 = text(": ");
			t4 = text(t4_value);
			t5 = space();
			t6 = text(t6_value);
			t7 = space();
			span0 = element("span");
			span0.textContent = "Thermal Soaring parameters as per RASP based on the current forecast model";
			t9 = space();
			br0 = element("br");
			div1 = element("div");
			span1 = element("span");
			t10 = text(t10_value);
			t11 = text(", ");
			t12 = text(t12_value);
			t13 = space();
			span2 = element("span");
			t14 = text(t14_value);
			t15 = space();
			table = element("table");
			tr = element("tr");
			td0 = element("td");
			div2 = element("div");
			t16 = text("T: ");
			t17 = text(t17_value);
			t18 = space();
			span3 = element("span");
			span3.textContent = `Surface temperature (${metrics.temp.metric})`;
			t22 = space();
			br1 = element("br");
			div3 = element("div");
			t23 = text("Tdew: ");
			t24 = text(t24_value);
			t25 = space();
			span4 = element("span");
			span4.textContent = `Surface dew point temperature (${metrics.temp.metric})`;
			t29 = space();
			br2 = element("br");
			div4 = element("div");
			t30 = text("Elev: ");
			t31 = text(t31_value);
			t32 = space();
			span5 = element("span");
			t33 = text("Actual elevation (");
			t34 = text(t34_value);
			t35 = text(" amsl)\n\t\t\t\t [Model ");
			t36 = text(t36_value);
			t37 = text(t37_value);
			t38 = text(" amsl]");
			t39 = space();
			br3 = element("br");
			div5 = element("div");
			t40 = text("BL av: ");
			t41 = text(t41_value);
			t42 = space();
			span6 = element("span");
			span6.textContent = `BL average Wind (degrees/${metrics.wind.metric})`;
			t46 = space();
			td1 = element("td");
			div6 = element("div");
			t47 = text("BL top: \n\t\t\t");
			if_block0.c();
			t48 = space();
			span7 = element("span");
			span7.textContent = `Boundary Layer top (dry thermal height) (${metrics.altitude.metric} amsl)`;
			t52 = space();
			br4 = element("br");
			div7 = element("div");
			t53 = text("CU base: \n\t\t\t");
			if_block1.c();
			t54 = space();
			span8 = element("span");
			span8.textContent = `Cumulous cloud base (${metrics.altitude.metric} amsl) [note: Windy shows this incorrectly in the Sounding Forecast whenever surface pressure > 1000hPa]`;
			t58 = space();
			br5 = element("br");
			div8 = element("div");
			t59 = text("OD base: \n\t\t\t");
			if_block2.c();
			t60 = space();
			span9 = element("span");
			span9.textContent = `Overdeveloped / Spreadout cloud base (${metrics.altitude.metric} amsl)`;
			t64 = space();
			br6 = element("br");
			div9 = element("div");
			t65 = text("BL shear: \n\t\t\t");
			t66 = text(t66_value);
			t67 = space();
			span10 = element("span");
			span10.textContent = `Wind shear BL top vs surface (${metrics.wind.metric})`;
			t71 = space();
			td2 = element("td");
			div10 = element("div");
			t72 = text("Cloud: ");
			t73 = text(t73_value);
			t74 = space();
			span11 = element("span");
			t75 = text("Total cloud cover (%)\n\t\t\t\t");
			if_block3.c();
			t76 = space();
			br7 = element("br");
			div11 = element("div");
			t77 = text("Climb: \n\t\t\t");
			if_block4.c();
			t78 = space();
			span12 = element("span");
			t79 = text("Glider climb rate (");
			t80 = text(t80_value);
			t81 = text(")\n\t\t\t\t[Thermal updraft velocity ");
			t82 = text(t82_value);
			t83 = text(t83_value);
			t84 = text(", glider sink rate ");
			t85 = text(t85_value);
			t86 = text(t86_value);
			t87 = text("]");
			t88 = space();
			br8 = element("br");
			div12 = element("div");
			t89 = text("Hcrit: \n\t\t\t");
			if_block5.c();
			t90 = space();
			span13 = element("span");
			span13.textContent = `Height at which climb rate falls to zero (${metrics.altitude.metric} amsl)`;
			t94 = space();
			br9 = element("br");
			div13 = element("div");
			t95 = text("B/S: ");
			t96 = text(t96_value);
			t97 = space();
			span14 = element("span");
			span14.textContent = "Bouyancy/Shear ratio";
			t99 = space();
			br10 = element("br");
			t100 = space();
			div14 = element("div");
			if_block6.c();
			attr(span0, "class", "tooltiptext svelte-smszas");
			attr(div0, "class", "tooltipR svelte-smszas");
			set_style(div0, "color", "yellow");
			set_style(span1, "font-size", "10px");
			set_style(span1, "vertical-align", "top");
			attr(span2, "class", "tooltiptext svelte-smszas");
			attr(div1, "class", "tooltipR svelte-smszas");
			attr(span3, "class", "tooltiptext svelte-smszas");
			attr(div2, "class", "tooltipR svelte-smszas");
			attr(span4, "class", "tooltiptext svelte-smszas");
			attr(div3, "class", "tooltipR svelte-smszas");
			attr(span5, "class", "tooltiptext svelte-smszas");
			attr(div4, "class", "tooltipR svelte-smszas");
			attr(span6, "class", "tooltiptext svelte-smszas");
			attr(div5, "class", "tooltipR svelte-smszas");
			attr(td0, "style", ";text-align:right;vertical-align:top");
			attr(span7, "class", "tooltiptext svelte-smszas");
			attr(div6, "class", "tooltip svelte-smszas");
			attr(span8, "class", "tooltiptext svelte-smszas");
			attr(div7, "class", "tooltip svelte-smszas");
			attr(span9, "class", "tooltiptext svelte-smszas");
			attr(div8, "class", "tooltip svelte-smszas");
			attr(span10, "class", "tooltiptext svelte-smszas");
			attr(div9, "class", "tooltip svelte-smszas");
			attr(td1, "style", ";text-align:right;vertical-align:top");
			attr(span11, "class", "tooltiptext svelte-smszas");
			attr(div10, "class", "tooltipL svelte-smszas");
			attr(span12, "class", "tooltiptext svelte-smszas");
			attr(div11, "class", "tooltipL svelte-smszas");
			attr(span13, "class", "tooltiptext svelte-smszas");
			attr(div12, "class", "tooltipL svelte-smszas");
			attr(span14, "class", "tooltiptext svelte-smszas");
			attr(div13, "class", "tooltipL svelte-smszas");
			attr(td2, "style", ";text-align:right;vertical-align:top");
			attr(table, "style", isMobile ? "width:95%" : "width:100%");
			attr(div14, "class", "tooltipR svelte-smszas");
		},
		m(target, anchor) {
			insert(target, div15, anchor);
			append(div15, div0);
			append(div0, t0);
			append(div0, t1);
			append(div0, t2);
			append(div0, t3);
			append(div0, t4);
			append(div0, t5);
			append(div0, t6);
			append(div0, t7);
			append(div0, span0);
			append(div15, t9);
			append(div15, br0);
			append(div15, div1);
			append(div1, span1);
			append(span1, t10);
			append(span1, t11);
			append(span1, t12);
			append(div1, t13);
			append(div1, span2);
			append(span2, t14);
			append(div15, t15);
			append(div15, table);
			append(table, tr);
			append(tr, td0);
			append(td0, div2);
			append(div2, t16);
			append(div2, t17);
			append(div2, t18);
			append(div2, span3);
			append(td0, t22);
			append(td0, br1);
			append(td0, div3);
			append(div3, t23);
			append(div3, t24);
			append(div3, t25);
			append(div3, span4);
			append(td0, t29);
			append(td0, br2);
			append(td0, div4);
			append(div4, t30);
			append(div4, t31);
			append(div4, t32);
			append(div4, span5);
			append(span5, t33);
			append(span5, t34);
			append(span5, t35);
			append(span5, t36);
			append(span5, t37);
			append(span5, t38);
			append(td0, t39);
			append(td0, br3);
			append(td0, div5);
			append(div5, t40);
			append(div5, t41);
			append(div5, t42);
			append(div5, span6);
			append(tr, t46);
			append(tr, td1);
			append(td1, div6);
			append(div6, t47);
			if_block0.m(div6, null);
			append(div6, t48);
			append(div6, span7);
			append(td1, t52);
			append(td1, br4);
			append(td1, div7);
			append(div7, t53);
			if_block1.m(div7, null);
			append(div7, t54);
			append(div7, span8);
			append(td1, t58);
			append(td1, br5);
			append(td1, div8);
			append(div8, t59);
			if_block2.m(div8, null);
			append(div8, t60);
			append(div8, span9);
			append(td1, t64);
			append(td1, br6);
			append(td1, div9);
			append(div9, t65);
			append(div9, t66);
			append(div9, t67);
			append(div9, span10);
			append(tr, t71);
			append(tr, td2);
			append(td2, div10);
			append(div10, t72);
			append(div10, t73);
			append(div10, t74);
			append(div10, span11);
			append(span11, t75);
			if_block3.m(span11, null);
			append(td2, t76);
			append(td2, br7);
			append(td2, div11);
			append(div11, t77);
			if_block4.m(div11, null);
			append(div11, t78);
			append(div11, span12);
			append(span12, t79);
			append(span12, t80);
			append(span12, t81);
			append(span12, t82);
			append(span12, t83);
			append(span12, t84);
			append(span12, t85);
			append(span12, t86);
			append(span12, t87);
			append(td2, t88);
			append(td2, br8);
			append(td2, div12);
			append(div12, t89);
			if_block5.m(div12, null);
			append(div12, t90);
			append(div12, span13);
			append(td2, t94);
			append(td2, br9);
			append(td2, div13);
			append(div13, t95);
			append(div13, t96);
			append(div13, t97);
			append(div13, span14);
			append(div15, t99);
			append(div15, br10);
			append(div15, t100);
			append(div15, div14);
			if_block6.m(div14, null);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*_sounding*/ 1 && t4_value !== (t4_value = /*_sounding*/ ctx[0].model + "")) set_data(t4, t4_value);
			if (dirty[0] & /*_sounding*/ 1 && t6_value !== (t6_value = format_refTime(/*_sounding*/ ctx[0].refTime) + "")) set_data(t6, t6_value);
			if (dirty[0] & /*_sounding*/ 1 && t10_value !== (t10_value = format_time(/*_sounding*/ ctx[0].hour) + "")) set_data(t10, t10_value);
			if (dirty[0] & /*_sounding*/ 1 && t12_value !== (t12_value = format_latlon(/*_sounding*/ ctx[0].Loc) + "")) set_data(t12, t12_value);
			if (dirty[0] & /*_stsOpenType, _stsUpdateType*/ 6 && t14_value !== (t14_value = format_status(/*_stsOpenType*/ ctx[1], /*_stsUpdateType*/ ctx[2]) + "")) set_data(t14, t14_value);
			if (dirty[0] & /*_sounding*/ 1 && t17_value !== (t17_value = /*format_temp*/ ctx[6](/*_sounding*/ ctx[0].surface?.T) + "")) set_data(t17, t17_value);
			if (dirty[0] & /*_sounding*/ 1 && t24_value !== (t24_value = /*format_temp*/ ctx[6](/*_sounding*/ ctx[0].surface?.dewPoint) + "")) set_data(t24, t24_value);
			if (dirty[0] & /*_sounding*/ 1 && t31_value !== (t31_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].actualElevation) + "")) set_data(t31, t31_value);
			if (dirty[0] & /*_sounding*/ 1 && t36_value !== (t36_value = /*format_height*/ ctx[5](/*_sounding*/ ctx[0].modelElevation) + "")) set_data(t36, t36_value);
			if (dirty[0] & /*_sounding*/ 1 && t41_value !== (t41_value = /*format_vector_wind*/ ctx[8](/*_sounding*/ ctx[0].blVx, /*_sounding*/ ctx[0].blVy) + "")) set_data(t41, t41_value);

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(div6, t48);
				}
			}

			if (current_block_type_1 === (current_block_type_1 = select_block_type_1(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type_1(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(div7, t54);
				}
			}

			if (current_block_type_2 === (current_block_type_2 = select_block_type_2(ctx)) && if_block2) {
				if_block2.p(ctx, dirty);
			} else {
				if_block2.d(1);
				if_block2 = current_block_type_2(ctx);

				if (if_block2) {
					if_block2.c();
					if_block2.m(div8, t60);
				}
			}

			if (dirty[0] & /*_sounding*/ 1 && t66_value !== (t66_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].blShear, 0) + "")) set_data(t66, t66_value);
			if (dirty[0] & /*_sounding*/ 1 && t73_value !== (t73_value = format_percent(/*_sounding*/ ctx[0].cloud) + "")) set_data(t73, t73_value);

			if (current_block_type_3 === (current_block_type_3 = select_block_type_3(ctx)) && if_block3) {
				if_block3.p(ctx, dirty);
			} else {
				if_block3.d(1);
				if_block3 = current_block_type_3(ctx);

				if (if_block3) {
					if_block3.c();
					if_block3.m(span11, null);
				}
			}

			if (current_block_type_4 === (current_block_type_4 = select_block_type_4(ctx)) && if_block4) {
				if_block4.p(ctx, dirty);
			} else {
				if_block4.d(1);
				if_block4 = current_block_type_4(ctx);

				if (if_block4) {
					if_block4.c();
					if_block4.m(div11, t78);
				}
			}

			if (dirty[0] & /*_sounding*/ 1 && t82_value !== (t82_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Wstar, 1) + "")) set_data(t82, t82_value);
			if (dirty[0] & /*_sounding*/ 1 && t85_value !== (t85_value = /*format_wind*/ ctx[7](/*_sounding*/ ctx[0].Wcrit, 1) + "")) set_data(t85, t85_value);

			if (current_block_type_5 === (current_block_type_5 = select_block_type_5(ctx)) && if_block5) {
				if_block5.p(ctx, dirty);
			} else {
				if_block5.d(1);
				if_block5 = current_block_type_5(ctx);

				if (if_block5) {
					if_block5.c();
					if_block5.m(div12, t90);
				}
			}

			if (dirty[0] & /*_sounding*/ 1 && t96_value !== (t96_value = format_number(/*_sounding*/ ctx[0].Ri, 2) + "")) set_data(t96, t96_value);

			if (current_block_type_6 === (current_block_type_6 = select_block_type_6(ctx)) && if_block6) {
				if_block6.p(ctx, dirty);
			} else {
				if_block6.d(1);
				if_block6 = current_block_type_6(ctx);

				if (if_block6) {
					if_block6.c();
					if_block6.m(div14, null);
				}
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div15);
			}

			if_block0.d();
			if_block1.d();
			if_block2.d();
			if_block3.d();
			if_block4.d();
			if_block5.d();
			if_block6.d();
		}
	};
}

let _na = '*';

function pause(ms) {
	return new Promise(resolve => {
			setTimeout(() => resolve(null), ms);
		});
}

function format_status(openType, updateType) {
	return 'Status: open=' + openType + ', update=' + updateType;
}

function format_na() {
	return _na;
}

function format_percent(x) {
	if (x == null) return _na;
	return (x * 100).toFixed(0);
}

function format_latlon(x) {
	if (x == null) return _na + ', ' + _na;
	var latitude;
	var longitude;
	if (x.lat >= 0) latitude = 'N' + toDegreesAndDecimalMinutes(x.lat); else latitude = 'S' + toDegreesAndDecimalMinutes(Math.abs(x.lat));
	if (x.lon >= 0) longitude = 'E' + toDegreesAndDecimalMinutes(x.lon); else longitude = 'W' + toDegreesAndDecimalMinutes(Math.abs(x.lon));
	return latitude + ', ' + longitude;
}

function toDegreesAndDecimalMinutes(x) {
	const degrees = Math.floor(x);
	const minutes = (x - degrees) * 60;
	return degrees + ' ' + minutes.toFixed(3);
}

function format_time(d) {
	if (d == null) return _na;
	const days = ['Sun', 'Mon', 'Tues', 'Weds', 'Thurs', 'Fri', 'Sat'];
	const dt = new Date(d);
	return days[dt.getDay()] + ' ' + dt.getDate() + ' - ' + dt.getHours() + ':00';
}

function format_refTime(t) {
	if (t == null) return '(' + _na + ')';
	const hour = new Date(t).getUTCHours();
	if (hour < 10) return '(0' + hour + 'Z)'; else return '(' + hour + 'Z)';
}

function format_number(x, n) {
	if (x == null) return _na;
	return x.toFixed(n);
}

function hoursAndMinutes(t) {
	const d = new Date(t);
	return d.getHours() + ":" + d.getMinutes();
}

function instance($$self, $$props, $$invalidate) {
	let closeAllPlugins = false;
	let searchPluginActive = false;
	let marker = null;
	let _loc;
	let _sounding = new Sounding(null, null, null, null, null, null, null);
	let _stsOpenType = 0;
	let _stsUpdateType = null;
	let _meteogramForecast = null;
	let _interpolator = null;
	let _timestamp = 0;
	let _model = null;
	let _overlay = null;
	let _hour = 0;
	let _latitude = 0;
	let _longitude = 0;
	let _mapLatitude = 0;
	let _mapLongitude = 0;
	let _mapZoom = 0;
	const { title, name, version } = config;

	const draggablePulsatingIcon = new L.DivIcon({
			className: 'icon-dot wp-mb-mg-cursor-move',
			html: '<div class="pulsating-icon repeat"></div>',
			iconSize: [10, 10],
			iconAnchor: [5, 5]
		});

	function hideMarker() {
		if (marker) {
			marker.remove();
			marker = null;
		}
	}

	function showMarker() {
		marker = new L.Marker({ lat: _loc.lat, lng: _loc.lon },
		{
				draggable: false,
				icon: draggablePulsatingIcon
			}).addTo(map);
	}

	function setLocation(location) {
		console.log('SoarCalc: setLocation: ', location, plugins['detail'].isOpen);
		_loc = location;
		hideMarker();
		if (!plugins['detail'].isOpen) showMarker();
	}

	const onopen = location => {
		if (isMobile) {
			const thisPlugin = plugins['windy-plugin-soarcalc'];
			thisPlugin.window.node.style.pointerEvents = "initial";
		}

		console.log('SoarCalc: onOpen', location, store.get('product'));
		var loc = null;
		const reOpening = location?.source == 'soarcalc';
		$$invalidate(1, _stsOpenType = reOpening ? 2 : 1);

		if (isValidLatLonObj(location) && !reOpening) {
			loc = location;
		} else if (plugins['detail'].isOpen) {
			loc = store.get('detailLocation');
			broadcast.emit('rqstClose', 'detail');

			if (!isMobile) {
				pause(1000).then(() => {
					broadcast.emit('rqstOpen', 'detail', loc);
				});
			}
		} else if (plugins['picker'].isOpen) loc = store.get('pickerLocation'); else if (!isMobile && plugins['airport'].isOpen) loc = store.get('lastPoiLocation'); else if (plugins['webcams-detail'].isOpen) loc = store.get('lastPoiLocation'); else if (isValidLatLonObj(location)) loc = location; else loc = store.get('mapCoords');

		broadcast.emit('rqstClose', 'sounding');
		broadcast.emit('rqstClose', 'picker');

		if (reOpening) {
			update('onOpen1', loc);
		} else {
			store.set('overlay', 'clouds');

			if (loc == null) update('onOpen2', loc); else {
				getMeteogramForecastData('ukv', { lat: loc.lat, lon: loc.lon, step: 1 }).then(meteogramForecast => {
					store.set('product', 'ukv');
					update('onOpen3', loc);
				}).catch(e => {
					update('onOpen4', loc);
				});
			}
		}
	};

	const onclose = () => {
		console.log('SoarCalc: onclose');
		hideMarker();
	};

	onMount(() => {
		console.log('SoarCalc: onMount');
		broadcast.on('redrawFinished', onRedrawFinished);
		broadcast.on('rqstOpen', onRqstOpen);
		broadcast.on('pluginOpened', onPluginOpened);
		broadcast.on('pluginClosed', onPluginClosed);
		broadcast.on('closeAllPlugins', onCloseAllPlugins);
		store.on('detailLocation', onStoreDetailLocation);
		singleclick.on(name, onSingleClick);
		singleclick.on('sounding', onSingleClickSounding);
		store.on('pickerLocation', onStorePickerLocation);
	});

	onDestroy(() => {
		console.log('SoarCalc: onDestroy');
		hideMarker();
		broadcast.off('redrawFinished', onRedrawFinished);
		broadcast.off('rqstOpen', onRqstOpen);
		broadcast.off('pluginOpened', onPluginOpened);
		broadcast.off('closeAllPlugins', onCloseAllPlugins);
		store.off('detailLocation', onStoreDetailLocation);
		singleclick.off(name, onSingleClick);
		singleclick.off('sounding', onSingleClickSounding);
		store.off('pickerLocation', onStorePickerLocation);
		if (!(searchPluginActive || closeAllPlugins)) broadcast.off('pluginClosed', onPluginClosed);
	});

	function onStorePickerLocation(location) {
		if (!plugins['detail'].isOpen) if (isValidLatLonObj(location) && !store.get('pickerDragging')) update('onStorePickerLocation', location);
	}

	function onStoreDetailLocation(location) {
		if (isValidLatLonObj(location)) update('onStoreDetailLocation', location);

		if (location?.source == 'label') {
			if (isMobile) broadcast.emit('rqstClose', 'detail');
			if (plugins['picker'].isOpen) broadcast.emit('rqstClose', 'picker');
		}
	}

	function onSingleClick(location) {
		if (!plugins['detail'].isOpen) update('onSingleClick', location);
		if (plugins['picker'].isOpen) broadcast.emit('rqstClose', 'picker');
	}

	function onSingleClickSounding(location) {
		if (!plugins['detail'].isOpen) update('onSingleClickSounding', location);
	}

	function onRqstOpen(plugin, location) {
		if (plugin == 'search') {
			console.log('SoarCalc: onRqstOpen:', plugin);
			searchPluginActive = true;
		} else if ((plugin == 'sounding' || plugin == 'airport') && isValidLatLonObj(location)) {
			update('onRqstOpen ' + plugin, location);
		}
	}

	function onPluginOpened(plugin) {
		if (plugin == 'search') {
			console.log('SoarCalc: onPluginOpened', plugin);
			searchPluginActive = true;
		}
	}

	function onCloseAllPlugins() {
		console.log('SoarCalc: onCloseAllPlugins');
		closeAllPlugins = true;
	}

	function onPluginClosed(plugin) {
		if (plugin == 'search' && searchPluginActive && closeAllPlugins) {
			console.log('SoarCalc: onPluginClosed', plugin, searchPluginActive, closeAllPlugins);
			searchPluginActive = false;
			closeAllPlugins = false;
			broadcast.off('pluginClosed', onPluginClosed);

			broadcast.emit('rqstOpen', 'windy-plugin-soarcalc', {
				lat: _loc.lat,
				lon: _loc.lon,
				source: 'soarcalc'
			});
		} else if (plugin == 'detail' && _loc != null) {
			setLocation(_loc);
		}
	}

	function onRedrawFinished(params) {
		pause(200).then(() => {
			update('onRedrawFinished', null);
		});
	}

	function update(tag, location) {
		$$invalidate(2, _stsUpdateType = tag);
		const model = store.get('product');
		const overlay = store.get('overlay');
		const timestamp = store.get('timestamp');
		const mapCoords = store.get('mapCoords');
		const hour = 3600000 * Math.trunc(timestamp / 3600000);
		const ts = new Date().getTime();
		console.log('SoarCalc: update:', tag, location, ts, model, overlay, hoursAndMinutes(hour));
		if (location != null) setLocation(location);
		var valid = mapCoords?.lat == _mapLatitude && mapCoords?.lon == _mapLongitude && mapCoords?.zoom == _mapZoom;

		if (ts < _timestamp + 60000 && valid && model == _model && overlay == _overlay && hour == _hour && _loc?.lat == _latitude && _loc?.lon == _longitude) {
			console.log('SoarCalc: update: duplicate');
			return;
		}

		_timestamp = ts;
		_model = model;
		_overlay = overlay;
		_hour = hour;
		_latitude = _loc?.lat;
		_longitude = _loc?.lon;
		_mapLatitude = mapCoords?.lat;
		_mapLongitude = mapCoords?.lon;
		_mapZoom = mapCoords?.zoom;

		updateMeteogramForecast(model, _loc).then(meteogramForecast => {
			console.log('SoarCalc: updateMeteogramForecast.then', new Date().getTime(), meteogramForecast != null);
			_meteogramForecast = meteogramForecast;

			updateInterpolator(model, overlay, hour, valid).then(interpolator => {
				console.log('SoarCalc: updateInterpolator.then', new Date().getTime(), overlay, interpolator != null, isValidLatLonObj(_loc));
				_interpolator = interpolator;
				var cloud = null;
				var Qs = null;

				if ((overlay == 'clouds' || overlay == 'solarpower') && _interpolator != null && isValidLatLonObj(_loc)) {
					var returnValue = _interpolator(_loc);

					if (Array.isArray(returnValue)) {
						if (overlay == 'clouds') cloud = returnValue[0] / 100; else if (overlay == 'solarpower') Qs = returnValue[0];
						$$invalidate(0, _sounding = new Sounding(_meteogramForecast, model, _loc, hour, overlay, Qs, cloud));
					} else {
						returnValue.then(values => {
							console.log('SoarCalc: interpolator(loc).then', values);

							if (Array.isArray(values)) {
								if (overlay == 'clouds') cloud = values[0] / 100; else if (overlay == 'solarpower') Qs = values[0];
								$$invalidate(0, _sounding = new Sounding(_meteogramForecast, model, _loc, hour, overlay, Qs, cloud));
							}
						}).catch(e => {
							console.log('SoarCalc: interpolator(loc).catch', e.message);
							_interpolator = null;
							$$invalidate(0, _sounding = new Sounding(_meteogramForecast, model, _loc, hour, overlay, null, null));
						});
					}
				} else {
					$$invalidate(0, _sounding = new Sounding(_meteogramForecast, model, _loc, hour, overlay, Qs, cloud));
				}
			}).catch(e => {
				console.log('SoarCalc: updateInterpolator.catch', e.message);
				_interpolator = null;
				$$invalidate(0, _sounding = new Sounding(_meteogramForecast, model, _loc, hour, overlay, null, null));
			});
		}).catch(e => {
			console.log('SoarCalc: updateMeteogramForecast.catch', e.message);
			_meteogramForecast = null;
			$$invalidate(0, _sounding = new Sounding(_meteogramForecast, model, _loc, hour, overlay, null, null));
		});
	}

	function updateMeteogramForecast(model, loc) {
		if (model == null || loc == null) return new Promise(resolve => {
				resolve(null);
			});

		if (_meteogramForecast != null && model == _sounding.model && loc.lat == _sounding.Loc?.lat && loc.lon == _sounding.Loc?.lon) return new Promise(resolve => {
				resolve(_meteogramForecast);
			});

		console.log('SoarCalc: getMeteogramForecastData()');
		return getMeteogramForecastData(model, { lat: loc.lat, lon: loc.lon, step: 1 });
	}

	function updateInterpolator(model, overlay, hour, valid) {
		if (model == null || overlay != 'clouds' && overlay != 'solarpower') return new Promise(resolve => {
				resolve(null);
			});

		if (_interpolator != null && valid && model == _sounding.model && overlay == _sounding.overlay && hour == _sounding.hour) return new Promise(resolve => {
				resolve(_interpolator);
			});

		console.log('SoarCalc: getLatLonInterpolator()');
		return Promise.race([getLatLonInterpolator(), pause(1000)]);
	}

	function format_height(x) {
		if (x == null) return _na;
		return metrics.altitude.convertNumber(x, 0);
	}

	function format_temp(x) {
		if (x == null) return _na;
		return metrics.temp.convertNumber(x, 1).toFixed(1);
	}

	function format_wind(x, n) {
		if (x == null) return _na;
		return metrics.wind.convertNumber(x, n).toFixed(n);
	}

	function format_vector_wind(x, y) {
		if (x == null || y == null) return _na + '/' + _na;
		const w = Math.sqrt(x * x + y * y);
		var a = 270 - Math.atan2(y, x) * 180 / Math.PI;
		if (a < 0) a += 360; else if (a > 360) a -= 360;
		return Math.round(a) + "/" + metrics.wind.convertNumber(w, 0);
	}

	return [
		_sounding,
		_stsOpenType,
		_stsUpdateType,
		title,
		version,
		format_height,
		format_temp,
		format_wind,
		format_vector_wind,
		onopen,
		onclose
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 9, onclose: 10 }, add_css, [-1, -1]);
	}

	get onopen() {
		return this.$$.ctx[9];
	}

	get onclose() {
		return this.$$.ctx[10];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
