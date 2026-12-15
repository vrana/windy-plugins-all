const __pluginConfig =  {
  "name": "windy-plugin-weather-why",
  "version": "0.1.0",
  "icon": "🌤️",
  "title": "Weather Why",
  "description": "Click any spot on any Windy layer (wind, rain, pressure, jet stream, satellite, CAPE, dust, waves, more) and find out why the weather there is doing what it's doing. Each click yields a short hand-written card that names the pattern, explains the mechanism, and toggles to a related layer so you can verify what you're seeing.",
  "author": "ajin.im",
  "repository": "https://github.com/mobetter20/windy-plugin-weather-why",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/weather-why/:lat?/:lon?",
  "private": false,
  "listenToSingleclick": true,
  "addToContextmenu": true,
  "built": 1778461325292,
  "builtReadable": "2026-05-11T01:02:05.292Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import { setUrl } from '@windy/location';
const { setUrl } = W.location;

// transformCode: import store from '@windy/store';
const store = W.store;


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
    name: 'windy-plugin-weather-why',
    title: 'Weather Why'};

// Great-circle geometry helpers. Ported from pipeline.py.
const R_EARTH_KM = 6371.0;
const toRad = (d)=>d * Math.PI / 180;
const toDeg = (r)=>r * 180 / Math.PI;
function haversineKm(lat1, lon1, lat2, lon2) {
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R_EARTH_KM * Math.asin(Math.sqrt(a));
}
function initialBearingDeg(lat1, lon1, lat2, lon2) {
    const dLon = toRad(lon2 - lon1);
    const y = Math.sin(dLon) * Math.cos(toRad(lat2));
    const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) - Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
function compass8(bearing) {
    const dirs = [
        'N',
        'NE',
        'E',
        'SE',
        'S',
        'SW',
        'W',
        'NW'
    ];
    return dirs[Math.floor((bearing + 22.5) / 45) % 8];
}

// Open-Meteo data fetcher. Ports build_facts() from pipeline.py to TypeScript,
// keeping the same JSON schema so detection rules and content templates port.
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const MARINE_URL = 'https://marine-api.open-meteo.com/v1/marine';
function clampLat(lat) {
    return Math.max(-90, Math.min(90, lat));
}
function wrapLon(lon) {
    return ((lon + 180) % 360 + 360) % 360 - 180;
}
// Regional MSL pressure grid for synoptic feature detection. ±4.5° box,
// 1.5° spacing → 7×7 = 49 points (~165 km cells, fine for synoptic features).
const GRID_RADIUS_DEG = 4.5;
const GRID_STEP_DEG = 1.5;
async function getJson(url, signal) {
    const r = await fetch(url, {
        signal
    });
    if (!r.ok) {
        // Read the body so the diagnostic detail (often Open-Meteo's reason
        // for the rejection) makes it into the thrown error.
        let detail = '';
        try {
            const body = await r.text();
            if (body) detail = ` — ${body.slice(0, 300)}`;
        } catch  {
        // ignore — the status alone is at least informative
        }
        throw new Error(`HTTP ${r.status}${detail}`);
    }
    return r.json();
}
function fetchSurfaceAndHistory(lat, lon, signal) {
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        current: [
            'temperature_2m',
            'relative_humidity_2m',
            'apparent_temperature',
            'weather_code',
            'surface_pressure',
            'pressure_msl',
            'wind_speed_10m',
            'wind_direction_10m',
            'wind_gusts_10m',
            'precipitation',
            'cloud_cover'
        ].join(','),
        hourly: [
            'temperature_2m',
            'pressure_msl',
            'wind_speed_10m',
            'wind_direction_10m',
            'precipitation',
            'relative_humidity_2m',
            'cape'
        ].join(','),
        past_hours: '24',
        forecast_hours: '24',
        timezone: 'auto'
    });
    return getJson(`${FORECAST_URL}?${params}`, signal);
}
function fetchUpperAir(lat, lon, signal) {
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        hourly: [
            'geopotential_height_500hPa',
            'temperature_500hPa',
            'wind_speed_500hPa',
            'wind_direction_500hPa',
            'geopotential_height_850hPa',
            'temperature_850hPa',
            'wind_speed_850hPa',
            'wind_direction_850hPa',
            'wind_speed_250hPa',
            'wind_direction_250hPa'
        ].join(','),
        forecast_hours: '1',
        timezone: 'auto'
    });
    return getJson(`${FORECAST_URL}?${params}`, signal);
}
function fetchPressureGrid(lat, lon, signal) {
    const n = Math.floor(GRID_RADIUS_DEG / GRID_STEP_DEG); // 3 → 7×7=49
    const lats = [];
    const lons = [];
    for(let di = -n; di <= n; di++){
        for(let dj = -n; dj <= n; dj++){
            lats.push(clampLat(Math.round((lat + di * GRID_STEP_DEG) * 1e4) / 1e4));
            lons.push(wrapLon(Math.round((lon + dj * GRID_STEP_DEG) * 1e4) / 1e4));
        }
    }
    const params = new URLSearchParams({
        latitude: lats.join(','),
        longitude: lons.join(','),
        current: 'pressure_msl',
        timezone: 'UTC'
    });
    return getJson(`${FORECAST_URL}?${params}`, signal);
}
function fetchAirQuality(lat, lon, signal) {
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        current: 'pm2_5,pm10,european_aqi'
    });
    return getJson(`${AIR_QUALITY_URL}?${params}`, signal);
}
// 4-point cardinal probe to detect whether an ocean cell lies within ~55 km.
// Requests the top-level `elevation` field from Open-Meteo by batching 4 points.
// Points where elevation === 0 are treated as ocean (also catches large lakes —
// accepted false-positive rate; flag back to user if it fires too often inland).
function fetchOceanProbe(lat, lon, signal) {
    const offset = 0.5; // degrees (~55 km at equator)
    const lats = [
        lat + offset,
        lat - offset,
        lat,
        lat
    ].map((v)=>String(clampLat(Math.round(v * 1e4) / 1e4)));
    const lons = [
        lon,
        lon,
        lon + offset,
        lon - offset
    ].map((v)=>String(wrapLon(Math.round(v * 1e4) / 1e4)));
    const params = new URLSearchParams({
        latitude: lats.join(','),
        longitude: lons.join(','),
        current: 'temperature_2m',
        timezone: 'UTC'
    });
    return getJson(`${FORECAST_URL}?${params}`, signal);
}
function fetchMarine(lat, lon, signal) {
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        current: 'swell_wave_height,swell_wave_direction,swell_wave_period,wind_wave_height,wind_wave_period'
    });
    return getJson(`${MARINE_URL}?${params}`, signal);
}
function extractSurface(wx) {
    const c = wx?.current ?? {};
    const wd = c.wind_direction_10m;
    return {
        temperature_C: c.temperature_2m ?? null,
        apparent_temperature_C: c.apparent_temperature ?? null,
        humidity_pct: c.relative_humidity_2m ?? null,
        weather_code: c.weather_code ?? null,
        pressure_msl_hPa: c.pressure_msl ?? null,
        pressure_surface_hPa: c.surface_pressure ?? null,
        wind_speed_kmh: c.wind_speed_10m ?? null,
        wind_gust_kmh: c.wind_gusts_10m ?? null,
        wind_direction_deg: wd ?? null,
        wind_compass: wd != null ? compass8(wd) : null,
        cloud_cover_pct: c.cloud_cover ?? null,
        precipitation_mm: c.precipitation ?? null,
        elevation_m: wx?.elevation ?? null
    };
}
function summarizeHistory(hourly) {
    const times = hourly?.time ?? [];
    if (times.length < 25) {
        return {
            pressure_change_hPa: null,
            pressure_tendency: 'steady',
            temp_change_C: null,
            wind_shift_deg: null,
            precip_total_mm: null
        };
    }
    const nowIdx = 24;
    const pressArr = (hourly.pressure_msl ?? []).slice(0, nowIdx + 1);
    const prsValid = pressArr.filter((v)=>v != null);
    const pchg = prsValid.length >= 2 ? Math.round((prsValid[prsValid.length - 1] - prsValid[0]) * 10) / 10 : null;
    const tNow = hourly.temperature_2m?.[nowIdx];
    const tPast = hourly.temperature_2m?.[0];
    const tchg = tNow != null && tPast != null ? Math.round((tNow - tPast) * 10) / 10 : null;
    const wNow = hourly.wind_direction_10m?.[nowIdx];
    const wPast = hourly.wind_direction_10m?.[0];
    let wShift = null;
    if (wNow != null && wPast != null) {
        wShift = Math.round((wNow - wPast + 540) % 360 - 180);
    }
    const precipArr = (hourly.precipitation ?? []).slice(0, nowIdx + 1);
    const precipSum = precipArr.reduce((s, v)=>s + (v ?? 0), 0);
    let tendency = 'steady';
    if (pchg != null) {
        if (pchg > 1) tendency = 'rising';
        else if (pchg < -1) tendency = 'falling';
    }
    return {
        pressure_change_hPa: pchg,
        pressure_tendency: tendency,
        temp_change_C: tchg,
        wind_shift_deg: wShift,
        precip_total_mm: Math.round(precipSum * 10) / 10
    };
}
function summarizeForecast(hourly) {
    const times = hourly?.time ?? [];
    if (times.length < 25) {
        return {
            temp_change_C: null,
            pressure_change_hPa: null,
            precip_total_mm: null
        };
    }
    const nowIdx = 24;
    const endIdx = Math.min(nowIdx + 24, times.length - 1);
    const tNow = hourly.temperature_2m?.[nowIdx];
    const tEnd = hourly.temperature_2m?.[endIdx];
    const pNow = hourly.pressure_msl?.[nowIdx];
    const pEnd = hourly.pressure_msl?.[endIdx];
    const precipArr = (hourly.precipitation ?? []).slice(nowIdx + 1, endIdx + 1);
    const precipSum = precipArr.reduce((s, v)=>s + (v ?? 0), 0);
    return {
        temp_change_C: tNow != null && tEnd != null ? Math.round((tEnd - tNow) * 10) / 10 : null,
        pressure_change_hPa: pNow != null && pEnd != null ? Math.round((pEnd - pNow) * 10) / 10 : null,
        precip_total_mm: Math.round(precipSum * 10) / 10
    };
}
function extractUpperAir(ua) {
    const h = ua?.hourly ?? {};
    const first = (k)=>{
        const arr = h[k];
        return Array.isArray(arr) && arr.length > 0 ? arr[0] : null;
    };
    return {
        '500hPa': {
            geopotential_height_m: first('geopotential_height_500hPa'),
            temperature_C: first('temperature_500hPa'),
            wind_speed_kmh: first('wind_speed_500hPa'),
            wind_direction_deg: first('wind_direction_500hPa')
        },
        '850hPa': {
            geopotential_height_m: first('geopotential_height_850hPa'),
            temperature_C: first('temperature_850hPa'),
            wind_speed_kmh: first('wind_speed_850hPa'),
            wind_direction_deg: first('wind_direction_850hPa')
        },
        '250hPa_jet': {
            wind_speed_kmh: first('wind_speed_250hPa'),
            wind_direction_deg: first('wind_direction_250hPa')
        }
    };
}
function findSynopticFeatures(grid, centerLat, centerLon) {
    const points = [];
    const arr = Array.isArray(grid) ? grid : [
        grid
    ];
    for (const p of arr){
        const plat = p?.latitude;
        const plon = p?.longitude;
        const pressure = p?.current?.pressure_msl;
        if (plat != null && plon != null && pressure != null) {
            points.push({
                lat: plat,
                lon: plon,
                pressure
            });
        }
    }
    if (points.length === 0) {
        // Construct a sentinel so consumers can detect the broken case.
        const sentinel = {
            pressure_hPa: NaN,
            lat: centerLat,
            lon: centerLon,
            distance_km: 0,
            bearing_deg: 0,
            compass: 'N'
        };
        return {
            nearest_low: sentinel,
            nearest_high: sentinel,
            grid_msl_pressure_hPa_min_max: [
                NaN,
                NaN
            ],
            grid_points: 0
        };
    }
    const low = points.reduce((a, b)=>a.pressure < b.pressure ? a : b);
    const high = points.reduce((a, b)=>a.pressure > b.pressure ? a : b);
    const feature = (pt)=>{
        const b = initialBearingDeg(centerLat, centerLon, pt.lat, pt.lon);
        return {
            pressure_hPa: Math.round(pt.pressure * 10) / 10,
            lat: pt.lat,
            lon: pt.lon,
            distance_km: Math.round(haversineKm(centerLat, centerLon, pt.lat, pt.lon)),
            bearing_deg: Math.round(b),
            compass: compass8(b)
        };
    };
    return {
        nearest_low: feature(low),
        nearest_high: feature(high),
        grid_msl_pressure_hPa_min_max: [
            Math.round(low.pressure * 10) / 10,
            Math.round(high.pressure * 10) / 10
        ],
        grid_points: points.length
    };
}
function extractAirQuality(aq) {
    const c = aq?.current ?? {};
    return {
        pm2_5: c.pm2_5 ?? null,
        pm10: c.pm10 ?? null,
        european_aqi: c.european_aqi ?? null
    };
}
function extractMarine(m) {
    const c = m?.current ?? {};
    return {
        swell_wave_height: c.swell_wave_height ?? null,
        swell_wave_direction: c.swell_wave_direction ?? null,
        swell_wave_period: c.swell_wave_period ?? null,
        wind_wave_height: c.wind_wave_height ?? null,
        wind_wave_period: c.wind_wave_period ?? null
    };
}
function angularDiff$1(a, b) {
    return (a - b + 540) % 360 - 180;
}
function extractGeo(probeRaw, centerLat, centerLon, centerElevM, windDirDeg) {
    const empty = {
        ocean_nearby_compass: null,
        ocean_bearing_deg: null,
        ocean_distance_km: null
    };
    // Click is itself on ocean — sea breeze isn't the interesting story from here.
    if ((centerElevM ?? 0) <= 0) return empty;
    if (!probeRaw) return empty;
    const arr = Array.isArray(probeRaw) ? probeRaw : [
        probeRaw
    ];
    const oceanPoints = [];
    for (const pt of arr){
        if ((pt?.elevation ?? -1) !== 0) continue;
        const bearing = initialBearingDeg(centerLat, centerLon, pt.latitude ?? pt.lat, pt.longitude ?? pt.lon);
        oceanPoints.push({
            bearing: Math.round(bearing),
            compass: compass8(bearing),
            distKm: Math.round(haversineKm(centerLat, centerLon, pt.latitude ?? pt.lat, pt.longitude ?? pt.lon))
        });
    }
    if (oceanPoints.length === 0) return empty;
    // Prefer the ocean point closest to the direction the wind is coming FROM
    // (onshore wind: wind_dir ≈ bearing toward ocean).
    let chosen = oceanPoints[0];
    if (windDirDeg != null && oceanPoints.length > 1) {
        let bestDiff = Infinity;
        for (const op of oceanPoints){
            const diff = Math.abs(angularDiff$1(windDirDeg, op.bearing));
            if (diff < bestDiff) {
                bestDiff = diff;
                chosen = op;
            }
        }
    }
    return {
        ocean_nearby_compass: chosen.compass,
        ocean_bearing_deg: chosen.bearing,
        ocean_distance_km: chosen.distKm
    };
}
function extractInstability(wx) {
    // CAPE not always available in `current`; pull from hourly[24] (== "now")
    // since past_hours=24 means index 24 corresponds to current hour.
    const arr = wx?.hourly?.cape;
    const value = Array.isArray(arr) && arr.length > 24 ? arr[24] : null;
    return {
        cape_jkg: typeof value === 'number' ? value : null
    };
}
async function fetchFacts(lat, lon, signal) {
    const [wx, ua, grid, aq, marineRaw, probeRaw] = await Promise.all([
        fetchSurfaceAndHistory(lat, lon, signal),
        fetchUpperAir(lat, lon, signal),
        fetchPressureGrid(lat, lon, signal),
        fetchAirQuality(lat, lon, signal),
        fetchMarine(lat, lon, signal).catch(()=>null),
        fetchOceanProbe(lat, lon, signal).catch(()=>null)
    ]);
    const surface = extractSurface(wx);
    return {
        location: {
            lat,
            lon
        },
        generated_at: new Date().toISOString(),
        surface,
        past_24h: summarizeHistory(wx.hourly ?? {}),
        forecast_24h: summarizeForecast(wx.hourly ?? {}),
        upper_air: extractUpperAir(ua),
        synoptic: findSynopticFeatures(grid, lat, lon),
        air_quality: extractAirQuality(aq),
        instability: extractInstability(wx),
        marine: marineRaw != null ? extractMarine(marineRaw) : null,
        geo: extractGeo(probeRaw, lat, lon, surface.elevation_m, surface.wind_direction_deg)
    };
}

