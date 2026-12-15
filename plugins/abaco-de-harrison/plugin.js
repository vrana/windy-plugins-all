const __pluginConfig =  {
  "name": "windy-plugin-abaco-de-harrison",
  "version": "1.0.2",
  "title": "Pronóstico de Viento Zonda",
  "icon": "🌡️",
  "description": "Diagnóstico de viento Zonda con el Ábaco de Harrison: diferencia de QNH SCEL–SAME vs. componente de viento perpendicular a la cordillera en 500 hPa (~FL180).",
  "author": "Francisco J. Ramos Francés · fcoramos@gmail.com",
  "repository": "https://github.com/fcoramos/windy-plugin-abaco-de-harrison",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/abaco-de-harrison",
  "desktopWidth": 820,
  "built": 1784307343403,
  "builtReadable": "2026-07-17T16:55:43.403Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { map as map$1 } from '@windy/map';
const { map: map$1 } = W.map;

// transformCode: import { getPointForecastData, getMeteogramForecastData } from '@windy/fetch';
const { getPointForecastData, getMeteogramForecastData } = W.fetch;


/** @returns {void} */
function noop$1() {}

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

/** @type {typeof globalThis} */
const globals =
	typeof window !== 'undefined'
		? window
		: typeof globalThis !== 'undefined'
		? globalThis
		: // @ts-ignore Node typings have this
		  global;

/**
 * @param {Node} target
 * @param {Node} node
 * @returns {void}
 */
function append$1(target, node) {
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
	append$1(/** @type {Document} */ (node).head || node, style);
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
function children$1(element) {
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
		});
		block.o(local);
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
function init$1(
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
		update: noop$1,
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
			const nodes = children$1(options.target);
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
		this.$destroy = noop$1;
	}

	/**
	 * @template {Extract<keyof Events, string>} K
	 * @param {K} type
	 * @param {((e: Events[K]) => void) | null | undefined} callback
	 * @returns {() => void}
	 */
	$on(type, callback) {
		if (!is_function(callback)) {
			return noop$1;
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
    name: 'windy-plugin-abaco-de-harrison',
    version: '1.0.2',
    title: 'Pronóstico de Viento Zonda'};

function ascending$1(a, b) {
  return a == null || b == null ? NaN : a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
}

function descending(a, b) {
  return a == null || b == null ? NaN
    : b < a ? -1
    : b > a ? 1
    : b >= a ? 0
    : NaN;
}

function bisector(f) {
  let compare1, compare2, delta;

  // If an accessor is specified, promote it to a comparator. In this case we
  // can test whether the search value is (self-) comparable. We can’t do this
  // for a comparator (except for specific, known comparators) because we can’t
  // tell if the comparator is symmetric, and an asymmetric comparator can’t be
  // used to test whether a single value is comparable.
  if (f.length !== 2) {
    compare1 = ascending$1;
    compare2 = (d, x) => ascending$1(f(d), x);
    delta = (d, x) => f(d) - x;
  } else {
    compare1 = f === ascending$1 || f === descending ? f : zero$1;
    compare2 = f;
    delta = f;
  }

  function left(a, x, lo = 0, hi = a.length) {
    if (lo < hi) {
      if (compare1(x, x) !== 0) return hi;
      do {
        const mid = (lo + hi) >>> 1;
        if (compare2(a[mid], x) < 0) lo = mid + 1;
        else hi = mid;
      } while (lo < hi);
    }
    return lo;
  }

  function right(a, x, lo = 0, hi = a.length) {
    if (lo < hi) {
      if (compare1(x, x) !== 0) return hi;
      do {
        const mid = (lo + hi) >>> 1;
        if (compare2(a[mid], x) <= 0) lo = mid + 1;
        else hi = mid;
      } while (lo < hi);
    }
    return lo;
  }

  function center(a, x, lo = 0, hi = a.length) {
    const i = left(a, x, lo, hi - 1);
    return i > lo && delta(a[i - 1], x) > -delta(a[i], x) ? i - 1 : i;
  }

  return {left, center, right};
}

function zero$1() {
  return 0;
}

function number$2(x) {
  return x === null ? NaN : +x;
}

const ascendingBisect = bisector(ascending$1);
const bisectRight = ascendingBisect.right;
bisector(number$2).center;

const e10 = Math.sqrt(50),
    e5 = Math.sqrt(10),
    e2 = Math.sqrt(2);

function tickSpec(start, stop, count) {
  const step = (stop - start) / Math.max(0, count),
      power = Math.floor(Math.log10(step)),
      error = step / Math.pow(10, power),
      factor = error >= e10 ? 10 : error >= e5 ? 5 : error >= e2 ? 2 : 1;
  let i1, i2, inc;
  if (power < 0) {
    inc = Math.pow(10, -power) / factor;
    i1 = Math.round(start * inc);
    i2 = Math.round(stop * inc);
    if (i1 / inc < start) ++i1;
    if (i2 / inc > stop) --i2;
    inc = -inc;
  } else {
    inc = Math.pow(10, power) * factor;
    i1 = Math.round(start / inc);
    i2 = Math.round(stop / inc);
    if (i1 * inc < start) ++i1;
    if (i2 * inc > stop) --i2;
  }
  if (i2 < i1 && 0.5 <= count && count < 2) return tickSpec(start, stop, count * 2);
  return [i1, i2, inc];
}

function ticks(start, stop, count) {
  stop = +stop, start = +start, count = +count;
  if (!(count > 0)) return [];
  if (start === stop) return [start];
  const reverse = stop < start, [i1, i2, inc] = reverse ? tickSpec(stop, start, count) : tickSpec(start, stop, count);
  if (!(i2 >= i1)) return [];
  const n = i2 - i1 + 1, ticks = new Array(n);
  if (reverse) {
    if (inc < 0) for (let i = 0; i < n; ++i) ticks[i] = (i2 - i) / -inc;
    else for (let i = 0; i < n; ++i) ticks[i] = (i2 - i) * inc;
  } else {
    if (inc < 0) for (let i = 0; i < n; ++i) ticks[i] = (i1 + i) / -inc;
    else for (let i = 0; i < n; ++i) ticks[i] = (i1 + i) * inc;
  }
  return ticks;
}

function tickIncrement(start, stop, count) {
  stop = +stop, start = +start, count = +count;
  return tickSpec(start, stop, count)[2];
}

function tickStep(start, stop, count) {
  stop = +stop, start = +start, count = +count;
  const reverse = stop < start, inc = reverse ? tickIncrement(stop, start, count) : tickIncrement(start, stop, count);
  return (reverse ? -1 : 1) * (inc < 0 ? 1 / -inc : inc);
}

function range(start, stop, step) {
  start = +start, stop = +stop, step = (n = arguments.length) < 2 ? (stop = start, start = 0, 1) : n < 3 ? 1 : +step;

  var i = -1,
      n = Math.max(0, Math.ceil((stop - start) / step)) | 0,
      range = new Array(n);

  while (++i < n) {
    range[i] = start + i * step;
  }

  return range;
}

function identity$3(x) {
  return x;
}

var top = 1,
    right = 2,
    bottom = 3,
    left = 4,
    epsilon$1 = 1e-6;

function translateX(x) {
  return "translate(" + x + ",0)";
}

function translateY(y) {
  return "translate(0," + y + ")";
}

function number$1(scale) {
  return d => +scale(d);
}

function center(scale, offset) {
  offset = Math.max(0, scale.bandwidth() - offset * 2) / 2;
  if (scale.round()) offset = Math.round(offset);
  return d => +scale(d) + offset;
}

function entering() {
  return !this.__axis;
}

function axis(orient, scale) {
  var tickArguments = [],
      tickValues = null,
      tickFormat = null,
      tickSizeInner = 6,
      tickSizeOuter = 6,
      tickPadding = 3,
      offset = typeof window !== "undefined" && window.devicePixelRatio > 1 ? 0 : 0.5,
      k = orient === top || orient === left ? -1 : 1,
      x = orient === left || orient === right ? "x" : "y",
      transform = orient === top || orient === bottom ? translateX : translateY;

  function axis(context) {
    var values = tickValues == null ? (scale.ticks ? scale.ticks.apply(scale, tickArguments) : scale.domain()) : tickValues,
        format = tickFormat == null ? (scale.tickFormat ? scale.tickFormat.apply(scale, tickArguments) : identity$3) : tickFormat,
        spacing = Math.max(tickSizeInner, 0) + tickPadding,
        range = scale.range(),
        range0 = +range[0] + offset,
        range1 = +range[range.length - 1] + offset,
        position = (scale.bandwidth ? center : number$1)(scale.copy(), offset),
        selection = context.selection ? context.selection() : context,
        path = selection.selectAll(".domain").data([null]),
        tick = selection.selectAll(".tick").data(values, scale).order(),
        tickExit = tick.exit(),
        tickEnter = tick.enter().append("g").attr("class", "tick"),
        line = tick.select("line"),
        text = tick.select("text");

    path = path.merge(path.enter().insert("path", ".tick")
        .attr("class", "domain")
        .attr("stroke", "currentColor"));

    tick = tick.merge(tickEnter);

    line = line.merge(tickEnter.append("line")
        .attr("stroke", "currentColor")
        .attr(x + "2", k * tickSizeInner));

    text = text.merge(tickEnter.append("text")
        .attr("fill", "currentColor")
        .attr(x, k * spacing)
        .attr("dy", orient === top ? "0em" : orient === bottom ? "0.71em" : "0.32em"));

    if (context !== selection) {
      path = path.transition(context);
      tick = tick.transition(context);
      line = line.transition(context);
      text = text.transition(context);

      tickExit = tickExit.transition(context)
          .attr("opacity", epsilon$1)
          .attr("transform", function(d) { return isFinite(d = position(d)) ? transform(d + offset) : this.getAttribute("transform"); });

      tickEnter
          .attr("opacity", epsilon$1)
          .attr("transform", function(d) { var p = this.parentNode.__axis; return transform((p && isFinite(p = p(d)) ? p : position(d)) + offset); });
    }

    tickExit.remove();

    path
        .attr("d", orient === left || orient === right
            ? (tickSizeOuter ? "M" + k * tickSizeOuter + "," + range0 + "H" + offset + "V" + range1 + "H" + k * tickSizeOuter : "M" + offset + "," + range0 + "V" + range1)
            : (tickSizeOuter ? "M" + range0 + "," + k * tickSizeOuter + "V" + offset + "H" + range1 + "V" + k * tickSizeOuter : "M" + range0 + "," + offset + "H" + range1));

    tick
        .attr("opacity", 1)
        .attr("transform", function(d) { return transform(position(d) + offset); });

    line
        .attr(x + "2", k * tickSizeInner);

    text
        .attr(x, k * spacing)
        .text(format);

    selection.filter(entering)
        .attr("fill", "none")
        .attr("font-size", 10)
        .attr("font-family", "sans-serif")
        .attr("text-anchor", orient === right ? "start" : orient === left ? "end" : "middle");

    selection
        .each(function() { this.__axis = position; });
  }

  axis.scale = function(_) {
    return arguments.length ? (scale = _, axis) : scale;
  };

  axis.ticks = function() {
    return tickArguments = Array.from(arguments), axis;
  };

  axis.tickArguments = function(_) {
    return arguments.length ? (tickArguments = _ == null ? [] : Array.from(_), axis) : tickArguments.slice();
  };

  axis.tickValues = function(_) {
    return arguments.length ? (tickValues = _ == null ? null : Array.from(_), axis) : tickValues && tickValues.slice();
  };

  axis.tickFormat = function(_) {
    return arguments.length ? (tickFormat = _, axis) : tickFormat;
  };

  axis.tickSize = function(_) {
    return arguments.length ? (tickSizeInner = tickSizeOuter = +_, axis) : tickSizeInner;
  };

  axis.tickSizeInner = function(_) {
    return arguments.length ? (tickSizeInner = +_, axis) : tickSizeInner;
  };

  axis.tickSizeOuter = function(_) {
    return arguments.length ? (tickSizeOuter = +_, axis) : tickSizeOuter;
  };

  axis.tickPadding = function(_) {
    return arguments.length ? (tickPadding = +_, axis) : tickPadding;
  };

  axis.offset = function(_) {
    return arguments.length ? (offset = +_, axis) : offset;
  };

  return axis;
}

function axisBottom(scale) {
  return axis(bottom, scale);
}

function axisLeft(scale) {
  return axis(left, scale);
}

var noop = {value: () => {}};

function dispatch() {
  for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
    if (!(t = arguments[i] + "") || (t in _) || /[\s.]/.test(t)) throw new Error("illegal type: " + t);
    _[t] = [];
  }
  return new Dispatch(_);
}

function Dispatch(_) {
  this._ = _;
}

function parseTypenames$1(typenames, types) {
  return typenames.trim().split(/^|\s+/).map(function(t) {
    var name = "", i = t.indexOf(".");
    if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
    if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    return {type: t, name: name};
  });
}

Dispatch.prototype = dispatch.prototype = {
  constructor: Dispatch,
  on: function(typename, callback) {
    var _ = this._,
        T = parseTypenames$1(typename + "", _),
        t,
        i = -1,
        n = T.length;

    // If no callback was specified, return the callback of the given type and name.
    if (arguments.length < 2) {
      while (++i < n) if ((t = (typename = T[i]).type) && (t = get$1(_[t], typename.name))) return t;
      return;
    }

    // If a type was specified, set the callback for the given type and name.
    // Otherwise, if a null callback was specified, remove callbacks of the given name.
    if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
    while (++i < n) {
      if (t = (typename = T[i]).type) _[t] = set$1(_[t], typename.name, callback);
      else if (callback == null) for (t in _) _[t] = set$1(_[t], typename.name, null);
    }

    return this;
  },
  copy: function() {
    var copy = {}, _ = this._;
    for (var t in _) copy[t] = _[t].slice();
    return new Dispatch(copy);
  },
  call: function(type, that) {
    if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
    for (t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
  },
  apply: function(type, that, args) {
    if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
    for (var t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
  }
};

function get$1(type, name) {
  for (var i = 0, n = type.length, c; i < n; ++i) {
    if ((c = type[i]).name === name) {
      return c.value;
    }
  }
}

function set$1(type, name, callback) {
  for (var i = 0, n = type.length; i < n; ++i) {
    if (type[i].name === name) {
      type[i] = noop, type = type.slice(0, i).concat(type.slice(i + 1));
      break;
    }
  }
  if (callback != null) type.push({name: name, value: callback});
  return type;
}

var xhtml = "http://www.w3.org/1999/xhtml";

var namespaces = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: xhtml,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};

function namespace(name) {
  var prefix = name += "", i = prefix.indexOf(":");
  if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
  return namespaces.hasOwnProperty(prefix) ? {space: namespaces[prefix], local: name} : name; // eslint-disable-line no-prototype-builtins
}

function creatorInherit(name) {
  return function() {
    var document = this.ownerDocument,
        uri = this.namespaceURI;
    return uri === xhtml && document.documentElement.namespaceURI === xhtml
        ? document.createElement(name)
        : document.createElementNS(uri, name);
  };
}

function creatorFixed(fullname) {
  return function() {
    return this.ownerDocument.createElementNS(fullname.space, fullname.local);
  };
}

function creator(name) {
  var fullname = namespace(name);
  return (fullname.local
      ? creatorFixed
      : creatorInherit)(fullname);
}

function none() {}

function selector(selector) {
  return selector == null ? none : function() {
    return this.querySelector(selector);
  };
}

function selection_select(select) {
  if (typeof select !== "function") select = selector(select);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
      if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
        if ("__data__" in node) subnode.__data__ = node.__data__;
        subgroup[i] = subnode;
      }
    }
  }

  return new Selection$1(subgroups, this._parents);
}

// Given something array like (or null), returns something that is strictly an
// array. This is used to ensure that array-like objects passed to d3.selectAll
// or selection.selectAll are converted into proper arrays when creating a
// selection; we don’t ever want to create a selection backed by a live
// HTMLCollection or NodeList. However, note that selection.selectAll will use a
// static NodeList as a group, since it safely derived from querySelectorAll.
function array$1(x) {
  return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
}

function empty() {
  return [];
}

function selectorAll(selector) {
  return selector == null ? empty : function() {
    return this.querySelectorAll(selector);
  };
}

function arrayAll(select) {
  return function() {
    return array$1(select.apply(this, arguments));
  };
}

function selection_selectAll(select) {
  if (typeof select === "function") select = arrayAll(select);
  else select = selectorAll(select);

  for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        subgroups.push(select.call(node, node.__data__, i, group));
        parents.push(node);
      }
    }
  }

  return new Selection$1(subgroups, parents);
}

function matcher(selector) {
  return function() {
    return this.matches(selector);
  };
}

function childMatcher(selector) {
  return function(node) {
    return node.matches(selector);
  };
}

var find = Array.prototype.find;

function childFind(match) {
  return function() {
    return find.call(this.children, match);
  };
}

function childFirst() {
  return this.firstElementChild;
}

function selection_selectChild(match) {
  return this.select(match == null ? childFirst
      : childFind(typeof match === "function" ? match : childMatcher(match)));
}

var filter = Array.prototype.filter;

function children() {
  return Array.from(this.children);
}

function childrenFilter(match) {
  return function() {
    return filter.call(this.children, match);
  };
}

function selection_selectChildren(match) {
  return this.selectAll(match == null ? children
      : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
}

function selection_filter(match) {
  if (typeof match !== "function") match = matcher(match);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
      if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
        subgroup.push(node);
      }
    }
  }

  return new Selection$1(subgroups, this._parents);
}

function sparse(update) {
  return new Array(update.length);
}

function selection_enter() {
  return new Selection$1(this._enter || this._groups.map(sparse), this._parents);
}

function EnterNode(parent, datum) {
  this.ownerDocument = parent.ownerDocument;
  this.namespaceURI = parent.namespaceURI;
  this._next = null;
  this._parent = parent;
  this.__data__ = datum;
}

EnterNode.prototype = {
  constructor: EnterNode,
  appendChild: function(child) { return this._parent.insertBefore(child, this._next); },
  insertBefore: function(child, next) { return this._parent.insertBefore(child, next); },
  querySelector: function(selector) { return this._parent.querySelector(selector); },
  querySelectorAll: function(selector) { return this._parent.querySelectorAll(selector); }
};

function constant$2(x) {
  return function() {
    return x;
  };
}

function bindIndex(parent, group, enter, update, exit, data) {
  var i = 0,
      node,
      groupLength = group.length,
      dataLength = data.length;

  // Put any non-null nodes that fit into update.
  // Put any null nodes into enter.
  // Put any remaining data into enter.
  for (; i < dataLength; ++i) {
    if (node = group[i]) {
      node.__data__ = data[i];
      update[i] = node;
    } else {
      enter[i] = new EnterNode(parent, data[i]);
    }
  }

  // Put any non-null nodes that don’t fit into exit.
  for (; i < groupLength; ++i) {
    if (node = group[i]) {
      exit[i] = node;
    }
  }
}

function bindKey(parent, group, enter, update, exit, data, key) {
  var i,
      node,
      nodeByKeyValue = new Map,
      groupLength = group.length,
      dataLength = data.length,
      keyValues = new Array(groupLength),
      keyValue;

  // Compute the key for each node.
  // If multiple nodes have the same key, the duplicates are added to exit.
  for (i = 0; i < groupLength; ++i) {
    if (node = group[i]) {
      keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
      if (nodeByKeyValue.has(keyValue)) {
        exit[i] = node;
      } else {
        nodeByKeyValue.set(keyValue, node);
      }
    }
  }

  // Compute the key for each datum.
  // If there a node associated with this key, join and add it to update.
  // If there is not (or the key is a duplicate), add it to enter.
  for (i = 0; i < dataLength; ++i) {
    keyValue = key.call(parent, data[i], i, data) + "";
    if (node = nodeByKeyValue.get(keyValue)) {
      update[i] = node;
      node.__data__ = data[i];
      nodeByKeyValue.delete(keyValue);
    } else {
      enter[i] = new EnterNode(parent, data[i]);
    }
  }

  // Add any remaining nodes that were not bound to data to exit.
  for (i = 0; i < groupLength; ++i) {
    if ((node = group[i]) && (nodeByKeyValue.get(keyValues[i]) === node)) {
      exit[i] = node;
    }
  }
}

function datum(node) {
  return node.__data__;
}

function selection_data(value, key) {
  if (!arguments.length) return Array.from(this, datum);

  var bind = key ? bindKey : bindIndex,
      parents = this._parents,
      groups = this._groups;

  if (typeof value !== "function") value = constant$2(value);

  for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
    var parent = parents[j],
        group = groups[j],
        groupLength = group.length,
        data = arraylike(value.call(parent, parent && parent.__data__, j, parents)),
        dataLength = data.length,
        enterGroup = enter[j] = new Array(dataLength),
        updateGroup = update[j] = new Array(dataLength),
        exitGroup = exit[j] = new Array(groupLength);

    bind(parent, group, enterGroup, updateGroup, exitGroup, data, key);

    // Now connect the enter nodes to their following update node, such that
    // appendChild can insert the materialized enter node before this node,
    // rather than at the end of the parent node.
    for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
      if (previous = enterGroup[i0]) {
        if (i0 >= i1) i1 = i0 + 1;
        while (!(next = updateGroup[i1]) && ++i1 < dataLength);
        previous._next = next || null;
      }
    }
  }

  update = new Selection$1(update, parents);
  update._enter = enter;
  update._exit = exit;
  return update;
}

// Given some data, this returns an array-like view of it: an object that
// exposes a length property and allows numeric indexing. Note that unlike
// selectAll, this isn’t worried about “live” collections because the resulting
// array will only be used briefly while data is being bound. (It is possible to
// cause the data to change while iterating by using a key function, but please
// don’t; we’d rather avoid a gratuitous copy.)
function arraylike(data) {
  return typeof data === "object" && "length" in data
    ? data // Array, TypedArray, NodeList, array-like
    : Array.from(data); // Map, Set, iterable, string, or anything else
}

function selection_exit() {
  return new Selection$1(this._exit || this._groups.map(sparse), this._parents);
}

function selection_join(onenter, onupdate, onexit) {
  var enter = this.enter(), update = this, exit = this.exit();
  if (typeof onenter === "function") {
    enter = onenter(enter);
    if (enter) enter = enter.selection();
  } else {
    enter = enter.append(onenter + "");
  }
  if (onupdate != null) {
    update = onupdate(update);
    if (update) update = update.selection();
  }
  if (onexit == null) exit.remove(); else onexit(exit);
  return enter && update ? enter.merge(update).order() : update;
}

function selection_merge(context) {
  var selection = context.selection ? context.selection() : context;

  for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
    for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group0[i] || group1[i]) {
        merge[i] = node;
      }
    }
  }

  for (; j < m0; ++j) {
    merges[j] = groups0[j];
  }

  return new Selection$1(merges, this._parents);
}

function selection_order() {

  for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) {
    for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) {
      if (node = group[i]) {
        if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
        next = node;
      }
    }
  }

  return this;
}

function selection_sort(compare) {
  if (!compare) compare = ascending;

  function compareNode(a, b) {
    return a && b ? compare(a.__data__, b.__data__) : !a - !b;
  }

  for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        sortgroup[i] = node;
      }
    }
    sortgroup.sort(compareNode);
  }

  return new Selection$1(sortgroups, this._parents).order();
}

function ascending(a, b) {
  return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
}

function selection_call() {
  var callback = arguments[0];
  arguments[0] = this;
  callback.apply(null, arguments);
  return this;
}

function selection_nodes() {
  return Array.from(this);
}

function selection_node() {

  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
      var node = group[i];
      if (node) return node;
    }
  }

  return null;
}

function selection_size() {
  let size = 0;
  for (const node of this) ++size; // eslint-disable-line no-unused-vars
  return size;
}

function selection_empty() {
  return !this.node();
}

function selection_each(callback) {

  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
      if (node = group[i]) callback.call(node, node.__data__, i, group);
    }
  }

  return this;
}

function attrRemove$1(name) {
  return function() {
    this.removeAttribute(name);
  };
}

function attrRemoveNS$1(fullname) {
  return function() {
    this.removeAttributeNS(fullname.space, fullname.local);
  };
}

function attrConstant$1(name, value) {
  return function() {
    this.setAttribute(name, value);
  };
}

function attrConstantNS$1(fullname, value) {
  return function() {
    this.setAttributeNS(fullname.space, fullname.local, value);
  };
}

function attrFunction$1(name, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.removeAttribute(name);
    else this.setAttribute(name, v);
  };
}

function attrFunctionNS$1(fullname, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
    else this.setAttributeNS(fullname.space, fullname.local, v);
  };
}

function selection_attr(name, value) {
  var fullname = namespace(name);

  if (arguments.length < 2) {
    var node = this.node();
    return fullname.local
        ? node.getAttributeNS(fullname.space, fullname.local)
        : node.getAttribute(fullname);
  }

  return this.each((value == null
      ? (fullname.local ? attrRemoveNS$1 : attrRemove$1) : (typeof value === "function"
      ? (fullname.local ? attrFunctionNS$1 : attrFunction$1)
      : (fullname.local ? attrConstantNS$1 : attrConstant$1)))(fullname, value));
}

function defaultView(node) {
  return (node.ownerDocument && node.ownerDocument.defaultView) // node is a Node
      || (node.document && node) // node is a Window
      || node.defaultView; // node is a Document
}

function styleRemove$1(name) {
  return function() {
    this.style.removeProperty(name);
  };
}

function styleConstant$1(name, value, priority) {
  return function() {
    this.style.setProperty(name, value, priority);
  };
}

function styleFunction$1(name, value, priority) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.style.removeProperty(name);
    else this.style.setProperty(name, v, priority);
  };
}

function selection_style(name, value, priority) {
  return arguments.length > 1
      ? this.each((value == null
            ? styleRemove$1 : typeof value === "function"
            ? styleFunction$1
            : styleConstant$1)(name, value, priority == null ? "" : priority))
      : styleValue(this.node(), name);
}

function styleValue(node, name) {
  return node.style.getPropertyValue(name)
      || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
}

function propertyRemove(name) {
  return function() {
    delete this[name];
  };
}

function propertyConstant(name, value) {
  return function() {
    this[name] = value;
  };
}

function propertyFunction(name, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) delete this[name];
    else this[name] = v;
  };
}

function selection_property(name, value) {
  return arguments.length > 1
      ? this.each((value == null
          ? propertyRemove : typeof value === "function"
          ? propertyFunction
          : propertyConstant)(name, value))
      : this.node()[name];
}

function classArray(string) {
  return string.trim().split(/^|\s+/);
}

function classList(node) {
  return node.classList || new ClassList(node);
}

function ClassList(node) {
  this._node = node;
  this._names = classArray(node.getAttribute("class") || "");
}

ClassList.prototype = {
  add: function(name) {
    var i = this._names.indexOf(name);
    if (i < 0) {
      this._names.push(name);
      this._node.setAttribute("class", this._names.join(" "));
    }
  },
  remove: function(name) {
    var i = this._names.indexOf(name);
    if (i >= 0) {
      this._names.splice(i, 1);
      this._node.setAttribute("class", this._names.join(" "));
    }
  },
  contains: function(name) {
    return this._names.indexOf(name) >= 0;
  }
};

function classedAdd(node, names) {
  var list = classList(node), i = -1, n = names.length;
  while (++i < n) list.add(names[i]);
}

function classedRemove(node, names) {
  var list = classList(node), i = -1, n = names.length;
  while (++i < n) list.remove(names[i]);
}

function classedTrue(names) {
  return function() {
    classedAdd(this, names);
  };
}

function classedFalse(names) {
  return function() {
    classedRemove(this, names);
  };
}

function classedFunction(names, value) {
  return function() {
    (value.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
  };
}

function selection_classed(name, value) {
  var names = classArray(name + "");

  if (arguments.length < 2) {
    var list = classList(this.node()), i = -1, n = names.length;
    while (++i < n) if (!list.contains(names[i])) return false;
    return true;
  }

  return this.each((typeof value === "function"
      ? classedFunction : value
      ? classedTrue
      : classedFalse)(names, value));
}

function textRemove() {
  this.textContent = "";
}

function textConstant$1(value) {
  return function() {
    this.textContent = value;
  };
}

function textFunction$1(value) {
  return function() {
    var v = value.apply(this, arguments);
    this.textContent = v == null ? "" : v;
  };
}

function selection_text(value) {
  return arguments.length
      ? this.each(value == null
          ? textRemove : (typeof value === "function"
          ? textFunction$1
          : textConstant$1)(value))
      : this.node().textContent;
}

function htmlRemove() {
  this.innerHTML = "";
}

function htmlConstant(value) {
  return function() {
    this.innerHTML = value;
  };
}

function htmlFunction(value) {
  return function() {
    var v = value.apply(this, arguments);
    this.innerHTML = v == null ? "" : v;
  };
}

function selection_html(value) {
  return arguments.length
      ? this.each(value == null
          ? htmlRemove : (typeof value === "function"
          ? htmlFunction
          : htmlConstant)(value))
      : this.node().innerHTML;
}

function raise() {
  if (this.nextSibling) this.parentNode.appendChild(this);
}

function selection_raise() {
  return this.each(raise);
}

function lower() {
  if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
}

function selection_lower() {
  return this.each(lower);
}

function selection_append(name) {
  var create = typeof name === "function" ? name : creator(name);
  return this.select(function() {
    return this.appendChild(create.apply(this, arguments));
  });
}

function constantNull() {
  return null;
}

function selection_insert(name, before) {
  var create = typeof name === "function" ? name : creator(name),
      select = before == null ? constantNull : typeof before === "function" ? before : selector(before);
  return this.select(function() {
    return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
  });
}

function remove() {
  var parent = this.parentNode;
  if (parent) parent.removeChild(this);
}

function selection_remove() {
  return this.each(remove);
}

function selection_cloneShallow() {
  var clone = this.cloneNode(false), parent = this.parentNode;
  return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
}

function selection_cloneDeep() {
  var clone = this.cloneNode(true), parent = this.parentNode;
  return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
}

function selection_clone(deep) {
  return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
}

function selection_datum(value) {
  return arguments.length
      ? this.property("__data__", value)
      : this.node().__data__;
}

function contextListener(listener) {
  return function(event) {
    listener.call(this, event, this.__data__);
  };
}

function parseTypenames(typenames) {
  return typenames.trim().split(/^|\s+/).map(function(t) {
    var name = "", i = t.indexOf(".");
    if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
    return {type: t, name: name};
  });
}

function onRemove(typename) {
  return function() {
    var on = this.__on;
    if (!on) return;
    for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
      if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) {
        this.removeEventListener(o.type, o.listener, o.options);
      } else {
        on[++i] = o;
      }
    }
    if (++i) on.length = i;
    else delete this.__on;
  };
}

function onAdd(typename, value, options) {
  return function() {
    var on = this.__on, o, listener = contextListener(value);
    if (on) for (var j = 0, m = on.length; j < m; ++j) {
      if ((o = on[j]).type === typename.type && o.name === typename.name) {
        this.removeEventListener(o.type, o.listener, o.options);
        this.addEventListener(o.type, o.listener = listener, o.options = options);
        o.value = value;
        return;
      }
    }
    this.addEventListener(typename.type, listener, options);
    o = {type: typename.type, name: typename.name, value: value, listener: listener, options: options};
    if (!on) this.__on = [o];
    else on.push(o);
  };
}

