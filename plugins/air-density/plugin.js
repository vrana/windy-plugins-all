const __pluginConfig =  {
  "name": "windy-plugin-air-density",
  "version": "1.4.2",
  "icon": "🪂",
  "title": "Air Density",
  "description": "Displays air density calculated from temperature, pressure, and humidity.",
  "author": "Mare (lenient.fires_9q@icloud.com)",
  "repository": "https://github.com/Marvosg/windy-plugin-air-density/",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/air-density",
  "desktopWidth": 400,
  "built": 1764515180694,
  "builtReadable": "2025-11-30T15:06:20.694Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { getPointForecastData } from '@windy/fetch';
const { getPointForecastData } = W.fetch;

// transformCode: import * as reverseName from '@windy/reverseName';
const reverseName = W.reverseName;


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
    name: 'windy-plugin-air-density',
    version: '1.4.2',
    icon: '🪂',
    title: 'Air Density',
    description: 'Displays air density calculated from temperature, pressure, and humidity.',
    author: 'Mare (lenient.fires_9q@icloud.com)',
    repository: 'https://github.com/Marvosg/windy-plugin-air-density/',
    desktopUI: 'rhpane',
    mobileUI: 'fullscreen',
    routerPath: '/air-density',
    desktopWidth: 400
};

/**
 * Air Density Calculation Module
 * 
 * Calculates air density accounting for temperature, pressure, and humidity
 * using the ideal gas law with corrections for water vapor.
 */ // Constants