// Pattern: CAPE present but the sky is quiet.
//
// Visible cue: a colored CAPE region on Windy's CAPE layer, with no rain
// echoes or radar returns inside it.
// Trigger layer: 'cape'.
//
// Mechanism: CAPE measures how much energy a rising air parcel could release
// IF something pushes it high enough. It's the *fuel*, not the trigger. Often
// a "cap" of warmer air aloft (CIN) suppresses convection even when fuel is
// abundant.
//
// Detection: layer is 'cape', local CAPE ≥ 1000 J/kg (significant), AND
// no significant current/forecast precipitation here (storms aren't actively
// firing). If storms ARE firing, the story is different (we'd have a separate
// "CAPE being tapped" pattern in v2).
function detect$b(facts, _ctx) {
    const cape = facts.instability.cape_jkg ?? 0;
    const currentPrecip = facts.surface.precipitation_mm ?? 0;
    const forecastPrecip = facts.forecast_24h.precip_total_mm ?? 0;
    const significantCape = cape >= 1000;
    const noStorms = currentPrecip < 0.5 && forecastPrecip < 1.0;
    const active = significantCape && noStorms;
    let confidence = 0;
    if (cape >= 1000) confidence += 0.3;
    if (cape >= 2500) confidence += 0.3;
    if (cape >= 4000) confidence += 0.2;
    if (noStorms) confidence += 0.2;
    confidence = Math.min(confidence, 1);
    const severity = cape >= 4000 ? 'extreme' : cape >= 2500 ? 'strong' : 'moderate';
    return {
        active,
        confidence,
        params: {
            capeJkg: cape,
            severity
        }
    };
}
function visual$b(_map, _facts, _params) {
    return ()=>{};
}
function content$b(_facts, p) {
    const cape = Math.round(p.capeJkg).toLocaleString();
    const severityWord = p.severity === 'extreme' ? 'extreme' : p.severity === 'strong' ? 'strong' : 'meaningful';
    return {
        title: "Why this CAPE isn't producing storms",
        mechanism: `CAPE is the energy a rising air parcel could release if something pushed it ` + `high enough to break free. A reading of ${cape} J/kg is ${severityWord}: the ` + `atmosphere here is unstable. But CAPE is just fuel — a storm needs a trigger: ` + `a front, sea breeze, or terrain lifting. A 'cap' of warmer air aloft often suppresses ` + `the lift even when fuel is plentiful.`,
        checkNext: [
            {
                label: 'Toggle Wind: look for a front or sea-breeze line that could trigger storms',
                overlay: 'wind'
            },
            {
                label: "Toggle Radar: confirm there really aren't storms now",
                overlay: 'radar'
            }
        ],
        remember: 'CAPE alone forecasts nothing. High CAPE + a trigger = severe weather; ' + 'high CAPE + a strong cap = a sweltering quiet day.'
    };
}
const cape_no_storms = {
    id: 'cape_no_storms',
    appliesToLayers: [
        'cape'
    ],
    detect: detect$b,
    visual: visual$b,
    content: content$b
};

// Pattern: cyclonic inflow around a low.
//
// Visible cue: wind arrows on Windy's wind layer curling counterclockwise (NH)
// or clockwise (SH) into a center. Trigger layer: 'wind' (and 'gust', which
// shares the streamline rendering).
//
// Mechanism: pressure-gradient force pushes air toward the low, Coriolis
// deflects it — flow spirals inward around the center. Where rotation lifts
// moist air, clouds and rain follow.
//
// Detection: a low ≤1500 km away with central pressure < 1010 hPa AND lower
// (closer or more pronounced) than the nearest high. Confidence weights
// distance, depth, and dominance.
function detect$a(facts, ctx) {
    const { synoptic, past_24h, location } = facts;
    const low = synoptic.nearest_low;
    const high = synoptic.nearest_high;
    // This pattern is about *surface* wind curling around a low. At upper
    // levels (250h, 500h) the user is looking at jets and ridges, not a
    // surface swirl — defer to those patterns.
    const isSurfaceLevel = ctx.level === 'surface' || ctx.level === '950h' || ctx.level === '850h';
    if (!isSurfaceLevel) {
        return {
            active: false,
            confidence: 0,
            params: null
        };
    }
    const inRange = low.distance_km < 1500;
    const isReallyALow = low.pressure_hPa < 1010;
    const dominantOverHigh = low.distance_km < high.distance_km || high.pressure_hPa - low.pressure_hPa > 8;
    const active = inRange && isReallyALow && dominantOverHigh;
    let confidence = 0;
    if (inRange) confidence += 0.3;
    if (isReallyALow) confidence += 0.3;
    if (dominantOverHigh) confidence += 0.2;
    // Falling pressure locally reinforces "you're feeling the low's influence."
    if (past_24h.pressure_tendency === 'falling') confidence += 0.2;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            low,
            hemisphere: location.lat >= 0 ? 'N' : 'S',
            pressureChange24h: past_24h.pressure_change_hPa
        }
    };
}
function visual$a(_map, _facts, _params) {
    // No map glyphs in v0.1. Windy's wind layer already carries the visualization
    // — the streamline pattern IS the visible swirl. Past iterations added click
    // markers and a "Low" badge, but they read as Windy-native UI rather than
    // plugin-specific. Cleaner: nothing on the map; the side-pane card carries
    // the explanation, with location distance/bearing baked into the prose.
    return ()=>{};
}
function content$a(facts, p) {
    const compass = compassPhrase$1(p.low.compass);
    const dist = `${p.low.distance_km.toLocaleString()} km`;
    const rotation = p.hemisphere === 'N' ? 'counterclockwise' : 'clockwise';
    // High-confidence tropical-cyclone branch: low pressure < 985 hPa + tropical latitude.
    const isTropical = Math.abs(facts.location.lat) < 30 && p.low.pressure_hPa < 985;
    if (isTropical) {
        return {
            title: 'Why this is a tropical cyclone',
            mechanism: `You're looking at a tropical cyclone — central pressure around ${Math.round(p.low.pressure_hPa)} hPa, ` + `about ${dist} ${compass}. Warm ocean water (>26 °C) feeds rising air, which condenses, releases heat, ` + `and accelerates the rotation. The lower the central pressure, the stronger the system. ` + `${p.hemisphere === 'N' ? 'Northern' : 'Southern'} Hemisphere rotation is ${rotation}.`,
            checkNext: [
                {
                    label: 'Toggle Pressure: see how tightly the contours wrap around the eye',
                    overlay: 'pressure'
                },
                {
                    label: 'Toggle Rain: spiral rain bands wrap outward from the eyewall',
                    overlay: 'rain'
                }
            ],
            remember: 'Surface pressure below 950 hPa is severe (Category 3+); below 920 hPa is rare and catastrophic. ' + 'The eye itself is calm — the danger is the eyewall around it.'
        };
    }
    return {
        title: 'Why the wind curls here',
        mechanism: `You're looking at wind spiraling around a low-pressure system roughly ` + `${dist} ${compass} of you. Air flows inward toward low pressure, but ` + `Earth's rotation deflects it (${rotation} in the ${p.hemisphere === 'N' ? 'Northern' : 'Southern'} Hemisphere), so it spirals rather than ` + `rushing straight in. Where that rotation lifts moist air, clouds and rain follow.`,
        checkNext: [
            {
                label: 'Toggle Pressure: look for closed contours where the swirl is centered',
                overlay: 'pressure'
            },
            {
                label: 'Toggle Rain: look for bands wrapping around the same point',
                overlay: 'rain'
            }
        ],
        remember: 'This is model output, not a snapshot of right now. Confidence is highest in the next 24 hours.'
    };
}
function compassPhrase$1(c) {
    const m = {
        N: 'to the north',
        NE: 'to the northeast',
        E: 'to the east',
        SE: 'to the southeast',
        S: 'to the south',
        SW: 'to the southwest',
        W: 'to the west',
        NW: 'to the northwest'
    };
    return m[c] ?? `${c}-ward`;
}
const cyclonic_inflow = {
    id: 'cyclonic_inflow',
    appliesToLayers: [
        'wind',
        'gust'
    ],
    detect: detect$a,
    visual: visual$a,
    content: content$a
};