function selection_on(typename, value, options) {
  var typenames = parseTypenames(typename + ""), i, n = typenames.length, t;

  if (arguments.length < 2) {
    var on = this.node().__on;
    if (on) for (var j = 0, m = on.length, o; j < m; ++j) {
      for (i = 0, o = on[j]; i < n; ++i) {
        if ((t = typenames[i]).type === o.type && t.name === o.name) {
          return o.value;
        }
      }
    }
    return;
  }

  on = value ? onAdd : onRemove;
  for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
  return this;
}

function dispatchEvent(node, type, params) {
  var window = defaultView(node),
      event = window.CustomEvent;

  if (typeof event === "function") {
    event = new event(type, params);
  } else {
    event = window.document.createEvent("Event");
    if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
    else event.initEvent(type, false, false);
  }

  node.dispatchEvent(event);
}

function dispatchConstant(type, params) {
  return function() {
    return dispatchEvent(this, type, params);
  };
}

function dispatchFunction(type, params) {
  return function() {
    return dispatchEvent(this, type, params.apply(this, arguments));
  };
}

function selection_dispatch(type, params) {
  return this.each((typeof params === "function"
      ? dispatchFunction
      : dispatchConstant)(type, params));
}

function* selection_iterator() {
  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
      if (node = group[i]) yield node;
    }
  }
}

var root = [null];

function Selection$1(groups, parents) {
  this._groups = groups;
  this._parents = parents;
}

function selection() {
  return new Selection$1([[document.documentElement]], root);
}

function selection_selection() {
  return this;
}

Selection$1.prototype = selection.prototype = {
  constructor: Selection$1,
  select: selection_select,
  selectAll: selection_selectAll,
  selectChild: selection_selectChild,
  selectChildren: selection_selectChildren,
  filter: selection_filter,
  data: selection_data,
  enter: selection_enter,
  exit: selection_exit,
  join: selection_join,
  merge: selection_merge,
  selection: selection_selection,
  order: selection_order,
  sort: selection_sort,
  call: selection_call,
  nodes: selection_nodes,
  node: selection_node,
  size: selection_size,
  empty: selection_empty,
  each: selection_each,
  attr: selection_attr,
  style: selection_style,
  property: selection_property,
  classed: selection_classed,
  text: selection_text,
  html: selection_html,
  raise: selection_raise,
  lower: selection_lower,
  append: selection_append,
  insert: selection_insert,
  remove: selection_remove,
  clone: selection_clone,
  datum: selection_datum,
  on: selection_on,
  dispatch: selection_dispatch,
  [Symbol.iterator]: selection_iterator
};

function select(selector) {
  return typeof selector === "string"
      ? new Selection$1([[document.querySelector(selector)]], [document.documentElement])
      : new Selection$1([[selector]], root);
}

function define(constructor, factory, prototype) {
  constructor.prototype = factory.prototype = prototype;
  prototype.constructor = constructor;
}

function extend(parent, definition) {
  var prototype = Object.create(parent.prototype);
  for (var key in definition) prototype[key] = definition[key];
  return prototype;
}

function Color() {}

var darker = 0.7;
var brighter = 1 / darker;

