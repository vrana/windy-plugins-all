const __pluginConfig =  {
  "name": "windy-plugin-humidity-forecast",
  "version": "0.1.12",
  "icon": "💧",
  "title": "Humidity Forecast",
  "description": "Hourly, 3-hour, and daily high/low humidity forecasts with temperature and dew point.",
  "author": "markkn",
  "repository": "https://github.com/markkn/windy-plugin-humidity-forecast",
  "desktopUI": "rhpane",
  "desktopWidth": 560,
  "mobileUI": "fullscreen",
  "routerPath": "/humidity-forecast/:lat?/:lon?",
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "private": false,
  "built": 1790967286986,
  "builtReadable": "2026-10-02T18:54:46.986Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { getPointForecastData, getTimezoneInfo } from '@windy/fetch';
const { getPointForecastData, getTimezoneInfo } = W.fetch;

// transformCode: import { setUrl } from '@windy/location';
const { setUrl } = W.location;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;

// transformCode: import * as picker from '@windy/picker';
const picker = W.picker;

// transformCode: import { get } from '@windy/reverseName';
const { get } = W.reverseName;

// transformCode: import { isDesktopOrTablet } from '@windy/rootScope';
const { isDesktopOrTablet } = W.rootScope;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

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
function set_input_value(input, value) {
	input.value = value == null ? '' : value;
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

/** @returns {Promise<void>} */
function tick() {
	schedule_update();
	return resolved_promise;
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
    name: 'windy-plugin-humidity-forecast',
    title: 'Humidity Forecast'};

const coordinate = (value)=>{
    if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
};
/** Accept route/map coordinates, including longitudes in another wrapped map world. */ const parseLatLon = (value)=>{
    if (!value || typeof value !== 'object') return null;
    const candidate = value;
    const lat = coordinate(candidate.lat);
    const lon = coordinate(candidate.lon ?? candidate.lng);
    if (lat === null || lon === null || Math.abs(lat) > 90) return null;
    return {
        lat,
        lon: Math.abs(lon) <= 180 ? lon : (lon % 360 + 540) % 360 - 180
    };
};
/** Only direct plugin onopen parameters are opening evidence, never host URLs
 * or viewport/startup objects. Be conservative about extra/ambiguous fields.
 */ const explicitPluginLocation = (value)=>{
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const params = value;
    if (!Object.hasOwn(params, 'lat') || !Object.hasOwn(params, 'lon')) return null;
    if (Object.keys(params).some((key)=>![
            'lat',
            'lon',
            'source',
            'name',
            'poiType'
        ].includes(key))) return null;
    if ([
        'source',
        'name',
        'poiType'
    ].some((key)=>params[key] != null && typeof params[key] !== 'string')) return null;
    const decimal = (coordinate)=>typeof coordinate === 'number' || typeof coordinate === 'string' && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(coordinate.trim());
    return decimal(params.lat) && decimal(params.lon) ? parseLatLon(params) : null;
};
/** Ignore metre-scale jitter and treat equivalent wrapped longitudes alike. */ const sameLocation = (a, b)=>{
    if (!a || !b) return false;
    const longitudeDifference = Math.abs(a.lon - b.lon) % 360;
    return Math.abs(a.lat - b.lat) <= 0.00001 && Math.min(longitudeDifference, 360 - longitudeDifference) <= 0.00001;
};
const usefulName = (value)=>{
    if (typeof value !== 'string') return '';
    const name = value.trim();
    return name && !/^[\s\d.,+−°-]+$/.test(name) && !(/\d/.test(name) && /^[\s\d.,+−°NSEW-]+$/i.test(name)) ? name : '';
};
const nameComponents = (text)=>{
    const parts = text.split(',').map(usefulName).filter(Boolean);
    return parts.filter((part, index)=>parts.findIndex((candidate)=>candidate.toLowerCase() === part.toLowerCase()) === index);
};
const nameLabel = (...parts)=>nameComponents(parts.join(', ')).join(', ');
// Generic administrative markers, not a list of counties or states.
const isSubregion = (name)=>/\b(county|district|parish|borough)\b/i.test(name);
/** Extract only useful scalar localized components. */ const locationNameParts = (value)=>{
    const result = value && typeof value === 'object' ? value : {};
    const name = result.nameValid === false ? '' : nameLabel(usefulName(result.name));
    const region = nameLabel(usefulName(result.region));
    const country = nameLabel(usefulName(result.country));
    const countryCode = typeof result.cc === 'string' && /^[a-z]{2}$/i.test(result.cc) ? result.cc.toUpperCase() : '';
    return {
        name,
        region,
        country,
        countryCode
    };
};
const broadRegionName = (parts)=>{
    const usefulRegion = (value, repeated = false)=>nameComponents(value).find((part)=>(repeated || !isSubregion(part)) && !nameComponents(parts.country).some((country)=>country.toLowerCase() === part.toLowerCase())) ?? '';
    // Repeated name/region is strongest. Otherwise use a useful region, then name,
    // conservatively at the fixed broad zoom; never infer a state from zoom 8.
    if (parts.name && parts.name.toLowerCase() === parts.region.toLowerCase()) return usefulRegion(parts.name, true);
    return usefulRegion(parts.region) || usefulRegion(parts.name);
};
/** Inputs are always forced zoom 5 (orientation) and 8 (locality), respectively. */ const formatLocationName = (broadValue, localityValue)=>{
    const coarse = locationNameParts(broadValue);
    const fine = locationNameParts(localityValue);
    const countryConflict = !!coarse.country && !!fine.country && coarse.country.toLowerCase() !== fine.country.toLowerCase() || !!coarse.countryCode && !!fine.countryCode && coarse.countryCode !== fine.countryCode;
    const sameCountry = !!coarse.country && !!fine.country && coarse.country.toLowerCase() === fine.country.toLowerCase() || !!coarse.countryCode && !!fine.countryCode && coarse.countryCode === fine.countryCode;
    const broadRegion = broadRegionName(coarse);
    const locality = nameComponents(fine.name).find((part)=>!nameComponents(fine.country).some((country)=>country.toLowerCase() === part.toLowerCase()) && (countryConflict || part.toLowerCase() !== broadRegion.toLowerCase())) ?? '';
    // On conflict the fine locality + its own country is a safe single-response
    // fallback. If it has no locality, keep the coarse orientation by itself.
    if (countryConflict) return locality ? nameLabel(locality, fine.country) : broadRegion || fine.country || coarse.country;
    if (locality) return nameLabel(locality, sameCountry ? broadRegion || fine.country || coarse.country : fine.country);
    return broadRegion || coarse.country || fine.country;
};

/** Remove Windy's nautical display prefix, not arbitrary timezone prefixes. */ const normalizeTimeZoneName = (value)=>{
    if (!value || typeof value !== 'object') return null;
    const info = value;
    if (typeof info.TZname !== 'string' || !info.TZname.trim()) return null;
    const name = info.TZname.trim();
    if (info.TZtype === 'n') {
        const nautical = /^Nautical:\s*(Etc\/GMT(?:[+-]\d{1,2})?)$/.exec(name);
        if (nautical) return nautical[1];
    }
    return name;
};

// Reusable, opt-in diagnostics. Disabled by default for release builds.
// Set true only for private troubleshooting; retain these helpers in source.
const object = (value)=>value && typeof value === 'object' ? value : {};
const safeText = (value)=>value.replace(/https?:\/\/\S+/gi, '[URL omitted]').replace(/\bBearer\s+\S+/gi, 'Bearer [redacted]').replace(/\b(api[_-]?key|token|authorization|password|secret|cookie)\s*[:=]\s*[^\s,;]+/gi, '$1=[redacted]').replace(/[\r\n\t]+/g, ' ').slice(0, 180);
const scalar = (value)=>{
    if (typeof value === 'string') return JSON.stringify(safeText(value));
    if (value === null) return 'null';
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    return value === undefined ? 'missing' : '[non-scalar]';
};
const rawCoordinateSummary = (value)=>{
    const candidate = object(value);
    return [
        'lat',
        'lon',
        'lng'
    ].filter((key)=>key !== 'lng' || key in candidate).map((key)=>{
        const raw = candidate[key];
        // Preserve numeric route strings, but never print arbitrary parameter text.
        const text = typeof raw === 'string' && raw.trim() && !Number.isFinite(Number(raw)) ? '[non-numeric string]' : scalar(raw);
        return `${key}=${text}`;
    }).join(' ');
};
const timezoneErrorSummary = (value)=>{
    if (typeof value === 'string') return safeText(value);
    const error = object(value);
    return `${typeof error.name === 'string' ? safeText(error.name) : 'Error'}: ${typeof error.message === 'string' ? safeText(error.message) : 'No error message provided'}`;
};

const forecastStepForView = (view)=>view === '3-hour' ? 3 : 1;
const finite = (value)=>typeof value === 'number' && Number.isFinite(value) ? value : null;
const kelvinToC = (value)=>value === null ? null : value - 273.15;
const indexByTimestamp = (timestamps)=>new Map((timestamps ?? []).map((timestamp, index)=>[
            timestamp,
            index
        ]));
const valueAt = (series, index, key, timestamp)=>{
    if (!series) return null;
    const i = index.get(timestamp);
    if (i === undefined) return null;
    const values = series[key];
    return Array.isArray(values) ? finite(values[i]) : null;
};
const transformForecast = (payload, now = Date.now())=>{
    const earliest = now - 60 * 60 * 1000;
    const meteogramIndex = indexByTimestamp(payload.meteogram?.ts);
    const soundingIndex = indexByTimestamp(payload.sounding?.ts);
    return payload.data.ts.map((timestamp, i)=>{
        if (!Number.isFinite(timestamp) || timestamp < earliest) return null;
        const tempK = finite(payload.data.temperature[i]);
        const dewK = valueAt(payload.meteogram, meteogramIndex, 'dewPoint', timestamp);
        const rh = valueAt(payload.sounding, soundingIndex, 'rh-surface', timestamp);
        return {
            timestamp,
            temperatureC: kelvinToC(tempK),
            dewPointC: kelvinToC(dewK),
            humidityPercent: rh === null ? null : Math.round(Math.max(0, Math.min(100, rh)))
        };
    }).filter((point)=>point !== null).sort((a, b)=>a.timestamp - b.timestamp);
};
const formatTemperature = (valueC, unit)=>{
    if (valueC === null) return '—';
    const value = unit === 'F' ? valueC * 9 / 5 + 32 : valueC;
    return `${Math.round(value)}°`;
};
const formatHumidity = (value)=>value === null ? '—' : `${Math.round(value)}%`;
const formatHour = (timestamp, timeZone)=>new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    }).format(timestamp).replace(':00', '').replace(/\s/g, '').toLowerCase();
const formatDay = (timestamp, timeZone)=>new Intl.DateTimeFormat('en-US', {
        timeZone,
        weekday: 'short',
        month: 'numeric',
        day: 'numeric'
    }).format(timestamp);
