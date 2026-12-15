const __pluginConfig =  {
  "name": "windy-plugin-alpine-planner",
  "version": "1.0.0",
  "icon": "⛰️",
  "title": "Alpine planner",
  "description": "Planning tools for the mountains: temperature minimum/maximum over a period and at real terrain height, and terrain masks by elevation or freezing level.",
  "author": "Tomas Mazak",
  "repository": "https://github.com/tomas-mazak/windy-plugin-alpine-planner",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "private": false,
  "built": 1794380967831,
  "builtReadable": "2026-11-11T07:09:27.831Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import { isMobileOrTablet, isMobile } from '@windy/rootScope';
const { isMobileOrTablet, isMobile } = W.rootScope;

// transformCode: import { map, isGlobeActive, layerOrder } from '@windy/map';
const { map, isGlobeActive, layerOrder } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import renderers from '@windy/renderers';
const renderers = W.renderers;

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import overlays from '@windy/overlays';
const overlays = W.overlays;

// transformCode: import { emitter } from '@windy/picker';
const { emitter } = W.picker;

// transformCode: import * as format from '@windy/format';
const format = W.format;

// transformCode: import { t } from '@windy/trans';
const { t } = W.trans;

// transformCode: import { addTileAuthParams } from '@windy/authParams';
const { addTileAuthParams } = W.authParams;

// transformCode: import products from '@windy/products';
const products = W.products;

// transformCode: import { hasAny } from '@windy/subscription';
const { hasAny } = W.subscription;

// transformCode: import { grayMapZoomEnd } from '@windy/baseMap';
const { grayMapZoomEnd } = W.baseMap;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;

// transformCode: import { createFullRenderingParams, getDataZoom } from '@windy/renderUtils';
const { createFullRenderingParams, getDataZoom } = W.renderUtils;

// transformCode: import colors from '@windy/colors';
const colors = W.colors;


/** @returns {void} */
function noop() {}

/**
 * @template T
 * @template S
 * @param {T} tar
 * @param {S} src
 * @returns {T & S}
 */
function assign(tar, src) {
	// @ts-ignore
	for (const k in src) tar[k] = src[k];
	return /** @type {T & S} */ (tar);
}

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

function create_slot(definition, ctx, $$scope, fn) {
	if (definition) {
		const slot_ctx = get_slot_context(definition, ctx, $$scope, fn);
		return definition[0](slot_ctx);
	}
}

function get_slot_context(definition, ctx, $$scope, fn) {
	return definition[1] && fn ? assign($$scope.ctx.slice(), definition[1](fn(ctx))) : $$scope.ctx;
}

function get_slot_changes(definition, $$scope, dirty, fn) {
	if (definition[2] && fn) ;
	return $$scope.dirty;
}

/** @returns {void} */
function update_slot_base(
	slot,
	slot_definition,
	ctx,
	$$scope,
	slot_changes,
	get_slot_context_fn
) {
	if (slot_changes) {
		const slot_context = get_slot_context(slot_definition, ctx, $$scope, get_slot_context_fn);
		slot.p(slot_context, slot_changes);
	}
}

/** @returns {any[] | -1} */
function get_all_dirty_from_scope($$scope) {
	if ($$scope.ctx.length > 32) {
		const dirty = [];
		const length = $$scope.ctx.length / 32;
		for (let i = 0; i < length; i++) {
			dirty[i] = -1;
		}
		return dirty;
	}
	return -1;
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
function prevent_default(fn) {
	return function (event) {
		event.preventDefault();
		// @ts-ignore
		return fn.call(this, event);
	};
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

/** @returns {Promise<void>} */
function tick() {
	schedule_update();
	return resolved_promise;
}

/** @returns {void} */
function add_render_callback(fn) {
	render_callbacks.push(fn);
}

/** @returns {void} */
function add_flush_callback(fn) {
	flush_callbacks.push(fn);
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
				update$1(component.$$);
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
function update$1($$) {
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
function bind(component, name, callback) {
	const index = component.$$.props[name];
	if (index !== undefined) {
		component.$$.bound[index] = callback;
		callback(component.$$.ctx[index]);
	}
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

// Standard Web Mercator helpers, normalised to [0,1] world units with y
// growing southward -- the same convention XYZ tile x/y use.
function mercatorX(lng) {
    return (lng + 180) / 360;
}
function mercatorY(lat) {
    const rad = lat * Math.PI / 180;
    return (1 - Math.log(Math.tan(Math.PI / 4 + rad / 2)) / Math.PI) / 2;
}
function tileXYToLngLat(x, y, z) {
    const n = 2 ** z;
    const lng = x / n * 360 - 180;
    const yFrac = y / n;
    const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * yFrac))) * 180 / Math.PI;
    return {
        lng,
        lat
    };
}

// Fetches and decodes a Windy `/im/v3.0`-format tile (257 × 265 px: an 8-row header,
// then 257 × 257 nodes). Framework-free: no MapLibre/Windy dependency, so the
// pure modules and their unit tests can use it.
const HEADER_ROWS = 8;
const GRID_SIZE = 257;
async function fetchWindyTile(url, format, signal) {
    const resp = await fetch(url, {
        signal
    });
    if (!resp.ok) {
        throw new Error(`fetch ${url}: HTTP ${resp.status}`);
    }
    const blob = await resp.blob();
    // colorSpaceConversion/premultiplyAlpha 'none': the browser must not touch
    // our raw byte values.
    const bitmap = await createImageBitmap(blob, {
        colorSpaceConversion: 'none',
        premultiplyAlpha: 'none'
    });
    const { width, height } = bitmap;
    const canvas = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(width, height) : Object.assign(document.createElement('canvas'), {
        width,
        height
    });
    const ctx = canvas.getContext('2d', {
        willReadFrequently: true
    });
    if (!ctx) {
        throw new Error('failed to create 2d canvas context');
    }
    ctx.drawImage(bitmap, 0, 0);
    const { data } = ctx.getImageData(0, 0, width, height); // RGBA Uint8ClampedArray
    const header = decodeHeader(data, width);
    const grid = new Uint8Array(GRID_SIZE * GRID_SIZE);
    const mask = new Uint8Array(GRID_SIZE * GRID_SIZE);
    for(let row = 0; row < GRID_SIZE; row++){
        const srcRow = HEADER_ROWS + row;
        let srcIdx = srcRow * width * 4;
        let dstIdx = row * GRID_SIZE;
        for(let col = 0; col < GRID_SIZE; col++, srcIdx += 4, dstIdx++){
            grid[dstIdx] = data[srcIdx];
            mask[dstIdx] = format === 'png' ? data[srcIdx + 3] < 128 ? 255 : 0 : data[srcIdx + 2];
        }
    }
    return {
        header,
        grid,
        mask,
        url: resp.url
    };
}
// Decoded values, NaN where there's no data (masked, or a non-finite header). A null mask has no nodata (step tiles).
// Algorithm: docs/freezing-mask-algorithm.md §2, docs/forecast-layer-algorithm.md §1.1
function windyTileValues({ header, grid, mask }) {
    const values = new Float32Array(grid.length);
    const valid = Number.isFinite(header.min) && Number.isFinite(header.step);
    for(let i = 0; i < grid.length; i++){
        values[i] = valid && !(mask && mask[i] >= 128) ? header.min + header.step * grid[i] : NaN;
    }
    return values;
}
// A tile entirely outside a regional model's domain may decode to a +-inf header.
// Decodes the header exactly as Windy does: byte i
// is read from the flat-coloured block at row 4, column 4*i+2, split back out
// of the coarse R/G/B steps the encoder used, then the 28 bytes are
// reassembled as 7 little-endian float32s.
function decodeHeader(data, width) {
    const bytes = new Uint8Array(28);
    for(let i = 0; i < 28; i++){
        const idx = (4 * width + 4 * i + 2) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const byte = (Math.round(r / 64) << 6) + (Math.round(g / 16) << 2) + Math.round(b / 64);
        bytes[i] = byte & 0xff;
    }
    const view = new DataView(bytes.buffer);
    const f = [];
    for(let i = 0; i < 7; i++){
        f.push(view.getFloat32(i * 4, true));
    }
    return {
        min: f[0],
        step: (f[1] - f[0]) / 255
    };
}

// Step tiles: Windy's lossless PNG of one field for one step and data tile (the forecast layer: temp-surface, with the
// correction also temp-<L> and gh-<L>, docs/forecast-layer-algorithm.md §1.2; the isotherm mask's window: deg0-surface,
// with the correction the same fields, docs/freezing-mask-algorithm.md §6.3), fetched by one request scheduler shared by
// both features and kept as raw bytes in a session LRU. A window change then re-folds from memory and fetches only the
// missing steps.
const MAX_IN_FLIGHT = 8;
// A byte budget: step tiles are ≈ 70 kB (bytes, plus the mask only where there's nodata), and with the lapse rate
// correction a step needs the pressure levels too.
const CACHE_BYTES = (isMobileOrTablet ? 64 : 160) * 1e6;
const ATTEMPTS = 2; // a failed request is retried once
const cache$1 = new Map();
let cacheBytes = 0;
const requests = new Map(); // queued (abort null) and in flight
let inFlight = 0;
const counts = {
    done: 0,
    failed: 0,
    aborted: 0
};
const logged = new Set();
const tileBytes = (tile)=>tile.grid.length + (tile.mask?.length ?? 0);
function cacheTile(url, tile) {
    const old = cache$1.get(url);
    if (old) {
        cache$1.delete(url);
        cacheBytes -= tileBytes(old);
    }
    cache$1.set(url, tile);
    cacheBytes += tileBytes(tile);
    while(cacheBytes > CACHE_BYTES && cache$1.size > 1){
        const [oldestUrl, oldest] = cache$1.entries().next().value;
        cache$1.delete(oldestUrl);
        cacheBytes -= tileBytes(oldest);
    }
}
// A cached step tile (most recently used from now on), or undefined.
function cachedStepTile(url) {
    const tile = cache$1.get(url);
    if (tile) {
        cache$1.delete(url);
        cache$1.set(url, tile);
    }
    return tile;
}
// Requests a step tile; returns the cancel function. A cached tile is delivered at once. Users of the same URL share
// one fetch, which is aborted when its last user cancels; a fetch someone still wants keeps going.
function requestStepTile(url, user) {
    const tile = cachedStepTile(url);
    if (tile) {
        user.onLoad(tile);
        return ()=>{};
    }
    let request = requests.get(url);
    if (!request) {
        request = {
            url,
            users: new Set(),
            abort: null,
            attempts: 0
        };
        requests.set(url, request);
    }
    request.users.add(user);
    pump();
    return ()=>{
        const r = requests.get(url);
        if (!r || !r.users.delete(user) || r.users.size > 0) {
            return;
        }
        requests.delete(url);
        if (r.abort) {
            r.abort.abort(); // start() frees the slot
            counts.aborted++;
        }
    };
}
// The same as a promise for one user; null if it failed or `signal` aborted.
function loadStepTile(url, user, signal) {
    return new Promise((resolve)=>{
        if (signal?.aborted) {
            resolve(null);
            return;
        }
        const cancel = requestStepTile(url, {
            ...user,
            onLoad: resolve,
            onFail: ()=>resolve(null)
        });
        signal?.addEventListener('abort', ()=>{
            cancel();
            resolve(null);
        });
    });
}
// Lower runs first: the picker's requests, then the data tiles nearest the view centre, then the steps in time order.
function priority({ users }, centreX, centreY) {
    let best = Infinity;
    for (const { z, x, y, step, urgent } of users){
        const n = 2 ** z;
        const dx = (((x + 0.5) / n - centreX + 1.5) % 1 - 0.5) * n; // tiles, across the antimeridian too
        const dy = ((y + 0.5) / n - centreY) * n;
        best = Math.min(best, urgent ? -1 : Math.floor(Math.hypot(dx, dy)) * 10000 + step);
    }
    return best;
}
function pump() {
    while(inFlight < MAX_IN_FLIGHT){
        const centre = map.maplibreMap.getCenter();
        const [cx, cy] = [
            mercatorX(centre.lng),
            mercatorY(centre.lat)
        ];
        let next = null;
        let best = Infinity;
        for (const request of requests.values()){
            const p = request.abort ? Infinity : priority(request, cx, cy);
            if (p < best) {
                best = p;
                next = request;
            }
        }
        if (!next) {
            return;
        }
        void start(next);
    }
}
async function start(request) {
    inFlight++;
    request.attempts++;
    const abort = new AbortController();
    request.abort = abort;
    try {
        const { header, grid, mask } = await fetchWindyTile(request.url, 'png', abort.signal);
        const tile = {
            header,
            grid,
            mask: mask.some((v)=>v >= 128) ? mask : null
        };
        cacheTile(request.url, tile);
        counts.done++;
        if (requests.get(request.url) === request) {
            requests.delete(request.url);
            request.users.forEach((user)=>user.onLoad(tile));
        }
    } catch (err) {
        if (!abort.signal.aborted && requests.get(request.url) === request) {
            if (request.attempts < ATTEMPTS) {
                request.abort = null; // back in the queue
            } else {
                requests.delete(request.url);
                counts.failed++;
                if (!logged.has(request.url)) {
                    logged.add(request.url);
                    console.warn(`[alpine-planner] step tile failed twice, folded without it: ${request.url}`, err);
                }
                request.users.forEach((user)=>user.onFail());
            }
        }
    } finally{
        inFlight--;
        pump();
    }
}
const stepTileStats = ()=>({
        inFlight,
        queued: [
            ...requests.values()
        ].filter((r)=>!r.abort).length,
        ...counts,
        cached: cache$1.size,
        cachedMB: cacheBytes / 1e6,
        budgetMB: CACHE_BYTES / 1e6
    });

const config = {
    name: 'windy-plugin-alpine-planner',
    version: '1.0.0'};

// The only module that patches Windy internals (docs/windy-integration.md). Every setter is idempotent: it remembers Windy's original on first use and puts it back on
// null/false. restoreAll() undoes everything and is safe to call anytime. These are client internals, not plugin API,
// so a client release can break them; in debug mode every patch is logged and checked after each redrawFinished.
const HOUR$4 = 3600 * 1000;
// All of Windy's tile layer renderers share one MapLibre layer, created by whichever opened first and named after it.
// It's 'tileLayer' unless the session started on e.g. an accumulation.
const TILE_LAYER_IDS = [
    'tileLayer',
    'noUserControl',
    'daySwitcher',
    'accumulations',
    'levelsRange',
    'fireDanger'
];
let originalInterpolator;
let installedInterpolator = null;
let originalPickerHTML = null;
let installedPickerHTML = null;
let pickerDecorator = null;
let originalUserControl;
let rangeControl = false;
let windyLayerHidden = false;
const log = (...args)=>{
};
const windyLayerId = ()=>TILE_LAYER_IDS.find((id)=>map.maplibreMap.getLayer(id));
// Windy re-reads interpolators (desktop and mobile picker on redrawFinished, the cities POI mode on paramsChanged) and
// switches the user control (the timeline or range selector) only when it broadcasts params. Re-setting an unsaved
// param with forceChange makes Windy broadcast its current params once, debounced with any real change.
function rebroadcastParams() {
    void store.set('levelsRange', store.get('levelsRange'), {
        forceChange: true
    });
}
// --- Interpolator ---
// Windy's own temperature interpolator, even while ours is installed.
const windyInterpolator = ()=>originalInterpolator ?? renderers.tileLayer.interpolator;
function createInterpolator(sample) {
    const factory = {
        createFun (cb) {
            let windyLatLon = ()=>Promise.resolve(null);
            let windyXY = ()=>Promise.resolve(null);
            windyInterpolator()?.createFun((latLon, xy)=>([windyLatLon, windyXY] = [
                    latLon,
                    xy
                ])); // synchronous
            cb((latLon, abort, params)=>params && params.layer !== 'temp' ? windyLatLon(latLon, abort, params) : sample(latLon.lat, latLon.lon, abort), (x, y, abort, params)=>{
                if (params && params.layer !== 'temp') {
                    return windyXY(x, y, abort, params);
                }
                const worldPx = 256 * 2 ** (map.maplibreMap.getZoom() + 1);
                const { lat, lng } = tileXYToLngLat(x / worldPx, y / worldPx, 0);
                return sample(lat, lng, abort);
            });
        }
    };
    return factory;
}
// Replaces renderers.tileLayer.interpolator (a plain property, set once in the TileLayer constructor), then makes the
// pickers and city labels re-read it.
function setInterpolatorOverride(factory) {
    if (factory === installedInterpolator) {
        return;
    }
    const tileLayer = renderers.tileLayer;
    if (factory) {
        if (!installedInterpolator) {
            originalInterpolator = tileLayer.interpolator;
        }
        tileLayer.interpolator = factory;
    } else {
        if (tileLayer.interpolator === installedInterpolator) {
            tileLayer.interpolator = originalInterpolator; // unless Windy replaced ours meanwhile: keep Windy's
        }
        originalInterpolator = undefined;
    }
    installedInterpolator = factory;
    notifyPickerDataChanged();
    rebroadcastParams();
}
// The desktop picker re-reads the interpolator and re-renders; the mobile picker re-renders with the function it has.
function notifyPickerDataChanged() {
    emitter.emit('dataChanged');
}
// --- Picker label ---
// Wraps overlays.temp.createPickerHTML (an own property, assigned in the Overlay constructor), which both the
// desktop and the mobile picker format with. `fn` gets Windy's HTML and the values and returns the HTML to show.
function setPickerDecorator(fn) {
    if (fn === pickerDecorator) {
        return;
    }
    const temp = overlays.temp;
    if (fn && !originalPickerHTML) {
        const original = temp.createPickerHTML;
        originalPickerHTML = original;
        installedPickerHTML = function(values, formatDir) {
            const html = original.call(this, values, formatDir);
            return pickerDecorator ? pickerDecorator(html, values) : html;
        };
        temp.createPickerHTML = installedPickerHTML;
    } else if (!fn && originalPickerHTML) {
        if (temp.createPickerHTML === installedPickerHTML) {
            temp.createPickerHTML = originalPickerHTML;
        }
        originalPickerHTML = null;
        installedPickerHTML = null;
    }
    pickerDecorator = fn;
    notifyPickerDataChanged();
}
// --- Range control ---
// Swaps the tileLayer renderer's user control ('progress-bar' on desktop, 'mobile-calendar' on mobile) for Windy's
// accumulation range selector. Windy opens and closes the controls itself on the params broadcast, so its record of
// the open control stays consistent.
function setRangeControl(on) {
    if (on === rangeControl) {
        return;
    }
    const tileLayer = renderers.tileLayer;
    if (on) {
        originalUserControl = tileLayer.userControl;
        tileLayer.userControl = 'accumulations';
    } else {
        tileLayer.userControl = originalUserControl;
    }
    rangeControl = on;
    rebroadcastParams();
}
// The window [timestamp, timestamp + acRange h]: now and on every change. acRange is the raw store value (fractional
// hours while dragging on desktop; Windy floors it only for its own params). Returns the unsubscribe function.
function watchRangeWindow(onChange) {
    const emit = ()=>{
        const start = store.get('timestamp');
        onChange({
            start,
            end: start + store.get('acRange') * HOUR$4
        });
    };
    store.on('timestamp', emit);
    store.on('acRange', emit);
    emit();
    return ()=>{
        store.off('timestamp', emit);
        store.off('acRange', emit);
    };
}
// --- Windy's layer ---
function applyWindyLayerVisibility() {
    const id = windyLayerId();
    if (id) {
        map.maplibreMap.setLayoutProperty(id, 'visibility', windyLayerHidden ? 'none' : 'visible');
    }
}
// Windy re-enables its layer on every params change and then emits tileLayerParamsChanged synchronously, so it's
// hidden again there, before the next frame.
function setWindyLayerHidden(hidden) {
    if (hidden === windyLayerHidden) {
        return;
    }
    windyLayerHidden = hidden;
    if (hidden) {
        bcast.on('tileLayerParamsChanged', applyWindyLayerVisibility);
    } else {
        bcast.off('tileLayerParamsChanged', applyWindyLayerVisibility);
    }
    applyWindyLayerVisibility();
    log(hidden ? `Windy layer '${windyLayerId()}' hidden` : 'Windy layer shown');
}
// --- All ---
function restoreAll() {
    setInterpolatorOverride(null);
    setPickerDecorator(null);
    setRangeControl(false);
    setWindyLayerHidden(false);
}
function getHooksStatus() {
    const id = windyLayerId();
    return {
        interpolator: installedInterpolator !== null && renderers.tileLayer.interpolator === installedInterpolator,
        picker: installedPickerHTML !== null && overlays.temp.createPickerHTML === installedPickerHTML,
        rangeControl: rangeControl && renderers.tileLayer.userControl === 'accumulations',
        windyLayerHidden: !!id && map.maplibreMap.getLayoutProperty(id, 'visibility') === 'none',
        windyLayerId: id ?? null,
        userControl: renderers.tileLayer.userControl ? String(renderers.tileLayer.userControl) : null
    };
}

// A read-only interface for the end-to-end tests (e2e/), not for users: window.__alpinePlanner, exposed only when
// localStorage['windy-plugin-alpine-planner:test'] === '1' (separate from the debug flag, so the debug window stays
// closed), installed when the plugin opens and removed when it closes. Tests read data through it and drive the UI
// like a user; there are no setters.
const TEST_KEY = 'windy-plugin-alpine-planner:test';
const idle = ()=>({
        lines: [],
        loading: false,
        failed: 0
    });
const statuses = {
    temp: idle(),
    mask: idle()
};
// The panels report every change of their status here (one assignment, whether the test API is on or not).
function reportStatus(tool, status) {
    statuses[tool] = status;
}
function enabled() {
    try {
        return localStorage.getItem(TEST_KEY) === '1';
    } catch  {
        return false;
    }
}
// On plugin open, before the panels mount (so Windy's interpolator is captured unpatched). Returns the removal.
function installTestApi(getState, getRoot) {
    if (!enabled()) {
        return ()=>{};
    }
    const windysInterpolator = renderers.tileLayer.interpolator;
    const copy = (value)=>JSON.parse(JSON.stringify(value));
    const api = {
        version: config.version,
        state () {
            const { values, activity } = getState();
            const { isoWindow, ...mask } = activity.mask;
            return copy({
                tool: activity.tool,
                temp: activity.temp,
                mask: {
                    ...mask,
                    window: isoWindow
                },
                values
            });
        },
        status () {
            const { temp, mask } = statuses;
            return copy({
                temp: temp.lines,
                mask: mask.lines,
                loading: {
                    temp: temp.loading,
                    mask: mask.loading
                },
                failed: {
                    temp: temp.failed,
                    mask: mask.failed
                }
            });
        },
        hooks () {
            return {
                ...getHooksStatus(),
                interpolatorIsWindys: renderers.tileLayer.interpolator === windysInterpolator
            };
        },
        // Windy's box around the plugin (desktop: the embedded box; mobile: the small bottom pane).
        boxSize () {
            const root = getRoot();
            const box = document.getElementById(`plugin-${config.name}`) ?? root?.parentElement ?? root;
            const rect = box?.getBoundingClientRect();
            return {
                width: rect?.width ?? 0,
                height: rect?.height ?? 0
            };
        }
    };
    const w = window;
    w.__alpinePlanner = api;
    return ()=>{
        if (w.__alpinePlanner === api) {
            delete w.__alpinePlanner;
        }
    };
}

// Windy's time format, shared by the forecast layer and the isotherm mask.
const WEEKDAYS = [
    'SUN',
    'MON',
    'TUE',
    'WED',
    'THU',
    'FRI',
    'SAT'
];
// Windy's time label: short weekday and time in the user's 12/24 h format (as the timeline), plus UTC in zulu mode.
function formatWindyTime(ts) {
    const day = t[`${WEEKDAYS[new Date(ts).getDay()]}2`];
    const utc = store.get('zuluMode') ? ` (${format.hourMinuteUTC(ts)})` : '';
    return `${day} ${format.tsToFormattedTime(ts)}${utc}`;
}

// Constants for the terrain mask. How the plugin integrates with Windy's map is described in
// docs/windy-integration.md.
// The global terrain elevation layer, served from Windy's tile server as a static pseudo-model in the `analysis`
// category (reference time == valid time, fixed reftime).
const TILES_ORIGIN = 'https://ims.windy.com';
const ELEVATION_REFTIME = '2026100700';
const MIN_TILE_ZOOM = 0;
const MAX_TILE_ZOOM = 10;
const tileUrl = (z, x, y)=>`${TILES_ORIGIN}/im/v3.0/analysis/elevation/${ELEVATION_REFTIME}/${ELEVATION_REFTIME}/wm_grid_257/${z}/${x}/${y}/elevation-surface.jpg`;
// Freezing-mask fields, lossless PNG (see docs/freezing-mask-algorithm.md §2): from a forecast step
// `deg0-surface` and, for the lapse rate correction, `temp-surface` (Kelvin) and `temp-<level>` / `gh-<level>`; the
// model terrain (`gh-surface`) from the model's analysis. `addTileAuthParams` is applied by the caller.
const forecastTileUrl = (directory, refTime, path, z, x, y, file)=>`${TILES_ORIGIN}/im/v3.0/${directory}/${refTime}/${path}/wm_grid_257/${z}/${x}/${y}/${file}.png`;
const terrainTileUrl = (modelDir, aref, z, x, y)=>`${TILES_ORIGIN}/im/v3.0/analysis/${modelDir}/${aref}/${aref}/wm_grid_257/${z}/${x}/${y}/gh-surface.png`;
// Pressure levels for the lapse rate profile (Windy's level tokens); each model uses those it lists in
// `product.levels`.
const PROFILE_LEVELS = [
    '950h',
    '925h',
    '900h',
    '850h',
    '800h',
    '700h',
    '600h',
    '500h'
];
// A far-future analysis reftime: the tile server redirects it to the model's active analysis run.
const ANALYSIS_LATEST_REFTIME = '2099010100';
// Model terrain tiles kept for the session (all models together); ~330 kB each decoded.
const TERRAIN_CACHE_SIZE = 64;
// Used when the selected product has no deg0.
const DEG0_FALLBACK_PRODUCT = 'ecmwf';
// Re-resolve the model run this often, to pick up new runs (Windy's minifest refreshes about as often).
const DEG0_REFRESH_MS = 10 * 60 * 1000;
// While a new deg0 context loads, the previous one's tiles fill in; they are dropped at the latest after this.
const DEG0_PREVIOUS_MAX_MS = 10 * 1000;
// A replaced window cache is disposed a little later, so the new one has registered the step tile fetches it shares.
const WINDOW_RETIRE_DELAY_MS = 100;
// The isotherm window's handles settle this long before a new fold set is made (dragging).
const WINDOW_DEBOUNCE_MS$1 = 150;
const LAYER_ID$1 = 'alpine-planner-elevation-mask';
// Between @windy/map's layerOrder LANDMASK_SEAMASK (300) and BASE_MAP (400), so the mask dims weather colours and
// particles but stays below borders, lakes and topo detail (docs/windy-integration.md).
const LAYER_BUCKET = 350;
// From MapLibre zoom grayMapZoomEnd - 0.5 Windy paints the opaque topo map in
// buckets 400/401, covering bucket 350. Above it, like Windy's own wind
// particles, move above the topo map: over TOPO_MAP (401) and
// below PARTICLES_HIGH_ZOOM (450).
const LAYER_BUCKET_HIGH_ZOOM = 440;
// Fixed, no UI control.
const MASK_OPACITY = 0.65;
// Isotherm Both (docs/freezing-mask-algorithm.md §6.4, provisional): the dimming between F_min and F_max, and the line
// along F_max (in the dimming colour at MASK_OPACITY).
const BOTH_BAND_OPACITY = 0.3;
const BOTH_LINE_WIDTH_PX = 1.5;
const MIN_ELEVATION = 500;
const MAX_ELEVATION = 8000; // slider top; means "no upper limit"
const ELEVATION_STEP = 10;
const MIN_RANGE_GAP = 100;
const DEFAULT_FROM = 1700;
const DEFAULT_TO = MAX_ELEVATION;
// Freezing mask: terrain below the freezing level + offset is dimmed.
const MIN_OFFSET = -500;
const MAX_OFFSET = 500;
const OFFSET_STEP = 10;
const DEFAULT_OFFSET = 0;
// How many zoom levels coarser than tileZ an ancestor fallback may be, so
// zooming in shows a blurred parent immediately instead of nothing.
const MAX_LOWER_ZOOM_ALLOWED = 4;

// Which forecast steps a time window covers. Pure, unit-tested (steps.test.ts).
// Algorithm: docs/forecast-layer-algorithm.md §2
const HOUR$3 = 3600 * 1000;
// The one premium-boundary rule, for Instant and the windows alike: a time is free for premium users, for free
// products (no premiumStart), and up to premiumStart included (a step exactly at it is free, as on Windy's timeline).
const isFreeTime = (ts, premiumStart, premium)=>premium || premiumStart === null || ts <= premiumStart;
// Every step with start ≤ t ≤ end. Free users lose the steps after premiumStart (isFreeTime). A window with no step
// inside takes the first step after start, or the last one.
function selectSteps(calendar, window, premium) {
    const { timestamps, premiumStart } = calendar;
    const free = (ts)=>isFreeTime(ts, premiumStart, premium);
    const inWindow = timestamps.filter((ts)=>ts >= window.start && ts <= window.end);
    let steps = inWindow.filter(free);
    const dropped = inWindow.length - steps.length;
    if (steps.length === 0) {
        const available = timestamps.filter(free);
        const fallback = available.find((ts)=>ts >= window.start) ?? available[available.length - 1];
        steps = fallback === undefined ? [] : [
            fallback
        ];
    }
    const spacing = new Set();
    for(let i = 1; i < steps.length; i++){
        spacing.add(Math.round((steps[i] - steps[i - 1]) / HOUR$3 * 100) / 100);
    }
    return {
        steps,
        clipped: dropped > 0,
        dropped,
        spacingH: [
            ...spacing
        ].sort((a, b)=>a - b)
    };
}
// "5 steps, 3-hourly", "12 steps, 1–3-hourly", "1 step"
function stepsText(steps, spacingH) {
    const count = `${steps.length} ${steps.length === 1 ? 'step' : 'steps'}`;
    if (spacingH.length === 0) {
        return count;
    }
    const spacing = spacingH.length === 1 ? `${spacingH[0]}` : `${spacingH[0]}–${spacingH[spacingH.length - 1]}`;
    return `${count}, ${spacing}-hourly`;
}
// The end of a window's status line: " · loading 34/120" while steps are missing, " · 2 failed" while any failed.
const progressText = (loading, failed)=>(loading ? ` · loading ${loading.loaded}/${loading.needed}` : '') + (failed > 0 ? ` · ${failed} failed` : '');

// The freezing-mask data source: which model, run and step(s) of the freezing level (deg0) to draw, resolved from
// Windy's selected product, and for Instant its timeline time. See docs/freezing-mask-algorithm.md §2.
const productsByIdent$1 = products;
// '2026100712' -> '07.10. 12 UTC' (the refTime is already UTC)
const formatRun = (refTime)=>`${refTime.slice(6, 8)}.${refTime.slice(4, 6)}. ${refTime.slice(8, 10)} UTC`;
// Algorithm: docs/freezing-mask-algorithm.md §2
async function resolveDeg0Model() {
    const selected = store.get('product');
    const ident = productsByIdent$1[selected]?.overlays.includes('deg0') ? selected : DEG0_FALLBACK_PRODUCT;
    const product = productsByIdent$1[ident];
    const name = product.modelName || ident;
    try {
        const [refTime, calendar] = await Promise.all([
            product.getRefTime(),
            product.getCalendar()
        ]);
        if (!refTime || !calendar) {
            return {
                ok: false,
                reason: `${name}: data unavailable`
            };
        }
        const premium = hasAny();
        return {
            ok: true,
            productIdent: ident,
            name,
            label: `${name} · run ${formatRun(refTime)}`,
            directory: product.directory,
            refTime,
            calendar,
            premium,
            maxZoom: (premium ? product.maxTileZoom?.premium : product.maxTileZoom?.free) ?? 3,
            levels: PROFILE_LEVELS.filter((level)=>product.levels?.includes(level)),
            key: `${ident}/${refTime}`
        };
    } catch (err) {
        console.warn('[alpine-planner] resolving the deg0 model failed', err);
        return {
            ok: false,
            reason: `${name}: data unavailable`
        };
    }
}
// Algorithm: docs/freezing-mask-algorithm.md §2
function instantContext(model, timestamp) {
    if (!model.ok) {
        return model;
    }
    const { calendar, name } = model;
    if (timestamp < calendar.start || timestamp > calendar.end) {
        return {
            ok: false,
            reason: `Time outside ${name} forecast`
        };
    }
    if (!isFreeTime(timestamp, calendar.premiumStart, model.premium)) {
        return {
            ok: false,
            reason: 'Premium time'
        };
    }
    const path = calendar.ts2path(timestamp);
    return {
        ok: true,
        model,
        timestamp,
        path,
        key: `${model.key}/${path}`
    };
}
// The free forecast horizon of the window: premiumStart for free users, none for premium users.
const premiumLimit = (model)=>model.premium ? null : model.calendar.premiumStart;
// Algorithm: docs/freezing-mask-algorithm.md §6.2
function windowContext(model, window) {
    const selection = selectSteps(model.calendar, window, model.premium);
    return {
        model,
        selection,
        paths: selection.steps.map((ts)=>model.calendar.ts2path(ts)),
        key: `${model.key}/${model.premium ? 'premium' : 'free'}/${selection.steps.join(',')}`
    };
}
// A field of one of the model's steps, e.g. 'deg0-surface', 'temp-surface' (K), 'temp-850h' (K), 'gh-850h' (m).
const forecastUrl = (model, path, file, z, x, y)=>addTileAuthParams(forecastTileUrl(model.directory, model.refTime, path, z, x, y, file));
// --- Model terrain (static per model, from its analysis) ---
// 'forecast/ecmwf-hres' -> 'ecmwf-hres'
const modelDir = (directory)=>directory.replace(/^forecast\//, '');
// The active analysis reftime per model dir, resolved once per session.
const arefs = new Map();
const resolvedArefs = new Map();
const getAref = (directory)=>resolvedArefs.get(modelDir(directory));
// The model's first terrain tile is requested with a far-future reftime; the tile server redirects it to the active
// analysis run, read from the final URL. Concurrent and later requests wait for that and use the resolved URL, so
// there's one redirect per model.
async function fetchTerrainTile(dir, z, x, y) {
    const aref = arefs.get(dir);
    if (aref) {
        return fetchWindyTile(addTileAuthParams(terrainTileUrl(dir, await aref, z, x, y)), 'png');
    }
    const first = fetchWindyTile(addTileAuthParams(terrainTileUrl(dir, ANALYSIS_LATEST_REFTIME, z, x, y)), 'png');
    const resolved = first.then((tile)=>{
        const found = /\/analysis\/[^/]+\/(\d{10})\//.exec(tile.url)?.[1];
        if (!found) {
            throw new Error(`no analysis reftime in ${tile.url}`);
        }
        resolvedArefs.set(dir, found);
        return found;
    });
    arefs.set(dir, resolved);
    resolved.catch(()=>arefs.delete(dir)); // retried by the next tile
    return first;
}
// Kept for the session across time and run changes; a small LRU over all models. Not aborted: other tiles may wait
// for the same promise.
const terrainCache = new Map();
// Algorithm: docs/freezing-mask-algorithm.md §2
function loadTerrain(directory, z, x, y) {
    const dir = modelDir(directory);
    const key = `${dir}/${z}/${x}/${y}`;
    let grid = terrainCache.get(key);
    if (grid) {
        terrainCache.delete(key); // most recently used goes last
    } else {
        grid = fetchTerrainTile(dir, z, x, y).then((tile)=>({
                values: windyTileValues(tile),
                step: tile.header.step
            }));
        const loading = grid;
        loading.catch(()=>terrainCache.get(key) === loading && terrainCache.delete(key));
    }
    terrainCache.set(key, grid);
    if (terrainCache.size > TERRAIN_CACHE_SIZE) {
        terrainCache.delete(terrainCache.keys().next().value);
    }
    return grid;
}
// Resolves the model and Instant's step now, on product / timestamp / params / subscription changes and periodically
// (new runs). Only the latest resolution is reported. Returns the unsubscribe function.
function watchDeg0Context(onChange) {
    let latest = 0;
    const refresh = ()=>{
        const request = ++latest;
        void resolveDeg0Model().then((model)=>{
            if (request === latest) {
                onChange(model, instantContext(model, store.get('timestamp')));
            }
        });
    };
    store.on('product', refresh);
    store.on('timestamp', refresh);
    store.on('subscription', refresh);
    bcast.on('paramsChanged', refresh);
    const interval = setInterval(refresh, DEG0_REFRESH_MS);
    refresh();
    return ()=>{
        latest++; // drops a resolution still in flight
        store.off('product', refresh);
        store.off('timestamp', refresh);
        store.off('subscription', refresh);
        bcast.off('paramsChanged', refresh);
        clearInterval(interval);
    };
}

// The isotherm mask's status line and window label: what the mask is based on. Pure, unit-tested (isoStatus.test.ts);
// the time formatter is injected (Windy's formatWindyTime in the panel).
const HOUR$2 = 3600 * 1000;
// The run as shown in the status line: '2026102606' → "ECMWF 06Z" (the run date goes to the tooltip).
const runText = (name, refTime)=>`${name} ${refTime.slice(8, 10)}Z`;
// Instant: "Follows timeline · Tue 14:00 · ECMWF 06Z", plus " · loading …"
const instantStatus = (run, timestamp, loading, format)=>`Follows timeline · ${format(timestamp)} · ${run}${loading ? ' · loading …' : ''}`;
// Min / Max / Both: "Fixed window · 5 steps, 3-hourly · ECMWF 06Z · loading 34/120 · 1 failed", plus
// "Free forecast ends Fri 00:00" when clipped. On mobile, clipped: "Fixed window · 5 steps, 3-hourly · free until
// Fri 00:00" (a second line overflows the pane; the run is in the tooltip).
function windowStatus({ run, steps, spacingH, loading, failed, freeEnd, mobile }, format) {
    const based = mobile && freeEnd !== null ? `free until ${format(freeEnd)}` : run;
    const first = `Fixed window · ${stepsText(steps, spacingH)} · ${based}${progressText(loading, failed)}`;
    return [
        first,
        ...freeEnd !== null && !mobile ? [
            `Free forecast ends ${format(freeEnd)}`
        ] : []
    ];
}
// "12 h", "1 d", "1 d 6 h"
function durationText(ms) {
    const h = Math.round(ms / HOUR$2);
    if (h < 24) {
        return `${h} h`;
    }
    return `${Math.floor(h / 24)} d${h % 24 ? ` ${h % 24} h` : ''}`;
}
// Above the window slider: "Tue 18:00 → Wed 06:00 · 12 h"
const windowLabel = (start, end, format)=>`${format(start)} → ${format(end)} · ${durationText(end - start)}`;

// The isotherm mask's own time window (Min / Max / Both): both ends on the mask model's forecast steps, at most the
// free forecast horizon for free users. Pure, unit-tested (isoWindow.test.ts). The window's steps are
// selectSteps(calendar, window, premium) (src/lib/steps.ts).
// Algorithm: docs/freezing-mask-algorithm.md §6.2
const HOUR$1 = 3600 * 1000;
const INITIAL_WINDOW_MS = 12 * HOUR$1;
// The steps the window may use: all, or for free users (a premiumLimit) those that are free (isFreeTime).
const allowedSteps = (timestamps, premiumLimit)=>timestamps.filter((ts)=>isFreeTime(ts, premiumLimit, false));
// The step nearest ts, the earlier one on ties. `steps` is ascending and not empty.
function nearest(steps, ts) {
    let best = steps[0];
    for (const s of steps){
        if (Math.abs(s - ts) < Math.abs(best - ts)) {
            best = s;
        }
    }
    return best;
}
// [the step nearest timestamp, the step nearest that + 12 h], both allowed; null without any allowed step.
function initialWindow(timestamps, timestamp, premiumLimit) {
    const allowed = allowedSteps(timestamps, premiumLimit);
    if (allowed.length === 0) {
        return null;
    }
    const start = nearest(allowed, timestamp);
    const wanted = start + INITIAL_WINDOW_MS;
    const end = Math.max(nearest(allowed, wanted), start);
    return {
        start,
        end,
        clipped: wanted > allowed[allowed.length - 1] && allowed.length < timestamps.length
    };
}
// A new run, another model or a premium change: the same absolute times, snapped to the nearest allowed steps and
// clipped to the first and last of them. null if the window doesn't overlap the allowed steps at all (the caller
// re-initialises it). A window already cut by the free horizon stays marked while its end is still the last free step.
function clipWindow(window, timestamps, premiumLimit) {
    const allowed = allowedSteps(timestamps, premiumLimit);
    const first = allowed[0];
    const last = allowed[allowed.length - 1];
    if (allowed.length === 0 || window.end < first || window.start > last) {
        return null;
    }
    const clamp = (ts)=>Math.min(Math.max(ts, first), last);
    const start = nearest(allowed, clamp(window.start));
    const end = Math.max(nearest(allowed, clamp(window.end)), start);
    const free = allowed.length < timestamps.length;
    const cut = free && window.end > last;
    return {
        start,
        end,
        clipped: cut || free && window.clipped && end === last
    };
}
// Where a time sits on the window slider, 0 … 1: the slider is over step indices, so this interpolates between the
// neighbouring steps; a time outside the steps is clamped to the ends (the timeline tick).
function sliderPosition(steps, ts) {
    const last = steps.length - 1;
    if (last < 1 || ts <= steps[0]) {
        return 0;
    }
    if (ts >= steps[last]) {
        return 1;
    }
    const i = steps.findIndex((s)=>s > ts) - 1;
    return (i + (ts - steps[i]) / (steps[i + 1] - steps[i])) / last;
}

// A grid node's vertical temperature profile from the model, shared by the isotherm mask and the forecast layer's
// lapse rate correction, so both compute it identically. Pure and framework-free (node:test).
// Unit-agnostic: temperatures are in whatever unit the caller's level field holds (the isotherm mask: °C, the
// forecast layer: K); the caller names that field, so the unit is explicit at every call site.
// Algorithm: docs/freezing-mask-algorithm.md §4, docs/forecast-layer-algorithm.md §7.3
const STANDARD_LAPSE_RATE = 0.0065; // K/m (Γ_s): the free air below the model terrain, and above the profile
const FADE_DEPTH = 300; // m: the surface offset fades out over this depth below the model terrain
// The current node's profile, sorted by height: (z_s, T2m) plus the levels above z_s; and the highest level at or below
// z_s (belowZ, belowT; NaN without one), used only for T_free(z_s). Reused, so no per-node allocation; valid until the
// next buildProfile.
const profile = {
    z: new Float64Array(16),
    t: new Float64Array(16),
    n: 0,
    belowZ: NaN,
    belowT: NaN
};
// (z_s, T2m) plus every level with gh > z_s and a finite T, insertion-sorted (heights can cross over in bad data).
// A level at or below z_s never enters the profile (the model extrapolates values there); the highest one is kept
// aside for the surface offset. Returns the number of points.
function buildProfile(i, zs, t2m, levels, temp) {
    profile.z[0] = zs;
    profile.t[0] = t2m;
    profile.belowZ = profile.belowT = NaN;
    let n = 1;
    for (const level of levels){
        const z = level.gh[i];
        const t = level[temp][i];
        if (Number.isNaN(z) || Number.isNaN(t)) {
            continue;
        }
        if (z <= zs) {
            if (!(z <= profile.belowZ)) {
                profile.belowZ = z; // the highest so far (belowZ starts NaN)
                profile.belowT = t;
            }
            continue;
        }
        let k = n++;
        while(profile.z[k - 1] > z){
            profile.z[k] = profile.z[k - 1];
            profile.t[k] = profile.t[k - 1];
            k--;
        }
        profile.z[k] = z;
        profile.t[k] = t;
    }
    profile.n = n;
    return n;
}
// The built profile's surface offset (reused object, valid until the next buildProfile): the free air at z_s,
// T_free(z_s), linear between the highest level at or below z_s and the lowest level above it (L0), so it changes
// continuously when a level crosses z_s; without a level below, L0 continued down at the standard lapse rate,
// T_L0 + Γ_s · (gh_L0 − z_s). Δ = T_free(z_s) − T2m. Without a level above z_s, Δ = 0 and T_free(z_s) = T2m.
// belowZ / belowT: the level below used (NaN without one, or without L0).
const surface = {
    hasLevel: false,
    l0z: NaN,
    l0t: NaN,
    belowZ: NaN,
    belowT: NaN,
    tFree: NaN,
    delta: 0
};
// Algorithm: docs/forecast-layer-algorithm.md §7.3, docs/freezing-mask-algorithm.md §4
function surfaceOffset() {
    const { z, t, n, belowZ, belowT } = profile;
    const below = n > 1 && !Number.isNaN(belowZ);
    surface.hasLevel = n > 1;
    surface.l0z = n > 1 ? z[1] : NaN;
    surface.l0t = n > 1 ? t[1] : NaN;
    surface.belowZ = below ? belowZ : NaN;
    surface.belowT = below ? belowT : NaN;
    surface.tFree = n === 1 ? t[0] : below ? belowT + (t[1] - belowT) * (z[0] - belowZ) / (z[1] - belowZ // z[1] > z_s ≥ belowZ
    ) : t[1] + STANDARD_LAPSE_RATE * (z[1] - z[0]);
    surface.delta = surface.tFree - t[0];
    return surface;
}
// T at depth d ≥ 0 below the model terrain: T2m + Γ_s · d + min(1, d / FADE_DEPTH) · Δ. The free air deep down,
// the model's surface air at the terrain, the offset fading linearly in between.
// Algorithm: docs/forecast-layer-algorithm.md §7.3, docs/freezing-mask-algorithm.md §4
const temperatureBelow = (t2m, delta, d)=>t2m + STANDARD_LAPSE_RATE * d + Math.min(1, d / FADE_DEPTH) * delta;

// A data tile's 257 × 257 node grid. Pure and framework-free (node:test).
const GRID = 257;
// The first of node i's 8 neighbours (inside the grid) for which `valid` holds, or -1. Nodata nodes take such a
// neighbour's values before upload, so interpolation near a domain edge doesn't mix in a meaningless value.
function validNeighbour(i, valid) {
    const [r, c] = [
        Math.floor(i / GRID),
        i % GRID
    ];
    for (const [dr, dc] of NEIGHBOURS){
        const [rj, cj] = [
            r + dr,
            c + dc
        ];
        if (rj >= 0 && rj < GRID && cj >= 0 && cj < GRID && valid(rj * GRID + cj)) {
            return rj * GRID + cj;
        }
    }
    return -1;
}
// Left, right, up, down, then the diagonals: the order the packers have always used.
const NEIGHBOURS = [
    [
        0,
        -1
    ],
    [
        0,
        1
    ],
    [
        -1,
        0
    ],
    [
        1,
        0
    ],
    [
        -1,
        -1
    ],
    [
        -1,
        1
    ],
    [
        1,
        -1
    ],
    [
        1,
        1
    ]
];

// The effective freezing level F (docs/freezing-mask-algorithm.md). deg0 is floored at the model's smoothed terrain,
// so where it's frozen to the ground it equals the model terrain while the real terrain is often lower. With the
// lapse rate correction, the temperature below the model terrain follows the free air (from the levels just below and
// above it, continued down at the standard lapse rate) with the model's surface offset fading out over FADE_DEPTH, and F is
// where that reaches 0 °C, per grid node.
// Pure and framework-free, so it's unit-tested with node:test (freezingLevel.test.ts). The profile and the rule below
// the terrain are shared with the forecast layer (src/lib/profile.ts). Temperatures here are °C.
const emptyNode = ()=>({
        F: NaN,
        branch: 'above ground',
        noLevel: false,
        l0z: NaN,
        l0t: NaN,
        belowZ: NaN,
        belowT: NaN,
        tFree: NaN,
        delta: NaN,
        d0: NaN
    });
// Metres; covers the 8-bit rounding of both values.
// Algorithm: docs/freezing-mask-algorithm.md §3
const freezingTolerance = (steps)=>steps.deg0 + steps.terrain + 5;
// Algorithm: docs/freezing-mask-algorithm.md §4
// Evaluates node i into `out`. Nodata (NaN) in deg0, terrain or T2m gives F = NaN.
function freezingNode(i, deg0, terrain, steps, correction, out = emptyNode()) {
    const d = deg0[i];
    const zs = terrain[i];
    const t2m = correction ? correction.t2mC[i] : 0;
    const tol = freezingTolerance(steps);
    out.noLevel = false;
    out.l0z = out.l0t = out.belowZ = out.belowT = out.tFree = out.delta = out.d0 = NaN;
    if (Number.isNaN(d) || Number.isNaN(zs) || Number.isNaN(t2m)) {
        out.F = NaN;
        out.branch = 'above ground';
    } else if (d > zs + tol) {
        out.F = d;
        out.branch = 'above ground';
    } else if (!correction) {
        out.F = zs - tol;
        out.branch = 'ground (off)';
    } else if (t2m >= 0) {
        out.F = zs - tol;
        out.branch = 'ground (T2m ≥ 0)';
    } else {
        buildProfile(i, zs, t2m, correction.levels, 'tempC');
        const surface = surfaceOffset();
        const delta = surface.delta;
        // T 300 m below the terrain; within the fade T rises linearly from T2m < 0, below it at Γ_s > 0
        const t300 = t2m + STANDARD_LAPSE_RATE * FADE_DEPTH + delta;
        const fade = t300 >= 0;
        out.d0 = fade ? -t2m / (STANDARD_LAPSE_RATE + delta / FADE_DEPTH) : FADE_DEPTH - t300 / STANDARD_LAPSE_RATE;
        out.branch = fade ? 'fade' : 'free air';
        out.F = zs - out.d0;
        out.noLevel = !surface.hasLevel;
        out.l0z = surface.l0z;
        out.l0t = surface.l0t;
        out.belowZ = surface.belowZ;
        out.belowT = surface.belowT;
        out.tFree = surface.tFree;
        out.delta = delta;
    }
    return out;
}
// Algorithm: docs/freezing-mask-algorithm.md §5
// F for every node of a tile, or for the nodes [from, to) into `out` (the window's fold computes a step in row chunks).
function effectiveFreezingLevel(deg0, terrain, steps, correction, out = new Float32Array(deg0.length), from = 0, to = deg0.length) {
    const node = emptyNode();
    for(let i = from; i < to; i++){
        out[i] = freezingNode(i, deg0, terrain, steps, correction, node).F;
    }
    return out;
}
// The F texture's texels, RGBA: R = F_min, G = F_max (m), B = nodata (1). A null nodata mask means nodata where fMin
// is NaN. A nodata node takes F_min and F_max from a valid neighbour (none: 0, it's dimmed anyway), so the bilinear
// filter doesn't mix a meaningless 0 m into the valid nodes near a domain edge; B is interpolated separately.
// Algorithm: docs/freezing-mask-algorithm.md §5, §6.3
function fTexels(fMin, fMax, nodata) {
    const isNodata = (i)=>nodata ? nodata[i] === 1 : Number.isNaN(fMin[i]);
    const rgba = new Float32Array(fMin.length * 4);
    for(let i = 0; i < fMin.length; i++){
        const from = isNodata(i) ? validNeighbour(i, (j)=>!isNodata(j)) : i;
        if (from >= 0) {
            rgba[4 * i] = fMin[from];
            rgba[4 * i + 1] = fMax[from];
        }
        rgba[4 * i + 2] = from === i ? 0 : 1;
    }
    return rgba;
}

// GLSL ES 3.00 (WebGL2 only, as Windy's map renders with WebGL2). One
// quad per drawn tile, in Mercator pixel space (docs/windy-integration.md); geometry is
// positioned via u_matrix + u_quadBounds, sampling is Windy's corner-registered
// 257x257 tile grid.
const VERTEX_SHADER = `#version 300 es
in vec2 aLocal;
uniform mat4 u_matrix;
uniform vec4 u_quadBounds; // x0,y0,x1,y1 in Mercator pixel space (worldSize = 512 * 2^zoom)
out vec2 p;
void main() {
    p = aLocal;
    vec2 world = vec2(mix(u_quadBounds.x, u_quadBounds.z, aLocal.x), mix(u_quadBounds.y, u_quadBounds.w, aLocal.y));
    gl_Position = u_matrix * vec4(world, 0.0, 1.0);
}`;
// Isotherm mode (u_mode == 1). Algorithm: docs/freezing-mask-algorithm.md §5, §6.4
const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 p;
uniform sampler2D u_tile;
uniform float u_min;
uniform float u_step;
uniform float u_from;
uniform float u_to;
uniform float u_opacity;
uniform int u_mode;         // 0: elevation range, 1: freezing level
uniform sampler2D u_F;      // effective freezing level tile (RGBA16F), r: F_min, g: F_max (m; Instant: both F), b: nodata (1)
uniform int u_iso;          // 0: Instant and Max (g), 1: Min (r), 2: Both
uniform float u_bandOpacity; // Both: between F_min and F_max
uniform float u_lineWidth;  // Both: the line along F_max, px
uniform vec3 u_d0rect;      // maps p into the deg0 tile: q = u_d0rect.xy + p * u_d0rect.z
uniform bool u_allNodata;   // the deg0 tile has no data at all (outside a regional model)
uniform float u_offset;
uniform bool u_debugRaw;
uniform bool u_debugBorders;
out vec4 outColor;

void main() {
    // Corner-registered 257x257 grid: pixel k sits at
    // k/256 of the tile, the +0.5/257 fixup lands exactly on grid points.
    vec2 uv = (p * 256.0 + 0.5) / 257.0;
    float r = texture(u_tile, uv).r;
    float h = u_min + u_step * 255.0 * r;
    vec4 result;
    if (u_debugRaw) {
        float t = clamp(h / 8850.0, 0.0, 1.0);
        result = vec4(vec3(t), 1.0);
    } else if (u_mode == 1) {
        vec2 q = u_d0rect.xy + p * u_d0rect.z;
        vec2 uvD = (q * 256.0 + 0.5) / 257.0;          // corner-registered 257 grid
        vec3 Fs = texture(u_F, uvD).rgb;               // r: F_min, g: F_max (m), b: nodata
        float fMax = Fs.g + u_offset;
        float f = u_iso == 0 ? fMax : Fs.r + u_offset; // the full-dimming edge
        float w = max(fwidth(h - f), 1.0);
        float frozen = smoothstep(-w, w, h - f);       // 1 above freezing level + offset
        float dim = u_opacity * (1.0 - frozen);
        if (u_iso == 2) {
            // Both: full below F_min, the band up to F_max, clear above it, and a line along F_max
            float wMax = max(fwidth(h - fMax), 1.0);
            float stayed = smoothstep(-wMax, wMax, h - fMax);
            float px = abs(h - fMax) / max(fwidth(h - fMax), 1e-3);
            float line = 1.0 - smoothstep(u_lineWidth * 0.5 - 0.5, u_lineWidth * 0.5 + 0.5, px);
            dim = max(mix(u_opacity, u_bandOpacity * (1.0 - stayed), frozen), u_opacity * line);
        }
        float a = u_allNodata ? u_opacity
                : Fs.b > 0.5 ? u_opacity               // no model data here (outside a regional model)
                : h <= 0.0 ? u_opacity                 // sea / below sea level: always dimmed
                : dim;
        result = vec4(0.0, 0.0, 0.0, a);
    } else {
        float w = max(fwidth(h), 1.0); // anti-aliased edges
        float inBand = smoothstep(u_from - w, u_from + w, h)
                     * (1.0 - smoothstep(u_to - w, u_to + w, h));
        result = vec4(0.0, 0.0, 0.0, u_opacity * (1.0 - inBand)); // black, premultiplied
    }
    if (u_debugBorders) {
        vec2 e = max(fwidth(p), vec2(0.001)) * 1.5;
        if (p.x < e.x || p.x > 1.0 - e.x || p.y < e.y || p.y > 1.0 - e.y) {
            result = vec4(1.0, 0.0, 0.0, 1.0);
        }
    }
    outColor = result;
}`;

// L.TileCache wiring (classic API, see docs/windy-integration.md):
// `new L.TileCache(loadTile, beforeTileDeleted)`, `cache.update({min,max}, tileZ)`,
// `cache.getOrderedTilePyramid(bounds, tileZ, maxLower, maxHigher)`. The
// transform-based `update(transform, {...})` signature and `gatherForRendering`
// don't work for plugins -- don't use them.
// The cache passes canonical coordinates here; wrapping is a safety net.
const wrapX$2 = (x, z)=>(x % 2 ** z + 2 ** z) % 2 ** z;
function isAbortError(err) {
    return err instanceof DOMException && err.name === 'AbortError';
}
function createTexture$1(gl, internalFormat, format, type, pixels) {
    const tex = gl.createTexture();
    if (!tex) {
        throw new Error('gl.createTexture failed');
    }
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); // R8 rows are 257 bytes, not a multiple of 4
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 257, 257, 0, format, type, pixels);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
}
// The F texture of a deg0 tile: RGBA16F, R = F_min, G = F_max (m), B = nodata (1), nodata nodes filled from a
// neighbour (fTexels). Instant: R = G = F. A null nodata mask means nodata where fMin is NaN.
// Algorithm: docs/freezing-mask-algorithm.md §5, §6.3
function createFTexture(gl, fMin, fMax, nodata) {
    return createTexture$1(gl, gl.RGBA16F, gl.RGBA, gl.FLOAT, fTexels(fMin, fMax, nodata));
}
function createCache(name, { gl, onTileFailed, onTileSettled }, load, onDeleted) {
    const loadTile = async (coords, abort)=>{
        try {
            return await load({
                ...coords,
                x: wrapX$2(coords.x, coords.z)
            }, abort);
        } catch (err) {
            if (isAbortError(err)) {
                // Per the TileCache contract, an aborted load must throw an
                // object whose `message` contains "aborted".
                throw {
                    message: 'aborted'
                };
            }
            console.warn(`[alpine-planner] ${name} tile ${coords.z}/${coords.x}/${coords.y} failed to load`, err);
            onTileFailed();
            return null;
        } finally{
            onTileSettled();
        }
    };
    const beforeTileDeleted = (_coords, data)=>{
        if (data?.tex) {
            gl.deleteTexture(data.tex);
        }
        if (data) {
            onDeleted?.(data);
        }
    };
    return new L.TileCache(loadTile, beforeTileDeleted);
}
// The global elevation layer has no nodata, so only the R channel is used.
function createTileCache(opts) {
    const { gl } = opts;
    return createCache('elevation', opts, async ({ x, y, z }, abort)=>{
        const { header, grid } = await fetchWindyTile(tileUrl(z, x, y), 'jpg', abort);
        return {
            tex: createTexture$1(gl, gl.R8, gl.RED, gl.UNSIGNED_BYTE, grid),
            header,
            grid
        };
    });
}
// Algorithm: docs/freezing-mask-algorithm.md §5
// (Re)computes F and its texture, e.g. when the lapse rate correction is toggled. Never call it from render().
function updateDeg0Texture(gl, tile, correction) {
    tile.F = effectiveFreezingLevel(tile.deg0, tile.terrain, tile.steps, correction && tile.correction || false);
    tile.allNodata = tile.F.every(Number.isNaN);
    if (tile.tex) {
        gl.deleteTexture(tile.tex);
        tile.tex = null;
    }
    if (!tile.allNodata) {
        tile.tex = createFTexture(gl, tile.F, tile.F, null);
    }
}
// One cache entry loads deg0 of the context's step and the model terrain in parallel, plus with the correction on its
// T2m and pressure levels; it's loaded when all are. A failure of deg0 or terrain fails the tile; a failure of T2m
// makes the tile use the "off" result, and a failed level is dropped for that tile. Those are counted with
// onCorrectionFailed and logged once per field per context.
function createDeg0TileCache(opts) {
    const { gl, ctx, onCorrectionFailed, onTileSettled } = opts;
    let correctionOn = opts.correction;
    const tiles = new Set();
    const logged = new Set();
    // A field's values: temperatures K → °C (offset), heights in m. Algorithm: docs/freezing-mask-algorithm.md §2
    const values = async (file, { x, y, z }, abort, offset = 0)=>{
        const v = windyTileValues(await fetchWindyTile(forecastUrl(ctx.model, ctx.path, file, z, x, y), 'png', abort));
        return offset ? v.map((k)=>k + offset) : v;
    };
    // Resolves to null for a failed field; rejects only when aborted.
    const optional = (file, p)=>p.catch((err)=>{
            if (isAbortError(err)) {
                throw err;
            }
            onCorrectionFailed();
            if (!logged.has(file)) {
                logged.add(file);
                console.warn(`[alpine-planner] ${file} failed to load (logged once per context)`, err);
            }
            return null;
        });
    const loadCorrection = async (coords, abort)=>{
        const [t2mC, ...levels] = await Promise.all([
            optional('temp-surface', values('temp-surface', coords, abort, -273.15)),
            ...ctx.model.levels.map((level)=>optional(level, Promise.all([
                    values(`temp-${level}`, coords, abort, -273.15),
                    values(`gh-${level}`, coords, abort)
                ]).then(([tempC, gh])=>({
                        level,
                        tempC,
                        gh
                    }))))
        ]);
        return t2mC ? {
            t2mC,
            levels: levels.filter((l)=>l !== null)
        } : null;
    };
    // Loads a cached tile's missing correction data, then recomputes it on its own.
    const completeCorrection = (tile)=>{
        const abort = new AbortController();
        tile.correctionAbort = abort;
        loadCorrection(tile.coords, abort.signal).then((correction)=>{
            tile.correctionAbort = null;
            tile.correction = correction;
            if (tiles.has(tile)) {
                updateDeg0Texture(gl, tile, correctionOn);
                onTileSettled(); // repaint
            }
        }, ()=>{
            tile.correctionAbort = null; // aborted: the tile was evicted
        });
    };
    const load = async (coords, abort)=>{
        const { x, y, z } = coords;
        const [deg0, terrain, correction] = await Promise.all([
            fetchWindyTile(forecastUrl(ctx.model, ctx.path, 'deg0-surface', z, x, y), 'png', abort),
            loadTerrain(ctx.model.directory, z, x, y),
            correctionOn ? loadCorrection(coords, abort) : undefined
        ]);
        const tile = {
            kind: 'instant',
            coords,
            tex: null,
            deg0: windyTileValues(deg0),
            terrain: terrain.values,
            steps: {
                deg0: deg0.header.step,
                terrain: terrain.step
            },
            correction,
            correctionAbort: null,
            F: new Float32Array(0),
            allNodata: true
        };
        updateDeg0Texture(gl, tile, correctionOn);
        tiles.add(tile);
        if (correctionOn && correction === undefined) {
            completeCorrection(tile); // turned on while this tile loaded
        }
        return tile;
    };
    const cache = createCache('deg0', opts, load, (tile)=>{
        tile.correctionAbort?.abort();
        tiles.delete(tile);
    });
    return {
        cache,
        tiles,
        setCorrection (on) {
            correctionOn = on;
            const start = performance.now();
            for (const tile of tiles){
                if (on && tile.correction === undefined) {
                    if (!tile.correctionAbort) {
                        completeCorrection(tile); // keeps its "off" F until the data arrives
                    }
                } else {
                    updateDeg0Texture(gl, tile, on);
                }
            }
            return performance.now() - start;
        },
        correctionPending: ()=>[
                ...tiles
            ].filter((t)=>t.correctionAbort).length
    };
}

// Folding work on the main thread, in time slices, so dragging the window and panning stay smooth. All sources share
// one queue, lowest step index first: every tile shows its first step soon. A job runs until it's done or the slice
// deadline passes (a corrected tile-step is split by rows) and is then resumed in the next slice.
const SLICE_MS = 8;
const queue = [];
let timer = null;
const stats = {
    queued: 0,
    lastJobMs: null,
    maxJobMs: 0,
    maxSliceMs: 0
};
function queueFold(step, run) {
    const i = queue.findIndex((job)=>job.step > step);
    queue.splice(i < 0 ? queue.length : i, 0, {
        step,
        run,
        spentMs: 0
    });
    timer ??= setTimeout(runSlice, 0);
}
function runSlice() {
    timer = null;
    const start = performance.now();
    const deadline = start + SLICE_MS;
    while(queue.length > 0 && performance.now() < deadline){
        const job = queue[0];
        const t0 = performance.now();
        const done = job.run(deadline);
        job.spentMs += performance.now() - t0;
        if (done) {
            queue.shift();
            stats.lastJobMs = job.spentMs;
            stats.maxJobMs = Math.max(stats.maxJobMs, job.spentMs);
        }
    }
    stats.maxSliceMs = Math.max(stats.maxSliceMs, performance.now() - start);
    if (queue.length > 0) {
        timer = setTimeout(runSlice, 0);
    }
}
const foldQueueStats = ()=>({
        ...stats,
        queued: queue.length
    });

// The running minimum and maximum of the effective freezing level F over a window's steps, per grid node. Pure,
// unit-tested (isoFold.test.ts). Both extremes are always kept, so Min, Max and Both share one fold. Steps may arrive in
// any order; a step that failed simply isn't added.
// Algorithm: docs/freezing-mask-algorithm.md §6.3
function createIsoFold(size = 257 * 257) {
    const min = new Float32Array(size).fill(Infinity);
    const max = new Float32Array(size).fill(-Infinity);
    const nodata = new Uint8Array(size);
    const fold = {
        min,
        max,
        nodata,
        count: 0,
        add (F) {
            fold.count++;
            for(let i = 0; i < size; i++){
                const f = F[i];
                if (Number.isNaN(f)) {
                    nodata[i] = 1;
                } else {
                    if (f < min[i]) {
                        min[i] = f;
                    }
                    if (f > max[i]) {
                        max[i] = f;
                    }
                }
            }
        }
    };
    return fold;
}

// The isotherm mask over a time window (Min / Max / Both). Per deg0 data tile (the same data zoom and tiles as
// Instant), every window step's F is computed exactly as Instant's (deg0, the model terrain and, with the lapse rate
// correction, T2m and the pressure levels) and folded into its minimum and maximum (isoFold.ts):
// - the step files go through the request scheduler and step cache shared with the forecast layer
//   (src/lib/stepTiles.ts), with the same priority (view centre, then step order);
// - each step's F is computed from the shared time-sliced fold queue (src/lib/foldQueue.ts), in row chunks;
// - a tile is loaded (drawn) from its first folded step and refines as the others arrive: its texture is re-uploaded
//   at most every UPLOAD_INTERVAL_MS while it loads, and once when complete.
// A step whose deg0 fails (after the scheduler's retry) is left out and counted; a failed T2m makes that step use the
// "off" result (counted with the failed steps in the status, apart in debug), and a failed level is dropped for that
// step, as for Instant. One cache per window context (steps,
// model, run, premium status, correction); Min, Max and Both share it.
// Algorithm: docs/freezing-mask-algorithm.md §6.3
const SIZE$2 = 257 * 257;
const ROWS_PER_CHECK$1 = 16; // a tile-step's F is computed in chunks of this many rows between deadline checks
const UPLOAD_INTERVAL_MS$1 = 300;
// A step's files: deg0, plus with the correction T2m and temperature and height per level.
const stepFiles$1 = (correction, levels)=>correction ? [
        'deg0-surface',
        'temp-surface',
        ...levels.flatMap((l)=>[
                `temp-${l}`,
                `gh-${l}`
            ])
    ] : [
        'deg0-surface'
    ];
// A whole tile's values (offset: K → °C).
const decodeTile = (tile, offset = 0)=>{
    const v = windyTileValues(tile);
    return offset ? v.map((k)=>k + offset) : v;
};
// One node's value, as a one-node array (the debug readout).
const decodeNode = (i)=>({ header, grid, mask }, offset = 0)=>Float32Array.of(Number.isFinite(header.min) && Number.isFinite(header.step) && !(mask && mask[i] >= 128) ? header.min + header.step * grid[i] + offset : NaN);
// One step's inputs to effectiveFreezingLevel; deg0 must be there. Without T2m the step uses the "off" result; a level
// missing its temperature or height is dropped.
// Algorithm: docs/freezing-mask-algorithm.md §2, §4
function stepInput(files, levels, decode) {
    const deg0 = files.get('deg0-surface');
    const t2m = files.get('temp-surface');
    const correction = t2m ? {
        t2mC: decode(t2m, -273.15),
        levels: levels.filter((l)=>files.get(`temp-${l}`) && files.get(`gh-${l}`)).map((l)=>({
                tempC: decode(files.get(`temp-${l}`), -273.15),
                gh: decode(files.get(`gh-${l}`))
            }))
    } : false;
    return {
        deg0: decode(deg0),
        deg0Step: deg0.header.step,
        correction
    };
}
function createWindowTileCache(opts) {
    const { gl, ctx, correction, onCorrectionFailed, onTileSettled } = opts;
    const { model, paths } = ctx;
    const { steps } = ctx.selection;
    const files = stepFiles$1(correction, model.levels);
    const tiles = new Set();
    let lastUploadAt = null;
    const url = ({ z, x, y }, step, file)=>forecastUrl(model, paths[step], file, z, x, y);
    const drop = (tile)=>{
        tile.dead = true;
        tile.cancels.forEach((cancel)=>cancel());
        tile.cancels = [];
        if (tile.uploadTimer) {
            clearTimeout(tile.uploadTimer);
        }
        tiles.delete(tile);
    };
    // Computes one step's F from the fold queue, in row chunks until the slice deadline, and folds it.
    function queueStep(tile, step, got, terrain, onFolded) {
        let input = null;
        let F = null;
        let node = 0;
        queueFold(step, (deadline)=>{
            if (tile.dead) {
                return true;
            }
            input ??= stepInput(got, model.levels, decodeTile);
            F ??= new Float32Array(SIZE$2);
            const freezingSteps = {
                deg0: input.deg0Step,
                terrain: terrain.step
            };
            while(node < SIZE$2){
                const to = Math.min(node + 257 * ROWS_PER_CHECK$1, SIZE$2);
                effectiveFreezingLevel(input.deg0, terrain.values, freezingSteps, input.correction, F, node, to);
                node = to;
                if (performance.now() >= deadline) {
                    break;
                }
            }
            if (node < SIZE$2) {
                return false;
            }
            tile.fold.add(F);
            tile.loaded++;
            onFolded();
            return true;
        });
    }
    // Resolves once the tile has data (its first upload); rejects when aborted, when the terrain fails or when every
    // step failed.
    const load = (coords, abort)=>new Promise((resolve, reject)=>{
            const tile = {
                kind: 'window',
                coords,
                tex: null,
                allNodata: true,
                terrain: null,
                fold: createIsoFold(),
                loaded: 0,
                failed: new Set(),
                fellBack: new Set(),
                complete: false,
                cancels: [],
                dead: false,
                uploadTimer: null,
                uploadedAt: -Infinity
            };
            tiles.add(tile);
            const fail = (err)=>{
                drop(tile);
                reject(err);
            };
            abort.addEventListener('abort', ()=>fail(new DOMException('aborted', 'AbortError')));
            const terrain = loadTerrain(model.directory, coords.z, coords.x, coords.y);
            terrain.then((grid)=>tile.terrain = grid, fail);
            const upload = ()=>{
                tile.uploadTimer = null;
                if (tile.dead) {
                    return;
                }
                if (tile.tex) {
                    gl.deleteTexture(tile.tex);
                    tile.tex = null;
                }
                const { min, max, nodata } = tile.fold;
                tile.allNodata = nodata.every(Boolean);
                if (!tile.allNodata) {
                    tile.tex = createFTexture(gl, min, max, nodata);
                }
                tile.uploadedAt = lastUploadAt = performance.now();
                resolve(tile); // the first upload makes the tile drawable
                onTileSettled(); // repaint
            };
            const settle = ()=>{
                tile.complete = tile.loaded + tile.failed.size === steps.length;
                if (tile.fold.count === 0) {
                    if (tile.complete) {
                        fail(new Error(`every step failed for deg0 tile ${coords.z}/${coords.x}/${coords.y}`));
                    }
                } else if (tile.complete) {
                    if (tile.uploadTimer) {
                        clearTimeout(tile.uploadTimer);
                    }
                    upload();
                } else {
                    const wait = Math.max(0, tile.uploadedAt + UPLOAD_INTERVAL_MS$1 - performance.now());
                    tile.uploadTimer ??= setTimeout(upload, wait);
                }
            };
            steps.forEach((_, step)=>{
                const got = new Map();
                const arrived = (file, stepTile)=>{
                    got.set(file, stepTile);
                    if (!stepTile && file !== 'deg0-surface') {
                        onCorrectionFailed();
                    }
                    if (got.size < files.length || tile.dead) {
                        return;
                    }
                    if (!got.get('deg0-surface')) {
                        tile.failed.add(step);
                        settle();
                        return;
                    }
                    if (correction && !got.get('temp-surface')) {
                        tile.fellBack.add(step);
                    }
                    terrain.then((grid)=>queueStep(tile, step, got, grid, settle), ()=>{});
                };
                for (const file of files){
                    const u = url(coords, step, file);
                    const cached = cachedStepTile(u);
                    if (cached) {
                        arrived(file, cached);
                    } else {
                        const onLoad = (t)=>arrived(file, t);
                        const onFail = ()=>arrived(file, null);
                        tile.cancels.push(requestStepTile(u, {
                            ...coords,
                            step,
                            onLoad,
                            onFail
                        }));
                    }
                }
            });
        });
    const cache = createCache('deg0 window', opts, load, drop);
    return {
        cache,
        stats () {
            const all = [
                ...tiles
            ];
            return {
                tiles: all.length,
                complete: all.filter((t)=>t.complete).length,
                loaded: all.reduce((sum, t)=>sum + t.loaded, 0),
                needed: all.length * steps.length,
                failed: all.reduce((sum, t)=>sum + t.failed.size, 0),
                failedSteps: new Set(all.flatMap((t)=>[
                        ...t.failed,
                        ...t.fellBack
                    ])).size,
                fellBack: new Set(all.flatMap((t)=>[
                        ...t.fellBack
                    ])).size,
                lastUploadAt
            };
        },
        inspect (tile, node) {
            const terrain = tile.terrain;
            return steps.map((_, step)=>{
                const got = new Map(files.map((file)=>[
                        file,
                        cachedStepTile(url(tile.coords, step, file)) ?? null
                    ]));
                if (!terrain || !got.get('deg0-surface')) {
                    return NaN;
                }
                const input = stepInput(got, model.levels, decodeNode(node));
                const freezingSteps = {
                    deg0: input.deg0Step,
                    terrain: terrain.step
                };
                return freezingNode(0, input.deg0, Float32Array.of(terrain.values[node]), freezingSteps, input.correction).F;
            });
        }
    };
}

// The real elevation-mask CustomLayerInterface. Tile management is
// L.TileCache's classic API (tiles.ts); geometry is one quad per drawn tile
// in Mercator pixel space (docs/windy-integration.md); overlapping
// ancestor/descendant tiles from the pyramid are resolved with the stencil
// test, as Windy's own raster layers do (most detailed tile wins).
// Same rule as Windy's wind particles: from MapLibre zoom
// grayMapZoomEnd - 0.5 the opaque topo map covers bucket 350.
function bucketForZoom(maplibreZoom) {
    return maplibreZoom < grayMapZoomEnd - 0.5 ? LAYER_BUCKET : LAYER_BUCKET_HIGH_ZOOM;
}
function clamp(v, lo, hi) {
    return Math.min(Math.max(v, lo), hi);
}
function bilinearSample(grid, col, row) {
    const c = clamp(col, 0, 256);
    const r = clamp(row, 0, 256);
    const c0 = Math.floor(c);
    const r0 = Math.floor(r);
    const c1 = Math.min(c0 + 1, 256);
    const r1 = Math.min(r0 + 1, 256);
    const fc = c - c0;
    const fr = r - r0;
    const top = grid[r0 * 257 + c0] * (1 - fc) + grid[r0 * 257 + c1] * fc;
    const bottom = grid[r1 * 257 + c0] * (1 - fc) + grid[r1 * 257 + c1] * fc;
    return top * (1 - fr) + bottom * fr;
}
// A window cache is loaded once its tiles have data (their first step).
const isFullyLoaded = (c)=>c.cache.requestedTilesCount > 0 && c.cache.pendingTilesCount === 0;
// Maps an elevation tile's local [0,1]^2 into the deg0 tile (zd) containing it: offset x/y, scale.
function deg0Rect(x, y, z, zd) {
    const n = 2 ** (z - zd);
    const mod = (v)=>(v % n + n) % n; // x may be unwrapped (negative)
    return [
        mod(x) / n,
        mod(y) / n,
        1 / n
    ];
}
function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) {
        throw new Error('gl.createShader failed');
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(`shader compile error: ${log ?? '(no log)'}`);
    }
    return shader;
}
// x is NOT clamped: across the antimeridian MapLibre's getBounds() returns unwrapped longitudes, so x may be
// negative or >= n. L.TileCache copes with that (checked in leaflet-gl-src.js): update() loads the wrapped, deduplicated
// tiles, getOrderedTilePyramid() accepts unwrapped bounds and returns tiles with unwrapped x (one per world copy), and
// getData() accepts them too. So x stays unwrapped for drawing and only loadTile wraps it. At most one world is requested.
function viewTileZ$1(map) {
    return clamp(Math.floor(map.getZoom() + 1), MIN_TILE_ZOOM, MAX_TILE_ZOOM);
}
function viewTileBounds(map, tileZ) {
    const n = 2 ** tileZ;
    const b = map.getBounds();
    let xMin = Math.floor(mercatorX(b.getWest()) * n);
    let xMax = Math.floor(mercatorX(b.getEast()) * n);
    if (xMax - xMin >= n) {
        xMin = Math.floor((xMin + xMax) / 2) - Math.floor(n / 2); // low zoom: several world copies, keep one around the centre
        xMax = xMin + n - 1;
    }
    return {
        min: {
            x: xMin,
            y: clamp(Math.floor(mercatorY(b.getNorth()) * n), 0, n - 1)
        },
        max: {
            x: xMax,
            y: clamp(Math.floor(mercatorY(b.getSouth()) * n), 0, n - 1)
        }
    };
}
function createElevationMaskLayer(opts) {
    const { id } = opts;
    let map$1 = null;
    let gl = null;
    let program = null;
    let quadBuffer = null;
    let aLocal = -1;
    let uMatrix = null;
    let uQuadBounds = null;
    let uMin = null;
    let uStep = null;
    let uFrom = null;
    let uTo = null;
    let uOpacity = null;
    let uDebugRaw = null;
    let uDebugBorders = null;
    let uTileSampler = null;
    let uMode = null;
    let uFSampler = null;
    let uD0Rect = null;
    let uAllNodata = null;
    let uOffset = null;
    let uIso = null;
    let uBandOpacity = null;
    let uLineWidth = null;
    let cache = null;
    let from = opts.initialFrom;
    let to = opts.initialTo;
    let debugRaw = false;
    let debugBorders = false;
    let hiddenForGlobe = false;
    let failedCount = 0;
    let renderCount = 0;
    let currentBucket = null;
    let lastTileZ = null;
    let lastMapZoom = null;
    let lastPyramid = [];
    let mode = 'elevation';
    let offset = 0;
    let isoMode = 'instant';
    let deg0Ctx = null; // Instant
    let windowCtx = null; // Min / Max / Both
    let deg0 = null; // the current context's tiles
    let deg0Previous = null; // drawn where the current context's tiles aren't loaded yet
    let deg0PreviousSince = 0;
    let deg0Failed = 0;
    let lapseCorrection = false;
    let correctionFailed = 0;
    let recomputeMs = null;
    let lastDeg0Z = null;
    const retiring = new Set();
    // Freezing mode loads the deg0 tiles for the view at min(tileZ, the model's max zoom).
    function updateDeg0Cache() {
        if (!map$1 || !deg0 || mode !== 'freezing') {
            return;
        }
        const zd = Math.min(viewTileZ$1(map$1), deg0.maxZoom);
        deg0.cache.update(viewTileBounds(map$1, zd), zd);
        lastDeg0Z = zd;
    }
    function onMapMove() {
        if (!map$1 || !cache) {
            return;
        }
        const tileZ = viewTileZ$1(map$1);
        cache.update(viewTileBounds(map$1, tileZ), tileZ);
        updateDeg0Cache();
    }
    // The tiles to draw: Instant's step (the correction is applied in place), or the window's fold (min, max and both
    // share it; the correction makes a new fold). null: nothing to draw, the panel shows why.
    function wantedKey() {
        if (isoMode === 'instant') {
            return deg0Ctx?.ok ? deg0Ctx.key : null;
        }
        return windowCtx ? `${windowCtx.key}/${lapseCorrection ? 'corrected' : 'off'}` : null;
    }
    // A replaced window cache is disposed a little later, so the new one has registered the step tiles they share.
    function dispose(c) {
        if (!c.window) {
            c.cache.dispose();
            return;
        }
        const entry = {
            timer: setTimeout(()=>{
                retiring.delete(entry);
                c.cache.dispose();
            }, WINDOW_RETIRE_DELAY_MS),
            cache: c.cache
        };
        retiring.add(entry);
    }
    function createDeg0Cache(gl, key) {
        const opts = {
            gl,
            correction: lapseCorrection,
            onCorrectionFailed: ()=>correctionFailed++,
            onTileFailed: ()=>deg0Failed++,
            onTileSettled: ()=>map$1?.triggerRepaint()
        };
        if (isoMode !== 'instant' && windowCtx) {
            const window = {
                ...createWindowTileCache({
                    ...opts,
                    ctx: windowCtx
                }),
                ctx: windowCtx
            };
            return {
                key,
                maxZoom: windowCtx.model.maxZoom,
                cache: window.cache,
                instant: null,
                window
            };
        }
        const ctx = deg0Ctx;
        const instant = createDeg0TileCache({
            ...opts,
            ctx
        });
        return {
            key,
            maxZoom: ctx.model.maxZoom,
            cache: instant.cache,
            instant,
            window: null
        };
    }
    // A new context gets a new cache. The better loaded of the current and previous caches stays as the fallback
    // (fast timeline scrubbing creates several caches before any is complete); the other is disposed. Never called
    // from render(), so no disposed texture is bound in the current frame.
    function syncDeg0Cache() {
        const key = wantedKey();
        if (!gl || key === null || key === deg0?.key) {
            return;
        }
        if (deg0 && deg0Previous && !isFullyLoaded(deg0)) {
            dispose(deg0);
        } else {
            if (deg0Previous) {
                dispose(deg0Previous);
            }
            deg0Previous = deg0;
        }
        deg0 = createDeg0Cache(gl, key);
        deg0PreviousSince = Date.now();
        updateDeg0Cache();
    }
    // The deg0 tile covering an elevation tile: the current context first, then the previous one; the deg0 zoom is
    // min(z, maxZoom), or coarser if only an ancestor is loaded. x stays unwrapped (getData accepts it).
    function findDeg0(x, y, z) {
        for (const c of [
            deg0,
            deg0Previous
        ]){
            if (!c) {
                continue;
            }
            for(let zd = Math.min(z, c.maxZoom); zd >= 0; zd--){
                const tile = c.cache.getData({
                    x: x >> z - zd,
                    y: y >> z - zd,
                    z: zd
                });
                if (tile) {
                    return {
                        tile,
                        zd,
                        c
                    };
                }
            }
        }
        return null;
    }
    function onZoom() {
        if (!map$1) {
            return;
        }
        const desiredBucket = bucketForZoom(map$1.getZoom());
        if (desiredBucket !== currentBucket) {
            map.moveMapLibreOrderedLayerToBucket(id, desiredBucket);
            currentBucket = desiredBucket;
        }
    }
    return {
        id,
        type: 'custom',
        renderingMode: '2d',
        onAdd (mapInstance, glContext) {
            map$1 = mapInstance;
            if (!(glContext instanceof WebGL2RenderingContext)) {
                console.warn('[alpine-planner] elevation mask requires WebGL2, which is not available here');
                return;
            }
            gl = glContext;
            program = gl.createProgram();
            if (!program) {
                throw new Error('gl.createProgram failed');
            }
            gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
            gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
            gl.linkProgram(program);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                throw new Error(`program link error: ${gl.getProgramInfoLog(program) ?? '(no log)'}`);
            }
            aLocal = gl.getAttribLocation(program, 'aLocal');
            uMatrix = gl.getUniformLocation(program, 'u_matrix');
            uQuadBounds = gl.getUniformLocation(program, 'u_quadBounds');
            uMin = gl.getUniformLocation(program, 'u_min');
            uStep = gl.getUniformLocation(program, 'u_step');
            uFrom = gl.getUniformLocation(program, 'u_from');
            uTo = gl.getUniformLocation(program, 'u_to');
            uOpacity = gl.getUniformLocation(program, 'u_opacity');
            uDebugRaw = gl.getUniformLocation(program, 'u_debugRaw');
            uDebugBorders = gl.getUniformLocation(program, 'u_debugBorders');
            uTileSampler = gl.getUniformLocation(program, 'u_tile');
            uMode = gl.getUniformLocation(program, 'u_mode');
            uFSampler = gl.getUniformLocation(program, 'u_F');
            uD0Rect = gl.getUniformLocation(program, 'u_d0rect');
            uAllNodata = gl.getUniformLocation(program, 'u_allNodata');
            uOffset = gl.getUniformLocation(program, 'u_offset');
            uIso = gl.getUniformLocation(program, 'u_iso');
            uBandOpacity = gl.getUniformLocation(program, 'u_bandOpacity');
            uLineWidth = gl.getUniformLocation(program, 'u_lineWidth');
            quadBuffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
                0,
                0,
                1,
                0,
                0,
                1,
                1,
                1
            ]), gl.STATIC_DRAW);
            cache = createTileCache({
                gl,
                onTileFailed: ()=>failedCount++,
                onTileSettled: ()=>map$1?.triggerRepaint()
            });
            syncDeg0Cache();
            currentBucket = bucketForZoom(map$1.getZoom());
            map$1.on('zoom', onZoom);
            map$1.on('move', onMapMove);
            void map$1.once('render', onMapMove);
        },
        onRemove () {
            // Remove first: unhook
            // listeners and free GL resources before anything else reads state.
            if (map$1) {
                map$1.off('zoom', onZoom);
                map$1.off('move', onMapMove);
            }
            cache?.dispose(); // calls beforeTileDeleted for every cached tile -> deletes textures
            cache = null;
            retiring.forEach(({ timer, cache: retired })=>{
                clearTimeout(timer);
                retired.dispose();
            });
            retiring.clear();
            deg0?.cache.dispose();
            deg0Previous?.cache.dispose();
            deg0 = null;
            deg0Previous = null;
            if (gl) {
                if (program) {
                    gl.deleteProgram(program);
                }
                if (quadBuffer) {
                    gl.deleteBuffer(quadBuffer);
                }
            }
            map$1 = null;
            gl = null;
            program = null;
            lastPyramid = [];
        },
        render (glContext, args) {
            if (!map$1 || !gl || !program || !cache) {
                return;
            }
            renderCount++;
            let globeActive = false;
            try {
                globeActive = isGlobeActive();
            } catch  {
                globeActive = false;
            }
            hiddenForGlobe = globeActive;
            if (globeActive) {
                return;
            }
            const freezing = mode === 'freezing';
            if (freezing && (wantedKey() === null || !deg0)) {
                return; // no usable freezing level: the panel shows the reason
            }
            // Before anything is bound: drop the previous context's tiles once the current ones cover the view.
            if (deg0 && deg0Previous && (isFullyLoaded(deg0) || Date.now() - deg0PreviousSince > DEG0_PREVIOUS_MAX_MS)) {
                deg0Previous.cache.dispose();
                deg0Previous = null;
            }
            const zoom = map$1.getZoom();
            const worldSize = 512 * 2 ** zoom;
            const tileZ = viewTileZ$1(map$1);
            lastTileZ = tileZ;
            lastMapZoom = zoom;
            let pyramid = [];
            try {
                pyramid = cache.getOrderedTilePyramid(viewTileBounds(map$1, tileZ), tileZ, MAX_LOWER_ZOOM_ALLOWED, 0);
            } catch (err) {
                console.warn('[alpine-planner] getOrderedTilePyramid failed', err);
            }
            lastPyramid = pyramid;
            gl.useProgram(program);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.disable(gl.DEPTH_TEST);
            gl.disable(gl.CULL_FACE);
            // Tiles from the pyramid can overlap (an ancestor plus some loaded
            // children); the stencil test picks the most detailed one per pixel
            // (as Windy's own raster layers do).
            gl.enable(gl.STENCIL_TEST);
            gl.stencilMask(0xff);
            gl.clearStencil(0);
            gl.clear(gl.STENCIL_BUFFER_BIT);
            gl.stencilFunc(gl.NOTEQUAL, 1, 0xff);
            gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
            gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
            gl.enableVertexAttribArray(aLocal);
            gl.vertexAttribPointer(aLocal, 2, gl.FLOAT, false, 0, 0);
            gl.activeTexture(gl.TEXTURE0);
            gl.uniform1i(uTileSampler, 0);
            gl.uniformMatrix4fv(uMatrix, false, args.modelViewProjectionMatrix);
            gl.uniform1f(uFrom, from);
            // The top slider position means "no upper limit".
            gl.uniform1f(uTo, to >= MAX_ELEVATION ? 1e6 : to);
            gl.uniform1f(uOpacity, MASK_OPACITY);
            gl.uniform1i(uDebugRaw, debugRaw ? 1 : 0);
            gl.uniform1i(uDebugBorders, debugBorders ? 1 : 0);
            gl.uniform1i(uMode, freezing ? 1 : 0);
            gl.uniform1i(uFSampler, 1);
            gl.uniform1f(uOffset, offset);
            gl.uniform1i(uIso, isoMode === 'min' ? 1 : isoMode === 'both' ? 2 : 0);
            gl.uniform1f(uBandOpacity, BOTH_BAND_OPACITY);
            gl.uniform1f(uLineWidth, BOTH_LINE_WIDTH_PX);
            const drawQuad = (x, y, z, data)=>{
                if (!gl) {
                    return;
                }
                const n = 2 ** z;
                gl.uniform4f(uQuadBounds, x / n * worldSize, y / n * worldSize, (x + 1) / n * worldSize, (y + 1) / n * worldSize);
                gl.uniform1f(uMin, data.header.min);
                gl.uniform1f(uStep, data.header.step);
                gl.bindTexture(gl.TEXTURE_2D, data.tex);
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            };
            const bindDeg0 = (x, y, z, { tile, zd })=>{
                if (!gl) {
                    return;
                }
                gl.uniform3f(uD0Rect, ...deg0Rect(x, y, z, zd));
                gl.uniform1i(uAllNodata, tile.allNodata ? 1 : 0);
                if (tile.tex) {
                    gl.activeTexture(gl.TEXTURE1);
                    gl.bindTexture(gl.TEXTURE_2D, tile.tex);
                    gl.activeTexture(gl.TEXTURE0);
                }
            };
            // Data tiles, highest zoom first so the most detailed tile wins the
            // stencil claim on any overlapping pixel. An ancestor tile is drawn
            // at its own extent, not the child's -- no sub-rectangle math needed.
            for(let i = pyramid.length - 1; i >= 0; i--){
                const coords = pyramid[i];
                const data = cache.getData(coords);
                if (!data) {
                    continue;
                }
                if (freezing) {
                    // No deg0 tile loaded yet: skip, rather than flash fully dimmed.
                    const found = findDeg0(coords.x, coords.y, coords.z);
                    if (!found) {
                        continue;
                    }
                    bindDeg0(coords.x, coords.y, coords.z, found);
                }
                drawQuad(coords.x, coords.y, coords.z, data);
            }
            if (freezing) {
                gl.activeTexture(gl.TEXTURE1);
                gl.bindTexture(gl.TEXTURE_2D, null);
                gl.activeTexture(gl.TEXTURE0);
            }
            gl.disable(gl.STENCIL_TEST);
            gl.disable(gl.BLEND);
            // We used the stencil test this frame; reset it after drawing, as Windy's
            // raster layers do, so MapLibre knows to redraw its own stencil masks.
            map$1.painter?.clearStencil?.();
        },
        setRange (newFrom, newTo) {
            from = newFrom;
            to = newTo;
            map$1?.triggerRepaint();
        },
        setMode (newMode) {
            mode = newMode;
            updateDeg0Cache();
            map$1?.triggerRepaint();
        },
        setOffset (metres) {
            offset = metres;
            map$1?.triggerRepaint();
        },
        setDeg0Context (ctx) {
            deg0Ctx = ctx;
            syncDeg0Cache();
            map$1?.triggerRepaint();
        },
        // Switching between Min, Max and Both only changes the shader; from or to Instant changes the tiles.
        setIsoMode (mode) {
            isoMode = mode;
            syncDeg0Cache();
            map$1?.triggerRepaint();
        },
        setWindowContext (ctx) {
            windowCtx = ctx;
            syncDeg0Cache();
            map$1?.triggerRepaint();
        },
        // Instant: recomputes F for every cached Instant tile, current and previous context; turning it on loads each
        // tile's missing correction data first, turning it off needs no network. Min / Max / Both: a new fold.
        setLapseCorrection (on) {
            if (on === lapseCorrection) {
                return;
            }
            lapseCorrection = on;
            recomputeMs = (deg0?.instant?.setCorrection(on) ?? 0) + (deg0Previous?.instant?.setCorrection(on) ?? 0);
            syncDeg0Cache();
            map$1?.triggerRepaint();
        },
        setDebugOptions ({ raw, borders }) {
            debugRaw = raw;
            debugBorders = borders;
            map$1?.triggerRepaint();
        },
        getDebugCounts () {
            return {
                tileZ: lastTileZ,
                mapZoom: lastMapZoom,
                cached: cache?.cachedTilesCount ?? 0,
                pending: cache?.pendingTilesCount ?? 0,
                failed: failedCount,
                renders: renderCount,
                bucket: currentBucket,
                deg0Key: deg0?.key ?? null,
                deg0Z: lastDeg0Z,
                deg0Cached: deg0?.cache.cachedTilesCount ?? 0,
                deg0Pending: deg0?.cache.pendingTilesCount ?? 0,
                deg0Failed,
                deg0Previous: deg0Previous !== null,
                aref: deg0Ctx?.ok && getAref(deg0Ctx.model.directory) || windowCtx && getAref(windowCtx.model.directory) || null,
                correctionPending: deg0?.instant?.correctionPending() ?? 0,
                correctionFailed,
                recomputeMs,
                window: deg0?.window?.stats() ?? null
            };
        },
        isHiddenForGlobe () {
            return hiddenForGlobe;
        },
        sampleAt (lngLat) {
            if (!cache || lastPyramid.length === 0) {
                return null;
            }
            const mx = mercatorX(lngLat.lng);
            const my = mercatorY(lngLat.lat);
            // Highest zoom first, matching render's stencil priority, so the
            // readout always matches what's visually on top.
            for(let i = lastPyramid.length - 1; i >= 0; i--){
                const c = lastPyramid[i];
                const n = 2 ** c.z;
                const x0 = c.x / n;
                const x1 = (c.x + 1) / n;
                const y0 = c.y / n;
                const y1 = (c.y + 1) / n;
                // the pyramid's x is unwrapped: shift the cursor into this tile's world copy
                const mxShifted = mx + Math.floor(x0);
                if (mxShifted < x0 || mxShifted >= x1 || my < y0 || my >= y1) {
                    continue;
                }
                const data = cache.getData(c);
                if (!data) {
                    continue;
                }
                const col = (mxShifted - x0) / (x1 - x0) * 256;
                const row = (my - y0) / (y1 - y0) * 256;
                const v = bilinearSample(data.grid, col, row);
                const h = data.header.min + data.header.step * v;
                const found = mode === 'freezing' ? findDeg0(c.x, c.y, c.z) : null;
                let deg0Sample = null;
                let windowSample = null;
                const [ox, oy, scale] = found ? deg0Rect(c.x, c.y, c.z, found.zd) : [
                    0,
                    0,
                    1
                ];
                const dCol = (ox + col / 256 * scale) * 256;
                const dRow = (oy + row / 256 * scale) * 256;
                const node = Math.round(clamp(dRow, 0, 256)) * 257 + Math.round(clamp(dCol, 0, 256));
                if (found?.tile.kind === 'window' && found.c.window) {
                    const { tile } = found;
                    const FminPx = bilinearSample(tile.fold.min, dCol, dRow);
                    const FmaxPx = bilinearSample(tile.fold.max, dCol, dRow);
                    windowSample = tile.fold.nodata[node] || !Number.isFinite(FminPx) || !Number.isFinite(FmaxPx) ? {
                        nodata: true
                    } : {
                        nodata: false,
                        steps: found.c.window.ctx.selection.steps,
                        F: found.c.window.inspect(tile, node),
                        FminPx,
                        FmaxPx
                    };
                } else if (found?.tile.kind === 'instant') {
                    const { tile } = found;
                    const corr = lapseCorrection && tile.correction || false;
                    const r = freezingNode(node, tile.deg0, tile.terrain, tile.steps, corr);
                    const Fpx = tile.allNodata ? NaN : bilinearSample(tile.F, dCol, dRow); // NaN near nodata
                    if (Number.isNaN(r.F) || Number.isNaN(Fpx)) {
                        deg0Sample = {
                            nodata: true
                        };
                    } else {
                        const terrain = tile.terrain[node];
                        deg0Sample = {
                            nodata: false,
                            deg0: tile.deg0[node],
                            terrain,
                            correction: !lapseCorrection ? 'off' : tile.correction === undefined ? 'loading' : tile.correction === null ? 'T2m failed' : 'on',
                            t2mC: corr ? corr.t2mC[node] : null,
                            profile: corr ? corr.levels.map(({ level, gh, tempC })=>({
                                    level,
                                    gh: gh[node],
                                    tempC: tempC[node],
                                    ignored: !(gh[node] > terrain) || Number.isNaN(tempC[node])
                                })) : [],
                            l0: corr && !r.noLevel && !Number.isNaN(r.l0z) ? {
                                level: corr.levels.find((l)=>l.gh[node] === r.l0z)?.level ?? '?',
                                gh: r.l0z,
                                tempC: r.l0t
                            } : null,
                            below: corr && !Number.isNaN(r.belowZ) ? {
                                level: corr.levels.find((l)=>l.gh[node] === r.belowZ)?.level ?? '?',
                                gh: r.belowZ,
                                tempC: r.belowT
                            } : null,
                            tFree: r.tFree,
                            delta: r.delta,
                            d0: r.d0,
                            d: Math.max(terrain - h, 0),
                            w: Math.min(1, Math.max(terrain - h, 0) / FADE_DEPTH),
                            branch: r.branch,
                            F: r.F,
                            Fpx
                        };
                    }
                }
                return {
                    tileZ: c.z,
                    x: c.x,
                    y: c.y,
                    row: Math.round(clamp(row, 0, 256)),
                    col: Math.round(clamp(col, 0, 256)),
                    v: Math.round(v),
                    h,
                    deg0: deg0Sample,
                    window: windowSample
                };
            }
            return null;
        }
    };
}

// Temperature at any height for one grid node and step: the model's 2 m temperature moved from the model terrain to
// a real terrain height, with the node's own profile. Kelvin throughout. Pure and framework-free (node:test).
// T at each of the ascending `heights` (m) for node i, into `out` (K); NaN where z_s or T2m is nodata. Walks the
// heights and the sorted profile together:
// ① T2m + Γ_s · d + min(1, d / 300 m) · Δ at depth d below z_s (the free air, the surface offset Δ fading out),
// ② linear between the profile points, ③ Γ_s above the top.
// Algorithm: docs/forecast-layer-algorithm.md §7.3
function temperatureAtHeights(i, zs, t2m, levels, heights, out) {
    if (Number.isNaN(zs) || Number.isNaN(t2m)) {
        out.fill(NaN, 0, heights.length);
        return;
    }
    const top = buildProfile(i, zs, t2m, levels, 'tempK') - 1;
    const delta = surfaceOffset().delta;
    const { z, t } = profile;
    let k = 1;
    for(let j = 0; j < heights.length; j++){
        const h = heights[j];
        if (h <= zs) {
            out[j] = temperatureBelow(t2m, delta, zs - h); // ①
        } else if (h > z[top]) {
            out[j] = t[top] - STANDARD_LAPSE_RATE * (h - z[top]); // ③
        } else {
            while(z[k] < h){
                k++;
            }
            const dz = z[k] - z[k - 1];
            out[j] = dz > 0 ? t[k - 1] + (t[k] - t[k - 1]) * (h - z[k - 1]) / dz : t[k]; // ②
        }
    }
}
// T at one height, with the branch, the surface offset and the profile: the picker and the debug readout.
// Algorithm: docs/forecast-layer-algorithm.md §7.3
function temperatureAt(h, i, zs, t2m, levels) {
    const out = new Float32Array(1);
    temperatureAtHeights(i, zs, t2m, levels, Float64Array.of(h), out);
    const valid = !Number.isNaN(zs) && !Number.isNaN(t2m);
    const n = valid ? buildProfile(i, zs, t2m, levels, 'tempK') : 0;
    const surface = valid ? surfaceOffset() : null;
    const d = Math.max(zs - h, 0);
    return {
        t: out[0],
        branch: h <= zs ? 1 : n > 0 && h > profile.z[n - 1] ? 3 : 2,
        l0: surface?.hasLevel ? {
            z: surface.l0z,
            t: surface.l0t
        } : null,
        below: surface && !Number.isNaN(surface.belowZ) ? {
            z: surface.belowZ,
            t: surface.belowT
        } : null,
        tFree: surface?.tFree ?? NaN,
        delta: surface?.delta ?? NaN,
        d,
        w: Math.min(1, d / FADE_DEPTH),
        profile: Array.from({
            length: n
        }, (_, k)=>({
                z: profile.z[k],
                t: profile.t[k]
            }))
    };
}

// Height bands: a data tile's corrected values at K heights relative to each node's own model terrain, which pressure
// levels a tile needs, and the min/max fold of corrected steps per band. Kelvin. Pure and framework-free (node:test).
const BAND_FLOOR = -500; // m: target terrain range floor, before deriving shared relative offsets
const BAND_CEILING = 9000; // m: target terrain range ceiling; individual node bands can extend beyond it
const BAND_SPACING = 150; // m: a multiple of it at 0 and −FADE_DEPTH, the profile's sharpest corners
const WIDE_BAND_SPACING = 300; // m: when BAND_SPACING would need more than MAX_BANDS
const MAX_BANDS = 48; // spacing-switch threshold, not a hard cap on the final count
const BELOW_TERRAIN = 200; // m below the lowest real terrain
const ABOVE_REAL_TERRAIN = 1500; // m above the averaged real terrain maximum: its summits are higher
const LEVEL_MARGIN = 600; // m around the band range: real level heights vary with the weather
// The standard-atmosphere height of each profile level (m).
const STANDARD_HEIGHTS = {
    '950h': 540,
    '925h': 762,
    '900h': 988,
    '850h': 1457,
    '800h': 1949,
    '700h': 3012,
    '600h': 4206,
    '500h': 5574
};
// The band offsets for a tile, from its model terrain range and its real terrain range (m): from the lowest real
// terrain under the highest model terrain to the top over the lowest one, in multiples of S, so the offsets 0 and
// −300 m (the corners at z_s and at the end of the fade) are always bands.
// Algorithm: docs/forecast-layer-algorithm.md §7.5
function bandRange(zsMin, zsMax, eMin, eMax) {
    const bottom = Math.max(eMin - BELOW_TERRAIN, BAND_FLOOR);
    const top = Math.min(eMax + ABOVE_REAL_TERRAIN, BAND_CEILING);
    const range = (S)=>{
        const oLo = Math.min(Math.floor((bottom - zsMax) / S) * S, -FADE_DEPTH);
        const oHi = Math.max(Math.ceil((top - zsMin) / S) * S, 0);
        return {
            oLo,
            S,
            K: (oHi - oLo) / S + 1,
            hi: Math.max(top, zsMax)
        };
    };
    const narrow = range(BAND_SPACING);
    return narrow.K <= MAX_BANDS ? narrow : range(WIDE_BAND_SPACING);
}
// The levels to fetch for a tile, by height: those whose standard height lies in [zsMin − 600 m, hi + 600 m], plus
// one beyond each end where there is one. Below the model terrain only the levels just above and below it are used, so
// the range starts at the tile's lowest model terrain zsMin, and the one beyond the low end is the level just below it.
// Only levels in `available` (the model's) are considered.
// Algorithm: docs/forecast-layer-algorithm.md §7.7
function levelsForRange(zsMin, hi, available) {
    const height = (l)=>STANDARD_HEIGHTS[l];
    const levels = available.filter((l)=>l in STANDARD_HEIGHTS).sort((a, b)=>height(a) - height(b));
    let first = levels.findIndex((l)=>height(l) >= zsMin - LEVEL_MARGIN); // the lowest level not below the range
    let last = levels.length - 1;
    while(last >= 0 && height(levels[last]) > hi + LEVEL_MARGIN){
        last--; // the highest level not above the range
    }
    first = first < 0 ? levels.length : first;
    // One beyond each end; with none inside, that's the levels just below and above the range.
    return levels.slice(Math.max(first - 1, 0), Math.min(last + 1, levels.length - 1) + 1);
}
function createBandFold(kind, bands, size = 257 * 257) {
    const value = new Float32Array(bands.K * size).fill(kind === 'max' ? -Infinity : Infinity);
    return {
        kind,
        bands,
        value,
        nodata: new Uint8Array(size),
        size
    };
}
// A node's band heights, reused: no allocation per node.
let heights = new Float64Array(MAX_BANDS);
// Corrects nodes [from, to) of one step at each node's band heights z_s + o_k and folds them into the bands (max or
// min per band). Called in slices; `scratch` holds K values.
// Algorithm: docs/forecast-layer-algorithm.md §7.4, §7.5
function foldStepNodes(fold, step, from, to, scratch) {
    const { kind, bands, value, nodata, size } = fold;
    const { oLo, S, K } = bands;
    if (heights.length < K) {
        heights = new Float64Array(K);
    }
    const h = heights.subarray(0, K);
    for(let i = from; i < to; i++){
        for(let k = 0; k < K; k++){
            h[k] = step.zs[i] + oLo + k * S;
        }
        temperatureAtHeights(i, step.zs[i], step.t2m[i], step.levels, h, scratch);
        if (Number.isNaN(scratch[0])) {
            nodata[i] = 1;
            continue;
        }
        for(let k = 0, j = i; k < bands.K; k++, j += size){
            const v = scratch[k];
            if (kind === 'max' ? v > value[j] : v < value[j]) {
                value[j] = v;
            }
        }
    }
}
// [min, max] over the valid nodes and all bands (K), null if none: the colour pass clamps to it.
// Algorithm: docs/forecast-layer-algorithm.md §4, §7.6
function bandFoldRange({ value, nodata, size, bands }) {
    let lo = Infinity;
    let hi = -Infinity;
    for(let i = 0; i < size; i++){
        if (nodata[i]) {
            continue;
        }
        for(let k = 0, j = i; k < bands.K; k++, j += size){
            if (Number.isFinite(value[j])) {
                lo = Math.min(lo, value[j]);
                hi = Math.max(hi, value[j]);
            }
        }
    }
    return lo <= hi ? [
        lo,
        hi
    ] : null;
}

// Our global elevation tiles (~90 m data, zoom 0–10, the terrain masks' source) for the lapse rate correction: each
// tile's height range for the bands, the real height at the picked point, and the heights the colour pass corrects to.
// Same URLs and decoding as the masks, so the browser's HTTP cache is shared.
// Decoded tiles, ~66 kB each (the bytes; elevation tiles have no nodata).
const CACHE_SIZE = 128;
const cache = new Map();
const key = (z, x, y)=>`${z}/${x}/${y}`;
function loadElevationTile(z, x, y) {
    const k = key(z, x, y);
    let entry = cache.get(k);
    if (entry) {
        cache.delete(k);
    } else {
        const promise = fetchWindyTile(tileUrl(z, x, y), 'jpg').then(({ header, grid })=>({
                ...header,
                grid
            }));
        const created = {
            promise,
            tile: null
        };
        promise.then((tile)=>created.tile = tile, ()=>cache.get(k) === created && cache.delete(k));
        entry = created;
    }
    cache.set(k, entry);
    if (cache.size > CACHE_SIZE) {
        cache.delete(cache.keys().next().value);
    }
    return entry.promise;
}
// A loaded tile, without fetching.
const cachedElevationTile = (z, x, y)=>cache.get(key(z, x, y))?.tile ?? null;
// The tile's real terrain range [min, max] (m), from its header.
const elevationRange = ({ min, step })=>[
        min,
        min + 255 * step
    ];
// The real height (m) at a point: the zoom 10 tile, bilinear between its corner-registered nodes.
// Algorithm: docs/forecast-layer-algorithm.md §7.8
async function elevationAt({ lng, lat }) {
    const n = 2 ** MAX_TILE_ZOOM;
    const mx = ((lng + 180) / 360 % 1 + 1) % 1;
    const my = Math.min(Math.max(mercatorY(lat), 0), 1 - 1e-9);
    const [x, y] = [
        Math.floor(mx * n),
        Math.floor(my * n)
    ];
    const { min, step, grid } = await loadElevationTile(MAX_TILE_ZOOM, x, y);
    const col = (mx * n - x) * 256;
    const row = (my * n - y) * 256;
    const [c0, r0] = [
        Math.min(Math.floor(col), 255),
        Math.min(Math.floor(row), 255)
    ];
    const [fc, fr] = [
        col - c0,
        row - r0
    ];
    const i = r0 * 257 + c0;
    const b = (1 - fr) * ((1 - fc) * grid[i] + fc * grid[i + 1]) + fr * ((1 - fc) * grid[i + 257] + fc * grid[i + 258]);
    return min + step * b;
}

// The minimum / maximum over the window's steps, per grid node and at a picked point. Pure, unit-tested (fold.test.ts).
const NO_STEP = 0xffff;
const better = (kind, a, b)=>kind === 'max' ? a > b : a < b;
// A running fold over 257 × 257 nodes; steps may arrive in any order. `grid` is one step in K (NaN = nodata),
// `mask` its nodata mask (≥ 128 = nodata) or null if it has none.
// Algorithm: docs/forecast-layer-algorithm.md §3
function createFold(kind, size = 257 * 257) {
    const value = new Float32Array(size).fill(kind === 'max' ? -Infinity : Infinity);
    const argStep = new Uint16Array(size).fill(NO_STEP);
    const nodata = new Uint8Array(size);
    const fold = {
        kind,
        value,
        argStep,
        nodata,
        count: 0,
        add (stepIndex, grid, mask) {
            fold.count++;
            for(let i = 0; i < size; i++){
                const v = grid[i];
                if (mask && mask[i] >= 128 || Number.isNaN(v)) {
                    nodata[i] = 1;
                } else if (better(kind, v, value[i]) || v === value[i] && stepIndex < argStep[i]) {
                    value[i] = v;
                    argStep[i] = stepIndex;
                }
            }
        },
        range () {
            let lo = Infinity;
            let hi = -Infinity;
            for(let i = 0; i < size; i++){
                if (!nodata[i] && argStep[i] !== NO_STEP) {
                    lo = Math.min(lo, value[i]);
                    hi = Math.max(hi, value[i]);
                }
            }
            return lo <= hi ? [
                lo,
                hi
            ] : null;
        }
    };
    return fold;
}
// The picker at a point between four nodes. `steps[s]` holds step s's values at the nodes [top-left, top-right,
// bottom-left, bottom-right] (K, NaN = nodata), or null if the step is missing (failed); fc / fr are the point's
// fractions towards the right / bottom nodes. null if a node has no data in some step, or no step is there.
// Algorithm: docs/forecast-layer-algorithm.md §5
function foldPoint(kind, steps, fc, fr) {
    const w = [
        (1 - fc) * (1 - fr),
        fc * (1 - fr),
        (1 - fc) * fr,
        fc * fr
    ];
    const nodeExtremes = [
        0,
        1,
        2,
        3
    ].map(()=>kind === 'max' ? -Infinity : Infinity);
    const series = [];
    let best = -1;
    for(let s = 0; s < steps.length; s++){
        const nodes = steps[s];
        if (!nodes) {
            series.push(NaN);
            continue;
        }
        if (nodes.some(Number.isNaN)) {
            return null;
        }
        let p = 0;
        for(let k = 0; k < 4; k++){
            p += w[k] * nodes[k];
            if (better(kind, nodes[k], nodeExtremes[k])) {
                nodeExtremes[k] = nodes[k];
            }
        }
        series.push(p);
        if (best < 0 || better(kind, p, series[best])) {
            best = s;
        }
    }
    if (best < 0) {
        return null;
    }
    const value = nodeExtremes.reduce((sum, v, k)=>sum + w[k] * v, 0);
    return {
        value,
        extreme: series[best],
        stepIndex: best,
        series
    };
}

// Windy's 2 m temperature tiles: the render params Windy's TileLayer uses (product, run, step, URL, data quality), its
// data zoom, and the URLs of the other steps (docs/forecast-layer-algorithm.md §1).
const isTempSurface = (params)=>params.layer === 'temp' && params.level === 'surface';
// Windy's temp render params now, as its TileLayer builds them; null without a calendar or run.
async function currentTempParams() {
    const weather = {
        acRange: Math.floor(store.get('acRange')),
        levelsRange: store.get('levelsRange'),
        isolinesType: store.get('isolinesType'),
        isolinesOn: store.get('isolinesOn'),
        overlay: 'temp',
        level: 'surface',
        product: store.get('product')
    };
    try {
        return await createFullRenderingParams('temp', weather, store.get('timestamp'));
    } catch (err) {
        console.warn('[alpine-planner] temp render params unavailable', err);
        return null;
    }
}
// Calls onChange with Windy's temp params now, then with every params object Windy's TileLayer renders temp at the
// surface with (tileLayerParamsChanged: timeline, model, new run). Returns the unsubscribe function.
function watchTempParams(onChange) {
    let latest = 0;
    const onParams = (params)=>{
        if (isTempSurface(params)) {
            latest++;
            onChange(params);
        }
    };
    bcast.on('tileLayerParamsChanged', onParams);
    const initial = latest;
    void currentTempParams().then((params)=>{
        if (params && latest === initial) {
            onChange(params); // unless Windy's own params arrived first
        }
    });
    return ()=>{
        latest = -1;
        bcast.off('tileLayerParamsChanged', onParams);
    };
}
// The data tile zoom Windy uses for a render tile zoom.
const dataZoom = (params, z)=>Math.min(getDataZoom(params, z), z);
// Windy's data zoom for the picker's render zoom, round(clamp(MapLibre zoom, 2, 10)) + 1, as Windy's picker
// interpolates.
const pickerDataZoom = (params, maplibreZoom)=>dataZoom(params, Math.round(Math.min(Math.max(maplibreZoom, 2), 10)) + 1);
// The lossless PNG of one field (default temp-surface; temp-<L>, gh-<L> for the correction) at another step of
// Windy's temp tiles: Windy's URL with the step path segment (calendar.ts2path) and the file name replaced, .jpg →
// .png, plus the auth params.
// Algorithm: docs/forecast-layer-algorithm.md §1.2, §7.2
const stepTileUrl = (params, path, z, x, y, file = 'temp-surface')=>addTileAuthParams(params.fullPath.replace(`/${params.path}/`, `/${path}/`).replace(/\/[^/]+\.jpg(\?|$)/, `/${file}.png$1`).replace('<z>', String(z)).replace('<x>', String(x)).replace('<y>', String(y)));

// One Min / Max context without the correction: the window's steps of one model run, folded per data tile as
// the step tiles arrive (docs/forecast-layer-algorithm.md §3). It's the layer's data-tile provider, and
// samples the picker's point. The shared source types and tile helpers live here too; correctedSource.ts is the
// corrected source.
// How many distinct steps the tiles' failed sets hold.
const distinctSteps = (sets)=>new Set([
        ...sets
    ].flatMap((s)=>[
            ...s
        ])).size;
const SIZE$1 = 257 * 257;
// One step's values in K (or m for gh), NaN where nodata: T = min + step · byte.
// Algorithm: docs/forecast-layer-algorithm.md §1.1
function decode({ header, grid, mask }, out = new Float32Array(SIZE$1)) {
    const finite = Number.isFinite(header.min) && Number.isFinite(header.step);
    for(let i = 0; i < SIZE$1; i++){
        out[i] = finite && !(mask && mask[i] >= 128) ? header.min + header.step * grid[i] : NaN;
    }
    return out;
}
const nodeValue = ({ header, grid, mask }, i)=>Number.isFinite(header.min) && !(mask && mask[i] >= 128) ? header.min + header.step * grid[i] : NaN;
// The data tile and the 2 × 2 nodes around a point, as Windy's interpolator picks them (corner-registered nodes).
function locate(params, { lng, lat }, maplibreZoom) {
    const z = pickerDataZoom(params, maplibreZoom);
    const n = 2 ** z;
    const mx = ((lng + 180) / 360 % 1 + 1) % 1;
    const rad = lat * Math.PI / 180;
    const my = (1 - Math.log(Math.tan(Math.PI / 4 + rad / 2)) / Math.PI) / 2;
    const [x, y] = [
        Math.floor(mx * n),
        Math.floor(my * n)
    ];
    const col = (mx * n - x) * 256;
    const row = (my * n - y) * 256;
    const [c0, r0] = [
        Math.min(Math.floor(col), 255),
        Math.min(Math.floor(row), 255)
    ];
    const i = r0 * 257 + c0;
    return {
        z,
        x,
        y,
        inside: y >= 0 && y < n,
        nodes: [
            i,
            i + 1,
            i + 257,
            i + 258
        ],
        fc: col - c0,
        fr: row - r0
    };
}
function createFoldSource(context, onChange) {
    const { kind, params, steps, paths } = context;
    const tiles = new Map();
    const scratch = new Float32Array(SIZE$1);
    let retired = false;
    const url = (z, x, y, step)=>stepTileUrl(params, paths[step], z, x, y);
    const settle = (tile)=>{
        tile.complete = tile.loaded + tile.failed.size === steps.length;
        if (tile.complete) {
            tile.cancels = [];
        }
        onChange(tile);
    };
    // Algorithm: docs/forecast-layer-algorithm.md §3
    const foldStep = (tile, step, stepTile)=>{
        tile.fold.add(step, decode(stepTile, scratch), null);
        tile.loaded++;
        tile.version++;
        settle(tile);
    };
    const failStep = (tile, step)=>{
        tile.failed.add(step);
        settle(tile);
    };
    function acquire(z, x, y) {
        const key = `${z}/${x}/${y}`;
        let tile = tiles.get(key);
        if (!tile) {
            const created = {
                version: 0,
                complete: false,
                gpu: null,
                z,
                x,
                y,
                refs: 0,
                fold: createFold(kind),
                loaded: 0,
                failed: new Set(),
                cancels: []
            };
            tile = created;
            tiles.set(key, created);
            steps.forEach((_, step)=>{
                const cached = cachedStepTile(url(z, x, y, step));
                if (cached) {
                    queueFold(step, ()=>{
                        if (created.refs > 0) {
                            foldStep(created, step, cached);
                        }
                        return true;
                    });
                } else if (!retired) {
                    const onLoad = (t)=>foldStep(created, step, t);
                    const onFail = ()=>failStep(created, step);
                    created.cancels.push(requestStepTile(url(z, x, y, step), {
                        z,
                        x,
                        y,
                        step,
                        onLoad,
                        onFail
                    }));
                }
            });
        }
        tile.refs++;
        return tile;
    }
    function release(dataTile) {
        const tile = dataTile;
        if (--tile.refs > 0) {
            return false;
        }
        tile.cancels.forEach((cancel)=>cancel());
        tiles.delete(`${tile.z}/${tile.x}/${tile.y}`);
        return true;
    }
    // Nodata nodes take a valid neighbour's value (or the range minimum): the spline near a domain edge then doesn't
    // see a meaningless value; those areas are drawn grey anyway.
    // Algorithm: docs/forecast-layer-algorithm.md §4
    function pack(dataTile) {
        const { value, nodata } = dataTile.fold;
        const range = dataTile.fold.range() ?? [
            0,
            0
        ];
        const rg = new Float32Array(SIZE$1 * 2);
        for(let i = 0; i < SIZE$1; i++){
            const from = nodata[i] ? validNeighbour(i, (j)=>!nodata[j]) : i;
            rg[2 * i] = from < 0 ? range[0] : value[from];
            rg[2 * i + 1] = nodata[i];
        }
        return {
            rg,
            range
        };
    }
    // The picker at a point: every step's 2 × 2 nodes, from the step tiles, waiting for missing ones; a step that
    // failed is left out.
    // Algorithm: docs/forecast-layer-algorithm.md §5
    async function sample(lngLat, maplibreZoom, signal) {
        const { z, x, y, inside, nodes, fc, fr } = locate(params, lngLat, maplibreZoom);
        if (!inside) {
            return null;
        }
        const stepTiles = await Promise.all(steps.map((_, step)=>loadStepTile(url(z, x, y, step), {
                z,
                x,
                y,
                step,
                urgent: true
            }, signal)));
        if (signal?.aborted) {
            return null;
        }
        return foldPoint(kind, stepTiles.map((t)=>t && nodes.map((i)=>nodeValue(t, i))), fc, fr);
    }
    // The same from the cache only, for the debug readout; missing steps are left out.
    async function inspect(lngLat, maplibreZoom) {
        const { z, x, y, inside, nodes, fc, fr } = locate(params, lngLat, maplibreZoom);
        if (!inside) {
            return null;
        }
        const values = steps.map((_, step)=>{
            const t = cachedStepTile(url(z, x, y, step));
            return t ? nodes.map((i)=>nodeValue(t, i)) : null;
        });
        return foldPoint(kind, values, fc, fr);
    }
    return {
        bands: false,
        context,
        dataZoom: (z)=>dataZoom(params, z),
        acquire,
        release,
        pack,
        retire () {
            retired = true;
            for (const tile of tiles.values()){
                tile.cancels.forEach((cancel)=>cancel());
                tile.cancels = [];
            }
        },
        isComplete: (z, x, y)=>tiles.get(`${z}/${x}/${y}`)?.complete ?? false,
        stats () {
            const all = [
                ...tiles.values()
            ];
            return {
                tiles: all.length,
                complete: all.filter((t)=>t.complete).length,
                loaded: all.reduce((sum, t)=>sum + t.loaded, 0),
                needed: all.length * steps.length,
                failed: all.reduce((sum, t)=>sum + t.failed.size, 0),
                failedSteps: distinctSteps(all.map((t)=>t.failed))
            };
        },
        sample,
        inspect
    };
}

// The lapse rate correction (docs/forecast-layer-algorithm.md §7): per data tile, every step's 2 m temperature is
// moved to each node's band heights (relative to its model terrain) with the node's own profile, then folded per band (max / min; Instant + correction
// is one step). It's the layer's band provider, and gives the picker the exact value at the real height.
// Per data tile:
// 1. static, first: the model terrain z_s (loadTerrain, cached per model) and our elevation tile's height range give
//    the bands and the levels to fetch (bands.ts);
// 2. per step: temp-surface plus temp-<L> and gh-<L> for those levels, PNG, through the step-tile scheduler; a step is
//    ready when all its files arrived or failed (a failed level is dropped for that step, a failed T2m fails the step);
// 3. the step is corrected and folded from the fold queue, split by rows (foldQueue.ts).
// Progress is counted in steps: a step counts once it's folded or failed, not when its files arrived.
const SIZE = 257 * 257;
const ROWS_PER_CHECK = 8; // a tile-step is folded in chunks of this many rows between deadline checks
const K_OFFSET = 273.15;
// A step's files: T2m, then temperature and height per level.
const stepFiles = (levels)=>[
        'temp-surface',
        ...levels.flatMap((l)=>[
                `temp-${l}`,
                `gh-${l}`
            ])
    ];
// The bands and levels of a tile, from its model terrain and our elevation tile at the same z/x/y.
// Algorithm: docs/forecast-layer-algorithm.md §7.5, §7.7
function staticData(terrain, elevation, modelLevels) {
    const [eMin, eMax] = elevationRange(elevation);
    let zsMin = Infinity;
    let zsMax = -Infinity;
    for (const z of terrain.values){
        if (Number.isFinite(z)) {
            zsMin = Math.min(zsMin, z);
            zsMax = Math.max(zsMax, z);
        }
    }
    if (zsMin > zsMax) {
        [zsMin, zsMax] = [
            eMin,
            eMin
        ]; // no model terrain here: every node is nodata anyway
    }
    const bands = bandRange(zsMin, zsMax, eMin, eMax);
    const zs = terrain.values;
    const zsFilled = zs.map((z, i)=>{
        const from = Number.isNaN(z) ? validNeighbour(i, (j)=>!Number.isNaN(zs[j])) : i;
        return from < 0 ? 0 : zs[from];
    });
    return {
        zs,
        zsFilled,
        bands,
        levels: levelsForRange(zsMin, bands.hi, modelLevels)
    };
}
// One step's inputs over a tile (K, m); null without T2m. A level missing its temperature or height is dropped.
// Algorithm: docs/forecast-layer-algorithm.md §7.2
function correctedStep(zs, files, levels) {
    const t2m = files.get('temp-surface');
    if (!t2m) {
        return null;
    }
    const usable = levels.filter((l)=>files.get(`temp-${l}`) && files.get(`gh-${l}`));
    return {
        zs,
        t2m: decode(t2m),
        levels: usable.map((l)=>({
                gh: decode(files.get(`gh-${l}`)),
                tempK: decode(files.get(`temp-${l}`))
            }))
    };
}
// The four nodes' values of one field, NaN where missing.
const nodes4 = (tile, nodes)=>Float32Array.from(nodes, (i)=>tile ? nodeValue(tile, i) : NaN);
// Reused for packing (grown as needed): the layer uploads them at once.
let packValues = new Float32Array(0);
const packNodata = new Uint8Array(SIZE);
function createCorrectedSource(context, onChange) {
    const { kind, params, steps, paths } = context;
    const tiles = new Map();
    const logged = new Set();
    let retired = false;
    const url = (z, x, y, step, file)=>stepTileUrl(params, paths[step], z, x, y, file);
    const settle = (tile)=>{
        tile.complete = tile.folded + tile.failed.size === steps.length;
        if (tile.complete) {
            tile.cancels = [];
        }
        onChange(tile);
    };
    // Corrects and folds one ready step, from the fold queue, in row chunks until the slice deadline.
    // Algorithm: docs/forecast-layer-algorithm.md §7.4
    function queueStep(tile, step, files) {
        const { zs, levels, bands } = tile.static;
        let input = null;
        let node = 0;
        const scratch = new Float32Array(bands.K);
        queueFold(step, (deadline)=>{
            if (tile.refs === 0) {
                return true; // released meanwhile
            }
            input ??= correctedStep(zs, files, levels);
            while(node < SIZE){
                const to = Math.min(node + 257 * ROWS_PER_CHECK, SIZE);
                foldStepNodes(tile.fold, input, node, to, scratch);
                node = to;
                if (performance.now() >= deadline) {
                    break;
                }
            }
            if (node < SIZE) {
                return false;
            }
            tile.folded++;
            tile.version++;
            settle(tile);
            return true;
        });
    }
    // Requests a step's files; when all arrived or failed, the step is folded (or fails without T2m).
    function requestStep(tile, step) {
        const { z, x, y } = tile;
        const files = stepFiles(tile.static.levels);
        const got = new Map();
        const arrived = (file, stepTile)=>{
            got.set(file, stepTile);
            if (got.size < files.length) {
                return;
            }
            if (got.get('temp-surface')) {
                queueStep(tile, step, got);
            } else {
                tile.failed.add(step);
                settle(tile);
            }
        };
        for (const file of files){
            const cached = cachedStepTile(url(z, x, y, step, file));
            if (cached) {
                arrived(file, cached);
            } else if (!retired) {
                const onLoad = (t)=>arrived(file, t);
                const onFail = ()=>arrived(file, null);
                tile.cancels.push(requestStepTile(url(z, x, y, step, file), {
                    z,
                    x,
                    y,
                    step,
                    onLoad,
                    onFail
                }));
            }
        }
    }
    async function loadStatic(z, x, y) {
        const terrain = loadTerrain(params.directory, z, x, y);
        const [grid, elevation] = await Promise.all([
            terrain,
            loadElevationTile(z, x, y)
        ]);
        return staticData(grid, elevation, context.levels);
    }
    function acquire(z, x, y) {
        const key = `${z}/${x}/${y}`;
        let tile = tiles.get(key);
        if (!tile) {
            const created = {
                version: 0,
                complete: false,
                gpu: null,
                z,
                x,
                y,
                refs: 0,
                static: null,
                fold: null,
                folded: 0,
                failed: new Set(),
                cancels: []
            };
            tile = created;
            tiles.set(key, created);
            loadStatic(z, x, y).then((data)=>{
                if (created.refs === 0) {
                    return;
                }
                created.static = data;
                created.fold = createBandFold(kind, data.bands);
                steps.forEach((_, step)=>requestStep(created, step));
            }, (err)=>{
                if (!logged.has(key)) {
                    logged.add(key);
                    console.warn(`[alpine-planner] model terrain or elevation failed for ${key}`, err);
                }
                steps.forEach((_, step)=>created.failed.add(step));
                settle(created);
            });
        }
        tile.refs++;
        return tile;
    }
    function release(dataTile) {
        const tile = dataTile;
        if (--tile.refs > 0) {
            return false;
        }
        tile.cancels.forEach((cancel)=>cancel());
        tiles.delete(`${tile.z}/${tile.x}/${tile.y}`);
        return true;
    }
    // °C (half floats keep ≤ 0.03 K there), band-major, and each node's model terrain z_s (m). Nodata nodes take a
    // valid neighbour's values first, as without the correction (no neighbour: the range minimum; drawn grey anyway).
    // Algorithm: docs/forecast-layer-algorithm.md §7.6
    function packBands(dataTile) {
        const tile = dataTile;
        const { value, nodata, bands } = tile.fold;
        const { K, oLo, S } = bands;
        const range = bandFoldRange(tile.fold) ?? [
            K_OFFSET,
            K_OFFSET
        ];
        if (packValues.length < K * SIZE) {
            packValues = new Float32Array(K * SIZE);
        }
        const values = packValues.subarray(0, K * SIZE);
        for(let i = 0; i < SIZE; i++){
            const from = nodata[i] ? validNeighbour(i, (j)=>!nodata[j]) : i;
            for(let k = 0; k < K; k++){
                values[k * SIZE + i] = from < 0 ? range[0] - K_OFFSET : value[k * SIZE + from] - K_OFFSET;
            }
            packNodata[i] = nodata[i] ? 255 : 0;
        }
        const celsius = [
            range[0] - K_OFFSET,
            range[1] - K_OFFSET
        ];
        return {
            values,
            nodata: packNodata,
            zs: tile.static.zsFilled,
            oLo,
            S,
            K,
            range: celsius
        };
    }
    // Every step's corrected values at the four nodes around a point, at the real height h: per step [4] K, or null
    // if the step's T2m is missing. `files` gives a step's files (null when missing).
    // Algorithm: docs/forecast-layer-algorithm.md §7.8
    function pointSeries(h, nodes, data, stepsFiles) {
        return stepsFiles.map((files)=>{
            const t2m = files?.get('temp-surface');
            if (!files || !t2m) {
                return null;
            }
            const usable = data.levels.filter((l)=>files.get(`temp-${l}`) && files.get(`gh-${l}`));
            const levels = usable.map((l)=>({
                    gh: nodes4(files.get(`gh-${l}`), nodes),
                    tempK: nodes4(files.get(`temp-${l}`), nodes)
                }));
            const t2m4 = nodes4(t2m, nodes);
            return nodes.map((node, k)=>temperatureAt(h, k, data.zs[node], t2m4[k], levels).t);
        });
    }
    // A step's files for the picker (waiting, urgent) or the debug readout (cached only).
    const loadFiles = async (z, x, y, step, levels, signal)=>{
        const files = stepFiles(levels);
        const tiles = await Promise.all(files.map((file)=>loadStepTile(url(z, x, y, step, file), {
                z,
                x,
                y,
                step,
                urgent: true
            }, signal)));
        return new Map(files.map((file, i)=>[
                file,
                tiles[i]
            ]));
    };
    const cachedFiles = (z, x, y, step, levels)=>new Map(stepFiles(levels).map((file)=>[
                file,
                cachedStepTile(url(z, x, y, step, file)) ?? null
            ]));
    async function sample(lngLat, zoom, signal) {
        const { z, x, y, inside, nodes, fc, fr } = locate(params, lngLat, zoom);
        if (!inside) {
            return null;
        }
        try {
            const [h, data] = await Promise.all([
                elevationAt(lngLat),
                loadStatic(z, x, y)
            ]);
            const stepsFiles = await Promise.all(steps.map((_, step)=>loadFiles(z, x, y, step, data.levels, signal)));
            if (signal?.aborted) {
                return null;
            }
            const point = foldPoint(kind, pointSeries(h, nodes, data, stepsFiles), fc, fr);
            return point && {
                ...point,
                height: h
            };
        } catch  {
            return null;
        }
    }
    async function inspect(lngLat, zoom) {
        const { z, x, y, inside, nodes, fc, fr } = locate(params, lngLat, zoom);
        if (!inside) {
            return null;
        }
        const loaded = Promise.all([
            elevationAt(lngLat),
            loadStatic(z, x, y)
        ]);
        const [h, data] = await loaded.catch(()=>[
                NaN,
                null
            ]);
        if (!data) {
            return null;
        }
        const stepsFiles = steps.map((_, step)=>cachedFiles(z, x, y, step, data.levels));
        const point = foldPoint(kind, pointSeries(h, nodes, data, stepsFiles), fc, fr);
        if (!point) {
            return null;
        }
        const files = stepsFiles[point.stepIndex];
        const w = [
            (1 - fc) * (1 - fr),
            fc * (1 - fr),
            (1 - fc) * fr,
            fc * fr
        ];
        const bilinear = (v)=>w.reduce((sum, wk, k)=>sum + wk * v[k], 0);
        const nearest = w.indexOf(Math.max(...w));
        const levels = data.levels.filter((l)=>files.get(`temp-${l}`) && files.get(`gh-${l}`));
        const gh = levels.map((l)=>nodes4(files.get(`gh-${l}`), [
                nodes[nearest]
            ])[0]);
        const temp = levels.map((l)=>nodes4(files.get(`temp-${l}`), [
                nodes[nearest]
            ])[0]);
        const t2m4 = nodes4(files.get('temp-surface'), nodes);
        const at = temperatureAt(h, 0, data.zs[nodes[nearest]], t2m4[nearest], levels.map((_, j)=>({
                gh: Float32Array.of(gh[j]),
                tempK: Float32Array.of(temp[j])
            })));
        const tile = tiles.get(`${z}/${x}/${y}`);
        return {
            ...point,
            correction: {
                h,
                zs: bilinear(nodes.map((i)=>data.zs[i])),
                t2m: bilinear(t2m4),
                branch: at.branch,
                l0: at.l0 ? {
                    level: levels[gh.indexOf(at.l0.z)] ?? '?',
                    gh: at.l0.z,
                    t: at.l0.t
                } : null,
                below: at.below ? {
                    level: levels[gh.indexOf(at.below.z)] ?? '?',
                    gh: at.below.z,
                    t: at.below.t
                } : null,
                tFree: at.tFree,
                delta: at.delta,
                d: at.d,
                w: at.w,
                profile: levels.map((level, j)=>({
                        level,
                        gh: gh[j],
                        t: temp[j]
                    })),
                tile: tile?.static ? {
                    oLo: tile.static.bands.oLo,
                    S: tile.static.bands.S,
                    K: tile.static.bands.K,
                    levels: tile.static.levels,
                    foldMB: tile.fold ? (tile.fold.value.byteLength + tile.fold.nodata.byteLength) / 1e6 : 0
                } : null
            }
        };
    }
    return {
        bands: true,
        context,
        dataZoom: (z)=>dataZoom(params, z),
        acquire,
        release,
        packBands,
        retire () {
            retired = true;
            for (const tile of tiles.values()){
                tile.cancels.forEach((cancel)=>cancel());
                tile.cancels = [];
            }
        },
        isComplete: (z, x, y)=>tiles.get(`${z}/${x}/${y}`)?.complete ?? false,
        stats () {
            const all = [
                ...tiles.values()
            ];
            return {
                tiles: all.length,
                complete: all.filter((t)=>t.complete).length,
                loaded: all.reduce((sum, t)=>sum + t.folded, 0),
                needed: all.length * steps.length,
                failed: all.reduce((sum, t)=>sum + t.failed.size, 0),
                failedSteps: distinctSteps(all.map((t)=>t.failed))
            };
        },
        sample,
        inspect
    };
}

// Windy's temperature colour scale as a lookup texture, built the way Windy builds its own layer's gradient texture:
// the palette precomputed into `steps` colours over [min, max], padded to a power-of-two width,
// sampled with LINEAR filtering at x = value * mul + add. The scale is in Kelvin, so it doesn't depend on the user's
// units. Windy's own table (colors.temp.getColor(), rebuilt when the palette is customised) is reused: its RGB bytes
// equal those of Windy's gradient texture, only alpha differs (opaque), and only RGB is drawn.
const MAX_WIDTH = 2048;
// temp has 2048 steps, so getColor()'s table is exactly the texture; above MAX_WIDTH Windy would
// resample it.
function tempColorLut() {
    const color = colors.temp;
    const steps = Math.min(color.steps, MAX_WIDTH);
    let width = 1;
    while(width < steps){
        width *= 2;
    }
    const mul = steps / ((color.max - color.min) * width);
    const table = color.getColor().precomputedColors; // RGBA per step
    const pixels = new Uint8Array(width * 4);
    pixels.set(table.subarray(0, pixels.length));
    // Windy pads with the second-to-last colour, starting at the last one.
    if (table.length < pixels.length && table.length > 7) {
        const fill = table.slice(table.length - 8, table.length - 4);
        for(let p = table.length - 4; p < pixels.length; p += 4){
            pixels.set(fill, p);
        }
    }
    return {
        pixels,
        width,
        mul,
        add: -mul * color.min
    };
}

// GLSL ES 3.00. The colour pass reproduces how Windy colours its temperature layer (a clamped Catmull-Rom bicubic over
// the nodes, bilinear nodata opacity, the colour scale), the draw pass how it draws the coloured tiles
// (docs/windy-integration.md). Values are Kelvin floats instead of Windy's normalised bytes: the Hermite weights sum to 1, so
// interpolating min + step·byte equals rescaling the interpolated byte, and Windy's [0, 1] clamps become clamps to
// the data tile's [min, max]. The draw pass uses the elevation mask's vertex shader (one quad per tile).
// A full-viewport quad: with a 256² viewport, v_uv is at the texel centres (i + 0.5) / 256.
const COLOR_VS = `#version 300 es
in vec2 aLocal;
out vec2 v_uv;
void main() {
    v_uv = aLocal;
    gl_Position = vec4(aLocal * 2.0 - 1.0, 0.0, 1.0);
}`;
// Windy's Catmull-Rom cubic Hermite (cubicHermite.glsl, cubicHermiteVec4.glsl), clamped to u_range.
const HERMITE = `vec4 hermite4(vec4 A, vec4 B, vec4 C, vec4 D, float t) {
    vec4 a = -A * 0.5 + 3.0 * B * 0.5 - 3.0 * C * 0.5 + D * 0.5;
    vec4 b = A - 5.0 * B * 0.5 + 2.0 * C - D * 0.5;
    vec4 c = -A * 0.5 + C * 0.5;
    float tt = t * t;
    return clamp(a * tt * t + b * tt + c * t + B, vec4(u_range.x), vec4(u_range.y));
}

float hermite(vec4 X, float t) {
    float a = -X.x * 0.5 + 3.0 * X.y * 0.5 - 3.0 * X.z * 0.5 + X.w * 0.5;
    float b = X.x - 5.0 * X.y * 0.5 + 2.0 * X.z - X.w * 0.5;
    float c = -X.x * 0.5 + X.z * 0.5;
    float tt = t * t;
    return clamp(a * tt * t + b * tt + c * t + X.y, u_range.x, u_range.y);
}`;
// Algorithm: docs/forecast-layer-algorithm.md §4
const COLOR_FS = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 v_uv;
uniform sampler2D u_data;      // RG32F 257², NEAREST. r: value (K), g: 1 where nodata
uniform sampler2D u_lut;       // Windy's colour scale, LINEAR
uniform vec2 u_lutScaleOffset; // value -> lut x
uniform vec3 u_rect;           // x: the render tile's size in data pixels, yz: its offset in the data tile
uniform vec2 u_range;          // the data tile's [min, max]
out vec4 outColor;

${HERMITE}
// The data at offset (i, j) from the pixel, as Windy's NEAREST lookups at coord + k * 0.998 / 257 pick it.
vec2 at(vec2 u, float i, float j) {
    ivec2 texel = clamp(ivec2(floor(u + vec2(i, j) * 0.998)), ivec2(0), ivec2(256));
    return texelFetch(u_data, texel, 0).rg;
}

vec4 row(vec2 u, float j) {
    return vec4(at(u, -1.0, j).r, at(u, 0.0, j).r, at(u, 1.0, j).r, at(u, 2.0, j).r);
}

void main() {
    vec2 u = v_uv * u_rect.x + u_rect.yz; // in data pixels: grid node k sits at k (corner-registered)
    vec2 f1 = fract(v_uv * u_rect.x);
    vec2 f0 = 1.0 - f1;
    vec4 w4 = vec4(f0.y * f0.x, f0.y * f1.x, f1.y * f0.x, f1.y * f1.x);

    vec4 r0 = row(u, -1.0);
    vec4 r1 = row(u, 0.0);
    vec4 r2 = row(u, 1.0);
    vec4 r3 = row(u, 2.0);
    float value = hermite(hermite4(r0, r1, r2, r3, f1.y), f1.x);
    value = clamp(value, min(min(r1.y, r1.z), min(r2.y, r2.z)), max(max(r1.y, r1.z), max(r2.y, r2.z)));

    vec3 color = texture(u_lut, vec2(value * u_lutScaleOffset.x + u_lutScaleOffset.y, 0.5)).rgb;
    float nodata = dot(vec4(at(u, 0.0, 0.0).g, at(u, 1.0, 0.0).g, at(u, 0.0, 1.0).g, at(u, 1.0, 1.0).g), w4);
    float opacity = 1.0 - max(sign(nodata - 0.33), 0.0);
    outColor = vec4(mix(vec3(128.0 / 255.0), color, opacity), 1.0); // grey where there's no data
}`;
// The colour pass with the lapse rate correction: the real height h of each texel from our elevation tile (bilinear),
// its height relative to the model terrain r = h − z_s (z_s bilinear between the nodes), the two height bands around
// r, COLOR_FS's bicubic with its 2 × 2 clamp at each band (from the texture array), and linear interpolation between the
// bands. Band k holds every node's value at z_s + oLo + k · S. Bands are °C (u_range too); the LUT takes K.
// Algorithm: docs/forecast-layer-algorithm.md §7.6
const COLOR_BANDS_FS = `#version 300 es
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
in vec2 v_uv;
uniform sampler2DArray u_bands; // R16F 257² × K layers, NEAREST: °C per band
uniform sampler2D u_nodata;    // R8 257², NEAREST: 1 where nodata
uniform sampler2D u_zs;        // R32F 257², NEAREST: the model terrain (m)
uniform sampler2D u_elev;      // our elevation tile, R8 257², LINEAR
uniform vec3 u_elevRect;       // maps v_uv into the elevation tile: q = xy + v_uv * z
uniform vec2 u_elevMinStep;    // its header: m = min + step * byte
uniform vec3 u_bandGeom;       // oLo (m), S (m), K
uniform sampler2D u_lut;
uniform vec2 u_lutScaleOffset;
uniform vec3 u_rect;
uniform vec2 u_range;          // the folded bands' [min, max], °C
out vec4 outColor;

${HERMITE}

ivec2 texel(vec2 u, float i, float j) {
    return clamp(ivec2(floor(u + vec2(i, j) * 0.998)), ivec2(0), ivec2(256));
}

vec4 row(vec2 u, float j, int k) {
    return vec4(
        texelFetch(u_bands, ivec3(texel(u, -1.0, j), k), 0).r,
        texelFetch(u_bands, ivec3(texel(u, 0.0, j), k), 0).r,
        texelFetch(u_bands, ivec3(texel(u, 1.0, j), k), 0).r,
        texelFetch(u_bands, ivec3(texel(u, 2.0, j), k), 0).r
    );
}

// COLOR_FS's bicubic at band k, with its 2 × 2 clamp.
float band(vec2 u, vec2 f1, int k) {
    vec4 r0 = row(u, -1.0, k);
    vec4 r1 = row(u, 0.0, k);
    vec4 r2 = row(u, 1.0, k);
    vec4 r3 = row(u, 2.0, k);
    float value = hermite(hermite4(r0, r1, r2, r3, f1.y), f1.x);
    return clamp(value, min(min(r1.y, r1.z), min(r2.y, r2.z)), max(max(r1.y, r1.z), max(r2.y, r2.z)));
}

void main() {
    vec2 u = v_uv * u_rect.x + u_rect.yz;
    vec2 f1 = fract(v_uv * u_rect.x);
    vec2 f0 = 1.0 - f1;
    vec4 w4 = vec4(f0.y * f0.x, f0.y * f1.x, f1.y * f0.x, f1.y * f1.x);

    vec2 q = u_elevRect.xy + v_uv * u_elevRect.z;
    float h = u_elevMinStep.x + u_elevMinStep.y * 255.0 * texture(u_elev, (q * 256.0 + 0.5) / 257.0).r;
    float zs = mix(
        mix(texelFetch(u_zs, texel(u, 0.0, 0.0), 0).r, texelFetch(u_zs, texel(u, 1.0, 0.0), 0).r, f1.x),
        mix(texelFetch(u_zs, texel(u, 0.0, 1.0), 0).r, texelFetch(u_zs, texel(u, 1.0, 1.0), 0).r, f1.x),
        f1.y
    );
    float K = u_bandGeom.z;
    float pos = clamp((h - zs - u_bandGeom.x) / u_bandGeom.y, 0.0, K - 1.0); // outside the bands: the nearest one
    float k0 = min(floor(pos), K - 2.0);
    float value = mix(band(u, f1, int(k0)), band(u, f1, int(k0) + 1), pos - k0) + 273.15;

    vec3 color = texture(u_lut, vec2(value * u_lutScaleOffset.x + u_lutScaleOffset.y, 0.5)).rgb;
    float nodata = dot(vec4(
        texelFetch(u_nodata, texel(u, 0.0, 0.0), 0).r,
        texelFetch(u_nodata, texel(u, 1.0, 0.0), 0).r,
        texelFetch(u_nodata, texel(u, 0.0, 1.0), 0).r,
        texelFetch(u_nodata, texel(u, 1.0, 1.0), 0).r
    ), w4);
    float opacity = 1.0 - max(sign(nodata - 0.33), 0.0);
    outColor = vec4(mix(vec3(128.0 / 255.0), color, opacity), 1.0);
}`;
const DRAW_FS = `#version 300 es
precision highp float;
in vec2 p;
uniform sampler2D u_tile; // the coloured render tile, RGBA8 256², LINEAR
out vec4 outColor;
void main() {
    outColor = vec4(texture(u_tile, p).rgb, 1.0);
}`;

// Our temperature layer: drawn exactly as Windy draws its own (verified by alternating it with Windy's layer), from the
// values of a data-tile provider (the min/max folds, or the corrected band folds). It mirrors the two passes of Windy's
// temperature layer (docs/windy-integration.md):
// 1. colour (prerender): each render tile (256 px, z = round(MapLibre zoom + 1), as Windy's TileCache picks it) is
//    coloured into a 256² RGBA8 texture at texel centres, from its data tile's texture (shaders.ts);
// 2. draw (render): each render tile's texture is drawn with LINEAR filtering, opaque, from the most detailed loaded
//    tile, then the framebuffer's alpha is set to 1, as Windy does.
// A data tile's values go into one RG32F texture, re-uploaded at most every UPLOAD_INTERVAL_MS while it loads and once
// when complete; its render tiles are then coloured again. The layer sits in Windy's bucket (layerOrder.MAIN), so it
// blends with the base map exactly like Windy's layer: the grey map draws over it, and from MapLibre zoom 10.5 the
// opaque topo map covers it. Not drawn in the 3D globe.
// Algorithm: docs/forecast-layer-algorithm.md §4
const TEXTURE_SIZE = 256;
const MAX_RENDER_ZOOM = 20; // Windy's zoom2zoom tables end at 20
const MAX_LOWER_ZOOM = 4; // a loading tile shows a coarser loaded ancestor meanwhile
const PREVIOUS_MAX_MS = 10 * 1000; // after a provider change, the previous tiles fill in while the new ones load
const UPLOAD_INTERVAL_MS = 300;
const ELEVATION_TEXTURES = 64; // uploaded elevation tiles kept (~66 kB each)
const viewTileZ = (map)=>Math.min(Math.max(Math.round(map.getZoom() + 1), 0), MAX_RENDER_ZOOM);
const wrapX$1 = (x, z)=>(x % 2 ** z + 2 ** z) % 2 ** z;
function createProgram(gl, vs, fs) {
    const program = gl.createProgram();
    if (!program) {
        throw new Error('gl.createProgram failed');
    }
    gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, vs));
    gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(`program link error: ${gl.getProgramInfoLog(program) ?? '(no log)'}`);
    }
    return program;
}
function createTexture(gl, [internalFormat, format, type], width, height, pixels, filter) {
    const tex = gl.createTexture();
    if (!tex) {
        throw new Error('gl.createTexture failed');
    }
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, format, type, pixels);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
}
function createForecastMapLayer(id) {
    let map = null;
    let gl = null;
    let colorProgram = null;
    let bandProgram = null;
    const elevationTextures = new Map(); // LRU
    const elevationRequested = new Set();
    let drawProgram = null;
    let quadBuffer = null;
    let fbo = null;
    let lutTex = null;
    let lut = tempColorLut();
    let lutVersion = 0;
    let lutUploaded = -1;
    let maxLayers = null; // MAX_ARRAY_TEXTURE_LAYERS (≥ 256), read once
    let layersWarned = false;
    let pendingProvider = null; // set before onAdd
    let current = null;
    let previous = null;
    let previousSince = 0;
    let currentCovered = false; // the current set has drawn the whole view at least once
    let repaintTimer = null;
    let lastTileZ = null;
    const counts = {
        uploads: 0,
        lastUploadMs: null,
        lastUploadAt: null,
        colored: 0
    };
    let renders = 0;
    // Computed in prerender, drawn in render: current tiles first, so they win the stencil.
    let toDraw = [];
    const loc = (program, name)=>gl.getUniformLocation(program, name);
    function createTileSet(provider) {
        const load = async (coords)=>{
            const x = wrapX$1(coords.x, coords.z);
            const dz = provider.dataZoom(coords.z);
            const scale = 2 ** (coords.z - dz); // render tiles per data tile, per axis
            const data = provider.acquire(dz, Math.floor(x / scale), Math.floor(coords.y / scale));
            const size = TEXTURE_SIZE / scale;
            const rect = [
                size,
                x % scale * size,
                coords.y % scale * size
            ];
            return {
                data,
                rect,
                tex: null,
                colored: null,
                clamps: null
            };
        };
        const deleted = (_coords, tile)=>{
            if (!tile) {
                return;
            }
            gl?.deleteTexture(tile.tex);
            if (provider.release(tile.data) && tile.data.gpu) {
                gl?.deleteTexture(tile.data.gpu.tex);
                gl?.deleteTexture(tile.data.gpu.nodataTex);
                gl?.deleteTexture(tile.data.gpu.zsTex);
                tile.data.gpu = null;
            }
        };
        return {
            provider,
            cache: new L.TileCache(load, deleted)
        };
    }
    function updateCaches() {
        if (!map) {
            return;
        }
        const z = viewTileZ(map);
        current?.cache.update(viewTileBounds(map, z), z);
    }
    function repaintLater() {
        repaintTimer ??= setTimeout(()=>{
            repaintTimer = null;
            map?.triggerRepaint();
        }, UPLOAD_INTERVAL_MS);
    }
    // Uploads a data tile's current values (only from prerender): flat, one RG32F texture; bands, an R16F 2D array
    // texture (257² × K layers, °C), an R8 nodata mask and the R32F model terrain, all read with texelFetch. A 2D array,
    // not 3D: WebGL2 guarantees only 256 texels per 3D dimension, but 256 array layers of up to 2048².
    function upload(provider, data, now) {
        if (!gl) {
            return;
        }
        if (provider.bands && maxLayers === null) {
            maxLayers = gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS);
        }
        if (!provider.bands) {
            const { rg, range } = provider.pack(data);
            if (data.gpu) {
                gl.bindTexture(gl.TEXTURE_2D, data.gpu.tex);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, 257, 257, 0, gl.RG, gl.FLOAT, rg);
            }
            const tex = data.gpu?.tex ?? createTexture(gl, [
                gl.RG32F,
                gl.RG,
                gl.FLOAT
            ], 257, 257, rg, gl.NEAREST);
            const gpu = {
                tex,
                nodataTex: null,
                zsTex: null,
                zs: null,
                bands: null
            };
            data.gpu = {
                ...gpu,
                version: data.version,
                uploadedAt: now,
                range
            };
        } else {
            const { values, nodata, zs, oLo, S, K, range } = provider.packBands(data);
            if (K > maxLayers) {
                if (!layersWarned) {
                    layersWarned = true;
                    console.error(`[alpine-planner] ${K} bands exceed MAX_ARRAY_TEXTURE_LAYERS ${maxLayers}: not drawn`);
                }
                return;
            }
            const tex = data.gpu?.tex ?? gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
            gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.R16F, 257, 257, K, 0, gl.RED, gl.FLOAT, values);
            gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            gl.bindTexture(gl.TEXTURE_2D_ARRAY, null);
            gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); // R8 rows are 257 bytes
            const replace = (target, format, pixels)=>{
                gl.bindTexture(gl.TEXTURE_2D, target);
                gl.texImage2D(gl.TEXTURE_2D, 0, format[0], 257, 257, 0, format[1], format[2], pixels);
            };
            const r8 = [
                gl.R8,
                gl.RED,
                gl.UNSIGNED_BYTE
            ];
            const r32f = [
                gl.R32F,
                gl.RED,
                gl.FLOAT
            ];
            if (data.gpu?.nodataTex) {
                replace(data.gpu.nodataTex, r8, nodata); // z_s doesn't change
            }
            const nodataTex = data.gpu?.nodataTex ?? createTexture(gl, r8, 257, 257, nodata, gl.NEAREST);
            const zsTex = data.gpu?.zsTex ?? createTexture(gl, r32f, 257, 257, zs, gl.NEAREST);
            const bands = {
                oLo,
                S,
                K
            };
            data.gpu = {
                tex,
                nodataTex,
                zsTex,
                zs,
                bands,
                version: data.version,
                uploadedAt: now,
                range
            };
        }
        counts.uploads++;
        counts.lastUploadMs = performance.now() - now;
        counts.lastUploadAt = now;
    }
    // The elevation for a render tile (bands): our tile at min(z, 10), or a loaded ancestor up to MAX_LOWER_ZOOM
    // coarser, and the render tile's sub-rectangle in it. Missing tiles at the wanted zoom are loaded; from prerender
    // only (it uploads textures).
    // Algorithm: docs/forecast-layer-algorithm.md §7.6
    function elevationFor({ x, y, z }) {
        const wx = wrapX$1(x, z);
        const wanted = Math.min(z, MAX_TILE_ZOOM);
        for(let zE = wanted; zE >= Math.max(wanted - MAX_LOWER_ZOOM, 0); zE--){
            const n = 2 ** (z - zE);
            const [ex, ey] = [
                Math.floor(wx / n),
                Math.floor(y / n)
            ];
            const key = `${zE}/${ex}/${ey}`;
            let entry = elevationTextures.get(key);
            const tile = entry?.tile ?? cachedElevationTile(zE, ex, ey);
            if (!tile) {
                if (zE === wanted && !elevationRequested.has(key)) {
                    elevationRequested.add(key);
                    loadElevationTile(zE, ex, ey).then(()=>map?.triggerRepaint()).catch(()=>{}).finally(()=>elevationRequested.delete(key));
                }
                continue;
            }
            if (entry) {
                elevationTextures.delete(key); // most recently used goes last
            } else {
                const r8 = [
                    gl.R8,
                    gl.RED,
                    gl.UNSIGNED_BYTE
                ];
                entry = {
                    tex: createTexture(gl, r8, 257, 257, tile.grid, gl.LINEAR),
                    tile
                };
            }
            elevationTextures.set(key, entry);
            if (elevationTextures.size > ELEVATION_TEXTURES) {
                const [oldestKey, oldest] = elevationTextures.entries().next().value;
                gl.deleteTexture(oldest.tex);
                elevationTextures.delete(oldestKey);
            }
            return {
                ...entry,
                zE,
                rect: [
                    wx % n / n,
                    y % n / n,
                    1 / n
                ]
            };
        }
        return null;
    }
    // The elevation nodes of a render tile's rectangle whose height relative to the model terrain, h − z_s (z_s
    // bilinear, as the shader takes it), lies outside the bands: drawn with the nearest band (debug).
    function countClamps({ min, step, grid }, [ox, oy, s], [size, dx, dy], zs, { oLo, S, K }) {
        const [c0, c1] = [
            Math.floor(ox * 256),
            Math.ceil((ox + s) * 256)
        ];
        const [r0, r1] = [
            Math.floor(oy * 256),
            Math.ceil((oy + s) * 256)
        ];
        const oHi = oLo + S * (K - 1);
        let outside = 0;
        for(let r = r0; r <= r1; r++){
            for(let c = c0; c <= c1; c++){
                // the elevation node in data pixels (data node k at k), clamped to the tile
                const u = Math.min(Math.max((c / 256 - ox) / s * size + dx, 0), 256);
                const v = Math.min(Math.max((r / 256 - oy) / s * size + dy, 0), 256);
                const [i, j] = [
                    Math.min(Math.floor(u), 255),
                    Math.min(Math.floor(v), 255)
                ];
                const [fu, fv] = [
                    u - i,
                    v - j
                ];
                const n = j * 257 + i;
                const z0 = zs[n] + (zs[n + 1] - zs[n]) * fu;
                const z1 = zs[n + 257] + (zs[n + 258] - zs[n + 257]) * fu;
                const rel = min + step * grid[r * 257 + c] - (z0 + (z1 - z0) * fv);
                outside += rel < oLo || rel > oHi ? 1 : 0;
            }
        }
        return {
            outside,
            nodes: (r1 - r0 + 1) * (c1 - c0 + 1)
        };
    }
    // Colours one render tile into its texture (pass 1): flat, COLOR_FS; bands, the band shader with the tile's
    // elevation (not coloured until some elevation is loaded). Only from prerender: it binds our framebuffer.
    function colorTile(tile, coords) {
        const gpu = tile.data.gpu;
        const elevation = gpu?.bands ? elevationFor(coords) : null;
        const program = gpu?.bands ? bandProgram : colorProgram;
        if (!gl || !program || !gpu || gpu.bands && !elevation) {
            return;
        }
        const rgba8 = [
            gl.RGBA8,
            gl.RGBA,
            gl.UNSIGNED_BYTE
        ];
        tile.tex ??= createTexture(gl, rgba8, TEXTURE_SIZE, TEXTURE_SIZE, null, gl.LINEAR);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tile.tex, 0);
        gl.viewport(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
        gl.useProgram(program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gpu.bands ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D, gpu.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, lutTex);
        gl.uniform1i(loc(program, gpu.bands ? 'u_bands' : 'u_data'), 0);
        gl.uniform1i(loc(program, 'u_lut'), 1);
        gl.uniform2f(loc(program, 'u_lutScaleOffset'), lut.mul, lut.add);
        gl.uniform3f(loc(program, 'u_rect'), ...tile.rect);
        gl.uniform2f(loc(program, 'u_range'), ...gpu.range);
        if (gpu.bands && elevation) {
            gl.activeTexture(gl.TEXTURE2);
            gl.bindTexture(gl.TEXTURE_2D, gpu.nodataTex);
            gl.activeTexture(gl.TEXTURE3);
            gl.bindTexture(gl.TEXTURE_2D, elevation.tex);
            gl.activeTexture(gl.TEXTURE4);
            gl.bindTexture(gl.TEXTURE_2D, gpu.zsTex);
            gl.uniform1i(loc(program, 'u_nodata'), 2);
            gl.uniform1i(loc(program, 'u_elev'), 3);
            gl.uniform1i(loc(program, 'u_zs'), 4);
            gl.uniform3f(loc(program, 'u_elevRect'), ...elevation.rect);
            gl.uniform2f(loc(program, 'u_elevMinStep'), elevation.tile.min, elevation.tile.step);
            gl.uniform3f(loc(program, 'u_bandGeom'), gpu.bands.oLo, gpu.bands.S, gpu.bands.K);
        }
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, null, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        for (const unit of [
            gl.TEXTURE4,
            gl.TEXTURE3,
            gl.TEXTURE2,
            gl.TEXTURE1,
            gl.TEXTURE0
        ]){
            gl.activeTexture(unit);
            gl.bindTexture(gl.TEXTURE_2D, null);
        }
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, null);
        tile.colored = {
            version: gpu.version,
            lutVersion,
            elevZ: elevation?.zE ?? null
        };
        if (gpu.bands && elevation) {
            tile.clamps = countClamps(elevation.tile, elevation.rect, tile.rect, gpu.zs, gpu.bands);
        }
        counts.colored++;
    }
    // Uploads changed data tiles and colours the render tiles that need it; returns the pyramid to draw.
    function prepare(set, bounds, z, now) {
        const pyramid = set.cache.getOrderedTilePyramid(bounds, z, MAX_LOWER_ZOOM, 0);
        for (const coords of pyramid){
            const tile = set.cache.getData(coords);
            const data = tile?.data;
            if (!tile || !data || data.version === 0) {
                continue;
            }
            if (data.gpu?.version !== data.version) {
                if (!data.gpu || data.complete || now - data.gpu.uploadedAt >= UPLOAD_INTERVAL_MS) {
                    upload(set.provider, data, now);
                } else {
                    repaintLater();
                }
            }
            const gpu = data.gpu;
            const stale = tile.colored?.version !== gpu?.version || tile.colored?.lutVersion !== lutVersion;
            // bands: also when finer elevation has arrived
            const finer = gpu?.bands && (elevationFor(coords)?.zE ?? -1) > (tile.colored?.elevZ ?? -1);
            if (gpu && (stale || finer)) {
                colorTile(tile, coords);
            }
        }
        return pyramid;
    }
    // Every render tile of the view at zoom z is coloured (bands also need their elevation).
    const covered = (set, pyramid, z)=>set.cache.requestedTilesCount > 0 && set.cache.pendingTilesCount === 0 && pyramid.filter((c)=>c.z === z).every((c)=>set.cache.getData(c)?.colored);
    // GPU bytes of the data tiles' textures, current and previous set.
    function dataBytes() {
        const seen = new Set();
        for (const set of [
            current,
            previous
        ]){
            for (const { pyramid } of toDraw.filter((d)=>d.set === set)){
                pyramid.forEach((c)=>set && seen.add(set.cache.getData(c)?.data));
            }
        }
        let bytes = 0;
        for (const data of seen){
            const gpu = data?.gpu;
            bytes += !gpu ? 0 : gpu.bands ? 257 * 257 * (2 * gpu.bands.K + 1 + 4) : 257 * 257 * 8;
        }
        return bytes;
    }
    function setProvider(provider) {
        if (provider === (current?.provider ?? pendingProvider)) {
            return;
        }
        if (!gl) {
            pendingProvider = provider;
            return;
        }
        // The previous set stays as the fallback unless the current one covered the view (fast dragging creates
        // several sets; one that never drew the whole view isn't worth keeping).
        if (current && previous && !currentCovered) {
            current.cache.dispose();
        } else {
            previous?.cache.dispose();
            previous = current;
            previousSince = Date.now();
        }
        current = createTileSet(provider);
        currentCovered = false;
        updateCaches();
        map?.triggerRepaint();
    }
    return {
        id,
        type: 'custom',
        renderingMode: '2d',
        onAdd (mapInstance, glContext) {
            map = mapInstance;
            if (!(glContext instanceof WebGL2RenderingContext)) {
                console.warn('[alpine-planner] the forecast layer requires WebGL2, which is not available here');
                return;
            }
            gl = glContext;
            colorProgram = createProgram(gl, COLOR_VS, COLOR_FS);
            try {
                bandProgram = createProgram(gl, COLOR_VS, COLOR_BANDS_FS);
            } catch (err) {
                console.error('[alpine-planner] the band colour shader failed: the correction is not drawn', err);
            }
            drawProgram = createProgram(gl, VERTEX_SHADER, DRAW_FS);
            quadBuffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
                0,
                0,
                1,
                0,
                0,
                1,
                1,
                1
            ]), gl.STATIC_DRAW);
            fbo = gl.createFramebuffer();
            map.on('move', updateCaches);
            if (pendingProvider) {
                setProvider(pendingProvider);
                pendingProvider = null;
            }
        },
        onRemove () {
            map?.off('move', updateCaches);
            if (repaintTimer) {
                clearTimeout(repaintTimer);
            }
            current?.cache.dispose(); // releases the data tiles and deletes the textures
            previous?.cache.dispose();
            current = null;
            previous = null;
            toDraw = [];
            if (gl) {
                gl.deleteProgram(colorProgram);
                gl.deleteProgram(bandProgram);
                elevationTextures.forEach(({ tex })=>gl.deleteTexture(tex));
                elevationTextures.clear();
                gl.deleteProgram(drawProgram);
                gl.deleteBuffer(quadBuffer);
                gl.deleteFramebuffer(fbo);
                gl.deleteTexture(lutTex);
            }
            map = null;
            gl = null;
            maxLayers = null;
        },
        prerender () {
            toDraw = [];
            if (!map || !gl || !current || isGlobeActive()) {
                return;
            }
            if (lutUploaded !== lutVersion) {
                gl.deleteTexture(lutTex);
                lutTex = createTexture(gl, [
                    gl.RGBA8,
                    gl.RGBA,
                    gl.UNSIGNED_BYTE
                ], lut.width, 1, lut.pixels, gl.LINEAR);
                lutUploaded = lutVersion;
            }
            const z = viewTileZ(map);
            lastTileZ = z;
            const bounds = viewTileBounds(map, z);
            const now = performance.now();
            gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); // R8 rows (elevation, nodata) are 257 bytes
            gl.disable(gl.BLEND);
            gl.disable(gl.DEPTH_TEST);
            gl.disable(gl.STENCIL_TEST);
            gl.disable(gl.SCISSOR_TEST);
            gl.disable(gl.CULL_FACE);
            gl.colorMask(true, true, true, true);
            const aLocal = gl.getAttribLocation(colorProgram, 'aLocal');
            gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
            gl.enableVertexAttribArray(aLocal);
            gl.vertexAttribPointer(aLocal, 2, gl.FLOAT, false, 0, 0);
            const pyramid = prepare(current, bounds, z, now);
            toDraw.push({
                set: current,
                pyramid
            });
            currentCovered ||= covered(current, pyramid, z);
            if (previous && (currentCovered || Date.now() - previousSince > PREVIOUS_MAX_MS)) {
                previous.cache.dispose();
                previous = null;
            }
            if (previous) {
                toDraw.push({
                    set: previous,
                    pyramid: prepare(previous, bounds, z, now)
                });
            }
        },
        render (_gl, args) {
            if (!map || !gl || !drawProgram || toDraw.length === 0) {
                return;
            }
            renders++;
            const worldSize = 512 * 2 ** map.getZoom();
            gl.useProgram(drawProgram);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.disable(gl.DEPTH_TEST);
            gl.disable(gl.CULL_FACE);
            // Overlapping tiles (an ancestor plus loaded children, the previous set): the first drawn wins each pixel.
            gl.enable(gl.STENCIL_TEST);
            gl.stencilMask(0xff);
            gl.clearStencil(0);
            gl.clear(gl.STENCIL_BUFFER_BIT);
            gl.stencilFunc(gl.NOTEQUAL, 1, 0xff);
            gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
            const aLocal = gl.getAttribLocation(drawProgram, 'aLocal');
            gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
            gl.enableVertexAttribArray(aLocal);
            gl.vertexAttribPointer(aLocal, 2, gl.FLOAT, false, 0, 0);
            gl.activeTexture(gl.TEXTURE0);
            gl.uniform1i(loc(drawProgram, 'u_tile'), 0);
            const matrix = args.modelViewProjectionMatrix;
            gl.uniformMatrix4fv(loc(drawProgram, 'u_matrix'), false, matrix);
            const uQuadBounds = loc(drawProgram, 'u_quadBounds');
            for (const { set, pyramid } of toDraw){
                for(let i = pyramid.length - 1; i >= 0; i--){
                    const { x, y, z } = pyramid[i];
                    const tile = set.cache.getData(pyramid[i]);
                    if (!tile?.tex || !tile.colored) {
                        continue;
                    }
                    const s = worldSize / 2 ** z;
                    gl.uniform4f(uQuadBounds, x * s, y * s, (x + 1) * s, (y + 1) * s);
                    gl.bindTexture(gl.TEXTURE_2D, tile.tex);
                    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                }
            }
            gl.bindTexture(gl.TEXTURE_2D, null);
            gl.disable(gl.STENCIL_TEST);
            gl.disable(gl.BLEND);
            // As Windy's temperature layer: alpha = 1 everywhere, and MapLibre must redraw its stencil masks.
            gl.colorMask(false, false, false, true);
            gl.clearColor(0, 0, 0, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.colorMask(true, true, true, true);
            map.painter?.clearStencil?.();
        },
        setProvider,
        repaint () {
            map?.triggerRepaint();
        },
        refreshColors () {
            lut = tempColorLut();
            lutVersion++;
            map?.triggerRepaint();
        },
        bandClampsAt ({ lng, lat }) {
            const drawn = toDraw.find((d)=>d.set === current);
            if (!drawn || lastTileZ === null) {
                return null;
            }
            const n = 2 ** lastTileZ;
            const [x, y] = [
                Math.floor(wrapX$1((lng + 180) / 360 * n, lastTileZ)),
                Math.floor(mercatorY(lat) * n)
            ];
            const at = (c)=>drawn.set.cache.getData(c);
            const under = drawn.pyramid.find((c)=>c.z === lastTileZ && wrapX$1(c.x, c.z) === x && c.y === y);
            const data = under && at(under)?.data;
            let outside = 0;
            let nodes = 0;
            for (const c of drawn.pyramid){
                const clamps = data && at(c)?.data === data ? at(c)?.clamps : null;
                outside += clamps?.outside ?? 0;
                nodes += clamps?.nodes ?? 0;
            }
            return nodes > 0 ? {
                outside,
                nodes
            } : null;
        },
        getDebugCounts () {
            return {
                tileZ: lastTileZ,
                dataZ: current && lastTileZ !== null ? current.provider.dataZoom(lastTileZ) : null,
                renderTiles: current?.cache.cachedTilesCount ?? 0,
                previous: previous !== null,
                ...counts,
                renders,
                dataMB: dataBytes() / 1e6,
                elevationTextures: elevationTextures.size
            };
        }
    };
}

// The forecast layer: Min / Max over a time window and the lapse rate correction. When active: the steps,
// one source per context, our layer and the Windy patches (docs/forecast-layer-algorithm.md,
// docs/windy-integration.md). Active for temperature at the surface outside the 3D globe, in Min or Max, or in
// Instant with the correction (on Windy's normal timeline, without the range control); otherwise every patch is
// restored.
const LAYER_ID = 'alpine-planner-forecast-layer';
const HOUR = 3600 * 1000;
const WINDOW_DEBOUNCE_MS = 150;
// A replaced source stops asking for step tiles a little later, so the new one has registered the fetches it shares.
const RETIRE_DELAY_MS = 100;
const PICKER_REFRESH_MS = 2000; // at most this often while loading
const wrapX = (x, z)=>(x % 2 ** z + 2 ** z) % 2 ** z;
const productsByIdent = products;
const state = {
    mode: 'instant',
    active: false,
    reason: null,
    correction: false,
    correctionAvailable: null,
    modelName: '',
    window: null,
    selection: null,
    premiumStart: null,
    source: null,
    layer: null
};
let started = false;
let params = null; // Windy's current temp params
let sourceKey = '';
let stopWhileActive = [];
let resolveTimer;
let resolveRequest = 0;
let pickerRefreshedAt = 0;
let pickerRefreshTimer;
const getForecastState = ()=>state;
// Plugin open, in the remembered (or default) mode and correction: Min / Max swaps the timeline for Windy's range
// selector as a click would.
function startForecastLayer(mode, correction) {
    started = true;
    state.mode = mode;
    state.correction = correction;
    store.on('overlay', update);
    store.on('level', update);
    store.on('mapLibrary', update);
    store.on('product', checkCorrection);
    void checkCorrection();
    update();
}
// Plugin close: Windy is restored completely.
function stopForecastLayer() {
    store.off('overlay', update);
    store.off('level', update);
    store.off('mapLibrary', update);
    store.off('product', checkCorrection);
    started = false;
    update();
}
function setForecastMode(mode) {
    state.mode = mode;
    update();
}
function setForecastCorrection(on) {
    state.correction = on;
    update();
}
const correctionOn = ()=>state.correction && state.correctionAvailable === true;
function update() {
    const tempSurface = store.get('overlay') === 'temp' && store.get('level') === 'surface';
    state.reason = !tempSurface ? 'not temperature at surface' : store.get('mapLibrary') === 'globe' ? 'globe' : null;
    const active = started && !state.reason && (state.mode !== 'instant' || correctionOn());
    if (active && !state.active) {
        activate();
    } else if (!active && state.active) {
        deactivate();
    } else if (active) {
        setRangeControl(state.mode !== 'instant'); // Instant + correction keeps Windy's normal timeline
        scheduleResolve(0); // mode or correction changed
    }
}
// --- Correction availability ---
// The model's profile levels (as the isotherm's correction picks them).
const modelLevels = (product)=>PROFILE_LEVELS.filter((level)=>product?.levels?.includes(level));
// Whether each model's terrain resolves (its analysis gh-surface, via the aref redirect), per session.
const terrainChecks = new Map();
// The correction needs the model's terrain and at least one profile level.
async function checkCorrection() {
    const ident = store.get('product');
    const product = productsByIdent[ident];
    state.modelName = product?.modelName || ident;
    state.correctionAvailable = modelLevels(product).length > 0 ? null : false;
    update();
    if (!product || state.correctionAvailable === false) {
        return;
    }
    let check = terrainChecks.get(product.directory);
    if (!check) {
        check = loadTerrain(product.directory, 0, 0, 0).then(()=>true, ()=>false);
        terrainChecks.set(product.directory, check);
    }
    const available = await check;
    if (store.get('product') === ident) {
        state.correctionAvailable = available;
        update();
    }
}
// --- Picker (docs/forecast-layer-algorithm.md §5) ---
// What each value array our interpolator returned stands for: the decorator gets the same array.
const extremes = new WeakMap();
// Algorithm: docs/forecast-layer-algorithm.md §5, §7.8
// The current source at the clicked point: the folded value, and the time of the point series' extreme; with the
// correction, at the real height there. Waits for missing steps unless Windy aborts.
const interpolator = createInterpolator(async (lat, lon, abort)=>{
    const source = state.source;
    const sample = await source?.sample({
        lng: lon,
        lat
    }, map.maplibreMap.getZoom(), abort?.signal);
    if (!source || !sample) {
        return null;
    }
    const values = [
        sample.value,
        0,
        0
    ];
    const { kind, instant, steps } = source.context;
    extremes.set(values, {
        kind,
        instant,
        ts: steps[sample.stepIndex],
        height: sample.height
    });
    return values;
});
// In Windy's picker-subtext style: Min / Max puts "Max" / "Min" before Windy's value and the extreme's time on a
// second line, plus the real height with the correction ("Wed 14:00 · 1,840 m"); Instant + correction shows only the
// height. Heights use Windy's elevation metric (m / ft as the user set it).
function decoratePicker(html, values) {
    const extreme = extremes.get(values);
    if (!extreme) {
        return html;
    }
    const height = extreme.height === undefined ? null : metrics.elevation.convertValue(Math.round(extreme.height));
    const line = (text)=>`<div class="picker-subtext">${text}</div>`;
    if (extreme.instant) {
        return height ? `${html}${line(height)}` : html;
    }
    const label = `<span class="picker-subtext">${extreme.kind === 'max' ? 'Max' : 'Min'}</span>`;
    return `${label} ${html}${line([
        formatWindyTime(extreme.ts),
        height
    ].filter(Boolean).join(' · '))}`;
}
// Both pickers re-render with our (live) interpolator on dataChanged: at once when the data tile under the picker is
// complete, otherwise at most every PICKER_REFRESH_MS.
function refreshPicker(now) {
    const wait = now ? 0 : pickerRefreshedAt + PICKER_REFRESH_MS - Date.now();
    clearTimeout(pickerRefreshTimer);
    pickerRefreshTimer = setTimeout(()=>{
        pickerRefreshedAt = Date.now();
        notifyPickerDataChanged();
    }, Math.max(wait, 0));
}
// Whether a data tile holds the desktop picker, or the map centre for the mobile picker dot.
function isUnderPicker({ z, x, y }) {
    const location = store.get('pickerLocation');
    const { lng, lat } = location ? {
        lng: location.lon,
        lat: location.lat
    } : map.maplibreMap.getCenter();
    if (!params || pickerDataZoom(params, map.maplibreMap.getZoom()) !== z) {
        return false;
    }
    const n = 2 ** z;
    return wrapX(Math.floor(mercatorX(lng) * n), z) === x && Math.floor(mercatorY(lat) * n) === y;
}
function onFoldChange(change) {
    state.layer?.repaint();
    if (change.complete && isUnderPicker(change)) {
        refreshPicker(true);
    }
}
// --- Activation ---
function activate() {
    state.active = true;
    state.layer = createForecastMapLayer(LAYER_ID);
    map.addMapLibreOrderedLayerToBucket(state.layer, layerOrder.MAIN);
    setWindyLayerHidden(true);
    setRangeControl(state.mode !== 'instant');
    setInterpolatorOverride(interpolator);
    setPickerDecorator(decoratePicker);
    const resolveNow = ()=>scheduleResolve(0);
    const onPaletteChanged = ()=>state.layer?.refreshColors();
    store.on('subscription', resolveNow);
    bcast.on('redrawLayers', onPaletteChanged);
    stopWhileActive = [
        watchTempParams((p)=>{
            params = p; // model, new run, timeline step
            resolveNow();
        }),
        watchRangeWindow(()=>scheduleResolve(WINDOW_DEBOUNCE_MS)),
        ()=>store.off('subscription', resolveNow),
        ()=>bcast.off('redrawLayers', onPaletteChanged)
    ];
}
function deactivate() {
    state.active = false;
    stopWhileActive.forEach((stop)=>stop());
    stopWhileActive = [];
    clearTimeout(resolveTimer);
    clearTimeout(pickerRefreshTimer);
    resolveRequest++; // drops a resolution in flight
    state.source?.retire();
    Object.assign(state, {
        source: null,
        window: null,
        selection: null,
        premiumStart: null
    });
    sourceKey = '';
    params = null;
    if (state.layer) {
        map.removeMapLibreOrderedLayer(LAYER_ID); // releases the folds and their textures
        state.layer = null;
    }
    restoreAll();
}
function scheduleResolve(delay) {
    clearTimeout(resolveTimer);
    resolveTimer = setTimeout(()=>void resolve(), delay);
}
// Algorithm: docs/forecast-layer-algorithm.md §2, §7.4
// The steps (Min / Max: the window's; Instant + correction: Windy's current step), and a new source when the steps,
// kind, model, run, premium status or the correction changed. A new run drops the folds; its step tiles stay in the
// LRU until evicted. Correction off is exactly the uncorrected Min / Max source (foldSource.ts).
async function resolve() {
    const request = ++resolveRequest;
    const p = params;
    const calendar = p && await productsByIdent[p.product]?.getCalendar();
    if (request !== resolveRequest || !p || !calendar || !state.layer) {
        return;
    }
    const instant = state.mode === 'instant';
    const premium = hasAny();
    let window;
    let selection;
    if (instant) {
        const ts = calendar.timestamps.find((t)=>calendar.ts2path(t) === p.path) ?? store.get('timestamp');
        window = {
            start: ts,
            end: ts
        };
        selection = {
            steps: [
                ts
            ],
            clipped: false,
            dropped: 0,
            spacingH: []
        };
    } else {
        const start = store.get('timestamp');
        window = {
            start,
            end: start + store.get('acRange') * HOUR
        };
        selection = selectSteps(calendar, window, premium);
    }
    Object.assign(state, {
        window,
        selection,
        premiumStart: calendar.premiumStart
    });
    const kind = state.mode === 'min' ? 'min' : 'max'; // Instant: one step, either fold
    const correction = correctionOn();
    const base = p.fullPath.replace(`/${p.path}/`, '/');
    const key = [
        kind,
        instant,
        correction,
        premium,
        base,
        ...selection.steps
    ].join('|');
    if (key === sourceKey) {
        return;
    }
    sourceKey = key;
    const old = state.source;
    const steps = selection.steps;
    const paths = steps.map((ts)=>calendar.ts2path(ts));
    const levels = modelLevels(productsByIdent[p.product]);
    const context = {
        kind,
        instant,
        correction,
        params: p,
        steps,
        paths,
        levels
    };
    state.source = (correction ? createCorrectedSource : createFoldSource)(context, onFoldChange);
    state.layer.setProvider(state.source);
    if (old) {
        setTimeout(()=>old.retire(), RETIRE_DELAY_MS);
    }
    refreshPicker(false);
}

/* src/features/forecastLayer/ForecastLayerReadouts.svelte generated by Svelte v4.2.20 */

function get_each_context$5(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[16] = list[i];
	return child_ctx;
}

function get_if_ctx$1(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*state*/ child_ctx[0].selection;
	child_ctx[19] = constants_0.steps;
	child_ctx[20] = constants_0.spacingH;
	child_ctx[21] = constants_0.clipped;
	child_ctx[22] = constants_0.dropped;
	return child_ctx;
}

// (6:4) {#if state.window && state.selection}
function create_if_block_2$2(ctx) {
	let div;
	let t0;
	let t1_value = formatWindyTime(/*state*/ ctx[0].window.start) + "";
	let t1;
	let t2;
	let t3_value = formatWindyTime(/*state*/ ctx[0].window.end) + "";
	let t3;
	let t4;
	let t5_value = ((/*state*/ ctx[0].window.end - /*state*/ ctx[0].window.start) / /*HOUR*/ ctx[9]).toFixed(2) + "";
	let t5;
	let t6;
	let t7_value = /*steps*/ ctx[19].length + "";
	let t7;
	let t8;
	let t9_value = formatWindyTime(/*steps*/ ctx[19][0]) + "";
	let t9;
	let t10;
	let t11_value = formatWindyTime(/*steps*/ ctx[19][/*steps*/ ctx[19].length - 1]) + "";
	let t11;
	let t12;
	let t13_value = (/*spacingH*/ ctx[20].join(', ') || '-') + "";
	let t13;
	let t14;

	let t15_value = (/*clipped*/ ctx[21]
	? `clipped, ${/*dropped*/ ctx[22]} dropped`
	: 'not clipped') + "";

	let t15;

	return {
		c() {
			div = element("div");
			t0 = text("window ");
			t1 = text(t1_value);
			t2 = text(" → ");
			t3 = text(t3_value);
			t4 = text("\n            (");
			t5 = text(t5_value);
			t6 = text(" h);\n            ");
			t7 = text(t7_value);
			t8 = text(" steps ");
			t9 = text(t9_value);
			t10 = text(" … ");
			t11 = text(t11_value);
			t12 = text(",\n            spacing ");
			t13 = text(t13_value);
			t14 = text(" h; ");
			t15 = text(t15_value);
			attr(div, "class", "size-xxs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, t4);
			append(div, t5);
			append(div, t6);
			append(div, t7);
			append(div, t8);
			append(div, t9);
			append(div, t10);
			append(div, t11);
			append(div, t12);
			append(div, t13);
			append(div, t14);
			append(div, t15);
		},
		p(ctx, dirty) {
			if (dirty & /*state*/ 1 && t1_value !== (t1_value = formatWindyTime(/*state*/ ctx[0].window.start) + "")) set_data(t1, t1_value);
			if (dirty & /*state*/ 1 && t3_value !== (t3_value = formatWindyTime(/*state*/ ctx[0].window.end) + "")) set_data(t3, t3_value);
			if (dirty & /*state*/ 1 && t5_value !== (t5_value = ((/*state*/ ctx[0].window.end - /*state*/ ctx[0].window.start) / /*HOUR*/ ctx[9]).toFixed(2) + "")) set_data(t5, t5_value);
			if (dirty & /*state*/ 1 && t7_value !== (t7_value = /*steps*/ ctx[19].length + "")) set_data(t7, t7_value);
			if (dirty & /*state*/ 1 && t9_value !== (t9_value = formatWindyTime(/*steps*/ ctx[19][0]) + "")) set_data(t9, t9_value);
			if (dirty & /*state*/ 1 && t11_value !== (t11_value = formatWindyTime(/*steps*/ ctx[19][/*steps*/ ctx[19].length - 1]) + "")) set_data(t11, t11_value);
			if (dirty & /*state*/ 1 && t13_value !== (t13_value = (/*spacingH*/ ctx[20].join(', ') || '-') + "")) set_data(t13, t13_value);

			if (dirty & /*state*/ 1 && t15_value !== (t15_value = (/*clipped*/ ctx[21]
			? `clipped, ${/*dropped*/ ctx[22]} dropped`
			: 'not clipped') + "")) set_data(t15, t15_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (28:4) {#if folds}
function create_if_block_1$3(ctx) {
	let div;
	let t0;
	let t1_value = /*folds*/ ctx[5].complete + "";
	let t1;
	let t2;
	let t3_value = /*folds*/ ctx[5].tiles + "";
	let t3;
	let t4;
	let t5_value = /*folds*/ ctx[5].loaded + "";
	let t5;
	let t6;
	let t7_value = /*folds*/ ctx[5].needed + "";
	let t7;
	let t8;
	let t9_value = /*folds*/ ctx[5].failed + "";
	let t9;
	let t10;
	let t11_value = /*folds*/ ctx[5].failedSteps + "";
	let t11;
	let t12;

	return {
		c() {
			div = element("div");
			t0 = text("folds: ");
			t1 = text(t1_value);
			t2 = text(" / ");
			t3 = text(t3_value);
			t4 = text(" complete, steps ");
			t5 = text(t5_value);
			t6 = text(" / ");
			t7 = text(t7_value);
			t8 = text(", failed ");
			t9 = text(t9_value);
			t10 = text(" (window steps ");
			t11 = text(t11_value);
			t12 = text(")");
			attr(div, "class", "size-xxs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, t4);
			append(div, t5);
			append(div, t6);
			append(div, t7);
			append(div, t8);
			append(div, t9);
			append(div, t10);
			append(div, t11);
			append(div, t12);
		},
		p(ctx, dirty) {
			if (dirty & /*folds*/ 32 && t1_value !== (t1_value = /*folds*/ ctx[5].complete + "")) set_data(t1, t1_value);
			if (dirty & /*folds*/ 32 && t3_value !== (t3_value = /*folds*/ ctx[5].tiles + "")) set_data(t3, t3_value);
			if (dirty & /*folds*/ 32 && t5_value !== (t5_value = /*folds*/ ctx[5].loaded + "")) set_data(t5, t5_value);
			if (dirty & /*folds*/ 32 && t7_value !== (t7_value = /*folds*/ ctx[5].needed + "")) set_data(t7, t7_value);
			if (dirty & /*folds*/ 32 && t9_value !== (t9_value = /*folds*/ ctx[5].failed + "")) set_data(t9, t9_value);
			if (dirty & /*folds*/ 32 && t11_value !== (t11_value = /*folds*/ ctx[5].failedSteps + "")) set_data(t11, t11_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (33:4) {#if layer}
function create_if_block$5(ctx) {
	let div;
	let t0;
	let t1_value = (/*layer*/ ctx[6].tileZ ?? '-') + "";
	let t1;
	let t2;
	let t3_value = (/*layer*/ ctx[6].dataZ ?? '-') + "";
	let t3;
	let t4;
	let t5_value = /*layer*/ ctx[6].renderTiles + "";
	let t5;
	let t6_value = (/*layer*/ ctx[6].previous ? ' (+ previous)' : '') + "";
	let t6;
	let t7;
	let t8_value = /*layer*/ ctx[6].uploads + "";
	let t8;
	let t9;
	let t10_value = (/*layer*/ ctx[6].lastUploadMs?.toFixed(1) ?? '-') + "";
	let t10;
	let t11;

	let t12_value = (/*layer*/ ctx[6].lastUploadAt !== null
	? `${((/*now*/ ctx[7] - /*layer*/ ctx[6].lastUploadAt) / 1000).toFixed(1)} s ago`
	: '') + "";

	let t12;
	let t13;
	let t14_value = /*layer*/ ctx[6].colored + "";
	let t14;
	let t15;
	let t16_value = /*layer*/ ctx[6].renders + "";
	let t16;

	return {
		c() {
			div = element("div");
			t0 = text("layer z");
			t1 = text(t1_value);
			t2 = text(" (data z");
			t3 = text(t3_value);
			t4 = text("), render tiles ");
			t5 = text(t5_value);
			t6 = text(t6_value);
			t7 = text(",\n            uploads ");
			t8 = text(t8_value);
			t9 = text(", last ");
			t10 = text(t10_value);
			t11 = text(" ms\n            ");
			t12 = text(t12_value);
			t13 = text(",\n            coloured ");
			t14 = text(t14_value);
			t15 = text(", renders ");
			t16 = text(t16_value);
			attr(div, "class", "size-xxs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, t4);
			append(div, t5);
			append(div, t6);
			append(div, t7);
			append(div, t8);
			append(div, t9);
			append(div, t10);
			append(div, t11);
			append(div, t12);
			append(div, t13);
			append(div, t14);
			append(div, t15);
			append(div, t16);
		},
		p(ctx, dirty) {
			if (dirty & /*layer*/ 64 && t1_value !== (t1_value = (/*layer*/ ctx[6].tileZ ?? '-') + "")) set_data(t1, t1_value);
			if (dirty & /*layer*/ 64 && t3_value !== (t3_value = (/*layer*/ ctx[6].dataZ ?? '-') + "")) set_data(t3, t3_value);
			if (dirty & /*layer*/ 64 && t5_value !== (t5_value = /*layer*/ ctx[6].renderTiles + "")) set_data(t5, t5_value);
			if (dirty & /*layer*/ 64 && t6_value !== (t6_value = (/*layer*/ ctx[6].previous ? ' (+ previous)' : '') + "")) set_data(t6, t6_value);
			if (dirty & /*layer*/ 64 && t8_value !== (t8_value = /*layer*/ ctx[6].uploads + "")) set_data(t8, t8_value);
			if (dirty & /*layer*/ 64 && t10_value !== (t10_value = (/*layer*/ ctx[6].lastUploadMs?.toFixed(1) ?? '-') + "")) set_data(t10, t10_value);

			if (dirty & /*layer, now*/ 192 && t12_value !== (t12_value = (/*layer*/ ctx[6].lastUploadAt !== null
			? `${((/*now*/ ctx[7] - /*layer*/ ctx[6].lastUploadAt) / 1000).toFixed(1)} s ago`
			: '') + "")) set_data(t12, t12_value);

			if (dirty & /*layer*/ 64 && t14_value !== (t14_value = /*layer*/ ctx[6].colored + "")) set_data(t14, t14_value);
			if (dirty & /*layer*/ 64 && t16_value !== (t16_value = /*layer*/ ctx[6].renders + "")) set_data(t16, t16_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (42:4) {#each correctionLines as line}
function create_each_block$5(ctx) {
	let div;
	let t_value = /*line*/ ctx[16] + "";
	let t;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "size-xxs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty & /*correctionLines*/ 16 && t_value !== (t_value = /*line*/ ctx[16] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

function create_fragment$a(ctx) {
	let div6;
	let div0;
	let t1;
	let div1;
	let t2_value = /*state*/ ctx[0].mode + "";
	let t2;
	let t3;

	let t4_value = (/*state*/ ctx[0].active
	? 'active'
	: /*state*/ ctx[0].mode === 'instant'
		? 'inactive (Instant)'
		: `inactive (${/*state*/ ctx[0].reason})`) + "";

	let t4;
	let t5;
	let t6;
	let div2;
	let t7;
	let t8_value = /*onOff*/ ctx[10](/*hooks*/ ctx[1].interpolator) + "";
	let t8;
	let t9;
	let t10_value = /*onOff*/ ctx[10](/*hooks*/ ctx[1].picker) + "";
	let t10;
	let t11;
	let t12_value = /*onOff*/ ctx[10](/*hooks*/ ctx[1].rangeControl) + "";
	let t12;
	let t13;
	let t14_value = (/*hooks*/ ctx[1].windyLayerId ?? '-') + "";
	let t14;
	let t15;
	let t16_value = (/*hooks*/ ctx[1].windyLayerHidden ? 'hidden' : 'visible') + "";
	let t16;
	let t17;
	let t18_value = (/*hooks*/ ctx[1].userControl ?? '-') + "";
	let t18;
	let t19;
	let div3;
	let t20;
	let t21_value = /*requests*/ ctx[2].inFlight + "";
	let t21;
	let t22;
	let t23_value = /*requests*/ ctx[2].queued + "";
	let t23;
	let t24;
	let t25_value = /*requests*/ ctx[2].done + "";
	let t25;
	let t26;
	let t27_value = /*requests*/ ctx[2].failed + "";
	let t27;
	let t28;
	let t29_value = /*requests*/ ctx[2].aborted + "";
	let t29;
	let t30;
	let t31_value = /*requests*/ ctx[2].cached + "";
	let t31;
	let t32;
	let t33_value = /*requests*/ ctx[2].cachedMB.toFixed(1) + "";
	let t33;
	let t34;
	let t35_value = /*requests*/ ctx[2].budgetMB + "";
	let t35;
	let t36;
	let t37;
	let div4;
	let t38;
	let t39_value = /*queue*/ ctx[3].queued + "";
	let t39;
	let t40;
	let t41_value = (/*queue*/ ctx[3].lastJobMs?.toFixed(1) ?? '-') + "";
	let t41;
	let t42;
	let t43_value = /*queue*/ ctx[3].maxJobMs.toFixed(1) + "";
	let t43;
	let t44;
	let t45_value = /*queue*/ ctx[3].maxSliceMs.toFixed(1) + "";
	let t45;
	let t46;
	let t47_value = (/*layer*/ ctx[6]?.dataMB.toFixed(1) ?? '-') + "";
	let t47;
	let t48;
	let t49_value = (/*layer*/ ctx[6]?.elevationTextures ?? '-') + "";
	let t49;
	let t50;
	let t51;
	let t52;
	let div5;
	let t53;
	let t54;
	let if_block0 = /*state*/ ctx[0].window && /*state*/ ctx[0].selection && create_if_block_2$2(get_if_ctx$1(ctx));
	let if_block1 = /*folds*/ ctx[5] && create_if_block_1$3(ctx);
	let if_block2 = /*layer*/ ctx[6] && create_if_block$5(ctx);
	let each_value = ensure_array_like(/*correctionLines*/ ctx[4]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$5(get_each_context$5(ctx, each_value, i));
	}

	return {
		c() {
			div6 = element("div");
			div0 = element("div");
			div0.innerHTML = `<b>Forecast layer</b>`;
			t1 = space();
			div1 = element("div");
			t2 = text(t2_value);
			t3 = text(": ");
			t4 = text(t4_value);
			t5 = space();
			if (if_block0) if_block0.c();
			t6 = space();
			div2 = element("div");
			t7 = text("hooks: interpolator ");
			t8 = text(t8_value);
			t9 = text(", picker ");
			t10 = text(t10_value);
			t11 = text(", range ");
			t12 = text(t12_value);
			t13 = text(",\n        Windy layer '");
			t14 = text(t14_value);
			t15 = text("' ");
			t16 = text(t16_value);
			t17 = text(", user control ");
			t18 = text(t18_value);
			t19 = space();
			div3 = element("div");
			t20 = text("requests: in flight ");
			t21 = text(t21_value);
			t22 = text(", queued ");
			t23 = text(t23_value);
			t24 = text(", done ");
			t25 = text(t25_value);
			t26 = text(", failed ");
			t27 = text(t27_value);
			t28 = text(",\n        aborted ");
			t29 = text(t29_value);
			t30 = text("; step cache ");
			t31 = text(t31_value);
			t32 = text(" (");
			t33 = text(t33_value);
			t34 = text(" / ");
			t35 = text(t35_value);
			t36 = text(" MB)");
			t37 = space();
			div4 = element("div");
			t38 = text("fold queue ");
			t39 = text(t39_value);
			t40 = text("; tile-step ");
			t41 = text(t41_value);
			t42 = text(" ms (max ");
			t43 = text(t43_value);
			t44 = text("),\n        longest slice ");
			t45 = text(t45_value);
			t46 = text(" ms; data textures ");
			t47 = text(t47_value);
			t48 = text(" MB (GPU),\n        elevation textures ");
			t49 = text(t49_value);
			t50 = space();
			if (if_block1) if_block1.c();
			t51 = space();
			if (if_block2) if_block2.c();
			t52 = space();
			div5 = element("div");
			t53 = text(/*cursorText*/ ctx[8]);
			t54 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "size-xxs");
			attr(div1, "class", "size-xxs");
			attr(div2, "class", "size-xxs");
			attr(div3, "class", "size-xxs");
			attr(div4, "class", "size-xxs");
			attr(div5, "class", "size-xxs mt-5");
			attr(div6, "class", "rounded-box rounded-box--with-border mt-10");
		},
		m(target, anchor) {
			insert(target, div6, anchor);
			append(div6, div0);
			append(div6, t1);
			append(div6, div1);
			append(div1, t2);
			append(div1, t3);
			append(div1, t4);
			append(div6, t5);
			if (if_block0) if_block0.m(div6, null);
			append(div6, t6);
			append(div6, div2);
			append(div2, t7);
			append(div2, t8);
			append(div2, t9);
			append(div2, t10);
			append(div2, t11);
			append(div2, t12);
			append(div2, t13);
			append(div2, t14);
			append(div2, t15);
			append(div2, t16);
			append(div2, t17);
			append(div2, t18);
			append(div6, t19);
			append(div6, div3);
			append(div3, t20);
			append(div3, t21);
			append(div3, t22);
			append(div3, t23);
			append(div3, t24);
			append(div3, t25);
			append(div3, t26);
			append(div3, t27);
			append(div3, t28);
			append(div3, t29);
			append(div3, t30);
			append(div3, t31);
			append(div3, t32);
			append(div3, t33);
			append(div3, t34);
			append(div3, t35);
			append(div3, t36);
			append(div6, t37);
			append(div6, div4);
			append(div4, t38);
			append(div4, t39);
			append(div4, t40);
			append(div4, t41);
			append(div4, t42);
			append(div4, t43);
			append(div4, t44);
			append(div4, t45);
			append(div4, t46);
			append(div4, t47);
			append(div4, t48);
			append(div4, t49);
			append(div6, t50);
			if (if_block1) if_block1.m(div6, null);
			append(div6, t51);
			if (if_block2) if_block2.m(div6, null);
			append(div6, t52);
			append(div6, div5);
			append(div5, t53);
			append(div6, t54);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div6, null);
				}
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*state*/ 1 && t2_value !== (t2_value = /*state*/ ctx[0].mode + "")) set_data(t2, t2_value);

			if (dirty & /*state*/ 1 && t4_value !== (t4_value = (/*state*/ ctx[0].active
			? 'active'
			: /*state*/ ctx[0].mode === 'instant'
				? 'inactive (Instant)'
				: `inactive (${/*state*/ ctx[0].reason})`) + "")) set_data(t4, t4_value);

			if (/*state*/ ctx[0].window && /*state*/ ctx[0].selection) {
				if (if_block0) {
					if_block0.p(get_if_ctx$1(ctx), dirty);
				} else {
					if_block0 = create_if_block_2$2(get_if_ctx$1(ctx));
					if_block0.c();
					if_block0.m(div6, t6);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty & /*hooks*/ 2 && t8_value !== (t8_value = /*onOff*/ ctx[10](/*hooks*/ ctx[1].interpolator) + "")) set_data(t8, t8_value);
			if (dirty & /*hooks*/ 2 && t10_value !== (t10_value = /*onOff*/ ctx[10](/*hooks*/ ctx[1].picker) + "")) set_data(t10, t10_value);
			if (dirty & /*hooks*/ 2 && t12_value !== (t12_value = /*onOff*/ ctx[10](/*hooks*/ ctx[1].rangeControl) + "")) set_data(t12, t12_value);
			if (dirty & /*hooks*/ 2 && t14_value !== (t14_value = (/*hooks*/ ctx[1].windyLayerId ?? '-') + "")) set_data(t14, t14_value);
			if (dirty & /*hooks*/ 2 && t16_value !== (t16_value = (/*hooks*/ ctx[1].windyLayerHidden ? 'hidden' : 'visible') + "")) set_data(t16, t16_value);
			if (dirty & /*hooks*/ 2 && t18_value !== (t18_value = (/*hooks*/ ctx[1].userControl ?? '-') + "")) set_data(t18, t18_value);
			if (dirty & /*requests*/ 4 && t21_value !== (t21_value = /*requests*/ ctx[2].inFlight + "")) set_data(t21, t21_value);
			if (dirty & /*requests*/ 4 && t23_value !== (t23_value = /*requests*/ ctx[2].queued + "")) set_data(t23, t23_value);
			if (dirty & /*requests*/ 4 && t25_value !== (t25_value = /*requests*/ ctx[2].done + "")) set_data(t25, t25_value);
			if (dirty & /*requests*/ 4 && t27_value !== (t27_value = /*requests*/ ctx[2].failed + "")) set_data(t27, t27_value);
			if (dirty & /*requests*/ 4 && t29_value !== (t29_value = /*requests*/ ctx[2].aborted + "")) set_data(t29, t29_value);
			if (dirty & /*requests*/ 4 && t31_value !== (t31_value = /*requests*/ ctx[2].cached + "")) set_data(t31, t31_value);
			if (dirty & /*requests*/ 4 && t33_value !== (t33_value = /*requests*/ ctx[2].cachedMB.toFixed(1) + "")) set_data(t33, t33_value);
			if (dirty & /*requests*/ 4 && t35_value !== (t35_value = /*requests*/ ctx[2].budgetMB + "")) set_data(t35, t35_value);
			if (dirty & /*queue*/ 8 && t39_value !== (t39_value = /*queue*/ ctx[3].queued + "")) set_data(t39, t39_value);
			if (dirty & /*queue*/ 8 && t41_value !== (t41_value = (/*queue*/ ctx[3].lastJobMs?.toFixed(1) ?? '-') + "")) set_data(t41, t41_value);
			if (dirty & /*queue*/ 8 && t43_value !== (t43_value = /*queue*/ ctx[3].maxJobMs.toFixed(1) + "")) set_data(t43, t43_value);
			if (dirty & /*queue*/ 8 && t45_value !== (t45_value = /*queue*/ ctx[3].maxSliceMs.toFixed(1) + "")) set_data(t45, t45_value);
			if (dirty & /*layer*/ 64 && t47_value !== (t47_value = (/*layer*/ ctx[6]?.dataMB.toFixed(1) ?? '-') + "")) set_data(t47, t47_value);
			if (dirty & /*layer*/ 64 && t49_value !== (t49_value = (/*layer*/ ctx[6]?.elevationTextures ?? '-') + "")) set_data(t49, t49_value);

			if (/*folds*/ ctx[5]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1$3(ctx);
					if_block1.c();
					if_block1.m(div6, t51);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*layer*/ ctx[6]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block$5(ctx);
					if_block2.c();
					if_block2.m(div6, t52);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty & /*cursorText*/ 256) set_data(t53, /*cursorText*/ ctx[8]);

			if (dirty & /*correctionLines*/ 16) {
				each_value = ensure_array_like(/*correctionLines*/ ctx[4]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$5(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$5(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div6, null);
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
				detach(div6);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			destroy_each(each_blocks, detaching);
		}
	};
}

const K = 273.15;

function instance$a($$self, $$props, $$invalidate) {
	const HOUR = 3600 * 1000;
	let state = getForecastState();
	let hooks = getHooksStatus();
	let requests = stepTileStats();
	let queue = foldQueueStats();
	let correctionLines = [];
	let folds = null;
	let layer = null;
	let now = performance.now();
	let cursorText = 'hover the map in Min / Max (or Instant + correction) for the readout';
	const onOff = on => on ? 'on' : 'off';
	const celsius = k => Number.isNaN(k) ? '–' : (k - K).toFixed(1);

	function poll() {
		$$invalidate(0, state = { ...getForecastState() });
		$$invalidate(1, hooks = getHooksStatus());
		$$invalidate(2, requests = stepTileStats());
		$$invalidate(3, queue = foldQueueStats());
		$$invalidate(5, folds = state.source?.stats() ?? null);
		$$invalidate(6, layer = state.layer?.getDebugCounts() ?? null);
		$$invalidate(7, now = performance.now());
	}

	let cursorRequest = 0;

	async function onMouseMove(e) {
		const source = getForecastState().source;

		if (!source) {
			$$invalidate(8, cursorText = 'hover the map in Min / Max (or Instant + correction) for the readout');
			$$invalidate(4, correctionLines = []);
			return;
		}

		const request = ++cursorRequest;
		const sample = await source.inspect(e.lngLat, map.maplibreMap.getZoom());

		if (request !== cursorRequest) {
			return;
		}

		if (!sample) {
			$$invalidate(8, cursorText = 'no data at the cursor (or no step loaded)');
			$$invalidate(4, correctionLines = []);
			return;
		}

		const { kind, steps, instant } = source.context;
		const label = instant ? 'value' : kind;
		$$invalidate(8, cursorText = `${label} ${celsius(sample.value)} °C (${sample.value.toFixed(2)} K); point series ${label} ` + `${celsius(sample.extreme)} °C at ${formatWindyTime(steps[sample.stepIndex])}; steps: ` + sample.series.map(celsius).join(' '));
		const c = sample.correction;

		if (!c) {
			$$invalidate(4, correctionLines = []);
			return;
		}

		const branch = ['', '① below z_s', '② profile', '③ above top'][c.branch];
		const tile = c.tile;
		const clamps = getForecastState().layer?.bandClampsAt(e.lngLat);

		$$invalidate(4, correctionLines = [
			`h ${c.h.toFixed(0)} m, z_s ${c.zs.toFixed(0)} m; T2m ${celsius(c.t2m)} °C → corrected ${celsius(sample.value)} °C`,
			`at the extreme's step, nearest node: ${branch}; below ` + (c.below
			? `${c.below.level} ${c.below.gh.toFixed(0)} m ${celsius(c.below.t)} °C`
			: '(no level)') + ', L0 ' + (c.l0
			? `${c.l0.level} ${c.l0.gh.toFixed(0)} m ${celsius(c.l0.t)} °C`
			: '(no level)') + `, T_free(z_s) ${celsius(c.tFree)} °C, Δ ${c.delta.toFixed(1)} K, d ${c.d.toFixed(0)} m, w ${c.w.toFixed(2)}; ` + c.profile.map(p => `${p.level} ${p.gh.toFixed(0)} m ${celsius(p.t)}`).join(', '),
			tile
			? `tile: bands z_s ${tile.oLo} … +${tile.oLo + tile.S * (tile.K - 1)} m, K ${tile.K}, S ${tile.S} m, ` + `levels ${tile.levels.join(' ') || '-'}; band clamps ${clamps ? `${clamps.outside} / ${clamps.nodes}` : '-'}; ` + `fold ${tile.foldMB.toFixed(1)} MB`
			: 'tile: not loaded'
		]);
	}

	let interval;

	onMount(() => {
		interval = setInterval(poll, 300);
		map.maplibreMap.on('mousemove', onMouseMove);
	});

	onDestroy(() => {
		clearInterval(interval);
		map.maplibreMap.off('mousemove', onMouseMove);
	});

	return [
		state,
		hooks,
		requests,
		queue,
		correctionLines,
		folds,
		layer,
		now,
		cursorText,
		HOUR,
		onOff
	];
}

class ForecastLayerReadouts extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$a, create_fragment$a, safe_not_equal, {});
	}
}

// A typed whole number: "1,800", "1 800", "1.800" and "1800 m" are 1800; "+200", "-200" and "−200" keep their sign.
// A leading sign is kept, everything that isn't a digit is dropped (separators, units). null without any digit.
// Pure, unit-tested (parseNumber.test.ts).
function parseNumber(text) {
    const trimmed = text.trim();
    const digits = trimmed.replace(/\D/g, '');
    if (digits === '') {
        return null;
    }
    const negative = trimmed.startsWith('-') || trimmed.startsWith('−'); // a hyphen or a proper minus sign
    return (negative ? -1 : 1) * parseInt(digits, 10);
}

/* src/ui/NumberField.svelte generated by Svelte v4.2.20 */

function add_css$9(target) {
	append_styles(target, "svelte-5hh6t1", ".number-field.svelte-5hh6t1.svelte-5hh6t1{display:flex;flex:0 0 auto}input.svelte-5hh6t1.svelte-5hh6t1{box-sizing:border-box;height:22px;padding:0;border:1px solid rgba(255, 255, 255, 0.28);border-radius:3px;outline:none;background:transparent;color:inherit;font:inherit;font-size:12px;font-variant-numeric:tabular-nums;text-align:center}input.svelte-5hh6t1.svelte-5hh6t1:hover{border-color:rgba(255, 255, 255, 0.5)}input.svelte-5hh6t1.svelte-5hh6t1:focus{border-color:#fff;background:rgba(255, 255, 255, 0.08)}input.svelte-5hh6t1.svelte-5hh6t1:disabled{border-color:rgba(255, 255, 255, 0.28)}.number-field--touch.svelte-5hh6t1 input.svelte-5hh6t1{height:34px;font-size:14px}");
}

function create_fragment$9(ctx) {
	let form;
	let input_1;
	let input_1_value_value;
	let mounted;
	let dispose;

	return {
		c() {
			form = element("form");
			input_1 = element("input");
			attr(input_1, "type", "text");
			attr(input_1, "inputmode", /*inputmode*/ ctx[4]);
			attr(input_1, "enterkeyhint", "done");
			attr(input_1, "autocomplete", "off");
			attr(input_1, "aria-label", /*label*/ ctx[1]);
			attr(input_1, "title", /*title*/ ctx[2]);
			input_1.disabled = /*disabled*/ ctx[5];

			set_style(input_1, "width", (isMobileOrTablet
			? /*widths*/ ctx[3][1]
			: /*widths*/ ctx[3][0]) + "px");

			input_1.value = input_1_value_value = /*editing*/ ctx[6] ? /*draft*/ ctx[7] : /*text*/ ctx[0];
			attr(input_1, "class", "svelte-5hh6t1");
			attr(form, "class", "number-field svelte-5hh6t1");
			form.noValidate = true;
			toggle_class(form, "number-field--touch", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, form, anchor);
			append(form, input_1);
			/*input_1_binding*/ ctx[12](input_1);

			if (!mounted) {
				dispose = [
					listen(input_1, "focus", /*start*/ ctx[9]),
					listen(input_1, "input", /*input_handler*/ ctx[13]),
					listen(input_1, "blur", /*commit*/ ctx[10]),
					listen(form, "submit", prevent_default(/*commit*/ ctx[10]))
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*inputmode*/ 16) {
				attr(input_1, "inputmode", /*inputmode*/ ctx[4]);
			}

			if (dirty & /*label*/ 2) {
				attr(input_1, "aria-label", /*label*/ ctx[1]);
			}

			if (dirty & /*title*/ 4) {
				attr(input_1, "title", /*title*/ ctx[2]);
			}

			if (dirty & /*disabled*/ 32) {
				input_1.disabled = /*disabled*/ ctx[5];
			}

			if (dirty & /*widths*/ 8) {
				set_style(input_1, "width", (isMobileOrTablet
				? /*widths*/ ctx[3][1]
				: /*widths*/ ctx[3][0]) + "px");
			}

			if (dirty & /*editing, draft, text*/ 193 && input_1_value_value !== (input_1_value_value = /*editing*/ ctx[6] ? /*draft*/ ctx[7] : /*text*/ ctx[0]) && input_1.value !== input_1_value_value) {
				input_1.value = input_1_value_value;
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(form);
			}

			/*input_1_binding*/ ctx[12](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$9($$self, $$props, $$invalidate) {
	let { text } = $$props;
	let { value } = $$props;
	let { label } = $$props;
	let { title = undefined } = $$props;
	let { widths } = $$props;
	let { inputmode = 'numeric' } = $$props;
	let { disabled = false } = $$props;
	const dispatch = createEventDispatcher();
	let editing = false;
	let draft = '';
	let input;

	async function start() {
		$$invalidate(6, editing = true);
		guardKeys(true);
		$$invalidate(7, draft = String(value));
		await tick();
		input.select();
	}

	function commit() {
		if (!editing) {
			return;
		}

		$$invalidate(6, editing = false);
		guardKeys(false);
		input.blur();
		const parsed = parseNumber(draft);

		if (parsed !== null) {
			dispatch('commit', parsed);
		}
	}

	const KEY_EVENTS = ['keydown', 'keypress', 'keyup'];

	function onKey(e) {
		if (e.target !== input) {
			return;
		}

		e.stopPropagation();

		if (e.type === 'keydown' && e.key === 'Escape') {
			$$invalidate(6, editing = false);
			guardKeys(false);
			input.blur();
		}
	}

	function guardKeys(on) {
		for (const type of KEY_EVENTS) {
			if (on) {
				window.addEventListener(type, onKey, true);
			} else {
				window.removeEventListener(type, onKey, true);
			}
		}
	}

	onDestroy(() => guardKeys(false));

	function input_1_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			input = $$value;
			$$invalidate(8, input);
		});
	}

	const input_handler = e => $$invalidate(7, draft = e.currentTarget.value);

	$$self.$$set = $$props => {
		if ('text' in $$props) $$invalidate(0, text = $$props.text);
		if ('value' in $$props) $$invalidate(11, value = $$props.value);
		if ('label' in $$props) $$invalidate(1, label = $$props.label);
		if ('title' in $$props) $$invalidate(2, title = $$props.title);
		if ('widths' in $$props) $$invalidate(3, widths = $$props.widths);
		if ('inputmode' in $$props) $$invalidate(4, inputmode = $$props.inputmode);
		if ('disabled' in $$props) $$invalidate(5, disabled = $$props.disabled);
	};

	return [
		text,
		label,
		title,
		widths,
		inputmode,
		disabled,
		editing,
		draft,
		input,
		start,
		commit,
		value,
		input_1_binding,
		input_handler
	];
}

class NumberField extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$9,
			create_fragment$9,
			safe_not_equal,
			{
				text: 0,
				value: 11,
				label: 1,
				title: 2,
				widths: 3,
				inputmode: 4,
				disabled: 5
			},
			add_css$9
		);
	}
}

/* src/ui/PillSwitch.svelte generated by Svelte v4.2.20 */

function add_css$8(target) {
	append_styles(target, "svelte-1i47szg", ".pill-switch.svelte-1i47szg.svelte-1i47szg{display:flex;flex:1 1 auto;min-width:0}.switch__item.svelte-1i47szg.svelte-1i47szg{flex:1 1 0;min-width:0;height:22px;padding:0 4px;border:0;font:inherit;font-size:12px;white-space:nowrap;overflow:hidden}.switch__item.svelte-1i47szg.svelte-1i47szg:not(.selected){background:none}.pill-switch--touch.svelte-1i47szg .switch__item.svelte-1i47szg{height:30px;font-size:13.5px}");
}

function get_each_context$4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[5] = list[i];
	return child_ctx;
}

// (4:4) {#each items as item}
function create_each_block$4(ctx) {
	let button;
	let t_value = /*item*/ ctx[5].label + "";
	let t;
	let button_aria_pressed_value;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[4](/*item*/ ctx[5]);
	}

	return {
		c() {
			button = element("button");
			t = text(t_value);
			attr(button, "type", "button");
			attr(button, "class", "switch__item svelte-1i47szg");
			attr(button, "aria-pressed", button_aria_pressed_value = /*item*/ ctx[5].id === /*value*/ ctx[1]);
			toggle_class(button, "selected", /*item*/ ctx[5].id === /*value*/ ctx[1]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t);

			if (!mounted) {
				dispose = listen(button, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*items*/ 1 && t_value !== (t_value = /*item*/ ctx[5].label + "")) set_data(t, t_value);

			if (dirty & /*items, value*/ 3 && button_aria_pressed_value !== (button_aria_pressed_value = /*item*/ ctx[5].id === /*value*/ ctx[1])) {
				attr(button, "aria-pressed", button_aria_pressed_value);
			}

			if (dirty & /*items, value*/ 3) {
				toggle_class(button, "selected", /*item*/ ctx[5].id === /*value*/ ctx[1]);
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

function create_fragment$8(ctx) {
	let nav;
	let each_value = ensure_array_like(/*items*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$4(get_each_context$4(ctx, each_value, i));
	}

	return {
		c() {
			nav = element("nav");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(nav, "class", "switch switch--background pill-switch svelte-1i47szg");
			attr(nav, "aria-label", /*label*/ ctx[2]);
			toggle_class(nav, "pill-switch--touch", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, nav, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(nav, null);
				}
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*items, value, dispatch*/ 11) {
				each_value = ensure_array_like(/*items*/ ctx[0]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$4(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(nav, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty & /*label*/ 4) {
				attr(nav, "aria-label", /*label*/ ctx[2]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(nav);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

function instance$8($$self, $$props, $$invalidate) {
	let { items } = $$props;
	let { value } = $$props;
	let { label } = $$props;
	const dispatch = createEventDispatcher();
	const click_handler = item => dispatch('change', item.id);

	$$self.$$set = $$props => {
		if ('items' in $$props) $$invalidate(0, items = $$props.items);
		if ('value' in $$props) $$invalidate(1, value = $$props.value);
		if ('label' in $$props) $$invalidate(2, label = $$props.label);
	};

	return [items, value, label, dispatch, click_handler];
}

class PillSwitch extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$8, create_fragment$8, safe_not_equal, { items: 0, value: 1, label: 2 }, add_css$8);
	}
}

/* src/ui/StatusLines.svelte generated by Svelte v4.2.20 */

function add_css$7(target) {
	append_styles(target, "svelte-15bvrzh", ".status-line.svelte-15bvrzh{margin-top:4px;overflow:hidden;color:#a9adb3;font-size:11px;line-height:13px;white-space:nowrap;text-overflow:ellipsis}.status-line--touch.svelte-15bvrzh{font-size:12px;line-height:15px}.status-line--error.svelte-15bvrzh{color:var(--color-text-primary)}");
}

function get_each_context$3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[1] = list[i];
	return child_ctx;
}

// (3:0) {#each lines as line}
function create_each_block$3(ctx) {
	let div;
	let t_value = /*line*/ ctx[1].text + "";
	let t;
	let div_title_value;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "status-line svelte-15bvrzh");
			attr(div, "title", div_title_value = /*line*/ ctx[1].title ?? /*line*/ ctx[1].text);
			toggle_class(div, "status-line--error", /*line*/ ctx[1].error);
			toggle_class(div, "status-line--touch", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty & /*lines*/ 1 && t_value !== (t_value = /*line*/ ctx[1].text + "")) set_data(t, t_value);

			if (dirty & /*lines*/ 1 && div_title_value !== (div_title_value = /*line*/ ctx[1].title ?? /*line*/ ctx[1].text)) {
				attr(div, "title", div_title_value);
			}

			if (dirty & /*lines*/ 1) {
				toggle_class(div, "status-line--error", /*line*/ ctx[1].error);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

function create_fragment$7(ctx) {
	let each_1_anchor;
	let each_value = ensure_array_like(/*lines*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$3(get_each_context$3(ctx, each_value, i));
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
		p(ctx, [dirty]) {
			if (dirty & /*lines*/ 1) {
				each_value = ensure_array_like(/*lines*/ ctx[0]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$3(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$3(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(each_1_anchor.parentNode, each_1_anchor);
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
				detach(each_1_anchor);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

function instance$7($$self, $$props, $$invalidate) {
	let { lines } = $$props;

	$$self.$$set = $$props => {
		if ('lines' in $$props) $$invalidate(0, lines = $$props.lines);
	};

	return [lines];
}

class StatusLines extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$7, create_fragment$7, safe_not_equal, { lines: 0 }, add_css$7);
	}
}

/* src/ui/Toggle.svelte generated by Svelte v4.2.20 */

function add_css$6(target) {
	append_styles(target, "svelte-90y6qi", ".toggle.svelte-90y6qi{height:22px;font-size:12px;white-space:nowrap}.toggle--touch.svelte-90y6qi{height:auto;min-height:38px;font-size:14px}.toggle--disabled.svelte-90y6qi{opacity:0.5;cursor:default}");
}

function create_fragment$6(ctx) {
	let div;
	let div_tabindex_value;
	let current;
	let mounted;
	let dispose;
	const default_slot_template = /*#slots*/ ctx[6].default;
	const default_slot = create_slot(default_slot_template, ctx, /*$$scope*/ ctx[5], null);

	return {
		c() {
			div = element("div");
			if (default_slot) default_slot.c();
			attr(div, "class", "checkbox toggle svelte-90y6qi");
			attr(div, "role", "switch");
			attr(div, "tabindex", div_tabindex_value = /*disabled*/ ctx[1] ? -1 : 0);
			attr(div, "aria-checked", /*checked*/ ctx[0]);
			attr(div, "aria-disabled", /*disabled*/ ctx[1]);
			attr(div, "title", /*title*/ ctx[2]);
			toggle_class(div, "checkbox--off", !/*checked*/ ctx[0]);
			toggle_class(div, "toggle--disabled", /*disabled*/ ctx[1]);
			toggle_class(div, "toggle--touch", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, div, anchor);

			if (default_slot) {
				default_slot.m(div, null);
			}

			current = true;

			if (!mounted) {
				dispose = [
					listen(div, "click", /*toggle*/ ctx[3]),
					listen(div, "keydown", /*onKeydown*/ ctx[4])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (default_slot) {
				if (default_slot.p && (!current || dirty & /*$$scope*/ 32)) {
					update_slot_base(
						default_slot,
						default_slot_template,
						ctx,
						/*$$scope*/ ctx[5],
						!current
						? get_all_dirty_from_scope(/*$$scope*/ ctx[5])
						: get_slot_changes(default_slot_template, /*$$scope*/ ctx[5], dirty, null),
						null
					);
				}
			}

			if (!current || dirty & /*disabled*/ 2 && div_tabindex_value !== (div_tabindex_value = /*disabled*/ ctx[1] ? -1 : 0)) {
				attr(div, "tabindex", div_tabindex_value);
			}

			if (!current || dirty & /*checked*/ 1) {
				attr(div, "aria-checked", /*checked*/ ctx[0]);
			}

			if (!current || dirty & /*disabled*/ 2) {
				attr(div, "aria-disabled", /*disabled*/ ctx[1]);
			}

			if (!current || dirty & /*title*/ 4) {
				attr(div, "title", /*title*/ ctx[2]);
			}

			if (!current || dirty & /*checked*/ 1) {
				toggle_class(div, "checkbox--off", !/*checked*/ ctx[0]);
			}

			if (!current || dirty & /*disabled*/ 2) {
				toggle_class(div, "toggle--disabled", /*disabled*/ ctx[1]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(default_slot, local);
			current = true;
		},
		o(local) {
			transition_out(default_slot, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (default_slot) default_slot.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$6($$self, $$props, $$invalidate) {
	let { $$slots: slots = {}, $$scope } = $$props;
	let { checked } = $$props;
	let { disabled = false } = $$props;
	let { title = undefined } = $$props;
	const dispatch = createEventDispatcher();

	function toggle() {
		if (!disabled) {
			dispatch('change', !checked);
		}
	}

	function onKeydown(e) {
		if (e.key === ' ' || e.key === 'Enter') {
			e.preventDefault();
			toggle();
		}
	}

	$$self.$$set = $$props => {
		if ('checked' in $$props) $$invalidate(0, checked = $$props.checked);
		if ('disabled' in $$props) $$invalidate(1, disabled = $$props.disabled);
		if ('title' in $$props) $$invalidate(2, title = $$props.title);
		if ('$$scope' in $$props) $$invalidate(5, $$scope = $$props.$$scope);
	};

	return [checked, disabled, title, toggle, onKeydown, $$scope, slots];
}

class Toggle extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$6, create_fragment$6, safe_not_equal, { checked: 0, disabled: 1, title: 2 }, add_css$6);
	}
}

/* src/features/elevationMask/OffsetSlider.svelte generated by Svelte v4.2.20 */

function add_css$5(target) {
	append_styles(target, "svelte-16kkbxk", ".offset-slider.svelte-16kkbxk.svelte-16kkbxk{--thumb:14px;position:relative;height:var(--height, 24px);flex:1 1 auto;min-width:0}.offset-slider--touch.svelte-16kkbxk.svelte-16kkbxk{--thumb:24px;height:30px}.offset-slider.disabled.svelte-16kkbxk.svelte-16kkbxk{opacity:0.5}.offset-slider.svelte-16kkbxk .track.svelte-16kkbxk{position:absolute;left:calc(var(--thumb) / 2);right:calc(var(--thumb) / 2);top:50%;height:4px;transform:translateY(-50%);border-radius:2px;background:rgba(255, 255, 255, 0.25)}.offset-slider.svelte-16kkbxk .fill.svelte-16kkbxk{position:absolute;top:0;bottom:0;border-radius:2px;background:#fff}.offset-slider.svelte-16kkbxk input[type='range'].svelte-16kkbxk{position:absolute;left:0;top:50%;width:100%;height:var(--thumb);margin:0;padding:0;transform:translateY(-50%);background:transparent;-webkit-appearance:none;appearance:none;outline:none}.offset-slider.svelte-16kkbxk input[type='range'].svelte-16kkbxk::-webkit-slider-runnable-track{height:100%;background:transparent}.offset-slider.svelte-16kkbxk input[type='range'].svelte-16kkbxk::-moz-range-track{height:100%;background:transparent}.offset-slider.svelte-16kkbxk input[type='range'].svelte-16kkbxk::-webkit-slider-thumb{width:var(--thumb);height:var(--thumb);border:0;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0, 0, 0, 0.5);cursor:pointer;-webkit-appearance:none;appearance:none}.offset-slider.svelte-16kkbxk input[type='range'].svelte-16kkbxk::-moz-range-thumb{width:var(--thumb);height:var(--thumb);border:0;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0, 0, 0, 0.5);cursor:pointer}.offset-slider.svelte-16kkbxk input[type='range'].svelte-16kkbxk:focus-visible::-webkit-slider-thumb{outline:2px solid #5ec8f2}.offset-slider.svelte-16kkbxk input[type='range'].svelte-16kkbxk:focus-visible::-moz-range-thumb{outline:2px solid #5ec8f2}.offset-slider.disabled.svelte-16kkbxk input[type='range'].svelte-16kkbxk::-webkit-slider-thumb{cursor:default}.offset-slider.disabled.svelte-16kkbxk input[type='range'].svelte-16kkbxk::-moz-range-thumb{cursor:default}.zero.svelte-16kkbxk.svelte-16kkbxk{position:absolute;top:-3px;bottom:-3px;width:1px;background:rgba(255, 255, 255, 0.5)}.offset-slider--touch.svelte-16kkbxk .zero.svelte-16kkbxk{top:-4px;bottom:-4px}");
}

function create_fragment$5(ctx) {
	let div3;
	let div2;
	let div0;
	let t0;
	let div1;
	let t1;
	let input;
	let mounted;
	let dispose;

	return {
		c() {
			div3 = element("div");
			div2 = element("div");
			div0 = element("div");
			t0 = space();
			div1 = element("div");
			t1 = space();
			input = element("input");
			attr(div0, "class", "fill svelte-16kkbxk");
			set_style(div0, "left", Math.min(/*percent*/ ctx[5](/*value*/ ctx[3]), /*percent*/ ctx[5](0)) + "%");
			set_style(div0, "right", 100 - Math.max(/*percent*/ ctx[5](/*value*/ ctx[3]), /*percent*/ ctx[5](0)) + "%");
			attr(div1, "class", "zero svelte-16kkbxk");
			set_style(div1, "left", /*percent*/ ctx[5](0) + "%");
			attr(div2, "class", "track svelte-16kkbxk");
			attr(input, "type", "range");
			attr(input, "aria-label", "Freezing level offset");
			attr(input, "min", /*min*/ ctx[0]);
			attr(input, "max", /*max*/ ctx[1]);
			attr(input, "step", /*step*/ ctx[2]);
			input.value = /*value*/ ctx[3];
			input.disabled = /*disabled*/ ctx[4];
			attr(input, "class", "svelte-16kkbxk");
			attr(div3, "class", "offset-slider svelte-16kkbxk");
			attr(div3, "title", "Offset");
			toggle_class(div3, "offset-slider--touch", isMobileOrTablet);
			toggle_class(div3, "disabled", /*disabled*/ ctx[4]);
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div2);
			append(div2, div0);
			append(div2, t0);
			append(div2, div1);
			append(div3, t1);
			append(div3, input);

			if (!mounted) {
				dispose = listen(input, "input", /*onInput*/ ctx[6]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*value*/ 8) {
				set_style(div0, "left", Math.min(/*percent*/ ctx[5](/*value*/ ctx[3]), /*percent*/ ctx[5](0)) + "%");
			}

			if (dirty & /*value*/ 8) {
				set_style(div0, "right", 100 - Math.max(/*percent*/ ctx[5](/*value*/ ctx[3]), /*percent*/ ctx[5](0)) + "%");
			}

			if (dirty & /*min*/ 1) {
				attr(input, "min", /*min*/ ctx[0]);
			}

			if (dirty & /*max*/ 2) {
				attr(input, "max", /*max*/ ctx[1]);
			}

			if (dirty & /*step*/ 4) {
				attr(input, "step", /*step*/ ctx[2]);
			}

			if (dirty & /*value*/ 8) {
				input.value = /*value*/ ctx[3];
			}

			if (dirty & /*disabled*/ 16) {
				input.disabled = /*disabled*/ ctx[4];
			}

			if (dirty & /*disabled*/ 16) {
				toggle_class(div3, "disabled", /*disabled*/ ctx[4]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div3);
			}

			mounted = false;
			dispose();
		}
	};
}

function instance$5($$self, $$props, $$invalidate) {
	let { min } = $$props;
	let { max } = $$props;
	let { step } = $$props;
	let { value } = $$props;
	let { disabled = false } = $$props;
	const dispatch = createEventDispatcher();
	const percent = v => (v - min) / (max - min) * 100;

	function onInput(e) {
		dispatch('change', Number(e.currentTarget.value));
	}

	$$self.$$set = $$props => {
		if ('min' in $$props) $$invalidate(0, min = $$props.min);
		if ('max' in $$props) $$invalidate(1, max = $$props.max);
		if ('step' in $$props) $$invalidate(2, step = $$props.step);
		if ('value' in $$props) $$invalidate(3, value = $$props.value);
		if ('disabled' in $$props) $$invalidate(4, disabled = $$props.disabled);
	};

	return [min, max, step, value, disabled, percent, onInput];
}

class OffsetSlider extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$5,
			create_fragment$5,
			safe_not_equal,
			{
				min: 0,
				max: 1,
				step: 2,
				value: 3,
				disabled: 4
			},
			add_css$5
		);
	}
}

/* src/features/elevationMask/RangeSlider.svelte generated by Svelte v4.2.20 */

function add_css$4(target) {
	append_styles(target, "svelte-1esfon5", ".range-slider.svelte-1esfon5.svelte-1esfon5{--thumb:14px;position:relative;height:var(--height, 24px);flex:1 1 auto;min-width:0}.range-slider--touch.svelte-1esfon5.svelte-1esfon5{--thumb:24px;height:30px}.range-slider.disabled.svelte-1esfon5.svelte-1esfon5{opacity:0.5}.range-slider.svelte-1esfon5 .track.svelte-1esfon5{position:absolute;left:calc(var(--thumb) / 2);right:calc(var(--thumb) / 2);top:50%;height:4px;transform:translateY(-50%);border-radius:2px;background:rgba(255, 255, 255, 0.25)}.range-slider.svelte-1esfon5 .fill.svelte-1esfon5{position:absolute;top:0;bottom:0;border-radius:2px;background:#fff}.range-slider.svelte-1esfon5 input[type='range'].svelte-1esfon5{position:absolute;left:0;top:50%;width:100%;height:var(--thumb);margin:0;padding:0;transform:translateY(-50%);background:transparent;-webkit-appearance:none;appearance:none;outline:none}.range-slider.svelte-1esfon5 input[type='range'].svelte-1esfon5::-webkit-slider-runnable-track{height:100%;background:transparent}.range-slider.svelte-1esfon5 input[type='range'].svelte-1esfon5::-moz-range-track{height:100%;background:transparent}.range-slider.svelte-1esfon5 input[type='range'].svelte-1esfon5::-webkit-slider-thumb{width:var(--thumb);height:var(--thumb);border:0;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0, 0, 0, 0.5);cursor:pointer;-webkit-appearance:none;appearance:none}.range-slider.svelte-1esfon5 input[type='range'].svelte-1esfon5::-moz-range-thumb{width:var(--thumb);height:var(--thumb);border:0;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0, 0, 0, 0.5);cursor:pointer}.range-slider.svelte-1esfon5 input[type='range'].svelte-1esfon5:focus-visible::-webkit-slider-thumb{outline:2px solid #5ec8f2}.range-slider.svelte-1esfon5 input[type='range'].svelte-1esfon5:focus-visible::-moz-range-thumb{outline:2px solid #5ec8f2}.range-slider.disabled.svelte-1esfon5 input[type='range'].svelte-1esfon5::-webkit-slider-thumb{cursor:default}.range-slider.disabled.svelte-1esfon5 input[type='range'].svelte-1esfon5::-moz-range-thumb{cursor:default}.tick.svelte-1esfon5.svelte-1esfon5{position:absolute;bottom:0;width:2px;height:7px;background:#5ec8f2}.range-slider--touch.svelte-1esfon5 .tick.svelte-1esfon5{height:9px}input[type='range'].svelte-1esfon5.svelte-1esfon5{pointer-events:none}input[type='range'].svelte-1esfon5.svelte-1esfon5::-webkit-slider-thumb{pointer-events:auto}input[type='range'].svelte-1esfon5.svelte-1esfon5::-moz-range-thumb{pointer-events:auto}");
}

// (5:4) {#if tick !== null}
function create_if_block$4(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			attr(div, "class", "tick svelte-1esfon5");
			attr(div, "title", "Timeline");
			set_style(div, "left", "calc(var(--thumb) / 2 + " + /*tick*/ ctx[7] + " * (100% - var(--thumb)) - 1px)");
		},
		m(target, anchor) {
			insert(target, div, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*tick*/ 128) {
				set_style(div, "left", "calc(var(--thumb) / 2 + " + /*tick*/ ctx[7] + " * (100% - var(--thumb)) - 1px)");
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

function create_fragment$4(ctx) {
	let div2;
	let div1;
	let div0;
	let t0;
	let t1;
	let input0;
	let input0_aria_label_value;
	let t2;
	let input1;
	let input1_aria_label_value;
	let mounted;
	let dispose;
	let if_block = /*tick*/ ctx[7] !== null && create_if_block$4(ctx);

	return {
		c() {
			div2 = element("div");
			div1 = element("div");
			div0 = element("div");
			t0 = space();
			if (if_block) if_block.c();
			t1 = space();
			input0 = element("input");
			t2 = space();
			input1 = element("input");
			attr(div0, "class", "fill svelte-1esfon5");
			set_style(div0, "left", /*percent*/ ctx[9](/*from*/ ctx[0]) + "%");
			set_style(div0, "right", 100 - /*percent*/ ctx[9](/*to*/ ctx[1]) + "%");
			attr(div1, "class", "track svelte-1esfon5");
			attr(input0, "type", "range");
			attr(input0, "aria-label", input0_aria_label_value = /*labels*/ ctx[6][0]);
			attr(input0, "min", /*min*/ ctx[2]);
			attr(input0, "max", /*max*/ ctx[3]);
			attr(input0, "step", /*step*/ ctx[4]);
			input0.value = /*from*/ ctx[0];
			input0.disabled = /*disabled*/ ctx[5];
			set_style(input0, "z-index", /*onTop*/ ctx[8] === 'from' ? 2 : 1);
			attr(input0, "class", "svelte-1esfon5");
			attr(input1, "type", "range");
			attr(input1, "aria-label", input1_aria_label_value = /*labels*/ ctx[6][1]);
			attr(input1, "min", /*min*/ ctx[2]);
			attr(input1, "max", /*max*/ ctx[3]);
			attr(input1, "step", /*step*/ ctx[4]);
			input1.value = /*to*/ ctx[1];
			input1.disabled = /*disabled*/ ctx[5];
			set_style(input1, "z-index", /*onTop*/ ctx[8] === 'to' ? 2 : 1);
			attr(input1, "class", "svelte-1esfon5");
			attr(div2, "class", "range-slider svelte-1esfon5");
			toggle_class(div2, "range-slider--touch", isMobileOrTablet);
			toggle_class(div2, "disabled", /*disabled*/ ctx[5]);
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div1);
			append(div1, div0);
			append(div2, t0);
			if (if_block) if_block.m(div2, null);
			append(div2, t1);
			append(div2, input0);
			append(div2, t2);
			append(div2, input1);

			if (!mounted) {
				dispose = [
					listen(input0, "input", /*onFromInput*/ ctx[10]),
					listen(input1, "input", /*onToInput*/ ctx[11])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*from*/ 1) {
				set_style(div0, "left", /*percent*/ ctx[9](/*from*/ ctx[0]) + "%");
			}

			if (dirty & /*to*/ 2) {
				set_style(div0, "right", 100 - /*percent*/ ctx[9](/*to*/ ctx[1]) + "%");
			}

			if (/*tick*/ ctx[7] !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block$4(ctx);
					if_block.c();
					if_block.m(div2, t1);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty & /*labels*/ 64 && input0_aria_label_value !== (input0_aria_label_value = /*labels*/ ctx[6][0])) {
				attr(input0, "aria-label", input0_aria_label_value);
			}

			if (dirty & /*min*/ 4) {
				attr(input0, "min", /*min*/ ctx[2]);
			}

			if (dirty & /*max*/ 8) {
				attr(input0, "max", /*max*/ ctx[3]);
			}

			if (dirty & /*step*/ 16) {
				attr(input0, "step", /*step*/ ctx[4]);
			}

			if (dirty & /*from*/ 1) {
				input0.value = /*from*/ ctx[0];
			}

			if (dirty & /*disabled*/ 32) {
				input0.disabled = /*disabled*/ ctx[5];
			}

			if (dirty & /*onTop*/ 256) {
				set_style(input0, "z-index", /*onTop*/ ctx[8] === 'from' ? 2 : 1);
			}

			if (dirty & /*labels*/ 64 && input1_aria_label_value !== (input1_aria_label_value = /*labels*/ ctx[6][1])) {
				attr(input1, "aria-label", input1_aria_label_value);
			}

			if (dirty & /*min*/ 4) {
				attr(input1, "min", /*min*/ ctx[2]);
			}

			if (dirty & /*max*/ 8) {
				attr(input1, "max", /*max*/ ctx[3]);
			}

			if (dirty & /*step*/ 16) {
				attr(input1, "step", /*step*/ ctx[4]);
			}

			if (dirty & /*to*/ 2) {
				input1.value = /*to*/ ctx[1];
			}

			if (dirty & /*disabled*/ 32) {
				input1.disabled = /*disabled*/ ctx[5];
			}

			if (dirty & /*onTop*/ 256) {
				set_style(input1, "z-index", /*onTop*/ ctx[8] === 'to' ? 2 : 1);
			}

			if (dirty & /*disabled*/ 32) {
				toggle_class(div2, "disabled", /*disabled*/ ctx[5]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			if (if_block) if_block.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$4($$self, $$props, $$invalidate) {
	let onTop;
	let { min } = $$props;
	let { max } = $$props;
	let { step } = $$props;
	let { gap } = $$props;
	let { from } = $$props;
	let { to } = $$props;
	let { disabled = false } = $$props;
	let { labels = ['Lower elevation bound', 'Upper elevation bound'] } = $$props;
	let { tick = null } = $$props;
	const dispatch = createEventDispatcher();
	let top = 'to';
	const percent = value => (value - min) / (max - min || 1) * 100;

	function onFromInput(e) {
		const input = e.currentTarget;
		$$invalidate(0, from = Math.min(Number(input.value), to - gap));
		input.value = String(from);
		$$invalidate(13, top = 'from');
		dispatch('change', { from, to });
	}

	function onToInput(e) {
		const input = e.currentTarget;
		$$invalidate(1, to = Math.max(Number(input.value), from + gap));
		input.value = String(to);
		$$invalidate(13, top = 'to');
		dispatch('change', { from, to });
	}

	$$self.$$set = $$props => {
		if ('min' in $$props) $$invalidate(2, min = $$props.min);
		if ('max' in $$props) $$invalidate(3, max = $$props.max);
		if ('step' in $$props) $$invalidate(4, step = $$props.step);
		if ('gap' in $$props) $$invalidate(12, gap = $$props.gap);
		if ('from' in $$props) $$invalidate(0, from = $$props.from);
		if ('to' in $$props) $$invalidate(1, to = $$props.to);
		if ('disabled' in $$props) $$invalidate(5, disabled = $$props.disabled);
		if ('labels' in $$props) $$invalidate(6, labels = $$props.labels);
		if ('tick' in $$props) $$invalidate(7, tick = $$props.tick);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*from, to, max, min, top*/ 8207) {
			$$invalidate(8, onTop = from === to && to >= max
			? 'from'
			: from === to && from <= min ? 'to' : top);
		}
	};

	return [
		from,
		to,
		min,
		max,
		step,
		disabled,
		labels,
		tick,
		onTop,
		percent,
		onFromInput,
		onToInput,
		gap,
		top
	];
}

class RangeSlider extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$4,
			create_fragment$4,
			safe_not_equal,
			{
				min: 2,
				max: 3,
				step: 4,
				gap: 12,
				from: 0,
				to: 1,
				disabled: 5,
				labels: 6,
				tick: 7
			},
			add_css$4
		);
	}
}

/* src/features/elevationMask/ElevationMaskPanel.svelte generated by Svelte v4.2.20 */

function add_css$3(target) {
	append_styles(target, "svelte-1oi80hr", ".debug-float.svelte-1oi80hr.svelte-1oi80hr{position:fixed;top:60px;left:10px;z-index:1000;box-sizing:border-box;width:min(360px, calc(100vw - 20px));padding:6px 10px 10px;border-radius:8px;background:rgba(20, 20, 20, 0.92);color:#fff}.debug-float__header.svelte-1oi80hr.svelte-1oi80hr{width:100%;padding:4px 0;border:0;background:none;color:inherit;font-weight:600;text-align:left;cursor:pointer}.debug-float__content.svelte-1oi80hr.svelte-1oi80hr{max-height:calc(100vh - 160px);overflow-y:auto;overscroll-behavior:contain}.debug-float__content.hidden.svelte-1oi80hr.svelte-1oi80hr{display:none}.row.svelte-1oi80hr.svelte-1oi80hr{display:flex;align-items:center;gap:6px;margin-top:5px}.elevation.svelte-1oi80hr.svelte-1oi80hr{height:24px;margin-top:6px}.offset.svelte-1oi80hr.svelte-1oi80hr{height:24px}.unit.svelte-1oi80hr.svelte-1oi80hr{color:#a9adb3;font-size:11.5px}.unavailable.svelte-1oi80hr.svelte-1oi80hr{opacity:0.5}.window-label.svelte-1oi80hr.svelte-1oi80hr{display:flex;align-items:center;justify-content:space-between;height:15px;margin-top:4px;font-size:11.5px}.reset.svelte-1oi80hr.svelte-1oi80hr{padding:0 2px;border:0;background:none;color:#b5b5b5;font:inherit;font-size:12px;cursor:pointer}.reset.svelte-1oi80hr.svelte-1oi80hr:hover,.reset.svelte-1oi80hr.svelte-1oi80hr:focus-visible{color:var(--color-text-primary)}.settings.svelte-1oi80hr.svelte-1oi80hr{flex:0 0 auto;height:36px;padding:0 9px;border:1px solid rgba(255, 255, 255, 0.25);border-radius:7px;background:transparent;color:#b5b5b5;font:inherit;font-size:13px;white-space:nowrap;cursor:pointer}.settings--set.svelte-1oi80hr.svelte-1oi80hr{color:var(--color-text-primary)}.settings--open.svelte-1oi80hr.svelte-1oi80hr{background:rgba(255, 255, 255, 0.14)}.settings-popover.svelte-1oi80hr.svelte-1oi80hr{position:fixed;left:10px;right:10px;z-index:9000;box-sizing:border-box;padding:10px 14px 12px;border-radius:10px;background:var(--color-background-primary);box-shadow:0 6px 20px rgba(0, 0, 0, 0.45);color:var(--color-text-primary);font-size:14px}.settings-popover__header.svelte-1oi80hr.svelte-1oi80hr{display:flex;align-items:center;justify-content:space-between;font-weight:600}.settings-popover__close.svelte-1oi80hr.svelte-1oi80hr{width:36px;height:36px;padding:0;border:0;background:none;color:#c9c9c9;font-size:20px;cursor:pointer}.settings-popover__label.svelte-1oi80hr.svelte-1oi80hr{color:#a9adb3;font-size:12px}.settings-popover__row.svelte-1oi80hr.svelte-1oi80hr{display:flex;align-items:center;gap:8px;height:40px}.touch.svelte-1oi80hr .elevation.svelte-1oi80hr{gap:8px;height:40px}.touch.svelte-1oi80hr .unit.svelte-1oi80hr{font-size:13px}.touch.svelte-1oi80hr .window-label.svelte-1oi80hr{height:14px;font-size:12.5px}.touch.svelte-1oi80hr .reset.svelte-1oi80hr{height:28px;padding:0 4px;font-size:15px}.ignored.svelte-1oi80hr.svelte-1oi80hr{text-decoration:line-through;opacity:0.6}");
}

function get_each_context$2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[92] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_if_ctx(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*cursorSample*/ child_ctx[19].deg0;
	child_ctx[95] = constants_0;
	return child_ctx;
}

function get_if_ctx_1(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*debugCounts*/ child_ctx[18].window;
	child_ctx[99] = constants_0;
	return child_ctx;
}

// (17:38) 
function create_if_block_11(ctx) {
	let div;
	let pillswitch;
	let t0;
	let t1;
	let t2;
	let current_block_type_index;
	let if_block2;
	let if_block2_anchor;
	let current;

	pillswitch = new PillSwitch({
			props: {
				items: /*ISO_MODES*/ ctx[28],
				value: /*isoMode*/ ctx[4],
				label: "Isotherm mode"
			}
		});

	pillswitch.$on("change", /*change_handler_1*/ ctx[58]);
	let if_block0 = isMobileOrTablet && create_if_block_15(ctx);
	let if_block1 = /*isoMode*/ ctx[4] !== 'instant' && /*isoWindow*/ ctx[5] && /*windowSteps*/ ctx[24].length && create_if_block_14(ctx);
	const if_block_creators = [create_if_block_12, create_if_block_13];
	const if_blocks = [];

	function select_block_type_1(ctx, dirty) {
		if (!isMobileOrTablet) return 0;
		if (/*settingsOpen*/ ctx[7]) return 1;
		return -1;
	}

	if (~(current_block_type_index = select_block_type_1(ctx))) {
		if_block2 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
	}

	return {
		c() {
			div = element("div");
			create_component(pillswitch.$$.fragment);
			t0 = space();
			if (if_block0) if_block0.c();
			t1 = space();
			if (if_block1) if_block1.c();
			t2 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			attr(div, "class", "row svelte-1oi80hr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(pillswitch, div, null);
			append(div, t0);
			if (if_block0) if_block0.m(div, null);
			insert(target, t1, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t2, anchor);

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].m(target, anchor);
			}

			insert(target, if_block2_anchor, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const pillswitch_changes = {};
			if (dirty[0] & /*isoMode*/ 16) pillswitch_changes.value = /*isoMode*/ ctx[4];
			pillswitch.$set(pillswitch_changes);
			if (isMobileOrTablet) if_block0.p(ctx, dirty);

			if (/*isoMode*/ ctx[4] !== 'instant' && /*isoWindow*/ ctx[5] && /*windowSteps*/ ctx[24].length) {
				if (if_block1) {
					if_block1.p(ctx, dirty);

					if (dirty[0] & /*isoMode, isoWindow, windowSteps*/ 16777264) {
						transition_in(if_block1, 1);
					}
				} else {
					if_block1 = create_if_block_14(ctx);
					if_block1.c();
					transition_in(if_block1, 1);
					if_block1.m(t2.parentNode, t2);
				}
			} else if (if_block1) {
				group_outros();

				transition_out(if_block1, 1, 1, () => {
					if_block1 = null;
				});

				check_outros();
			}

			let previous_block_index = current_block_type_index;
			current_block_type_index = select_block_type_1(ctx);

			if (current_block_type_index === previous_block_index) {
				if (~current_block_type_index) {
					if_blocks[current_block_type_index].p(ctx, dirty);
				}
			} else {
				if (if_block2) {
					group_outros();

					transition_out(if_blocks[previous_block_index], 1, 1, () => {
						if_blocks[previous_block_index] = null;
					});

					check_outros();
				}

				if (~current_block_type_index) {
					if_block2 = if_blocks[current_block_type_index];

					if (!if_block2) {
						if_block2 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
						if_block2.c();
					} else {
						if_block2.p(ctx, dirty);
					}

					transition_in(if_block2, 1);
					if_block2.m(if_block2_anchor.parentNode, if_block2_anchor);
				} else {
					if_block2 = null;
				}
			}
		},
		i(local) {
			if (current) return;
			transition_in(pillswitch.$$.fragment, local);
			transition_in(if_block1);
			transition_in(if_block2);
			current = true;
		},
		o(local) {
			transition_out(pillswitch.$$.fragment, local);
			transition_out(if_block1);
			transition_out(if_block2);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t1);
				detach(t2);
				detach(if_block2_anchor);
			}

			destroy_component(pillswitch);
			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d(detaching);

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].d(detaching);
			}
		}
	};
}

// (7:8) {#if mode === 'elevation'}
function create_if_block_10(ctx) {
	let div;
	let numberfield0;
	let t0;
	let rangeslider;
	let t1;
	let numberfield1;
	let t2;
	let span;
	let current;

	numberfield0 = new NumberField({
			props: {
				text: /*labels*/ ctx[8].from,
				value: /*from*/ ctx[1],
				label: "Lowest elevation",
				widths: [50, 64],
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	numberfield0.$on("commit", /*commit_handler*/ ctx[56]);

	rangeslider = new RangeSlider({
			props: {
				min: MIN_ELEVATION,
				max: MAX_ELEVATION,
				step: ELEVATION_STEP,
				gap: MIN_RANGE_GAP,
				from: /*from*/ ctx[1],
				to: /*to*/ ctx[2],
				labels: ['Lowest elevation', 'Highest elevation'],
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	rangeslider.$on("change", /*onSliderChange*/ ctx[37]);

	numberfield1 = new NumberField({
			props: {
				text: /*labels*/ ctx[8].to,
				value: /*to*/ ctx[2],
				label: "Highest elevation",
				widths: [54, 68],
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	numberfield1.$on("commit", /*commit_handler_1*/ ctx[57]);

	return {
		c() {
			div = element("div");
			create_component(numberfield0.$$.fragment);
			t0 = space();
			create_component(rangeslider.$$.fragment);
			t1 = space();
			create_component(numberfield1.$$.fragment);
			t2 = space();
			span = element("span");
			span.textContent = "m";
			attr(span, "class", "unit svelte-1oi80hr");
			attr(div, "class", "row elevation svelte-1oi80hr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(numberfield0, div, null);
			append(div, t0);
			mount_component(rangeslider, div, null);
			append(div, t1);
			mount_component(numberfield1, div, null);
			append(div, t2);
			append(div, span);
			current = true;
		},
		p(ctx, dirty) {
			const numberfield0_changes = {};
			if (dirty[0] & /*labels*/ 256) numberfield0_changes.text = /*labels*/ ctx[8].from;
			if (dirty[0] & /*from*/ 2) numberfield0_changes.value = /*from*/ ctx[1];
			if (dirty[0] & /*maskUnavailable*/ 67108864) numberfield0_changes.disabled = /*maskUnavailable*/ ctx[26];
			numberfield0.$set(numberfield0_changes);
			const rangeslider_changes = {};
			if (dirty[0] & /*from*/ 2) rangeslider_changes.from = /*from*/ ctx[1];
			if (dirty[0] & /*to*/ 4) rangeslider_changes.to = /*to*/ ctx[2];
			if (dirty[0] & /*maskUnavailable*/ 67108864) rangeslider_changes.disabled = /*maskUnavailable*/ ctx[26];
			rangeslider.$set(rangeslider_changes);
			const numberfield1_changes = {};
			if (dirty[0] & /*labels*/ 256) numberfield1_changes.text = /*labels*/ ctx[8].to;
			if (dirty[0] & /*to*/ 4) numberfield1_changes.value = /*to*/ ctx[2];
			if (dirty[0] & /*maskUnavailable*/ 67108864) numberfield1_changes.disabled = /*maskUnavailable*/ ctx[26];
			numberfield1.$set(numberfield1_changes);
		},
		i(local) {
			if (current) return;
			transition_in(numberfield0.$$.fragment, local);
			transition_in(rangeslider.$$.fragment, local);
			transition_in(numberfield1.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(numberfield0.$$.fragment, local);
			transition_out(rangeslider.$$.fragment, local);
			transition_out(numberfield1.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_component(numberfield0);
			destroy_component(rangeslider);
			destroy_component(numberfield1);
		}
	};
}

// (20:16) {#if isMobileOrTablet}
function create_if_block_15(ctx) {
	let button;

	let t0_value = (/*offset*/ ctx[3] === 0
	? '±0 m'
	: /*offsetLabel*/ ctx[25]) + "";

	let t0;
	let t1_value = (/*lapseCorrection*/ ctx[6] ? ' · corr.' : '') + "";
	let t1;
	let mounted;
	let dispose;

	return {
		c() {
			button = element("button");
			t0 = text(t0_value);
			t1 = text(t1_value);
			attr(button, "type", "button");
			attr(button, "class", "settings svelte-1oi80hr");
			attr(button, "title", "Offset and lapse rate correction");
			attr(button, "aria-expanded", /*settingsOpen*/ ctx[7]);
			toggle_class(button, "settings--set", /*offset*/ ctx[3] !== 0 || /*lapseCorrection*/ ctx[6]);
			toggle_class(button, "settings--open", /*settingsOpen*/ ctx[7]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t0);
			append(button, t1);
			/*button_binding*/ ctx[59](button);

			if (!mounted) {
				dispose = listen(button, "click", /*toggleSettings*/ ctx[32]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*offset, offsetLabel*/ 33554440 && t0_value !== (t0_value = (/*offset*/ ctx[3] === 0
			? '±0 m'
			: /*offsetLabel*/ ctx[25]) + "")) set_data(t0, t0_value);

			if (dirty[0] & /*lapseCorrection*/ 64 && t1_value !== (t1_value = (/*lapseCorrection*/ ctx[6] ? ' · corr.' : '') + "")) set_data(t1, t1_value);

			if (dirty[0] & /*settingsOpen*/ 128) {
				attr(button, "aria-expanded", /*settingsOpen*/ ctx[7]);
			}

			if (dirty[0] & /*offset, lapseCorrection*/ 72) {
				toggle_class(button, "settings--set", /*offset*/ ctx[3] !== 0 || /*lapseCorrection*/ ctx[6]);
			}

			if (dirty[0] & /*settingsOpen*/ 128) {
				toggle_class(button, "settings--open", /*settingsOpen*/ ctx[7]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(button);
			}

			/*button_binding*/ ctx[59](null);
			mounted = false;
			dispose();
		}
	};
}

// (27:12) {#if isoMode !== 'instant' && isoWindow && windowSteps.length}
function create_if_block_14(ctx) {
	let div;
	let span;
	let t0_value = windowLabel(/*isoWindow*/ ctx[5].start, /*isoWindow*/ ctx[5].end, formatWindyTime) + "";
	let t0;
	let t1;
	let button;
	let t2;
	let t3;
	let rangeslider;
	let div_1;
	let current;
	let mounted;
	let dispose;

	rangeslider = new RangeSlider({
			props: {
				min: 0,
				max: /*windowSteps*/ ctx[24].length - 1,
				step: 1,
				gap: 0,
				from: /*windowSteps*/ ctx[24].indexOf(/*isoWindow*/ ctx[5].start),
				to: /*windowSteps*/ ctx[24].indexOf(/*isoWindow*/ ctx[5].end),
				labels: ['Window start', 'Window end'],
				tick: sliderPosition(/*windowSteps*/ ctx[24], /*timelineTs*/ ctx[13]),
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	rangeslider.$on("change", /*onWindowSliderChange*/ ctx[35]);

	return {
		c() {
			div = element("div");
			span = element("span");
			t0 = text(t0_value);
			t1 = space();
			button = element("button");
			t2 = text("↺");
			t3 = space();
			div_1 = element("div");
			create_component(rangeslider.$$.fragment);
			attr(button, "type", "button");
			attr(button, "class", "reset svelte-1oi80hr");
			attr(button, "title", "Reset the window to the timeline time");
			attr(button, "aria-label", "Reset window");
			button.disabled = /*maskUnavailable*/ ctx[26];
			attr(div, "class", "window-label svelte-1oi80hr");
			set_style(div_1, "display", "contents");
			set_style(div_1, "--height", "22px");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(span, t0);
			append(div, t1);
			append(div, button);
			append(button, t2);
			insert(target, t3, anchor);
			insert(target, div_1, anchor);
			mount_component(rangeslider, div_1, null);
			current = true;

			if (!mounted) {
				dispose = listen(button, "click", /*resetWindow*/ ctx[34]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if ((!current || dirty[0] & /*isoWindow*/ 32) && t0_value !== (t0_value = windowLabel(/*isoWindow*/ ctx[5].start, /*isoWindow*/ ctx[5].end, formatWindyTime) + "")) set_data(t0, t0_value);

			if (!current || dirty[0] & /*maskUnavailable*/ 67108864) {
				button.disabled = /*maskUnavailable*/ ctx[26];
			}

			const rangeslider_changes = {};
			if (dirty[0] & /*windowSteps*/ 16777216) rangeslider_changes.max = /*windowSteps*/ ctx[24].length - 1;
			if (dirty[0] & /*windowSteps, isoWindow*/ 16777248) rangeslider_changes.from = /*windowSteps*/ ctx[24].indexOf(/*isoWindow*/ ctx[5].start);
			if (dirty[0] & /*windowSteps, isoWindow*/ 16777248) rangeslider_changes.to = /*windowSteps*/ ctx[24].indexOf(/*isoWindow*/ ctx[5].end);
			if (dirty[0] & /*windowSteps, timelineTs*/ 16785408) rangeslider_changes.tick = sliderPosition(/*windowSteps*/ ctx[24], /*timelineTs*/ ctx[13]);
			if (dirty[0] & /*maskUnavailable*/ 67108864) rangeslider_changes.disabled = /*maskUnavailable*/ ctx[26];
			rangeslider.$set(rangeslider_changes);
		},
		i(local) {
			if (current) return;
			transition_in(rangeslider.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(rangeslider.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t3);
			}

			if (detaching && rangeslider) detach(div_1);
			destroy_component(rangeslider, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (47:35) 
function create_if_block_13(ctx) {
	let div3;
	let div0;
	let t0;
	let button;
	let t2;
	let div1;
	let t4;
	let div2;
	let offsetslider;
	let t5;
	let numberfield;
	let t6;
	let toggle;
	let current;
	let mounted;
	let dispose;

	offsetslider = new OffsetSlider({
			props: {
				min: MIN_OFFSET,
				max: MAX_OFFSET,
				step: OFFSET_STEP,
				value: /*offset*/ ctx[3],
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	offsetslider.$on("change", /*change_handler_3*/ ctx[63]);

	numberfield = new NumberField({
			props: {
				text: /*offsetLabel*/ ctx[25],
				value: /*offset*/ ctx[3],
				label: "Offset",
				inputmode: "text",
				widths: [56, 76],
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	numberfield.$on("commit", /*commit_handler_3*/ ctx[64]);

	toggle = new Toggle({
			props: {
				checked: /*lapseCorrection*/ ctx[6],
				disabled: /*maskUnavailable*/ ctx[26],
				$$slots: { default: [create_default_slot_1] },
				$$scope: { ctx }
			}
		});

	toggle.$on("change", /*onLapseCorrectionChange*/ ctx[38]);

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			t0 = text("Isotherm settings\n                        ");
			button = element("button");
			button.textContent = "×";
			t2 = space();
			div1 = element("div");
			div1.textContent = "Offset";
			t4 = space();
			div2 = element("div");
			create_component(offsetslider.$$.fragment);
			t5 = space();
			create_component(numberfield.$$.fragment);
			t6 = space();
			create_component(toggle.$$.fragment);
			attr(button, "type", "button");
			attr(button, "class", "settings-popover__close svelte-1oi80hr");
			attr(button, "aria-label", "Close");
			attr(div0, "class", "settings-popover__header svelte-1oi80hr");
			attr(div1, "class", "settings-popover__label svelte-1oi80hr");
			attr(div2, "class", "settings-popover__row svelte-1oi80hr");
			attr(div3, "class", "settings-popover dark-content svelte-1oi80hr");
			attr(div3, "role", "dialog");
			attr(div3, "aria-label", "Isotherm settings");
			set_style(div3, "bottom", /*popoverBottom*/ ctx[23] + "px");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div0, t0);
			append(div0, button);
			append(div3, t2);
			append(div3, div1);
			append(div3, t4);
			append(div3, div2);
			mount_component(offsetslider, div2, null);
			append(div2, t5);
			mount_component(numberfield, div2, null);
			append(div3, t6);
			mount_component(toggle, div3, null);
			/*div3_binding*/ ctx[65](div3);
			current = true;

			if (!mounted) {
				dispose = [
					listen(button, "click", /*click_handler_1*/ ctx[62]),
					action_destroyer(toBody.call(null, div3)),
					listen(div3, "keydown", stop_propagation(/*keydown_handler*/ ctx[50])),
					listen(div3, "pointerdown", stop_propagation(/*pointerdown_handler*/ ctx[51])),
					listen(div3, "mousedown", stop_propagation(/*mousedown_handler*/ ctx[52])),
					listen(div3, "touchstart", stop_propagation(/*touchstart_handler*/ ctx[53])),
					listen(div3, "click", stop_propagation(/*click_handler*/ ctx[54]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			const offsetslider_changes = {};
			if (dirty[0] & /*offset*/ 8) offsetslider_changes.value = /*offset*/ ctx[3];
			if (dirty[0] & /*maskUnavailable*/ 67108864) offsetslider_changes.disabled = /*maskUnavailable*/ ctx[26];
			offsetslider.$set(offsetslider_changes);
			const numberfield_changes = {};
			if (dirty[0] & /*offsetLabel*/ 33554432) numberfield_changes.text = /*offsetLabel*/ ctx[25];
			if (dirty[0] & /*offset*/ 8) numberfield_changes.value = /*offset*/ ctx[3];
			if (dirty[0] & /*maskUnavailable*/ 67108864) numberfield_changes.disabled = /*maskUnavailable*/ ctx[26];
			numberfield.$set(numberfield_changes);
			const toggle_changes = {};
			if (dirty[0] & /*lapseCorrection*/ 64) toggle_changes.checked = /*lapseCorrection*/ ctx[6];
			if (dirty[0] & /*maskUnavailable*/ 67108864) toggle_changes.disabled = /*maskUnavailable*/ ctx[26];

			if (dirty[3] & /*$$scope*/ 128) {
				toggle_changes.$$scope = { dirty, ctx };
			}

			toggle.$set(toggle_changes);

			if (!current || dirty[0] & /*popoverBottom*/ 8388608) {
				set_style(div3, "bottom", /*popoverBottom*/ ctx[23] + "px");
			}
		},
		i(local) {
			if (current) return;
			transition_in(offsetslider.$$.fragment, local);
			transition_in(numberfield.$$.fragment, local);
			transition_in(toggle.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(offsetslider.$$.fragment, local);
			transition_out(numberfield.$$.fragment, local);
			transition_out(toggle.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
			}

			destroy_component(offsetslider);
			destroy_component(numberfield);
			destroy_component(toggle);
			/*div3_binding*/ ctx[65](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (38:12) {#if !isMobileOrTablet}
function create_if_block_12(ctx) {
	let div;
	let offsetslider;
	let t0;
	let numberfield;
	let t1;
	let toggle;
	let current;

	offsetslider = new OffsetSlider({
			props: {
				min: MIN_OFFSET,
				max: MAX_OFFSET,
				step: OFFSET_STEP,
				value: /*offset*/ ctx[3],
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	offsetslider.$on("change", /*change_handler_2*/ ctx[60]);

	numberfield = new NumberField({
			props: {
				text: /*offsetLabel*/ ctx[25],
				value: /*offset*/ ctx[3],
				label: "Offset",
				title: "Offset",
				inputmode: "text",
				widths: [56, 76],
				disabled: /*maskUnavailable*/ ctx[26]
			}
		});

	numberfield.$on("commit", /*commit_handler_2*/ ctx[61]);

	toggle = new Toggle({
			props: {
				checked: /*lapseCorrection*/ ctx[6],
				disabled: /*maskUnavailable*/ ctx[26],
				title: "Lapse rate correction",
				$$slots: { default: [create_default_slot$1] },
				$$scope: { ctx }
			}
		});

	toggle.$on("change", /*onLapseCorrectionChange*/ ctx[38]);

	return {
		c() {
			div = element("div");
			create_component(offsetslider.$$.fragment);
			t0 = space();
			create_component(numberfield.$$.fragment);
			t1 = space();
			create_component(toggle.$$.fragment);
			attr(div, "class", "row offset svelte-1oi80hr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(offsetslider, div, null);
			append(div, t0);
			mount_component(numberfield, div, null);
			append(div, t1);
			mount_component(toggle, div, null);
			current = true;
		},
		p(ctx, dirty) {
			const offsetslider_changes = {};
			if (dirty[0] & /*offset*/ 8) offsetslider_changes.value = /*offset*/ ctx[3];
			if (dirty[0] & /*maskUnavailable*/ 67108864) offsetslider_changes.disabled = /*maskUnavailable*/ ctx[26];
			offsetslider.$set(offsetslider_changes);
			const numberfield_changes = {};
			if (dirty[0] & /*offsetLabel*/ 33554432) numberfield_changes.text = /*offsetLabel*/ ctx[25];
			if (dirty[0] & /*offset*/ 8) numberfield_changes.value = /*offset*/ ctx[3];
			if (dirty[0] & /*maskUnavailable*/ 67108864) numberfield_changes.disabled = /*maskUnavailable*/ ctx[26];
			numberfield.$set(numberfield_changes);
			const toggle_changes = {};
			if (dirty[0] & /*lapseCorrection*/ 64) toggle_changes.checked = /*lapseCorrection*/ ctx[6];
			if (dirty[0] & /*maskUnavailable*/ 67108864) toggle_changes.disabled = /*maskUnavailable*/ ctx[26];

			if (dirty[3] & /*$$scope*/ 128) {
				toggle_changes.$$scope = { dirty, ctx };
			}

			toggle.$set(toggle_changes);
		},
		i(local) {
			if (current) return;
			transition_in(offsetslider.$$.fragment, local);
			transition_in(numberfield.$$.fragment, local);
			transition_in(toggle.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(offsetslider.$$.fragment, local);
			transition_out(numberfield.$$.fragment, local);
			transition_out(toggle.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_component(offsetslider);
			destroy_component(numberfield);
			destroy_component(toggle);
		}
	};
}

// (63:20) <Toggle checked={ lapseCorrection } disabled={ maskUnavailable } on:change={ onLapseCorrectionChange }>
function create_default_slot_1(ctx) {
	let t;

	return {
		c() {
			t = text("Lapse rate correction");
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (44:20) <Toggle checked={ lapseCorrection } disabled={ maskUnavailable } title="Lapse rate correction"                         on:change={ onLapseCorrectionChange }>
function create_default_slot$1(ctx) {
	let t;

	return {
		c() {
			t = text("Lapse rate corr.");
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (73:4) {#if debugEnabled}
function create_if_block$3(ctx) {
	let div11;
	let button;
	let t0;
	let t1_value = (/*debugCollapsed*/ ctx[12] ? '▸' : '▾') + "";
	let t1;
	let t2;
	let div10;
	let div9;
	let div0;
	let t4;
	let div1;
	let t5;
	let t6_value = (/*debugCounts*/ ctx[18].tileZ ?? '-') + "";
	let t6;
	let t7;
	let t8_value = (/*debugCounts*/ ctx[18].mapZoom?.toFixed(2) ?? '-') + "";
	let t8;
	let t9;
	let div2;
	let t10;
	let t11_value = /*debugCounts*/ ctx[18].cached + "";
	let t11;
	let t12;
	let t13_value = /*debugCounts*/ ctx[18].pending + "";
	let t13;
	let t14;
	let t15_value = /*debugCounts*/ ctx[18].failed + "";
	let t15;
	let t16;
	let div3;
	let t17;
	let t18_value = /*debugCounts*/ ctx[18].renders + "";
	let t18;
	let t19;
	let t20_value = (/*debugCounts*/ ctx[18].bucket ?? '-') + "";
	let t20;
	let t21;
	let div4;
	let t22;
	let t23_value = (/*debugCounts*/ ctx[18].deg0Key ?? '-') + "";
	let t23;
	let t24;
	let t25_value = (/*debugCounts*/ ctx[18].deg0Z ?? '-') + "";
	let t25;

	let t26_value = (/*debugCounts*/ ctx[18].deg0Previous
	? ' (+ previous)'
	: '') + "";

	let t26;
	let t27;
	let t28_value = (/*debugCounts*/ ctx[18].aref ?? '-') + "";
	let t28;
	let t29;
	let div5;
	let t30;
	let t31_value = /*debugCounts*/ ctx[18].deg0Cached + "";
	let t31;
	let t32;
	let t33_value = /*debugCounts*/ ctx[18].deg0Pending + "";
	let t33;
	let t34;
	let t35_value = /*debugCounts*/ ctx[18].deg0Failed + "";
	let t35;
	let t36;
	let div6;
	let t37;
	let t38_value = /*debugCounts*/ ctx[18].correctionPending + "";
	let t38;
	let t39;
	let t40_value = /*debugCounts*/ ctx[18].correctionFailed + "";
	let t40;
	let t41;
	let t42_value = (/*debugCounts*/ ctx[18].recomputeMs?.toFixed(1) ?? '-') + "";
	let t42;
	let t43;
	let t44;
	let t45;
	let div7;
	let t46;
	let t47_value = /*requests*/ ctx[14].inFlight + "";
	let t47;
	let t48;
	let t49_value = /*requests*/ ctx[14].queued + "";
	let t49;
	let t50;
	let t51_value = /*requests*/ ctx[14].done + "";
	let t51;
	let t52;
	let t53_value = /*requests*/ ctx[14].failed + "";
	let t53;
	let t54;
	let t55_value = /*requests*/ ctx[14].aborted + "";
	let t55;
	let t56;
	let t57_value = /*requests*/ ctx[14].cached + "";
	let t57;
	let t58;
	let t59_value = /*requests*/ ctx[14].cachedMB.toFixed(1) + "";
	let t59;
	let t60;
	let t61_value = /*requests*/ ctx[14].budgetMB + "";
	let t61;
	let t62;
	let t63;
	let label0;
	let input0;
	let t64;
	let t65;
	let label1;
	let input1;
	let t66;
	let t67;
	let div8;
	let t68;
	let forecastlayerreadouts;
	let current;
	let mounted;
	let dispose;
	let if_block0 = /*mode*/ ctx[0] === 'freezing' && /*isoMode*/ ctx[4] !== 'instant' && create_if_block_8(ctx);

	function select_block_type_2(ctx, dirty) {
		if (/*cursorSample*/ ctx[19]) return create_if_block_1$2;
		return create_else_block$2;
	}

	let current_block_type = select_block_type_2(ctx);
	let if_block1 = current_block_type(ctx);
	forecastlayerreadouts = new ForecastLayerReadouts({});

	return {
		c() {
			div11 = element("div");
			button = element("button");
			t0 = text("Alpine planner debug ");
			t1 = text(t1_value);
			t2 = space();
			div10 = element("div");
			div9 = element("div");
			div0 = element("div");
			div0.innerHTML = `<b>Debug</b>`;
			t4 = space();
			div1 = element("div");
			t5 = text("tileZ ");
			t6 = text(t6_value);
			t7 = text(", map zoom ");
			t8 = text(t8_value);
			t9 = space();
			div2 = element("div");
			t10 = text("cached ");
			t11 = text(t11_value);
			t12 = text(", pending ");
			t13 = text(t13_value);
			t14 = text(", failed ");
			t15 = text(t15_value);
			t16 = space();
			div3 = element("div");
			t17 = text("renders ");
			t18 = text(t18_value);
			t19 = text(", bucket ");
			t20 = text(t20_value);
			t21 = space();
			div4 = element("div");
			t22 = text("deg0 ");
			t23 = text(t23_value);
			t24 = text(", z");
			t25 = text(t25_value);
			t26 = text(t26_value);
			t27 = text(", terrain aref ");
			t28 = text(t28_value);
			t29 = space();
			div5 = element("div");
			t30 = text("deg0 cached ");
			t31 = text(t31_value);
			t32 = text(", pending ");
			t33 = text(t33_value);
			t34 = text(", failed ");
			t35 = text(t35_value);
			t36 = space();
			div6 = element("div");
			t37 = text("correction pending ");
			t38 = text(t38_value);
			t39 = text(", failed fields ");
			t40 = text(t40_value);
			t41 = text(", last recompute ");
			t42 = text(t42_value);
			t43 = text(" ms");
			t44 = space();
			if (if_block0) if_block0.c();
			t45 = space();
			div7 = element("div");
			t46 = text("step tiles (shared): in flight ");
			t47 = text(t47_value);
			t48 = text(", queued ");
			t49 = text(t49_value);
			t50 = text(", done ");
			t51 = text(t51_value);
			t52 = text(", failed ");
			t53 = text(t53_value);
			t54 = text(",\n                    aborted ");
			t55 = text(t55_value);
			t56 = text("; cache ");
			t57 = text(t57_value);
			t58 = text(" (");
			t59 = text(t59_value);
			t60 = text(" / ");
			t61 = text(t61_value);
			t62 = text(" MB)");
			t63 = space();
			label0 = element("label");
			input0 = element("input");
			t64 = text(" Raw elevation mode");
			t65 = space();
			label1 = element("label");
			input1 = element("input");
			t66 = text(" Tile borders");
			t67 = space();
			div8 = element("div");
			if_block1.c();
			t68 = space();
			create_component(forecastlayerreadouts.$$.fragment);
			attr(button, "class", "debug-float__header size-xs svelte-1oi80hr");
			attr(div0, "class", "size-xxs");
			attr(div1, "class", "size-xxs");
			attr(div2, "class", "size-xxs");
			attr(div3, "class", "size-xxs");
			attr(div4, "class", "size-xxs");
			attr(div5, "class", "size-xxs");
			attr(div6, "class", "size-xxs");
			attr(div7, "class", "size-xxs");
			attr(input0, "type", "checkbox");
			attr(label0, "class", "size-xxs");
			attr(input1, "type", "checkbox");
			attr(label1, "class", "size-xxs");
			attr(div8, "class", "size-xxs mt-5");
			attr(div9, "class", "rounded-box rounded-box--with-border mt-10");
			attr(div10, "class", "debug-float__content svelte-1oi80hr");
			toggle_class(div10, "hidden", /*debugCollapsed*/ ctx[12]);
			attr(div11, "class", "debug-float svelte-1oi80hr");
		},
		m(target, anchor) {
			insert(target, div11, anchor);
			append(div11, button);
			append(button, t0);
			append(button, t1);
			append(div11, t2);
			append(div11, div10);
			append(div10, div9);
			append(div9, div0);
			append(div9, t4);
			append(div9, div1);
			append(div1, t5);
			append(div1, t6);
			append(div1, t7);
			append(div1, t8);
			append(div9, t9);
			append(div9, div2);
			append(div2, t10);
			append(div2, t11);
			append(div2, t12);
			append(div2, t13);
			append(div2, t14);
			append(div2, t15);
			append(div9, t16);
			append(div9, div3);
			append(div3, t17);
			append(div3, t18);
			append(div3, t19);
			append(div3, t20);
			append(div9, t21);
			append(div9, div4);
			append(div4, t22);
			append(div4, t23);
			append(div4, t24);
			append(div4, t25);
			append(div4, t26);
			append(div4, t27);
			append(div4, t28);
			append(div9, t29);
			append(div9, div5);
			append(div5, t30);
			append(div5, t31);
			append(div5, t32);
			append(div5, t33);
			append(div5, t34);
			append(div5, t35);
			append(div9, t36);
			append(div9, div6);
			append(div6, t37);
			append(div6, t38);
			append(div6, t39);
			append(div6, t40);
			append(div6, t41);
			append(div6, t42);
			append(div6, t43);
			append(div9, t44);
			if (if_block0) if_block0.m(div9, null);
			append(div9, t45);
			append(div9, div7);
			append(div7, t46);
			append(div7, t47);
			append(div7, t48);
			append(div7, t49);
			append(div7, t50);
			append(div7, t51);
			append(div7, t52);
			append(div7, t53);
			append(div7, t54);
			append(div7, t55);
			append(div7, t56);
			append(div7, t57);
			append(div7, t58);
			append(div7, t59);
			append(div7, t60);
			append(div7, t61);
			append(div7, t62);
			append(div9, t63);
			append(div9, label0);
			append(label0, input0);
			input0.checked = /*debugRaw*/ ctx[16];
			append(label0, t64);
			append(div9, t65);
			append(div9, label1);
			append(label1, input1);
			input1.checked = /*debugBorders*/ ctx[17];
			append(label1, t66);
			append(div9, t67);
			append(div9, div8);
			if_block1.m(div8, null);
			append(div10, t68);
			mount_component(forecastlayerreadouts, div10, null);
			current = true;

			if (!mounted) {
				dispose = [
					listen(button, "click", /*click_handler_2*/ ctx[66]),
					listen(input0, "change", /*input0_change_handler*/ ctx[67]),
					listen(input0, "change", /*onDebugOptionsChange*/ ctx[40]),
					listen(input1, "change", /*input1_change_handler*/ ctx[68]),
					listen(input1, "change", /*onDebugOptionsChange*/ ctx[40]),
					action_destroyer(toBody.call(null, div11))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if ((!current || dirty[0] & /*debugCollapsed*/ 4096) && t1_value !== (t1_value = (/*debugCollapsed*/ ctx[12] ? '▸' : '▾') + "")) set_data(t1, t1_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t6_value !== (t6_value = (/*debugCounts*/ ctx[18].tileZ ?? '-') + "")) set_data(t6, t6_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t8_value !== (t8_value = (/*debugCounts*/ ctx[18].mapZoom?.toFixed(2) ?? '-') + "")) set_data(t8, t8_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t11_value !== (t11_value = /*debugCounts*/ ctx[18].cached + "")) set_data(t11, t11_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t13_value !== (t13_value = /*debugCounts*/ ctx[18].pending + "")) set_data(t13, t13_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t15_value !== (t15_value = /*debugCounts*/ ctx[18].failed + "")) set_data(t15, t15_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t18_value !== (t18_value = /*debugCounts*/ ctx[18].renders + "")) set_data(t18, t18_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t20_value !== (t20_value = (/*debugCounts*/ ctx[18].bucket ?? '-') + "")) set_data(t20, t20_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t23_value !== (t23_value = (/*debugCounts*/ ctx[18].deg0Key ?? '-') + "")) set_data(t23, t23_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t25_value !== (t25_value = (/*debugCounts*/ ctx[18].deg0Z ?? '-') + "")) set_data(t25, t25_value);

			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t26_value !== (t26_value = (/*debugCounts*/ ctx[18].deg0Previous
			? ' (+ previous)'
			: '') + "")) set_data(t26, t26_value);

			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t28_value !== (t28_value = (/*debugCounts*/ ctx[18].aref ?? '-') + "")) set_data(t28, t28_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t31_value !== (t31_value = /*debugCounts*/ ctx[18].deg0Cached + "")) set_data(t31, t31_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t33_value !== (t33_value = /*debugCounts*/ ctx[18].deg0Pending + "")) set_data(t33, t33_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t35_value !== (t35_value = /*debugCounts*/ ctx[18].deg0Failed + "")) set_data(t35, t35_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t38_value !== (t38_value = /*debugCounts*/ ctx[18].correctionPending + "")) set_data(t38, t38_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t40_value !== (t40_value = /*debugCounts*/ ctx[18].correctionFailed + "")) set_data(t40, t40_value);
			if ((!current || dirty[0] & /*debugCounts*/ 262144) && t42_value !== (t42_value = (/*debugCounts*/ ctx[18].recomputeMs?.toFixed(1) ?? '-') + "")) set_data(t42, t42_value);

			if (/*mode*/ ctx[0] === 'freezing' && /*isoMode*/ ctx[4] !== 'instant') {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_8(ctx);
					if_block0.c();
					if_block0.m(div9, t45);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if ((!current || dirty[0] & /*requests*/ 16384) && t47_value !== (t47_value = /*requests*/ ctx[14].inFlight + "")) set_data(t47, t47_value);
			if ((!current || dirty[0] & /*requests*/ 16384) && t49_value !== (t49_value = /*requests*/ ctx[14].queued + "")) set_data(t49, t49_value);
			if ((!current || dirty[0] & /*requests*/ 16384) && t51_value !== (t51_value = /*requests*/ ctx[14].done + "")) set_data(t51, t51_value);
			if ((!current || dirty[0] & /*requests*/ 16384) && t53_value !== (t53_value = /*requests*/ ctx[14].failed + "")) set_data(t53, t53_value);
			if ((!current || dirty[0] & /*requests*/ 16384) && t55_value !== (t55_value = /*requests*/ ctx[14].aborted + "")) set_data(t55, t55_value);
			if ((!current || dirty[0] & /*requests*/ 16384) && t57_value !== (t57_value = /*requests*/ ctx[14].cached + "")) set_data(t57, t57_value);
			if ((!current || dirty[0] & /*requests*/ 16384) && t59_value !== (t59_value = /*requests*/ ctx[14].cachedMB.toFixed(1) + "")) set_data(t59, t59_value);
			if ((!current || dirty[0] & /*requests*/ 16384) && t61_value !== (t61_value = /*requests*/ ctx[14].budgetMB + "")) set_data(t61, t61_value);

			if (dirty[0] & /*debugRaw*/ 65536) {
				input0.checked = /*debugRaw*/ ctx[16];
			}

			if (dirty[0] & /*debugBorders*/ 131072) {
				input1.checked = /*debugBorders*/ ctx[17];
			}

			if (current_block_type === (current_block_type = select_block_type_2(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(div8, null);
				}
			}

			if (!current || dirty[0] & /*debugCollapsed*/ 4096) {
				toggle_class(div10, "hidden", /*debugCollapsed*/ ctx[12]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(forecastlayerreadouts.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(forecastlayerreadouts.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div11);
			}

			if (if_block0) if_block0.d();
			if_block1.d();
			destroy_component(forecastlayerreadouts);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (88:16) {#if mode === 'freezing' && isoMode !== 'instant'}
function create_if_block_8(ctx) {
	let div;
	let t0;
	let t1;
	let t2;

	let t3_value = (/*windowCtx*/ ctx[10]
	? `${/*windowCtx*/ ctx[10].selection.steps.length} steps ${formatWindyTime(/*windowCtx*/ ctx[10].selection.steps[0])} … ${formatWindyTime(/*windowCtx*/ ctx[10].selection.steps[/*windowCtx*/ ctx[10].selection.steps.length - 1])}, spacing ${/*windowCtx*/ ctx[10].selection.spacingH.join(', ') || '-'} h`
	: '-') + "";

	let t3;
	let t4;

	let t5_value = ((/*isoWindow*/ ctx[5]?.clipped)
	? 'clipped'
	: 'not clipped') + "";

	let t5;
	let t6;
	let if_block_anchor;
	let if_block = /*debugCounts*/ ctx[18].window && create_if_block_9(get_if_ctx_1(ctx));

	return {
		c() {
			div = element("div");
			t0 = text("window ");
			t1 = text(/*isoMode*/ ctx[4]);
			t2 = text(": ");
			t3 = text(t3_value);
			t4 = text(";\n                        ");
			t5 = text(t5_value);
			t6 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(div, "class", "size-xxs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, t4);
			append(div, t5);
			insert(target, t6, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*isoMode*/ 16) set_data(t1, /*isoMode*/ ctx[4]);

			if (dirty[0] & /*windowCtx*/ 1024 && t3_value !== (t3_value = (/*windowCtx*/ ctx[10]
			? `${/*windowCtx*/ ctx[10].selection.steps.length} steps ${formatWindyTime(/*windowCtx*/ ctx[10].selection.steps[0])} … ${formatWindyTime(/*windowCtx*/ ctx[10].selection.steps[/*windowCtx*/ ctx[10].selection.steps.length - 1])}, spacing ${/*windowCtx*/ ctx[10].selection.spacingH.join(', ') || '-'} h`
			: '-') + "")) set_data(t3, t3_value);

			if (dirty[0] & /*isoWindow*/ 32 && t5_value !== (t5_value = ((/*isoWindow*/ ctx[5]?.clipped)
			? 'clipped'
			: 'not clipped') + "")) set_data(t5, t5_value);

			if (/*debugCounts*/ ctx[18].window) {
				if (if_block) {
					if_block.p(get_if_ctx_1(ctx), dirty);
				} else {
					if_block = create_if_block_9(get_if_ctx_1(ctx));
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
				detach(div);
				detach(t6);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (93:20) {#if debugCounts.window}
function create_if_block_9(ctx) {
	let div;
	let t0;
	let t1_value = /*w*/ ctx[99].complete + "";
	let t1;
	let t2;
	let t3_value = /*w*/ ctx[99].tiles + "";
	let t3;
	let t4;
	let t5_value = /*w*/ ctx[99].loaded + "";
	let t5;
	let t6;
	let t7_value = /*w*/ ctx[99].needed + "";
	let t7;
	let t8;
	let t9_value = /*w*/ ctx[99].failed + "";
	let t9;
	let t10;
	let t11_value = /*w*/ ctx[99].failedSteps + "";
	let t11;
	let t12;
	let t13_value = /*w*/ ctx[99].fellBack + "";
	let t13;
	let t14;

	let t15_value = (/*w*/ ctx[99].lastUploadAt !== null
	? `${((/*now*/ ctx[15] - /*w*/ ctx[99].lastUploadAt) / 1000).toFixed(1)} s ago`
	: '-') + "";

	let t15;

	return {
		c() {
			div = element("div");
			t0 = text("fold: tiles ");
			t1 = text(t1_value);
			t2 = text(" / ");
			t3 = text(t3_value);
			t4 = text(" complete, steps ");
			t5 = text(t5_value);
			t6 = text(" / ");
			t7 = text(t7_value);
			t8 = text(", failed ");
			t9 = text(t9_value);
			t10 = text(";\n                            window steps failed ");
			t11 = text(t11_value);
			t12 = text(", of them uncorrected (T2m failed) ");
			t13 = text(t13_value);
			t14 = text(";\n                            last upload ");
			t15 = text(t15_value);
			attr(div, "class", "size-xxs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, t4);
			append(div, t5);
			append(div, t6);
			append(div, t7);
			append(div, t8);
			append(div, t9);
			append(div, t10);
			append(div, t11);
			append(div, t12);
			append(div, t13);
			append(div, t14);
			append(div, t15);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*debugCounts*/ 262144 && t1_value !== (t1_value = /*w*/ ctx[99].complete + "")) set_data(t1, t1_value);
			if (dirty[0] & /*debugCounts*/ 262144 && t3_value !== (t3_value = /*w*/ ctx[99].tiles + "")) set_data(t3, t3_value);
			if (dirty[0] & /*debugCounts*/ 262144 && t5_value !== (t5_value = /*w*/ ctx[99].loaded + "")) set_data(t5, t5_value);
			if (dirty[0] & /*debugCounts*/ 262144 && t7_value !== (t7_value = /*w*/ ctx[99].needed + "")) set_data(t7, t7_value);
			if (dirty[0] & /*debugCounts*/ 262144 && t9_value !== (t9_value = /*w*/ ctx[99].failed + "")) set_data(t9, t9_value);
			if (dirty[0] & /*debugCounts*/ 262144 && t11_value !== (t11_value = /*w*/ ctx[99].failedSteps + "")) set_data(t11, t11_value);
			if (dirty[0] & /*debugCounts*/ 262144 && t13_value !== (t13_value = /*w*/ ctx[99].fellBack + "")) set_data(t13, t13_value);

			if (dirty[0] & /*debugCounts, now*/ 294912 && t15_value !== (t15_value = (/*w*/ ctx[99].lastUploadAt !== null
			? `${((/*now*/ ctx[15] - /*w*/ ctx[99].lastUploadAt) / 1000).toFixed(1)} s ago`
			: '-') + "")) set_data(t15, t15_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (137:20) {:else}
function create_else_block$2(ctx) {
	let t;

	return {
		c() {
			t = text("hover the map for a reading");
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (109:20) {#if cursorSample}
function create_if_block_1$2(ctx) {
	let t0;
	let t1_value = /*cursorSample*/ ctx[19].tileZ + "";
	let t1;
	let t2;
	let t3_value = /*cursorSample*/ ctx[19].x + "";
	let t3;
	let t4;
	let t5_value = /*cursorSample*/ ctx[19].y + "";
	let t5;
	let t6;
	let t7_value = /*cursorSample*/ ctx[19].row + "";
	let t7;
	let t8;
	let t9_value = /*cursorSample*/ ctx[19].col + "";
	let t9;
	let t10;
	let t11_value = /*cursorSample*/ ctx[19].v + "";
	let t11;
	let t12;
	let t13_value = /*cursorSample*/ ctx[19].h.toFixed(1) + "";
	let t13;
	let t14;
	let t15;
	let if_block1_anchor;

	function select_block_type_3(ctx, dirty) {
		if (/*cursorSample*/ ctx[19].deg0?.nodata) return create_if_block_4$1;
		if (/*cursorSample*/ ctx[19].deg0) return create_if_block_5;
	}

	function select_block_ctx(ctx, type) {
		if (type === create_if_block_5) return get_if_ctx(ctx);
		return ctx;
	}

	let current_block_type = select_block_type_3(ctx);
	let if_block0 = current_block_type && current_block_type(select_block_ctx(ctx, current_block_type));

	function select_block_type_4(ctx, dirty) {
		if (/*cursorSample*/ ctx[19].window?.nodata) return create_if_block_2$1;
		if (/*cursorSample*/ ctx[19].window) return create_if_block_3$1;
	}

	let current_block_type_1 = select_block_type_4(ctx);
	let if_block1 = current_block_type_1 && current_block_type_1(ctx);

	return {
		c() {
			t0 = text("z");
			t1 = text(t1_value);
			t2 = text("/");
			t3 = text(t3_value);
			t4 = text("/");
			t5 = text(t5_value);
			t6 = text(" row/col ");
			t7 = text(t7_value);
			t8 = text("/");
			t9 = text(t9_value);
			t10 = text(" -- raw v=");
			t11 = text(t11_value);
			t12 = text(" -- h=");
			t13 = text(t13_value);
			t14 = text("m\n                        ");
			if (if_block0) if_block0.c();
			t15 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
			insert(target, t3, anchor);
			insert(target, t4, anchor);
			insert(target, t5, anchor);
			insert(target, t6, anchor);
			insert(target, t7, anchor);
			insert(target, t8, anchor);
			insert(target, t9, anchor);
			insert(target, t10, anchor);
			insert(target, t11, anchor);
			insert(target, t12, anchor);
			insert(target, t13, anchor);
			insert(target, t14, anchor);
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t15, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cursorSample*/ 524288 && t1_value !== (t1_value = /*cursorSample*/ ctx[19].tileZ + "")) set_data(t1, t1_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t3_value !== (t3_value = /*cursorSample*/ ctx[19].x + "")) set_data(t3, t3_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t5_value !== (t5_value = /*cursorSample*/ ctx[19].y + "")) set_data(t5, t5_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t7_value !== (t7_value = /*cursorSample*/ ctx[19].row + "")) set_data(t7, t7_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t9_value !== (t9_value = /*cursorSample*/ ctx[19].col + "")) set_data(t9, t9_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t11_value !== (t11_value = /*cursorSample*/ ctx[19].v + "")) set_data(t11, t11_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t13_value !== (t13_value = /*cursorSample*/ ctx[19].h.toFixed(1) + "")) set_data(t13, t13_value);

			if (current_block_type === (current_block_type = select_block_type_3(ctx)) && if_block0) {
				if_block0.p(select_block_ctx(ctx, current_block_type), dirty);
			} else {
				if (if_block0) if_block0.d(1);
				if_block0 = current_block_type && current_block_type(select_block_ctx(ctx, current_block_type));

				if (if_block0) {
					if_block0.c();
					if_block0.m(t15.parentNode, t15);
				}
			}

			if (current_block_type_1 === (current_block_type_1 = select_block_type_4(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if (if_block1) if_block1.d(1);
				if_block1 = current_block_type_1 && current_block_type_1(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(if_block1_anchor.parentNode, if_block1_anchor);
				}
			}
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
				detach(t7);
				detach(t8);
				detach(t9);
				detach(t10);
				detach(t11);
				detach(t12);
				detach(t13);
				detach(t14);
				detach(t15);
				detach(if_block1_anchor);
			}

			if (if_block0) {
				if_block0.d(detaching);
			}

			if (if_block1) {
				if_block1.d(detaching);
			}
		}
	};
}

// (113:52) 
function create_if_block_5(ctx) {
	let br0;
	let t0;
	let t1_value = /*d*/ ctx[95].deg0.toFixed(0) + "";
	let t1;
	let t2;
	let t3_value = /*d*/ ctx[95].terrain.toFixed(0) + "";
	let t3;
	let t4;
	let t5_value = /*d*/ ctx[95].correction + "";
	let t5;
	let t6;
	let t7;
	let br1;
	let t8_value = /*d*/ ctx[95].branch + "";
	let t8;
	let t9;
	let t10_value = /*d*/ ctx[95].F.toFixed(0) + "";
	let t10;
	let t11;
	let t12_value = /*d*/ ctx[95].Fpx.toFixed(0) + "";
	let t12;
	let t13;
	let t14_value = (/*d*/ ctx[95].Fpx + /*offset*/ ctx[3]).toFixed(0) + "";
	let t14;
	let t15;
	let if_block = /*d*/ ctx[95].t2mC !== null && create_if_block_6(ctx);

	return {
		c() {
			br0 = element("br");
			t0 = text("deg0=");
			t1 = text(t1_value);
			t2 = text("m, terrain=");
			t3 = text(t3_value);
			t4 = text("m, correction ");
			t5 = text(t5_value);
			t6 = space();
			if (if_block) if_block.c();
			t7 = space();
			br1 = element("br");
			t8 = text(t8_value);
			t9 = text(" -- F=");
			t10 = text(t10_value);
			t11 = text("m (cursor ");
			t12 = text(t12_value);
			t13 = text("m), F+offset=");
			t14 = text(t14_value);
			t15 = text("m");
		},
		m(target, anchor) {
			insert(target, br0, anchor);
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
			insert(target, t3, anchor);
			insert(target, t4, anchor);
			insert(target, t5, anchor);
			insert(target, t6, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, t7, anchor);
			insert(target, br1, anchor);
			insert(target, t8, anchor);
			insert(target, t9, anchor);
			insert(target, t10, anchor);
			insert(target, t11, anchor);
			insert(target, t12, anchor);
			insert(target, t13, anchor);
			insert(target, t14, anchor);
			insert(target, t15, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cursorSample*/ 524288 && t1_value !== (t1_value = /*d*/ ctx[95].deg0.toFixed(0) + "")) set_data(t1, t1_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t3_value !== (t3_value = /*d*/ ctx[95].terrain.toFixed(0) + "")) set_data(t3, t3_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t5_value !== (t5_value = /*d*/ ctx[95].correction + "")) set_data(t5, t5_value);

			if (/*d*/ ctx[95].t2mC !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_6(ctx);
					if_block.c();
					if_block.m(t7.parentNode, t7);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*cursorSample*/ 524288 && t8_value !== (t8_value = /*d*/ ctx[95].branch + "")) set_data(t8, t8_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t10_value !== (t10_value = /*d*/ ctx[95].F.toFixed(0) + "")) set_data(t10, t10_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t12_value !== (t12_value = /*d*/ ctx[95].Fpx.toFixed(0) + "")) set_data(t12, t12_value);
			if (dirty[0] & /*cursorSample, offset*/ 524296 && t14_value !== (t14_value = (/*d*/ ctx[95].Fpx + /*offset*/ ctx[3]).toFixed(0) + "")) set_data(t14, t14_value);
		},
		d(detaching) {
			if (detaching) {
				detach(br0);
				detach(t0);
				detach(t1);
				detach(t2);
				detach(t3);
				detach(t4);
				detach(t5);
				detach(t6);
				detach(t7);
				detach(br1);
				detach(t8);
				detach(t9);
				detach(t10);
				detach(t11);
				detach(t12);
				detach(t13);
				detach(t14);
				detach(t15);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (111:24) {#if cursorSample.deg0?.nodata}
function create_if_block_4$1(ctx) {
	let t;

	return {
		c() {
			t = text("-- deg0 no data");
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (116:28) {#if d.t2mC !== null}
function create_if_block_6(ctx) {
	let br;
	let t0;
	let t1_value = /*d*/ ctx[95].t2mC.toFixed(1) + "";
	let t1;
	let t2;
	let t3;
	let show_if = !Number.isNaN(/*d*/ ctx[95].delta);
	let if_block_anchor;
	let each_value_1 = ensure_array_like(/*d*/ ctx[95].profile);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let if_block = show_if && create_if_block_7(ctx);

	return {
		c() {
			br = element("br");
			t0 = text("T2m=");
			t1 = text(t1_value);
			t2 = text("°C;\n                                ");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t3 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			insert(target, br, anchor);
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(target, anchor);
				}
			}

			insert(target, t3, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cursorSample*/ 524288 && t1_value !== (t1_value = /*d*/ ctx[95].t2mC.toFixed(1) + "")) set_data(t1, t1_value);

			if (dirty[0] & /*cursorSample*/ 524288) {
				each_value_1 = ensure_array_like(/*d*/ ctx[95].profile);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(t3.parentNode, t3);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_1.length;
			}

			if (dirty[0] & /*cursorSample*/ 524288) show_if = !Number.isNaN(/*d*/ ctx[95].delta);

			if (show_if) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_7(ctx);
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
				detach(br);
				detach(t0);
				detach(t1);
				detach(t2);
				detach(t3);
				detach(if_block_anchor);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d(detaching);
		}
	};
}

// (118:32) {#each d.profile as p}
function create_each_block_1(ctx) {
	let span;
	let t0_value = /*p*/ ctx[96].level + "";
	let t0;
	let t1;
	let t2_value = /*p*/ ctx[96].gh.toFixed(0) + "";
	let t2;
	let t3;
	let t4_value = /*p*/ ctx[96].tempC.toFixed(1) + "";
	let t4;
	let t5;
	let t6;

	return {
		c() {
			span = element("span");
			t0 = text(t0_value);
			t1 = space();
			t2 = text(t2_value);
			t3 = text("m ");
			t4 = text(t4_value);
			t5 = text("°C");
			t6 = text(";");
			attr(span, "class", "svelte-1oi80hr");
			toggle_class(span, "ignored", /*p*/ ctx[96].ignored);
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
			append(span, t2);
			append(span, t3);
			append(span, t4);
			append(span, t5);
			insert(target, t6, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cursorSample*/ 524288 && t0_value !== (t0_value = /*p*/ ctx[96].level + "")) set_data(t0, t0_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t2_value !== (t2_value = /*p*/ ctx[96].gh.toFixed(0) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t4_value !== (t4_value = /*p*/ ctx[96].tempC.toFixed(1) + "")) set_data(t4, t4_value);

			if (dirty[0] & /*cursorSample*/ 524288) {
				toggle_class(span, "ignored", /*p*/ ctx[96].ignored);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
				detach(t6);
			}
		}
	};
}

// (121:32) {#if !Number.isNaN(d.delta)}
function create_if_block_7(ctx) {
	let br;
	let t0;

	let t1_value = (/*d*/ ctx[95].below
	? `${/*d*/ ctx[95].below.level} ${/*d*/ ctx[95].below.gh.toFixed(0)}m ${/*d*/ ctx[95].below.tempC.toFixed(1)}°C`
	: '(no level)') + "";

	let t1;
	let t2;

	let t3_value = (/*d*/ ctx[95].l0
	? `${/*d*/ ctx[95].l0.level} ${/*d*/ ctx[95].l0.gh.toFixed(0)}m ${/*d*/ ctx[95].l0.tempC.toFixed(1)}°C`
	: '(no level)') + "";

	let t3;
	let t4;
	let t5_value = /*d*/ ctx[95].tFree.toFixed(1) + "";
	let t5;
	let t6;
	let t7_value = /*d*/ ctx[95].delta.toFixed(1) + "";
	let t7;
	let t8;
	let t9_value = /*d*/ ctx[95].d0.toFixed(0) + "";
	let t9;
	let t10;
	let t11_value = /*d*/ ctx[95].d.toFixed(0) + "";
	let t11;
	let t12;
	let t13_value = /*d*/ ctx[95].w.toFixed(2) + "";
	let t13;

	return {
		c() {
			br = element("br");
			t0 = text("below=");
			t1 = text(t1_value);
			t2 = text(",\n                                    L0=");
			t3 = text(t3_value);
			t4 = text(",\n                                    T_free(z_s)=");
			t5 = text(t5_value);
			t6 = text("°C, Δ=");
			t7 = text(t7_value);
			t8 = text(" K, d0=");
			t9 = text(t9_value);
			t10 = text("m;\n                                    cursor d=");
			t11 = text(t11_value);
			t12 = text("m, w=");
			t13 = text(t13_value);
		},
		m(target, anchor) {
			insert(target, br, anchor);
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
			insert(target, t3, anchor);
			insert(target, t4, anchor);
			insert(target, t5, anchor);
			insert(target, t6, anchor);
			insert(target, t7, anchor);
			insert(target, t8, anchor);
			insert(target, t9, anchor);
			insert(target, t10, anchor);
			insert(target, t11, anchor);
			insert(target, t12, anchor);
			insert(target, t13, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cursorSample*/ 524288 && t1_value !== (t1_value = (/*d*/ ctx[95].below
			? `${/*d*/ ctx[95].below.level} ${/*d*/ ctx[95].below.gh.toFixed(0)}m ${/*d*/ ctx[95].below.tempC.toFixed(1)}°C`
			: '(no level)') + "")) set_data(t1, t1_value);

			if (dirty[0] & /*cursorSample*/ 524288 && t3_value !== (t3_value = (/*d*/ ctx[95].l0
			? `${/*d*/ ctx[95].l0.level} ${/*d*/ ctx[95].l0.gh.toFixed(0)}m ${/*d*/ ctx[95].l0.tempC.toFixed(1)}°C`
			: '(no level)') + "")) set_data(t3, t3_value);

			if (dirty[0] & /*cursorSample*/ 524288 && t5_value !== (t5_value = /*d*/ ctx[95].tFree.toFixed(1) + "")) set_data(t5, t5_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t7_value !== (t7_value = /*d*/ ctx[95].delta.toFixed(1) + "")) set_data(t7, t7_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t9_value !== (t9_value = /*d*/ ctx[95].d0.toFixed(0) + "")) set_data(t9, t9_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t11_value !== (t11_value = /*d*/ ctx[95].d.toFixed(0) + "")) set_data(t11, t11_value);
			if (dirty[0] & /*cursorSample*/ 524288 && t13_value !== (t13_value = /*d*/ ctx[95].w.toFixed(2) + "")) set_data(t13, t13_value);
		},
		d(detaching) {
			if (detaching) {
				detach(br);
				detach(t0);
				detach(t1);
				detach(t2);
				detach(t3);
				detach(t4);
				detach(t5);
				detach(t6);
				detach(t7);
				detach(t8);
				detach(t9);
				detach(t10);
				detach(t11);
				detach(t12);
				detach(t13);
			}
		}
	};
}

// (132:54) 
function create_if_block_3$1(ctx) {
	let each_1_anchor;
	let each_value = ensure_array_like(/*windowReadout*/ ctx[29](/*cursorSample*/ ctx[19].window, /*isoMode*/ ctx[4], /*offset*/ ctx[3]));
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$2(get_each_context$2(ctx, each_value, i));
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
			if (dirty[0] & /*windowReadout, cursorSample, isoMode, offset*/ 537395224) {
				each_value = ensure_array_like(/*windowReadout*/ ctx[29](/*cursorSample*/ ctx[19].window, /*isoMode*/ ctx[4], /*offset*/ ctx[3]));
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$2(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(each_1_anchor.parentNode, each_1_anchor);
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
				detach(each_1_anchor);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (130:24) {#if cursorSample.window?.nodata}
function create_if_block_2$1(ctx) {
	let t;

	return {
		c() {
			t = text("-- window no data");
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (133:28) {#each windowReadout(cursorSample.window, isoMode, offset) as line}
function create_each_block$2(ctx) {
	let br;
	let t_value = /*line*/ ctx[92] + "";
	let t;

	return {
		c() {
			br = element("br");
			t = text(t_value);
		},
		m(target, anchor) {
			insert(target, br, anchor);
			insert(target, t, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cursorSample, isoMode, offset*/ 524312 && t_value !== (t_value = /*line*/ ctx[92] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(br);
				detach(t);
			}
		}
	};
}

function create_fragment$3(ctx) {
	let div2;
	let div0;
	let pillswitch;
	let t0;
	let div1;
	let current_block_type_index;
	let if_block0;
	let t1;
	let statuslines;
	let t2;
	let current;

	pillswitch = new PillSwitch({
			props: {
				items: /*MODES*/ ctx[27],
				value: /*mode*/ ctx[0],
				label: "Mask mode"
			}
		});

	pillswitch.$on("change", /*change_handler*/ ctx[55]);
	const if_block_creators = [create_if_block_10, create_if_block_11];
	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (/*mode*/ ctx[0] === 'elevation') return 0;
		if (/*mode*/ ctx[0] === 'freezing') return 1;
		return -1;
	}

	if (~(current_block_type_index = select_block_type(ctx))) {
		if_block0 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
	}

	statuslines = new StatusLines({ props: { lines: /*statusLines*/ ctx[9] } });
	let if_block1 = /*debugEnabled*/ ctx[11] && create_if_block$3(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			create_component(pillswitch.$$.fragment);
			t0 = space();
			div1 = element("div");
			if (if_block0) if_block0.c();
			t1 = space();
			create_component(statuslines.$$.fragment);
			t2 = space();
			if (if_block1) if_block1.c();
			attr(div0, "class", "row svelte-1oi80hr");
			attr(div1, "class", "svelte-1oi80hr");
			toggle_class(div1, "unavailable", /*maskUnavailable*/ ctx[26]);
			attr(div2, "class", "svelte-1oi80hr");
			toggle_class(div2, "touch", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			mount_component(pillswitch, div0, null);
			append(div2, t0);
			append(div2, div1);

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].m(div1, null);
			}

			append(div2, t1);
			mount_component(statuslines, div2, null);
			append(div2, t2);
			if (if_block1) if_block1.m(div2, null);
			/*div2_binding*/ ctx[69](div2);
			current = true;
		},
		p(ctx, dirty) {
			const pillswitch_changes = {};
			if (dirty[0] & /*mode*/ 1) pillswitch_changes.value = /*mode*/ ctx[0];
			pillswitch.$set(pillswitch_changes);
			let previous_block_index = current_block_type_index;
			current_block_type_index = select_block_type(ctx);

			if (current_block_type_index === previous_block_index) {
				if (~current_block_type_index) {
					if_blocks[current_block_type_index].p(ctx, dirty);
				}
			} else {
				if (if_block0) {
					group_outros();

					transition_out(if_blocks[previous_block_index], 1, 1, () => {
						if_blocks[previous_block_index] = null;
					});

					check_outros();
				}

				if (~current_block_type_index) {
					if_block0 = if_blocks[current_block_type_index];

					if (!if_block0) {
						if_block0 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
						if_block0.c();
					} else {
						if_block0.p(ctx, dirty);
					}

					transition_in(if_block0, 1);
					if_block0.m(div1, null);
				} else {
					if_block0 = null;
				}
			}

			if (!current || dirty[0] & /*maskUnavailable*/ 67108864) {
				toggle_class(div1, "unavailable", /*maskUnavailable*/ ctx[26]);
			}

			const statuslines_changes = {};
			if (dirty[0] & /*statusLines*/ 512) statuslines_changes.lines = /*statusLines*/ ctx[9];
			statuslines.$set(statuslines_changes);

			if (/*debugEnabled*/ ctx[11]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);

					if (dirty[0] & /*debugEnabled*/ 2048) {
						transition_in(if_block1, 1);
					}
				} else {
					if_block1 = create_if_block$3(ctx);
					if_block1.c();
					transition_in(if_block1, 1);
					if_block1.m(div2, null);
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
			transition_in(pillswitch.$$.fragment, local);
			transition_in(if_block0);
			transition_in(statuslines.$$.fragment, local);
			transition_in(if_block1);
			current = true;
		},
		o(local) {
			transition_out(pillswitch.$$.fragment, local);
			transition_out(if_block0);
			transition_out(statuslines.$$.fragment, local);
			transition_out(if_block1);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			destroy_component(pillswitch);

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].d();
			}

			destroy_component(statuslines);
			if (if_block1) if_block1.d();
			/*div2_binding*/ ctx[69](null);
		}
	};
}

const DEBUG_KEY = 'windy-plugin-alpine-planner:debug';

function toBody(node) {
	document.body.appendChild(node);
	return { destroy: () => node.remove() };
}

function instance$3($$self, $$props, $$invalidate) {
	let windowSteps;
	let windowCtx;
	let statusLines;
	let windowSettled;
	let maskUnavailable;
	let isoError;
	let labels;
	let offsetLabel;
	const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
	const roundToStep = v => Math.round(v / ELEVATION_STEP) * ELEVATION_STEP;

	const MODES = [
		{ id: 'off', label: 'Off' },
		{ id: 'elevation', label: 'Elevation' },
		{ id: 'freezing', label: 'Isotherm' }
	];

	const ISO_MODES = [
		{ id: 'instant', label: 'Instant' },
		{ id: 'min', label: 'Min' },
		{ id: 'max', label: 'Max' },
		{ id: 'both', label: 'Both' }
	];

	let debugEnabled = false;
	let debugCollapsed = false;

	try {
		debugEnabled = localStorage.getItem(DEBUG_KEY) === '1';
	} catch {
		
	}

	let { mode } = $$props;
	let { from } = $$props;
	let { to } = $$props;
	let { offset } = $$props;
	let { lapseCorrection } = $$props;
	let { isoMode } = $$props;
	let { isoWindow } = $$props;
	let { summary = '' } = $$props;
	let { active = true } = $$props;
	let layer = null;
	let hiddenForGlobe = false;
	let deg0Model = null;
	let deg0Ctx = null;
	let stopDeg0Watch = null;
	let windowModelKey = null;
	let windowTimer;
	let windowStats = null;
	let instantLoading = false;
	let timelineTs = store.get('timestamp');
	let requests = stepTileStats();
	let now = performance.now();
	let debugRaw = false;
	let debugBorders = false;

	let debugCounts = {
		tileZ: null,
		mapZoom: null,
		cached: 0,
		pending: 0,
		failed: 0,
		renders: 0,
		bucket: null,
		deg0Key: null,
		deg0Z: null,
		deg0Cached: 0,
		deg0Pending: 0,
		deg0Failed: 0,
		deg0Previous: false,
		aref: null,
		correctionPending: 0,
		correctionFailed: 0,
		recomputeMs: null,
		window: null
	};

	let cursorSample = null;

	function isoStatusLines(iso, model, instant, ctx, stats, loadingInstant) {
		const withRun = (text, m) => ({ text, title: `${text}\n${m.label}` });

		if (iso === 'instant') {
			if (!instant) {
				return [];
			}

			return instant.ok
			? [
					withRun(instantStatus(runText(instant.model.name, instant.model.refTime), instant.timestamp, loadingInstant, formatWindyTime), instant.model)
				]
			: [{ text: instant.reason, error: true }];
		}

		if (!model || !model.ok) {
			return model ? [{ text: model.reason, error: true }] : [];
		}

		if (!ctx) {
			return [];
		}

		const loading = stats && stats.loaded + stats.failed < stats.needed
		? stats
		: null;

		const freeEnd = (isoWindow?.clipped)
		? model.calendar.premiumStart
		: null;

		const failed = stats?.failedSteps ?? 0;

		const [first, ...rest] = windowStatus(
			{
				run: runText(model.name, model.refTime),
				...ctx.selection,
				loading,
				failed,
				freeEnd,
				mobile: isMobileOrTablet
			},
			formatWindyTime
		);

		return [withRun(first, model), ...rest.map(text => ({ text }))];
	}

	function windowReadout(w, iso, metres) {
		let lo = -1;
		let hi = -1;

		w.F.forEach((f, s) => {
			if (!Number.isNaN(f)) {
				lo = lo < 0 || f < w.F[lo] ? s : lo;
				hi = hi < 0 || f > w.F[hi] ? s : hi;
			}
		});

		const at = s => s < 0
		? '–'
		: `${w.F[s].toFixed(0)}m (${formatWindyTime(w.steps[s])})`;

		const plus = f => `${f.toFixed(0)}m + offset = ${(f + metres).toFixed(0)}m`;

		const used = iso === 'min'
		? `F_min ${plus(w.FminPx)}`
		: iso === 'max'
			? `F_max ${plus(w.FmaxPx)}`
			: `F_min ${plus(w.FminPx)}, F_max ${plus(w.FmaxPx)}`;

		return [
			`node: F_min=${at(lo)}, F_max=${at(hi)}; steps: ${w.F.map(f => Number.isNaN(f) ? '–' : f.toFixed(0)).join(' ')}`,
			`cursor: ${used}`
		];
	}

	function commitElevation(which, value) {
		const rounded = clamp(roundToStep(value), MIN_ELEVATION, MAX_ELEVATION);

		if (which === 'from') {
			$$invalidate(1, from = Math.min(rounded, to - MIN_RANGE_GAP));
		} else {
			$$invalidate(2, to = Math.max(rounded, from + MIN_RANGE_GAP));
		}

		applyRange();
	}

	function commitOffset(value) {
		applyOffset(clamp(Math.round(value / OFFSET_STEP) * OFFSET_STEP, MIN_OFFSET, MAX_OFFSET));
	}

	let root;
	let settingsButton;
	let popover;
	let settingsOpen = false;
	let popoverBottom = 0;

	function toggleSettings() {
		$$invalidate(7, settingsOpen = !settingsOpen);
	}

	let paneObserver = null;

	function placePopover() {
		const pane = root.closest('.plugin-mobile-bottom-small') ?? root;
		$$invalidate(23, popoverBottom = window.innerHeight - pane.getBoundingClientRect().top + 8);
	}

	function watchPane() {
		placePopover();

		if (!paneObserver) {
			paneObserver = new ResizeObserver(placePopover);
			paneObserver.observe(root.closest('.plugin-mobile-bottom-small') ?? root);
			window.addEventListener('resize', placePopover);
		}
	}

	function unwatchPane() {
		paneObserver?.disconnect();
		paneObserver = null;
		window.removeEventListener('resize', placePopover);
	}

	function onOutsidePointer(e) {
		const target = e.target;

		if (!popover?.contains(target) && !settingsButton?.contains(target)) {
			$$invalidate(7, settingsOpen = false);
		}
	}

	function enableLayer(m) {
		layer = createElevationMaskLayer({
			id: LAYER_ID$1,
			initialFrom: from,
			initialTo: to
		});

		layer.setMode(m);
		layer.setOffset(offset);
		layer.setLapseCorrection(lapseCorrection);
		pushWindow();
		layer.setIsoMode(isoMode);
		map.addMapLibreOrderedLayerToBucket(layer, bucketForZoom(map.maplibreMap.getZoom()));
	}

	function disableLayer() {
		if (layer) {
			map.removeMapLibreOrderedLayer(LAYER_ID$1);
			layer = null;
		}
	}

	function syncDeg0Watch() {
		if (mode === 'freezing' && !stopDeg0Watch) {
			stopDeg0Watch = watchDeg0Context((model, ctx) => {
				$$invalidate(44, deg0Model = model);
				$$invalidate(45, deg0Ctx = ctx);
				layer?.setDeg0Context(ctx);
				fitWindow();
				pushWindow();
			});
		} else if (mode !== 'freezing' && stopDeg0Watch) {
			stopDeg0Watch();
			stopDeg0Watch = null;
			$$invalidate(44, deg0Model = null);
			$$invalidate(45, deg0Ctx = null);
		}
	}

	function fitWindow() {
		if (isoMode === 'instant' || !deg0Model?.ok) {
			return;
		}

		const key = `${deg0Model.key}/${deg0Model.premium}`;

		if (isoWindow && key === windowModelKey) {
			return;
		}

		const { timestamps } = deg0Model.calendar;
		const limit = premiumLimit(deg0Model);
		$$invalidate(5, isoWindow = (isoWindow && clipWindow(isoWindow, timestamps, limit)) ?? initialWindow(timestamps, store.get('timestamp'), limit));
		windowModelKey = key;
	}

	function pushWindow() {
		clearTimeout(windowTimer);

		layer?.setWindowContext(isoMode !== 'instant' && deg0Model?.ok && isoWindow
		? windowContext(deg0Model, isoWindow)
		: null);
	}

	function setIsoMode(next) {
		if (next === isoMode) {
			return;
		}

		if (isoMode === 'instant') {
			$$invalidate(5, isoWindow = null);
		}

		$$invalidate(4, isoMode = next);
		fitWindow();
		pushWindow();
		layer?.setIsoMode(isoMode);
	}

	function resetWindow() {
		$$invalidate(5, isoWindow = null);
		fitWindow();
		pushWindow();
	}

	function onWindowSliderChange(e) {
		$$invalidate(5, isoWindow = {
			start: windowSteps[e.detail.from],
			end: windowSteps[e.detail.to],
			clipped: false
		});

		clearTimeout(windowTimer);
		windowTimer = setTimeout(pushWindow, WINDOW_DEBOUNCE_MS$1);
	}

	function applyMode() {
		if (mode === 'off') {
			disableLayer();
		} else if (layer) {
			layer.setMode(mode);
		} else {
			enableLayer(mode);
		}

		syncDeg0Watch();
	}

	function setMode(next) {
		if (next === mode) {
			return;
		}

		$$invalidate(0, mode = next);
		applyMode();
	}

	function onSliderChange(e) {
		$$invalidate(1, { from, to } = e.detail, from, $$invalidate(2, to));
		applyRange();
	}

	function applyRange() {
		layer?.setRange(from, to);
	}

	function onLapseCorrectionChange(e) {
		$$invalidate(6, lapseCorrection = e.detail);
		layer?.setLapseCorrection(lapseCorrection);
	}

	function applyOffset(value) {
		$$invalidate(3, offset = value);
		layer?.setOffset(offset);
	}

	function onDebugOptionsChange() {
		layer?.setDebugOptions({ raw: debugRaw, borders: debugBorders });
	}

	let statusInterval;

	const onMouseMove = e => {
		$$invalidate(19, cursorSample = layer ? layer.sampleAt(e.lngLat) : null);
	};

	const onTimestamp = ts => {
		$$invalidate(13, timelineTs = ts);
	};

	onMount(() => {
		applyMode();
		store.on('timestamp', onTimestamp);

		statusInterval = setInterval(
			() => {
				$$invalidate(43, hiddenForGlobe = layer?.isHiddenForGlobe() ?? false);
				const counts = layer?.getDebugCounts();
				$$invalidate(46, windowStats = counts?.window ?? null);
				$$invalidate(47, instantLoading = !!counts && (counts.deg0Pending > 0 || counts.correctionPending > 0));

				if (debugEnabled && counts) {
					$$invalidate(18, debugCounts = counts);
					$$invalidate(14, requests = stepTileStats());
					$$invalidate(15, now = performance.now());
				}
			},
			300
		);

		if (debugEnabled) {
			map.maplibreMap.on('mousemove', onMouseMove);
		}
	});

	onDestroy(() => {
		clearInterval(statusInterval);
		clearTimeout(windowTimer);
		store.off('timestamp', onTimestamp);
		document.removeEventListener('pointerdown', onOutsidePointer, true);
		unwatchPane();

		if (debugEnabled) {
			map.maplibreMap.off('mousemove', onMouseMove);
		}

		stopDeg0Watch?.();
		disableLayer();
	});

	function keydown_handler(event) {
		bubble.call(this, $$self, event);
	}

	function pointerdown_handler(event) {
		bubble.call(this, $$self, event);
	}

	function mousedown_handler(event) {
		bubble.call(this, $$self, event);
	}

	function touchstart_handler(event) {
		bubble.call(this, $$self, event);
	}

	function click_handler(event) {
		bubble.call(this, $$self, event);
	}

	const change_handler = e => setMode(e.detail);
	const commit_handler = e => commitElevation('from', e.detail);
	const commit_handler_1 = e => commitElevation('to', e.detail);
	const change_handler_1 = e => setIsoMode(e.detail);

	function button_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			settingsButton = $$value;
			$$invalidate(21, settingsButton);
		});
	}

	const change_handler_2 = e => applyOffset(e.detail);
	const commit_handler_2 = e => commitOffset(e.detail);
	const click_handler_1 = () => $$invalidate(7, settingsOpen = false);
	const change_handler_3 = e => applyOffset(e.detail);
	const commit_handler_3 = e => commitOffset(e.detail);

	function div3_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			popover = $$value;
			$$invalidate(22, popover);
		});
	}

	const click_handler_2 = () => $$invalidate(12, debugCollapsed = !debugCollapsed);

	function input0_change_handler() {
		debugRaw = this.checked;
		$$invalidate(16, debugRaw);
	}

	function input1_change_handler() {
		debugBorders = this.checked;
		$$invalidate(17, debugBorders);
	}

	function div2_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			root = $$value;
			$$invalidate(20, root);
		});
	}

	$$self.$$set = $$props => {
		if ('mode' in $$props) $$invalidate(0, mode = $$props.mode);
		if ('from' in $$props) $$invalidate(1, from = $$props.from);
		if ('to' in $$props) $$invalidate(2, to = $$props.to);
		if ('offset' in $$props) $$invalidate(3, offset = $$props.offset);
		if ('lapseCorrection' in $$props) $$invalidate(6, lapseCorrection = $$props.lapseCorrection);
		if ('isoMode' in $$props) $$invalidate(4, isoMode = $$props.isoMode);
		if ('isoWindow' in $$props) $$invalidate(5, isoWindow = $$props.isoWindow);
		if ('summary' in $$props) $$invalidate(41, summary = $$props.summary);
		if ('active' in $$props) $$invalidate(42, active = $$props.active);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty[1] & /*deg0Model*/ 8192) {
			$$invalidate(24, windowSteps = (deg0Model?.ok)
			? allowedSteps(deg0Model.calendar.timestamps, premiumLimit(deg0Model))
			: []);
		}

		if ($$self.$$.dirty[0] & /*isoMode, isoWindow*/ 48 | $$self.$$.dirty[1] & /*deg0Model*/ 8192) {
			$$invalidate(10, windowCtx = isoMode !== 'instant' && deg0Model?.ok && isoWindow
			? windowContext(deg0Model, isoWindow)
			: null);
		}

		if ($$self.$$.dirty[0] & /*mode, isoMode, windowCtx*/ 1041 | $$self.$$.dirty[1] & /*hiddenForGlobe, deg0Model, deg0Ctx, windowStats, instantLoading*/ 126976) {
			$$invalidate(9, statusLines = hiddenForGlobe
			? [{ text: 'Hidden in 3D globe view' }]
			: mode === 'freezing'
				? isoStatusLines(isoMode, deg0Model, deg0Ctx, windowCtx, windowStats, instantLoading)
				: []);
		}

		if ($$self.$$.dirty[1] & /*windowStats*/ 32768) {
			$$invalidate(49, windowSettled = !!windowStats && windowStats.needed > 0 && windowStats.loaded + windowStats.failed >= windowStats.needed);
		}

		if ($$self.$$.dirty[0] & /*statusLines, mode, isoMode*/ 529 | $$self.$$.dirty[1] & /*deg0Ctx, instantLoading, windowSettled, windowStats*/ 376832) {
			reportStatus('mask', {
				lines: statusLines.map(l => l.text),
				loading: mode === 'freezing' && (isoMode === 'instant'
				? !deg0Ctx || instantLoading
				: !windowSettled),
				failed: mode === 'freezing' && isoMode !== 'instant'
				? windowStats?.failedSteps ?? 0
				: 0
			});
		}

		if ($$self.$$.dirty[1] & /*hiddenForGlobe*/ 4096) {
			$$invalidate(26, maskUnavailable = hiddenForGlobe);
		}

		if ($$self.$$.dirty[0] & /*mode, isoMode*/ 17 | $$self.$$.dirty[1] & /*deg0Ctx, deg0Model*/ 24576) {
			$$invalidate(48, isoError = mode === 'freezing' && (isoMode === 'instant'
			? deg0Ctx?.ok === false
			: deg0Model?.ok === false));
		}

		if ($$self.$$.dirty[0] & /*from, to*/ 6) {
			$$invalidate(8, labels = {
				from: from.toLocaleString(),
				to: to.toLocaleString() + (to >= MAX_ELEVATION ? '+' : '')
			});
		}

		if ($$self.$$.dirty[0] & /*mode, labels, isoMode*/ 273 | $$self.$$.dirty[1] & /*isoError*/ 131072) {
			$$invalidate(41, summary = (isoError ? '! ' : '') + (mode === 'off'
			? 'Off'
			: mode === 'elevation'
				? `${labels.from}–${labels.to}`
				: `0 °C · ${ISO_MODES.find(m => m.id === isoMode).label}`));
		}

		if ($$self.$$.dirty[0] & /*offset*/ 8) {
			$$invalidate(25, offsetLabel = `${offset > 0 ? '+' : offset < 0 ? '\u2212' : ''}${Math.abs(offset)} m`);
		}

		if ($$self.$$.dirty[0] & /*mode*/ 1 | $$self.$$.dirty[1] & /*active*/ 2048) {
			if (!active || mode !== 'freezing') {
				$$invalidate(7, settingsOpen = false);
			}
		}

		if ($$self.$$.dirty[0] & /*settingsOpen*/ 128) {
			if (settingsOpen) {
				document.addEventListener('pointerdown', onOutsidePointer, true);
				watchPane();
			} else {
				document.removeEventListener('pointerdown', onOutsidePointer, true);
				unwatchPane();
			}
		}
	};

	return [
		mode,
		from,
		to,
		offset,
		isoMode,
		isoWindow,
		lapseCorrection,
		settingsOpen,
		labels,
		statusLines,
		windowCtx,
		debugEnabled,
		debugCollapsed,
		timelineTs,
		requests,
		now,
		debugRaw,
		debugBorders,
		debugCounts,
		cursorSample,
		root,
		settingsButton,
		popover,
		popoverBottom,
		windowSteps,
		offsetLabel,
		maskUnavailable,
		MODES,
		ISO_MODES,
		windowReadout,
		commitElevation,
		commitOffset,
		toggleSettings,
		setIsoMode,
		resetWindow,
		onWindowSliderChange,
		setMode,
		onSliderChange,
		onLapseCorrectionChange,
		applyOffset,
		onDebugOptionsChange,
		summary,
		active,
		hiddenForGlobe,
		deg0Model,
		deg0Ctx,
		windowStats,
		instantLoading,
		isoError,
		windowSettled,
		keydown_handler,
		pointerdown_handler,
		mousedown_handler,
		touchstart_handler,
		click_handler,
		change_handler,
		commit_handler,
		commit_handler_1,
		change_handler_1,
		button_binding,
		change_handler_2,
		commit_handler_2,
		click_handler_1,
		change_handler_3,
		commit_handler_3,
		div3_binding,
		click_handler_2,
		input0_change_handler,
		input1_change_handler,
		div2_binding
	];
}

class ElevationMaskPanel extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$3,
			create_fragment$3,
			safe_not_equal,
			{
				mode: 0,
				from: 1,
				to: 2,
				offset: 3,
				lapseCorrection: 6,
				isoMode: 4,
				isoWindow: 5,
				summary: 41,
				active: 42
			},
			add_css$3,
			[-1, -1, -1, -1]
		);
	}
}

// The forecast layer's status line in Min / Max. Pure, unit-tested (forecastStatus.test.ts); the time formatter is
// injected (Windy's formatWindyTime in the panel).
// "Timeline window · 12 steps, 3-hourly · loading 34/120 · 2 failed", plus
// "Free forecast ends Fri 00:00: 4 dropped" when the free forecast horizon cut the window.
// Algorithm: docs/forecast-layer-algorithm.md §2, §3
function forecastWindowStatus({ selection, loading, failed, premiumStart }, format) {
    const { steps, spacingH, clipped, dropped } = selection;
    const first = `Timeline window · ${stepsText(steps, spacingH)}${progressText(loading, failed)}`;
    return [
        first,
        ...clipped && premiumStart ? [
            `Free forecast ends ${format(premiumStart)}: ${dropped} dropped`
        ] : []
    ];
}

/* src/features/forecastLayer/ForecastLayerPanel.svelte generated by Svelte v4.2.20 */

function add_css$2(target) {
	append_styles(target, "svelte-zdzwai", ".row.svelte-zdzwai.svelte-zdzwai{display:flex;align-items:center;margin-top:5px}.correction.svelte-zdzwai.svelte-zdzwai{gap:6px;margin-top:3px}.secondary.svelte-zdzwai.svelte-zdzwai{color:#a9adb3;font-size:11px;white-space:nowrap}.not-temp.svelte-zdzwai.svelte-zdzwai{margin-top:6px}.not-temp.svelte-zdzwai .secondary.svelte-zdzwai{display:block;font-size:12px;white-space:normal}.show-temp.svelte-zdzwai.svelte-zdzwai{height:24px;margin:5px 0 0;padding:0 10px;font-family:inherit}.touch.svelte-zdzwai .correction .secondary.svelte-zdzwai{font-size:12px}.touch.svelte-zdzwai .not-temp.svelte-zdzwai{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:40px;margin-top:4px}.touch.svelte-zdzwai .not-temp .secondary.svelte-zdzwai{font-size:13px}.touch.svelte-zdzwai .show-temp.svelte-zdzwai{flex:0 0 auto;height:34px;margin:0;padding:0 12px;font-size:13px;white-space:nowrap}");
}

// (14:4) {:else}
function create_else_block$1(ctx) {
	let div;
	let span;
	let t0;
	let t1;
	let t2;
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			span = element("span");
			t0 = text(/*pausedText*/ ctx[4]);
			t1 = text("only for Temperature at surface");
			t2 = space();
			button = element("button");
			button.textContent = "Show temperature";
			attr(span, "class", "secondary svelte-zdzwai");
			attr(button, "type", "button");
			attr(button, "class", "button size-s show-temp svelte-zdzwai");
			attr(div, "class", "not-temp svelte-zdzwai");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(span, t0);
			append(span, t1);
			append(div, t2);
			append(div, button);

			if (!mounted) {
				dispose = listen(button, "click", /*showTemperature*/ ctx[8]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*pausedText*/ 16) set_data(t0, /*pausedText*/ ctx[4]);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			mounted = false;
			dispose();
		}
	};
}

// (2:4) {#if state.reason !== 'not temperature at surface'}
function create_if_block$2(ctx) {
	let div0;
	let pillswitch;
	let t0;
	let div1;
	let toggle;
	let t1;
	let current;

	pillswitch = new PillSwitch({
			props: {
				items: /*MODES*/ ctx[5],
				value: /*mode*/ ctx[0],
				label: "Temperature mode"
			}
		});

	pillswitch.$on("change", /*change_handler*/ ctx[15]);

	toggle = new Toggle({
			props: {
				checked: /*correction*/ ctx[1],
				disabled: /*state*/ ctx[2].correctionAvailable === false,
				$$slots: { default: [create_default_slot] },
				$$scope: { ctx }
			}
		});

	toggle.$on("change", /*onCorrectionChange*/ ctx[7]);
	let if_block = /*state*/ ctx[2].correctionAvailable === false && create_if_block_1$1(ctx);

	return {
		c() {
			div0 = element("div");
			create_component(pillswitch.$$.fragment);
			t0 = space();
			div1 = element("div");
			create_component(toggle.$$.fragment);
			t1 = space();
			if (if_block) if_block.c();
			attr(div0, "class", "row svelte-zdzwai");
			attr(div1, "class", "row correction svelte-zdzwai");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			mount_component(pillswitch, div0, null);
			insert(target, t0, anchor);
			insert(target, div1, anchor);
			mount_component(toggle, div1, null);
			append(div1, t1);
			if (if_block) if_block.m(div1, null);
			current = true;
		},
		p(ctx, dirty) {
			const pillswitch_changes = {};
			if (dirty & /*mode*/ 1) pillswitch_changes.value = /*mode*/ ctx[0];
			pillswitch.$set(pillswitch_changes);
			const toggle_changes = {};
			if (dirty & /*correction*/ 2) toggle_changes.checked = /*correction*/ ctx[1];
			if (dirty & /*state*/ 4) toggle_changes.disabled = /*state*/ ctx[2].correctionAvailable === false;

			if (dirty & /*$$scope*/ 524288) {
				toggle_changes.$$scope = { dirty, ctx };
			}

			toggle.$set(toggle_changes);

			if (/*state*/ ctx[2].correctionAvailable === false) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_1$1(ctx);
					if_block.c();
					if_block.m(div1, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		i(local) {
			if (current) return;
			transition_in(pillswitch.$$.fragment, local);
			transition_in(toggle.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(pillswitch.$$.fragment, local);
			transition_out(toggle.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t0);
				detach(div1);
			}

			destroy_component(pillswitch);
			destroy_component(toggle);
			if (if_block) if_block.d();
		}
	};
}

// (7:12) <Toggle checked={ correction } disabled={ state.correctionAvailable === false } on:change={ onCorrectionChange }>
function create_default_slot(ctx) {
	let t;

	return {
		c() {
			t = text("Lapse rate correction");
		},
		m(target, anchor) {
			insert(target, t, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(t);
			}
		}
	};
}

// (10:12) {#if state.correctionAvailable === false}
function create_if_block_1$1(ctx) {
	let span;
	let t0;
	let t1_value = /*state*/ ctx[2].modelName + "";
	let t1;

	return {
		c() {
			span = element("span");
			t0 = text("· not with ");
			t1 = text(t1_value);
			attr(span, "class", "secondary svelte-zdzwai");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*state*/ 4 && t1_value !== (t1_value = /*state*/ ctx[2].modelName + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

function create_fragment$2(ctx) {
	let div;
	let current_block_type_index;
	let if_block;
	let t;
	let statuslines;
	let current;
	const if_block_creators = [create_if_block$2, create_else_block$1];
	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (/*state*/ ctx[2].reason !== 'not temperature at surface') return 0;
		return 1;
	}

	current_block_type_index = select_block_type(ctx);
	if_block = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
	statuslines = new StatusLines({ props: { lines: /*statusLines*/ ctx[3] } });

	return {
		c() {
			div = element("div");
			if_block.c();
			t = space();
			create_component(statuslines.$$.fragment);
			attr(div, "class", "svelte-zdzwai");
			toggle_class(div, "touch", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			if_blocks[current_block_type_index].m(div, null);
			append(div, t);
			mount_component(statuslines, div, null);
			current = true;
		},
		p(ctx, [dirty]) {
			let previous_block_index = current_block_type_index;
			current_block_type_index = select_block_type(ctx);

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
				if_block.m(div, t);
			}

			const statuslines_changes = {};
			if (dirty & /*statusLines*/ 8) statuslines_changes.lines = /*statusLines*/ ctx[3];
			statuslines.$set(statuslines_changes);
		},
		i(local) {
			if (current) return;
			transition_in(if_block);
			transition_in(statuslines.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			transition_out(statuslines.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if_blocks[current_block_type_index].d();
			destroy_component(statuslines);
		}
	};
}

function instance$2($$self, $$props, $$invalidate) {
	let corrected;
	let modeLabel;
	let pausedText;
	let statusLines;

	const MODES = [
		{ id: 'instant', label: 'Instant' },
		{ id: 'min', label: 'Min' },
		{ id: 'max', label: 'Max' }
	];

	let { mode } = $$props;
	let { correction } = $$props;
	let state = getForecastState();
	let loading = null;
	let failedSteps = 0;
	let settled = false;
	let { summary = '' } = $$props;

	function status(s, m, corr, load, failed) {
		if (s.reason === 'globe') {
			return [{ text: 'Hidden in 3D globe view' }];
		}

		if (s.reason) {
			return [];
		}

		if (m === 'instant') {
			return corr && load ? [{ text: 'Loading …' }] : [];
		}

		if (!s.selection) {
			return [];
		}

		const lines = forecastWindowStatus(
			{
				selection: s.selection,
				loading: load,
				failed,
				premiumStart: s.premiumStart
			},
			formatWindyTime
		);

		return lines.map(text => ({ text }));
	}

	function setMode(next) {
		$$invalidate(0, mode = next);
		setForecastMode(mode);
		poll();
	}

	function onCorrectionChange(e) {
		$$invalidate(1, correction = e.detail);
		setForecastCorrection(correction);
		poll();
	}

	function showTemperature() {
		void store.set('overlay', 'temp');
		store.set('level', 'surface');
	}

	function poll() {
		$$invalidate(2, state = { ...getForecastState() });
		const stats = state.source?.stats();

		$$invalidate(10, loading = stats && stats.loaded + stats.failed < stats.needed
		? stats
		: null);

		$$invalidate(11, failedSteps = stats?.failedSteps ?? 0);
		$$invalidate(12, settled = !!stats && stats.needed > 0 && stats.loaded + stats.failed >= stats.needed);
	}

	let interval;

	onMount(() => {
		startForecastLayer(mode, correction);
		interval = setInterval(poll, 300);
		poll();
	});

	onDestroy(() => {
		clearInterval(interval);
		stopForecastLayer();
	});

	const change_handler = e => setMode(e.detail);

	$$self.$$set = $$props => {
		if ('mode' in $$props) $$invalidate(0, mode = $$props.mode);
		if ('correction' in $$props) $$invalidate(1, correction = $$props.correction);
		if ('summary' in $$props) $$invalidate(9, summary = $$props.summary);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*correction, state*/ 6) {
			$$invalidate(13, corrected = correction && state.correctionAvailable !== false);
		}

		if ($$self.$$.dirty & /*mode*/ 1) {
			$$invalidate(14, modeLabel = MODES.find(m => m.id === mode).label);
		}

		if ($$self.$$.dirty & /*state, mode, correction, modeLabel, corrected*/ 24583) {
			$$invalidate(9, summary = state.reason === 'not temperature at surface'
			? mode !== 'instant' || correction ? 'paused' : 'n/a'
			: `${modeLabel}${corrected ? ' · corr.' : ''}`);
		}

		if ($$self.$$.dirty & /*mode, modeLabel, correction*/ 16387) {
			$$invalidate(4, pausedText = mode !== 'instant'
			? `${modeLabel} paused: `
			: correction ? 'Correction paused: ' : '');
		}

		if ($$self.$$.dirty & /*state, mode, corrected, loading, failedSteps*/ 11269) {
			$$invalidate(3, statusLines = status(state, mode, corrected, loading, failedSteps));
		}

		if ($$self.$$.dirty & /*statusLines, state, settled, failedSteps*/ 6156) {
			reportStatus('temp', {
				lines: statusLines.map(l => l.text),
				loading: state.active && !settled,
				failed: failedSteps
			});
		}
	};

	return [
		mode,
		correction,
		state,
		statusLines,
		pausedText,
		MODES,
		setMode,
		onCorrectionChange,
		showTemperature,
		summary,
		loading,
		failedSteps,
		settled,
		corrected,
		modeLabel,
		change_handler
	];
}

class ForecastLayerPanel extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$2, create_fragment$2, safe_not_equal, { mode: 0, correction: 1, summary: 9 }, add_css$2);
	}
}

/* src/features/help/HelpModal.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-1ulk0qa", ".help.svelte-1ulk0qa.svelte-1ulk0qa{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;font-family:-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Roboto, Arial, sans-serif}.help__backdrop.svelte-1ulk0qa.svelte-1ulk0qa{position:absolute;inset:0;background:rgba(0, 0, 0, 0.45)}.help__box.svelte-1ulk0qa.svelte-1ulk0qa{--pad:24px;position:relative;box-sizing:border-box;width:min(560px, calc(100vw - 32px));height:min(640px, calc(100vh - 48px));display:flex;flex-direction:column;overflow:hidden;border-radius:12px;box-shadow:0 12px 40px rgba(0, 0, 0, 0.5);background:#2f2f2f;color:#ececec}.compact.svelte-1ulk0qa .help__box.svelte-1ulk0qa{--pad:16px;width:100%;height:100%;border-radius:0;box-shadow:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}.help__header.svelte-1ulk0qa.svelte-1ulk0qa{display:flex;align-items:center;gap:8px;padding:14px var(--pad) 10px}.help__title.svelte-1ulk0qa.svelte-1ulk0qa{flex-grow:1;font-size:18px;font-weight:700;color:#ffffff}.help__titleicon.svelte-1ulk0qa.svelte-1ulk0qa{font-size:24px}.help__version.svelte-1ulk0qa.svelte-1ulk0qa{font-size:12px;color:#a8a8a8}.help__close.svelte-1ulk0qa.svelte-1ulk0qa{width:44px;height:44px;margin-right:-10px;padding:0;border:0;background:none;color:#d0d0d0;font-size:26px;line-height:1;cursor:pointer}.help__tabs.svelte-1ulk0qa.svelte-1ulk0qa{display:flex;box-sizing:border-box;width:auto;margin:0 var(--pad) 4px;padding:2px;border-radius:7px;background:rgba(255, 255, 255, 0.1)}.help__tab.svelte-1ulk0qa.svelte-1ulk0qa{flex:1 1 0;min-width:0;min-height:36px;padding:4px 2px;border:0;border-radius:5px;background:none;color:#d0d0d0;font:inherit;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}.help__tab.selected.svelte-1ulk0qa.svelte-1ulk0qa{background:#e6e6e6;color:#222222;font-weight:700}.help__content.svelte-1ulk0qa.svelte-1ulk0qa{flex-grow:1;overflow-y:auto;overscroll-behavior:contain;padding:14px var(--pad) 20px;font-size:14px;line-height:1.5;color:#d9d9d9}.help__content.svelte-1ulk0qa h3.svelte-1ulk0qa{margin:0 0 6px;font-size:15px;color:#ffffff}.help__content.svelte-1ulk0qa p.svelte-1ulk0qa{margin:0 0 14px}.help__content.svelte-1ulk0qa ul.svelte-1ulk0qa{margin:0 0 14px;padding-left:18px}.help__content.svelte-1ulk0qa b.svelte-1ulk0qa{color:#ffffff}.help__lead.svelte-1ulk0qa.svelte-1ulk0qa{font-size:15px;color:#ffffff}.help__cards.svelte-1ulk0qa.svelte-1ulk0qa{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}.help__card.svelte-1ulk0qa.svelte-1ulk0qa{display:flex;gap:12px;align-items:flex-start;text-align:left;padding:12px;border:0;border-radius:8px;background:rgba(255, 255, 255, 0.06);color:inherit;font:inherit;cursor:pointer}.help__card.svelte-1ulk0qa svg.svelte-1ulk0qa{flex-shrink:0}.help__note.svelte-1ulk0qa.svelte-1ulk0qa{padding:12px;border-radius:8px;background:rgba(240, 168, 28, 0.12);color:#f2e3c4}.help__link.svelte-1ulk0qa.svelte-1ulk0qa{display:inline;padding:0;border:0;background:none;color:#f0a81c;font:inherit;text-decoration:underline;cursor:pointer}.help__figure.svelte-1ulk0qa.svelte-1ulk0qa{display:block;margin-bottom:12px}.help__content.svelte-1ulk0qa .help__before-figure.svelte-1ulk0qa{margin-bottom:10px}.help__figure--legend.svelte-1ulk0qa.svelte-1ulk0qa{margin-bottom:6px}.help__legend.svelte-1ulk0qa.svelte-1ulk0qa{display:flex;flex-wrap:wrap;gap:6px 16px;margin-bottom:12px;font-size:13px}.help__legend.svelte-1ulk0qa>span.svelte-1ulk0qa{display:flex;align-items:center;gap:6px}.help__swatch.svelte-1ulk0qa.svelte-1ulk0qa{width:14px;height:10px;border-radius:2px}.help__content.svelte-1ulk0qa p.help__tight.svelte-1ulk0qa{margin-bottom:6px}.help__content.svelte-1ulk0qa p.help__last.svelte-1ulk0qa{margin-bottom:0}.help__hint.svelte-1ulk0qa.svelte-1ulk0qa{color:#b5b5b5;font-size:13px}.help__aside.svelte-1ulk0qa.svelte-1ulk0qa{font-weight:400;font-size:13px;color:#b5b5b5}.help__content.svelte-1ulk0qa h3.help__limits-title.svelte-1ulk0qa{margin-bottom:10px}.help__limits.svelte-1ulk0qa.svelte-1ulk0qa{display:flex;flex-direction:column;gap:12px}.help__limits.svelte-1ulk0qa p.svelte-1ulk0qa{margin:0}");
}

function get_each_context$1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[23] = list[i];
	return child_ctx;
}

// (6:4) {#if !compact}
function create_if_block_4(ctx) {
	let div;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			attr(div, "class", "help__backdrop svelte-1ulk0qa");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			if (!mounted) {
				dispose = listen(div, "click", /*close*/ ctx[8]);
				mounted = true;
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			mounted = false;
			dispose();
		}
	};
}

// (17:12) {#each TABS as t}
function create_each_block$1(ctx) {
	let button;
	let t_1_value = /*t*/ ctx[23].label + "";
	let t_1;
	let button_aria_selected_value;
	let button_tabindex_value;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[14](/*t*/ ctx[23]);
	}

	return {
		c() {
			button = element("button");
			t_1 = text(t_1_value);
			attr(button, "class", "switch__item help__tab svelte-1ulk0qa");
			attr(button, "role", "tab");
			attr(button, "aria-selected", button_aria_selected_value = /*tab*/ ctx[0] === /*t*/ ctx[23].id);
			attr(button, "tabindex", button_tabindex_value = /*tab*/ ctx[0] === /*t*/ ctx[23].id ? 0 : -1);
			toggle_class(button, "selected", /*tab*/ ctx[0] === /*t*/ ctx[23].id);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t_1);

			if (!mounted) {
				dispose = [
					listen(button, "click", click_handler),
					listen(button, "keydown", /*onTabKeydown*/ ctx[10])
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty & /*tab*/ 1 && button_aria_selected_value !== (button_aria_selected_value = /*tab*/ ctx[0] === /*t*/ ctx[23].id)) {
				attr(button, "aria-selected", button_aria_selected_value);
			}

			if (dirty & /*tab*/ 1 && button_tabindex_value !== (button_tabindex_value = /*tab*/ ctx[0] === /*t*/ ctx[23].id ? 0 : -1)) {
				attr(button, "tabindex", button_tabindex_value);
			}

			if (dirty & /*tab, TABS*/ 17) {
				toggle_class(button, "selected", /*tab*/ ctx[0] === /*t*/ ctx[23].id);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(button);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (148:12) {:else}
function create_else_block(ctx) {
	let h3;
	let t1;
	let div;

	return {
		c() {
			h3 = element("h3");
			h3.textContent = "Know the limits";
			t1 = space();
			div = element("div");
			div.innerHTML = `<p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Not a safety tool.</b> No snow cover, snow quality, avalanche danger or ice conditions. Always check the avalanche bulletin and local observations.</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Forecasts, not measurements.</b> Everything comes from one run of one model. A time window can&#39;t reach back before that run&#39;s first step.</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Air, not snow.</b> The freezing level and the temperatures describe the air. Snow can stay frozen in air above 0 °C (clear nights, shade), or soften below it (strong sun on south-facing slopes).</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Forecast steps only.</b> Min and Max compare the model&#39;s steps, 1–6 hours apart. Peaks between steps are missed: Max temperatures read low, Min high, and a short thaw can go unnoticed.</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Model resolution.</b> Models work on 2–13 km grids. Valley cold pools, foehn, and sun or shade on a single slope can be missed or misplaced.</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Warm layer aloft.</b> When the air has several 0 °C levels, e.g. before freezing rain, only the highest is used: the frozen air below it shows as dimmed.</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Below the model ground.</b> The lapse rate correction is an estimate from the free air. Deep valleys on clear nights are often several degrees colder than it shows; under warm air aloft they can also look too warm.</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Summits.</b> The corrected temperature is that of the free air at the summit&#39;s height, without the effect of sun or night-time radiation on the surface.</p> <p class="svelte-1ulk0qa"><b class="svelte-1ulk0qa">Terrain detail.</b> About 90 m elevation data; small features are smoothed.</p>`;
			attr(h3, "class", "help__limits-title svelte-1ulk0qa");
			attr(div, "class", "help__limits svelte-1ulk0qa");
		},
		m(target, anchor) {
			insert(target, h3, anchor);
			insert(target, t1, anchor);
			insert(target, div, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(h3);
				detach(t1);
				detach(div);
			}
		}
	};
}

// (85:41) 
function create_if_block_3(ctx) {
	let h30;
	let t1;
	let p0;
	let t3;
	let svg0;
	let defs0;
	let clipPath0;
	let path0;
	let path1;
	let rect0;
	let line0;
	let line1;
	let text0;
	let t4;
	let text1;
	let t5;
	let text2;
	let t6;
	let text3;
	let t7;
	let t8;
	let h31;
	let t10;
	let ul;
	let t22;
	let svg1;
	let defs1;
	let clipPath1;
	let path2;
	let path3;
	let g0;
	let rect1;
	let rect2;
	let rect3;
	let t23;
	let div;
	let t29;
	let p1;
	let t31;
	let h32;
	let t33;
	let p2;
	let t35;
	let h33;
	let t37;
	let p3;
	let t39;
	let h34;
	let t42;
	let p4;
	let t44;
	let svg2;
	let defs2;
	let clipPath2;
	let path4;
	let g1;
	let text4;
	let t45;
	let path5;
	let path6;
	let path7;
	let text5;
	let t46;
	let g2;
	let defs3;
	let clipPath3;
	let path8;
	let text6;
	let t47;
	let path9;
	let path10;
	let rect4;
	let line2;
	let text7;
	let t48;
	let t49;
	let p5;
	let t51;
	let p6;

	return {
		c() {
			h30 = element("h3");
			h30.textContent = "Isotherm mask";
			t1 = space();
			p0 = element("p");
			p0.textContent = "Shows where the forecast air temperature is at or below 0 °C. Terrain above the freezing level stays clear; terrain below it is dimmed.";
			t3 = space();
			svg0 = svg_element("svg");
			defs0 = svg_element("defs");
			clipPath0 = svg_element("clipPath");
			path0 = svg_element("path");
			path1 = svg_element("path");
			rect0 = svg_element("rect");
			line0 = svg_element("line");
			line1 = svg_element("line");
			text0 = svg_element("text");
			t4 = text("with offset +150 m");
			text1 = svg_element("text");
			t5 = text("0 °C (freezing level)");
			text2 = svg_element("text");
			t6 = text("frozen: clear");
			text3 = svg_element("text");
			t7 = text("above 0 °C: dimmed");
			t8 = space();
			h31 = element("h3");
			h31.textContent = "One time, or a time window";
			t10 = space();
			ul = element("ul");
			ul.innerHTML = `<li><b class="svelte-1ulk0qa">Instant:</b> at Windy&#39;s timeline time.</li> <li><b class="svelte-1ulk0qa">Max:</b> clear only where it stayed frozen at every forecast step of the window.</li> <li><b class="svelte-1ulk0qa">Min:</b> clear where it froze at least once, e.g. an overnight refreeze.</li> <li><b class="svelte-1ulk0qa">Both:</b> shows the two together, with the band where it froze and thawed half dimmed.</li>`;
			t22 = space();
			svg1 = svg_element("svg");
			defs1 = svg_element("defs");
			clipPath1 = svg_element("clipPath");
			path2 = svg_element("path");
			path3 = svg_element("path");
			g0 = svg_element("g");
			rect1 = svg_element("rect");
			rect2 = svg_element("rect");
			rect3 = svg_element("rect");
			t23 = space();
			div = element("div");
			div.innerHTML = `<span class="svelte-1ulk0qa"><span class="help__swatch svelte-1ulk0qa" style="background: #8a9ba6"></span>stayed frozen</span> <span class="svelte-1ulk0qa"><span class="help__swatch svelte-1ulk0qa" style="background: #61707a"></span>froze and thawed</span> <span class="svelte-1ulk0qa"><span class="help__swatch svelte-1ulk0qa" style="background: #30373b"></span>never froze</span>`;
			t29 = space();
			p1 = element("p");
			p1.textContent = "The window is set with the slider in the plugin and doesn't follow Windy's timeline: scrub the timeline to see the layer underneath change while the mask stays. The blue tick marks the timeline time; ↺ resets the window to the timeline time + 12 h. Only forecast steps are compared, so a short thaw between two steps can be missed.";
			t31 = space();
			h32 = element("h3");
			h32.textContent = "Model";
			t33 = space();
			p2 = element("p");
			p2.textContent = "Uses the forecast model selected in Windy, or ECMWF if that model has no freezing level. The status line names the model and run, and the time or window the mask shows.";
			t35 = space();
			h33 = element("h3");
			h33.textContent = "Offset";
			t37 = space();
			p3 = element("p");
			p3.textContent = "Moves the line up or down by up to 500 m: a safety margin, or a rough snow line. In precipitation, snow often reaches a few hundred metres below the freezing level.";
			t39 = space();
			h34 = element("h3");
			h34.innerHTML = `Lapse rate correction <span class="help__aside svelte-1ulk0qa">(off by default)</span>`;
			t42 = space();
			p4 = element("p");
			p4.textContent = "Forecast models see smoothed terrain: valleys sit hundreds of metres higher in the model than in reality. When the air is frozen down to the model's ground, the model can't say how far below it the 0 °C level lies, so deep valleys get dimmed although they may be frozen.";
			t44 = space();
			svg2 = svg_element("svg");
			defs2 = svg_element("defs");
			clipPath2 = svg_element("clipPath");
			path4 = svg_element("path");
			g1 = svg_element("g");
			text4 = svg_element("text");
			t45 = text("Correction off");
			path5 = svg_element("path");
			path6 = svg_element("path");
			path7 = svg_element("path");
			text5 = svg_element("text");
			t46 = text("0 °C at the model ground");
			g2 = svg_element("g");
			defs3 = svg_element("defs");
			clipPath3 = svg_element("clipPath");
			path8 = svg_element("path");
			text6 = svg_element("text");
			t47 = text("Correction on");
			path9 = svg_element("path");
			path10 = svg_element("path");
			rect4 = svg_element("rect");
			line2 = svg_element("line");
			text7 = svg_element("text");
			t48 = text("0 °C estimated below the valley");
			t49 = space();
			p5 = element("p");
			p5.textContent = "With the correction on, the plugin estimates the temperature below the model ground the same way as the temperature layer does: it starts from the model's own surface temperature, blends into the free air over the first 300 m below the model ground, and follows the free air further down into the valleys. A valley can therefore come out dimmed even when the model's ground is frozen, if the free air at the valley's height is above 0 °C.";
			t51 = space();
			p6 = element("p");
			p6.textContent = "Clear-night cold pools aren't in the model: a valley floor can be frozen although it shows dimmed. It downloads more forecast data.";
			attr(h30, "class", "svelte-1ulk0qa");
			attr(p0, "class", "help__before-figure svelte-1ulk0qa");
			attr(path0, "d", "M0 140 L60 118 L110 72 L150 38 L190 76 L230 108 L270 124 L320 88 L360 50 L400 28 L440 66 L480 96 L480 150 L0 150 Z");
			attr(clipPath0, "id", "" + (/*uid*/ ctx[6] + "-a"));
			attr(path1, "d", "M0 140 L60 118 L110 72 L150 38 L190 76 L230 108 L270 124 L320 88 L360 50 L400 28 L440 66 L480 96 L480 150 L0 150 Z");
			attr(path1, "fill", "#8a9ba6");
			attr(rect0, "x", "0");
			attr(rect0, "y", "86");
			attr(rect0, "width", "480");
			attr(rect0, "height", "64");
			attr(rect0, "fill", "#000000");
			attr(rect0, "fill-opacity", "0.65");
			attr(rect0, "clip-path", "url(#" + /*uid*/ ctx[6] + "-a)");
			attr(line0, "x1", "0");
			attr(line0, "y1", "86");
			attr(line0, "x2", "480");
			attr(line0, "y2", "86");
			attr(line0, "stroke", "#5ec8f2");
			attr(line0, "stroke-width", "2");
			attr(line1, "x1", "0");
			attr(line1, "y1", "70");
			attr(line1, "x2", "480");
			attr(line1, "y2", "70");
			attr(line1, "stroke", "#5ec8f2");
			attr(line1, "stroke-width", "1.5");
			attr(line1, "stroke-dasharray", "5 4");
			attr(line1, "stroke-opacity", "0.7");
			attr(text0, "x", "6");
			attr(text0, "y", "64");
			attr(text0, "font-size", "12");
			attr(text0, "fill", "#5ec8f2");
			attr(text1, "x", "6");
			attr(text1, "y", "100");
			attr(text1, "font-size", "12");
			attr(text1, "fill", "#5ec8f2");
			attr(text2, "x", "300");
			attr(text2, "y", "20");
			attr(text2, "font-size", "12");
			attr(text2, "fill", "#d9d9d9");
			attr(text3, "x", "190");
			attr(text3, "y", "142");
			attr(text3, "font-size", "12");
			attr(text3, "fill", "#d9d9d9");
			attr(svg0, "class", "help__figure svelte-1ulk0qa");
			attr(svg0, "role", "img");
			attr(svg0, "aria-label", "Terrain above the 0 °C line stays clear, terrain below it is dimmed. The offset moves the line.");
			attr(svg0, "width", "100%");
			attr(svg0, "viewBox", "0 0 480 150");
			attr(h31, "class", "svelte-1ulk0qa");
			attr(ul, "class", "help__before-figure svelte-1ulk0qa");
			attr(path2, "d", "M0 140 L60 118 L110 72 L150 38 L190 76 L230 108 L270 124 L320 88 L360 50 L400 28 L440 66 L480 96 L480 150 L0 150 Z");
			attr(clipPath1, "id", "" + (/*uid*/ ctx[6] + "-d"));
			attr(path3, "d", "M0 140 L60 118 L110 72 L150 38 L190 76 L230 108 L270 124 L320 88 L360 50 L400 28 L440 66 L480 96 L480 150 L0 150 Z");
			attr(path3, "fill", "#8a9ba6");
			attr(rect1, "x", "0");
			attr(rect1, "y", "60");
			attr(rect1, "width", "480");
			attr(rect1, "height", "44");
			attr(rect1, "fill", "#000000");
			attr(rect1, "fill-opacity", "0.30");
			attr(rect2, "x", "0");
			attr(rect2, "y", "104");
			attr(rect2, "width", "480");
			attr(rect2, "height", "46");
			attr(rect2, "fill", "#000000");
			attr(rect2, "fill-opacity", "0.65");
			attr(rect3, "x", "0");
			attr(rect3, "y", "59");
			attr(rect3, "width", "480");
			attr(rect3, "height", "1.5");
			attr(rect3, "fill", "#000000");
			attr(rect3, "fill-opacity", "0.65");
			attr(g0, "clip-path", "url(#" + /*uid*/ ctx[6] + "-d)");
			attr(svg1, "class", "help__figure help__figure--legend svelte-1ulk0qa");
			attr(svg1, "role", "img");
			attr(svg1, "aria-label", "Both: terrain that stayed frozen is clear, the band that froze and thawed is half dimmed, terrain that never froze is dimmed.");
			attr(svg1, "width", "100%");
			attr(svg1, "viewBox", "0 0 480 150");
			attr(div, "class", "help__legend svelte-1ulk0qa");
			attr(p1, "class", "svelte-1ulk0qa");
			attr(h32, "class", "svelte-1ulk0qa");
			attr(p2, "class", "svelte-1ulk0qa");
			attr(h33, "class", "svelte-1ulk0qa");
			attr(p3, "class", "svelte-1ulk0qa");
			attr(h34, "class", "svelte-1ulk0qa");
			attr(p4, "class", "help__before-figure svelte-1ulk0qa");
			attr(path4, "d", "M0 50 L40 66 L80 108 L115 128 L150 108 L190 66 L230 50 L230 150 L0 150 Z");
			attr(clipPath2, "id", "" + (/*uid*/ ctx[6] + "-b"));
			attr(text4, "x", "0");
			attr(text4, "y", "14");
			attr(text4, "font-size", "12");
			attr(text4, "font-weight", "700");
			attr(text4, "fill", "#ffffff");
			attr(path5, "d", "M0 50 L40 66 L80 108 L115 128 L150 108 L190 66 L230 50 L230 150 L0 150 Z");
			attr(path5, "fill", "#8a9ba6");
			attr(path6, "d", "M0 76 L60 82 L115 88 L170 82 L230 76 L230 150 L0 150 Z");
			attr(path6, "fill", "#000000");
			attr(path6, "fill-opacity", "0.65");
			attr(path6, "clip-path", "url(#" + /*uid*/ ctx[6] + "-b)");
			attr(path7, "d", "M0 76 L60 82 L115 88 L170 82 L230 76");
			attr(path7, "fill", "none");
			attr(path7, "stroke", "#5ec8f2");
			attr(path7, "stroke-width", "2");
			attr(path7, "stroke-dasharray", "6 4");
			attr(text5, "x", "0");
			attr(text5, "y", "166");
			attr(text5, "font-size", "11");
			attr(text5, "fill", "#b5b5b5");
			attr(path8, "d", "M0 50 L40 66 L80 108 L115 128 L150 108 L190 66 L230 50 L230 150 L0 150 Z");
			attr(clipPath3, "id", "" + (/*uid*/ ctx[6] + "-c"));
			attr(text6, "x", "0");
			attr(text6, "y", "14");
			attr(text6, "font-size", "12");
			attr(text6, "font-weight", "700");
			attr(text6, "fill", "#ffffff");
			attr(path9, "d", "M0 50 L40 66 L80 108 L115 128 L150 108 L190 66 L230 50 L230 150 L0 150 Z");
			attr(path9, "fill", "#8a9ba6");
			attr(path10, "d", "M0 76 L60 82 L115 88 L170 82 L230 76");
			attr(path10, "fill", "none");
			attr(path10, "stroke", "#d9d9d9");
			attr(path10, "stroke-width", "1.2");
			attr(path10, "stroke-dasharray", "3 3");
			attr(path10, "stroke-opacity", "0.7");
			attr(rect4, "x", "0");
			attr(rect4, "y", "140");
			attr(rect4, "width", "230");
			attr(rect4, "height", "10");
			attr(rect4, "fill", "#000000");
			attr(rect4, "fill-opacity", "0.65");
			attr(rect4, "clip-path", "url(#" + /*uid*/ ctx[6] + "-c)");
			attr(line2, "x1", "0");
			attr(line2, "y1", "140");
			attr(line2, "x2", "230");
			attr(line2, "y2", "140");
			attr(line2, "stroke", "#5ec8f2");
			attr(line2, "stroke-width", "2");
			attr(text7, "x", "0");
			attr(text7, "y", "166");
			attr(text7, "font-size", "11");
			attr(text7, "fill", "#b5b5b5");
			attr(g2, "transform", "translate(250 0)");
			attr(svg2, "class", "help__figure svelte-1ulk0qa");
			attr(svg2, "role", "img");
			attr(svg2, "aria-label", "Without the correction, a real valley below the smoothed model ground is dimmed. With it, the 0 °C level is estimated below the valley floor and the valley stays clear.");
			attr(svg2, "width", "100%");
			attr(svg2, "viewBox", "0 0 480 170");
			attr(p5, "class", "help__tight svelte-1ulk0qa");
			attr(p6, "class", "help__last help__hint svelte-1ulk0qa");
		},
		m(target, anchor) {
			insert(target, h30, anchor);
			insert(target, t1, anchor);
			insert(target, p0, anchor);
			insert(target, t3, anchor);
			insert(target, svg0, anchor);
			append(svg0, defs0);
			append(defs0, clipPath0);
			append(clipPath0, path0);
			append(svg0, path1);
			append(svg0, rect0);
			append(svg0, line0);
			append(svg0, line1);
			append(svg0, text0);
			append(text0, t4);
			append(svg0, text1);
			append(text1, t5);
			append(svg0, text2);
			append(text2, t6);
			append(svg0, text3);
			append(text3, t7);
			insert(target, t8, anchor);
			insert(target, h31, anchor);
			insert(target, t10, anchor);
			insert(target, ul, anchor);
			insert(target, t22, anchor);
			insert(target, svg1, anchor);
			append(svg1, defs1);
			append(defs1, clipPath1);
			append(clipPath1, path2);
			append(svg1, path3);
			append(svg1, g0);
			append(g0, rect1);
			append(g0, rect2);
			append(g0, rect3);
			insert(target, t23, anchor);
			insert(target, div, anchor);
			insert(target, t29, anchor);
			insert(target, p1, anchor);
			insert(target, t31, anchor);
			insert(target, h32, anchor);
			insert(target, t33, anchor);
			insert(target, p2, anchor);
			insert(target, t35, anchor);
			insert(target, h33, anchor);
			insert(target, t37, anchor);
			insert(target, p3, anchor);
			insert(target, t39, anchor);
			insert(target, h34, anchor);
			insert(target, t42, anchor);
			insert(target, p4, anchor);
			insert(target, t44, anchor);
			insert(target, svg2, anchor);
			append(svg2, defs2);
			append(defs2, clipPath2);
			append(clipPath2, path4);
			append(svg2, g1);
			append(g1, text4);
			append(text4, t45);
			append(g1, path5);
			append(g1, path6);
			append(g1, path7);
			append(g1, text5);
			append(text5, t46);
			append(svg2, g2);
			append(g2, defs3);
			append(defs3, clipPath3);
			append(clipPath3, path8);
			append(g2, text6);
			append(text6, t47);
			append(g2, path9);
			append(g2, path10);
			append(g2, rect4);
			append(g2, line2);
			append(g2, text7);
			append(text7, t48);
			insert(target, t49, anchor);
			insert(target, p5, anchor);
			insert(target, t51, anchor);
			insert(target, p6, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(h30);
				detach(t1);
				detach(p0);
				detach(t3);
				detach(svg0);
				detach(t8);
				detach(h31);
				detach(t10);
				detach(ul);
				detach(t22);
				detach(svg1);
				detach(t23);
				detach(div);
				detach(t29);
				detach(p1);
				detach(t31);
				detach(h32);
				detach(t33);
				detach(p2);
				detach(t35);
				detach(h33);
				detach(t37);
				detach(p3);
				detach(t39);
				detach(h34);
				detach(t42);
				detach(p4);
				detach(t44);
				detach(svg2);
				detach(t49);
				detach(p5);
				detach(t51);
				detach(p6);
			}
		}
	};
}

// (70:42) 
function create_if_block_2(ctx) {
	let h30;
	let t1;
	let p0;
	let t3;
	let ul0;
	let t7;
	let h31;
	let t9;
	let ul1;
	let t15;
	let h32;
	let t17;
	let p1;

	return {
		c() {
			h30 = element("h3");
			h30.textContent = "Elevation mask";
			t1 = space();
			p0 = element("p");
			p0.textContent = "Terrain between the two altitudes stays clear; terrain above and below is dimmed.";
			t3 = space();
			ul0 = element("ul");
			ul0.innerHTML = `<li>Drag the slider ends, or type into the number fields (10 m steps).</li> <li>The top position, 8 000 m+, means no upper limit.</li>`;
			t7 = space();
			h31 = element("h3");
			h31.textContent = "Typical uses";
			t9 = space();
			ul1 = element("ul");
			ul1.innerHTML = `<li>The elevation band of an avalanche problem from the bulletin.</li> <li>Terrain above a forecast snow line or below a cloud base.</li> <li>Altitudes for acclimatisation or a hut-to-hut route.</li>`;
			t15 = space();
			h32 = element("h3");
			h32.textContent = "Terrain data";
			t17 = space();
			p1 = element("p");
			p1.textContent = "Heights come from a global elevation model with about 90 m resolution. Narrow ridges, couloirs and small summits are smoothed, so the edge of the mask can be off by tens of metres in steep terrain.";
			attr(h30, "class", "svelte-1ulk0qa");
			attr(p0, "class", "svelte-1ulk0qa");
			attr(ul0, "class", "svelte-1ulk0qa");
			attr(h31, "class", "svelte-1ulk0qa");
			attr(ul1, "class", "svelte-1ulk0qa");
			attr(h32, "class", "svelte-1ulk0qa");
			attr(p1, "class", "help__last svelte-1ulk0qa");
		},
		m(target, anchor) {
			insert(target, h30, anchor);
			insert(target, t1, anchor);
			insert(target, p0, anchor);
			insert(target, t3, anchor);
			insert(target, ul0, anchor);
			insert(target, t7, anchor);
			insert(target, h31, anchor);
			insert(target, t9, anchor);
			insert(target, ul1, anchor);
			insert(target, t15, anchor);
			insert(target, h32, anchor);
			insert(target, t17, anchor);
			insert(target, p1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(h30);
				detach(t1);
				detach(p0);
				detach(t3);
				detach(ul0);
				detach(t7);
				detach(h31);
				detach(t9);
				detach(ul1);
				detach(t15);
				detach(h32);
				detach(t17);
				detach(p1);
			}
		}
	};
}

// (45:37) 
function create_if_block_1(ctx) {
	let h30;
	let t1;
	let p0;
	let t3;
	let ul0;
	let t9;
	let h31;
	let t11;
	let p1;
	let t17;
	let h32;
	let t20;
	let p2;
	let t22;
	let svg;
	let path0;
	let path1;
	let text0;
	let t23;
	let text1;
	let t24;
	let text2;
	let t25;
	let t26;
	let ul1;
	let t32;
	let p3;
	let t34;
	let p4;

	return {
		c() {
			h30 = element("h3");
			h30.textContent = "Temperature layer";
			t1 = space();
			p0 = element("p");
			p0.textContent = "Adds aggregation features to Windy's temperature layer. It works only with the temperature at the surface; on other layers the tool pauses.";
			t3 = space();
			ul0 = element("ul");
			ul0.innerHTML = `<li><b class="svelte-1ulk0qa">Instant:</b> Windy&#39;s temperature at the timeline time.</li> <li><b class="svelte-1ulk0qa">Min / Max:</b> the lowest or highest temperature over a time window. Windy&#39;s timeline turns into a range selector: drag the window and set its length.</li>`;
			t9 = space();
			h31 = element("h3");
			h31.textContent = "How Min and Max are found";
			t11 = space();
			p1 = element("p");
			p1.innerHTML = `Only the model&#39;s own forecast steps are compared; nothing is interpolated in time. The true peak usually falls between two steps, so Max reads a little low and Min a little high: a few tenths of a degree with 3-hourly steps, up to about 1–2 °C with 6-hourly steps. The status line shows how many steps were used and how far apart they are. Click the map: the picker shows the value with <i>Max</i> or <i>Min</i>, and when it occurs.`;
			t17 = space();
			h32 = element("h3");
			h32.innerHTML = `Lapse rate correction <span class="help__aside svelte-1ulk0qa">(off by default)</span>`;
			t20 = space();
			p2 = element("p");
			p2.textContent = "The model's temperature belongs to its smoothed ground, often hundreds of metres above real valleys and below real summits. The correction moves it to the real terrain height, so valleys and ridges show up in the colours.";
			t22 = space();
			svg = svg_element("svg");
			path0 = svg_element("path");
			path1 = svg_element("path");
			text0 = svg_element("text");
			t23 = text("model ground (smoothed)");
			text1 = svg_element("text");
			t24 = text("summit: colder than the model says");
			text2 = svg_element("text");
			t25 = text("valley: usually warmer");
			t26 = space();
			ul1 = element("ul");
			ul1.innerHTML = `<li>Above the model ground it uses the model&#39;s own temperatures higher up in the air.</li> <li>Below it, it starts from the model&#39;s own surface temperature and blends into the free air over the first 300 m; deeper down it follows the free air at the standard rate (6.5 °C per km).</li> <li>With Min / Max, every forecast step is corrected first, then the extreme is taken. The picker also shows the height the value is for.</li>`;
			t32 = space();
			p3 = element("p");
			p3.textContent = "It's an estimate. Summits get the temperature of the free air at their height, not of a sunlit or frosty surface. Cold air pooling in valleys on clear nights is not in the model, so deep valleys can come out several degrees too warm, and on sunny mornings under warm air aloft they can look warmer than they are.";
			t34 = space();
			p4 = element("p");
			p4.textContent = "Not available with every model. It downloads several extra files per forecast step.";
			attr(h30, "class", "svelte-1ulk0qa");
			attr(p0, "class", "svelte-1ulk0qa");
			attr(ul0, "class", "svelte-1ulk0qa");
			attr(h31, "class", "svelte-1ulk0qa");
			attr(p1, "class", "svelte-1ulk0qa");
			attr(h32, "class", "svelte-1ulk0qa");
			attr(p2, "class", "help__before-figure svelte-1ulk0qa");
			attr(path0, "d", "M0 120 L50 100 L90 40 L120 22 L150 50 L200 110 L240 135 L280 112 L330 60 L370 30 L410 58 L480 90 L480 160 L0 160 Z");
			attr(path0, "fill", "#8a9ba6");
			attr(path1, "d", "M0 95 L100 80 L200 88 L300 82 L400 70 L480 80");
			attr(path1, "fill", "none");
			attr(path1, "stroke", "#5ec8f2");
			attr(path1, "stroke-width", "2");
			attr(path1, "stroke-dasharray", "6 4");
			attr(text0, "x", "6");
			attr(text0, "y", "72");
			attr(text0, "font-size", "12");
			attr(text0, "fill", "#5ec8f2");
			attr(text1, "x", "130");
			attr(text1, "y", "18");
			attr(text1, "font-size", "12");
			attr(text1, "fill", "#ffffff");
			attr(text2, "x", "180");
			attr(text2, "y", "152");
			attr(text2, "font-size", "12");
			attr(text2, "fill", "#1b1b1b");
			attr(svg, "class", "help__figure svelte-1ulk0qa");
			attr(svg, "role", "img");
			attr(svg, "aria-label", "A real summit lies above the smoothed model ground and comes out colder; a real valley lies below it and comes out warmer.");
			attr(svg, "width", "100%");
			attr(svg, "viewBox", "0 0 480 160");
			attr(ul1, "class", "svelte-1ulk0qa");
			attr(p3, "class", "help__tight svelte-1ulk0qa");
			attr(p4, "class", "help__last help__hint svelte-1ulk0qa");
		},
		m(target, anchor) {
			insert(target, h30, anchor);
			insert(target, t1, anchor);
			insert(target, p0, anchor);
			insert(target, t3, anchor);
			insert(target, ul0, anchor);
			insert(target, t9, anchor);
			insert(target, h31, anchor);
			insert(target, t11, anchor);
			insert(target, p1, anchor);
			insert(target, t17, anchor);
			insert(target, h32, anchor);
			insert(target, t20, anchor);
			insert(target, p2, anchor);
			insert(target, t22, anchor);
			insert(target, svg, anchor);
			append(svg, path0);
			append(svg, path1);
			append(svg, text0);
			append(text0, t23);
			append(svg, text1);
			append(text1, t24);
			append(svg, text2);
			append(text2, t25);
			insert(target, t26, anchor);
			insert(target, ul1, anchor);
			insert(target, t32, anchor);
			insert(target, p3, anchor);
			insert(target, t34, anchor);
			insert(target, p4, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(h30);
				detach(t1);
				detach(p0);
				detach(t3);
				detach(ul0);
				detach(t9);
				detach(h31);
				detach(t11);
				detach(p1);
				detach(t17);
				detach(h32);
				detach(t20);
				detach(p2);
				detach(t22);
				detach(svg);
				detach(t26);
				detach(ul1);
				detach(t32);
				detach(p3);
				detach(t34);
				detach(p4);
			}
		}
	};
}

// (24:12) {#if tab === 'about'}
function create_if_block$1(ctx) {
	let p0;
	let t1;
	let div0;
	let button0;
	let t5;
	let button1;
	let t9;
	let button2;
	let t13;
	let p1;
	let t15;
	let div1;
	let b3;
	let t17;
	let button3;
	let mounted;
	let dispose;

	return {
		c() {
			p0 = element("p");
			p0.textContent = "A set of tools for planning in the mountains: get more from Windy's temperature layer, dim the terrain you can rule out.";
			t1 = space();
			div0 = element("div");
			button0 = element("button");
			button0.innerHTML = `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#e8846a" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" class="svelte-1ulk0qa"><path d="M12 4 a2.5 2.5 0 0 1 5 0 v12 a5 5 0 1 1 -5 0 Z"></path><line x1="14.5" y1="10" x2="14.5" y2="19"></line></svg> <span><b class="svelte-1ulk0qa">TEMP · Temperature layer</b><br/>The lowest or highest temperature over a time window, optionally adjusted to the real terrain altitude.</span>`;
			t5 = space();
			button1 = element("button");
			button1.innerHTML = `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#f0a81c" stroke-width="1.8" aria-hidden="true" class="svelte-1ulk0qa"><path d="M2 23 L10 9 L15 16 L19 11 L26 23 Z" stroke-linejoin="round"></path><line x1="2" y1="14" x2="26" y2="14" stroke-dasharray="3 2"></line></svg> <span><b class="svelte-1ulk0qa">MASK · Elevation</b><br/>Terrain between two altitudes stays clear; everything else is dimmed. Doesn&#39;t depend on the forecast.</span>`;
			t9 = space();
			button2 = element("button");
			button2.innerHTML = `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#5ec8f2" stroke-width="1.8" aria-hidden="true" class="svelte-1ulk0qa"><path d="M14 3 L14 25 M5 8 L23 20 M23 8 L5 20" stroke-linecap="round"></path></svg> <span><b class="svelte-1ulk0qa">MASK · Isotherm</b><br/>Terrain where the forecast air is at or below 0 °C stays clear: at one time, or over a time window (where it stayed frozen, where it froze at least once).</span>`;
			t13 = space();
			p1 = element("p");
			p1.textContent = "Both masks work on top of any Windy layer. Everything follows the forecast model selected in Windy.";
			t15 = space();
			div1 = element("div");
			b3 = element("b");
			b3.textContent = "A planning aid, not a safety tool.";
			t17 = text(" It knows nothing about snow cover, avalanche danger or ground conditions, and it shows model forecasts, not measurements.\n                    ");
			button3 = element("button");
			button3.textContent = "Read the limits";
			attr(p0, "class", "help__lead svelte-1ulk0qa");
			attr(button0, "class", "help__card svelte-1ulk0qa");
			attr(button1, "class", "help__card svelte-1ulk0qa");
			attr(button2, "class", "help__card svelte-1ulk0qa");
			attr(div0, "class", "help__cards svelte-1ulk0qa");
			attr(p1, "class", "help__hint svelte-1ulk0qa");
			attr(b3, "class", "svelte-1ulk0qa");
			attr(button3, "class", "help__link svelte-1ulk0qa");
			attr(div1, "class", "help__note svelte-1ulk0qa");
		},
		m(target, anchor) {
			insert(target, p0, anchor);
			insert(target, t1, anchor);
			insert(target, div0, anchor);
			append(div0, button0);
			append(div0, t5);
			append(div0, button1);
			append(div0, t9);
			append(div0, button2);
			insert(target, t13, anchor);
			insert(target, p1, anchor);
			insert(target, t15, anchor);
			insert(target, div1, anchor);
			append(div1, b3);
			append(div1, t17);
			append(div1, button3);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*click_handler_1*/ ctx[15]),
					listen(button1, "click", /*click_handler_2*/ ctx[16]),
					listen(button2, "click", /*click_handler_3*/ ctx[17]),
					listen(button3, "click", /*click_handler_4*/ ctx[18])
				];

				mounted = true;
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(p0);
				detach(t1);
				detach(div0);
				detach(t13);
				detach(p1);
				detach(t15);
				detach(div1);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

function create_fragment$1(ctx) {
	let div4;
	let t0;
	let div3;
	let div0;
	let span1;
	let t3;
	let span2;
	let t6;
	let button;
	let t8;
	let div1;
	let t9;
	let div2;
	let mounted;
	let dispose;
	let if_block0 = !/*compact*/ ctx[5] && create_if_block_4(ctx);
	let each_value = ensure_array_like(/*TABS*/ ctx[4]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$1(get_each_context$1(ctx, each_value, i));
	}

	function select_block_type(ctx, dirty) {
		if (/*tab*/ ctx[0] === 'about') return create_if_block$1;
		if (/*tab*/ ctx[0] === 'temp') return create_if_block_1;
		if (/*tab*/ ctx[0] === 'elevation') return create_if_block_2;
		if (/*tab*/ ctx[0] === 'isotherm') return create_if_block_3;
		return create_else_block;
	}

	let current_block_type = select_block_type(ctx);
	let if_block1 = current_block_type(ctx);

	return {
		c() {
			div4 = element("div");
			if (if_block0) if_block0.c();
			t0 = space();
			div3 = element("div");
			div0 = element("div");
			span1 = element("span");
			span1.innerHTML = `<span class="help__titleicon svelte-1ulk0qa">🏔</span> Alpine planner`;
			t3 = space();
			span2 = element("span");
			span2.textContent = `v${config.version}`;
			t6 = space();
			button = element("button");
			button.textContent = "×";
			t8 = space();
			div1 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t9 = space();
			div2 = element("div");
			if_block1.c();
			attr(span1, "class", "help__title svelte-1ulk0qa");
			attr(span2, "class", "help__version svelte-1ulk0qa");
			attr(button, "class", "help__close svelte-1ulk0qa");
			attr(button, "aria-label", "Close");
			attr(div0, "class", "help__header svelte-1ulk0qa");
			attr(div1, "class", "switch switch--background help__tabs svelte-1ulk0qa");
			attr(div1, "role", "tablist");
			attr(div2, "class", "help__content svelte-1ulk0qa");
			attr(div3, "class", "help__box svelte-1ulk0qa");
			attr(div3, "role", "dialog");
			attr(div3, "aria-modal", "true");
			attr(div3, "aria-label", "About Alpine planner");
			attr(div4, "class", "help svelte-1ulk0qa");
			toggle_class(div4, "compact", /*compact*/ ctx[5]);
		},
		m(target, anchor) {
			insert(target, div4, anchor);
			if (if_block0) if_block0.m(div4, null);
			append(div4, t0);
			append(div4, div3);
			append(div3, div0);
			append(div0, span1);
			append(div0, t3);
			append(div0, span2);
			append(div0, t6);
			append(div0, button);
			/*button_binding*/ ctx[13](button);
			append(div3, t8);
			append(div3, div1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}

			append(div3, t9);
			append(div3, div2);
			if_block1.m(div2, null);
			/*div2_binding*/ ctx[19](div2);
			/*div3_binding*/ ctx[20](div3);

			if (!mounted) {
				dispose = [
					listen(button, "click", /*close*/ ctx[8]),
					action_destroyer(portal.call(null, div4)),
					listen(div4, "keydown", /*onKeydown*/ ctx[11]),
					listen(div4, "mousedown", /*stop*/ ctx[7]),
					listen(div4, "touchstart", /*stop*/ ctx[7]),
					listen(div4, "pointerdown", /*stop*/ ctx[7]),
					listen(div4, "click", /*stop*/ ctx[7]),
					listen(div4, "wheel", /*stop*/ ctx[7]),
					listen(div4, "contextmenu", /*stop*/ ctx[7])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (!/*compact*/ ctx[5]) if_block0.p(ctx, dirty);

			if (dirty & /*tab, TABS, setTab, onTabKeydown*/ 1553) {
				each_value = ensure_array_like(/*TABS*/ ctx[4]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$1(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(div2, null);
				}
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div4);
			}

			if (if_block0) if_block0.d();
			/*button_binding*/ ctx[13](null);
			destroy_each(each_blocks, detaching);
			if_block1.d();
			/*div2_binding*/ ctx[19](null);
			/*div3_binding*/ ctx[20](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

function portal(node) {
	document.body.appendChild(node);
	return { destroy: () => node.remove() };
}

function instance$1($$self, $$props, $$invalidate) {
	let { startTab = 'about' } = $$props;

	const TABS = [
		{ id: 'about', label: 'About' },
		{ id: 'temp', label: 'Temp' },
		{ id: 'elevation', label: 'Elevation' },
		{ id: 'isotherm', label: 'Isotherm' },
		{ id: 'limits', label: 'Limits' }
	];

	const compact = isMobile;
	const uid = `ap-help-${Math.random().toString(36).slice(2, 8)}`;
	const dispatch = createEventDispatcher();
	let tab = startTab;
	let box;
	let content;
	let closeButton;
	const stop = e => e.stopPropagation();

	function close() {
		dispatch('close');
	}

	function setTab(next) {
		$$invalidate(0, tab = next);

		if (content) {
			$$invalidate(2, content.scrollTop = 0, content);
		}
	}

	async function onTabKeydown(e) {
		if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
			return;
		}

		const i = TABS.findIndex(t => t.id === tab);
		setTab(TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length].id);
		await tick();
		box.querySelector('[role="tab"][aria-selected="true"]')?.focus();
	}

	function onKeydown(e) {
		e.stopPropagation();

		if (e.key !== 'Tab') {
			return;
		}

		const focusable = [...box.querySelectorAll('button:not([tabindex="-1"])')];
		const first = focusable[0];
		const last = focusable[focusable.length - 1];

		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		}
	}

	function onWindowKeydown(e) {
		if (e.key === 'Escape') {
			e.stopPropagation();
			e.preventDefault();
			close();
		}
	}

	onMount(() => {
		window.addEventListener('keydown', onWindowKeydown, true);
		closeButton.focus();
	});

	onDestroy(() => {
		window.removeEventListener('keydown', onWindowKeydown, true);
	});

	function button_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			closeButton = $$value;
			$$invalidate(3, closeButton);
		});
	}

	const click_handler = t => setTab(t.id);
	const click_handler_1 = () => setTab('temp');
	const click_handler_2 = () => setTab('elevation');
	const click_handler_3 = () => setTab('isotherm');
	const click_handler_4 = () => setTab('limits');

	function div2_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			content = $$value;
			$$invalidate(2, content);
		});
	}

	function div3_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			box = $$value;
			$$invalidate(1, box);
		});
	}

	$$self.$$set = $$props => {
		if ('startTab' in $$props) $$invalidate(12, startTab = $$props.startTab);
	};

	return [
		tab,
		box,
		content,
		closeButton,
		TABS,
		compact,
		uid,
		stop,
		close,
		setTab,
		onTabKeydown,
		onKeydown,
		startTab,
		button_binding,
		click_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		div2_binding,
		div3_binding
	];
}

class HelpModal extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$1, create_fragment$1, safe_not_equal, { startTab: 12 }, add_css$1);
	}
}

// The plugin's remembered state: one object under one localStorage key. The user's values (elevation range, offset)
// are always kept; the activity (tool, modes, correction, isotherm window) only if saved less than STATE_FRESH_MS ago,
// otherwise the plugin opens in its defaults. Every field is validated on its own: an invalid one falls back to its
// default without discarding the rest. Pure apart from loadState / saveState; unit-tested (pluginState.test.ts).
const STATE_KEY = 'windy-plugin-alpine-planner:state';
const STATE_FRESH_MS = 60 * 60 * 1000;
// Written by earlier versions (the mask settings, the tool tab): not migrated, removed once the new state is saved.
const OLD_KEYS = [
    'windy-plugin-alpine-planner:v1',
    'windy-plugin-alpine-planner:tool'
];
const TOOLS = [
    'temp',
    'mask'
];
const TEMP_MODES = [
    'instant',
    'min',
    'max'
];
const MASK_MODES = [
    'off',
    'elevation',
    'freezing'
];
const ISO_MODES = [
    'instant',
    'min',
    'max',
    'both'
];
const defaultActivity = ()=>({
        tool: 'temp',
        temp: {
            mode: 'instant',
            correction: false
        },
        mask: {
            mode: 'off',
            isoMode: 'instant',
            isoCorrection: false,
            isoWindow: null
        }
    });
const fields = (v)=>v !== null && typeof v === 'object' ? v : {};
const oneOf = (v, allowed, fallback)=>allowed.includes(v) ? v : fallback;
const bool = (v)=>typeof v === 'boolean' ? v : false;
// A number within [min, max], rounded to the step; otherwise null.
const stepped = (v, min, max, step)=>typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max ? Math.round(v / step) * step : null;
function restoreValues(raw) {
    const v = fields(raw);
    const from = stepped(v.from, MIN_ELEVATION, MAX_ELEVATION - MIN_RANGE_GAP, ELEVATION_STEP) ?? DEFAULT_FROM;
    const to = stepped(v.to, MIN_ELEVATION + MIN_RANGE_GAP, MAX_ELEVATION, ELEVATION_STEP) ?? DEFAULT_TO;
    // Two valid bounds that break the gap rule together: the default range
    const range = to - from >= MIN_RANGE_GAP ? {
        from,
        to
    } : {
        from: DEFAULT_FROM,
        to: DEFAULT_TO
    };
    return {
        ...range,
        offset: stepped(v.offset, MIN_OFFSET, MAX_OFFSET, OFFSET_STEP) ?? DEFAULT_OFFSET
    };
}
function restoreWindow(raw) {
    const { start, end, clipped } = fields(raw);
    return typeof start === 'number' && typeof end === 'number' && Number.isFinite(start) && Number.isFinite(end) && end >= start ? {
        start,
        end,
        clipped: bool(clipped)
    } : null;
}
function restoreActivity(raw) {
    const a = fields(raw);
    const temp = fields(a.temp);
    const mask = fields(a.mask);
    return {
        tool: oneOf(a.tool, TOOLS, 'temp'),
        temp: {
            mode: oneOf(temp.mode, TEMP_MODES, 'instant'),
            correction: bool(temp.correction)
        },
        mask: {
            mode: oneOf(mask.mode, MASK_MODES, 'off'),
            isoMode: oneOf(mask.isoMode, ISO_MODES, 'instant'),
            isoCorrection: bool(mask.isoCorrection),
            isoWindow: restoreWindow(mask.isoWindow)
        }
    };
}
// The stored text (null: nothing stored) → the state to open with.
function restoreState(raw, now) {
    let parsed = null;
    try {
        parsed = raw === null ? null : JSON.parse(raw);
    } catch  {
    // corrupt: the defaults
    }
    const s = fields(parsed);
    if (s.v !== 1) {
        return {
            values: restoreValues(null),
            activity: defaultActivity()
        };
    }
    const age = typeof s.savedAt === 'number' ? now - s.savedAt : NaN;
    const fresh = age >= 0 && age < STATE_FRESH_MS; // a savedAt in the future is stale
    return {
        values: restoreValues(s.values),
        activity: fresh ? restoreActivity(s.activity) : defaultActivity()
    };
}
const serializeState = ({ values, activity }, now)=>JSON.stringify({
        v: 1,
        savedAt: now,
        values,
        activity
    });
// --- Storage: unavailable storage means the defaults and no saving, never an error ---
function loadState(now) {
    let raw = null;
    try {
        raw = localStorage.getItem(STATE_KEY);
    } catch  {
    // unavailable
    }
    return restoreState(raw, now);
}
function saveState(state, now) {
    try {
        localStorage.setItem(STATE_KEY, serializeState(state, now));
        OLD_KEYS.forEach((key)=>localStorage.removeItem(key));
    } catch  {
    // unavailable or full
    }
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1ejudnu", ".alpine-planner.svelte-1ejudnu.svelte-1ejudnu{box-sizing:border-box;width:100%;height:calc(200px - 1em)}.alpine-planner--touch.svelte-1ejudnu.svelte-1ejudnu{height:auto;padding:0 3px}.alpine-planner__top.svelte-1ejudnu.svelte-1ejudnu{display:flex;align-items:center;gap:4px;height:28px}.alpine-planner--touch.svelte-1ejudnu .alpine-planner__top.svelte-1ejudnu{height:auto}.alpine-planner__tabs.svelte-1ejudnu.svelte-1ejudnu{display:flex;flex:1 1 auto;min-width:0}.alpine-planner__tab.svelte-1ejudnu.svelte-1ejudnu{flex:1 1 auto;justify-content:flex-start;min-width:0;height:24px;padding:0 6px;border:0;font:inherit;font-size:12px;white-space:nowrap}.alpine-planner__tab.svelte-1ejudnu.svelte-1ejudnu:not(.selected){background:none}.alpine-planner--touch.svelte-1ejudnu .alpine-planner__tab.svelte-1ejudnu{flex:1 1 0;flex-direction:column;align-items:flex-start;justify-content:center;height:34px;padding:1px 12px;font-size:13px}.alpine-planner__caption.svelte-1ejudnu.svelte-1ejudnu{flex:0 0 auto;margin-right:5px;padding:1px 4px 0;border-radius:3px;background:rgba(255, 255, 255, 0.18);font-size:9px;font-weight:700;letter-spacing:0.06em;line-height:13px}.selected.svelte-1ejudnu .alpine-planner__caption.svelte-1ejudnu{background:rgba(0, 0, 0, 0.28)}.alpine-planner--touch.svelte-1ejudnu .alpine-planner__caption.svelte-1ejudnu{margin:0;padding:0;background:none;color:#b5b5b5;font-size:9.5px}.alpine-planner--touch.svelte-1ejudnu .selected .alpine-planner__caption.svelte-1ejudnu{color:rgba(255, 255, 255, 0.8)}.alpine-planner__summary.svelte-1ejudnu.svelte-1ejudnu{min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis}.alpine-planner__info.svelte-1ejudnu.svelte-1ejudnu{display:flex;flex:0 0 22px;align-items:center;justify-content:center;height:24px;padding:0;border:0;border-radius:50%;background:none;color:#c9c9c9;cursor:pointer}.alpine-planner__info.svelte-1ejudnu.svelte-1ejudnu:hover,.alpine-planner__info.svelte-1ejudnu.svelte-1ejudnu:focus-visible{color:var(--color-text-primary)}.alpine-planner--touch.svelte-1ejudnu .alpine-planner__info.svelte-1ejudnu{flex-basis:36px;height:36px}.alpine-planner__body.svelte-1ejudnu.svelte-1ejudnu{margin-right:-30px}.alpine-planner--touch.svelte-1ejudnu .alpine-planner__body.svelte-1ejudnu{margin-right:0}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[29] = list[i];
	return child_ctx;
}

// (5:12) {#each TOOLS as t}
function create_each_block(ctx) {
	let button;
	let span0;
	let t1;
	let span1;

	let t2_value = (/*t*/ ctx[29].id === 'temp'
	? /*tempSummary*/ ctx[2]
	: /*maskSummary*/ ctx[3]) + "";

	let t2;
	let t3;
	let button_aria_selected_value;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[11](/*t*/ ctx[29]);
	}

	return {
		c() {
			button = element("button");
			span0 = element("span");
			span0.textContent = `${/*t*/ ctx[29].caption}`;
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			attr(span0, "class", "alpine-planner__caption svelte-1ejudnu");
			attr(span1, "class", "alpine-planner__summary svelte-1ejudnu");
			attr(button, "type", "button");
			attr(button, "class", "switch__item alpine-planner__tab svelte-1ejudnu");
			attr(button, "role", "tab");
			attr(button, "aria-selected", button_aria_selected_value = /*state*/ ctx[0].activity.tool === /*t*/ ctx[29].id);
			toggle_class(button, "selected", /*state*/ ctx[0].activity.tool === /*t*/ ctx[29].id);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(button, t1);
			append(button, span1);
			append(span1, t2);
			append(button, t3);

			if (!mounted) {
				dispose = listen(button, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*tempSummary, maskSummary*/ 12 && t2_value !== (t2_value = (/*t*/ ctx[29].id === 'temp'
			? /*tempSummary*/ ctx[2]
			: /*maskSummary*/ ctx[3]) + "")) set_data(t2, t2_value);

			if (dirty[0] & /*state*/ 1 && button_aria_selected_value !== (button_aria_selected_value = /*state*/ ctx[0].activity.tool === /*t*/ ctx[29].id)) {
				attr(button, "aria-selected", button_aria_selected_value);
			}

			if (dirty[0] & /*state, TOOLS*/ 65) {
				toggle_class(button, "selected", /*state*/ ctx[0].activity.tool === /*t*/ ctx[29].id);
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

// (37:4) {#if helpOpen}
function create_if_block(ctx) {
	let helpmodal;
	let current;

	helpmodal = new HelpModal({
			props: {
				startTab: /*state*/ ctx[0].activity.tool === 'temp'
				? 'temp'
				: /*HELP_TAB*/ ctx[7][/*state*/ ctx[0].activity.mask.mode]
			}
		});

	helpmodal.$on("close", /*closeHelp*/ ctx[9]);

	return {
		c() {
			create_component(helpmodal.$$.fragment);
		},
		m(target, anchor) {
			mount_component(helpmodal, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const helpmodal_changes = {};

			if (dirty[0] & /*state*/ 1) helpmodal_changes.startTab = /*state*/ ctx[0].activity.tool === 'temp'
			? 'temp'
			: /*HELP_TAB*/ ctx[7][/*state*/ ctx[0].activity.mask.mode];

			helpmodal.$set(helpmodal_changes);
		},
		i(local) {
			if (current) return;
			transition_in(helpmodal.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(helpmodal.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(helpmodal, detaching);
		}
	};
}

function create_fragment(ctx) {
	let section;
	let div0;
	let nav;
	let t0;
	let button;
	let t1;
	let div3;
	let div1;
	let forecastlayerpanel;
	let updating_mode;
	let updating_correction;
	let updating_summary;
	let div1_hidden_value;
	let t2;
	let div2;
	let elevationmaskpanel;
	let updating_mode_1;
	let updating_isoMode;
	let updating_lapseCorrection;
	let updating_isoWindow;
	let updating_from;
	let updating_to;
	let updating_offset;
	let updating_summary_1;
	let div2_hidden_value;
	let t3;
	let current;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(/*TOOLS*/ ctx[6]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	function forecastlayerpanel_mode_binding(value) {
		/*forecastlayerpanel_mode_binding*/ ctx[14](value);
	}

	function forecastlayerpanel_correction_binding(value) {
		/*forecastlayerpanel_correction_binding*/ ctx[15](value);
	}

	function forecastlayerpanel_summary_binding(value) {
		/*forecastlayerpanel_summary_binding*/ ctx[16](value);
	}

	let forecastlayerpanel_props = {};

	if (/*state*/ ctx[0].activity.temp.mode !== void 0) {
		forecastlayerpanel_props.mode = /*state*/ ctx[0].activity.temp.mode;
	}

	if (/*state*/ ctx[0].activity.temp.correction !== void 0) {
		forecastlayerpanel_props.correction = /*state*/ ctx[0].activity.temp.correction;
	}

	if (/*tempSummary*/ ctx[2] !== void 0) {
		forecastlayerpanel_props.summary = /*tempSummary*/ ctx[2];
	}

	forecastlayerpanel = new ForecastLayerPanel({ props: forecastlayerpanel_props });
	binding_callbacks.push(() => bind(forecastlayerpanel, 'mode', forecastlayerpanel_mode_binding));
	binding_callbacks.push(() => bind(forecastlayerpanel, 'correction', forecastlayerpanel_correction_binding));
	binding_callbacks.push(() => bind(forecastlayerpanel, 'summary', forecastlayerpanel_summary_binding));

	function elevationmaskpanel_mode_binding(value) {
		/*elevationmaskpanel_mode_binding*/ ctx[17](value);
	}

	function elevationmaskpanel_isoMode_binding(value) {
		/*elevationmaskpanel_isoMode_binding*/ ctx[18](value);
	}

	function elevationmaskpanel_lapseCorrection_binding(value) {
		/*elevationmaskpanel_lapseCorrection_binding*/ ctx[19](value);
	}

	function elevationmaskpanel_isoWindow_binding(value) {
		/*elevationmaskpanel_isoWindow_binding*/ ctx[20](value);
	}

	function elevationmaskpanel_from_binding(value) {
		/*elevationmaskpanel_from_binding*/ ctx[21](value);
	}

	function elevationmaskpanel_to_binding(value) {
		/*elevationmaskpanel_to_binding*/ ctx[22](value);
	}

	function elevationmaskpanel_offset_binding(value) {
		/*elevationmaskpanel_offset_binding*/ ctx[23](value);
	}

	function elevationmaskpanel_summary_binding(value) {
		/*elevationmaskpanel_summary_binding*/ ctx[24](value);
	}

	let elevationmaskpanel_props = {
		active: /*state*/ ctx[0].activity.tool === 'mask'
	};

	if (/*state*/ ctx[0].activity.mask.mode !== void 0) {
		elevationmaskpanel_props.mode = /*state*/ ctx[0].activity.mask.mode;
	}

	if (/*state*/ ctx[0].activity.mask.isoMode !== void 0) {
		elevationmaskpanel_props.isoMode = /*state*/ ctx[0].activity.mask.isoMode;
	}

	if (/*state*/ ctx[0].activity.mask.isoCorrection !== void 0) {
		elevationmaskpanel_props.lapseCorrection = /*state*/ ctx[0].activity.mask.isoCorrection;
	}

	if (/*state*/ ctx[0].activity.mask.isoWindow !== void 0) {
		elevationmaskpanel_props.isoWindow = /*state*/ ctx[0].activity.mask.isoWindow;
	}

	if (/*state*/ ctx[0].values.from !== void 0) {
		elevationmaskpanel_props.from = /*state*/ ctx[0].values.from;
	}

	if (/*state*/ ctx[0].values.to !== void 0) {
		elevationmaskpanel_props.to = /*state*/ ctx[0].values.to;
	}

	if (/*state*/ ctx[0].values.offset !== void 0) {
		elevationmaskpanel_props.offset = /*state*/ ctx[0].values.offset;
	}

	if (/*maskSummary*/ ctx[3] !== void 0) {
		elevationmaskpanel_props.summary = /*maskSummary*/ ctx[3];
	}

	elevationmaskpanel = new ElevationMaskPanel({ props: elevationmaskpanel_props });
	binding_callbacks.push(() => bind(elevationmaskpanel, 'mode', elevationmaskpanel_mode_binding));
	binding_callbacks.push(() => bind(elevationmaskpanel, 'isoMode', elevationmaskpanel_isoMode_binding));
	binding_callbacks.push(() => bind(elevationmaskpanel, 'lapseCorrection', elevationmaskpanel_lapseCorrection_binding));
	binding_callbacks.push(() => bind(elevationmaskpanel, 'isoWindow', elevationmaskpanel_isoWindow_binding));
	binding_callbacks.push(() => bind(elevationmaskpanel, 'from', elevationmaskpanel_from_binding));
	binding_callbacks.push(() => bind(elevationmaskpanel, 'to', elevationmaskpanel_to_binding));
	binding_callbacks.push(() => bind(elevationmaskpanel, 'offset', elevationmaskpanel_offset_binding));
	binding_callbacks.push(() => bind(elevationmaskpanel, 'summary', elevationmaskpanel_summary_binding));
	let if_block = /*helpOpen*/ ctx[4] && create_if_block(ctx);

	return {
		c() {
			section = element("section");
			div0 = element("div");
			nav = element("nav");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t0 = space();
			button = element("button");
			button.innerHTML = `<svg width="${isMobileOrTablet ? 22 : 17}" height="${isMobileOrTablet ? 22 : 17}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"></circle><line x1="12" y1="11" x2="12" y2="17"></line><line x1="12" y1="7.5" x2="12" y2="7.6"></line></svg>`;
			t1 = space();
			div3 = element("div");
			div1 = element("div");
			create_component(forecastlayerpanel.$$.fragment);
			t2 = space();
			div2 = element("div");
			create_component(elevationmaskpanel.$$.fragment);
			t3 = space();
			if (if_block) if_block.c();
			attr(nav, "class", "switch switch--background alpine-planner__tabs svelte-1ejudnu");
			attr(nav, "role", "tablist");
			attr(nav, "aria-label", "Tools");
			attr(button, "class", "alpine-planner__info svelte-1ejudnu");
			attr(button, "aria-label", "About Alpine planner");
			attr(div0, "class", "alpine-planner__top svelte-1ejudnu");
			div1.hidden = div1_hidden_value = /*state*/ ctx[0].activity.tool !== 'temp';
			div2.hidden = div2_hidden_value = /*state*/ ctx[0].activity.tool !== 'mask';
			attr(div3, "class", "alpine-planner__body svelte-1ejudnu");
			attr(section, "class", "alpine-planner svelte-1ejudnu");
			toggle_class(section, "alpine-planner--touch", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, div0);
			append(div0, nav);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(nav, null);
				}
			}

			append(div0, t0);
			append(div0, button);
			/*button_binding*/ ctx[12](button);
			append(section, t1);
			append(section, div3);
			append(div3, div1);
			mount_component(forecastlayerpanel, div1, null);
			append(div3, t2);
			append(div3, div2);
			mount_component(elevationmaskpanel, div2, null);
			append(section, t3);
			if (if_block) if_block.m(section, null);
			/*section_binding*/ ctx[25](section);
			current = true;

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_1*/ ctx[13]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*state, TOOLS, setTool, tempSummary, maskSummary*/ 333) {
				each_value = ensure_array_like(/*TOOLS*/ ctx[6]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(nav, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			const forecastlayerpanel_changes = {};

			if (!updating_mode && dirty[0] & /*state*/ 1) {
				updating_mode = true;
				forecastlayerpanel_changes.mode = /*state*/ ctx[0].activity.temp.mode;
				add_flush_callback(() => updating_mode = false);
			}

			if (!updating_correction && dirty[0] & /*state*/ 1) {
				updating_correction = true;
				forecastlayerpanel_changes.correction = /*state*/ ctx[0].activity.temp.correction;
				add_flush_callback(() => updating_correction = false);
			}

			if (!updating_summary && dirty[0] & /*tempSummary*/ 4) {
				updating_summary = true;
				forecastlayerpanel_changes.summary = /*tempSummary*/ ctx[2];
				add_flush_callback(() => updating_summary = false);
			}

			forecastlayerpanel.$set(forecastlayerpanel_changes);

			if (!current || dirty[0] & /*state*/ 1 && div1_hidden_value !== (div1_hidden_value = /*state*/ ctx[0].activity.tool !== 'temp')) {
				div1.hidden = div1_hidden_value;
			}

			const elevationmaskpanel_changes = {};
			if (dirty[0] & /*state*/ 1) elevationmaskpanel_changes.active = /*state*/ ctx[0].activity.tool === 'mask';

			if (!updating_mode_1 && dirty[0] & /*state*/ 1) {
				updating_mode_1 = true;
				elevationmaskpanel_changes.mode = /*state*/ ctx[0].activity.mask.mode;
				add_flush_callback(() => updating_mode_1 = false);
			}

			if (!updating_isoMode && dirty[0] & /*state*/ 1) {
				updating_isoMode = true;
				elevationmaskpanel_changes.isoMode = /*state*/ ctx[0].activity.mask.isoMode;
				add_flush_callback(() => updating_isoMode = false);
			}

			if (!updating_lapseCorrection && dirty[0] & /*state*/ 1) {
				updating_lapseCorrection = true;
				elevationmaskpanel_changes.lapseCorrection = /*state*/ ctx[0].activity.mask.isoCorrection;
				add_flush_callback(() => updating_lapseCorrection = false);
			}

			if (!updating_isoWindow && dirty[0] & /*state*/ 1) {
				updating_isoWindow = true;
				elevationmaskpanel_changes.isoWindow = /*state*/ ctx[0].activity.mask.isoWindow;
				add_flush_callback(() => updating_isoWindow = false);
			}

			if (!updating_from && dirty[0] & /*state*/ 1) {
				updating_from = true;
				elevationmaskpanel_changes.from = /*state*/ ctx[0].values.from;
				add_flush_callback(() => updating_from = false);
			}

			if (!updating_to && dirty[0] & /*state*/ 1) {
				updating_to = true;
				elevationmaskpanel_changes.to = /*state*/ ctx[0].values.to;
				add_flush_callback(() => updating_to = false);
			}

			if (!updating_offset && dirty[0] & /*state*/ 1) {
				updating_offset = true;
				elevationmaskpanel_changes.offset = /*state*/ ctx[0].values.offset;
				add_flush_callback(() => updating_offset = false);
			}

			if (!updating_summary_1 && dirty[0] & /*maskSummary*/ 8) {
				updating_summary_1 = true;
				elevationmaskpanel_changes.summary = /*maskSummary*/ ctx[3];
				add_flush_callback(() => updating_summary_1 = false);
			}

			elevationmaskpanel.$set(elevationmaskpanel_changes);

			if (!current || dirty[0] & /*state*/ 1 && div2_hidden_value !== (div2_hidden_value = /*state*/ ctx[0].activity.tool !== 'mask')) {
				div2.hidden = div2_hidden_value;
			}

			if (/*helpOpen*/ ctx[4]) {
				if (if_block) {
					if_block.p(ctx, dirty);

					if (dirty[0] & /*helpOpen*/ 16) {
						transition_in(if_block, 1);
					}
				} else {
					if_block = create_if_block(ctx);
					if_block.c();
					transition_in(if_block, 1);
					if_block.m(section, null);
				}
			} else if (if_block) {
				group_outros();

				transition_out(if_block, 1, 1, () => {
					if_block = null;
				});

				check_outros();
			}
		},
		i(local) {
			if (current) return;
			transition_in(forecastlayerpanel.$$.fragment, local);
			transition_in(elevationmaskpanel.$$.fragment, local);
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(forecastlayerpanel.$$.fragment, local);
			transition_out(elevationmaskpanel.$$.fragment, local);
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			destroy_each(each_blocks, detaching);
			/*button_binding*/ ctx[12](null);
			destroy_component(forecastlayerpanel);
			destroy_component(elevationmaskpanel);
			if (if_block) if_block.d();
			/*section_binding*/ ctx[25](null);
			mounted = false;
			dispose();
		}
	};
}

const SAVE_DEBOUNCE_MS = 300;

function instance($$self, $$props, $$invalidate) {
	const TOOLS = [{ id: 'temp', caption: 'TEMP' }, { id: 'mask', caption: 'MASK' }];

	const HELP_TAB = {
		off: 'about',
		elevation: 'elevation',
		freezing: 'isotherm'
	};

	let state = loadState(Date.now());
	let saveTimer;
	let root;
	const removeTestApi = installTestApi(() => state, () => root);

	function save() {
		clearTimeout(saveTimer);
		saveState(state, Date.now());
	}

	const onVisibilityChange = () => {
		if (document.visibilityState === 'hidden') {
			save();
		}
	};

	onMount(() => {
		document.addEventListener('visibilitychange', onVisibilityChange);
		window.addEventListener('pagehide', save);
	});

	onDestroy(() => {
		document.removeEventListener('visibilitychange', onVisibilityChange);
		window.removeEventListener('pagehide', save);
		save();
		removeTestApi();
	});

	let tempSummary = '';
	let maskSummary = '';
	let helpOpen = false;
	let infoButton;

	function setTool(next) {
		$$invalidate(0, state.activity.tool = next, state);
	}

	async function closeHelp() {
		$$invalidate(4, helpOpen = false);
		await tick();
		infoButton?.focus();
	}

	const click_handler = t => setTool(t.id);

	function button_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			infoButton = $$value;
			$$invalidate(5, infoButton);
		});
	}

	const click_handler_1 = () => $$invalidate(4, helpOpen = true);

	function forecastlayerpanel_mode_binding(value) {
		if ($$self.$$.not_equal(state.activity.temp.mode, value)) {
			state.activity.temp.mode = value;
			$$invalidate(0, state);
		}
	}

	function forecastlayerpanel_correction_binding(value) {
		if ($$self.$$.not_equal(state.activity.temp.correction, value)) {
			state.activity.temp.correction = value;
			$$invalidate(0, state);
		}
	}

	function forecastlayerpanel_summary_binding(value) {
		tempSummary = value;
		$$invalidate(2, tempSummary);
	}

	function elevationmaskpanel_mode_binding(value) {
		if ($$self.$$.not_equal(state.activity.mask.mode, value)) {
			state.activity.mask.mode = value;
			$$invalidate(0, state);
		}
	}

	function elevationmaskpanel_isoMode_binding(value) {
		if ($$self.$$.not_equal(state.activity.mask.isoMode, value)) {
			state.activity.mask.isoMode = value;
			$$invalidate(0, state);
		}
	}

	function elevationmaskpanel_lapseCorrection_binding(value) {
		if ($$self.$$.not_equal(state.activity.mask.isoCorrection, value)) {
			state.activity.mask.isoCorrection = value;
			$$invalidate(0, state);
		}
	}

	function elevationmaskpanel_isoWindow_binding(value) {
		if ($$self.$$.not_equal(state.activity.mask.isoWindow, value)) {
			state.activity.mask.isoWindow = value;
			$$invalidate(0, state);
		}
	}

	function elevationmaskpanel_from_binding(value) {
		if ($$self.$$.not_equal(state.values.from, value)) {
			state.values.from = value;
			$$invalidate(0, state);
		}
	}

	function elevationmaskpanel_to_binding(value) {
		if ($$self.$$.not_equal(state.values.to, value)) {
			state.values.to = value;
			$$invalidate(0, state);
		}
	}

	function elevationmaskpanel_offset_binding(value) {
		if ($$self.$$.not_equal(state.values.offset, value)) {
			state.values.offset = value;
			$$invalidate(0, state);
		}
	}

	function elevationmaskpanel_summary_binding(value) {
		maskSummary = value;
		$$invalidate(3, maskSummary);
	}

	function section_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			root = $$value;
			$$invalidate(1, root);
		});
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*state, saveTimer*/ 1025) {
			{
				clearTimeout(saveTimer);
				$$invalidate(10, saveTimer = setTimeout(save, SAVE_DEBOUNCE_MS));
			}
		}
	};

	return [
		state,
		root,
		tempSummary,
		maskSummary,
		helpOpen,
		infoButton,
		TOOLS,
		HELP_TAB,
		setTool,
		closeHelp,
		saveTimer,
		click_handler,
		button_binding,
		click_handler_1,
		forecastlayerpanel_mode_binding,
		forecastlayerpanel_correction_binding,
		forecastlayerpanel_summary_binding,
		elevationmaskpanel_mode_binding,
		elevationmaskpanel_isoMode_binding,
		elevationmaskpanel_lapseCorrection_binding,
		elevationmaskpanel_isoWindow_binding,
		elevationmaskpanel_from_binding,
		elevationmaskpanel_to_binding,
		elevationmaskpanel_offset_binding,
		elevationmaskpanel_summary_binding,
		section_binding
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, {}, add_css, [-1, -1]);
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