var reI = "\\s*([+-]?\\d+)\\s*",
    reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
    reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
    reHex = /^#([0-9a-f]{3,8})$/,
    reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`),
    reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`),
    reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`),
    reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`),
    reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`),
    reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);

var named = {
  aliceblue: 0xf0f8ff,
  antiquewhite: 0xfaebd7,
  aqua: 0x00ffff,
  aquamarine: 0x7fffd4,
  azure: 0xf0ffff,
  beige: 0xf5f5dc,
  bisque: 0xffe4c4,
  black: 0x000000,
  blanchedalmond: 0xffebcd,
  blue: 0x0000ff,
  blueviolet: 0x8a2be2,
  brown: 0xa52a2a,
  burlywood: 0xdeb887,
  cadetblue: 0x5f9ea0,
  chartreuse: 0x7fff00,
  chocolate: 0xd2691e,
  coral: 0xff7f50,
  cornflowerblue: 0x6495ed,
  cornsilk: 0xfff8dc,
  crimson: 0xdc143c,
  cyan: 0x00ffff,
  darkblue: 0x00008b,
  darkcyan: 0x008b8b,
  darkgoldenrod: 0xb8860b,
  darkgray: 0xa9a9a9,
  darkgreen: 0x006400,
  darkgrey: 0xa9a9a9,
  darkkhaki: 0xbdb76b,
  darkmagenta: 0x8b008b,
  darkolivegreen: 0x556b2f,
  darkorange: 0xff8c00,
  darkorchid: 0x9932cc,
  darkred: 0x8b0000,
  darksalmon: 0xe9967a,
  darkseagreen: 0x8fbc8f,
  darkslateblue: 0x483d8b,
  darkslategray: 0x2f4f4f,
  darkslategrey: 0x2f4f4f,
  darkturquoise: 0x00ced1,
  darkviolet: 0x9400d3,
  deeppink: 0xff1493,
  deepskyblue: 0x00bfff,
  dimgray: 0x696969,
  dimgrey: 0x696969,
  dodgerblue: 0x1e90ff,
  firebrick: 0xb22222,
  floralwhite: 0xfffaf0,
  forestgreen: 0x228b22,
  fuchsia: 0xff00ff,
  gainsboro: 0xdcdcdc,
  ghostwhite: 0xf8f8ff,
  gold: 0xffd700,
  goldenrod: 0xdaa520,
  gray: 0x808080,
  green: 0x008000,
  greenyellow: 0xadff2f,
  grey: 0x808080,
  honeydew: 0xf0fff0,
  hotpink: 0xff69b4,
  indianred: 0xcd5c5c,
  indigo: 0x4b0082,
  ivory: 0xfffff0,
  khaki: 0xf0e68c,
  lavender: 0xe6e6fa,
  lavenderblush: 0xfff0f5,
  lawngreen: 0x7cfc00,
  lemonchiffon: 0xfffacd,
  lightblue: 0xadd8e6,
  lightcoral: 0xf08080,
  lightcyan: 0xe0ffff,
  lightgoldenrodyellow: 0xfafad2,
  lightgray: 0xd3d3d3,
  lightgreen: 0x90ee90,
  lightgrey: 0xd3d3d3,
  lightpink: 0xffb6c1,
  lightsalmon: 0xffa07a,
  lightseagreen: 0x20b2aa,
  lightskyblue: 0x87cefa,
  lightslategray: 0x778899,
  lightslategrey: 0x778899,
  lightsteelblue: 0xb0c4de,
  lightyellow: 0xffffe0,
  lime: 0x00ff00,
  limegreen: 0x32cd32,
  linen: 0xfaf0e6,
  magenta: 0xff00ff,
  maroon: 0x800000,
  mediumaquamarine: 0x66cdaa,
  mediumblue: 0x0000cd,
  mediumorchid: 0xba55d3,
  mediumpurple: 0x9370db,
  mediumseagreen: 0x3cb371,
  mediumslateblue: 0x7b68ee,
  mediumspringgreen: 0x00fa9a,
  mediumturquoise: 0x48d1cc,
  mediumvioletred: 0xc71585,
  midnightblue: 0x191970,
  mintcream: 0xf5fffa,
  mistyrose: 0xffe4e1,
  moccasin: 0xffe4b5,
  navajowhite: 0xffdead,
  navy: 0x000080,
  oldlace: 0xfdf5e6,
  olive: 0x808000,
  olivedrab: 0x6b8e23,
  orange: 0xffa500,
  orangered: 0xff4500,
  orchid: 0xda70d6,
  palegoldenrod: 0xeee8aa,
  palegreen: 0x98fb98,
  paleturquoise: 0xafeeee,
  palevioletred: 0xdb7093,
  papayawhip: 0xffefd5,
  peachpuff: 0xffdab9,
  peru: 0xcd853f,
  pink: 0xffc0cb,
  plum: 0xdda0dd,
  powderblue: 0xb0e0e6,
  purple: 0x800080,
  rebeccapurple: 0x663399,
  red: 0xff0000,
  rosybrown: 0xbc8f8f,
  royalblue: 0x4169e1,
  saddlebrown: 0x8b4513,
  salmon: 0xfa8072,
  sandybrown: 0xf4a460,
  seagreen: 0x2e8b57,
  seashell: 0xfff5ee,
  sienna: 0xa0522d,
  silver: 0xc0c0c0,
  skyblue: 0x87ceeb,
  slateblue: 0x6a5acd,
  slategray: 0x708090,
  slategrey: 0x708090,
  snow: 0xfffafa,
  springgreen: 0x00ff7f,
  steelblue: 0x4682b4,
  tan: 0xd2b48c,
  teal: 0x008080,
  thistle: 0xd8bfd8,
  tomato: 0xff6347,
  turquoise: 0x40e0d0,
  violet: 0xee82ee,
  wheat: 0xf5deb3,
  white: 0xffffff,
  whitesmoke: 0xf5f5f5,
  yellow: 0xffff00,
  yellowgreen: 0x9acd32
};

define(Color, color, {
  copy(channels) {
    return Object.assign(new this.constructor, this, channels);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: color_formatHex, // Deprecated! Use color.formatHex.
  formatHex: color_formatHex,
  formatHex8: color_formatHex8,
  formatHsl: color_formatHsl,
  formatRgb: color_formatRgb,
  toString: color_formatRgb
});

function color_formatHex() {
  return this.rgb().formatHex();
}

function color_formatHex8() {
  return this.rgb().formatHex8();
}

function color_formatHsl() {
  return hslConvert(this).formatHsl();
}

function color_formatRgb() {
  return this.rgb().formatRgb();
}

function color(format) {
  var m, l;
  format = (format + "").trim().toLowerCase();
  return (m = reHex.exec(format)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) // #ff0000
      : l === 3 ? new Rgb((m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), ((m & 0xf) << 4) | (m & 0xf), 1) // #f00
      : l === 8 ? rgba(m >> 24 & 0xff, m >> 16 & 0xff, m >> 8 & 0xff, (m & 0xff) / 0xff) // #ff000000
      : l === 4 ? rgba((m >> 12 & 0xf) | (m >> 8 & 0xf0), (m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), (((m & 0xf) << 4) | (m & 0xf)) / 0xff) // #f000
      : null) // invalid hex
      : (m = reRgbInteger.exec(format)) ? new Rgb(m[1], m[2], m[3], 1) // rgb(255, 0, 0)
      : (m = reRgbPercent.exec(format)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) // rgb(100%, 0%, 0%)
      : (m = reRgbaInteger.exec(format)) ? rgba(m[1], m[2], m[3], m[4]) // rgba(255, 0, 0, 1)
      : (m = reRgbaPercent.exec(format)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) // rgb(100%, 0%, 0%, 1)
      : (m = reHslPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) // hsl(120, 50%, 50%)
      : (m = reHslaPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) // hsla(120, 50%, 50%, 1)
      : named.hasOwnProperty(format) ? rgbn(named[format]) // eslint-disable-line no-prototype-builtins
      : format === "transparent" ? new Rgb(NaN, NaN, NaN, 0)
      : null;
}

function rgbn(n) {
  return new Rgb(n >> 16 & 0xff, n >> 8 & 0xff, n & 0xff, 1);
}

function rgba(r, g, b, a) {
  if (a <= 0) r = g = b = NaN;
  return new Rgb(r, g, b, a);
}

function rgbConvert(o) {
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Rgb;
  o = o.rgb();
  return new Rgb(o.r, o.g, o.b, o.opacity);
}

function rgb(r, g, b, opacity) {
  return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
}

function Rgb(r, g, b, opacity) {
  this.r = +r;
  this.g = +g;
  this.b = +b;
  this.opacity = +opacity;
}

define(Rgb, rgb, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
  },
  displayable() {
    return (-0.5 <= this.r && this.r < 255.5)
        && (-0.5 <= this.g && this.g < 255.5)
        && (-0.5 <= this.b && this.b < 255.5)
        && (0 <= this.opacity && this.opacity <= 1);
  },
  hex: rgb_formatHex, // Deprecated! Use color.formatHex.
  formatHex: rgb_formatHex,
  formatHex8: rgb_formatHex8,
  formatRgb: rgb_formatRgb,
  toString: rgb_formatRgb
}));

function rgb_formatHex() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
}

function rgb_formatHex8() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}

function rgb_formatRgb() {
  const a = clampa(this.opacity);
  return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
}

function clampa(opacity) {
  return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
}

function clampi(value) {
  return Math.max(0, Math.min(255, Math.round(value) || 0));
}

function hex(value) {
  value = clampi(value);
  return (value < 16 ? "0" : "") + value.toString(16);
}

function hsla(h, s, l, a) {
  if (a <= 0) h = s = l = NaN;
  else if (l <= 0 || l >= 1) h = s = NaN;
  else if (s <= 0) h = NaN;
  return new Hsl(h, s, l, a);
}

function hslConvert(o) {
  if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Hsl;
  if (o instanceof Hsl) return o;
  o = o.rgb();
  var r = o.r / 255,
      g = o.g / 255,
      b = o.b / 255,
      min = Math.min(r, g, b),
      max = Math.max(r, g, b),
      h = NaN,
      s = max - min,
      l = (max + min) / 2;
  if (s) {
    if (r === max) h = (g - b) / s + (g < b) * 6;
    else if (g === max) h = (b - r) / s + 2;
    else h = (r - g) / s + 4;
    s /= l < 0.5 ? max + min : 2 - max - min;
    h *= 60;
  } else {
    s = l > 0 && l < 1 ? 0 : h;
  }
  return new Hsl(h, s, l, o.opacity);
}

function hsl(h, s, l, opacity) {
  return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s, l, opacity == null ? 1 : opacity);
}

function Hsl(h, s, l, opacity) {
  this.h = +h;
  this.s = +s;
  this.l = +l;
  this.opacity = +opacity;
}

define(Hsl, hsl, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  rgb() {
    var h = this.h % 360 + (this.h < 0) * 360,
        s = isNaN(h) || isNaN(this.s) ? 0 : this.s,
        l = this.l,
        m2 = l + (l < 0.5 ? l : 1 - l) * s,
        m1 = 2 * l - m2;
    return new Rgb(
      hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2),
      hsl2rgb(h, m1, m2),
      hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2),
      this.opacity
    );
  },
  clamp() {
    return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s))
        && (0 <= this.l && this.l <= 1)
        && (0 <= this.opacity && this.opacity <= 1);
  },
  formatHsl() {
    const a = clampa(this.opacity);
    return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
  }
}));

function clamph(value) {
  value = (value || 0) % 360;
  return value < 0 ? value + 360 : value;
}

function clampt(value) {
  return Math.max(0, Math.min(1, value || 0));
}

/* From FvD 13.37, CSS Color Module Level 3 */
function hsl2rgb(h, m1, m2) {
  return (h < 60 ? m1 + (m2 - m1) * h / 60
      : h < 180 ? m2
      : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60
      : m1) * 255;
}

var constant$1 = x => () => x;

function linear$1(a, d) {
  return function(t) {
    return a + t * d;
  };
}

function exponential(a, b, y) {
  return a = Math.pow(a, y), b = Math.pow(b, y) - a, y = 1 / y, function(t) {
    return Math.pow(a + t * b, y);
  };
}

function gamma(y) {
  return (y = +y) === 1 ? nogamma : function(a, b) {
    return b - a ? exponential(a, b, y) : constant$1(isNaN(a) ? b : a);
  };
}

function nogamma(a, b) {
  var d = b - a;
  return d ? linear$1(a, d) : constant$1(isNaN(a) ? b : a);
}

var interpolateRgb = (function rgbGamma(y) {
  var color = gamma(y);

  function rgb$1(start, end) {
    var r = color((start = rgb(start)).r, (end = rgb(end)).r),
        g = color(start.g, end.g),
        b = color(start.b, end.b),
        opacity = nogamma(start.opacity, end.opacity);
    return function(t) {
      start.r = r(t);
      start.g = g(t);
      start.b = b(t);
      start.opacity = opacity(t);
      return start + "";
    };
  }

  rgb$1.gamma = rgbGamma;

  return rgb$1;
})(1);

function numberArray(a, b) {
  if (!b) b = [];
  var n = a ? Math.min(b.length, a.length) : 0,
      c = b.slice(),
      i;
  return function(t) {
    for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
    return c;
  };
}

function isNumberArray(x) {
  return ArrayBuffer.isView(x) && !(x instanceof DataView);
}

function genericArray(a, b) {
  var nb = b ? b.length : 0,
      na = a ? Math.min(nb, a.length) : 0,
      x = new Array(na),
      c = new Array(nb),
      i;

  for (i = 0; i < na; ++i) x[i] = interpolate$1(a[i], b[i]);
  for (; i < nb; ++i) c[i] = b[i];

  return function(t) {
    for (i = 0; i < na; ++i) c[i] = x[i](t);
    return c;
  };
}

function date(a, b) {
  var d = new Date;
  return a = +a, b = +b, function(t) {
    return d.setTime(a * (1 - t) + b * t), d;
  };
}

function interpolateNumber(a, b) {
  return a = +a, b = +b, function(t) {
    return a * (1 - t) + b * t;
  };
}

function object(a, b) {
  var i = {},
      c = {},
      k;

  if (a === null || typeof a !== "object") a = {};
  if (b === null || typeof b !== "object") b = {};

  for (k in b) {
    if (k in a) {
      i[k] = interpolate$1(a[k], b[k]);
    } else {
      c[k] = b[k];
    }
  }

  return function(t) {
    for (k in i) c[k] = i[k](t);
    return c;
  };
}

var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    reB = new RegExp(reA.source, "g");

function zero(b) {
  return function() {
    return b;
  };
}

function one(b) {
  return function(t) {
    return b(t) + "";
  };
}

function interpolateString(a, b) {
  var bi = reA.lastIndex = reB.lastIndex = 0, // scan index for next number in b
      am, // current match in a
      bm, // current match in b
      bs, // string preceding current number in b, if any
      i = -1, // index in s
      s = [], // string constants and placeholders
      q = []; // number interpolators

  // Coerce inputs to strings.
  a = a + "", b = b + "";

  // Interpolate pairs of numbers in a & b.
  while ((am = reA.exec(a))
      && (bm = reB.exec(b))) {
    if ((bs = bm.index) > bi) { // a string precedes the next number in b
      bs = b.slice(bi, bs);
      if (s[i]) s[i] += bs; // coalesce with previous string
      else s[++i] = bs;
    }
    if ((am = am[0]) === (bm = bm[0])) { // numbers in a & b match
      if (s[i]) s[i] += bm; // coalesce with previous string
      else s[++i] = bm;
    } else { // interpolate non-matching numbers
      s[++i] = null;
      q.push({i: i, x: interpolateNumber(am, bm)});
    }
    bi = reB.lastIndex;
  }

  // Add remains of b.
  if (bi < b.length) {
    bs = b.slice(bi);
    if (s[i]) s[i] += bs; // coalesce with previous string
    else s[++i] = bs;
  }

  // Special optimization for only a single match.
  // Otherwise, interpolate each of the numbers and rejoin the string.
  return s.length < 2 ? (q[0]
      ? one(q[0].x)
      : zero(b))
      : (b = q.length, function(t) {
          for (var i = 0, o; i < b; ++i) s[(o = q[i]).i] = o.x(t);
          return s.join("");
        });
}

function interpolate$1(a, b) {
  var t = typeof b, c;
  return b == null || t === "boolean" ? constant$1(b)
      : (t === "number" ? interpolateNumber
      : t === "string" ? ((c = color(b)) ? (b = c, interpolateRgb) : interpolateString)
      : b instanceof color ? interpolateRgb
      : b instanceof Date ? date
      : isNumberArray(b) ? numberArray
      : Array.isArray(b) ? genericArray
      : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object
      : interpolateNumber)(a, b);
}

function interpolateRound(a, b) {
  return a = +a, b = +b, function(t) {
    return Math.round(a * (1 - t) + b * t);
  };
}

var degrees = 180 / Math.PI;

var identity$2 = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};

function decompose(a, b, c, d, e, f) {
  var scaleX, scaleY, skewX;
  if (scaleX = Math.sqrt(a * a + b * b)) a /= scaleX, b /= scaleX;
  if (skewX = a * c + b * d) c -= a * skewX, d -= b * skewX;
  if (scaleY = Math.sqrt(c * c + d * d)) c /= scaleY, d /= scaleY, skewX /= scaleY;
  if (a * d < b * c) a = -a, b = -b, skewX = -skewX, scaleX = -scaleX;
  return {
    translateX: e,
    translateY: f,
    rotate: Math.atan2(b, a) * degrees,
    skewX: Math.atan(skewX) * degrees,
    scaleX: scaleX,
    scaleY: scaleY
  };
}

var svgNode;

/* eslint-disable no-undef */
function parseCss(value) {
  const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value + "");
  return m.isIdentity ? identity$2 : decompose(m.a, m.b, m.c, m.d, m.e, m.f);
}

function parseSvg(value) {
  if (value == null) return identity$2;
  if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
  svgNode.setAttribute("transform", value);
  if (!(value = svgNode.transform.baseVal.consolidate())) return identity$2;
  value = value.matrix;
  return decompose(value.a, value.b, value.c, value.d, value.e, value.f);
}

function interpolateTransform(parse, pxComma, pxParen, degParen) {

  function pop(s) {
    return s.length ? s.pop() + " " : "";
  }

  function translate(xa, ya, xb, yb, s, q) {
    if (xa !== xb || ya !== yb) {
      var i = s.push("translate(", null, pxComma, null, pxParen);
      q.push({i: i - 4, x: interpolateNumber(xa, xb)}, {i: i - 2, x: interpolateNumber(ya, yb)});
    } else if (xb || yb) {
      s.push("translate(" + xb + pxComma + yb + pxParen);
    }
  }

  function rotate(a, b, s, q) {
    if (a !== b) {
      if (a - b > 180) b += 360; else if (b - a > 180) a += 360; // shortest path
      q.push({i: s.push(pop(s) + "rotate(", null, degParen) - 2, x: interpolateNumber(a, b)});
    } else if (b) {
      s.push(pop(s) + "rotate(" + b + degParen);
    }
  }

  function skewX(a, b, s, q) {
    if (a !== b) {
      q.push({i: s.push(pop(s) + "skewX(", null, degParen) - 2, x: interpolateNumber(a, b)});
    } else if (b) {
      s.push(pop(s) + "skewX(" + b + degParen);
    }
  }

  function scale(xa, ya, xb, yb, s, q) {
    if (xa !== xb || ya !== yb) {
      var i = s.push(pop(s) + "scale(", null, ",", null, ")");
      q.push({i: i - 4, x: interpolateNumber(xa, xb)}, {i: i - 2, x: interpolateNumber(ya, yb)});
    } else if (xb !== 1 || yb !== 1) {
      s.push(pop(s) + "scale(" + xb + "," + yb + ")");
    }
  }

  return function(a, b) {
    var s = [], // string constants and placeholders
        q = []; // number interpolators
    a = parse(a), b = parse(b);
    translate(a.translateX, a.translateY, b.translateX, b.translateY, s, q);
    rotate(a.rotate, b.rotate, s, q);
    skewX(a.skewX, b.skewX, s, q);
    scale(a.scaleX, a.scaleY, b.scaleX, b.scaleY, s, q);
    a = b = null; // gc
    return function(t) {
      var i = -1, n = q.length, o;
      while (++i < n) s[(o = q[i]).i] = o.x(t);
      return s.join("");
    };
  };
}

var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");

var frame = 0, // is an animation frame pending?
    timeout$1 = 0, // is a timeout pending?
    interval = 0, // are any timers active?
    pokeDelay = 1000, // how frequently we check for clock skew
    taskHead,
    taskTail,
    clockLast = 0,
    clockNow = 0,
    clockSkew = 0,
    clock = typeof performance === "object" && performance.now ? performance : Date,
    setFrame = typeof window === "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(f) { setTimeout(f, 17); };

function now() {
  return clockNow || (setFrame(clearNow), clockNow = clock.now() + clockSkew);
}

function clearNow() {
  clockNow = 0;
}

function Timer() {
  this._call =
  this._time =
  this._next = null;
}

Timer.prototype = timer.prototype = {
  constructor: Timer,
  restart: function(callback, delay, time) {
    if (typeof callback !== "function") throw new TypeError("callback is not a function");
    time = (time == null ? now() : +time) + (delay == null ? 0 : +delay);
    if (!this._next && taskTail !== this) {
      if (taskTail) taskTail._next = this;
      else taskHead = this;
      taskTail = this;
    }
    this._call = callback;
    this._time = time;
    sleep();
  },
  stop: function() {
    if (this._call) {
      this._call = null;
      this._time = Infinity;
      sleep();
    }
  }
};

function timer(callback, delay, time) {
  var t = new Timer;
  t.restart(callback, delay, time);
  return t;
}

function timerFlush() {
  now(); // Get the current time, if not already set.
  ++frame; // Pretend we’ve set an alarm, if we haven’t already.
  var t = taskHead, e;
  while (t) {
    if ((e = clockNow - t._time) >= 0) t._call.call(undefined, e);
    t = t._next;
  }
  --frame;
}

function wake() {
  clockNow = (clockLast = clock.now()) + clockSkew;
  frame = timeout$1 = 0;
  try {
    timerFlush();
  } finally {
    frame = 0;
    nap();
    clockNow = 0;
  }
}

function poke() {
  var now = clock.now(), delay = now - clockLast;
  if (delay > pokeDelay) clockSkew -= delay, clockLast = now;
}

function nap() {
  var t0, t1 = taskHead, t2, time = Infinity;
  while (t1) {
    if (t1._call) {
      if (time > t1._time) time = t1._time;
      t0 = t1, t1 = t1._next;
    } else {
      t2 = t1._next, t1._next = null;
      t1 = t0 ? t0._next = t2 : taskHead = t2;
    }
  }
  taskTail = t0;
  sleep(time);
}

function sleep(time) {
  if (frame) return; // Soonest alarm already set, or will be.
  if (timeout$1) timeout$1 = clearTimeout(timeout$1);
  var delay = time - clockNow; // Strictly less than if we recomputed clockNow.
  if (delay > 24) {
    if (time < Infinity) timeout$1 = setTimeout(wake, time - clock.now() - clockSkew);
    if (interval) interval = clearInterval(interval);
  } else {
    if (!interval) clockLast = clock.now(), interval = setInterval(poke, pokeDelay);
    frame = 1, setFrame(wake);
  }
}

function timeout(callback, delay, time) {
  var t = new Timer;
  delay = delay == null ? 0 : +delay;
  t.restart(elapsed => {
    t.stop();
    callback(elapsed + delay);
  }, delay, time);
  return t;
}

var emptyOn = dispatch("start", "end", "cancel", "interrupt");
var emptyTween = [];

var CREATED = 0;
var SCHEDULED = 1;
var STARTING = 2;
var STARTED = 3;
var RUNNING = 4;
var ENDING = 5;
var ENDED = 6;

function schedule(node, name, id, index, group, timing) {
  var schedules = node.__transition;
  if (!schedules) node.__transition = {};
  else if (id in schedules) return;
  create(node, id, {
    name: name,
    index: index, // For context during callback.
    group: group, // For context during callback.
    on: emptyOn,
    tween: emptyTween,
    time: timing.time,
    delay: timing.delay,
    duration: timing.duration,
    ease: timing.ease,
    timer: null,
    state: CREATED
  });
}

function init(node, id) {
  var schedule = get(node, id);
  if (schedule.state > CREATED) throw new Error("too late; already scheduled");
  return schedule;
}

function set(node, id) {
  var schedule = get(node, id);
  if (schedule.state > STARTED) throw new Error("too late; already running");
  return schedule;
}

function get(node, id) {
  var schedule = node.__transition;
  if (!schedule || !(schedule = schedule[id])) throw new Error("transition not found");
  return schedule;
}

function create(node, id, self) {
  var schedules = node.__transition,
      tween;

  // Initialize the self timer when the transition is created.
  // Note the actual delay is not known until the first callback!
  schedules[id] = self;
  self.timer = timer(schedule, 0, self.time);

  function schedule(elapsed) {
    self.state = SCHEDULED;
    self.timer.restart(start, self.delay, self.time);

    // If the elapsed delay is less than our first sleep, start immediately.
    if (self.delay <= elapsed) start(elapsed - self.delay);
  }

  function start(elapsed) {
    var i, j, n, o;

    // If the state is not SCHEDULED, then we previously errored on start.
    if (self.state !== SCHEDULED) return stop();

    for (i in schedules) {
      o = schedules[i];
      if (o.name !== self.name) continue;

      // While this element already has a starting transition during this frame,
      // defer starting an interrupting transition until that transition has a
      // chance to tick (and possibly end); see d3/d3-transition#54!
      if (o.state === STARTED) return timeout(start);

      // Interrupt the active transition, if any.
      if (o.state === RUNNING) {
        o.state = ENDED;
        o.timer.stop();
        o.on.call("interrupt", node, node.__data__, o.index, o.group);
        delete schedules[i];
      }

      // Cancel any pre-empted transitions.
      else if (+i < id) {
        o.state = ENDED;
        o.timer.stop();
        o.on.call("cancel", node, node.__data__, o.index, o.group);
        delete schedules[i];
      }
    }

    // Defer the first tick to end of the current frame; see d3/d3#1576.
    // Note the transition may be canceled after start and before the first tick!
    // Note this must be scheduled before the start event; see d3/d3-transition#16!
    // Assuming this is successful, subsequent callbacks go straight to tick.
    timeout(function() {
      if (self.state === STARTED) {
        self.state = RUNNING;
        self.timer.restart(tick, self.delay, self.time);
        tick(elapsed);
      }
    });

    // Dispatch the start event.
    // Note this must be done before the tween are initialized.
    self.state = STARTING;
    self.on.call("start", node, node.__data__, self.index, self.group);
    if (self.state !== STARTING) return; // interrupted
    self.state = STARTED;

    // Initialize the tween, deleting null tween.
    tween = new Array(n = self.tween.length);
    for (i = 0, j = -1; i < n; ++i) {
      if (o = self.tween[i].value.call(node, node.__data__, self.index, self.group)) {
        tween[++j] = o;
      }
    }
    tween.length = j + 1;
  }

  function tick(elapsed) {
    var t = elapsed < self.duration ? self.ease.call(null, elapsed / self.duration) : (self.timer.restart(stop), self.state = ENDING, 1),
        i = -1,
        n = tween.length;

    while (++i < n) {
      tween[i].call(node, t);
    }

    // Dispatch the end event.
    if (self.state === ENDING) {
      self.on.call("end", node, node.__data__, self.index, self.group);
      stop();
    }
  }

  function stop() {
    self.state = ENDED;
    self.timer.stop();
    delete schedules[id];
    for (var i in schedules) return; // eslint-disable-line no-unused-vars
    delete node.__transition;
  }
}

function interrupt(node, name) {
  var schedules = node.__transition,
      schedule,
      active,
      empty = true,
      i;

  if (!schedules) return;

  name = name == null ? null : name + "";

  for (i in schedules) {
    if ((schedule = schedules[i]).name !== name) { empty = false; continue; }
    active = schedule.state > STARTING && schedule.state < ENDING;
    schedule.state = ENDED;
    schedule.timer.stop();
    schedule.on.call(active ? "interrupt" : "cancel", node, node.__data__, schedule.index, schedule.group);
    delete schedules[i];
  }

  if (empty) delete node.__transition;
}

function selection_interrupt(name) {
  return this.each(function() {
    interrupt(this, name);
  });
}

function tweenRemove(id, name) {
  var tween0, tween1;
  return function() {
    var schedule = set(this, id),
        tween = schedule.tween;

    // If this node shared tween with the previous node,
    // just assign the updated shared tween and we’re done!
    // Otherwise, copy-on-write.
    if (tween !== tween0) {
      tween1 = tween0 = tween;
      for (var i = 0, n = tween1.length; i < n; ++i) {
        if (tween1[i].name === name) {
          tween1 = tween1.slice();
          tween1.splice(i, 1);
          break;
        }
      }
    }

    schedule.tween = tween1;
  };
}

function tweenFunction(id, name, value) {
  var tween0, tween1;
  if (typeof value !== "function") throw new Error;
  return function() {
    var schedule = set(this, id),
        tween = schedule.tween;

    // If this node shared tween with the previous node,
    // just assign the updated shared tween and we’re done!
    // Otherwise, copy-on-write.
    if (tween !== tween0) {
      tween1 = (tween0 = tween).slice();
      for (var t = {name: name, value: value}, i = 0, n = tween1.length; i < n; ++i) {
        if (tween1[i].name === name) {
          tween1[i] = t;
          break;
        }
      }
      if (i === n) tween1.push(t);
    }

    schedule.tween = tween1;
  };
}

function transition_tween(name, value) {
  var id = this._id;

  name += "";

  if (arguments.length < 2) {
    var tween = get(this.node(), id).tween;
    for (var i = 0, n = tween.length, t; i < n; ++i) {
      if ((t = tween[i]).name === name) {
        return t.value;
      }
    }
    return null;
  }

  return this.each((value == null ? tweenRemove : tweenFunction)(id, name, value));
}

function tweenValue(transition, name, value) {
  var id = transition._id;

  transition.each(function() {
    var schedule = set(this, id);
    (schedule.value || (schedule.value = {}))[name] = value.apply(this, arguments);
  });

  return function(node) {
    return get(node, id).value[name];
  };
}

function interpolate(a, b) {
  var c;
  return (typeof b === "number" ? interpolateNumber
      : b instanceof color ? interpolateRgb
      : (c = color(b)) ? (b = c, interpolateRgb)
      : interpolateString)(a, b);
}

function attrRemove(name) {
  return function() {
    this.removeAttribute(name);
  };
}

function attrRemoveNS(fullname) {
  return function() {
    this.removeAttributeNS(fullname.space, fullname.local);
  };
}

function attrConstant(name, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = this.getAttribute(name);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function attrConstantNS(fullname, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = this.getAttributeNS(fullname.space, fullname.local);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function attrFunction(name, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0, value1 = value(this), string1;
    if (value1 == null) return void this.removeAttribute(name);
    string0 = this.getAttribute(name);
    string1 = value1 + "";
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function attrFunctionNS(fullname, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0, value1 = value(this), string1;
    if (value1 == null) return void this.removeAttributeNS(fullname.space, fullname.local);
    string0 = this.getAttributeNS(fullname.space, fullname.local);
    string1 = value1 + "";
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function transition_attr(name, value) {
  var fullname = namespace(name), i = fullname === "transform" ? interpolateTransformSvg : interpolate;
  return this.attrTween(name, typeof value === "function"
      ? (fullname.local ? attrFunctionNS : attrFunction)(fullname, i, tweenValue(this, "attr." + name, value))
      : value == null ? (fullname.local ? attrRemoveNS : attrRemove)(fullname)
      : (fullname.local ? attrConstantNS : attrConstant)(fullname, i, value));
}

function attrInterpolate(name, i) {
  return function(t) {
    this.setAttribute(name, i.call(this, t));
  };
}

function attrInterpolateNS(fullname, i) {
  return function(t) {
    this.setAttributeNS(fullname.space, fullname.local, i.call(this, t));
  };
}

function attrTweenNS(fullname, value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && attrInterpolateNS(fullname, i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function attrTween(name, value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && attrInterpolate(name, i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function transition_attrTween(name, value) {
  var key = "attr." + name;
  if (arguments.length < 2) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  var fullname = namespace(name);
  return this.tween(key, (fullname.local ? attrTweenNS : attrTween)(fullname, value));
}

function delayFunction(id, value) {
  return function() {
    init(this, id).delay = +value.apply(this, arguments);
  };
}

function delayConstant(id, value) {
  return value = +value, function() {
    init(this, id).delay = value;
  };
}

function transition_delay(value) {
  var id = this._id;

  return arguments.length
      ? this.each((typeof value === "function"
          ? delayFunction
          : delayConstant)(id, value))
      : get(this.node(), id).delay;
}

function durationFunction(id, value) {
  return function() {
    set(this, id).duration = +value.apply(this, arguments);
  };
}

function durationConstant(id, value) {
  return value = +value, function() {
    set(this, id).duration = value;
  };
}

function transition_duration(value) {
  var id = this._id;

  return arguments.length
      ? this.each((typeof value === "function"
          ? durationFunction
          : durationConstant)(id, value))
      : get(this.node(), id).duration;
}

function easeConstant(id, value) {
  if (typeof value !== "function") throw new Error;
  return function() {
    set(this, id).ease = value;
  };
}

function transition_ease(value) {
  var id = this._id;

  return arguments.length
      ? this.each(easeConstant(id, value))
      : get(this.node(), id).ease;
}

function easeVarying(id, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (typeof v !== "function") throw new Error;
    set(this, id).ease = v;
  };
}

function transition_easeVarying(value) {
  if (typeof value !== "function") throw new Error;
  return this.each(easeVarying(this._id, value));
}

function transition_filter(match) {
  if (typeof match !== "function") match = matcher(match);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
      if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
        subgroup.push(node);
      }
    }
  }

  return new Transition(subgroups, this._parents, this._name, this._id);
}

function transition_merge(transition) {
  if (transition._id !== this._id) throw new Error;

  for (var groups0 = this._groups, groups1 = transition._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
    for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group0[i] || group1[i]) {
        merge[i] = node;
      }
    }
  }

  for (; j < m0; ++j) {
    merges[j] = groups0[j];
  }

  return new Transition(merges, this._parents, this._name, this._id);
}

function start(name) {
  return (name + "").trim().split(/^|\s+/).every(function(t) {
    var i = t.indexOf(".");
    if (i >= 0) t = t.slice(0, i);
    return !t || t === "start";
  });
}

function onFunction(id, name, listener) {
  var on0, on1, sit = start(name) ? init : set;
  return function() {
    var schedule = sit(this, id),
        on = schedule.on;

    // If this node shared a dispatch with the previous node,
    // just assign the updated shared dispatch and we’re done!
    // Otherwise, copy-on-write.
    if (on !== on0) (on1 = (on0 = on).copy()).on(name, listener);

    schedule.on = on1;
  };
}

function transition_on(name, listener) {
  var id = this._id;

  return arguments.length < 2
      ? get(this.node(), id).on.on(name)
      : this.each(onFunction(id, name, listener));
}

function removeFunction(id) {
  return function() {
    var parent = this.parentNode;
    for (var i in this.__transition) if (+i !== id) return;
    if (parent) parent.removeChild(this);
  };
}

function transition_remove() {
  return this.on("end.remove", removeFunction(this._id));
}

function transition_select(select) {
  var name = this._name,
      id = this._id;

  if (typeof select !== "function") select = selector(select);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
      if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
        if ("__data__" in node) subnode.__data__ = node.__data__;
        subgroup[i] = subnode;
        schedule(subgroup[i], name, id, i, subgroup, get(node, id));
      }
    }
  }

  return new Transition(subgroups, this._parents, name, id);
}

function transition_selectAll(select) {
  var name = this._name,
      id = this._id;

  if (typeof select !== "function") select = selectorAll(select);

  for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        for (var children = select.call(node, node.__data__, i, group), child, inherit = get(node, id), k = 0, l = children.length; k < l; ++k) {
          if (child = children[k]) {
            schedule(child, name, id, k, children, inherit);
          }
        }
        subgroups.push(children);
        parents.push(node);
      }
    }
  }

  return new Transition(subgroups, parents, name, id);
}

var Selection = selection.prototype.constructor;

function transition_selection() {
  return new Selection(this._groups, this._parents);
}

function styleNull(name, interpolate) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0 = styleValue(this, name),
        string1 = (this.style.removeProperty(name), styleValue(this, name));
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, string10 = string1);
  };
}

function styleRemove(name) {
  return function() {
    this.style.removeProperty(name);
  };
}

function styleConstant(name, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = styleValue(this, name);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function styleFunction(name, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0 = styleValue(this, name),
        value1 = value(this),
        string1 = value1 + "";
    if (value1 == null) string1 = value1 = (this.style.removeProperty(name), styleValue(this, name));
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function styleMaybeRemove(id, name) {
  var on0, on1, listener0, key = "style." + name, event = "end." + key, remove;
  return function() {
    var schedule = set(this, id),
        on = schedule.on,
        listener = schedule.value[key] == null ? remove || (remove = styleRemove(name)) : undefined;

    // If this node shared a dispatch with the previous node,
    // just assign the updated shared dispatch and we’re done!
    // Otherwise, copy-on-write.
    if (on !== on0 || listener0 !== listener) (on1 = (on0 = on).copy()).on(event, listener0 = listener);

    schedule.on = on1;
  };
}

function transition_style(name, value, priority) {
  var i = (name += "") === "transform" ? interpolateTransformCss : interpolate;
  return value == null ? this
      .styleTween(name, styleNull(name, i))
      .on("end.style." + name, styleRemove(name))
    : typeof value === "function" ? this
      .styleTween(name, styleFunction(name, i, tweenValue(this, "style." + name, value)))
      .each(styleMaybeRemove(this._id, name))
    : this
      .styleTween(name, styleConstant(name, i, value), priority)
      .on("end.style." + name, null);
}

function styleInterpolate(name, i, priority) {
  return function(t) {
    this.style.setProperty(name, i.call(this, t), priority);
  };
}

function styleTween(name, value, priority) {
  var t, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t = (i0 = i) && styleInterpolate(name, i, priority);
    return t;
  }
  tween._value = value;
  return tween;
}

function transition_styleTween(name, value, priority) {
  var key = "style." + (name += "");
  if (arguments.length < 2) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  return this.tween(key, styleTween(name, value, priority == null ? "" : priority));
}

function textConstant(value) {
  return function() {
    this.textContent = value;
  };
}

function textFunction(value) {
  return function() {
    var value1 = value(this);
    this.textContent = value1 == null ? "" : value1;
  };
}

function transition_text(value) {
  return this.tween("text", typeof value === "function"
      ? textFunction(tweenValue(this, "text", value))
      : textConstant(value == null ? "" : value + ""));
}

function textInterpolate(i) {
  return function(t) {
    this.textContent = i.call(this, t);
  };
}

function textTween(value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && textInterpolate(i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function transition_textTween(value) {
  var key = "text";
  if (arguments.length < 1) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  return this.tween(key, textTween(value));
}

function transition_transition() {
  var name = this._name,
      id0 = this._id,
      id1 = newId();

  for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        var inherit = get(node, id0);
        schedule(node, name, id1, i, group, {
          time: inherit.time + inherit.delay + inherit.duration,
          delay: 0,
          duration: inherit.duration,
          ease: inherit.ease
        });
      }
    }
  }

  return new Transition(groups, this._parents, name, id1);
}

function transition_end() {
  var on0, on1, that = this, id = that._id, size = that.size();
  return new Promise(function(resolve, reject) {
    var cancel = {value: reject},
        end = {value: function() { if (--size === 0) resolve(); }};

    that.each(function() {
      var schedule = set(this, id),
          on = schedule.on;

      // If this node shared a dispatch with the previous node,
      // just assign the updated shared dispatch and we’re done!
      // Otherwise, copy-on-write.
      if (on !== on0) {
        on1 = (on0 = on).copy();
        on1._.cancel.push(cancel);
        on1._.interrupt.push(cancel);
        on1._.end.push(end);
      }

      schedule.on = on1;
    });

    // The selection was empty, resolve end immediately
    if (size === 0) resolve();
  });
}

var id = 0;

function Transition(groups, parents, name, id) {
  this._groups = groups;
  this._parents = parents;
  this._name = name;
  this._id = id;
}

function newId() {
  return ++id;
}

var selection_prototype = selection.prototype;

Transition.prototype = {
  constructor: Transition,
  select: transition_select,
  selectAll: transition_selectAll,
  selectChild: selection_prototype.selectChild,
  selectChildren: selection_prototype.selectChildren,
  filter: transition_filter,
  merge: transition_merge,
  selection: transition_selection,
  transition: transition_transition,
  call: selection_prototype.call,
  nodes: selection_prototype.nodes,
  node: selection_prototype.node,
  size: selection_prototype.size,
  empty: selection_prototype.empty,
  each: selection_prototype.each,
  on: transition_on,
  attr: transition_attr,
  attrTween: transition_attrTween,
  style: transition_style,
  styleTween: transition_styleTween,
  text: transition_text,
  textTween: transition_textTween,
  remove: transition_remove,
  tween: transition_tween,
  delay: transition_delay,
  duration: transition_duration,
  ease: transition_ease,
  easeVarying: transition_easeVarying,
  end: transition_end,
  [Symbol.iterator]: selection_prototype[Symbol.iterator]
};

function cubicInOut(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}

var defaultTiming = {
  time: null, // Set on use.
  delay: 0,
  duration: 250,
  ease: cubicInOut
};

function inherit(node, id) {
  var timing;
  while (!(timing = node.__transition) || !(timing = timing[id])) {
    if (!(node = node.parentNode)) {
      throw new Error(`transition ${id} not found`);
    }
  }
  return timing;
}

function selection_transition(name) {
  var id,
      timing;

  if (name instanceof Transition) {
    id = name._id, name = name._name;
  } else {
    id = newId(), (timing = defaultTiming).time = now(), name = name == null ? null : name + "";
  }

  for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        schedule(node, name, id, i, group, timing || inherit(node, id));
      }
    }
  }

  return new Transition(groups, this._parents, name, id);
}

selection.prototype.interrupt = selection_interrupt;
selection.prototype.transition = selection_transition;

const pi = Math.PI,
    tau = 2 * pi,
    epsilon = 1e-6,
    tauEpsilon = tau - epsilon;

function append(strings) {
  this._ += strings[0];
  for (let i = 1, n = strings.length; i < n; ++i) {
    this._ += arguments[i] + strings[i];
  }
}

function appendRound(digits) {
  let d = Math.floor(digits);
  if (!(d >= 0)) throw new Error(`invalid digits: ${digits}`);
  if (d > 15) return append;
  const k = 10 ** d;
  return function(strings) {
    this._ += strings[0];
    for (let i = 1, n = strings.length; i < n; ++i) {
      this._ += Math.round(arguments[i] * k) / k + strings[i];
    }
  };
}

class Path {
  constructor(digits) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null; // end of current subpath
    this._ = "";
    this._append = digits == null ? append : appendRound(digits);
  }
  moveTo(x, y) {
    this._append`M${this._x0 = this._x1 = +x},${this._y0 = this._y1 = +y}`;
  }
  closePath() {
    if (this._x1 !== null) {
      this._x1 = this._x0, this._y1 = this._y0;
      this._append`Z`;
    }
  }
  lineTo(x, y) {
    this._append`L${this._x1 = +x},${this._y1 = +y}`;
  }
  quadraticCurveTo(x1, y1, x, y) {
    this._append`Q${+x1},${+y1},${this._x1 = +x},${this._y1 = +y}`;
  }
  bezierCurveTo(x1, y1, x2, y2, x, y) {
    this._append`C${+x1},${+y1},${+x2},${+y2},${this._x1 = +x},${this._y1 = +y}`;
  }
  arcTo(x1, y1, x2, y2, r) {
    x1 = +x1, y1 = +y1, x2 = +x2, y2 = +y2, r = +r;

    // Is the radius negative? Error.
    if (r < 0) throw new Error(`negative radius: ${r}`);

    let x0 = this._x1,
        y0 = this._y1,
        x21 = x2 - x1,
        y21 = y2 - y1,
        x01 = x0 - x1,
        y01 = y0 - y1,
        l01_2 = x01 * x01 + y01 * y01;

    // Is this path empty? Move to (x1,y1).
    if (this._x1 === null) {
      this._append`M${this._x1 = x1},${this._y1 = y1}`;
    }

    // Or, is (x1,y1) coincident with (x0,y0)? Do nothing.
    else if (!(l01_2 > epsilon));

    // Or, are (x0,y0), (x1,y1) and (x2,y2) collinear?
    // Equivalently, is (x1,y1) coincident with (x2,y2)?
    // Or, is the radius zero? Line to (x1,y1).
    else if (!(Math.abs(y01 * x21 - y21 * x01) > epsilon) || !r) {
      this._append`L${this._x1 = x1},${this._y1 = y1}`;
    }

    // Otherwise, draw an arc!
    else {
      let x20 = x2 - x0,
          y20 = y2 - y0,
          l21_2 = x21 * x21 + y21 * y21,
          l20_2 = x20 * x20 + y20 * y20,
          l21 = Math.sqrt(l21_2),
          l01 = Math.sqrt(l01_2),
          l = r * Math.tan((pi - Math.acos((l21_2 + l01_2 - l20_2) / (2 * l21 * l01))) / 2),
          t01 = l / l01,
          t21 = l / l21;

      // If the start tangent is not coincident with (x0,y0), line to.
      if (Math.abs(t01 - 1) > epsilon) {
        this._append`L${x1 + t01 * x01},${y1 + t01 * y01}`;
      }

      this._append`A${r},${r},0,0,${+(y01 * x20 > x01 * y20)},${this._x1 = x1 + t21 * x21},${this._y1 = y1 + t21 * y21}`;
    }
  }
  arc(x, y, r, a0, a1, ccw) {
    x = +x, y = +y, r = +r, ccw = !!ccw;

    // Is the radius negative? Error.
    if (r < 0) throw new Error(`negative radius: ${r}`);

    let dx = r * Math.cos(a0),
        dy = r * Math.sin(a0),
        x0 = x + dx,
        y0 = y + dy,
        cw = 1 ^ ccw,
        da = ccw ? a0 - a1 : a1 - a0;

    // Is this path empty? Move to (x0,y0).
    if (this._x1 === null) {
      this._append`M${x0},${y0}`;
    }

    // Or, is (x0,y0) not coincident with the previous point? Line to (x0,y0).
    else if (Math.abs(this._x1 - x0) > epsilon || Math.abs(this._y1 - y0) > epsilon) {
      this._append`L${x0},${y0}`;
    }

    // Is this arc empty? We’re done.
    if (!r) return;

    // Does the angle go the wrong way? Flip the direction.
    if (da < 0) da = da % tau + tau;

    // Is this a complete circle? Draw two arcs to complete the circle.
    if (da > tauEpsilon) {
      this._append`A${r},${r},0,1,${cw},${x - dx},${y - dy}A${r},${r},0,1,${cw},${this._x1 = x0},${this._y1 = y0}`;
    }

    // Is this arc non-empty? Draw an arc!
    else if (da > epsilon) {
      this._append`A${r},${r},0,${+(da >= pi)},${cw},${this._x1 = x + r * Math.cos(a1)},${this._y1 = y + r * Math.sin(a1)}`;
    }
  }
  rect(x, y, w, h) {
    this._append`M${this._x0 = this._x1 = +x},${this._y0 = this._y1 = +y}h${w = +w}v${+h}h${-w}Z`;
  }
  toString() {
    return this._;
  }
}

function formatDecimal(x) {
  return Math.abs(x = Math.round(x)) >= 1e21
      ? x.toLocaleString("en").replace(/,/g, "")
      : x.toString(10);
}

// Computes the decimal coefficient and exponent of the specified number x with
// significant digits p, where x is positive and p is in [1, 21] or undefined.
// For example, formatDecimalParts(1.23) returns ["123", 0].
function formatDecimalParts(x, p) {
  if (!isFinite(x) || x === 0) return null; // NaN, ±Infinity, ±0
  var i = (x = p ? x.toExponential(p - 1) : x.toExponential()).indexOf("e"), coefficient = x.slice(0, i);

  // The string returned by toExponential either has the form \d\.\d+e[-+]\d+
  // (e.g., 1.2e+3) or the form \de[-+]\d+ (e.g., 1e+3).
  return [
    coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient,
    +x.slice(i + 1)
  ];
}

function exponent(x) {
  return x = formatDecimalParts(Math.abs(x)), x ? x[1] : NaN;
}

function formatGroup(grouping, thousands) {
  return function(value, width) {
    var i = value.length,
        t = [],
        j = 0,
        g = grouping[0],
        length = 0;

    while (i > 0 && g > 0) {
      if (length + g + 1 > width) g = Math.max(1, width - length);
      t.push(value.substring(i -= g, i + g));
      if ((length += g + 1) > width) break;
      g = grouping[j = (j + 1) % grouping.length];
    }

    return t.reverse().join(thousands);
  };
}

function formatNumerals(numerals) {
  return function(value) {
    return value.replace(/[0-9]/g, function(i) {
      return numerals[+i];
    });
  };
}

// [[fill]align][sign][symbol][0][width][,][.precision][~][type]
var re = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

function formatSpecifier(specifier) {
  if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);
  var match;
  return new FormatSpecifier({
    fill: match[1],
    align: match[2],
    sign: match[3],
    symbol: match[4],
    zero: match[5],
    width: match[6],
    comma: match[7],
    precision: match[8] && match[8].slice(1),
    trim: match[9],
    type: match[10]
  });
}

formatSpecifier.prototype = FormatSpecifier.prototype; // instanceof

function FormatSpecifier(specifier) {
  this.fill = specifier.fill === undefined ? " " : specifier.fill + "";
  this.align = specifier.align === undefined ? ">" : specifier.align + "";
  this.sign = specifier.sign === undefined ? "-" : specifier.sign + "";
  this.symbol = specifier.symbol === undefined ? "" : specifier.symbol + "";
  this.zero = !!specifier.zero;
  this.width = specifier.width === undefined ? undefined : +specifier.width;
  this.comma = !!specifier.comma;
  this.precision = specifier.precision === undefined ? undefined : +specifier.precision;
  this.trim = !!specifier.trim;
  this.type = specifier.type === undefined ? "" : specifier.type + "";
}

FormatSpecifier.prototype.toString = function() {
  return this.fill
      + this.align
      + this.sign
      + this.symbol
      + (this.zero ? "0" : "")
      + (this.width === undefined ? "" : Math.max(1, this.width | 0))
      + (this.comma ? "," : "")
      + (this.precision === undefined ? "" : "." + Math.max(0, this.precision | 0))
      + (this.trim ? "~" : "")
      + this.type;
};

// Trims insignificant zeros, e.g., replaces 1.2000k with 1.2k.
function formatTrim(s) {
  out: for (var n = s.length, i = 1, i0 = -1, i1; i < n; ++i) {
    switch (s[i]) {
      case ".": i0 = i1 = i; break;
      case "0": if (i0 === 0) i0 = i; i1 = i; break;
      default: if (!+s[i]) break out; if (i0 > 0) i0 = 0; break;
    }
  }
  return i0 > 0 ? s.slice(0, i0) + s.slice(i1 + 1) : s;
}

var prefixExponent;

function formatPrefixAuto(x, p) {
  var d = formatDecimalParts(x, p);
  if (!d) return prefixExponent = undefined, x.toPrecision(p);
  var coefficient = d[0],
      exponent = d[1],
      i = exponent - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent / 3))) * 3) + 1,
      n = coefficient.length;
  return i === n ? coefficient
      : i > n ? coefficient + new Array(i - n + 1).join("0")
      : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i)
      : "0." + new Array(1 - i).join("0") + formatDecimalParts(x, Math.max(0, p + i - 1))[0]; // less than 1y!
}

function formatRounded(x, p) {
  var d = formatDecimalParts(x, p);
  if (!d) return x + "";
  var coefficient = d[0],
      exponent = d[1];
  return exponent < 0 ? "0." + new Array(-exponent).join("0") + coefficient
      : coefficient.length > exponent + 1 ? coefficient.slice(0, exponent + 1) + "." + coefficient.slice(exponent + 1)
      : coefficient + new Array(exponent - coefficient.length + 2).join("0");
}

var formatTypes = {
  "%": (x, p) => (x * 100).toFixed(p),
  "b": (x) => Math.round(x).toString(2),
  "c": (x) => x + "",
  "d": formatDecimal,
  "e": (x, p) => x.toExponential(p),
  "f": (x, p) => x.toFixed(p),
  "g": (x, p) => x.toPrecision(p),
  "o": (x) => Math.round(x).toString(8),
  "p": (x, p) => formatRounded(x * 100, p),
  "r": formatRounded,
  "s": formatPrefixAuto,
  "X": (x) => Math.round(x).toString(16).toUpperCase(),
  "x": (x) => Math.round(x).toString(16)
};

function identity$1(x) {
  return x;
}

var map = Array.prototype.map,
    prefixes = ["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];

function formatLocale(locale) {
  var group = locale.grouping === undefined || locale.thousands === undefined ? identity$1 : formatGroup(map.call(locale.grouping, Number), locale.thousands + ""),
      currencyPrefix = locale.currency === undefined ? "" : locale.currency[0] + "",
      currencySuffix = locale.currency === undefined ? "" : locale.currency[1] + "",
      decimal = locale.decimal === undefined ? "." : locale.decimal + "",
      numerals = locale.numerals === undefined ? identity$1 : formatNumerals(map.call(locale.numerals, String)),
      percent = locale.percent === undefined ? "%" : locale.percent + "",
      minus = locale.minus === undefined ? "−" : locale.minus + "",
      nan = locale.nan === undefined ? "NaN" : locale.nan + "";

  function newFormat(specifier, options) {
    specifier = formatSpecifier(specifier);

    var fill = specifier.fill,
        align = specifier.align,
        sign = specifier.sign,
        symbol = specifier.symbol,
        zero = specifier.zero,
        width = specifier.width,
        comma = specifier.comma,
        precision = specifier.precision,
        trim = specifier.trim,
        type = specifier.type;

    // The "n" type is an alias for ",g".
    if (type === "n") comma = true, type = "g";

    // The "" type, and any invalid type, is an alias for ".12~g".
    else if (!formatTypes[type]) precision === undefined && (precision = 12), trim = true, type = "g";

    // If zero fill is specified, padding goes after sign and before digits.
    if (zero || (fill === "0" && align === "=")) zero = true, fill = "0", align = "=";

    // Compute the prefix and suffix.
    // For SI-prefix, the suffix is lazily computed.
    var prefix = (options && options.prefix !== undefined ? options.prefix : "") + (symbol === "$" ? currencyPrefix : symbol === "#" && /[boxX]/.test(type) ? "0" + type.toLowerCase() : ""),
        suffix = (symbol === "$" ? currencySuffix : /[%p]/.test(type) ? percent : "") + (options && options.suffix !== undefined ? options.suffix : "");

    // What format function should we use?
    // Is this an integer type?
    // Can this type generate exponential notation?
    var formatType = formatTypes[type],
        maybeSuffix = /[defgprs%]/.test(type);

    // Set the default precision if not specified,
    // or clamp the specified precision to the supported range.
    // For significant precision, it must be in [1, 21].
    // For fixed precision, it must be in [0, 20].
    precision = precision === undefined ? 6
        : /[gprs]/.test(type) ? Math.max(1, Math.min(21, precision))
        : Math.max(0, Math.min(20, precision));

    function format(value) {
      var valuePrefix = prefix,
          valueSuffix = suffix,
          i, n, c;

      if (type === "c") {
        valueSuffix = formatType(value) + valueSuffix;
        value = "";
      } else {
        value = +value;

        // Determine the sign. -0 is not less than 0, but 1 / -0 is!
        var valueNegative = value < 0 || 1 / value < 0;

        // Perform the initial formatting.
        value = isNaN(value) ? nan : formatType(Math.abs(value), precision);

        // Trim insignificant zeros.
        if (trim) value = formatTrim(value);

        // If a negative value rounds to zero after formatting, and no explicit positive sign is requested, hide the sign.
        if (valueNegative && +value === 0 && sign !== "+") valueNegative = false;

        // Compute the prefix and suffix.
        valuePrefix = (valueNegative ? (sign === "(" ? sign : minus) : sign === "-" || sign === "(" ? "" : sign) + valuePrefix;
        valueSuffix = (type === "s" && !isNaN(value) && prefixExponent !== undefined ? prefixes[8 + prefixExponent / 3] : "") + valueSuffix + (valueNegative && sign === "(" ? ")" : "");

        // Break the formatted value into the integer “value” part that can be
        // grouped, and fractional or exponential “suffix” part that is not.
        if (maybeSuffix) {
          i = -1, n = value.length;
          while (++i < n) {
            if (c = value.charCodeAt(i), 48 > c || c > 57) {
              valueSuffix = (c === 46 ? decimal + value.slice(i + 1) : value.slice(i)) + valueSuffix;
              value = value.slice(0, i);
              break;
            }
          }
        }
      }

      // If the fill character is not "0", grouping is applied before padding.
      if (comma && !zero) value = group(value, Infinity);

      // Compute the padding.
      var length = valuePrefix.length + value.length + valueSuffix.length,
          padding = length < width ? new Array(width - length + 1).join(fill) : "";

      // If the fill character is "0", grouping is applied after padding.
      if (comma && zero) value = group(padding + value, padding.length ? width - valueSuffix.length : Infinity), padding = "";

      // Reconstruct the final output based on the desired alignment.
      switch (align) {
        case "<": value = valuePrefix + value + valueSuffix + padding; break;
        case "=": value = valuePrefix + padding + value + valueSuffix; break;
        case "^": value = padding.slice(0, length = padding.length >> 1) + valuePrefix + value + valueSuffix + padding.slice(length); break;
        default: value = padding + valuePrefix + value + valueSuffix; break;
      }

      return numerals(value);
    }

    format.toString = function() {
      return specifier + "";
    };

    return format;
  }

  function formatPrefix(specifier, value) {
    var e = Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3,
        k = Math.pow(10, -e),
        f = newFormat((specifier = formatSpecifier(specifier), specifier.type = "f", specifier), {suffix: prefixes[8 + e / 3]});
    return function(value) {
      return f(k * value);
    };
  }

  return {
    format: newFormat,
    formatPrefix: formatPrefix
  };
}

var locale;
var format;
var formatPrefix;

defaultLocale({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});

function defaultLocale(definition) {
  locale = formatLocale(definition);
  format = locale.format;
  formatPrefix = locale.formatPrefix;
  return locale;
}

function precisionFixed(step) {
  return Math.max(0, -exponent(Math.abs(step)));
}

function precisionPrefix(step, value) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3 - exponent(Math.abs(step)));
}

function precisionRound(step, max) {
  step = Math.abs(step), max = Math.abs(max) - step;
  return Math.max(0, exponent(max) - exponent(step)) + 1;
}

function initRange(domain, range) {
  switch (arguments.length) {
    case 0: break;
    case 1: this.range(domain); break;
    default: this.range(range).domain(domain); break;
  }
  return this;
}

function constants(x) {
  return function() {
    return x;
  };
}

function number(x) {
  return +x;
}

var unit = [0, 1];

function identity(x) {
  return x;
}

function normalize(a, b) {
  return (b -= (a = +a))
      ? function(x) { return (x - a) / b; }
      : constants(isNaN(b) ? NaN : 0.5);
}

function clamper(a, b) {
  var t;
  if (a > b) t = a, a = b, b = t;
  return function(x) { return Math.max(a, Math.min(b, x)); };
}

// normalize(a, b)(x) takes a domain value x in [a,b] and returns the corresponding parameter t in [0,1].
// interpolate(a, b)(t) takes a parameter t in [0,1] and returns the corresponding range value x in [a,b].
function bimap(domain, range, interpolate) {
  var d0 = domain[0], d1 = domain[1], r0 = range[0], r1 = range[1];
  if (d1 < d0) d0 = normalize(d1, d0), r0 = interpolate(r1, r0);
  else d0 = normalize(d0, d1), r0 = interpolate(r0, r1);
  return function(x) { return r0(d0(x)); };
}

function polymap(domain, range, interpolate) {
  var j = Math.min(domain.length, range.length) - 1,
      d = new Array(j),
      r = new Array(j),
      i = -1;

  // Reverse descending domains.
  if (domain[j] < domain[0]) {
    domain = domain.slice().reverse();
    range = range.slice().reverse();
  }

  while (++i < j) {
    d[i] = normalize(domain[i], domain[i + 1]);
    r[i] = interpolate(range[i], range[i + 1]);
  }

  return function(x) {
    var i = bisectRight(domain, x, 1, j) - 1;
    return r[i](d[i](x));
  };
}

function copy(source, target) {
  return target
      .domain(source.domain())
      .range(source.range())
      .interpolate(source.interpolate())
      .clamp(source.clamp())
      .unknown(source.unknown());
}

function transformer() {
  var domain = unit,
      range = unit,
      interpolate = interpolate$1,
      transform,
      untransform,
      unknown,
      clamp = identity,
      piecewise,
      output,
      input;

  function rescale() {
    var n = Math.min(domain.length, range.length);
    if (clamp !== identity) clamp = clamper(domain[0], domain[n - 1]);
    piecewise = n > 2 ? polymap : bimap;
    output = input = null;
    return scale;
  }

  function scale(x) {
    return x == null || isNaN(x = +x) ? unknown : (output || (output = piecewise(domain.map(transform), range, interpolate)))(transform(clamp(x)));
  }

  scale.invert = function(y) {
    return clamp(untransform((input || (input = piecewise(range, domain.map(transform), interpolateNumber)))(y)));
  };

  scale.domain = function(_) {
    return arguments.length ? (domain = Array.from(_, number), rescale()) : domain.slice();
  };

  scale.range = function(_) {
    return arguments.length ? (range = Array.from(_), rescale()) : range.slice();
  };

  scale.rangeRound = function(_) {
    return range = Array.from(_), interpolate = interpolateRound, rescale();
  };

  scale.clamp = function(_) {
    return arguments.length ? (clamp = _ ? true : identity, rescale()) : clamp !== identity;
  };

  scale.interpolate = function(_) {
    return arguments.length ? (interpolate = _, rescale()) : interpolate;
  };

  scale.unknown = function(_) {
    return arguments.length ? (unknown = _, scale) : unknown;
  };

  return function(t, u) {
    transform = t, untransform = u;
    return rescale();
  };
}

function continuous() {
  return transformer()(identity, identity);
}

function tickFormat(start, stop, count, specifier) {
  var step = tickStep(start, stop, count),
      precision;
  specifier = formatSpecifier(specifier == null ? ",f" : specifier);
  switch (specifier.type) {
    case "s": {
      var value = Math.max(Math.abs(start), Math.abs(stop));
      if (specifier.precision == null && !isNaN(precision = precisionPrefix(step, value))) specifier.precision = precision;
      return formatPrefix(specifier, value);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      if (specifier.precision == null && !isNaN(precision = precisionRound(step, Math.max(Math.abs(start), Math.abs(stop))))) specifier.precision = precision - (specifier.type === "e");
      break;
    }
    case "f":
    case "%": {
      if (specifier.precision == null && !isNaN(precision = precisionFixed(step))) specifier.precision = precision - (specifier.type === "%") * 2;
      break;
    }
  }
  return format(specifier);
}

function linearish(scale) {
  var domain = scale.domain;

  scale.ticks = function(count) {
    var d = domain();
    return ticks(d[0], d[d.length - 1], count == null ? 10 : count);
  };

  scale.tickFormat = function(count, specifier) {
    var d = domain();
    return tickFormat(d[0], d[d.length - 1], count == null ? 10 : count, specifier);
  };

  scale.nice = function(count) {
    if (count == null) count = 10;

    var d = domain();
    var i0 = 0;
    var i1 = d.length - 1;
    var start = d[i0];
    var stop = d[i1];
    var prestep;
    var step;
    var maxIter = 10;

    if (stop < start) {
      step = start, start = stop, stop = step;
      step = i0, i0 = i1, i1 = step;
    }
    
    while (maxIter-- > 0) {
      step = tickIncrement(start, stop, count);
      if (step === prestep) {
        d[i0] = start;
        d[i1] = stop;
        return domain(d);
      } else if (step > 0) {
        start = Math.floor(start / step) * step;
        stop = Math.ceil(stop / step) * step;
      } else if (step < 0) {
        start = Math.ceil(start * step) / step;
        stop = Math.floor(stop * step) / step;
      } else {
        break;
      }
      prestep = step;
    }

    return scale;
  };

  return scale;
}

function linear() {
  var scale = continuous();

  scale.copy = function() {
    return copy(scale, linear());
  };

  initRange.apply(scale, arguments);

  return linearish(scale);
}

function constant(x) {
  return function constant() {
    return x;
  };
}

function withPath(shape) {
  let digits = 3;

  shape.digits = function(_) {
    if (!arguments.length) return digits;
    if (_ == null) {
      digits = null;
    } else {
      const d = Math.floor(_);
      if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
      digits = d;
    }
    return shape;
  };

  return () => new Path(digits);
}

function array(x) {
  return typeof x === "object" && "length" in x
    ? x // Array, TypedArray, NodeList, array-like
    : Array.from(x); // Map, Set, iterable, string, or anything else
}

function Linear(context) {
  this._context = context;
}

Linear.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x, y) {
    x = +x, y = +y;
    switch (this._point) {
      case 0: this._point = 1; this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y); break;
      case 1: this._point = 2; // falls through
      default: this._context.lineTo(x, y); break;
    }
  }
};

function curveLinear(context) {
  return new Linear(context);
}

function x(p) {
  return p[0];
}

function y(p) {
  return p[1];
}

function line(x$1, y$1) {
  var defined = constant(true),
      context = null,
      curve = curveLinear,
      output = null,
      path = withPath(line);

  x$1 = typeof x$1 === "function" ? x$1 : (x$1 === undefined) ? x : constant(x$1);
  y$1 = typeof y$1 === "function" ? y$1 : (y$1 === undefined) ? y : constant(y$1);

  function line(data) {
    var i,
        n = (data = array(data)).length,
        d,
        defined0 = false,
        buffer;

    if (context == null) output = curve(buffer = path());

    for (i = 0; i <= n; ++i) {
      if (!(i < n && defined(d = data[i], i, data)) === defined0) {
        if (defined0 = !defined0) output.lineStart();
        else output.lineEnd();
      }
      if (defined0) output.point(+x$1(d, i, data), +y$1(d, i, data));
    }

    if (buffer) return output = null, buffer + "" || null;
  }

  line.x = function(_) {
    return arguments.length ? (x$1 = typeof _ === "function" ? _ : constant(+_), line) : x$1;
  };

  line.y = function(_) {
    return arguments.length ? (y$1 = typeof _ === "function" ? _ : constant(+_), line) : y$1;
  };

  line.defined = function(_) {
    return arguments.length ? (defined = typeof _ === "function" ? _ : constant(!!_), line) : defined;
  };

  line.curve = function(_) {
    return arguments.length ? (curve = _, context != null && (output = curve(context)), line) : curve;
  };

  line.context = function(_) {
    return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), line) : context;
  };

  return line;
}

function area(x0, y0, y1) {
  var x1 = null,
      defined = constant(true),
      context = null,
      curve = curveLinear,
      output = null,
      path = withPath(area);

  x0 = typeof x0 === "function" ? x0 : (x0 === undefined) ? x : constant(+x0);
  y0 = typeof y0 === "function" ? y0 : (y0 === undefined) ? constant(0) : constant(+y0);
  y1 = typeof y1 === "function" ? y1 : (y1 === undefined) ? y : constant(+y1);

  function area(data) {
    var i,
        j,
        k,
        n = (data = array(data)).length,
        d,
        defined0 = false,
        buffer,
        x0z = new Array(n),
        y0z = new Array(n);

    if (context == null) output = curve(buffer = path());

    for (i = 0; i <= n; ++i) {
      if (!(i < n && defined(d = data[i], i, data)) === defined0) {
        if (defined0 = !defined0) {
          j = i;
          output.areaStart();
          output.lineStart();
        } else {
          output.lineEnd();
          output.lineStart();
          for (k = i - 1; k >= j; --k) {
            output.point(x0z[k], y0z[k]);
          }
          output.lineEnd();
          output.areaEnd();
        }
      }
      if (defined0) {
        x0z[i] = +x0(d, i, data), y0z[i] = +y0(d, i, data);
        output.point(x1 ? +x1(d, i, data) : x0z[i], y1 ? +y1(d, i, data) : y0z[i]);
      }
    }

    if (buffer) return output = null, buffer + "" || null;
  }

  function arealine() {
    return line().defined(defined).curve(curve).context(context);
  }

  area.x = function(_) {
    return arguments.length ? (x0 = typeof _ === "function" ? _ : constant(+_), x1 = null, area) : x0;
  };

  area.x0 = function(_) {
    return arguments.length ? (x0 = typeof _ === "function" ? _ : constant(+_), area) : x0;
  };

  area.x1 = function(_) {
    return arguments.length ? (x1 = _ == null ? null : typeof _ === "function" ? _ : constant(+_), area) : x1;
  };

  area.y = function(_) {
    return arguments.length ? (y0 = typeof _ === "function" ? _ : constant(+_), y1 = null, area) : y0;
  };

  area.y0 = function(_) {
    return arguments.length ? (y0 = typeof _ === "function" ? _ : constant(+_), area) : y0;
  };

  area.y1 = function(_) {
    return arguments.length ? (y1 = _ == null ? null : typeof _ === "function" ? _ : constant(+_), area) : y1;
  };

  area.lineX0 =
  area.lineY0 = function() {
    return arealine().x(x0).y(y0);
  };

  area.lineY1 = function() {
    return arealine().x(x0).y(y1);
  };

  area.lineX1 = function() {
    return arealine().x(x1).y(y0);
  };

  area.defined = function(_) {
    return arguments.length ? (defined = typeof _ === "function" ? _ : constant(!!_), area) : defined;
  };

  area.curve = function(_) {
    return arguments.length ? (curve = _, context != null && (output = curve(context)), area) : curve;
  };

  area.context = function(_) {
    return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), area) : context;
  };

  return area;
}

function Transform(k, x, y) {
  this.k = k;
  this.x = x;
  this.y = y;
}

Transform.prototype = {
  constructor: Transform,
  scale: function(k) {
    return k === 1 ? this : new Transform(this.k * k, this.x, this.y);
  },
  translate: function(x, y) {
    return x === 0 & y === 0 ? this : new Transform(this.k, this.x + this.k * x, this.y + this.k * y);
  },
  apply: function(point) {
    return [point[0] * this.k + this.x, point[1] * this.k + this.y];
  },
  applyX: function(x) {
    return x * this.k + this.x;
  },
  applyY: function(y) {
    return y * this.k + this.y;
  },
  invert: function(location) {
    return [(location[0] - this.x) / this.k, (location[1] - this.y) / this.k];
  },
  invertX: function(x) {
    return (x - this.x) / this.k;
  },
  invertY: function(y) {
    return (y - this.y) / this.k;
  },
  rescaleX: function(x) {
    return x.copy().domain(x.range().map(this.invertX, this).map(x.invert, x));
  },
  rescaleY: function(y) {
    return y.copy().domain(y.range().map(this.invertY, this).map(y.invert, y));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};

Transform.prototype;

const CACHE_MS = 5 * 60 * 1000;
const meteogramCache = new Map();
const pointCache = new Map();
const locationKey = ({ lat, lon })=>`${lat.toFixed(6)},${lon.toFixed(6)}`;
const cached = (cache, key, loader)=>{
    const existing = cache.get(key);
    if (existing && existing.expiresAt > Date.now()) return existing.promise;
    const promise = loader().catch((error)=>{
        cache.delete(key);
        throw error;
    });
    cache.set(key, {
        expiresAt: Date.now() + CACHE_MS,
        promise
    });
    return promise;
};
const getEcmwfMeteogram = (location)=>cached(meteogramCache, locationKey(location), ()=>getMeteogramForecastData('ecmwf', location));
const getEcmwfPointForecast = (location, pluginName)=>cached(pointCache, `${locationKey(location)}:${pluginName}`, ()=>getPointForecastData('ecmwf', location, {
            plugin: pluginName
        }));

const MS_TO_KT = 1.94384;
// Curva critica amarillo/rojo: V = C1 + K/(dP - X0), V en kt y dP en hPa.
const NO_WAVE = 20;
const CURVE_C1 = 13.1;
const CURVE_K = 307;
const CURVE_X0 = 1.1;
const curveWind = (dp)=>CURVE_C1 + CURVE_K / Math.max(dp - CURVE_X0, 0.1);
const classify = (crossWindKt, dPressure)=>{
    if (crossWindKt < NO_WAVE) return 'none';
    return crossWindKt >= curveWind(dPressure) ? 'strong' : 'light';
};
/** Componente positiva Chile->Argentina, normal a una cresta expresada como rumbo. */ const crossBarrierWindKt = (uEastMs, vNorthMs, crestBearingDeg)=>{
    const bearingRad = crestBearingDeg * Math.PI / 180;
    const nx = Math.cos(bearingRad);
    const ny = -Math.sin(bearingRad);
    return (uEastMs * nx + vNorthMs * ny) * MS_TO_KT;
};
/**
 * Estima la presion en una elevacion interpolando ln(p) entre alturas geopotenciales.
 * Extrapola con los dos niveles mas cercanos cuando la superficie cae fuera del rango.
 */ const pressureAtElevationHpa = (levels, elevationM)=>{
    const valid = levels.filter((l)=>Number.isFinite(l.pressureHpa) && Number.isFinite(l.heightM)).sort((a, b)=>a.heightM - b.heightM);
    if (valid.length < 2 || !Number.isFinite(elevationM)) return null;
    let lower = valid[0];
    let upper = valid[1];
    if (elevationM >= valid[valid.length - 1].heightM) {
        lower = valid[valid.length - 2];
        upper = valid[valid.length - 1];
    } else {
        for(let i = 0; i < valid.length - 1; i++){
            if (elevationM >= valid[i].heightM && elevationM <= valid[i + 1].heightM) {
                lower = valid[i];
                upper = valid[i + 1];
                break;
            }
        }
    }
    const dz = upper.heightM - lower.heightM;
    if (dz <= 0) return null;
    const f = (elevationM - lower.heightM) / dz;
    return Math.exp(Math.log(lower.pressureHpa) + f * (Math.log(upper.pressureHpa) - Math.log(lower.pressureHpa)));
};
/**
 * Ajuste altimetrico/QNH a partir de presion de estacion y elevacion, usando la
 * atmosfera estandar empleada por NWS (T0=288 K, gradiente 0,0065 K/m).
 */ const qnhFromStationPressureHpa = (stationPressureHpa, elevationM)=>{
    const base = 288 / (288 - 0.0065 * Math.max(0, elevationM));
    return stationPressureHpa * Math.pow(base, 5.2561);
};
const greatCircleDistanceNm = (a, b)=>{
    const earthRadiusNm = 3440.065;
    const toRad = (deg)=>deg * Math.PI / 180;
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const dLat = lat2 - lat1;
    const dLon = toRad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return 2 * earthRadiusNm * Math.asin(Math.sqrt(h));
};

const QNH_LEVELS_HPA = [
    1000,
    950,
    925,
    900,
    850,
    800,
    700,
    600,
    500
];
/** Deriva QNH desde la presion en la elevacion del modelo y la atmosfera estandar. */ const qnhSeries = (data, modelElevationM)=>{
    const out = new Map();
    data.hours.forEach((ts, i)=>{
        const levels = QNH_LEVELS_HPA.flatMap((pressureHpa)=>{
            const heightM = data[`gh-${pressureHpa}h`]?.[i];
            return heightM == null ? [] : [
                {
                    pressureHpa,
                    heightM
                }
            ];
        });
        const stationPressureHpa = pressureAtElevationHpa(levels, modelElevationM);
        if (stationPressureHpa != null) {
            out.set(ts, qnhFromStationPressureHpa(stationPressureHpa, modelElevationM));
        }
    });
    return out;
};
const qnhPairs = (west, east)=>{
    const out = new Map();
    for (const [ts, pW] of west){
        const pE = east.get(ts);
        if (pE != null) out.set(ts, {
            pW,
            pE,
            diff: pW - pE
        });
    }
    return out;
};
/**
 * Componente del viento perpendicular a la cordillera en 500 hPa (kt).
 * crestBearingDeg = orientacion de la cresta; la normal esta a +90 grados.
 * Positivo cuando el viento sopla desde el oeste (Chile) hacia el este (Argentina).
 */ const crossBarrierWind = (meteogram, crestBearingDeg)=>{
    const u = meteogram['wind_u-500h']; // m/s hacia el este
    const v = meteogram['wind_v-500h']; // m/s hacia el norte
    const hours = meteogram.hours;
    // Normal a la cresta en convencion de RUMBO (compas, horario desde el norte).
    // Cresta con rumbo B -> direccion de cresta (E,N) = (sin B, cos B);
    // su normal es (cos B, -sin B). Para una cresta N-S (crestBearingDeg = 0) la
    // normal apunta al ESTE, por lo que la componente perpendicular es la U
    // (oeste->este). Positivo = viento del oeste (Chile) hacia el este (Argentina).
    // [FIX] La version anterior usaba (crestBearingDeg + 90) con convencion
    // matematica, lo que para B=0 seleccionaba la componente N-S (a lo largo de la
    // cresta) en vez de la perpendicular. Contradecia el comentario de "positivo O->E".
    const out = new Map();
    hours.forEach((ts, i)=>{
        if (u?.[i] != null && v?.[i] != null) {
            out.set(ts, crossBarrierWindKt(u[i], v[i], crestBearingDeg));
        }
    });
    return out;
};
/** Carga y fusiona todos los datos en una serie ordenada por tiempo. */ const loadZondaData = async (pointWest, pointEast, pointUpper, crestBearingDeg)=>{
    const [west, east, upper] = await Promise.all([
        getEcmwfMeteogram(pointWest),
        getEcmwfMeteogram(pointEast),
        getEcmwfMeteogram(pointUpper)
    ]);
    const westHeader = west.data.header;
    const eastHeader = east.data.header;
    const westData = west.data.data;
    const eastData = east.data.data;
    const upperData = upper.data.data;
    const westQnh = qnhSeries(westData, westHeader.modelElevation ?? westHeader.elevation ?? 0);
    const eastQnh = qnhSeries(eastData, eastHeader.modelElevation ?? eastHeader.elevation ?? 0);
    const dP = qnhPairs(westQnh, eastQnh);
    const cw = crossBarrierWind(upperData, crestBearingDeg);
    const series = [];
    for (const [ts, pair] of dP){
        let crossWindKt = cw.get(ts);
        if (crossWindKt === undefined) {
            // El meteograma puede tener paso distinto: tomamos el valor mas cercano.
            let best = Infinity;
            for (const [t, val] of cw){
                const d = Math.abs(t - ts);
                if (d < best) {
                    best = d;
                    crossWindKt = val;
                }
            }
        }
        if (crossWindKt !== undefined) {
            series.push({
                ts,
                pWestHpa: pair.pW,
                pEastHpa: pair.pE,
                dPressure: pair.diff,
                crossWindKt
            });
        }
    }
    return series.sort((a, b)=>a.ts - b.ts);
};

const PLUGIN_ACTIVE_EVENT = 'zonda-plugin-active';

/* src/AbacoChart.svelte generated by Svelte v4.2.20 */

function add_css$2(target) {
	append_styles(target, "svelte-110mxpm", "svg.svelte-110mxpm.svelte-110mxpm{width:100%;height:420px}@media(max-width: 480px){svg.svelte-110mxpm.svelte-110mxpm{height:clamp(320px, 105vw, 360px)}}.chart-status.svelte-110mxpm.svelte-110mxpm{margin:8px 0;font-size:12px;opacity:0.85}.chart-status.error.svelte-110mxpm.svelte-110mxpm{color:#ffb4a8}.chart-status.svelte-110mxpm button.svelte-110mxpm{margin-left:8px}");
}

// (4:24) 
function create_if_block_1$2(ctx) {
	let p;

	let t0_value = (/*lang*/ ctx[0] === 'es'
	? 'No se pudo cargar el pronóstico.'
	: 'The forecast could not be loaded.') + "";

	let t0;
	let t1;
	let button;
	let t2_value = (/*lang*/ ctx[0] === 'es' ? 'Reintentar' : 'Retry') + "";
	let t2;
	let mounted;
	let dispose;

	return {
		c() {
			p = element("p");
			t0 = text(t0_value);
			t1 = space();
			button = element("button");
			t2 = text(t2_value);
			attr(button, "class", "svelte-110mxpm");
			attr(p, "class", "chart-status error svelte-110mxpm");
			attr(p, "role", "alert");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append$1(p, t0);
			append$1(p, t1);
			append$1(p, button);
			append$1(button, t2);

			if (!mounted) {
				dispose = listen(button, "click", /*refresh*/ ctx[4]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*lang*/ 1 && t0_value !== (t0_value = (/*lang*/ ctx[0] === 'es'
			? 'No se pudo cargar el pronóstico.'
			: 'The forecast could not be loaded.') + "")) set_data(t0, t0_value);

			if (dirty & /*lang*/ 1 && t2_value !== (t2_value = (/*lang*/ ctx[0] === 'es' ? 'Reintentar' : 'Retry') + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}

			mounted = false;
			dispose();
		}
	};
}

// (2:4) {#if loading}
function create_if_block$2(ctx) {
	let p;

	let t_value = (/*lang*/ ctx[0] === 'es'
	? 'Cargando pronóstico…'
	: 'Loading forecast…') + "";

	let t;

	return {
		c() {
			p = element("p");
			t = text(t_value);
			attr(p, "class", "chart-status svelte-110mxpm");
			attr(p, "role", "status");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append$1(p, t);
		},
		p(ctx, dirty) {
			if (dirty & /*lang*/ 1 && t_value !== (t_value = (/*lang*/ ctx[0] === 'es'
			? 'Cargando pronóstico…'
			: 'Loading forecast…') + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

function create_fragment$2(ctx) {
	let div;
	let t;
	let svg;

	function select_block_type(ctx, dirty) {
		if (/*loading*/ ctx[2]) return create_if_block$2;
		if (/*loadError*/ ctx[3]) return create_if_block_1$2;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type && current_block_type(ctx);

	return {
		c() {
			div = element("div");
			if (if_block) if_block.c();
			t = space();
			svg = svg_element("svg");
			attr(svg, "class", "svelte-110mxpm");
			attr(div, "class", "mt-15");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			if (if_block) if_block.m(div, null);
			append$1(div, t);
			append$1(div, svg);
			/*svg_binding*/ ctx[10](svg);
		},
		p(ctx, [dirty]) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if (if_block) if_block.d(1);
				if_block = current_block_type && current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div, t);
				}
			}
		},
		i: noop$1,
		o: noop$1,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (if_block) {
				if_block.d();
			}

			/*svg_binding*/ ctx[10](null);
		}
	};
}

function instance$2($$self, $$props, $$invalidate) {
	let { pointWest } = $$props;
	let { pointEast } = $$props;
	let { pointUpper } = $$props;
	let { crestBearingDeg } = $$props;
	let { lang = 'es' } = $$props;
	let { instanceId } = $$props;
	const dispatch = createEventDispatcher();
	let svgEl;
	let series = [];
	let loading = true;
	let loadError = null;

	// ---- Dominio del abaco (identico a la imagen) ----
	const X_DOMAIN = [0, 30]; // dP hPa (SCEL - SAME)

	const Y_DOMAIN = [0, 90]; // viento 500 mb (kt)

	// ---- Textos del grafico segun idioma ----
	const L = {
		es: {
			strong: 'ONDA MOD/FUERTE',
			light: 'ONDA LIGERA',
			none: 'NO HAY ONDA',
			xAxis: 'Diferencia de QNH modelado (hPa): Santiago SCEL − Mendoza SAME',
			yAxis: 'VIENTO EN 500 MB (Kt.)',
			xAxisCompact: 'ΔQNH modelado SCEL − SAME (hPa)',
			yAxisCompact: 'Viento 500 hPa (kt)',
			tipDp: 'dP',
			tipWind: 'Viento E-O 500hPa',
			tipDiag: 'Diagnostico',
			dNone: 'No hay onda',
			dLight: 'Onda ligera',
			dStrong: 'Onda mod/fuerte'
		},
		en: {
			strong: 'MOD/STRONG WAVE',
			light: 'LIGHT WAVE',
			none: 'NO WAVE',
			xAxis: 'Model-derived QNH difference (hPa): Santiago SCEL − Mendoza SAME',
			yAxis: 'WIND AT 500 MB (kt)',
			xAxisCompact: 'Model ΔQNH SCEL − SAME (hPa)',
			yAxisCompact: 'Wind 500 hPa (kt)',
			tipDp: 'dP',
			tipWind: 'E-W wind 500hPa',
			tipDiag: 'Diagnosis',
			dNone: 'No wave',
			dLight: 'Light wave',
			dStrong: 'Mod/strong wave'
		}
	};

	const diagText = (l, d) => {
		const c = classify(d.crossWindKt, d.dPressure);

		return c === 'strong'
		? l.dStrong
		: c === 'light' ? l.dLight : l.dNone;
	};

	const HOUR = 3600 * 1000;
	let subscriptionId;
	let resizeObserver;
	let refreshSequence = 0;

	const refresh = () => {
		if (!pointWest) return;
		const sequence = ++refreshSequence;
		$$invalidate(2, loading = true);
		$$invalidate(3, loadError = null);

		loadZondaData(pointWest, pointEast, pointUpper, crestBearingDeg).then(data => {
			if (sequence !== refreshSequence) return;
			series = data;
			draw();
		}).catch(err => {
			if (sequence !== refreshSequence) return;
			$$invalidate(3, loadError = err);
			console.error('[zonda] error cargando datos:', err);
		}).finally(() => {
			if (sequence === refreshSequence) $$invalidate(2, loading = false);
		});
	};

	const releaseResources = () => {
		refreshSequence++;

		if (subscriptionId != null) {
			store.off(subscriptionId);
			subscriptionId = undefined;
		}

		resizeObserver?.disconnect();
		resizeObserver = undefined;
	};

	const handleActiveInstance = event => {
		if (event.detail !== instanceId) releaseResources();
	};

	onMount(() => {
		window.addEventListener(PLUGIN_ACTIVE_EVENT, handleActiveInstance);
		refresh();
		subscriptionId = store.on('timestamp', () => draw()); // redibuja al mover el timeline
		resizeObserver = new ResizeObserver(() => draw());
		resizeObserver.observe(svgEl);
	});

	onDestroy(() => {
		window.removeEventListener(PLUGIN_ACTIVE_EVENT, handleActiveInstance);
		releaseResources();
	});

	/** Interpola linealmente el valor de la serie para un timestamp cualquiera. */
	const sampleAt = ts => {
		if (!series.length) return null;
		if (ts < series[0].ts || ts > series[series.length - 1].ts) return null;

		for (let i = 0; i < series.length - 1; i++) {
			const a = series[i], b = series[i + 1];

			if (ts >= a.ts && ts <= b.ts) {
				const f = (ts - a.ts) / (b.ts - a.ts);
				const lerp = (x, y) => x + f * (y - x);

				return {
					ts,
					pWestHpa: lerp(a.pWestHpa, b.pWestHpa),
					pEastHpa: lerp(a.pEastHpa, b.pEastHpa),
					dPressure: lerp(a.dPressure, b.dPressure),
					crossWindKt: lerp(a.crossWindKt, b.crossWindKt)
				};
			}
		}

		return null;
	};

	const draw = () => {
		if (!svgEl) return;
		const l = L[lang];
		select(svgEl).selectAll('*').remove();
		const compact = svgEl.clientWidth <= 460;

		const margin = compact
		? { top: 12, right: 8, bottom: 44, left: 46 }
		: { top: 15, right: 15, bottom: 48, left: 55 };

		const width = Math.max(1, svgEl.clientWidth - margin.left - margin.right);
		const height = svgEl.clientHeight - margin.top - margin.bottom;
		const g = select(svgEl).append('g').attr('transform', `translate(${margin.left},${margin.top})`);
		const x = linear().domain(X_DOMAIN).range([0, width]);
		const y = linear().domain(Y_DOMAIN).range([height, 0]);

		// ===== 1. REGIONES DE COLOR =====
		g.append('rect').attr('x', 0).attr('y', 0).attr('width', width).attr('height', y(NO_WAVE)).attr('fill', '#FFD400');

		const stepDp = 0.2;
		const redPts = [];

		for (let dp = X_DOMAIN[0]; dp <= X_DOMAIN[1] + 0.001; dp += stepDp) {
			const w = curveWind(dp);
			if (w < Y_DOMAIN[1]) redPts.push([dp, Math.max(NO_WAVE, w)]);
		}

		const redArea = area().x(d => x(d[0])).y0(d => y(d[1])).y1(() => y(Y_DOMAIN[1]));
		g.append('path').datum(redPts).attr('fill', '#E8302A').attr('d', redArea);
		g.append('rect').attr('x', 0).attr('y', y(NO_WAVE)).attr('width', width).attr('height', height - y(NO_WAVE)).attr('fill', '#5BB8E8');

		// ===== 2. REJILLA =====
		const xTicks = range(0, 31, 5);

		const yTicks = range(0, 91, 10);
		xTicks.forEach(t => g.append('line').attr('x1', x(t)).attr('x2', x(t)).attr('y1', 0).attr('y2', height).attr('stroke', '#666').attr('stroke-width', 0.7));
		yTicks.forEach(t => g.append('line').attr('x1', 0).attr('x2', width).attr('y1', y(t)).attr('y2', y(t)).attr('stroke', '#666').attr('stroke-width', 0.7));

		// ===== 3. CURVA DIVISORIA NEGRA =====
		// dP exacto donde la curva alcanza el tope del eje Y (para que la toque sin gap).
		const dpTop = CURVE_X0 + CURVE_K / (Y_DOMAIN[1] - CURVE_C1);

		const curveDomain = [];
		for (let dp = dpTop; dp < X_DOMAIN[1]; dp += 0.1) curveDomain.push(dp);
		curveDomain.push(X_DOMAIN[1]); // ancla el extremo derecho
		g.append('path').datum(curveDomain).attr('fill', 'none').attr('stroke', 'black').attr('stroke-width', 4).attr('stroke-linejoin', 'round').attr('d', line().x(dp => x(dp)).y(dp => y(Math.min(curveWind(dp), Y_DOMAIN[1]))));

		// ===== 4. ETIQUETAS DE REGIONES =====
		g.append('text').attr('x', x(20)).attr('y', y(80)).attr('text-anchor', 'middle').attr('fill', 'white').attr('font-weight', 'bold').attr('font-size', compact ? '11px' : '15px').text(l.strong);

		g.append('text').attr('x', x(5.5)).attr('y', y(37)).attr('fill', 'black').attr('font-weight', 'bold').attr('font-size', compact ? '11px' : '14px').text(l.light);
		g.append('text').attr('x', x(15)).attr('y', y(9)).attr('text-anchor', 'middle').attr('fill', 'black').attr('font-weight', 'bold').attr('font-size', compact ? '11px' : '14px').text(l.none);

		// ===== 5. EJES =====
		g.append('g').attr('transform', `translate(0,${height})`).call(axisBottom(x).tickValues(xTicks).tickFormat(d => `${d}`)).selectAll('text').attr('font-weight', 'bold');

		g.append('g').call(axisLeft(y).tickValues(yTicks).tickFormat(d => `${d}`)).selectAll('text').attr('font-weight', 'bold');
		g.append('text').attr('x', width / 2).attr('y', height + (compact ? 38 : 42)).attr('text-anchor', 'middle').attr('fill', 'currentColor').attr('font-size', compact ? '10px' : '11px').text(compact ? l.xAxisCompact : l.xAxis);
		g.append('text').attr('transform', 'rotate(-90)').attr('x', -height / 2).attr('y', compact ? -35 : -42).attr('text-anchor', 'middle').attr('fill', 'currentColor').attr('font-size', compact ? '10px' : '11px').text(compact ? l.yAxisCompact : l.yAxis);

		// ===== 6. LOS PUNTOS TEMPORALES =====
		const now = store.get('timestamp');

		const offsets = [-6, 0, 6, 12, 18, 24];
		const labels = ['-6h', lang === 'es' ? 'AHORA' : 'NOW', '+6h', '+12h', '+18h', '+24h'];

		const pts = offsets.map((h, i) => {
			const s = sampleAt(now + h * HOUR);

			return s
			? {
					...s,
					label: labels[i],
					isNow: h === 0,
					idx: i
				}
			: null;
		}).filter(p => p !== null);

		// Publica los puntos para la tabla externa.
		dispatch('points', pts.map(({ idx: _idx, ...rest }) => rest));

		const cx = v => x(Math.max(X_DOMAIN[0], Math.min(X_DOMAIN[1], v)));
		const cy = v => y(Math.max(Y_DOMAIN[0], Math.min(Y_DOMAIN[1], v)));

		// Posicion en pixeles de cada punto
		const px = pts.map(d => cx(d.dPressure));

		const py = pts.map(d => cy(d.crossWindKt));

		// Linea que une los instantes
		g.append('path').datum(pts).attr('fill', 'none').attr('stroke', 'white').attr('stroke-width', 2.5).attr('stroke-opacity', 0.9).attr('d', line().x((_d, i) => px[i]).y((_d, i) => py[i]));

		// --- Colocacion de etiquetas: junto a cada punto, hacia AFUERA de la
		//     trayectoria (normal a la linea local), no siempre arriba. ---
		const mx = px.reduce((a, b) => a + b, 0) / (px.length || 1);

		const my = py.reduce((a, b) => a + b, 0) / (py.length || 1);
		const DIST = 15; // separacion etiqueta-marcador (px)
		const DIST_NOW = 19; // AHORA un poco mas separado

		const placed = pts.map((d, i) => {
			const prev = i > 0 ? i - 1 : i;
			const next = i < px.length - 1 ? i + 1 : i;

			// normal a la tangente de la trayectoria en el punto
			let nx = -(py[next] - py[prev]);

			let ny = px[next] - px[prev];
			const len = Math.hypot(nx, ny);

			if (len < 0.001) {
				nx = 0;
				ny = 1;
			} else {
				nx /= len; // punto aislado -> hacia abajo
				ny /= len;
			}

			// orientar hacia afuera del centroide del grupo
			if ((px[i] - mx) * nx + (py[i] - my) * ny < 0) {
				nx = -nx;
				ny = -ny;
			}

			const dist = d.isNow ? DIST_NOW : DIST;
			const lx = Math.max(6, Math.min(width - 6, px[i] + nx * dist));
			const ly = Math.max(10, Math.min(height - 4, py[i] + ny * dist));
			const anchor = nx > 0.35 ? 'start' : nx < -0.35 ? 'end' : 'middle';
			const baseline = ny > 0.35 ? 'hanging' : ny < -0.35 ? 'auto' : 'middle';
			return { lx, ly, anchor, baseline };
		});

		const gp = g.selectAll('.pt').data(pts).join('g');

		// Escala de grises por orden temporal: mas oscuro a medida que avanza la hora.
		// El color del punto y el de su etiqueta coinciden, para leerlos de un vistazo.
		const n = pts.length;

		const shadeOf = i => {
			const tt = n > 1 ? i / (n - 1) : 0; // 0 el mas antiguo .. 1 el mas futuro
			const v = Math.round(170 - tt * (170 - 17)); // #aaaaaa -> #111111
			const h = v.toString(16).padStart(2, '0');
			return `#${h}${h}${h}`;
		};

		// AHORA se mantiene distinto (blanco con aro negro); su etiqueta va blanca.
		const fillOf = (d, i) => d.isNow ? '#ffffff' : shadeOf(i);

		// --- Marcadores ---
		gp.append('circle').attr('cx', (_d, i) => px[i]).attr('cy', (_d, i) => py[i]).attr('r', d => d.isNow ? 9 : 4.5).attr('fill', (d, i) => fillOf(d, i)).attr('stroke', d => d.isNow ? '#000' : 'white').attr('stroke-width', d => d.isNow ? 2.5 : 1.5);

		// --- Etiquetas (mismo tono que su punto) ---
		gp.append('text').attr('x', (_d, i) => placed[i].lx).attr('y', (_d, i) => placed[i].ly).attr('text-anchor', (_d, i) => placed[i].anchor).attr('dominant-baseline', (_d, i) => placed[i].baseline).attr('fill', (d, i) => fillOf(d, i)).attr('font-size', d => d.isNow ? '13px' : '11px').attr('font-weight', d => d.isNow ? 'bold' : 'normal').// Halo blanco para los grises (legibles sobre amarillo/rojo/azul); halo negro
		// para AHORA, que va en blanco.
		attr('paint-order', 'stroke').attr('stroke', d => d.isNow ? '#000' : '#fff').attr('stroke-width', d => d.isNow ? 3 : 3.5).attr('stroke-opacity', 0.9).text(d => d.label);

		gp.append('title').text(d => `${d.label}\n${l.tipDp}: ${d.dPressure.toFixed(1)} hPa\n` + `${l.tipWind}: ${d.crossWindKt.toFixed(0)} kt\n` + `${l.tipDiag}: ${diagText(l, d)}`);
	};

	function svg_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			svgEl = $$value;
			$$invalidate(1, svgEl);
		});
	}

	$$self.$$set = $$props => {
		if ('pointWest' in $$props) $$invalidate(5, pointWest = $$props.pointWest);
		if ('pointEast' in $$props) $$invalidate(6, pointEast = $$props.pointEast);
		if ('pointUpper' in $$props) $$invalidate(7, pointUpper = $$props.pointUpper);
		if ('crestBearingDeg' in $$props) $$invalidate(8, crestBearingDeg = $$props.crestBearingDeg);
		if ('lang' in $$props) $$invalidate(0, lang = $$props.lang);
		if ('instanceId' in $$props) $$invalidate(9, instanceId = $$props.instanceId);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*svgEl, lang*/ 3) {
			// Redibuja (con nuevas etiquetas) al cambiar el idioma, sin recargar datos.
			if (svgEl && lang) draw();
		}
	};

	return [
		lang,
		svgEl,
		loading,
		loadError,
		refresh,
		pointWest,
		pointEast,
		pointUpper,
		crestBearingDeg,
		instanceId,
		svg_binding
	];
}