// Pattern: haze or dust plume visible on an air-quality layer.
//
// Visible cue: colored blobs on Windy's cAQI, pm2p5, pm10, or dust layer.
// Trigger layers: 'cAQI', 'pm2p5', 'pm10', 'dust'.
//
// Mechanism: aerosols are carried downwind from source regions — deserts,
// wildfires, industrial belts. The plume shape on the map IS the lower-
// tropospheric wind trajectory over the past few days.
//
// Detection: PM2.5 ≥ 35 µg/m³ (EPA "moderate" threshold) OR PM10 ≥ 80 µg/m³.
// Confidence scales with concentration: higher PM = clearer plume signal.
function detect$9(facts, _ctx) {
    const pm2 = facts.air_quality.pm2_5 ?? 0;
    const pm10 = facts.air_quality.pm10 ?? 0;
    const abovePm2 = pm2 >= 35;
    const abovePm10 = pm10 >= 80;
    const active = abovePm2 || abovePm10;
    let confidence = 0;
    if (active) confidence += 0.4;
    // EPA "unhealthy for sensitive groups": PM2.5 ≥ 55, PM10 ≥ 155
    if (pm2 >= 55 || pm10 >= 155) confidence += 0.3;
    // EPA "unhealthy": PM2.5 ≥ 150, PM10 ≥ 254
    if (pm2 >= 150 || pm10 >= 254) confidence += 0.3;
    confidence = Math.min(confidence, 1);
    const category = pm2 >= 150 || pm10 >= 254 ? 'unhealthy' : pm2 >= 55 || pm10 >= 155 ? 'unhealthy_sensitive' : 'moderate';
    return {
        active,
        confidence,
        params: {
            pm2_5: facts.air_quality.pm2_5,
            pm10: facts.air_quality.pm10,
            category
        }
    };
}
function visual$9(_map, _facts, _params) {
    return ()=>{};
}
function content$9(_facts, p) {
    const pm2Str = p.pm2_5 != null ? `${Math.round(p.pm2_5)} µg/m³` : null;
    const pm10Str = p.pm10 != null ? `${Math.round(p.pm10)} µg/m³` : null;
    const readingPhrase = pm2Str != null ? `PM2.5 here is ${pm2Str}${pm10Str != null ? ` (PM10: ${pm10Str})` : ''}.` : pm10Str != null ? `PM10 here is ${pm10Str}.` : 'Particulate levels are elevated here.';
    const categoryPhrase = p.category === 'unhealthy' ? 'These levels are unhealthy for everyone.' : p.category === 'unhealthy_sensitive' ? 'These levels are unhealthy for sensitive groups.' : 'These levels are in the moderate range — worth noting, not yet alarming.';
    return {
        title: 'Why the air looks hazy here',
        mechanism: `${readingPhrase} ${categoryPhrase} ` + `Aerosols travel at low altitudes on the prevailing wind — the colored plume on this ` + `layer traces the transport path from the source. Sources are typically deserts, ` + `wildfires, or industrial belts hundreds to thousands of kilometres upwind.`,
        checkNext: [
            {
                label: 'Toggle Wind: follow the flow upwind to find the source region',
                overlay: 'wind'
            }
        ],
        remember: 'This layer is model output (CAMS-style reanalysis), coarser than the wind layer. ' + 'Local air-quality stations are more reliable for ground truth.'
    };
}
const haze_dust_plume = {
    id: 'haze_dust_plume',
    appliesToLayers: [
        'cAQI',
        'pm2p5',
        'pm10',
        'dust'
    ],
    detect: detect$9,
    visual: visual$9,
    content: content$9
};

// Pattern: jet stream.
//
// Visible cue: a long, narrow ribbon of very fast wind on Windy's wind layer
// at upper levels (typically 300h or 250h, the tropopause level where the
// polar/subtropical jets sit).
// Trigger layer: 'wind' at level '300h' or '250h'.
//
// Mechanism: jets form along sharp horizontal temperature gradients near the
// tropopause; thermal-wind acceleration means the bigger the contrast, the
// faster the jet. They steer surface storms downstream and decide what
// weather rolls toward you next.
//
// Detection: active wind level is 300h or 250h, AND jet wind speed > 100 km/h.
function detect$8(facts, ctx) {
    const isUpperLevel = ctx.level === '250h' || ctx.level === '300h' || ctx.level === '200h';
    if (!isUpperLevel) {
        return {
            active: false,
            confidence: 0,
            params: null
        };
    }
    const jet = facts.upper_air['250hPa_jet'];
    const speed = jet.wind_speed_kmh ?? 0;
    const active = speed >= 100;
    let confidence = 0;
    if (speed >= 100) confidence += 0.4;
    if (speed >= 150) confidence += 0.3;
    if (speed >= 200) confidence += 0.2;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            speedKmh: speed,
            directionDeg: jet.wind_direction_deg ?? null,
            level: ctx.level
        }
    };
}
function visual$8(_map, _facts, _params) {
    return ()=>{};
}
function content$8(_facts, p) {
    const speed = Math.round(p.speedKmh).toLocaleString();
    return {
        title: 'Why this band of fast wind is here',
        mechanism: `You're looking at a jet stream — a narrow ribbon of fast wind near the ` + `top of the troposphere, around 10 km altitude (about 30,000 ft). Jets form ` + `along sharp horizontal temperature contrasts in the upper atmosphere, typically ` + `between cold polar air and warmer mid-latitude air. The stronger the contrast, ` + `the faster the jet — about ${speed} km/h here. Jets steer surface storms downstream.`,
        checkNext: [
            {
                label: 'Toggle Wind at surface: see what weather is moving along the jet\'s path',
                overlay: 'wind'
            },
            {
                label: 'Toggle Pressure: surface lows often deepen on the south/equatorward side of fast jet streaks',
                overlay: 'pressure'
            }
        ],
        remember: 'Your surface weather usually arrives from the jet\'s upstream side. ' + 'Watch what is a day or two upwind to anticipate tomorrow.'
    };
}
const jet_stream = {
    id: 'jet_stream',
    appliesToLayers: [
        'wind',
        'gust'
    ],
    detect: detect$8,
    visual: visual$8,
    content: content$8
};

// Pattern: orographic rain — terrain-forced lift wringing out precipitation.
//
// Visible cue: precipitation on the rain / rainAccu / radar layer at a
// location with significant elevation — typically the windward slope of a
// mountain range.
// Trigger layers: 'rain', 'rainAccu', 'radar'.
//
// Mechanism: as wind-driven air hits rising terrain it rises and cools
// adiabatically (~6°C/km dry, ~4°C/km saturated). When it cools to the dew
// point, moisture condenses and falls on the windward slope. The leeward
// side gets the rain shadow — descending air warms and dries.
//
// Detection: elevation > 500m AND precipitation present (forecast > 0.5mm
// OR current > 0.1mm). Confidence steps: 500m → 0.4, 1000m → +0.2,
// 1500m → +0.2, forecast > 5mm → +0.2.
function detect$7(facts, _ctx) {
    const elev = facts.surface.elevation_m ?? 0;
    const currentPrecip = facts.surface.precipitation_mm ?? 0;
    const forecastPrecip = facts.forecast_24h.precip_total_mm ?? 0;
    const highEnough = elev > 500;
    const precipPresent = forecastPrecip > 0.5 || currentPrecip > 0.1;
    const active = highEnough && precipPresent;
    let confidence = 0;
    if (elev > 500) confidence += 0.4;
    if (elev > 1000) confidence += 0.2;
    if (elev > 1500) confidence += 0.2;
    if (forecastPrecip > 5) confidence += 0.2;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            elevationM: Math.round(elev),
            forecastPrecipMm: forecastPrecip,
            windCompass: facts.surface.wind_compass
        }
    };
}
function visual$7(_map, _facts, _params) {
    return ()=>{};
}
function content$7(_facts, p) {
    const elev = p.elevationM.toLocaleString();
    const fromPhrase = p.windCompass ? ` from the ${p.windCompass.toLowerCase()}` : '';
    return {
        title: 'Why terrain is squeezing out this rain',
        mechanism: `You're at about ${elev}m — high enough for orographic lift. ` + `Wind-driven air${fromPhrase} hits the slope, rises, and cools at roughly 6°C per kilometre. ` + `When it cools to the dew point, moisture condenses and falls on the windward side. ` + `The leeward slope gets the rain shadow: descending air warms back up and clouds thin out.`,
        checkNext: [
            {
                label: 'Toggle Wind: perpendicular flow across the ridge drives the strongest enhancement',
                overlay: 'wind'
            }
        ],
        remember: 'This effect is strongest with sustained moist onshore flow. ' + 'Parallel or dry wind produces little orographic rain even at these elevations.'
    };
}
const orographic_rain = {
    id: 'orographic_rain',
    appliesToLayers: [
        'rain',
        'rainAccu',
        'radar'
    ],
    detect: detect$7,
    visual: visual$7,
    content: content$7
};

