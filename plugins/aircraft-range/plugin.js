const __pluginConfig =  {
  "name": "windy-plugin-aircraft-range",
  "icon": "🛩",
  "version": "1.0.1",
  "title": "Aircraft range",
  "description": "This plugin demonstrates capabilities of Windy Plugin System.",
  "author": "IL (Windy.com)",
  "repository": "https://github.com/windycom/windy-plugin-template",
  "desktopUI": "rhpane",
  "mobileUI": "small",
  "addToContextmenu": true,
  "routerPath": "/aircraft-range/:lat?/:lon?",
  "listenToSingleclick": true,
  "built": 1708065286558,
  "builtReadable": "2024-02-16T06:34:46.558Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { markers, map, centerMap } from '@windy/map';
const { markers, map, centerMap } = W.map;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import { getMyLatestPos } from '@windy/geolocation';
const { getMyLatestPos } = W.geolocation;

// transformCode: import { setUrl } from '@windy/location';
const { setUrl } = W.location;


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
 * @returns {void} */
function set_style(node, key, value, important) {
	if (value == null) {
		node.style.removeProperty(key);
	} else {
		node.style.setProperty(key, value, important ? 'important' : '');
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
    name: 'windy-plugin-aircraft-range',
    icon: '🛩',
    version: '1.0.1',
    title: 'Aircraft range',
    description: 'This plugin demonstrates capabilities of Windy Plugin System.',
    author: 'IL (Windy.com)',
    repository: 'https://github.com/windycom/windy-plugin-template',
    desktopUI: 'rhpane',
    mobileUI: 'small',
    addToContextmenu: true,
    routerPath: '/aircraft-range/:lat?/:lon?',
    listenToSingleclick: true
};

const database = [
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A319neo',
        icao: 'A19N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW1000G/CFM LEAP-1A',
        engine_manufacturer: 'Pratt & Whitney/CFM International',
        engine_model: 'PW1000G/CFM LEAP-1A',
        engine_thrust: 107000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: null,
        range: 3750.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A320neo',
        icao: 'A20N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW1000G/CFM LEAP-1A',
        engine_manufacturer: 'Pratt & Whitney/CFM International',
        engine_model: 'PW1000G/CFM LEAP-1A',
        engine_thrust: 120600.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: null,
        range: 3500.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-251N',
        icao: 'A20N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM LEAP-1A26',
        engine_manufacturer: 'CFM International',
        engine_model: 'LEAP-1A26',
        engine_thrust: 120600.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: null,
        range: 3500.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320neo'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-271N',
        icao: 'A20N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW1127G-JM',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW1127G-JM',
        engine_thrust: 120600.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: null,
        range: 3500.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320neo'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A321neo',
        icao: 'A21N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW1000G/CFM LEAP-1A',
        engine_manufacturer: 'Pratt & Whitney/CFM International',
        engine_model: 'PW1000G/CFM LEAP-1A',
        engine_thrust: 147300.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: null,
        range: 4000.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 240.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-251N',
        icao: 'A21N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM LEAP-1A32',
        engine_manufacturer: 'CFM International',
        engine_model: 'LEAP-1A32',
        engine_thrust: 147300.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: null,
        range: 4000.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 240.0,
        remarks: null,
        base_model: 'A321neo'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-253N',
        icao: 'A21N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM LEAP-1A33',
        engine_manufacturer: 'CFM International',
        engine_model: 'LEAP-1A33',
        engine_thrust: 147300.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: null,
        range: 4000.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 240.0,
        remarks: null,
        base_model: 'A321neo'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-271N',
        icao: 'A21N',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW1133G-JM',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW1133G-JM',
        engine_thrust: 147300.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: null,
        range: 4000.0,
        ceiling: 39800.0,
        max_speed: 473.0,
        passenger_capacity: 240.0,
        remarks: null,
        base_model: 'A321neo'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A318',
        icao: 'A318',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW6000A/CFM56-5B',
        engine_manufacturer: 'Pratt & Whitney/CFM International',
        engine_model: 'PW6000A/CFM56-5B',
        engine_thrust: 106000.0,
        length: 31.44,
        wingspan: 34.1,
        tail_height: 12.56,
        range: 3100.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 136.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A318-111',
        icao: 'A318',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B8/P',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B8/P',
        engine_thrust: 96000.0,
        length: 31.44,
        wingspan: 34.1,
        tail_height: 12.56,
        range: 3100.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 136.0,
        remarks: null,
        base_model: 'A318'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A318-112',
        icao: 'A318',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B9/P',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B9/P',
        engine_thrust: 100000.0,
        length: 31.44,
        wingspan: 34.1,
        tail_height: 12.56,
        range: 3100.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 136.0,
        remarks: null,
        base_model: 'A318'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A318-121',
        icao: 'A318',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW6122A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW6122A',
        engine_thrust: 90000.0,
        length: 31.44,
        wingspan: 34.1,
        tail_height: 12.56,
        range: 3100.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 136.0,
        remarks: null,
        base_model: 'A318'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A318-122',
        icao: 'A318',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW6124A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW6124A',
        engine_thrust: 90000.0,
        length: 31.44,
        wingspan: 34.1,
        tail_height: 12.56,
        range: 3100.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 136.0,
        remarks: null,
        base_model: 'A318'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'ACJ318',
        icao: 'A318',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW6000A/CFM56-5B',
        engine_manufacturer: 'Pratt & Whitney/CFM International',
        engine_model: 'PW6000A/CFM56-5B',
        engine_thrust: 106000.0,
        length: 31.44,
        wingspan: 34.1,
        tail_height: 12.56,
        range: 4200.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 32.0,
        remarks: null,
        base_model: 'A318'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A319',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500/CFM56',
        engine_manufacturer: 'International Aero Engines/CFM International',
        engine_model: 'IAE V2500/CFM56',
        engine_thrust: 100000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-111',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B5(P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B5(P)',
        engine_thrust: 98000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-112',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B6(P/2P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B6(P/2P)',
        engine_thrust: 100000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-113',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5A4(F)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5A4(F)',
        engine_thrust: 97900.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-114',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5A5(F)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5A5(F)',
        engine_thrust: 105000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-115',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B7(P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B7(P)',
        engine_thrust: 120000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-131',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2522-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2522-A5',
        engine_thrust: 102490.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-132',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2524-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2524-A5',
        engine_thrust: 108890.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319-133',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2527M-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2527M-A5',
        engine_thrust: 118320.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3750.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'ACJ319',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500/CFM56',
        engine_manufacturer: 'International Aero Engines/CFM International',
        engine_model: 'IAE V2500/CFM56',
        engine_thrust: 100000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 6000.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 39.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A319LR',
        icao: 'A319',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500/CFM56',
        engine_manufacturer: 'International Aero Engines/CFM International',
        engine_model: 'IAE V2500/CFM56',
        engine_thrust: 100000.0,
        length: 33.84,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 4500.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 160.0,
        remarks: null,
        base_model: 'A319'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A320',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500/CFM56-5',
        engine_manufacturer: 'International Aero Engines/CFM International',
        engine_model: 'IAE V2500/CFM56-5',
        engine_thrust: 120000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-111',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5A1(F)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5A1(F)',
        engine_thrust: 111000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-211',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5A1(F)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5A1(F)',
        engine_thrust: 111000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-211',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5A3',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5A3',
        engine_thrust: 118000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-214',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B4(P/2P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B4(P/2P)',
        engine_thrust: 120000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-215',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B5',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B5',
        engine_thrust: 98000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-216',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B6',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B6',
        engine_thrust: 100000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-231',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500-A1',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2500-A1',
        engine_thrust: 110310.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-232',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2527-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2527-A5',
        engine_thrust: 118320.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A320-233',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2527E-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2527E-A5',
        engine_thrust: 118320.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3300.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 195.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'ACJ320',
        icao: 'A320',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500/CFM56-5',
        engine_manufacturer: 'International Aero Engines/CFM International',
        engine_model: 'IAE V2500/CFM56-5',
        engine_thrust: 120000.0,
        length: 37.57,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 4950.0,
        ceiling: 41000.0,
        max_speed: 470.0,
        passenger_capacity: 30.0,
        remarks: null,
        base_model: 'A320'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A321',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500A5/CFM56-5B',
        engine_manufacturer: 'International Aero Engines/CFM International',
        engine_model: 'IAE V2500A5/CFM56-5B',
        engine_thrust: 147000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-111',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B1(P/2P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B1(P/2P)',
        engine_thrust: 130000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-112',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B2(P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B2(P)',
        engine_thrust: 140000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-131',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2530-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2530-A5',
        engine_thrust: 130550.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-211',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B3(P/2P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B3(P/2P)',
        engine_thrust: 150000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-212',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B1(P/2P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B1(P/2P)',
        engine_thrust: 130000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-213',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'CFM56-5B2(P)',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5B2(P)',
        engine_thrust: 140000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-231',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2533-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2533-A5',
        engine_thrust: 133000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A321-232',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2530-A5',
        engine_manufacturer: 'International Aero Engines',
        engine_model: 'V2530-A5',
        engine_thrust: 130550.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 3200.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 236.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'ACJ321',
        icao: 'A321',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'IAE V2500A5/CFM56-5B',
        engine_manufacturer: 'International Aero Engines/CFM International',
        engine_model: 'IAE V2500A5/CFM56-5B',
        engine_thrust: 147000.0,
        length: 44.51,
        wingspan: 35.8,
        tail_height: 11.76,
        range: 4212.0,
        ceiling: 41000.0,
        max_speed: 547.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'A321'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A330-200',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E/PW4000/RR Trent 700',
        engine_manufacturer: 'General Electric/Pratt & Whitney/Rolls-Royce',
        engine_model: 'CF6-80E/PW4000/Trent 700',
        engine_thrust: 316000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 7250.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-201',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E1A2',
        engine_manufacturer: 'General Electric',
        engine_model: 'CF6-80E1A2',
        engine_thrust: 310000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 7250.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-202',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E1A4',
        engine_manufacturer: 'General Electric',
        engine_model: 'CF6-80E1A4',
        engine_thrust: 310000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 7250.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-203',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E1A3',
        engine_manufacturer: 'General Electric',
        engine_model: 'CF6-80E1A3',
        engine_thrust: 310000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 7250.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-223',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW4168A/4170',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW4168A/4170',
        engine_thrust: 311000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 7250.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-223F',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW4170 (Freighter)',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW4170',
        engine_thrust: 311000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 4000.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-243',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent 772B/C-60',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 772B/C-60',
        engine_thrust: 316000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 7250.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-243F',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent 772B-60 (Freighter)',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 772B-60 (Freighter)',
        engine_thrust: 316000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 4000.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'ACJ330-200',
        icao: 'A332',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E/PW4000/RR Trent 700',
        engine_manufacturer: 'General Electric/Pratt & Whitney/Rolls-Royce',
        engine_model: 'CF6-80E/PW4000/Trent 700',
        engine_thrust: 316000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 8300.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 60.0,
        remarks: null,
        base_model: 'A330-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A330-300',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E/PW4000/RR Trent 700',
        engine_manufacturer: 'General Electric/Pratt & Whitney/Rolls-Royce',
        engine_model: 'CF6-80E/PW4000/Trent 700',
        engine_thrust: 316000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-301',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E1A2',
        engine_manufacturer: 'General Electric',
        engine_model: 'CF6-80E1A2',
        engine_thrust: 310000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-302',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E1A4',
        engine_manufacturer: 'General Electric',
        engine_model: 'CF6-80E1A4',
        engine_thrust: 310000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-303',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'GE CF6-80E1A3',
        engine_manufacturer: 'General Electric',
        engine_model: 'CF6-80E1A3',
        engine_thrust: 310000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-321',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW4164',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW4164',
        engine_thrust: 311000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-322',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW4168',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW4168',
        engine_thrust: 311000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-323',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW4168A/4170',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PW4168A/4170',
        engine_thrust: 311000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-341',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent 768-60',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 768-60',
        engine_thrust: 300000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-342',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent 772-60',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 772-60',
        engine_thrust: 316000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A330-342',
        icao: 'A333',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent 772B/C-60',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 772B/C-60',
        engine_thrust: 316000.0,
        length: 63.67,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 6350.0,
        ceiling: 41100.0,
        max_speed: 470.0,
        passenger_capacity: 440.0,
        remarks: null,
        base_model: 'A330-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A330-800neo',
        icao: 'A338',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent 7000',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 7000',
        engine_thrust: 324000.0,
        length: 58.82,
        wingspan: 60.3,
        tail_height: 17.39,
        range: 8150.0,
        ceiling: 41100.0,
        max_speed: 496.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A330-900neo',
        icao: 'A339',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent 7000',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 7000',
        engine_thrust: 324000.0,
        length: 63.66,
        wingspan: 64.0,
        tail_height: 16.79,
        range: 7200.0,
        ceiling: 41100.0,
        max_speed: 496.0,
        passenger_capacity: 406.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A340-200',
        icao: 'A342',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C',
        engine_thrust: 151240.0,
        length: 59.39,
        wingspan: 60.3,
        tail_height: 17.03,
        range: 7600.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 303.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-211',
        icao: 'A342',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C2',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C2',
        engine_thrust: 139000.0,
        length: 59.39,
        wingspan: 60.3,
        tail_height: 17.03,
        range: 7600.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 303.0,
        remarks: null,
        base_model: 'A340-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-212',
        icao: 'A342',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C3',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C3',
        engine_thrust: 145000.0,
        length: 59.39,
        wingspan: 60.3,
        tail_height: 17.03,
        range: 7600.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 303.0,
        remarks: null,
        base_model: 'A340-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-213',
        icao: 'A342',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C4',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C4',
        engine_thrust: 151000.0,
        length: 59.39,
        wingspan: 60.3,
        tail_height: 17.03,
        range: 7600.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 303.0,
        remarks: null,
        base_model: 'A340-200'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A340-300',
        icao: 'A343',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C',
        engine_thrust: 151240.0,
        length: 63.69,
        wingspan: 60.3,
        tail_height: 16.99,
        range: 7150.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 335.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-311',
        icao: 'A343',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C2',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C2',
        engine_thrust: 139000.0,
        length: 63.69,
        wingspan: 60.3,
        tail_height: 16.99,
        range: 7150.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 335.0,
        remarks: null,
        base_model: 'A340-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-312',
        icao: 'A343',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C3',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C3',
        engine_thrust: 145000.0,
        length: 63.69,
        wingspan: 60.3,
        tail_height: 16.99,
        range: 7150.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 335.0,
        remarks: null,
        base_model: 'A340-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-313',
        icao: 'A343',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'CFM56-5C4',
        engine_manufacturer: 'CFM International',
        engine_model: 'CFM56-5C4',
        engine_thrust: 151000.0,
        length: 63.69,
        wingspan: 60.3,
        tail_height: 16.99,
        range: 7150.0,
        ceiling: 41000.0,
        max_speed: 493.0,
        passenger_capacity: 335.0,
        remarks: null,
        base_model: 'A340-300'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A340-500',
        icao: 'A345',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 553',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 553',
        engine_thrust: 275350.0,
        length: 67.93,
        wingspan: 63.45,
        tail_height: 17.53,
        range: 9000.0,
        ceiling: 41100.0,
        max_speed: 493.0,
        passenger_capacity: 313.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-541',
        icao: 'A345',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 553-61/553A2-61',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 553-61/553A2-61',
        engine_thrust: 275350.0,
        length: 67.93,
        wingspan: 63.45,
        tail_height: 17.53,
        range: 9000.0,
        ceiling: 41100.0,
        max_speed: 493.0,
        passenger_capacity: 313.0,
        remarks: null,
        base_model: 'A340-500'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-542',
        icao: 'A345',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 556A2-61',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 556A2-61',
        engine_thrust: 249000.0,
        length: 67.93,
        wingspan: 63.45,
        tail_height: 17.53,
        range: 9000.0,
        ceiling: 41100.0,
        max_speed: 493.0,
        passenger_capacity: 313.0,
        remarks: null,
        base_model: 'A340-500'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A340-600',
        icao: 'A346',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 556',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 556',
        engine_thrust: 275350.0,
        length: 75.36,
        wingspan: 63.45,
        tail_height: 17.93,
        range: 7550.0,
        ceiling: 41100.0,
        max_speed: 493.0,
        passenger_capacity: 380.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-642',
        icao: 'A346',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 556-61/556A2-61',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 556-61/556A2-61',
        engine_thrust: 249000.0,
        length: 75.36,
        wingspan: 63.45,
        tail_height: 17.93,
        range: 7550.0,
        ceiling: 41100.0,
        max_speed: 493.0,
        passenger_capacity: 380.0,
        remarks: null,
        base_model: 'A340-600'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A340-643',
        icao: 'A346',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 560A2-61',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 560A2-61',
        engine_thrust: 275350.0,
        length: 75.36,
        wingspan: 63.45,
        tail_height: 17.93,
        range: 7550.0,
        ceiling: 41100.0,
        max_speed: 493.0,
        passenger_capacity: 380.0,
        remarks: null,
        base_model: 'A340-600'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A350-900',
        icao: 'A359',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent XWB',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent XWB',
        engine_thrust: 374500.0,
        length: 66.8,
        wingspan: 64.75,
        tail_height: 17.05,
        range: 8100.0,
        ceiling: 43100.0,
        max_speed: 513.0,
        passenger_capacity: 325.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A350-941',
        icao: 'A359',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent XWB-84',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent XWB-84',
        engine_thrust: 375000.0,
        length: 66.8,
        wingspan: 64.75,
        tail_height: 17.05,
        range: 8100.0,
        ceiling: 43100.0,
        max_speed: 513.0,
        passenger_capacity: 325.0,
        remarks: null,
        base_model: 'A350-900'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A350-1000',
        icao: 'A35K',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent XWB',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent XWB',
        engine_thrust: 374500.0,
        length: 73.78,
        wingspan: 64.75,
        tail_height: 17.08,
        range: 8400.0,
        ceiling: 41450.0,
        max_speed: 513.0,
        passenger_capacity: 387.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A350-1041',
        icao: 'A35K',
        class: 'L',
        wake: 'H',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'RR Trent XWB-97',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent XWB-97',
        engine_thrust: 431000.0,
        length: 73.78,
        wingspan: 64.75,
        tail_height: 17.08,
        range: 8400.0,
        ceiling: 41450.0,
        max_speed: 513.0,
        passenger_capacity: 387.0,
        remarks: null,
        base_model: 'A350-1000'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A380',
        icao: 'A388',
        class: 'L',
        wake: 'S',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 900/EA GP7000',
        engine_manufacturer: 'Rolls-Royce/Engine Alliance',
        engine_model: 'Trent 900/GP7000',
        engine_thrust: 311000.0,
        length: 72.72,
        wingspan: 79.75,
        tail_height: 24.09,
        range: 8200.0,
        ceiling: 43000.0,
        max_speed: 551.0,
        passenger_capacity: 868.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'ACJ380-800',
        icao: 'A388',
        class: 'L',
        wake: 'S',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 900/EA GP7000',
        engine_manufacturer: 'Rolls-Royce/Engine Alliance',
        engine_model: 'Trent 900/GP7000',
        engine_thrust: 311000.0,
        length: 72.72,
        wingspan: 79.75,
        tail_height: 24.09,
        range: 9449.0,
        ceiling: 43000.0,
        max_speed: 551.0,
        passenger_capacity: 50.0,
        remarks: null,
        base_model: 'A380'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A380-841',
        icao: 'A388',
        class: 'L',
        wake: 'S',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 970(B)-84',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 970(B)-84',
        engine_thrust: 348310.0,
        length: 72.72,
        wingspan: 79.75,
        tail_height: 24.09,
        range: 8200.0,
        ceiling: 43000.0,
        max_speed: 551.0,
        passenger_capacity: 868.0,
        remarks: null,
        base_model: 'A380'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A380-842',
        icao: 'A388',
        class: 'L',
        wake: 'S',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'RR Trent 972(B)-84',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'Trent 972(B)-84',
        engine_thrust: 356810.0,
        length: 72.72,
        wingspan: 79.75,
        tail_height: 24.09,
        range: 8200.0,
        ceiling: 43000.0,
        max_speed: 551.0,
        passenger_capacity: 868.0,
        remarks: null,
        base_model: 'A380'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A380-861',
        icao: 'A388',
        class: 'L',
        wake: 'S',
        engine_type: 'J',
        engine_number: '4',
        engine_name: 'EA GP7270',
        engine_manufacturer: 'Engine Alliance',
        engine_model: 'GP7270',
        engine_thrust: 332440.0,
        length: 72.72,
        wingspan: 79.75,
        tail_height: 24.09,
        range: 8200.0,
        ceiling: 43000.0,
        max_speed: 551.0,
        passenger_capacity: 868.0,
        remarks: null,
        base_model: 'A380'
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 0,
        model: 'A400M Atlas',
        icao: 'A400',
        class: 'L',
        wake: 'H',
        engine_type: 'T',
        engine_number: '4',
        engine_name: 'EP TP400-D6',
        engine_manufacturer: 'Europrop International',
        engine_model: 'TP400-D6',
        engine_thrust: 11000.0,
        length: 45.1,
        wingspan: 42.4,
        tail_height: 14.7,
        range: 4698.0,
        ceiling: 40000.0,
        max_speed: 422.0,
        passenger_capacity: 116.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'AIRBUS',
        manufacturer_company: 'AIRBUS',
        is_varient: 1,
        model: 'A400M Grizzly',
        icao: 'A400',
        class: 'L',
        wake: 'H',
        engine_type: 'T',
        engine_number: '4',
        engine_name: 'EP TP400-D6',
        engine_manufacturer: 'Europrop International',
        engine_model: 'TP400-D6',
        engine_thrust: 11000.0,
        length: 45.1,
        wingspan: 42.4,
        tail_height: 14.7,
        range: 4698.0,
        ceiling: 40000.0,
        max_speed: 422.0,
        passenger_capacity: 116.0,
        remarks: null,
        base_model: 'A400M Atlas'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '152',
        icao: 'C152',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-235-L2C',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-235-L2C',
        engine_thrust: 110.0,
        length: 7.3,
        wingspan: 10.2,
        tail_height: 2.6,
        range: 414.0,
        ceiling: 14700.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'A152 Aerobat',
        icao: 'C152',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-235-L2C',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-235-L2C',
        engine_thrust: 110.0,
        length: 7.3,
        wingspan: 10.2,
        tail_height: 2.6,
        range: 414.0,
        ceiling: 14700.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: '152'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '172',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-360-L2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-L2A',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172A',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172B',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172C',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172D',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172D Powermatic',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300E',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300E',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172E',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172F',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172G',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172H',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-300',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-300',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172I',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-320-E2D',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-E2D',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172K',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-320-E2D',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-E2D',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172L',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-320-E2D',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-E2D',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172M Skyhawk',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-320-E2D',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-E2D',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172N Skyhawk',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-320-H2AD',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-H2AD',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172P Skyhawk',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-320-D2J',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2J',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172Q Cutlass',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-360-A4N',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4N',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172R Skyhawk',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-360-L2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-L2A',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172RG Cutlass',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-360-F1A6',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-F1A6',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '172S Skyhawk',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-360-L2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-L2A',
        engine_thrust: 160.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '172'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '182',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AB1A5',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AB1A5',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182A Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182B Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182C Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182D Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182E Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L / O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L / O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182F Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L / O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L / O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182G Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-L / O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-L / O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182H Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182J Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182K Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182L Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182M Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-R',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-R',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182N Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-R / O-470-S',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-R / O-470-S',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182Q Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-U',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-U',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182R Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-470-U',
        engine_manufacturer: 'Continental',
        engine_model: 'O-470-U',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182S Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AB1A5',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AB1A5',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '182T Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AB1A5',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AB1A5',
        engine_thrust: 230.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'T182',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-540-L3C5D',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-540-L3C5D',
        engine_thrust: 235.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: 'Turbocharged',
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'T182T Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'TIO-540-AK1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'TIO-540-AK1A',
        engine_thrust: 235.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: 'Turbocharged',
        base_model: '182'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '206 Stationair',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '206 Super Skywagon',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Super Skylane',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Super Skywagon',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'P206 Super Skylane',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'U206 Skywagon 206',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'U206 Stationair',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'U206 Stationair 6',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'U206 Super Skywagon',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Skywagon 206',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Stationair',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Stationair 6',
        icao: 'C206',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-540-AC1A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540-AC1A',
        engine_thrust: 300.0,
        length: 8.61,
        wingspan: 10.97,
        tail_height: 2.83,
        range: 730.0,
        ceiling: 15700.0,
        max_speed: 151.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: '206 Stationair'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '208 Caravan',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'PT6A-114A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PT6A-114A',
        engine_thrust: 675.0,
        length: 11.46,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '208A Cargomaster',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'PT6A-114A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PT6A-114A',
        engine_thrust: 675.0,
        length: 11.46,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '208B Grand Caravan',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'PT6A-114A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PT6A-114A',
        engine_thrust: 675.0,
        length: 12.66,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 11.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '208B Super Cargomaster',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'PT6A-114A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PT6A-114A',
        engine_thrust: 675.0,
        length: 12.66,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 11.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'U-27A',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'PT6A-114A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PT6A-114A',
        engine_thrust: 675.0,
        length: 11.46,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '208 Caravan 675',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'PT6A-114A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PT6A-114A',
        engine_thrust: 675.0,
        length: 11.46,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'AC-208 Combat Caravan',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'PT6A-114A',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'PT6A-114A',
        engine_thrust: 675.0,
        length: 11.46,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '208 Caravan 850',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'TPE331-12JR-701S',
        engine_manufacturer: 'Honeywell',
        engine_model: 'TPE331-12JR-701S',
        engine_thrust: 850.0,
        length: 11.46,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '208 Caravan 950',
        icao: 'C208',
        class: 'L',
        wake: 'L',
        engine_type: 'T',
        engine_number: '1',
        engine_name: 'TPE331-12JR-704AT',
        engine_manufacturer: 'Honeywell',
        engine_model: 'TPE331-12JR-704AT',
        engine_thrust: 1000.0,
        length: 11.46,
        wingspan: 15.88,
        tail_height: 4.55,
        range: 1070.0,
        ceiling: 25000.0,
        max_speed: 186.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '208 Caravan'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '421',
        icao: 'C421',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '2',
        engine_name: 'GTSIO-520-L',
        engine_manufacturer: 'Continental',
        engine_model: 'GTSIO-520-L',
        engine_thrust: 375.0,
        length: 11.09,
        wingspan: 12.53,
        tail_height: 3.49,
        range: 1487.0,
        ceiling: 30200.0,
        max_speed: 256.0,
        passenger_capacity: 6.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '421B Executive Commuter',
        icao: 'C421',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '2',
        engine_name: 'GTSIO-520-H',
        engine_manufacturer: 'Continental',
        engine_model: 'GTSIO-520-H',
        engine_thrust: 375.0,
        length: 11.09,
        wingspan: 12.53,
        tail_height: 3.49,
        range: 1487.0,
        ceiling: 30200.0,
        max_speed: 256.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: '421'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '421C Executive Commuter',
        icao: 'C421',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '2',
        engine_name: 'GTSIO-520-L/N',
        engine_manufacturer: 'Continental',
        engine_model: 'GTSIO-520-L/N',
        engine_thrust: 375.0,
        length: 11.09,
        wingspan: 12.53,
        tail_height: 3.49,
        range: 1487.0,
        ceiling: 30200.0,
        max_speed: 256.0,
        passenger_capacity: 6.0,
        remarks: null,
        base_model: '421'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '510 Citation Mustang',
        icao: 'C510',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW615F',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'PW615F',
        engine_thrust: 6490.0,
        length: 12.37,
        wingspan: 13.16,
        tail_height: 4.09,
        range: 1167.0,
        ceiling: 41000.0,
        max_speed: 420.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: '525 CitationJet',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-1AP-21',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-1AP-21',
        engine_thrust: 8740.0,
        length: 12.98,
        wingspan: 14.4,
        tail_height: 4.24,
        range: 1550.0,
        ceiling: 41000.0,
        max_speed: 404.0,
        passenger_capacity: 7.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525 CitationJet CJ1',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-1AP-21',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-1AP-21',
        engine_thrust: 8740.0,
        length: 12.98,
        wingspan: 14.4,
        tail_height: 4.24,
        range: 1550.0,
        ceiling: 41000.0,
        max_speed: 404.0,
        passenger_capacity: 7.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525 CitationJet CJ1+',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-1AP-21',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-1AP-21',
        engine_thrust: 8740.0,
        length: 12.98,
        wingspan: 14.4,
        tail_height: 4.24,
        range: 1550.0,
        ceiling: 41000.0,
        max_speed: 404.0,
        passenger_capacity: 7.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525 Citation M2',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-1AP-21',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-1AP-21',
        engine_thrust: 8740.0,
        length: 12.98,
        wingspan: 14.4,
        tail_height: 4.24,
        range: 1550.0,
        ceiling: 41000.0,
        max_speed: 404.0,
        passenger_capacity: 7.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525A CitationJet CJ2',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-2C',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-2C',
        engine_thrust: 11080.0,
        length: 14.53,
        wingspan: 15.19,
        tail_height: 4.27,
        range: 1781.0,
        ceiling: 45000.0,
        max_speed: 418.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525A CitationJet CJ2+',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-3A-24',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-3A-24',
        engine_thrust: 11080.0,
        length: 14.53,
        wingspan: 15.19,
        tail_height: 4.27,
        range: 1781.0,
        ceiling: 45000.0,
        max_speed: 418.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525B CitationJet CJ3',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-3A',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-3A',
        engine_thrust: 12540.0,
        length: 15.59,
        wingspan: 16.26,
        tail_height: 4.62,
        range: 2040.0,
        ceiling: 45000.0,
        max_speed: 416.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525B CitationJet CJ3+',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-3A',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-3A',
        engine_thrust: 12540.0,
        length: 15.59,
        wingspan: 16.26,
        tail_height: 4.62,
        range: 2040.0,
        ceiling: 45000.0,
        max_speed: 416.0,
        passenger_capacity: 9.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '525C CitationJet CJ4',
        icao: 'C525',
        class: 'L',
        wake: 'L',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'FJ44-4A',
        engine_manufacturer: 'Williams',
        engine_model: 'FJ44-4A',
        engine_thrust: 16110.0,
        length: 16.26,
        wingspan: 15.49,
        tail_height: 4.69,
        range: 2165.0,
        ceiling: 45000.0,
        max_speed: 451.0,
        passenger_capacity: 10.0,
        remarks: null,
        base_model: '525 CitationJet'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: 'Citation V',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '560 Citation Encore',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: '560 Citation Ultra',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Citation 5',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Citation Encore',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Citation Ultra',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'OT-47 Citation Ultra',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'UC-35 Citation Encore',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'UC-35 Citation Ultra',
        icao: 'C560',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'JT15D-5D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'JT15D-5D',
        engine_thrust: 13550.0,
        length: 12.91,
        wingspan: 15.9,
        tail_height: 4.57,
        range: 11960.0,
        ceiling: 45000.0,
        max_speed: 430.0,
        passenger_capacity: 8.0,
        remarks: null,
        base_model: 'Citation V'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: 'Citation Sovereign',
        icao: 'C680',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW306D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'PW306D',
        engine_thrust: 26280.0,
        length: 19.35,
        wingspan: 22.04,
        tail_height: 6.2,
        range: 3200.0,
        ceiling: 47000.0,
        max_speed: 533.0,
        passenger_capacity: 12.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Citation Sovereign+',
        icao: 'C680',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'PW306D',
        engine_manufacturer: 'Pratt & Whitney Canada',
        engine_model: 'PW306D',
        engine_thrust: 26280.0,
        length: 19.35,
        wingspan: 22.04,
        tail_height: 6.2,
        range: 3200.0,
        ceiling: 47000.0,
        max_speed: 533.0,
        passenger_capacity: 12.0,
        remarks: null,
        base_model: 'Citation Sovereign'
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 0,
        model: 'Citation X',
        icao: 'C750',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'AE 3007C2',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'AE 3007C2',
        engine_thrust: 31290.0,
        length: 22.43,
        wingspan: 21.09,
        tail_height: 5.86,
        range: 3460.0,
        ceiling: 51000.0,
        max_speed: 551.0,
        passenger_capacity: 12.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'CESSNA',
        manufacturer_company: 'CESSNA',
        is_varient: 1,
        model: 'Citation X+',
        icao: 'C750',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '2',
        engine_name: 'AE 3007C2',
        engine_manufacturer: 'Rolls-Royce',
        engine_model: 'AE 3007C2',
        engine_thrust: 31290.0,
        length: 22.43,
        wingspan: 21.09,
        tail_height: 5.86,
        range: 3460.0,
        ceiling: 51000.0,
        max_speed: 551.0,
        passenger_capacity: 12.0,
        remarks: null,
        base_model: 'Citation X'
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 0,
        model: 'F16 Fighting Falcon',
        icao: 'F16',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F100',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'F100-PW-220',
        engine_thrust: 127000.0,
        length: 15.06,
        wingspan: 9.96,
        tail_height: null,
        range: 2280.0,
        ceiling: 50000.0,
        max_speed: 1333.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 1,
        model: 'F-16A Fighting Falcon',
        icao: 'F16',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F100',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'F100-PW-220',
        engine_thrust: 127000.0,
        length: 15.06,
        wingspan: 9.96,
        tail_height: null,
        range: 2280.0,
        ceiling: 50000.0,
        max_speed: 1333.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: 'F16 Fighting Falcon'
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 1,
        model: 'F-16B Fighting Falcon',
        icao: 'F16',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F100',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'F100-PW-220',
        engine_thrust: 127000.0,
        length: 15.06,
        wingspan: 9.96,
        tail_height: null,
        range: 2280.0,
        ceiling: 50000.0,
        max_speed: 1333.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: 'F16 Fighting Falcon'
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 1,
        model: 'F-16C Fighting Falcon',
        icao: 'F16',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F110',
        engine_manufacturer: 'General Electric',
        engine_model: 'F110-GE-129',
        engine_thrust: 127000.0,
        length: 15.06,
        wingspan: 9.96,
        tail_height: null,
        range: 2280.0,
        ceiling: 50000.0,
        max_speed: 1333.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: 'F16 Fighting Falcon'
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 1,
        model: 'F-16D Fighting Falcon',
        icao: 'F16',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F110',
        engine_manufacturer: 'General Electric',
        engine_model: 'F110-GE-129',
        engine_thrust: 127000.0,
        length: 15.06,
        wingspan: 9.96,
        tail_height: null,
        range: 2280.0,
        ceiling: 50000.0,
        max_speed: 1333.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: 'F16 Fighting Falcon'
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 0,
        model: 'F-35 Lightning II',
        icao: 'F35',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F135',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'F125-PW-100',
        engine_thrust: 191000.0,
        length: 15.67,
        wingspan: 10.7,
        tail_height: null,
        range: 1200.0,
        ceiling: 50000.0,
        max_speed: 1073.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 1,
        model: 'F-35A Lightning II (CTOL)',
        icao: 'F35',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F135',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'F125-PW-100',
        engine_thrust: 191000.0,
        length: 15.67,
        wingspan: 10.7,
        tail_height: null,
        range: 1200.0,
        ceiling: 50000.0,
        max_speed: 1073.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: 'F-35 Lightning II'
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 1,
        model: 'F-35B Lightning II (STOVL)',
        icao: 'F35',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F135',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'F125-PW-100',
        engine_thrust: 191000.0,
        length: 15.67,
        wingspan: 10.7,
        tail_height: null,
        range: 900.0,
        ceiling: 50000.0,
        max_speed: 1073.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: 'F-35 Lightning II'
    },
    {
        manufacturer_name: 'LOCKHEED MARTIN',
        manufacturer_company: 'LOCKHEED MARTIN',
        is_varient: 1,
        model: 'F-35C Lightning II (CATOBAR)',
        icao: 'F35',
        class: 'L',
        wake: 'M',
        engine_type: 'J',
        engine_number: '1',
        engine_name: 'F135',
        engine_manufacturer: 'Pratt & Whitney',
        engine_model: 'F125-PW-100',
        engine_thrust: 191000.0,
        length: 15.5,
        wingspan: 13.1,
        tail_height: null,
        range: 1200.0,
        ceiling: 50000.0,
        max_speed: 1073.0,
        passenger_capacity: 0.0,
        remarks: null,
        base_model: 'F-35 Lightning II'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'J-3 Cub',
        icao: 'J3',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Continental A-40',
        engine_manufacturer: 'Continental',
        engine_model: 'A-40',
        engine_thrust: 40.0,
        length: 6.83,
        wingspan: 10.74,
        tail_height: 2.03,
        range: 191.0,
        ceiling: 11500.0,
        max_speed: 76.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-28',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-140 Cherokee 140-4',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-140 Cherokee Cruiser',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-140 Cherokee Flite Liner',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-150 Cherokee',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-151 Cherokee Warrior',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-160 Cherokee',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-161 Cadet',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-161 Cherokee Warrior 2',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-161 Warrior 2',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-161 Warrior 3',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-180 Cherokee',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-180 Cherokee Archer',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-180 Cherokee Challenger',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-180TG Cherokee Chief',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-181 Archer 2',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-181 Archer 3',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-181 Cherokee Archer 2',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-181 Archer TX',
        icao: 'P28A',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-28B',
        icao: 'P28B',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-201T Turbo Dakota',
        icao: 'P28B',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28B'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-235 Cherokee',
        icao: 'P28B',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28B'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-235 Cherokee Charger',
        icao: 'P28B',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28B'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-235 Cherokee Pathfinder',
        icao: 'P28B',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28B'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28-236 Dakota',
        icao: 'P28B',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28B'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-28R',
        icao: 'P28R',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-180 Cherokee Arrow',
        icao: 'P28R',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28R'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-200 Cherokee Arrow',
        icao: 'P28R',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28R'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-200 Cherokee Arrow 2',
        icao: 'P28R',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28R'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-201 Arrow 3',
        icao: 'P28R',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28R'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-201 Cherokee Arrow 3',
        icao: 'P28R',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28R'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-201 Arrow',
        icao: 'P28R',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28R'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-28S',
        icao: 'P28S',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-201T Turbo Arrow 3',
        icao: 'P28S',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28S'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28R-201T Turbo Arrow',
        icao: 'P28S',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-D2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-D2A',
        engine_thrust: 160.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28S'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-28T',
        icao: 'P28T',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28RT-201 Arrow 4',
        icao: 'P28T',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28T'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-28U',
        icao: 'P28U',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-28RT-201T Turbo Arrow 4',
        icao: 'P28U',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-360-A4A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-360-A4A',
        engine_thrust: 180.0,
        length: 7.1,
        wingspan: 9.14,
        tail_height: 2.23,
        range: 465.0,
        ceiling: 14300.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-28U'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-11 Cub Special',
        icao: 'PA11',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Continental A65-8',
        engine_manufacturer: 'Continental',
        engine_model: 'A65-8',
        engine_thrust: 65.0,
        length: 6.8,
        wingspan: 10.7,
        tail_height: 2.03,
        range: 350.0,
        ceiling: 16000.0,
        max_speed: 97.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-11 Cub Special',
        icao: 'PA11',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Continental C90-8',
        engine_manufacturer: 'Continental',
        engine_model: 'C90-8',
        engine_thrust: 95.0,
        length: 6.8,
        wingspan: 10.7,
        tail_height: 2.03,
        range: 350.0,
        ceiling: 16000.0,
        max_speed: 97.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: 'PA-11 Cub Special'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-12 Super Cruiser',
        icao: 'PA12',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-235-C',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-235-C',
        engine_thrust: 108.0,
        length: 6.96,
        wingspan: 10.81,
        tail_height: 2.08,
        range: 521.0,
        ceiling: 12600.0,
        max_speed: 91.0,
        passenger_capacity: 2.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-18 Super Cub',
        icao: 'PA18',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320',
        engine_thrust: 150.0,
        length: 6.88,
        wingspan: 10.73,
        tail_height: 2.05,
        range: 460.0,
        ceiling: 19000.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'L-21 Super Cub',
        icao: 'PA18',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320',
        engine_thrust: 150.0,
        length: 6.88,
        wingspan: 10.73,
        tail_height: 2.05,
        range: 460.0,
        ceiling: 19000.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: 'PA-18 Super Cub'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-18 Super Cub',
        icao: 'PA18',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320',
        engine_thrust: 150.0,
        length: 6.88,
        wingspan: 10.73,
        tail_height: 2.05,
        range: 460.0,
        ceiling: 19000.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: 'PA-18 Super Cub'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'U-7 Super Cub',
        icao: 'PA18',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320',
        engine_thrust: 150.0,
        length: 6.88,
        wingspan: 10.73,
        tail_height: 2.05,
        range: 460.0,
        ceiling: 19000.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: 'PA-18 Super Cub'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'Super Cub',
        icao: 'PA18',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320',
        engine_thrust: 150.0,
        length: 6.88,
        wingspan: 10.73,
        tail_height: 2.05,
        range: 460.0,
        ceiling: 19000.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: 'PA-18 Super Cub'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-22 Tri-Pacer',
        icao: 'PA22',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-B',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-B',
        engine_thrust: 160.0,
        length: 6.25,
        wingspan: 8.92,
        tail_height: 2.54,
        range: 500.0,
        ceiling: 16500.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-22 Caribbean',
        icao: 'PA22',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-B',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-B',
        engine_thrust: 160.0,
        length: 6.25,
        wingspan: 8.92,
        tail_height: 2.54,
        range: 500.0,
        ceiling: 16500.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-22 Tri-Pacer'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 1,
        model: 'PA-22 Colt',
        icao: 'PA22',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming O-320-B',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-320-B',
        engine_thrust: 160.0,
        length: 6.25,
        wingspan: 8.92,
        tail_height: 2.54,
        range: 500.0,
        ceiling: 16500.0,
        max_speed: 123.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'PA-22 Tri-Pacer'
    },
    {
        manufacturer_name: 'PIPER',
        manufacturer_company: 'PIPER',
        is_varient: 0,
        model: 'PA-24 Comanche',
        icao: 'PA24',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'Lycoming IO-540',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-540',
        engine_thrust: 260.0,
        length: 7.62,
        wingspan: 10.97,
        tail_height: 2.29,
        range: 1225.0,
        ceiling: 19500.0,
        max_speed: 169.0,
        passenger_capacity: 5.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'REIMS AVIATION',
        manufacturer_company: 'REIMS AVIATION',
        is_varient: 0,
        model: 'F152',
        icao: 'C152',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-235-L2C',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-235-L2C',
        engine_thrust: 110.0,
        length: 7.3,
        wingspan: 10.2,
        tail_height: 2.6,
        range: 414.0,
        ceiling: 14700.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'REIMS AVIATION',
        manufacturer_company: 'REIMS AVIATION',
        is_varient: 1,
        model: 'FA152 Aerobat',
        icao: 'C152',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-235-L2C',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-235-L2C',
        engine_thrust: 110.0,
        length: 7.3,
        wingspan: 10.2,
        tail_height: 2.6,
        range: 414.0,
        ceiling: 14700.0,
        max_speed: 110.0,
        passenger_capacity: 1.0,
        remarks: null,
        base_model: 'F152'
    },
    {
        manufacturer_name: 'REIMS AVIATION',
        manufacturer_company: 'REIMS AVIATION',
        is_varient: 0,
        model: 'F172',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-360-L2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-360-L2A',
        engine_thrust: 2091.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: null
    },
    {
        manufacturer_name: 'REIMS AVIATION',
        manufacturer_company: 'REIMS AVIATION',
        is_varient: 1,
        model: 'F172 Skyhawk',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'IO-360-L2A',
        engine_manufacturer: 'Lycoming',
        engine_model: 'IO-360-L2A',
        engine_thrust: 2091.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'F172'
    },
    {
        manufacturer_name: 'REIMS AVIATION',
        manufacturer_company: 'REIMS AVIATION',
        is_varient: 1,
        model: 'F172J Reims Rocket',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-360-H(B)',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-360-H(B)',
        engine_thrust: 2091.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'F172'
    },
    {
        manufacturer_name: 'REIMS AVIATION',
        manufacturer_company: 'REIMS AVIATION',
        is_varient: 1,
        model: 'F172J Hawk XP',
        icao: 'C172',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'GO-360K(B)',
        engine_manufacturer: 'Continental',
        engine_model: 'GO-360K(B)',
        engine_thrust: 2091.0,
        length: 8.28,
        wingspan: 11.0,
        tail_height: 2.72,
        range: 696.0,
        ceiling: 13500.0,
        max_speed: 163.0,
        passenger_capacity: 3.0,
        remarks: null,
        base_model: 'F172'
    },
    {
        manufacturer_name: 'REIMS AVIATION',
        manufacturer_company: 'REIMS AVIATION',
        is_varient: 0,
        model: 'F182 Skylane',
        icao: 'C182',
        class: 'L',
        wake: 'L',
        engine_type: 'P',
        engine_number: '1',
        engine_name: 'O-540-L3C5D',
        engine_manufacturer: 'Lycoming',
        engine_model: 'O-540-L3C5D',
        engine_thrust: 235.0,
        length: 8.84,
        wingspan: 11.0,
        tail_height: 2.8,
        range: 930.0,
        ceiling: 18100.0,
        max_speed: 150.0,
        passenger_capacity: 3.0,
        remarks: 'Retractable Gear',
        base_model: null
    }
];

/* examples/04-aircraft-range/plugin.svelte generated by Svelte v4.2.11 */

function add_css(target) {
	append_styles(target, "svelte-1ajhu40", ".card.selected.svelte-1ajhu40{border:2px solid darkorange}p.svelte-1ajhu40{line-height:1.8}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[15] = list[i];
	child_ctx[24] = i;
	const constants_0 = /*aircraft*/ child_ctx[15];
	child_ctx[16] = constants_0.model;
	child_ctx[17] = constants_0.passenger_capacity;
	child_ctx[18] = constants_0.range;
	child_ctx[19] = constants_0.max_speed;
	child_ctx[20] = constants_0.icao;
	child_ctx[21] = constants_0.length;
	child_ctx[22] = constants_0.wingspan;
	return child_ctx;
}

// (21:4) {#each aircrafts as aircraft,index }
function create_each_block(ctx) {
	let div4;
	let div3;
	let div0;
	let span;
	let t1;
	let div2;
	let div1;
	let t3;
	let t4_value = /*passenger_capacity*/ ctx[17] + "";
	let t4;
	let t5;
	let t6_value = /*range*/ ctx[18] + "";
	let t6;
	let t7;
	let t8_value = /*max_speed*/ ctx[19] + "";
	let t8;
	let t9;
	let t10_value = /*length*/ ctx[21] + "";
	let t10;
	let t11;
	let t12_value = /*wingspan*/ ctx[22] + "";
	let t12;
	let t13;
	let t14;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[7](/*index*/ ctx[24]);
	}

	return {
		c() {
			div4 = element("div");
			div3 = element("div");
			div0 = element("div");
			span = element("span");
			span.textContent = `${/*icao*/ ctx[20]}`;
			t1 = space();
			div2 = element("div");
			div1 = element("div");
			div1.textContent = `${/*model*/ ctx[16]}`;
			t3 = text("\n                    Capacity: ");
			t4 = text(t4_value);
			t5 = text("PAX. Range: ");
			t6 = text(t6_value);
			t7 = text(". Max speed: ");
			t8 = text(t8_value);
			t9 = text("kt, Length: ");
			t10 = text(t10_value);
			t11 = text("m, Wingspan: ");
			t12 = text(t12_value);
			t13 = text("m");
			t14 = space();
			attr(span, "class", "badge fg-white size-xs bg-red");
			attr(div0, "class", "card__image");
			set_style(div0, "background-image", "url('https://gallery-admin.windy.com/albums/a/jet.jpg?w=300')");
			attr(div1, "class", "card__title");
			attr(div2, "class", "card__content");
			attr(div3, "class", "card__wrapper");
			attr(div4, "class", "card mb-20 clickable svelte-1ajhu40");
			toggle_class(div4, "selected", /*index*/ ctx[24] === /*selected*/ ctx[0]);
		},
		m(target, anchor) {
			insert(target, div4, anchor);
			append(div4, div3);
			append(div3, div0);
			append(div0, span);
			append(div3, t1);
			append(div3, div2);
			append(div2, div1);
			append(div2, t3);
			append(div2, t4);
			append(div2, t5);
			append(div2, t6);
			append(div2, t7);
			append(div2, t8);
			append(div2, t9);
			append(div2, t10);
			append(div2, t11);
			append(div2, t12);
			append(div2, t13);
			append(div4, t14);

			if (!mounted) {
				dispose = listen(div4, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty & /*selected*/ 1) {
				toggle_class(div4, "selected", /*index*/ ctx[24] === /*selected*/ ctx[0]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div4);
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
	let p0;
	let t5;
	let p1;
	let t7;
	let p2;
	let t9;
	let hr;
	let t10;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(/*aircrafts*/ ctx[2]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[1]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[1]}`;
			t3 = space();
			p0 = element("p");
			p0.textContent = "This plugin requires lat, lon as starting parameter.";
			t5 = space();
			p1 = element("p");
			p1.textContent = "It can be opened from the contextmenu (RH mouse click on map) and it is sensitive to singleclicks on the map.";
			t7 = space();
			p2 = element("p");
			p2.textContent = "Click on the map to change the location.";
			t9 = space();
			hr = element("hr");
			t10 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(p0, "class", "svelte-1ajhu40");
			attr(p1, "class", "svelte-1ajhu40");
			attr(p2, "class", "size-l svelte-1ajhu40");
			attr(section, "class", "plugin__content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, p0);
			append(section, t5);
			append(section, p1);
			append(section, t7);
			append(section, p2);
			append(section, t9);
			append(section, hr);
			append(section, t10);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(section, null);
				}
			}

			if (!mounted) {
				dispose = listen(div1, "click", /*click_handler*/ ctx[6]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*selected, aircrafts*/ 5) {
				each_value = ensure_array_like(/*aircrafts*/ ctx[2]);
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
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(section);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	const { name, title } = config;
	let marker = null;
	let circle = null;
	let selected = 0;
	let selectedLat = 50;
	let selectedLon = 14;
	const filteredAircrafts = database.filter(({ range }) => range > 500 && range < 2500);

	for (let i = filteredAircrafts.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[filteredAircrafts[i], filteredAircrafts[j]] = [filteredAircrafts[j], filteredAircrafts[i]];
	}

	const aircrafts = filteredAircrafts;

	const removeMapItems = () => {
		if (marker) {
			marker.remove();
			marker = null;
		}

		if (circle) {
			circle.remove();
			circle = null;
		}
	};

	const drawMarkerAndCircle = (latLon, range) => {
		removeMapItems();
		const { lat, lon } = latLon;
		marker = new L.Marker({ lat, lng: lon }, { icon: markers.pulsatingIcon }).addTo(map);
		circle = new L.Circle({ lat, lng: lon }, { radius: range * 1000 }).addTo(map);
	};

	const setLocation = latLon => {
		const { lat, lon } = latLon;
		$$invalidate(4, selectedLat = lat);
		$$invalidate(5, selectedLon = lon);
		removeMapItems();
	};

	const onopen = params => {
		if (!params) {
			params = getMyLatestPos();
		}

		const { lat, lon } = params;
		centerMap({ lat, lon, zoom: 3 });
		setLocation(params);
	};

	onMount(() => {
		singleclick.on(name, setLocation);
	});

	onDestroy(() => {
		removeMapItems();
		singleclick.off(name, setLocation);
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_1 = index => $$invalidate(0, selected = index);

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*selectedLat, selectedLon*/ 48) {
			setUrl(name, { lat: selectedLat, lon: selectedLon });
		}

		if ($$self.$$.dirty & /*selectedLat, selectedLon, selected*/ 49) {
			drawMarkerAndCircle({ lat: selectedLat, lon: selectedLon }, aircrafts[selected].range);
		}
	};

	return [
		selected,
		title,
		aircrafts,
		onopen,
		selectedLat,
		selectedLon,
		click_handler,
		click_handler_1
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 3 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[3];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