class AbacoChart extends SvelteComponent {
	constructor(options) {
		super();

		init$1(
			this,
			options,
			instance$2,
			create_fragment$2,
			safe_not_equal,
			{
				pointWest: 5,
				pointEast: 6,
				pointUpper: 7,
				crestBearingDeg: 8,
				lang: 0,
				instanceId: 9
			},
			add_css$2
		);
	}
}

const richardsonNumber = (n2, shear)=>n2 / Math.max(shear * shear, 1e-10);
const scorerParameter = (n2, windNormalMs, windCurvature)=>Math.abs(windNormalMs) < 0.5 ? null : n2 / (windNormalMs * windNormalMs) - windCurvature / windNormalMs;
const trappingExcess = (lowerL2, upperL2, lowerLayerDepthM)=>lowerL2 - upperL2 - Math.PI * Math.PI / (4 * lowerLayerDepthM * lowerLayerDepthM);

/**
 * Perfil vertical (corte transversal) SCL -> MDZ.
 *
 * Diagnostico por capa (entre niveles estandar 1000-300 hPa):
 *
 *  1) Estabilidad estatica:  N^2 = (g/theta) * (d theta / dz)
 *     N^2 < 0  -> inestabilidad estatica (convectiva) -> turbulencia fuerte.
 *
 *  2) Inestabilidad dinamica (Kelvin-Helmholtz): numero de Richardson del gradiente
 *     Ri = N^2 / |dV/dz|^2.
 *     Ri < 0.25 -> dinamicamente inestable (AMS Glossary "gradient/critical Richardson
 *     number"; Miles 1961 / Howard 1961: condicion necesaria de inestabilidad) -> fuerte.
 *     0.25 <= Ri < 1 -> ligera (histeresis documentada: la turbulencia puede persistir
 *     hasta Ri ~ 1; AMS Glossary "critical Richardson number").
 *     NOTA: el criterio 0.25 es para gradientes locales; promediado en capas de
 *     0.7-2 km el Ri queda sesgado al alza -> diagnostico conservador.
 *
 *  3) Numero de Scorer:  l^2(z) = N^2/U^2 - (1/U)(d2U/dz2)   [Scorer 1949, ec. 13;
 *     AMS Glossary "Scorer parameter"], con U = componente zonal (perpendicular a una
 *     cordillera N-S). Condicion de onda atrapada de dos capas [Scorer 1949, ec. 17]:
 *         l1^2 - l2^2 > pi^2 / (4 h^2)
 *     con h = profundidad de la capa inferior sobre el terreno local. Aqui l1^2 y l2^2
 *     se aproximan como promedios ponderados por espesor bajo y sobre cada interfase
 *     candidata. Donde se cumple (con forzamiento de cresta >= CREST_WIND_MIN) se marca
 *     la interfase de atrapamiento y la capa inmediatamente inferior se clasifica al
 *     menos como ligera (zona de onda atrapada / rotores).
 *
 *  4) Nivel critico: |U| < CRITICAL_U por encima del nivel de cresta con forzamiento
 *     abajo -> absorcion / rompimiento de onda -> fuerte.
 *
 * Limitaciones: producto heuristico derivado del ECMWF global; no resuelve el
 * rompimiento de onda ni rotores explicitamente. El umbral de forzamiento (~25 kt) es
 * una regla operativa, no un resultado teorico. Se asume temperatura del meteograma en
 * K (conversion defensiva si llega en C) y viento en m/s.
 */ const PROFILE_LEVELS = [
    '1000h',
    '925h',
    '850h',
    '700h',
    '600h',
    '500h',
    '400h',
    '300h',
    '200h',
    '150h'
];
const LEVEL_HPA = {
    '1000h': 1000,
    '925h': 925,
    '850h': 850,
    '700h': 700,
    '600h': 600,
    '500h': 500,
    '400h': 400,
    '300h': 300,
    '200h': 200,
    '150h': 150
};
const G = 9.80665;
const KAPPA = 0.2854; // R/cp (aire seco)
// ---- Umbrales (ver documentacion en el popup del plugin) ----
const RI_STRONG = 0.25; // Ri critico (AMS; Miles/Howard 1961)
const RI_LIGHT = 1.0; // histeresis turbulenta hasta Ri ~ 1 (AMS)
const CREST_WIND_MIN = 13; // m/s (~25 kt) forzamiento de cresta - regla operativa
const CRITICAL_U = 2; // m/s - nivel critico (U -> 0)
const FETCH_CONCURRENCY = 4;
const toK = (t)=>t < 150 ? t + 273.15 : t; // defensivo si viniera en C
const theta = (tK, pHpa)=>tK * Math.pow(1000 / pHpa, KAPPA);
const nearestIdx = (arr, t)=>{
    let best = 0;
    let bd = Infinity;
    for(let i = 0; i < arr.length; i++){
        const d = Math.abs(arr[i] - t);
        if (d < bd) {
            bd = d;
            best = i;
        }
    }
    return best;
};
/** Descarga meteograma (perfil) + point forecast (precip) en N waypoints SCL->MDZ. */ const loadCrossSection = async (scl, mdz, nWaypoints, pluginName)=>{
    const wps = [];
    for(let i = 0; i < nWaypoints; i++){
        const f = i / (nWaypoints - 1);
        wps.push({
            wp: {
                lat: scl.lat + f * (mdz.lat - scl.lat),
                lon: scl.lon + f * (mdz.lon - scl.lon)
            },
            frac: f
        });
    }
    const results = new Array(wps.length).fill(null);
    let cursor = 0;
    const worker = async ()=>{
        while(cursor < wps.length){
            const index = cursor++;
            const { wp, frac } = wps[index];
            try {
                const meteo = await getEcmwfMeteogram(wp);
                const point = await getEcmwfPointForecast(wp, pluginName).catch((error)=>{
                    console.warn('[zonda] precipitacion puntual no disponible:', error);
                    return null;
                });
                const m = meteo.data.data;
                const rh = {};
                const gh = {};
                const u = {};
                const v = {};
                const temp = {};
                for (const lvl of PROFILE_LEVELS){
                    rh[lvl] = m[`rh-${lvl}`] ?? [];
                    gh[lvl] = m[`gh-${lvl}`] ?? [];
                    u[lvl] = m[`wind_u-${lvl}`] ?? [];
                    v[lvl] = m[`wind_v-${lvl}`] ?? [];
                    temp[lvl] = m[`temp-${lvl}`] ?? [];
                }
                const pd = point?.data.data;
                const meteoHeader = meteo.data.header;
                const pointHeader = point?.data.header;
                results[index] = {
                    lat: wp.lat,
                    lon: wp.lon,
                    frac,
                    hours: m.hours,
                    terrainM: m['gh-surface'] ?? [],
                    modelElevM: meteoHeader.modelElevation ?? pointHeader?.modelElevation ?? meteoHeader.elevation ?? pointHeader?.elevation ?? null,
                    rh,
                    gh,
                    u,
                    v,
                    temp,
                    ts: pd?.ts ?? m.hours,
                    mm: pd?.mm ?? []
                };
            } catch (error) {
                console.warn('[zonda] columna del perfil no disponible:', wp, error);
            }
        }
    };
    await Promise.all(Array.from({
        length: Math.min(FETCH_CONCURRENCY, wps.length)
    }, ()=>worker()));
    return results.filter((result)=>result != null);
};
/** Extrae y diagnostica la columna de cada waypoint para el timestamp seleccionado. */ const sliceCrossSection = (raw, ts)=>raw.map((w)=>{
        const hi = nearestIdx(w.hours, ts);
        const pi = nearestIdx(w.ts, ts);
        const ghs = w.terrainM[hi];
        const terrainM = ghs != null && ghs > 1 ? ghs : w.modelElevM ?? 0;
        // ---- niveles validos, ordenados de abajo hacia arriba ----
        const levels = [];
        for (const lvl of PROFILE_LEVELS){
            const z = w.gh[lvl]?.[hi];
            const u = w.u[lvl]?.[hi];
            const v = w.v[lvl]?.[hi];
            const t = w.temp[lvl]?.[hi];
            if (z == null || u == null || v == null || t == null) continue;
            const tk = toK(t);
            levels.push({
                lvl,
                z,
                u,
                v,
                tK: tk,
                th: theta(tk, LEVEL_HPA[lvl]),
                rh: w.rh[lvl]?.[hi] ?? 0
            });
        }
        // ---- curvatura d2U/dz2 en niveles interiores (dif. centradas, paso desigual) ----
        const upp = levels.map((_, k)=>{
            if (k === 0 || k === levels.length - 1) return null;
            const zm = levels[k - 1].z, z0 = levels[k].z, zp = levels[k + 1].z;
            const d1 = z0 - zm, d2 = zp - z0, D = zp - zm;
            if (d1 <= 0 || d2 <= 0) return null;
            return 2 * (levels[k - 1].u / (d1 * D) - levels[k].u / (d1 * d2) + levels[k + 1].u / (d2 * D));
        });
        // ---- capas ----
        const cells = [];
        for(let j = 0; j < levels.length - 1; j++){
            const a = levels[j], b = levels[j + 1];
            const dz = b.z - a.z;
            if (dz <= 0) continue;
            if (b.z <= terrainM + 1) continue; // capa completamente bajo tierra (extrapolada)
            const thMean = (a.th + b.th) / 2;
            const n2 = G / thMean * ((b.th - a.th) / dz);
            const su = (b.u - a.u) / dz;
            const sv = (b.v - a.v) / dz;
            const shear = Math.hypot(su, sv);
            const ri = richardsonNumber(n2, shear);
            const uMid = (a.u + b.u) / 2;
            const c1 = upp[j], c2 = upp[j + 1];
            const curv = c1 != null && c2 != null ? (c1 + c2) / 2 : c1 ?? c2 ?? 0;
            const l2 = scorerParameter(n2, uMid, curv);
            let turb = 'none';
            if (n2 < 0) turb = 'strong'; // inestabilidad estatica
            else if (ri < RI_STRONG) turb = 'strong'; // KH
            else if (ri < RI_LIGHT) turb = 'light';
            cells.push({
                lvlBottom: a.lvl,
                tMeanK: (a.tK + b.tK) / 2,
                altBottomM: Math.max(a.z, terrainM),
                altTopM: b.z,
                rh: (a.rh + b.rh) / 2,
                shear,
                n2,
                ri,
                uMid,
                l2,
                turb
            });
        }
        // ---- forzamiento de cresta: componente zonal max entre 700 y 600 hPa ----
        const u700 = levels.find((l)=>l.lvl === '700h')?.u ?? -Infinity;
        const u600 = levels.find((l)=>l.lvl === '600h')?.u ?? -Infinity;
        const crestU = Math.max(u700, u600);
        const z600 = levels.find((l)=>l.lvl === '600h')?.z ?? terrainM + 3500;
        // ---- nivel critico: |U|~0 sobre la cresta con onda forzada abajo ----
        if (crestU >= CREST_WIND_MIN) {
            for (const c of cells){
                if (c.altBottomM >= z600 && Math.abs(c.uMid) < CRITICAL_U) {
                    c.turb = 'strong';
                }
            }
        }
        // ---- tropopausa termica (aprox. OMM 1957 sobre capas gruesas) ----
        // Gradiente Gamma_j = -(dT/dz) por capa; primer punto sobre ~4.5 km donde
        // Gamma cae a <= 2 K/km y la capa siguiente (si esta a < 2.5 km) lo mantiene.
        let tropopauseM = null;
        {
            const lapses = levels.slice(0, -1).map((a, j)=>{
                const b = levels[j + 1];
                return {
                    zm: (a.z + b.z) / 2,
                    lapse: (a.tK - b.tK) / Math.max(b.z - a.z, 1) * 1000
                };
            });
            for(let j = 1; j < lapses.length; j++){
                const cur = lapses[j];
                if (cur.zm < 4500 || cur.lapse > 2) continue;
                const nxt = lapses[j + 1];
                if (nxt && nxt.zm - cur.zm < 2500 && nxt.lapse > 2) continue; // no se sostiene
                const prev = lapses[j - 1];
                tropopauseM = prev.lapse > 2 ? prev.zm + (prev.lapse - 2) / (prev.lapse - cur.lapse) * (cur.zm - prev.zm) : cur.zm;
                break;
            }
            if (tropopauseM == null) {
                // Fallback: si el criterio estricto OMM no resuelve (capas gruesas,
                // inversiones), se toma el minimo del gradiente sobre 7 km si es < 4 K/km.
                let best = null;
                for (const lp of lapses){
                    if (lp.zm < 7000) continue;
                    if (!best || lp.lapse < best.lapse) best = lp;
                }
                if (best && best.lapse < 4) tropopauseM = best.zm;
            }
        }
        // ---- Scorer ec. (17): interfase de atrapamiento ----
        let trappedAltM = null;
        if (crestU >= CREST_WIND_MIN && cells.length >= 2) {
            let best = 0;
            let bestJ = -1;
            for(let j = 0; j < cells.length - 1; j++){
                const h = cells[j].altTopM - terrainM; // profundidad capa inferior
                if (h <= 200) continue;
                const tropo = (c)=>c.altBottomM < (tropopauseM ?? 11000);
                if (!tropo(cells[j])) break; // solo interfases dentro de la troposfera
                const lower = weightedL2(cells.slice(0, j + 1).filter(tropo));
                const upper = weightedL2(cells.slice(j + 1).filter(tropo));
                if (lower == null || upper == null) continue;
                const excess = trappingExcess(lower, upper, h);
                if (excess > 0 && excess > best) {
                    best = excess;
                    bestJ = j;
                }
            }
            if (bestJ >= 0) {
                trappedAltM = cells[bestJ].altTopM;
                // zona de onda atrapada / rotores bajo la interfase ganadora
                if (cells[bestJ].turb === 'none') cells[bestJ].turb = 'light';
            }
        }
        // ---- isoterma 0 C: primer cruce T=273.15 K de abajo hacia arriba ----
        let freezingM = null;
        if (levels.length) {
            if (levels[0].tK <= 273.15) {
                freezingM = terrainM; // congelacion en superficie
            } else {
                for(let j = 0; j < levels.length - 1; j++){
                    const a = levels[j], b = levels[j + 1];
                    if (a.tK > 273.15 && b.tK <= 273.15) {
                        const f = (a.tK - 273.15) / (a.tK - b.tK);
                        freezingM = a.z + f * (b.z - a.z);
                        break;
                    }
                }
            }
        }
        return {
            frac: w.frac,
            terrainM,
            precipMm: w.mm[pi] ?? 0,
            crestU,
            trappedAltM,
            freezingM,
            tropopauseM,
            cells
        };
    });