// Pattern: clouds without rain — radar/satellite mismatch and cloud shield.
//
// Visible cue: cloud cover visible on the satellite, clouds, or cloudtop
// layer (or implied by overcast conditions on radar) where the rain layer
// shows little or nothing.
// Trigger layers: 'radar', 'satellite', 'clouds', 'cloudtop'.
//
// Mechanism: satellite/cloudtop sees cloud TOPS; radar sees hydrometeors
// (raindrops, snowflakes) in the column. They observe different things,
// not the same thing imperfectly. Clouds without rain are common — high
// cirrus too thin to precipitate, OR rain falling but evaporating in dry
// air below cloud base (virga).
//
// Detection: active layer is radar/satellite/clouds/cloudtop, AND cloud
// cover ≥ 60%, AND current/forecast precipitation is negligible.
function detect$6(facts, ctx) {
    const layer = ctx.activeLayer;
    const isCloudLayer = layer === 'clouds' || layer === 'cloudtop';
    if (layer !== 'radar' && layer !== 'satellite' && !isCloudLayer) {
        return {
            active: false,
            confidence: 0,
            params: null
        };
    }
    const clouds = facts.surface.cloud_cover_pct ?? 0;
    const currentPrecip = facts.surface.precipitation_mm ?? 0;
    const forecastPrecip = facts.forecast_24h.precip_total_mm ?? 0;
    const lotsOfClouds = clouds >= 60;
    const noRain = currentPrecip < 0.3 && forecastPrecip < 1.0;
    const active = lotsOfClouds && noRain;
    let confidence = 0;
    if (lotsOfClouds) confidence += 0.4;
    if (clouds >= 85) confidence += 0.2;
    if (noRain) confidence += 0.3;
    if (currentPrecip === 0 && forecastPrecip === 0) confidence += 0.1;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            cloudCoverPct: clouds,
            isOnRadar: layer === 'radar',
            isOnSatellite: layer === 'satellite',
            isOnClouds: isCloudLayer
        }
    };
}
function visual$6(_map, _facts, _params) {
    return ()=>{};
}
function content$6(_facts, p) {
    const clouds = Math.round(p.cloudCoverPct);
    const mechanism = p.isOnClouds ? `Sky cover here is about ${clouds}%. No significant rain is reaching the ground. ` + `The most common explanation is virga: rain falls from cloud base and evaporates ` + `in dry air before it reaches the surface. ` + `High cirrus — too thin or cold to precipitate — is the other main cause.` : `Satellite sees cloud TOPS. Radar sees hydrometeors — raindrops, snowflakes — ` + `in the column. They observe different things, not the same thing imperfectly. ` + `Right here, sky cover is about ${clouds}% but no significant rain is reaching the ground. ` + `Likely explanations: high cirrus too thin or cold to precipitate, OR rain falling ` + `but evaporating in dry air below cloud base — that's called *virga*.`;
    const checkNext = p.isOnRadar ? [
        {
            label: 'Toggle Satellite: see the cloud structure that radar misses entirely',
            overlay: 'satellite'
        },
        {
            label: 'Toggle Rain: see the model forecast — virga shows up there as light or zero',
            overlay: 'rain'
        }
    ] : p.isOnClouds ? [
        {
            label: 'Toggle Radar: confirm no rain is reaching the surface under these clouds',
            overlay: 'radar'
        },
        {
            label: 'Toggle Satellite: see the full cloud structure from above',
            overlay: 'satellite'
        }
    ] : [
        {
            label: 'Toggle Radar: confirm the rain layer is empty under these clouds',
            overlay: 'radar'
        },
        {
            label: 'Toggle Rain: compare with the model forecast for here',
            overlay: 'rain'
        }
    ];
    const remember = p.isOnClouds ? 'Virga is common in dry continental air — rain starts but evaporates before landing. ' + 'Neither the cloud layer nor the radar layer is wrong; they measure different things.' : 'Both layers are observations, but of different things — neither is wrong. ' + 'Disagreements between them often teach you about humidity in the atmosphere.';
    return {
        title: "Why these clouds don't show as rain",
        mechanism,
        checkNext,
        remember
    };
}
const radar_satellite_mismatch = {
    id: 'radar_satellite_mismatch',
    appliesToLayers: [
        'radar',
        'satellite',
        'clouds',
        'cloudtop'
    ],
    detect: detect$6,
    visual: visual$6,
    content: content$6
};

// Pattern: rain in a line (squall / front / convergence zone).
//
// Visible cue: a linear band of rain on Windy's rain or radar layer.
// Trigger layer: 'rain', 'rainAccu', or 'radar'.
//
// Mechanism: linear precipitation marks a convergence boundary — cold front,
// warm front, prefrontal squall line, or sea-breeze front. Air piles up
// along the line, is forced upward, condenses.
//
// Detection: precipitation present (forecast or recent) AND a wind shift in
// the past 24h OR falling pressure (front-passage signatures). We don't try
// to verify "in a line" geometrically from a single-point fetch; the user
// SEES the line on Windy's layer — we just confirm the rain is real and
// frame it as a frontal/convergence story.
function detect$5(facts, _ctx) {
    const fc = facts.forecast_24h.precip_total_mm ?? 0;
    const pst = facts.past_24h.precip_total_mm ?? 0;
    const wShift = Math.abs(facts.past_24h.wind_shift_deg ?? 0);
    const tendency = facts.past_24h.pressure_tendency;
    const currentRain = facts.surface.precipitation_mm ?? 0;
    const hasRain = fc > 0.5 || pst > 0.5 || currentRain > 0.1;
    const active = hasRain;
    let confidence = 0;
    if (hasRain) confidence += 0.35;
    if (fc > 5) confidence += 0.15;
    if (wShift >= 60) confidence += 0.2; // wind shift = front signature
    if (tendency === 'falling') confidence += 0.2;
    if (tendency === 'rising' && pst > 0.5) confidence += 0.1; // post-frontal recovery
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            precipForecastMm: fc,
            precipPastMm: pst,
            windShiftDeg: wShift,
            pressureTendency: tendency
        }
    };
}
function visual$5(_map, _facts, _params) {
    return ()=>{};
}
function content$5(_facts, _p) {
    return {
        title: 'Why rain is forming here',
        mechanism: `If the rain on this layer looks like a line or band, it's most likely ` + `a front or convergence zone — winds from different directions meeting ` + `and pushing air upward. Rising air cools, and any moisture condenses ` + `into clouds and rain. Linear rain is rarely random; it tracks a boundary.`,
        checkNext: [
            {
                label: 'Toggle Wind: look for opposing wind directions across the rain line',
                overlay: 'wind'
            },
            {
                label: 'Toggle Pressure: see if the rain follows a pressure boundary',
                overlay: 'pressure'
            }
        ],
        remember: 'Rain on this layer is model forecast. Switch to Radar to see what is ' + 'currently observed — they often disagree by a few hours of timing.'
    };
}
const rain_in_a_line = {
    id: 'rain_in_a_line',
    appliesToLayers: [
        'rain',
        'rainAccu',
        'radar'
    ],
    detect: detect$5,
    visual: visual$5,
    content: content$5
};

// Pattern: sea breeze — daytime onshore flow driven by land-sea temperature contrast.
//
// Visible cue: moderate wind on the wind/gust layer at a coastal location during
// afternoon hours, blowing from the ocean toward land.
//
// Mechanism: sunlight heats land faster than water. Warm land air rises; cool
// marine air flows in to replace it. The sea-breeze front can trigger afternoon
// convection as it pushes inland.
//
// Detection: ocean within ~55 km (elevation probe), onshore wind direction,
// moderate speed (5–25 km/h), and afternoon local time (11–19 h).
// Confidence weights all four signals.
function angularDiff(a, b) {
    return (a - b + 540) % 360 - 180;
}
function localHourFromUtc(isoString, lonDeg) {
    const utcHour = new Date(isoString).getUTCHours();
    const offsetH = lonDeg / 15;
    return ((utcHour + offsetH) % 24 + 24) % 24;
}
function detect$4(facts, ctx) {
    const { geo, surface, location, generated_at } = facts;
    // Surface wind only — sea breezes don't show up at upper pressure levels.
    const isSurface = ctx.level === 'surface' || ctx.level === '950h';
    if (!isSurface) return {
        active: false,
        confidence: 0,
        params: null
    };
    const oceanBearing = geo.ocean_bearing_deg;
    const windDir = surface.wind_direction_deg;
    const windSpeed = surface.wind_speed_kmh ?? 0;
    const hasOcean = geo.ocean_nearby_compass != null && oceanBearing != null;
    const speedOk = windSpeed >= 5 && windSpeed <= 25;
    // Onshore: wind comes FROM the ocean (wind_direction ≈ bearing to ocean).
    const isOnshore = hasOcean && windDir != null ? Math.abs(angularDiff(windDir, oceanBearing)) < 90 : false;
    const localHour = localHourFromUtc(generated_at, location.lon);
    const isAfternoon = localHour >= 11 && localHour < 19;
    const active = hasOcean && speedOk && isOnshore && isAfternoon;
    let confidence = 0;
    if (hasOcean) confidence += 0.35;
    if (speedOk) confidence += 0.2;
    if (isOnshore) confidence += 0.3;
    if (isAfternoon) confidence += 0.15;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            oceanCompass: geo.ocean_nearby_compass ?? '',
            oceanDistanceKm: geo.ocean_distance_km ?? 0,
            windSpeedKmh: Math.round(windSpeed),
            localHour: Math.round(localHour)
        }
    };
}
function visual$4(_map, _facts, _params) {
    return ()=>{};
}
function compassPhrase(c) {
    const m = {
        N: 'to the north',
        NE: 'to the northeast',
        E: 'to the east',
        SE: 'to the southeast',
        S: 'to the south',
        SW: 'to the southwest',
        W: 'to the west',
        NW: 'to the northwest'
    };
    return m[c] ?? `${c}-ward`;
}
function content$4(_facts, p) {
    const oceanDir = compassPhrase(p.oceanCompass);
    return {
        title: 'Why an onshore breeze develops here',
        mechanism: `Daytime sun heats land faster than water. The warm land air rises and cool marine air flows in to ` + `replace it — a sea breeze. There's ocean ${oceanDir} (~${p.oceanDistanceKm} km), and the wind ` + `is currently blowing onshore at ${p.windSpeedKmh} km/h. The leading edge (the "sea-breeze front") ` + `often triggers afternoon clouds and showers as it pushes inland. Strongest mid-afternoon; ` + `reverses to a weaker land breeze overnight.`,
        checkNext: [
            {
                label: 'Toggle Temperature: confirm the land–sea contrast (warmer land, cooler ocean)',
                overlay: 'temp'
            },
            {
                label: 'Toggle Clouds: sea-breeze fronts can trigger afternoon convection inland',
                overlay: 'clouds'
            }
        ],
        remember: 'This is a diurnal pattern — strongest mid-afternoon, dies after sunset. ' + 'Reverses overnight (land breeze, weaker) when land cools faster than the sea.'
    };
}
const sea_breeze = {
    id: 'sea_breeze',
    appliesToLayers: [
        'wind',
        'gust'
    ],
    detect: detect$4,
    visual: visual$4,
    content: content$4
};

// Pattern: sharp temperature line (front or terrain boundary).
//
// Visible cue: a tight color gradient on Windy's temperature layer over a
// short distance.
// Trigger layer: 'temp'.
//
// Mechanism: sharp temperature lines are usually either fronts (where two
// air masses meet) or terrain effects (coastlines, mountain ridges, urban
// heat edges). Real fronts come with TWO signatures: a temperature change
// AND a wind direction shift across the line. Terrain effects can be sharp
// without a wind shift.
//
// Detection (proxy from single-point fetch): we can't measure the gradient
// directly, but a frontal passage in the past 24h leaves clear traces —
// significant wind shift AND significant temperature change. If both, the
// click is in a frontal zone and the layer's sharp boundary makes sense.
function detect$3(facts, _ctx) {
    const tempChg = facts.past_24h.temp_change_C ?? 0;
    const windShift = Math.abs(facts.past_24h.wind_shift_deg ?? 0);
    const tendency = facts.past_24h.pressure_tendency;
    const significantTempChange = Math.abs(tempChg) >= 4;
    const significantWindShift = windShift >= 60;
    // A front passage has BOTH signatures together.
    const active = significantTempChange && significantWindShift;
    let confidence = 0;
    if (significantTempChange) confidence += 0.35;
    if (Math.abs(tempChg) >= 8) confidence += 0.15;
    if (significantWindShift) confidence += 0.3;
    if (windShift >= 120) confidence += 0.1;
    if (tendency === 'falling' || tendency === 'rising') confidence += 0.1;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            tempChangeC: tempChg,
            windShiftDeg: windShift,
            pressureTendency: tendency
        }
    };
}
function visual$3(_map, _facts, _params) {
    return ()=>{};
}
function content$3(_facts, p) {
    const tempDir = p.tempChangeC > 0 ? 'risen' : 'dropped';
    const tempAbs = Math.abs(p.tempChangeC).toFixed(1);
    const shift = Math.round(p.windShiftDeg);
    return {
        title: 'Why this temperature boundary is here',
        mechanism: `Sharp temperature lines on this layer are almost always fronts (where two air ` + `masses meet) or terrain effects (coasts, mountains, urban heat edges). Real ` + `fronts come with TWO signatures: a temperature change AND a wind direction shift. ` + `Both are showing here — temperature has ${tempDir} ${tempAbs}°C in the past day, ` + `and the wind has shifted about ${shift}°. That's a front signature.`,
        checkNext: [
            {
                label: 'Toggle Wind: see the wind direction shift across the temperature line',
                overlay: 'wind'
            },
            {
                label: 'Toggle Pressure: fronts usually align with a pressure boundary',
                overlay: 'pressure'
            }
        ],
        remember: 'Temperature on this layer is interpolated model output — sharpness can be ' + 'exaggerated near coasts. Confirm a front by looking for the wind-shift signature.'
    };
}
const sharp_temperature_line = {
    id: 'sharp_temperature_line',
    appliesToLayers: [
        'temp'
    ],
    detect: detect$3,
    visual: visual$3,
    content: content$3
};

