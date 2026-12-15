const __pluginConfig =  {
  "name": "windy-plugin-windprofile",
  "version": "0.1.0",
  "icon": "🪂",
  "title": "Paraglider Wind Profile",
  "description": "Vertical wind profile for paragliding: wind by pressure level, thermal strength estimate, cloud layers, precipitation, LCL and CCT overlay. Supports MLM, GFS and ICON-EU models with 1h/3h resolution.",
  "author": "Dino Karl",
  "screenshot": "screenshot.jpg",
  "desktopUI": "rhpane",
  "desktopWidth": 660,
  "mobileUI": "fullscreen",
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "routerPath": "/windprofile/:lat?/:lon?",
  "private": false,
  "built": 1787359770369,
  "builtReadable": "2026-08-22T00:49:30.369Z"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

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
 * Schedules a callback to run immediately after the component has been updated.
 *
 * The first time the callback runs will be after the initial `onMount`
 *
 * https://svelte.dev/docs/svelte#afterupdate
 * @param {() => any} fn
 * @returns {void}
 */
function afterUpdate(fn) {
	get_current_component().$$.after_update.push(fn);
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
    name: 'windy-plugin-windprofile'};

/** Wind speed thresholds in km/h for color scale */ const WIND_COLOR_THRESHOLDS_KMH = [
    10,
    20,
    30,
    40,
    50
];
/** Wind speed colors: 0-10, 10-20, 20-30, 30-40, 40-50, 50+ */ const WIND_COLORS = [
    '#4caf50',
    '#8bc34a',
    '#ffeb3b',
    '#ff9800',
    '#ff5722',
    '#f44336'
];
/** Minimum climb rate to display in m/s */ const CLIMB_DISPLAY_MIN = 0.2;
/**
 * Calibration factor for thermal climb rate estimate.
 * Formula: w ≈ k * sqrt(max(0, ΔT) * g * Δz_eff / T_env)
 * Δz_eff is capped at MAX_THERMAL_DZ to prevent sqrt(Δz) blowup at high altitudes.
 * Adjust manually after real-world comparison with actual flight data.
 */ const CLIMB_CALIBRATION = 0.15;
/**
 * Maximum effective Δz (m) used in the climb formula.
 * A real thermal bubble accelerates over ~1000-1500m AGL, then entrainment
 * and mixing limit further acceleration. Without this cap the sqrt(Δz) term
 * grows to ~100 at 10 km, producing physically impossible values (>10 m/s).
 * Tune together with CLIMB_CALIBRATION.
 */ const MAX_THERMAL_DZ = 1500;
/** Gravity m/s² */ const G = 9.81;
/** Dry adiabatic lapse rate K/m */ const DALR = 9.8e-3;
/** Simplified moist adiabatic lapse rate K/m (approximation) */ const MALR = 6.5e-3;
/** Thermal opacity range: [min_opacity at CLIMB_DISPLAY_MIN, max_opacity at >= high_rate] */ const CLIMB_OPACITY_MIN = 0.15;
const CLIMB_OPACITY_MAX = 0.60;
/** Climb rate (m/s) at which opacity reaches CLIMB_OPACITY_MAX */ const CLIMB_OPACITY_SATURATION = 1.5;
/** Model priority order (no ecmwf) */ const MODEL_PRIORITY = [
    'mblue',
    'gfs',
    'iconEu'
];
/** Hour range to display (local time) */ const DISPLAY_HOUR_START = 0;
const DISPLAY_HOUR_END = 23;

/**
 * Magnus formula: compute dew point in Kelvin from temperature (K) and relative humidity (%).
 * Used for MLM model which only provides dewPoint at surface level.
 */ function magnusDewPoint(tempK, rhPercent) {
    const T_c = tempK - 273.15;
    const gamma = Math.log(rhPercent / 100) + 17.625 * T_c / (243.04 + T_c);
    const Td_c = 243.04 * gamma / (17.625 - gamma);
    return Td_c + 273.15;
}
/**
 * Espy approximation for LCL (Lifted Condensation Level) height in meters AMSL.
 * T and Td in Kelvin (difference in K == difference in °C).
 */ function computeLCL(elevationM, tempSurfaceK, dewPointSurfaceK) {
    const deltaT = tempSurfaceK - dewPointSurfaceK;
    return elevationM + 125 * deltaT;
}
/**
 * Parcel temperature at given height above ground using dry adiabatic lapse rate up to LCL,
 * then moist adiabatic lapse rate above.
 */ function parcelTemp(tempSurfaceK, elevationM, lcl_m, targetHeightM) {
    if (targetHeightM <= elevationM) return tempSurfaceK;
    if (targetHeightM <= lcl_m) {
        return tempSurfaceK - DALR * (targetHeightM - elevationM);
    }
    const tempAtLCL = tempSurfaceK - DALR * (lcl_m - elevationM);
    return tempAtLCL - MALR * (targetHeightM - lcl_m);
}
/**
 * Compute CCT (Convective Condensation Temperature / ceiling of thermals) in meters AMSL.
 * Returns the lowest height above LCL where parcel temp <= env temp (parcel crosses env from above).
 * If no crossing found, returns height of topmost level.
 */ function computeCCT(tempSurfaceK, elevationM, lcl_m, levels) {
    const sorted = [
        ...levels
    ].sort((a, b)=>a.gh - b.gh);
    const aboveLCL = sorted.filter((l)=>l.gh > lcl_m);
    if (aboveLCL.length === 0) {
        return {
            cct: lcl_m,
            capped: false
        };
    }
    for (const level of aboveLCL){
        const pTemp = parcelTemp(tempSurfaceK, elevationM, lcl_m, level.gh);
        if (pTemp <= level.temp) {
            return {
                cct: level.gh,
                capped: false
            };
        }
    }
    return {
        cct: aboveLCL[aboveLCL.length - 1].gh,
        capped: true
    };
}
/**
 * Estimate thermal climb rate (m/s) at a given height.
 * Returns 0 if height is outside [elevation, cct] or overtemperature is negative.
 */ function climbRate(tempSurfaceK, elevationM, lcl_m, heightM, cct_m, envTempK) {
    if (heightM <= elevationM || heightM >= cct_m) return 0;
    const pTemp = parcelTemp(tempSurfaceK, elevationM, lcl_m, heightM);
    const deltaT = pTemp - envTempK;
    if (deltaT <= 0) return 0;
    // Cap dz: real thermal acceleration saturates via entrainment well below CCT.
    // Without cap, sqrt(Δz) reaches ~100 at 10 km, producing impossible values.
    const dz = Math.min(heightM - elevationM, MAX_THERMAL_DZ);
    const w = CLIMB_CALIBRATION * Math.sqrt(deltaT * G * dz / envTempK);
    return w;
}
/**
 * Convert wind speed m/s to km/h.
 */ function toKmh(ms) {
    return ms * 3.6;
}
/**
 * Wind arrow SVG rotation angle (degrees). windDir is meteorological (FROM direction).
 * Arrow points in flow direction (TO direction) = windDir + 180, with 0° = up/north.
 */ function arrowRotation(windDir) {
    return (windDir + 180) % 360;
}

const ALL_LEVELS = [
    'surface',
    '1000h',
    '975h',
    '950h',
    '925h',
    '900h',
    '875h',
    '850h',
    '800h',
    '750h',
    '700h',
    '650h',
    '600h',
    '550h',
    '500h',
    '450h',
    '400h',
    '350h',
    '300h',
    '250h',
    '200h',
    '150h',
    '100h'
];
/** Derive dewPoint on pressure levels for MLM model using Magnus formula. */ function patchMLMDewPoints(sounding) {
    for (const level of ALL_LEVELS){
        if (level === 'surface') continue;
        const tempKey = `temp-${level}`;
        const rhKey = `rh-${level}`;
        const dpKey = `dewPoint-${level}`;
        if (sounding[tempKey] && sounding[rhKey] && !sounding[dpKey]) {
            sounding[dpKey] = sounding[tempKey].map((t, i)=>{
                const rh = sounding[rhKey][i];
                if (t == null || rh == null || rh <= 0) return NaN;
                return magnusDewPoint(t, rh);
            });
        }
    }
}
async function fetchModel(model, latLon, step) {
    try {
        const result = await getPointForecastData(model, step != null ? {
            lat: latLon.lat,
            lon: latLon.lon,
            step
        } : {
            lat: latLon.lat,
            lon: latLon.lon
        }, {
            header: true,
            sounding: true
        });
        const payload = result.data;
        if (!payload?.sounding || !payload?.header) return null;
        const sounding = payload.sounding;
        if (!sounding.ts || sounding.ts.length === 0) return null;
        const header = payload.header;
        // Copy surface forecast fields (precipAmount, precipType, icon) from payload.data
        // into sounding so gridModel can access them alongside sounding data.
        // These fields live in DataHash2, not SoundingDataHash2.
        const rawData = payload.data;
        if (rawData?.precipAmount) sounding['precipAmount'] = rawData.precipAmount;
        if (rawData?.precipType != null) sounding['precipType'] = rawData.precipType;
        if (rawData?.icon != null) sounding['icon'] = rawData.icon;
        // MLM only provides dewPoint at surface; compute others via Magnus
        if (model === 'mblue') {
            patchMLMDewPoints(sounding);
        }
        return {
            header: {
                model: header.model ?? model,
                availableLevels: header.availableLevels ?? [],
                elevation: header.elevation ?? 0,
                modelElevation: header.modelElevation ?? header.elevation ?? 0,
                daysAvail: header.daysAvail ?? 1,
                update: header.update
            },
            sounding
        };
    } catch  {
        return null;
    }
}
/**
 * Fetch profile data with automatic model fallback (mblue → gfs → iconEu).
 * Returns data plus the model string that succeeded.
 */ async function fetchProfile(latLon, preferredModel, step) {
    const order = preferredModel ? [
        preferredModel,
        ...MODEL_PRIORITY.filter((m)=>m !== preferredModel)
    ] : [
        ...MODEL_PRIORITY
    ];
    for (const model of order){
        const data = await fetchModel(model, latLon, step);
        if (data) return data;
    }
    return null;
}
/** Fetch with a specific model only (for manual model switcher). */ async function fetchProfileModel(latLon, model, step) {
    return fetchModel(model, latLon, step);
}

const LEVEL_ORDER = [
    'surface',
    '1000h',
    '975h',
    '950h',
    '925h',
    '900h',
    '875h',
    '850h',
    '800h',
    '750h',
    '700h',
    '650h',
    '600h',
    '550h',
    '500h',
    '450h',
    '400h',
    '350h',
    '300h',
    '250h',
    '200h'
];
// Cloud layer groupings by pressure level
const HIGH_CLOUD_LEVELS = [
    '200h',
    '250h',
    '300h',
    '350h',
    '400h'
];
const MID_CLOUD_LEVELS = [
    '450h',
    '500h',
    '550h',
    '600h',
    '650h',
    '700h'
];
const LOW_CLOUD_LEVELS = [
    '750h',
    '800h',
    '850h',
    '875h',
    '900h',
    '925h',
    '950h',
    '975h',
    '1000h',
    'surface'
];
// Maps Windy WeatherConditionIcon enum (1-24) to our WeatherIcon type.
// Fallback to cloud-based derivation when icon field is absent.
function iconCodeToWeatherIcon(code) {
    switch(code){
        case 1:
        case 2:
            return 'sun';
        case 3:
            return 'partly-cloudy';
        case 4:
            return 'overcast';
        case 5:
        case 6:
        case 7:
        case 18:
        case 19:
        case 20:
            return 'rain';
        case 8:
        case 9:
        case 10:
        case 11:
        case 12:
        case 13:
            return 'snow';
        case 14:
        case 15:
        case 16:
        case 21:
        case 23:
        case 24:
            return 'thunder';
        case 17:
        case 22:
            return 'cloudy'; // fog → cloudy
        default:
            return 'cloudy';
    }
}
function deriveWeatherIconFromClouds(cloudLow, cloudMid) {
    const cloudMax = Math.max(cloudLow, cloudMid);
    if (cloudMax > 85) return 'overcast';
    if (cloudMax > 50) return 'cloudy';
    if (cloudMax > 20) return 'partly-cloudy';
    return 'sun';
}
function maxCloudInGroup(sounding, levels, idx) {
    let max = 0;
    for (const level of levels){
        const val = sounding[`cloud-${level}`]?.[idx];
        if (val != null && !isNaN(val) && val > max) max = val;
    }
    return max;
}
function levelPressureNum(level) {
    if (level === 'surface') return 1013;
    return parseInt(level);
}
function levelLabel(level) {
    if (level === 'surface') return 'Surface';
    return `${parseInt(level)} hPa`;
}
function windColor(kmh) {
    for(let i = 0; i < WIND_COLOR_THRESHOLDS_KMH.length; i++){
        if (kmh < WIND_COLOR_THRESHOLDS_KMH[i]) return WIND_COLORS[i];
    }
    return WIND_COLORS[WIND_COLORS.length - 1];
}
function climbOpacity(ms) {
    if (ms < CLIMB_DISPLAY_MIN) return 0;
    const frac = Math.min(1, (ms - CLIMB_DISPLAY_MIN) / (CLIMB_OPACITY_SATURATION - CLIMB_DISPLAY_MIN));
    return CLIMB_OPACITY_MIN + frac * (CLIMB_OPACITY_MAX - CLIMB_OPACITY_MIN);
}
function formatAlt(m) {
    if (m >= 1000 || m <= -1e3) {
        const thousands = Math.floor(Math.abs(m) / 1000);
        const rest = Math.round(Math.abs(m) % 1000);
        const sign = m < 0 ? '-' : '';
        return `${sign}${thousands}.${String(rest).padStart(3, '0')} m`;
    }
    return `${Math.round(m)} m`;
}
const DAY_LABELS = [
    'Sun',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat'
];
function dayLabel(ts, isFirst) {
    if (isFirst) return 'Today';
    const d = new Date(ts);
    return DAY_LABELS[d.getDay()];
}
/**
 * Build grid data for all available days from a ProfileData response.
 */ function buildDayGrids(data) {
    const { header, sounding } = data;
    const { elevation } = header;
    const ts = sounding.ts;
    // Group timestamps by local calendar day
    const dayGroups = new Map();
    for (const t of ts){
        const d = new Date(t);
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        if (!dayGroups.has(key)) dayGroups.set(key, []);
        dayGroups.get(key).push(t);
    }
    const dayKeys = Array.from(dayGroups.keys()).slice(0, 7);
    const grids = [];
    // Determine available levels (those with gh data)
    const availLevels = LEVEL_ORDER.filter((level)=>{
        const ghKey = `gh-${level}`;
        return sounding[ghKey] && sounding[ghKey].length > 0 || level === 'surface';
    });
    for(let dayIdx = 0; dayIdx < dayKeys.length; dayIdx++){
        const key = dayKeys[dayIdx];
        const dayTs = dayGroups.get(key);
        // Filter to display hours in local time
        const displayTs = dayTs.filter((t)=>{
            const h = new Date(t).getHours();
            return h >= DISPLAY_HOUR_START && h <= DISPLAY_HOUR_END;
        });
        if (displayTs.length === 0) continue;
        // Detect 1h vs 3h resolution
        const has1h = displayTs.length >= 8;
        const hourLabels = displayTs.map((t)=>String(new Date(t).getHours()).padStart(2, '0'));
        // Get ts indices for these display timestamps
        const displayIndices = displayTs.map((t)=>ts.indexOf(t));
        // Compute per-day mean gh for row labels
        const levelMeanGh = new Map();
        for (const level of availLevels){
            if (level === 'surface') {
                levelMeanGh.set(level, elevation);
                continue;
            }
            const ghArr = sounding[`gh-${level}`];
            if (!ghArr) continue;
            const dayVals = displayIndices.map((i)=>ghArr[i]).filter((v)=>v != null && !isNaN(v));
            if (dayVals.length === 0) continue;
            levelMeanGh.set(level, dayVals.reduce((a, b)=>a + b, 0) / dayVals.length);
        }
        // Compute physics for each hour column
        const hourLCL = [];
        const hourCCT = [];
        const hourCCTCapped = [];
        const hourCloudBase = [];
        const hourCCTVal = [];
        for (const idx of displayIndices){
            const T_surf = sounding['temp-surface']?.[idx];
            const Td_surf = sounding['dewPoint-surface']?.[idx];
            if (T_surf == null || Td_surf == null) {
                hourLCL.push(elevation);
                hourCCT.push(elevation);
                hourCCTCapped.push(false);
                hourCloudBase.push(null);
                hourCCTVal.push(null);
                continue;
            }
            const lcl = computeLCL(elevation, T_surf, Td_surf);
            hourLCL.push(lcl);
            hourCloudBase.push(lcl);
            // Build env levels for CCT computation
            const envLevels = availLevels.filter((l)=>l !== 'surface').map((l)=>({
                    gh: sounding[`gh-${l}`]?.[idx],
                    temp: sounding[`temp-${l}`]?.[idx]
                })).filter((p)=>p.gh != null && p.temp != null);
            const { cct, capped } = computeCCT(T_surf, elevation, lcl, envLevels);
            hourCCT.push(cct);
            hourCCTCapped.push(capped);
            hourCCTVal.push(cct);
        }
        // Determine which levels to display:
        // - above elevation
        // - top = first level above (max CCT of day + 500m), min 300h (~9km)
        const validCCTs = hourCCT.filter((v)=>v > 0);
        const maxCCT = validCCTs.length > 0 ? Math.max(...validCCTs) : 0;
        const topThreshold = maxCCT + 500;
        // Always show at least up to 300 hPa (~9km) regardless of CCT
        const MIN_PRESSURE_LEVEL = 300;
        const displayLevels = availLevels.filter((level)=>{
            const meanGh = levelMeanGh.get(level);
            if (meanGh == null) return false;
            // Skip levels below ground
            if (level !== 'surface' && meanGh < elevation) return false;
            // Cap top: show first level above topThreshold, but at minimum show up to 600h levels
            if (level !== 'surface' && levelPressureNum(level) < MIN_PRESSURE_LEVEL) {
                // Show if mean gh <= topThreshold + one more row
                return meanGh <= topThreshold + 500;
            }
            return true;
        });
        // Sort levels: surface first (lowest), then ascending altitude
        displayLevels.sort((a, b)=>{
            const ga = levelMeanGh.get(a) ?? 0;
            const gb = levelMeanGh.get(b) ?? 0;
            return ga - gb;
        });
        // Build rows (bottom to top for rendering, then we'll reverse for display top-to-bottom)
        const rows = displayLevels.map((level)=>{
            const isSurface = level === 'surface';
            const ghMean = levelMeanGh.get(level) ?? elevation;
            const cells = displayIndices.map((idx, colIdx)=>{
                const windKey = `wind-${level}`;
                const windDirKey = `windDir-${level}`;
                const ghKey = `gh-${level}`;
                const windMs = sounding[windKey]?.[idx] ?? 0;
                const windDirVal = sounding[windDirKey]?.[idx] ?? 0;
                const ghVal = isSurface ? elevation : sounding[ghKey]?.[idx] ?? ghMean;
                const kmh = toKmh(windMs);
                const rotation = arrowRotation(windDirVal);
                const color = windColor(kmh);
                // Thermal only between ground and CCT
                const cct_h = hourCCT[colIdx];
                const lcl_h = hourLCL[colIdx];
                const T_surf = sounding['temp-surface']?.[idx];
                const envTemp = isSurface ? T_surf ?? NaN : sounding[`temp-${level}`]?.[idx] ?? NaN;
                let climb = 0;
                if (!isSurface && T_surf != null && cct_h > elevation && ghVal > elevation && ghVal < cct_h) {
                    sounding['dewPoint-surface']?.[idx] ?? T_surf;
                    climb = climbRate(T_surf, elevation, lcl_h, ghVal, cct_h, envTemp);
                }
                const cloudPct = sounding[`cloud-${level}`]?.[idx] ?? 0;
                return {
                    speedKmh: Math.round(kmh),
                    windDir: windDirVal,
                    rotation,
                    color,
                    climbMs: climb,
                    climbOpacity: climbOpacity(climb),
                    hasClimb: climb >= CLIMB_DISPLAY_MIN,
                    cloudPct: isNaN(cloudPct) ? 0 : cloudPct
                };
            });
            return {
                levelKey: level,
                pressureLabel: levelLabel(level),
                altLabel: isSurface ? 'Surface' : formatAlt(ghMean),
                ghMean,
                isSurface,
                cells
            };
        });
        // Display rows top-to-bottom (highest altitude first)
        rows.reverse();
        // Cloud layers per hour column
        const cloudLayers = {
            high: displayIndices.map((idx)=>maxCloudInGroup(sounding, HIGH_CLOUD_LEVELS, idx)),
            mid: displayIndices.map((idx)=>maxCloudInGroup(sounding, MID_CLOUD_LEVELS, idx)),
            low: displayIndices.map((idx)=>maxCloudInGroup(sounding, LOW_CLOUD_LEVELS, idx))
        };
        const precipMm = displayIndices.map((idx)=>{
            const v = sounding['precipAmount']?.[idx] ?? 0;
            return isNaN(v) ? 0 : Math.max(0, v);
        });
        const precipPtype = displayIndices.map((idx)=>sounding['precipType']?.[idx] ?? 0);
        const weatherIcons = displayIndices.map((idx, ci)=>{
            const iconCode = sounding['icon']?.[idx];
            if (iconCode != null && iconCode > 0) return iconCodeToWeatherIcon(iconCode);
            return deriveWeatherIconFromClouds(cloudLayers.low[ci], cloudLayers.mid[ci]);
        });
        grids.push({
            day: dayIdx,
            dateLabel: dayLabel(dayTs[0], dayIdx === 0),
            hourLabels,
            rows,
            overlay: {
                cloudBase: hourCloudBase,
                cct: hourCCTVal,
                cctCapped: hourCCTCapped,
                groundM: elevation
            },
            cloudLayers,
            weatherIcons,
            precipMm,
            precipPtype,
            has1hResolution: has1h
        });
    }
    return grids;
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-vkfre8", ".windprofile.svelte-vkfre8.svelte-vkfre8{font-family:'Open Sans', sans-serif;color:#e0e0e0;font-size:12px;background:#1a1f2e;padding-bottom:8px}.coord-label.svelte-vkfre8.svelte-vkfre8{font-size:11px;opacity:0.75;margin-left:8px;font-weight:normal}.wp-controls.svelte-vkfre8.svelte-vkfre8{display:flex;align-items:center;justify-content:space-between;padding:6px 10px 4px;flex-wrap:wrap;gap:6px}.wp-checkbox.svelte-vkfre8.svelte-vkfre8{display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px}.wp-checkbox.svelte-vkfre8 input.svelte-vkfre8{cursor:pointer}.wp-model-switcher.svelte-vkfre8.svelte-vkfre8{display:flex;gap:4px}.wp-model-btn.svelte-vkfre8.svelte-vkfre8{background:#2a3048;border:1px solid #444;color:#aaa;border-radius:4px;padding:2px 8px;font-size:11px;cursor:pointer}.wp-model-btn.active.svelte-vkfre8.svelte-vkfre8{background:#3d5a9a;color:#fff;border-color:#5d7abf}.wp-model-btn.svelte-vkfre8.svelte-vkfre8:hover:not(.active){background:#35405c}.wp-day-tabs.svelte-vkfre8.svelte-vkfre8{display:flex;gap:4px;padding:0 10px 6px;overflow-x:auto}.wp-day-tab.svelte-vkfre8.svelte-vkfre8{background:#2a3048;border:1px solid #444;color:#ccc;border-radius:4px;padding:3px 10px;font-size:11px;cursor:pointer}.wp-day-tab.active.svelte-vkfre8.svelte-vkfre8{background:#3d5a9a;color:#fff;border-color:#5d7abf}.wp-day-tab.lowres.svelte-vkfre8.svelte-vkfre8{opacity:0.55}.wp-day-tab.svelte-vkfre8.svelte-vkfre8:hover:not(.active){background:#35405c}.wp-state.svelte-vkfre8.svelte-vkfre8{display:flex;flex-direction:column;align-items:center;padding:24px;gap:10px;color:#aaa}.wp-error.svelte-vkfre8.svelte-vkfre8{color:#ef5350}.wp-spinner.svelte-vkfre8.svelte-vkfre8{width:24px;height:24px;border:3px solid #444;border-top-color:#5d7abf;border-radius:50%;animation:svelte-vkfre8-spin 0.8s linear infinite}@keyframes svelte-vkfre8-spin{to{transform:rotate(360deg)}}.wp-retry-btn.svelte-vkfre8.svelte-vkfre8{background:#3d5a9a;border:none;color:#fff;border-radius:4px;padding:4px 14px;cursor:pointer;font-size:12px}.wp-grid-wrapper.svelte-vkfre8.svelte-vkfre8{display:flex;flex-direction:column;max-height:70vh;overflow-y:auto}.wp-grid-toprow.svelte-vkfre8.svelte-vkfre8{display:flex;flex-direction:row;flex-shrink:0;position:sticky;top:0;z-index:10;background:#1a1f2e}.wp-grid-corner.svelte-vkfre8.svelte-vkfre8{flex-shrink:0;background:#1a1f2e}.wp-header-scroll.svelte-vkfre8.svelte-vkfre8{overflow:hidden;flex:1;min-width:0}.wp-grid-bodyrow.svelte-vkfre8.svelte-vkfre8{display:flex;flex-direction:row}.wp-grid-labels.svelte-vkfre8.svelte-vkfre8{flex-shrink:0;overflow:hidden;background:#1a1f2e}.wp-grid-body.svelte-vkfre8.svelte-vkfre8{overflow-x:auto;flex:1;min-width:0}.wp-col-hdr{font-size:11px;fill:#aaa;text-anchor:middle;dominant-baseline:middle}.wp-cloud-label{font-size:9px;fill:#888;font-weight:bold}.wp-row-alt{font-size:11px;font-weight:bold;fill:#ddd;dominant-baseline:middle}.wp-row-hpa{font-size:10px;fill:#888;dominant-baseline:middle}.wp-row-line{stroke:#333;stroke-width:1}.wp-speed{font-size:10px;text-anchor:middle;dominant-baseline:auto}.wp-climb-val{font-size:9px;fill:rgba(255, 220, 120, 0.9);dominant-baseline:hanging}.wp-precip-val{font-size:8px;fill:#90caf9;dominant-baseline:hanging}.wp-legend.svelte-vkfre8.svelte-vkfre8{padding:6px 10px 2px;font-size:10px;color:#aaa;display:flex;flex-direction:column;gap:4px}.wp-legend-row.svelte-vkfre8.svelte-vkfre8{display:flex;align-items:center;flex-wrap:wrap;gap:4px}.wp-legend-line.svelte-vkfre8.svelte-vkfre8{display:inline-block;width:18px;height:2px;border-radius:1px;vertical-align:middle}.wp-legend-square.svelte-vkfre8.svelte-vkfre8{display:inline-block;width:10px;height:10px;border-radius:2px;vertical-align:middle}.wp-legend-kmh.svelte-vkfre8.svelte-vkfre8{font-size:9px}.wp-footer.svelte-vkfre8.svelte-vkfre8{padding:4px 10px 2px;font-size:9px;color:#666;border-top:1px solid #2a3048;margin-top:4px}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[45] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[48] = list[i];
	child_ctx[50] = i;
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[51] = list[i];
	child_ctx[53] = i;
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[54] = list[i];
	child_ctx[53] = i;
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[56] = list[i];
	const constants_0 = bColX(/*ci*/ child_ctx[53]) + Math.round(COL_W * 0.16);
	child_ctx[57] = constants_0;
	const constants_1 = Math.round(COL_W * 0.68);
	child_ctx[58] = constants_1;
	const constants_2 = bRowY(/*block*/ child_ctx[56].riStart) + 2;
	child_ctx[59] = constants_2;
	const constants_3 = bRowY(/*block*/ child_ctx[56].riEnd + 1) - bRowY(/*block*/ child_ctx[56].riStart) - 4;
	child_ctx[60] = constants_3;

	const constants_4 = /*block*/ child_ctx[56].type === 'h'
	? '#90caf9'
	: /*block*/ child_ctx[56].type === 'm'
		? '#7a9ab8'
		: '#587090';

	child_ctx[61] = constants_4;
	const constants_5 = Math.min(0.95, 0.35 + /*block*/ child_ctx[56].maxPct / 100 * 0.55);
	child_ctx[62] = constants_5;
	return child_ctx;
}

function get_each_context_5(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[54] = list[i];
	child_ctx[53] = i;
	return child_ctx;
}

function get_each_context_6(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[48] = list[i];
	child_ctx[50] = i;
	return child_ctx;
}

function get_each_context_7(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[54] = list[i];
	child_ctx[53] = i;
	const constants_0 = /*currentGrid*/ child_ctx[3].precipMm[/*ci*/ child_ctx[53]];
	child_ctx[67] = constants_0;
	const constants_1 = /*currentGrid*/ child_ctx[3].precipPtype[/*ci*/ child_ctx[53]];
	child_ctx[68] = constants_1;
	const constants_2 = Math.min(Math.round(/*mm*/ child_ctx[67] * 4), PRECIP_ROW_H - 4);
	child_ctx[69] = constants_2;

	const constants_3 = /*ptype*/ child_ctx[68] === 2 || /*ptype*/ child_ctx[68] === 3
	? '#b3e5fc'
	: '#42a5f5';

	child_ctx[70] = constants_3;
	return child_ctx;
}

function get_each_context_8(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[72] = list[i];
	return child_ctx;
}

function get_each_context_9(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[54] = list[i];
	child_ctx[53] = i;
	return child_ctx;
}

function get_each_context_10(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[76] = list[i];
	child_ctx[53] = i;
	return child_ctx;
}

function get_each_context_11(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[54] = list[i];
	child_ctx[53] = i;
	return child_ctx;
}

function get_each_context_12(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[54] = list[i];
	child_ctx[53] = i;
	return child_ctx;
}

function get_each_context_13(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[72] = list[i];
	return child_ctx;
}

function get_each_context_14(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[82] = list[i];
	return child_ctx;
}

function get_each_context_15(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[85] = list[i];
	return child_ctx;
}

// (10:8) {#if locationLabel}
function create_if_block_14(ctx) {
	let span;
	let t;

	return {
		c() {
			span = element("span");
			t = text(/*locationLabel*/ ctx[14]);
			attr(span, "class", "coord-label svelte-vkfre8");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*locationLabel*/ 16384) set_data(t, /*locationLabel*/ ctx[14]);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (22:12) {#each MODEL_PRIORITY as m}
function create_each_block_15(ctx) {
	let button;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[32](/*m*/ ctx[85]);
	}

	return {
		c() {
			button = element("button");

			button.textContent = `${/*m*/ ctx[85] === 'mblue'
			? 'MLM'
			: /*m*/ ctx[85] === 'gfs' ? 'GFS' : 'ICON'}`;

			attr(button, "class", "wp-model-btn svelte-vkfre8");

			attr(button, "title", /*m*/ ctx[85] === 'mblue'
			? 'MLM (best orography)'
			: /*m*/ ctx[85] === 'gfs' ? 'GFS' : 'ICON-EU');

			toggle_class(button, "active", /*activeModel*/ ctx[7] === /*m*/ ctx[85]);
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*activeModel*/ 128) {
				toggle_class(button, "active", /*activeModel*/ ctx[7] === /*m*/ ctx[85]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(button);
			}

			mounted = false;
			dispose();
		}
	};
}

// (38:4) {#if dayGrids.length > 1}
function create_if_block_13(ctx) {
	let div;
	let each_value_14 = ensure_array_like(/*dayGrids*/ ctx[1]);
	let each_blocks = [];

	for (let i = 0; i < each_value_14.length; i += 1) {
		each_blocks[i] = create_each_block_14(get_each_context_14(ctx, each_value_14, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "wp-day-tabs svelte-vkfre8");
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
			if (dirty[0] & /*dayGrids, selectedDay*/ 6) {
				each_value_14 = ensure_array_like(/*dayGrids*/ ctx[1]);
				let i;

				for (i = 0; i < each_value_14.length; i += 1) {
					const child_ctx = get_each_context_14(ctx, each_value_14, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_14(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_14.length;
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

// (40:12) {#each dayGrids as dg}
function create_each_block_14(ctx) {
	let button;
	let t_value = /*dg*/ ctx[82].dateLabel + "";
	let t;
	let button_title_value;
	let mounted;
	let dispose;

	function click_handler_4() {
		return /*click_handler_4*/ ctx[35](/*dg*/ ctx[82]);
	}

	return {
		c() {
			button = element("button");
			t = text(t_value);
			attr(button, "class", "wp-day-tab svelte-vkfre8");

			attr(button, "title", button_title_value = /*dg*/ ctx[82].has1hResolution
			? ''
			: '3h resolution only');

			toggle_class(button, "active", /*selectedDay*/ ctx[2] === /*dg*/ ctx[82].day);
			toggle_class(button, "lowres", !/*dg*/ ctx[82].has1hResolution);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_4);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*dayGrids*/ 2 && t_value !== (t_value = /*dg*/ ctx[82].dateLabel + "")) set_data(t, t_value);

			if (dirty[0] & /*dayGrids*/ 2 && button_title_value !== (button_title_value = /*dg*/ ctx[82].has1hResolution
			? ''
			: '3h resolution only')) {
				attr(button, "title", button_title_value);
			}

			if (dirty[0] & /*selectedDay, dayGrids*/ 6) {
				toggle_class(button, "active", /*selectedDay*/ ctx[2] === /*dg*/ ctx[82].day);
			}

			if (dirty[0] & /*dayGrids*/ 2) {
				toggle_class(button, "lowres", !/*dg*/ ctx[82].has1hResolution);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(button);
			}

			mounted = false;
			dispose();
		}
	};
}

// (242:4) {:else}
function create_else_block(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Click on the map to load a wind profile.";
			attr(div, "class", "wp-state svelte-vkfre8");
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

// (63:26) 
function create_if_block_2(ctx) {
	let div6;
	let div2;
	let div0;
	let svg0;
	let text_1;
	let t0;
	let t1;
	let div1;
	let svg1;
	let each1_anchor;
	let line0;
	let each3_anchor;
	let each4_anchor;
	let line1;
	let line1_y__value;
	let line1_y__value_1;
	let t2;
	let div5;
	let div3;
	let svg2;
	let line2;
	let line2_y__value;
	let line2_y__value_1;
	let t3;
	let div4;
	let svg3;
	let defs;
	let pattern0;
	let rect0;
	let line3;
	let pattern1;
	let rect1;
	let line4;
	let pattern2;
	let rect2;
	let line5;
	let each7_anchor;
	let each8_anchor;
	let line6;
	let line6_y__value;
	let line6_y__value_1;
	let t4;
	let div10;
	let div7;
	let t10;
	let div8;
	let span6;
	let t11;
	let span7;
	let t13;
	let span8;
	let t14;
	let span9;
	let t16;
	let span10;
	let t17;
	let span11;
	let t18;
	let t19_value = (/*profileData*/ ctx[0]?.header.elevation ?? '?') + "";
	let t19;
	let t20;
	let t21;
	let div9;
	let span12;
	let t22;
	let span13;
	let t24;
	let span14;
	let t26;
	let t27;
	let span15;
	let t29;
	let div11;
	let t30;
	let t31_value = (/*profileData*/ ctx[0]?.header.model ?? '?') + "";
	let t31;
	let t32;
	let t33_value = formatUpdate(/*profileData*/ ctx[0]?.header.update) + "";
	let t33;
	let t34;
	let t35;
	let t36;
	let mounted;
	let dispose;
	let each_value_13 = ensure_array_like([{ label: 'H', li: 0 }, { label: 'M', li: 1 }, { label: 'T', li: 2 }]);
	let each_blocks_10 = [];

	for (let i = 0; i < 3; i += 1) {
		each_blocks_10[i] = create_each_block_13(get_each_context_13(ctx, each_value_13, i));
	}

	let each_value_12 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
	let each_blocks_9 = [];

	for (let i = 0; i < each_value_12.length; i += 1) {
		each_blocks_9[i] = create_each_block_12(get_each_context_12(ctx, each_value_12, i));
	}

	let each_value_11 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
	let each_blocks_8 = [];

	for (let i = 0; i < each_value_11.length; i += 1) {
		each_blocks_8[i] = create_each_block_11(get_each_context_11(ctx, each_value_11, i));
	}

	let each_value_10 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
	let each_blocks_7 = [];

	for (let i = 0; i < each_value_10.length; i += 1) {
		each_blocks_7[i] = create_each_block_10(get_each_context_10(ctx, each_value_10, i));
	}

	let each_value_8 = ensure_array_like([
		{
			values: /*currentGrid*/ ctx[3].cloudLayers.high,
			color: '135,206,250',
			li: 0
		},
		{
			values: /*currentGrid*/ ctx[3].cloudLayers.mid,
			color: '110,155,195',
			li: 1
		},
		{
			values: /*currentGrid*/ ctx[3].cloudLayers.low,
			color: '70,105,155',
			li: 2
		}
	]);

	let each_blocks_6 = [];

	for (let i = 0; i < 3; i += 1) {
		each_blocks_6[i] = create_each_block_8(get_each_context_8(ctx, each_value_8, i));
	}

	let each_value_7 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
	let each_blocks_5 = [];

	for (let i = 0; i < each_value_7.length; i += 1) {
		each_blocks_5[i] = create_each_block_7(get_each_context_7(ctx, each_value_7, i));
	}

	let each_value_6 = ensure_array_like(/*currentGrid*/ ctx[3].rows);
	let each_blocks_4 = [];

	for (let i = 0; i < each_value_6.length; i += 1) {
		each_blocks_4[i] = create_each_block_6(get_each_context_6(ctx, each_value_6, i));
	}

	let each_value_5 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
	let each_blocks_3 = [];

	for (let i = 0; i < each_value_5.length; i += 1) {
		each_blocks_3[i] = create_each_block_5(get_each_context_5(ctx, each_value_5, i));
	}

	let each_value_3 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks_2[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let each_value_1 = ensure_array_like(/*currentGrid*/ ctx[3].rows);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let if_block = /*overlayPolylines*/ ctx[12] && create_if_block_3(ctx);
	let each_value = ensure_array_like(WIND_COLORS);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div6 = element("div");
			div2 = element("div");
			div0 = element("div");
			svg0 = svg_element("svg");

			for (let i = 0; i < 3; i += 1) {
				each_blocks_10[i].c();
			}

			text_1 = svg_element("text");
			t0 = text("mm");
			t1 = space();
			div1 = element("div");
			svg1 = svg_element("svg");

			for (let i = 0; i < each_blocks_9.length; i += 1) {
				each_blocks_9[i].c();
			}

			each1_anchor = empty();

			for (let i = 0; i < each_blocks_8.length; i += 1) {
				each_blocks_8[i].c();
			}

			line0 = svg_element("line");

			for (let i = 0; i < each_blocks_7.length; i += 1) {
				each_blocks_7[i].c();
			}

			each3_anchor = empty();

			for (let i = 0; i < 3; i += 1) {
				each_blocks_6[i].c();
			}

			each4_anchor = empty();

			for (let i = 0; i < each_blocks_5.length; i += 1) {
				each_blocks_5[i].c();
			}

			line1 = svg_element("line");
			t2 = space();
			div5 = element("div");
			div3 = element("div");
			svg2 = svg_element("svg");

			for (let i = 0; i < each_blocks_4.length; i += 1) {
				each_blocks_4[i].c();
			}

			line2 = svg_element("line");
			t3 = space();
			div4 = element("div");
			svg3 = svg_element("svg");
			defs = svg_element("defs");
			pattern0 = svg_element("pattern");
			rect0 = svg_element("rect");
			line3 = svg_element("line");
			pattern1 = svg_element("pattern");
			rect1 = svg_element("rect");
			line4 = svg_element("line");
			pattern2 = svg_element("pattern");
			rect2 = svg_element("rect");
			line5 = svg_element("line");

			for (let i = 0; i < each_blocks_3.length; i += 1) {
				each_blocks_3[i].c();
			}

			each7_anchor = empty();

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			each8_anchor = empty();

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			line6 = svg_element("line");
			if (if_block) if_block.c();
			t4 = space();
			div10 = element("div");
			div7 = element("div");
			div7.innerHTML = `<span class="wp-legend-square svelte-vkfre8" style="background:rgb(135,206,250);opacity:0.7"></span><span>High clouds (&gt;400 hPa)</span> <span class="wp-legend-square svelte-vkfre8" style="background:rgb(110,155,195);opacity:0.7;margin-left:8px"></span><span>Mid clouds (450–700 hPa)</span> <span class="wp-legend-square svelte-vkfre8" style="background:rgb(70,105,155);opacity:0.7;margin-left:8px"></span><span>Low clouds (&lt;750 hPa)</span>`;
			t10 = space();
			div8 = element("div");
			span6 = element("span");
			t11 = space();
			span7 = element("span");
			span7.textContent = "Cloud base / LCL (theoretical)";
			t13 = space();
			span8 = element("span");
			t14 = space();
			span9 = element("span");
			span9.textContent = "Thermal top (CCT)";
			t16 = space();
			span10 = element("span");
			t17 = space();
			span11 = element("span");
			t18 = text("Ground – ");
			t19 = text(t19_value);
			t20 = text(" m");
			t21 = space();
			div9 = element("div");
			span12 = element("span");
			t22 = space();
			span13 = element("span");
			span13.textContent = "Thermal strength (estimate)";
			t24 = space();
			span14 = element("span");
			span14.textContent = "Wind je Höhe:";
			t26 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t27 = space();
			span15 = element("span");
			span15.textContent = "0–10–20–30–40–50+ km/h";
			t29 = space();
			div11 = element("div");
			t30 = text("Modell: ");
			t31 = text(t31_value);
			t32 = text("\n            · Run: ");
			t33 = text(t33_value);
			t34 = text("\n            · Orography diff: ");
			t35 = text(/*oroDiff*/ ctx[13]);
			t36 = text(" m");
			attr(text_1, "x", ROW_LABEL_W - 6);
			attr(text_1, "y", /*precipRowY*/ ctx[22]() + PRECIP_ROW_H / 2);
			attr(text_1, "class", "wp-cloud-label");
			attr(text_1, "text-anchor", "end");
			attr(text_1, "dominant-baseline", "middle");
			attr(svg0, "width", ROW_LABEL_W);
			attr(svg0, "height", /*headerH*/ ctx[15]);
			attr(div0, "class", "wp-grid-corner svelte-vkfre8");
			set_style(div0, "width", ROW_LABEL_W + "px");
			set_style(div0, "min-width", ROW_LABEL_W + "px");
			set_style(div0, "height", /*headerH*/ ctx[15] + "px");
			attr(line0, "x1", "0");
			attr(line0, "y1", ICON_ROW_H);
			attr(line0, "x2", /*contentW*/ ctx[17]);
			attr(line0, "y2", ICON_ROW_H);
			attr(line0, "stroke", "#2a3048");
			attr(line0, "stroke-width", "1");
			attr(line1, "x1", "0");
			attr(line1, "y1", line1_y__value = /*headerH*/ ctx[15] - 2);
			attr(line1, "x2", /*contentW*/ ctx[17]);
			attr(line1, "y2", line1_y__value_1 = /*headerH*/ ctx[15] - 2);
			attr(line1, "stroke", "#2a3048");
			attr(line1, "stroke-width", "1");
			attr(svg1, "width", /*contentW*/ ctx[17]);
			attr(svg1, "height", /*headerH*/ ctx[15]);
			attr(div1, "class", "wp-header-scroll svelte-vkfre8");
			attr(div2, "class", "wp-grid-toprow svelte-vkfre8");
			attr(line2, "x1", "0");
			attr(line2, "y1", line2_y__value = bRowY(/*currentGrid*/ ctx[3].rows.length));
			attr(line2, "x2", ROW_LABEL_W);
			attr(line2, "y2", line2_y__value_1 = bRowY(/*currentGrid*/ ctx[3].rows.length));
			attr(line2, "class", "wp-row-line");
			attr(svg2, "width", ROW_LABEL_W);
			attr(svg2, "height", /*bodyH*/ ctx[16]);
			attr(div3, "class", "wp-grid-labels svelte-vkfre8");
			set_style(div3, "width", ROW_LABEL_W + "px");
			set_style(div3, "min-width", ROW_LABEL_W + "px");
			attr(rect0, "width", "8");
			attr(rect0, "height", "8");
			attr(rect0, "fill", "rgba(144,202,249,0.12)");
			attr(line3, "x1", "0");
			attr(line3, "y1", "0");
			attr(line3, "x2", "0");
			attr(line3, "y2", "8");
			attr(line3, "stroke", "#90caf9");
			attr(line3, "stroke-width", "1.4");
			attr(pattern0, "id", "cloud-h");
			attr(pattern0, "patternUnits", "userSpaceOnUse");
			attr(pattern0, "width", "8");
			attr(pattern0, "height", "8");
			attr(pattern0, "patternTransform", "rotate(45)");
			attr(rect1, "width", "5");
			attr(rect1, "height", "5");
			attr(rect1, "fill", "rgba(100,130,160,0.12)");
			attr(line4, "x1", "0");
			attr(line4, "y1", "0");
			attr(line4, "x2", "0");
			attr(line4, "y2", "5");
			attr(line4, "stroke", "#7a9ab8");
			attr(line4, "stroke-width", "1.4");
			attr(pattern1, "id", "cloud-m");
			attr(pattern1, "patternUnits", "userSpaceOnUse");
			attr(pattern1, "width", "5");
			attr(pattern1, "height", "5");
			attr(pattern1, "patternTransform", "rotate(45)");
			attr(rect2, "width", "3.5");
			attr(rect2, "height", "3.5");
			attr(rect2, "fill", "rgba(70,95,120,0.12)");
			attr(line5, "x1", "0");
			attr(line5, "y1", "0");
			attr(line5, "x2", "0");
			attr(line5, "y2", "3.5");
			attr(line5, "stroke", "#587090");
			attr(line5, "stroke-width", "1.2");
			attr(pattern2, "id", "cloud-t");
			attr(pattern2, "patternUnits", "userSpaceOnUse");
			attr(pattern2, "width", "3.5");
			attr(pattern2, "height", "3.5");
			attr(pattern2, "patternTransform", "rotate(45)");
			attr(line6, "x1", "0");
			attr(line6, "y1", line6_y__value = bRowY(/*currentGrid*/ ctx[3].rows.length));
			attr(line6, "x2", /*contentW*/ ctx[17]);
			attr(line6, "y2", line6_y__value_1 = bRowY(/*currentGrid*/ ctx[3].rows.length));
			attr(line6, "class", "wp-row-line");
			attr(svg3, "width", /*contentW*/ ctx[17]);
			attr(svg3, "height", /*bodyH*/ ctx[16]);
			attr(div4, "class", "wp-grid-body svelte-vkfre8");
			attr(div5, "class", "wp-grid-bodyrow svelte-vkfre8");
			attr(div6, "class", "wp-grid-wrapper svelte-vkfre8");
			attr(div7, "class", "wp-legend-row svelte-vkfre8");
			attr(span6, "class", "wp-legend-line svelte-vkfre8");
			set_style(span6, "background", "#42b4f5");
			attr(span8, "class", "wp-legend-line svelte-vkfre8");
			set_style(span8, "background", "#9c27b0");
			set_style(span8, "margin-left", "8px");
			attr(span10, "class", "wp-legend-line svelte-vkfre8");
			set_style(span10, "background", "#8d6e63");
			set_style(span10, "margin-left", "8px");
			attr(div8, "class", "wp-legend-row svelte-vkfre8");
			attr(span12, "class", "wp-legend-square svelte-vkfre8");
			set_style(span12, "background", "rgba(160,100,30,0.4)");
			set_style(span14, "margin-left", "12px");
			attr(span15, "class", "wp-legend-kmh svelte-vkfre8");
			attr(div9, "class", "wp-legend-row svelte-vkfre8");
			attr(div10, "class", "wp-legend svelte-vkfre8");
			attr(div11, "class", "wp-footer svelte-vkfre8");
		},
		m(target, anchor) {
			insert(target, div6, anchor);
			append(div6, div2);
			append(div2, div0);
			append(div0, svg0);

			for (let i = 0; i < 3; i += 1) {
				if (each_blocks_10[i]) {
					each_blocks_10[i].m(svg0, null);
				}
			}

			append(svg0, text_1);
			append(text_1, t0);
			append(div2, t1);
			append(div2, div1);
			append(div1, svg1);

			for (let i = 0; i < each_blocks_9.length; i += 1) {
				if (each_blocks_9[i]) {
					each_blocks_9[i].m(svg1, null);
				}
			}

			append(svg1, each1_anchor);

			for (let i = 0; i < each_blocks_8.length; i += 1) {
				if (each_blocks_8[i]) {
					each_blocks_8[i].m(svg1, null);
				}
			}

			append(svg1, line0);

			for (let i = 0; i < each_blocks_7.length; i += 1) {
				if (each_blocks_7[i]) {
					each_blocks_7[i].m(svg1, null);
				}
			}

			append(svg1, each3_anchor);

			for (let i = 0; i < 3; i += 1) {
				if (each_blocks_6[i]) {
					each_blocks_6[i].m(svg1, null);
				}
			}

			append(svg1, each4_anchor);

			for (let i = 0; i < each_blocks_5.length; i += 1) {
				if (each_blocks_5[i]) {
					each_blocks_5[i].m(svg1, null);
				}
			}

			append(svg1, line1);
			/*div1_binding*/ ctx[37](div1);
			append(div6, t2);
			append(div6, div5);
			append(div5, div3);
			append(div3, svg2);

			for (let i = 0; i < each_blocks_4.length; i += 1) {
				if (each_blocks_4[i]) {
					each_blocks_4[i].m(svg2, null);
				}
			}

			append(svg2, line2);
			append(div5, t3);
			append(div5, div4);
			append(div4, svg3);
			append(svg3, defs);
			append(defs, pattern0);
			append(pattern0, rect0);
			append(pattern0, line3);
			append(defs, pattern1);
			append(pattern1, rect1);
			append(pattern1, line4);
			append(defs, pattern2);
			append(pattern2, rect2);
			append(pattern2, line5);

			for (let i = 0; i < each_blocks_3.length; i += 1) {
				if (each_blocks_3[i]) {
					each_blocks_3[i].m(svg3, null);
				}
			}

			append(svg3, each7_anchor);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(svg3, null);
				}
			}

			append(svg3, each8_anchor);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(svg3, null);
				}
			}

			append(svg3, line6);
			if (if_block) if_block.m(svg3, null);
			/*div4_binding*/ ctx[38](div4);
			/*div6_binding*/ ctx[39](div6);
			insert(target, t4, anchor);
			insert(target, div10, anchor);
			append(div10, div7);
			append(div10, t10);
			append(div10, div8);
			append(div8, span6);
			append(div8, t11);
			append(div8, span7);
			append(div8, t13);
			append(div8, span8);
			append(div8, t14);
			append(div8, span9);
			append(div8, t16);
			append(div8, span10);
			append(div8, t17);
			append(div8, span11);
			append(span11, t18);
			append(span11, t19);
			append(span11, t20);
			append(div10, t21);
			append(div10, div9);
			append(div9, span12);
			append(div9, t22);
			append(div9, span13);
			append(div9, t24);
			append(div9, span14);
			append(div9, t26);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div9, null);
				}
			}

			append(div9, t27);
			append(div9, span15);
			insert(target, t29, anchor);
			insert(target, div11, anchor);
			append(div11, t30);
			append(div11, t31);
			append(div11, t32);
			append(div11, t33);
			append(div11, t34);
			append(div11, t35);
			append(div11, t36);

			if (!mounted) {
				dispose = listen(div4, "scroll", /*onGridScroll*/ ctx[20]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cloudRowY*/ 2097152) {
				each_value_13 = ensure_array_like([{ label: 'H', li: 0 }, { label: 'M', li: 1 }, { label: 'T', li: 2 }]);
				let i;

				for (i = 0; i < 3; i += 1) {
					const child_ctx = get_each_context_13(ctx, each_value_13, i);

					if (each_blocks_10[i]) {
						each_blocks_10[i].p(child_ctx, dirty);
					} else {
						each_blocks_10[i] = create_each_block_13(child_ctx);
						each_blocks_10[i].c();
						each_blocks_10[i].m(svg0, text_1);
					}
				}

				for (; i < 3; i += 1) {
					each_blocks_10[i].d(1);
				}
			}

			if (dirty[0] & /*headerH*/ 32768) {
				attr(svg0, "height", /*headerH*/ ctx[15]);
			}

			if (dirty[0] & /*headerH*/ 32768) {
				set_style(div0, "height", /*headerH*/ ctx[15] + "px");
			}

			if (dirty[0] & /*headerH, isActiveColumn, currentGrid*/ 8421384) {
				each_value_12 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
				let i;

				for (i = 0; i < each_value_12.length; i += 1) {
					const child_ctx = get_each_context_12(ctx, each_value_12, i);

					if (each_blocks_9[i]) {
						each_blocks_9[i].p(child_ctx, dirty);
					} else {
						each_blocks_9[i] = create_each_block_12(child_ctx);
						each_blocks_9[i].c();
						each_blocks_9[i].m(svg1, each1_anchor);
					}
				}

				for (; i < each_blocks_9.length; i += 1) {
					each_blocks_9[i].d(1);
				}

				each_blocks_9.length = each_value_12.length;
			}

			if (dirty[0] & /*currentGrid*/ 8) {
				each_value_11 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
				let i;

				for (i = 0; i < each_value_11.length; i += 1) {
					const child_ctx = get_each_context_11(ctx, each_value_11, i);

					if (each_blocks_8[i]) {
						each_blocks_8[i].p(child_ctx, dirty);
					} else {
						each_blocks_8[i] = create_each_block_11(child_ctx);
						each_blocks_8[i].c();
						each_blocks_8[i].m(svg1, line0);
					}
				}

				for (; i < each_blocks_8.length; i += 1) {
					each_blocks_8[i].d(1);
				}

				each_blocks_8.length = each_value_11.length;
			}

			if (dirty[0] & /*contentW*/ 131072) {
				attr(line0, "x2", /*contentW*/ ctx[17]);
			}

			if (dirty[0] & /*ROW_HEADER_H, setTimestamp, currentGrid*/ 17301512) {
				each_value_10 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
				let i;

				for (i = 0; i < each_value_10.length; i += 1) {
					const child_ctx = get_each_context_10(ctx, each_value_10, i);

					if (each_blocks_7[i]) {
						each_blocks_7[i].p(child_ctx, dirty);
					} else {
						each_blocks_7[i] = create_each_block_10(child_ctx);
						each_blocks_7[i].c();
						each_blocks_7[i].m(svg1, each3_anchor);
					}
				}

				for (; i < each_blocks_7.length; i += 1) {
					each_blocks_7[i].d(1);
				}

				each_blocks_7.length = each_value_10.length;
			}

			if (dirty[0] & /*currentGrid, cloudRowY*/ 2097160) {
				each_value_8 = ensure_array_like([
					{
						values: /*currentGrid*/ ctx[3].cloudLayers.high,
						color: '135,206,250',
						li: 0
					},
					{
						values: /*currentGrid*/ ctx[3].cloudLayers.mid,
						color: '110,155,195',
						li: 1
					},
					{
						values: /*currentGrid*/ ctx[3].cloudLayers.low,
						color: '70,105,155',
						li: 2
					}
				]);

				let i;

				for (i = 0; i < 3; i += 1) {
					const child_ctx = get_each_context_8(ctx, each_value_8, i);

					if (each_blocks_6[i]) {
						each_blocks_6[i].p(child_ctx, dirty);
					} else {
						each_blocks_6[i] = create_each_block_8(child_ctx);
						each_blocks_6[i].c();
						each_blocks_6[i].m(svg1, each4_anchor);
					}
				}

				for (; i < 3; i += 1) {
					each_blocks_6[i].d(1);
				}
			}

			if (dirty[0] & /*precipRowY, currentGrid*/ 4194312) {
				each_value_7 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
				let i;

				for (i = 0; i < each_value_7.length; i += 1) {
					const child_ctx = get_each_context_7(ctx, each_value_7, i);

					if (each_blocks_5[i]) {
						each_blocks_5[i].p(child_ctx, dirty);
					} else {
						each_blocks_5[i] = create_each_block_7(child_ctx);
						each_blocks_5[i].c();
						each_blocks_5[i].m(svg1, line1);
					}
				}

				for (; i < each_blocks_5.length; i += 1) {
					each_blocks_5[i].d(1);
				}

				each_blocks_5.length = each_value_7.length;
			}

			if (dirty[0] & /*headerH*/ 32768 && line1_y__value !== (line1_y__value = /*headerH*/ ctx[15] - 2)) {
				attr(line1, "y1", line1_y__value);
			}

			if (dirty[0] & /*contentW*/ 131072) {
				attr(line1, "x2", /*contentW*/ ctx[17]);
			}

			if (dirty[0] & /*headerH*/ 32768 && line1_y__value_1 !== (line1_y__value_1 = /*headerH*/ ctx[15] - 2)) {
				attr(line1, "y2", line1_y__value_1);
			}

			if (dirty[0] & /*contentW*/ 131072) {
				attr(svg1, "width", /*contentW*/ ctx[17]);
			}

			if (dirty[0] & /*headerH*/ 32768) {
				attr(svg1, "height", /*headerH*/ ctx[15]);
			}

			if (dirty[0] & /*currentGrid*/ 8) {
				each_value_6 = ensure_array_like(/*currentGrid*/ ctx[3].rows);
				let i;

				for (i = 0; i < each_value_6.length; i += 1) {
					const child_ctx = get_each_context_6(ctx, each_value_6, i);

					if (each_blocks_4[i]) {
						each_blocks_4[i].p(child_ctx, dirty);
					} else {
						each_blocks_4[i] = create_each_block_6(child_ctx);
						each_blocks_4[i].c();
						each_blocks_4[i].m(svg2, line2);
					}
				}

				for (; i < each_blocks_4.length; i += 1) {
					each_blocks_4[i].d(1);
				}

				each_blocks_4.length = each_value_6.length;
			}

			if (dirty[0] & /*currentGrid*/ 8 && line2_y__value !== (line2_y__value = bRowY(/*currentGrid*/ ctx[3].rows.length))) {
				attr(line2, "y1", line2_y__value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && line2_y__value_1 !== (line2_y__value_1 = bRowY(/*currentGrid*/ ctx[3].rows.length))) {
				attr(line2, "y2", line2_y__value_1);
			}

			if (dirty[0] & /*bodyH*/ 65536) {
				attr(svg2, "height", /*bodyH*/ ctx[16]);
			}

			if (dirty[0] & /*bodyH, isActiveColumn, currentGrid*/ 8454152) {
				each_value_5 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
				let i;

				for (i = 0; i < each_value_5.length; i += 1) {
					const child_ctx = get_each_context_5(ctx, each_value_5, i);

					if (each_blocks_3[i]) {
						each_blocks_3[i].p(child_ctx, dirty);
					} else {
						each_blocks_3[i] = create_each_block_5(child_ctx);
						each_blocks_3[i].c();
						each_blocks_3[i].m(svg3, each7_anchor);
					}
				}

				for (; i < each_blocks_3.length; i += 1) {
					each_blocks_3[i].d(1);
				}

				each_blocks_3.length = each_value_5.length;
			}

			if (dirty[0] & /*computeCloudBlocks, currentGrid*/ 262152) {
				each_value_3 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
					} else {
						each_blocks_2[i] = create_each_block_3(child_ctx);
						each_blocks_2[i].c();
						each_blocks_2[i].m(svg3, each8_anchor);
					}
				}

				for (; i < each_blocks_2.length; i += 1) {
					each_blocks_2[i].d(1);
				}

				each_blocks_2.length = each_value_3.length;
			}

			if (dirty[0] & /*currentGrid, showClimb, contentW*/ 131144) {
				each_value_1 = ensure_array_like(/*currentGrid*/ ctx[3].rows);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(svg3, line6);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_1.length;
			}

			if (dirty[0] & /*currentGrid*/ 8 && line6_y__value !== (line6_y__value = bRowY(/*currentGrid*/ ctx[3].rows.length))) {
				attr(line6, "y1", line6_y__value);
			}

			if (dirty[0] & /*contentW*/ 131072) {
				attr(line6, "x2", /*contentW*/ ctx[17]);
			}

			if (dirty[0] & /*currentGrid*/ 8 && line6_y__value_1 !== (line6_y__value_1 = bRowY(/*currentGrid*/ ctx[3].rows.length))) {
				attr(line6, "y2", line6_y__value_1);
			}

			if (/*overlayPolylines*/ ctx[12]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_3(ctx);
					if_block.c();
					if_block.m(svg3, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*contentW*/ 131072) {
				attr(svg3, "width", /*contentW*/ ctx[17]);
			}

			if (dirty[0] & /*bodyH*/ 65536) {
				attr(svg3, "height", /*bodyH*/ ctx[16]);
			}

			if (dirty[0] & /*profileData*/ 1 && t19_value !== (t19_value = (/*profileData*/ ctx[0]?.header.elevation ?? '?') + "")) set_data(t19, t19_value);
			if (dirty[0] & /*profileData*/ 1 && t31_value !== (t31_value = (/*profileData*/ ctx[0]?.header.model ?? '?') + "")) set_data(t31, t31_value);
			if (dirty[0] & /*profileData*/ 1 && t33_value !== (t33_value = formatUpdate(/*profileData*/ ctx[0]?.header.update) + "")) set_data(t33, t33_value);
			if (dirty[0] & /*oroDiff*/ 8192) set_data(t35, /*oroDiff*/ ctx[13]);
		},
		d(detaching) {
			if (detaching) {
				detach(div6);
				detach(t4);
				detach(div10);
				detach(t29);
				detach(div11);
			}

			destroy_each(each_blocks_10, detaching);
			destroy_each(each_blocks_9, detaching);
			destroy_each(each_blocks_8, detaching);
			destroy_each(each_blocks_7, detaching);
			destroy_each(each_blocks_6, detaching);
			destroy_each(each_blocks_5, detaching);
			/*div1_binding*/ ctx[37](null);
			destroy_each(each_blocks_4, detaching);
			destroy_each(each_blocks_3, detaching);
			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			if (if_block) if_block.d();
			/*div4_binding*/ ctx[38](null);
			/*div6_binding*/ ctx[39](null);
			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (58:20) 
function create_if_block_1(ctx) {
	let div;
	let p;
	let t0;
	let t1;
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			p = element("p");
			t0 = text(/*error*/ ctx[5]);
			t1 = space();
			button = element("button");
			button.textContent = "Retry";
			attr(button, "class", "wp-retry-btn svelte-vkfre8");
			attr(div, "class", "wp-state wp-error svelte-vkfre8");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, p);
			append(p, t0);
			append(div, t1);
			append(div, button);

			if (!mounted) {
				dispose = listen(button, "click", /*retry*/ ctx[27]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 32) set_data(t0, /*error*/ ctx[5]);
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

// (53:4) {#if loading}
function create_if_block(ctx) {
	let div1;
	let div0;
	let t0;
	let span;
	let t1;

	let t2_value = (/*locationLabel*/ ctx[14]
	? ` für ${/*locationLabel*/ ctx[14]}`
	: '') + "";

	let t2;
	let t3;

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			t0 = space();
			span = element("span");
			t1 = text("Lade Profil");
			t2 = text(t2_value);
			t3 = text("…");
			attr(div0, "class", "wp-spinner svelte-vkfre8");
			attr(div1, "class", "wp-state svelte-vkfre8");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div1, t0);
			append(div1, span);
			append(span, t1);
			append(span, t2);
			append(span, t3);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*locationLabel*/ 16384 && t2_value !== (t2_value = (/*locationLabel*/ ctx[14]
			? ` für ${/*locationLabel*/ ctx[14]}`
			: '') + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}
		}
	};
}

// (70:24) {#each [                             { label: 'H', li: 0 },                             { label: 'M', li: 1 },                             { label: 'T', li: 2 },                         ] as layer}
function create_each_block_13(ctx) {
	let text_1;
	let t_value = /*layer*/ ctx[72].label + "";
	let t;

	return {
		c() {
			text_1 = svg_element("text");
			t = text(t_value);
			attr(text_1, "x", ROW_LABEL_W - 6);
			attr(text_1, "y", /*cloudRowY*/ ctx[21](/*layer*/ ctx[72].li) + CLOUD_ROW_H / 2);
			attr(text_1, "class", "wp-cloud-label");
			attr(text_1, "text-anchor", "end");
			attr(text_1, "dominant-baseline", "middle");
		},
		m(target, anchor) {
			insert(target, text_1, anchor);
			append(text_1, t);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(text_1);
			}
		}
	};
}

// (84:28) {#if isActiveColumn(ci)}
function create_if_block_12(ctx) {
	let rect;
	let rect_height_value;

	return {
		c() {
			rect = svg_element("rect");
			attr(rect, "x", bColX(/*ci*/ ctx[53]));
			attr(rect, "y", ICON_ROW_H);
			attr(rect, "width", COL_W);
			attr(rect, "height", rect_height_value = /*headerH*/ ctx[15] - ICON_ROW_H);
			attr(rect, "fill", "rgba(255,255,255,0.07)");
		},
		m(target, anchor) {
			insert(target, rect, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*headerH*/ 32768 && rect_height_value !== (rect_height_value = /*headerH*/ ctx[15] - ICON_ROW_H)) {
				attr(rect, "height", rect_height_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(rect);
			}
		}
	};
}

// (83:24) {#each currentGrid.hourLabels as _, ci}
function create_each_block_12(ctx) {
	let show_if = /*isActiveColumn*/ ctx[23](/*ci*/ ctx[53]);
	let if_block_anchor;
	let if_block = show_if && create_if_block_12(ctx);

	return {
		c() {
			if (if_block) if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (show_if) if_block.p(ctx, dirty);
		},
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (89:24) {#each currentGrid.hourLabels as _, ci}
function create_each_block_11(ctx) {
	let text_1;
	let t_value = weatherEmoji(/*currentGrid*/ ctx[3].weatherIcons[/*ci*/ ctx[53]]) + "";
	let t;

	return {
		c() {
			text_1 = svg_element("text");
			t = text(t_value);
			attr(text_1, "x", bColX(/*ci*/ ctx[53]) + COL_W / 2);
			attr(text_1, "y", ICON_ROW_H / 2);
			attr(text_1, "font-size", "17");
			attr(text_1, "text-anchor", "middle");
			attr(text_1, "dominant-baseline", "central");
		},
		m(target, anchor) {
			insert(target, text_1, anchor);
			append(text_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentGrid*/ 8 && t_value !== (t_value = weatherEmoji(/*currentGrid*/ ctx[3].weatherIcons[/*ci*/ ctx[53]]) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(text_1);
			}
		}
	};
}

// (94:24) {#each currentGrid.hourLabels as h, ci}
function create_each_block_10(ctx) {
	let text_1;
	let t_value = /*h*/ ctx[76] + "";
	let t;
	let mounted;
	let dispose;

	function click_handler_5() {
		return /*click_handler_5*/ ctx[36](/*ci*/ ctx[53]);
	}

	return {
		c() {
			text_1 = svg_element("text");
			t = text(t_value);
			attr(text_1, "x", bColX(/*ci*/ ctx[53]) + COL_W / 2);
			attr(text_1, "y", /*ROW_HEADER_H*/ ctx[19] - 6);
			attr(text_1, "class", "wp-col-hdr");
			set_style(text_1, "cursor", "pointer");
		},
		m(target, anchor) {
			insert(target, text_1, anchor);
			append(text_1, t);

			if (!mounted) {
				dispose = listen(text_1, "click", click_handler_5);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*currentGrid*/ 8 && t_value !== (t_value = /*h*/ ctx[76] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(text_1);
			}

			mounted = false;
			dispose();
		}
	};
}

// (104:32) {#if layer.values[ci] > 0}
function create_if_block_11(ctx) {
	let rect;
	let rect_y_value;
	let rect_fill_value;
	let rect_opacity_value;

	return {
		c() {
			rect = svg_element("rect");
			attr(rect, "x", bColX(/*ci*/ ctx[53]));
			attr(rect, "y", rect_y_value = /*cloudRowY*/ ctx[21](/*layer*/ ctx[72].li));
			attr(rect, "width", COL_W);
			attr(rect, "height", CLOUD_ROW_H);
			attr(rect, "fill", rect_fill_value = "rgb(" + /*layer*/ ctx[72].color + ")");
			attr(rect, "opacity", rect_opacity_value = Math.max(0.08, /*layer*/ ctx[72].values[/*ci*/ ctx[53]] / 100 * 0.88));
		},
		m(target, anchor) {
			insert(target, rect, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentGrid*/ 8 && rect_y_value !== (rect_y_value = /*cloudRowY*/ ctx[21](/*layer*/ ctx[72].li))) {
				attr(rect, "y", rect_y_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && rect_fill_value !== (rect_fill_value = "rgb(" + /*layer*/ ctx[72].color + ")")) {
				attr(rect, "fill", rect_fill_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && rect_opacity_value !== (rect_opacity_value = Math.max(0.08, /*layer*/ ctx[72].values[/*ci*/ ctx[53]] / 100 * 0.88))) {
				attr(rect, "opacity", rect_opacity_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(rect);
			}
		}
	};
}

// (103:28) {#each currentGrid.hourLabels as _, ci}
function create_each_block_9(ctx) {
	let if_block_anchor;
	let if_block = /*layer*/ ctx[72].values[/*ci*/ ctx[53]] > 0 && create_if_block_11(ctx);

	return {
		c() {
			if (if_block) if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (/*layer*/ ctx[72].values[/*ci*/ ctx[53]] > 0) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_11(ctx);
					if_block.c();
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (98:24) {#each [                             { values: currentGrid.cloudLayers.high, color: '135,206,250', li: 0 },                             { values: currentGrid.cloudLayers.mid,  color: '110,155,195', li: 1 },                             { values: currentGrid.cloudLayers.low,  color: '70,105,155',  li: 2 },                         ] as layer}
function create_each_block_8(ctx) {
	let each_1_anchor;
	let each_value_9 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
	let each_blocks = [];

	for (let i = 0; i < each_value_9.length; i += 1) {
		each_blocks[i] = create_each_block_9(get_each_context_9(ctx, each_value_9, i));
	}

	return {
		c() {
			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			each_1_anchor = empty();
		},
		m(target, anchor) {
			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(target, anchor);
				}
			}

			insert(target, each_1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cloudRowY, currentGrid*/ 2097160) {
				each_value_9 = ensure_array_like(/*currentGrid*/ ctx[3].hourLabels);
				let i;

				for (i = 0; i < each_value_9.length; i += 1) {
					const child_ctx = get_each_context_9(ctx, each_value_9, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_9(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(each_1_anchor.parentNode, each_1_anchor);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_9.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(each_1_anchor);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (115:28) {#if mm >= 0.05}
function create_if_block_10(ctx) {
	let rect;
	let rect_y_value;
	let rect_height_value;
	let rect_fill_value;
	let text_1;

	let t_value = (/*mm*/ ctx[67] >= 1
	? /*mm*/ ctx[67].toFixed(1)
	: /*mm*/ ctx[67].toFixed(2).slice(1)) + "";

	let t;

	return {
		c() {
			rect = svg_element("rect");
			text_1 = svg_element("text");
			t = text(t_value);
			attr(rect, "x", bColX(/*ci*/ ctx[53]) + 4);
			attr(rect, "y", rect_y_value = /*precipRowY*/ ctx[22]() + PRECIP_ROW_H - /*barH*/ ctx[69]);
			attr(rect, "width", COL_W - 8);
			attr(rect, "height", rect_height_value = /*barH*/ ctx[69]);
			attr(rect, "fill", rect_fill_value = /*barColor*/ ctx[70]);
			attr(rect, "opacity", "0.85");
			attr(rect, "rx", "1");
			attr(text_1, "x", bColX(/*ci*/ ctx[53]) + COL_W / 2);
			attr(text_1, "y", /*precipRowY*/ ctx[22]() + 2);
			attr(text_1, "class", "wp-precip-val");
			attr(text_1, "text-anchor", "middle");
			attr(text_1, "dominant-baseline", "hanging");
		},
		m(target, anchor) {
			insert(target, rect, anchor);
			insert(target, text_1, anchor);
			append(text_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentGrid*/ 8 && rect_y_value !== (rect_y_value = /*precipRowY*/ ctx[22]() + PRECIP_ROW_H - /*barH*/ ctx[69])) {
				attr(rect, "y", rect_y_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && rect_height_value !== (rect_height_value = /*barH*/ ctx[69])) {
				attr(rect, "height", rect_height_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && rect_fill_value !== (rect_fill_value = /*barColor*/ ctx[70])) {
				attr(rect, "fill", rect_fill_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && t_value !== (t_value = (/*mm*/ ctx[67] >= 1
			? /*mm*/ ctx[67].toFixed(1)
			: /*mm*/ ctx[67].toFixed(2).slice(1)) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(rect);
				detach(text_1);
			}
		}
	};
}

// (110:24) {#each currentGrid.hourLabels as _, ci}
function create_each_block_7(ctx) {
	let if_block_anchor;
	let if_block = /*mm*/ ctx[67] >= 0.05 && create_if_block_10(ctx);

	return {
		c() {
			if (if_block) if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (/*mm*/ ctx[67] >= 0.05) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_10(ctx);
					if_block.c();
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (131:28) {#if !row.isSurface}
function create_if_block_9(ctx) {
	let text_1;
	let t_value = /*row*/ ctx[48].pressureLabel + "";
	let t;

	return {
		c() {
			text_1 = svg_element("text");
			t = text(t_value);
			attr(text_1, "x", ROW_LABEL_W - 6);
			attr(text_1, "y", bRowY(/*ri*/ ctx[50]) + ROW_H / 2 + 10);
			attr(text_1, "class", "wp-row-hpa");
			attr(text_1, "text-anchor", "end");
		},
		m(target, anchor) {
			insert(target, text_1, anchor);
			append(text_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentGrid*/ 8 && t_value !== (t_value = /*row*/ ctx[48].pressureLabel + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(text_1);
			}
		}
	};
}

// (129:24) {#each currentGrid.rows as row, ri}
function create_each_block_6(ctx) {
	let text_1;

	let t_value = (/*row*/ ctx[48].isSurface
	? 'Surface'
	: /*row*/ ctx[48].altLabel) + "";

	let t;
	let line;
	let if_block = !/*row*/ ctx[48].isSurface && create_if_block_9(ctx);

	return {
		c() {
			text_1 = svg_element("text");
			t = text(t_value);
			if (if_block) if_block.c();
			line = svg_element("line");
			attr(text_1, "x", ROW_LABEL_W - 6);
			attr(text_1, "y", bRowY(/*ri*/ ctx[50]) + ROW_H / 2 - 4);
			attr(text_1, "class", "wp-row-alt");
			attr(text_1, "text-anchor", "end");
			attr(line, "x1", "0");
			attr(line, "y1", bRowY(/*ri*/ ctx[50]));
			attr(line, "x2", ROW_LABEL_W);
			attr(line, "y2", bRowY(/*ri*/ ctx[50]));
			attr(line, "class", "wp-row-line");
		},
		m(target, anchor) {
			insert(target, text_1, anchor);
			append(text_1, t);
			if (if_block) if_block.m(target, anchor);
			insert(target, line, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentGrid*/ 8 && t_value !== (t_value = (/*row*/ ctx[48].isSurface
			? 'Surface'
			: /*row*/ ctx[48].altLabel) + "")) set_data(t, t_value);

			if (!/*row*/ ctx[48].isSurface) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_9(ctx);
					if_block.c();
					if_block.m(line.parentNode, line);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(text_1);
				detach(line);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (157:28) {#if isActiveColumn(ci)}
function create_if_block_8(ctx) {
	let rect;

	return {
		c() {
			rect = svg_element("rect");
			attr(rect, "x", bColX(/*ci*/ ctx[53]));
			attr(rect, "y", "0");
			attr(rect, "width", COL_W);
			attr(rect, "height", /*bodyH*/ ctx[16]);
			attr(rect, "fill", "rgba(255,255,255,0.07)");
		},
		m(target, anchor) {
			insert(target, rect, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*bodyH*/ 65536) {
				attr(rect, "height", /*bodyH*/ ctx[16]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(rect);
			}
		}
	};
}

// (156:24) {#each currentGrid.hourLabels as _, ci}
function create_each_block_5(ctx) {
	let show_if = /*isActiveColumn*/ ctx[23](/*ci*/ ctx[53]);
	let if_block_anchor;
	let if_block = show_if && create_if_block_8(ctx);

	return {
		c() {
			if (if_block) if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (show_if) if_block.p(ctx, dirty);
		},
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (163:28) {#each computeCloudBlocks(ci) as block}
function create_each_block_4(ctx) {
	let rect;
	let line0;
	let line1;

	return {
		c() {
			rect = svg_element("rect");
			line0 = svg_element("line");
			line1 = svg_element("line");
			attr(rect, "x", /*bx*/ ctx[57]);
			attr(rect, "y", /*by*/ ctx[59]);
			attr(rect, "width", /*bw*/ ctx[58]);
			attr(rect, "height", /*bh*/ ctx[60]);
			attr(rect, "fill", "url(#cloud-" + /*block*/ ctx[56].type + ")");
			attr(rect, "opacity", /*opacity*/ ctx[62]);
			attr(rect, "rx", "3");
			attr(rect, "ry", "3");
			attr(line0, "x1", /*bx*/ ctx[57]);
			attr(line0, "y1", /*by*/ ctx[59]);
			attr(line0, "x2", /*bx*/ ctx[57] + /*bw*/ ctx[58]);
			attr(line0, "y2", /*by*/ ctx[59]);
			attr(line0, "stroke", /*stroke*/ ctx[61]);
			attr(line0, "stroke-width", "1.5");
			attr(line0, "stroke-opacity", /*opacity*/ ctx[62]);
			attr(line1, "x1", /*bx*/ ctx[57]);
			attr(line1, "y1", /*by*/ ctx[59] + /*bh*/ ctx[60]);
			attr(line1, "x2", /*bx*/ ctx[57] + /*bw*/ ctx[58]);
			attr(line1, "y2", /*by*/ ctx[59] + /*bh*/ ctx[60]);
			attr(line1, "stroke", /*stroke*/ ctx[61]);
			attr(line1, "stroke-width", "1.5");
			attr(line1, "stroke-opacity", /*opacity*/ ctx[62]);
		},
		m(target, anchor) {
			insert(target, rect, anchor);
			insert(target, line0, anchor);
			insert(target, line1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(rect);
				detach(line0);
				detach(line1);
			}
		}
	};
}

// (162:24) {#each currentGrid.hourLabels as _, ci}
function create_each_block_3(ctx) {
	let each_1_anchor;
	let each_value_4 = ensure_array_like(/*computeCloudBlocks*/ ctx[18](/*ci*/ ctx[53]));
	let each_blocks = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	return {
		c() {
			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			each_1_anchor = empty();
		},
		m(target, anchor) {
			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(target, anchor);
				}
			}

			insert(target, each_1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*computeCloudBlocks*/ 262144) {
				each_value_4 = ensure_array_like(/*computeCloudBlocks*/ ctx[18](/*ci*/ ctx[53]));
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(each_1_anchor.parentNode, each_1_anchor);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_4.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(each_1_anchor);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (179:32) {#if showClimb && cell.hasClimb}
function create_if_block_7(ctx) {
	let rect;
	let rect_fill_value;
	let text_1;
	let t_value = /*cell*/ ctx[51].climbMs.toFixed(1) + "";
	let t;

	return {
		c() {
			rect = svg_element("rect");
			text_1 = svg_element("text");
			t = text(t_value);
			attr(rect, "x", bColX(/*ci*/ ctx[53]));
			attr(rect, "y", bRowY(/*ri*/ ctx[50]));
			attr(rect, "width", COL_W);
			attr(rect, "height", ROW_H);
			attr(rect, "fill", rect_fill_value = "rgba(160,100,30," + /*cell*/ ctx[51].climbOpacity + ")");
			attr(text_1, "x", bColX(/*ci*/ ctx[53]) + 3);
			attr(text_1, "y", bRowY(/*ri*/ ctx[50]) + 10);
			attr(text_1, "class", "wp-climb-val");
		},
		m(target, anchor) {
			insert(target, rect, anchor);
			insert(target, text_1, anchor);
			append(text_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentGrid*/ 8 && rect_fill_value !== (rect_fill_value = "rgba(160,100,30," + /*cell*/ ctx[51].climbOpacity + ")")) {
				attr(rect, "fill", rect_fill_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && t_value !== (t_value = /*cell*/ ctx[51].climbMs.toFixed(1) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(rect);
				detach(text_1);
			}
		}
	};
}

// (178:28) {#each row.cells as cell, ci}
function create_each_block_2(ctx) {
	let g1;
	let g0;
	let polygon;
	let polygon_fill_value;
	let line;
	let line_stroke_value;
	let g0_transform_value;
	let text_1;
	let t_value = /*cell*/ ctx[51].speedKmh + "";
	let t;
	let text_1_fill_value;
	let if_block = /*showClimb*/ ctx[6] && /*cell*/ ctx[51].hasClimb && create_if_block_7(ctx);

	return {
		c() {
			if (if_block) if_block.c();
			g1 = svg_element("g");
			g0 = svg_element("g");
			polygon = svg_element("polygon");
			line = svg_element("line");
			text_1 = svg_element("text");
			t = text(t_value);
			attr(polygon, "points", "0,-9 4,0 -4,0");
			attr(polygon, "fill", polygon_fill_value = /*cell*/ ctx[51].color);
			attr(line, "x1", "0");
			attr(line, "y1", "0");
			attr(line, "x2", "0");
			attr(line, "y2", "8");
			attr(line, "stroke", line_stroke_value = /*cell*/ ctx[51].color);
			attr(line, "stroke-width", "2");
			attr(g0, "transform", g0_transform_value = "rotate(" + /*cell*/ ctx[51].rotation + ")");
			attr(g1, "transform", "translate(" + (bColX(/*ci*/ ctx[53]) + COL_W / 2) + "," + (bRowY(/*ri*/ ctx[50]) + ROW_H / 2 - 6) + ")");
			attr(text_1, "x", bColX(/*ci*/ ctx[53]) + COL_W / 2);
			attr(text_1, "y", bRowY(/*ri*/ ctx[50]) + ROW_H - 5);
			attr(text_1, "class", "wp-speed");
			attr(text_1, "fill", text_1_fill_value = /*cell*/ ctx[51].color);
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, g1, anchor);
			append(g1, g0);
			append(g0, polygon);
			append(g0, line);
			insert(target, text_1, anchor);
			append(text_1, t);
		},
		p(ctx, dirty) {
			if (/*showClimb*/ ctx[6] && /*cell*/ ctx[51].hasClimb) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_7(ctx);
					if_block.c();
					if_block.m(g1.parentNode, g1);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*currentGrid*/ 8 && polygon_fill_value !== (polygon_fill_value = /*cell*/ ctx[51].color)) {
				attr(polygon, "fill", polygon_fill_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && line_stroke_value !== (line_stroke_value = /*cell*/ ctx[51].color)) {
				attr(line, "stroke", line_stroke_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && g0_transform_value !== (g0_transform_value = "rotate(" + /*cell*/ ctx[51].rotation + ")")) {
				attr(g0, "transform", g0_transform_value);
			}

			if (dirty[0] & /*currentGrid*/ 8 && t_value !== (t_value = /*cell*/ ctx[51].speedKmh + "")) set_data(t, t_value);

			if (dirty[0] & /*currentGrid*/ 8 && text_1_fill_value !== (text_1_fill_value = /*cell*/ ctx[51].color)) {
				attr(text_1, "fill", text_1_fill_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(g1);
				detach(text_1);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (176:24) {#each currentGrid.rows as row, ri}
function create_each_block_1(ctx) {
	let line;
	let each_1_anchor;
	let each_value_2 = ensure_array_like(/*row*/ ctx[48].cells);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	return {
		c() {
			line = svg_element("line");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			each_1_anchor = empty();
			attr(line, "x1", "0");
			attr(line, "y1", bRowY(/*ri*/ ctx[50]));
			attr(line, "x2", /*contentW*/ ctx[17]);
			attr(line, "y2", bRowY(/*ri*/ ctx[50]));
			attr(line, "class", "wp-row-line");
		},
		m(target, anchor) {
			insert(target, line, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(target, anchor);
				}
			}

			insert(target, each_1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*contentW*/ 131072) {
				attr(line, "x2", /*contentW*/ ctx[17]);
			}

			if (dirty[0] & /*currentGrid, showClimb*/ 72) {
				each_value_2 = ensure_array_like(/*row*/ ctx[48].cells);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(each_1_anchor.parentNode, each_1_anchor);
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
				detach(line);
				detach(each_1_anchor);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (194:24) {#if overlayPolylines}
function create_if_block_3(ctx) {
	let if_block0_anchor;
	let if_block1_anchor;
	let if_block2_anchor;
	let if_block0 = /*overlayPolylines*/ ctx[12].groundY !== null && create_if_block_6(ctx);
	let if_block1 = /*overlayPolylines*/ ctx[12].cloudBasePoints.length > 1 && create_if_block_5(ctx);
	let if_block2 = /*overlayPolylines*/ ctx[12].cctPoints.length > 1 && create_if_block_4(ctx);

	return {
		c() {
			if (if_block0) if_block0.c();
			if_block0_anchor = empty();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
		},
		m(target, anchor) {
			if (if_block0) if_block0.m(target, anchor);
			insert(target, if_block0_anchor, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, if_block2_anchor, anchor);
		},
		p(ctx, dirty) {
			if (/*overlayPolylines*/ ctx[12].groundY !== null) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_6(ctx);
					if_block0.c();
					if_block0.m(if_block0_anchor.parentNode, if_block0_anchor);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*overlayPolylines*/ ctx[12].cloudBasePoints.length > 1) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_5(ctx);
					if_block1.c();
					if_block1.m(if_block1_anchor.parentNode, if_block1_anchor);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*overlayPolylines*/ ctx[12].cctPoints.length > 1) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_4(ctx);
					if_block2.c();
					if_block2.m(if_block2_anchor.parentNode, if_block2_anchor);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(if_block0_anchor);
				detach(if_block1_anchor);
				detach(if_block2_anchor);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
			if (if_block2) if_block2.d(detaching);
		}
	};
}

// (195:28) {#if overlayPolylines.groundY !== null}
function create_if_block_6(ctx) {
	let line;
	let line_y__value;
	let line_y__value_1;

	return {
		c() {
			line = svg_element("line");
			attr(line, "x1", "0");
			attr(line, "y1", line_y__value = /*overlayPolylines*/ ctx[12].groundY);
			attr(line, "x2", /*contentW*/ ctx[17]);
			attr(line, "y2", line_y__value_1 = /*overlayPolylines*/ ctx[12].groundY);
			attr(line, "stroke", "#8d6e63");
			attr(line, "stroke-width", "2");
		},
		m(target, anchor) {
			insert(target, line, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*overlayPolylines*/ 4096 && line_y__value !== (line_y__value = /*overlayPolylines*/ ctx[12].groundY)) {
				attr(line, "y1", line_y__value);
			}

			if (dirty[0] & /*contentW*/ 131072) {
				attr(line, "x2", /*contentW*/ ctx[17]);
			}

			if (dirty[0] & /*overlayPolylines*/ 4096 && line_y__value_1 !== (line_y__value_1 = /*overlayPolylines*/ ctx[12].groundY)) {
				attr(line, "y2", line_y__value_1);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(line);
			}
		}
	};
}

// (198:28) {#if overlayPolylines.cloudBasePoints.length > 1}
function create_if_block_5(ctx) {
	let polyline;
	let polyline_points_value;

	return {
		c() {
			polyline = svg_element("polyline");
			attr(polyline, "points", polyline_points_value = /*overlayPolylines*/ ctx[12].cloudBasePoints.map(func).join(' '));
			attr(polyline, "fill", "none");
			attr(polyline, "stroke", "#42b4f5");
			attr(polyline, "stroke-width", "2");
		},
		m(target, anchor) {
			insert(target, polyline, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*overlayPolylines*/ 4096 && polyline_points_value !== (polyline_points_value = /*overlayPolylines*/ ctx[12].cloudBasePoints.map(func).join(' '))) {
				attr(polyline, "points", polyline_points_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(polyline);
			}
		}
	};
}

// (201:28) {#if overlayPolylines.cctPoints.length > 1}
function create_if_block_4(ctx) {
	let polyline;
	let polyline_points_value;

	return {
		c() {
			polyline = svg_element("polyline");
			attr(polyline, "points", polyline_points_value = /*overlayPolylines*/ ctx[12].cctPoints.map(func_1).join(' '));
			attr(polyline, "fill", "none");
			attr(polyline, "stroke", "#9c27b0");
			attr(polyline, "stroke-width", "2");
		},
		m(target, anchor) {
			insert(target, polyline, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*overlayPolylines*/ 4096 && polyline_points_value !== (polyline_points_value = /*overlayPolylines*/ ctx[12].cctPoints.map(func_1).join(' '))) {
				attr(polyline, "points", polyline_points_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(polyline);
			}
		}
	};
}

// (229:16) {#each WIND_COLORS as c}
function create_each_block(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "class", "wp-legend-square svelte-vkfre8");
			set_style(span, "background", /*c*/ ctx[45]);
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t2;
	let t3;
	let div4;
	let label;
	let input;
	let t4;
	let t5;
	let div2;
	let t6;
	let div3;
	let button0;
	let t8;
	let button1;
	let t10;
	let t11;
	let mounted;
	let dispose;
	let if_block0 = /*locationLabel*/ ctx[14] && create_if_block_14(ctx);
	let each_value_15 = ensure_array_like(MODEL_PRIORITY);
	let each_blocks = [];

	for (let i = 0; i < each_value_15.length; i += 1) {
		each_blocks[i] = create_each_block_15(get_each_context_15(ctx, each_value_15, i));
	}

	let if_block1 = /*dayGrids*/ ctx[1].length > 1 && create_if_block_13(ctx);

	function select_block_type(ctx, dirty) {
		if (/*loading*/ ctx[4]) return create_if_block;
		if (/*error*/ ctx[5]) return create_if_block_1;
		if (/*currentGrid*/ ctx[3]) return create_if_block_2;
		return create_else_block;
	}

	let current_block_type = select_block_type(ctx);
	let if_block2 = current_block_type(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = "Windprofile";
			t1 = space();
			section = element("section");
			div1 = element("div");
			t2 = text("WINDPROFILE\n        ");
			if (if_block0) if_block0.c();
			t3 = space();
			div4 = element("div");
			label = element("label");
			input = element("input");
			t4 = text("\n            Show thermal strength (estimate)");
			t5 = space();
			div2 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t6 = space();
			div3 = element("div");
			button0 = element("button");
			button0.textContent = "1h";
			t8 = space();
			button1 = element("button");
			button1.textContent = "3h";
			t10 = space();
			if (if_block1) if_block1.c();
			t11 = space();
			if_block2.c();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-vkfre8");
			attr(label, "class", "wp-checkbox svelte-vkfre8");
			attr(div2, "class", "wp-model-switcher svelte-vkfre8");
			attr(button0, "class", "wp-model-btn svelte-vkfre8");
			attr(button0, "title", "1h resolution (~4 days)");
			toggle_class(button0, "active", /*resolution*/ ctx[8] === 1);
			attr(button1, "class", "wp-model-btn svelte-vkfre8");
			attr(button1, "title", "3h resolution (7 days)");
			toggle_class(button1, "active", /*resolution*/ ctx[8] === 3);
			attr(div3, "class", "wp-model-switcher svelte-vkfre8");
			attr(div4, "class", "wp-controls svelte-vkfre8");
			attr(section, "class", "plugin__content windprofile svelte-vkfre8");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(div1, t2);
			if (if_block0) if_block0.m(div1, null);
			append(section, t3);
			append(section, div4);
			append(div4, label);
			append(label, input);
			input.checked = /*showClimb*/ ctx[6];
			append(label, t4);
			append(div4, t5);
			append(div4, div2);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div2, null);
				}
			}

			append(div4, t6);
			append(div4, div3);
			append(div3, button0);
			append(div3, t8);
			append(div3, button1);
			append(section, t10);
			if (if_block1) if_block1.m(section, null);
			append(section, t11);
			if_block2.m(section, null);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[30]),
					listen(input, "change", /*input_change_handler*/ ctx[31]),
					listen(button0, "click", /*click_handler_2*/ ctx[33]),
					listen(button1, "click", /*click_handler_3*/ ctx[34])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*locationLabel*/ ctx[14]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_14(ctx);
					if_block0.c();
					if_block0.m(div1, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*showClimb*/ 64) {
				input.checked = /*showClimb*/ ctx[6];
			}

			if (dirty[0] & /*activeModel, switchModel*/ 33554560) {
				each_value_15 = ensure_array_like(MODEL_PRIORITY);
				let i;

				for (i = 0; i < each_value_15.length; i += 1) {
					const child_ctx = get_each_context_15(ctx, each_value_15, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_15(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div2, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_15.length;
			}

			if (dirty[0] & /*resolution*/ 256) {
				toggle_class(button0, "active", /*resolution*/ ctx[8] === 1);
			}

			if (dirty[0] & /*resolution*/ 256) {
				toggle_class(button1, "active", /*resolution*/ ctx[8] === 3);
			}

			if (/*dayGrids*/ ctx[1].length > 1) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_13(ctx);
					if_block1.c();
					if_block1.m(section, t11);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block2) {
				if_block2.p(ctx, dirty);
			} else {
				if_block2.d(1);
				if_block2 = current_block_type(ctx);

				if (if_block2) {
					if_block2.c();
					if_block2.m(section, null);
				}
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
			destroy_each(each_blocks, detaching);
			if (if_block1) if_block1.d();
			if_block2.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

const ROW_H = 46;
const COL_W = 52;
const ICON_ROW_H = 26;
const ROW_LABEL_W = 72;
const CLOUD_ROW_H = 10;
const CLOUD_ROWS = 3;
const PRECIP_ROW_H = 14;

function cloudBlockType(row) {
	if (row.isSurface) return 't';
	const p = parseInt(row.levelKey);
	return p <= 400 ? 'h' : p <= 700 ? 'm' : 't';
}

function weatherEmoji(icon) {
	switch (icon) {
		case 'sun':
			return '☀️';
		case 'partly-cloudy':
			return '⛅';
		case 'cloudy':
			return '🌥️';
		case 'overcast':
			return '☁️';
		case 'rain':
			return '🌧️';
		case 'snow':
			return '🌨️';
		case 'thunder':
			return '⛈️';
		default:
			return '❓';
	}
}

function bColX(ci) {
	return ci * COL_W;
}

function bRowY(ri) {
	return ri * ROW_H;
}

function computeOverlay(grid) {
	if (!grid) return null;
	const rows = grid.rows;
	if (rows.length === 0) return null;
	const ghVals = rows.map(r => r.ghMean).filter(v => !isNaN(v));
	if (ghVals.length < 2) return null;
	const minGH = Math.min(...ghVals);
	const maxGH = Math.max(...ghVals);
	const gridTop = bRowY(0);
	const gridBottom = bRowY(rows.length);

	function ghToY(gh) {
		const frac = (gh - minGH) / (maxGH - minGH);
		return gridBottom - frac * (gridBottom - gridTop);
	}

	const groundY = ghToY(grid.overlay.groundM);
	const cloudBasePoints = [];

	grid.overlay.cloudBase.forEach((gh, ci) => {
		if (gh != null) {
			const x = bColX(ci) + COL_W / 2;
			const y = ghToY(gh);
			if (y >= gridTop && y <= gridBottom) cloudBasePoints.push([x, y]);
		}
	});

	const cctPoints = [];

	grid.overlay.cct.forEach((gh, ci) => {
		if (gh != null) {
			const x = bColX(ci) + COL_W / 2;
			const y = ghToY(gh);
			if (y >= gridTop && y <= gridBottom) cctPoints.push([x, y]);
		}
	});

	return { groundY, cloudBasePoints, cctPoints };
}

function formatUpdate(iso) {
	if (!iso) return '?';

	try {
		const d = new Date(iso);

		return d.toLocaleString('de-AT', {
			day: '2-digit',
			month: '2-digit',
			hour: '2-digit',
			minute: '2-digit'
		});
	} catch {
		return iso;
	}
}

const func = ([x, y]) => `${x},${y}`;
const func_1 = ([x, y]) => `${x},${y}`;

function instance($$self, $$props, $$invalidate) {
	let currentGrid;
	let contentW;
	let bodyH;
	let headerH;
	let locationLabel;
	let oroDiff;
	let overlayPolylines;

	function computeCloudBlocks(ci) {
		if (!currentGrid) return [];
		const rows = currentGrid.rows;
		const THRESHOLD = 10;
		const GAP_BRIDGE = 2;
		const cloudy = rows.map(r => (r.cells[ci]?.cloudPct ?? 0) >= THRESHOLD);

		for (let ri = 0; ri < cloudy.length; ri++) {
			if (!cloudy[ri]) {
				let gapEnd = ri;
				while (gapEnd < cloudy.length && !cloudy[gapEnd]) gapEnd++;
				const gapLen = gapEnd - ri;

				if (gapLen <= GAP_BRIDGE && ri > 0 && gapEnd < cloudy.length) {
					for (let k = ri; k < gapEnd; k++) cloudy[k] = true;
				}

				ri = gapEnd - 1;
			}
		}

		const out = [];
		let inBlock = false;
		let bStart = 0;

		const flush = riEnd => {
			let maxPct = 0;

			for (let ri = bStart; ri <= riEnd; ri++) {
				const p = rows[ri].cells[ci]?.cloudPct ?? 0;
				if (p > maxPct) maxPct = p;
			}

			const mid = rows[Math.floor((bStart + riEnd) / 2)];

			out.push({
				riStart: bStart,
				riEnd,
				maxPct,
				type: cloudBlockType(mid)
			});
		};

		for (let ri = 0; ri < cloudy.length; ri++) {
			if (cloudy[ri]) {
				if (!inBlock) {
					inBlock = true;
					bStart = ri;
				}
			} else if (inBlock) {
				flush(ri - 1);
				inBlock = false;
			}
		}

		if (inBlock) flush(rows.length - 1);
		return out;
	}

	let { onopen = params => {
		if ('lat' in params && 'lon' in params) {
			loadPoint({
				lat: Number(params.lat),
				lon: Number(params.lon)
			});
		}
	} } = $$props;

	const ROW_HEADER_H = 26 + ICON_ROW_H;
	const CLOUD_SECTION_H = CLOUD_ROWS * CLOUD_ROW_H + 6 + PRECIP_ROW_H;
	let latLon = null;
	let loading = false;
	let error = null;
	let profileData = null;
	let dayGrids = [];
	let selectedDay = 0;
	let showClimb = true;
	let activeModel = MODEL_PRIORITY[0];
	let resolution = 3;
	let activeTimestamp = null;
	let headerEl;
	let bodyEl;
	let wrapperEl;

	function onGridScroll() {
		if (headerEl) $$invalidate(9, headerEl.scrollLeft = bodyEl.scrollLeft, headerEl);
	}

	let lastScrolledGrid = null;

	afterUpdate(() => {
		if (wrapperEl && currentGrid && currentGrid !== lastScrolledGrid) {
			lastScrolledGrid = currentGrid;
			$$invalidate(11, wrapperEl.scrollTop = wrapperEl.scrollHeight, wrapperEl);
		}
	});

	function cloudRowY(layerIdx) {
		return ROW_HEADER_H + 2 + layerIdx * CLOUD_ROW_H;
	}

	function precipRowY() {
		return ROW_HEADER_H + CLOUD_ROWS * CLOUD_ROW_H + 6;
	}

	function isActiveColumn(ci) {
		if (!activeTimestamp || !currentGrid) return false;
		const h = new Date(activeTimestamp).getHours();
		const label = currentGrid.hourLabels[ci];
		return label === String(h).padStart(2, '0');
	}

	function setTimestamp(ci) {
		if (!currentGrid) return;
		const label = currentGrid.hourLabels[ci];
		const h = parseInt(label);
		if (!profileData) return;
		const today = new Date(activeTimestamp ?? Date.now());
		const t = new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, 0, 0);
		store.set('timestamp', t.getTime());
	}

	async function loadPoint(ll) {
		$$invalidate(29, latLon = ll);
		$$invalidate(4, loading = true);
		$$invalidate(5, error = null);
		$$invalidate(0, profileData = null);
		$$invalidate(1, dayGrids = []);
		$$invalidate(2, selectedDay = 0);

		try {
			const data = await fetchProfile(ll, activeModel, resolution);

			if (!data) {
				$$invalidate(5, error = 'No data available. All models failed.');
				return;
			}

			$$invalidate(0, profileData = data);
			$$invalidate(7, activeModel = MODEL_PRIORITY.find(m => m === data.header.model) ?? MODEL_PRIORITY[0]);
			$$invalidate(1, dayGrids = buildDayGrids(data));
		} catch(e) {
			$$invalidate(5, error = `Error loading: ${e instanceof Error ? e.message : String(e)}`);
		} finally {
			$$invalidate(4, loading = false);
		}
	}

	async function switchModel(m) {
		if (!latLon) return;
		$$invalidate(7, activeModel = m);
		$$invalidate(4, loading = true);
		$$invalidate(5, error = null);
		$$invalidate(0, profileData = null);
		$$invalidate(1, dayGrids = []);

		try {
			const data = await fetchProfileModel(latLon, m, resolution);

			if (!data) {
				$$invalidate(5, error = `Model ${m} not available.`);
				return;
			}

			$$invalidate(0, profileData = data);
			$$invalidate(1, dayGrids = buildDayGrids(data));
		} catch(e) {
			$$invalidate(5, error = `Error: ${e instanceof Error ? e.message : String(e)}`);
		} finally {
			$$invalidate(4, loading = false);
		}
	}

	async function switchResolution(r) {
		if (r === resolution || !latLon) return;
		$$invalidate(8, resolution = r);
		$$invalidate(4, loading = true);
		$$invalidate(5, error = null);
		$$invalidate(0, profileData = null);
		$$invalidate(1, dayGrids = []);

		try {
			const data = await fetchProfileModel(latLon, activeModel, resolution);

			if (!data) {
				$$invalidate(5, error = `No data available for ${resolution}h resolution.`);
				return;
			}

			$$invalidate(0, profileData = data);
			$$invalidate(1, dayGrids = buildDayGrids(data));
		} catch(e) {
			$$invalidate(5, error = `Error: ${e instanceof Error ? e.message : String(e)}`);
		} finally {
			$$invalidate(4, loading = false);
		}
	}

	function retry() {
		if (latLon) loadPoint(latLon);
	}

	let unsubTimestamp = null;

	onMount(() => {
		singleclick.on(config.name, ev => {
			if (ev.lat != null && ev.lon != null) {
				loadPoint({ lat: ev.lat, lon: ev.lon });
			}
		});

		unsubTimestamp = store.on('timestamp', ts => {
			activeTimestamp = ts;
		});

		activeTimestamp = store.get('timestamp');
	});

	onDestroy(() => {
		singleclick.off(config.name);
		if (unsubTimestamp) unsubTimestamp();
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	function input_change_handler() {
		showClimb = this.checked;
		$$invalidate(6, showClimb);
	}

	const click_handler_1 = m => switchModel(m);
	const click_handler_2 = () => switchResolution(1);
	const click_handler_3 = () => switchResolution(3);
	const click_handler_4 = dg => $$invalidate(2, selectedDay = dg.day);
	const click_handler_5 = ci => setTimestamp(ci);

	function div1_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			headerEl = $$value;
			$$invalidate(9, headerEl);
		});
	}

	function div4_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			bodyEl = $$value;
			$$invalidate(10, bodyEl);
		});
	}

	function div6_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			wrapperEl = $$value;
			$$invalidate(11, wrapperEl);
		});
	}

	$$self.$$set = $$props => {
		if ('onopen' in $$props) $$invalidate(28, onopen = $$props.onopen);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*dayGrids, selectedDay*/ 6) {
			$$invalidate(3, currentGrid = dayGrids.find(g => g.day === selectedDay) ?? null);
		}

		if ($$self.$$.dirty[0] & /*currentGrid*/ 8) {
			$$invalidate(17, contentW = currentGrid ? currentGrid.hourLabels.length * COL_W : 0);
		}

		if ($$self.$$.dirty[0] & /*currentGrid*/ 8) {
			$$invalidate(16, bodyH = currentGrid ? currentGrid.rows.length * ROW_H + 1 : 0);
		}

		if ($$self.$$.dirty[0] & /*latLon, profileData*/ 536870913) {
			$$invalidate(14, locationLabel = latLon
			? `${Math.abs(latLon.lat).toFixed(2)}°${latLon.lat >= 0 ? 'N' : 'S'} ${Math.abs(latLon.lon).toFixed(2)}°${latLon.lon >= 0 ? 'E' : 'W'}${profileData
				? ` · ${profileData.header.elevation} m`
				: ''}`
			: null);
		}

		if ($$self.$$.dirty[0] & /*profileData*/ 1) {
			$$invalidate(13, oroDiff = profileData
			? Math.round(profileData.header.elevation - profileData.header.modelElevation)
			: 0);
		}

		if ($$self.$$.dirty[0] & /*currentGrid*/ 8) {
			$$invalidate(12, overlayPolylines = computeOverlay(currentGrid));
		}
	};

	$$invalidate(15, headerH = ROW_HEADER_H + CLOUD_SECTION_H);

	return [
		profileData,
		dayGrids,
		selectedDay,
		currentGrid,
		loading,
		error,
		showClimb,
		activeModel,
		resolution,
		headerEl,
		bodyEl,
		wrapperEl,
		overlayPolylines,
		oroDiff,
		locationLabel,
		headerH,
		bodyH,
		contentW,
		computeCloudBlocks,
		ROW_HEADER_H,
		onGridScroll,
		cloudRowY,
		precipRowY,
		isActiveColumn,
		setTimestamp,
		switchModel,
		switchResolution,
		retry,
		onopen,
		latLon,
		click_handler,
		input_change_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		click_handler_5,
		div1_binding,
		div4_binding,
		div6_binding
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 28 }, add_css, [-1, -1, -1]);
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