/** Promedio de l2 ponderado por espesor de capa (ignora capas con l2 null). */ const weightedL2 = (cs)=>{
    let sw = 0;
    let s = 0;
    for (const c of cs){
        if (c.l2 == null) continue;
        const w = c.altTopM - c.altBottomM;
        sw += w;
        s += c.l2 * w;
    }
    return sw > 0 ? s / sw : null;
};

/* src/CrossSection.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-18mh4n0", "svg.svelte-18mh4n0.svelte-18mh4n0{width:100%;height:320px}@media(max-width: 480px){svg.svelte-18mh4n0.svelte-18mh4n0{height:clamp(260px, 85vw, 300px)}}.xsec-status.svelte-18mh4n0.svelte-18mh4n0{margin:8px 0;font-size:12px;opacity:0.9}.xsec-status.error.svelte-18mh4n0.svelte-18mh4n0{color:#ffb4a8}.xsec-status.warning.svelte-18mh4n0.svelte-18mh4n0{color:#ffd782}.xsec-status.svelte-18mh4n0 button.svelte-18mh4n0{margin-left:8px}.xsec-legend.svelte-18mh4n0.svelte-18mh4n0{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:6px;font-size:11px;opacity:0.9}@media(max-width: 480px){.xsec-legend.svelte-18mh4n0.svelte-18mh4n0{gap:5px 9px;font-size:10px}}.xsec-legend.svelte-18mh4n0 span.svelte-18mh4n0{display:inline-flex;align-items:center;gap:5px}.xsec-legend.svelte-18mh4n0 .sw.svelte-18mh4n0{width:13px;height:13px;border-radius:2px;display:inline-block}.xsec-legend.svelte-18mh4n0 .ln.svelte-18mh4n0{width:18px;height:0;display:inline-block}.xsec-legend.svelte-18mh4n0 .terr.svelte-18mh4n0{background:#4a3a2c}.xsec-legend.svelte-18mh4n0 .cloud.svelte-18mh4n0{background:#e8eef5;opacity:0.75}.xsec-legend.svelte-18mh4n0 .precip.svelte-18mh4n0{background:repeating-linear-gradient(105deg, transparent 0 3px, #4ea3ff 3px 5px, transparent 5px 8px)}.xsec-legend.svelte-18mh4n0 .icing.svelte-18mh4n0{background-image:radial-gradient(circle, #56c8e8 0 1.4px, transparent 1.5px);background-position:1px 1px;background-size:6px 6px}.xsec-legend.svelte-18mh4n0 .turbl.svelte-18mh4n0{background:repeating-linear-gradient(45deg, #e8a01f 0 2px, transparent 2px 6px)}.xsec-legend.svelte-18mh4n0 .turbs.svelte-18mh4n0{background:repeating-linear-gradient(45deg, #e8442a 0 3px, transparent 3px 6px)}.xsec-legend.svelte-18mh4n0 .zero.svelte-18mh4n0{border-top:2px dashed #e84040}.xsec-legend.svelte-18mh4n0 .trop.svelte-18mh4n0{border-top:2px dashed #cfd048}.xsec-legend.svelte-18mh4n0 .wave.svelte-18mh4n0{border-top:2px dashed #e84fd0}");
}

// (9:47) 
function create_if_block_2$1(ctx) {
	let p;

	let t_1_value = (/*lang*/ ctx[0] === 'es'
	? `Perfil parcial: ${/*raw*/ ctx[2].length} de ${N} columnas disponibles.`
	: `Partial profile: ${/*raw*/ ctx[2].length} of ${N} columns available.`) + "";

	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "xsec-status warning svelte-18mh4n0");
			attr(p, "role", "status");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append$1(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*lang, raw*/ 5 && t_1_value !== (t_1_value = (/*lang*/ ctx[0] === 'es'
			? `Perfil parcial: ${/*raw*/ ctx[2].length} de ${N} columnas disponibles.`
			: `Partial profile: ${/*raw*/ ctx[2].length} of ${N} columns available.`) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (4:24) 
function create_if_block_1$1(ctx) {
	let p;

	let t0_value = (/*lang*/ ctx[0] === 'es'
	? 'No se pudo cargar el perfil vertical.'
	: 'The vertical profile could not be loaded.') + "";

	let t0;
	let t1;
	let button;
	let t2_value = (/*lang*/ ctx[0] === 'es' ? 'Reintentar' : 'Retry') + "";
	let t2;
	let mounted;
	let dispose;

	return {
		c() {
			p = element("p");
			t0 = text(t0_value);
			t1 = space();
			button = element("button");
			t2 = text(t2_value);
			attr(button, "class", "svelte-18mh4n0");
			attr(p, "class", "xsec-status error svelte-18mh4n0");
			attr(p, "role", "alert");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append$1(p, t0);
			append$1(p, t1);
			append$1(p, button);
			append$1(button, t2);

			if (!mounted) {
				dispose = listen(button, "click", /*refresh*/ ctx[6]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*lang*/ 1 && t0_value !== (t0_value = (/*lang*/ ctx[0] === 'es'
			? 'No se pudo cargar el perfil vertical.'
			: 'The vertical profile could not be loaded.') + "")) set_data(t0, t0_value);

			if (dirty & /*lang*/ 1 && t2_value !== (t2_value = (/*lang*/ ctx[0] === 'es' ? 'Reintentar' : 'Retry') + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}

			mounted = false;
			dispose();
		}
	};
}

// (2:4) {#if loading}
function create_if_block$1(ctx) {
	let p;

	let t_1_value = (/*lang*/ ctx[0] === 'es'
	? 'Cargando perfil vertical…'
	: 'Loading vertical profile…') + "";

	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "xsec-status svelte-18mh4n0");
			attr(p, "role", "status");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append$1(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*lang*/ 1 && t_1_value !== (t_1_value = (/*lang*/ ctx[0] === 'es'
			? 'Cargando perfil vertical…'
			: 'Loading vertical profile…') + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

function create_fragment$1(ctx) {
	let div1;
	let t0;
	let svg;
	let t1;
	let div0;
	let span0;
	let i0;
	let t2_value = /*t*/ ctx[5].terrain + "";
	let t2;
	let t3;
	let span1;
	let i1;
	let t4_value = /*t*/ ctx[5].clouds + "";
	let t4;
	let t5;
	let span2;
	let i2;
	let t6_value = /*t*/ ctx[5].precip + "";
	let t6;
	let t7;
	let span3;
	let i3;
	let t8_value = /*t*/ ctx[5].icing + "";
	let t8;
	let t9;
	let span4;
	let i4;
	let t10_value = /*t*/ ctx[5].turbL + "";
	let t10;
	let t11;
	let span5;
	let i5;
	let t12_value = /*t*/ ctx[5].turbS + "";
	let t12;
	let t13;
	let span6;
	let i6;
	let t14_value = /*t*/ ctx[5].zero + "";
	let t14;
	let t15;
	let span7;
	let i7;
	let t16_value = /*t*/ ctx[5].trop + "";
	let t16;
	let t17;
	let span8;
	let i8;
	let t18_value = /*t*/ ctx[5].wave + "";
	let t18;

	function select_block_type(ctx, dirty) {
		if (/*loading*/ ctx[3]) return create_if_block$1;
		if (/*loadError*/ ctx[4]) return create_if_block_1$1;
		if (/*raw*/ ctx[2].length > 0 && /*raw*/ ctx[2].length < N) return create_if_block_2$1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type && current_block_type(ctx);

	return {
		c() {
			div1 = element("div");
			if (if_block) if_block.c();
			t0 = space();
			svg = svg_element("svg");
			t1 = space();
			div0 = element("div");
			span0 = element("span");
			i0 = element("i");
			t2 = text(t2_value);
			t3 = space();
			span1 = element("span");
			i1 = element("i");
			t4 = text(t4_value);
			t5 = space();
			span2 = element("span");
			i2 = element("i");
			t6 = text(t6_value);
			t7 = space();
			span3 = element("span");
			i3 = element("i");
			t8 = text(t8_value);
			t9 = space();
			span4 = element("span");
			i4 = element("i");
			t10 = text(t10_value);
			t11 = space();
			span5 = element("span");
			i5 = element("i");
			t12 = text(t12_value);
			t13 = space();
			span6 = element("span");
			i6 = element("i");
			t14 = text(t14_value);
			t15 = space();
			span7 = element("span");
			i7 = element("i");
			t16 = text(t16_value);
			t17 = space();
			span8 = element("span");
			i8 = element("i");
			t18 = text(t18_value);
			attr(svg, "class", "svelte-18mh4n0");
			attr(i0, "class", "sw terr svelte-18mh4n0");
			attr(span0, "class", "svelte-18mh4n0");
			attr(i1, "class", "sw cloud svelte-18mh4n0");
			attr(span1, "class", "svelte-18mh4n0");
			attr(i2, "class", "sw precip svelte-18mh4n0");
			attr(span2, "class", "svelte-18mh4n0");
			attr(i3, "class", "sw icing svelte-18mh4n0");
			attr(span3, "class", "svelte-18mh4n0");
			attr(i4, "class", "sw turbl svelte-18mh4n0");
			attr(span4, "class", "svelte-18mh4n0");
			attr(i5, "class", "sw turbs svelte-18mh4n0");
			attr(span5, "class", "svelte-18mh4n0");
			attr(i6, "class", "ln zero svelte-18mh4n0");
			attr(span6, "class", "svelte-18mh4n0");
			attr(i7, "class", "ln trop svelte-18mh4n0");
			attr(span7, "class", "svelte-18mh4n0");
			attr(i8, "class", "ln wave svelte-18mh4n0");
			attr(span8, "class", "svelte-18mh4n0");
			attr(div0, "class", "xsec-legend svelte-18mh4n0");
			attr(div1, "class", "mt-15");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			if (if_block) if_block.m(div1, null);
			append$1(div1, t0);
			append$1(div1, svg);
			/*svg_binding*/ ctx[12](svg);
			append$1(div1, t1);
			append$1(div1, div0);
			append$1(div0, span0);
			append$1(span0, i0);
			append$1(span0, t2);
			append$1(div0, t3);
			append$1(div0, span1);
			append$1(span1, i1);
			append$1(span1, t4);
			append$1(div0, t5);
			append$1(div0, span2);
			append$1(span2, i2);
			append$1(span2, t6);
			append$1(div0, t7);
			append$1(div0, span3);
			append$1(span3, i3);
			append$1(span3, t8);
			append$1(div0, t9);
			append$1(div0, span4);
			append$1(span4, i4);
			append$1(span4, t10);
			append$1(div0, t11);
			append$1(div0, span5);
			append$1(span5, i5);
			append$1(span5, t12);
			append$1(div0, t13);
			append$1(div0, span6);
			append$1(span6, i6);
			append$1(span6, t14);
			append$1(div0, t15);
			append$1(div0, span7);
			append$1(span7, i7);
			append$1(span7, t16);
			append$1(div0, t17);
			append$1(div0, span8);
			append$1(span8, i8);
			append$1(span8, t18);
		},
		p(ctx, [dirty]) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if (if_block) if_block.d(1);
				if_block = current_block_type && current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div1, t0);
				}
			}

			if (dirty & /*t*/ 32 && t2_value !== (t2_value = /*t*/ ctx[5].terrain + "")) set_data(t2, t2_value);
			if (dirty & /*t*/ 32 && t4_value !== (t4_value = /*t*/ ctx[5].clouds + "")) set_data(t4, t4_value);
			if (dirty & /*t*/ 32 && t6_value !== (t6_value = /*t*/ ctx[5].precip + "")) set_data(t6, t6_value);
			if (dirty & /*t*/ 32 && t8_value !== (t8_value = /*t*/ ctx[5].icing + "")) set_data(t8, t8_value);
			if (dirty & /*t*/ 32 && t10_value !== (t10_value = /*t*/ ctx[5].turbL + "")) set_data(t10, t10_value);
			if (dirty & /*t*/ 32 && t12_value !== (t12_value = /*t*/ ctx[5].turbS + "")) set_data(t12, t12_value);
			if (dirty & /*t*/ 32 && t14_value !== (t14_value = /*t*/ ctx[5].zero + "")) set_data(t14, t14_value);
			if (dirty & /*t*/ 32 && t16_value !== (t16_value = /*t*/ ctx[5].trop + "")) set_data(t16, t16_value);
			if (dirty & /*t*/ 32 && t18_value !== (t18_value = /*t*/ ctx[5].wave + "")) set_data(t18, t18_value);
		},
		i: noop$1,
		o: noop$1,
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if (if_block) {
				if_block.d();
			}

			/*svg_binding*/ ctx[12](null);
		}
	};
}

const N = 14; // columnas de datos SCL->MDZ (2 fetches por columna)
const NS = 88; // franjas de render (interpolacion lineal entre columnas)
const M2FT = 3.28084;
const MAX_FT = 45000; // ~FL450; los datos llegan a 150 hPa (~44.600 ft)

function instance$1($$self, $$props, $$invalidate) {
	let t;
	let { scl } = $$props;
	let { mdz } = $$props;
	let { nameOfThisPlugin } = $$props;
	let { lang = 'es' } = $$props;
	let { instanceId } = $$props;
	let { reversed = false } = $$props;

	const L = {
		es: {
			terrain: 'Terreno',
			clouds: 'Nubes (HR)',
			precip: 'Precipitación',
			icing: 'Engelamiento (proxy)',
			turbL: 'Turb. ligera',
			turbS: 'Turb. fuerte',
			zero: 'Isoterma 0 °C',
			trop: 'Tropopausa',
			wave: 'Atrapamiento (Scorer)',
			alt: 'Altitud (hFt)'
		},
		en: {
			terrain: 'Terrain',
			clouds: 'Clouds (RH)',
			precip: 'Precipitation',
			icing: 'Icing (proxy)',
			turbL: 'Light turb.',
			turbS: 'Strong turb.',
			zero: '0 °C isotherm',
			trop: 'Tropopause',
			wave: 'Wave trapping (Scorer)',
			alt: 'Altitude (hFt)'
		}
	};

	let svgEl;
	let raw = [];
	let subscriptionId;
	let resizeObserver;
	let loading = true;
	let loadError = null;
	let refreshSequence = 0;

	const refresh = () => {
		if (!scl) return;
		const sequence = ++refreshSequence;
		$$invalidate(3, loading = true);
		$$invalidate(4, loadError = null);

		loadCrossSection(scl, mdz, N, nameOfThisPlugin).then(r => {
			if (sequence !== refreshSequence) return;
			$$invalidate(2, raw = r);
			draw();
		}).catch(err => {
			if (sequence !== refreshSequence) return;
			$$invalidate(4, loadError = err);
			console.error('[zonda] perfil vertical:', err);
		}).finally(() => {
			if (sequence === refreshSequence) $$invalidate(3, loading = false);
		});
	};

	const releaseResources = () => {
		refreshSequence++;

		if (subscriptionId != null) {
			store.off(subscriptionId);
			subscriptionId = undefined;
		}

		resizeObserver?.disconnect();
		resizeObserver = undefined;
	};

	const handleActiveInstance = event => {
		if (event.detail !== instanceId) releaseResources();
	};

	onMount(() => {
		window.addEventListener(PLUGIN_ACTIVE_EVENT, handleActiveInstance);
		refresh();
		subscriptionId = store.on('timestamp', () => draw());
		resizeObserver = new ResizeObserver(() => draw());
		resizeObserver.observe(svgEl);
	});

	onDestroy(() => {
		window.removeEventListener(PLUGIN_ACTIVE_EVENT, handleActiveInstance);
		releaseResources();
	});

	const SEV = { none: 0, light: 1, strong: 2 };
	const lerp = (a, b, f) => a + (b - a) * f;

	/** Interpola valores opcionales: si falta un lado, usa el otro. */
	const lerpN = (a, b, f) => a == null ? b : b == null ? a : lerp(a, b, f);

	const draw = () => {
		if (!svgEl) return;
		const l = L[lang];
		select(svgEl).selectAll('*').remove();
		const compact = svgEl.clientWidth <= 460;

		const margin = compact
		? { top: 12, right: 6, bottom: 42, left: 40 }
		: { top: 14, right: 12, bottom: 44, left: 46 };

		const width = Math.max(1, svgEl.clientWidth - margin.left - margin.right);
		const height = svgEl.clientHeight - margin.top - margin.bottom;
		const svg = select(svgEl);
		const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

		// ---- defs: tramas, punteado, recorte y desenfoque de nubes ----
		const defs = svg.append('defs');

		const ids = {
			plotClip: `zonda-plot-clip-${instanceId}`,
			cloudBlur: `zonda-cloudblur-${instanceId}`,
			turbLight: `zonda-turbl-${instanceId}`,
			turbStrong: `zonda-turbs-${instanceId}`,
			icing: `zonda-icing-${instanceId}`
		};

		defs.append('clipPath').attr('id', ids.plotClip).attr('clipPathUnits', 'userSpaceOnUse').append('rect').attr('width', width).attr('height', height);

		const mkHatch = (id, color, w, angle = 45) => {
			defs.append('pattern').attr('id', id).attr('width', 7).attr('height', 7).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', `rotate(${angle})`).append('line').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 7).attr('stroke', color).attr('stroke-width', w);
		};

		const mkDots = (id, color) => {
			defs.append('pattern').attr('id', id).attr('width', 6).attr('height', 6).attr('patternUnits', 'userSpaceOnUse').append('circle').attr('cx', 2).attr('cy', 2).attr('r', 1.35).attr('fill', color);
		};

		mkHatch(ids.turbLight, '#e8a01f', 2);
		mkHatch(ids.turbStrong, '#e8442a', 3);
		mkDots(ids.icing, '#56c8e8');
		defs.append('filter').attr('id', ids.cloudBlur).attr('x', '-20%').attr('y', '-20%').attr('width', '140%').attr('height', '140%').append('feGaussianBlur').attr('stdDeviation', 4);
		const x = linear().domain([0, 1]).range([0, width]);
		const y = linear().domain([0, MAX_FT]).range([height, 0]);
		const yM = m => y(Math.max(0, Math.min(m * M2FT, MAX_FT)));

		// Fondo cielo
		g.append('rect').attr('width', width).attr('height', height).attr('fill', '#0d1622');

		// Rejilla + eje en cientos de pies (hFt), cada 5000 ft
		range(0, MAX_FT + 1, 5000).forEach(a => {
			g.append('line').attr('x1', 0).attr('x2', width).attr('y1', y(a)).attr('y2', y(a)).attr('stroke', '#2a3a4d').attr('stroke-width', 0.6);
			g.append('text').attr('x', -6).attr('y', y(a)).attr('text-anchor', 'end').attr('dominant-baseline', 'middle').attr('fill', 'currentColor').attr('font-size', '9px').text(`${a / 100}`);
		});

		g.append('text').attr('transform', 'rotate(-90)').attr('x', -height / 2).attr('y', compact ? -28 : -32).attr('text-anchor', 'middle').attr('fill', 'currentColor').attr('font-size', compact ? '9px' : '10px').text(l.alt);
		if (!raw.length) return;
		const now = store.get('timestamp');
		const baseCols = sliceCrossSection(raw, now);

		const cols = reversed
		? baseCols.slice().reverse().map(col => ({ ...col, frac: 1 - col.frac }))
		: baseCols;

		if (cols.length < 2) return;

		// ---- muestreador interpolado entre columnas ----
		const bracket = fx => {
			let i = 0;

			if (fx >= cols[cols.length - 1].frac) i = cols.length - 2; else {
				for (let j = 0; j < cols.length - 1; j++) {
					if (fx >= cols[j].frac && fx <= cols[j + 1].frac) {
						i = j;
						break;
					}
				}
			}

			const A = cols[i];
			const B = cols[i + 1];
			const span = B.frac - A.frac;

			const f = span > 0
			? Math.max(0, Math.min(1, (fx - A.frac) / span))
			: 0;

			return { A, B, f, i };
		};

		const layerBottoms = PROFILE_LEVELS.slice(0, -1);
		const cellOf = (col, lv) => col.cells.find(c => c.lvlBottom === lv);

		// ---- franjas: nubes + turbulencia (campo continuo) ----
		const gFields = g.append('g').attr('clip-path', `url(#${ids.plotClip})`);

		const gClouds = gFields.append('g').attr('filter', `url(#${ids.cloudBlur})`);
		const stripW = width / NS;

		for (let k = 0; k < NS; k++) {
			const fx = (k + 0.5) / NS;
			const { A, B, f } = bracket(fx);
			const xL = k * stripW;

			for (const lv of layerBottoms) {
				const cA = cellOf(A, lv);
				const cB = cellOf(B, lv);
				if (!cA && !cB) continue;
				const top = lerpN(cA?.altTopM ?? null, cB?.altTopM ?? null, f);
				const bot = lerpN(cA?.altBottomM ?? null, cB?.altBottomM ?? null, f);
				const rh = lerpN(cA?.rh ?? null, cB?.rh ?? null, f);
				const sev = lerpN(cA ? SEV[cA.turb] : null, cB ? SEV[cB.turb] : null, f);
				const yTop = yM(top);
				const h = Math.max(0, yM(bot) - yTop);
				if (h <= 0) continue;
				const cloud = Math.max(0, Math.min(1, (rh - 70) / 30));

				if (cloud > 0.03) {
					gClouds.append('rect').attr('x', xL).attr('y', yTop).attr('width', stripW + 0.7).attr('height', h).attr('fill', '#e8eef5').attr('fill-opacity', 0.12 + cloud * 0.55);
				}

				const tm = lerpN(cA?.tMeanK ?? null, cB?.tMeanK ?? null, f);

				if (cloud > 0.15 && tm <= 273.15 && tm >= 253.15) {
					gFields.append('rect').attr('x', xL).attr('y', yTop).attr('width', stripW + 0.7).attr('height', h).attr('fill', `url(#${ids.icing})`).attr('fill-opacity', 0.85);
				}

				if (sev >= 0.75) {
					gFields.append('rect').attr('x', xL).attr('y', yTop).attr('width', stripW + 0.7).attr('height', h).attr('fill', sev >= 1.5
					? `url(#${ids.turbStrong})`
					: `url(#${ids.turbLight})`).attr('fill-opacity', 0.9);
				}
			}
		}

		// ---- precipitacion (por columna de datos, desde la base nubosa) ----
		const colSpacing = width / (N - 1);

		const gPrecip = g.append('g').attr('clip-path', `url(#${ids.plotClip})`);

		cols.forEach(col => {
			if (col.precipMm <= 0.02) return;
			const cxp = x(col.frac);
			const cloudy = col.cells.filter(c => c.rh >= 70);

			const baseM = cloudy.length
			? Math.min(...cloudy.map(c => c.altBottomM))
			: col.terrainM + 2500;

			const op = Math.max(0.25, Math.min(0.85, col.precipMm / 3));
			const yBase = yM(Math.max(baseM, col.terrainM + 150));
			const yTerr = yM(col.terrainM);

			for (let k = -2; k <= 2; k++) {
				const xx = cxp + k * (colSpacing / 6);
				gPrecip.append('line').attr('x1', xx).attr('y1', yBase).attr('x2', xx - 4).attr('y2', yTerr).attr('stroke', '#4ea3ff').attr('stroke-width', 1.4).attr('stroke-opacity', op);
			}
		});

		// ---- lineas interpoladas: isoterma 0 C y tropopausa (antes del terreno) ----
		// La tropopausa puede no resolverse en alguna columna: se rellena interpolando
		// entre vecinas (y extendiendo en los bordes) para que la linea no quede cortada.
		const fillSeries = vals => {
			const idx = vals.map((v, i) => v != null ? i : -1).filter(i => i >= 0);
			if (!idx.length) return vals;

			return vals.map((v, i) => {
				if (v != null) return v;
				const prev = [...idx].reverse().find(j => j < i);
				const next = idx.find(j => j > i);
				if (prev == null && next == null) return null;
				if (prev == null) return vals[next];
				if (next == null) return vals[prev];
				const span = cols[next].frac - cols[prev].frac;
				const f = span > 0 ? (cols[i].frac - cols[prev].frac) / span : 0;
				return lerp(vals[prev], vals[next], f);
			});
		};

		const tropF = fillSeries(cols.map(cc => cc.tropopauseM));

		const samples = range(0, NS + 1).map(k => {
			const fx = k / NS;
			const { A, B, f, i } = bracket(fx);

			return {
				fx,
				terr: lerp(A.terrainM, B.terrainM, f),
				zero: lerpN(A.freezingM, B.freezingM, f),
				trop: lerpN(tropF[i], tropF[i + 1], f)
			};
		});

		g.append('path').datum(samples).attr('fill', 'none').attr('stroke', '#e84040').attr('stroke-width', 1.6).attr('stroke-dasharray', '7,4').attr('d', line().defined(s => s.zero != null).x(s => x(s.fx)).y(s => yM(s.zero)));
		g.append('path').datum(samples).attr('fill', 'none').attr('stroke', '#cfd048').attr('stroke-width', 1.6).attr('stroke-dasharray', '9,5').attr('d', line().defined(s => s.trop != null).x(s => x(s.fx)).y(s => yM(s.trop)));
		const lastTrop = [...samples].reverse().find(s => s.trop != null);

		if (lastTrop) {
			g.append('text').attr('x', width - 4).attr('y', yM(lastTrop.trop) - 4).attr('text-anchor', 'end').attr('fill', '#cfd048').attr('font-size', '9px').text('Trop.');
		}

		// ---- terreno (opaco, tapa lo anterior bajo su silueta) ----
		g.append('path').datum(samples).attr('fill', '#4a3a2c').attr('stroke', '#0d0d0d').attr('stroke-width', 1.2).attr('d', area().x(s => x(s.fx)).y0(height).y1(s => yM(s.terr)));

		// ---- interfase de atrapamiento (Scorer ec. 17) — sobre el terreno ----
		cols.forEach(col => {
			if (col.trappedAltM == null || col.trappedAltM * M2FT > MAX_FT) return;
			const cxp = x(col.frac);
			g.append('line').attr('x1', Math.max(0, cxp - colSpacing * 0.42)).attr('x2', Math.min(width, cxp + colSpacing * 0.42)).attr('y1', yM(col.trappedAltM)).attr('y2', yM(col.trappedAltM)).attr('stroke', '#e84fd0').attr('stroke-width', 2.4).attr('stroke-dasharray', '6,4');
		});

		// ---- eje de distancia: marcas cada 20 NM ----
		const totalDistanceNm = greatCircleDistanceNm(scl, mdz);

		const distanceTicks = range(20, Math.floor(totalDistanceNm / 20) * 20 + 1, 20);
		g.append('line').attr('x1', 0).attr('x2', width).attr('y1', height).attr('y2', height).attr('stroke', 'currentColor').attr('stroke-width', 0.8);

		distanceTicks.forEach(distanceNm => {
			const tickX = x(distanceNm / totalDistanceNm);
			g.append('line').attr('x1', tickX).attr('x2', tickX).attr('y1', height).attr('y2', height + 5).attr('stroke', 'currentColor').attr('stroke-width', 0.8);
			g.append('text').attr('x', tickX).attr('y', height + 15).attr('text-anchor', 'middle').attr('fill', 'currentColor').attr('font-size', '9px').text(`${distanceNm} NM`);
		});

		// ---- etiquetas de los extremos ----
		g.append('text').attr('x', 0).attr('y', height + 34).attr('text-anchor', 'start').attr('fill', 'currentColor').attr('font-size', '13px').attr('font-weight', 'bold').text(reversed ? 'MDZ' : 'SCL');

		g.append('text').attr('x', width).attr('y', height + 34).attr('text-anchor', 'end').attr('fill', 'currentColor').attr('font-size', '13px').attr('font-weight', 'bold').text(reversed ? 'SCL' : 'MDZ');
	};

	function svg_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			svgEl = $$value;
			$$invalidate(1, svgEl);
		});
	}

	$$self.$$set = $$props => {
		if ('scl' in $$props) $$invalidate(7, scl = $$props.scl);
		if ('mdz' in $$props) $$invalidate(8, mdz = $$props.mdz);
		if ('nameOfThisPlugin' in $$props) $$invalidate(9, nameOfThisPlugin = $$props.nameOfThisPlugin);
		if ('lang' in $$props) $$invalidate(0, lang = $$props.lang);
		if ('instanceId' in $$props) $$invalidate(10, instanceId = $$props.instanceId);
		if ('reversed' in $$props) $$invalidate(11, reversed = $$props.reversed);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*lang*/ 1) {
			$$invalidate(5, t = L[lang]);
		}

		if ($$self.$$.dirty & /*svgEl, lang, reversed*/ 2051) {
			if (svgEl && lang && reversed != null) draw();
		}
	};

	return [
		lang,
		svgEl,
		raw,
		loading,
		loadError,
		t,
		refresh,
		scl,
		mdz,
		nameOfThisPlugin,
		instanceId,
		reversed,
		svg_binding
	];
}