// Pattern: swell dominating over local wind waves.
//
// Visible cue: significant wave height on Windy's waves/swell layers while
// surface wind is light — the waves aren't from local wind.
// Trigger layers: 'waves', 'swell1', 'swell2'.
//
// Mechanism: swell is generated by distant storms and propagates outward as
// long-period waves. It can travel thousands of kilometres, outlasting and
// outrunning its source. When local wind is calm but waves are big, almost
// all the energy arrived from far away.
//
// Detection: marine data available AND swell_wave_height ≥ 1.0m AND
// surface wind ≤ 20 km/h (ruling out locally driven seas).
// Confidence weights swell height and wind weakness.
function detect$2(facts, _ctx) {
    const m = facts.marine;
    if (!m) return {
        active: false,
        confidence: 0,
        params: null
    };
    const swellH = m.swell_wave_height ?? 0;
    const wind = facts.surface.wind_speed_kmh ?? 999;
    const bigSwell = swellH >= 1.0;
    const lightWind = wind <= 20;
    const active = bigSwell && lightWind;
    let confidence = 0;
    if (bigSwell) confidence += 0.4;
    if (swellH >= 2.0) confidence += 0.2;
    if (swellH >= 3.0) confidence += 0.1;
    if (lightWind) confidence += 0.2;
    if (wind <= 10) confidence += 0.1;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            swellHeightM: Math.round(swellH * 10) / 10,
            swellPeriodS: m.swell_wave_period,
            windSpeedKmh: Math.round(wind)
        }
    };
}
function visual$2(_map, _facts, _params) {
    return ()=>{};
}
function content$2(_facts, p) {
    const swellH = p.swellHeightM.toFixed(1);
    const periodPhrase = p.swellPeriodS != null ? ` with a ${Math.round(p.swellPeriodS)}-second period` : '';
    return {
        title: 'Why there are waves here with little wind',
        mechanism: `The dominant signal here is swell — ${swellH}m${periodPhrase}, ` + `generated by a distant storm rather than local wind. ` + `Swell can travel thousands of kilometres, outlasting and outrunning the storm that created it. ` + `When wind is light but waves are big, the energy you're feeling started somewhere far away.`,
        checkNext: [
            {
                label: 'Toggle Wind: look 1000–3000 km upwind for the source storm',
                overlay: 'wind'
            },
            {
                label: 'Toggle Swell: isolate the long-period swell from local wind chop',
                overlay: 'swell1'
            }
        ],
        remember: "Windy's Waves layer shows significant wave height — wind sea and swell combined. " + 'The Swell sublayer isolates the long-period signal. Individual waves can reach roughly twice the significant height.'
    };
}
const swell_vs_wind = {
    id: 'swell_vs_wind',
    appliesToLayers: [
        'waves',
        'swell1',
        'swell2'
    ],
    detect: detect$2,
    visual: visual$2,
    content: content$2
};

// Pattern: strong wind in a tight pressure gradient.
//
// Visible cue: a region of fast/saturated wind streamlines on Windy's wind
// layer, often along coasts or between adjacent high and low systems.
// Trigger layer: 'wind' (and 'gust', which shares streamlines).
//
// Mechanism: wind speed scales with the pressure gradient — how quickly
// pressure changes across distance. Where isobars pack together, air rushes
// faster from high toward low.
//
// Detection: surface wind ≥ 30 km/h AND regional MSL pressure span ≥ 12 hPa
// across the ±4.5° box. Yields to cyclonic_inflow if a real low (<1010 hPa)
// is within 1500 km — that's a more specific story.
function detect$1(facts, ctx) {
    const isSurfaceLevel = ctx.level === 'surface' || ctx.level === '950h' || ctx.level === '850h';
    if (!isSurfaceLevel) {
        return {
            active: false,
            confidence: 0,
            params: null
        };
    }
    const wind = facts.surface.wind_speed_kmh ?? 0;
    const [pmin, pmax] = facts.synoptic.grid_msl_pressure_hPa_min_max;
    const span = isFinite(pmax - pmin) ? pmax - pmin : 0;
    // If a real low is nearby, defer to cyclonic_inflow — that's the better story.
    const lowDominant = facts.synoptic.nearest_low.distance_km < 1500 && facts.synoptic.nearest_low.pressure_hPa < 1010;
    if (lowDominant) {
        return {
            active: false,
            confidence: 0,
            params: null
        };
    }
    const isStrong = wind >= 30;
    const isTight = span >= 12;
    const active = isStrong && isTight;
    let confidence = 0;
    if (wind >= 30) confidence += 0.25;
    if (wind >= 50) confidence += 0.15;
    if (span >= 12) confidence += 0.3;
    if (span >= 20) confidence += 0.2;
    confidence = Math.min(confidence, 1);
    // The grid box is ~9° (±4.5°) at the equator → ~1000 km. Shrinks toward
    // the poles by cos(lat). Rough is fine; the explanation rounds anyway.
    const cosLat = Math.cos(facts.location.lat * Math.PI / 180);
    const boxSizeKm = Math.round(9 * 111 * Math.max(cosLat, 0.3));
    return {
        active,
        confidence,
        params: {
            windSpeedKmh: wind,
            gustKmh: facts.surface.wind_gust_kmh,
            pressureSpanHPa: Math.round(span * 10) / 10,
            boxSizeKm
        }
    };
}
function visual$1(_map, _facts, _params) {
    return ()=>{};
}
function content$1(_facts, p) {
    const span = p.pressureSpanHPa.toLocaleString();
    const speed = Math.round(p.windSpeedKmh).toLocaleString();
    const boxKm = p.boxSizeKm.toLocaleString();
    return {
        title: 'Why the wind is so strong here',
        mechanism: `Wind speed scales with the pressure gradient — how quickly pressure changes ` + `across distance. The pressure across this region varies by about ${span} hPa ` + `over roughly ${boxKm} km, which is a tight squeeze. Where isobars pack ` + `together, air rushes faster from high pressure toward low. ` + `That's why surface wind here is around ${speed} km/h.`,
        checkNext: [
            {
                label: 'Toggle Pressure: look for closely-spaced contours where the wind is strongest',
                overlay: 'pressure'
            },
            {
                label: 'Toggle Gust: peak gusts run 30–50% higher than sustained wind',
                overlay: 'gust'
            }
        ],
        remember: 'Sustained wind is averaged over ~10 minutes; gusts are short peaks. ' + 'Mountains and rough terrain inflate gusts further.'
    };
}
const tight_gradient = {
    id: 'tight_gradient',
    appliesToLayers: [
        'wind',
        'gust'
    ],
    detect: detect$1,
    visual: visual$1,
    content: content$1
};

// Pattern: gust factor — gusts significantly exceed sustained wind.
//
// Visible cue: the gust layer shows notably higher values than the sustained
// wind layer across the same area.
// Trigger layer: 'gust'.
//
// Mechanism: sustained wind is a ~10-minute average; gusts are short peaks
// punching through that mean. Gust factors ~1.5 are typical at moderate speeds,
// ~1.2 in strong winds. Mountains and rough terrain amplify the factor.
//
// Detection: gust > sustained × 1.4 AND sustained ≥ 5 km/h (ratio is
// unstable at near-calm speeds). Confidence scales with the gust ratio.
function detect(facts, _ctx) {
    const sustained = facts.surface.wind_speed_kmh;
    const gust = facts.surface.wind_gust_kmh;
    if (sustained == null || gust == null || sustained < 5) {
        return {
            active: false,
            confidence: 0,
            params: null
        };
    }
    const ratio = gust / sustained;
    const active = ratio > 1.4;
    let confidence = 0;
    if (ratio > 1.4) confidence += 0.4;
    if (ratio > 1.5) confidence += 0.3;
    if (ratio > 1.7) confidence += 0.3;
    confidence = Math.min(confidence, 1);
    return {
        active,
        confidence,
        params: {
            sustainedKmh: Math.round(sustained),
            gustKmh: Math.round(gust),
            gustFactor: Math.round(ratio * 10) / 10,
            roughTerrain: ratio > 1.6
        }
    };
}
function visual(_map, _facts, _params) {
    return ()=>{};
}
function content(_facts, p) {
    const terrainNote = p.roughTerrain ? ` A factor of ${p.gustFactor} suggests rough terrain or a turbulent boundary layer is inflating the peaks.` : '';
    return {
        title: 'Why gusts are so much stronger than the sustained wind',
        mechanism: `Sustained wind is a ~10-minute average; gusts are short bursts punching through that mean. ` + `Here, sustained is ${p.sustainedKmh} km/h and gusts reach ${p.gustKmh} km/h — ` + `a gust factor of ${p.gustFactor}.${terrainNote} ` + `Eddies, surface friction, and convective mixing all feed the peaks.`,
        checkNext: [
            {
                label: 'Toggle Wind: compare the sustained speed across the same area',
                overlay: 'wind'
            }
        ],
        remember: 'Gust forecasts are noisier than mean wind. Exact peak values are model estimates, not sensor readings.'
    };
}
const wind_gust_factor = {
    id: 'wind_gust_factor',
    appliesToLayers: [
        'gust'
    ],
    detect,
    visual,
    content
};