const Rd = 287.05; // Specific gas constant for dry air (J/(kg·K))
const Rv = 461.495; // Specific gas constant for water vapor (J/(kg·K))
/**
 * Calculate saturation vapor pressure using Magnus formula
 * @param tempCelsius - Temperature in degrees Celsius
 * @returns Saturation vapor pressure in hPa
 */ function calculateSaturationVaporPressure(tempCelsius) {
    // Magnus formula coefficients
    const a = 17.625;
    const b = 243.04;
    return 6.1094 * Math.exp(a * tempCelsius / (tempCelsius + b));
}
/**
 * Calculate actual vapor pressure from relative humidity
 * @param tempCelsius - Temperature in degrees Celsius
 * @param relativeHumidity - Relative humidity (0-100)
 * @returns Actual vapor pressure in hPa
 */ function calculateVaporPressure(tempCelsius, relativeHumidity) {
    const saturationPressure = calculateSaturationVaporPressure(tempCelsius);
    return relativeHumidity / 100 * saturationPressure;
}
/**
 * Calculate air density accounting for humidity
 * 
 * Formula: ρ = (Pd / (Rd * T)) + (Pv / (Rv * T))
 * Where:
 *   Pd = partial pressure of dry air (Pa)
 *   Pv = partial pressure of water vapor (Pa)
 *   Rd = specific gas constant for dry air
 *   Rv = specific gas constant for water vapor
 *   T = temperature in Kelvin
 * 
 * @param tempCelsius - Temperature in degrees Celsius
 * @param pressureHPa - Atmospheric pressure in hPa (hectopascals/millibars)
 * @param relativeHumidity - Relative humidity (0-100)
 * @returns Air density in kg/m³
 */ function calculateAirDensity(tempCelsius, pressureHPa, relativeHumidity) {
    // Convert temperature to Kelvin
    const tempKelvin = tempCelsius + 273.15;
    // Calculate vapor pressure in hPa
    const vaporPressureHPa = calculateVaporPressure(tempCelsius, relativeHumidity);
    // Calculate partial pressure of dry air in hPa
    const dryAirPressureHPa = pressureHPa - vaporPressureHPa;
    // Convert pressures to Pascals (1 hPa = 100 Pa)
    const dryAirPressurePa = dryAirPressureHPa * 100;
    const vaporPressurePa = vaporPressureHPa * 100;
    // Calculate air density using ideal gas law with humidity correction
    const density = dryAirPressurePa / (Rd * tempKelvin) + vaporPressurePa / (Rv * tempKelvin);
    return density;
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-122iau1", ".density-plugin.svelte-122iau1 .update-banner.svelte-122iau1.svelte-122iau1{display:flex;flex-direction:column;gap:0.5rem;padding:0.75rem;background:linear-gradient(135deg, rgba(76, 175, 80, 0.2), rgba(33, 150, 243, 0.2));border:1px solid rgba(76, 175, 80, 0.4);border-radius:0.375rem}.density-plugin.svelte-122iau1 .update-banner .update-header.svelte-122iau1.svelte-122iau1{font-size:1rem;font-weight:600;color:rgba(255, 255, 255, 0.95)}.density-plugin.svelte-122iau1 .update-banner .update-instructions.svelte-122iau1.svelte-122iau1{font-size:0.875rem;color:rgba(255, 255, 255, 0.7);margin:0;line-height:1.4}.density-plugin.svelte-122iau1 .update-banner .update-instructions code.svelte-122iau1.svelte-122iau1{background:rgba(0, 0, 0, 0.3);padding:0.125rem 0.375rem;border-radius:0.1875rem;font-family:monospace;font-size:0.625rem;color:rgba(255, 255, 255, 0.9)}.density-plugin.svelte-122iau1 .update-banner .update-url-box.svelte-122iau1.svelte-122iau1{display:flex;align-items:stretch;background:rgba(0, 0, 0, 0.3);border-radius:0.25rem;overflow:hidden}.density-plugin.svelte-122iau1 .update-banner .update-url-box .update-url-input.svelte-122iau1.svelte-122iau1{flex:1;padding:0.375rem 0.625rem;background:transparent;border:none;color:rgba(255, 255, 255, 0.9);font-size:0.875rem;font-family:monospace;outline:none;min-width:0}.density-plugin.svelte-122iau1 .update-banner .update-url-box .update-url-input.svelte-122iau1.svelte-122iau1:focus{background:rgba(255, 255, 255, 0.05)}.density-plugin.svelte-122iau1 .update-banner .update-url-box .copy-btn.svelte-122iau1.svelte-122iau1{padding:0.375rem 0.625rem;background:rgba(76, 175, 80, 0.3);border:none;border-left:1px solid rgba(255, 255, 255, 0.1);cursor:pointer;transition:background 0.2s}.density-plugin.svelte-122iau1 .update-banner .update-url-box .copy-btn.svelte-122iau1.svelte-122iau1:hover{background:rgba(76, 175, 80, 0.5)}.density-plugin.svelte-122iau1 .update-banner .update-url-box .copy-btn .copy-icon.svelte-122iau1.svelte-122iau1{font-size:0.875rem;color:white}.density-plugin.svelte-122iau1 .update-banner .plugins-panel-link.svelte-122iau1.svelte-122iau1{display:block;width:100%;text-align:center;padding:0.5rem 0.75rem;background:rgba(76, 175, 80, 0.3);border:1px solid rgba(76, 175, 80, 0.5);border-radius:0.25rem;color:#81c784;font-size:0.875rem;font-weight:500;cursor:pointer;transition:all 0.2s}.density-plugin.svelte-122iau1 .update-banner .plugins-panel-link.svelte-122iau1.svelte-122iau1:hover{background:rgba(76, 175, 80, 0.5);color:white}.density-plugin.svelte-122iau1 .mode-toggle.svelte-122iau1.svelte-122iau1{display:flex;flex-direction:column;gap:0.5rem}.density-plugin.svelte-122iau1 .mode-toggle .mode-row.svelte-122iau1.svelte-122iau1{display:flex;gap:0.5rem}.density-plugin.svelte-122iau1 .mode-toggle .mode-row .mode-btn.svelte-122iau1.svelte-122iau1{flex:1 1 0}.density-plugin.svelte-122iau1 .mode-toggle .mode-btn.svelte-122iau1.svelte-122iau1{padding:0.5rem 0.75rem;border:1px solid rgba(255, 255, 255, 0.2);background:rgba(0, 0, 0, 0.2);color:rgba(255, 255, 255, 0.7);border-radius:0.375rem;cursor:pointer;font-size:1rem;transition:all 0.2s}.density-plugin.svelte-122iau1 .mode-toggle .mode-btn.svelte-122iau1.svelte-122iau1:hover{background:rgba(255, 255, 255, 0.1)}.density-plugin.svelte-122iau1 .mode-toggle .mode-btn.active.svelte-122iau1.svelte-122iau1{background:rgba(255, 102, 0, 0.3);border-color:#ff6600;color:white}.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row.svelte-122iau1.svelte-122iau1{display:flex;gap:0.375rem;margin-bottom:0.25rem}.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .preset-actions.svelte-122iau1.svelte-122iau1{flex:1;display:flex;flex-direction:column;gap:0.25rem}.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .save-preset-btn.svelte-122iau1.svelte-122iau1,.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .delete-preset-btn.svelte-122iau1.svelte-122iau1{width:100%;padding:0.375rem 0.5rem;border:1px solid rgba(255, 255, 255, 0.15);background:rgba(0, 0, 0, 0.15);color:rgba(255, 255, 255, 0.6);border-radius:0.25rem;cursor:pointer;font-size:0.875rem;transition:all 0.2s}.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .save-preset-btn.svelte-122iau1.svelte-122iau1:disabled,.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .delete-preset-btn.svelte-122iau1.svelte-122iau1:disabled{opacity:0.3;cursor:not-allowed}.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .save-preset-btn.svelte-122iau1.svelte-122iau1:hover:not(:disabled){background:rgba(76, 175, 80, 0.2);border-color:rgba(76, 175, 80, 0.4);color:#81c784}.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .delete-preset-btn.svelte-122iau1.svelte-122iau1{padding:0.25rem 0.5rem;font-size:0.75rem}.density-plugin.svelte-122iau1 .mode-toggle .save-preset-row .delete-preset-btn.svelte-122iau1.svelte-122iau1:hover:not(:disabled){background:rgba(255, 82, 82, 0.2);border-color:rgba(255, 82, 82, 0.4);color:#ff5252}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons-container.svelte-122iau1.svelte-122iau1{position:relative}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons-container.svelte-122iau1>.loading-overlay.svelte-122iau1{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0, 0, 0, 0.4);display:flex;align-items:center;justify-content:center;border-radius:0.375rem;z-index:10;opacity:0;pointer-events:none;transition:opacity 0.3s ease}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons-container.svelte-122iau1>.loading-overlay.visible.svelte-122iau1{opacity:1;pointer-events:auto}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons-container>.loading-overlay .spinner.svelte-122iau1.svelte-122iau1{width:1.25rem;height:1.25rem;border:0.1875rem solid rgba(255, 255, 255, 0.3);border-top-color:#ff6600;border-radius:50%;animation:svelte-122iau1-spin 1s linear infinite}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons.svelte-122iau1.svelte-122iau1{display:grid;grid-template-columns:1fr 1fr;gap:0.375rem}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn.svelte-122iau1.svelte-122iau1{position:relative;padding:0.625rem 0.5rem;border:1px solid rgba(255, 255, 255, 0.2);background:rgba(0, 0, 0, 0.2);color:rgba(255, 255, 255, 0.5);border-radius:0.375rem;cursor:pointer;transition:all 0.2s;display:flex;flex-direction:column;align-items:center;gap:0.125rem;min-height:3.125rem;justify-content:center;min-width:0}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn.svelte-122iau1.svelte-122iau1:hover{background:rgba(255, 255, 255, 0.1);color:rgba(255, 255, 255, 0.8)}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn.active.svelte-122iau1.svelte-122iau1{border-color:white;box-shadow:0 0 0 1px white}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn.save-target.svelte-122iau1.svelte-122iau1{outline:3px solid #81c784;outline-offset:-1px}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn.delete-target.svelte-122iau1.svelte-122iau1{outline:3px solid #ff5252;outline-offset:-1px}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn .preset-name.svelte-122iau1.svelte-122iau1{font-size:0.875rem;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%;text-align:center}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn .preset-density.svelte-122iau1.svelte-122iau1{font-size:1rem;font-weight:700;color:white}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn .preset-index.svelte-122iau1.svelte-122iau1{position:absolute;bottom:0.25rem;right:0.375rem;font-size:0.625rem;opacity:0.4;font-weight:500}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn.svelte-122iau1.svelte-122iau1:not(.has-location){cursor:default}.density-plugin.svelte-122iau1 .mode-toggle .preset-buttons .preset-btn.svelte-122iau1.svelte-122iau1:not(.has-location):hover{background:rgba(0, 0, 0, 0.2);color:rgba(255, 255, 255, 0.5)}.density-plugin.svelte-122iau1 .settings-panel.svelte-122iau1.svelte-122iau1{background:rgba(0, 0, 0, 0.2);padding:0.625rem 0.9375rem}.density-plugin.svelte-122iau1 .settings-panel .model-info.svelte-122iau1.svelte-122iau1{margin-bottom:0.625rem;padding-bottom:0.5rem;border-bottom:1px solid rgba(255, 255, 255, 0.1)}.density-plugin.svelte-122iau1 .settings-panel .model-info .model-row.svelte-122iau1.svelte-122iau1{display:flex;gap:0.375rem;font-size:0.875rem}.density-plugin.svelte-122iau1 .settings-panel .model-info .model-row.svelte-122iau1.svelte-122iau1:not(:last-child){margin-bottom:0.25rem}.density-plugin.svelte-122iau1 .settings-panel .model-info .model-row .model-label.svelte-122iau1.svelte-122iau1{color:rgba(255, 255, 255, 0.5)}.density-plugin.svelte-122iau1 .settings-panel .model-info .model-row .model-value.svelte-122iau1.svelte-122iau1{color:rgba(255, 255, 255, 0.9);font-weight:500}.density-plugin.svelte-122iau1 .settings-panel .model-info .model-row .model-value.fallback.svelte-122iau1.svelte-122iau1{color:#ff9800}.density-plugin.svelte-122iau1 .settings-panel .model-info .model-row .model-value .fallback-note.svelte-122iau1.svelte-122iau1{font-weight:400;font-size:0.625rem;opacity:0.7}.density-plugin.svelte-122iau1 .settings-panel .model-chips.svelte-122iau1.svelte-122iau1{display:flex;flex-wrap:wrap;gap:0.375rem}.density-plugin.svelte-122iau1 .settings-panel .model-chips .model-chip.svelte-122iau1.svelte-122iau1{padding:0.25rem 0.625rem;border:1px solid rgba(255, 255, 255, 0.2);background:rgba(0, 0, 0, 0.2);color:rgba(255, 255, 255, 0.7);border-radius:0.75rem;cursor:pointer;font-size:0.875rem;text-transform:uppercase;transition:all 0.2s}.density-plugin.svelte-122iau1 .settings-panel .model-chips .model-chip.svelte-122iau1.svelte-122iau1:hover{background:rgba(255, 255, 255, 0.1);color:white}.density-plugin.svelte-122iau1 .settings-panel .model-chips .model-chip.active.svelte-122iau1.svelte-122iau1{background:rgba(255, 102, 0, 0.3);border-color:#ff6600;color:white}.density-plugin.svelte-122iau1 .error-box.svelte-122iau1.svelte-122iau1{background:rgba(255, 0, 0, 0.15);border:1px solid rgba(255, 0, 0, 0.3);padding:0.625rem 0.9375rem;border-radius:0.375rem;color:#ff6b6b;font-size:1rem}.density-plugin.svelte-122iau1 .result-panel.svelte-122iau1.svelte-122iau1{background:rgba(0, 0, 0, 0.25);padding:0.9375rem;position:relative}.density-plugin.svelte-122iau1 .result-panel .loading-overlay.svelte-122iau1.svelte-122iau1{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0, 0, 0, 0.4);display:flex;align-items:center;justify-content:center;border-radius:0.375rem;z-index:10;opacity:0;pointer-events:none;transition:opacity 0.3s ease}.density-plugin.svelte-122iau1 .result-panel .loading-overlay.visible.svelte-122iau1.svelte-122iau1{opacity:1;pointer-events:auto}.density-plugin.svelte-122iau1 .result-panel .loading-overlay .spinner.svelte-122iau1.svelte-122iau1{width:1.5rem;height:1.5rem;border:0.1875rem solid rgba(255, 255, 255, 0.3);border-top-color:#ff6600;border-radius:50%;animation:svelte-122iau1-spin 1s linear infinite}.density-plugin.svelte-122iau1 .result-panel .result-header.svelte-122iau1.svelte-122iau1{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:0.75rem;padding-bottom:0.5rem;border-bottom:1px solid rgba(255, 255, 255, 0.1)}.density-plugin.svelte-122iau1 .result-panel .result-header .location-info.svelte-122iau1.svelte-122iau1{display:flex;flex-direction:column;gap:0.125rem;min-width:0;flex:1}.density-plugin.svelte-122iau1 .result-panel .result-header .location-name.svelte-122iau1.svelte-122iau1{font-weight:600;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;padding-right:0.5rem}.density-plugin.svelte-122iau1 .result-panel .result-header .coordinates.svelte-122iau1.svelte-122iau1{font-size:0.875rem;color:rgba(255, 255, 255, 0.5)}.density-plugin.svelte-122iau1 .result-panel .result-header .time-info.svelte-122iau1.svelte-122iau1{display:flex;flex-direction:column;align-items:flex-end;gap:0.25rem}.density-plugin.svelte-122iau1 .result-panel .result-header .updated-at.svelte-122iau1.svelte-122iau1{font-size:1rem;font-weight:600;color:white;min-width:max-content}.density-plugin.svelte-122iau1 .result-panel .result-header .track-now-label.svelte-122iau1.svelte-122iau1{display:flex;align-items:center;gap:0.25rem;cursor:pointer;font-size:0.625rem;color:rgba(255, 255, 255, 0.5)}.density-plugin.svelte-122iau1 .result-panel .result-header .track-now-label input[type=\"checkbox\"].svelte-122iau1.svelte-122iau1{accent-color:#ff6600;width:0.75rem;height:0.75rem;cursor:pointer}.density-plugin.svelte-122iau1 .result-panel .result-header .track-now-label.svelte-122iau1.svelte-122iau1:hover{color:rgba(255, 255, 255, 0.8)}.density-plugin.svelte-122iau1 .result-panel .result-grid.svelte-122iau1.svelte-122iau1{display:grid;grid-template-columns:repeat(3, 1fr);gap:0.5rem;margin-bottom:0.75rem}.density-plugin.svelte-122iau1 .result-panel .result-grid .result-item.svelte-122iau1.svelte-122iau1{text-align:center;padding:0.5rem;background:rgba(0, 0, 0, 0.2);border-radius:0.375rem;min-width:0}.density-plugin.svelte-122iau1 .result-panel .result-grid .result-item .result-label.svelte-122iau1.svelte-122iau1{display:block;font-size:0.625rem;color:rgba(255, 255, 255, 0.6);margin-bottom:0.1875rem}.density-plugin.svelte-122iau1 .result-panel .result-grid .result-item .result-value.svelte-122iau1.svelte-122iau1{display:block;font-size:0.875rem;font-weight:600;color:rgba(255, 255, 255, 0.7);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.density-plugin.svelte-122iau1 .result-panel .density-result.svelte-122iau1.svelte-122iau1{text-align:center;padding:0.75rem;border-radius:0.5rem;margin-bottom:0.5rem}.density-plugin.svelte-122iau1 .result-panel .density-result .density-label.svelte-122iau1.svelte-122iau1{display:block;font-size:0.875rem;color:rgba(255, 255, 255, 0.7);margin-bottom:0.25rem}.density-plugin.svelte-122iau1 .result-panel .density-result .density-value.svelte-122iau1.svelte-122iau1{display:block;font-size:1.75rem;font-weight:700;color:white}.density-plugin.svelte-122iau1 .result-panel .density-result .density-unit.svelte-122iau1.svelte-122iau1{font-size:1rem;color:rgba(255, 255, 255, 0.7)}.density-plugin.svelte-122iau1 .result-panel .density-context.svelte-122iau1.svelte-122iau1{text-align:center}.density-plugin.svelte-122iau1 .result-panel .density-context .context-tag.svelte-122iau1.svelte-122iau1{display:inline-block;padding:0.1875rem 0.625rem;border-radius:0.625rem;font-size:0.875rem}.density-plugin.svelte-122iau1 .result-panel .density-context .context-tag.low.svelte-122iau1.svelte-122iau1{background:rgba(255, 152, 0, 0.2);color:#ffb74d}.density-plugin.svelte-122iau1 .result-panel .density-context .context-tag.high.svelte-122iau1.svelte-122iau1{background:rgba(33, 150, 243, 0.2);color:#64b5f6}.density-plugin.svelte-122iau1 .result-panel .density-context .context-tag.normal.svelte-122iau1.svelte-122iau1{background:rgba(76, 175, 80, 0.2);color:#81c784}.density-plugin.svelte-122iau1 .comparison-panel.svelte-122iau1.svelte-122iau1{background:rgba(0, 0, 0, 0.2);padding:0.75rem}.density-plugin.svelte-122iau1 .comparison-panel .comparison-title.svelte-122iau1.svelte-122iau1{font-size:0.875rem;color:rgba(255, 255, 255, 0.7);margin-bottom:0.625rem}.density-plugin.svelte-122iau1 .comparison-panel .bar-track.svelte-122iau1.svelte-122iau1{position:relative;height:0.5rem;background:linear-gradient(to right, #ff9800, #4CAF50, #2196F3);border-radius:0.25rem;margin-bottom:1.375rem}.density-plugin.svelte-122iau1 .comparison-panel .bar-track .bar-marker.svelte-122iau1.svelte-122iau1{position:absolute;top:-0.25rem;transform:translateX(-50%)}.density-plugin.svelte-122iau1 .comparison-panel .bar-track .bar-marker.svelte-122iau1.svelte-122iau1::before{content:'';display:block;width:0.875rem;height:0.875rem;border-radius:50%;border:0.125rem solid white}.density-plugin.svelte-122iau1 .comparison-panel .bar-track .bar-marker .marker-label.svelte-122iau1.svelte-122iau1{position:absolute;top:1.125rem;left:50%;transform:translateX(-50%);font-size:0.5625rem;white-space:nowrap}.density-plugin.svelte-122iau1 .comparison-panel .bar-track .bar-marker.standard.svelte-122iau1.svelte-122iau1::before{background:white}.density-plugin.svelte-122iau1 .comparison-panel .bar-track .bar-marker.current.svelte-122iau1.svelte-122iau1::before{background:var(--marker-color, #4CAF50);box-shadow:0 0 0.375rem var(--marker-color, rgba(76, 175, 80, 0.6))}.density-plugin.svelte-122iau1 .comparison-panel .bar-labels.svelte-122iau1.svelte-122iau1{display:flex;justify-content:space-between;font-size:0.625rem;color:rgba(255, 255, 255, 0.5)}.density-plugin.svelte-122iau1 .comparison-panel .comparison-diff.svelte-122iau1.svelte-122iau1{margin-top:0.5rem;text-align:center;font-size:0.875rem;color:rgba(255, 255, 255, 0.8)}.density-plugin.svelte-122iau1 .empty-state.svelte-122iau1.svelte-122iau1{text-align:center;padding:1.875rem 1.25rem;background:rgba(0, 0, 0, 0.15)}.density-plugin.svelte-122iau1 .empty-state .empty-icon.svelte-122iau1.svelte-122iau1{font-size:2.5rem;margin-bottom:0.625rem}.density-plugin.svelte-122iau1 .empty-state .empty-text.svelte-122iau1.svelte-122iau1{color:rgba(255, 255, 255, 0.7);font-size:1rem}.density-plugin.svelte-122iau1 .info-section.svelte-122iau1.svelte-122iau1{padding:0.75rem;font-size:0.875rem}.density-plugin.svelte-122iau1 .info-section details summary.svelte-122iau1.svelte-122iau1{cursor:pointer;font-weight:500}.density-plugin.svelte-122iau1 .info-section details summary.svelte-122iau1.svelte-122iau1:hover{color:#ff6600}.density-plugin.svelte-122iau1 .info-section details p.svelte-122iau1.svelte-122iau1{margin:0.5rem 0;line-height:1.4;color:rgba(255, 255, 255, 0.8)}.density-plugin.svelte-122iau1 .info-section details p.note.svelte-122iau1.svelte-122iau1{font-size:0.875rem;color:rgba(255, 255, 255, 0.6);font-style:italic}.density-plugin.svelte-122iau1 .info-section details p.credit.svelte-122iau1.svelte-122iau1{margin-top:0.75rem;padding-top:0.5rem;border-top:1px solid rgba(255, 255, 255, 0.1);font-size:0.875rem;color:rgba(255, 255, 255, 0.6)}.density-plugin.svelte-122iau1 .info-section details p.credit a.svelte-122iau1.svelte-122iau1{color:#ff6600;text-decoration:none}.density-plugin.svelte-122iau1 .info-section details p.credit a.svelte-122iau1.svelte-122iau1:hover{text-decoration:underline}.mb-15.svelte-122iau1.svelte-122iau1.svelte-122iau1{margin-bottom:0.9375rem}.rounded-box.svelte-122iau1.svelte-122iau1.svelte-122iau1{border-radius:0.375rem}.bg-secondary.svelte-122iau1.svelte-122iau1.svelte-122iau1{background:rgba(255, 255, 255, 0.05)}@keyframes svelte-122iau1-spin{to{transform:rotate(360deg)}}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[84] = list[i];
	const constants_0 = /*presetLocations*/ child_ctx[18][/*presetNum*/ child_ctx[84]];
	child_ctx[85] = constants_0;
	return child_ctx;
}

function get_if_ctx(ctx) {
	const child_ctx = ctx.slice();

	const constants_0 = /*preset*/ child_ctx[85].density
	? getDensityPosition(/*preset*/ child_ctx[85].density)
	: 0;

	child_ctx[88] = constants_0;

	const constants_1 = /*preset*/ child_ctx[85].density
	? getGradientBg(/*pos*/ child_ctx[88], 0.3)
	: null;

	child_ctx[89] = constants_1;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[84] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[92] = list[i];
	return child_ctx;
}

// (13:4) {#if updateAvailable}
function create_if_block_8(ctx) {
	let div2;
	let div0;
	let t0;
	let t1;
	let t2;
	let t3;
	let p;
	let t7;
	let div1;
	let input;
	let t8;
	let button0;
	let t9;
	let button1;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*copySuccess*/ ctx[14]) return create_if_block_9;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			t0 = text("🆕 v");
			t1 = text(/*latestVersion*/ ctx[1]);
			t2 = text(" available!");
			t3 = space();
			p = element("p");
			p.innerHTML = `Copy the link below and paste it in <code class="svelte-122iau1">Load plugin directly from URL</code>:`;
			t7 = space();
			div1 = element("div");
			input = element("input");
			t8 = space();
			button0 = element("button");
			if_block.c();
			t9 = space();
			button1 = element("button");
			button1.textContent = "Open Windy Plugins Panel";
			attr(div0, "class", "update-header svelte-122iau1");
			attr(p, "class", "update-instructions svelte-122iau1");
			attr(input, "type", "text");
			input.readOnly = true;
			input.value = /*updatePluginUrl*/ ctx[21];
			attr(input, "class", "update-url-input svelte-122iau1");
			attr(button0, "class", "copy-btn svelte-122iau1");
			attr(button0, "title", "Copy URL");
			attr(div1, "class", "update-url-box svelte-122iau1");
			attr(button1, "class", "plugins-panel-link svelte-122iau1");
			attr(div2, "class", "update-banner mb-15 svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, t0);
			append(div0, t1);
			append(div0, t2);
			append(div2, t3);
			append(div2, p);
			append(div2, t7);
			append(div2, div1);
			append(div1, input);
			append(div1, t8);
			append(div1, button0);
			if_block.m(button0, null);
			append(div2, t9);
			append(div2, button1);

			if (!mounted) {
				dispose = [
					listen(input, "click", click_handler_1),
					listen(button0, "click", /*copyUpdateUrl*/ ctx[24]),
					listen(button1, "click", openPluginsPanel)
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*latestVersion*/ 2) set_data(t1, /*latestVersion*/ ctx[1]);

			if (dirty[0] & /*updatePluginUrl*/ 2097152 && input.value !== /*updatePluginUrl*/ ctx[21]) {
				input.value = /*updatePluginUrl*/ ctx[21];
			}

			if (current_block_type !== (current_block_type = select_block_type(ctx))) {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(button0, null);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			if_block.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (30:20) {:else}
function create_else_block_1(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "📋";
			attr(span, "class", "copy-icon svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (28:20) {#if copySuccess}
function create_if_block_9(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "✓";
			attr(span, "class", "copy-icon svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (51:12) {#if result}
function create_if_block_6(ctx) {
	let div;
	let span0;
	let t1;
	let span1;
	let t2_value = /*usedModel*/ ctx[8].toUpperCase() + "";
	let t2;
	let t3;
	let if_block = /*usedModel*/ ctx[8] !== /*requestedForResult*/ ctx[9] && create_if_block_7();

	return {
		c() {
			div = element("div");
			span0 = element("span");
			span0.textContent = "Used:";
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			if (if_block) if_block.c();
			attr(span0, "class", "model-label svelte-122iau1");
			attr(span1, "class", "model-value svelte-122iau1");
			toggle_class(span1, "fallback", /*usedModel*/ ctx[8] !== /*requestedForResult*/ ctx[9]);
			attr(div, "class", "model-row svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(div, t1);
			append(div, span1);
			append(span1, t2);
			append(span1, t3);
			if (if_block) if_block.m(span1, null);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*usedModel*/ 256 && t2_value !== (t2_value = /*usedModel*/ ctx[8].toUpperCase() + "")) set_data(t2, t2_value);

			if (/*usedModel*/ ctx[8] !== /*requestedForResult*/ ctx[9]) {
				if (if_block) ; else {
					if_block = create_if_block_7();
					if_block.c();
					if_block.m(span1, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*usedModel, requestedForResult*/ 768) {
				toggle_class(span1, "fallback", /*usedModel*/ ctx[8] !== /*requestedForResult*/ ctx[9]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (if_block) if_block.d();
		}
	};
}

// (56:24) {#if usedModel !== requestedForResult}
function create_if_block_7(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "(fallback)";
			attr(span, "class", "fallback-note svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (64:12) {#each QUICK_MODELS as model}
function create_each_block_2(ctx) {
	let button;
	let mounted;
	let dispose;

	function click_handler_2() {
		return /*click_handler_2*/ ctx[36](/*model*/ ctx[92]);
	}

	return {
		c() {
			button = element("button");
			button.textContent = `${/*model*/ ctx[92].label} `;
			attr(button, "class", "model-chip svelte-122iau1");
			toggle_class(button, "active", /*currentProduct*/ ctx[7] === /*model*/ ctx[92].id);
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_2);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*currentProduct, QUICK_MODELS*/ 33554560) {
				toggle_class(button, "active", /*currentProduct*/ ctx[7] === /*model*/ ctx[92].id);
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

// (77:4) {#if error}
function create_if_block_5(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*error*/ ctx[5]);
			attr(div, "class", "error-box mb-15 svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 32) set_data(t, /*error*/ ctx[5]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (84:4) {#if result}
function create_if_block_2(ctx) {
	let div11;
	let div1;
	let t0;
	let div4;
	let div2;
	let span0;
	let t1_value = (/*locationName*/ ctx[6] || 'Location') + "";
	let t1;
	let t2;
	let span1;
	let t3_value = /*result*/ ctx[0].lat.toFixed(4) + "";
	let t3;
	let t4;
	let t5_value = /*result*/ ctx[0].lon.toFixed(4) + "";
	let t5;
	let t6;
	let t7;
	let div3;
	let span2;
	let t8;
	let t9;
	let label;
	let input;
	let t10;
	let span3;
	let t12;
	let div8;
	let div5;
	let span4;
	let t14;
	let span5;
	let t15_value = /*result*/ ctx[0].temp.toFixed(1) + "";
	let t15;
	let t16;
	let t17;
	let div6;
	let span6;
	let t19;
	let span7;
	let t20_value = /*result*/ ctx[0].pressure.toFixed(1) + "";
	let t20;
	let t21;
	let t22;
	let div7;
	let span8;
	let t24;
	let span9;
	let t25_value = /*result*/ ctx[0].humidity.toFixed(0) + "";
	let t25;
	let t26;
	let t27;
	let div9;
	let span10;
	let t29;
	let span11;
	let t30_value = /*result*/ ctx[0].density.toFixed(4) + "";
	let t30;
	let t31;
	let span12;
	let t33;
	let div10;
	let t34;
	let div19;
	let div12;
	let t36;
	let div17;
	let div15;
	let div13;
	let span13;
	let t38;
	let div14;
	let span14;
	let t39_value = (/*isCurrentTime*/ ctx[22] ? 'Now' : 'Val') + "";
	let t39;
	let t40;
	let div16;
	let t46;
	let div18;
	let t47_value = ((/*result*/ ctx[0].density - DENSITY_STANDARD) / DENSITY_STANDARD * 100).toFixed(1) + "";
	let t47;
	let t48;

	let t49_value = (/*result*/ ctx[0].density > DENSITY_STANDARD
	? 'above'
	: 'below') + "";

	let t49;
	let t50;
	let mounted;
	let dispose;

	function select_block_type_1(ctx, dirty) {
		if (/*result*/ ctx[0].density < 1.1) return create_if_block_3;
		if (/*result*/ ctx[0].density > 1.3) return create_if_block_4;
		return create_else_block;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div11 = element("div");
			div1 = element("div");
			div1.innerHTML = `<div class="spinner svelte-122iau1"></div>`;
			t0 = space();
			div4 = element("div");
			div2 = element("div");
			span0 = element("span");
			t1 = text(t1_value);
			t2 = space();
			span1 = element("span");
			t3 = text(t3_value);
			t4 = text("°, ");
			t5 = text(t5_value);
			t6 = text("°");
			t7 = space();
			div3 = element("div");
			span2 = element("span");
			t8 = text(/*lastUpdated*/ ctx[10]);
			t9 = space();
			label = element("label");
			input = element("input");
			t10 = space();
			span3 = element("span");
			span3.textContent = "Now";
			t12 = space();
			div8 = element("div");
			div5 = element("div");
			span4 = element("span");
			span4.textContent = "Temperature";
			t14 = space();
			span5 = element("span");
			t15 = text(t15_value);
			t16 = text("°C");
			t17 = space();
			div6 = element("div");
			span6 = element("span");
			span6.textContent = "Pressure";
			t19 = space();
			span7 = element("span");
			t20 = text(t20_value);
			t21 = text(" hPa");
			t22 = space();
			div7 = element("div");
			span8 = element("span");
			span8.textContent = "Humidity";
			t24 = space();
			span9 = element("span");
			t25 = text(t25_value);
			t26 = text("%");
			t27 = space();
			div9 = element("div");
			span10 = element("span");
			span10.textContent = "Air Density";
			t29 = space();
			span11 = element("span");
			t30 = text(t30_value);
			t31 = space();
			span12 = element("span");
			span12.textContent = "kg/m³";
			t33 = space();
			div10 = element("div");
			if_block.c();
			t34 = space();
			div19 = element("div");
			div12 = element("div");
			div12.textContent = "vs Standard (1.225 kg/m³)";
			t36 = space();
			div17 = element("div");
			div15 = element("div");
			div13 = element("div");
			span13 = element("span");
			span13.textContent = "Std";
			t38 = space();
			div14 = element("div");
			span14 = element("span");
			t39 = text(t39_value);
			t40 = space();
			div16 = element("div");
			div16.innerHTML = `<span>0.9</span> <span>1.225</span> <span>1.5</span>`;
			t46 = space();
			div18 = element("div");
			t47 = text(t47_value);
			t48 = text("% \n                ");
			t49 = text(t49_value);
			t50 = text(" standard");
			attr(div1, "class", "loading-overlay svelte-122iau1");
			toggle_class(div1, "visible", /*showLoadingOverlay*/ ctx[3]);
			attr(span0, "class", "location-name svelte-122iau1");
			attr(span1, "class", "coordinates svelte-122iau1");
			attr(div2, "class", "location-info svelte-122iau1");
			attr(span2, "class", "updated-at svelte-122iau1");
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-122iau1");
			attr(label, "class", "track-now-label svelte-122iau1");
			attr(div3, "class", "time-info svelte-122iau1");
			attr(div4, "class", "result-header svelte-122iau1");
			attr(span4, "class", "result-label svelte-122iau1");
			attr(span5, "class", "result-value svelte-122iau1");
			attr(div5, "class", "result-item svelte-122iau1");
			attr(span6, "class", "result-label svelte-122iau1");
			attr(span7, "class", "result-value svelte-122iau1");
			attr(div6, "class", "result-item svelte-122iau1");
			attr(span8, "class", "result-label svelte-122iau1");
			attr(span9, "class", "result-value svelte-122iau1");
			attr(div7, "class", "result-item svelte-122iau1");
			attr(div8, "class", "result-grid svelte-122iau1");
			attr(span10, "class", "density-label svelte-122iau1");
			attr(span11, "class", "density-value svelte-122iau1");
			attr(span12, "class", "density-unit svelte-122iau1");
			attr(div9, "class", "density-result svelte-122iau1");
			set_style(div9, "background", getGradientBg(getDensityPosition(/*result*/ ctx[0].density), 0.25));
			attr(div10, "class", "density-context svelte-122iau1");
			attr(div11, "class", "result-panel rounded-box mb-15 svelte-122iau1");
			attr(div12, "class", "comparison-title svelte-122iau1");
			attr(span13, "class", "marker-label svelte-122iau1");
			attr(div13, "class", "bar-marker standard svelte-122iau1");
			set_style(div13, "left", /*standardPosition*/ ctx[20] + "%");
			attr(span14, "class", "marker-label svelte-122iau1");
			attr(div14, "class", "bar-marker current svelte-122iau1");
			set_style(div14, "left", /*currentPosition*/ ctx[19] + "%");
			set_style(div14, "--marker-color", getGradientColor(/*currentPosition*/ ctx[19]));
			attr(div15, "class", "bar-track svelte-122iau1");
			attr(div16, "class", "bar-labels svelte-122iau1");
			attr(div17, "class", "comparison-bar");
			attr(div18, "class", "comparison-diff svelte-122iau1");
			attr(div19, "class", "comparison-panel rounded-box mb-15 svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, div11, anchor);
			append(div11, div1);
			append(div11, t0);
			append(div11, div4);
			append(div4, div2);
			append(div2, span0);
			append(span0, t1);
			append(div2, t2);
			append(div2, span1);
			append(span1, t3);
			append(span1, t4);
			append(span1, t5);
			append(span1, t6);
			append(div4, t7);
			append(div4, div3);
			append(div3, span2);
			append(span2, t8);
			append(div3, t9);
			append(div3, label);
			append(label, input);
			input.checked = /*trackNow*/ ctx[12];
			append(label, t10);
			append(label, span3);
			append(div11, t12);
			append(div11, div8);
			append(div8, div5);
			append(div5, span4);
			append(div5, t14);
			append(div5, span5);
			append(span5, t15);
			append(span5, t16);
			append(div8, t17);
			append(div8, div6);
			append(div6, span6);
			append(div6, t19);
			append(div6, span7);
			append(span7, t20);
			append(span7, t21);
			append(div8, t22);
			append(div8, div7);
			append(div7, span8);
			append(div7, t24);
			append(div7, span9);
			append(span9, t25);
			append(span9, t26);
			append(div11, t27);
			append(div11, div9);
			append(div9, span10);
			append(div9, t29);
			append(div9, span11);
			append(span11, t30);
			append(div9, t31);
			append(div9, span12);
			append(div11, t33);
			append(div11, div10);
			if_block.m(div10, null);
			insert(target, t34, anchor);
			insert(target, div19, anchor);
			append(div19, div12);
			append(div19, t36);
			append(div19, div17);
			append(div17, div15);
			append(div15, div13);
			append(div13, span13);
			append(div15, t38);
			append(div15, div14);
			append(div14, span14);
			append(span14, t39);
			append(div17, t40);
			append(div17, div16);
			append(div19, t46);
			append(div19, div18);
			append(div18, t47);
			append(div18, t48);
			append(div18, t49);
			append(div18, t50);

			if (!mounted) {
				dispose = [
					listen(input, "change", /*input_change_handler*/ ctx[37]),
					listen(input, "change", /*onTrackNowChange*/ ctx[30])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*showLoadingOverlay*/ 8) {
				toggle_class(div1, "visible", /*showLoadingOverlay*/ ctx[3]);
			}

			if (dirty[0] & /*locationName*/ 64 && t1_value !== (t1_value = (/*locationName*/ ctx[6] || 'Location') + "")) set_data(t1, t1_value);
			if (dirty[0] & /*result*/ 1 && t3_value !== (t3_value = /*result*/ ctx[0].lat.toFixed(4) + "")) set_data(t3, t3_value);
			if (dirty[0] & /*result*/ 1 && t5_value !== (t5_value = /*result*/ ctx[0].lon.toFixed(4) + "")) set_data(t5, t5_value);
			if (dirty[0] & /*lastUpdated*/ 1024) set_data(t8, /*lastUpdated*/ ctx[10]);

			if (dirty[0] & /*trackNow*/ 4096) {
				input.checked = /*trackNow*/ ctx[12];
			}

			if (dirty[0] & /*result*/ 1 && t15_value !== (t15_value = /*result*/ ctx[0].temp.toFixed(1) + "")) set_data(t15, t15_value);
			if (dirty[0] & /*result*/ 1 && t20_value !== (t20_value = /*result*/ ctx[0].pressure.toFixed(1) + "")) set_data(t20, t20_value);
			if (dirty[0] & /*result*/ 1 && t25_value !== (t25_value = /*result*/ ctx[0].humidity.toFixed(0) + "")) set_data(t25, t25_value);
			if (dirty[0] & /*result*/ 1 && t30_value !== (t30_value = /*result*/ ctx[0].density.toFixed(4) + "")) set_data(t30, t30_value);

			if (dirty[0] & /*result*/ 1) {
				set_style(div9, "background", getGradientBg(getDensityPosition(/*result*/ ctx[0].density), 0.25));
			}

			if (current_block_type !== (current_block_type = select_block_type_1(ctx))) {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div10, null);
				}
			}

			if (dirty[0] & /*standardPosition*/ 1048576) {
				set_style(div13, "left", /*standardPosition*/ ctx[20] + "%");
			}

			if (dirty[0] & /*isCurrentTime*/ 4194304 && t39_value !== (t39_value = (/*isCurrentTime*/ ctx[22] ? 'Now' : 'Val') + "")) set_data(t39, t39_value);

			if (dirty[0] & /*currentPosition*/ 524288) {
				set_style(div14, "left", /*currentPosition*/ ctx[19] + "%");
			}

			if (dirty[0] & /*currentPosition*/ 524288) {
				set_style(div14, "--marker-color", getGradientColor(/*currentPosition*/ ctx[19]));
			}

			if (dirty[0] & /*result*/ 1 && t47_value !== (t47_value = ((/*result*/ ctx[0].density - DENSITY_STANDARD) / DENSITY_STANDARD * 100).toFixed(1) + "")) set_data(t47, t47_value);

			if (dirty[0] & /*result*/ 1 && t49_value !== (t49_value = (/*result*/ ctx[0].density > DENSITY_STANDARD
			? 'above'
			: 'below') + "")) set_data(t49, t49_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div11);
				detach(t34);
				detach(div19);
			}

			if_block.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (129:16) {:else}
function create_else_block(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "Normal (~1.225)";
			attr(span, "class", "context-tag normal svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (127:47) 
function create_if_block_4(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "High (cold/high pressure)";
			attr(span, "class", "context-tag high svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (125:16) {#if result.density < 1.1}
function create_if_block_3(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "Low (warm/low pressure)";
			attr(span, "class", "context-tag low svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (161:4) {#if !result && !isLoading && !error}
function create_if_block_1(ctx) {
	let div2;

	return {
		c() {
			div2 = element("div");
			div2.innerHTML = `<div class="empty-icon svelte-122iau1">⊕</div> <div class="empty-text svelte-122iau1">Pan the map to measure air density</div>`;
			attr(div2, "class", "empty-state rounded-box svelte-122iau1");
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

// (173:12) {#each [1, 2, 3, 4] as presetNum}
function create_each_block_1(ctx) {
	let div;
	let button0;
	let t0;
	let t1;
	let t2;
	let button1;
	let t3;
	let t4;
	let button1_disabled_value;
	let t5;
	let mounted;
	let dispose;

	function click_handler_3() {
		return /*click_handler_3*/ ctx[38](/*presetNum*/ ctx[84]);
	}

	function mouseenter_handler() {
		return /*mouseenter_handler*/ ctx[39](/*presetNum*/ ctx[84]);
	}

	function click_handler_4() {
		return /*click_handler_4*/ ctx[41](/*presetNum*/ ctx[84]);
	}

	function mouseenter_handler_1() {
		return /*mouseenter_handler_1*/ ctx[42](/*presetNum*/ ctx[84]);
	}

	return {
		c() {
			div = element("div");
			button0 = element("button");
			t0 = text("💾 ");
			t1 = text(/*presetNum*/ ctx[84]);
			t2 = space();
			button1 = element("button");
			t3 = text("🗑️ ");
			t4 = text(/*presetNum*/ ctx[84]);
			t5 = space();
			attr(button0, "class", "save-preset-btn svelte-122iau1");
			button0.disabled = /*isPresetSameAsCurrent*/ ctx[26](/*presetNum*/ ctx[84]);
			attr(button0, "title", "Save current location to preset " + /*presetNum*/ ctx[84]);
			attr(button1, "class", "delete-preset-btn svelte-122iau1");
			button1.disabled = button1_disabled_value = /*presetLocations*/ ctx[18][/*presetNum*/ ctx[84]] === null;
			attr(button1, "title", "Delete preset " + /*presetNum*/ ctx[84]);
			attr(div, "class", "preset-actions svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, button0);
			append(button0, t0);
			append(button0, t1);
			append(div, t2);
			append(div, button1);
			append(button1, t3);
			append(button1, t4);
			append(div, t5);

			if (!mounted) {
				dispose = [
					listen(button0, "click", click_handler_3),
					listen(button0, "mouseenter", mouseenter_handler),
					listen(button0, "mouseleave", /*mouseleave_handler*/ ctx[40]),
					listen(button1, "click", click_handler_4),
					listen(button1, "mouseenter", mouseenter_handler_1),
					listen(button1, "mouseleave", /*mouseleave_handler_1*/ ctx[43])
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*presetLocations*/ 262144 && button1_disabled_value !== (button1_disabled_value = /*presetLocations*/ ctx[18][/*presetNum*/ ctx[84]] === null)) {
				button1.disabled = button1_disabled_value;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (223:20) {#if preset}
function create_if_block(ctx) {
	let button;
	let span0;
	let t0_value = (/*preset*/ ctx[85].name || 'Location') + "";
	let t0;
	let t1;
	let span1;
	let t2_value = (/*preset*/ ctx[85].density?.toFixed(4) || '—') + "";
	let t2;
	let t3;
	let span2;
	let t5;
	let button_title_value;
	let button_style_value;
	let mounted;
	let dispose;

	function click_handler_7() {
		return /*click_handler_7*/ ctx[46](/*presetNum*/ ctx[84]);
	}

	return {
		c() {
			button = element("button");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			span2 = element("span");
			span2.textContent = `${/*presetNum*/ ctx[84]}`;
			t5 = space();
			attr(span0, "class", "preset-name svelte-122iau1");
			attr(span1, "class", "preset-density svelte-122iau1");
			attr(span2, "class", "preset-index svelte-122iau1");
			attr(button, "class", "preset-btn svelte-122iau1");
			attr(button, "title", button_title_value = /*preset*/ ctx[85].name || 'Location');

			attr(button, "style", button_style_value = /*bgColor*/ ctx[89]
			? `background: ${/*bgColor*/ ctx[89]}`
			: '');

			toggle_class(button, "active", !/*trackingMode*/ ctx[11] && /*activePreset*/ ctx[17] === /*presetNum*/ ctx[84]);
			toggle_class(button, "save-target", /*hoveredSavePreset*/ ctx[15] === /*presetNum*/ ctx[84]);
			toggle_class(button, "delete-target", /*hoveredDeletePreset*/ ctx[16] === /*presetNum*/ ctx[84]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(span0, t0);
			append(button, t1);
			append(button, span1);
			append(span1, t2);
			append(button, t3);
			append(button, span2);
			append(button, t5);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_7);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*presetLocations*/ 262144 && t0_value !== (t0_value = (/*preset*/ ctx[85].name || 'Location') + "")) set_data(t0, t0_value);
			if (dirty[0] & /*presetLocations*/ 262144 && t2_value !== (t2_value = (/*preset*/ ctx[85].density?.toFixed(4) || '—') + "")) set_data(t2, t2_value);

			if (dirty[0] & /*presetLocations*/ 262144 && button_title_value !== (button_title_value = /*preset*/ ctx[85].name || 'Location')) {
				attr(button, "title", button_title_value);
			}

			if (dirty[0] & /*presetLocations*/ 262144 && button_style_value !== (button_style_value = /*bgColor*/ ctx[89]
			? `background: ${/*bgColor*/ ctx[89]}`
			: '')) {
				attr(button, "style", button_style_value);
			}

			if (dirty[0] & /*trackingMode, activePreset*/ 133120) {
				toggle_class(button, "active", !/*trackingMode*/ ctx[11] && /*activePreset*/ ctx[17] === /*presetNum*/ ctx[84]);
			}

			if (dirty[0] & /*hoveredSavePreset*/ 32768) {
				toggle_class(button, "save-target", /*hoveredSavePreset*/ ctx[15] === /*presetNum*/ ctx[84]);
			}

			if (dirty[0] & /*hoveredDeletePreset*/ 65536) {
				toggle_class(button, "delete-target", /*hoveredDeletePreset*/ ctx[16] === /*presetNum*/ ctx[84]);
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

// (221:16) {#each [1, 2, 3, 4] as presetNum}
function create_each_block(ctx) {
	let if_block_anchor;
	let if_block = /*preset*/ ctx[85] && create_if_block(get_if_ctx(ctx));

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
			if (/*preset*/ ctx[85]) {
				if (if_block) {
					if_block.p(get_if_ctx(ctx), dirty);
				} else {
					if_block = create_if_block(get_if_ctx(ctx));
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t3;
	let t4;
	let div5;
	let div3;
	let div2;
	let span0;
	let t6;
	let span1;
	let t7_value = /*currentProduct*/ ctx[7].toUpperCase() + "";
	let t7;
	let t8;
	let t9;
	let div4;
	let t10;
	let t11;
	let t12;
	let t13;
	let div12;
	let div6;
	let t14;
	let div7;
	let button0;
	let t16;
	let button1;
	let t18;
	let div11;
	let div9;
	let t19;
	let div10;
	let t20;
	let div13;
	let mounted;
	let dispose;
	let if_block0 = /*updateAvailable*/ ctx[13] && create_if_block_8(ctx);
	let if_block1 = /*result*/ ctx[0] && create_if_block_6(ctx);
	let each_value_2 = ensure_array_like(/*QUICK_MODELS*/ ctx[25]);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks_2[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	let if_block2 = /*error*/ ctx[5] && create_if_block_5(ctx);
	let if_block3 = /*result*/ ctx[0] && create_if_block_2(ctx);
	let if_block4 = !/*result*/ ctx[0] && !/*isLoading*/ ctx[2] && !/*error*/ ctx[5] && create_if_block_1();
	let each_value_1 = ensure_array_like([1, 2, 3, 4]);
	let each_blocks_1 = [];

	for (let i = 0; i < 4; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let each_value = ensure_array_like([1, 2, 3, 4]);
	let each_blocks = [];

	for (let i = 0; i < 4; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[23]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[23]}`;
			t3 = space();
			if (if_block0) if_block0.c();
			t4 = space();
			div5 = element("div");
			div3 = element("div");
			div2 = element("div");
			span0 = element("span");
			span0.textContent = "Selected:";
			t6 = space();
			span1 = element("span");
			t7 = text(t7_value);
			t8 = space();
			if (if_block1) if_block1.c();
			t9 = space();
			div4 = element("div");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t10 = space();
			if (if_block2) if_block2.c();
			t11 = space();
			if (if_block3) if_block3.c();
			t12 = space();
			if (if_block4) if_block4.c();
			t13 = space();
			div12 = element("div");
			div6 = element("div");

			for (let i = 0; i < 4; i += 1) {
				each_blocks_1[i].c();
			}

			t14 = space();
			div7 = element("div");
			button0 = element("button");
			button0.textContent = "⊕ Map Center";
			t16 = space();
			button1 = element("button");
			button1.textContent = "📍 Pick from Map";
			t18 = space();
			div11 = element("div");
			div9 = element("div");
			div9.innerHTML = `<div class="spinner svelte-122iau1"></div>`;
			t19 = space();
			div10 = element("div");

			for (let i = 0; i < 4; i += 1) {
				each_blocks[i].c();
			}

			t20 = space();
			div13 = element("div");

			div13.innerHTML = `<details><summary class="svelte-122iau1">About Air Density</summary> <p class="svelte-122iau1">Air density varies with temperature, pressure, humidity, and altitude.
                Standard sea-level density is <strong>1.225 kg/m³</strong> at 15°C, 1013.25 hPa.</p> <p class="note svelte-122iau1">Data uses surface-level values from the selected weather model.</p> <p class="credit svelte-122iau1">Made by Mare.<br/> <a href="mailto:lenient.fires_9q@icloud.com" class="svelte-122iau1">lenient.fires_9q@icloud.com</a></p></details>`;

			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(span0, "class", "model-label svelte-122iau1");
			attr(span1, "class", "model-value svelte-122iau1");
			attr(div2, "class", "model-row svelte-122iau1");
			attr(div3, "class", "model-info svelte-122iau1");
			attr(div4, "class", "model-chips svelte-122iau1");
			attr(div5, "class", "settings-panel rounded-box mb-15 svelte-122iau1");
			attr(div6, "class", "save-preset-row svelte-122iau1");
			attr(button0, "class", "mode-btn svelte-122iau1");
			toggle_class(button0, "active", /*trackingMode*/ ctx[11]);
			attr(button1, "class", "mode-btn svelte-122iau1");
			toggle_class(button1, "active", !/*trackingMode*/ ctx[11] && /*activePreset*/ ctx[17] === null);
			attr(div7, "class", "mode-row svelte-122iau1");
			attr(div9, "class", "loading-overlay svelte-122iau1");
			toggle_class(div9, "visible", /*showPresetsLoadingOverlay*/ ctx[4]);
			attr(div10, "class", "preset-buttons svelte-122iau1");
			attr(div11, "class", "preset-buttons-container svelte-122iau1");
			attr(div12, "class", "mode-toggle mb-15 svelte-122iau1");
			attr(div13, "class", "info-section rounded-box bg-secondary svelte-122iau1");
			attr(section, "class", "plugin__content density-plugin svelte-122iau1");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			if (if_block0) if_block0.m(section, null);
			append(section, t4);
			append(section, div5);
			append(div5, div3);
			append(div3, div2);
			append(div2, span0);
			append(div2, t6);
			append(div2, span1);
			append(span1, t7);
			append(div3, t8);
			if (if_block1) if_block1.m(div3, null);
			append(div5, t9);
			append(div5, div4);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(div4, null);
				}
			}

			append(section, t10);
			if (if_block2) if_block2.m(section, null);
			append(section, t11);
			if (if_block3) if_block3.m(section, null);
			append(section, t12);
			if (if_block4) if_block4.m(section, null);
			append(section, t13);
			append(section, div12);
			append(div12, div6);

			for (let i = 0; i < 4; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div6, null);
				}
			}

			append(div12, t14);
			append(div12, div7);
			append(div7, button0);
			append(div7, t16);
			append(div7, button1);
			append(div12, t18);
			append(div12, div11);
			append(div11, div9);
			append(div11, t19);
			append(div11, div10);

			for (let i = 0; i < 4; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div10, null);
				}
			}

			append(section, t20);
			append(section, div13);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[35]),
					listen(button0, "click", /*click_handler_5*/ ctx[44]),
					listen(button1, "click", /*click_handler_6*/ ctx[45])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*updateAvailable*/ ctx[13]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_8(ctx);
					if_block0.c();
					if_block0.m(section, t4);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*currentProduct*/ 128 && t7_value !== (t7_value = /*currentProduct*/ ctx[7].toUpperCase() + "")) set_data(t7, t7_value);

			if (/*result*/ ctx[0]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_6(ctx);
					if_block1.c();
					if_block1.m(div3, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*currentProduct, QUICK_MODELS*/ 33554560 | dirty[1] & /*selectModel*/ 1) {
				each_value_2 = ensure_array_like(/*QUICK_MODELS*/ ctx[25]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
					} else {
						each_blocks_2[i] = create_each_block_2(child_ctx);
						each_blocks_2[i].c();
						each_blocks_2[i].m(div4, null);
					}
				}

				for (; i < each_blocks_2.length; i += 1) {
					each_blocks_2[i].d(1);
				}

				each_blocks_2.length = each_value_2.length;
			}

			if (/*error*/ ctx[5]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_5(ctx);
					if_block2.c();
					if_block2.m(section, t11);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*result*/ ctx[0]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_2(ctx);
					if_block3.c();
					if_block3.m(section, t12);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (!/*result*/ ctx[0] && !/*isLoading*/ ctx[2] && !/*error*/ ctx[5]) {
				if (if_block4) ; else {
					if_block4 = create_if_block_1();
					if_block4.c();
					if_block4.m(section, t13);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}

			if (dirty[0] & /*presetLocations, deletePreset, hoveredDeletePreset, isPresetSameAsCurrent, saveToPreset, hoveredSavePreset*/ 470122496) {
				each_value_1 = ensure_array_like([1, 2, 3, 4]);
				let i;

				for (i = 0; i < 4; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div6, null);
					}
				}

				for (; i < 4; i += 1) {
					each_blocks_1[i].d(1);
				}
			}

			if (dirty[0] & /*trackingMode*/ 2048) {
				toggle_class(button0, "active", /*trackingMode*/ ctx[11]);
			}

			if (dirty[0] & /*trackingMode, activePreset*/ 133120) {
				toggle_class(button1, "active", !/*trackingMode*/ ctx[11] && /*activePreset*/ ctx[17] === null);
			}

			if (dirty[0] & /*showPresetsLoadingOverlay*/ 16) {
				toggle_class(div9, "visible", /*showPresetsLoadingOverlay*/ ctx[4]);
			}

			if (dirty[0] & /*presetLocations, trackingMode, activePreset, hoveredSavePreset, hoveredDeletePreset, selectPreset*/ 537364480) {
				each_value = ensure_array_like([1, 2, 3, 4]);
				let i;

				for (i = 0; i < 4; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div10, null);
					}
				}

				for (; i < 4; i += 1) {
					each_blocks[i].d(1);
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
			if (if_block1) if_block1.d();
			destroy_each(each_blocks_2, detaching);
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

const VERSION_CHECK_URL = 'https://raw.githubusercontent.com/Marvosg/windy-plugin-air-density/refs/heads/main/src/pluginConfig.ts';
const DENSITY_STANDARD = 1.225;
const DENSITY_MIN = 0.9;
const DENSITY_MAX = 1.5;
const STORAGE_KEY = 'airDensity_lastModel';
const STORAGE_KEY_TRACK_NOW = 'airDensity_trackNow';
const STORAGE_KEY_PRESETS = 'airDensity_presets';
const STORAGE_KEY_TRACK_CENTER = 'airDensity_trackCenter';
const STORAGE_KEY_ACTIVE_PRESET = 'airDensity_activePreset';
const STORAGE_KEY_INITIALIZED = 'airDensity_initialized';
const MARKER_RADIUS = 12;

function loadActivePreset() {
	try {
		const v = localStorage.getItem(STORAGE_KEY_ACTIVE_PRESET);
		if (v === null) return null;
		const n = Number(v);
		return Number.isFinite(n) && n >= 1 && n <= 4 ? n : null;
	} catch {
		return null;
	}
}

function saveActivePreset(num) {
	try {
		if (num === null) {
			localStorage.removeItem(STORAGE_KEY_ACTIVE_PRESET);
		} else {
			localStorage.setItem(STORAGE_KEY_ACTIVE_PRESET, String(num));
		}
	} catch {
		
	}
}

function loadTrackCenter() {
	try {
		return localStorage.getItem(STORAGE_KEY_TRACK_CENTER) !== 'false';
	} catch {
		return true;
	}
}

function saveTrackCenter(enabled) {
	try {
		localStorage.setItem(STORAGE_KEY_TRACK_CENTER, String(enabled));
	} catch {
		
	}
}

function openPluginsPanel() {
	const baseUrl = 'https://www.windy.com/plugins';
	const params = window.location.search;
	window.location.href = params ? `${baseUrl}${params}` : baseUrl;
}

function getDensityPosition(density) {
	return Math.max(0, Math.min(100, (density - DENSITY_MIN) / (DENSITY_MAX - DENSITY_MIN) * 100));
}

function getGradientRGB(position) {
	const p = Math.max(0, Math.min(100, position)) / 100;

	if (p <= 0.54) {
		const t = p / 0.54;

		return [
			Math.round(255 * (1 - t) + 76 * t),
			Math.round(152 * (1 - t) + 175 * t),
			Math.round(0 * (1 - t) + 80 * t)
		];
	} else {
		const t = (p - 0.54) / 0.46;

		return [
			Math.round(76 * (1 - t) + 33 * t),
			Math.round(175 * (1 - t) + 150 * t),
			Math.round(80 * (1 - t) + 243 * t)
		];
	}
}

function getGradientColor(position) {
	const [r, g, b] = getGradientRGB(position);
	return `rgb(${r}, ${g}, ${b})`;
}

function getGradientBg(position, alpha = 0.25) {
	const [r, g, b] = getGradientRGB(position);
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function loadLastModel() {
	try {
		return localStorage.getItem(STORAGE_KEY) || 'ecmwf';
	} catch {
		return 'ecmwf';
	}
}

function saveLastModel(model) {
	try {
		localStorage.setItem(STORAGE_KEY, model);
	} catch {
		
	}
}

function loadTrackNow() {
	try {
		const stored = localStorage.getItem(STORAGE_KEY_TRACK_NOW);
		return stored === null ? true : stored === 'true';
	} catch {
		return true;
	}
}

function saveTrackNow(enabled) {
	try {
		localStorage.setItem(STORAGE_KEY_TRACK_NOW, String(enabled));
	} catch {
		
	}
}

function loadPresets() {
	try {
		const stored = localStorage.getItem(STORAGE_KEY_PRESETS);

		if (stored) {
			const parsed = JSON.parse(stored);

			return {
				1: parsed[1] || null,
				2: parsed[2] || null,
				3: parsed[3] || null,
				4: parsed[4] || null
			};
		}
	} catch {
		
	}

	return { 1: null, 2: null, 3: null, 4: null };
}

function compareVersions(current, latest) {
	const currentParts = current.split('.').map(Number);
	const latestParts = latest.split('.').map(Number);

	for (let i = 0; i < Math.max(currentParts.length, latestParts.length); i++) {
		const c = currentParts[i] || 0;
		const l = latestParts[i] || 0;
		if (l > c) return true;
		if (l < c) return false;
	}

	return false;
}

function formatForecastTime(timestamp) {
	const date = new Date(timestamp);
	const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
	const day = days[date.getDay()];
	const h = String(date.getHours()).padStart(2, '0');
	const m = String(date.getMinutes()).padStart(2, '0');
	return `${day} ${h}:${m}`;
}

const click_handler_1 = e => e.currentTarget.select();

function instance($$self, $$props, $$invalidate) {
	let isCurrentTime;
	let updatePluginUrl;
	let standardPosition;
	let currentPosition;
	const { title, name } = config;
	let isLoading = false;
	let showLoadingOverlay = false;
	let loadingTimeout = null;
	let showPresetsLoadingOverlay = false;
	let presetsLoadingTimeout = null;
	let error = null;
	let result = null;
	let locationName = null;
	let currentProduct = 'ecmwf';
	let usedModel = 'ecmwf';
	let requestedForResult = 'ecmwf';
	let lastUpdated = '';
	let forecastTimestamp = Date.now();
	let previousForecastTimestamp = Date.now();
	let requestCounter = 0;
	let marker = null;
	let centerMarker = null;
	let trackingMode = true;
	trackingMode = loadTrackCenter();
	let trackNow = false;
	let updateAvailable = false;
	let latestVersion = '';
	let copySuccess = false;

	async function copyUpdateUrl() {
		try {
			await navigator.clipboard.writeText(updatePluginUrl);
			$$invalidate(14, copySuccess = true);

			setTimeout(
				() => {
					$$invalidate(14, copySuccess = false);
				},
				2000
			);
		} catch(err) {
			console.error('Failed to copy:', err);
		}
	}

	let currentLocation = null;
	let moveInterval = null;
	let refreshTimeout = null;
	let trackNowInterval = null;
	let hoveredSavePreset = null;
	let hoveredDeletePreset = null;

	const QUICK_MODELS = [
		{ id: 'ecmwf', label: 'ECMWF' },
		{ id: 'gfs', label: 'GFS' },
		{ id: 'icon', label: 'ICON' },
		{ id: 'iconEu', label: 'ICON-EU' },
		{ id: 'iconD2', label: 'ICON-D2' },
		{ id: 'ukv', label: 'UKV' },
		{ id: 'czeAladin', label: 'ALADIN' },
		{ id: 'nems', label: 'NEMS' }
	];

	let activePreset = null;
	let presetLocations = { 1: null, 2: null, 3: null, 4: null };

	function savePresets() {
		try {
			const sanitized = { 1: null, 2: null, 3: null, 4: null };

			for (const num of [1, 2, 3, 4]) {
				const p = presetLocations[num];

				if (p) {
					const { lat, lon, name } = p;
					sanitized[num] = { lat, lon, name };
				}
			}

			localStorage.setItem(STORAGE_KEY_PRESETS, JSON.stringify(sanitized));
		} catch {
			
		}
	}

	function isPresetSameAsCurrent(num) {
		const preset = presetLocations[num];

		if (!preset || !currentLocation) {
			return false;
		}

		const latDiff = Math.abs(preset.lat - currentLocation.lat);
		const lonDiff = Math.abs(preset.lon - currentLocation.lon);
		return latDiff < 0.001 && lonDiff < 0.001;
	}

	function saveToPreset(num) {
		if (!currentLocation) {
			return;
		}

		$$invalidate(
			18,
			presetLocations[num] = {
				lat: currentLocation.lat,
				lon: currentLocation.lon,
				name: locationName,
				density: result?.density || null
			},
			presetLocations
		);

		$$invalidate(18, presetLocations);
		savePresets();
	}

	function deletePreset(num) {
		$$invalidate(18, presetLocations[num] = null, presetLocations);
		$$invalidate(18, presetLocations);
		savePresets();

		if (activePreset === num) {
			setTrackingMode(true);
		}
	}

	function selectPreset(num, zoom) {
		const preset = presetLocations[num];

		if (!preset) {
			return;
		}

		$$invalidate(11, trackingMode = false);
		saveTrackCenter(false);
		$$invalidate(17, activePreset = num);
		saveActivePreset(num);
		removeCenterMarker();
		map.setView([preset.lat, preset.lon], zoom ?? map.getZoom());
		calculateDensity({ lat: preset.lat, lon: preset.lon });
	}

	function setPresetsLoading(loading) {
		if (loading) {
			if (presetsLoadingTimeout) clearTimeout(presetsLoadingTimeout);

			presetsLoadingTimeout = setTimeout(
				() => {
					$$invalidate(4, showPresetsLoadingOverlay = true);
				},
				800
			);
		} else {
			if (presetsLoadingTimeout) {
				clearTimeout(presetsLoadingTimeout);
				presetsLoadingTimeout = null;
			}

			$$invalidate(4, showPresetsLoadingOverlay = false);
		}
	}

	async function updatePresetDensities() {
		const presetNums = [1, 2, 3, 4];
		const hasPresets = presetNums.some(num => presetLocations[num] !== null);

		if (!hasPresets) {
			return;
		}

		setPresetsLoading(true);

		try {
			for (const num of presetNums) {
				const preset = presetLocations[num];

				if (!preset) {
					continue;
				}

				try {
					const requestedModel = getModelForFetch();
					let response;

					try {
						response = await getPointForecastData(requestedModel, { lat: preset.lat, lon: preset.lon }, name);
					} catch {
						if (requestedModel !== 'ecmwf' && !GLOBAL_MODELS.includes(requestedModel)) {
							response = await getPointForecastData('ecmwf', { lat: preset.lat, lon: preset.lon }, name);
						} else {
							continue;
						}
					}

					if (!response?.data?.data) {
						continue;
					}

					const weatherData = response.data.data;
					const currentTs = store.get('timestamp') || Date.now();
					const timestamps = weatherData.ts || [];
					let timeIndex = 0;
					let minDiff = Infinity;

					for (let i = 0; i < timestamps.length; i++) {
						const diff = Math.abs(timestamps[i] - currentTs);

						if (diff < minDiff) {
							minDiff = diff;
							timeIndex = i;
						}
					}

					const tempValue = weatherData['temp-surface']?.[timeIndex] ?? weatherData.temp?.[timeIndex];
					const pressureValue = weatherData.pressure?.[timeIndex] ?? weatherData['sea_level_pressure']?.[timeIndex] ?? weatherData.slp?.[timeIndex];
					const humidityValue = weatherData['rh-surface']?.[timeIndex] ?? weatherData.rh?.[timeIndex];

					if (tempValue === undefined || pressureValue === undefined) {
						continue;
					}

					const tempCelsius = tempValue > 200 ? tempValue - 273.15 : tempValue;

					const pressureHPa = pressureValue > 10000
					? pressureValue / 100
					: pressureValue;

					const humidity = humidityValue ?? 50;
					const density = calculateAirDensity(tempCelsius, pressureHPa, humidity);
					$$invalidate(18, presetLocations[num] = { ...preset, density }, presetLocations);
				} catch {
					
				}
			}

			$$invalidate(18, presetLocations);
		} finally {
			setPresetsLoading(false);
		}
	}

	async function checkForUpdates() {
		try {
			const response = await fetch(VERSION_CHECK_URL);
			if (!response.ok) return;
			const text = await response.text();
			const versionMatch = text.match(/version:\s*['"]([^'"]+)['"]/);

			if (versionMatch && versionMatch[1]) {
				const remoteVersion = versionMatch[1];

				if (compareVersions(config.version, remoteVersion)) {
					$$invalidate(1, latestVersion = remoteVersion);
					$$invalidate(13, updateAvailable = true);
				}
			}
		} catch(err) {
			console.log('[Air Density] Version check failed:', err);
		}
	}

	function setLoading(loading) {
		$$invalidate(2, isLoading = loading);

		if (loading) {
			if (loadingTimeout) clearTimeout(loadingTimeout);

			loadingTimeout = setTimeout(
				() => {
					$$invalidate(3, showLoadingOverlay = true);
				},
				800
			);
		} else {
			if (loadingTimeout) {
				clearTimeout(loadingTimeout);
				loadingTimeout = null;
			}

			$$invalidate(3, showLoadingOverlay = false);
		}
	}

	const GLOBAL_MODELS = ['ecmwf', 'gfs', 'icon', 'mblue', 'cams', 'cfsv2'];

	const REGIONAL_MODELS = [
		'iconEu',
		'iconD2',
		'arome',
		'aromeAntilles',
		'aromeFrance',
		'aromeReunion',
		'ukv',
		'nam',
		'namConus',
		'namHawaii',
		'namAlaska',
		'hrrr',
		'bomAccess',
		'czeAladin',
		'canHrdps',
		'canRdwps',
		'jmaMsm',
		'jmaGsm',
		'iconWaves',
		'gwam',
		'ewam',
		'efi',
		'nems'
	];

	const FORECAST_MODELS = [...GLOBAL_MODELS, ...REGIONAL_MODELS];

	function isForecastModel(product) {
		return FORECAST_MODELS.includes(product);
	}

	function getModelForFetch() {
		const product = store.get('product') || 'ecmwf';
		return isForecastModel(product) ? product : 'ecmwf';
	}

	function updateMarker(lat, lon) {
		if (marker) {
			marker.setLatLng([lat, lon]);
		} else {
			marker = L.circleMarker([lat, lon], {
				radius: MARKER_RADIUS,
				color: '#ff6600',
				weight: 3,
				fillColor: '#ff6600',
				fillOpacity: 0.3,
				className: 'density-click-marker'
			}).addTo(map);
		}
	}

	function removeMarker() {
		if (marker) {
			marker.remove();
			marker = null;
		}
	}

	function updateCenterMarker() {
		const center = map.getCenter();

		if (centerMarker) {
			centerMarker.setLatLng(center);
		} else {
			centerMarker = L.circleMarker(center, {
				radius: MARKER_RADIUS,
				color: '#ff6600',
				weight: 3,
				fillColor: '#ff6600',
				fillOpacity: 0.3,
				className: 'density-center-marker'
			}).addTo(map);
		}
	}

	function removeCenterMarker() {
		if (centerMarker) {
			centerMarker.remove();
			centerMarker = null;
		}
	}

	async function calculateDensity(latLon, silent = false) {
		const { lat, lon } = latLon;
		const thisRequest = ++requestCounter;

		if (!silent) {
			setLoading(true);
		}

		$$invalidate(5, error = null);
		currentLocation = latLon;

		if (trackingMode) {
			updateCenterMarker();
		} else {
			updateMarker(lat, lon);
		}

		reverseName.get(latLon).then(({ name: locName }) => {
			if (thisRequest === requestCounter) {
				$$invalidate(6, locationName = locName);
			}
		}).catch(() => {
			if (thisRequest === requestCounter) {
				$$invalidate(6, locationName = null);
			}
		});

		const requestedModel = getModelForFetch();
		let actualUsedModel = requestedModel;
		let response;

		try {
			try {
				response = await getPointForecastData(requestedModel, latLon, name);
			} catch(fetchErr) {
				if (requestedModel !== 'ecmwf' && !GLOBAL_MODELS.includes(requestedModel)) {
					console.log(`[Air Density] ${requestedModel} failed, falling back to ecmwf`);
					actualUsedModel = 'ecmwf';
					response = await getPointForecastData('ecmwf', latLon, name);
				} else {
					throw fetchErr;
				}
			}

			if (thisRequest !== requestCounter) {
				return;
			}

			if (!response.data || !response.data.data) {
				throw new Error('No forecast data available');
			}

			const weatherData = response.data.data;
			const currentTs = store.get('timestamp') || Date.now();
			const timestamps = weatherData.ts || [];
			let timeIndex = 0;
			let minDiff = Infinity;
			let forecastTs = currentTs;

			for (let i = 0; i < timestamps.length; i++) {
				const diff = Math.abs(timestamps[i] - currentTs);

				if (diff < minDiff) {
					minDiff = diff;
					timeIndex = i;
					forecastTs = timestamps[i];
				}
			}

			let tempValue = weatherData['temp-surface']?.[timeIndex] ?? weatherData.temp?.[timeIndex];
			let pressureValue = weatherData.pressure?.[timeIndex] ?? weatherData['sea_level_pressure']?.[timeIndex] ?? weatherData.slp?.[timeIndex];
			let humidityValue = weatherData['rh-surface']?.[timeIndex] ?? weatherData.rh?.[timeIndex];

			if (tempValue === undefined) {
				throw new Error('Temperature data not available');
			}

			if (pressureValue === undefined) {
				throw new Error('Pressure data not available');
			}

			let tempCelsius = tempValue > 200 ? tempValue - 273.15 : tempValue;

			let pressureHPa = pressureValue > 10000
			? pressureValue / 100
			: pressureValue;

			const humidity = humidityValue ?? 50;
			const density = calculateAirDensity(tempCelsius, pressureHPa, humidity);

			if (thisRequest !== requestCounter) {
				return;
			}

			$$invalidate(9, requestedForResult = requestedModel);
			$$invalidate(8, usedModel = actualUsedModel);

			$$invalidate(0, result = {
				lat,
				lon,
				temp: tempCelsius,
				pressure: pressureHPa,
				humidity,
				density
			});

			$$invalidate(10, lastUpdated = formatForecastTime(forecastTs));
			previousForecastTimestamp = forecastTimestamp;
			$$invalidate(34, forecastTimestamp = forecastTs);
			const newTimeIsNow = Math.abs(forecastTimestamp - Date.now()) < 3600000;

			if (trackNow && Math.abs(forecastTimestamp - previousForecastTimestamp) > 3600000 && !newTimeIsNow) {
				$$invalidate(12, trackNow = false);
				saveTrackNow(false);

				if (trackNowInterval) {
					clearInterval(trackNowInterval);
					trackNowInterval = null;
				}
			}
		} catch(err) {
			if (thisRequest === requestCounter) {
				console.error('Error calculating air density:', err);

				$$invalidate(5, error = err instanceof Error
				? err.message
				: 'Failed to fetch data');

				if (!silent) {
					$$invalidate(0, result = null);
				}
			}
		} finally {
			if (thisRequest === requestCounter) {
				setLoading(false);
			}
		}
	}

	function onMapClick(e) {
		if (!trackingMode) {
			$$invalidate(17, activePreset = null);
			saveActivePreset(null);
			calculateDensity({ lat: e.latlng.lat, lon: e.latlng.lng });
		}
	}

	function onMapMove() {
		if (trackingMode) {
			updateCenterMarker();

			if (!moveInterval) {
				moveInterval = setInterval(
					() => {
						const center = map.getCenter();
						calculateDensity({ lat: center.lat, lon: center.lng }, true);
					},
					1000
				);
			}
		}
	}

	function onMapMoveEnd() {
		if (trackingMode) {
			if (moveInterval) {
				clearInterval(moveInterval);
				moveInterval = null;
			}

			const center = map.getCenter();
			calculateDensity({ lat: center.lat, lon: center.lng });
		}
	}

	function scheduleNextMinuteRefresh() {
		stopAutoRefresh();
		const now = new Date();
		const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 400;

		refreshTimeout = setTimeout(
			() => {
				if (currentLocation && !isLoading) {
					calculateDensity(currentLocation, true);
				}

				updatePresetDensities();
				scheduleNextMinuteRefresh();
			},
			msUntilNextMinute
		);
	}

	function startAutoRefresh() {
		scheduleNextMinuteRefresh();
	}

	function refreshNow() {
		if (isLoading) return;

		if (trackNow) {
			syncTimestampToNow();
		}

		if (currentLocation) {
			calculateDensity(currentLocation, true);
		} else if (trackingMode) {
			const center = map.getCenter();
			calculateDensity({ lat: center.lat, lon: center.lng }, true);
		}

		updatePresetDensities();
		scheduleNextMinuteRefresh();
	}

	function stopAutoRefresh() {
		if (refreshTimeout) {
			clearTimeout(refreshTimeout);
			refreshTimeout = null;
		}
	}

	function syncTimestampToNow() {
		store.set('timestamp', Date.now());
	}

	function onTrackNowChange() {
		saveTrackNow(trackNow);

		if (trackNow) {
			previousForecastTimestamp = forecastTimestamp;
			syncTimestampToNow();
			trackNowInterval = setInterval(syncTimestampToNow, 60000);
		} else {
			if (trackNowInterval) {
				clearInterval(trackNowInterval);
				trackNowInterval = null;
			}
		}
	}

	function onTimestampChange() {
		if (currentLocation) {
			calculateDensity(currentLocation);
		} else if (trackingMode) {
			const center = map.getCenter();
			calculateDensity({ lat: center.lat, lon: center.lng });
		}

		updatePresetDensities();
	}

	function onProductChange() {
		$$invalidate(7, currentProduct = store.get('product') || 'ecmwf');
		saveLastModel(currentProduct);

		if (currentLocation) {
			calculateDensity(currentLocation);
		} else if (trackingMode) {
			const center = map.getCenter();
			calculateDensity({ lat: center.lat, lon: center.lng });
		}

		updatePresetDensities();
	}

	function selectModel(model) {
		if (model === currentProduct) {
			return;
		}

		store.set('product', model);
		$$invalidate(7, currentProduct = model);
		saveLastModel(model);

		if (currentLocation) {
			calculateDensity(currentLocation);
		} else if (trackingMode) {
			const center = map.getCenter();
			calculateDensity({ lat: center.lat, lon: center.lng });
		}
	}

	function setTrackingMode(enabled) {
		$$invalidate(11, trackingMode = enabled);
		saveTrackCenter(enabled);

		if (enabled) {
			saveActivePreset(null);
		}

		if (enabled) {
			$$invalidate(17, activePreset = null);
			removeMarker();
			updateCenterMarker();
			const center = map.getCenter();
			calculateDensity({ lat: center.lat, lon: center.lng });
		} else {
			removeCenterMarker();
		}
	}

	function onVisibilityChange() {
		if (document.visibilityState === 'visible') {
			refreshNow();
		}
	}

	const onopen = params => {
		store.on('product', onProductChange);
		store.on('timestamp', onTimestampChange);
		$$invalidate(7, currentProduct = store.get('product') || 'ecmwf');
		map.on('click', onMapClick);
		map.on('move', onMapMove);
		map.on('moveend', onMapMoveEnd);
		window.addEventListener('visibilitychange', onVisibilityChange);
		window.addEventListener('focus', refreshNow);
		startAutoRefresh();
		const lastModel = loadLastModel();

		if (lastModel && lastModel !== currentProduct) {
			store.set('product', lastModel);
		}

		try {
			if (!localStorage.getItem(STORAGE_KEY_INITIALIZED)) {
				const defaultPresets = {
					1: {
						lat: 46.4825,
						lon: 15.6878,
						name: 'LCM',
						density: null
					},
					2: null,
					3: null,
					4: null
				};

				localStorage.setItem(STORAGE_KEY_PRESETS, JSON.stringify(defaultPresets));
				localStorage.setItem(STORAGE_KEY_INITIALIZED, 'true');
				localStorage.setItem(STORAGE_KEY_TRACK_CENTER, 'false');
				$$invalidate(11, trackingMode = false);
				$$invalidate(17, activePreset = 1);
				saveTrackCenter(false);
				saveActivePreset(1);
			}
		} catch {
			
		}

		$$invalidate(18, presetLocations = loadPresets());
		updatePresetDensities();
		const storedActive = loadActivePreset();

		if (storedActive && presetLocations[storedActive]) {
			selectPreset(storedActive, 10);
		}

		$$invalidate(12, trackNow = loadTrackNow());

		if (trackNow) {
			syncTimestampToNow();
			trackNowInterval = setInterval(syncTimestampToNow, 60000);
		}

		if (params && params.lat !== undefined && params.lon !== undefined) {
			$$invalidate(11, trackingMode = false);
			calculateDensity(params);
		} else if (trackingMode) {
			updateCenterMarker();
			const center = map.getCenter();
			calculateDensity({ lat: center.lat, lon: center.lng });
		}

		checkForUpdates();
	};

	onMount(() => {
		
	});

	onDestroy(() => {
		map.off('click', onMapClick);
		map.off('move', onMapMove);
		map.off('moveend', onMapMoveEnd);
		store.off('product', onProductChange);
		store.off('timestamp', onTimestampChange);
		removeMarker();
		removeCenterMarker();
		stopAutoRefresh();
		if (moveInterval) clearInterval(moveInterval);
		if (loadingTimeout) clearTimeout(loadingTimeout);
		if (presetsLoadingTimeout) clearTimeout(presetsLoadingTimeout);
		if (trackNowInterval) clearInterval(trackNowInterval);
		window.removeEventListener('visibilitychange', onVisibilityChange);
		window.removeEventListener('focus', refreshNow);
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_2 = model => selectModel(model.id);

	function input_change_handler() {
		trackNow = this.checked;
		$$invalidate(12, trackNow);
	}

	const click_handler_3 = presetNum => saveToPreset(presetNum);
	const mouseenter_handler = presetNum => $$invalidate(15, hoveredSavePreset = presetNum);
	const mouseleave_handler = () => $$invalidate(15, hoveredSavePreset = null);
	const click_handler_4 = presetNum => deletePreset(presetNum);
	const mouseenter_handler_1 = presetNum => $$invalidate(16, hoveredDeletePreset = presetNum);
	const mouseleave_handler_1 = () => $$invalidate(16, hoveredDeletePreset = null);
	const click_handler_5 = () => setTrackingMode(true);

	const click_handler_6 = () => {
		$$invalidate(17, activePreset = null);
		saveActivePreset(null);
		setTrackingMode(false);
	};

	const click_handler_7 = presetNum => selectPreset(presetNum);

	$$self.$$.update = () => {
		if ($$self.$$.dirty[1] & /*forecastTimestamp*/ 8) {
			$$invalidate(22, isCurrentTime = Math.abs(forecastTimestamp - Date.now()) < 3600000);
		}

		if ($$self.$$.dirty[0] & /*latestVersion*/ 2) {
			$$invalidate(21, updatePluginUrl = `https://windy-plugins.com/1805937/windy-plugin-air-density/${latestVersion}/plugin.min.js`);
		}

		if ($$self.$$.dirty[0] & /*result*/ 1) {
			$$invalidate(19, currentPosition = result
			? Math.max(0, Math.min(100, (result.density - DENSITY_MIN) / (DENSITY_MAX - DENSITY_MIN) * 100))
			: 50);
		}
	};

	$$invalidate(20, standardPosition = (DENSITY_STANDARD - DENSITY_MIN) / (DENSITY_MAX - DENSITY_MIN) * 100);

	return [
		result,
		latestVersion,
		isLoading,
		showLoadingOverlay,
		showPresetsLoadingOverlay,
		error,
		locationName,
		currentProduct,
		usedModel,
		requestedForResult,
		lastUpdated,
		trackingMode,
		trackNow,
		updateAvailable,
		copySuccess,
		hoveredSavePreset,
		hoveredDeletePreset,
		activePreset,
		presetLocations,
		currentPosition,
		standardPosition,
		updatePluginUrl,
		isCurrentTime,
		title,
		copyUpdateUrl,
		QUICK_MODELS,
		isPresetSameAsCurrent,
		saveToPreset,
		deletePreset,
		selectPreset,
		onTrackNowChange,
		selectModel,
		setTrackingMode,
		onopen,
		forecastTimestamp,
		click_handler,
		click_handler_2,
		input_change_handler,
		click_handler_3,
		mouseenter_handler,
		mouseleave_handler,
		click_handler_4,
		mouseenter_handler_1,
		mouseleave_handler_1,
		click_handler_5,
		click_handler_6,
		click_handler_7
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 33 }, add_css, [-1, -1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[33];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
