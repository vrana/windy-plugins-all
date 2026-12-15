const __pluginConfig =  {
  "name": "windy-plugin-contrails",
  "version": "1.1.0",
  "icon": "🛫",
  "title": "Contrail finder",
  "description": "This app helps the user discover the right conditions for contrail formation",
  "author": "Ioana Logafatu",
  "repository": "https://github.com/IoanaLogafatu/windy-plugin-contrails",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/contrails",
  "listenToSingleclick": true,
  "addToContextmenu": true,
  "private": false,
  "built": 1716888369695,
  "builtReadable": "2024-05-28T09:26:09.695Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import reverseName from '@windy/reverseName';
const reverseName = W.reverseName;

// transformCode: import windyFetch from '@windy/fetch';
const windyFetch = W.fetch;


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
	{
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
    name: 'windy-plugin-contrails',
    version: '1.1.0',
    icon: '🛫',
    title: 'Contrail finder',
    description: 'This app helps the user discover the right conditions for contrail formation',
    author: 'Ioana Logafatu',
    repository: 'https://github.com/IoanaLogafatu/windy-plugin-contrails',
    desktopUI: 'rhpane',
    mobileUI: 'fullscreen',
    routerPath: '/contrails',
    listenToSingleclick: true,
    addToContextmenu: true,
    private: false
};

class Utility {
    static linearInterpolation(y1, y2, ratio) {
        return Math.round(y1 + (y2 - y1) * ratio);
    }
    static locationDetails(locationObject) {
        const { name, region, lat, lon } = locationObject;
        const nameRegion = name === region ? name : `${name}, ${region}`;
        const formattedLat = lat.toFixed(2);
        const formattedLon = lon.toFixed(2);
        return `${nameRegion} (${formattedLat}, ${formattedLon})`;
    }
    static prediction(temperature, applemanCutoff, persistentCutoff, humidityIce, humidityWater) {
        if (temperature > applemanCutoff) {
            return '';
        }
        if (humidityIce >= 100 && temperature <= persistentCutoff) {
            return "Long, possibly persistent";
        }
        if (humidityIce < 30) {
            return "Minimal contrails may be seen";
        } else if (humidityIce >= 30 && humidityIce < 85) {
            return "Short contrails possible";
        } else {
            return "Longer contrails possible";
        }
    }
}

const ApplemanLookup = {
    30.0: [
        -69.61,
        -68.67,
        -67.36,
        -64.93,
        -61.74
    ],
    50.0: [
        -65.53,
        -64.54,
        -63.17,
        -60.64,
        -57.15
    ],
    100.0: [
        -59.68,
        -58.63,
        -57.17,
        -54.47,
        -50.92
    ],
    115.0: [
        -58.45,
        -57.39,
        -55.91,
        -53.17,
        -49.61
    ],
    130.0: [
        -57.36,
        -56.29,
        -54.79,
        -52.02,
        -48.43
    ],
    150.0: [
        -56.07,
        -54.99,
        -53.47,
        -50.66,
        -47.01
    ],
    175.0: [
        -54.67,
        -53.56,
        -52.02,
        -49.18,
        -45.42
    ],
    200.0: [
        -53.43,
        -52.31,
        -50.76,
        -47.87,
        -44.12
    ],
    250.0: [
        -51.33,
        -50.19,
        -48.60,
        -45.65,
        -41.80
    ],
    300.0: [
        -49.58,
        -48.42,
        -46.80,
        -43.79,
        -39.87
    ],
    350.0: [
        -48.07,
        -46.89,
        -45.25,
        -42.20,
        -38.23
    ],
    400.0: [
        -46.75,
        -45.55,
        -43.89,
        -40.80,
        -36.77
    ],
    450.0: [
        -45.57,
        -44.36,
        -42.67,
        -39.54,
        -35.46
    ],
    500.0: [
        -44.50,
        -43.27,
        -41.57,
        -38.41,
        -34.28
    ],
    600.0: [
        -42.62,
        -41.37,
        -39.63,
        -36.41,
        -32.18
    ],
    700.0: [
        -41.00,
        -39.73,
        -37.97,
        -34.69,
        -30.40
    ],
    800.0: [
        -39.58,
        -38.29,
        -36.50,
        -33.18,
        -28.84
    ],
    900.0: [
        -38.30,
        -37.00,
        -35.19,
        -31.82,
        -27.43
    ],
    1000.0: [
        -37.15,
        -35.84,
        -34.00,
        -30.60,
        -26.15
    ]
};

const PersistentMaximumLookup = {
    30.0: -67.64,
    50.0: -63.34,
    100.0: -57.13,
    115.0: -55.82,
    130.0: -54.66,
    150.0: -53.28,
    175.0: -51.77,
    200.0: -50.44,
    250.0: -48.16,
    300.0: -46.25,
    350.0: -44.61,
    400.0: -43.16,
    450.0: -41.85,
    500.0: -40.67,
    600.0: -38.58,
    700.0: -36.77,
    800.0: -35.17,
    900.0: -33.73,
    1000.0: -32.42
};

class Appleman {
    static HumidityLevels = [
        0,
        30,
        60,
        90,
        100
    ];
    pressure;
    levelArray;
    validData;
    constructor(pressure){
        this.pressure = pressure;
        this.retrieveAppleman();
    }
    get isValid() {
        return this.validData;
    }
    get low() {
        return this.levelArray[0];
    }
    get high() {
        return this.levelArray[4];
    }
    retrieveAppleman() {
        const keys = Object.keys(ApplemanLookup).map(Number).sort((a, b)=>a - b);
        const lowerKeyIndex = keys.findIndex((key)=>key > this.pressure) - 1;
        if (lowerKeyIndex === -1 || lowerKeyIndex === keys.length - 1) {
            this.validData = false;
            this.levelArray = [
                0,
                0,
                0,
                0,
                0
            ];
        } else {
            this.validData = true;
            const lowerKey = keys[lowerKeyIndex];
            const higherKey = keys[lowerKeyIndex + 1];
            const ratio = (this.pressure - lowerKey) / (higherKey - lowerKey);
            const lowerData = ApplemanLookup[lowerKey];
            const higherData = ApplemanLookup[higherKey];
            const interpolatedData = lowerData.map((value, index)=>Utility.linearInterpolation(value, higherData[index], ratio));
            this.levelArray = interpolatedData;
        }
    }
    cutOffTemp(rh) {
        if (rh <= 0) return this.levelArray[0];
        if (rh >= 100) return this.levelArray[4];
        const upperIndex = Appleman.HumidityLevels.findIndex((level)=>level >= rh);
        const lowerIndex = upperIndex - 1;
        const lowerRH = Appleman.HumidityLevels[lowerIndex];
        const upperRH = Appleman.HumidityLevels[upperIndex];
        const ratio = (rh - lowerRH) / (upperRH - lowerRH);
        const interpolatedValue = Utility.linearInterpolation(this.levelArray[lowerIndex], this.levelArray[upperIndex], ratio);
        return interpolatedValue;
    }
    get persistentCutoff() {
        const pressures = Object.keys(PersistentMaximumLookup).map(Number).sort((a, b)=>a - b);
        const lowerBoundIndex = pressures.findIndex((p)=>p >= this.pressure) - 1;
        if (lowerBoundIndex === -1) {
            return PersistentMaximumLookup[pressures[0]];
        } else if (lowerBoundIndex === pressures.length - 1 || pressures[lowerBoundIndex + 1] === undefined) {
            return PersistentMaximumLookup[pressures[lowerBoundIndex]];
        }
        const lowerPressure = pressures[lowerBoundIndex];
        const upperPressure = pressures[lowerBoundIndex + 1];
        const ratio = (this.pressure - lowerPressure) / (upperPressure - lowerPressure);
        return Utility.linearInterpolation(PersistentMaximumLookup[lowerPressure], PersistentMaximumLookup[upperPressure], ratio);
    }
}

class Contrail {
    _rawdata = [];
    _flightLevels = [];
    _clickLocation = '';
    _forecastDate = 0;
    _model = '';
    _forecastColumn = 0;
    get flightLevels() {
        return this._flightLevels;
    }
    get clickLocation() {
        return this._clickLocation;
    }
    get forecastDate() {
        const date = new Date(this._forecastDate);
        return date.toString();
    }
    get model() {
        return this._model;
    }
    async handleEvent(ev) {
        try {
            const product = await store.get('product');
            const locationObject = await reverseName.get({
                lat: ev.lat,
                lon: ev.lon
            });
            this._clickLocation = Utility.locationDetails(locationObject);
            const weatherData = await this.fetchData(ev.lat, ev.lon, product);
            this.findNearestColumn(weatherData.data.data.hours);
            this._forecastDate = weatherData.data.data.hours[this._forecastColumn];
            this._model = weatherData.data.header.model;
            this.updateWeatherStats(weatherData.data);
        } catch (error) {
            console.error('* * * An error occurred:', error);
        }
    }
    findNearestColumn(epoch) {
        const currentTime = Date.now();
        let closestIndex = -1;
        let closestDiff = Infinity;
        for(let i = 0; i < epoch.length; i++){
            const diff = Math.abs(epoch[i] - currentTime);
            if (diff < closestDiff) {
                closestDiff = diff;
                closestIndex = i;
            }
        }
        this._forecastColumn = closestIndex;
    }
    fetchData(lat, lon, product) {
        return windyFetch.getMeteogramForecastData(product, {
            lat,
            lon
        });
    }
    updateWeatherStats = (weatherData)=>{
        this._rawdata = [];
        for(const key in weatherData.data){
            if (key.startsWith('gh-')) {
                const suffix = key.split('gh-')[1];
                const tempKey = `temp-${suffix}`;
                const humidityKey = `rh-${suffix}`;
                const pressure = +suffix.slice(0, -1);
                const heightInMeters = +weatherData.data[key][this._forecastColumn];
                const height = +(heightInMeters * 3.28084).toFixed(this._forecastColumn);
                const temperature = +(weatherData.data[tempKey][this._forecastColumn] - 273.15).toFixed(0);
                const humidityWater = +weatherData.data[humidityKey][this._forecastColumn].toFixed(0);
                const humidityIce = this.getRHi(humidityWater, temperature);
                const appleman0 = 0;
                const appleman100 = 0;
                const applemanTemp = 0;
                const persistent = 0;
                const human = '';
                const ditto = false;
                this._rawdata.push({
                    pressure,
                    height,
                    temperature,
                    humidityWater,
                    humidityIce,
                    appleman0,
                    appleman100,
                    applemanTemp,
                    persistent,
                    human,
                    ditto
                });
            }
        }
        this._rawdata.sort((a, b)=>b.height - a.height);
        console.log('Processed Layers Data:', this._rawdata);
        this._flightLevels = this.stratify(this._rawdata);
        console.log('Stratified Data:', this.flightLevels);
    };
    getRHi(RHw, temperature) {
        const RHi = RHw * (0.89 - 0.0148 * temperature);
        return Math.round(RHi);
    }
    stratify(data) {
        const result = [];
        const startHeight = Math.floor(data[0].height / 1000) * 1000;
        let endHeight = Math.floor(data[data.length - 1].height / 1000) * 1000;
        const step = 1000;
        if (endHeight < 20000) {
            endHeight = 20000;
        }
        let previousHuman = '';
        for(let height = startHeight; height >= endHeight; height -= step){
            const upperBoundIndex = data.findIndex((d)=>d.height <= height);
            if (upperBoundIndex === -1) {
                result.push({
                    ...data[data.length - 1],
                    height
                });
            } else if (upperBoundIndex === 0 || data[upperBoundIndex].height === height) {
                result.push({
                    ...data[upperBoundIndex],
                    height
                });
            } else {
                const upper = data[upperBoundIndex];
                const lower = data[upperBoundIndex - 1];
                const currentLayer = this.interpolate(lower, upper, height, previousHuman);
                previousHuman = currentLayer.human;
                result.push(currentLayer);
            }
        }
        return result;
    }
    interpolate(lower, upper, targetHeight, previousHuman) {
        const ratio = (targetHeight - upper.height) / (lower.height - upper.height);
        const pressure = Utility.linearInterpolation(upper.pressure, lower.pressure, ratio);
        const appleman = new Appleman(pressure);
        const humidityWater = Utility.linearInterpolation(upper.humidityWater, lower.humidityWater, ratio);
        const applemanCutoff = appleman.cutOffTemp(humidityWater);
        const humidityIce = Utility.linearInterpolation(upper.humidityIce, lower.humidityIce, ratio);
        const temperature = Utility.linearInterpolation(upper.temperature, lower.temperature, ratio);
        const human = Utility.prediction(temperature, applemanCutoff, appleman.persistentCutoff, humidityIce, humidityWater);
        let ditto = false;
        if (human === previousHuman && human !== '') {
            ditto = true;
        }
        const interpolated = {
            height: targetHeight,
            pressure: pressure,
            temperature: temperature,
            humidityWater: humidityWater,
            humidityIce: humidityIce,
            appleman0: appleman.low,
            appleman100: appleman.high,
            applemanTemp: applemanCutoff,
            persistent: appleman.persistentCutoff,
            human: human,
            ditto: ditto
        };
        return interpolated;
    }
}

/* src/plugin.svelte generated by Svelte v4.2.17 */

function add_css(target) {
	append_styles(target, "svelte-1xwm1h6", ".weather-stats.svelte-1xwm1h6.svelte-1xwm1h6{display:flex;flex-direction:column;padding:10px;background-color:ivory}.weather-stats.svelte-1xwm1h6 th.svelte-1xwm1h6{color:black;background-color:#f0f0f0}.weather-stats.svelte-1xwm1h6 table.svelte-1xwm1h6{width:100%}.weather-stats.svelte-1xwm1h6 .green-text.svelte-1xwm1h6{color:green}.weather-stats.svelte-1xwm1h6 .yellow-text.svelte-1xwm1h6{color:#daa520}.weather-stats.svelte-1xwm1h6 .red-text.svelte-1xwm1h6{color:red}.weather-stats.svelte-1xwm1h6 .blue-text.svelte-1xwm1h6{color:blue}.weather-stats.svelte-1xwm1h6 .black-text.svelte-1xwm1h6{color:black}.nav-links.svelte-1xwm1h6.svelte-1xwm1h6{list-style-type:none;padding:0;margin:0;background-color:#f8f9fa;padding:10px;border-radius:5px}.nav-links.svelte-1xwm1h6 li.svelte-1xwm1h6{margin-bottom:10px}.nav-links.svelte-1xwm1h6 li.svelte-1xwm1h6:last-child{margin-bottom:0}.nav-links.svelte-1xwm1h6 a.svelte-1xwm1h6{text-decoration:none;color:#007bff;font-weight:bold}.nav-links.svelte-1xwm1h6 a.svelte-1xwm1h6:hover{text-decoration:underline}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[11] = list[i].height;
	child_ctx[12] = list[i].temperature;
	child_ctx[13] = list[i].humidityWater;
	child_ctx[14] = list[i].humidityIce;
	child_ctx[15] = list[i].appleman0;
	child_ctx[16] = list[i].appleman100;
	child_ctx[17] = list[i].applemanTemp;
	child_ctx[18] = list[i].persistent;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[11] = list[i].height;
	child_ctx[21] = list[i].pressure;
	child_ctx[12] = list[i].temperature;
	child_ctx[13] = list[i].humidityWater;
	child_ctx[15] = list[i].appleman0;
	child_ctx[16] = list[i].appleman100;
	child_ctx[17] = list[i].applemanTemp;
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[11] = list[i].height;
	child_ctx[12] = list[i].temperature;
	child_ctx[17] = list[i].applemanTemp;
	child_ctx[24] = list[i].human;
	child_ctx[25] = list[i].ditto;
	return child_ctx;
}

// (14:4) {:else}
function create_else_block(ctx) {
	let h40;
	let t0;
	let t1;
	let h41;
	let t2;
	let t3;
	let t4;
	let hr0;
	let t5;
	let h42;
	let t7;
	let div0;
	let table0;
	let thead0;
	let t17;
	let tbody0;
	let t18;
	let hr1;
	let t19;
	let h43;
	let t21;
	let div1;
	let table1;
	let thead1;
	let t33;
	let tbody1;

	function select_block_type_1(ctx, dirty) {
		if (/*filteredFlightLevels*/ ctx[3].length === 0) return create_if_block_1;
		return create_else_block_1;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);
	let each_value_1 = ensure_array_like(/*flightLevels*/ ctx[1]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let each_value = ensure_array_like(/*flightLevels*/ ctx[1]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			h40 = element("h4");
			t0 = text(/*clickLocation*/ ctx[2]);
			t1 = space();
			h41 = element("h4");
			t2 = text(/*forecastDate*/ ctx[4]);
			t3 = space();
			if_block.c();
			t4 = space();
			hr0 = element("hr");
			t5 = space();
			h42 = element("h4");
			h42.textContent = "Detailed analysis - will contrails form?";
			t7 = space();
			div0 = element("div");
			table0 = element("table");
			thead0 = element("thead");
			thead0.innerHTML = `<tr><th class="svelte-1xwm1h6">ft</th> <th class="svelte-1xwm1h6">hPa</th> <th class="svelte-1xwm1h6">°C</th> <th class="svelte-1xwm1h6">RHw</th> <th colspan="3" class="svelte-1xwm1h6">Appleman</th></tr>`;
			t17 = space();
			tbody0 = element("tbody");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t18 = space();
			hr1 = element("hr");
			t19 = space();
			h43 = element("h4");
			h43.textContent = "Detailed analysis - Contrail persistence";
			t21 = space();
			div1 = element("div");
			table1 = element("table");
			thead1 = element("thead");
			thead1.innerHTML = `<tr><th class="svelte-1xwm1h6">ft</th> <th class="svelte-1xwm1h6">°C</th> <th class="svelte-1xwm1h6">RHw</th> <th class="svelte-1xwm1h6">RHi</th> <th class="svelte-1xwm1h6">Max °C</th> <th class="svelte-1xwm1h6"> </th></tr>`;
			t33 = space();
			tbody1 = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(table0, "class", "svelte-1xwm1h6");
			attr(div0, "class", "weather-stats svelte-1xwm1h6");
			attr(table1, "class", "svelte-1xwm1h6");
			attr(div1, "class", "weather-stats svelte-1xwm1h6");
		},
		m(target, anchor) {
			insert(target, h40, anchor);
			append(h40, t0);
			insert(target, t1, anchor);
			insert(target, h41, anchor);
			append(h41, t2);
			insert(target, t3, anchor);
			if_block.m(target, anchor);
			insert(target, t4, anchor);
			insert(target, hr0, anchor);
			insert(target, t5, anchor);
			insert(target, h42, anchor);
			insert(target, t7, anchor);
			insert(target, div0, anchor);
			append(div0, table0);
			append(table0, thead0);
			append(table0, t17);
			append(table0, tbody0);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(tbody0, null);
				}
			}

			insert(target, t18, anchor);
			insert(target, hr1, anchor);
			insert(target, t19, anchor);
			insert(target, h43, anchor);
			insert(target, t21, anchor);
			insert(target, div1, anchor);
			append(div1, table1);
			append(table1, thead1);
			append(table1, t33);
			append(table1, tbody1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody1, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*clickLocation*/ 4) set_data(t0, /*clickLocation*/ ctx[2]);
			if (dirty & /*forecastDate*/ 16) set_data(t2, /*forecastDate*/ ctx[4]);

			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(t4.parentNode, t4);
				}
			}

			if (dirty & /*flightLevels*/ 2) {
				each_value_1 = ensure_array_like(/*flightLevels*/ ctx[1]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(tbody0, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_1.length;
			}

			if (dirty & /*flightLevels*/ 2) {
				each_value = ensure_array_like(/*flightLevels*/ ctx[1]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody1, null);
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
				detach(h40);
				detach(t1);
				detach(h41);
				detach(t3);
				detach(t4);
				detach(hr0);
				detach(t5);
				detach(h42);
				detach(t7);
				detach(div0);
				detach(t18);
				detach(hr1);
				detach(t19);
				detach(h43);
				detach(t21);
				detach(div1);
			}

			if_block.d(detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
		}
	};
}

// (12:4) {#if !ready}
function create_if_block(ctx) {
	let h4;

	return {
		c() {
			h4 = element("h4");
			h4.textContent = "Click on map to generate an analysis";
		},
		m(target, anchor) {
			insert(target, h4, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(h4);
			}
		}
	};
}

// (19:8) {:else}
function create_else_block_1(ctx) {
	let div;
	let table;
	let tbody;
	let each_value_2 = ensure_array_like(/*filteredFlightLevels*/ ctx[3]);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	return {
		c() {
			div = element("div");
			table = element("table");
			tbody = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(table, "class", "svelte-1xwm1h6");
			attr(div, "class", "weather-stats svelte-1xwm1h6");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, table);
			append(table, tbody);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*filteredFlightLevels*/ 8) {
				each_value_2 = ensure_array_like(/*filteredFlightLevels*/ ctx[3]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody, null);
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

// (17:8) {#if filteredFlightLevels.length === 0}
function create_if_block_1(ctx) {
	let h3;

	return {
		c() {
			h3 = element("h3");
			h3.textContent = "No contrails predicted";
		},
		m(target, anchor) {
			insert(target, h3, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(h3);
			}
		}
	};
}

// (24:28) {#if temperature <= applemanTemp}
function create_if_block_2(ctx) {
	let tr;
	let td0;
	let t0_value = /*height*/ ctx[11] + "";
	let t0;
	let t1;
	let t2;
	let td1;
	let t3;

	function select_block_type_2(ctx, dirty) {
		if (/*ditto*/ ctx[25]) return create_if_block_3;
		return create_else_block_2;
	}

	let current_block_type = select_block_type_2(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			t0 = text(t0_value);
			t1 = text(" ft");
			t2 = space();
			td1 = element("td");
			if_block.c();
			t3 = space();
			attr(tr, "class", "black-text svelte-1xwm1h6");
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(td0, t0);
			append(td0, t1);
			append(tr, t2);
			append(tr, td1);
			if_block.m(td1, null);
			append(tr, t3);
		},
		p(ctx, dirty) {
			if (dirty & /*filteredFlightLevels*/ 8 && t0_value !== (t0_value = /*height*/ ctx[11] + "")) set_data(t0, t0_value);

			if (current_block_type === (current_block_type = select_block_type_2(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(td1, null);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}

			if_block.d();
		}
	};
}

// (30:40) {:else}
function create_else_block_2(ctx) {
	let t_value = /*human*/ ctx[24] + "";
	let t;

	return {
		c() {
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*filteredFlightLevels*/ 8 && t_value !== (t_value = /*human*/ ctx[24] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (28:40) {#if ditto}
function create_if_block_3(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "''";
			attr(span, "class", "ditto");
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

// (23:24) {#each filteredFlightLevels as { height, temperature, applemanTemp, human, ditto }}
function create_each_block_2(ctx) {
	let if_block_anchor;
	let if_block = /*temperature*/ ctx[12] <= /*applemanTemp*/ ctx[17] && create_if_block_2(ctx);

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
			if (/*temperature*/ ctx[12] <= /*applemanTemp*/ ctx[17]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_2(ctx);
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

// (55:20) {#each flightLevels as { height, pressure, temperature, humidityWater, appleman0, appleman100, applemanTemp }}
function create_each_block_1(ctx) {
	let tr;
	let td0;
	let t0_value = /*height*/ ctx[11] + "";
	let t0;
	let t1;
	let td1;
	let t2_value = /*pressure*/ ctx[21] + "";
	let t2;
	let t3;
	let td2;
	let t4_value = /*temperature*/ ctx[12] + "";
	let t4;
	let t5;
	let td3;
	let t6_value = /*humidityWater*/ ctx[13] + "";
	let t6;
	let t7;
	let td4;
	let t8_value = /*appleman0*/ ctx[15] + "";
	let t8;
	let t9;
	let td5;
	let t10_value = /*applemanTemp*/ ctx[17] + "";
	let t10;
	let t11;
	let td6;
	let t12_value = /*appleman100*/ ctx[16] + "";
	let t12;
	let t13;

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			t0 = text(t0_value);
			t1 = space();
			td1 = element("td");
			t2 = text(t2_value);
			t3 = space();
			td2 = element("td");
			t4 = text(t4_value);
			t5 = space();
			td3 = element("td");
			t6 = text(t6_value);
			t7 = space();
			td4 = element("td");
			t8 = text(t8_value);
			t9 = space();
			td5 = element("td");
			t10 = text(t10_value);
			t11 = space();
			td6 = element("td");
			t12 = text(t12_value);
			t13 = space();
			attr(tr, "class", "svelte-1xwm1h6");
			toggle_class(tr, "green-text", /*temperature*/ ctx[12] < /*appleman0*/ ctx[15]);
			toggle_class(tr, "blue-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] <= /*applemanTemp*/ ctx[17]);
			toggle_class(tr, "yellow-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] > /*applemanTemp*/ ctx[17]);
			toggle_class(tr, "red-text", /*temperature*/ ctx[12] >= /*appleman100*/ ctx[16]);
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(td0, t0);
			append(tr, t1);
			append(tr, td1);
			append(td1, t2);
			append(tr, t3);
			append(tr, td2);
			append(td2, t4);
			append(tr, t5);
			append(tr, td3);
			append(td3, t6);
			append(tr, t7);
			append(tr, td4);
			append(td4, t8);
			append(tr, t9);
			append(tr, td5);
			append(td5, t10);
			append(tr, t11);
			append(tr, td6);
			append(td6, t12);
			append(tr, t13);
		},
		p(ctx, dirty) {
			if (dirty & /*flightLevels*/ 2 && t0_value !== (t0_value = /*height*/ ctx[11] + "")) set_data(t0, t0_value);
			if (dirty & /*flightLevels*/ 2 && t2_value !== (t2_value = /*pressure*/ ctx[21] + "")) set_data(t2, t2_value);
			if (dirty & /*flightLevels*/ 2 && t4_value !== (t4_value = /*temperature*/ ctx[12] + "")) set_data(t4, t4_value);
			if (dirty & /*flightLevels*/ 2 && t6_value !== (t6_value = /*humidityWater*/ ctx[13] + "")) set_data(t6, t6_value);
			if (dirty & /*flightLevels*/ 2 && t8_value !== (t8_value = /*appleman0*/ ctx[15] + "")) set_data(t8, t8_value);
			if (dirty & /*flightLevels*/ 2 && t10_value !== (t10_value = /*applemanTemp*/ ctx[17] + "")) set_data(t10, t10_value);
			if (dirty & /*flightLevels*/ 2 && t12_value !== (t12_value = /*appleman100*/ ctx[16] + "")) set_data(t12, t12_value);

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "green-text", /*temperature*/ ctx[12] < /*appleman0*/ ctx[15]);
			}

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "blue-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] <= /*applemanTemp*/ ctx[17]);
			}

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "yellow-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] > /*applemanTemp*/ ctx[17]);
			}

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "red-text", /*temperature*/ ctx[12] >= /*appleman100*/ ctx[16]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}
		}
	};
}

// (93:20) {#each flightLevels as { height, temperature, humidityWater, humidityIce, appleman0, appleman100, applemanTemp, persistent }}
function create_each_block(ctx) {
	let tr;
	let td0;
	let t0_value = /*height*/ ctx[11] + "";
	let t0;
	let t1;
	let td1;
	let t2_value = /*temperature*/ ctx[12] + "";
	let t2;
	let t3;
	let td2;
	let t4_value = /*humidityWater*/ ctx[13] + "";
	let t4;
	let t5;
	let td3;
	let t6_value = /*humidityIce*/ ctx[14] + "";
	let t6;
	let t7;
	let td4;
	let t8_value = /*persistent*/ ctx[18] + "";
	let t8;
	let t9;
	let td5;

	let t10_value = (/*humidityIce*/ ctx[14] >= 100 && /*temperature*/ ctx[12] <= /*persistent*/ ctx[18]
	? '✓'
	: ' ') + "";

	let t10;
	let t11;

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			t0 = text(t0_value);
			t1 = space();
			td1 = element("td");
			t2 = text(t2_value);
			t3 = space();
			td2 = element("td");
			t4 = text(t4_value);
			t5 = space();
			td3 = element("td");
			t6 = text(t6_value);
			t7 = space();
			td4 = element("td");
			t8 = text(t8_value);
			t9 = space();
			td5 = element("td");
			t10 = text(t10_value);
			t11 = space();
			attr(tr, "class", "svelte-1xwm1h6");
			toggle_class(tr, "green-text", /*temperature*/ ctx[12] < /*appleman0*/ ctx[15]);
			toggle_class(tr, "blue-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] <= /*applemanTemp*/ ctx[17]);
			toggle_class(tr, "yellow-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] > /*applemanTemp*/ ctx[17]);
			toggle_class(tr, "red-text", /*temperature*/ ctx[12] >= /*appleman100*/ ctx[16]);
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(td0, t0);
			append(tr, t1);
			append(tr, td1);
			append(td1, t2);
			append(tr, t3);
			append(tr, td2);
			append(td2, t4);
			append(tr, t5);
			append(tr, td3);
			append(td3, t6);
			append(tr, t7);
			append(tr, td4);
			append(td4, t8);
			append(tr, t9);
			append(tr, td5);
			append(td5, t10);
			append(tr, t11);
		},
		p(ctx, dirty) {
			if (dirty & /*flightLevels*/ 2 && t0_value !== (t0_value = /*height*/ ctx[11] + "")) set_data(t0, t0_value);
			if (dirty & /*flightLevels*/ 2 && t2_value !== (t2_value = /*temperature*/ ctx[12] + "")) set_data(t2, t2_value);
			if (dirty & /*flightLevels*/ 2 && t4_value !== (t4_value = /*humidityWater*/ ctx[13] + "")) set_data(t4, t4_value);
			if (dirty & /*flightLevels*/ 2 && t6_value !== (t6_value = /*humidityIce*/ ctx[14] + "")) set_data(t6, t6_value);
			if (dirty & /*flightLevels*/ 2 && t8_value !== (t8_value = /*persistent*/ ctx[18] + "")) set_data(t8, t8_value);

			if (dirty & /*flightLevels*/ 2 && t10_value !== (t10_value = (/*humidityIce*/ ctx[14] >= 100 && /*temperature*/ ctx[12] <= /*persistent*/ ctx[18]
			? '✓'
			: ' ') + "")) set_data(t10, t10_value);

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "green-text", /*temperature*/ ctx[12] < /*appleman0*/ ctx[15]);
			}

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "blue-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] <= /*applemanTemp*/ ctx[17]);
			}

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "yellow-text", /*temperature*/ ctx[12] >= /*appleman0*/ ctx[15] && /*temperature*/ ctx[12] < /*appleman100*/ ctx[16] && /*temperature*/ ctx[12] > /*applemanTemp*/ ctx[17]);
			}

			if (dirty & /*flightLevels*/ 2) {
				toggle_class(tr, "red-text", /*temperature*/ ctx[12] >= /*appleman100*/ ctx[16]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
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
	let span;
	let t6;
	let t7;
	let hr;
	let t8;
	let ul;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (!/*ready*/ ctx[0]) return create_if_block;
		return create_else_block;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[5]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			t2 = text(/*title*/ ctx[5]);
			t3 = space();
			span = element("span");
			span.textContent = `v${/*version*/ ctx[6]}`;
			t6 = space();
			if_block.c();
			t7 = space();
			hr = element("hr");
			t8 = space();
			ul = element("ul");
			ul.innerHTML = `<li class="svelte-1xwm1h6"><a href="https://github.com/IoanaLogafatu/windy-plugin-contrails/wiki" class="svelte-1xwm1h6">User guide</a></li> <li class="svelte-1xwm1h6"><a href="https://github.com/IoanaLogafatu/windy-plugin-contrails/issues" class="svelte-1xwm1h6">Report an issue</a></li> <li class="svelte-1xwm1h6"><a href="https://github.com/IoanaLogafatu/windy-plugin-contrails/discussions" class="svelte-1xwm1h6">Ask a question or make a suggestion</a></li>`;
			attr(div0, "class", "plugin__mobile-header");
			set_style(span, "font-size", "0.5em");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(ul, "class", "nav-links svelte-1xwm1h6");
			attr(section, "class", "plugin__content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(div1, t2);
			append(div1, t3);
			append(div1, span);
			append(section, t6);
			if_block.m(section, null);
			append(section, t7);
			append(section, hr);
			append(section, t8);
			append(section, ul);

			if (!mounted) {
				dispose = listen(div1, "click", /*click_handler*/ ctx[8]);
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
					if_block.m(section, t7);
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

function instance($$self, $$props, $$invalidate) {
	let ready = false;
	let flightLevels = [];
	let clickLocation = '';
	let filteredFlightLevels = [];
	let forecastDate = '';
	const { title } = config;
	const { version } = config;
	const contrail = new Contrail();

	const onopen = async _params => {
		if (!_params) {
			return;
		}

		await contrail.handleEvent(_params);
		assignAnalysis(contrail);
	};

	onMount(() => {
		singleclick.on('windy-plugin-contrails', async ev => {
			await contrail.handleEvent(ev);
			assignAnalysis(contrail);
		});
	});

	onDestroy(() => {
		
	});

	function assignAnalysis(contrail) {
		$$invalidate(2, clickLocation = contrail.clickLocation);
		$$invalidate(1, flightLevels = contrail.flightLevels);
		$$invalidate(3, filteredFlightLevels = flightLevels.filter(level => level.temperature <= level.applemanTemp));
		$$invalidate(4, forecastDate = 'Forecast for ' + contrail.forecastDate + ' using model ' + contrail.model);
		$$invalidate(0, ready = true);
	}

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	return [
		ready,
		flightLevels,
		clickLocation,
		filteredFlightLevels,
		forecastDate,
		title,
		version,
		onopen,
		click_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 7 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[7];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