// Layer-default cards — the "always something" baseline.
//
// When a click on a covered layer doesn't match any specific pattern, we
// fall back to a layer-default card: a brief explanation of what the active
// layer shows + the local data point + cross-layer prompts to find the
// specific patterns.
//
// Same four-beat structure as a pattern card (title / mechanism / check-next
// / remember) so the UI doesn't need a special render path. Same tone (B,
// substantive, no folk-philosophy).
//
// Coverage in v1: wind (also gust), pressure, rain, temp, satellite, radar,
// cape, waves, and air-quality layers (cAQI, pm2p5, pm10, dust).
// Other layers (clouds, cloudtop, visibility) fall through to the
// "this layer not yet supported" message.
const wind_default = (f, _ctx)=>{
    const speed = f.surface.wind_speed_kmh != null ? Math.round(f.surface.wind_speed_kmh) : null;
    const compass = f.surface.wind_compass;
    const speedPhrase = speed != null && compass ? `Surface wind here is about ${speed} km/h from the ${compass.toLowerCase()}.` : 'Surface wind here is light.';
    return {
        title: "What you're seeing",
        mechanism: `Wind is air moving from higher pressure toward lower pressure; the arrows show ` + `direction and the colors show speed. ${speedPhrase} The pattern around you isn't ` + `dominated by a single low-pressure swirl or a sharp pressure squeeze right now — ` + `typical of fair-weather flow.`,
        checkNext: [
            {
                label: 'Toggle Pressure: see the pressure pattern that sets this wind',
                overlay: 'pressure'
            },
            {
                label: 'Click somewhere with visibly curling streamlines for the cyclonic-inflow story',
                overlay: 'wind'
            }
        ],
        remember: 'Surface wind is slowed by friction with land and sea. The same pressure ' + 'gradient drives ~30% faster wind over open water than over rough terrain.'
    };
};
const pressure_default = (f, _ctx)=>{
    const p = f.surface.pressure_msl_hPa;
    const pressurePhrase = p != null ? `Pressure here is about ${Math.round(p)} hPa — ${p > 1015 ? 'a touch above' : p < 1010 ? 'a touch below' : 'right around'} the standard atmosphere of 1013 hPa.` : 'Local pressure data unavailable.';
    return {
        title: "What you're seeing",
        mechanism: `${pressurePhrase} The lines (isobars) trace equal-pressure values; closed loops are ` + `highs and lows; tightly-packed lines mean stronger wind. Air flows from higher pressure ` + `toward lower, deflected by Earth's rotation as it goes.`,
        checkNext: [
            {
                label: 'Toggle Wind: see how the lines correspond to wind speed and direction',
                overlay: 'wind'
            },
            {
                label: 'Click on a closed contour (H or L) for the pattern card that goes with it',
                overlay: 'pressure'
            }
        ],
        remember: 'Values shown are reduced to sea level (MSL), not your actual altitude. ' + 'In mountains the raw pressure is much lower.'
    };
};
const rain_default = (f, _ctx)=>{
    const fc = f.forecast_24h.precip_total_mm ?? 0;
    const expectedPhrase = fc > 0.5 ? `About ${fc.toFixed(1)} mm of rain is forecast here in the next 24 hours.` : 'No significant rain forecast here in the next 24 hours.';
    return {
        title: "What you're seeing",
        mechanism: `${expectedPhrase} Rain forms where air rises — along fronts, above warm surfaces, ` + `against terrain. Where you see a colored band on this layer, there's almost always ` + `a front or convergence behind it. Where it's empty, the air is sinking or stable.`,
        checkNext: [
            {
                label: 'Toggle Wind: see the airflow pattern that determines where rain forms',
                overlay: 'wind'
            },
            {
                label: "Toggle Radar: see what's currently observed (vs forecast on this layer)",
                overlay: 'radar'
            }
        ],
        remember: 'This layer is model forecast. Switch to Radar for actual current precipitation — ' + 'the two often disagree by a few hours of timing.'
    };
};
const temp_default = (f, _ctx)=>{
    const t = f.surface.temperature_C;
    const tempPhrase = t != null ? `Surface temperature here is about ${Math.round(t)}°C.` : 'Local temperature data unavailable.';
    return {
        title: "What you're seeing",
        mechanism: `${tempPhrase} The colors smoothly grade from cold to warm, but real-world ` + `boundaries — fronts, coasts, mountains — produce sharper transitions. Near coasts ` + `the contrast between land and sea drives sea breezes; over mountains, temperature ` + `drops with altitude (~6°C per kilometre).`,
        checkNext: [
            {
                label: 'Toggle Wind: a real front comes with both a temperature change AND a wind shift',
                overlay: 'wind'
            },
            {
                label: 'Click on a sharp temperature transition for the front-or-terrain card',
                overlay: 'temp'
            }
        ],
        remember: 'Surface temperature on this layer is interpolated model output. ' + 'Real fronts come with both a temperature change AND a wind shift — both signatures ' + 'together confirm a front; either alone could be terrain.'
    };
};
const satellite_default = (f, _ctx)=>{
    const c = f.surface.cloud_cover_pct;
    const cloudPhrase = c != null ? `Local cloud cover is about ${Math.round(c)}%.` : 'Local cloud-cover data unavailable.';
    return {
        title: "What you're seeing",
        mechanism: `The satellite layer shows actual cloud structure as observed from space — not a ` + `forecast. Brighter, whiter areas are thicker or higher clouds; darker patches show ` + `fewer clouds or clearer sky. ${cloudPhrase}`,
        checkNext: [
            {
                label: 'Toggle Radar: compare with currently observed rain — clouds without rain are common',
                overlay: 'radar'
            },
            {
                label: "Toggle Rain: compare with the model's forecast",
                overlay: 'rain'
            }
        ],
        remember: 'Satellite shows cloud TOPS. Radar shows precipitation in the column. They are ' + 'complementary observations, not the same thing — disagreements are common and informative.'
    };
};
const cape_default = (f, _ctx)=>{
    const cape = f.instability.cape_jkg;
    const capePhrase = cape != null ? `CAPE here is ${Math.round(cape)} J/kg — ${cape < 300 ? 'very low, indicating a stable atmosphere' : 'low enough that thunderstorm development is unlikely'}.` : 'Local CAPE data is unavailable here.';
    return {
        title: "What you're seeing",
        mechanism: `${capePhrase} CAPE (Convective Available Potential Energy) is the fuel a storm needs: ` + `energy a rising air parcel could tap if pushed high enough to escape its environment. ` + `Low CAPE means even a trigger — a front, sea breeze, or terrain — won't produce ` + `much lift. The atmosphere just isn't loaded.`,
        checkNext: [
            {
                label: 'Toggle Wind: look for a front or convergence line that could act as a trigger',
                overlay: 'wind'
            },
            {
                label: "Toggle Radar: confirm the sky is quiet",
                overlay: 'radar'
            }
        ],
        remember: 'CAPE peaks in the afternoon when surface heating is strongest. Re-check later ' + 'in the day — values can double between morning and early afternoon.'
    };
};
const waves_default = (f, _ctx)=>{
    const m = f.marine;
    const swellH = m?.swell_wave_height;
    const windH = m?.wind_wave_height;
    let localPhrase;
    if (swellH != null && windH != null) {
        localPhrase = `Local swell is ${swellH.toFixed(1)}m with ${windH.toFixed(1)}m of wind chop on top.`;
    } else if (swellH != null) {
        localPhrase = `Local swell height here is ${swellH.toFixed(1)}m.`;
    } else if (windH != null) {
        localPhrase = `Local wind-wave height here is ${windH.toFixed(1)}m.`;
    } else {
        localPhrase = 'Local wave data is unavailable for this point.';
    }
    return {
        title: "What you're seeing",
        mechanism: `This layer shows significant wave height — the average of the highest third of waves at each point. ` + `It combines local wind chop with swell arriving from distant storms, sometimes thousands of kilometres away. ` + localPhrase,
        checkNext: [
            {
                label: 'Toggle Wind: the wave pattern follows the wind trajectory nearby and upwind',
                overlay: 'wind'
            },
            {
                label: 'Toggle Swell: see the long-period swell component separately',
                overlay: 'swell1'
            }
        ],
        remember: 'Significant wave height is a statistical average — individual waves can reach roughly ' + 'twice that value. Wave models are less reliable than wind models.'
    };
};
const air_quality_default = (f, _ctx)=>{
    const pm2 = f.air_quality.pm2_5;
    const pm10 = f.air_quality.pm10;
    const pm2Str = pm2 != null ? `${Math.round(pm2)} µg/m³` : null;
    const pm10Str = pm10 != null ? `${Math.round(pm10)} µg/m³` : null;
    const readingPhrase = pm2Str != null ? `PM2.5 here is ${pm2Str}${pm10Str != null ? ` and PM10 is ${pm10Str}` : ''} — below the levels that flag a plume.` : 'Local particulate data is unavailable here.';
    return {
        title: "What you're seeing",
        mechanism: `${readingPhrase} These layers show airborne particulate concentration, ` + `modeled from meteorology and emission inventories. PM2.5 is fine particles small ` + `enough to penetrate the lungs; PM10 adds coarser dust and pollen. ` + `When a plume is present upwind, concentrations spike along the transport path.`,
        checkNext: [
            {
                label: 'Toggle Wind: the air-quality pattern here follows the low-level wind trajectory',
                overlay: 'wind'
            }
        ],
        remember: 'These layers are model output, not sensor readings. Actual conditions may differ — ' + 'especially near local sources like wildfires or industrial sites.'
    };
};
const LAYER_DEFAULTS = {
    wind: wind_default,
    gust: wind_default,
    pressure: pressure_default,
    rain: rain_default,
    rainAccu: rain_default,
    radar: rain_default,
    temp: temp_default,
    satellite: satellite_default,
    cape: cape_default,
    waves: waves_default,
    swell1: waves_default,
    swell2: waves_default,
    cAQI: air_quality_default,
    pm2p5: air_quality_default,
    pm10: air_quality_default,
    dust: air_quality_default
};
function getLayerDefault(layer, facts, ctx) {
    const fn = LAYER_DEFAULTS[layer];
    return fn ? fn(facts, ctx) : null;
}
function getDefaultedLayers() {
    return Object.keys(LAYER_DEFAULTS);
}