const dayKey = (timestamp, timeZone)=>{
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(timestamp);
    const values = Object.fromEntries(parts.map((part)=>[
            part.type,
            part.value
        ]));
    return `${values.year}-${values.month}-${values.day}`;
};
// Input is the chronological dataset returned by transformForecast.
// Hourly and 3-hour display all fetched points; Daily requires step: 1 data.
const deriveForecastView = (points, view, timeZone)=>{
    if (view !== 'daily') return points;
    const days = new Map();
    for (const point of points){
        const humidity = point.humidityPercent;
        if (humidity === null || !Number.isFinite(humidity)) continue;
        const key = dayKey(point.timestamp, timeZone);
        const extremes = days.get(key);
        if (!extremes) {
            days.set(key, {
                high: point,
                low: point
            });
        } else {
            // Strict comparisons preserve the earliest point when extrema tie.
            if (humidity > extremes.high.humidityPercent) extremes.high = point;
            if (humidity < extremes.low.humidityPercent) extremes.low = point;
        }
    }
    return [
        ...days.values()
    ].flatMap(({ high, low })=>{
        // One valid point or constant RH gets one unambiguous column.
        if (high.timestamp === low.timestamp) return [
            {
                ...high,
                humidityExtreme: 'High/Low'
            }
        ];
        return [
            {
                ...high,
                humidityExtreme: 'High'
            },
            {
                ...low,
                humidityExtreme: 'Low'
            }
        ].sort((a, b)=>a.timestamp - b.timestamp);
    });
};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-c1dhjl", ".humidity-plugin.svelte-c1dhjl.svelte-c1dhjl{padding-bottom:18px}.toolbar.svelte-c1dhjl.svelte-c1dhjl{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px;margin:10px 0 8px}.toolbar.svelte-c1dhjl label.svelte-c1dhjl{display:flex;flex-direction:column;gap:4px;font-size:12px}.toolbar.svelte-c1dhjl select.svelte-c1dhjl,.view-toggle.svelte-c1dhjl button.svelte-c1dhjl,.state.svelte-c1dhjl button.svelte-c1dhjl,.footnote.svelte-c1dhjl button.svelte-c1dhjl{border:1px solid rgba(127, 127, 127, 0.45);border-radius:5px;background:rgba(127, 127, 127, 0.12);color:inherit;padding:6px 9px}.view-toggle.svelte-c1dhjl.svelte-c1dhjl{display:flex;gap:4px}.toolbar.svelte-c1dhjl select option.svelte-c1dhjl{background:Canvas;color:CanvasText}.view-toggle.svelte-c1dhjl button.active.svelte-c1dhjl{font-weight:700;outline:2px solid rgba(127, 127, 127, 0.35)}.location-line.svelte-c1dhjl.svelte-c1dhjl{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline;margin-bottom:10px;font-size:12px;opacity:0.9}.location-line.svelte-c1dhjl span.svelte-c1dhjl,.footnote.svelte-c1dhjl.svelte-c1dhjl{opacity:0.7}.timezone-debug.svelte-c1dhjl.svelte-c1dhjl{margin-top:10px;font-size:11px}.timezone-debug.svelte-c1dhjl textarea.svelte-c1dhjl{box-sizing:border-box;width:100%;margin-top:5px;padding:6px;background:transparent;color:inherit;border:1px solid rgba(127, 127, 127, 0.45);border-radius:5px;font:11px/1.4 monospace}.state.svelte-c1dhjl.svelte-c1dhjl{padding:22px 4px}.state.error.svelte-c1dhjl.svelte-c1dhjl{display:flex;flex-direction:column;align-items:flex-start;gap:10px}.forecast-wrap.svelte-c1dhjl.svelte-c1dhjl{width:100%;overflow-x:auto;overscroll-behavior-x:contain;border:1px solid rgba(127, 127, 127, 0.25);border-radius:6px}.forecast-grid.svelte-c1dhjl.svelte-c1dhjl{display:grid;grid-template-columns:76px repeat(var(--cols), 58px);width:max-content;min-width:100%}.forecast-grid.daily.svelte-c1dhjl.svelte-c1dhjl{grid-template-columns:76px repeat(var(--cols), max-content)}.label.svelte-c1dhjl.svelte-c1dhjl,.cell.svelte-c1dhjl.svelte-c1dhjl{min-height:34px;display:flex;align-items:center;justify-content:center;border-right:1px solid rgba(127, 127, 127, 0.16);border-bottom:1px solid rgba(127, 127, 127, 0.16);font-size:12px}.label.svelte-c1dhjl.svelte-c1dhjl{position:sticky;left:0;z-index:3;justify-content:flex-start;padding:0 8px;font-weight:650;background:var(--color-bg, #fff)}.header-label.svelte-c1dhjl.svelte-c1dhjl,.date-cell.svelte-c1dhjl.svelte-c1dhjl{min-height:30px;font-size:11px;font-weight:650}.date-cell.svelte-c1dhjl.svelte-c1dhjl{justify-content:flex-start;padding-left:4px;white-space:nowrap;overflow:visible}.daily.svelte-c1dhjl .date-cell.svelte-c1dhjl{padding:0 6px}.time-cell.svelte-c1dhjl.svelte-c1dhjl{font-size:11px;opacity:0.8}.humidity-label.svelte-c1dhjl.svelte-c1dhjl,.humidity-cell.svelte-c1dhjl.svelte-c1dhjl{font-weight:700}.humidity-cell.svelte-c1dhjl.svelte-c1dhjl{background:linear-gradient(to top, rgba(90, 155, 220, 0.2) 0, rgba(90, 155, 220, 0.2) var(--rh), transparent var(--rh), transparent 100%)}.footnote.svelte-c1dhjl.svelte-c1dhjl{font-size:11px;margin-top:7px}@media(prefers-color-scheme: dark){.label.svelte-c1dhjl.svelte-c1dhjl{background:#252525}}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[66] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[66] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[66] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[66] = list[i];
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[66] = list[i];
	child_ctx[76] = i;
	return child_ctx;
}

// (32:2) {#if selectedLocation || isDesktopOrTablet}
function create_if_block_9(ctx) {
	let div;
	let strong;
	let t0;
	let t1;
	let if_block = isDesktopOrTablet && create_if_block_10();

	return {
		c() {
			div = element("div");
			strong = element("strong");
			t0 = text(/*locationLabel*/ ctx[12]);
			t1 = space();
			if (if_block) if_block.c();
			attr(div, "class", "location-line svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, strong);
			append(strong, t0);
			append(div, t1);
			if (if_block) if_block.m(div, null);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*locationLabel*/ 4096) set_data(t0, /*locationLabel*/ ctx[12]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (if_block) if_block.d();
		}
	};
}

// (35:4) {#if isDesktopOrTablet}
function create_if_block_10(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "Click the map to move this forecast.";
			attr(span, "class", "svelte-c1dhjl");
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

// (54:2) {:else}
function create_else_block(ctx) {
	let div6;
	let div5;
	let div0;
	let t1;
	let t2;
	let div1;
	let t4;
	let t5;
	let div2;
	let t7;
	let t8;
	let div3;
	let t10;
	let t11;
	let div4;
	let t13;
	let div5_style_value;
	let div6_aria_label_value;
	let t14;
	let div9;
	let div7;
	let t15;

	let t16_value = (/*view*/ ctx[0] === 'hourly'
	? 'hourly step'
	: /*view*/ ctx[0] === '3-hour'
		? '3-hour step'
		: 'daily humidity highs/lows') + "";

	let t16;
	let t17;
	let div8;
	let t18;
	let mounted;
	let dispose;
	let each_value_4 = ensure_array_like(/*displayPoints*/ ctx[14]);
	let each_blocks_4 = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks_4[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	let each_value_3 = ensure_array_like(/*displayPoints*/ ctx[14]);
	let each_blocks_3 = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks_3[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let each_value_2 = ensure_array_like(/*displayPoints*/ ctx[14]);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks_2[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	let each_value_1 = ensure_array_like(/*displayPoints*/ ctx[14]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let each_value = ensure_array_like(/*displayPoints*/ ctx[14]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	function select_block_type_2(ctx, dirty) {
		if (/*timeZoneFallback*/ ctx[9]) return create_if_block_7;
		return create_else_block_1;
	}

	let current_block_type = select_block_type_2(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = /*view*/ ctx[0] === 'daily' && create_if_block_6();

	return {
		c() {
			div6 = element("div");
			div5 = element("div");
			div0 = element("div");
			div0.textContent = "Date";
			t1 = space();

			for (let i = 0; i < each_blocks_4.length; i += 1) {
				each_blocks_4[i].c();
			}

			t2 = space();
			div1 = element("div");
			div1.textContent = "Time";
			t4 = space();

			for (let i = 0; i < each_blocks_3.length; i += 1) {
				each_blocks_3[i].c();
			}

			t5 = space();
			div2 = element("div");
			div2.textContent = "Temp";
			t7 = space();

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t8 = space();
			div3 = element("div");
			div3.textContent = "Humidity";
			t10 = space();

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t11 = space();
			div4 = element("div");
			div4.textContent = "Dew pt.";
			t13 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t14 = space();
			div9 = element("div");
			div7 = element("div");
			t15 = text("Windy forecast data · ");
			t16 = text(t16_value);
			t17 = space();
			div8 = element("div");
			if_block0.c();
			t18 = space();
			if (if_block1) if_block1.c();
			attr(div0, "class", "label header-label svelte-c1dhjl");
			attr(div1, "class", "label svelte-c1dhjl");
			attr(div2, "class", "label svelte-c1dhjl");
			attr(div3, "class", "label humidity-label svelte-c1dhjl");
			attr(div4, "class", "label svelte-c1dhjl");
			attr(div5, "class", "forecast-grid svelte-c1dhjl");
			attr(div5, "style", div5_style_value = `--cols:${/*displayPoints*/ ctx[14].length}`);
			toggle_class(div5, "daily", /*view*/ ctx[0] === 'daily');
			attr(div6, "class", "forecast-wrap svelte-c1dhjl");
			attr(div6, "role", "region");
			attr(div6, "aria-label", div6_aria_label_value = `${/*viewLabel*/ ctx[13]} humidity forecast table`);
			attr(div9, "class", "footnote svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div6, anchor);
			append(div6, div5);
			append(div5, div0);
			append(div5, t1);

			for (let i = 0; i < each_blocks_4.length; i += 1) {
				if (each_blocks_4[i]) {
					each_blocks_4[i].m(div5, null);
				}
			}

			append(div5, t2);
			append(div5, div1);
			append(div5, t4);

			for (let i = 0; i < each_blocks_3.length; i += 1) {
				if (each_blocks_3[i]) {
					each_blocks_3[i].m(div5, null);
				}
			}

			append(div5, t5);
			append(div5, div2);
			append(div5, t7);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(div5, null);
				}
			}

			append(div5, t8);
			append(div5, div3);
			append(div5, t10);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div5, null);
				}
			}

			append(div5, t11);
			append(div5, div4);
			append(div5, t13);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div5, null);
				}
			}

			insert(target, t14, anchor);
			insert(target, div9, anchor);
			append(div9, div7);
			append(div7, t15);
			append(div7, t16);
			append(div9, t17);
			append(div9, div8);
			if_block0.m(div8, null);
			append(div9, t18);
			if (if_block1) if_block1.m(div9, null);

			if (!mounted) {
				dispose = action_destroyer(/*enableKeyboardScrolling*/ ctx[20].call(null, div6));
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*displayPoints, timeZone, isNewDay*/ 16793608) {
				each_value_4 = ensure_array_like(/*displayPoints*/ ctx[14]);
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks_4[i]) {
						each_blocks_4[i].p(child_ctx, dirty);
					} else {
						each_blocks_4[i] = create_each_block_4(child_ctx);
						each_blocks_4[i].c();
						each_blocks_4[i].m(div5, t2);
					}
				}

				for (; i < each_blocks_4.length; i += 1) {
					each_blocks_4[i].d(1);
				}

				each_blocks_4.length = each_value_4.length;
			}

			if (dirty[0] & /*displayPoints, timeZone*/ 16392) {
				each_value_3 = ensure_array_like(/*displayPoints*/ ctx[14]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks_3[i]) {
						each_blocks_3[i].p(child_ctx, dirty);
					} else {
						each_blocks_3[i] = create_each_block_3(child_ctx);
						each_blocks_3[i].c();
						each_blocks_3[i].m(div5, t5);
					}
				}

				for (; i < each_blocks_3.length; i += 1) {
					each_blocks_3[i].d(1);
				}

				each_blocks_3.length = each_value_3.length;
			}

			if (dirty[0] & /*displayPoints, temperatureUnit*/ 16640) {
				each_value_2 = ensure_array_like(/*displayPoints*/ ctx[14]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
					} else {
						each_blocks_2[i] = create_each_block_2(child_ctx);
						each_blocks_2[i].c();
						each_blocks_2[i].m(div5, t8);
					}
				}

				for (; i < each_blocks_2.length; i += 1) {
					each_blocks_2[i].d(1);
				}

				each_blocks_2.length = each_value_2.length;
			}

			if (dirty[0] & /*displayPoints*/ 16384) {
				each_value_1 = ensure_array_like(/*displayPoints*/ ctx[14]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div5, t11);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_1.length;
			}

			if (dirty[0] & /*displayPoints, temperatureUnit*/ 16640) {
				each_value = ensure_array_like(/*displayPoints*/ ctx[14]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div5, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty[0] & /*displayPoints*/ 16384 && div5_style_value !== (div5_style_value = `--cols:${/*displayPoints*/ ctx[14].length}`)) {
				attr(div5, "style", div5_style_value);
			}

			if (dirty[0] & /*view*/ 1) {
				toggle_class(div5, "daily", /*view*/ ctx[0] === 'daily');
			}

			if (dirty[0] & /*viewLabel*/ 8192 && div6_aria_label_value !== (div6_aria_label_value = `${/*viewLabel*/ ctx[13]} humidity forecast table`)) {
				attr(div6, "aria-label", div6_aria_label_value);
			}

			if (dirty[0] & /*view*/ 1 && t16_value !== (t16_value = (/*view*/ ctx[0] === 'hourly'
			? 'hourly step'
			: /*view*/ ctx[0] === '3-hour'
				? '3-hour step'
				: 'daily humidity highs/lows') + "")) set_data(t16, t16_value);

			if (current_block_type === (current_block_type = select_block_type_2(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(div8, null);
				}
			}

			if (/*view*/ ctx[0] === 'daily') {
				if (if_block1) ; else {
					if_block1 = create_if_block_6();
					if_block1.c();
					if_block1.m(div9, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div6);
				detach(t14);
				detach(div9);
			}

			destroy_each(each_blocks_4, detaching);
			destroy_each(each_blocks_3, detaching);
			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			dispose();
		}
	};
}

// (52:39) 
function create_if_block_5(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "No valid humidity data available for daily highs/lows.";
			attr(div, "class", "state svelte-c1dhjl");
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

// (50:32) 
function create_if_block_4(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "No forecast data returned for this location/model.";
			attr(div, "class", "state svelte-c1dhjl");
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

// (45:31) 
function create_if_block_3(ctx) {
	let div1;
	let div0;
	let t0;
	let t1;
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			t0 = text(/*errorMessage*/ ctx[11]);
			t1 = space();
			button = element("button");
			button.textContent = "Retry";
			attr(button, "class", "svelte-c1dhjl");
			attr(div1, "class", "state error svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, t0);
			append(div1, t1);
			append(div1, button);

			if (!mounted) {
				dispose = listen(button, "click", /*refresh*/ ctx[22]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*errorMessage*/ 2048) set_data(t0, /*errorMessage*/ ctx[11]);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			mounted = false;
			dispose();
		}
	};
}

// (43:33) 
function create_if_block_2(ctx) {
	let div;
	let t0;
	let t1_value = (/*view*/ ctx[0] === '3-hour' ? '3-hour' : 'hourly') + "";
	let t1;
	let t2;

	return {
		c() {
			div = element("div");
			t0 = text("Loading ");
			t1 = text(t1_value);
			t2 = text(" forecast…");
			attr(div, "class", "state svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*view*/ 1 && t1_value !== (t1_value = (/*view*/ ctx[0] === '3-hour' ? '3-hour' : 'hourly') + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (41:2) {#if awaitingLocation}
function create_if_block_1(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*waitingMessage*/ ctx[16]);
			attr(div, "class", "state svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*waitingMessage*/ 65536) set_data(t, /*waitingMessage*/ ctx[16]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (67:12) {:else}
function create_else_block_2(ctx) {
	let t_value = (/*isNewDay*/ ctx[24](/*i*/ ctx[76], /*displayPoints*/ ctx[14], /*timeZone*/ ctx[3])
	? formatDay(/*point*/ ctx[66].timestamp, /*timeZone*/ ctx[3])
	: '') + "";

	let t;

	return {
		c() {
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*displayPoints, timeZone*/ 16392 && t_value !== (t_value = (/*isNewDay*/ ctx[24](/*i*/ ctx[76], /*displayPoints*/ ctx[14], /*timeZone*/ ctx[3])
			? formatDay(/*point*/ ctx[66].timestamp, /*timeZone*/ ctx[3])
			: '') + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (65:12) {#if point.humidityExtreme}
function create_if_block_8(ctx) {
	let span;
	let t0_value = formatDay(/*point*/ ctx[66].timestamp, /*timeZone*/ ctx[3]) + "";
	let t0;
	let t1;
	let t2_value = /*point*/ ctx[66].humidityExtreme + "";
	let t2;

	return {
		c() {
			span = element("span");
			t0 = text(t0_value);
			t1 = space();
			t2 = text(t2_value);
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
			append(span, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*displayPoints, timeZone*/ 16392 && t0_value !== (t0_value = formatDay(/*point*/ ctx[66].timestamp, /*timeZone*/ ctx[3]) + "")) set_data(t0, t0_value);
			if (dirty[0] & /*displayPoints*/ 16384 && t2_value !== (t2_value = /*point*/ ctx[66].humidityExtreme + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (63:8) {#each displayPoints as point, i}
function create_each_block_4(ctx) {
	let div;

	function select_block_type_1(ctx, dirty) {
		if (/*point*/ ctx[66].humidityExtreme) return create_if_block_8;
		return create_else_block_2;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div = element("div");
			if_block.c();
			attr(div, "class", "cell date-cell svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			if_block.m(div, null);
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div, null);
				}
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

// (74:8) {#each displayPoints as point}
function create_each_block_3(ctx) {
	let div;
	let t_value = formatHour(/*point*/ ctx[66].timestamp, /*timeZone*/ ctx[3]) + "";
	let t;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "cell time-cell svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*displayPoints, timeZone*/ 16392 && t_value !== (t_value = formatHour(/*point*/ ctx[66].timestamp, /*timeZone*/ ctx[3]) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (79:8) {#each displayPoints as point}
function create_each_block_2(ctx) {
	let div;
	let t_value = formatTemperature(/*point*/ ctx[66].temperatureC, /*temperatureUnit*/ ctx[8]) + "";
	let t;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "cell temp-cell svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*displayPoints, temperatureUnit*/ 16640 && t_value !== (t_value = formatTemperature(/*point*/ ctx[66].temperatureC, /*temperatureUnit*/ ctx[8]) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (84:8) {#each displayPoints as point}
function create_each_block_1(ctx) {
	let div;
	let t_value = formatHumidity(/*point*/ ctx[66].humidityPercent) + "";
	let t;
	let div_style_value;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "cell humidity-cell svelte-c1dhjl");
			attr(div, "style", div_style_value = `--rh:${/*point*/ ctx[66].humidityPercent ?? 0}%`);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*displayPoints*/ 16384 && t_value !== (t_value = formatHumidity(/*point*/ ctx[66].humidityPercent) + "")) set_data(t, t_value);

			if (dirty[0] & /*displayPoints*/ 16384 && div_style_value !== (div_style_value = `--rh:${/*point*/ ctx[66].humidityPercent ?? 0}%`)) {
				attr(div, "style", div_style_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (91:8) {#each displayPoints as point}
function create_each_block(ctx) {
	let div;
	let t_value = formatTemperature(/*point*/ ctx[66].dewPointC, /*temperatureUnit*/ ctx[8]) + "";
	let t;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "cell dew-cell svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*displayPoints, temperatureUnit*/ 16640 && t_value !== (t_value = formatTemperature(/*point*/ ctx[66].dewPointC, /*temperatureUnit*/ ctx[8]) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (103:8) {:else}
function create_else_block_1(ctx) {
	let t0;
	let t1;

	return {
		c() {
			t0 = text("Time displayed is for selected location · ");
			t1 = text(/*timeZone*/ ctx[3]);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*timeZone*/ 8) set_data(t1, /*timeZone*/ ctx[3]);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (100:8) {#if timeZoneFallback}
function create_if_block_7(ctx) {
	let t0;
	let button;

	let t1_value = (/*timeZoneRetrying*/ ctx[10]
	? 'Retrying timezone…'
	: 'Retry timezone') + "";

	let t1;
	let mounted;
	let dispose;

	return {
		c() {
			t0 = text("Time unavailable for selected location · Using UTC\n          ");
			button = element("button");
			t1 = text(t1_value);
			button.disabled = /*timeZoneRetrying*/ ctx[10];
			attr(button, "class", "svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, button, anchor);
			append(button, t1);

			if (!mounted) {
				dispose = listen(button, "click", /*retryTimeZone*/ ctx[21]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*timeZoneRetrying*/ 1024 && t1_value !== (t1_value = (/*timeZoneRetrying*/ ctx[10]
			? 'Retrying timezone…'
			: 'Retry timezone') + "")) set_data(t1, t1_value);

			if (dirty[0] & /*timeZoneRetrying*/ 1024) {
				button.disabled = /*timeZoneRetrying*/ ctx[10];
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(button);
			}

			mounted = false;
			dispose();
		}
	};
}

// (107:6) {#if view === 'daily'}
function create_if_block_6(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "High/Low = one valid point or equal humidity. Days without valid humidity are omitted.";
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t3;
	let div3;
	let label;
	let span;
	let t5;
	let select;
	let option0;
	let option1;
	let option2;
	let t9;
	let div2;
	let button0;
	let t10;
	let button0_aria_pressed_value;
	let t11;
	let button1;
	let t12;
	let button1_aria_pressed_value;
	let t13;
	let button2;
	let t14;
	let button2_aria_pressed_value;
	let t15;
	let t16;
	let t17;
	let mounted;
	let dispose;
	let if_block0 = (/*selectedLocation*/ ctx[2] || isDesktopOrTablet) && create_if_block_9(ctx);

	function select_block_type(ctx, dirty) {
		if (/*awaitingLocation*/ ctx[6]) return create_if_block_1;
		if (/*status*/ ctx[4] === 'loading') return create_if_block_2;
		if (/*status*/ ctx[4] === 'error') return create_if_block_3;
		if (/*points*/ ctx[1].length === 0) return create_if_block_4;
		if (/*displayPoints*/ ctx[14].length === 0) return create_if_block_5;
		return create_else_block;
	}

	let current_block_type = select_block_type(ctx);
	let if_block1 = current_block_type(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[17]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[17]}`;
			t3 = space();
			div3 = element("div");
			label = element("label");
			span = element("span");
			span.textContent = "Model";
			t5 = space();
			select = element("select");
			option0 = element("option");
			option0.textContent = "ECMWF";
			option1 = element("option");
			option1.textContent = "GFS";
			option2 = element("option");
			option2.textContent = "ICON";
			t9 = space();
			div2 = element("div");
			button0 = element("button");
			t10 = text("Hourly");
			t11 = space();
			button1 = element("button");
			t12 = text("3-hour");
			t13 = space();
			button2 = element("button");
			t14 = text("Daily");
			t15 = space();
			if (if_block0) if_block0.c();
			t16 = space();
			if_block1.c();
			t17 = space();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(div1, "role", "button");
			attr(div1, "tabindex", "0");
			option0.__value = "ecmwf";
			set_input_value(option0, option0.__value);
			attr(option0, "class", "svelte-c1dhjl");
			option1.__value = "gfs";
			set_input_value(option1, option1.__value);
			attr(option1, "class", "svelte-c1dhjl");
			option2.__value = "icon";
			set_input_value(option2, option2.__value);
			attr(option2, "class", "svelte-c1dhjl");
			attr(select, "class", "svelte-c1dhjl");
			if (/*model*/ ctx[7] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[34].call(select));
			attr(label, "class", "svelte-c1dhjl");
			attr(button0, "aria-pressed", button0_aria_pressed_value = /*view*/ ctx[0] === 'hourly');
			attr(button0, "class", "svelte-c1dhjl");
			toggle_class(button0, "active", /*view*/ ctx[0] === 'hourly');
			attr(button1, "aria-pressed", button1_aria_pressed_value = /*view*/ ctx[0] === '3-hour');
			attr(button1, "class", "svelte-c1dhjl");
			toggle_class(button1, "active", /*view*/ ctx[0] === '3-hour');
			attr(button2, "aria-pressed", button2_aria_pressed_value = /*view*/ ctx[0] === 'daily');
			attr(button2, "class", "svelte-c1dhjl");
			toggle_class(button2, "active", /*view*/ ctx[0] === 'daily');
			attr(div2, "class", "view-toggle svelte-c1dhjl");
			attr(div2, "role", "group");
			attr(div2, "aria-label", "Forecast view");
			attr(div3, "class", "toolbar svelte-c1dhjl");
			attr(section, "class", "plugin__content humidity-plugin svelte-c1dhjl");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, div3);
			append(div3, label);
			append(label, span);
			append(label, t5);
			append(label, select);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			select_option(select, /*model*/ ctx[7], true);
			append(div3, t9);
			append(div3, div2);
			append(div2, button0);
			append(button0, t10);
			append(div2, t11);
			append(div2, button1);
			append(button1, t12);
			append(div2, t13);
			append(div2, button2);
			append(button2, t14);
			append(section, t15);
			if (if_block0) if_block0.m(section, null);
			append(section, t16);
			if_block1.m(section, null);
			append(section, t17);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*openMenu*/ ctx[18]),
					listen(div1, "keydown", /*handleTitleKeydown*/ ctx[19]),
					listen(select, "change", /*select_change_handler*/ ctx[34]),
					listen(select, "change", /*refresh*/ ctx[22]),
					listen(button0, "click", /*click_handler*/ ctx[35]),
					listen(button1, "click", /*click_handler_1*/ ctx[36]),
					listen(button2, "click", /*click_handler_2*/ ctx[37])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*model*/ 128) {
				select_option(select, /*model*/ ctx[7]);
			}

			if (dirty[0] & /*view*/ 1 && button0_aria_pressed_value !== (button0_aria_pressed_value = /*view*/ ctx[0] === 'hourly')) {
				attr(button0, "aria-pressed", button0_aria_pressed_value);
			}

			if (dirty[0] & /*view*/ 1) {
				toggle_class(button0, "active", /*view*/ ctx[0] === 'hourly');
			}

			if (dirty[0] & /*view*/ 1 && button1_aria_pressed_value !== (button1_aria_pressed_value = /*view*/ ctx[0] === '3-hour')) {
				attr(button1, "aria-pressed", button1_aria_pressed_value);
			}

			if (dirty[0] & /*view*/ 1) {
				toggle_class(button1, "active", /*view*/ ctx[0] === '3-hour');
			}

			if (dirty[0] & /*view*/ 1 && button2_aria_pressed_value !== (button2_aria_pressed_value = /*view*/ ctx[0] === 'daily')) {
				attr(button2, "aria-pressed", button2_aria_pressed_value);
			}

			if (dirty[0] & /*view*/ 1) {
				toggle_class(button2, "active", /*view*/ ctx[0] === 'daily');
			}

			if (/*selectedLocation*/ ctx[2] || isDesktopOrTablet) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_9(ctx);
					if_block0.c();
					if_block0.m(section, t16);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(section, t17);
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
			if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

const BROAD_REGION_ZOOM = 5;
const LOCALITY_ZOOM = 8;

function instance($$self, $$props, $$invalidate) {
	let awaitingLocation;
	let waitingMessage;
	let timezoneDebugText;
	let displayPoints;
	let viewLabel;
	let locationLabel;
	const { title, name } = config;
	const openMenu = () => bcast.emit('rqstOpen', 'menu');

	const handleTitleKeydown = event => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			openMenu();
		}
	};

	const enableKeyboardScrolling = node => {
		node.tabIndex = 0;
	};

	let model = 'ecmwf';
	let temperatureUnit = 'F';
	let view = 'hourly';
	let points = [];
	let selectedLocation = null;
	let locationName = '';
	let nameLocation = null;
	let nameRequestId = 0;
	let timeZone = 'UTC';
	let timeZoneFallback = true;
	let timeZoneRetrying = false;
	let status = 'idle';
	let errorMessage = '';
	let mounted = false;
	let requestId = 0;
	let abortController = null;
	let halfOpenRequestStatus = 'not requested';
	let halfOpenConfirmed = false;
	let openingClosed = false;
	let panelHalfOpen = false;
	let phoneMapMoved = false;
	let phoneDragPending = false;
	let pendingPhoneRoute = null;
	let initialPhoneMapCenter = null;
	let initialPhonePickerLocation = null;
	let lastPhoneMapCenter = null;
	let lastPhonePickerLocation = null;
	let lastPhoneMapSize = '';
	let lastMovement = 'not detected';
	let timezoneDebugLines = [];

	const recordTimezoneDebug = line => {
	};

	const requestInitialHalfOpen = async () => {
		if (!mounted || isDesktopOrTablet || halfOpenRequestStatus !== 'not requested') return;
		$$invalidate(27, halfOpenRequestStatus = 'scheduled');

		try {
			await tick();

			if (!mounted || openingClosed) {
				$$invalidate(27, halfOpenRequestStatus = 'cancelled');
				recordTimezoneDebug('rqstHalfOpen cancelled: plugin closed before initial request');
				return;
			}

			$$invalidate(27, halfOpenRequestStatus = 'sent');
			recordTimezoneDebug(`rqstHalfOpen sent: ${name} value=true emit=true`);
			bcast.emit('rqstHalfOpen', name, true, true);
		} catch(error) {
			$$invalidate(27, halfOpenRequestStatus = 'failed');
			recordTimezoneDebug(`rqstHalfOpen failed: ${timezoneErrorSummary(error)}`);
		}
	};

	const recordHalfOpen = (ident, halfOpen) => {
		if (!mounted || ident !== name) return;
		$$invalidate(29, panelHalfOpen = halfOpen);
		if (halfOpen && halfOpenRequestStatus === 'sent') $$invalidate(28, halfOpenConfirmed = true);
	};

	const recordPluginOpen = ident => {
		if (ident !== name || !mounted) return;
		if (halfOpenRequestStatus === 'not requested') openingClosed = false;
		void requestInitialHalfOpen();
	};

	const recordPluginClose = ident => {
		if (ident !== name) return;
		openingClosed = true;
	};

	const mapCenter = () => parseLatLon(map.getCenter());

	const phoneLocation = () => {
		try {
			const location = parseLatLon(picker?.pickerDot?.getLatLon?.());
			if (!location) recordTimezoneDebug('Picker unavailable/invalid; retaining selected location or waiting');
			return location;
		} catch(error) {
			recordTimezoneDebug('Picker unavailable: ' + timezoneErrorSummary(error));
			return null;
		}
	};

	const phoneMapCenter = () => {
		try {
			return mapCenter();
		} catch {
			return null;
		}
	};

	const phoneMapSize = () => {
		try {
			const { x, y } = map.getSize();

			return Number.isFinite(x) && Number.isFinite(y)
			? x + ',' + y
			: '';
		} catch {
			return '';
		}
	};

	const handleMapResize = () => {
		if (!mounted || isDesktopOrTablet) return;
		lastPhoneMapCenter = phoneMapCenter();
		lastPhonePickerLocation = phoneLocation();
		lastPhoneMapSize = phoneMapSize();
		phoneDragPending = false;
		$$invalidate(33, lastMovement = 'resize ignored');
	};

	const handleMapDragStart = () => {
		if (!mounted || isDesktopOrTablet) return;
		phoneDragPending = true;

		if (!phoneMapMoved) {
			lastPhoneMapCenter = phoneMapCenter() ?? lastPhoneMapCenter;
			lastPhonePickerLocation = phoneLocation();
			lastPhoneMapSize = phoneMapSize();
		}
	};

	const setLocation = latLon => {
		const location = parseLatLon(latLon);
		if (!location) return;
		$$invalidate(2, selectedLocation = location);
		if (mounted) void refresh();
	};

	const resolveLocationName = async location => {
		if (nameLocation?.lat === location.lat && nameLocation.lon === location.lon) return;
		nameLocation = { ...location };
		$$invalidate(26, locationName = '');
		const currentRequest = ++nameRequestId;
		const [broad, locality] = await Promise.allSettled([BROAD_REGION_ZOOM, LOCALITY_ZOOM].map(async zoom => get(location, zoom)));
		if (!mounted || currentRequest !== nameRequestId) return;

		$$invalidate(26, locationName = formatLocationName(broad.status === 'fulfilled' ? broad.value : undefined, locality.status === 'fulfilled'
		? locality.value
		: undefined));
	};

	const resolveTimeZone = async (latLon, signal) => {
		try {
			const response = await getTimezoneInfo(latLon, new Date().toISOString());
			if (signal.aborted) return null;
			const name = normalizeTimeZoneName(response.data);
			if (!name) return null;
			return new Intl.DateTimeFormat('en-US', { timeZone: name }).resolvedOptions().timeZone;
		} catch {
			return null;
		}
	};

	const retryTimeZone = async () => {
		if (!mounted || status !== 'ready' || !selectedLocation || !abortController || timeZoneRetrying) return;
		const currentRequest = requestId;
		const signal = abortController.signal;
		$$invalidate(10, timeZoneRetrying = true);
		const zone = await resolveTimeZone(selectedLocation, signal);
		if (signal.aborted || currentRequest !== requestId) return;
		$$invalidate(10, timeZoneRetrying = false);
		$$invalidate(3, timeZone = zone ?? 'UTC');
		$$invalidate(9, timeZoneFallback = zone === null);
	};

	const refresh = async () => {
		if (!mounted || !isDesktopOrTablet && !selectedLocation) return;
		const location = selectedLocation ?? (isDesktopOrTablet ? mapCenter() : null);
		$$invalidate(2, selectedLocation = location);
		abortController?.abort();
		const controller = new AbortController();
		abortController = controller;
		const currentRequest = ++requestId;
		$$invalidate(10, timeZoneRetrying = false);

		if (!location) {
			$$invalidate(1, points = []);
			$$invalidate(4, status = isDesktopOrTablet ? 'error' : 'idle');

			$$invalidate(11, errorMessage = isDesktopOrTablet
			? 'Forecast location coordinates are unavailable.'
			: '');

			return;
		}

		void resolveLocationName(location);
		$$invalidate(4, status = 'loading');
		$$invalidate(11, errorMessage = '');

		try {
			const [forecast, zone] = await Promise.all([
				getPointForecastData(
					model,
					{
						lat: location.lat,
						lon: location.lon,
						days: 5,
						step: forecastStepForView(view),
						source: 'detail'
					},
					{
						header: true,
						meteogram: true,
						sounding: true
					},
					{ abortSignal: controller.signal }
				),
				resolveTimeZone(location, controller.signal)
			]);

			if (controller.signal.aborted || currentRequest !== requestId) return;
			$$invalidate(3, timeZone = zone ?? 'UTC');
			$$invalidate(9, timeZoneFallback = zone === null);
			$$invalidate(1, points = transformForecast(forecast.data));
			$$invalidate(4, status = 'ready');
		} catch(error) {
			if (controller.signal.aborted || currentRequest !== requestId) return;
			$$invalidate(1, points = []);
			$$invalidate(4, status = 'error');

			$$invalidate(11, errorMessage = error instanceof Error
			? error.message
			: 'Unable to load forecast data.');
		}
	};

	const changeView = nextView => {
		const previousStep = forecastStepForView(view);
		$$invalidate(0, view = nextView);
		if (mounted && forecastStepForView(view) !== previousStep) void refresh();
	};

	const handleMapClick = latLon => {
		if (!mounted || !isDesktopOrTablet) return;
		const location = parseLatLon(latLon);
		if (!location) return;
		setLocation(location);
		setUrl(name, location);
	};

	const handleMapMoveEnd = () => {
		if (!mounted || isDesktopOrTablet) return;
		const center = phoneMapCenter();
		const dot = phoneLocation();
		const size = phoneMapSize();
		const userDrag = phoneDragPending;
		phoneDragPending = false;

		if (size && lastPhoneMapSize && size !== lastPhoneMapSize) {
			handleMapResize();
			return;
		}

		if (!phoneMapMoved && !userDrag) {
			lastPhoneMapCenter = center ?? lastPhoneMapCenter;
			lastPhonePickerLocation = dot ?? lastPhonePickerLocation;
			lastPhoneMapSize = size;
			$$invalidate(33, lastMovement = 'non-drag/layout moveend ignored');
			return;
		}

		if (!lastPhoneMapCenter && center) {
			lastPhoneMapCenter = center;
			lastPhonePickerLocation = dot;
			lastPhoneMapSize = size;
			$$invalidate(33, lastMovement = 'baseline established; no movement selected');
			return;
		}

		const centerChanged = !!center && !!lastPhoneMapCenter && !sameLocation(center, lastPhoneMapCenter);
		const pickerChanged = !!dot && !!lastPhonePickerLocation && !sameLocation(dot, lastPhonePickerLocation);
		$$invalidate(33, lastMovement = 'center changed=' + centerChanged + '; picker changed=' + pickerChanged);
		if (!phoneMapMoved && !centerChanged) return;
		if (centerChanged) $$invalidate(30, phoneMapMoved = true);

		if (centerChanged || pickerChanged) {
			lastPhoneMapCenter = center ?? lastPhoneMapCenter;
			lastPhonePickerLocation = dot ?? lastPhonePickerLocation;
			lastPhoneMapSize = size;
		}

		if (!dot || sameLocation(dot, selectedLocation)) return;
		setLocation(dot);
		setUrl(name, dot);
		recordTimezoneDebug('Selected picker after movement: ' + rawCoordinateSummary(dot));
	};

	const isNewDay = (index, columns, zone) => index === 0 || dayKey(columns[index].timestamp, zone) !== dayKey(columns[index - 1].timestamp, zone);

	const onopen = params => {
		const parsed = isDesktopOrTablet
		? parseLatLon(params)
		: explicitPluginLocation(params);

		if (isDesktopOrTablet) {
			if (parsed) setLocation(parsed);
			return;
		}

		if (phoneMapMoved) return;

		if (!mounted) {
			pendingPhoneRoute = parsed;
			return;
		}

		if (parsed && !sameLocation(parsed, selectedLocation)) setLocation(parsed);
	};

	onMount(() => {
		const detailDefault1h = store.get('detailDefault1h');
		const detailRememberLast = store.get('detailRememberLast');

		$$invalidate(0, view = detailRememberLast === true && detailDefault1h === true
		? 'hourly'
		: '3-hour');

		const currentTemperatureMetric = metrics.temp.metric;

		if (currentTemperatureMetric === '°F' || currentTemperatureMetric === '°C') {
			$$invalidate(8, temperatureUnit = currentTemperatureMetric === '°F' ? 'F' : 'C');
		}

		mounted = true;

		if (!isDesktopOrTablet) {
			bcast.on('pluginOpened', recordPluginOpen);
			bcast.on('pluginHalfOpened', recordHalfOpen);
			bcast.on('pluginClosed', recordPluginClose);
		}

		if (isDesktopOrTablet) {
			singleclick.on(name, handleMapClick);
			if (!selectedLocation) $$invalidate(2, selectedLocation = mapCenter());
		} else {
			$$invalidate(31, initialPhoneMapCenter = lastPhoneMapCenter = phoneMapCenter());
			$$invalidate(32, initialPhonePickerLocation = lastPhonePickerLocation = phoneLocation());
			lastPhoneMapSize = phoneMapSize();
			$$invalidate(2, selectedLocation = pendingPhoneRoute);

			map.on('moveend', handleMapMoveEnd);
			map.on('resize', handleMapResize);
			map.on('dragstart', handleMapDragStart);
			if (selectedLocation) setUrl(name, selectedLocation);
		}

		if (isDesktopOrTablet || selectedLocation) void refresh();
	});

	onDestroy(() => {
		mounted = false;
		abortController?.abort();

		if (isDesktopOrTablet) singleclick.off(name, handleMapClick); else {
			map.off('moveend', handleMapMoveEnd);
			map.off('resize', handleMapResize);
			map.off('dragstart', handleMapDragStart);
			bcast.off('pluginOpened', recordPluginOpen);
			bcast.off('pluginHalfOpened', recordHalfOpen);
			bcast.off('pluginClosed', recordPluginClose);
		}
	});

	function select_change_handler() {
		model = select_value(this);
		$$invalidate(7, model);
	}

	const click_handler = () => changeView('hourly');
	const click_handler_1 = () => changeView('3-hour');
	const click_handler_2 = () => changeView('daily');

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*selectedLocation*/ 4) {
			$$invalidate(6, awaitingLocation = !isDesktopOrTablet && !selectedLocation);
		}

		if ($$self.$$.dirty[0] & /*panelHalfOpen*/ 536870912) {
			$$invalidate(16, waitingMessage = panelHalfOpen
			? 'Move the map to choose a forecast location.'
			: 'Drag this panel down halfway, then move the map to choose a forecast location.');
		}

		if ($$self.$$.dirty[0] & /*awaitingLocation, phoneMapMoved, panelHalfOpen, halfOpenRequestStatus, halfOpenConfirmed, selectedLocation, timezoneDebugLines*/ 2013266020 | $$self.$$.dirty[1] & /*initialPhoneMapCenter, initialPhonePickerLocation, lastMovement*/ 7) {
			$$invalidate(15, timezoneDebugText = '');
		}

		if ($$self.$$.dirty[0] & /*status, points, view, timeZone*/ 27) {
			$$invalidate(14, displayPoints = status === 'ready'
			? deriveForecastView(points, view, timeZone)
			: []);
		}

		if ($$self.$$.dirty[0] & /*view*/ 1) {
			$$invalidate(13, viewLabel = view === 'hourly'
			? 'Hourly'
			: view === '3-hour' ? '3-hour' : 'Daily');
		}

		if ($$self.$$.dirty[0] & /*selectedLocation, locationName*/ 67108868) {
			$$invalidate(12, locationLabel = selectedLocation
			? `${locationName ? `${locationName} · ` : ''}${selectedLocation.lat.toFixed(3)}, ${selectedLocation.lon.toFixed(3)}`
			: isDesktopOrTablet
				? 'Map center'
				: 'No forecast location selected');
		}
	};

	return [
		view,
		points,
		selectedLocation,
		timeZone,
		status,
		timezoneDebugLines,
		awaitingLocation,
		model,
		temperatureUnit,
		timeZoneFallback,
		timeZoneRetrying,
		errorMessage,
		locationLabel,
		viewLabel,
		displayPoints,
		timezoneDebugText,
		waitingMessage,
		title,
		openMenu,
		handleTitleKeydown,
		enableKeyboardScrolling,
		retryTimeZone,
		refresh,
		changeView,
		isNewDay,
		onopen,
		locationName,
		halfOpenRequestStatus,
		halfOpenConfirmed,
		panelHalfOpen,
		phoneMapMoved,
		initialPhoneMapCenter,
		initialPhonePickerLocation,
		lastMovement,
		select_change_handler,
		click_handler,
		click_handler_1,
		click_handler_2
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 25 }, add_css, [-1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[25];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