class CrossSection extends SvelteComponent {
	constructor(options) {
		super();

		init$1(
			this,
			options,
			instance$1,
			create_fragment$1,
			safe_not_equal,
			{
				scl: 7,
				mdz: 8,
				nameOfThisPlugin: 9,
				lang: 0,
				instanceId: 10,
				reversed: 11
			},
			add_css$1
		);
	}
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

const { window: window_1 } = globals;

function add_css(target) {
	append_styles(target, "svelte-1r0cbwn", ".zonda-plugin.svelte-1r0cbwn.svelte-1r0cbwn{position:relative;overflow-y:auto;max-height:calc(100vh - 60px);overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.zonda-plugin.minimized.svelte-1r0cbwn.svelte-1r0cbwn{display:block !important;position:static !important;width:100% !important;height:48px !important;min-height:0 !important;max-height:48px !important;padding:4px !important;overflow:hidden !important;transform:none !important}.zonda-plugin.minimized.svelte-1r0cbwn>.svelte-1r0cbwn:not(.zonda-panel-actions){display:none !important}.zonda-plugin.minimized.svelte-1r0cbwn .zonda-panel-actions.svelte-1r0cbwn{position:static;float:none;margin:0}.zonda-panel-actions.svelte-1r0cbwn.svelte-1r0cbwn{position:sticky;top:6px;z-index:25;float:right;display:flex;gap:4px;margin:0 0 8px 10px}.zonda-panel-actions.svelte-1r0cbwn button.svelte-1r0cbwn{display:grid;place-items:center;width:38px;height:38px;padding:0;border:1px solid rgba(255, 255, 255, 0.3);border-radius:6px;background:rgba(20, 29, 40, 0.92);color:inherit;font-size:26px;line-height:1;cursor:pointer;touch-action:manipulation}.zonda-topbar.svelte-1r0cbwn.svelte-1r0cbwn{display:flex;align-items:center;justify-content:space-between;gap:10px}.zonda-segmented.svelte-1r0cbwn.svelte-1r0cbwn{display:inline-flex;border:1px solid rgba(255, 255, 255, 0.25);border-radius:4px;overflow:hidden;flex:0 0 auto}.zonda-segmented.svelte-1r0cbwn button.svelte-1r0cbwn{background:transparent;color:inherit;border:0;padding:3px 9px;font-size:12px;cursor:pointer;opacity:0.65}.zonda-segmented.svelte-1r0cbwn button.active.svelte-1r0cbwn{background:rgba(255, 255, 255, 0.18);opacity:1;font-weight:bold}.zonda-intro.svelte-1r0cbwn.svelte-1r0cbwn{line-height:1.6;margin-top:6px}.zonda-profile-head.svelte-1r0cbwn.svelte-1r0cbwn{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin-top:20px}.zonda-subhead.svelte-1r0cbwn.svelte-1r0cbwn{margin:0;font-size:15px}.zonda-route-direction.svelte-1r0cbwn button.svelte-1r0cbwn{padding:4px 9px;font-size:11px}.zonda-gramet.svelte-1r0cbwn.svelte-1r0cbwn{display:flex;flex-direction:column;gap:2px;margin-top:4px}.zonda-gramet.svelte-1r0cbwn small.svelte-1r0cbwn{opacity:0.7;line-height:1.4}.zonda-source.svelte-1r0cbwn.svelte-1r0cbwn{line-height:1.5;margin:4px 0 0;font-size:12px;opacity:0.85}.zonda-source.svelte-1r0cbwn a.svelte-1r0cbwn{color:inherit;text-decoration:underline}.zonda-table.svelte-1r0cbwn.svelte-1r0cbwn{width:100%;border-collapse:collapse;margin-top:14px;font-size:12px;font-variant-numeric:tabular-nums}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn,.zonda-table.svelte-1r0cbwn td.svelte-1r0cbwn{padding:4px 6px;text-align:right;border-bottom:1px solid rgba(255, 255, 255, 0.12)}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn{font-weight:bold;line-height:1.15;border-bottom:1px solid rgba(255, 255, 255, 0.3)}.zonda-table.svelte-1r0cbwn th .u.svelte-1r0cbwn{font-weight:normal;opacity:0.6;font-size:10px}.zonda-table.svelte-1r0cbwn td.lbl.svelte-1r0cbwn,.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:first-child{text-align:left}.zonda-table.svelte-1r0cbwn td.diag.svelte-1r0cbwn,.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:last-child{text-align:left;white-space:nowrap}.zonda-table.svelte-1r0cbwn tr.now td.svelte-1r0cbwn{font-weight:bold;background:rgba(255, 255, 255, 0.06)}.zonda-table.svelte-1r0cbwn .dot.svelte-1r0cbwn{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px;vertical-align:-1px}.zonda-whatis.svelte-1r0cbwn.svelte-1r0cbwn{display:inline-block;margin:14px 0 4px;padding:0;background:none;border:0;color:inherit;font-size:13px;text-decoration:underline;cursor:pointer}.zonda-foot.svelte-1r0cbwn.svelte-1r0cbwn{display:block;margin-top:8px;opacity:0.75;line-height:1.5}.zonda-contact.svelte-1r0cbwn.svelte-1r0cbwn{display:block;margin-top:4px;opacity:0.85}.zonda-contact.svelte-1r0cbwn a.svelte-1r0cbwn{color:inherit;text-decoration:underline}.zonda-version.svelte-1r0cbwn.svelte-1r0cbwn{display:block;margin-top:2px;opacity:0.7}#plugin-windy-plugin-abaco-de-harrison.zonda-panel-minimized{position:fixed !important;inset:8px 8px auto auto !important;width:92px !important;height:48px !important;min-height:0 !important;overflow:hidden !important;border-radius:8px;z-index:30 !important}#plugin-windy-plugin-abaco-de-harrison.zonda-panel-minimized > .plugin__mobile-header{display:none !important}body.zonda-panel-is-minimized #map-container{transform:translateX(0) !important}@media(min-width: 700px) and (max-width: 1400px) and (orientation: landscape){body.onwindy-plugin-abaco-de-harrison:not(.zonda-panel-is-minimized) #plugin-windy-plugin-abaco-de-harrison.plugin-rhpane{width:50vw !important}html#device-desktop body.onwindy-plugin-abaco-de-harrison:not(.zonda-panel-is-minimized) #map-container{transform:translateX(-25vw) !important}}@media(max-width: 480px){.zonda-plugin.svelte-1r0cbwn.svelte-1r0cbwn:not(.minimized){padding-left:14px !important;padding-right:14px !important}.zonda-topbar.svelte-1r0cbwn.svelte-1r0cbwn{align-items:flex-start}.zonda-topbar.svelte-1r0cbwn h2.svelte-1r0cbwn{min-width:0;font-size:18px;line-height:1.2}.zonda-intro.svelte-1r0cbwn.svelte-1r0cbwn{font-size:12px;line-height:1.45}.zonda-table.svelte-1r0cbwn.svelte-1r0cbwn{width:100%;table-layout:fixed;font-size:10px}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn,.zonda-table.svelte-1r0cbwn td.svelte-1r0cbwn{padding:3px 2px;overflow-wrap:anywhere}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:nth-child(1){width:16%}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:nth-child(2),.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:nth-child(3){width:14%}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:nth-child(4){width:12%}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:nth-child(5){width:14%}.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:nth-child(6){width:30%}.zonda-table.svelte-1r0cbwn td.diag.svelte-1r0cbwn,.zonda-table.svelte-1r0cbwn th.svelte-1r0cbwn:last-child{white-space:normal}}.zonda-modal-backdrop.svelte-1r0cbwn.svelte-1r0cbwn{position:fixed;inset:0;z-index:100;background:rgba(0, 0, 0, 0.55);display:flex;align-items:flex-start;justify-content:center;padding:24px 16px;z-index:30;overflow-y:auto}.zonda-modal.svelte-1r0cbwn.svelte-1r0cbwn{position:relative;max-width:560px;width:100%;background:#1b2330;color:#eef1f5;border:1px solid rgba(255, 255, 255, 0.15);border-radius:8px;padding:18px 20px 20px;box-shadow:0 12px 40px rgba(0, 0, 0, 0.5)}.zonda-modal.svelte-1r0cbwn h3.svelte-1r0cbwn{margin:0 0 10px;padding-right:24px}.zonda-modal.svelte-1r0cbwn p.svelte-1r0cbwn{line-height:1.6;margin:0 0 10px;font-size:13px}.zonda-modal--wide.svelte-1r0cbwn.svelte-1r0cbwn{max-width:640px}.zonda-refs.svelte-1r0cbwn.svelte-1r0cbwn{margin:4px 0 10px;padding-left:18px;font-size:12px;line-height:1.6}.zonda-refs.svelte-1r0cbwn a.svelte-1r0cbwn{color:inherit;text-decoration:underline}.zonda-modal.svelte-1r0cbwn h4.svelte-1r0cbwn{margin:12px 0 4px;font-size:13px}.zonda-modal-note.svelte-1r0cbwn.svelte-1r0cbwn{opacity:0.7;font-style:italic;font-size:12px !important}.zonda-modal-close.svelte-1r0cbwn.svelte-1r0cbwn{position:absolute;top:8px;right:10px;background:none;border:0;color:inherit;font-size:22px;line-height:1;cursor:pointer;opacity:0.7}.zonda-modal-close.svelte-1r0cbwn.svelte-1r0cbwn:hover{opacity:1}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[41] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[44] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[44] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[49] = list[i];
	return child_ctx;
}

// (61:4) {#if points.length}
function create_if_block_2(ctx) {
	let table;
	let thead;
	let tr;
	let th0;
	let t0_value = /*t*/ ctx[7].th.time + "";
	let t0;
	let t1;
	let th1;
	let t2;
	let br0;
	let span0;
	let t3;
	let t4_value = /*t*/ ctx[7].th.hpa + "";
	let t4;
	let t5;
	let th2;
	let t6;
	let br1;
	let span1;
	let t7;
	let t8_value = /*t*/ ctx[7].th.hpa + "";
	let t8;
	let t9;
	let th3;
	let t10;
	let br2;
	let span2;
	let t11_value = /*t*/ ctx[7].th.hpa + "";
	let t11;
	let t12;
	let th4;
	let t13_value = /*t*/ ctx[7].th.wind + "";
	let t13;
	let br3;
	let span3;
	let t15;
	let th5;
	let t16_value = /*t*/ ctx[7].th.diag + "";
	let t16;
	let t17;
	let tbody;
	let each_value_3 = ensure_array_like(/*points*/ ctx[6]);
	let each_blocks = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	return {
		c() {
			table = element("table");
			thead = element("thead");
			tr = element("tr");
			th0 = element("th");
			t0 = text(t0_value);
			t1 = space();
			th1 = element("th");
			t2 = text("SCL");
			br0 = element("br");
			span0 = element("span");
			t3 = text("QNH ");
			t4 = text(t4_value);
			t5 = space();
			th2 = element("th");
			t6 = text("MDZ");
			br1 = element("br");
			span1 = element("span");
			t7 = text("QNH ");
			t8 = text(t8_value);
			t9 = space();
			th3 = element("th");
			t10 = text("ΔP");
			br2 = element("br");
			span2 = element("span");
			t11 = text(t11_value);
			t12 = space();
			th4 = element("th");
			t13 = text(t13_value);
			br3 = element("br");
			span3 = element("span");
			span3.textContent = "kt";
			t15 = space();
			th5 = element("th");
			t16 = text(t16_value);
			t17 = space();
			tbody = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(th0, "class", "svelte-1r0cbwn");
			attr(span0, "class", "u svelte-1r0cbwn");
			attr(th1, "class", "svelte-1r0cbwn");
			attr(span1, "class", "u svelte-1r0cbwn");
			attr(th2, "class", "svelte-1r0cbwn");
			attr(span2, "class", "u svelte-1r0cbwn");
			attr(th3, "class", "svelte-1r0cbwn");
			attr(span3, "class", "u svelte-1r0cbwn");
			attr(th4, "class", "svelte-1r0cbwn");
			attr(th5, "class", "svelte-1r0cbwn");
			attr(table, "class", "zonda-table svelte-1r0cbwn");
		},
		m(target, anchor) {
			insert(target, table, anchor);
			append$1(table, thead);
			append$1(thead, tr);
			append$1(tr, th0);
			append$1(th0, t0);
			append$1(tr, t1);
			append$1(tr, th1);
			append$1(th1, t2);
			append$1(th1, br0);
			append$1(th1, span0);
			append$1(span0, t3);
			append$1(span0, t4);
			append$1(tr, t5);
			append$1(tr, th2);
			append$1(th2, t6);
			append$1(th2, br1);
			append$1(th2, span1);
			append$1(span1, t7);
			append$1(span1, t8);
			append$1(tr, t9);
			append$1(tr, th3);
			append$1(th3, t10);
			append$1(th3, br2);
			append$1(th3, span2);
			append$1(span2, t11);
			append$1(tr, t12);
			append$1(tr, th4);
			append$1(th4, t13);
			append$1(th4, br3);
			append$1(th4, span3);
			append$1(tr, t15);
			append$1(tr, th5);
			append$1(th5, t16);
			append$1(table, t17);
			append$1(table, tbody);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 128 && t0_value !== (t0_value = /*t*/ ctx[7].th.time + "")) set_data(t0, t0_value);
			if (dirty[0] & /*t*/ 128 && t4_value !== (t4_value = /*t*/ ctx[7].th.hpa + "")) set_data(t4, t4_value);
			if (dirty[0] & /*t*/ 128 && t8_value !== (t8_value = /*t*/ ctx[7].th.hpa + "")) set_data(t8, t8_value);
			if (dirty[0] & /*t*/ 128 && t11_value !== (t11_value = /*t*/ ctx[7].th.hpa + "")) set_data(t11, t11_value);
			if (dirty[0] & /*t*/ 128 && t13_value !== (t13_value = /*t*/ ctx[7].th.wind + "")) set_data(t13, t13_value);
			if (dirty[0] & /*t*/ 128 && t16_value !== (t16_value = /*t*/ ctx[7].th.diag + "")) set_data(t16, t16_value);

			if (dirty[0] & /*points, t, diagOf, DIAG_COLOR*/ 393408) {
				each_value_3 = ensure_array_like(/*points*/ ctx[6]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_3(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_3.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(table);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (74:16) {#each points as p}
function create_each_block_3(ctx) {
	let tr;
	let td0;
	let t0_value = /*p*/ ctx[49].label + "";
	let t0;
	let t1;
	let td1;
	let t2_value = /*p*/ ctx[49].pWestHpa.toFixed(1) + "";
	let t2;
	let t3;
	let td2;
	let t4_value = /*p*/ ctx[49].pEastHpa.toFixed(1) + "";
	let t4;
	let t5;
	let td3;
	let t6_value = /*p*/ ctx[49].dPressure.toFixed(1) + "";
	let t6;
	let t7;
	let td4;
	let t8_value = /*p*/ ctx[49].crossWindKt.toFixed(0) + "";
	let t8;
	let t9;
	let td5;
	let span;
	let t10;
	let t11_value = /*t*/ ctx[7].diag[/*diagOf*/ ctx[17](/*p*/ ctx[49])] + "";
	let t11;
	let t12;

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
			span = element("span");
			t10 = space();
			t11 = text(t11_value);
			t12 = space();
			attr(td0, "class", "lbl svelte-1r0cbwn");
			attr(td1, "class", "svelte-1r0cbwn");
			attr(td2, "class", "svelte-1r0cbwn");
			attr(td3, "class", "svelte-1r0cbwn");
			attr(td4, "class", "svelte-1r0cbwn");
			attr(span, "class", "dot svelte-1r0cbwn");
			set_style(span, "background", /*DIAG_COLOR*/ ctx[18][/*diagOf*/ ctx[17](/*p*/ ctx[49])]);
			attr(td5, "class", "diag svelte-1r0cbwn");
			toggle_class(tr, "now", /*p*/ ctx[49].isNow);
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append$1(tr, td0);
			append$1(td0, t0);
			append$1(tr, t1);
			append$1(tr, td1);
			append$1(td1, t2);
			append$1(tr, t3);
			append$1(tr, td2);
			append$1(td2, t4);
			append$1(tr, t5);
			append$1(tr, td3);
			append$1(td3, t6);
			append$1(tr, t7);
			append$1(tr, td4);
			append$1(td4, t8);
			append$1(tr, t9);
			append$1(tr, td5);
			append$1(td5, span);
			append$1(td5, t10);
			append$1(td5, t11);
			append$1(tr, t12);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*points*/ 64 && t0_value !== (t0_value = /*p*/ ctx[49].label + "")) set_data(t0, t0_value);
			if (dirty[0] & /*points*/ 64 && t2_value !== (t2_value = /*p*/ ctx[49].pWestHpa.toFixed(1) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*points*/ 64 && t4_value !== (t4_value = /*p*/ ctx[49].pEastHpa.toFixed(1) + "")) set_data(t4, t4_value);
			if (dirty[0] & /*points*/ 64 && t6_value !== (t6_value = /*p*/ ctx[49].dPressure.toFixed(1) + "")) set_data(t6, t6_value);
			if (dirty[0] & /*points*/ 64 && t8_value !== (t8_value = /*p*/ ctx[49].crossWindKt.toFixed(0) + "")) set_data(t8, t8_value);

			if (dirty[0] & /*points*/ 64) {
				set_style(span, "background", /*DIAG_COLOR*/ ctx[18][/*diagOf*/ ctx[17](/*p*/ ctx[49])]);
			}

			if (dirty[0] & /*t, points*/ 192 && t11_value !== (t11_value = /*t*/ ctx[7].diag[/*diagOf*/ ctx[17](/*p*/ ctx[49])] + "")) set_data(t11, t11_value);

			if (dirty[0] & /*points*/ 64) {
				toggle_class(tr, "now", /*p*/ ctx[49].isNow);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}
		}
	};
}

// (144:4) {#if showInfo}
function create_if_block_1(ctx) {
	let div1;
	let div0;
	let button;
	let t0;
	let button_aria_label_value;
	let t1;
	let h3;
	let t2_value = /*t*/ ctx[7].info.title + "";
	let t2;
	let t3;
	let t4;
	let p_1;
	let t5_value = /*t*/ ctx[7].info.note + "";
	let t5;
	let mounted;
	let dispose;
	let each_value_2 = ensure_array_like(/*t*/ ctx[7].info.body);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			button = element("button");
			t0 = text("×");
			t1 = space();
			h3 = element("h3");
			t2 = text(t2_value);
			t3 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t4 = space();
			p_1 = element("p");
			t5 = text(t5_value);
			attr(button, "aria-label", button_aria_label_value = /*lang*/ ctx[0] === 'es' ? 'Cerrar' : 'Close');
			attr(button, "class", "zonda-modal-close svelte-1r0cbwn");
			attr(h3, "class", "svelte-1r0cbwn");
			attr(p_1, "class", "zonda-modal-note svelte-1r0cbwn");
			attr(div0, "class", "zonda-modal svelte-1r0cbwn");
			attr(div0, "role", "dialog");
			attr(div0, "aria-modal", "true");
			attr(div1, "class", "zonda-modal-backdrop svelte-1r0cbwn");
			attr(div1, "role", "presentation");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append$1(div1, div0);
			append$1(div0, button);
			append$1(button, t0);
			append$1(div0, t1);
			append$1(div0, h3);
			append$1(h3, t2);
			append$1(div0, t3);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div0, null);
				}
			}

			append$1(div0, t4);
			append$1(div0, p_1);
			append$1(p_1, t5);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_7*/ ctx[28]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*lang*/ 1 && button_aria_label_value !== (button_aria_label_value = /*lang*/ ctx[0] === 'es' ? 'Cerrar' : 'Close')) {
				attr(button, "aria-label", button_aria_label_value);
			}

			if (dirty[0] & /*t*/ 128 && t2_value !== (t2_value = /*t*/ ctx[7].info.title + "")) set_data(t2, t2_value);

			if (dirty[0] & /*t*/ 128) {
				each_value_2 = ensure_array_like(/*t*/ ctx[7].info.body);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div0, t4);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_2.length;
			}

			if (dirty[0] & /*t*/ 128 && t5_value !== (t5_value = /*t*/ ctx[7].info.note + "")) set_data(t5, t5_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (152:16) {#each t.info.body as para}
function create_each_block_2(ctx) {
	let p_1;
	let t_1_value = /*para*/ ctx[44] + "";
	let t_1;

	return {
		c() {
			p_1 = element("p");
			t_1 = text(t_1_value);
			attr(p_1, "class", "svelte-1r0cbwn");
		},
		m(target, anchor) {
			insert(target, p_1, anchor);
			append$1(p_1, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 128 && t_1_value !== (t_1_value = /*para*/ ctx[44] + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p_1);
			}
		}
	};
}

// (161:4) {#if showProfileInfo}
function create_if_block(ctx) {
	let div1;
	let div0;
	let button;
	let t0;
	let button_aria_label_value;
	let t1;
	let h3;
	let t2_value = /*t*/ ctx[7].profileInfo.title + "";
	let t2;
	let t3;
	let t4;
	let h4;
	let t5_value = /*t*/ ctx[7].profileInfo.refsTitle + "";
	let t5;
	let t6;
	let ul;
	let t7;
	let p_1;
	let t8_value = /*t*/ ctx[7].profileInfo.note + "";
	let t8;
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(/*t*/ ctx[7].profileInfo.body);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let each_value = ensure_array_like(/*t*/ ctx[7].profileInfo.refs);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			button = element("button");
			t0 = text("×");
			t1 = space();
			h3 = element("h3");
			t2 = text(t2_value);
			t3 = space();

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t4 = space();
			h4 = element("h4");
			t5 = text(t5_value);
			t6 = space();
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t7 = space();
			p_1 = element("p");
			t8 = text(t8_value);
			attr(button, "aria-label", button_aria_label_value = /*lang*/ ctx[0] === 'es' ? 'Cerrar' : 'Close');
			attr(button, "class", "zonda-modal-close svelte-1r0cbwn");
			attr(h3, "class", "svelte-1r0cbwn");
			attr(h4, "class", "svelte-1r0cbwn");
			attr(ul, "class", "zonda-refs svelte-1r0cbwn");
			attr(p_1, "class", "zonda-modal-note svelte-1r0cbwn");
			attr(div0, "class", "zonda-modal zonda-modal--wide svelte-1r0cbwn");
			attr(div0, "role", "dialog");
			attr(div0, "aria-modal", "true");
			attr(div1, "class", "zonda-modal-backdrop svelte-1r0cbwn");
			attr(div1, "role", "presentation");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append$1(div1, div0);
			append$1(div0, button);
			append$1(button, t0);
			append$1(div0, t1);
			append$1(div0, h3);
			append$1(h3, t2);
			append$1(div0, t3);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div0, null);
				}
			}

			append$1(div0, t4);
			append$1(div0, h4);
			append$1(h4, t5);
			append$1(div0, t6);
			append$1(div0, ul);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}