// Pattern registry + layer-aware dispatcher + layer defaults.
//
// Detection is gated by:
//   1. The currently-active Windy overlay (`store.get('overlay')`)
//   2. The active wind level (`store.get('level')`) for wind-layer patterns
//
// Resolution order at click time:
//   1. Run all patterns whose appliesToLayers matches the active overlay.
//      Each detect() additionally gates on level / sub-conditions.
//      Highest-confidence active match wins.
//   2. If no pattern fired but the active layer has a default, render the
//      default card ("Wind right here", "Pressure right here", etc.).
//   3. Otherwise show the "layer not yet supported" fallback in the UI.
const MODULES = [
    cyclonic_inflow,
    jet_stream,
    tight_gradient,
    rain_in_a_line,
    cape_no_storms,
    radar_satellite_mismatch,
    sharp_temperature_line,
    haze_dust_plume,
    wind_gust_factor,
    orographic_rain,
    swell_vs_wind,
    sea_breeze
];
function pickPattern(ctx, facts) {
    let best = {
        module: null,
        confidence: 0,
        params: null
    };
    for (const mod of MODULES){
        if (!mod.appliesToLayers.includes(ctx.activeLayer)) continue;
        const r = mod.detect(facts, ctx);
        if (r.active && r.confidence > best.confidence) {
            best = {
                module: mod,
                confidence: r.confidence,
                params: r.params
            };
        }
    }
    return best;
}
// Set of overlays where at least one pattern is currently shipped.
function getSupportedLayers() {
    const set = new Set();
    for (const mod of MODULES){
        for (const layer of mod.appliesToLayers)set.add(layer);
    }
    return Array.from(set);
}
// Order shown to user in the intro state.
const CATALOG = [
    {
        id: 'cyclonic_inflow',
        title: 'Wind curling around a low',
        layerHint: 'Wind layer (surface)'
    },
    {
        id: 'tight_gradient',
        title: 'Strong wind in a tight pressure gradient',
        layerHint: 'Wind layer (surface)'
    },
    {
        id: 'jet_stream',
        title: 'Jet stream',
        layerHint: 'Wind layer at 250h or 300h'
    },
    {
        id: 'rain_in_a_line',
        title: 'Rain in a line (front / squall)',
        layerHint: 'Rain or Radar layer'
    },
    {
        id: 'cape_no_storms',
        title: 'CAPE without storms (capped instability)',
        layerHint: 'CAPE layer'
    },
    {
        id: 'radar_satellite_mismatch',
        title: 'Clouds without rain (virga, cirrus, cloud shield)',
        layerHint: 'Radar, Satellite, or Cloud layer'
    },
    {
        id: 'sharp_temperature_line',
        title: 'Sharp temperature boundary (front)',
        layerHint: 'Temperature layer'
    },
    {
        id: 'haze_dust_plume',
        title: 'Haze or dust plume',
        layerHint: 'Air quality layer (cAQI, PM2.5, PM10, dust)'
    },
    {
        id: 'wind_gust_factor',
        title: 'High gust factor (gusts >> sustained)',
        layerHint: 'Gust layer'
    },
    {
        id: 'orographic_rain',
        title: 'Orographic rain & rain shadow',
        layerHint: 'Rain layer (elevated terrain)'
    },
    {
        id: 'swell_vs_wind',
        title: 'Swell vs wind waves (distant storm energy)',
        layerHint: 'Waves or Swell layer'
    },
    {
        id: 'sea_breeze',
        title: 'Sea breeze (afternoon onshore flow)',
        layerHint: 'Wind or Gust layer (coastal, afternoon)'
    }
];

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1esqg4j", ".ww-header.plugin__title.svelte-1esqg4j.svelte-1esqg4j{display:flex;align-items:center}.ww-header-mark.svelte-1esqg4j.svelte-1esqg4j{font-size:0.98em;font-weight:500;letter-spacing:0.22em;text-transform:uppercase;opacity:0.92}.ww-header-rule.svelte-1esqg4j.svelte-1esqg4j{height:1px;margin:0.55em 0 1.1em;background:rgba(127, 127, 127, 0.22)}.ww-state.svelte-1esqg4j.svelte-1esqg4j,.ww-card.svelte-1esqg4j.svelte-1esqg4j{padding:0.25em 0 1.25em}.ww-state.svelte-1esqg4j p.svelte-1esqg4j,.ww-card-mechanism.svelte-1esqg4j.svelte-1esqg4j{line-height:1.6;margin:0 0 0.7em}.ww-state.svelte-1esqg4j p.svelte-1esqg4j{font-size:0.95em}.ww-meta.svelte-1esqg4j.svelte-1esqg4j,.ww-coords.svelte-1esqg4j.svelte-1esqg4j,.ww-section-label.svelte-1esqg4j.svelte-1esqg4j{font-size:0.7em;text-transform:uppercase;letter-spacing:0.08em;font-feature-settings:'tnum';opacity:0.55}.ww-meta.svelte-1esqg4j.svelte-1esqg4j{margin-bottom:0.7em}.ww-meta.svelte-1esqg4j .ww-meta-sep.svelte-1esqg4j{margin:0 0.35em;opacity:0.5}.ww-meta.svelte-1esqg4j .ww-meta-layer.svelte-1esqg4j{opacity:1}.ww-coords.svelte-1esqg4j.svelte-1esqg4j{margin-bottom:0.5em}.ww-section-label.svelte-1esqg4j.svelte-1esqg4j{margin-bottom:0.55em;font-weight:600;opacity:0.6}.ww-card.svelte-1esqg4j.svelte-1esqg4j{animation:svelte-1esqg4j-ww-fade-in 0.3s ease-out}.ww-card-title.svelte-1esqg4j.svelte-1esqg4j{margin:0 0 0.85em;font-size:1.3em;font-weight:600;line-height:1.3;letter-spacing:-0.005em}.ww-card-mechanism.svelte-1esqg4j.svelte-1esqg4j{margin:0 0 1.4em;font-size:0.97em}.ww-card-section.svelte-1esqg4j.svelte-1esqg4j{margin-bottom:1.4em}.ww-toggle-button.svelte-1esqg4j.svelte-1esqg4j{display:flex;align-items:flex-start;gap:0.55em;width:100%;margin:0 0 0.45em;padding:0.75em 0.95em;background:rgba(127, 127, 127, 0.1);border:1px solid rgba(127, 127, 127, 0.18);border-radius:0.55em;font-family:inherit;font-size:0.92em;color:inherit;text-align:left;cursor:pointer;line-height:1.45;transition:background 0.15s, border-color 0.15s, transform 0.05s}.ww-toggle-button.svelte-1esqg4j.svelte-1esqg4j:hover{background:rgba(127, 127, 127, 0.18);border-color:rgba(127, 127, 127, 0.32)}.ww-toggle-button.svelte-1esqg4j.svelte-1esqg4j:active{background:rgba(127, 127, 127, 0.25);transform:translateY(0.5px)}.ww-toggle-button.svelte-1esqg4j .ww-toggle-arrow.svelte-1esqg4j{flex-shrink:0;font-weight:700;opacity:0.7}.ww-toggle-button.svelte-1esqg4j .ww-toggle-text.svelte-1esqg4j{flex:1}.ww-card-remember.svelte-1esqg4j p.svelte-1esqg4j{margin:0;font-size:0.86em;line-height:1.55;font-style:italic;opacity:0.65}.ww-intro-instruction.svelte-1esqg4j.svelte-1esqg4j{margin:0 0 1em;font-size:0.95em;opacity:0.6}.ww-intro-instruction.svelte-1esqg4j em.svelte-1esqg4j{font-style:italic}.ww-state--intro.svelte-1esqg4j .ww-intro-hint.svelte-1esqg4j{margin-top:0.85em;padding:0.85em 1em;background:rgba(127, 127, 127, 0.1);border:1px solid rgba(127, 127, 127, 0.18);border-radius:0.55em;font-size:0.9em;line-height:1.55}.ww-state--intro.svelte-1esqg4j .ww-intro-hint .ww-intro-hint-label.svelte-1esqg4j{font-size:0.78em;text-transform:uppercase;letter-spacing:0.08em;opacity:0.6;margin-bottom:0.55em;font-weight:600}.ww-state--intro.svelte-1esqg4j .ww-intro-hint ul.svelte-1esqg4j{margin:0;padding:0;list-style:none}.ww-state--intro.svelte-1esqg4j .ww-intro-hint li.svelte-1esqg4j{margin:0 0 0.35em;line-height:1.5}.ww-state--intro.svelte-1esqg4j .ww-intro-hint .ww-intro-layer.svelte-1esqg4j{opacity:0.65;font-size:0.92em}.ww-state--loading.svelte-1esqg4j p.svelte-1esqg4j{font-style:italic;opacity:0.65}.ww-state--error.svelte-1esqg4j .ww-error-help.svelte-1esqg4j{font-size:0.92em;margin-bottom:0.85em;opacity:0.8}.ww-state--error.svelte-1esqg4j .ww-error-details.svelte-1esqg4j{margin-top:0.4em;font-size:0.8em;opacity:0.55}.ww-state--error.svelte-1esqg4j .ww-error-details summary.svelte-1esqg4j{cursor:pointer;user-select:none;text-transform:uppercase;letter-spacing:0.06em;font-size:0.85em}.ww-state--error.svelte-1esqg4j .ww-error-details pre.svelte-1esqg4j{margin:0.55em 0 0;padding:0.5em 0.7em;background:rgba(127, 127, 127, 0.1);border-radius:0.35em;font-family:ui-monospace, 'SF Mono', Menlo, monospace;font-size:0.85em;line-height:1.45;white-space:pre-wrap;word-break:break-all;overflow-x:auto}.ww-state--fallback.svelte-1esqg4j .ww-fallback-detail.svelte-1esqg4j{margin-top:0.6em;font-size:0.88em;line-height:1.55;opacity:0.7}@keyframes svelte-1esqg4j-ww-fade-in{from{opacity:0;transform:translateY(2px)}to{opacity:1;transform:translateY(0)}}");
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[21] = list[i];
	return child_ctx;
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[18] = list[i];
	return child_ctx;
}

// (86:4) {:else}
function create_else_block_1(ctx) {
	let div2;
	let p_1;
	let t1;
	let div1;
	let div0;
	let t3;
	let ul;
	let each_value_1 = ensure_array_like(CATALOG);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			div2 = element("div");
			p_1 = element("p");
			p_1.innerHTML = `<em class="svelte-1esqg4j">click any spot on any layer</em>`;
			t1 = space();
			div1 = element("div");
			div0 = element("div");
			div0.textContent = "Patterns I recognise so far:";
			t3 = space();
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(p_1, "class", "ww-intro-instruction svelte-1esqg4j");
			attr(div0, "class", "ww-intro-hint-label svelte-1esqg4j");
			attr(ul, "class", "svelte-1esqg4j");
			attr(div1, "class", "ww-intro-hint svelte-1esqg4j");
			attr(div2, "class", "ww-state ww-state--intro svelte-1esqg4j");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, p_1);
			append(div2, t1);
			append(div2, div1);
			append(div1, div0);
			append(div1, t3);
			append(div1, ul);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (62:32) 
function create_if_block_3(ctx) {
	let div1;
	let div0;
	let t0_value = fmtCoords(/*facts*/ ctx[1].location) + "";
	let t0;
	let t1;

	function select_block_type_1(ctx, dirty) {
		if (/*currentLayerSupported*/ ctx[4]) return create_if_block_4;
		return create_else_block;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			if_block.c();
			attr(div0, "class", "ww-coords svelte-1esqg4j");
			attr(div1, "class", "ww-state ww-state--fallback svelte-1esqg4j");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, t0);
			append(div1, t1);
			if_block.m(div1, null);
		},
		p(ctx, dirty) {
			if (dirty & /*facts*/ 2 && t0_value !== (t0_value = fmtCoords(/*facts*/ ctx[1].location) + "")) set_data(t0, t0_value);

			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div1, null);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if_block.d();
		}
	};
}

// (31:31) 
function create_if_block_2(ctx) {
	let div5;
	let div0;
	let t0_value = fmtCoords(/*pattern*/ ctx[5].location) + "";
	let t0;
	let t1;
	let span0;
	let t3;
	let span1;
	let t4_value = layerLabel(/*pattern*/ ctx[5].layer) + "";
	let t4;
	let t5;
	let t6;
	let h2;
	let t7_value = /*pattern*/ ctx[5].card.title + "";
	let t7;
	let t8;
	let p0;
	let t9_value = /*pattern*/ ctx[5].card.mechanism + "";
	let t9;
	let t10;
	let div2;
	let div1;
	let t12;
	let t13;
	let div4;
	let div3;
	let t15;
	let p1;
	let t16_value = /*pattern*/ ctx[5].card.remember + "";
	let t16;
	let each_value = ensure_array_like(/*pattern*/ ctx[5].card.checkNext);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div5 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			span0 = element("span");
			span0.textContent = "·";
			t3 = space();
			span1 = element("span");
			t4 = text(t4_value);
			t5 = text(" layer");
			t6 = space();
			h2 = element("h2");
			t7 = text(t7_value);
			t8 = space();
			p0 = element("p");
			t9 = text(t9_value);
			t10 = space();
			div2 = element("div");
			div1 = element("div");
			div1.textContent = "Check next";
			t12 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t13 = space();
			div4 = element("div");
			div3 = element("div");
			div3.textContent = "Remember";
			t15 = space();
			p1 = element("p");
			t16 = text(t16_value);
			attr(span0, "class", "ww-meta-sep svelte-1esqg4j");
			attr(span1, "class", "ww-meta-layer svelte-1esqg4j");
			attr(div0, "class", "ww-meta svelte-1esqg4j");
			attr(h2, "class", "ww-card-title svelte-1esqg4j");
			attr(p0, "class", "ww-card-mechanism svelte-1esqg4j");
			attr(div1, "class", "ww-section-label svelte-1esqg4j");
			attr(div2, "class", "ww-card-section svelte-1esqg4j");
			attr(div3, "class", "ww-section-label svelte-1esqg4j");
			attr(p1, "class", "svelte-1esqg4j");
			attr(div4, "class", "ww-card-section ww-card-remember svelte-1esqg4j");
			attr(div5, "class", "ww-card svelte-1esqg4j");
		},
		m(target, anchor) {
			insert(target, div5, anchor);
			append(div5, div0);
			append(div0, t0);
			append(div0, t1);
			append(div0, span0);
			append(div0, t3);
			append(div0, span1);
			append(span1, t4);
			append(span1, t5);
			append(div5, t6);
			append(div5, h2);
			append(h2, t7);
			append(div5, t8);
			append(div5, p0);
			append(p0, t9);
			append(div5, t10);
			append(div5, div2);
			append(div2, div1);
			append(div2, t12);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div2, null);
				}
			}

			append(div5, t13);
			append(div5, div4);
			append(div4, div3);
			append(div4, t15);
			append(div4, p1);
			append(p1, t16);
		},
		p(ctx, dirty) {
			if (dirty & /*pattern*/ 32 && t0_value !== (t0_value = fmtCoords(/*pattern*/ ctx[5].location) + "")) set_data(t0, t0_value);
			if (dirty & /*pattern*/ 32 && t4_value !== (t4_value = layerLabel(/*pattern*/ ctx[5].layer) + "")) set_data(t4, t4_value);
			if (dirty & /*pattern*/ 32 && t7_value !== (t7_value = /*pattern*/ ctx[5].card.title + "")) set_data(t7, t7_value);
			if (dirty & /*pattern*/ 32 && t9_value !== (t9_value = /*pattern*/ ctx[5].card.mechanism + "")) set_data(t9, t9_value);

			if (dirty & /*switchLayer, pattern*/ 160) {
				each_value = ensure_array_like(/*pattern*/ ctx[5].card.checkNext);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div2, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty & /*pattern*/ 32 && t16_value !== (t16_value = /*pattern*/ ctx[5].card.remember + "")) set_data(t16, t16_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div5);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (27:24) 
function create_if_block_1(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.innerHTML = `<p class="svelte-1esqg4j">Reading the sky…</p>`;
			attr(div, "class", "ww-state ww-state--loading svelte-1esqg4j");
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

// (14:4) {#if error}
function create_if_block(ctx) {
	let div;
	let p0;
	let t1;
	let p1;
	let t3;
	let details;
	let summary;
	let t5;
	let pre;
	let t6;

	return {
		c() {
			div = element("div");
			p0 = element("p");
			p0.textContent = "Couldn't read the sky just now.";
			t1 = space();
			p1 = element("p");
			p1.textContent = "A weather data request didn't come back. Open-Meteo (the source) sometimes\n                rate-limits rapid clicks on the free tier. Try clicking somewhere else, or\n                wait a moment and try again.";
			t3 = space();
			details = element("details");
			summary = element("summary");
			summary.textContent = "technical detail";
			t5 = space();
			pre = element("pre");
			t6 = text(/*error*/ ctx[2]);
			attr(p0, "class", "svelte-1esqg4j");
			attr(p1, "class", "ww-error-help svelte-1esqg4j");
			attr(summary, "class", "svelte-1esqg4j");
			attr(pre, "class", "svelte-1esqg4j");
			attr(details, "class", "ww-error-details svelte-1esqg4j");
			attr(div, "class", "ww-state ww-state--error svelte-1esqg4j");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, p0);
			append(div, t1);
			append(div, p1);
			append(div, t3);
			append(div, details);
			append(details, summary);
			append(details, t5);
			append(details, pre);
			append(pre, t6);
		},
		p(ctx, dirty) {
			if (dirty & /*error*/ 4) set_data(t6, /*error*/ ctx[2]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (92:20) {#each CATALOG as p}
function create_each_block_1(ctx) {
	let li;
	let strong;
	let t1;
	let span;

	return {
		c() {
			li = element("li");
			strong = element("strong");
			strong.textContent = `${/*p*/ ctx[21].title}`;
			t1 = space();
			span = element("span");
			span.textContent = `— ${/*p*/ ctx[21].layerHint}`;
			attr(span, "class", "ww-intro-layer svelte-1esqg4j");
			attr(li, "class", "svelte-1esqg4j");
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, strong);
			append(li, t1);
			append(li, span);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (73:12) {:else}
function create_else_block(ctx) {
	let p0;
	let t0;
	let t1_value = layerLabel(/*currentLayer*/ ctx[3]) + "";
	let t1;
	let t2;
	let t3;
	let p1;

	return {
		c() {
			p0 = element("p");
			t0 = text("The ");
			t1 = text(t1_value);
			t2 = text(" layer isn't covered yet.");
			t3 = space();
			p1 = element("p");

			p1.innerHTML = `I&#39;ll know what to say about waves, dust, air quality, and the rest in
                    upcoming phases. For now the covered layers are <strong>Wind</strong>,
                    <strong>Pressure</strong>, <strong>Rain</strong>, <strong>Radar</strong>,
                    <strong>Temperature</strong>, <strong>Satellite</strong>, and <strong>CAPE</strong> —
                    switch to one of those and try again.`;

			attr(p0, "class", "svelte-1esqg4j");
			attr(p1, "class", "ww-fallback-detail svelte-1esqg4j");
		},
		m(target, anchor) {
			insert(target, p0, anchor);
			append(p0, t0);
			append(p0, t1);
			append(p0, t2);
			insert(target, t3, anchor);
			insert(target, p1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*currentLayer*/ 8 && t1_value !== (t1_value = layerLabel(/*currentLayer*/ ctx[3]) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p0);
				detach(t3);
				detach(p1);
			}
		}
	};
}

// (65:12) {#if currentLayerSupported}
function create_if_block_4(ctx) {
	let p0;
	let t0;
	let t1_value = layerLabel(/*currentLayer*/ ctx[3]) + "";
	let t1;
	let t2;
	let t3;
	let p1;

	return {
		c() {
			p0 = element("p");
			t0 = text("No matching pattern at this click on the ");
			t1 = text(t1_value);
			t2 = text(" layer.");
			t3 = space();
			p1 = element("p");
			p1.textContent = "Try a region with a visible swirl in the wind streamlines — that's where the\n                    \"wind curling around a low\" pattern fires.";
			attr(p0, "class", "svelte-1esqg4j");
			attr(p1, "class", "ww-fallback-detail svelte-1esqg4j");
		},
		m(target, anchor) {
			insert(target, p0, anchor);
			append(p0, t0);
			append(p0, t1);
			append(p0, t2);
			insert(target, t3, anchor);
			insert(target, p1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*currentLayer*/ 8 && t1_value !== (t1_value = layerLabel(/*currentLayer*/ ctx[3]) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p0);
				detach(t3);
				detach(p1);
			}
		}
	};
}

// (45:16) {#each pattern.card.checkNext as cn}
function create_each_block(ctx) {
	let button;
	let span0;
	let t1;
	let span1;
	let t2_value = /*cn*/ ctx[18].label + "";
	let t2;
	let t3;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[10](/*cn*/ ctx[18]);
	}

	return {
		c() {
			button = element("button");
			span0 = element("span");
			span0.textContent = "→";
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			attr(span0, "class", "ww-toggle-arrow svelte-1esqg4j");
			attr(span1, "class", "ww-toggle-text svelte-1esqg4j");
			attr(button, "class", "ww-toggle-button svelte-1esqg4j");
			attr(button, "type", "button");
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(button, t1);
			append(button, span1);
			append(span1, t2);
			append(button, t3);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*pattern*/ 32 && t2_value !== (t2_value = /*cn*/ ctx[18].label + "")) set_data(t2, t2_value);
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t3;
	let div2;
	let t4;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*error*/ ctx[2]) return create_if_block;
		if (/*isLoading*/ ctx[0]) return create_if_block_1;
		if (/*pattern*/ ctx[5] && /*facts*/ ctx[1]) return create_if_block_2;
		if (/*facts*/ ctx[1] && !/*pattern*/ ctx[5]) return create_if_block_3;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[6]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.innerHTML = `<span class="ww-header-mark svelte-1esqg4j">WEATHER · WHY</span>`;
			t3 = space();
			div2 = element("div");
			t4 = space();
			if_block.c();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back ww-header svelte-1esqg4j");
			attr(div2, "class", "ww-header-rule svelte-1esqg4j");
			attr(section, "class", "plugin__content ww-content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, div2);
			append(section, t4);
			if_block.m(section, null);

			if (!mounted) {
				dispose = listen(div1, "click", /*click_handler*/ ctx[9]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(section, null);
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

			if_block.d();
			mounted = false;
			dispose();
		}
	};
}

function fmtCoords(loc) {
	return `${loc.lat.toFixed(2)}°, ${loc.lon.toFixed(2)}°`;
}

function layerLabel(o) {
	if (!o) return '';

	const labels = {
		wind: 'Wind',
		gust: 'Gust',
		rain: 'Rain',
		rainAccu: 'Rain Accum.',
		radar: 'Radar',
		satellite: 'Satellite',
		pressure: 'Pressure',
		temp: 'Temperature',
		clouds: 'Clouds',
		cloudtop: 'Cloud Tops',
		cape: 'CAPE',
		waves: 'Waves',
		swell1: 'Swell 1',
		swell2: 'Swell 2',
		cAQI: 'Air Quality',
		pm2p5: 'PM2.5',
		pm10: 'PM10',
		dust: 'Dust',
		visibility: 'Visibility'
	};

	return labels[o] ?? o;
}

function instance($$self, $$props, $$invalidate) {
	const { name, title } = config;
	const supportedLayers = getSupportedLayers();
	const defaultedLayers = getDefaultedLayers();
	const coveredLayers = new Set([...supportedLayers, ...defaultedLayers]);
	let isLoading = false;
	let facts = null;
	let error = null;
	let currentLayer = 'wind';
	let currentLayerSupported = true;
	let pattern = null;
	let visualCleanup = null;
	let inflight = null;

	async function runFlow(loc) {
		if (inflight) {
			inflight.abort();
			inflight = null;
		}

		if (visualCleanup) {
			visualCleanup();
			visualCleanup = null;
		}

		$$invalidate(0, isLoading = true);
		$$invalidate(2, error = null);
		$$invalidate(1, facts = null);
		$$invalidate(5, pattern = null);
		$$invalidate(3, currentLayer = store.get('overlay') ?? 'wind');
		$$invalidate(4, currentLayerSupported = coveredLayers.has(currentLayer));
		const level = store.get('level') ?? 'surface';
		const ctx = { activeLayer: currentLayer, level };
		const ac = new AbortController();
		inflight = ac;

		try {
			const f = await fetchFacts(loc.lat, loc.lon, ac.signal);
			$$invalidate(1, facts = f);
			const result = pickPattern(ctx, f);

			if (result.module) {
				const card = result.module.content(f, result.params);
				const cleanup = result.module.visual(map, f, result.params);

				$$invalidate(5, pattern = {
					id: result.module.id,
					location: f.location,
					layer: currentLayer,
					card
				});

				visualCleanup = cleanup;
			} else {
				const defaultCard = getLayerDefault(currentLayer, f, ctx);

				if (defaultCard) {
					$$invalidate(5, pattern = {
						id: 'layer_default',
						location: f.location,
						layer: currentLayer,
						card: defaultCard
					});
				}
			}

			setUrl(name, { lat: loc.lat, lon: loc.lon });
		} catch(e) {
			if (e?.name === 'AbortError') return;
			$$invalidate(2, error = e?.message ?? String(e));
		} finally {
			if (inflight === ac) inflight = null;
			$$invalidate(0, isLoading = false);
		}
	}

	function switchLayer(overlay) {
		store.set('overlay', overlay);
	}

	const onopen = params => {
		if (params && typeof params.lat === 'number' && typeof params.lon === 'number') {
			runFlow(params);
		}
	};

	onMount(() => {
		singleclick.on(name, runFlow);
	});

	onDestroy(() => {
		if (inflight) {
			inflight.abort();
			inflight = null;
		}

		if (visualCleanup) {
			visualCleanup();
			visualCleanup = null;
		}

		singleclick.off(name, runFlow);
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_1 = cn => switchLayer(cn.overlay);

	return [
		isLoading,
		facts,
		error,
		currentLayer,
		currentLayerSupported,
		pattern,
		title,
		switchLayer,
		onopen,
		click_handler,
		click_handler_1
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 8 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[8];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