			append$1(div0, t7);
			append$1(div0, p_1);
			append$1(p_1, t8);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_8*/ ctx[29]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*lang*/ 1 && button_aria_label_value !== (button_aria_label_value = /*lang*/ ctx[0] === 'es' ? 'Cerrar' : 'Close')) {
				attr(button, "aria-label", button_aria_label_value);
			}

			if (dirty[0] & /*t*/ 128 && t2_value !== (t2_value = /*t*/ ctx[7].profileInfo.title + "")) set_data(t2, t2_value);

			if (dirty[0] & /*t*/ 128) {
				each_value_1 = ensure_array_like(/*t*/ ctx[7].profileInfo.body);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div0, t4);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_1.length;
			}

			if (dirty[0] & /*t*/ 128 && t5_value !== (t5_value = /*t*/ ctx[7].profileInfo.refsTitle + "")) set_data(t5, t5_value);

			if (dirty[0] & /*t*/ 128) {
				each_value = ensure_array_like(/*t*/ ctx[7].profileInfo.refs);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty[0] & /*t*/ 128 && t8_value !== (t8_value = /*t*/ ctx[7].profileInfo.note + "")) set_data(t8, t8_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (169:16) {#each t.profileInfo.body as para}
function create_each_block_1(ctx) {
	let p_1;
	let t_1_value = /*para*/ ctx[44] + "";
	let t_1;

	return {
		c() {
			p_1 = element("p");
			t_1 = text(t_1_value);
			attr(p_1, "class", "svelte-1r0cbwn");
		},
		m(target, anchor) {
			insert(target, p_1, anchor);
			append$1(p_1, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 128 && t_1_value !== (t_1_value = /*para*/ ctx[44] + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p_1);
			}
		}
	};
}

// (174:20) {#each t.profileInfo.refs as r}
function create_each_block(ctx) {
	let li;
	let a;
	let t_1_value = /*r*/ ctx[41].label + "";
	let t_1;
	let a_href_value;

	return {
		c() {
			li = element("li");
			a = element("a");
			t_1 = text(t_1_value);
			attr(a, "href", a_href_value = /*r*/ ctx[41].url);
			attr(a, "target", "_blank");
			attr(a, "rel", "noopener noreferrer");
			attr(a, "class", "svelte-1r0cbwn");
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append$1(li, a);
			append$1(a, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 128 && t_1_value !== (t_1_value = /*r*/ ctx[41].label + "")) set_data(t_1, t_1_value);

			if (dirty[0] & /*t*/ 128 && a_href_value !== (a_href_value = /*r*/ ctx[41].url)) {
				attr(a, "href", a_href_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let button0;
	let t2_value = (/*panelMinimized*/ ctx[5] ? '‹' : '›') + "";
	let t2;
	let button0_aria_label_value;
	let button0_title_value;
	let t3;
	let button1;
	let t4;
	let button1_aria_label_value;
	let button1_title_value;
	let div1_aria_label_value;
	let t5;
	let div2;
	let t7;
	let div4;
	let h2;
	let t8_value = /*t*/ ctx[7].heading + "";
	let t8;
	let t9;
	let div3;
	let button2;
	let t10;
	let button2_aria_pressed_value;
	let t11;
	let button3;
	let t12;
	let button3_aria_pressed_value;
	let t13;
	let p0;
	let t14_value = /*t*/ ctx[7].intro + "";
	let t14;
	let t15;
	let p1;
	let t16_value = /*t*/ ctx[7].source.pre + "";
	let t16;
	let a0;
	let t17_value = /*t*/ ctx[7].source.link + "";
	let t17;
	let a0_href_value;
	let t18_value = /*t*/ ctx[7].source.post + "";
	let t18;
	let t19;
	let abacochart;
	let t20;
	let t21;
	let div6;
	let h3;

	let t22_value = (/*profileReversed*/ ctx[2]
	? /*t*/ ctx[7].profileHeadingReverse
	: /*t*/ ctx[7].profileHeading) + "";

	let t22;
	let t23;
	let div5;
	let button4;
	let t24;
	let button4_aria_pressed_value;
	let t25;
	let button5;
	let t26;
	let div5_aria_label_value;
	let t27;
	let crosssection;
	let t28;
	let div7;
	let button6;

	let t29_value = (/*profileReversed*/ ctx[2]
	? /*t*/ ctx[7].grametBtnReverse
	: /*t*/ ctx[7].grametBtn) + "";

	let t29;
	let t30;
	let small0;
	let t31_value = /*t*/ ctx[7].grametNote + "";
	let t31;
	let t32;
	let button7;
	let t33_value = /*t*/ ctx[7].profileWhatIs + "";
	let t33;
	let t34;
	let button8;
	let t35_value = /*t*/ ctx[7].whatIs + "";
	let t35;
	let t36;
	let small1;
	let t37_value = /*t*/ ctx[7].disclaimer + "";
	let t37;
	let t38;
	let small2;
	let t39_value = /*t*/ ctx[7].contact + "";
	let t39;
	let t40;
	let a1;
	let t42;
	let small3;
	let t43_value = /*t*/ ctx[7].version + "";
	let t43;
	let t44;
	let t45;
	let t46;
	let t47;
	let current;
	let mounted;
	let dispose;

	abacochart = new AbacoChart({
			props: {
				pointWest: /*locations*/ ctx[12].SCL,
				pointEast: /*locations*/ ctx[12].MDZ,
				pointUpper: /*locations*/ ctx[12].JuanFernandez,
				crestBearingDeg,
				lang: /*lang*/ ctx[0],
				instanceId: /*instanceId*/ ctx[11]
			}
		});

	abacochart.$on("points", /*points_handler*/ ctx[23]);
	let if_block0 = /*points*/ ctx[6].length && create_if_block_2(ctx);

	crosssection = new CrossSection({
			props: {
				scl: /*locations*/ ctx[12].SCL,
				mdz: /*locations*/ ctx[12].MDZ,
				reversed: /*profileReversed*/ ctx[2],
				lang: /*lang*/ ctx[0],
				instanceId: /*instanceId*/ ctx[11],
				nameOfThisPlugin: /*name*/ ctx[9]
			}
		});

	let if_block1 = /*showInfo*/ ctx[3] && create_if_block_1(ctx);
	let if_block2 = /*showProfileInfo*/ ctx[4] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[8]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			button0 = element("button");
			t2 = text(t2_value);
			t3 = space();
			button1 = element("button");
			t4 = text("×");
			t5 = space();
			div2 = element("div");
			div2.textContent = `${/*title*/ ctx[8]}`;
			t7 = space();
			div4 = element("div");
			h2 = element("h2");
			t8 = text(t8_value);
			t9 = space();
			div3 = element("div");
			button2 = element("button");
			t10 = text("ES");
			t11 = space();
			button3 = element("button");
			t12 = text("EN");
			t13 = space();
			p0 = element("p");
			t14 = text(t14_value);
			t15 = space();
			p1 = element("p");
			t16 = text(t16_value);
			a0 = element("a");
			t17 = text(t17_value);
			t18 = text(t18_value);
			t19 = space();
			create_component(abacochart.$$.fragment);
			t20 = space();
			if (if_block0) if_block0.c();
			t21 = space();
			div6 = element("div");
			h3 = element("h3");
			t22 = text(t22_value);
			t23 = space();
			div5 = element("div");
			button4 = element("button");
			t24 = text("SCL → MDZ");
			t25 = space();
			button5 = element("button");
			t26 = text("MDZ → SCL");
			t27 = space();
			create_component(crosssection.$$.fragment);
			t28 = space();
			div7 = element("div");
			button6 = element("button");
			t29 = text(t29_value);
			t30 = space();
			small0 = element("small");
			t31 = text(t31_value);
			t32 = space();
			button7 = element("button");
			t33 = text(t33_value);
			t34 = space();
			button8 = element("button");
			t35 = text(t35_value);
			t36 = space();
			small1 = element("small");
			t37 = text(t37_value);
			t38 = space();
			small2 = element("small");
			t39 = text(t39_value);
			t40 = text(": ");
			a1 = element("a");
			a1.textContent = "fcoramos@gmail.com";
			t42 = space();
			small3 = element("small");
			t43 = text(t43_value);
			t44 = text(": ");
			t45 = text(/*version*/ ctx[10]);
			t46 = space();
			if (if_block1) if_block1.c();
			t47 = space();
			if (if_block2) if_block2.c();
			attr(div0, "class", "plugin__mobile-header");
			attr(button0, "type", "button");

			attr(button0, "aria-label", button0_aria_label_value = /*panelMinimized*/ ctx[5]
			? /*t*/ ctx[7].restorePanel
			: /*t*/ ctx[7].minimizePanel);

			attr(button0, "title", button0_title_value = /*panelMinimized*/ ctx[5]
			? /*t*/ ctx[7].restorePanel
			: /*t*/ ctx[7].minimizePanel);

			attr(button0, "class", "svelte-1r0cbwn");
			attr(button1, "type", "button");
			attr(button1, "aria-label", button1_aria_label_value = /*t*/ ctx[7].closePlugin);
			attr(button1, "title", button1_title_value = /*t*/ ctx[7].closePlugin);
			attr(button1, "class", "svelte-1r0cbwn");
			attr(div1, "class", "zonda-panel-actions svelte-1r0cbwn");
			attr(div1, "role", "group");
			attr(div1, "aria-label", div1_aria_label_value = /*t*/ ctx[7].panelControls);
			attr(div2, "class", "plugin__title plugin__title--chevron-back svelte-1r0cbwn");
			attr(div2, "role", "button");
			attr(div2, "tabindex", "0");
			attr(h2, "class", "mb-0 svelte-1r0cbwn");
			attr(button2, "aria-pressed", button2_aria_pressed_value = /*lang*/ ctx[0] === 'es');
			attr(button2, "class", "svelte-1r0cbwn");
			toggle_class(button2, "active", /*lang*/ ctx[0] === 'es');
			attr(button3, "aria-pressed", button3_aria_pressed_value = /*lang*/ ctx[0] === 'en');
			attr(button3, "class", "svelte-1r0cbwn");
			toggle_class(button3, "active", /*lang*/ ctx[0] === 'en');
			attr(div3, "class", "zonda-lang zonda-segmented svelte-1r0cbwn");
			attr(div3, "role", "group");
			attr(div3, "aria-label", "language");
			attr(div4, "class", "zonda-topbar svelte-1r0cbwn");
			attr(p0, "class", "zonda-intro svelte-1r0cbwn");
			attr(a0, "href", a0_href_value = /*t*/ ctx[7].source.url);
			attr(a0, "target", "_blank");
			attr(a0, "rel", "noopener noreferrer");
			attr(a0, "class", "svelte-1r0cbwn");
			attr(p1, "class", "zonda-source svelte-1r0cbwn");
			attr(h3, "class", "zonda-subhead svelte-1r0cbwn");
			attr(button4, "type", "button");
			attr(button4, "aria-pressed", button4_aria_pressed_value = !/*profileReversed*/ ctx[2]);
			attr(button4, "class", "svelte-1r0cbwn");
			toggle_class(button4, "active", !/*profileReversed*/ ctx[2]);
			attr(button5, "type", "button");
			attr(button5, "aria-pressed", /*profileReversed*/ ctx[2]);
			attr(button5, "class", "svelte-1r0cbwn");
			toggle_class(button5, "active", /*profileReversed*/ ctx[2]);
			attr(div5, "class", "zonda-route-direction zonda-segmented svelte-1r0cbwn");
			attr(div5, "role", "group");
			attr(div5, "aria-label", div5_aria_label_value = /*t*/ ctx[7].profileDirectionToggle);
			attr(div6, "class", "zonda-profile-head svelte-1r0cbwn");
			attr(small0, "class", "svelte-1r0cbwn");
			attr(div7, "class", "zonda-gramet svelte-1r0cbwn");
			attr(button7, "class", "zonda-whatis svelte-1r0cbwn");
			attr(button8, "class", "zonda-whatis svelte-1r0cbwn");
			attr(small1, "class", "size-s zonda-foot svelte-1r0cbwn");
			attr(a1, "href", "mailto:fcoramos@gmail.com");
			attr(a1, "class", "svelte-1r0cbwn");
			attr(small2, "class", "size-s zonda-contact svelte-1r0cbwn");
			attr(small3, "class", "size-s zonda-version svelte-1r0cbwn");
			attr(section, "class", "plugin__content zonda-plugin svelte-1r0cbwn");
			toggle_class(section, "minimized", /*panelMinimized*/ ctx[5]);
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append$1(section, div1);
			append$1(div1, button0);
			append$1(button0, t2);
			append$1(div1, t3);
			append$1(div1, button1);
			append$1(button1, t4);
			append$1(section, t5);
			append$1(section, div2);
			append$1(section, t7);
			append$1(section, div4);
			append$1(div4, h2);
			append$1(h2, t8);
			append$1(div4, t9);
			append$1(div4, div3);
			append$1(div3, button2);
			append$1(button2, t10);
			append$1(div3, t11);
			append$1(div3, button3);
			append$1(button3, t12);
			append$1(section, t13);
			append$1(section, p0);
			append$1(p0, t14);
			append$1(section, t15);
			append$1(section, p1);
			append$1(p1, t16);
			append$1(p1, a0);
			append$1(a0, t17);
			append$1(p1, t18);
			append$1(section, t19);
			mount_component(abacochart, section, null);
			append$1(section, t20);
			if (if_block0) if_block0.m(section, null);
			append$1(section, t21);
			append$1(section, div6);
			append$1(div6, h3);
			append$1(h3, t22);
			append$1(div6, t23);
			append$1(div6, div5);
			append$1(div5, button4);
			append$1(button4, t24);
			append$1(div5, t25);
			append$1(div5, button5);
			append$1(button5, t26);
			append$1(section, t27);
			mount_component(crosssection, section, null);
			append$1(section, t28);
			append$1(section, div7);
			append$1(div7, button6);
			append$1(button6, t29);
			append$1(div7, t30);
			append$1(div7, small0);
			append$1(small0, t31);
			append$1(section, t32);
			append$1(section, button7);
			append$1(button7, t33);
			append$1(section, t34);
			append$1(section, button8);
			append$1(button8, t35);
			append$1(section, t36);
			append$1(section, small1);
			append$1(small1, t37);
			append$1(section, t38);
			append$1(section, small2);
			append$1(small2, t39);
			append$1(small2, t40);
			append$1(small2, a1);
			append$1(section, t42);
			append$1(section, small3);
			append$1(small3, t43);
			append$1(small3, t44);
			append$1(small3, t45);
			append$1(section, t46);
			if (if_block1) if_block1.m(section, null);
			append$1(section, t47);
			if (if_block2) if_block2.m(section, null);
			/*section_binding*/ ctx[30](section);
			current = true;

			if (!mounted) {
				dispose = [
					listen(window_1, "keydown", /*handleGlobalKeydown*/ ctx[15]),
					listen(button0, "click", /*togglePanelMinimized*/ ctx[13]),
					listen(button1, "click", /*closePlugin*/ ctx[14]),
					listen(div2, "click", /*click_handler*/ ctx[19]),
					listen(div2, "keydown", /*keydown_handler*/ ctx[20]),
					listen(button2, "click", /*click_handler_1*/ ctx[21]),
					listen(button3, "click", /*click_handler_2*/ ctx[22]),
					listen(button4, "click", /*click_handler_3*/ ctx[24]),
					listen(button5, "click", /*click_handler_4*/ ctx[25]),
					listen(button6, "click", /*openGramet*/ ctx[16]),
					listen(button7, "click", /*click_handler_5*/ ctx[26]),
					listen(button8, "click", /*click_handler_6*/ ctx[27])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if ((!current || dirty[0] & /*panelMinimized*/ 32) && t2_value !== (t2_value = (/*panelMinimized*/ ctx[5] ? '‹' : '›') + "")) set_data(t2, t2_value);

			if (!current || dirty[0] & /*panelMinimized, t*/ 160 && button0_aria_label_value !== (button0_aria_label_value = /*panelMinimized*/ ctx[5]
			? /*t*/ ctx[7].restorePanel
			: /*t*/ ctx[7].minimizePanel)) {
				attr(button0, "aria-label", button0_aria_label_value);
			}

			if (!current || dirty[0] & /*panelMinimized, t*/ 160 && button0_title_value !== (button0_title_value = /*panelMinimized*/ ctx[5]
			? /*t*/ ctx[7].restorePanel
			: /*t*/ ctx[7].minimizePanel)) {
				attr(button0, "title", button0_title_value);
			}

			if (!current || dirty[0] & /*t*/ 128 && button1_aria_label_value !== (button1_aria_label_value = /*t*/ ctx[7].closePlugin)) {
				attr(button1, "aria-label", button1_aria_label_value);
			}

			if (!current || dirty[0] & /*t*/ 128 && button1_title_value !== (button1_title_value = /*t*/ ctx[7].closePlugin)) {
				attr(button1, "title", button1_title_value);
			}

			if (!current || dirty[0] & /*t*/ 128 && div1_aria_label_value !== (div1_aria_label_value = /*t*/ ctx[7].panelControls)) {
				attr(div1, "aria-label", div1_aria_label_value);
			}

			if ((!current || dirty[0] & /*t*/ 128) && t8_value !== (t8_value = /*t*/ ctx[7].heading + "")) set_data(t8, t8_value);

			if (!current || dirty[0] & /*lang*/ 1 && button2_aria_pressed_value !== (button2_aria_pressed_value = /*lang*/ ctx[0] === 'es')) {
				attr(button2, "aria-pressed", button2_aria_pressed_value);
			}

			if (!current || dirty[0] & /*lang*/ 1) {
				toggle_class(button2, "active", /*lang*/ ctx[0] === 'es');
			}

			if (!current || dirty[0] & /*lang*/ 1 && button3_aria_pressed_value !== (button3_aria_pressed_value = /*lang*/ ctx[0] === 'en')) {
				attr(button3, "aria-pressed", button3_aria_pressed_value);
			}

			if (!current || dirty[0] & /*lang*/ 1) {
				toggle_class(button3, "active", /*lang*/ ctx[0] === 'en');
			}

			if ((!current || dirty[0] & /*t*/ 128) && t14_value !== (t14_value = /*t*/ ctx[7].intro + "")) set_data(t14, t14_value);
			if ((!current || dirty[0] & /*t*/ 128) && t16_value !== (t16_value = /*t*/ ctx[7].source.pre + "")) set_data(t16, t16_value);
			if ((!current || dirty[0] & /*t*/ 128) && t17_value !== (t17_value = /*t*/ ctx[7].source.link + "")) set_data(t17, t17_value);

			if (!current || dirty[0] & /*t*/ 128 && a0_href_value !== (a0_href_value = /*t*/ ctx[7].source.url)) {
				attr(a0, "href", a0_href_value);
			}

			if ((!current || dirty[0] & /*t*/ 128) && t18_value !== (t18_value = /*t*/ ctx[7].source.post + "")) set_data(t18, t18_value);
			const abacochart_changes = {};
			if (dirty[0] & /*lang*/ 1) abacochart_changes.lang = /*lang*/ ctx[0];
			abacochart.$set(abacochart_changes);

			if (/*points*/ ctx[6].length) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_2(ctx);
					if_block0.c();
					if_block0.m(section, t21);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if ((!current || dirty[0] & /*profileReversed, t*/ 132) && t22_value !== (t22_value = (/*profileReversed*/ ctx[2]
			? /*t*/ ctx[7].profileHeadingReverse
			: /*t*/ ctx[7].profileHeading) + "")) set_data(t22, t22_value);

			if (!current || dirty[0] & /*profileReversed*/ 4 && button4_aria_pressed_value !== (button4_aria_pressed_value = !/*profileReversed*/ ctx[2])) {
				attr(button4, "aria-pressed", button4_aria_pressed_value);
			}

			if (!current || dirty[0] & /*profileReversed*/ 4) {
				toggle_class(button4, "active", !/*profileReversed*/ ctx[2]);
			}

			if (!current || dirty[0] & /*profileReversed*/ 4) {
				attr(button5, "aria-pressed", /*profileReversed*/ ctx[2]);
			}

			if (!current || dirty[0] & /*profileReversed*/ 4) {
				toggle_class(button5, "active", /*profileReversed*/ ctx[2]);
			}

			if (!current || dirty[0] & /*t*/ 128 && div5_aria_label_value !== (div5_aria_label_value = /*t*/ ctx[7].profileDirectionToggle)) {
				attr(div5, "aria-label", div5_aria_label_value);
			}

			const crosssection_changes = {};
			if (dirty[0] & /*profileReversed*/ 4) crosssection_changes.reversed = /*profileReversed*/ ctx[2];
			if (dirty[0] & /*lang*/ 1) crosssection_changes.lang = /*lang*/ ctx[0];
			crosssection.$set(crosssection_changes);

			if ((!current || dirty[0] & /*profileReversed, t*/ 132) && t29_value !== (t29_value = (/*profileReversed*/ ctx[2]
			? /*t*/ ctx[7].grametBtnReverse
			: /*t*/ ctx[7].grametBtn) + "")) set_data(t29, t29_value);

			if ((!current || dirty[0] & /*t*/ 128) && t31_value !== (t31_value = /*t*/ ctx[7].grametNote + "")) set_data(t31, t31_value);
			if ((!current || dirty[0] & /*t*/ 128) && t33_value !== (t33_value = /*t*/ ctx[7].profileWhatIs + "")) set_data(t33, t33_value);
			if ((!current || dirty[0] & /*t*/ 128) && t35_value !== (t35_value = /*t*/ ctx[7].whatIs + "")) set_data(t35, t35_value);
			if ((!current || dirty[0] & /*t*/ 128) && t37_value !== (t37_value = /*t*/ ctx[7].disclaimer + "")) set_data(t37, t37_value);
			if ((!current || dirty[0] & /*t*/ 128) && t39_value !== (t39_value = /*t*/ ctx[7].contact + "")) set_data(t39, t39_value);
			if ((!current || dirty[0] & /*t*/ 128) && t43_value !== (t43_value = /*t*/ ctx[7].version + "")) set_data(t43, t43_value);

			if (/*showInfo*/ ctx[3]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1(ctx);
					if_block1.c();
					if_block1.m(section, t47);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*showProfileInfo*/ ctx[4]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block(ctx);
					if_block2.c();
					if_block2.m(section, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (!current || dirty[0] & /*panelMinimized*/ 32) {
				toggle_class(section, "minimized", /*panelMinimized*/ ctx[5]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(abacochart.$$.fragment, local);
			transition_in(crosssection.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(abacochart.$$.fragment, local);
			transition_out(crosssection.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(section);
			}

			destroy_component(abacochart);
			if (if_block0) if_block0.d();
			destroy_component(crosssection);
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			/*section_binding*/ ctx[30](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

const crestBearingDeg = 0;
const minimizedBodyClass = 'zonda-panel-is-minimized';
const minimizedHostClass = 'zonda-panel-minimized';

function instance($$self, $$props, $$invalidate) {
	let t;
	const { title, name, version } = config;
	const instanceHost = window;
	const instanceId = (instanceHost.__zondaInstanceSequence ?? 0) + 1;
	instanceHost.__zondaInstanceSequence = instanceId;
	let pluginElement;

	const locations = {
		SCL: { lat: -33.393, lon: -70.786 }, // Aeropuerto Santiago (SCEL)
		MDZ: { lat: -32.831, lon: -68.792 }, // Aeropuerto Mendoza (SAME)
		JuanFernandez: { lat: -33.636, lon: -78.831 }, // Isla Juan Fernández
		
	};

	const ROUTE_FIXES = [
		{
			name: 'ASIMO',
			lat: -31.883333,
			lon: -70.316667
		},
		{
			name: 'GUVOL', // 31 53'00"S 70 19'00"W
			lat: -32.375,
			lon: -70.225
		},
		{
			name: 'UMKAL', // 32 22'30"S 70 13'30"W
			lat: -32.883333,
			lon: -70
		},
		{
			name: 'NEBEG', // 32 53'00"S 70 00'00"W
			lat: -33.8,
			lon: -69.9
		},
		{
			name: 'ALBAL', // 33 48'00"S 69 54'00"W
			lat: -34.183333,
			lon: -69.816667
		},
		{
			name: 'ANKON', // 34 11'00"S 69 49'00"W
			lat: -35.2,
			lon: -70.5
		}
	]; // 35 12.0'S 70 30.0'W

	const ROUTE_AIRPORTS = [{ name: 'SCL', ...locations.SCL }, { name: 'MDZ', ...locations.MDZ }];
	let fixMarkers = [];
	const markerHost = window;

	const removeFixMarkers = markers => {
		for (const marker of markers) {
			try {
				map$1.removeLayer(marker);
			} catch {
				
			} /* La capa puede haber sido retirada ya por Windy. */
		}
	};

	const addFixMarkers = () => {
		try {
			const L = window.L;
			if (!L || !map$1) return;

			// Windy puede mantener el panel anterior en caché al volver al menú. Retirar
			// cualquier juego previo evita duplicados al reabrir el plugin en esa situación.
			if (markerHost.__zondaRouteMarkers) {
				removeFixMarkers(markerHost.__zondaRouteMarkers);
			}

			fixMarkers = [];

			for (const f of ROUTE_FIXES) {
				if (f.lat == null || f.lon == null) continue;

				const icon = L.divIcon({
					className: 'zonda-fix',
					html: '<div style="display:flex;flex-direction:column;align-items:center;pointer-events:none;">' + '<svg width="16" height="14" viewBox="0 0 16 14">' + '<path d="M8 1 L15 13 L1 13 Z" fill="rgba(255,255,255,0.92)" ' + 'stroke="#000" stroke-width="1.6" stroke-linejoin="round"/></svg>' + '<span style="font:bold 11px/1.1 sans-serif;color:#fff;' + 'text-shadow:0 0 3px #000,0 0 3px #000,0 1px 2px #000;margin-top:1px;">' + f.name + '</span></div>',
					iconSize: [64, 28],
					iconAnchor: [32, 8], // centro del triangulo sobre la coordenada del fijo
					
				});

				fixMarkers.push(L.marker([f.lat, f.lon], { icon, interactive: false }).addTo(map$1));
			}

			for (const airport of ROUTE_AIRPORTS) {
				const icon = L.divIcon({
					className: 'zonda-airport',
					html: '<div style="display:flex;flex-direction:column;align-items:center;pointer-events:none;">' + '<svg width="16" height="16" viewBox="0 0 16 16">' + '<circle cx="8" cy="8" r="6" fill="rgba(255,255,255,0.2)" ' + 'stroke="#fff" stroke-width="2"/></svg>' + '<span style="font:bold 11px/1.1 sans-serif;color:#fff;' + 'text-shadow:0 0 3px #000,0 0 3px #000,0 1px 2px #000;margin-top:1px;">' + airport.name + '</span></div>',
					iconSize: [64, 30],
					iconAnchor: [32, 8], // centro del circulo sobre el aeropuerto
					
				});

				fixMarkers.push(L.marker([airport.lat, airport.lon], { icon, interactive: false }).addTo(map$1));
			}

			markerHost.__zondaRouteMarkers = fixMarkers;
			const routeCoordinates = [];

			for (const f of ROUTE_FIXES) {
				if (f.lat != null && f.lon != null) routeCoordinates.push([f.lat, f.lon]);
			}

			for (const airport of ROUTE_AIRPORTS) {
				routeCoordinates.push([airport.lat, airport.lon]);
			}

			const latitudes = routeCoordinates.map(([lat]) => lat);
			const longitudes = routeCoordinates.map(([,lon]) => lon);
			const viewMarginDeg = 0.45;

			routeCoordinates.push(
				[
					Math.min(...latitudes) - viewMarginDeg,
					Math.min(...longitudes) - viewMarginDeg
				],
				[
					Math.max(...latitudes) + viewMarginDeg,
					Math.max(...longitudes) + viewMarginDeg
				]
			);

			const routeMap = map$1;

			routeMap.fitBounds?.(routeCoordinates, {
				padding: [48, 48],
				maxZoom: 7,
				animate: false
			});
		} catch(err) {
			console.error('[zonda] fijos en mapa:', err);
		}
	};

	const handleActiveInstance = event => {
		if (event.detail === instanceId) return;
		$$invalidate(5, panelMinimized = false);
		syncPanelState();
		$$invalidate(1, pluginElement.style.display = 'none', pluginElement);
		removeFixMarkers(fixMarkers);
	};

	onMount(() => {
		window.addEventListener(PLUGIN_ACTIVE_EVENT, handleActiveInstance);
		window.dispatchEvent(new CustomEvent(PLUGIN_ACTIVE_EVENT, { detail: instanceId }));
		addFixMarkers();
	});

	onDestroy(() => {
		window.removeEventListener(PLUGIN_ACTIVE_EVENT, handleActiveInstance);
		$$invalidate(5, panelMinimized = false);
		syncPanelState();
		removeFixMarkers(fixMarkers);

		if (markerHost.__zondaRouteMarkers === fixMarkers) {
			delete markerHost.__zondaRouteMarkers;
		}

		fixMarkers = [];
	});

	let lang = 'es';
	let profileReversed = false;
	let showInfo = false;
	let showProfileInfo = false;
	let panelMinimized = false;

	const syncPanelState = () => {
		pluginElement?.parentElement?.classList.toggle(minimizedHostClass, panelMinimized);
		document.body.classList.toggle(minimizedBodyClass, panelMinimized);
	};

	const togglePanelMinimized = () => {
		$$invalidate(5, panelMinimized = !panelMinimized);
		syncPanelState();
	};

	const closePlugin = () => {
		$$invalidate(5, panelMinimized = false);
		syncPanelState();
		bcast.emit('rqstClose', name);
	};

	const handleGlobalKeydown = event => {
		if (event.key !== 'Escape') return;
		$$invalidate(3, showInfo = false);
		$$invalidate(4, showProfileInfo = false);
	};

	/** Abre el GRAMET de Ogimet (GFS) para SCEL-SAME, con tref = instante del timeline. */
	const openGramet = () => {
		const ts = store.get('timestamp');
		const tref = Math.floor(ts / 1000);
		const route = profileReversed ? 'same+scel' : 'scel+same';
		window.open(`https://www.ogimet.com/display_gramet.php?icao=${route}&hini=0&tref=${tref}&hfin=0&fl=250&enviar=Enviar`, '_blank', 'noopener');
	};

	let points = [];
	const diagOf = p => classify(p.crossWindKt, p.dPressure);

	const DIAG_COLOR = {
		none: '#5BB8E8',
		light: '#FFD400',
		strong: '#E8302A'
	};

	const T = {
		es: {
			panelControls: 'Controles de la extensión',
			minimizePanel: 'Minimizar hacia la derecha',
			restorePanel: 'Restaurar la extensión',
			closePlugin: 'Cerrar la extensión',
			contact: 'Contacto',
			version: 'Versión',
			heading: 'Ábaco de Harrison — Viento Zonda',
			intro: 'Diagnóstico de onda de montaña sobre los Andes centrales combinando la ' + 'diferencia de QNH modelado SCEL−SAME con la componente de viento E–O (zonal) en ' + '500 hPa (~FL180) sobre el archipiélago Juan Fernández. Hasta 6 puntos muestran la ' + 'evolución −6 h / ahora / +6 h / +12 h / +18 h / +24 h respecto al instante ' + 'seleccionado en la línea de tiempo.',
			source: {
				pre: 'La ruta Santiago–Mendoza es la ',
				link: 'ruta aérea más turbulenta del mundo',
				post: ' (ranking Turbli 2025).',
				url: 'https://turbli.com/historical-data/most-turbulent-flight-routes-of-2025/'
			},
			whatIs: '¿Qué es el Ábaco de Harrison?',
			profileHeading: 'Perfil vertical Santiago → Mendoza',
			profileHeadingReverse: 'Perfil vertical Mendoza → Santiago',
			profileDirectionToggle: 'Invertir el sentido del perfil vertical',
			grametBtn: 'Abrir GRAMET SCEL→SAME en Ogimet (GFS)',
			grametBtnReverse: 'Abrir GRAMET SAME→SCEL en Ogimet (GFS)',
			grametNote: 'Se abre en una pestaña nueva, con la hora del timeline como inicio. Producto de ' + 'Ogimet basado en GFS: puede diferir del ECMWF usado en este plugin.',
			profileWhatIs: 'ⓘ ¿Qué muestra este perfil y en qué se basa?',
			profileInfo: {
				title: 'Perfil vertical SCL → MDZ: contenido y base técnica',
				body: [
					'Corte vertical a lo largo de la línea SCL–MDZ, muestreado en 14 columnas con ' + '(interpolación lineal entre columnas para el campo continuo) ' + 'datos ECMWF de Windy para el instante seleccionado en la línea de tiempo. ' + 'Eje vertical en cientos de pies (hFt) de altitud geopotencial: no es ' + 'estrictamente nivel de vuelo (altitud-presión), aunque a estos niveles la ' + 'diferencia es pequeña. Terreno: geopotencial de superficie del modelo ' + '(orografía suavizada; no resuelve la cresta real). Nubes: humedad relativa ' + 'media de capa (opacidad ∝ HR entre 70 y 100 %; no es fracción nubosa del ' + 'modelo). Precipitación: precipitación del pronóstico puntual (mm por paso), ' + 'trazada desde la base nubosa. Isoterma 0 °C: línea roja discontinua, ' + 'interpolada de la temperatura por nivel (referencia de engelamiento). ' + 'Tropopausa: línea oliva discontinua, aproximación térmica de la OMM (1957) ' + '— primer nivel donde el gradiente cae a ≤ 2 K/km y se mantiene ~2 km — ' + 'calculada sobre capas gruesas (precisión del orden de ±1 km).',
					'Engelamiento (proxy derivado, punteado celeste): se marca donde hay nube ' + '(HR ≥ 70 %) y la temperatura media de la capa está entre 0 y −20 °C, el ' + 'rango donde se concentra el agua líquida sobreenfriada (NWS; FAA AC 00-6B: ' + 'casi todo el engelamiento ocurre entre 0 y −20 °C, con máximo entre −8 y ' + '−12 °C). La API de datos de Windy no expone pronóstico de engelamiento por ' + 'niveles, así que esto es un diagnóstico derivado: no modela SLD / llovizna ' + 'engelante (posible bajo la base nubosa) ni gotas sobreenfriadas en Cb hasta ' + '−40 °C, y no sustituye SIGMET/AIRMET.',
					'Turbulencia — criterios por capa (niveles 1000–150 hPa; las capas bajo el ' + 'terreno del modelo se descartan): ' + '(1) Estabilidad estática: N² = (g/θ)(Δθ/Δz); N² < 0 → inestabilidad ' + 'convectiva → fuerte. ' + '(2) Inestabilidad dinámica (Kelvin–Helmholtz): número de Richardson del ' + 'gradiente, Ri = N²/|ΔV/Δz|². Ri < 0,25 → dinámicamente inestable ' + '(valor crítico del AMS Glossary; condición necesaria de Miles 1961 / ' + 'Howard 1961) → fuerte. 0,25 ≤ Ri < 1 → ligera, por la histéresis ' + 'documentada (la turbulencia ya formada puede persistir hasta Ri ≈ 1). ' + 'Advertencia: el valor crítico 0,25 aplica a gradientes locales; promediado ' + 'en capas de 0,7–2 km el Ri queda sesgado al alza, así que el diagnóstico ' + 'es conservador. ' + '(3) Nivel crítico: |U| < 2 m/s por encima del nivel de cresta con ' + 'forzamiento de onda abajo → absorción/rompimiento de onda → fuerte.',
					'Número de Scorer: ℓ²(z) = N²/U² − (1/U)(d²U/dz²), con U = componente zonal ' + '(perpendicular a una cordillera N–S) y el término de curvatura calculado ' + 'con diferencias centradas en los niveles interiores. Se usa el criterio ' + 'original de onda atrapada de dos capas (Scorer 1949, ec. 17): ' + 'ℓ₁² − ℓ₂² > π²/(4h²), con h la profundidad de la capa inferior sobre el ' + 'terreno local y ℓ₁², ℓ₂² promediados por espesor bajo y sobre la interfase. ' + 'Donde se cumple —y el forzamiento zonal en nivel de cresta (700–600 hPa) es ' + '≥ 13 m/s (~25 kt)— se dibuja la interfase de atrapamiento (línea discontinua ' + 'magenta) y la capa inferior se marca al menos como ligera (zona de onda ' + 'atrapada / rotores); el análisis se limita a capas bajo la tropopausa. ' + 'Magnitudes típicas de ℓ: ~5×10⁻⁴ m⁻¹, rara vez ' + '> 1×10⁻³ (EUMETSAT/SatManu); longitudes de onda de resonancia usuales ' + '5–25 km (AMS).',
					'Limitaciones: producto heurístico derivado de un modelo global — no resuelve ' + 'explícitamente el rompimiento de onda ni los rotores; el umbral de ~25 kt ' + 'es una regla operativa de pronóstico, no un resultado teórico; se asume ' + 'temperatura en K y viento en m/s en el meteograma (conversión defensiva ' + 'si la temperatura llegara en °C).'
				],
				refsTitle: 'Referencias',
				refs: [
					{
						label: 'Scorer, R.S. (1949): Theory of waves in the lee of mountains. Q. J. R. Meteorol. Soc., 75, 41–56 (ecs. 13 y 17)',
						url: 'https://rmets.onlinelibrary.wiley.com/doi/10.1002/qj.49707532308'
					},
					{
						label: 'AMS Glossary of Meteorology — Scorer parameter',
						url: 'https://glossary.ametsoc.org/wiki/Scorer_parameter'
					},
					{
						label: 'AMS Glossary of Meteorology — Gradient Richardson number',
						url: 'https://glossary.ametsoc.org/wiki/Gradient_richardson_number'
					},
					{
						label: 'AMS Glossary of Meteorology — Critical Richardson number',
						url: 'https://glossary.ametsoc.org/wiki/Critical_richardson_number'
					},
					{
						label: 'AMS Glossary of Meteorology — Tropopause (definición térmica OMM 1957)',
						url: 'https://glossary.ametsoc.org/wiki/tropopause/'
					},
					{
						label: 'NWS — Icing Hazards (agua sobreenfriada predominante entre 0 y −20 °C)',
						url: 'https://www.weather.gov/source/zhu/ZHU_Training_Page/icing_stuff/icing/icing.htm'
					},
					{
						label: 'SKYbrary — In-Flight Icing (sobreenfriamiento hasta −40 °C; SLD en Cb)',
						url: 'https://skybrary.aero/articles/flight-icing'
					},
					{
						label: 'EUMETSAT/SatManu — Lee cloudiness: meteorological physical background',
						url: 'https://resources.eumetrain.org/satmanu/CMs/LeeCl/navmenu.php?page=2.0.0'
					}
				],
				note: 'Herramienta de apoyo heurística; no sustituye SIGMET/AIRMET, cartas de tiempo ' + 'significativo ni el criterio del pronosticador o del despacho.'
			},
			disclaimer: 'Modelo: ECMWF; QNH derivado, no observado. Herramienta de apoyo; no reemplaza los productos oficiales ni ' + 'el criterio del pronosticador.',
			th: {
				time: 'Instante',
				hpa: 'hPa',
				wind: 'Viento',
				diag: 'Diagnóstico'
			},
			diag: {
				none: 'No hay onda',
				light: 'Onda ligera',
				strong: 'Onda mod/fuerte'
			},
			info: {
				title: '¿Qué es el Ábaco de Harrison?',
				body: [
					'Es un diagrama empírico (ábaco o nomograma) usado en aviación para anticipar ' + 'la onda de montaña y la turbulencia asociada al cruce de los Andes centrales ' + 'entre Santiago (Chile) y Mendoza (Argentina), uno de los cruces más exigentes ' + 'del mundo.',
					'Se lee cruzando dos variables. En el eje horizontal, la diferencia de presión ' + '(QNH) entre Santiago y Mendoza, que refleja el forzamiento del flujo a través ' + 'de la cordillera. En el eje vertical, la intensidad del viento en torno a los ' + '18.000 ft (~500 hPa, nivel de vuelo FL180). El punto donde se cruzan cae en una ' + 'zona de color: azul (sin onda), amarillo (onda ligera) y rojo (onda moderada a fuerte).',
					'Aquí se grafican seis instantes (−6 h, ahora, +6 h, +12 h, +18 h, +24 h) respecto al ' + 'momento elegido en la línea de tiempo, de modo que la trayectoria indica si la ' + 'situación se agrava o se atenúa.',
					'Como regla rápida asociada al ábaco, suele haber riesgo de turbulencia cuando la ' + 'presión (QNH) en Santiago supera a la de Mendoza en torno a 8–12 hPa, o cuando ' + 'Mendoza está unos 5 °C o más cálida que Santiago.'
				],
				note: 'Es una herramienta heurística de apoyo; no reemplaza los productos oficiales de ' + 'pronóstico ni el criterio del despacho o del pronosticador.'
			}
		},
		en: {
			panelControls: 'Plugin controls',
			minimizePanel: 'Minimize to the right',
			restorePanel: 'Restore plugin',
			closePlugin: 'Close plugin',
			contact: 'Contact',
			version: 'Version',
			heading: 'Harrison Abacus — Zonda Wind',
			intro: 'Mountain-wave diagnosis over the central Andes combining the model-derived SCEL−SAME QNH ' + 'difference with the E–W (zonal) wind component at 500 hPa (~FL180) over the ' + 'Juan Fernández archipelago. Up to 6 points show the −6 h / now / +6 h / +12 h / ' + '+18 h / +24 h evolution around the instant selected on the timeline.',
			source: {
				pre: 'The Santiago–Mendoza route is the ',
				link: 'most turbulent flight route in the world',
				post: ' (Turbli 2025 ranking).',
				url: 'https://turbli.com/historical-data/most-turbulent-flight-routes-of-2025/'
			},
			whatIs: 'What is the Harrison Abacus?',
			profileHeading: 'Vertical profile Santiago → Mendoza',
			profileHeadingReverse: 'Vertical profile Mendoza → Santiago',
			profileDirectionToggle: 'Reverse the vertical profile direction',
			grametBtn: 'Open SCEL→SAME GRAMET on Ogimet (GFS)',
			grametBtnReverse: 'Open SAME→SCEL GRAMET on Ogimet (GFS)',
			grametNote: 'Opens in a new tab, starting at the timeline instant. Ogimet product based on ' + 'GFS: it may differ from the ECMWF data used in this plugin.',
			profileWhatIs: 'ⓘ What does this profile show and what is it based on?',
			profileInfo: {
				title: 'SCL → MDZ vertical profile: content and technical basis',
				body: [
					'Vertical cross-section along the SCL–MDZ line, sampled at 14 columns from ' + '(linear interpolation between columns for the continuous field) ' + "Windy's ECMWF data for the instant selected on the timeline. Vertical axis " + 'in hundreds of feet (hFt) of geopotential altitude: not strictly flight ' + 'level (pressure altitude), though the difference is small at these levels. ' + 'Terrain: model surface geopotential (smoothed orography; the real crest is ' + 'not resolved). Clouds: layer-mean relative humidity (opacity ∝ RH between ' + '70 and 100%; not a model cloud fraction). Precipitation: point-forecast ' + 'precipitation (mm per step), drawn from cloud base. 0 °C isotherm: dashed ' + 'red line interpolated from per-level temperature (icing reference). ' + 'Tropopause: dashed olive line, WMO (1957) thermal approximation — lowest ' + 'level where the lapse rate drops to ≤ 2 K/km and holds for ~2 km — ' + 'computed over thick layers (accuracy on the order of ±1 km).',
					'Icing (derived proxy, cyan dots): flagged where there is cloud (RH ≥ 70%) ' + 'and the layer-mean temperature is between 0 and −20 °C, the range where ' + 'supercooled liquid water concentrates (NWS; FAA AC 00-6B: almost all icing ' + 'occurs between 0 and −20 °C, peaking between −8 and −12 °C). Windy\'s data ' + 'API does not expose a level-resolved icing forecast, so this is a derived ' + 'diagnostic: it does not model SLD / freezing drizzle (possible below cloud ' + 'base) nor supercooled droplets in Cb down to −40 °C, and it does not ' + 'replace SIGMET/AIRMET.',
					'Turbulence — per-layer criteria (1000–150 hPa levels; layers below the model ' + 'terrain are discarded): ' + '(1) Static stability: N² = (g/θ)(Δθ/Δz); N² < 0 → convective instability ' + '→ strong. ' + '(2) Dynamic (Kelvin–Helmholtz) instability: gradient Richardson number, ' + 'Ri = N²/|ΔV/Δz|². Ri < 0.25 → dynamically unstable (AMS Glossary critical ' + 'value; Miles 1961 / Howard 1961 necessary condition) → strong. ' + '0.25 ≤ Ri < 1 → light, per the documented hysteresis (existing turbulence ' + 'can persist up to Ri ≈ 1). Caveat: the 0.25 critical value applies to ' + 'local gradients; averaged over 0.7–2 km layers the resolved Ri is biased ' + 'high, so the diagnosis is conservative. ' + '(3) Critical level: |U| < 2 m/s above crest level with wave forcing below ' + '→ wave absorption/breaking → strong.',
					'Scorer parameter: ℓ²(z) = N²/U² − (1/U)(d²U/dz²), with U the zonal component ' + '(perpendicular to a N–S range) and the curvature term computed with ' + 'centred differences at interior levels. The original two-layer trapped ' + 'lee-wave criterion is used (Scorer 1949, eq. 17): ℓ₁² − ℓ₂² > π²/(4h²), ' + 'with h the lower-layer depth above local terrain and ℓ₁², ℓ₂² ' + 'thickness-weighted below and above each candidate interface. Where it is ' + 'met — and the zonal crest-level forcing (700–600 hPa) is ≥ 13 m/s ' + '(~25 kt) — the trapping interface is drawn (dashed magenta line) and the ' + 'layer below is flagged at least light (trapped-wave / rotor zone); the analysis is restricted to layers below the tropopause. ' + 'Typical ℓ magnitudes: ~5×10⁻⁴ m⁻¹, rarely > 1×10⁻³ (EUMETSAT/SatManu); ' + 'usual resonant wavelengths 5–25 km (AMS).',
					'Limitations: heuristic product derived from a global model — it does not ' + 'explicitly resolve wave breaking or rotors; the ~25 kt threshold is an ' + 'operational forecasting rule, not a theoretical result; meteogram ' + 'temperature is assumed in K and wind in m/s (defensive conversion if ' + 'temperature arrived in °C).'
				],
				refsTitle: 'References',
				refs: [
					{
						label: 'Scorer, R.S. (1949): Theory of waves in the lee of mountains. Q. J. R. Meteorol. Soc., 75, 41–56 (eqs. 13 and 17)',
						url: 'https://rmets.onlinelibrary.wiley.com/doi/10.1002/qj.49707532308'
					},
					{
						label: 'AMS Glossary of Meteorology — Scorer parameter',
						url: 'https://glossary.ametsoc.org/wiki/Scorer_parameter'
					},
					{
						label: 'AMS Glossary of Meteorology — Gradient Richardson number',
						url: 'https://glossary.ametsoc.org/wiki/Gradient_richardson_number'
					},
					{
						label: 'AMS Glossary of Meteorology — Critical Richardson number',
						url: 'https://glossary.ametsoc.org/wiki/Critical_richardson_number'
					},
					{
						label: 'EUMETSAT/SatManu — Lee cloudiness: meteorological physical background',
						url: 'https://resources.eumetrain.org/satmanu/CMs/LeeCl/navmenu.php?page=2.0.0'
					}
				],
				note: 'Heuristic support tool; it does not replace SIGMET/AIRMET, significant ' + "weather charts, or the forecaster's / dispatcher's judgment."
			},
			disclaimer: 'Model: ECMWF; derived, not observed QNH. Support tool; it does not replace official products or the ' + "forecaster's judgment.",
			th: {
				time: 'Time',
				hpa: 'hPa',
				wind: 'Wind',
				diag: 'Diagnosis'
			},
			diag: {
				none: 'No wave',
				light: 'Light wave',
				strong: 'Mod/strong wave'
			},
			info: {
				title: 'What is the Harrison Abacus?',
				body: [
					'It is an empirical chart (abacus or nomogram) used in aviation to anticipate ' + 'mountain waves and the turbulence associated with crossing the central Andes ' + 'between Santiago (Chile) and Mendoza (Argentina), one of the most demanding ' + 'crossings in the world.',
					'It is read by crossing two variables. On the horizontal axis, the pressure ' + '(QNH) difference between Santiago and Mendoza, which reflects the forcing of the ' + 'flow across the range. On the vertical axis, the wind intensity around ' + '18,000 ft (~500 hPa, flight level FL180). Where they cross falls in a coloured ' + 'zone: blue (no wave), yellow (light wave) and red (moderate to strong wave).',
					'Six instants are plotted here (−6 h, now, +6 h, +12 h, +18 h, +24 h) relative to the ' + 'moment chosen on the timeline, so the path shows whether the situation is ' + 'worsening or easing.',
					'As a quick rule tied to the abacus, turbulence risk tends to appear when the ' + 'pressure (QNH) in Santiago exceeds that of Mendoza by about 8–12 hPa, or when ' + 'Mendoza is around 5 °C or more warmer than Santiago.'
				],
				note: 'It is a heuristic support tool; it does not replace official forecast products ' + 'or the judgment of dispatch or the forecaster.'
			}
		}
	};

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	const keydown_handler = event => event.key === 'Enter' && bcast.emit('rqstOpen', 'menu');
	const click_handler_1 = () => $$invalidate(0, lang = 'es');
	const click_handler_2 = () => $$invalidate(0, lang = 'en');
	const points_handler = e => $$invalidate(6, points = e.detail);
	const click_handler_3 = () => $$invalidate(2, profileReversed = false);
	const click_handler_4 = () => $$invalidate(2, profileReversed = true);
	const click_handler_5 = () => $$invalidate(4, showProfileInfo = true);
	const click_handler_6 = () => $$invalidate(3, showInfo = true);
	const click_handler_7 = () => $$invalidate(3, showInfo = false);
	const click_handler_8 = () => $$invalidate(4, showProfileInfo = false);

	function section_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			pluginElement = $$value;
			$$invalidate(1, pluginElement);
		});
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*lang*/ 1) {
			$$invalidate(7, t = T[lang]);
		}
	};

	return [
		lang,
		pluginElement,
		profileReversed,
		showInfo,
		showProfileInfo,
		panelMinimized,
		points,
		t,
		title,
		name,
		version,
		instanceId,
		locations,
		togglePanelMinimized,
		closePlugin,
		handleGlobalKeydown,
		openGramet,
		diagOf,
		DIAG_COLOR,
		click_handler,
		keydown_handler,
		click_handler_1,
		click_handler_2,
		points_handler,
		click_handler_3,
		click_handler_4,
		click_handler_5,
		click_handler_6,
		click_handler_7,
		click_handler_8,
		section_binding
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init$1(this, options, instance, create_fragment, safe_not_equal, {}, add_css, [-1, -1]);
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
