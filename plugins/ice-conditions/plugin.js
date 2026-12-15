const __pluginConfig =  {
  "name": "windy-plugin-ice-conditions",
  "version": "1.0.25",
  "icon": "🧊",
  "title": "Ice climbing conditions",
  "description": "Meteorological ice potential for ice climbing: score, likely ice type, today’s conditions, weather bulletin and avalanche indicator, from Open-Meteo data. FR/EN.",
  "author": "Julien Gustin",
  "repository": "https://github.com/Julien-Gustin/windy-plugin-ice-conditions",
  "desktopUI": "rhpane",
  "mobileUI": "small",
  "routerPath": "/ice-conditions/:lat?/:lon?",
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "private": false,
  "built": 1797187965703,
  "builtReadable": "2026-12-13T18:52:45.703Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map, centerMap, markers } from '@windy/map';
const { map, centerMap, markers } = W.map;

// transformCode: import { register, singleclick, release } from '@windy/singleclick';
const { register, singleclick, release } = W.singleclick;

// transformCode: import { getGPSlocation, getMyLatestPos } from '@windy/geolocation';
const { getGPSlocation, getMyLatestPos } = W.geolocation;

// transformCode: import { isMobile } from '@windy/rootScope';
const { isMobile } = W.rootScope;

// transformCode: import { setUrl } from '@windy/location';
const { setUrl } = W.location;

// transformCode: import { HttpError } from '@windy/errors';
const { HttpError } = W.errors;

// transformCode: import { put, get } from '@windy/http';
const { put, get } = W.http;

// transformCode: import { isLoggedInPromise, getUserId } from '@windy/user';
const { isLoggedInPromise, getUserId } = W.user;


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

function null_to_empty(value) {
	return value == null ? '' : value;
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

// keyed each functions:

/** @returns {void} */
function destroy_block(block, lookup) {
	block.d(1);
	lookup.delete(block.key);
}

/** @returns {any[]} */
function update_keyed_each(
	old_blocks,
	dirty,
	get_key,
	dynamic,
	ctx,
	list,
	lookup,
	node,
	destroy,
	create_each_block,
	next,
	get_context
) {
	let o = old_blocks.length;
	let n = list.length;
	let i = o;
	const old_indexes = {};
	while (i--) old_indexes[old_blocks[i].key] = i;
	const new_blocks = [];
	const new_lookup = new Map();
	const deltas = new Map();
	const updates = [];
	i = n;
	while (i--) {
		const child_ctx = get_context(ctx, list, i);
		const key = get_key(child_ctx);
		let block = lookup.get(key);
		if (!block) {
			block = create_each_block(key, child_ctx);
			block.c();
		} else {
			// defer updates until all the DOM shuffling is done
			updates.push(() => block.p(child_ctx, dirty));
		}
		new_lookup.set(key, (new_blocks[i] = block));
		if (key in old_indexes) deltas.set(key, Math.abs(i - old_indexes[key]));
	}
	const will_move = new Set();
	const did_move = new Set();
	/** @returns {void} */
	function insert(block) {
		transition_in(block, 1);
		block.m(node, next);
		lookup.set(block.key, block);
		next = block.first;
		n--;
	}
	while (o && n) {
		const new_block = new_blocks[n - 1];
		const old_block = old_blocks[o - 1];
		const new_key = new_block.key;
		const old_key = old_block.key;
		if (new_block === old_block) {
			// do nothing
			next = new_block.first;
			o--;
			n--;
		} else if (!new_lookup.has(old_key)) {
			// remove old block
			destroy(old_block, lookup);
			o--;
		} else if (!lookup.has(new_key) || will_move.has(new_key)) {
			insert(new_block);
		} else if (did_move.has(old_key)) {
			o--;
		} else if (deltas.get(new_key) > deltas.get(old_key)) {
			did_move.add(new_key);
			insert(new_block);
		} else {
			will_move.add(old_key);
			o--;
		}
	}
	while (o--) {
		const old_block = old_blocks[o];
		if (!new_lookup.has(old_block.key)) destroy(old_block, lookup);
	}
	while (n) insert(new_blocks[n - 1]);
	run_all(updates);
	return new_blocks;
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

/**
 * Svelte action for the phone layout: moves the plugin out of Windy's container into <body>, where our CSS
 * places it as a sheet fixed to the bottom of the screen.
 *
 * Why: Windy's phone container ('small') has a fixed height and clips its content, and on narrow tablets
 * its desktop pane covers the map. Outside of it, the sheet can be small (map usable) or fill the whole
 * screen. Windy's container is made see-through meanwhile, and everything is put back on destroy.
 */ function floatSheet(node, enabled) {
    if (!enabled) return {};
    const saved = [];
    for(let el = node.parentElement; el && el !== document.body; el = el.parentElement){
        saved.push([
            el,
            el.style.cssText
        ]);
        el.style.background = 'transparent';
        el.style.boxShadow = 'none';
        el.style.pointerEvents = 'none';
    }
    document.body.appendChild(node);
    return {
        destroy () {
            node.remove();
            saved.forEach(([el, css])=>el.style.cssText = css);
        }
    };
}

const fall = (name, grade)=>`${name} WI${grade}`;
const COGNE = {
    id: 'cogne-wi2-4',
    favorites: [
        {
            name: 'Cogne · Lillaz village',
            lat: 45.5955,
            lon: 7.3985,
            site: {
                altitude: 1600,
                aspect: 'S'
            },
            routes: [
                fall('Cascade de Lillaz', '3+'),
                fall('Taverona', '3'),
                fall('Gulliver', '3+')
            ]
        },
        {
            name: 'Cogne · Valeille rive gauche (bas)',
            lat: 45.568,
            lon: 7.382,
            site: {
                altitude: 1750,
                aspect: 'E'
            },
            routes: [
                fall('Tuborg', '4'),
                fall('Il Mistomane', '4'),
                fall('Chandelle Levure', '2'),
                fall('Fenilia', '2'),
                fall('Per un amico', '3'),
                fall('Vertigine di porcellana', '4'),
                fall('Traffic', '3+'),
                fall('Gran Val', '3'),
                fall('Vello di cinghiale', '3'),
                fall('Pagine di gloria', '3'),
                fall('Isabella', '2')
            ]
        },
        {
            name: 'Cogne · Valeille rive gauche (haut)',
            lat: 45.5375,
            lon: 7.378,
            site: {
                altitude: 2100,
                aspect: 'E'
            },
            routes: [
                fall('Gianduiotto by night', '3+'),
                fall('Pareri contrastanti', '4'),
                fall('La risposta', '4'),
                fall('Anick', '4'),
                fall('Athna', '4'),
                fall('Equilibri solari', '3+'),
                fall('Sottigliezze vetrate', '4'),
                fall('Coco Chanel', '4'),
                fall('Baltica', '4'),
                fall('Budello di mambo', '4'),
                fall('Ala di gelo', '4'),
                fall('Frigida', '3')
            ]
        },
        {
            name: 'Cogne · Valeille rive droite (Loie)',
            lat: 45.5854,
            lon: 7.4063,
            site: {
                altitude: 1700,
                aspect: 'W'
            },
            routes: [
                fall('Hard ice in the rock', '4'),
                fall('Pattinaggio artistico', '3'),
                fall('Negative feeling', '4'),
                fall('Tutto relativo', '4'),
                fall('Cristal Giusi', '3'),
                fall('Eau des cristaux', '4'),
                fall('Lillaz gully', '4'),
                fall('Ibex gully', '4'),
                fall('Loie', '3'),
                fall('Prima', '2')
            ]
        },
        {
            name: 'Cogne · Valeille (alpage 1892)',
            lat: 45.5532,
            lon: 7.4039,
            site: {
                altitude: 1950,
                aspect: 'W'
            },
            routes: [
                fall('Arolla', '2'),
                fall('Les piolets disparus', '2')
            ]
        },
        {
            name: 'Cogne · Valeille fond (Arolla)',
            lat: 45.5284,
            lon: 7.3966,
            site: {
                altitude: 2300,
                aspect: 'none'
            },
            routes: [
                fall('Ricomincio da cento', '3'),
                fall('Dai che ce la fai', '2'),
                fall('La storia finita', '2'),
                fall('La clessidra dei Celsius', '3'),
                fall('Ayve Dzalaie', '2'),
                fall('100 gelato di stagione', '2'),
                fall('Il grande Calimero', '4'),
                fall('Grazie Albino', '2'),
                fall('Piccola Lella', '2')
            ]
        },
        {
            name: 'Cogne · Valnontey Leutta',
            lat: 45.582,
            lon: 7.332,
            site: {
                altitude: 1700,
                aspect: 'E'
            },
            routes: [
                fall('Lauson', '3'),
                fall('Ingegneria', '3+'),
                fall('Thoule', '3+'),
                fall('Thoulette', '4')
            ]
        },
        {
            name: 'Cogne · Valnontey Pra-Su-Pia – Vermiana',
            lat: 45.5728,
            lon: 7.326,
            site: {
                altitude: 1750,
                aspect: 'E'
            },
            routes: [
                fall('Non finisce mai', '2+'),
                fall('Crollo di un mito', '3'),
                fall('Valmiana', '3'),
                fall('Vivi gully', '3'),
                fall('Sentiero dei Trol', '3'),
                fall('Vivivoom', '3')
            ]
        },
        {
            name: 'Cogne · Valnontey Grand Val',
            lat: 45.557,
            lon: 7.324,
            site: {
                altitude: 1800,
                aspect: 'E'
            },
            routes: [
                fall('Benedetto virus', '3'),
                fall('Gran Val', '3+'),
                fall('Ghost gully (≈ 2400 m)', '3+')
            ]
        },
        {
            name: 'Cogne · Valnontey Money',
            lat: 45.546,
            lon: 7.325,
            site: {
                altitude: 1800,
                aspect: 'W'
            },
            routes: [
                fall('Dedica per Sara', '2+'),
                fall('Voglia di tenerezza', '3'),
                fall('Sweet Valentina', '3+'),
                fall('Rassegnazione', '3'),
                fall('Pazienza', '2'),
                fall('Coupé Money', '3+'),
                fall('Mistiria', '3'),
                fall('Fallo di Plutone', '3+'),
                fall('Fiumana di Money', '2+'),
                fall('Flash estivo', '3'),
                fall('Colonato centrale', '3+'),
                fall('Acheronte', '3+')
            ]
        },
        {
            name: 'Cogne · Valnontey Patri',
            lat: 45.553,
            lon: 7.332,
            site: {
                altitude: 2000,
                aspect: 'W'
            },
            routes: [
                fall('Patri classica', '4')
            ]
        },
        {
            name: 'Cogne · Valnontey Grèndzetta',
            lat: 45.58,
            lon: 7.3412,
            site: {
                altitude: 1800,
                aspect: 'W'
            },
            routes: [
                fall('Era glaciale', '4'),
                fall('Era mio padre', '4')
            ]
        },
        {
            name: 'Cogne · Grauson',
            lat: 45.6288,
            lon: 7.377,
            site: {
                altitude: 2200,
                aspect: 'W'
            },
            routes: [
                fall('Hey Joe', '4'),
                fall('Oceano polare', '3')
            ]
        },
        {
            name: 'Cogne · Urtier (Bardoney)',
            lat: 45.5973,
            lon: 7.4292,
            site: {
                altitude: 2300,
                aspect: 'W'
            },
            routes: [
                fall('Cascata di Bardoney', '3')
            ]
        },
        {
            name: 'Cogne · Lacrime per Carla',
            lat: 45.629,
            lon: 7.3253,
            site: {
                altitude: 1500,
                aspect: 'N'
            },
            routes: [
                fall('Lacrime per Carla', '3')
            ]
        },
        {
            name: 'Cogne · Parto gemellare',
            lat: 45.6083,
            lon: 7.3559,
            site: {
                altitude: null,
                aspect: 'none'
            },
            routes: [
                fall('Parto gemellare', '4')
            ]
        }
    ]
};
const PRESETS = [
    COGNE
];
/**
 * The data with every preset not applied yet added to the favourites (ids are stable, so a preset never
 * duplicates), or null when there is nothing to add.
 */ function withPresets(data, presets = PRESETS) {
    const todo = presets.filter((p)=>!data.presets.includes(p.id));
    if (!todo.length) return null;
    const ids = new Set(data.favorites.map((f)=>f.id));
    const added = todo.flatMap((p)=>p.favorites.map((f, i)=>({
                ...f,
                id: `${p.id}-${i}`
            })).filter((f)=>!ids.has(f.id)));
    return {
        ...data,
        favorites: [
            ...data.favorites,
            ...added
        ],
        presets: [
            ...data.presets,
            ...todo.map((p)=>p.id)
        ]
    };
}

const config = {
    name: 'windy-plugin-ice-conditions',
    version: '1.0.25'};

const en = {
    app: {
        locale: 'en-GB',
        title: 'Ice climbing conditions',
        days: [
            'Today',
            'Tomorrow'
        ],
        pickHint: 'Click the map, search a place or use your position ◎.',
        loading: 'Loading…',
        refresh: 'Refresh',
        noData: 'n/a',
        levels: [
            'Very unfavourable',
            'Unfavourable',
            'Fairly favourable',
            'Favourable'
        ],
        source: 'Modelled Open-Meteo data (not station observations).'
    },
    errors: {
        network: 'Weather service unreachable (3 tries). Check your connection and try again.',
        rate: 'Open-Meteo request limit reached (free service). Wait, or add an API key at the bottom of the panel.',
        retry: 'Retrying automatically in {s} s…',
        coords: 'Invalid coordinates.',
        data: 'Weather data unavailable or incomplete.',
        apiKey: 'Open-Meteo API key refused (unknown, expired or over plan). Fix or remove it at the bottom of the panel.'
    },
    apiKey: {
        title: 'Open-Meteo API key',
        info: 'Optional. Without a key, the plugin uses Open-Meteo’s free service (non-commercial use): its limits count per internet connection, so each user has their own.\nA key (paid plan, open-meteo.com/en/pricing) lifts these limits. It stays on this device and is sent only to Open-Meteo.',
        placeholder: 'Paste the key',
        save: 'Save',
        remove: 'Remove the key',
        none: 'none: free service',
        active: 'key saved on this device'
    },
    settings: {
        pastDays: 'Past days',
        forecastDays: 'Forecast days',
        model: 'Weather model',
        modelUsed: 'Model used',
        auto: 'auto',
        elevation: 'Elevation',
        mapLayer: 'Map layer: ice score',
        mapLegend: 'red < 25 · orange < 50 · yellow < 75 · green ≥ 75',
        mapZoom: 'Zoom in further to analyse an area.',
        mapMoved: 'Map moved: analyse the visible area.',
        mapAnalyse: 'Analyse this area',
        mapLoading: 'Computing layer…',
        mapError: 'Layer unavailable (network).',
        mapLimit: 'Request limit reached: wait a minute.',
        mapResolution: 'resolution ≈ {v} km',
        models: {
            auto: 'Auto (best model for the spot)',
            best_match: 'Open-Meteo (default)',
            meteoswiss_icon_ch1: 'MeteoSwiss ICON-CH1 (~1 km, Alps)',
            meteofrance_arome_france: 'Météo-France AROME (~1.3 km)',
            icon_d2: 'DWD ICON-D2 (~2 km)',
            ecmwf_ifs: 'ECMWF IFS (~9 km)',
            icon_seamless: 'DWD ICON (seamless)',
            gfs_seamless: 'NOAA GFS (~13 km)'
        }
    },
    score: {
        title: 'Meteorological ice potential',
        formation: 'Formation',
        preservation: 'Preservation',
        thawRisk: 'Thaw risk',
        confidence: 'Data confidence',
        info: {
            overall: 'Weighted mean: 35 % formation + 35 % preservation + 30 % (100 − thaw), then adjusted by ice type (drastic cooling −25 and capped at 40, progressive −8, intense cold −10, sorbet capped at 75, no ice 5), capped by the decision aid (bail 20, warning 45) and reduced by 5 per “consider” point. A weather index: it does not measure ice safety.',
            formation: 'Cold accumulated over the last 30 days, whatever range is displayed. Waterfall ice grows with the cumulative negative temperature (“freezing potential”, Montagnat et al. 2010), fast at first then more and more slowly (Gauthier et al. 2013; Stefan’s law: thickness ∝ √freezing degree days). Net freezing potential = day-by-day balance: a day at −4 °C adds 4, a day at +3 °C removes 3 (a thaw erases cold). Out of 100: 60 pts from √(potential ÷ 150 °C·d), 30 pts for consecutive freezing days (5 = max), 10 pts for clear, calm, cold nights (the ice then cools below the air).',
            preservation: 'Melt to come over today and the next 2 days, with the degree-day model of glaciology (Hock 2003): melt is proportional to the sum of degrees above 0 °C (positive degree-days, PDD). A few hours at +0.2 °C barely count, an afternoon at +8 °C a lot. Score = 100 × e^(−PDD ÷ 2): 1 °C·d → 61, 2 → 37, 4 → 14.',
            thaw: 'Higher = worse. Melt already suffered or under way: positive degree-days of the last 2 days and today. Risk = 100 × (1 − e^(−PDD ÷ 2)). Minimum imposed by some ice types (rain, prolonged mild spell…).',
            confidence: 'Share of model hours with a valid temperature. Modelled data, not measured on site.'
        },
        explain: {
            yours: 'Your calculation',
            overall: 'Score = {base}/100 = 0.35 × {F} + 0.35 × {P} + 0.30 × (100 − {T}){adjust}',
            overallCap: ' ; capped at {cap}',
            overallPenalty: ' ; −{pen} (consider points)',
            formation: 'Formation = {total}/100\n• Net freezing potential over {days} d: {fp} °C·d → √({fp} ÷ {full}) → {fddPts}/60 pts\n• Consecutive freezing days: {consec} → {consecPts}/30 pts\n• {radiative}',
            radiativeOn: 'Clear, calm, cold nights: {share} % → {pts}/10 pts',
            radiativeOff: 'Clear nights: no data (other points rescaled)',
            preservation: 'Preservation = {total}/100\n• Positive degree-days over {days} d: {pdd} °C·d\n• 100 × e^(−{pdd} ÷ {scale}) = {total}',
            thaw: 'Thaw risk = {total}/100\n• Positive degree-days over {days} d: {pdd} °C·d\n• 100 × (1 − e^(−{pdd} ÷ {scale})){floor}',
            thawFloor: '\n• Minimum imposed by the ice type'
        }
    },
    today: {
        title: [
            'Today’s conditions',
            'Tomorrow’s conditions'
        ],
        none: 'No data for this day.',
        info: 'The weather for you, over daylight hours: 100 minus penalties. Rain −15 pts/mm (max 50). Falling snow: 1/5/15 cm → −10/20/30. Wind (gusts count ¾): 25/39/62 km/h → −5/15/35 (Beaufort 6 and 8). Wind chill (Environment Canada index): −20/−28/−40 °C → −5/20/40; frostbite within 10-30 min from −28, within 5-10 min from −40. Above 0 °C it drips: −5 pts/°C (max 25). Overcast ≥ 90 %: −5. The state of the ice is in the ice score and the ice type.',
        factors: {
            rain: 'Rain: {v} mm',
            snow: 'Falling snow: {v} cm',
            wind: 'Max wind: {v} km/h',
            chill: 'Coldest wind chill: {v} °C',
            melt: 'Maximum: {v} °C',
            overcast: 'Cloud cover: {v} %'
        }
    },
    days: {
        title: 'Day by day',
        info: 'Min / max temperature, rain, snow and max wind (gusts in brackets, arrow = where the wind blows to) for each day shown. Past days are greyed; values in red deserve attention.',
        temp: 'min / max',
        depth: 'Model snow depth: {v} cm',
        compass: [
            'N',
            'NE',
            'E',
            'SE',
            'S',
            'SW',
            'W',
            'NW'
        ]
    },
    iceType: {
        title: 'Likely ice type',
        note: 'Inferred from the weather (hypothesis): confirm on site.',
        cooling: {
            drastic: 'Drastic fall of {v} °C in {h} h ({when}), down to {end} °C',
            progressive: 'Progressive fall of {v} °C over {n} d ({when}), down to {end} °C',
            past: 'on {date}',
            future: 'forecast for {date}'
        },
        types: {
            'insufficient-data': {
                icon: '❔',
                name: 'Undetermined',
                desc: 'Not enough data to estimate the ice type.'
            },
            'no-ice': {
                icon: '🌡️',
                name: 'No ice (melted)',
                desc: 'Well above 0 °C, even at night: the ice has melted or cannot form.'
            },
            'rain-wash': {
                icon: '🌧️',
                name: 'Rain-washed ice',
                desc: 'Rain runs over and under the ice: it detaches, thins and can collapse.'
            },
            'prolonged-thaw': {
                icon: '💧',
                name: 'Detached / washed ice',
                desc: 'Prolonged mild spell, nights > 0 °C: water detaches the ice from the rock.'
            },
            'freeze-thaw': {
                icon: '🌗',
                name: 'Freeze / thaw ice',
                desc: 'Freezing nights, days > 0 °C: soft and wet by day, harder early morning, losing cohesion day after day.'
            },
            'thaw-incoming': {
                icon: '☀️',
                name: 'Ice about to degrade',
                desc: 'Good ice today, but a thaw is coming: it will soften and detach.'
            },
            'sudden-cooling': {
                icon: '💥',
                name: 'Fragile, stressed ice',
                desc: 'Drastic drop then intense cold: thermal contraction, cracks, ice that bursts. Free-standing columns shorten and may collapse, sometimes under axe strikes.'
            },
            'progressive-cooling': {
                icon: '🔨',
                name: 'Brittle ice (progressive cooling)',
                desc: 'Less critical than a drastic drop, but the ice stays fragile and breaks under axe strikes.'
            },
            'cold-brittle': {
                icon: '🧊',
                name: 'Very cold, glassy, brittle ice',
                desc: 'Intense cold established: hard ice that shatters and dinner-plates.'
            },
            sorbet: {
                icon: '🍧',
                name: '“Sorbet” ice (ductile)',
                desc: 'Stable around 0 °C: the ice deforms. It feels pleasant but remains unreliable.'
            },
            refreezing: {
                icon: '🔄',
                name: 'Recovering ice',
                desc: 'Refreezing after a thaw: the ice regains cohesion if water is still flowing.'
            },
            'snow-covered': {
                icon: '🌨️',
                name: 'Snow-covered ice',
                desc: 'Snow hides the ice: thickness and quality are hard to judge, plus snow load on approach slopes.'
            },
            'dry-ice': {
                icon: '🏜️',
                name: 'Poorly fed / dried-out ice',
                desc: 'Dry cold without precipitation: little water, ice may be thin, hollow or sublimated.'
            },
            'cold-stable': {
                icon: '💎',
                name: 'Dense, stable ice (probably blue)',
                desc: 'Moderate, steady cold: good formation and survival, ice generally dense and well bonded.'
            }
        }
    },
    avalanche: {
        title: 'Avalanche risk (weather indicator)',
        info: 'Indicator 1–4 computed ONLY from model data: fresh snow in 24 h (+1/+2/+3 at 5/15/30 cm), 72 h total ≥ 60 cm (+1), wind ≥ 40 km/h with snow (+1), rain on snow (+2), warming over more than 20 cm of snow (+1). It is NOT the official bulletin.',
        levels: [
            '1 Low',
            '2 Moderate',
            '3 Considerable',
            '4 High'
        ],
        detail: 'Snow 24 h: {s24} cm · 72 h: {s72} cm · max wind: {w} km/h',
        none: 'Unavailable: no snow data for this model.',
        advice: [
            'Little recent snow according to the model.',
            'Moderate loading: stay alert on steep slopes and accumulations.',
            'Fresh snow or wind: beware of approach slopes and gullies above the icefall.',
            'Heavy loading: avoid icefalls exposed to gullies.'
        ],
        rainOnSnow: 'Rain on snow: very unfavourable.',
        link: 'Official avalanche bulletin (EAWS)',
        url: 'https://www.avalanches.org/forecast/'
    },
    chart: {
        title: '2 m temperature (°C)',
        info: 'Grey = history, orange = forecast, dashed blue = 0 °C, dotted = now. Accumulated frost: sum of the degrees below 0 of the daily means (a day at −4 °C counts 4, a day above 0 counts 0). Freezing days: completed days with a negative mean, counted back from yesterday.',
        history: 'History (modelled)',
        forecast: 'Forecast',
        fddPast: 'Accumulated frost · last {n} d',
        fddForecast: 'Forecast frost · today + 2 d',
        freezingDays: 'Freezing days in a row (to yesterday)'
    },
    advice: {
        title: 'Advice',
        info: 'Advice follows the ice type, the attention points of the “Should you go ice climbing?” flowchart (D. DeBruin) and Lacrux’s guidance. Weather says nothing about the real ice.',
        byType: {
            'insufficient-data': 'Check local sources.',
            'no-ice': 'Not worth going: look for a colder area.',
            'rain-wash': 'Avoid, or be extremely cautious: detachment and collapse are possible.',
            'prolonged-thaw': 'Avoid: the ice is likely to detach.',
            'freeze-thaw': 'Start early, before the warming, and leave as soon as the ice softens.',
            'thaw-incoming': 'Start early and watch for deterioration (runoff, noises, cracks).',
            'sudden-cooling': 'Be extremely vigilant: avoid free-standing columns, swing gently.',
            'progressive-cooling': 'Swing gently and protect yourself from flying ice.',
            'cold-brittle': 'Swing gently; helmet and eye protection are a must.',
            sorbet: 'Test every protection carefully.',
            refreezing: 'Check the ice/rock bond before committing.',
            'snow-covered': 'Probe the ice and check the avalanche bulletin.',
            'dry-ice': 'Check the thickness: the ice may be hollow.',
            'cold-stable': 'Favourable context: still check the real state on site.'
        },
        attention: 'Points of attention',
        bail: {
            rain: 'Rain at the climbing site ({v} mm)',
            'overnight-warm': 'Night above 0 °C (min {v} °C)',
            'warm-days': '{v} consecutive days with a max above +3 °C'
        },
        warn: {
            'cold-drop': '{v} °C drop over 3 days: bail if daggers or pillars overhead or on the objective',
            'very-cold': 'Max {v} °C (< −18 °C): bail if the ice is vertical (≥ 80°)'
        },
        consider: {
            brittle: 'Max {v} °C (< −10 °C): brittle ice',
            'snow-depth': 'Modelled snow {v} cm (> 20 cm): check ice thickness',
            'avalanche-precip': '{v} cm of snow in 48 h: avalanche hazard possible',
            'avalanche-wind': 'Snow + wind {v} km/h: wind slabs possible',
            dry: 'Dry cold, no precipitation: the ice may be dried out'
        },
        onSiteTitle: 'Check on site',
        onSite: [
            'Pale grey, detached or “washed” ice: degraded.',
            'Running water, wet rock beside the ice: can collapse over large areas.',
            'Rock visible through clear ice, bluish tint: compact, well-bonded ice.',
            'Hanging columns and cones after a temperature drop: can fall by themselves.',
            'Ice bursts at every swing: brittle, be gentle.'
        ],
        disclaimer: 'Purely meteorological (modelled) index: it does not measure ice thickness, cohesion or climbing safety, and replaces neither the avalanche bulletin nor your judgement on site.',
        credit: 'Inspired by the DeBruin flowchart and Lacrux’s advice (P. von Känel).'
    },
    mobile: {
        layer: 'Score map',
        expand: 'Expand',
        shrink: 'Shrink',
        pick: 'Pick on the map',
        picking: 'Tap the map',
        cancel: 'Cancel',
        hint: 'Tap the map to pick an icefall, or search a place below.',
        ice: 'Ice',
        weather: 'Weather'
    },
    tabs: {
        overview: 'Overview',
        ice: 'Ice',
        weather: 'Weather',
        snow: 'Snow',
        models: 'Models'
    },
    siteBox: {
        title: 'Site settings',
        point: 'grid point altitude',
        aspect: '{a} face'
    },
    search: {
        placeholder: 'Place or coordinates (45.98, 6.93)',
        gps: 'My position',
        none: 'No place found.',
        error: 'Search unavailable.',
        gpsError: 'Position unavailable (allow location access).'
    },
    site: {
        altitude: 'Icefall altitude (m)',
        altitudeHint: 'data point {v} m',
        aspect: 'Aspect',
        aspects: {
            none: '–',
            N: 'N',
            E: 'E',
            S: 'S',
            W: 'W'
        },
        info: 'Corrects the weather of the data point to the icefall: −0.65 °C per 100 m of height (standard atmosphere; a winter inversion can contradict it), and warming of the ice in direct sun on E, S and W faces (+2 to +3 °C under a clear sky, estimate). N face: no sun in winter.',
        shift: 'temperature corrected by {v} °C',
        sun: 'sun on {a} face included'
    },
    favorites: {
        title: 'Favourite icefalls',
        info: 'Synced with your Windy account when you are logged in, otherwise kept in this browser. Each icefall keeps its altitude and aspect. Ranked best first (ice score, then the day’s weather).',
        name: 'Icefall name',
        add: 'Add',
        remove: 'Remove',
        empty: 'No saved icefall.',
        more: 'Show the {n} others',
        less: 'Show less'
    },
    window: {
        title: 'Hour by hour',
        best: 'Window {s} – {e}',
        info: 'Ideal: −10 to +0.5 °C (corrected temperature), no rain; ice stable around 0 °C is ductile and favourable, it becomes brittle below −10 °C (Weiss et al. 2011, J. Glaciol.). Marginal: up to +3 °C (wet ice), below −10 °C, wind ≥ 30 km/h, snow ≥ 1 cm/h, or full sun on ice above −3 °C (direct sun melts the surface, Gauthier et al. 2013). Avoid: rain, above +3 °C, wind ≥ 50 km/h, and cooling of 2 °C/h or more (a cause of collapses in Weiss et al. 2011). Suggested window: longest run of ideal hours (2 h minimum), otherwise marginal ones. Green = ideal, orange = marginal, red = avoid; tap an hour to see its temperature and the cause.',
        hour: '{h}:00',
        temps: '{min} to {max} °C',
        quality: {
            good: 'Ideal conditions',
            fair: 'Marginal conditions',
            none: 'No good window'
        },
        reason: {
            cooling: 'rapid cooling: collapse risk',
            rain: 'rain',
            snow: 'snowfall',
            wind: 'strong wind',
            sun: 'sun on the ice',
            warm: 'above 0 °C: wet ice',
            cold: 'below −10 °C: brittle ice',
            over: 'day over, see Tomorrow'
        },
        legend: {
            good: 'ideal',
            fair: 'marginal',
            bad: 'avoid'
        },
        ok: 'Nothing wrong: between −10 and +0.5 °C, no rain, little wind.',
        wx: {
            rain: '🌧️ {v} mm',
            snow: '❄️ {v} cm',
            wind: '💨 {v} km/h',
            cloud: '☁️ {v} %',
            cooling: '📉 cooling {v} °C/h',
            warming: '📈 warming {v} °C/h'
        }
    },
    compare: {
        title: 'Model comparison',
        info: 'Same computations with other weather models, for the ice potential and the chosen day’s weather. Close scores = reliable forecast; a large spread flags an uncertain situation, often around 0 °C.',
        model: 'Model',
        overall: 'Ice',
        today: 'Weather',
        agreement: 'Agreement',
        spread: 'Spread {v} pts',
        reliability: {
            high: 'Reliable',
            medium: 'Fair',
            low: 'Uncertain'
        },
        loading: 'Comparing…',
        error: 'Comparison unavailable.'
    },
    colors: {
        title: 'Terminology: ice colour',
        items: [
            {
                name: 'Blue',
                dot: '#1e88e5',
                text: 'Dense, low-air ice. In moderate freezing it climbs well and takes solid placements; very cold or glassy blue ice can turn brittle.'
            },
            {
                name: 'White / milky',
                dot: '#eceff1',
                text: 'Trapped air bubbles, snow mixed in or a softened (“rotten”) surface. Softer and weaker: tools go in easily, protection is less reliable.'
            },
            {
                name: 'Clear / glassy',
                dot: '#b3e5fc',
                text: 'Very cold or freshly frozen water. Brittle: it can shatter or “dinner-plate” when struck, especially if thin.'
            },
            {
                name: 'Yellow, brown or black',
                dot: '#a1887f',
                text: 'Dirt, sediment, minerals or debris. Often brittle: it shatters and sends chunks toward the belayer.'
            }
        ]
    }
};

const fr = {
    app: {
        locale: 'fr-FR',
        title: 'Conditions cascade de glace',
        days: [
            'Aujourd’hui',
            'Demain'
        ],
        pickHint: 'Cliquez sur la carte, cherchez un lieu ou utilisez votre position ◎.',
        loading: 'Chargement…',
        refresh: 'Actualiser',
        noData: 'n/d',
        levels: [
            'Très défavorable',
            'Défavorable',
            'Plutôt favorable',
            'Favorable'
        ],
        source: 'Données modélisées Open-Meteo (pas des stations).'
    },
    errors: {
        network: 'Service météo injoignable (3 essais). Vérifiez votre connexion et réessayez.',
        rate: 'Limite de requêtes Open-Meteo atteinte (service gratuit). Patientez, ou ajoutez une clé API en bas du panneau.',
        retry: 'Nouvel essai automatique dans {s} s…',
        coords: 'Coordonnées invalides.',
        data: 'Données météo indisponibles ou incomplètes.',
        apiKey: 'Clé API Open-Meteo refusée (inconnue, expirée ou forfait dépassé). Corrigez-la ou supprimez-la en bas du panneau.'
    },
    apiKey: {
        title: 'Clé API Open-Meteo',
        info: 'Facultatif. Sans clé, le plugin utilise le service gratuit d’Open-Meteo (usage non commercial) : ses limites comptent par connexion internet, chaque utilisateur a donc les siennes.\nUne clé (forfait payant, open-meteo.com/en/pricing) lève ces limites. Elle reste sur cet appareil et n’est envoyée qu’à Open-Meteo.',
        placeholder: 'Coller la clé',
        save: 'Enregistrer',
        remove: 'Supprimer la clé',
        none: 'aucune : service gratuit',
        active: 'clé enregistrée sur cet appareil'
    },
    settings: {
        pastDays: 'Jours passés',
        forecastDays: 'Jours de prévision',
        model: 'Modèle météo',
        modelUsed: 'Modèle utilisé',
        auto: 'auto',
        elevation: 'Altitude',
        mapLayer: 'Couche carte : score glace',
        mapLegend: 'rouge < 25 · orange < 50 · jaune < 75 · vert ≥ 75',
        mapZoom: 'Zoomez davantage pour analyser une zone.',
        mapMoved: 'Carte déplacée : analysez la zone visible.',
        mapAnalyse: 'Analyser cette zone',
        mapLoading: 'Calcul de la couche…',
        mapError: 'Couche indisponible (réseau).',
        mapLimit: 'Limite de requêtes atteinte : patientez une minute.',
        mapResolution: 'résolution ≈ {v} km',
        models: {
            auto: 'Auto (meilleur modèle du lieu)',
            best_match: 'Open-Meteo (par défaut)',
            meteoswiss_icon_ch1: 'MeteoSwiss ICON-CH1 (~1 km, Alpes)',
            meteofrance_arome_france: 'Météo-France AROME (~1,3 km)',
            icon_d2: 'DWD ICON-D2 (~2 km)',
            ecmwf_ifs: 'ECMWF IFS (~9 km)',
            icon_seamless: 'DWD ICON (seamless)',
            gfs_seamless: 'NOAA GFS (~13 km)'
        }
    },
    score: {
        title: 'Potentiel glaciaire météo',
        formation: 'Formation',
        preservation: 'Conservation',
        thawRisk: 'Risque de dégel',
        confidence: 'Fiabilité des données',
        info: {
            overall: 'Moyenne pondérée : 35 % formation + 35 % conservation + 30 % (100 − dégel), puis ajustée selon le type de glace (refroidissement brutal −25 et plafond 40, progressif −8, grand froid −10, sorbet plafonné à 75, pas de glace 5), plafonnée par l’aide à la décision (renoncer 20, avertissement 45) et réduite de 5 par point à considérer. Indice météo : il ne mesure pas la sécurité de la glace.',
            formation: 'Froid accumulé sur les 30 derniers jours, quel que soit l’affichage choisi. Une cascade de glace grossit avec le cumul des températures négatives (« potentiel de gel », Montagnat et al. 2010), vite au début puis de plus en plus lentement (Gauthier et al. 2013 ; loi de Stefan : épaisseur ∝ √degrés-jours de gel). Potentiel de gel net = bilan jour par jour : un jour à −4 °C ajoute 4, un jour à +3 °C retire 3 (un redoux efface du froid). Sur 100 : 60 pts selon √(potentiel ÷ 150 °C·j), 30 pts de jours de gel consécutifs (5 = max), 10 pts de nuits claires, calmes et froides (la glace se refroidit alors plus que l’air).',
            preservation: 'Fonte à venir sur aujourd’hui et les 2 jours suivants, avec le modèle degrés-jours de la glaciologie (Hock 2003) : la fonte est proportionnelle à la somme des degrés au-dessus de 0 °C (degrés-jours positifs, DJP). Quelques heures à +0,2 °C ne comptent presque pas, un après-midi à +8 °C beaucoup. Score = 100 × e^(−DJP ÷ 2) : 1 °C·j → 61, 2 → 37, 4 → 14.',
            thaw: 'Plus haut = pire. Fonte déjà subie ou en cours : degrés-jours positifs des 2 derniers jours et d’aujourd’hui. Risque = 100 × (1 − e^(−DJP ÷ 2)). Minimum imposé par certains types de glace (pluie, redoux prolongé…).',
            confidence: 'Part des heures du modèle avec une température valide. Données modélisées, pas mesurées sur place.'
        },
        explain: {
            yours: 'Votre calcul',
            overall: 'Score = {base}/100 = 0,35 × {F} + 0,35 × {P} + 0,30 × (100 − {T}){adjust}',
            overallCap: ' ; plafonné à {cap}',
            overallPenalty: ' ; −{pen} (points à considérer)',
            formation: 'Formation = {total}/100\n• Potentiel de gel net sur {days} j : {fp} °C·j → √({fp} ÷ {full}) → {fddPts}/60 pts\n• Jours de gel consécutifs : {consec} → {consecPts}/30 pts\n• {radiative}',
            radiativeOn: 'Nuits claires, calmes et froides : {share} % → {pts}/10 pts',
            radiativeOff: 'Nuits claires : pas de données (autres points remis à l’échelle)',
            preservation: 'Conservation = {total}/100\n• Degrés-jours positifs sur {days} j : {pdd} °C·j\n• 100 × e^(−{pdd} ÷ {scale}) = {total}',
            thaw: 'Risque de dégel = {total}/100\n• Degrés-jours positifs sur {days} j : {pdd} °C·j\n• 100 × (1 − e^(−{pdd} ÷ {scale})){floor}',
            thawFloor: '\n• Minimum imposé par le type de glace'
        }
    },
    today: {
        title: [
            'Conditions du jour',
            'Conditions de demain'
        ],
        none: 'Pas de données pour ce jour.',
        info: 'La météo pour vous, sur les heures de jour : 100 moins les pénalités. Pluie −15 pts/mm (max 50). Neige qui tombe : 1/5/15 cm → −10/20/30. Vent (rafales comptées aux ¾) : 25/39/62 km/h → −5/15/35 (Beaufort 6 et 8). Ressenti (indice de refroidissement éolien d’Environnement Canada) : −20/−28/−40 °C → −5/20/40 ; gelures en 10 à 30 min dès −28, en 5 à 10 min dès −40. Au-dessus de 0 °C, ça coule : −5 pts/°C (max 25). Ciel couvert ≥ 90 % : −5. L’état de la glace est dans le score glaciaire et le type de glace.',
        factors: {
            rain: 'Pluie : {v} mm',
            snow: 'Neige qui tombe : {v} cm',
            wind: 'Vent max : {v} km/h',
            chill: 'Ressenti le plus froid : {v} °C',
            melt: 'Maximum : {v} °C',
            overcast: 'Nuages : {v} %'
        }
    },
    days: {
        title: 'Jour par jour',
        info: 'Températures min / max, pluie, neige et vent max (rafales entre parenthèses, flèche = sens du vent) pour chaque jour affiché. Les jours passés sont grisés ; les valeurs en rouge méritent attention.',
        temp: 'min / max',
        depth: 'Hauteur de neige modèle : {v} cm',
        compass: [
            'N',
            'NE',
            'E',
            'SE',
            'S',
            'SO',
            'O',
            'NO'
        ]
    },
    iceType: {
        title: 'Type de glace probable',
        note: 'Déduit de la météo (hypothèse) : à confirmer sur place.',
        cooling: {
            drastic: 'Chute brutale de {v} °C en {h} h ({when}), jusqu’à {end} °C',
            progressive: 'Baisse progressive de {v} °C en {n} j ({when}), jusqu’à {end} °C',
            past: 'le {date}',
            future: 'prévue le {date}'
        },
        types: {
            'insufficient-data': {
                icon: '❔',
                name: 'Indéterminé',
                desc: 'Pas assez de données pour estimer le type de glace.'
            },
            'no-ice': {
                icon: '🌡️',
                name: 'Pas de glace (fondue)',
                desc: 'Bien au-dessus de 0 °C, même la nuit : la glace a fondu ou ne peut pas se former.'
            },
            'rain-wash': {
                icon: '🌧️',
                name: 'Glace lavée par la pluie',
                desc: 'La pluie ruisselle sur et sous la glace : elle se décolle, s’amincit et peut s’effondrer.'
            },
            'prolonged-thaw': {
                icon: '💧',
                name: 'Glace décollée / lavée',
                desc: 'Douceur prolongée, nuits > 0 °C : l’eau décolle la glace du rocher.'
            },
            'freeze-thaw': {
                icon: '🌗',
                name: 'Glace gel / dégel',
                desc: 'Nuits gelées, jours > 0 °C : molle et humide le jour, plus dure au petit matin, elle perd en cohésion de jour en jour.'
            },
            'thaw-incoming': {
                icon: '☀️',
                name: 'Glace bientôt dégradée',
                desc: 'Bonne glace aujourd’hui, mais un redoux arrive : elle va se ramollir et se décoller.'
            },
            'sudden-cooling': {
                icon: '💥',
                name: 'Glace fragile sous contraintes',
                desc: 'Chute brutale puis grand froid : contractions thermiques, fissures, glace qui éclate. Les colonnes libres raccourcissent et peuvent s’effondrer, parfois sous les piolets.'
            },
            'progressive-cooling': {
                icon: '🔨',
                name: 'Glace cassante (refroidissement progressif)',
                desc: 'Moins critique qu’une chute brutale, mais la glace reste fragile et se brise sous les piolets.'
            },
            'cold-brittle': {
                icon: '🧊',
                name: 'Glace très froide, vitreuse et cassante',
                desc: 'Froid intense installé : glace dure qui éclate et part en assiettes.'
            },
            sorbet: {
                icon: '🍧',
                name: 'Glace « sorbet » (ductile)',
                desc: 'Stable autour de 0 °C : la glace se déforme. Elle paraît agréable mais reste peu fiable.'
            },
            refreezing: {
                icon: '🔄',
                name: 'Glace en reconstitution',
                desc: 'Regel après un redoux : la glace regagne en cohésion si l’eau coule encore.'
            },
            'snow-covered': {
                icon: '🌨️',
                name: 'Glace recouverte de neige',
                desc: 'La neige cache la glace : épaisseur et qualité difficiles à juger, charge de neige sur les pentes d’accès.'
            },
            'dry-ice': {
                icon: '🏜️',
                name: 'Glace peu alimentée / asséchée',
                desc: 'Froid sec sans précipitations : peu d’eau, glace potentiellement mince, creuse ou sublimée.'
            },
            'cold-stable': {
                icon: '💎',
                name: 'Glace dense et stable (probablement bleue)',
                desc: 'Froid modéré et régulier : bonne formation et bonne tenue, glace en général dense et bien accrochée.'
            }
        }
    },
    avalanche: {
        title: 'Risque d’avalanche (indicateur météo)',
        info: 'Indicateur 1–4 calculé UNIQUEMENT à partir du modèle : neige fraîche sur 24 h (+1/+2/+3 à 5/15/30 cm), cumul 72 h ≥ 60 cm (+1), vent ≥ 40 km/h avec neige (+1), pluie sur neige (+2), redoux sur plus de 20 cm de neige (+1). Ce n’est PAS le bulletin officiel.',
        levels: [
            '1 Faible',
            '2 Limité',
            '3 Marqué',
            '4 Fort'
        ],
        detail: 'Neige 24 h : {s24} cm · 72 h : {s72} cm · vent max : {w} km/h',
        none: 'Indisponible : pas de données de neige pour ce modèle.',
        advice: [
            'Peu de neige récente d’après le modèle.',
            'Chargement limité : restez attentif aux pentes raides et aux accumulations.',
            'Neige fraîche ou vent : méfiez-vous des pentes d’approche et des couloirs au-dessus de la cascade.',
            'Fort chargement : évitez les cascades exposées aux couloirs.'
        ],
        rainOnSnow: 'Pluie sur neige : très défavorable.',
        link: 'Bulletin officiel d’avalanche (Météo-France)',
        url: 'https://meteofrance.com/meteo-montagne'
    },
    chart: {
        title: 'Température à 2 m (°C)',
        info: 'Gris = historique, orange = prévision, tirets bleus = 0 °C, pointillé = maintenant. Gel cumulé : somme des degrés sous 0 des moyennes journalières (un jour à −4 °C compte 4, un jour au-dessus de 0 compte 0). Jours de gel : journées terminées à moyenne négative, comptées à rebours depuis hier.',
        history: 'Historique (modèle)',
        forecast: 'Prévision',
        fddPast: 'Gel cumulé · {n} derniers j',
        fddForecast: 'Gel prévu · aujourd’hui + 2 j',
        freezingDays: 'Jours de gel d’affilée (jusqu’à hier)'
    },
    advice: {
        title: 'Conseils',
        info: 'Les conseils suivent le type de glace, les points d’attention de l’organigramme « Should you go ice climbing? » (D. DeBruin) et les repères de Lacrux. La météo ne dit rien de la glace réelle.',
        byType: {
            'insufficient-data': 'Consultez des sources locales.',
            'no-ice': 'Inutile d’y aller : cherchez un secteur plus froid.',
            'rain-wash': 'Renoncez, ou soyez extrêmement prudent : décollement et effondrement possibles.',
            'prolonged-thaw': 'Évitez : le décollement de la glace est probable.',
            'freeze-thaw': 'Partez tôt, avant le réchauffement, et quittez la cascade dès qu’elle ramollit.',
            'thaw-incoming': 'Partez tôt et surveillez la dégradation (ruissellement, bruits, fissures).',
            'sudden-cooling': 'Soyez extrêmement vigilant : évitez les colonnes libres, frappez doucement.',
            'progressive-cooling': 'Frappez doucement et protégez-vous des éclats.',
            'cold-brittle': 'Frappez doucement ; casque et lunettes indispensables.',
            sorbet: 'Testez soigneusement chaque protection.',
            refreezing: 'Vérifiez le raccord glace/rocher avant de vous engager.',
            'snow-covered': 'Sondez la glace et consultez le bulletin d’avalanche.',
            'dry-ice': 'Vérifiez l’épaisseur : la glace peut être creuse.',
            'cold-stable': 'Contexte favorable : vérifiez tout de même l’état réel sur place.'
        },
        attention: 'Points d’attention',
        bail: {
            rain: 'Pluie sur le site ({v} mm)',
            'overnight-warm': 'Nuit > 0 °C (minimum {v} °C)',
            'warm-days': '{v} jours de suite avec maximum > +3 °C'
        },
        warn: {
            'cold-drop': 'Chute de {v} °C en 3 jours : renoncez si colonnes ou dagues au-dessus ou sur l’objectif',
            'very-cold': 'Maximum {v} °C (< −18 °C) : renoncez si la glace est verticale (≥ 80°)'
        },
        consider: {
            brittle: 'Maximum {v} °C (< −10 °C) : glace cassante',
            'snow-depth': 'Neige modélisée {v} cm (> 20 cm) : vérifiez l’épaisseur de glace',
            'avalanche-precip': '{v} cm de neige en 48 h : danger d’avalanche possible',
            'avalanche-wind': 'Neige + vent {v} km/h : plaques à vent possibles',
            dry: 'Froid sec sans précipitations : la glace peut être asséchée'
        },
        onSiteTitle: 'À vérifier sur place',
        onSite: [
            'Glace gris pâle, décollée ou « lavée » : dégradée.',
            'Eau qui coule, rocher mouillé à côté : risque d’effondrement sur de grandes zones.',
            'Rocher visible à travers la glace claire, teinte bleutée : glace compacte et bien accrochée.',
            'Colonnes et cônes suspendus après une baisse de température : peuvent tomber seuls.',
            'La glace éclate à chaque coup de piolet : cassante, soyez doux.'
        ],
        disclaimer: 'Indice purement météorologique (modèle) : il ne mesure ni l’épaisseur, ni la cohésion, ni la sécurité de la glace, et ne remplace ni le bulletin d’avalanche ni votre jugement sur place.',
        credit: 'Inspiré de l’organigramme DeBruin et des conseils de Lacrux (P. von Känel).'
    },
    mobile: {
        layer: 'Carte des scores',
        expand: 'Agrandir',
        shrink: 'Réduire',
        pick: 'Choisir sur la carte',
        picking: 'Touchez la carte',
        cancel: 'Annuler',
        hint: 'Touchez la carte pour choisir une cascade, ou cherchez un lieu plus bas.',
        ice: 'Glace',
        weather: 'Météo'
    },
    tabs: {
        overview: 'Aperçu',
        ice: 'Glace',
        weather: 'Météo',
        snow: 'Neige',
        models: 'Modèles'
    },
    siteBox: {
        title: 'Réglages du site',
        point: 'altitude du point',
        aspect: 'face {a}'
    },
    search: {
        placeholder: 'Lieu ou coordonnées (45.98, 6.93)',
        gps: 'Ma position',
        none: 'Aucun lieu trouvé.',
        error: 'Recherche indisponible.',
        gpsError: 'Position indisponible (autorisez la localisation).'
    },
    site: {
        altitude: 'Altitude cascade (m)',
        altitudeHint: 'point météo {v} m',
        aspect: 'Orientation',
        aspects: {
            none: '–',
            N: 'N',
            E: 'E',
            S: 'S',
            W: 'O'
        },
        info: 'Corrige la météo du point vers la cascade : −0,65 °C par 100 m de dénivelé (atmosphère standard ; une inversion hivernale peut la contredire), et réchauffement de la glace au soleil direct sur les faces E, S et O (+2 à +3 °C par ciel clair, estimation). Face N : pas de soleil en hiver.',
        shift: 'température corrigée de {v} °C',
        sun: 'soleil face {a} inclus'
    },
    favorites: {
        title: 'Cascades favorites',
        info: 'Synchronisées avec votre compte Windy si vous êtes connecté, sinon gardées dans ce navigateur. Chaque cascade garde son altitude et son orientation. Classées de la meilleure à la moins bonne (score glace, puis météo du jour).',
        name: 'Nom de la cascade',
        add: 'Ajouter',
        remove: 'Supprimer',
        empty: 'Aucune cascade enregistrée.',
        more: 'Voir les {n} autres',
        less: 'Réduire la liste'
    },
    window: {
        title: 'Heure par heure',
        best: 'Créneau {s} – {e}',
        info: 'Idéal : de −10 à +0,5 °C (température corrigée), sans pluie ; une glace stable autour de 0 °C est ductile et favorable, elle devient cassante sous −10 °C (Weiss et al. 2011, J. Glaciol.). Limite : jusqu’à +3 °C (glace mouillée), sous −10 °C, vent ≥ 30 km/h, neige ≥ 1 cm/h, ou plein soleil sur une glace au-dessus de −3 °C (le soleil direct fait fondre la surface, Gauthier et al. 2013). À éviter : pluie, plus de +3 °C, vent ≥ 50 km/h, et refroidissement de 2 °C/h ou plus (cause d’effondrements selon Weiss et al. 2011). Créneau proposé : plus longue suite d’heures idéales (2 h minimum), sinon limites. Vert = idéal, orange = limite, rouge = à éviter ; touchez une heure pour voir sa température et la cause.',
        hour: '{h} h',
        temps: 'de {min} à {max} °C',
        quality: {
            good: 'Conditions idéales',
            fair: 'Conditions limites',
            none: 'Aucun créneau favorable'
        },
        reason: {
            cooling: 'refroidissement rapide : risque d’effondrement',
            rain: 'pluie',
            snow: 'chutes de neige',
            wind: 'vent fort',
            sun: 'soleil sur la glace',
            warm: 'au-dessus de 0 °C : glace mouillée',
            cold: 'sous −10 °C : glace cassante',
            over: 'journée terminée, voir Demain'
        },
        legend: {
            good: 'idéal',
            fair: 'limite',
            bad: 'à éviter'
        },
        ok: 'Rien à signaler : entre −10 et +0,5 °C, sans pluie, peu de vent.',
        wx: {
            rain: '🌧️ {v} mm',
            snow: '❄️ {v} cm',
            wind: '💨 {v} km/h',
            cloud: '☁️ {v} %',
            cooling: '📉 refroidit de {v} °C/h',
            warming: '📈 se réchauffe de {v} °C/h'
        }
    },
    compare: {
        title: 'Comparaison des modèles',
        info: 'Mêmes calculs avec d’autres modèles météo, pour le potentiel glaciaire et la météo du jour choisi. Des scores proches = prévision fiable ; un fort écart signale une situation incertaine, souvent autour de 0 °C.',
        model: 'Modèle',
        overall: 'Glace',
        today: 'Météo',
        agreement: 'Accord',
        spread: 'Écart {v} pts',
        reliability: {
            high: 'Fiable',
            medium: 'Moyen',
            low: 'Incertain'
        },
        loading: 'Comparaison en cours…',
        error: 'Comparaison indisponible.'
    },
    colors: {
        title: 'Terminologie : couleur de la glace',
        items: [
            {
                name: 'Bleue',
                dot: '#1e88e5',
                text: 'Dense, peu d’air. Avec un froid modéré, elle grimpe bien et tient les protections ; très froide ou vitreuse, elle peut devenir cassante.'
            },
            {
                name: 'Blanche / laiteuse',
                dot: '#eceff1',
                text: 'Bulles d’air, neige mélangée ou surface ramollie (« pourrie »). Plus tendre et moins fiable : les piolets entrent facilement, les protections tiennent moins bien.'
            },
            {
                name: 'Claire / vitreuse',
                dot: '#b3e5fc',
                text: 'Grand froid ou eau fraîchement gelée. Cassante, elle peut éclater ou partir en « assiettes », surtout si elle est mince.'
            },
            {
                name: 'Jaune, brune ou noire',
                dot: '#a1887f',
                text: 'Terre, sédiments, minéraux ou débris. Souvent cassante, elle éclate et envoie des blocs vers l’assureur.'
            }
        ]
    }
};

const dictionaries = {
    fr,
    en
};
/** French if the browser is set to French, English otherwise. */ function detectLang(nav = typeof navigator !== 'undefined' ? navigator : undefined) {
    return nav?.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}
/** 0 (very unfavourable) … 3 (favourable). */ const levelIndex = (score)=>score < 25 ? 0 : score < 50 ? 1 : score < 75 ? 2 : 3;
/** Format a number for the dictionary's locale with a fixed number of decimals (3,5 in French, 3.5 in English). */ const num$1 = (t, value, digits = 0)=>value.toLocaleString(t.app.locale, {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
    });
/** One decimal under 100, none above: for measured values shown in sentences. */ const measure = (t, value)=>num$1(t, value, Math.abs(value) >= 100 ? 0 : 1);
/** Fill `{name}` placeholders. */ const fill = (template, values)=>template.replace(/\{(\w+)\}/g, (_, key)=>String(values[key] ?? `{${key}}`));

/** Finest step 0.005° ≈ 500 m: finer than the ~1 km native models, but Open-Meteo still corrects temperature for the 90 m terrain model, so cells keep resolving valleys vs ridges. */ const STEPS = [
    0.005,
    0.01,
    0.02,
    0.025,
    0.05,
    0.1,
    0.2,
    0.25,
    0.5,
    1,
    2,
    5
];
/**
 * Snap a viewport to a regular lat/lon grid with the finest step that keeps cells ≤ maxCells.
 * Cells are aligned on multiples of the step so cached points are reused while panning.
 */ function buildGrid(b, maxCells = 300) {
    const south = Math.max(-85, b.south);
    const north = Math.min(85, b.north);
    const west = Math.max(-180, b.west);
    const east = Math.min(180, b.east);
    if (!(north > south) || !(east > west)) return {
        step: 0,
        rows: 0,
        cols: 0,
        cells: []
    };
    let step = STEPS[STEPS.length - 1];
    for (const s of STEPS){
        const rows = Math.ceil((north - south) / s) + 1;
        const cols = Math.ceil((east - west) / s) + 1;
        if (rows * cols <= maxCells) {
            step = s;
            break;
        }
    }
    const cells = [];
    const r = (v)=>Math.round(v * 1e5) / 1e5;
    const la0 = Math.floor(south / step) * step;
    const lo0 = Math.floor(west / step) * step;
    const rows = Math.ceil((north - la0) / step - 1e-9);
    const cols = Math.ceil((east - lo0) / step - 1e-9);
    for(let i = 0; i < rows; i++){
        const la = la0 + i * step;
        for(let j = 0; j < cols; j++){
            const lo = lo0 + j * step;
            cells.push({
                lat: r(la + step / 2),
                lon: r(lo + step / 2),
                south: r(la),
                west: r(lo),
                north: r(la + step),
                east: r(lo + step)
            });
        }
    }
    return {
        step,
        rows,
        cols,
        cells
    };
}
const stepKm = (stepDeg, lat)=>Math.round(stepDeg * 111 * Math.cos(lat * Math.PI / 180) * 10) / 10;
/** Colour for a 0–100 score. */ const scoreColor = (v)=>v < 25 ? '#e53935' : v < 50 ? '#fb8c00' : v < 75 ? '#fdd835' : '#43a047';

/** Pure helpers to turn a coarse grid of scores into a smooth, interpolated heat-map image. */ const STOPS = [
    [
        10,
        [
            229,
            57,
            53
        ]
    ],
    [
        37,
        [
            251,
            140,
            0
        ]
    ],
    [
        62,
        [
            253,
            216,
            53
        ]
    ],
    [
        87,
        [
            67,
            160,
            71
        ]
    ]
];
/** Continuous colour for a 0-100 score (category colours at the middle of each class). */ function colorAt(score) {
    if (score <= STOPS[0][0]) return STOPS[0][1];
    for(let i = 1; i < STOPS.length; i++){
        const [s1, c1] = STOPS[i];
        const [s0, c0] = STOPS[i - 1];
        if (score <= s1) {
            const t = (score - s0) / (s1 - s0);
            return [
                0,
                1,
                2
            ].map((k)=>Math.round(c0[k] + (c1[k] - c0[k]) * t));
        }
    }
    return STOPS[STOPS.length - 1][1];
}
/** 3×3 (1-2-1) smoothing that ignores missing cells; `passes` times. */ function smoothGrid(values, rows, cols, passes = 1) {
    let cur = values.slice();
    for(let p = 0; p < passes; p++){
        const next = new Array(values.length).fill(null);
        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
                let sum = 0;
                let w = 0;
                for(let dr = -1; dr <= 1; dr++){
                    for(let dc = -1; dc <= 1; dc++){
                        const rr = r + dr;
                        const cc = c + dc;
                        if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) continue;
                        const v = cur[rr * cols + cc];
                        if (v === null) continue;
                        const k = (dr === 0 ? 2 : 1) * (dc === 0 ? 2 : 1);
                        sum += v * k;
                        w += k;
                    }
                }
                next[r * cols + c] = w ? sum / w : null;
            }
        }
        cur = next;
    }
    return cur;
}
/** Bilinear sample at fractional cell-centre coordinates (row, col); null if all 4 neighbours are missing. */ function sample(values, rows, cols, fr, fc) {
    const r = Math.min(rows - 1, Math.max(0, fr));
    const c = Math.min(cols - 1, Math.max(0, fc));
    const r0 = Math.floor(r);
    const c0 = Math.floor(c);
    const r1 = Math.min(rows - 1, r0 + 1);
    const c1 = Math.min(cols - 1, c0 + 1);
    const tr = r - r0;
    const tc = c - c0;
    const pts = [
        [
            values[r0 * cols + c0],
            (1 - tr) * (1 - tc)
        ],
        [
            values[r0 * cols + c1],
            (1 - tr) * tc
        ],
        [
            values[r1 * cols + c0],
            tr * (1 - tc)
        ],
        [
            values[r1 * cols + c1],
            tr * tc
        ]
    ];
    let sum = 0;
    let w = 0;
    for (const [v, k] of pts){
        if (v !== null && k > 0) {
            sum += v * k;
            w += k;
        }
    }
    return w > 0 ? sum / w : null;
}
const merc = (lat)=>Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
const unmerc = (y)=>(2 * Math.atan(Math.exp(y)) - Math.PI / 2) * 180 / Math.PI;
/** RGBA pixels (row 0 = north). Mercator-aware so the image lines up with Leaflet's projection. */ function renderRaster(i) {
    const { rows, cols, step, width, height } = i;
    const north = i.south + rows * step;
    const east = i.west + cols * step;
    const yN = merc(north);
    const yS = merc(i.south);
    const out = new Uint8ClampedArray(width * height * 4);
    const alpha = i.alpha ?? 150;
    for(let py = 0; py < height; py++){
        const lat = unmerc(yN + (yS - yN) * ((py + 0.5) / height));
        const fr = (lat - i.south) / step - 0.5;
        for(let px = 0; px < width; px++){
            const lon = i.west + (east - i.west) * ((px + 0.5) / width);
            const v = sample(i.values, rows, cols, fr, (lon - i.west) / step - 0.5);
            if (v === null) continue;
            const [r, g, b] = colorAt(v);
            const o = (py * width + px) * 4;
            out[o] = r;
            out[o + 1] = g;
            out[o + 2] = b;
            out[o + 3] = alpha;
        }
    }
    return out;
}

/** Tiny in-memory TTL cache. */ class TtlCache {
    ttl;
    store = new Map();
    constructor(ttl){
        this.ttl = ttl;
    }
    get(key) {
        const e = this.store.get(key);
        if (!e) return undefined;
        if (Date.now() - e.at > this.ttl) {
            this.store.delete(key);
            return undefined;
        }
        return e.value;
    }
    set(key, value, at = Date.now()) {
        this.store.set(key, {
            at,
            value
        });
    }
    clear() {
        this.store.clear();
    }
}
/**
 * TTL cache also kept in localStorage, so reopening the plugin or reloading the page (phones do it often)
 * does not hit the weather API again. Keeps at most `max` entries; storage errors (quota, private mode) are ignored.
 */ class PersistentTtlCache extends TtlCache {
    prefix;
    max;
    constructor(ttlMs, prefix, max){
        super(ttlMs), this.prefix = prefix, this.max = max;
    }
    keys() {
        try {
            return Object.keys(localStorage).filter((k)=>k.startsWith(this.prefix));
        } catch  {
            return [];
        }
    }
    get(key) {
        const hit = super.get(key);
        if (hit !== undefined) return hit;
        try {
            const raw = localStorage.getItem(this.prefix + key);
            if (!raw) return undefined;
            const e = JSON.parse(raw);
            if (Date.now() - e.at > this.ttl) {
                localStorage.removeItem(this.prefix + key);
                return undefined;
            }
            super.set(key, e.value, e.at);
            return e.value;
        } catch  {
            return undefined;
        }
    }
    set(key, value) {
        super.set(key, value);
        try {
            const stored = this.keys().map((k)=>({
                    k,
                    at: JSON.parse(localStorage.getItem(k) ?? '{}').at ?? 0
                })).sort((a, b)=>a.at - b.at);
            for (const { k } of stored.slice(0, Math.max(0, stored.length - this.max + 1)))localStorage.removeItem(k);
            localStorage.setItem(this.prefix + key, JSON.stringify({
                at: Date.now(),
                value
            }));
        } catch  {
        // storage full or unavailable: the memory copy is enough
        }
    }
    clear() {
        super.clear();
        try {
            this.keys().forEach((k)=>localStorage.removeItem(k));
        } catch  {
        // ignore
        }
    }
}

const URL_BASE$1 = 'https://api.open-meteo.com/v1/forecast';
const HOURLY = 'temperature_2m,rain,snowfall,wind_speed_10m,wind_direction_10m,wind_gusts_10m,snow_depth,cloud_cover,is_day';
/** Lighter set for the map layer (many points per request). */ const HOURLY_LITE = 'temperature_2m,rain,snowfall,wind_speed_10m,cloud_cover';
/** Locations per request. */ const CHUNK = 50;
/** Parallel requests when filling the map grid. */ const PARALLEL = 3;
/** Concrete models (Open-Meteo ids), finest first. */ const REGIONAL_MODELS = [
    'meteoswiss_icon_ch1',
    'meteofrance_arome_france',
    'icon_d2',
    'ecmwf_ifs'
];
/** Choices offered to the user: "auto" picks the finest model covering the location. */ const WEATHER_MODELS = [
    'auto',
    ...REGIONAL_MODELS,
    'icon_seamless',
    'gfs_seamless',
    'best_match'
];
const DEFAULT_MODEL = 'auto';
const FALLBACK_MODEL = 'ecmwf_ifs';
class WeatherError extends Error {
    code;
    constructor(message, code){
        super(message), this.code = code;
    }
}
/** Map-layer points: memory only (many, small). */ const cache = new TtlCache(30 * 60 * 1000);
/** Chosen locations (and their comparison models): also kept on the device, to spare the API's rate limit. */ const fullCache = new PersistentTtlCache(30 * 60 * 1000, 'ice-wx:', 40);
const modelCache = new PersistentTtlCache(6 * 60 * 60 * 1000, 'ice-model:', 50);
/**
 * Optional Open-Meteo API key (paid plans). Without it, the free API is used: no key, non-commercial use,
 * limits counted per IP address, so every user of the plugin has their own quota. With it, requests go to
 * the customer server with the key. Caches are keyed on the request, not on the key.
 */ let apiKey = '';
const setApiKey = (key)=>{
    apiKey = key.trim();
};
const hasApiKey = ()=>apiKey !== '';
const CUSTOMER_HOST = 'https://customer-api.open-meteo.com/';
/** The request as sent: on the customer server with the key when one is set. */ function authorize(url) {
    if (!apiKey) return url;
    return `${url.replace('https://api.open-meteo.com/', CUSTOMER_HOST)}&apikey=${encodeURIComponent(apiKey)}`;
}
/** Pauses (ms) before each retry on network errors, HTTP 429 and 5xx. */ let retryDelays = [
    700,
    2000
];
const sleep = (ms)=>new Promise((resolve)=>setTimeout(resolve, ms));
const clearWeatherCache = ()=>{
    cache.clear();
    fullCache.clear();
    modelCache.clear();
};
function validateCoords(lat, lon) {
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        throw new WeatherError(`Invalid coordinates: ${lat}, ${lon}`, 'invalid-coords');
    }
}
function normalize(o) {
    return {
        past: Math.min(92, Math.max(0, Math.round(o.pastDays))),
        future: Math.min(16, Math.max(1, Math.round(o.forecastDays))),
        season: Math.min(92, Math.max(0, Math.round(o.seasonDays ?? 0))),
        model: o.model ?? DEFAULT_MODEL
    };
}
const cacheKey = (p, o, lite)=>[
        p.lat.toFixed(2),
        p.lon.toFixed(2),
        o.past,
        o.future,
        o.season,
        o.model,
        lite ? 'lite' : 'full'
    ].join(',');
const modelParam = (model)=>model === 'best_match' ? '' : `&models=${encodeURIComponent(model)}`;
const coords = (points)=>`latitude=${points.map((p)=>p.lat.toFixed(4)).join(',')}&longitude=${points.map((p)=>p.lon.toFixed(4)).join(',')}`;
/** GET with retries on network errors, 429 and 5xx. Other HTTP errors fail at once. */ async function getJson(url, fetchImpl) {
    let lastError = new WeatherError('Unknown error', 'network');
    for(let attempt = 0; attempt <= retryDelays.length; attempt++){
        if (attempt > 0) await sleep(retryDelays[attempt - 1]);
        let res;
        try {
            res = await fetchImpl(authorize(url));
        } catch (e) {
            lastError = new WeatherError(`Network error: ${e.message}`, 'network');
            continue;
        }
        if (res.ok) return res.json();
        const retryable = res.status === 429 || res.status >= 500;
        const refused = apiKey !== '' && [
            400,
            401,
            403
        ].includes(res.status); // key unknown, expired or over plan
        const code = res.status === 429 ? 'rate-limit' : refused ? 'api-key' : 'http';
        lastError = new WeatherError(`HTTP ${res.status}`, code);
        if (!retryable) throw lastError;
    }
    throw lastError;
}
/** Local "now" at the location, as YYYY-MM-DDTHH:00. */ function localNowIso(utcOffsetSeconds) {
    const offset = typeof utcOffsetSeconds === 'number' ? utcOffsetSeconds : 0;
    return new Date(Date.now() + offset * 1000).toISOString().slice(0, 13) + ':00';
}
const series = (v, n)=>Array.isArray(v) && v.length === n ? v : undefined;
/** Parse one location of an Open-Meteo hourly response; null if unusable. */ function parseLocation(json, p, model = 'best_match') {
    const h = json?.hourly;
    const time = h?.time;
    const temp = h?.temperature_2m;
    if (!Array.isArray(time) || !Array.isArray(temp) || time.length !== temp.length || !time.length) return null;
    const n = time.length;
    return {
        lat: p.lat,
        lon: p.lon,
        elevation: typeof json?.elevation === 'number' ? json.elevation : null,
        nowIso: localNowIso(json?.utc_offset_seconds),
        hourly: {
            time: time,
            temp: temp,
            rain: series(h.rain, n),
            snowfall: series(h.snowfall, n),
            wind: series(h.wind_speed_10m, n),
            gust: series(h.wind_gusts_10m, n),
            windDir: series(h.wind_direction_10m, n),
            snowDepth: series(h.snow_depth, n),
            cloud: series(h.cloud_cover, n),
            isDay: series(h.is_day, n)
        },
        source: 'open-meteo',
        model
    };
}
function parseDaily(json) {
    const time = json?.daily?.time;
    const mean = series(json?.daily?.temperature_2m_mean, Array.isArray(time) ? time.length : -1);
    return Array.isArray(time) && mean ? {
        time: time,
        mean
    } : undefined;
}
/**
 * "auto": ask for the candidate models at once and keep the first (finest) one that returns data here.
 * Falls back to ECMWF IFS (global).
 */ async function resolveModel(lat, lon, fetchImpl = fetch) {
    validateCoords(lat, lon);
    const key = `${(Math.round(lat * 4) / 4).toFixed(2)},${(Math.round(lon * 4) / 4).toFixed(2)}`;
    const hit = modelCache.get(key);
    if (hit) return hit;
    let chosen = FALLBACK_MODEL;
    try {
        const url = `${URL_BASE$1}?${coords([
            {
                lat,
                lon
            }
        ])}&hourly=temperature_2m&forecast_days=1&models=${REGIONAL_MODELS.join(',')}`;
        const hourly = (await getJson(url, fetchImpl))?.hourly ?? {};
        const answers = (a)=>Array.isArray(a) && a.filter((v)=>typeof v === 'number').length >= 12;
        chosen = REGIONAL_MODELS.find((m)=>answers(hourly[`temperature_2m_${m}`])) ?? FALLBACK_MODEL;
    } catch  {
    // keep the fallback: the data request itself will report network problems
    }
    modelCache.set(key, chosen);
    return chosen;
}
/** Fetch hourly data (+ optional long daily means) for a batch of points; failed points are null. */ async function fetchBatch(points, o, lite, fetchImpl) {
    const common = `${coords(points)}&timezone=auto${modelParam(o.model)}`;
    const hourlyUrl = `${URL_BASE$1}?${common}&hourly=${lite ? HOURLY_LITE : HOURLY}&past_days=${o.past}&forecast_days=${o.future}`;
    const dailyUrl = `${URL_BASE$1}?${common}&daily=temperature_2m_mean&past_days=${o.season}&forecast_days=1`;
    const [hourly, daily] = await Promise.all([
        getJson(hourlyUrl, fetchImpl),
        o.season > 0 ? getJson(dailyUrl, fetchImpl).catch(()=>null) : Promise.resolve(null)
    ]);
    const asArray = (json)=>Array.isArray(json) ? json : [
            json
        ];
    const hourlyArr = asArray(hourly);
    const dailyArr = daily ? asArray(daily) : [];
    return points.map((p, i)=>{
        const forecast = parseLocation(hourlyArr[i], p, o.model);
        if (forecast) forecast.daily = parseDaily(dailyArr[i]);
        return forecast;
    });
}
/** One location: hourly temperature, rain, snowfall (cm), wind, snow depth, cloud cover. */ async function fetchWeather(lat, lon, options, fetchImpl = fetch) {
    validateCoords(lat, lon);
    const o = normalize(options);
    if (o.model === 'auto') o.model = await resolveModel(lat, lon, fetchImpl);
    const p = {
        lat,
        lon
    };
    const key = cacheKey(p, o, false);
    const hit = fullCache.get(key);
    if (hit) return hit;
    const [forecast] = await fetchBatch([
        p
    ], o, false, fetchImpl);
    if (!forecast) throw new WeatherError('Unexpected response format', 'bad-data');
    fullCache.set(key, forecast);
    return forecast;
}
/** Many locations (map layer): lighter variables, batched, cached per point. Failed points are null. */ async function fetchWeatherGrid(points, options, fetchImpl = fetch) {
    points.forEach((p)=>validateCoords(p.lat, p.lon));
    const o = normalize(options);
    if (o.model === 'auto' && points.length) {
        const centre = points[Math.floor(points.length / 2)];
        o.model = await resolveModel(centre.lat, centre.lon, fetchImpl);
    }
    const out = points.map((p)=>cache.get(cacheKey(p, o, true)) ?? null);
    const missing = points.map((_, i)=>i).filter((i)=>!out[i]);
    const chunks = [];
    for(let s = 0; s < missing.length; s += CHUNK)chunks.push(missing.slice(s, s + CHUNK));
    for(let c = 0; c < chunks.length; c += PARALLEL){
        await Promise.all(chunks.slice(c, c + PARALLEL).map(async (idx)=>{
            const results = await fetchBatch(idx.map((i)=>points[i]), o, true, fetchImpl);
            idx.forEach((i, k)=>{
                const f = results[k];
                if (!f) return;
                cache.set(cacheKey(points[i], o, true), f);
                out[i] = f;
            });
        }));
    }
    return out;
}

/**
 * Every tunable number of the rule-based model lives here, grouped by topic.
 * Temperatures in °C, snow in cm, rain in mm, wind in km/h.
 */ const scoringConfig = {
    /** A day needs at least this share of valid hours to be used. */ minDayCoverage: 0.5,
    /**
     * Fixed analysis windows: the score never depends on the range the user chooses to DISPLAY.
     * historyDays/forecastDays drive the ice type, preservation and thaw risk.
     */ analysis: {
        historyDays: 7,
        forecastDays: 3
    },
    /** Weights of the overall score (sum = 1). */ weights: {
        formation: 0.35,
        preservation: 0.35,
        thawSafety: 0.3
    },
    /**
     * Formation = cold accumulated over a fixed, long window.
     * Waterfall ice grows with the cumulative negative air temperature since the start of the season
     * ("freezing potential", Montagnat et al. 2010, J. Glaciol.), fast at first then asymptotically once the
     * ice isolates the water from the air (Gauthier et al. 2013, J. Glaciol.); ice thickness grows like the
     * square root of freezing degree days (Stefan's law). Hence: a net freezing potential over `windowDays`
     * (warm days subtract their positive degrees) scored on its square root.
     */ formation: {
        /** Length of the freezing-potential window (days). */ windowDays: 30,
        /** Net freezing potential (°C·day) that earns the full points. Heuristic calibration (≈ 30 days at −5 °C). */ fullFreezingPotential: 150,
        /** Consecutive freezing days that earn the full points. */ consecutiveDaysForFull: 5,
        /** Points: FDD / consecutive days / radiative cooling (sum = 100). */ parts: {
            fdd: 60,
            consecutive: 30,
            radiative: 10
        },
        /** A night hour is "radiative" when the sky is clear, the air calm and cold:
         *  the ice surface then cools below the air temperature. */ radiative: {
            cloudMax: 30,
            windMax: 15,
            tempMax: 3,
            nightFrom: 20,
            nightTo: 7
        }
    },
    /**
     * Melt, with the degree-day (temperature-index) model used in glaciology (Hock 2003, J. Hydrol. 282): melt is
     * proportional to the positive degree-days (PDD, Σ max(0, T) / 24 per hour). +0.2 °C for a few hours barely
     * matters, +8 °C all afternoon does. Scores decay exponentially with the PDD; `scalePdd` (°C·day) is a
     * heuristic scale: 1 °C·day → 61, 2 → 37, 4 → 14.
     */ preservation: {
        horizonDays: 3,
        scalePdd: 2
    },
    /** Thaw risk = melt over the last days and today (damage already done or under way). */ thaw: {
        lookBehindDays: 2,
        scalePdd: 2,
        /** Minimum thaw risk imposed by some ice types. */ floors: {
            'no-ice': 95,
            'rain-wash': 85,
            'prolonged-thaw': 80,
            'freeze-thaw': 55
        }
    },
    /**
     * Cooling that weakens the ice (see cooling.ts), measured on 24 h running means so the day/night cycle
     * does not count. Drastic: ≥ 10 °C lost within 24 h, then cold (thermal contraction, cracks, columns may
     * collapse). Progressive: ≥ 8 °C lost over 2 to 6 days, ending in intense cold (brittle ice).
     */ cooling: {
        /**
         * Rapid air cooling (Weiss et al. 2011: "several °C h−1 over several hours"): ≥ rapidDropC within
         * rapidHours (≥ 1.7 °C/h, faster than a usual evening cooling), ending ≤ rapidEndMax.
         */ rapidDropC: 10,
        rapidHours: 6,
        rapidEndMax: -5,
        drop24: 10,
        drasticAfterMax: -6,
        progressiveMinDrop: 8,
        progressiveMinHours: 48,
        progressiveLookbackDays: 6,
        progressiveEndMax: -8
    },
    /** Thresholds that decide the ice type (see detectPattern). */ patterns: {
        /** Daily mean at or below which cold is "intense" (brittle). */ brittleMean: -10,
        /** "No ice": ≥ 80 % of days with a mean at least this warm and no night frost. */ noIceMean: 5,
        /** "Sorbet": stable around 0 °C. */ sorbet: {
            maxAbsMean: 2,
            maxTemp: 3,
            minTemp: -4
        },
        /** Refreezing: freezing days needed after the last thaw, and their maximum mean. */ refreezing: {
            minDays: 2,
            maxMean: -2
        },
        /** Warming ahead: forecast days warmer than this (°C), and how many. */ warmingAhead: {
            maxAbove: 3,
            days: 2
        }
    },
    /** Effect of the ice type on the overall score. */ adjustments: {
        shockPenalty: 25,
        /** Cap kept for as long as a drastic cooling is in the window: the ice stays fragile. */ shockCap: 40,
        brittlePenalty: 10,
        progressivePenalty: 8,
        /** Stable around 0 °C: ductile ice, favourable (Weiss et al. 2011; Petzl/LGGE study) but close to thawing. */ sorbetCap: 75,
        noIceCap: 5
    },
    /** Dry cold spell → little water, the ice may be dried out. */ dry: {
        snowCm: 1,
        rainMm: 0.5
    },
    /**
     * Weather for the climbers on the chosen day (daylight hours): 100 minus penalties.
     * Wind chill: Environment Canada index; frostbite of exposed skin within 10-30 min from −28, within
     * 5-10 min from −40. Wind: Beaufort 6 (≥ 39 km/h, strong breeze) and 8 (≥ 62 km/h, gale).
     */ today: {
        rainMinMm: 0.2,
        rainPerMm: 15,
        rainMax: 50,
        /** Snowfall over the day (cm) → points lost. */ snowSteps: [
            [
                1,
                10
            ],
            [
                5,
                20
            ],
            [
                15,
                30
            ]
        ],
        /** Gusts count for this share (a gust of 60 ≈ a wind of 45). */ gustFactor: 0.75,
        windSteps: [
            [
                25,
                5
            ],
            [
                39,
                15
            ],
            [
                62,
                35
            ]
        ],
        /** −wind chill (°C) → points lost: biting cold, frostbite in 10-30 min, frostbite in 5-10 min. */ chillSteps: [
            [
                20,
                5
            ],
            [
                28,
                20
            ],
            [
                40,
                40
            ]
        ],
        /** Above 0 °C the ice drips and the climbers get wet. */ meltPerDegree: 5,
        meltMax: 25,
        overcastMin: 90,
        overcastPts: 5
    },
    /** Weather-based avalanche indicator (NOT the official bulletin). */ avalanche: {
        snow24: [
            5,
            15,
            30
        ],
        snow72: 60,
        windKmh: 40,
        rainOnSnowMm: 1,
        rainOnSnowMinSnowCm: 5,
        warmSpikeSnowCm: 20,
        levels: [
            1,
            3,
            5
        ]
    },
    /** "Should you go ice climbing?" decision aid (D. DeBruin), thresholds converted to °C. */ decision: {
        rainMm: 0.5,
        overnightAbove: 0,
        // DeBruin uses 33 °F (0.56 °C). Ice stable around 0 °C with maxima ≤ +3 °C is ductile and favourable
        // ("sorbet", Petzl / LGGE study, Weiss et al. 2011), so a warm day here is one with a maximum above +3 °C.
        warmDayMax: 3,
        warmDays: 3,
        dropC: 11.1,
        veryColdMax: -17.8,
        brittleMax: -10,
        snowDepthCm: 20,
        snow24hCm: 20,
        snowWindCm: 10,
        windKmh: 30,
        bailCap: 20,
        warningCap: 45,
        considerPenalty: 5,
        considerPenaltyMax: 15
    },
    /**
     * Correction to the icefall itself (see site/site.ts).
     * Altitude: standard atmosphere lapse rate (ICAO, 6.5 °C/km). Real winter profiles often have inversions,
     * so the correction is an estimate. Sun: direct sun warms the ice surface above the air temperature; the
     * gains below (°C under a clear sky, scaled by 1 − cloud cover) are heuristic.
     */ site: {
        lapseRatePerM: 0.0065,
        /** Snow / water ratio used when the correction flips rain ↔ snow (Open-Meteo: 0.7 cm per mm). */ snowCmPerMm: 0.7,
        /** Rain becomes snow at or below this corrected temperature, snow becomes rain at or above `snowToRainC`. */ rainToSnowC: 0,
        snowToRainC: 2,
        sunGainC: {
            N: 0,
            E: 2,
            S: 3,
            W: 2
        },
        /** Daylight hours when `is_day` is missing. */ dayFrom: 8,
        dayTo: 16
    },
    /** Best climbing window of the day (hourly, on corrected temperatures). */ /**
     * Best climbing window, hour by hour (on corrected temperatures).
     * Weiss et al. 2011 (J. Glaciol. 57(203), "Waterfall ice: mechanical stability of vertical structures"):
     * ice around 0 °C is ductile and soft (favourable when stable), below −10 °C tensile stresses make it
     * brittle, and a dramatic cooling of several °C per hour over several hours can trigger a collapse.
     * Gauthier et al. 2013: direct sun melts the ice surface. Wind, rain and snowfall limits are practical.
     */ window: {
        /** Good: brittleMin … goodMax. Fair: goodMax … fairMax (wet, soft) or colder than brittleMin. Bad: above fairMax. */ goodMax: 0.5,
        fairMax: 3,
        brittleMin: -10,
        rainMm: 0.2,
        /** Cooling at least this fast (°C/h, averaged over 3 h) is an hour to avoid. */ coolingRateCH: 2,
        /** Snowfall (cm/h) that makes an hour marginal. */ snowCmH: 1,
        /** Wind or gusts (km/h): marginal from windFair, to avoid from windBad (same as today's score). */ windFair: 30,
        windBad: 50,
        /** Direct sun (clear sky) on ice warmer than sunTempMin makes an hour marginal, when the aspect is unknown. */ sunCloudMax: 30,
        sunTempMin: -3,
        /** Minimum length (h) of a window worth suggesting. */ minHours: 2
    },
    /** Agreement between weather models: spread of the overall score (pts) → reliability. */ compare: {
        models: [
            'ecmwf_ifs',
            'gfs_seamless',
            'icon_seamless'
        ],
        maxModels: 3,
        highSpread: 10,
        mediumSpread: 25
    }
};
/**
 * Days to request so that the fixed analysis windows are always covered, whatever range the user displays.
 */ function requestWindow(displayPastDays, displayForecastDays, cfg = scoringConfig) {
    return {
        pastDays: Math.max(displayPastDays, cfg.analysis.historyDays),
        // +1: the same analysis must also be possible from tomorrow (today / tomorrow switch)
        forecastDays: Math.max(displayForecastDays, cfg.analysis.forecastDays) + 1,
        seasonDays: cfg.formation.windowDays
    };
}

/** Valid numbers of `series` between hour indexes `from` and `to` (inclusive, clamped). */ function slice(series, from, to) {
    if (!series) return [];
    const out = [];
    for(let i = Math.max(0, from); i <= Math.min(series.length - 1, to); i++){
        const v = series[i];
        if (typeof v === 'number' && Number.isFinite(v)) out.push(v);
    }
    return out;
}
/** True if the series exists and holds at least one valid number. */ const hasData = (series)=>!!series && series.some((v)=>typeof v === 'number');
const sum = (values)=>values.reduce((a, b)=>a + b, 0);
const mean = (values)=>values.length ? sum(values) / values.length : null;
const maxOf = (values)=>values.length ? Math.max(...values) : null;
/** Add `n` days to a YYYY-MM-DD date. */ const addDays = (date, n)=>new Date(Date.parse(`${date}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
/** Index of the first hour at or after "now" (series length if none). */ function nowIndex(data) {
    const i = data.hourly.time.findIndex((t)=>t >= data.nowIso);
    return i < 0 ? data.hourly.time.length : i;
}
/** Local date (YYYY-MM-DD) of "now" at the location. */ const todayOf = (data)=>data.nowIso.slice(0, 10);
/** The same data analysed from another day: offset 1 = from tomorrow 00:00 (0 returns the data unchanged). */ const atDay = (data, offset)=>offset ? {
        ...data,
        nowIso: `${addDays(todayOf(data), offset)}T00:00`
    } : data;
/** 8-point compass sector (0 = N, 1 = NE … 7 = NW) of a direction in degrees. */ const compassIndex = (deg)=>Math.round((deg % 360 + 360) % 360 / 45) % 8;
/**
 * Prevailing wind direction (°): vector mean weighted by speed, so 350° and 10° average to 0°, not 180°.
 * Null without direction data or when the wind is calm.
 */ function prevailingDirection(speeds, dirs) {
    let x = 0;
    let y = 0;
    dirs.forEach((d, i)=>{
        const v = speeds[i];
        if (typeof d !== 'number' || typeof v !== 'number') return;
        x += v * Math.sin(d * Math.PI / 180);
        y += v * Math.cos(d * Math.PI / 180);
    });
    if (Math.hypot(x, y) < 1e-6) return null;
    return (Math.atan2(x, y) * 180 / Math.PI + 360) % 360;
}

/**
 * Weather-based avalanche indicator (1–4): loading by new snow, wind, rain on snow and warming, from MODEL
 * data only. It is NOT the official avalanche bulletin.
 */ function avalancheIndicator(data, cfg = scoringConfig) {
    const a = cfg.avalanche;
    const h = data.hourly;
    const now = nowIndex(data);
    const wind = maxOf(slice(h.wind, now - 24, now + 24)) ?? 0;
    if (!hasData(h.snowfall)) return {
        level: null,
        snow24Cm: 0,
        snow72Cm: 0,
        windKmh: wind,
        rainOnSnow: false
    };
    const snow24 = sum(slice(h.snowfall, now - 24, now + 24));
    const snow72 = sum(slice(h.snowfall, now - 72, now + 24));
    const rain = sum(slice(h.rain, now - 24, now + 24));
    const depthCm = (slice(h.snowDepth, now, now)[0] ?? 0) * 100;
    const maxT = maxOf(slice(h.temp, now - 24, now + 24)) ?? -Infinity;
    const rainOnSnow = rain >= a.rainOnSnowMm && Math.max(depthCm, snow72) >= a.rainOnSnowMinSnowCm;
    let points = 0;
    if (snow24 >= a.snow24[2]) points += 3;
    else if (snow24 >= a.snow24[1]) points += 2;
    else if (snow24 >= a.snow24[0]) points += 1;
    if (snow72 >= a.snow72) points += 1;
    if (wind >= a.windKmh && snow24 >= a.snow24[0]) points += 1;
    if (rainOnSnow) points += 2;
    if (maxT > 0 && depthCm >= a.warmSpikeSnowCm) points += 1;
    const [l2, l3, l4] = a.levels;
    const level = points >= l4 ? 4 : points >= l3 ? 3 : points >= l2 ? 2 : 1;
    return {
        level,
        snow24Cm: snow24,
        snow72Cm: snow72,
        windKmh: wind,
        rainOnSnow
    };
}

/** Direction at the windiest hour of [from, to]. */ function directionAtMax(data, from, to) {
    const { wind, windDir } = data.hourly;
    let best = -1;
    let dir = null;
    for(let i = Math.max(0, from); i <= Math.min(to, data.hourly.time.length - 1); i++){
        const v = wind?.[i];
        const d = windDir?.[i];
        if (typeof v === 'number' && typeof d === 'number' && v > best) [best, dir] = [
            v,
            d
        ];
    }
    return dir;
}
/** Snow (cm), rain (mm), wind and snow-depth summary: past = before now, next = from now on. */ function buildReport(data) {
    const h = data.hourly;
    const now = nowIndex(data);
    const last = h.time.length - 1;
    const depth = slice(h.snowDepth, Math.min(now, last), Math.min(now, last));
    return {
        snowPastCm: sum(slice(h.snowfall, 0, now - 1)),
        snowNextCm: sum(slice(h.snowfall, now, last)),
        rainPastMm: sum(slice(h.rain, 0, now - 1)),
        rainNextMm: sum(slice(h.rain, now, last)),
        maxWindKmh: maxOf(slice(h.wind, now, now + 47)) ?? 0,
        maxGustKmh: maxOf(slice(h.gust, now, now + 47)) ?? 0,
        maxWindDir: directionAtMax(data, now, now + 47),
        snowDepthCm: depth.length ? depth[0] * 100 : null,
        hasPrecipData: hasData(h.rain) || hasData(h.snowfall),
        hasWindData: hasData(h.wind) || hasData(h.gust)
    };
}

const clamp = (v, lo = 0, hi = 100)=>Math.min(hi, Math.max(lo, v));
const num = (v)=>typeof v === 'number' && Number.isFinite(v) ? v : null;
/** Group hourly data into daily stats; days with no valid temperature are skipped. */ function toDailyStats(series) {
    const byDay = new Map();
    const rain = new Map();
    const snow = new Map();
    const wind = new Map();
    const gust = new Map();
    const add = (m, k, v, max = false)=>{
        if (v === null) return;
        m.set(k, max ? Math.max(m.get(k) ?? 0, v) : (m.get(k) ?? 0) + v);
    };
    series.time.forEach((t, i)=>{
        const day = t.slice(0, 10);
        if (!byDay.has(day)) byDay.set(day, []);
        const v = num(series.temp[i]);
        if (v !== null) byDay.get(day).push(v);
        add(rain, day, num(series.rain?.[i]));
        add(snow, day, num(series.snowfall?.[i]));
        add(wind, day, num(series.wind?.[i]), true);
        add(gust, day, num(series.gust?.[i]), true);
    });
    const out = [];
    for (const [date, vals] of byDay){
        if (!vals.length) continue;
        out.push({
            date,
            min: Math.min(...vals),
            max: Math.max(...vals),
            mean: vals.reduce((a, b)=>a + b, 0) / vals.length,
            hoursBelow0: vals.filter((v)=>v < 0).length,
            hoursAbove0: vals.filter((v)=>v > 0).length,
            validHours: vals.length,
            rainMm: rain.get(date) ?? 0,
            snowCm: snow.get(date) ?? 0,
            maxWind: wind.get(date) ?? 0,
            maxGust: gust.get(date) ?? 0
        });
    }
    return out.sort((a, b)=>a.date.localeCompare(b.date));
}
/**
 * Net freezing potential (°C·day): running balance of daily means where freezing days add their degrees
 * below 0 and warm days remove their degrees above 0, never below zero. A thaw thus erases earlier cold.
 */ function netFreezingPotential(dailyMeans) {
    return dailyMeans.reduce((balance, t)=>Math.max(0, balance - t), 0);
}
/** FDD = sum(max(0, -daily mean)) */ const fdd = (days)=>days.reduce((s, d)=>s + Math.max(0, -d.mean), 0);
/**
 * Positive degree-days (°C·day) over the local dates [from, to): Σ max(0, T) / 24 on hourly temperatures.
 * The melt of snow and ice is proportional to it (temperature-index or degree-day models, Hock 2003).
 */ function positiveDegreeDays(data, from, to) {
    return data.hourly.time.reduce((s, time, i)=>{
        const t = data.hourly.temp[i];
        const date = time.slice(0, 10);
        return date >= from && date < to && typeof t === 'number' && t > 0 ? s + t / 24 : s;
    }, 0);
}

/**
 * Rule-based decision aid after "Should you go ice climbing?" (D. DeBruin, 2023), limited to what weather
 * data can tell. Ice presence and thickness, ice angle, pillars and the avalanche bulletin are NOT assessed.
 */ function decide(data, cfg = scoringConfig) {
    const d = cfg.decision;
    const h = data.hourly;
    const now = nowIndex(data);
    const days = toDailyStats(h);
    const today = todayOf(data);
    const dayAt = (offset)=>days.find((x)=>x.date === addDays(today, offset));
    const bail = [];
    const warnings = [];
    const consider = [];
    // ── Too warm? ────────────────────────────────────────────────────────────
    const rain = sum(slice(h.rain, now - 12, now + 24));
    if (rain >= d.rainMm) bail.push({
        key: 'rain',
        value: rain
    });
    const warmNights = [
        -1,
        0,
        1
    ].map(dayAt).filter((x)=>x && x.min > d.overnightAbove);
    if (warmNights.length) bail.push({
        key: 'overnight-warm',
        value: Math.min(...warmNights.map((x)=>x.min))
    });
    let run = 0;
    let longestWarmRun = 0;
    for(let k = -2; k <= 2; k++){
        const day = dayAt(k);
        run = day && day.max > d.warmDayMax ? run + 1 : 0;
        longestWarmRun = Math.max(longestWarmRun, run);
    }
    if (longestWarmRun >= d.warmDays) bail.push({
        key: 'warm-days',
        value: longestWarmRun
    });
    // ── Too cold? (bail only if pillars / steep ice — unknown here) ──────────
    // Drop of the DAILY MEAN: a day/night swing is not a drastic cooling.
    let runMax = -Infinity;
    let drop = 0;
    for(let k = -3; k <= 1; k++){
        const day = dayAt(k);
        if (!day) continue;
        runMax = Math.max(runMax, day.mean);
        drop = Math.max(drop, runMax - day.mean);
    }
    if (drop > d.dropC) warnings.push({
        key: 'cold-drop',
        value: drop
    });
    const hi = maxOf(slice(h.temp, now - 24, now + 24));
    if (hi !== null && hi < d.veryColdMax) warnings.push({
        key: 'very-cold',
        value: hi
    });
    // ── Ice conditions / CONSIDER ────────────────────────────────────────────
    if (hi !== null && hi < d.brittleMax) consider.push({
        key: 'brittle',
        value: hi
    });
    const depth = buildReport(data).snowDepthCm;
    if (depth !== null && depth > d.snowDepthCm) consider.push({
        key: 'snow-depth',
        value: depth
    });
    const snow = sum(slice(h.snowfall, now - 24, now + 24));
    const wind = maxOf(slice(h.wind, now - 24, now + 24)) ?? 0;
    if (snow >= d.snow24hCm) consider.push({
        key: 'avalanche-precip',
        value: snow
    });
    else if (snow >= d.snowWindCm && wind >= d.windKmh) consider.push({
        key: 'avalanche-wind',
        value: wind
    });
    // Dry cold spell → little water, the ice may be dried out (sublimation)
    const hasPrecip = hasData(h.rain) || hasData(h.snowfall);
    if (hasPrecip && now >= 24 && (hi ?? Infinity) < 0) {
        const pastSnow = sum(slice(h.snowfall, 0, now - 1));
        const pastRain = sum(slice(h.rain, 0, now - 1));
        if (pastSnow < cfg.dry.snowCm && pastRain < cfg.dry.rainMm) consider.push({
            key: 'dry',
            value: pastSnow + pastRain
        });
    }
    const verdict = bail.length ? 'bail' : warnings.length || consider.length ? 'consider' : 'normal';
    return {
        verdict,
        bail,
        warnings,
        consider
    };
}

const isNum$3 = (v)=>typeof v === 'number' && Number.isFinite(v);
/**
 * Wind chill (°C), Environment Canada / US NWS formula (2001), valid for T ≤ 10 °C and V ≥ 4.8 km/h;
 * the air temperature otherwise.
 */ function windChill(tempC, windKmh) {
    if (tempC > 10 || windKmh < 4.8) return tempC;
    const v = windKmh ** 0.16;
    return 13.12 + 0.6215 * tempC - 11.37 * v + 0.3965 * tempC * v;
}
/** Points lost for a value, from steps [threshold, points] sorted by increasing threshold. */ const stepPts = (value, steps)=>steps.reduce((pts, [threshold, p])=>value >= threshold ? p : pts, 0);
/**
 * Score (0-100) of the WEATHER for the climbers on the day, over daylight hours: 100 minus penalties for rain,
 * falling snow, wind, wind chill, meltwater (above 0 °C) and an overcast sky. The state of the ice is the job
 * of the overall score and of the ice type.
 */ function scoreToday(data, cfg = scoringConfig) {
    const c = cfg.today;
    const date = todayOf(data);
    const h = data.hourly;
    const idx = h.time.flatMap((time, i)=>{
        if (time.slice(0, 10) !== date || !isNum$3(h.temp[i])) return [];
        const flag = h.isDay?.[i];
        const hour = Number(time.slice(11, 13));
        const day = isNum$3(flag) ? flag > 0 : hour >= cfg.site.dayFrom && hour < cfg.site.dayTo;
        return day ? [
            i
        ] : [];
    });
    if (!idx.length) return {
        score: null,
        factors: [],
        date
    };
    const val = (arr, i)=>isNum$3(arr?.[i]) ? arr[i] : 0;
    const temps = idx.map((i)=>h.temp[i]);
    const wind = idx.map((i)=>Math.max(val(h.wind, i), c.gustFactor * val(h.gust, i)));
    const rain = idx.reduce((s, i)=>s + val(h.rain, i), 0);
    const snow = idx.reduce((s, i)=>s + val(h.snowfall, i), 0);
    const maxWind = Math.max(...wind);
    const chill = Math.min(...idx.map((i, k)=>windChill(temps[k], val(h.wind, i))));
    const maxT = Math.max(...temps);
    const cloud = mean(idx.map((i)=>h.cloud?.[i]).filter(isNum$3));
    const factors = [];
    const add = (key, value, pts)=>factors.push({
            key,
            value,
            pts: -pts
        });
    add('rain', rain, rain >= c.rainMinMm ? Math.min(c.rainMax, c.rainPerMm * rain) : 0);
    add('snow', snow, stepPts(snow, c.snowSteps));
    add('wind', maxWind, stepPts(maxWind, c.windSteps));
    add('chill', chill, stepPts(-chill, c.chillSteps));
    add('melt', maxT, maxT > 0 ? Math.min(c.meltMax, c.meltPerDegree * maxT) : 0);
    if (cloud !== null) add('overcast', cloud, cloud >= c.overcastMin ? c.overcastPts : 0);
    const score = clamp(100 + factors.reduce((s, f)=>s + f.pts, 0));
    return {
        score: Math.round(score),
        factors,
        date
    };
}

const isNum$2 = (v)=>typeof v === 'number' && Number.isFinite(v);
/** Mean of the 24 hours ending at each index; null when fewer than 18 valid hours. */ function rolling24(temp) {
    return temp.map((_, i)=>{
        if (i < 23) return null;
        const vals = temp.slice(i - 23, i + 1).filter(isNum$2);
        return vals.length >= 18 ? vals.reduce((a, b)=>a + b, 0) / vals.length : null;
    });
}
/**
 * Detect the cooling that matters for the ice in the analysis window (history + forecast days).
 * Works on 24 h running means, so the diurnal cycle is ignored and a fall is measured whatever hour it starts.
 */ function detectCooling(data, cfg = scoringConfig) {
    const c = cfg.cooling;
    const h = data.hourly;
    const today = todayOf(data);
    const from = `${addDays(today, -cfg.analysis.historyDays)}T00:00`;
    const to = `${addDays(today, cfg.analysis.forecastDays)}T00:00`;
    const r = rolling24(h.temp);
    const inWindow = (i)=>h.time[i] >= from && h.time[i] < to;
    const now = Math.min(nowIndex(data), h.time.length - 1);
    const at = (i, dropC, hours, kind)=>({
            kind,
            dropC,
            hours,
            date: h.time[i].slice(0, 10),
            endC: r[i],
            future: i > now
        });
    const coldAfter = (i, max)=>r.every((v, k)=>k < i || !inWindow(k) || !isNum$2(v) || v <= max);
    // Drastic (1): rapid air cooling, hour by hour — Weiss et al. 2011 saw collapses after "several °C per hour
    // over several hours" (e.g. +6 → −9 °C in one night). Largest fall within `rapidHours`, then no thaw.
    let rapid = null;
    for(let i = 1; i < h.time.length; i++){
        const end = h.temp[i];
        if (!inWindow(i) || !isNum$2(end) || end > c.rapidEndMax) continue;
        for(let k = 1; k <= c.rapidHours && i - k >= 0; k++){
            const start = h.temp[i - k];
            if (isNum$2(start) && start - end >= c.rapidDropC && (!rapid || start - end > rapid.drop)) {
                rapid = {
                    i,
                    drop: start - end,
                    hours: k
                };
            }
        }
    }
    // "No thaw afterwards" is judged on the 24 h means that no longer include the warm hours before the fall.
    if (rapid && coldAfter(rapid.i + 24, 0)) {
        return {
            ...at(rapid.i, rapid.drop, rapid.hours, 'drastic'),
            endC: h.temp[rapid.i]
        };
    }
    // Drastic (2): largest fall of the 24 h mean over 24 h, the cold then lasting to the end of the window
    let best = null;
    for(let i = 24; i < h.time.length; i++){
        const a = r[i - 24];
        const b = r[i];
        if (!inWindow(i) || !isNum$2(a) || !isNum$2(b)) continue;
        if (a - b >= c.drop24 && (!best || a - b > best.drop)) best = {
            i,
            drop: a - b
        };
    }
    if (best) {
        if (coldAfter(best.i, c.drasticAfterMax)) return at(best.i, best.drop, 24, 'drastic');
    }
    // Progressive: from the warmest 24 h mean of the last days to now (or to the end of the forecast)
    const lastIdx = h.time.reduce((last, _, i)=>inWindow(i) && isNum$2(r[i]) ? i : last, -1);
    for (const end of [
        now,
        lastIdx
    ]){
        const e = r[end];
        if (end < 0 || !isNum$2(e) || e > c.progressiveEndMax) continue;
        let peak = -1;
        for(let i = Math.max(0, end - c.progressiveLookbackDays * 24); i <= end - c.progressiveMinHours; i++){
            if (isNum$2(r[i]) && (peak < 0 || r[i] > r[peak])) peak = i;
        }
        if (peak >= 0 && r[peak] - e >= c.progressiveMinDrop) return at(end, r[peak] - e, end - peak, 'progressive');
    }
    return null;
}

/**
 * Split the hourly series at "now" into the fixed analysis windows:
 * history = the last `analysis.historyDays` days before today, forecast = today + the next days.
 */ function splitDays(data, cfg = scoringConfig) {
    const today = todayOf(data);
    const days = toDailyStats(data.hourly).filter((d)=>d.validHours >= 24 * cfg.minDayCoverage);
    return {
        history: days.filter((d)=>d.date < today).slice(-cfg.analysis.historyDays),
        forecast: days.filter((d)=>d.date >= today).slice(0, cfg.analysis.forecastDays)
    };
}
/** Daily mean temperatures of the formation window (before today): the long daily series if present, else the hourly history. */ function formationMeans(data, history, cfg = scoringConfig) {
    const today = todayOf(data);
    const daily = data.daily?.time.map((date, i)=>({
            date,
            mean: data.daily.mean[i]
        })).filter((d)=>d.date < today && typeof d.mean === 'number').map((d)=>d.mean);
    const means = daily && daily.length >= history.length ? daily : history.map((d)=>d.mean);
    return means.slice(-cfg.formation.windowDays);
}
// ── Ice type ─────────────────────────────────────────────────────────────────
/** Ice type from the shape of the temperature curve (history + the next 3 days) and the detected cooling. */ function detectPattern(history, forecast, cooling = null, cfg = scoringConfig) {
    const p = cfg.patterns;
    const combined = [
        ...history,
        ...forecast.slice(0, 3)
    ];
    if (combined.length < 3) return 'insufficient-data';
    // Drastic cooling then cold: the ice stays fragile as long as the cold lasts
    if (cooling?.kind === 'drastic') return 'sudden-cooling';
    // Far too warm: the ice has melted / cannot form
    const warm = combined.filter((d)=>d.mean >= p.noIceMean).length;
    if (warm / combined.length >= 0.8 && combined.every((d)=>d.min > 0)) return 'no-ice';
    // Prolonged mild spell: nights above 0 °C for 2+ days up to the present, no cold buffer left
    let mildRun = 0;
    for(let i = history.length - 1; i >= 0 && history[i].min > 0; i--)mildRun++;
    const mildForecast = forecast.slice(0, 3).filter((d)=>d.min > 0).length;
    const mildDays = mildRun + (mildRun === history.length ? mildForecast : 0);
    if (mildDays >= 2 && (mildRun > 0 || history.every((d)=>d.mean > -2))) return 'prolonged-thaw';
    // Warming ahead after a cold period
    const w = p.warmingAhead;
    const warmDays = forecast.slice(0, 5).filter((d)=>d.max > w.maxAbove).length;
    if ((warmDays >= w.days || mildForecast >= 2) && history.some((d)=>d.mean < -2)) return 'thaw-incoming';
    // Stable around 0 °C: ductile "sorbet"
    const s = p.sorbet;
    const recent = [
        ...history.slice(-3),
        ...forecast.slice(0, 2)
    ];
    if (recent.every((d)=>Math.abs(d.mean) <= s.maxAbsMean && d.max <= s.maxTemp && d.min >= s.minTemp)) return 'sorbet';
    // Progressive cooling into intense cold (before "cold-brittle": it is the more specific case)
    if (cooling?.kind === 'progressive') return 'progressive-cooling';
    // Intense cold established
    const last2 = history.slice(-2);
    if (last2.length && last2.every((d)=>d.mean <= p.brittleMean)) return 'cold-brittle';
    // Recovery: a thaw, then freezing days up to now (the ice rebuilds if water still flows)
    const lastThaw = history.reduce((idx, d, i)=>d.max > cfg.decision.warmDayMax || d.min > 0 ? i : idx, -1);
    const after = history.slice(lastThaw + 1);
    if (lastThaw >= 0 && after.length >= p.refreezing.minDays && after.every((d)=>d.mean < p.refreezing.maxMean)) {
        return 'refreezing';
    }
    return 'cold-stable';
}
/**
 * The ice type must agree with the other weather signals, whatever the cold of the previous days:
 * rain or warm weather today means thaw, fresh snow hides the ice, a dry spell starves it.
 */ function refinePattern(pattern, decision) {
    if (pattern === 'no-ice' || pattern === 'sudden-cooling') return pattern;
    const bail = decision.bail.map((r)=>r.key);
    if (bail.includes('rain')) return 'rain-wash';
    const calm = [
        'cold-stable',
        'refreezing',
        'cold-brittle',
        'progressive-cooling'
    ];
    if (bail.length && calm.includes(pattern)) return bail.includes('overnight-warm') ? 'prolonged-thaw' : 'freeze-thaw';
    if (!bail.length) {
        const consider = decision.consider.map((r)=>r.key);
        const buried = consider.includes('snow-depth') || consider.includes('avalanche-precip');
        if (buried && [
            'cold-stable',
            'refreezing',
            'progressive-cooling'
        ].includes(pattern)) return 'snow-covered';
        if (consider.includes('dry') && pattern === 'cold-stable') return 'dry-ice';
    }
    return pattern;
}
// ── Sub-scores ───────────────────────────────────────────────────────────────
/**
 * Share (0-1) of night hours in the history that are clear, calm and cold: the ice surface then cools below
 * the air temperature. null if cloud or wind data are missing.
 */ function radiativeShare(data, cfg = scoringConfig) {
    const h = data.hourly;
    if (!h.cloud || !h.wind) return null;
    const r = cfg.formation.radiative;
    let nights = 0;
    let good = 0;
    // Fixed history window, so the score never depends on how many past days are displayed
    const from = `${addDays(todayOf(data), -cfg.analysis.historyDays)}T00:00`;
    h.time.forEach((t, i)=>{
        if (t >= data.nowIso || t < from) return;
        const hour = Number(t.slice(11, 13));
        if (hour < r.nightFrom && hour >= r.nightTo) return;
        const cloud = h.cloud[i];
        const wind = h.wind[i];
        const temp = h.temp[i];
        if (typeof cloud !== 'number' || typeof wind !== 'number' || typeof temp !== 'number') return;
        nights++;
        if (cloud <= r.cloudMax && wind <= r.windMax && temp <= r.tempMax) good++;
    });
    return nights ? good / nights : null;
}
function scoreFormation(data, history, forecast, cfg) {
    const f = cfg.formation;
    // No history at all (0 past days): fall back on the near forecast.
    const means = history.length ? formationMeans(data, history, cfg) : forecast.slice(0, 3).map((d)=>d.mean);
    const potential = netFreezingPotential(means);
    // Square root: growth is fast at first, then slows down (Stefan's law, asymptotic growth).
    const fddPts = f.parts.fdd * clamp(Math.sqrt(potential / f.fullFreezingPotential), 0, 1);
    let consecutive = 0;
    for(let i = means.length - 1; i >= 0 && means[i] < 0; i--)consecutive++;
    const consecutivePts = f.parts.consecutive * (Math.min(consecutive, f.consecutiveDaysForFull) / f.consecutiveDaysForFull);
    const share = radiativeShare(data, cfg);
    const radiativePts = share === null ? null : f.parts.radiative * share;
    // Without cloud/wind data the radiative part is dropped and the other two are rescaled to 100.
    const score = radiativePts === null ? (fddPts + consecutivePts) * 100 / (f.parts.fdd + f.parts.consecutive) : fddPts + consecutivePts + radiativePts;
    return {
        score: clamp(score),
        consecutive,
        details: {
            days: means.length,
            freezingPotential: potential,
            fullPotential: f.fullFreezingPotential,
            fddPts,
            consecutive,
            consecutivePts,
            radiativeShare: share,
            radiativePts
        }
    };
}
function scorePreservation(data, forecast, cfg) {
    const c = cfg.preservation;
    const today = todayOf(data);
    const pdd = positiveDegreeDays(data, today, addDays(today, c.horizonDays));
    return {
        score: 100 * Math.exp(-pdd / c.scalePdd),
        near: forecast.slice(0, c.horizonDays),
        details: {
            pdd,
            scale: c.scalePdd,
            days: c.horizonDays
        }
    };
}
function scoreThaw(data, pattern, cfg) {
    const t = cfg.thaw;
    const today = todayOf(data);
    const pdd = positiveDegreeDays(data, addDays(today, -t.lookBehindDays), addDays(today, 1));
    const raw = 100 * (1 - Math.exp(-pdd / t.scalePdd));
    const floorValue = t.floors[pattern] ?? 0;
    return {
        score: Math.max(raw, floorValue),
        details: {
            pdd,
            scale: t.scalePdd,
            days: t.lookBehindDays + 1,
            floor: raw < floorValue
        }
    };
}
/** Weighted mean of the sub-scores, then the effect of the ice type and of the decision aid. */ function combine(f, p, thaw, pattern, decision, cfg) {
    const w = cfg.weights;
    const a = cfg.adjustments;
    let score = w.formation * f + w.preservation * p + w.thawSafety * (100 - thaw);
    if (pattern === 'sudden-cooling') score -= a.shockPenalty;
    else if (pattern === 'cold-brittle') score -= a.brittlePenalty;
    else if (pattern === 'progressive-cooling') score -= a.progressivePenalty;
    else if (pattern === 'sorbet') score = Math.min(score, a.sorbetCap);
    const base = clamp(score);
    let cap = null;
    if (decision.verdict === 'bail') cap = cfg.decision.bailCap;
    else if (decision.warnings.length) cap = cfg.decision.warningCap;
    if (pattern === 'sudden-cooling') cap = Math.min(cap ?? 100, a.shockCap); // fragile even when frozen afterwards
    if (pattern === 'no-ice') cap = Math.min(cap ?? 100, a.noIceCap);
    if (cap !== null) score = Math.min(score, cap);
    const penalty = Math.min(cfg.decision.considerPenaltyMax, cfg.decision.considerPenalty * decision.consider.length);
    return {
        overall: clamp(score - penalty),
        base,
        cap,
        penalty
    };
}
// ── Entry point ──────────────────────────────────────────────────────────────
/** Score the ice potential of a location from its hourly weather. Pure function: same data → same score. */ function scoreIce(data, cfg = scoringConfig) {
    const { history, forecast } = splitDays(data, cfg);
    const decision = decide(data, cfg);
    const cooling = detectCooling(data, cfg);
    const pattern = refinePattern(detectPattern(history, forecast, cooling, cfg), decision);
    const formation = scoreFormation(data, history, forecast, cfg);
    const preservation = scorePreservation(data, forecast, cfg);
    const thaw = scoreThaw(data, pattern, cfg);
    const overall = combine(formation.score, preservation.score, thaw.score, pattern, decision, cfg);
    const validHours = data.hourly.temp.filter((v)=>typeof v === 'number').length;
    return {
        overall: Math.round(overall.overall),
        formation: Math.round(formation.score),
        preservation: Math.round(preservation.score),
        thawRisk: Math.round(thaw.score),
        pattern,
        cooling,
        today: scoreToday(data, cfg),
        decision,
        avalanche: avalancheIndicator(data, cfg),
        details: {
            formation: formation.details,
            preservation: preservation.details,
            thaw: thaw.details,
            overall: {
                base: overall.base,
                cap: overall.cap,
                penalty: overall.penalty
            }
        },
        fddHistory: fdd(history),
        fddForecast: fdd(forecast),
        consecutiveFreezingDays: formation.consecutive,
        confidence: data.hourly.time.length ? validHours / data.hourly.time.length : 0,
        history,
        forecast
    };
}

/** Minimum Leaflet zoom for the layer (below this the grid would cover too much area). */ const MIN_ZOOM = 5;
/**
 * Points per analysis. Each point costs about 3 Open-Meteo calls (hourly + season means), and the free API
 * allows 600 calls per minute: 64 points stay well below. The step adapts to the visible area, so zooming in
 * gives a finer grid (≈ 8 km for a valley, ≈ 1–2 km for a single cirque).
 */ const MAX_CELLS = 64;
/**
 * Leaflet overlay: smooth heat-map of the ice score over an area the user asks for (the visible map), never
 * recomputed by itself when the map moves, to spare the API's rate limit. Scores are lightly smoothed and
 * bilinearly interpolated into an image. Changing the day or the settings redraws the same area from cached points.
 */ class IceMapLayer {
    getParams;
    onStatus;
    overlay = null;
    active = false;
    timer;
    token = 0;
    area = null;
    constructor(getParams, onStatus){
        this.getParams = getParams;
        this.onStatus = onStatus;
    }
    enable() {
        if (this.active) return;
        this.active = true;
        map.on('moveend', this.onMove);
        this.analyse();
    }
    disable() {
        map.off('moveend', this.onMove);
        clearTimeout(this.timer);
        this.token++;
        this.active = false;
        this.area = null;
        this.overlay?.remove();
        this.overlay = null;
        this.onStatus('off');
    }
    /** Analyse the visible map: a new area, at the finest step that keeps ≤ MAX_CELLS points. */ analyse = ()=>{
        if (!this.active) return;
        if (map.getZoom() < MIN_ZOOM) {
            this.onStatus('zoom');
            return;
        }
        this.area = this.visibleArea();
        void this.draw();
    };
    /** Redraw the same area (day, model or settings changed): its points are cached, so this is free. */ schedule = ()=>{
        clearTimeout(this.timer);
        this.timer = setTimeout(()=>this.area ? void this.draw() : this.analyse(), 300);
    };
    visibleArea() {
        const b = map.getBounds();
        const grid = buildGrid({
            south: b.getSouth(),
            west: b.getWest(),
            north: b.getNorth(),
            east: b.getEast()
        }, MAX_CELLS);
        return {
            ...grid,
            km: stepKm(grid.step, (b.getSouth() + b.getNorth()) / 2)
        };
    }
    /** The map moved: say so when the analysed area no longer matches the view, without fetching anything. */ onMove = ()=>{
        if (!this.active || !this.area?.cells.length) return;
        if (map.getZoom() < MIN_ZOOM) return this.onStatus('zoom');
        const view = this.visibleArea();
        const a = this.area;
        const first = a.cells[0];
        const inside = view.cells.every((c)=>c.lat >= first.south && c.lat <= first.south + a.rows * a.step && c.lon >= first.west && c.lon <= first.west + a.cols * a.step);
        this.onStatus(view.step === a.step && inside ? 'ready' : 'moved', a.km);
    };
    async draw() {
        const area = this.area;
        if (!this.active || !area?.cells.length) return;
        const token = ++this.token;
        const { step, rows, cols, cells, km } = area;
        this.onStatus('loading');
        const { model, cfg, day = 0 } = this.getParams();
        try {
            // The shortest windows the scores need: the display range does not matter for the map.
            const data = await fetchWeatherGrid(cells, {
                ...requestWindow(1, 1, cfg),
                model
            });
            if (token !== this.token) return; // superseded by a newer request
            const raw = data.map((f)=>f ? scoreIce(atDay(f, day), cfg).overall : null);
            const values = smoothGrid(raw, rows, cols, 1);
            const scale = Math.max(4, Math.floor(512 / Math.max(rows, cols)));
            const width = Math.min(768, cols * scale);
            const height = Math.min(768, rows * scale);
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            const south = cells[0].south;
            const west = cells[0].west;
            const pixels = renderRaster({
                values,
                rows,
                cols,
                south,
                west,
                step,
                width,
                height
            });
            const img = ctx.createImageData(width, height);
            img.data.set(pixels);
            ctx.putImageData(img, 0, 0);
            const bounds = new L.LatLngBounds({
                lat: south,
                lng: west
            }, {
                lat: south + rows * step,
                lng: west + cols * step
            });
            this.overlay?.remove();
            this.overlay = new L.ImageOverlay(canvas.toDataURL(), bounds, {
                opacity: 1,
                interactive: false
            }).addTo(map);
            this.onStatus('ready', km, data.find((f)=>f)?.model);
            this.onMove(); // the map may have moved while loading
        } catch (e) {
            if (token === this.token) this.onStatus(e instanceof WeatherError && e.code === 'rate-limit' ? 'limit' : 'error');
        }
    }
}

const isNum$1 = (v)=>typeof v === 'number' && Number.isFinite(v);
/**
 * Everything that spoils one daylight hour, worst first. Bad: rapid cooling (collapse risk), rain, too warm,
 * storm wind. Fair: wet (just above 0 °C), snowing, windy, direct sun on ice close to 0 °C, or very cold
 * (brittle). When the icefall's aspect is known, the sun is already in the corrected temperature, so it is
 * not counted twice.
 */ function hourIssues(x, aspectKnown, cfg = scoringConfig) {
    const w = cfg.window;
    if (x.temp === null) return [];
    const out = [];
    const add = (cause, quality)=>out.push({
            cause,
            quality
        });
    if (x.coolingRate >= w.coolingRateCH) add('cooling', 'bad');
    if (x.rain >= w.rainMm) add('rain', 'bad');
    if (x.temp > w.fairMax) add('warm', 'bad');
    if (x.wind >= w.windBad) add('wind', 'bad');
    if (x.temp > w.goodMax && x.temp <= w.fairMax) add('warm', 'fair');
    if (x.snow >= w.snowCmH) add('snow', 'fair');
    if (x.wind >= w.windFair && x.wind < w.windBad) add('wind', 'fair');
    if (!aspectKnown && x.clear && x.temp > w.sunTempMin) add('sun', 'fair');
    if (x.temp < w.brittleMin) add('cold', 'fair');
    return out;
}
/** Quality of one daylight hour and its main cause (the worst issue). */ function rate(x, aspectKnown, cfg) {
    const issues = hourIssues(x, aspectKnown, cfg);
    const quality = x.temp === null ? 'bad' : issues[0]?.quality ?? 'good';
    return {
        quality,
        cause: issues[0]?.cause ?? null,
        issues
    };
}
/** Most frequent cause among the slots (null if none). */ function mainCause(slots) {
    const count = new Map();
    slots.forEach((s)=>s.cause && count.set(s.cause, (count.get(s.cause) ?? 0) + 1));
    return [
        ...count.entries()
    ].sort((a, b)=>b[1] - a[1])[0]?.[0] ?? null;
}
/** Longest run of upcoming, consecutive hours whose quality is in `accept`. */ function longestRun(slots, accept) {
    const usable = (s)=>!!s && !s.past && accept.includes(s.quality);
    let best = null;
    let start = -1;
    for(let i = 0; i <= slots.length; i++){
        const contiguous = start < 0 || slots[i - 1]?.hour === (slots[i]?.hour ?? -1) - 1;
        if (usable(slots[i]) && contiguous) {
            if (start < 0) start = i;
            continue;
        }
        if (start >= 0 && (!best || i - start > best[1] - best[0])) best = [
            start,
            i
        ];
        start = usable(slots[i]) ? i : -1; // a gap in the hours starts a new run here
    }
    return best;
}
/**
 * Best hours to climb on the data's "today" (shift `nowIso` to analyse another day): daylight hours with the
 * ice in its usual climbable range (just below 0 to ≈ −12 °C), no rain, little wind or snow, no sun on ice
 * close to 0 °C. Uses the site-corrected temperatures, so a sunny south face loses its warm midday hours.
 */ function bestWindow(data, cfg = scoringConfig) {
    const h = data.hourly;
    const date = todayOf(data);
    const nowHour = data.nowIso.slice(0, 13);
    const aspectKnown = !!data.site && data.site.aspect !== 'none';
    const val = (arr, i)=>isNum$1(arr?.[i]) ? arr[i] : 0;
    const hours = h.time.flatMap((time, i)=>{
        if (time.slice(0, 10) !== date) return [];
        const hour = Number(time.slice(11, 13));
        const flag = h.isDay?.[i];
        const isDay = isNum$1(flag) ? flag > 0 : hour >= cfg.site.dayFrom && hour < cfg.site.dayTo;
        if (!isDay) return [];
        const temp = isNum$1(h.temp[i]) ? h.temp[i] : null;
        const cloud = h.cloud?.[i];
        const weather = {
            temp,
            rain: val(h.rain, i),
            snow: val(h.snowfall, i),
            wind: Math.max(val(h.wind, i), val(h.gust, i)),
            clear: isNum$1(cloud) && cloud <= cfg.window.sunCloudMax,
            coolingRate: isNum$1(h.temp[i - 3]) && temp !== null ? (h.temp[i - 3] - temp) / 3 : 0
        };
        const shown = {
            rain: weather.rain,
            snow: weather.snow,
            wind: weather.wind,
            cloud: isNum$1(cloud) ? cloud : null,
            coolingRate: weather.coolingRate
        };
        return [
            {
                hour,
                temp,
                ...rate(weather, aspectKnown, cfg),
                weather: shown,
                past: time < nowHour
            }
        ];
    });
    if (!hours.length) return null;
    const result = (q, run, reason)=>{
        const temps = run ? hours.slice(run[0], run[1]).map((s)=>s.temp).filter(isNum$1) : [];
        return {
            date,
            hours,
            start: run ? hours[run[0]].hour : null,
            end: run ? hours[run[1] - 1].hour + 1 : null,
            quality: q,
            reason,
            minC: temps.length ? Math.min(...temps) : null,
            maxC: temps.length ? Math.max(...temps) : null
        };
    };
    if (hours.every((s)=>s.past)) return result('none', null, 'over');
    const good = longestRun(hours, [
        'good'
    ]);
    if (good && good[1] - good[0] >= cfg.window.minHours) return result('good', good, null);
    const fair = longestRun(hours, [
        'good',
        'fair'
    ]);
    if (fair && fair[1] - fair[0] >= cfg.window.minHours) {
        return result('fair', fair, mainCause(hours.slice(fair[0], fair[1])));
    }
    const upcoming = hours.filter((s)=>!s.past);
    return result('none', null, mainCause(upcoming.filter((s)=>s.quality === 'bad')) ?? mainCause(upcoming));
}

const DAY_MS = 86_400_000;
/** One row per day of the series, for the day-by-day table. */ function dailyRows(data) {
    const today = todayOf(data);
    const h = data.hourly;
    return toDailyStats(h).map((d)=>{
        return {
            date: d.date,
            offset: Math.round((Date.parse(d.date) - Date.parse(today)) / DAY_MS),
            min: d.min,
            max: d.max,
            rainMm: d.rainMm,
            snowCm: d.snowCm,
            windKmh: d.maxWind,
            gustKmh: d.maxGust,
            windDir: prevailingDirection(h.time.map((t, i)=>t.slice(0, 10) === d.date ? h.wind?.[i] ?? null : null), h.windDir ?? [])
        };
    });
}

function spreadOf(scores, cfg) {
    const spread = Math.max(...scores) - Math.min(...scores);
    const c = cfg.compare;
    return {
        spread,
        reliability: spread <= c.highSpread ? 'high' : spread <= c.mediumSpread ? 'medium' : 'low'
    };
}
/** Models to compare with the one in use: the configured references, without duplicates. */ function comparisonModels(used, cfg = scoringConfig) {
    return cfg.compare.models.filter((m)=>m !== used).slice(0, cfg.compare.maxModels - 1);
}
/**
 * Agreement between weather models: when independent models give close scores, the forecast is more
 * trustworthy; a large spread means the situation is uncertain (typically a temperature close to 0 °C).
 */ function agreement(runs, cfg = scoringConfig) {
    if (runs.length < 2) return null;
    const weather = runs.map((r)=>r.result.today.score);
    return {
        runs,
        ...spreadOf(runs.map((r)=>r.result.overall), cfg),
        weather: weather.every((v)=>v != null) ? spreadOf(weather, cfg) : null
    };
}

const ASPECTS = [
    'none',
    'N',
    'E',
    'S',
    'W'
];
const DEFAULT_SITE = {
    altitude: null,
    aspect: 'none'
};
const isNum = (v)=>typeof v === 'number' && Number.isFinite(v);
const hourOf = (time)=>Number(time.slice(11, 13));
/** Temperature shift (°C) from the data point's elevation to the icefall's altitude. */ function altitudeShift(elevation, altitude, cfg = scoringConfig) {
    if (!isNum(elevation) || !isNum(altitude)) return 0;
    return -cfg.site.lapseRatePerM * (altitude - elevation);
}
/** Daylight flags per hour: `is_day` when available, a fixed window otherwise. */ function daylight(h, cfg) {
    return h.time.map((time, i)=>{
        const flag = h.isDay?.[i];
        if (isNum(flag)) return flag > 0;
        const hour = hourOf(time);
        return hour >= cfg.site.dayFrom && hour < cfg.site.dayTo;
    });
}
/**
 * Hours that get direct sun on a face of the given aspect: east = first half of the daylight,
 * west = second half, south = the central 60 %, north = none (winter sun stays low and south).
 */ function sunHours(h, aspect, cfg = scoringConfig) {
    const day = daylight(h, cfg);
    const out = h.time.map(()=>false);
    if (aspect === 'none' || aspect === 'N') return out;
    const byDate = new Map();
    h.time.forEach((time, i)=>{
        if (!day[i]) return;
        const date = time.slice(0, 10);
        byDate.set(date, [
            ...byDate.get(date) ?? [],
            i
        ]);
    });
    for (const idx of byDate.values()){
        const n = idx.length;
        const [from, to] = aspect === 'E' ? [
            0,
            Math.ceil(n / 2)
        ] : aspect === 'W' ? [
            Math.floor(n / 2),
            n
        ] : [
            Math.round(n * 0.2),
            n - Math.round(n * 0.2)
        ];
        idx.slice(from, to).forEach((i)=>out[i] = true);
    }
    return out;
}
/**
 * Correct the weather of the data point to the icefall: temperature shifted with altitude (lapse rate),
 * rain ↔ snow re-split where the shift crosses the threshold, and sun warming on sunny hours of exposed faces.
 * Returns the input unchanged when there is nothing to correct.
 */ function applySite(data, site, cfg = scoringConfig) {
    const c = cfg.site;
    const shiftC = altitudeShift(data.elevation, site.altitude, cfg);
    const gain = site.aspect === 'none' ? 0 : c.sunGainC[site.aspect];
    if (!shiftC && !gain) return {
        ...data,
        site: {
            ...site,
            shiftC: 0
        }
    };
    const h = data.hourly;
    const sunny = gain ? sunHours(h, site.aspect, cfg) : [];
    const temp = h.temp.map((v, i)=>{
        if (!isNum(v)) return v;
        const cloud = h.cloud?.[i];
        const sun = sunny[i] ? gain * (1 - (isNum(cloud) ? cloud : 50) / 100) : 0;
        return v + shiftC + sun;
    });
    // Re-split precipitation where the altitude shift (not the sun) moves the air across the snow line.
    let rain = h.rain;
    let snowfall = h.snowfall;
    if (shiftC && rain && snowfall) {
        rain = [
            ...rain
        ];
        snowfall = [
            ...snowfall
        ];
        h.temp.forEach((v, i)=>{
            if (!isNum(v)) return;
            const air = v + shiftC;
            const r = rain[i];
            const s = snowfall[i];
            if (air <= c.rainToSnowC && isNum(r) && r > 0) {
                snowfall[i] = (isNum(s) ? s : 0) + r * c.snowCmPerMm;
                rain[i] = 0;
            } else if (air >= c.snowToRainC && isNum(s) && s > 0) {
                rain[i] = (isNum(r) ? r : 0) + s / c.snowCmPerMm;
                snowfall[i] = 0;
            }
        });
    }
    const daily = data.daily && {
        time: data.daily.time,
        mean: data.daily.mean.map((v)=>isNum(v) ? v + shiftC : v)
    };
    return {
        ...data,
        hourly: {
            ...h,
            temp,
            rain,
            snowfall
        },
        daily,
        site: {
            ...site,
            shiftC
        }
    };
}

const EMPTY = {
    favorites: [],
    presets: [],
    updated: 0
};
const newId = ()=>`${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
/** Parse stored JSON, dropping anything malformed. */ function parseUserData(raw) {
    if (!raw) return {
        ...EMPTY
    };
    try {
        const v = JSON.parse(raw);
        return {
            favorites: Array.isArray(v.favorites) ? v.favorites.filter((f)=>f && typeof f.lat === 'number') : [],
            presets: Array.isArray(v.presets) ? v.presets.filter((p)=>typeof p === 'string') : [],
            updated: typeof v.updated === 'number' ? v.updated : 0
        };
    } catch  {
        return {
            ...EMPTY
        };
    }
}
/** The most recently changed copy wins. */ const newest = (a, b)=>b.updated > a.updated ? b : a;
const localBackend = (key, storage = localStorage)=>({
        read: async ()=>storage.getItem(key),
        write: async (value)=>storage.setItem(key, value)
    });
/**
 * Local copy (always) + remote copy (Windy account, when logged in) so favourites follow
 * the user to every device. Remote failures never block the plugin.
 */ class UserStore {
    local;
    remote;
    data = {
        ...EMPTY
    };
    constructor(local, remote){
        this.local = local;
        this.remote = remote;
    }
    async load() {
        this.data = parseUserData(await this.local.read());
        try {
            const remote = await this.remote();
            if (remote) {
                const theirs = parseUserData(await remote.read());
                this.data = newest(this.data, theirs);
                await this.local.write(JSON.stringify(this.data));
            }
        } catch  {
        // offline or logged out: keep the local copy
        }
        return this.data;
    }
    async save(change) {
        this.data = {
            ...this.data,
            ...change,
            updated: Date.now()
        };
        const json = JSON.stringify(this.data);
        await this.local.write(json);
        try {
            await (await this.remote())?.write(json);
        } catch  {
        // the next save or load will sync
        }
        return this.data;
    }
}

const KEY$1 = 'user-data';
const options = {
    withCredentials: true,
    cache: false
};
/**
 * Windy plugin storage (per-user key/value store, see the template's example 08).
 * Namespace `<author id>:<plugin name>`: the plugin is private, so the author is the logged-in user.
 * Returns null when the user is not logged in.
 */ async function windyBackend(pluginName) {
    if (!await isLoggedInPromise()) return null;
    const url = `/plugins/v1/storage/${getUserId()}:${pluginName}/items/${KEY$1}`;
    return {
        read: async ()=>{
            try {
                const { data } = await get(url, options);
                return data.value;
            } catch (e) {
                if (e instanceof HttpError && e.status === 404) return null;
                throw e;
            }
        },
        write: async (value)=>{
            await put(url, {
                ...options,
                data: {
                    value
                }
            });
        }
    };
}

/**
 * The part of the data the user chose to DISPLAY: `pastDays` before today and `forecastDays` from today.
 * Scores are always computed on the full data (fixed analysis windows); only charts and tables use this.
 */ function displayWindow(data, pastDays, forecastDays) {
    const today = todayOf(data);
    const from = `${addDays(today, -pastDays)}T00:00`;
    const to = `${addDays(today, forecastDays)}T00:00`;
    const keep = data.hourly.time.map((t)=>t >= from && t < to);
    const pick = (arr)=>arr?.filter((_, i)=>keep[i]);
    const hourly = {
        time: pick(data.hourly.time),
        temp: pick(data.hourly.temp),
        rain: pick(data.hourly.rain),
        snowfall: pick(data.hourly.snowfall),
        wind: pick(data.hourly.wind),
        gust: pick(data.hourly.gust),
        windDir: pick(data.hourly.windDir),
        snowDepth: pick(data.hourly.snowDepth),
        cloud: pick(data.hourly.cloud),
        isDay: pick(data.hourly.isDay)
    };
    return {
        ...data,
        hourly
    };
}
/** FDD over the displayed days before today (days with too few hours are skipped, as in the scores). */ function displayedPastFdd(shown) {
    const today = todayOf(shown);
    const minHours = 24 * scoringConfig.minDayCoverage;
    return fdd(toDailyStats(shown.hourly).filter((d)=>d.date < today && d.validHours >= minHours));
}

/* src/ui/components/Card.svelte generated by Svelte v4.2.20 */

function add_css$j(target) {
	append_styles(target, "svelte-7g97ci", ".icx-card.svelte-7g97ci{color:#fff;background:#23262b;border:1px solid #2f333a;border-radius:16px;padding:14px 16px;margin:12px 0}header.svelte-7g97ci{display:flex;align-items:center;gap:2px;font-weight:700;font-size:14px;margin-bottom:10px}.info-btn{background:none;border:0;cursor:pointer;color:#29b6f6;padding:2px 6px;font-size:15px}.infobox{white-space:pre-line;background:rgba(41, 182, 246, 0.12);border-left:3px solid #29b6f6;padding:6px 8px;margin:0 0 8px;font-size:12px;border-radius:0 8px 8px 0}");
}

// (2:4) {#if title}
function create_if_block$g(ctx) {
	let header;
	let t0;
	let t1;
	let t2;
	let if_block1_anchor;
	let if_block0 = /*info*/ ctx[1] && create_if_block_2$8(ctx);
	let if_block1 = /*open*/ ctx[2] && /*info*/ ctx[1] && create_if_block_1$d(ctx);

	return {
		c() {
			header = element("header");
			t0 = text(/*title*/ ctx[0]);
			t1 = space();
			if (if_block0) if_block0.c();
			t2 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			attr(header, "class", "svelte-7g97ci");
		},
		m(target, anchor) {
			insert(target, header, anchor);
			append(header, t0);
			append(header, t1);
			if (if_block0) if_block0.m(header, null);
			insert(target, t2, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*title*/ 1) set_data(t0, /*title*/ ctx[0]);

			if (/*info*/ ctx[1]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_2$8(ctx);
					if_block0.c();
					if_block0.m(header, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*open*/ ctx[2] && /*info*/ ctx[1]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1$d(ctx);
					if_block1.c();
					if_block1.m(if_block1_anchor.parentNode, if_block1_anchor);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(header);
				detach(t2);
				detach(if_block1_anchor);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d(detaching);
		}
	};
}

// (5:12) {#if info}
function create_if_block_2$8(ctx) {
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			button = element("button");
			button.textContent = "ⓘ";
			attr(button, "class", "info-btn");
			attr(button, "aria-label", "info");
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[5]);
				mounted = true;
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(button);
			}

			mounted = false;
			dispose();
		}
	};
}

// (7:8) {#if open && info}
function create_if_block_1$d(ctx) {
	let p;
	let t;

	return {
		c() {
			p = element("p");
			t = text(/*info*/ ctx[1]);
			attr(p, "class", "infobox");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t);
		},
		p(ctx, dirty) {
			if (dirty & /*info*/ 2) set_data(t, /*info*/ ctx[1]);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

function create_fragment$j(ctx) {
	let section;
	let t;
	let current;
	let if_block = /*title*/ ctx[0] && create_if_block$g(ctx);
	const default_slot_template = /*#slots*/ ctx[4].default;
	const default_slot = create_slot(default_slot_template, ctx, /*$$scope*/ ctx[3], null);

	return {
		c() {
			section = element("section");
			if (if_block) if_block.c();
			t = space();
			if (default_slot) default_slot.c();
			attr(section, "class", "icx-card svelte-7g97ci");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			if (if_block) if_block.m(section, null);
			append(section, t);

			if (default_slot) {
				default_slot.m(section, null);
			}

			current = true;
		},
		p(ctx, [dirty]) {
			if (/*title*/ ctx[0]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block$g(ctx);
					if_block.c();
					if_block.m(section, t);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (default_slot) {
				if (default_slot.p && (!current || dirty & /*$$scope*/ 8)) {
					update_slot_base(
						default_slot,
						default_slot_template,
						ctx,
						/*$$scope*/ ctx[3],
						!current
						? get_all_dirty_from_scope(/*$$scope*/ ctx[3])
						: get_slot_changes(default_slot_template, /*$$scope*/ ctx[3], dirty, null),
						null
					);
				}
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
				detach(section);
			}

			if (if_block) if_block.d();
			if (default_slot) default_slot.d(detaching);
		}
	};
}

function instance$j($$self, $$props, $$invalidate) {
	let { $$slots: slots = {}, $$scope } = $$props;
	let { title = '' } = $$props;
	let { info = '' } = $$props;
	let open = false;
	const click_handler = () => $$invalidate(2, open = !open);

	$$self.$$set = $$props => {
		if ('title' in $$props) $$invalidate(0, title = $$props.title);
		if ('info' in $$props) $$invalidate(1, info = $$props.info);
		if ('$$scope' in $$props) $$invalidate(3, $$scope = $$props.$$scope);
	};

	return [title, info, open, $$scope, slots, click_handler];
}

class Card extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$j, create_fragment$j, safe_not_equal, { title: 0, info: 1 }, add_css$j);
	}
}

/* src/ui/components/AdviceCard.svelte generated by Svelte v4.2.20 */

function add_css$i(target) {
	append_styles(target, "svelte-1se0u9p", ".lead.svelte-1se0u9p{margin:0 0 6px;font-weight:600}.sub.svelte-1se0u9p{font-weight:700;font-size:12px;margin:10px 0 4px;opacity:0.85}ul.svelte-1se0u9p{list-style:none;margin:4px 0;padding:0;font-size:13px}ul.small.svelte-1se0u9p{font-size:12px;opacity:0.85}.bail.svelte-1se0u9p{color:#ef5350}.warn.svelte-1se0u9p{color:#ffa726}.disclaimer.svelte-1se0u9p{border-top:1px solid rgba(128, 128, 128, 0.3);padding-top:6px}");
}

function get_each_context$g(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[4] = list[i];
	return child_ctx;
}

function get_each_context_1$4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[7] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[7] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[7] = list[i];
	return child_ctx;
}

// (4:4) {#if hasAttention}
function create_if_block$f(ctx) {
	let div;
	let t0_value = /*t*/ ctx[0].advice.attention + "";
	let t0;
	let t1;
	let ul;
	let t2;
	let t3;
	let each_value_3 = ensure_array_like(/*result*/ ctx[1].decision.bail);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks_2[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let each_value_2 = ensure_array_like(/*result*/ ctx[1].decision.warnings);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks_1[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	let each_value_1 = ensure_array_like(/*result*/ ctx[1].decision.consider);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1$4(get_each_context_1$4(ctx, each_value_1, i));
	}

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = space();
			ul = element("ul");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t2 = space();

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t3 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "sub svelte-1se0u9p");
			attr(ul, "class", "svelte-1se0u9p");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			insert(target, t1, anchor);
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(ul, null);
				}
			}

			append(ul, t2);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(ul, null);
				}
			}

			append(ul, t3);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*t*/ ctx[0].advice.attention + "")) set_data(t0, t0_value);

			if (dirty & /*t, result, format*/ 11) {
				each_value_3 = ensure_array_like(/*result*/ ctx[1].decision.bail);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
					} else {
						each_blocks_2[i] = create_each_block_3(child_ctx);
						each_blocks_2[i].c();
						each_blocks_2[i].m(ul, t2);
					}
				}

				for (; i < each_blocks_2.length; i += 1) {
					each_blocks_2[i].d(1);
				}

				each_blocks_2.length = each_value_3.length;
			}

			if (dirty & /*t, result, format*/ 11) {
				each_value_2 = ensure_array_like(/*result*/ ctx[1].decision.warnings);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_2(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(ul, t3);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_2.length;
			}

			if (dirty & /*t, result, format*/ 11) {
				each_value_1 = ensure_array_like(/*result*/ ctx[1].decision.consider);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1$4(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1$4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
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
				detach(div);
				detach(t1);
				detach(ul);
			}

			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
		}
	};
}

// (7:12) {#each result.decision.bail as r}
function create_each_block_3(ctx) {
	let li;
	let t0;
	let t1_value = fill(/*t*/ ctx[0].advice.bail[/*r*/ ctx[7].key], { v: /*format*/ ctx[3](/*r*/ ctx[7].value) }) + "";
	let t1;

	return {
		c() {
			li = element("li");
			t0 = text("⛔ ");
			t1 = text(t1_value);
			attr(li, "class", "bail svelte-1se0u9p");
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, t0);
			append(li, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*t, result*/ 3 && t1_value !== (t1_value = fill(/*t*/ ctx[0].advice.bail[/*r*/ ctx[7].key], { v: /*format*/ ctx[3](/*r*/ ctx[7].value) }) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (10:12) {#each result.decision.warnings as r}
function create_each_block_2(ctx) {
	let li;
	let t0;
	let t1_value = fill(/*t*/ ctx[0].advice.warn[/*r*/ ctx[7].key], { v: /*format*/ ctx[3](/*r*/ ctx[7].value) }) + "";
	let t1;

	return {
		c() {
			li = element("li");
			t0 = text("⚠️ ");
			t1 = text(t1_value);
			attr(li, "class", "warn svelte-1se0u9p");
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, t0);
			append(li, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*t, result*/ 3 && t1_value !== (t1_value = fill(/*t*/ ctx[0].advice.warn[/*r*/ ctx[7].key], { v: /*format*/ ctx[3](/*r*/ ctx[7].value) }) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (13:12) {#each result.decision.consider as r}
function create_each_block_1$4(ctx) {
	let li;
	let t0;
	let t1_value = fill(/*t*/ ctx[0].advice.consider[/*r*/ ctx[7].key], { v: /*format*/ ctx[3](/*r*/ ctx[7].value) }) + "";
	let t1;
	let t2;

	return {
		c() {
			li = element("li");
			t0 = text("• ");
			t1 = text(t1_value);
			t2 = space();
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, t0);
			append(li, t1);
			append(li, t2);
		},
		p(ctx, dirty) {
			if (dirty & /*t, result*/ 3 && t1_value !== (t1_value = fill(/*t*/ ctx[0].advice.consider[/*r*/ ctx[7].key], { v: /*format*/ ctx[3](/*r*/ ctx[7].value) }) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (21:8) {#each t.advice.onSite as item}
function create_each_block$g(ctx) {
	let li;
	let t0;
	let t1_value = /*item*/ ctx[4] + "";
	let t1;

	return {
		c() {
			li = element("li");
			t0 = text("• ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, t0);
			append(li, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*item*/ ctx[4] + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (1:0) <Card title={t.advice.title} info={t.advice.info}>
function create_default_slot$c(ctx) {
	let p0;
	let t0_value = /*t*/ ctx[0].advice.byType[/*result*/ ctx[1].pattern] + "";
	let t0;
	let t1;
	let t2;
	let div;
	let t3;
	let t4_value = /*t*/ ctx[0].advice.onSiteTitle + "";
	let t4;
	let t5;
	let ul;
	let t6;
	let p1;
	let t7;
	let t8_value = /*t*/ ctx[0].advice.disclaimer + "";
	let t8;
	let t9;
	let p2;
	let t10_value = /*t*/ ctx[0].app.source + "";
	let t10;
	let t11;
	let t12_value = /*t*/ ctx[0].advice.credit + "";
	let t12;
	let if_block = /*hasAttention*/ ctx[2] && create_if_block$f(ctx);
	let each_value = ensure_array_like(/*t*/ ctx[0].advice.onSite);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$g(get_each_context$g(ctx, each_value, i));
	}

	return {
		c() {
			p0 = element("p");
			t0 = text(t0_value);
			t1 = space();
			if (if_block) if_block.c();
			t2 = space();
			div = element("div");
			t3 = text("🔎 ");
			t4 = text(t4_value);
			t5 = space();
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t6 = space();
			p1 = element("p");
			t7 = text("⚠️ ");
			t8 = text(t8_value);
			t9 = space();
			p2 = element("p");
			t10 = text(t10_value);
			t11 = space();
			t12 = text(t12_value);
			attr(p0, "class", "lead svelte-1se0u9p");
			attr(div, "class", "sub svelte-1se0u9p");
			attr(ul, "class", "small svelte-1se0u9p");
			attr(p1, "class", "size-xs muted disclaimer svelte-1se0u9p");
			attr(p2, "class", "size-xs muted");
		},
		m(target, anchor) {
			insert(target, p0, anchor);
			append(p0, t0);
			insert(target, t1, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, t2, anchor);
			insert(target, div, anchor);
			append(div, t3);
			append(div, t4);
			insert(target, t5, anchor);
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}

			insert(target, t6, anchor);
			insert(target, p1, anchor);
			append(p1, t7);
			append(p1, t8);
			insert(target, t9, anchor);
			insert(target, p2, anchor);
			append(p2, t10);
			append(p2, t11);
			append(p2, t12);
		},
		p(ctx, dirty) {
			if (dirty & /*t, result*/ 3 && t0_value !== (t0_value = /*t*/ ctx[0].advice.byType[/*result*/ ctx[1].pattern] + "")) set_data(t0, t0_value);

			if (/*hasAttention*/ ctx[2]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block$f(ctx);
					if_block.c();
					if_block.m(t2.parentNode, t2);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty & /*t*/ 1 && t4_value !== (t4_value = /*t*/ ctx[0].advice.onSiteTitle + "")) set_data(t4, t4_value);

			if (dirty & /*t*/ 1) {
				each_value = ensure_array_like(/*t*/ ctx[0].advice.onSite);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$g(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$g(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty & /*t*/ 1 && t8_value !== (t8_value = /*t*/ ctx[0].advice.disclaimer + "")) set_data(t8, t8_value);
			if (dirty & /*t*/ 1 && t10_value !== (t10_value = /*t*/ ctx[0].app.source + "")) set_data(t10, t10_value);
			if (dirty & /*t*/ 1 && t12_value !== (t12_value = /*t*/ ctx[0].advice.credit + "")) set_data(t12, t12_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p0);
				detach(t1);
				detach(t2);
				detach(div);
				detach(t5);
				detach(ul);
				detach(t6);
				detach(p1);
				detach(t9);
				detach(p2);
			}

			if (if_block) if_block.d(detaching);
			destroy_each(each_blocks, detaching);
		}
	};
}

function create_fragment$i(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[0].advice.title,
				info: /*t*/ ctx[0].advice.info,
				$$slots: { default: [create_default_slot$c] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t*/ 1) card_changes.title = /*t*/ ctx[0].advice.title;
			if (dirty & /*t*/ 1) card_changes.info = /*t*/ ctx[0].advice.info;

			if (dirty & /*$$scope, t, result, hasAttention*/ 16391) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$i($$self, $$props, $$invalidate) {
	let hasAttention;
	let { t } = $$props;
	let { result } = $$props;
	const format = v => measure(t, v);

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('result' in $$props) $$invalidate(1, result = $$props.result);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*result*/ 2) {
			$$invalidate(2, hasAttention = result.decision.bail.length + result.decision.warnings.length + result.decision.consider.length > 0);
		}
	};

	return [t, result, hasAttention, format];
}

class AdviceCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$i, create_fragment$i, safe_not_equal, { t: 0, result: 1 }, add_css$i);
	}
}

/* src/ui/components/AvalancheCard.svelte generated by Svelte v4.2.20 */

function add_css$h(target) {
	append_styles(target, "svelte-1s206zr", ".scale.svelte-1s206zr{display:flex;gap:3px;margin-bottom:6px}.step.svelte-1s206zr{flex:1;text-align:center;font-size:10px;padding:6px 2px;border-radius:6px;color:#000;opacity:0.28;font-weight:600}.step.on.svelte-1s206zr{opacity:1;transform:scale(1.06);box-shadow:0 2px 8px rgba(0, 0, 0, 0.35)}a.svelte-1s206zr{color:#29b6f6}");
}

function get_each_context$f(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[4] = list[i];
	child_ctx[6] = i;
	return child_ctx;
}

// (4:4) {:else}
function create_else_block$8(ctx) {
	let div0;
	let t0;
	let div1;
	let t1;
	let t2;
	let p;
	let t3_value = /*t*/ ctx[0].avalanche.advice[/*avalanche*/ ctx[1].level - 1] + "";
	let t3;
	let each_value = ensure_array_like(/*COLORS*/ ctx[3]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$f(get_each_context$f(ctx, each_value, i));
	}

	let if_block = /*avalanche*/ ctx[1].rainOnSnow && create_if_block_1$c(ctx);

	return {
		c() {
			div0 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t0 = space();
			div1 = element("div");
			t1 = text(/*detail*/ ctx[2]);
			t2 = space();
			p = element("p");
			t3 = text(t3_value);
			if (if_block) if_block.c();
			attr(div0, "class", "scale svelte-1s206zr");
			attr(div1, "class", "size-xs muted");
			attr(p, "class", "size-s");
		},
		m(target, anchor) {
			insert(target, div0, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div0, null);
				}
			}

			insert(target, t0, anchor);
			insert(target, div1, anchor);
			append(div1, t1);
			insert(target, t2, anchor);
			insert(target, p, anchor);
			append(p, t3);
			if (if_block) if_block.m(p, null);
		},
		p(ctx, dirty) {
			if (dirty & /*avalanche, COLORS, t*/ 11) {
				each_value = ensure_array_like(/*COLORS*/ ctx[3]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$f(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$f(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div0, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty & /*detail*/ 4) set_data(t1, /*detail*/ ctx[2]);
			if (dirty & /*t, avalanche*/ 3 && t3_value !== (t3_value = /*t*/ ctx[0].avalanche.advice[/*avalanche*/ ctx[1].level - 1] + "")) set_data(t3, t3_value);

			if (/*avalanche*/ ctx[1].rainOnSnow) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_1$c(ctx);
					if_block.c();
					if_block.m(p, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t0);
				detach(div1);
				detach(t2);
				detach(p);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d();
		}
	};
}

// (2:4) {#if avalanche.level === null}
function create_if_block$e(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].avalanche.none + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "muted size-s");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].avalanche.none + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (6:12) {#each COLORS as color, i}
function create_each_block$f(ctx) {
	let div;
	let t0_value = /*t*/ ctx[0].avalanche.levels[/*i*/ ctx[6]] + "";
	let t0;
	let t1;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = space();
			attr(div, "class", "step svelte-1s206zr");
			toggle_class(div, "on", /*avalanche*/ ctx[1].level === /*i*/ ctx[6] + 1);
			set_style(div, "background", /*color*/ ctx[4]);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*t*/ ctx[0].avalanche.levels[/*i*/ ctx[6]] + "")) set_data(t0, t0_value);

			if (dirty & /*avalanche*/ 2) {
				toggle_class(div, "on", /*avalanche*/ ctx[1].level === /*i*/ ctx[6] + 1);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (14:53) {#if avalanche.rainOnSnow}
function create_if_block_1$c(ctx) {
	let t_1_value = /*t*/ ctx[0].avalanche.rainOnSnow + "";
	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].avalanche.rainOnSnow + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (1:0) <Card title={t.avalanche.title} info={t.avalanche.info}>
function create_default_slot$b(ctx) {
	let t0;
	let p;
	let a;
	let t1;
	let t2_value = /*t*/ ctx[0].avalanche.link + "";
	let t2;
	let a_href_value;

	function select_block_type(ctx, dirty) {
		if (/*avalanche*/ ctx[1].level === null) return create_if_block$e;
		return create_else_block$8;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			if_block.c();
			t0 = space();
			p = element("p");
			a = element("a");
			t1 = text("🔗 ");
			t2 = text(t2_value);
			attr(a, "href", a_href_value = /*t*/ ctx[0].avalanche.url);
			attr(a, "target", "_blank");
			attr(a, "rel", "noopener noreferrer");
			attr(a, "class", "svelte-1s206zr");
			attr(p, "class", "size-s");
		},
		m(target, anchor) {
			if_block.m(target, anchor);
			insert(target, t0, anchor);
			insert(target, p, anchor);
			append(p, a);
			append(a, t1);
			append(a, t2);
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(t0.parentNode, t0);
				}
			}

			if (dirty & /*t*/ 1 && t2_value !== (t2_value = /*t*/ ctx[0].avalanche.link + "")) set_data(t2, t2_value);

			if (dirty & /*t*/ 1 && a_href_value !== (a_href_value = /*t*/ ctx[0].avalanche.url)) {
				attr(a, "href", a_href_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(p);
			}

			if_block.d(detaching);
		}
	};
}

function create_fragment$h(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[0].avalanche.title,
				info: /*t*/ ctx[0].avalanche.info,
				$$slots: { default: [create_default_slot$b] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t*/ 1) card_changes.title = /*t*/ ctx[0].avalanche.title;
			if (dirty & /*t*/ 1) card_changes.info = /*t*/ ctx[0].avalanche.info;

			if (dirty & /*$$scope, t, avalanche, detail*/ 135) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$h($$self, $$props, $$invalidate) {
	let detail;
	let { t } = $$props;
	let { avalanche } = $$props;
	const COLORS = ['#7cb342', '#fdd835', '#fb8c00', '#e53935'];

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('avalanche' in $$props) $$invalidate(1, avalanche = $$props.avalanche);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*t, avalanche*/ 3) {
			$$invalidate(2, detail = fill(t.avalanche.detail, {
				s24: num$1(t, avalanche.snow24Cm),
				s72: num$1(t, avalanche.snow72Cm),
				w: num$1(t, avalanche.windKmh)
			}));
		}
	};

	return [t, avalanche, detail, COLORS];
}

class AvalancheCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$h, create_fragment$h, safe_not_equal, { t: 0, avalanche: 1 }, add_css$h);
	}
}

/* src/ui/components/DaysCard.svelte generated by Svelte v4.2.20 */

function add_css$g(target) {
	append_styles(target, "svelte-aysmts", "table.svelte-aysmts.svelte-aysmts{width:100%;font-size:12px;border-collapse:collapse}th.svelte-aysmts.svelte-aysmts{font-weight:400;opacity:0.65;text-align:right;white-space:nowrap}td.svelte-aysmts.svelte-aysmts{padding:3px 0;text-align:right;border-top:1px solid rgba(128, 128, 128, 0.18);white-space:nowrap}td.svelte-aysmts.svelte-aysmts:first-child{text-align:left}td.svelte-aysmts.svelte-aysmts:nth-child(2){font-weight:700}.hl.svelte-aysmts.svelte-aysmts{font-weight:700;color:#ef5350}tr.past.svelte-aysmts.svelte-aysmts{opacity:0.5}tr.chosen.svelte-aysmts td.svelte-aysmts{background:rgba(128, 128, 128, 0.15);font-weight:700}small.svelte-aysmts.svelte-aysmts{opacity:0.7}.arrow.svelte-aysmts.svelte-aysmts{display:inline-block;margin-left:2px}.depth.svelte-aysmts.svelte-aysmts{margin:6px 0 0;font-size:12px;opacity:0.8}");
}

function get_each_context$e(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[6] = list[i];
	return child_ctx;
}

// (23:47) {#if r.gustKmh > r.windKmh + 10}
function create_if_block_2$7(ctx) {
	let small;
	let t0;
	let t1_value = Math.round(/*r*/ ctx[6].gustKmh) + "";
	let t1;
	let t2;

	return {
		c() {
			small = element("small");
			t0 = text("(");
			t1 = text(t1_value);
			t2 = text(")");
			attr(small, "class", "svelte-aysmts");
		},
		m(target, anchor) {
			insert(target, small, anchor);
			append(small, t0);
			append(small, t1);
			append(small, t2);
		},
		p(ctx, dirty) {
			if (dirty & /*rows*/ 2 && t1_value !== (t1_value = Math.round(/*r*/ ctx[6].gustKmh) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(small);
			}
		}
	};
}

// (26:24) {#if r.windDir !== null}
function create_if_block_1$b(ctx) {
	let span;
	let t_1;
	let span_title_value;
	let style_transform = `rotate(${/*r*/ ctx[6].windDir + 180}deg)`;

	return {
		c() {
			span = element("span");
			t_1 = text("↑");
			attr(span, "class", "arrow svelte-aysmts");
			attr(span, "title", span_title_value = /*t*/ ctx[0].days.compass[compassIndex(/*r*/ ctx[6].windDir)]);
			set_style(span, "transform", style_transform);
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t, rows*/ 3 && span_title_value !== (span_title_value = /*t*/ ctx[0].days.compass[compassIndex(/*r*/ ctx[6].windDir)])) {
				attr(span, "title", span_title_value);
			}

			if (dirty & /*rows*/ 2 && style_transform !== (style_transform = `rotate(${/*r*/ ctx[6].windDir + 180}deg)`)) {
				set_style(span, "transform", style_transform);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (13:12) {#each rows as r}
function create_each_block$e(ctx) {
	let tr;
	let td0;
	let t0_value = /*label*/ ctx[4](/*r*/ ctx[6]) + "";
	let t0;
	let t1;
	let td1;
	let span0;
	let t2_value = Math.round(/*r*/ ctx[6].min) + "";
	let t2;
	let t3;
	let span1;
	let t4_value = Math.round(/*r*/ ctx[6].max) + "";
	let t4;
	let t5;
	let t6;
	let td2;

	let t7_value = (/*r*/ ctx[6].rainMm >= 0.1
	? num$1(/*t*/ ctx[0], /*r*/ ctx[6].rainMm, 1)
	: '–') + "";

	let t7;
	let t8;
	let td3;

	let t9_value = (/*r*/ ctx[6].snowCm >= 0.5
	? num$1(/*t*/ ctx[0], /*r*/ ctx[6].snowCm)
	: '–') + "";

	let t9;
	let t10;
	let td4;
	let t11_value = Math.round(/*r*/ ctx[6].windKmh) + "";
	let t11;
	let t12;
	let t13;
	let if_block0 = /*r*/ ctx[6].gustKmh > /*r*/ ctx[6].windKmh + 10 && create_if_block_2$7(ctx);
	let if_block1 = /*r*/ ctx[6].windDir !== null && create_if_block_1$b(ctx);

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			t0 = text(t0_value);
			t1 = space();
			td1 = element("td");
			span0 = element("span");
			t2 = text(t2_value);
			t3 = text(" /\n                        ");
			span1 = element("span");
			t4 = text(t4_value);
			t5 = text("°");
			t6 = space();
			td2 = element("td");
			t7 = text(t7_value);
			t8 = space();
			td3 = element("td");
			t9 = text(t9_value);
			t10 = space();
			td4 = element("td");
			t11 = text(t11_value);
			if (if_block0) if_block0.c();
			t12 = space();
			if (if_block1) if_block1.c();
			t13 = space();
			attr(td0, "class", "svelte-aysmts");
			set_style(span0, "color", /*tempColor*/ ctx[5](/*r*/ ctx[6].min));
			set_style(span1, "color", /*tempColor*/ ctx[5](/*r*/ ctx[6].max));
			attr(td1, "class", "svelte-aysmts");
			attr(td2, "class", "svelte-aysmts");
			toggle_class(td2, "hl", /*r*/ ctx[6].rainMm >= 0.2);
			attr(td3, "class", "svelte-aysmts");
			toggle_class(td3, "hl", /*r*/ ctx[6].snowCm >= 1);
			attr(td4, "class", "svelte-aysmts");
			toggle_class(td4, "hl", /*r*/ ctx[6].gustKmh >= 50);
			attr(tr, "class", "svelte-aysmts");
			toggle_class(tr, "past", /*r*/ ctx[6].offset < 0);
			toggle_class(tr, "chosen", /*r*/ ctx[6].offset === /*day*/ ctx[2]);
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(td0, t0);
			append(tr, t1);
			append(tr, td1);
			append(td1, span0);
			append(span0, t2);
			append(td1, t3);
			append(td1, span1);
			append(span1, t4);
			append(td1, t5);
			append(tr, t6);
			append(tr, td2);
			append(td2, t7);
			append(tr, t8);
			append(tr, td3);
			append(td3, t9);
			append(tr, t10);
			append(tr, td4);
			append(td4, t11);
			if (if_block0) if_block0.m(td4, null);
			append(td4, t12);
			if (if_block1) if_block1.m(td4, null);
			append(tr, t13);
		},
		p(ctx, dirty) {
			if (dirty & /*rows*/ 2 && t0_value !== (t0_value = /*label*/ ctx[4](/*r*/ ctx[6]) + "")) set_data(t0, t0_value);
			if (dirty & /*rows*/ 2 && t2_value !== (t2_value = Math.round(/*r*/ ctx[6].min) + "")) set_data(t2, t2_value);

			if (dirty & /*rows*/ 2) {
				set_style(span0, "color", /*tempColor*/ ctx[5](/*r*/ ctx[6].min));
			}

			if (dirty & /*rows*/ 2 && t4_value !== (t4_value = Math.round(/*r*/ ctx[6].max) + "")) set_data(t4, t4_value);

			if (dirty & /*rows*/ 2) {
				set_style(span1, "color", /*tempColor*/ ctx[5](/*r*/ ctx[6].max));
			}

			if (dirty & /*rows, t*/ 3 && t7_value !== (t7_value = (/*r*/ ctx[6].rainMm >= 0.1
			? num$1(/*t*/ ctx[0], /*r*/ ctx[6].rainMm, 1)
			: '–') + "")) set_data(t7, t7_value);

			if (dirty & /*rows*/ 2) {
				toggle_class(td2, "hl", /*r*/ ctx[6].rainMm >= 0.2);
			}

			if (dirty & /*rows, t*/ 3 && t9_value !== (t9_value = (/*r*/ ctx[6].snowCm >= 0.5
			? num$1(/*t*/ ctx[0], /*r*/ ctx[6].snowCm)
			: '–') + "")) set_data(t9, t9_value);

			if (dirty & /*rows*/ 2) {
				toggle_class(td3, "hl", /*r*/ ctx[6].snowCm >= 1);
			}

			if (dirty & /*rows*/ 2 && t11_value !== (t11_value = Math.round(/*r*/ ctx[6].windKmh) + "")) set_data(t11, t11_value);

			if (/*r*/ ctx[6].gustKmh > /*r*/ ctx[6].windKmh + 10) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_2$7(ctx);
					if_block0.c();
					if_block0.m(td4, t12);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*r*/ ctx[6].windDir !== null) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1$b(ctx);
					if_block1.c();
					if_block1.m(td4, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty & /*rows*/ 2) {
				toggle_class(td4, "hl", /*r*/ ctx[6].gustKmh >= 50);
			}

			if (dirty & /*rows*/ 2) {
				toggle_class(tr, "past", /*r*/ ctx[6].offset < 0);
			}

			if (dirty & /*rows, day*/ 6) {
				toggle_class(tr, "chosen", /*r*/ ctx[6].offset === /*day*/ ctx[2]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
		}
	};
}

// (36:4) {#if snowDepthCm !== null}
function create_if_block$d(ctx) {
	let p;
	let t0;

	let t1_value = fill(/*t*/ ctx[0].days.depth, {
		v: num$1(/*t*/ ctx[0], /*snowDepthCm*/ ctx[3])
	}) + "";

	let t1;

	return {
		c() {
			p = element("p");
			t0 = text("⛄ ");
			t1 = text(t1_value);
			attr(p, "class", "depth svelte-aysmts");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*t, snowDepthCm*/ 9 && t1_value !== (t1_value = fill(/*t*/ ctx[0].days.depth, {
				v: num$1(/*t*/ ctx[0], /*snowDepthCm*/ ctx[3])
			}) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (1:0) <Card title={t.days.title} info={t.days.info}>
function create_default_slot$a(ctx) {
	let table;
	let thead;
	let tr;
	let th0;
	let t0;
	let th1;
	let t1_value = /*t*/ ctx[0].days.temp + "";
	let t1;
	let t2;
	let th2;
	let t4;
	let th3;
	let t6;
	let th4;
	let t8;
	let tbody;
	let t9;
	let if_block_anchor;
	let each_value = ensure_array_like(/*rows*/ ctx[1]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$e(get_each_context$e(ctx, each_value, i));
	}

	let if_block = /*snowDepthCm*/ ctx[3] !== null && create_if_block$d(ctx);

	return {
		c() {
			table = element("table");
			thead = element("thead");
			tr = element("tr");
			th0 = element("th");
			t0 = space();
			th1 = element("th");
			t1 = text(t1_value);
			t2 = space();
			th2 = element("th");
			th2.textContent = "🌧️ mm";
			t4 = space();
			th3 = element("th");
			th3.textContent = "❄️ cm";
			t6 = space();
			th4 = element("th");
			th4.textContent = "💨 km/h";
			t8 = space();
			tbody = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t9 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(th0, "class", "svelte-aysmts");
			attr(th1, "class", "svelte-aysmts");
			attr(th2, "class", "svelte-aysmts");
			attr(th3, "class", "svelte-aysmts");
			attr(th4, "class", "svelte-aysmts");
			attr(table, "class", "svelte-aysmts");
		},
		m(target, anchor) {
			insert(target, table, anchor);
			append(table, thead);
			append(thead, tr);
			append(tr, th0);
			append(tr, t0);
			append(tr, th1);
			append(th1, t1);
			append(tr, t2);
			append(tr, th2);
			append(tr, t4);
			append(tr, th3);
			append(tr, t6);
			append(tr, th4);
			append(table, t8);
			append(table, tbody);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody, null);
				}
			}

			insert(target, t9, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].days.temp + "")) set_data(t1, t1_value);

			if (dirty & /*rows, day, t, Math, tempColor, label*/ 55) {
				each_value = ensure_array_like(/*rows*/ ctx[1]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$e(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$e(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (/*snowDepthCm*/ ctx[3] !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block$d(ctx);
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
				detach(table);
				detach(t9);
				detach(if_block_anchor);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d(detaching);
		}
	};
}

function create_fragment$g(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[0].days.title,
				info: /*t*/ ctx[0].days.info,
				$$slots: { default: [create_default_slot$a] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t*/ 1) card_changes.title = /*t*/ ctx[0].days.title;
			if (dirty & /*t*/ 1) card_changes.info = /*t*/ ctx[0].days.info;

			if (dirty & /*$$scope, t, snowDepthCm, rows, day*/ 527) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$g($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { rows } = $$props;
	let { day = 0 } = $$props;
	let { snowDepthCm = null } = $$props;

	const label = r => r.offset === 0 || r.offset === 1
	? t.app.days[r.offset]
	: new Date(`${r.date}T12:00`).toLocaleDateString(t.app.locale, { weekday: 'short', day: 'numeric' });

	const tempColor = v => v > 0.5 ? '#ff9800' : v < -0.5 ? '#64b5f6' : null;

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('rows' in $$props) $$invalidate(1, rows = $$props.rows);
		if ('day' in $$props) $$invalidate(2, day = $$props.day);
		if ('snowDepthCm' in $$props) $$invalidate(3, snowDepthCm = $$props.snowDepthCm);
	};

	return [t, rows, day, snowDepthCm, label, tempColor];
}

class DaysCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$g, create_fragment$g, safe_not_equal, { t: 0, rows: 1, day: 2, snowDepthCm: 3 }, add_css$g);
	}
}

/** Pure SVG geometry for the temperature chart (no DOM needed, unit-testable). */ function buildChart(data, width = 300, height = 140) {
    const pad = {
        l: 28,
        r: 6,
        t: 8,
        b: 16
    };
    const n = data.hourly.time.length;
    const vals = data.hourly.temp.filter((v)=>typeof v === 'number');
    const lo = Math.floor(Math.min(0, ...vals) - 1);
    const hi = Math.ceil(Math.max(0, ...vals) + 1);
    const x = (i)=>pad.l + (n > 1 ? i / (n - 1) * (width - pad.l - pad.r) : 0);
    const y = (v)=>pad.t + (hi - v) / (hi - lo || 1) * (height - pad.t - pad.b);
    const nowIdx = data.hourly.time.findIndex((t)=>t >= data.nowIso);
    const split = nowIdx < 0 ? n : nowIdx;
    const path = (from, to)=>{
        let d = '';
        let pen = false;
        for(let i = from; i <= to && i < n; i++){
            const v = data.hourly.temp[i];
            if (typeof v !== 'number') {
                pen = false; // gap for missing data
                continue;
            }
            d += `${pen ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
            pen = true;
        }
        return d;
    };
    const step = Math.max(5, Math.ceil((hi - lo) / 5 / 5) * 5);
    const yTicks = [];
    for(let v = Math.ceil(lo / step) * step; v <= hi; v += step)yTicks.push({
        y: y(v),
        label: String(v)
    });
    const xTicks = [];
    data.hourly.time.forEach((t, i)=>{
        if (t.endsWith('T00:00')) xTicks.push({
            x: x(i),
            label: t.slice(8, 10) + '/' + t.slice(5, 7)
        });
    });
    return {
        width,
        height,
        historyPath: path(0, split),
        forecastPath: path(Math.max(0, split - 1 + 1), n - 1),
        zeroY: y(0),
        plot: {
            x0: pad.l,
            x1: width - pad.r,
            y0: pad.t,
            y1: height - pad.b
        },
        nowX: nowIdx >= 0 ? x(nowIdx) : null,
        yTicks,
        xTicks
    };
}

/* src/ui/components/ChartCard.svelte generated by Svelte v4.2.20 */

function add_css$f(target) {
	append_styles(target, "svelte-htlas8", ".range.svelte-htlas8.svelte-htlas8{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:6px}.range.svelte-htlas8 label.svelte-htlas8{display:flex;flex-direction:column;font-size:11px;opacity:0.85;gap:2px}.range.svelte-htlas8 input.svelte-htlas8{border-radius:8px;border:1px solid rgba(128, 128, 128, 0.35);padding:4px 6px;background:rgba(255, 255, 255, 0.06);color:inherit;font-size:13px}.chart.svelte-htlas8.svelte-htlas8{width:100%;border-radius:8px}.chart.svelte-htlas8 text.svelte-htlas8{fill:currentColor;font-size:8px;opacity:0.8}.chart.svelte-htlas8 .cold.svelte-htlas8{fill:rgba(41, 182, 246, 0.12)}.chart.svelte-htlas8 .grid.svelte-htlas8{stroke:rgba(128, 128, 128, 0.22)}.chart.svelte-htlas8 .zero.svelte-htlas8{stroke:#29b6f6;stroke-dasharray:3 2}.chart.svelte-htlas8 .now.svelte-htlas8{stroke:rgba(128, 128, 128, 0.7);stroke-dasharray:1 2}.chart.svelte-htlas8 .hist.svelte-htlas8,.chart.svelte-htlas8 .fcst.svelte-htlas8{fill:none;stroke-width:1.8;stroke-linejoin:round}.chart.svelte-htlas8 .hist.svelte-htlas8{stroke:#b0bec5}.chart.svelte-htlas8 .fcst.svelte-htlas8{stroke:#ff9800}.dot.svelte-htlas8.svelte-htlas8{display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 3px 0 6px}.hist-dot.svelte-htlas8.svelte-htlas8{background:#b0bec5}.fcst-dot.svelte-htlas8.svelte-htlas8{background:#ff9800}.kpis.svelte-htlas8.svelte-htlas8{display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;margin-top:10px}.kpis.svelte-htlas8 div.svelte-htlas8{background:rgba(128, 128, 128, 0.14);border-radius:10px;padding:6px 8px;display:flex;flex-direction:column}.kpis.svelte-htlas8 span.svelte-htlas8{font-size:10px;opacity:0.7}.kpis.svelte-htlas8 b.svelte-htlas8{font-size:18px}");
}

function get_each_context$d(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[11] = list[i];
	return child_ctx;
}

function get_each_context_1$3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[11] = list[i];
	return child_ctx;
}

// (30:8) {#each chart.yTicks as tick}
function create_each_block_1$3(ctx) {
	let line;
	let line_x__value;
	let line_x__value_1;
	let line_y__value;
	let line_y__value_1;
	let text_1;
	let t_1_value = /*tick*/ ctx[11].label + "";
	let t_1;
	let text_1_y_value;

	return {
		c() {
			line = svg_element("line");
			text_1 = svg_element("text");
			t_1 = text(t_1_value);
			attr(line, "x1", line_x__value = /*chart*/ ctx[5].plot.x0);
			attr(line, "x2", line_x__value_1 = /*chart*/ ctx[5].plot.x1);
			attr(line, "y1", line_y__value = /*tick*/ ctx[11].y);
			attr(line, "y2", line_y__value_1 = /*tick*/ ctx[11].y);
			attr(line, "class", "grid svelte-htlas8");
			attr(text_1, "x", "24");
			attr(text_1, "y", text_1_y_value = /*tick*/ ctx[11].y + 3);
			attr(text_1, "text-anchor", "end");
			attr(text_1, "class", "svelte-htlas8");
		},
		m(target, anchor) {
			insert(target, line, anchor);
			insert(target, text_1, anchor);
			append(text_1, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*chart*/ 32 && line_x__value !== (line_x__value = /*chart*/ ctx[5].plot.x0)) {
				attr(line, "x1", line_x__value);
			}

			if (dirty & /*chart*/ 32 && line_x__value_1 !== (line_x__value_1 = /*chart*/ ctx[5].plot.x1)) {
				attr(line, "x2", line_x__value_1);
			}

			if (dirty & /*chart*/ 32 && line_y__value !== (line_y__value = /*tick*/ ctx[11].y)) {
				attr(line, "y1", line_y__value);
			}

			if (dirty & /*chart*/ 32 && line_y__value_1 !== (line_y__value_1 = /*tick*/ ctx[11].y)) {
				attr(line, "y2", line_y__value_1);
			}

			if (dirty & /*chart*/ 32 && t_1_value !== (t_1_value = /*tick*/ ctx[11].label + "")) set_data(t_1, t_1_value);

			if (dirty & /*chart*/ 32 && text_1_y_value !== (text_1_y_value = /*tick*/ ctx[11].y + 3)) {
				attr(text_1, "y", text_1_y_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(line);
				detach(text_1);
			}
		}
	};
}

// (34:8) {#each chart.xTicks as tick}
function create_each_block$d(ctx) {
	let text_1;
	let t_1_value = /*tick*/ ctx[11].label + "";
	let t_1;
	let text_1_x_value;
	let text_1_y_value;

	return {
		c() {
			text_1 = svg_element("text");
			t_1 = text(t_1_value);
			attr(text_1, "x", text_1_x_value = /*tick*/ ctx[11].x);
			attr(text_1, "y", text_1_y_value = /*chart*/ ctx[5].height - 3);
			attr(text_1, "text-anchor", "middle");
			attr(text_1, "class", "svelte-htlas8");
		},
		m(target, anchor) {
			insert(target, text_1, anchor);
			append(text_1, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*chart*/ 32 && t_1_value !== (t_1_value = /*tick*/ ctx[11].label + "")) set_data(t_1, t_1_value);

			if (dirty & /*chart*/ 32 && text_1_x_value !== (text_1_x_value = /*tick*/ ctx[11].x)) {
				attr(text_1, "x", text_1_x_value);
			}

			if (dirty & /*chart*/ 32 && text_1_y_value !== (text_1_y_value = /*chart*/ ctx[5].height - 3)) {
				attr(text_1, "y", text_1_y_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(text_1);
			}
		}
	};
}

// (37:8) {#if chart.nowX !== null}
function create_if_block$c(ctx) {
	let line;
	let line_x__value;
	let line_x__value_1;
	let line_y__value;
	let line_y__value_1;

	return {
		c() {
			line = svg_element("line");
			attr(line, "x1", line_x__value = /*chart*/ ctx[5].nowX);
			attr(line, "x2", line_x__value_1 = /*chart*/ ctx[5].nowX);
			attr(line, "y1", line_y__value = /*chart*/ ctx[5].plot.y0);
			attr(line, "y2", line_y__value_1 = /*chart*/ ctx[5].plot.y1);
			attr(line, "class", "now svelte-htlas8");
		},
		m(target, anchor) {
			insert(target, line, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*chart*/ 32 && line_x__value !== (line_x__value = /*chart*/ ctx[5].nowX)) {
				attr(line, "x1", line_x__value);
			}

			if (dirty & /*chart*/ 32 && line_x__value_1 !== (line_x__value_1 = /*chart*/ ctx[5].nowX)) {
				attr(line, "x2", line_x__value_1);
			}

			if (dirty & /*chart*/ 32 && line_y__value !== (line_y__value = /*chart*/ ctx[5].plot.y0)) {
				attr(line, "y1", line_y__value);
			}

			if (dirty & /*chart*/ 32 && line_y__value_1 !== (line_y__value_1 = /*chart*/ ctx[5].plot.y1)) {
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

// (1:0) <Card title={t.chart.title} info={t.chart.info}>
function create_default_slot$9(ctx) {
	let div0;
	let label0;
	let t0_value = /*t*/ ctx[2].settings.pastDays + "";
	let t0;
	let input0;
	let t1;
	let label1;
	let t2_value = /*t*/ ctx[2].settings.forecastDays + "";
	let t2;
	let input1;
	let t3;
	let svg;
	let rect;
	let rect_x_value;
	let rect_y_value;
	let rect_width_value;
	let rect_height_value;
	let each0_anchor;
	let line;
	let line_x__value;
	let line_x__value_1;
	let line_y__value;
	let line_y__value_1;
	let path0;
	let path0_d_value;
	let path1;
	let path1_d_value;
	let svg_viewBox_value;
	let t4;
	let div1;
	let span0;
	let t5_value = /*t*/ ctx[2].chart.history + "";
	let t5;
	let t6;
	let span1;
	let t7_value = /*t*/ ctx[2].chart.forecast + "";
	let t7;
	let t8;
	let div5;
	let div2;
	let span2;
	let t9_value = fill(/*t*/ ctx[2].chart.fddPast, { n: /*pastDays*/ ctx[0] }) + "";
	let t9;
	let b0;
	let t10_value = num$1(/*t*/ ctx[2], displayedPastFdd(/*data*/ ctx[3]), 1) + "";
	let t10;
	let t11;
	let div3;
	let span3;
	let t12_value = /*t*/ ctx[2].chart.fddForecast + "";
	let t12;
	let b1;
	let t13_value = num$1(/*t*/ ctx[2], /*result*/ ctx[4].fddForecast, 1) + "";
	let t13;
	let t14;
	let div4;
	let span4;
	let t15_value = /*t*/ ctx[2].chart.freezingDays + "";
	let t15;
	let b2;
	let t16_value = /*result*/ ctx[4].consecutiveFreezingDays + "";
	let t16;
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(/*chart*/ ctx[5].yTicks);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1$3(get_each_context_1$3(ctx, each_value_1, i));
	}

	let each_value = ensure_array_like(/*chart*/ ctx[5].xTicks);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$d(get_each_context$d(ctx, each_value, i));
	}

	let if_block = /*chart*/ ctx[5].nowX !== null && create_if_block$c(ctx);

	return {
		c() {
			div0 = element("div");
			label0 = element("label");
			t0 = text(t0_value);
			input0 = element("input");
			t1 = space();
			label1 = element("label");
			t2 = text(t2_value);
			input1 = element("input");
			t3 = space();
			svg = svg_element("svg");
			rect = svg_element("rect");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			each0_anchor = empty();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			line = svg_element("line");
			if (if_block) if_block.c();
			path0 = svg_element("path");
			path1 = svg_element("path");
			t4 = space();
			div1 = element("div");
			span0 = element("span");
			t5 = text(t5_value);
			t6 = space();
			span1 = element("span");
			t7 = text(t7_value);
			t8 = space();
			div5 = element("div");
			div2 = element("div");
			span2 = element("span");
			t9 = text(t9_value);
			b0 = element("b");
			t10 = text(t10_value);
			t11 = space();
			div3 = element("div");
			span3 = element("span");
			t12 = text(t12_value);
			b1 = element("b");
			t13 = text(t13_value);
			t14 = space();
			div4 = element("div");
			span4 = element("span");
			t15 = text(t15_value);
			b2 = element("b");
			t16 = text(t16_value);
			attr(input0, "type", "number");
			attr(input0, "min", "1");
			attr(input0, "max", "14");
			attr(input0, "class", "svelte-htlas8");
			attr(label0, "class", "svelte-htlas8");
			attr(input1, "type", "number");
			attr(input1, "min", "1");
			attr(input1, "max", "10");
			attr(input1, "class", "svelte-htlas8");
			attr(label1, "class", "svelte-htlas8");
			attr(div0, "class", "range svelte-htlas8");
			attr(rect, "x", rect_x_value = /*chart*/ ctx[5].plot.x0);
			attr(rect, "y", rect_y_value = /*chart*/ ctx[5].zeroY);
			attr(rect, "width", rect_width_value = /*chart*/ ctx[5].plot.x1 - /*chart*/ ctx[5].plot.x0);
			attr(rect, "height", rect_height_value = Math.max(0, /*chart*/ ctx[5].plot.y1 - /*chart*/ ctx[5].zeroY));
			attr(rect, "class", "cold svelte-htlas8");
			attr(line, "x1", line_x__value = /*chart*/ ctx[5].plot.x0);
			attr(line, "x2", line_x__value_1 = /*chart*/ ctx[5].plot.x1);
			attr(line, "y1", line_y__value = /*chart*/ ctx[5].zeroY);
			attr(line, "y2", line_y__value_1 = /*chart*/ ctx[5].zeroY);
			attr(line, "class", "zero svelte-htlas8");
			attr(path0, "d", path0_d_value = /*chart*/ ctx[5].historyPath);
			attr(path0, "class", "hist svelte-htlas8");
			attr(path1, "d", path1_d_value = /*chart*/ ctx[5].forecastPath);
			attr(path1, "class", "fcst svelte-htlas8");
			attr(svg, "viewBox", svg_viewBox_value = "0 0 " + /*chart*/ ctx[5].width + " " + /*chart*/ ctx[5].height);
			attr(svg, "class", "chart svelte-htlas8");
			attr(span0, "class", "dot hist-dot svelte-htlas8");
			attr(span1, "class", "dot fcst-dot svelte-htlas8");
			attr(div1, "class", "size-xs muted");
			attr(span2, "class", "svelte-htlas8");
			attr(b0, "class", "svelte-htlas8");
			attr(div2, "class", "svelte-htlas8");
			attr(span3, "class", "svelte-htlas8");
			attr(b1, "class", "svelte-htlas8");
			attr(div3, "class", "svelte-htlas8");
			attr(span4, "class", "svelte-htlas8");
			attr(b2, "class", "svelte-htlas8");
			attr(div4, "class", "svelte-htlas8");
			attr(div5, "class", "kpis svelte-htlas8");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, label0);
			append(label0, t0);
			append(label0, input0);
			set_input_value(input0, /*pastDays*/ ctx[0]);
			append(div0, t1);
			append(div0, label1);
			append(label1, t2);
			append(label1, input1);
			set_input_value(input1, /*forecastDays*/ ctx[1]);
			insert(target, t3, anchor);
			insert(target, svg, anchor);
			append(svg, rect);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(svg, null);
				}
			}

			append(svg, each0_anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(svg, null);
				}
			}

			append(svg, line);
			if (if_block) if_block.m(svg, null);
			append(svg, path0);
			append(svg, path1);
			insert(target, t4, anchor);
			insert(target, div1, anchor);
			append(div1, span0);
			append(div1, t5);
			append(div1, t6);
			append(div1, span1);
			append(div1, t7);
			insert(target, t8, anchor);
			insert(target, div5, anchor);
			append(div5, div2);
			append(div2, span2);
			append(span2, t9);
			append(div2, b0);
			append(b0, t10);
			append(div5, t11);
			append(div5, div3);
			append(div3, span3);
			append(span3, t12);
			append(div3, b1);
			append(b1, t13);
			append(div5, t14);
			append(div5, div4);
			append(div4, span4);
			append(span4, t15);
			append(div4, b2);
			append(b2, t16);

			if (!mounted) {
				dispose = [
					listen(input0, "input", /*input0_input_handler*/ ctx[7]),
					listen(input0, "change", /*change_handler*/ ctx[8]),
					listen(input1, "input", /*input1_input_handler*/ ctx[9]),
					listen(input1, "change", /*change_handler_1*/ ctx[10])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 4 && t0_value !== (t0_value = /*t*/ ctx[2].settings.pastDays + "")) set_data(t0, t0_value);

			if (dirty & /*pastDays*/ 1 && to_number(input0.value) !== /*pastDays*/ ctx[0]) {
				set_input_value(input0, /*pastDays*/ ctx[0]);
			}

			if (dirty & /*t*/ 4 && t2_value !== (t2_value = /*t*/ ctx[2].settings.forecastDays + "")) set_data(t2, t2_value);

			if (dirty & /*forecastDays*/ 2 && to_number(input1.value) !== /*forecastDays*/ ctx[1]) {
				set_input_value(input1, /*forecastDays*/ ctx[1]);
			}

			if (dirty & /*chart*/ 32 && rect_x_value !== (rect_x_value = /*chart*/ ctx[5].plot.x0)) {
				attr(rect, "x", rect_x_value);
			}

			if (dirty & /*chart*/ 32 && rect_y_value !== (rect_y_value = /*chart*/ ctx[5].zeroY)) {
				attr(rect, "y", rect_y_value);
			}

			if (dirty & /*chart*/ 32 && rect_width_value !== (rect_width_value = /*chart*/ ctx[5].plot.x1 - /*chart*/ ctx[5].plot.x0)) {
				attr(rect, "width", rect_width_value);
			}

			if (dirty & /*chart*/ 32 && rect_height_value !== (rect_height_value = Math.max(0, /*chart*/ ctx[5].plot.y1 - /*chart*/ ctx[5].zeroY))) {
				attr(rect, "height", rect_height_value);
			}

			if (dirty & /*chart*/ 32) {
				each_value_1 = ensure_array_like(/*chart*/ ctx[5].yTicks);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1$3(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1$3(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(svg, each0_anchor);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_1.length;
			}

			if (dirty & /*chart*/ 32) {
				each_value = ensure_array_like(/*chart*/ ctx[5].xTicks);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$d(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$d(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(svg, line);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty & /*chart*/ 32 && line_x__value !== (line_x__value = /*chart*/ ctx[5].plot.x0)) {
				attr(line, "x1", line_x__value);
			}

			if (dirty & /*chart*/ 32 && line_x__value_1 !== (line_x__value_1 = /*chart*/ ctx[5].plot.x1)) {
				attr(line, "x2", line_x__value_1);
			}

			if (dirty & /*chart*/ 32 && line_y__value !== (line_y__value = /*chart*/ ctx[5].zeroY)) {
				attr(line, "y1", line_y__value);
			}

			if (dirty & /*chart*/ 32 && line_y__value_1 !== (line_y__value_1 = /*chart*/ ctx[5].zeroY)) {
				attr(line, "y2", line_y__value_1);
			}

			if (/*chart*/ ctx[5].nowX !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block$c(ctx);
					if_block.c();
					if_block.m(svg, path0);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty & /*chart*/ 32 && path0_d_value !== (path0_d_value = /*chart*/ ctx[5].historyPath)) {
				attr(path0, "d", path0_d_value);
			}

			if (dirty & /*chart*/ 32 && path1_d_value !== (path1_d_value = /*chart*/ ctx[5].forecastPath)) {
				attr(path1, "d", path1_d_value);
			}

			if (dirty & /*chart*/ 32 && svg_viewBox_value !== (svg_viewBox_value = "0 0 " + /*chart*/ ctx[5].width + " " + /*chart*/ ctx[5].height)) {
				attr(svg, "viewBox", svg_viewBox_value);
			}

			if (dirty & /*t*/ 4 && t5_value !== (t5_value = /*t*/ ctx[2].chart.history + "")) set_data(t5, t5_value);
			if (dirty & /*t*/ 4 && t7_value !== (t7_value = /*t*/ ctx[2].chart.forecast + "")) set_data(t7, t7_value);
			if (dirty & /*t, pastDays*/ 5 && t9_value !== (t9_value = fill(/*t*/ ctx[2].chart.fddPast, { n: /*pastDays*/ ctx[0] }) + "")) set_data(t9, t9_value);
			if (dirty & /*t, data*/ 12 && t10_value !== (t10_value = num$1(/*t*/ ctx[2], displayedPastFdd(/*data*/ ctx[3]), 1) + "")) set_data(t10, t10_value);
			if (dirty & /*t*/ 4 && t12_value !== (t12_value = /*t*/ ctx[2].chart.fddForecast + "")) set_data(t12, t12_value);
			if (dirty & /*t, result*/ 20 && t13_value !== (t13_value = num$1(/*t*/ ctx[2], /*result*/ ctx[4].fddForecast, 1) + "")) set_data(t13, t13_value);
			if (dirty & /*t*/ 4 && t15_value !== (t15_value = /*t*/ ctx[2].chart.freezingDays + "")) set_data(t15, t15_value);
			if (dirty & /*result*/ 16 && t16_value !== (t16_value = /*result*/ ctx[4].consecutiveFreezingDays + "")) set_data(t16, t16_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t3);
				detach(svg);
				detach(t4);
				detach(div1);
				detach(t8);
				detach(div5);
			}

			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function create_fragment$f(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[2].chart.title,
				info: /*t*/ ctx[2].chart.info,
				$$slots: { default: [create_default_slot$9] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t*/ 4) card_changes.title = /*t*/ ctx[2].chart.title;
			if (dirty & /*t*/ 4) card_changes.info = /*t*/ ctx[2].chart.info;

			if (dirty & /*$$scope, result, t, data, pastDays, chart, forecastDays*/ 65599) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$f($$self, $$props, $$invalidate) {
	let chart;
	let { t } = $$props;
	let { data } = $$props;
	let { result } = $$props;
	let { pastDays } = $$props;
	let { forecastDays } = $$props;
	const dispatch = createEventDispatcher();

	function input0_input_handler() {
		pastDays = to_number(this.value);
		$$invalidate(0, pastDays);
	}

	const change_handler = () => dispatch('range');

	function input1_input_handler() {
		forecastDays = to_number(this.value);
		$$invalidate(1, forecastDays);
	}

	const change_handler_1 = () => dispatch('range');

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(2, t = $$props.t);
		if ('data' in $$props) $$invalidate(3, data = $$props.data);
		if ('result' in $$props) $$invalidate(4, result = $$props.result);
		if ('pastDays' in $$props) $$invalidate(0, pastDays = $$props.pastDays);
		if ('forecastDays' in $$props) $$invalidate(1, forecastDays = $$props.forecastDays);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*data*/ 8) {
			$$invalidate(5, chart = buildChart(data));
		}
	};

	return [
		pastDays,
		forecastDays,
		t,
		data,
		result,
		chart,
		dispatch,
		input0_input_handler,
		change_handler,
		input1_input_handler,
		change_handler_1
	];
}

class ChartCard extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$f,
			create_fragment$f,
			safe_not_equal,
			{
				t: 2,
				data: 3,
				result: 4,
				pastDays: 0,
				forecastDays: 1
			},
			add_css$f
		);
	}
}

/* src/ui/components/ColorsCard.svelte generated by Svelte v4.2.20 */

function add_css$e(target) {
	append_styles(target, "svelte-75mn0m", ".row.svelte-75mn0m{display:flex;gap:10px;align-items:flex-start;margin:8px 0}.dot.svelte-75mn0m{flex:none;width:18px;height:18px;border-radius:50%;margin-top:2px;border:1px solid rgba(128, 128, 128, 0.5)}");
}

function get_each_context$c(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[1] = list[i];
	return child_ctx;
}

// (2:4) {#each t.colors.items as item}
function create_each_block$c(ctx) {
	let div1;
	let span0;
	let t0;
	let div0;
	let b;
	let t1_value = /*item*/ ctx[1].name + "";
	let t1;
	let br;
	let span1;
	let t2_value = /*item*/ ctx[1].text + "";
	let t2;
	let t3;

	return {
		c() {
			div1 = element("div");
			span0 = element("span");
			t0 = space();
			div0 = element("div");
			b = element("b");
			t1 = text(t1_value);
			br = element("br");
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			attr(span0, "class", "dot svelte-75mn0m");
			set_style(span0, "background", /*item*/ ctx[1].dot);
			attr(span1, "class", "size-xs");
			attr(div1, "class", "row svelte-75mn0m");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, span0);
			append(div1, t0);
			append(div1, div0);
			append(div0, b);
			append(b, t1);
			append(div0, br);
			append(div0, span1);
			append(span1, t2);
			append(div1, t3);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1) {
				set_style(span0, "background", /*item*/ ctx[1].dot);
			}

			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*item*/ ctx[1].name + "")) set_data(t1, t1_value);
			if (dirty & /*t*/ 1 && t2_value !== (t2_value = /*item*/ ctx[1].text + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}
		}
	};
}

// (1:0) <Card title={t.colors.title}>
function create_default_slot$8(ctx) {
	let each_1_anchor;
	let each_value = ensure_array_like(/*t*/ ctx[0].colors.items);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$c(get_each_context$c(ctx, each_value, i));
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
			if (dirty & /*t*/ 1) {
				each_value = ensure_array_like(/*t*/ ctx[0].colors.items);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$c(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$c(child_ctx);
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

function create_fragment$e(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[0].colors.title,
				$$slots: { default: [create_default_slot$8] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t*/ 1) card_changes.title = /*t*/ ctx[0].colors.title;

			if (dirty & /*$$scope, t*/ 17) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$e($$self, $$props, $$invalidate) {
	let { t } = $$props;

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
	};

	return [t];
}

class ColorsCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$e, create_fragment$e, safe_not_equal, { t: 0 }, add_css$e);
	}
}

/* src/ui/components/CompareCard.svelte generated by Svelte v4.2.20 */

function add_css$d(target) {
	append_styles(target, "svelte-17fnfsr", ".badge.svelte-17fnfsr.svelte-17fnfsr{font-size:11px;font-weight:700}.badge.high.svelte-17fnfsr.svelte-17fnfsr{color:#66bb6a}.badge.medium.svelte-17fnfsr.svelte-17fnfsr{color:#fdd835}.badge.low.svelte-17fnfsr.svelte-17fnfsr{color:#ef5350}table.svelte-17fnfsr.svelte-17fnfsr{width:100%;font-size:12px;border-collapse:collapse}th.svelte-17fnfsr.svelte-17fnfsr{text-align:left;font-weight:400;opacity:0.65}th.svelte-17fnfsr.svelte-17fnfsr:not(:first-child),td.svelte-17fnfsr.svelte-17fnfsr:not(:first-child){text-align:right;font-weight:700}td.svelte-17fnfsr.svelte-17fnfsr{padding:3px 0;border-top:1px solid rgba(128, 128, 128, 0.18)}tfoot.svelte-17fnfsr td.svelte-17fnfsr{border-top:1px solid rgba(128, 128, 128, 0.45);padding-top:5px}tfoot.svelte-17fnfsr td.svelte-17fnfsr:first-child{opacity:0.65}tr.used.svelte-17fnfsr td.svelte-17fnfsr:first-child{font-weight:700}");
}

function get_each_context$b(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[3] = list[i];
	child_ctx[5] = i;
	return child_ctx;
}

// (6:4) {:else}
function create_else_block$7(ctx) {
	let table;
	let thead;
	let tr0;
	let th0;
	let t0_value = /*t*/ ctx[0].compare.model + "";
	let t0;
	let th1;
	let t1_value = /*t*/ ctx[0].compare.overall + "";
	let t1;
	let th2;
	let t2_value = /*t*/ ctx[0].compare.today + "";
	let t2;
	let t3;
	let tbody;
	let t4;
	let tfoot;
	let tr1;
	let td0;
	let t5_value = /*t*/ ctx[0].compare.agreement + "";
	let t5;
	let t6;
	let td1;
	let span;
	let t7_value = /*t*/ ctx[0].compare.reliability[/*result*/ ctx[2].reliability] + "";
	let t7;
	let span_class_value;
	let span_title_value;
	let t8;
	let td2;
	let each_value = ensure_array_like(/*result*/ ctx[2].runs);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$b(get_each_context$b(ctx, each_value, i));
	}

	let if_block = /*result*/ ctx[2].weather && create_if_block_2$6(ctx);

	return {
		c() {
			table = element("table");
			thead = element("thead");
			tr0 = element("tr");
			th0 = element("th");
			t0 = text(t0_value);
			th1 = element("th");
			t1 = text(t1_value);
			th2 = element("th");
			t2 = text(t2_value);
			t3 = space();
			tbody = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t4 = space();
			tfoot = element("tfoot");
			tr1 = element("tr");
			td0 = element("td");
			t5 = text(t5_value);
			t6 = space();
			td1 = element("td");
			span = element("span");
			t7 = text(t7_value);
			t8 = space();
			td2 = element("td");
			if (if_block) if_block.c();
			attr(th0, "class", "svelte-17fnfsr");
			attr(th1, "class", "svelte-17fnfsr");
			attr(th2, "class", "svelte-17fnfsr");
			attr(td0, "class", "svelte-17fnfsr");
			attr(span, "class", span_class_value = "badge " + /*result*/ ctx[2].reliability + " svelte-17fnfsr");
			attr(span, "title", span_title_value = fill(/*t*/ ctx[0].compare.spread, { v: /*result*/ ctx[2].spread }));
			attr(td1, "class", "svelte-17fnfsr");
			attr(td2, "class", "svelte-17fnfsr");
			attr(tfoot, "class", "svelte-17fnfsr");
			attr(table, "class", "svelte-17fnfsr");
		},
		m(target, anchor) {
			insert(target, table, anchor);
			append(table, thead);
			append(thead, tr0);
			append(tr0, th0);
			append(th0, t0);
			append(tr0, th1);
			append(th1, t1);
			append(tr0, th2);
			append(th2, t2);
			append(table, t3);
			append(table, tbody);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody, null);
				}
			}

			append(table, t4);
			append(table, tfoot);
			append(tfoot, tr1);
			append(tr1, td0);
			append(td0, t5);
			append(tr1, t6);
			append(tr1, td1);
			append(td1, span);
			append(span, t7);
			append(tr1, t8);
			append(tr1, td2);
			if (if_block) if_block.m(td2, null);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*t*/ ctx[0].compare.model + "")) set_data(t0, t0_value);
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].compare.overall + "")) set_data(t1, t1_value);
			if (dirty & /*t*/ 1 && t2_value !== (t2_value = /*t*/ ctx[0].compare.today + "")) set_data(t2, t2_value);

			if (dirty & /*result, t*/ 5) {
				each_value = ensure_array_like(/*result*/ ctx[2].runs);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$b(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$b(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty & /*t*/ 1 && t5_value !== (t5_value = /*t*/ ctx[0].compare.agreement + "")) set_data(t5, t5_value);
			if (dirty & /*t, result*/ 5 && t7_value !== (t7_value = /*t*/ ctx[0].compare.reliability[/*result*/ ctx[2].reliability] + "")) set_data(t7, t7_value);

			if (dirty & /*result*/ 4 && span_class_value !== (span_class_value = "badge " + /*result*/ ctx[2].reliability + " svelte-17fnfsr")) {
				attr(span, "class", span_class_value);
			}

			if (dirty & /*t, result*/ 5 && span_title_value !== (span_title_value = fill(/*t*/ ctx[0].compare.spread, { v: /*result*/ ctx[2].spread }))) {
				attr(span, "title", span_title_value);
			}

			if (/*result*/ ctx[2].weather) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_2$6(ctx);
					if_block.c();
					if_block.m(td2, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(table);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d();
		}
	};
}

// (4:44) 
function create_if_block_1$a(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].compare.error + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "muted");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].compare.error + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (2:4) {#if status === 'loading'}
function create_if_block$b(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].compare.loading + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "muted");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].compare.loading + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (10:16) {#each result.runs as run, i}
function create_each_block$b(ctx) {
	let tr;
	let td0;
	let t0_value = (/*t*/ ctx[0].settings.models[/*run*/ ctx[3].model] ?? /*run*/ ctx[3].model) + "";
	let t0;
	let t1;
	let td1;
	let t2_value = /*run*/ ctx[3].result.overall + "";
	let t2;
	let t3;
	let td2;
	let t4_value = (/*run*/ ctx[3].result.today.score ?? /*t*/ ctx[0].app.noData) + "";
	let t4;
	let t5;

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
			attr(td0, "class", "svelte-17fnfsr");
			attr(td1, "class", "svelte-17fnfsr");
			set_style(td1, "color", scoreColor(/*run*/ ctx[3].result.overall));
			attr(td2, "class", "svelte-17fnfsr");

			set_style(td2, "color", /*run*/ ctx[3].result.today.score == null
			? null
			: scoreColor(/*run*/ ctx[3].result.today.score));

			attr(tr, "class", "svelte-17fnfsr");
			toggle_class(tr, "used", /*i*/ ctx[5] === 0);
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
		},
		p(ctx, dirty) {
			if (dirty & /*t, result*/ 5 && t0_value !== (t0_value = (/*t*/ ctx[0].settings.models[/*run*/ ctx[3].model] ?? /*run*/ ctx[3].model) + "")) set_data(t0, t0_value);
			if (dirty & /*result*/ 4 && t2_value !== (t2_value = /*run*/ ctx[3].result.overall + "")) set_data(t2, t2_value);

			if (dirty & /*result*/ 4) {
				set_style(td1, "color", scoreColor(/*run*/ ctx[3].result.overall));
			}

			if (dirty & /*result, t*/ 5 && t4_value !== (t4_value = (/*run*/ ctx[3].result.today.score ?? /*t*/ ctx[0].app.noData) + "")) set_data(t4, t4_value);

			if (dirty & /*result*/ 4) {
				set_style(td2, "color", /*run*/ ctx[3].result.today.score == null
				? null
				: scoreColor(/*run*/ ctx[3].result.today.score));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}
		}
	};
}

// (29:24) {#if result.weather}
function create_if_block_2$6(ctx) {
	let span;
	let t_1_value = /*t*/ ctx[0].compare.reliability[/*result*/ ctx[2].weather.reliability] + "";
	let t_1;
	let span_class_value;
	let span_title_value;

	return {
		c() {
			span = element("span");
			t_1 = text(t_1_value);
			attr(span, "class", span_class_value = "badge " + /*result*/ ctx[2].weather.reliability + " svelte-17fnfsr");
			attr(span, "title", span_title_value = fill(/*t*/ ctx[0].compare.spread, { v: /*result*/ ctx[2].weather.spread }));
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t, result*/ 5 && t_1_value !== (t_1_value = /*t*/ ctx[0].compare.reliability[/*result*/ ctx[2].weather.reliability] + "")) set_data(t_1, t_1_value);

			if (dirty & /*result*/ 4 && span_class_value !== (span_class_value = "badge " + /*result*/ ctx[2].weather.reliability + " svelte-17fnfsr")) {
				attr(span, "class", span_class_value);
			}

			if (dirty & /*t, result*/ 5 && span_title_value !== (span_title_value = fill(/*t*/ ctx[0].compare.spread, { v: /*result*/ ctx[2].weather.spread }))) {
				attr(span, "title", span_title_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (1:0) <Card title={t.compare.title} info={t.compare.info}>
function create_default_slot$7(ctx) {
	let if_block_anchor;

	function select_block_type(ctx, dirty) {
		if (/*status*/ ctx[1] === 'loading') return create_if_block$b;
		if (/*status*/ ctx[1] === 'error' || !/*result*/ ctx[2]) return create_if_block_1$a;
		return create_else_block$7;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if_block.d(detaching);
		}
	};
}

function create_fragment$d(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[0].compare.title,
				info: /*t*/ ctx[0].compare.info,
				$$slots: { default: [create_default_slot$7] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t*/ 1) card_changes.title = /*t*/ ctx[0].compare.title;
			if (dirty & /*t*/ 1) card_changes.info = /*t*/ ctx[0].compare.info;

			if (dirty & /*$$scope, t, status, result*/ 71) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$d($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { status } = $$props;
	let { result } = $$props;

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('status' in $$props) $$invalidate(1, status = $$props.status);
		if ('result' in $$props) $$invalidate(2, result = $$props.result);
	};

	return [t, status, result];
}

class CompareCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$d, create_fragment$d, safe_not_equal, { t: 0, status: 1, result: 2 }, add_css$d);
	}
}

/** Best first: ice score, then the day's weather; favourites still loading go last, in their own order. */ function rankFavorites(favorites, scores) {
    const key = (f)=>{
        const s = scores[f.id];
        return s ? s.overall * 1000 + (s.today ?? 0) : -1;
    };
    return favorites.map((f, i)=>({
            f,
            i,
            k: key(f)
        })).sort((a, b)=>b.k - a.k || a.i - b.i).map((x)=>x.f);
}
/** The first `top` of a ranked list, plus the selected favourite when it ranks lower (so it stays visible). */ function topFavorites(ranked, top, activeId) {
    const shown = ranked.slice(0, top);
    const active = ranked.find((f)=>f.id === activeId);
    return active && !shown.includes(active) ? [
        ...shown,
        active
    ] : shown;
}

/* src/ui/components/FavoritesCard.svelte generated by Svelte v4.2.20 */

function add_css$c(target) {
	append_styles(target, "svelte-1tt1par", ".rank.svelte-1tt1par.svelte-1tt1par{min-width:14px;font-size:11px;font-weight:700;opacity:0.6;text-align:right}.more.svelte-1tt1par.svelte-1tt1par{width:100%;margin-top:4px;padding:6px;border:1px solid rgba(128, 128, 128, 0.3);border-radius:8px;background:none;color:inherit;font-size:12px;cursor:pointer}.routes.svelte-1tt1par.svelte-1tt1par{flex-basis:100%;margin:2px 0 4px;font-size:11px;line-height:1.4;opacity:0.75}ul.svelte-1tt1par.svelte-1tt1par{list-style:none;margin:0;padding:0}li.svelte-1tt1par.svelte-1tt1par{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:4px 6px;border-radius:8px}li.active.svelte-1tt1par.svelte-1tt1par{background:rgba(41, 182, 246, 0.15)}.name.svelte-1tt1par.svelte-1tt1par{flex:1;text-align:left;border:0;background:none;color:inherit;cursor:pointer;font-size:13px;padding:0}.name.svelte-1tt1par small.svelte-1tt1par{margin-left:4px}.pill.svelte-1tt1par.svelte-1tt1par{min-width:26px;text-align:center;border-radius:999px;padding:1px 6px;font-size:12px;font-weight:700;color:#111}.pill.today.svelte-1tt1par.svelte-1tt1par{background:rgba(128, 128, 128, 0.3);color:inherit}.x.svelte-1tt1par.svelte-1tt1par{border:0;background:none;color:inherit;opacity:0.5;cursor:pointer}.add.svelte-1tt1par.svelte-1tt1par{display:flex;gap:6px;margin-top:8px}.add.svelte-1tt1par input.svelte-1tt1par{flex:1;min-width:0;border-radius:8px;border:1px solid rgba(128, 128, 128, 0.35);padding:4px 6px;background:rgba(255, 255, 255, 0.06);color:inherit}.add.svelte-1tt1par button.svelte-1tt1par{border:0;border-radius:8px;background:#29b6f6;color:#fff;padding:4px 10px;cursor:pointer}.add.svelte-1tt1par button.svelte-1tt1par:disabled{opacity:0.4;cursor:default}");
}

function get_each_context$a(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[16] = list[i];
	const constants_0 = /*scores*/ child_ctx[2][/*fav*/ child_ctx[16].id];
	child_ctx[17] = constants_0;
	return child_ctx;
}

// (41:4) {:else}
function create_else_block_1$2(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].favorites.empty + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "muted");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].favorites.empty + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (2:4) {#if favorites.length}
function create_if_block_1$9(ctx) {
	let ul;
	let each_blocks = [];
	let each_1_lookup = new Map();
	let t_1;
	let if_block_anchor;
	let each_value = ensure_array_like(/*shown*/ ctx[9]);
	const get_key = ctx => /*fav*/ ctx[16].id;

	for (let i = 0; i < each_value.length; i += 1) {
		let child_ctx = get_each_context$a(ctx, each_value, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block$a(key, child_ctx));
	}

	let if_block = /*ranked*/ ctx[7].length > TOP && create_if_block_2$5(ctx);

	return {
		c() {
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t_1 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(ul, "class", "svelte-1tt1par");
		},
		m(target, anchor) {
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}

			insert(target, t_1, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*shown, activeId, t, dispatch, day, scores, ranked*/ 1693) {
				each_value = ensure_array_like(/*shown*/ ctx[9]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value, each_1_lookup, ul, destroy_block, create_each_block$a, null, get_each_context$a);
			}

			if (/*ranked*/ ctx[7].length > TOP) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_2$5(ctx);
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
				detach(ul);
				detach(t_1);
				detach(if_block_anchor);
			}

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (21:20) {:else}
function create_else_block$6(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "…";
			attr(span, "class", "muted");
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

// (16:20) {#if s}
function create_if_block_4$4(ctx) {
	let span0;
	let t0_value = /*s*/ ctx[17].overall + "";
	let t0;
	let span0_title_value;
	let t1;
	let span1;
	let t2_value = (/*s*/ ctx[17].today ?? '–') + "";
	let t2;
	let span1_title_value;

	return {
		c() {
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			attr(span0, "class", "pill svelte-1tt1par");
			attr(span0, "title", span0_title_value = /*t*/ ctx[0].score.title);
			set_style(span0, "background", scoreColor(/*s*/ ctx[17].overall));
			attr(span1, "class", "pill today svelte-1tt1par");
			attr(span1, "title", span1_title_value = /*t*/ ctx[0].today.title[/*day*/ ctx[4]]);
		},
		m(target, anchor) {
			insert(target, span0, anchor);
			append(span0, t0);
			insert(target, t1, anchor);
			insert(target, span1, anchor);
			append(span1, t2);
		},
		p(ctx, dirty) {
			if (dirty & /*scores, shown*/ 516 && t0_value !== (t0_value = /*s*/ ctx[17].overall + "")) set_data(t0, t0_value);

			if (dirty & /*t*/ 1 && span0_title_value !== (span0_title_value = /*t*/ ctx[0].score.title)) {
				attr(span0, "title", span0_title_value);
			}

			if (dirty & /*scores, shown*/ 516) {
				set_style(span0, "background", scoreColor(/*s*/ ctx[17].overall));
			}

			if (dirty & /*scores, shown*/ 516 && t2_value !== (t2_value = (/*s*/ ctx[17].today ?? '–') + "")) set_data(t2, t2_value);

			if (dirty & /*t, day*/ 17 && span1_title_value !== (span1_title_value = /*t*/ ctx[0].today.title[/*day*/ ctx[4]])) {
				attr(span1, "title", span1_title_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span0);
				detach(t1);
				detach(span1);
			}
		}
	};
}

// (30:20) {#if fav.id === activeId && fav.routes?.length}
function create_if_block_3$5(ctx) {
	let p;
	let t_1_value = /*fav*/ ctx[16].routes.join(' · ') + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "routes svelte-1tt1par");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*shown*/ 512 && t_1_value !== (t_1_value = /*fav*/ ctx[16].routes.join(' · ') + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (4:12) {#each shown as fav (fav.id)}
function create_each_block$a(key_1, ctx) {
	let li;
	let span;

	let t0_value = (/*s*/ ctx[17]
	? /*ranked*/ ctx[7].indexOf(/*fav*/ ctx[16]) + 1
	: '') + "";

	let t0;
	let t1;
	let button0;
	let t2_value = /*fav*/ ctx[16].name + "";
	let t2;
	let t3;
	let small;

	let t4_value = (/*fav*/ ctx[16].site.altitude !== null
	? `${/*fav*/ ctx[16].site.altitude} m`
	: '') + "";

	let t4;

	let t5_value = (/*fav*/ ctx[16].site.aspect !== 'none'
	? ` · ${/*t*/ ctx[0].site.aspects[/*fav*/ ctx[16].site.aspect]}`
	: '') + "";

	let t5;
	let t6;
	let t7;
	let button1;
	let t8;
	let button1_aria_label_value;
	let button1_title_value;
	let t9;
	let t10;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[12](/*fav*/ ctx[16]);
	}

	function select_block_type_1(ctx, dirty) {
		if (/*s*/ ctx[17]) return create_if_block_4$4;
		return create_else_block$6;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block0 = current_block_type(ctx);

	function click_handler_1() {
		return /*click_handler_1*/ ctx[13](/*fav*/ ctx[16]);
	}

	let if_block1 = /*fav*/ ctx[16].id === /*activeId*/ ctx[3] && /*fav*/ ctx[16].routes?.length && create_if_block_3$5(ctx);

	return {
		key: key_1,
		first: null,
		c() {
			li = element("li");
			span = element("span");
			t0 = text(t0_value);
			t1 = space();
			button0 = element("button");
			t2 = text(t2_value);
			t3 = space();
			small = element("small");
			t4 = text(t4_value);
			t5 = text(t5_value);
			t6 = space();
			if_block0.c();
			t7 = space();
			button1 = element("button");
			t8 = text("✕");
			t9 = space();
			if (if_block1) if_block1.c();
			t10 = space();
			attr(span, "class", "rank svelte-1tt1par");
			attr(small, "class", "muted svelte-1tt1par");
			attr(button0, "class", "name svelte-1tt1par");
			attr(button1, "class", "x svelte-1tt1par");
			attr(button1, "aria-label", button1_aria_label_value = /*t*/ ctx[0].favorites.remove);
			attr(button1, "title", button1_title_value = /*t*/ ctx[0].favorites.remove);
			attr(li, "class", "svelte-1tt1par");
			toggle_class(li, "active", /*fav*/ ctx[16].id === /*activeId*/ ctx[3]);
			this.first = li;
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, span);
			append(span, t0);
			append(li, t1);
			append(li, button0);
			append(button0, t2);
			append(button0, t3);
			append(button0, small);
			append(small, t4);
			append(small, t5);
			append(li, t6);
			if_block0.m(li, null);
			append(li, t7);
			append(li, button1);
			append(button1, t8);
			append(li, t9);
			if (if_block1) if_block1.m(li, null);
			append(li, t10);

			if (!mounted) {
				dispose = [
					listen(button0, "click", click_handler),
					listen(button1, "click", click_handler_1)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty & /*scores, shown, ranked*/ 644 && t0_value !== (t0_value = (/*s*/ ctx[17]
			? /*ranked*/ ctx[7].indexOf(/*fav*/ ctx[16]) + 1
			: '') + "")) set_data(t0, t0_value);

			if (dirty & /*shown*/ 512 && t2_value !== (t2_value = /*fav*/ ctx[16].name + "")) set_data(t2, t2_value);

			if (dirty & /*shown*/ 512 && t4_value !== (t4_value = (/*fav*/ ctx[16].site.altitude !== null
			? `${/*fav*/ ctx[16].site.altitude} m`
			: '') + "")) set_data(t4, t4_value);

			if (dirty & /*shown, t*/ 513 && t5_value !== (t5_value = (/*fav*/ ctx[16].site.aspect !== 'none'
			? ` · ${/*t*/ ctx[0].site.aspects[/*fav*/ ctx[16].site.aspect]}`
			: '') + "")) set_data(t5, t5_value);

			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(li, t7);
				}
			}

			if (dirty & /*t*/ 1 && button1_aria_label_value !== (button1_aria_label_value = /*t*/ ctx[0].favorites.remove)) {
				attr(button1, "aria-label", button1_aria_label_value);
			}

			if (dirty & /*t*/ 1 && button1_title_value !== (button1_title_value = /*t*/ ctx[0].favorites.remove)) {
				attr(button1, "title", button1_title_value);
			}

			if (/*fav*/ ctx[16].id === /*activeId*/ ctx[3] && /*fav*/ ctx[16].routes?.length) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_3$5(ctx);
					if_block1.c();
					if_block1.m(li, t10);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty & /*shown, activeId*/ 520) {
				toggle_class(li, "active", /*fav*/ ctx[16].id === /*activeId*/ ctx[3]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}

			if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (36:8) {#if ranked.length > TOP}
function create_if_block_2$5(ctx) {
	let button;

	let t_1_value = (/*showAll*/ ctx[6]
	? /*t*/ ctx[0].favorites.less
	: fill(/*t*/ ctx[0].favorites.more, { n: /*ranked*/ ctx[7].length - TOP })) + "";

	let t_1;
	let mounted;
	let dispose;

	return {
		c() {
			button = element("button");
			t_1 = text(t_1_value);
			attr(button, "class", "more svelte-1tt1par");
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t_1);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_2*/ ctx[14]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*showAll, t, ranked*/ 193 && t_1_value !== (t_1_value = (/*showAll*/ ctx[6]
			? /*t*/ ctx[0].favorites.less
			: fill(/*t*/ ctx[0].favorites.more, { n: /*ranked*/ ctx[7].length - TOP })) + "")) set_data(t_1, t_1_value);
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

// (45:4) {#if canAdd}
function create_if_block$a(ctx) {
	let form;
	let input;
	let input_placeholder_value;
	let t0;
	let button;
	let t1;
	let t2_value = /*t*/ ctx[0].favorites.add + "";
	let t2;
	let button_disabled_value;
	let mounted;
	let dispose;

	return {
		c() {
			form = element("form");
			input = element("input");
			t0 = space();
			button = element("button");
			t1 = text("☆ ");
			t2 = text(t2_value);
			attr(input, "placeholder", input_placeholder_value = /*t*/ ctx[0].favorites.name);
			attr(input, "maxlength", "60");
			attr(input, "class", "svelte-1tt1par");
			attr(button, "type", "submit");
			button.disabled = button_disabled_value = !/*name*/ ctx[8].trim();
			attr(button, "class", "svelte-1tt1par");
			attr(form, "class", "add svelte-1tt1par");
		},
		m(target, anchor) {
			insert(target, form, anchor);
			append(form, input);
			set_input_value(input, /*name*/ ctx[8]);
			append(form, t0);
			append(form, button);
			append(button, t1);
			append(button, t2);

			if (!mounted) {
				dispose = [
					listen(input, "input", /*input_input_handler*/ ctx[15]),
					listen(form, "submit", prevent_default(/*add*/ ctx[11]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && input_placeholder_value !== (input_placeholder_value = /*t*/ ctx[0].favorites.name)) {
				attr(input, "placeholder", input_placeholder_value);
			}

			if (dirty & /*name*/ 256 && input.value !== /*name*/ ctx[8]) {
				set_input_value(input, /*name*/ ctx[8]);
			}

			if (dirty & /*t*/ 1 && t2_value !== (t2_value = /*t*/ ctx[0].favorites.add + "")) set_data(t2, t2_value);

			if (dirty & /*name*/ 256 && button_disabled_value !== (button_disabled_value = !/*name*/ ctx[8].trim())) {
				button.disabled = button_disabled_value;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(form);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (1:0) <Card title={t.favorites.title} info={t.favorites.info}>
function create_default_slot$6(ctx) {
	let t_1;
	let if_block1_anchor;

	function select_block_type(ctx, dirty) {
		if (/*favorites*/ ctx[1].length) return create_if_block_1$9;
		return create_else_block_1$2;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = /*canAdd*/ ctx[5] && create_if_block$a(ctx);

	return {
		c() {
			if_block0.c();
			t_1 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
		},
		m(target, anchor) {
			if_block0.m(target, anchor);
			insert(target, t_1, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(t_1.parentNode, t_1);
				}
			}

			if (/*canAdd*/ ctx[5]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block$a(ctx);
					if_block1.c();
					if_block1.m(if_block1_anchor.parentNode, if_block1_anchor);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
				detach(if_block1_anchor);
			}

			if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
		}
	};
}

function create_fragment$c(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[0].favorites.title,
				info: /*t*/ ctx[0].favorites.info,
				$$slots: { default: [create_default_slot$6] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t*/ 1) card_changes.title = /*t*/ ctx[0].favorites.title;
			if (dirty & /*t*/ 1) card_changes.info = /*t*/ ctx[0].favorites.info;

			if (dirty & /*$$scope, name, t, canAdd, showAll, ranked, shown, activeId, day, scores, favorites*/ 1049599) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

const TOP = 5;

function instance$c($$self, $$props, $$invalidate) {
	let ranked;
	let shown;
	let { t } = $$props;
	let { favorites } = $$props;
	let { scores } = $$props;
	let { activeId } = $$props;
	let { day = 0 } = $$props;
	let { canAdd } = $$props;
	const dispatch = createEventDispatcher();
	let showAll = false;
	let name = '';

	function add() {
		if (!name.trim()) return;
		dispatch('add', name.trim());
		$$invalidate(8, name = '');
	}

	const click_handler = fav => dispatch('select', fav);
	const click_handler_1 = fav => dispatch('remove', fav.id);
	const click_handler_2 = () => $$invalidate(6, showAll = !showAll);

	function input_input_handler() {
		name = this.value;
		$$invalidate(8, name);
	}

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('favorites' in $$props) $$invalidate(1, favorites = $$props.favorites);
		if ('scores' in $$props) $$invalidate(2, scores = $$props.scores);
		if ('activeId' in $$props) $$invalidate(3, activeId = $$props.activeId);
		if ('day' in $$props) $$invalidate(4, day = $$props.day);
		if ('canAdd' in $$props) $$invalidate(5, canAdd = $$props.canAdd);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*favorites, scores*/ 6) {
			$$invalidate(7, ranked = rankFavorites(favorites, scores));
		}

		if ($$self.$$.dirty & /*showAll, ranked, activeId*/ 200) {
			$$invalidate(9, shown = showAll ? ranked : topFavorites(ranked, TOP, activeId));
		}
	};

	return [
		t,
		favorites,
		scores,
		activeId,
		day,
		canAdd,
		showAll,
		ranked,
		name,
		shown,
		dispatch,
		add,
		click_handler,
		click_handler_1,
		click_handler_2,
		input_input_handler
	];
}

class FavoritesCard extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$c,
			create_fragment$c,
			safe_not_equal,
			{
				t: 0,
				favorites: 1,
				scores: 2,
				activeId: 3,
				day: 4,
				canAdd: 5
			},
			add_css$c
		);
	}
}

/**
 * Characteristic temperature curves (−1 = intense cold … 0 = freezing point … +1 = mild),
 * 12 points each, after the five Petzl "what is the ice like" schemas.
 */ const ICE_CURVES = {
    'insufficient-data': [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
    ],
    sorbet: [
        0.1,
        0.25,
        0.1,
        -0.1,
        -0.15,
        0,
        0.2,
        0.1,
        -0.1,
        -0.1,
        0,
        0.1
    ],
    'prolonged-thaw': [
        0.3,
        0.7,
        0.8,
        0.5,
        0.2,
        0.3,
        0.7,
        0.9,
        0.5,
        0.3,
        0.4,
        0.3
    ],
    'thaw-incoming': [
        -0.5,
        -0.6,
        -0.5,
        -0.6,
        -0.4,
        -0.2,
        0,
        0.3,
        0.6,
        0.7,
        0.6,
        0.7
    ],
    'sudden-cooling': [
        0.5,
        0.45,
        0.3,
        0.25,
        -0.3,
        -0.6,
        -0.9,
        -0.8,
        -0.7,
        -0.75,
        -0.7,
        -0.8
    ],
    'progressive-cooling': [
        0.1,
        0,
        -0.2,
        -0.3,
        -0.35,
        -0.4,
        -0.5,
        -0.6,
        -0.7,
        -0.75,
        -0.8,
        -0.8
    ],
    'cold-brittle': [
        -0.6,
        -0.7,
        -0.8,
        -0.85,
        -0.9,
        -0.85,
        -0.9,
        -0.95,
        -0.9,
        -0.9,
        -0.95,
        -0.9
    ],
    'no-ice': [
        0.8,
        0.9,
        0.85,
        0.95,
        0.9,
        0.95,
        0.9,
        0.85,
        0.95,
        0.9,
        0.9,
        0.95
    ],
    'rain-wash': [
        0.3,
        0.5,
        0.45,
        0.6,
        0.5,
        0.55,
        0.45,
        0.6,
        0.5,
        0.55,
        0.5,
        0.55
    ],
    'freeze-thaw': [
        -0.4,
        0.4,
        -0.4,
        0.5,
        -0.45,
        0.45,
        -0.4,
        0.5,
        -0.4,
        0.45,
        -0.45,
        0.5
    ],
    'snow-covered': [
        -0.3,
        -0.4,
        -0.35,
        -0.45,
        -0.4,
        -0.5,
        -0.4,
        -0.45,
        -0.4,
        -0.5,
        -0.45,
        -0.4
    ],
    'dry-ice': [
        -0.3,
        -0.2,
        -0.35,
        -0.3,
        -0.25,
        -0.35,
        -0.3,
        -0.2,
        -0.3,
        -0.35,
        -0.25,
        -0.3
    ],
    refreezing: [
        0.6,
        0.4,
        0.1,
        -0.2,
        -0.4,
        -0.5,
        -0.45,
        -0.55,
        -0.5,
        -0.6,
        -0.55,
        -0.6
    ],
    'cold-stable': [
        -0.4,
        -0.5,
        -0.45,
        -0.55,
        -0.5,
        -0.45,
        -0.5,
        -0.55,
        -0.5,
        -0.45,
        -0.5,
        -0.5
    ]
};
/** SVG polyline path of a pattern's curve in a w×h box (0 °C line at mid height). */ function curvePath(pattern, w = 90, h = 44) {
    const pts = ICE_CURVES[pattern];
    return pts.map((v, i)=>`${i ? 'L' : 'M'}${(i / (pts.length - 1) * w).toFixed(1)},${(h / 2 - v * (h - 6) / 2).toFixed(1)}`).join('');
}

/* src/ui/components/IceTypeCard.svelte generated by Svelte v4.2.20 */

function add_css$b(target) {
	append_styles(target, "svelte-mte3pv", ".evidence.svelte-mte3pv{font-size:12px;font-weight:600;padding:6px 8px;margin-bottom:6px;border-radius:8px;background:rgba(251, 140, 0, 0.15);border-left:3px solid #fb8c00}.evidence.drastic.svelte-mte3pv{background:rgba(229, 57, 53, 0.15);border-left-color:#e53935}.row.svelte-mte3pv{display:flex;gap:12px;align-items:center;margin-bottom:6px}.mini.svelte-mte3pv{width:90px;flex:none;background:rgba(41, 182, 246, 0.08);border-radius:8px}.zero.svelte-mte3pv{stroke:#29b6f6;stroke-dasharray:3 2;stroke-width:0.8}.curve.svelte-mte3pv{fill:none;stroke:#ff9800;stroke-width:2;stroke-linejoin:round}.name.svelte-mte3pv{font-weight:800;font-size:15px;margin-bottom:2px}");
}

// (12:4) {#if cooling}
function create_if_block$9(ctx) {
	let div;
	let t0_value = (/*cooling*/ ctx[3].kind === 'drastic' ? '💥' : '📉') + "";
	let t0;
	let t1;

	let t2_value = fill(/*t*/ ctx[0].iceType.cooling[/*cooling*/ ctx[3].kind], {
		v: num$1(/*t*/ ctx[0], /*cooling*/ ctx[3].dropC),
		h: /*cooling*/ ctx[3].hours,
		n: Math.max(1, Math.round(/*cooling*/ ctx[3].hours / 24)),
		end: num$1(/*t*/ ctx[0], /*cooling*/ ctx[3].endC),
		when: fill(
			/*cooling*/ ctx[3].future
			? /*t*/ ctx[0].iceType.cooling.future
			: /*t*/ ctx[0].iceType.cooling.past,
			{
				date: /*formatDate*/ ctx[5](/*cooling*/ ctx[3].date)
			}
		)
	}) + "";

	let t2;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = space();
			t2 = text(t2_value);
			attr(div, "class", "evidence svelte-mte3pv");
			toggle_class(div, "drastic", /*cooling*/ ctx[3].kind === 'drastic');
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
		},
		p(ctx, dirty) {
			if (dirty & /*cooling*/ 8 && t0_value !== (t0_value = (/*cooling*/ ctx[3].kind === 'drastic' ? '💥' : '📉') + "")) set_data(t0, t0_value);

			if (dirty & /*t, cooling*/ 9 && t2_value !== (t2_value = fill(/*t*/ ctx[0].iceType.cooling[/*cooling*/ ctx[3].kind], {
				v: num$1(/*t*/ ctx[0], /*cooling*/ ctx[3].dropC),
				h: /*cooling*/ ctx[3].hours,
				n: Math.max(1, Math.round(/*cooling*/ ctx[3].hours / 24)),
				end: num$1(/*t*/ ctx[0], /*cooling*/ ctx[3].endC),
				when: fill(
					/*cooling*/ ctx[3].future
					? /*t*/ ctx[0].iceType.cooling.future
					: /*t*/ ctx[0].iceType.cooling.past,
					{
						date: /*formatDate*/ ctx[5](/*cooling*/ ctx[3].date)
					}
				)
			}) + "")) set_data(t2, t2_value);

			if (dirty & /*cooling*/ 8) {
				toggle_class(div, "drastic", /*cooling*/ ctx[3].kind === 'drastic');
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (1:0) <Card title={`${t.iceType.title} · ${t.app.days[day]}`}>
function create_default_slot$5(ctx) {
	let div3;
	let svg;
	let line;
	let path;
	let path_d_value;
	let t0;
	let div2;
	let div0;
	let t1_value = /*type*/ ctx[4].icon + "";
	let t1;
	let t2;
	let t3_value = /*type*/ ctx[4].name + "";
	let t3;
	let t4;
	let div1;
	let t5_value = /*type*/ ctx[4].desc + "";
	let t5;
	let t6;
	let t7;
	let div4;
	let t8_value = /*t*/ ctx[0].iceType.note + "";
	let t8;
	let if_block = /*cooling*/ ctx[3] && create_if_block$9(ctx);

	return {
		c() {
			div3 = element("div");
			svg = svg_element("svg");
			line = svg_element("line");
			path = svg_element("path");
			t0 = space();
			div2 = element("div");
			div0 = element("div");
			t1 = text(t1_value);
			t2 = space();
			t3 = text(t3_value);
			t4 = space();
			div1 = element("div");
			t5 = text(t5_value);
			t6 = space();
			if (if_block) if_block.c();
			t7 = space();
			div4 = element("div");
			t8 = text(t8_value);
			attr(line, "x1", "0");
			attr(line, "x2", "90");
			attr(line, "y1", "22");
			attr(line, "y2", "22");
			attr(line, "class", "zero svelte-mte3pv");
			attr(path, "d", path_d_value = curvePath(/*pattern*/ ctx[1]));
			attr(path, "class", "curve svelte-mte3pv");
			attr(svg, "viewBox", "0 0 90 44");
			attr(svg, "class", "mini svelte-mte3pv");
			attr(div0, "class", "name svelte-mte3pv");
			attr(div1, "class", "size-s");
			attr(div3, "class", "row svelte-mte3pv");
			attr(div4, "class", "size-xs muted");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, svg);
			append(svg, line);
			append(svg, path);
			append(div3, t0);
			append(div3, div2);
			append(div2, div0);
			append(div0, t1);
			append(div0, t2);
			append(div0, t3);
			append(div2, t4);
			append(div2, div1);
			append(div1, t5);
			insert(target, t6, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, t7, anchor);
			insert(target, div4, anchor);
			append(div4, t8);
		},
		p(ctx, dirty) {
			if (dirty & /*pattern*/ 2 && path_d_value !== (path_d_value = curvePath(/*pattern*/ ctx[1]))) {
				attr(path, "d", path_d_value);
			}

			if (dirty & /*type*/ 16 && t1_value !== (t1_value = /*type*/ ctx[4].icon + "")) set_data(t1, t1_value);
			if (dirty & /*type*/ 16 && t3_value !== (t3_value = /*type*/ ctx[4].name + "")) set_data(t3, t3_value);
			if (dirty & /*type*/ 16 && t5_value !== (t5_value = /*type*/ ctx[4].desc + "")) set_data(t5, t5_value);

			if (/*cooling*/ ctx[3]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block$9(ctx);
					if_block.c();
					if_block.m(t7.parentNode, t7);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty & /*t*/ 1 && t8_value !== (t8_value = /*t*/ ctx[0].iceType.note + "")) set_data(t8, t8_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
				detach(t6);
				detach(t7);
				detach(div4);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

function create_fragment$b(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: `${/*t*/ ctx[0].iceType.title} · ${/*t*/ ctx[0].app.days[/*day*/ ctx[2]]}`,
				$$slots: { default: [create_default_slot$5] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t, day*/ 5) card_changes.title = `${/*t*/ ctx[0].iceType.title} · ${/*t*/ ctx[0].app.days[/*day*/ ctx[2]]}`;

			if (dirty & /*$$scope, t, cooling, type, pattern*/ 91) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$b($$self, $$props, $$invalidate) {
	let type;
	let { t } = $$props;
	let { pattern } = $$props;
	let { day = 0 } = $$props;
	let { cooling = null } = $$props;

	const formatDate = date => new Date(`${date}T12:00:00Z`).toLocaleDateString(t.app.locale, {
		day: 'numeric',
		month: 'short',
		timeZone: 'UTC'
	});

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('pattern' in $$props) $$invalidate(1, pattern = $$props.pattern);
		if ('day' in $$props) $$invalidate(2, day = $$props.day);
		if ('cooling' in $$props) $$invalidate(3, cooling = $$props.cooling);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*t, pattern*/ 3) {
			$$invalidate(4, type = t.iceType.types[pattern]);
		}
	};

	return [t, pattern, day, cooling, type, formatDate];
}

class IceTypeCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$b, create_fragment$b, safe_not_equal, { t: 0, pattern: 1, day: 2, cooling: 3 }, add_css$b);
	}
}

/* src/ui/components/DayTabs.svelte generated by Svelte v4.2.20 */

function add_css$a(target) {
	append_styles(target, "svelte-n4nh4g", ".icx-days.svelte-n4nh4g.svelte-n4nh4g{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:1}.icx-days.svelte-n4nh4g button.svelte-n4nh4g{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 3px;align-items:center;gap:4px 8px;min-height:44px;padding:6px 12px 5px;border-radius:12px;border:1px solid #343840;background:#1b1d21;color:#c9cdd4;cursor:pointer;text-align:left;font:inherit}.icx-days.svelte-n4nh4g button.active.svelte-n4nh4g{background:#2c3037;border-color:#e8eaed;color:#fff}.icx-days.svelte-n4nh4g .lbl.svelte-n4nh4g{font-size:13px;font-weight:600}.icx-days.svelte-n4nh4g .n.svelte-n4nh4g{font-size:18px;font-weight:800;font-variant-numeric:tabular-nums}.icx-days.svelte-n4nh4g .bar.svelte-n4nh4g{grid-column:span 2;height:3px;border-radius:2px;opacity:0.9}.icx-days.small.svelte-n4nh4g button.svelte-n4nh4g{min-height:40px;padding:4px 10px 4px}.icx-days.small.svelte-n4nh4g .n.svelte-n4nh4g{font-size:16px}");
}

function get_each_context$9(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[6] = list[i];
	child_ctx[9] = i;
	const constants_0 = /*scores*/ child_ctx[2][/*i*/ child_ctx[9]];
	child_ctx[7] = constants_0;
	return child_ctx;
}

// (3:4) {#each t.app.days as label, i}
function create_each_block$9(ctx) {
	let button;
	let span0;
	let t0_value = /*label*/ ctx[6] + "";
	let t0;
	let t1;
	let span1;
	let t2_value = (/*s*/ ctx[7] ?? '–') + "";
	let t2;
	let t3;
	let span2;
	let t4;
	let button_aria_selected_value;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[5](/*i*/ ctx[9]);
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
			t4 = space();
			attr(span0, "class", "lbl svelte-n4nh4g");
			attr(span1, "class", "n svelte-n4nh4g");
			set_style(span1, "color", /*s*/ ctx[7] == null ? null : scoreColor(/*s*/ ctx[7]));
			attr(span2, "class", "bar svelte-n4nh4g");

			set_style(span2, "background", /*s*/ ctx[7] == null
			? 'transparent'
			: scoreColor(/*s*/ ctx[7]));

			attr(button, "role", "tab");
			attr(button, "aria-selected", button_aria_selected_value = /*day*/ ctx[1] === /*i*/ ctx[9]);
			attr(button, "class", "svelte-n4nh4g");
			toggle_class(button, "active", /*day*/ ctx[1] === /*i*/ ctx[9]);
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
			append(button, t4);

			if (!mounted) {
				dispose = listen(button, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*label*/ ctx[6] + "")) set_data(t0, t0_value);
			if (dirty & /*scores*/ 4 && t2_value !== (t2_value = (/*s*/ ctx[7] ?? '–') + "")) set_data(t2, t2_value);

			if (dirty & /*scores*/ 4) {
				set_style(span1, "color", /*s*/ ctx[7] == null ? null : scoreColor(/*s*/ ctx[7]));
			}

			if (dirty & /*scores*/ 4) {
				set_style(span2, "background", /*s*/ ctx[7] == null
				? 'transparent'
				: scoreColor(/*s*/ ctx[7]));
			}

			if (dirty & /*day*/ 2 && button_aria_selected_value !== (button_aria_selected_value = /*day*/ ctx[1] === /*i*/ ctx[9])) {
				attr(button, "aria-selected", button_aria_selected_value);
			}

			if (dirty & /*day*/ 2) {
				toggle_class(button, "active", /*day*/ ctx[1] === /*i*/ ctx[9]);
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

function create_fragment$a(ctx) {
	let div;
	let each_value = ensure_array_like(/*t*/ ctx[0].app.days);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$9(get_each_context$9(ctx, each_value, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "icx-days svelte-n4nh4g");
			attr(div, "role", "tablist");
			toggle_class(div, "small", /*small*/ ctx[3]);
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*day, dispatch, scores, t*/ 23) {
				each_value = ensure_array_like(/*t*/ ctx[0].app.days);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$9(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$9(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty & /*small*/ 8) {
				toggle_class(div, "small", /*small*/ ctx[3]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

function instance$a($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { day } = $$props;
	let { scores } = $$props;
	let { small = false } = $$props;
	const dispatch = createEventDispatcher();
	const click_handler = i => dispatch('day', i ? 1 : 0);

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('day' in $$props) $$invalidate(1, day = $$props.day);
		if ('scores' in $$props) $$invalidate(2, scores = $$props.scores);
		if ('small' in $$props) $$invalidate(3, small = $$props.small);
	};

	return [t, day, scores, small, dispatch, click_handler];
}

class DayTabs extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$a, create_fragment$a, safe_not_equal, { t: 0, day: 1, scores: 2, small: 3 }, add_css$a);
	}
}

/* src/ui/components/HourDetail.svelte generated by Svelte v4.2.20 */

function add_css$9(target) {
	append_styles(target, "svelte-i8lg6n", ".detail.svelte-i8lg6n.svelte-i8lg6n{margin-top:6px;padding:6px 8px;border-radius:8px;border-left:3px solid #43a047;background:rgba(128, 128, 128, 0.14);font-size:12px;text-align:left}.detail.fair.svelte-i8lg6n.svelte-i8lg6n{border-color:#fb8c00}.detail.bad.svelte-i8lg6n.svelte-i8lg6n{border-color:#e53935}.top.svelte-i8lg6n.svelte-i8lg6n{display:flex;gap:8px;align-items:baseline}.q.svelte-i8lg6n.svelte-i8lg6n{font-weight:700}.good.svelte-i8lg6n .q.svelte-i8lg6n{color:#43a047}.fair.svelte-i8lg6n .q.svelte-i8lg6n{color:#fb8c00}.bad.svelte-i8lg6n .q.svelte-i8lg6n{color:#e53935}.temp.svelte-i8lg6n.svelte-i8lg6n{margin-left:auto;font-weight:700}.wx.svelte-i8lg6n.svelte-i8lg6n{display:flex;flex-wrap:wrap;gap:2px 10px;margin-top:3px;opacity:0.85}ul.svelte-i8lg6n.svelte-i8lg6n{margin:4px 0 0;padding:0;list-style:none}li.svelte-i8lg6n.svelte-i8lg6n::before{content:'● '}li.fair.svelte-i8lg6n.svelte-i8lg6n::before{color:#fb8c00}li.bad.svelte-i8lg6n.svelte-i8lg6n::before{color:#e53935}.ok.svelte-i8lg6n.svelte-i8lg6n{margin:4px 0 0;color:#43a047}");
}

function get_each_context$8(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[4] = list[i];
	return child_ctx;
}

function get_each_context_1$2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[7] = list[i];
	return child_ctx;
}

// (9:8) {#each facts as f}
function create_each_block_1$2(ctx) {
	let span;
	let t_1_value = /*f*/ ctx[7] + "";
	let t_1;

	return {
		c() {
			span = element("span");
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*facts*/ 4 && t_1_value !== (t_1_value = /*f*/ ctx[7] + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (15:33) 
function create_if_block_1$8(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].window.ok + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "ok svelte-i8lg6n");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].window.ok + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (11:4) {#if slot.issues.length}
function create_if_block$8(ctx) {
	let ul;
	let each_value = ensure_array_like(/*slot*/ ctx[1].issues);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$8(get_each_context$8(ctx, each_value, i));
	}

	return {
		c() {
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(ul, "class", "svelte-i8lg6n");
		},
		m(target, anchor) {
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*slot, t*/ 3) {
				each_value = ensure_array_like(/*slot*/ ctx[1].issues);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$8(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$8(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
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
				detach(ul);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (13:12) {#each slot.issues as issue}
function create_each_block$8(ctx) {
	let li;
	let t_1_value = /*t*/ ctx[0].window.reason[/*issue*/ ctx[4].cause] + "";
	let t_1;
	let li_class_value;

	return {
		c() {
			li = element("li");
			t_1 = text(t_1_value);
			attr(li, "class", li_class_value = "" + (null_to_empty(/*issue*/ ctx[4].quality) + " svelte-i8lg6n"));
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t, slot*/ 3 && t_1_value !== (t_1_value = /*t*/ ctx[0].window.reason[/*issue*/ ctx[4].cause] + "")) set_data(t_1, t_1_value);

			if (dirty & /*slot*/ 2 && li_class_value !== (li_class_value = "" + (null_to_empty(/*issue*/ ctx[4].quality) + " svelte-i8lg6n"))) {
				attr(li, "class", li_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

function create_fragment$9(ctx) {
	let div2;
	let div0;
	let b;
	let t0_value = fill(/*t*/ ctx[0].window.hour, { h: /*slot*/ ctx[1].hour }) + "";
	let t0;
	let t1;
	let span0;
	let t2_value = /*t*/ ctx[0].window.legend[/*slot*/ ctx[1].quality] + "";
	let t2;
	let t3;
	let span1;

	let t4_value = (/*slot*/ ctx[1].temp === null
	? /*t*/ ctx[0].app.noData
	: `${num$1(/*t*/ ctx[0], /*slot*/ ctx[1].temp, 1)} °C`) + "";

	let t4;
	let t5;
	let div1;
	let t6;
	let div2_class_value;
	let each_value_1 = ensure_array_like(/*facts*/ ctx[2]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1$2(get_each_context_1$2(ctx, each_value_1, i));
	}

	function select_block_type(ctx, dirty) {
		if (/*slot*/ ctx[1].issues.length) return create_if_block$8;
		if (/*slot*/ ctx[1].temp !== null) return create_if_block_1$8;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type && current_block_type(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			b = element("b");
			t0 = text(t0_value);
			t1 = space();
			span0 = element("span");
			t2 = text(t2_value);
			t3 = space();
			span1 = element("span");
			t4 = text(t4_value);
			t5 = space();
			div1 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t6 = space();
			if (if_block) if_block.c();
			attr(span0, "class", "q svelte-i8lg6n");
			attr(span1, "class", "temp svelte-i8lg6n");
			attr(div0, "class", "top svelte-i8lg6n");
			attr(div1, "class", "wx svelte-i8lg6n");
			attr(div2, "class", div2_class_value = "detail " + /*slot*/ ctx[1].quality + " svelte-i8lg6n");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, b);
			append(b, t0);
			append(div0, t1);
			append(div0, span0);
			append(span0, t2);
			append(div0, t3);
			append(div0, span1);
			append(span1, t4);
			append(div2, t5);
			append(div2, div1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}

			append(div2, t6);
			if (if_block) if_block.m(div2, null);
		},
		p(ctx, [dirty]) {
			if (dirty & /*t, slot*/ 3 && t0_value !== (t0_value = fill(/*t*/ ctx[0].window.hour, { h: /*slot*/ ctx[1].hour }) + "")) set_data(t0, t0_value);
			if (dirty & /*t, slot*/ 3 && t2_value !== (t2_value = /*t*/ ctx[0].window.legend[/*slot*/ ctx[1].quality] + "")) set_data(t2, t2_value);

			if (dirty & /*slot, t*/ 3 && t4_value !== (t4_value = (/*slot*/ ctx[1].temp === null
			? /*t*/ ctx[0].app.noData
			: `${num$1(/*t*/ ctx[0], /*slot*/ ctx[1].temp, 1)} °C`) + "")) set_data(t4, t4_value);

			if (dirty & /*facts*/ 4) {
				each_value_1 = ensure_array_like(/*facts*/ ctx[2]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1$2(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1$2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_1.length;
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if (if_block) if_block.d(1);
				if_block = current_block_type && current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div2, null);
				}
			}

			if (dirty & /*slot*/ 2 && div2_class_value !== (div2_class_value = "detail " + /*slot*/ ctx[1].quality + " svelte-i8lg6n")) {
				attr(div2, "class", div2_class_value);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			destroy_each(each_blocks, detaching);

			if (if_block) {
				if_block.d();
			}
		}
	};
}

function instance$9($$self, $$props, $$invalidate) {
	let facts;
	let { t } = $$props;
	let { slot } = $$props;

	function describe({ weather: w }) {
		const v = (key, value, digits = 0) => fill(t.window.wx[key], { v: num$1(t, value, digits) });
		const out = [v('rain', w.rain, 1), v('snow', w.snow, 1), v('wind', Math.round(w.wind))];
		if (w.cloud !== null) out.push(v('cloud', Math.round(w.cloud)));
		if (w.coolingRate >= 0.5) out.push(v('cooling', w.coolingRate, 1)); else if (w.coolingRate <= -0.5) out.push(v('warming', -w.coolingRate, 1));
		return out;
	}

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('slot' in $$props) $$invalidate(1, slot = $$props.slot);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*slot*/ 2) {
			$$invalidate(2, facts = describe(slot));
		}
	};

	return [t, slot, facts];
}

class HourDetail extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$9, create_fragment$9, safe_not_equal, { t: 0, slot: 1 }, add_css$9);
	}
}

/* src/ui/components/MobileHeader.svelte generated by Svelte v4.2.20 */

function add_css$8(target) {
	append_styles(target, "svelte-1qrq8ol", ".close.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{margin-left:6px;padding:2px 6px;border:0;background:none;color:inherit;font-size:16px;opacity:0.7;cursor:pointer}.head.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{flex:none;padding:10px 32px 10px 12px;border-bottom:1px solid #2f333a}.row.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{display:flex;align-items:center;gap:8px}.place.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px}.muted.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{opacity:0.65}.hint.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{margin:8px 0 2px;font-size:13px;opacity:0.85}.mini.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{display:flex;gap:2px;margin:6px 0 2px}.mini.svelte-1qrq8ol .h.svelte-1qrq8ol.svelte-1qrq8ol{flex:1;min-width:0;height:24px;padding:0;border:0;border-radius:4px;text-align:center;line-height:24px;color:#fff;cursor:pointer;opacity:0.55}.mini.svelte-1qrq8ol .h.good.svelte-1qrq8ol.svelte-1qrq8ol{background:#43a047}.mini.svelte-1qrq8ol .h.fair.svelte-1qrq8ol.svelte-1qrq8ol{background:#fb8c00}.mini.svelte-1qrq8ol .h.bad.svelte-1qrq8ol.svelte-1qrq8ol{background:#e53935}.mini.svelte-1qrq8ol .h.chosen.svelte-1qrq8ol.svelte-1qrq8ol{opacity:1}.mini.svelte-1qrq8ol .h.past.svelte-1qrq8ol.svelte-1qrq8ol{opacity:0.3}.mini.svelte-1qrq8ol .h.picked.svelte-1qrq8ol.svelte-1qrq8ol{opacity:1;outline:2px solid #fff;outline-offset:-2px}.mini.svelte-1qrq8ol small.svelte-1qrq8ol.svelte-1qrq8ol{font-size:11px;color:#fff}.days.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{display:flex;margin-top:8px}.summary.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{display:flex;align-items:center;gap:12px;width:100%;margin-top:8px;padding:6px 10px;border:1px solid #343840;border-radius:12px;background:#26292f;color:inherit;text-align:left;cursor:pointer}.summary.stale.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{opacity:0.5}.summary.svelte-1qrq8ol .score.svelte-1qrq8ol.svelte-1qrq8ol{font-size:28px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}.summary.svelte-1qrq8ol .what.svelte-1qrq8ol.svelte-1qrq8ol{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.summary.svelte-1qrq8ol .what.svelte-1qrq8ol>b.svelte-1qrq8ol{font-size:15px}.summary.svelte-1qrq8ol .what small.svelte-1qrq8ol.svelte-1qrq8ol{font-size:12px;color:#c9cdd4;display:flex;align-items:center;gap:4px;flex-wrap:wrap}.summary.svelte-1qrq8ol .chev.svelte-1qrq8ol.svelte-1qrq8ol{width:18px;height:18px;flex:none;fill:none;stroke:#a4a9b3;stroke-width:2}.summary.svelte-1qrq8ol .chev.up.svelte-1qrq8ol.svelte-1qrq8ol{transform:rotate(180deg)}.dot.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{width:8px;height:8px;border-radius:50%;background:#e53935}.dot.good.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{background:#43a047}.dot.fair.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{background:#fb8c00}.actions.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol,.picking.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{display:flex;gap:6px;margin-top:8px}.picking.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{align-items:center;justify-content:space-between;padding:6px 8px;border-radius:8px;background:rgba(66, 165, 245, 0.18);font-weight:600}.act.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{flex:1;min-height:40px;padding:8px 10px;border:1px solid #3a3e46;border-radius:10px;background:#26292f;color:inherit;font-size:13px;font-weight:600;cursor:pointer}.act.primary.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{background:#e8eaed;border-color:#e8eaed;color:#1b1d21}.act.on.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{background:rgba(102, 187, 106, 0.25);border-color:#66bb6a}.layer-msg.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:11px}.layer-msg.svelte-1qrq8ol span.svelte-1qrq8ol.svelte-1qrq8ol{flex:1;opacity:0.75}.layer-msg.svelte-1qrq8ol .act.svelte-1qrq8ol.svelte-1qrq8ol{flex:0 0 auto}.picking.svelte-1qrq8ol .act.svelte-1qrq8ol.svelte-1qrq8ol{flex:0 0 auto}.type.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px;opacity:0.85}.ver.svelte-1qrq8ol.svelte-1qrq8ol.svelte-1qrq8ol{opacity:0.5;font-size:11px}");
}

function get_each_context$7(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[26] = list[i];
	return child_ctx;
}

// (8:12) {:else}
function create_else_block_3(ctx) {
	let b;
	let t0;
	let t1_value = /*t*/ ctx[0].app.title + "";
	let t1;

	return {
		c() {
			b = element("b");
			t0 = text("🧊 ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, b, anchor);
			append(b, t0);
			append(b, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].app.title + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(b);
			}
		}
	};
}

// (5:12) {#if loc}
function create_if_block_13(ctx) {
	let b;
	let t0;
	let t1_value = (/*placeName*/ ctx[2] ?? `${num$1(/*t*/ ctx[0], /*loc*/ ctx[1].lat, 3)}, ${num$1(/*t*/ ctx[0], /*loc*/ ctx[1].lon, 3)}`) + "";
	let t1;
	let t2;
	let if_block_anchor;
	let if_block = /*elevation*/ ctx[3] !== null && create_if_block_14(ctx);

	return {
		c() {
			b = element("b");
			t0 = text("📍 ");
			t1 = text(t1_value);
			t2 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			insert(target, b, anchor);
			append(b, t0);
			append(b, t1);
			insert(target, t2, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*placeName, t, loc*/ 7 && t1_value !== (t1_value = (/*placeName*/ ctx[2] ?? `${num$1(/*t*/ ctx[0], /*loc*/ ctx[1].lat, 3)}, ${num$1(/*t*/ ctx[0], /*loc*/ ctx[1].lon, 3)}`) + "")) set_data(t1, t1_value);

			if (/*elevation*/ ctx[3] !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_14(ctx);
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
				detach(b);
				detach(t2);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (7:16) {#if elevation !== null}
function create_if_block_14(ctx) {
	let span;
	let t0;
	let t1_value = Math.round(/*elevation*/ ctx[3]) + "";
	let t1;
	let t2;

	return {
		c() {
			span = element("span");
			t0 = text("· ");
			t1 = text(t1_value);
			t2 = text(" m");
			attr(span, "class", "muted svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
			append(span, t2);
		},
		p(ctx, dirty) {
			if (dirty & /*elevation*/ 8 && t1_value !== (t1_value = Math.round(/*elevation*/ ctx[3]) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (14:4) {#if loc}
function create_if_block_12(ctx) {
	let div;
	let daytabs;
	let current;

	daytabs = new DayTabs({
			props: {
				t: /*t*/ ctx[0],
				day: /*day*/ ctx[10],
				scores: /*dayScores*/ ctx[11],
				small: true
			}
		});

	daytabs.$on("day", /*day_handler*/ ctx[17]);

	return {
		c() {
			div = element("div");
			create_component(daytabs.$$.fragment);
			attr(div, "class", "days svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(daytabs, div, null);
			current = true;
		},
		p(ctx, dirty) {
			const daytabs_changes = {};
			if (dirty & /*t*/ 1) daytabs_changes.t = /*t*/ ctx[0];
			if (dirty & /*day*/ 1024) daytabs_changes.day = /*day*/ ctx[10];
			if (dirty & /*dayScores*/ 2048) daytabs_changes.scores = /*dayScores*/ ctx[11];
			daytabs.$set(daytabs_changes);
		},
		i(local) {
			if (current) return;
			transition_in(daytabs.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(daytabs.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_component(daytabs);
		}
	};
}

// (22:21) 
function create_if_block_6$3(ctx) {
	let button;
	let span0;
	let t0_value = /*result*/ ctx[4].overall + "";
	let t0;
	let t1;
	let span1;
	let b;
	let t2_value = /*t*/ ctx[0].app.levels[levelIndex(/*result*/ ctx[4].overall)] + "";
	let t2;
	let t3;
	let small;
	let t4;
	let t5;
	let svg;
	let path;
	let t6;
	let t7;
	let div;
	let span2;
	let t8_value = /*t*/ ctx[0].iceType.types[/*result*/ ctx[4].pattern].icon + "";
	let t8;
	let t9;
	let t10_value = /*t*/ ctx[0].iceType.types[/*result*/ ctx[4].pattern].name + "";
	let t10;
	let t11;
	let span3;
	let current;
	let mounted;
	let dispose;
	let if_block0 = /*best*/ ctx[5] && create_if_block_10$1(ctx);
	let if_block1 = /*result*/ ctx[4].today.score !== null && create_if_block_9$1(ctx);
	let if_block2 = /*best*/ ctx[5] && create_if_block_7$2(ctx);

	return {
		c() {
			button = element("button");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			b = element("b");
			t2 = text(t2_value);
			t3 = space();
			small = element("small");
			if (if_block0) if_block0.c();
			t4 = space();
			if (if_block1) if_block1.c();
			t5 = space();
			svg = svg_element("svg");
			path = svg_element("path");
			t6 = space();
			if (if_block2) if_block2.c();
			t7 = space();
			div = element("div");
			span2 = element("span");
			t8 = text(t8_value);
			t9 = space();
			t10 = text(t10_value);
			t11 = space();
			span3 = element("span");
			span3.textContent = `v${config.version}`;
			attr(span0, "class", "score svelte-1qrq8ol");
			set_style(span0, "color", scoreColor(/*result*/ ctx[4].overall));
			attr(b, "class", "svelte-1qrq8ol");
			set_style(b, "color", scoreColor(/*result*/ ctx[4].overall));
			attr(small, "class", "svelte-1qrq8ol");
			attr(span1, "class", "what svelte-1qrq8ol");
			attr(path, "d", "M6 9l6 6 6-6");
			attr(svg, "class", "chev svelte-1qrq8ol");
			attr(svg, "viewBox", "0 0 24 24");
			attr(svg, "aria-hidden", "true");
			toggle_class(svg, "up", !/*expanded*/ ctx[13]);
			attr(button, "class", "summary svelte-1qrq8ol");
			attr(button, "aria-expanded", /*expanded*/ ctx[13]);
			toggle_class(button, "stale", /*loading*/ ctx[12]);
			attr(span3, "class", "ver svelte-1qrq8ol");
			attr(div, "class", "type svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(span0, t0);
			append(button, t1);
			append(button, span1);
			append(span1, b);
			append(b, t2);
			append(span1, t3);
			append(span1, small);
			if (if_block0) if_block0.m(small, null);
			append(small, t4);
			if (if_block1) if_block1.m(small, null);
			append(button, t5);
			append(button, svg);
			append(svg, path);
			insert(target, t6, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, t7, anchor);
			insert(target, div, anchor);
			append(div, span2);
			append(span2, t8);
			append(span2, t9);
			append(span2, t10);
			append(div, t11);
			append(div, span3);
			current = true;

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_1*/ ctx[18]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if ((!current || dirty & /*result*/ 16) && t0_value !== (t0_value = /*result*/ ctx[4].overall + "")) set_data(t0, t0_value);

			if (dirty & /*result*/ 16) {
				set_style(span0, "color", scoreColor(/*result*/ ctx[4].overall));
			}

			if ((!current || dirty & /*t, result*/ 17) && t2_value !== (t2_value = /*t*/ ctx[0].app.levels[levelIndex(/*result*/ ctx[4].overall)] + "")) set_data(t2, t2_value);

			if (dirty & /*result*/ 16) {
				set_style(b, "color", scoreColor(/*result*/ ctx[4].overall));
			}

			if (/*best*/ ctx[5]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_10$1(ctx);
					if_block0.c();
					if_block0.m(small, t4);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*result*/ ctx[4].today.score !== null) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_9$1(ctx);
					if_block1.c();
					if_block1.m(small, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (!current || dirty & /*expanded*/ 8192) {
				toggle_class(svg, "up", !/*expanded*/ ctx[13]);
			}

			if (!current || dirty & /*expanded*/ 8192) {
				attr(button, "aria-expanded", /*expanded*/ ctx[13]);
			}

			if (!current || dirty & /*loading*/ 4096) {
				toggle_class(button, "stale", /*loading*/ ctx[12]);
			}

			if (/*best*/ ctx[5]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);

					if (dirty & /*best*/ 32) {
						transition_in(if_block2, 1);
					}
				} else {
					if_block2 = create_if_block_7$2(ctx);
					if_block2.c();
					transition_in(if_block2, 1);
					if_block2.m(t7.parentNode, t7);
				}
			} else if (if_block2) {
				group_outros();

				transition_out(if_block2, 1, 1, () => {
					if_block2 = null;
				});

				check_outros();
			}

			if ((!current || dirty & /*t, result*/ 17) && t8_value !== (t8_value = /*t*/ ctx[0].iceType.types[/*result*/ ctx[4].pattern].icon + "")) set_data(t8, t8_value);
			if ((!current || dirty & /*t, result*/ 17) && t10_value !== (t10_value = /*t*/ ctx[0].iceType.types[/*result*/ ctx[4].pattern].name + "")) set_data(t10, t10_value);
		},
		i(local) {
			if (current) return;
			transition_in(if_block2);
			current = true;
		},
		o(local) {
			transition_out(if_block2);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(button);
				detach(t6);
				detach(t7);
				detach(div);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d(detaching);
			mounted = false;
			dispose();
		}
	};
}

// (20:33) 
function create_if_block_5$3(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].app.loading + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "hint svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].app.loading + "")) set_data(t_1, t_1_value);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (18:4) {#if !loc}
function create_if_block_4$3(ctx) {
	let p;
	let t0_value = /*t*/ ctx[0].mobile.hint + "";
	let t0;
	let t1;
	let span;

	return {
		c() {
			p = element("p");
			t0 = text(t0_value);
			t1 = space();
			span = element("span");
			span.textContent = `v${config.version}`;
			attr(span, "class", "muted svelte-1qrq8ol");
			attr(p, "class", "hint svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, t1);
			append(p, span);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*t*/ ctx[0].mobile.hint + "")) set_data(t0, t0_value);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (33:20) {#if best}
function create_if_block_10$1(ctx) {
	let span;
	let span_class_value;
	let if_block_anchor;

	function select_block_type_2(ctx, dirty) {
		if (/*best*/ ctx[5].start !== null && /*best*/ ctx[5].end !== null) return create_if_block_11$1;
		return create_else_block_2$1;
	}

	let current_block_type = select_block_type_2(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			span = element("span");
			if_block.c();
			if_block_anchor = empty();
			attr(span, "class", span_class_value = "dot " + /*best*/ ctx[5].quality + " svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*best*/ 32 && span_class_value !== (span_class_value = "dot " + /*best*/ ctx[5].quality + " svelte-1qrq8ol")) {
				attr(span, "class", span_class_value);
			}

			if (current_block_type === (current_block_type = select_block_type_2(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
				detach(if_block_anchor);
			}

			if_block.d(detaching);
		}
	};
}

// (35:97) {:else}
function create_else_block_2$1(ctx) {
	let t_1_value = /*t*/ ctx[0].window.quality.none + "";
	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].window.quality.none + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (35:26) {#if best.start !== null && best.end !== null}
function create_if_block_11$1(ctx) {
	let t0_value = /*best*/ ctx[5].start + "";
	let t0;
	let t1;
	let t2_value = /*best*/ ctx[5].end + "";
	let t2;
	let t3;

	return {
		c() {
			t0 = text(t0_value);
			t1 = text("–");
			t2 = text(t2_value);
			t3 = text(" h");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
			insert(target, t3, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*best*/ 32 && t0_value !== (t0_value = /*best*/ ctx[5].start + "")) set_data(t0, t0_value);
			if (dirty & /*best*/ 32 && t2_value !== (t2_value = /*best*/ ctx[5].end + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(t2);
				detach(t3);
			}
		}
	};
}

// (37:20) {#if result.today.score !== null}
function create_if_block_9$1(ctx) {
	let t0;
	let t1_value = /*t*/ ctx[0].mobile.weather + "";
	let t1;
	let t2;
	let b;
	let t3_value = /*result*/ ctx[4].today.score + "";
	let t3;

	return {
		c() {
			t0 = text("· ");
			t1 = text(t1_value);
			t2 = space();
			b = element("b");
			t3 = text(t3_value);
			set_style(b, "color", scoreColor(/*result*/ ctx[4].today.score));
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
			insert(target, b, anchor);
			append(b, t3);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].mobile.weather + "")) set_data(t1, t1_value);
			if (dirty & /*result*/ 16 && t3_value !== (t3_value = /*result*/ ctx[4].today.score + "")) set_data(t3, t3_value);

			if (dirty & /*result*/ 16) {
				set_style(b, "color", scoreColor(/*result*/ ctx[4].today.score));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(t2);
				detach(b);
			}
		}
	};
}

// (45:8) {#if best}
function create_if_block_7$2(ctx) {
	let div;
	let div_aria_label_value;
	let t_1;
	let if_block_anchor;
	let current;
	let each_value = ensure_array_like(/*best*/ ctx[5].hours);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$7(get_each_context$7(ctx, each_value, i));
	}

	let if_block = /*picked*/ ctx[14] && create_if_block_8$2(ctx);

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t_1 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(div, "class", "mini svelte-1qrq8ol");
			attr(div, "aria-label", div_aria_label_value = /*t*/ ctx[0].window.title);
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}

			insert(target, t_1, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
			current = true;
		},
		p(ctx, dirty) {
			if (dirty & /*best, t, picked*/ 16417) {
				each_value = ensure_array_like(/*best*/ ctx[5].hours);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$7(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$7(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (!current || dirty & /*t*/ 1 && div_aria_label_value !== (div_aria_label_value = /*t*/ ctx[0].window.title)) {
				attr(div, "aria-label", div_aria_label_value);
			}

			if (/*picked*/ ctx[14]) {
				if (if_block) {
					if_block.p(ctx, dirty);

					if (dirty & /*picked*/ 16384) {
						transition_in(if_block, 1);
					}
				} else {
					if_block = create_if_block_8$2(ctx);
					if_block.c();
					transition_in(if_block, 1);
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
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
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t_1);
				detach(if_block_anchor);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d(detaching);
		}
	};
}

// (47:16) {#each best.hours as slot}
function create_each_block$7(ctx) {
	let button;
	let small;
	let t_1_value = /*slot*/ ctx[26].hour + "";
	let t_1;
	let button_class_value;
	let button_aria_label_value;
	let mounted;
	let dispose;

	function click_handler_2() {
		return /*click_handler_2*/ ctx[19](/*slot*/ ctx[26]);
	}

	return {
		c() {
			button = element("button");
			small = element("small");
			t_1 = text(t_1_value);
			attr(small, "class", "svelte-1qrq8ol");
			attr(button, "class", button_class_value = "h " + /*slot*/ ctx[26].quality + " svelte-1qrq8ol");
			attr(button, "aria-label", button_aria_label_value = fill(/*t*/ ctx[0].window.hour, { h: /*slot*/ ctx[26].hour }));
			toggle_class(button, "past", /*slot*/ ctx[26].past);
			toggle_class(button, "picked", /*picked*/ ctx[14] === /*slot*/ ctx[26]);
			toggle_class(button, "chosen", /*best*/ ctx[5].start !== null && /*best*/ ctx[5].end !== null && /*slot*/ ctx[26].hour >= /*best*/ ctx[5].start && /*slot*/ ctx[26].hour < /*best*/ ctx[5].end);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, small);
			append(small, t_1);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_2);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*best*/ 32 && t_1_value !== (t_1_value = /*slot*/ ctx[26].hour + "")) set_data(t_1, t_1_value);

			if (dirty & /*best*/ 32 && button_class_value !== (button_class_value = "h " + /*slot*/ ctx[26].quality + " svelte-1qrq8ol")) {
				attr(button, "class", button_class_value);
			}

			if (dirty & /*t, best*/ 33 && button_aria_label_value !== (button_aria_label_value = fill(/*t*/ ctx[0].window.hour, { h: /*slot*/ ctx[26].hour }))) {
				attr(button, "aria-label", button_aria_label_value);
			}

			if (dirty & /*best, best*/ 32) {
				toggle_class(button, "past", /*slot*/ ctx[26].past);
			}

			if (dirty & /*best, picked, best*/ 16416) {
				toggle_class(button, "picked", /*picked*/ ctx[14] === /*slot*/ ctx[26]);
			}

			if (dirty & /*best, best*/ 32) {
				toggle_class(button, "chosen", /*best*/ ctx[5].start !== null && /*best*/ ctx[5].end !== null && /*slot*/ ctx[26].hour >= /*best*/ ctx[5].start && /*slot*/ ctx[26].hour < /*best*/ ctx[5].end);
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

// (61:12) {#if picked}
function create_if_block_8$2(ctx) {
	let hourdetail;
	let current;

	hourdetail = new HourDetail({
			props: {
				t: /*t*/ ctx[0],
				slot: /*picked*/ ctx[14]
			}
		});

	return {
		c() {
			create_component(hourdetail.$$.fragment);
		},
		m(target, anchor) {
			mount_component(hourdetail, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const hourdetail_changes = {};
			if (dirty & /*t*/ 1) hourdetail_changes.t = /*t*/ ctx[0];
			if (dirty & /*picked*/ 16384) hourdetail_changes.slot = /*picked*/ ctx[14];
			hourdetail.$set(hourdetail_changes);
		},
		i(local) {
			if (current) return;
			transition_in(hourdetail.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(hourdetail.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(hourdetail, detaching);
		}
	};
}

// (74:4) {:else}
function create_else_block$5(ctx) {
	let div;
	let t_1;
	let if_block1_anchor;

	function select_block_type_4(ctx, dirty) {
		if (/*expanded*/ ctx[13]) return create_if_block_3$4;
		return create_else_block_1$1;
	}

	let current_block_type = select_block_type_4(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = !/*expanded*/ ctx[13] && /*layerMessage*/ ctx[8] && create_if_block_1$7(ctx);

	return {
		c() {
			div = element("div");
			if_block0.c();
			t_1 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			attr(div, "class", "actions svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			if_block0.m(div, null);
			insert(target, t_1, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type_4(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(div, null);
				}
			}

			if (!/*expanded*/ ctx[13] && /*layerMessage*/ ctx[8]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1$7(ctx);
					if_block1.c();
					if_block1.m(if_block1_anchor.parentNode, if_block1_anchor);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t_1);
				detach(if_block1_anchor);
			}

			if_block0.d();
			if (if_block1) if_block1.d(detaching);
		}
	};
}

// (69:4) {#if picking}
function create_if_block$7(ctx) {
	let div;
	let span;
	let t0;
	let t1_value = /*t*/ ctx[0].mobile.picking + "";
	let t1;
	let t2;
	let button;
	let t3_value = /*t*/ ctx[0].mobile.cancel + "";
	let t3;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			span = element("span");
			t0 = text("👆 ");
			t1 = text(t1_value);
			t2 = space();
			button = element("button");
			t3 = text(t3_value);
			attr(button, "class", "act svelte-1qrq8ol");
			attr(div, "class", "picking svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(span, t0);
			append(span, t1);
			append(div, t2);
			append(div, button);
			append(button, t3);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_3*/ ctx[20]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].mobile.picking + "")) set_data(t1, t1_value);
			if (dirty & /*t*/ 1 && t3_value !== (t3_value = /*t*/ ctx[0].mobile.cancel + "")) set_data(t3, t3_value);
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

// (79:12) {:else}
function create_else_block_1$1(ctx) {
	let button0;
	let t0;
	let t1_value = /*t*/ ctx[0].mobile.layer + "";
	let t1;
	let t2;
	let button1;
	let t3;
	let t4_value = /*t*/ ctx[0].mobile.expand + "";
	let t4;
	let mounted;
	let dispose;

	return {
		c() {
			button0 = element("button");
			t0 = text("🗺️ ");
			t1 = text(t1_value);
			t2 = space();
			button1 = element("button");
			t3 = text("⌃ ");
			t4 = text(t4_value);
			attr(button0, "class", "act svelte-1qrq8ol");
			attr(button0, "aria-pressed", /*layerOn*/ ctx[7]);
			toggle_class(button0, "on", /*layerOn*/ ctx[7]);
			attr(button1, "class", "act primary svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, button0, anchor);
			append(button0, t0);
			append(button0, t1);
			insert(target, t2, anchor);
			insert(target, button1, anchor);
			append(button1, t3);
			append(button1, t4);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*click_handler_6*/ ctx[23]),
					listen(button1, "click", /*click_handler_7*/ ctx[24])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].mobile.layer + "")) set_data(t1, t1_value);

			if (dirty & /*layerOn*/ 128) {
				attr(button0, "aria-pressed", /*layerOn*/ ctx[7]);
			}

			if (dirty & /*layerOn*/ 128) {
				toggle_class(button0, "on", /*layerOn*/ ctx[7]);
			}

			if (dirty & /*t*/ 1 && t4_value !== (t4_value = /*t*/ ctx[0].mobile.expand + "")) set_data(t4, t4_value);
		},
		d(detaching) {
			if (detaching) {
				detach(button0);
				detach(t2);
				detach(button1);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (76:12) {#if expanded}
function create_if_block_3$4(ctx) {
	let button0;
	let t0;
	let t1_value = /*t*/ ctx[0].mobile.pick + "";
	let t1;
	let t2;
	let button1;
	let t3;
	let t4_value = /*t*/ ctx[0].mobile.shrink + "";
	let t4;
	let mounted;
	let dispose;

	return {
		c() {
			button0 = element("button");
			t0 = text("📍 ");
			t1 = text(t1_value);
			t2 = space();
			button1 = element("button");
			t3 = text("⌄ ");
			t4 = text(t4_value);
			attr(button0, "class", "act svelte-1qrq8ol");
			attr(button1, "class", "act svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, button0, anchor);
			append(button0, t0);
			append(button0, t1);
			insert(target, t2, anchor);
			insert(target, button1, anchor);
			append(button1, t3);
			append(button1, t4);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*click_handler_4*/ ctx[21]),
					listen(button1, "click", /*click_handler_5*/ ctx[22])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].mobile.pick + "")) set_data(t1, t1_value);
			if (dirty & /*t*/ 1 && t4_value !== (t4_value = /*t*/ ctx[0].mobile.shrink + "")) set_data(t4, t4_value);
		},
		d(detaching) {
			if (detaching) {
				detach(button0);
				detach(t2);
				detach(button1);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (86:8) {#if !expanded && layerMessage}
function create_if_block_1$7(ctx) {
	let div;
	let span;
	let t0;
	let t1;
	let if_block = /*canAnalyse*/ ctx[9] && create_if_block_2$4(ctx);

	return {
		c() {
			div = element("div");
			span = element("span");
			t0 = text(/*layerMessage*/ ctx[8]);
			t1 = space();
			if (if_block) if_block.c();
			attr(span, "class", "svelte-1qrq8ol");
			attr(div, "class", "layer-msg svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(span, t0);
			append(div, t1);
			if (if_block) if_block.m(div, null);
		},
		p(ctx, dirty) {
			if (dirty & /*layerMessage*/ 256) set_data(t0, /*layerMessage*/ ctx[8]);

			if (/*canAnalyse*/ ctx[9]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_2$4(ctx);
					if_block.c();
					if_block.m(div, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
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

// (89:16) {#if canAnalyse}
function create_if_block_2$4(ctx) {
	let button;
	let t0;
	let t1_value = /*t*/ ctx[0].settings.mapAnalyse + "";
	let t1;
	let mounted;
	let dispose;

	return {
		c() {
			button = element("button");
			t0 = text("↻ ");
			t1 = text(t1_value);
			attr(button, "class", "act primary svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t0);
			append(button, t1);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_8*/ ctx[25]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].settings.mapAnalyse + "")) set_data(t1, t1_value);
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
	let header;
	let div1;
	let div0;
	let t0;
	let button;
	let t2;
	let t3;
	let current_block_type_index;
	let if_block2;
	let t4;
	let current;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*loc*/ ctx[1]) return create_if_block_13;
		return create_else_block_3;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = /*loc*/ ctx[1] && create_if_block_12(ctx);
	const if_block_creators = [create_if_block_4$3, create_if_block_5$3, create_if_block_6$3];
	const if_blocks = [];

	function select_block_type_1(ctx, dirty) {
		if (!/*loc*/ ctx[1]) return 0;
		if (/*loading*/ ctx[12] && !/*result*/ ctx[4]) return 1;
		if (/*result*/ ctx[4]) return 2;
		return -1;
	}

	if (~(current_block_type_index = select_block_type_1(ctx))) {
		if_block2 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
	}

	function select_block_type_3(ctx, dirty) {
		if (/*picking*/ ctx[6]) return create_if_block$7;
		return create_else_block$5;
	}

	let current_block_type_1 = select_block_type_3(ctx);
	let if_block3 = current_block_type_1(ctx);

	return {
		c() {
			header = element("header");
			div1 = element("div");
			div0 = element("div");
			if_block0.c();
			t0 = space();
			button = element("button");
			button.textContent = "✕";
			t2 = space();
			if (if_block1) if_block1.c();
			t3 = space();
			if (if_block2) if_block2.c();
			t4 = space();
			if_block3.c();
			attr(div0, "class", "place svelte-1qrq8ol");
			attr(button, "class", "close svelte-1qrq8ol");
			attr(button, "aria-label", "close");
			attr(div1, "class", "row svelte-1qrq8ol");
			attr(header, "class", "head svelte-1qrq8ol");
		},
		m(target, anchor) {
			insert(target, header, anchor);
			append(header, div1);
			append(div1, div0);
			if_block0.m(div0, null);
			append(div1, t0);
			append(div1, button);
			append(header, t2);
			if (if_block1) if_block1.m(header, null);
			append(header, t3);

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].m(header, null);
			}

			append(header, t4);
			if_block3.m(header, null);
			current = true;

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[16]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(div0, null);
				}
			}

			if (/*loc*/ ctx[1]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);

					if (dirty & /*loc*/ 2) {
						transition_in(if_block1, 1);
					}
				} else {
					if_block1 = create_if_block_12(ctx);
					if_block1.c();
					transition_in(if_block1, 1);
					if_block1.m(header, t3);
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
					if_block2.m(header, t4);
				} else {
					if_block2 = null;
				}
			}

			if (current_block_type_1 === (current_block_type_1 = select_block_type_3(ctx)) && if_block3) {
				if_block3.p(ctx, dirty);
			} else {
				if_block3.d(1);
				if_block3 = current_block_type_1(ctx);

				if (if_block3) {
					if_block3.c();
					if_block3.m(header, null);
				}
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block1);
			transition_in(if_block2);
			current = true;
		},
		o(local) {
			transition_out(if_block1);
			transition_out(if_block2);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(header);
			}

			if_block0.d();
			if (if_block1) if_block1.d();

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].d();
			}

			if_block3.d();
			mounted = false;
			dispose();
		}
	};
}

function instance$8($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { loc } = $$props;
	let { placeName = null } = $$props;
	let { elevation = null } = $$props;
	let { result } = $$props;
	let { best } = $$props;
	let picked = null;
	let { picking = false } = $$props;
	let { layerOn = false } = $$props;
	let { layerMessage = '' } = $$props;
	let { canAnalyse = false } = $$props;
	let { day } = $$props;
	let { dayScores = [null, null] } = $$props;
	let { loading } = $$props;
	let { expanded } = $$props;
	const dispatch = createEventDispatcher();
	const click_handler = () => dispatch('close');
	const day_handler = e => dispatch('day', e.detail);
	const click_handler_1 = () => dispatch(expanded ? 'shrink' : 'expand');
	const click_handler_2 = slot => $$invalidate(14, picked = picked === slot ? null : slot);
	const click_handler_3 = () => dispatch('expand');
	const click_handler_4 = () => dispatch('pick');
	const click_handler_5 = () => dispatch('shrink');
	const click_handler_6 = () => dispatch('layer');
	const click_handler_7 = () => dispatch('expand');
	const click_handler_8 = () => dispatch('analyse');

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('loc' in $$props) $$invalidate(1, loc = $$props.loc);
		if ('placeName' in $$props) $$invalidate(2, placeName = $$props.placeName);
		if ('elevation' in $$props) $$invalidate(3, elevation = $$props.elevation);
		if ('result' in $$props) $$invalidate(4, result = $$props.result);
		if ('best' in $$props) $$invalidate(5, best = $$props.best);
		if ('picking' in $$props) $$invalidate(6, picking = $$props.picking);
		if ('layerOn' in $$props) $$invalidate(7, layerOn = $$props.layerOn);
		if ('layerMessage' in $$props) $$invalidate(8, layerMessage = $$props.layerMessage);
		if ('canAnalyse' in $$props) $$invalidate(9, canAnalyse = $$props.canAnalyse);
		if ('day' in $$props) $$invalidate(10, day = $$props.day);
		if ('dayScores' in $$props) $$invalidate(11, dayScores = $$props.dayScores);
		if ('loading' in $$props) $$invalidate(12, loading = $$props.loading);
		if ('expanded' in $$props) $$invalidate(13, expanded = $$props.expanded);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*best*/ 32) {
			($$invalidate(14, picked = null));
		}
	};

	return [
		t,
		loc,
		placeName,
		elevation,
		result,
		best,
		picking,
		layerOn,
		layerMessage,
		canAnalyse,
		day,
		dayScores,
		loading,
		expanded,
		picked,
		dispatch,
		click_handler,
		day_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		click_handler_5,
		click_handler_6,
		click_handler_7,
		click_handler_8
	];
}

class MobileHeader extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$8,
			create_fragment$8,
			safe_not_equal,
			{
				t: 0,
				loc: 1,
				placeName: 2,
				elevation: 3,
				result: 4,
				best: 5,
				picking: 6,
				layerOn: 7,
				layerMessage: 8,
				canAnalyse: 9,
				day: 10,
				dayScores: 11,
				loading: 12,
				expanded: 13
			},
			add_css$8
		);
	}
}

/** The score's own numbers, spelled out with the dictionary's templates. */ function explain(key, r, t) {
    const f0 = (v)=>num$1(t, v, 0);
    const f1 = (v)=>num$1(t, v, 1);
    const x = t.score.explain;
    const d = r.details;
    switch(key){
        case 'formation':
            {
                const f = d.formation;
                const radiative = f.radiativePts === null ? x.radiativeOff : fill(x.radiativeOn, {
                    share: f0(100 * (f.radiativeShare ?? 0)),
                    pts: f1(f.radiativePts)
                });
                return fill(x.formation, {
                    total: r.formation,
                    days: f.days,
                    fp: f0(f.freezingPotential),
                    full: f.fullPotential,
                    fddPts: f1(f.fddPts),
                    consec: f.consecutive,
                    consecPts: f1(f.consecutivePts),
                    radiative
                });
            }
        case 'preservation':
            {
                const p = d.preservation;
                return fill(x.preservation, {
                    total: r.preservation,
                    days: p.days,
                    pdd: f1(p.pdd),
                    scale: p.scale
                });
            }
        case 'thaw':
            {
                const h = d.thaw;
                return fill(x.thaw, {
                    total: r.thawRisk,
                    days: h.days,
                    pdd: f1(h.pdd),
                    scale: h.scale,
                    floor: h.floor ? x.thawFloor : ''
                });
            }
        case 'overall':
            {
                const o = d.overall;
                const adjust = (o.cap !== null ? fill(x.overallCap, {
                    cap: o.cap
                }) : '') + (o.penalty > 0 ? fill(x.overallPenalty, {
                    pen: o.penalty
                }) : '');
                return fill(x.overall, {
                    base: Math.round(o.base),
                    F: r.formation,
                    P: r.preservation,
                    T: r.thawRisk,
                    adjust
                });
            }
    }
}

/* src/ui/components/ScoreCard.svelte generated by Svelte v4.2.20 */

function add_css$7(target) {
	append_styles(target, "svelte-5hffzm", ".row.svelte-5hffzm.svelte-5hffzm{display:flex;align-items:center;gap:16px;margin:4px 0 10px}.ring.svelte-5hffzm.svelte-5hffzm{width:108px;height:108px;flex:none}.bg.svelte-5hffzm.svelte-5hffzm{fill:none;stroke:#33373f;stroke-width:9}.fg.svelte-5hffzm.svelte-5hffzm{fill:none;stroke-width:9;stroke-linecap:round;transition:stroke-dashoffset 0.6s ease}.n.svelte-5hffzm.svelte-5hffzm{font-size:32px;font-weight:800;fill:#fff}.s.svelte-5hffzm.svelte-5hffzm{font-size:10px;fill:#a4a9b3}.verdict.svelte-5hffzm.svelte-5hffzm{display:flex;flex-direction:column;gap:5px;min-width:0}.level.svelte-5hffzm.svelte-5hffzm{font-size:22px;font-weight:800;line-height:1.1}.type.svelte-5hffzm.svelte-5hffzm{font-size:13px;font-weight:600}.line.svelte-5hffzm.svelte-5hffzm{font-size:13px;display:flex;align-items:center;gap:6px}.line.svelte-5hffzm b.svelte-5hffzm{font-weight:800}.muted.svelte-5hffzm.svelte-5hffzm{color:#a4a9b3}.dot.svelte-5hffzm.svelte-5hffzm{width:9px;height:9px;border-radius:50%;flex:none;background:#e53935}.dot.good.svelte-5hffzm.svelte-5hffzm{background:#43a047}.dot.fair.svelte-5hffzm.svelte-5hffzm{background:#fb8c00}.alerts.svelte-5hffzm.svelte-5hffzm{list-style:none;margin:0 0 10px;padding:0;display:flex;flex-direction:column;gap:4px}.alerts.svelte-5hffzm li.svelte-5hffzm{font-size:13px;line-height:1.4;padding:6px 10px;border-radius:10px;background:rgba(251, 140, 0, 0.14);color:#ffcc80}.alerts.svelte-5hffzm li.bail.svelte-5hffzm{background:rgba(229, 57, 53, 0.16);color:#ff9e9b;font-weight:600}.bars.svelte-5hffzm.svelte-5hffzm{display:flex;flex-direction:column;gap:8px}.bar.svelte-5hffzm.svelte-5hffzm{display:grid;grid-template-columns:1fr auto;align-items:center;gap:4px 8px;font-size:13px}.bar.svelte-5hffzm .lbl.svelte-5hffzm{color:#c9cdd4}.bar.svelte-5hffzm b.svelte-5hffzm{font-size:15px;font-variant-numeric:tabular-nums}.bar.svelte-5hffzm .info-btn.svelte-5hffzm{padding:0 6px;font-size:13px}.track.svelte-5hffzm.svelte-5hffzm{grid-column:span 2;background:#33373f;height:6px;border-radius:3px;overflow:hidden}.fill.svelte-5hffzm.svelte-5hffzm{height:100%;border-radius:3px;transition:width 0.5s ease}.conf.svelte-5hffzm.svelte-5hffzm{margin-top:8px}");
}

function get_each_context$6(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[14] = list[i];
	return child_ctx;
}

function get_each_context_1$1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[17] = list[i];
	return child_ctx;
}

// (21:12) {#if best}
function create_if_block_5$2(ctx) {
	let div;
	let span;
	let span_class_value;
	let t_1;

	function select_block_type(ctx, dirty) {
		if (/*best*/ ctx[3].start !== null && /*best*/ ctx[3].end !== null) return create_if_block_6$2;
		return create_else_block$4;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div = element("div");
			span = element("span");
			t_1 = space();
			if_block.c();
			attr(span, "class", span_class_value = "dot " + /*best*/ ctx[3].quality + " svelte-5hffzm");
			attr(div, "class", "line svelte-5hffzm");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(div, t_1);
			if_block.m(div, null);
		},
		p(ctx, dirty) {
			if (dirty & /*best*/ 8 && span_class_value !== (span_class_value = "dot " + /*best*/ ctx[3].quality + " svelte-5hffzm")) {
				attr(span, "class", span_class_value);
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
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

// (27:27) {:else}
function create_else_block$4(ctx) {
	let t_1_value = /*t*/ ctx[0].window.quality.none + "";
	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].window.quality.none + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (24:20) {#if best.start !== null && best.end !== null}
function create_if_block_6$2(ctx) {
	let t_1_value = fill(/*t*/ ctx[0].window.best, {
		s: /*hour*/ ctx[9](/*best*/ ctx[3].start),
		e: /*hour*/ ctx[9](/*best*/ ctx[3].end)
	}) + "";

	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*t, best*/ 9 && t_1_value !== (t_1_value = fill(/*t*/ ctx[0].window.best, {
				s: /*hour*/ ctx[9](/*best*/ ctx[3].start),
				e: /*hour*/ ctx[9](/*best*/ ctx[3].end)
			}) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (30:12) {#if result.today.score !== null}
function create_if_block_4$2(ctx) {
	let div;
	let t0_value = /*t*/ ctx[0].mobile.weather + "";
	let t0;
	let t1;
	let b;
	let t2_value = /*result*/ ctx[1].today.score + "";
	let t2;
	let t3;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = space();
			b = element("b");
			t2 = text(t2_value);
			t3 = text("/100");
			attr(b, "class", "svelte-5hffzm");
			set_style(b, "color", scoreColor(/*result*/ ctx[1].today.score));
			attr(div, "class", "line muted svelte-5hffzm");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, b);
			append(b, t2);
			append(div, t3);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*t*/ ctx[0].mobile.weather + "")) set_data(t0, t0_value);
			if (dirty & /*result*/ 2 && t2_value !== (t2_value = /*result*/ ctx[1].today.score + "")) set_data(t2, t2_value);

			if (dirty & /*result*/ 2) {
				set_style(b, "color", scoreColor(/*result*/ ctx[1].today.score));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (39:4) {#if alerts.length}
function create_if_block_3$3(ctx) {
	let ul;
	let each_value_1 = ensure_array_like(/*alerts*/ ctx[7]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1$1(get_each_context_1$1(ctx, each_value_1, i));
	}

	return {
		c() {
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(ul, "class", "alerts svelte-5hffzm");
		},
		m(target, anchor) {
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*alerts*/ 128) {
				each_value_1 = ensure_array_like(/*alerts*/ ctx[7]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1$1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1$1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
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
				detach(ul);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (41:12) {#each alerts as a}
function create_each_block_1$1(ctx) {
	let li;
	let t_1_value = /*a*/ ctx[17].text + "";
	let t_1;
	let li_class_value;

	return {
		c() {
			li = element("li");
			t_1 = text(t_1_value);
			attr(li, "class", li_class_value = "" + (null_to_empty(/*a*/ ctx[17].kind) + " svelte-5hffzm"));
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*alerts*/ 128 && t_1_value !== (t_1_value = /*a*/ ctx[17].text + "")) set_data(t_1, t_1_value);

			if (dirty & /*alerts*/ 128 && li_class_value !== (li_class_value = "" + (null_to_empty(/*a*/ ctx[17].kind) + " svelte-5hffzm"))) {
				attr(li, "class", li_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (61:12) {#if open === bar.key}
function create_if_block_2$3(ctx) {
	let p;
	let t0_value = /*t*/ ctx[0].score.info[/*bar*/ ctx[14].key] + "";
	let t0;
	let br0;
	let b;
	let t1_value = /*t*/ ctx[0].score.explain.yours + "";
	let t1;
	let br1;
	let t2_value = explain(/*bar*/ ctx[14].key, /*result*/ ctx[1], /*t*/ ctx[0]) + "";
	let t2;
	let t3;

	return {
		c() {
			p = element("p");
			t0 = text(t0_value);
			br0 = element("br");
			b = element("b");
			t1 = text(t1_value);
			br1 = element("br");
			t2 = text(t2_value);
			t3 = space();
			attr(p, "class", "infobox");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, br0);
			append(p, b);
			append(b, t1);
			append(p, br1);
			append(p, t2);
			append(p, t3);
		},
		p(ctx, dirty) {
			if (dirty & /*t, bars*/ 33 && t0_value !== (t0_value = /*t*/ ctx[0].score.info[/*bar*/ ctx[14].key] + "")) set_data(t0, t0_value);
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].score.explain.yours + "")) set_data(t1, t1_value);
			if (dirty & /*bars, result, t*/ 35 && t2_value !== (t2_value = explain(/*bar*/ ctx[14].key, /*result*/ ctx[1], /*t*/ ctx[0]) + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (46:8) {#each bars as bar}
function create_each_block$6(ctx) {
	let div2;
	let span;
	let t0_value = /*bar*/ ctx[14].label + "";
	let t0;
	let button;
	let t2;
	let b;
	let t3_value = /*bar*/ ctx[14].value + "";
	let t3;
	let t4;
	let div1;
	let div0;
	let style_width = `${/*bar*/ ctx[14].value}%`;
	let t5;
	let if_block_anchor;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[12](/*bar*/ ctx[14]);
	}

	let if_block = /*open*/ ctx[4] === /*bar*/ ctx[14].key && create_if_block_2$3(ctx);

	return {
		c() {
			div2 = element("div");
			span = element("span");
			t0 = text(t0_value);
			button = element("button");
			button.textContent = "ⓘ";
			t2 = space();
			b = element("b");
			t3 = text(t3_value);
			t4 = space();
			div1 = element("div");
			div0 = element("div");
			t5 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(button, "class", "info-btn svelte-5hffzm");
			attr(button, "aria-label", "info");
			attr(span, "class", "lbl svelte-5hffzm");
			attr(b, "class", "svelte-5hffzm");
			attr(div0, "class", "fill svelte-5hffzm");
			set_style(div0, "width", style_width);

			set_style(div0, "background", scoreColor(/*bar*/ ctx[14].bad
			? 100 - /*bar*/ ctx[14].value
			: /*bar*/ ctx[14].value));

			attr(div1, "class", "track svelte-5hffzm");
			attr(div2, "class", "bar svelte-5hffzm");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, span);
			append(span, t0);
			append(span, button);
			append(div2, t2);
			append(div2, b);
			append(b, t3);
			append(div2, t4);
			append(div2, div1);
			append(div1, div0);
			insert(target, t5, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*bars*/ 32 && t0_value !== (t0_value = /*bar*/ ctx[14].label + "")) set_data(t0, t0_value);
			if (dirty & /*bars*/ 32 && t3_value !== (t3_value = /*bar*/ ctx[14].value + "")) set_data(t3, t3_value);

			if (dirty & /*bars*/ 32 && style_width !== (style_width = `${/*bar*/ ctx[14].value}%`)) {
				set_style(div0, "width", style_width);
			}

			if (dirty & /*bars*/ 32) {
				set_style(div0, "background", scoreColor(/*bar*/ ctx[14].bad
				? 100 - /*bar*/ ctx[14].value
				: /*bar*/ ctx[14].value));
			}

			if (/*open*/ ctx[4] === /*bar*/ ctx[14].key) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_2$3(ctx);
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
				detach(div2);
				detach(t5);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
			mounted = false;
			dispose();
		}
	};
}

// (70:4) {#if result.confidence < 0.9}
function create_if_block$6(ctx) {
	let div;
	let t0_value = /*t*/ ctx[0].score.confidence + "";
	let t0;
	let t1;
	let t2_value = num$1(/*t*/ ctx[0], /*result*/ ctx[1].confidence * 100) + "";
	let t2;
	let t3;
	let button;
	let t5;
	let if_block_anchor;
	let mounted;
	let dispose;
	let if_block = /*open*/ ctx[4] === 'confidence' && create_if_block_1$6(ctx);

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text(" : ");
			t2 = text(t2_value);
			t3 = text(" %\n            ");
			button = element("button");
			button.textContent = "ⓘ";
			t5 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(button, "class", "info-btn");
			attr(div, "class", "size-xs muted conf svelte-5hffzm");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, button);
			insert(target, t5, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_1*/ ctx[13]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*t*/ ctx[0].score.confidence + "")) set_data(t0, t0_value);
			if (dirty & /*t, result*/ 3 && t2_value !== (t2_value = num$1(/*t*/ ctx[0], /*result*/ ctx[1].confidence * 100) + "")) set_data(t2, t2_value);

			if (/*open*/ ctx[4] === 'confidence') {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_1$6(ctx);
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
				detach(t5);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
			mounted = false;
			dispose();
		}
	};
}

// (75:8) {#if open === 'confidence'}
function create_if_block_1$6(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].score.info.confidence + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "infobox");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].score.info.confidence + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (1:0) <Card title={`${t.score.title} · ${t.app.days[day]}`} info={overallInfo}>
function create_default_slot$4(ctx) {
	let div3;
	let svg;
	let circle0;
	let circle1;
	let circle1_stroke_value;
	let circle1_stroke_dashoffset_value;
	let text0;
	let t0_value = /*result*/ ctx[1].overall + "";
	let t0;
	let text1;
	let t1;
	let svg_aria_label_value;
	let t2;
	let div2;
	let div0;
	let t3_value = /*t*/ ctx[0].app.levels[levelIndex(/*result*/ ctx[1].overall)] + "";
	let t3;
	let t4;
	let div1;
	let t5_value = /*type*/ ctx[8].icon + "";
	let t5;
	let t6;
	let t7_value = /*type*/ ctx[8].name + "";
	let t7;
	let t8;
	let t9;
	let t10;
	let t11;
	let div4;
	let t12;
	let if_block3_anchor;
	let if_block0 = /*best*/ ctx[3] && create_if_block_5$2(ctx);
	let if_block1 = /*result*/ ctx[1].today.score !== null && create_if_block_4$2(ctx);
	let if_block2 = /*alerts*/ ctx[7].length && create_if_block_3$3(ctx);
	let each_value = ensure_array_like(/*bars*/ ctx[5]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$6(get_each_context$6(ctx, each_value, i));
	}

	let if_block3 = /*result*/ ctx[1].confidence < 0.9 && create_if_block$6(ctx);

	return {
		c() {
			div3 = element("div");
			svg = svg_element("svg");
			circle0 = svg_element("circle");
			circle1 = svg_element("circle");
			text0 = svg_element("text");
			t0 = text(t0_value);
			text1 = svg_element("text");
			t1 = text("/100");
			t2 = space();
			div2 = element("div");
			div0 = element("div");
			t3 = text(t3_value);
			t4 = space();
			div1 = element("div");
			t5 = text(t5_value);
			t6 = space();
			t7 = text(t7_value);
			t8 = space();
			if (if_block0) if_block0.c();
			t9 = space();
			if (if_block1) if_block1.c();
			t10 = space();
			if (if_block2) if_block2.c();
			t11 = space();
			div4 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t12 = space();
			if (if_block3) if_block3.c();
			if_block3_anchor = empty();
			attr(circle0, "cx", "50");
			attr(circle0, "cy", "50");
			attr(circle0, "r", "42");
			attr(circle0, "class", "bg svelte-5hffzm");
			attr(circle1, "cx", "50");
			attr(circle1, "cy", "50");
			attr(circle1, "r", "42");
			attr(circle1, "class", "fg svelte-5hffzm");
			attr(circle1, "stroke", circle1_stroke_value = scoreColor(/*result*/ ctx[1].overall));
			attr(circle1, "stroke-dasharray", /*CIRCUMFERENCE*/ ctx[10]);
			attr(circle1, "stroke-dashoffset", circle1_stroke_dashoffset_value = /*CIRCUMFERENCE*/ ctx[10] * (1 - /*result*/ ctx[1].overall / 100));
			attr(circle1, "transform", "rotate(-90 50 50)");
			attr(text0, "x", "50");
			attr(text0, "y", "57");
			attr(text0, "text-anchor", "middle");
			attr(text0, "class", "n svelte-5hffzm");
			attr(text1, "x", "50");
			attr(text1, "y", "72");
			attr(text1, "text-anchor", "middle");
			attr(text1, "class", "s svelte-5hffzm");
			attr(svg, "viewBox", "0 0 100 100");
			attr(svg, "class", "ring svelte-5hffzm");
			attr(svg, "role", "img");
			attr(svg, "aria-label", svg_aria_label_value = "" + (/*result*/ ctx[1].overall + "/100"));
			attr(div0, "class", "level svelte-5hffzm");
			set_style(div0, "color", scoreColor(/*result*/ ctx[1].overall));
			attr(div1, "class", "type svelte-5hffzm");
			attr(div2, "class", "verdict svelte-5hffzm");
			attr(div3, "class", "row svelte-5hffzm");
			attr(div4, "class", "bars svelte-5hffzm");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, svg);
			append(svg, circle0);
			append(svg, circle1);
			append(svg, text0);
			append(text0, t0);
			append(svg, text1);
			append(text1, t1);
			append(div3, t2);
			append(div3, div2);
			append(div2, div0);
			append(div0, t3);
			append(div2, t4);
			append(div2, div1);
			append(div1, t5);
			append(div1, t6);
			append(div1, t7);
			append(div2, t8);
			if (if_block0) if_block0.m(div2, null);
			append(div2, t9);
			if (if_block1) if_block1.m(div2, null);
			insert(target, t10, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, t11, anchor);
			insert(target, div4, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div4, null);
				}
			}

			insert(target, t12, anchor);
			if (if_block3) if_block3.m(target, anchor);
			insert(target, if_block3_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*result*/ 2 && circle1_stroke_value !== (circle1_stroke_value = scoreColor(/*result*/ ctx[1].overall))) {
				attr(circle1, "stroke", circle1_stroke_value);
			}

			if (dirty & /*result*/ 2 && circle1_stroke_dashoffset_value !== (circle1_stroke_dashoffset_value = /*CIRCUMFERENCE*/ ctx[10] * (1 - /*result*/ ctx[1].overall / 100))) {
				attr(circle1, "stroke-dashoffset", circle1_stroke_dashoffset_value);
			}

			if (dirty & /*result*/ 2 && t0_value !== (t0_value = /*result*/ ctx[1].overall + "")) set_data(t0, t0_value);

			if (dirty & /*result*/ 2 && svg_aria_label_value !== (svg_aria_label_value = "" + (/*result*/ ctx[1].overall + "/100"))) {
				attr(svg, "aria-label", svg_aria_label_value);
			}

			if (dirty & /*t, result*/ 3 && t3_value !== (t3_value = /*t*/ ctx[0].app.levels[levelIndex(/*result*/ ctx[1].overall)] + "")) set_data(t3, t3_value);

			if (dirty & /*result*/ 2) {
				set_style(div0, "color", scoreColor(/*result*/ ctx[1].overall));
			}

			if (dirty & /*type*/ 256 && t5_value !== (t5_value = /*type*/ ctx[8].icon + "")) set_data(t5, t5_value);
			if (dirty & /*type*/ 256 && t7_value !== (t7_value = /*type*/ ctx[8].name + "")) set_data(t7, t7_value);

			if (/*best*/ ctx[3]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_5$2(ctx);
					if_block0.c();
					if_block0.m(div2, t9);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*result*/ ctx[1].today.score !== null) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_4$2(ctx);
					if_block1.c();
					if_block1.m(div2, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*alerts*/ ctx[7].length) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_3$3(ctx);
					if_block2.c();
					if_block2.m(t11.parentNode, t11);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty & /*bars, result, t, open, toggle*/ 2099) {
				each_value = ensure_array_like(/*bars*/ ctx[5]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$6(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$6(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div4, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (/*result*/ ctx[1].confidence < 0.9) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block$6(ctx);
					if_block3.c();
					if_block3.m(if_block3_anchor.parentNode, if_block3_anchor);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
				detach(t10);
				detach(t11);
				detach(div4);
				detach(t12);
				detach(if_block3_anchor);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d(detaching);
			destroy_each(each_blocks, detaching);
			if (if_block3) if_block3.d(detaching);
		}
	};
}

function create_fragment$7(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: `${/*t*/ ctx[0].score.title} · ${/*t*/ ctx[0].app.days[/*day*/ ctx[2]]}`,
				info: /*overallInfo*/ ctx[6],
				$$slots: { default: [create_default_slot$4] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t, day*/ 5) card_changes.title = `${/*t*/ ctx[0].score.title} · ${/*t*/ ctx[0].app.days[/*day*/ ctx[2]]}`;
			if (dirty & /*overallInfo*/ 64) card_changes.info = /*overallInfo*/ ctx[6];

			if (dirty & /*$$scope, t, open, result, bars, alerts, best, type*/ 1049019) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$7($$self, $$props, $$invalidate) {
	let type;
	let alerts;
	let overallInfo;
	let bars;
	let { t } = $$props;
	let { result } = $$props;
	let { day = 0 } = $$props;
	let { best = null } = $$props;
	const hour = h => fill(t.window.hour, { h });
	const CIRCUMFERENCE = 2 * Math.PI * 42;
	let open = null;
	const toggle = k => $$invalidate(4, open = open === k ? null : k);
	const click_handler = bar => toggle(bar.key);
	const click_handler_1 = () => toggle('confidence');

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('result' in $$props) $$invalidate(1, result = $$props.result);
		if ('day' in $$props) $$invalidate(2, day = $$props.day);
		if ('best' in $$props) $$invalidate(3, best = $$props.best);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*t, result*/ 3) {
			$$invalidate(8, type = t.iceType.types[result.pattern]);
		}

		if ($$self.$$.dirty & /*result, t*/ 3) {
			$$invalidate(7, alerts = [
				...result.decision.bail.map(r => ({
					kind: 'bail',
					text: fill(t.advice.bail[r.key], { v: measure(t, r.value) })
				})),
				...result.decision.warnings.map(r => ({
					kind: 'warn',
					text: fill(t.advice.warn[r.key], { v: measure(t, r.value) })
				}))
			]);
		}

		if ($$self.$$.dirty & /*t, result*/ 3) {
			$$invalidate(6, overallInfo = `${t.score.info.overall}\n\n${t.score.explain.yours}\n${explain('overall', result, t)}`);
		}

		if ($$self.$$.dirty & /*t, result*/ 3) {
			$$invalidate(5, bars = [
				{
					key: 'formation',
					label: t.score.formation,
					value: result.formation,
					bad: false
				},
				{
					key: 'preservation',
					label: t.score.preservation,
					value: result.preservation,
					bad: false
				},
				{
					key: 'thaw',
					label: t.score.thawRisk,
					value: result.thawRisk,
					bad: true
				}
			]);
		}
	};

	return [
		t,
		result,
		day,
		best,
		open,
		bars,
		overallInfo,
		alerts,
		type,
		hour,
		CIRCUMFERENCE,
		toggle,
		click_handler,
		click_handler_1
	];
}

class ScoreCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$7, create_fragment$7, safe_not_equal, { t: 0, result: 1, day: 2, best: 3 }, add_css$7);
	}
}

/**
 * Place search for phones, where the plugin covers the map: Open-Meteo geocoding (GeoNames, CORS enabled),
 * or coordinates typed as "45.98, 6.93".
 */ const URL_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
/** "45.98, 6.93" / "45.98 6.93" / "45,98; 6,93" → coordinates, or null. */ function parseCoords(text) {
    const m = text.trim().match(/^(-?\d{1,2}(?:[.,]\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:[.,]\d+)?)$/);
    if (!m) return null;
    const [lat, lon] = [
        m[1],
        m[2]
    ].map((v)=>Number(v.replace(',', '.')));
    return Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? {
        lat,
        lon
    } : null;
}
async function searchPlaces(query, lang, fetchImpl = fetch) {
    const q = query.trim();
    if (q.length < 2) return [];
    const res = await fetchImpl(`${URL_BASE}?name=${encodeURIComponent(q)}&count=6&language=${lang}&format=json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const results = (await res.json()).results ?? [];
    return results.filter((r)=>typeof r.latitude === 'number' && typeof r.longitude === 'number').map((r)=>({
            name: String(r.name ?? ''),
            detail: [
                r.admin1,
                r.country
            ].filter(Boolean).join(', '),
            lat: r.latitude,
            lon: r.longitude,
            elevation: typeof r.elevation === 'number' ? r.elevation : null
        }));
}

/* src/ui/components/LocationSearch.svelte generated by Svelte v4.2.20 */

function add_css$6(target) {
	append_styles(target, "svelte-1a1u4oz", ".search.svelte-1a1u4oz.svelte-1a1u4oz{display:flex;gap:6px;margin-bottom:6px}input.svelte-1a1u4oz.svelte-1a1u4oz{flex:1;min-width:0;border-radius:8px;border:1px solid rgba(128, 128, 128, 0.35);padding:8px 10px;background:rgba(255, 255, 255, 0.06);color:inherit;font-size:16px}.gps.svelte-1a1u4oz.svelte-1a1u4oz{border:0;border-radius:8px;background:#29b6f6;color:#fff;width:40px;font-size:18px;cursor:pointer}ul.svelte-1a1u4oz.svelte-1a1u4oz{list-style:none;margin:0 0 8px;padding:0;border-radius:8px;overflow:hidden;border:1px solid rgba(128, 128, 128, 0.25)}li.svelte-1a1u4oz button.svelte-1a1u4oz{display:flex;flex-direction:column;align-items:flex-start;width:100%;border:0;border-bottom:1px solid rgba(128, 128, 128, 0.18);background:none;color:inherit;padding:8px 10px;text-align:left;cursor:pointer}li.svelte-1a1u4oz button span.svelte-1a1u4oz{font-size:11px}");
}

function get_each_context$5(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[15] = list[i];
	return child_ctx;
}

// (14:0) {#if message}
function create_if_block_1$5(ctx) {
	let div;
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(/*message*/ ctx[3]);
			attr(div, "class", "size-xs muted");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*message*/ 8) set_data(t_1, /*message*/ ctx[3]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (15:0) {#if places.length}
function create_if_block$5(ctx) {
	let ul;
	let each_value = ensure_array_like(/*places*/ ctx[2]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$5(get_each_context$5(ctx, each_value, i));
	}

	return {
		c() {
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(ul, "class", "svelte-1a1u4oz");
		},
		m(target, anchor) {
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*pick, places, Math*/ 36) {
				each_value = ensure_array_like(/*places*/ ctx[2]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$5(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$5(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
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
				detach(ul);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (17:8) {#each places as place}
function create_each_block$5(ctx) {
	let li;
	let button;
	let b;
	let t0_value = /*place*/ ctx[15].name + "";
	let t0;
	let t1;
	let span;
	let t2_value = /*place*/ ctx[15].detail + "";
	let t2;

	let t3_value = (/*place*/ ctx[15].elevation !== null
	? ` · ${Math.round(/*place*/ ctx[15].elevation)} m`
	: '') + "";

	let t3;
	let t4;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[11](/*place*/ ctx[15]);
	}

	return {
		c() {
			li = element("li");
			button = element("button");
			b = element("b");
			t0 = text(t0_value);
			t1 = space();
			span = element("span");
			t2 = text(t2_value);
			t3 = text(t3_value);
			t4 = space();
			attr(span, "class", "muted svelte-1a1u4oz");
			attr(button, "class", "svelte-1a1u4oz");
			attr(li, "class", "svelte-1a1u4oz");
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, button);
			append(button, b);
			append(b, t0);
			append(button, t1);
			append(button, span);
			append(span, t2);
			append(span, t3);
			append(li, t4);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*places*/ 4 && t0_value !== (t0_value = /*place*/ ctx[15].name + "")) set_data(t0, t0_value);
			if (dirty & /*places*/ 4 && t2_value !== (t2_value = /*place*/ ctx[15].detail + "")) set_data(t2, t2_value);

			if (dirty & /*places*/ 4 && t3_value !== (t3_value = (/*place*/ ctx[15].elevation !== null
			? ` · ${Math.round(/*place*/ ctx[15].elevation)} m`
			: '') + "")) set_data(t3, t3_value);
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}

			mounted = false;
			dispose();
		}
	};
}

function create_fragment$6(ctx) {
	let form;
	let input;
	let input_placeholder_value;
	let t0;
	let button;
	let t1;
	let button_title_value;
	let button_aria_label_value;
	let t2;
	let t3;
	let if_block1_anchor;
	let mounted;
	let dispose;
	let if_block0 = /*message*/ ctx[3] && create_if_block_1$5(ctx);
	let if_block1 = /*places*/ ctx[2].length && create_if_block$5(ctx);

	return {
		c() {
			form = element("form");
			input = element("input");
			t0 = space();
			button = element("button");
			t1 = text("◎");
			t2 = space();
			if (if_block0) if_block0.c();
			t3 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			attr(input, "type", "search");
			attr(input, "placeholder", input_placeholder_value = /*t*/ ctx[0].search.placeholder);
			attr(input, "enterkeyhint", "search");
			attr(input, "autocomplete", "off");
			attr(input, "class", "svelte-1a1u4oz");
			attr(button, "type", "button");
			attr(button, "class", "gps svelte-1a1u4oz");
			attr(button, "title", button_title_value = /*t*/ ctx[0].search.gps);
			attr(button, "aria-label", button_aria_label_value = /*t*/ ctx[0].search.gps);
			attr(form, "class", "search svelte-1a1u4oz");
		},
		m(target, anchor) {
			insert(target, form, anchor);
			append(form, input);
			set_input_value(input, /*query*/ ctx[1]);
			append(form, t0);
			append(form, button);
			append(button, t1);
			insert(target, t2, anchor);
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t3, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(input, "input", /*input_input_handler*/ ctx[9]),
					listen(input, "input", /*debounced*/ ctx[6]),
					listen(button, "click", /*click_handler*/ ctx[10]),
					listen(form, "submit", prevent_default(/*submit*/ ctx[7]))
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*t*/ 1 && input_placeholder_value !== (input_placeholder_value = /*t*/ ctx[0].search.placeholder)) {
				attr(input, "placeholder", input_placeholder_value);
			}

			if (dirty & /*query*/ 2 && input.value !== /*query*/ ctx[1]) {
				set_input_value(input, /*query*/ ctx[1]);
			}

			if (dirty & /*t*/ 1 && button_title_value !== (button_title_value = /*t*/ ctx[0].search.gps)) {
				attr(button, "title", button_title_value);
			}

			if (dirty & /*t*/ 1 && button_aria_label_value !== (button_aria_label_value = /*t*/ ctx[0].search.gps)) {
				attr(button, "aria-label", button_aria_label_value);
			}

			if (/*message*/ ctx[3]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_1$5(ctx);
					if_block0.c();
					if_block0.m(t3.parentNode, t3);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*places*/ ctx[2].length) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block$5(ctx);
					if_block1.c();
					if_block1.m(if_block1_anchor.parentNode, if_block1_anchor);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(form);
				detach(t2);
				detach(t3);
				detach(if_block1_anchor);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$6($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { lang } = $$props;
	const dispatch = createEventDispatcher();
	let query = '';
	let places = [];
	let message = '';
	let timer;
	let token = 0;

	function pick(p) {
		dispatch('pick', { lat: p.lat, lon: p.lon, name: p.name });
		$$invalidate(2, places = []);
		$$invalidate(1, query = '');
		$$invalidate(3, message = '');
	}

	async function run() {
		const coords = parseCoords(query);
		if (coords) return pick(coords);
		const mine = ++token;

		try {
			const found = await searchPlaces(query, lang);
			if (mine !== token) return;
			$$invalidate(2, places = found);

			$$invalidate(3, message = query.trim().length >= 2 && !found.length
			? t.search.none
			: '');
		} catch {
			if (mine === token) $$invalidate(3, message = t.search.error);
		}
	}

	function debounced() {
		clearTimeout(timer);
		if (parseCoords(query)) return;
		timer = setTimeout(run, 400);
	}

	function submit() {
		clearTimeout(timer);
		if (places.length && !parseCoords(query)) pick(places[0]); else run();
	}

	function input_input_handler() {
		query = this.value;
		$$invalidate(1, query);
	}

	const click_handler = () => dispatch('gps');
	const click_handler_1 = place => pick(place);

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('lang' in $$props) $$invalidate(8, lang = $$props.lang);
	};

	return [
		t,
		query,
		places,
		message,
		dispatch,
		pick,
		debounced,
		submit,
		lang,
		input_input_handler,
		click_handler,
		click_handler_1
	];
}

class LocationSearch extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$6, create_fragment$6, safe_not_equal, { t: 0, lang: 8 }, add_css$6);
	}
}

/* src/ui/components/SettingsCard.svelte generated by Svelte v4.2.20 */

function add_css$5(target) {
	append_styles(target, "svelte-sc4rii", ".analyse.svelte-sc4rii.svelte-sc4rii{margin:6px 0 2px;padding:6px 12px;border:0;border-radius:8px;background:#1e88e5;color:#fff;font-weight:600;cursor:pointer}.muted.svelte-sc4rii.svelte-sc4rii{opacity:0.65}.hint.svelte-sc4rii.svelte-sc4rii{margin:4px 0}.loc.svelte-sc4rii.svelte-sc4rii{display:flex;align-items:center;gap:10px;margin-bottom:10px}.where.svelte-sc4rii.svelte-sc4rii{flex:1;min-width:0;display:flex;flex-direction:column}.where.svelte-sc4rii b.svelte-sc4rii{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.where.svelte-sc4rii .muted.svelte-sc4rii{font-size:12px;color:#a4a9b3;opacity:1}svg.svelte-sc4rii.svelte-sc4rii{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.pin.svelte-sc4rii.svelte-sc4rii{width:20px;height:20px;flex:none;color:#29b6f6}.refresh.svelte-sc4rii.svelte-sc4rii{flex:none;display:grid;place-items:center;border:1px solid #3a3e46;background:none;color:#fff;width:36px;height:36px;border-radius:10px;cursor:pointer}.refresh.svelte-sc4rii svg.svelte-sc4rii{width:18px;height:18px}.fold.svelte-sc4rii.svelte-sc4rii{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;margin:10px 0 4px;padding:0 10px;border:1px solid #343840;border-radius:10px;background:#1b1d21;color:#fff;font:inherit;font-size:13px;cursor:pointer;text-align:left}.fold.svelte-sc4rii .ttl.svelte-sc4rii{font-weight:600;flex:none}.fold.svelte-sc4rii .sum.svelte-sc4rii{flex:1;min-width:0;color:#a4a9b3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right}.fold.svelte-sc4rii .chev.svelte-sc4rii{width:16px;height:16px;flex:none;color:#a4a9b3;transition:transform 0.2s}.fold.svelte-sc4rii .chev.up.svelte-sc4rii{transform:rotate(180deg)}.grid2.svelte-sc4rii.svelte-sc4rii{display:grid;grid-template-columns:1fr 1fr;gap:10px}label.svelte-sc4rii.svelte-sc4rii{display:flex;flex-direction:column;font-size:11px;opacity:0.85;gap:2px;margin:4px 0}.field.svelte-sc4rii.svelte-sc4rii{display:flex;flex-direction:column;gap:2px;margin:4px 0}.label.svelte-sc4rii.svelte-sc4rii{font-size:11px;opacity:0.85}.seg.svelte-sc4rii.svelte-sc4rii{display:flex;border-radius:8px;overflow:hidden;border:1px solid rgba(128, 128, 128, 0.35)}.seg.svelte-sc4rii button.svelte-sc4rii{flex:1;border:0;background:none;color:inherit;padding:4px 0;cursor:pointer;font-size:12px}.seg.svelte-sc4rii button.active.svelte-sc4rii{background:#29b6f6;color:#fff;font-weight:700}label.full.svelte-sc4rii.svelte-sc4rii{margin-top:6px}input[type='number'].svelte-sc4rii.svelte-sc4rii,select.svelte-sc4rii.svelte-sc4rii{border-radius:8px;border:1px solid rgba(128, 128, 128, 0.35);padding:4px 6px;background:rgba(255, 255, 255, 0.06);color:inherit;font-size:13px;max-width:100%}label.switch.svelte-sc4rii.svelte-sc4rii{flex-direction:row;align-items:center;gap:8px;font-size:13px;margin-top:8px;opacity:1}.icx-legend.svelte-sc4rii.svelte-sc4rii{display:flex;height:6px;border-radius:3px;overflow:hidden;margin-top:4px}.icx-legend.svelte-sc4rii span.svelte-sc4rii{flex:1}");
}

function get_each_context$4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[32] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[35] = list[i];
	return child_ctx;
}

// (24:4) {:else}
function create_else_block$3(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[2].app.pickHint + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "hint svelte-sc4rii");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4 && t_1_value !== (t_1_value = /*t*/ ctx[2].app.pickHint + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (2:4) {#if location}
function create_if_block_7$1(ctx) {
	let div1;
	let svg0;
	let path0;
	let circle;
	let t0;
	let div0;
	let b;
	let t1_value = (/*placeName*/ ctx[5] ?? `${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lat, 4)}, ${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lon, 4)}`) + "";
	let t1;
	let t2;
	let span;

	let t3_value = (/*placeName*/ ctx[5]
	? `${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lat, 3)}, ${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lon, 3)}`
	: '') + "";

	let t3;
	let t4;
	let button;
	let svg1;
	let path1;
	let button_title_value;
	let button_aria_label_value;
	let mounted;
	let dispose;
	let if_block = /*elevation*/ ctx[6] !== null && create_if_block_8$1(ctx);

	return {
		c() {
			div1 = element("div");
			svg0 = svg_element("svg");
			path0 = svg_element("path");
			circle = svg_element("circle");
			t0 = space();
			div0 = element("div");
			b = element("b");
			t1 = text(t1_value);
			t2 = space();
			span = element("span");
			t3 = text(t3_value);
			if (if_block) if_block.c();
			t4 = space();
			button = element("button");
			svg1 = svg_element("svg");
			path1 = svg_element("path");
			attr(path0, "d", "M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z");
			attr(circle, "cx", "12");
			attr(circle, "cy", "9");
			attr(circle, "r", "2.5");
			attr(svg0, "class", "pin svelte-sc4rii");
			attr(svg0, "viewBox", "0 0 24 24");
			attr(svg0, "aria-hidden", "true");
			attr(b, "class", "svelte-sc4rii");
			attr(span, "class", "muted svelte-sc4rii");
			attr(div0, "class", "where svelte-sc4rii");
			attr(path1, "d", "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7");
			attr(svg1, "viewBox", "0 0 24 24");
			attr(svg1, "aria-hidden", "true");
			attr(svg1, "class", "svelte-sc4rii");
			attr(button, "class", "refresh svelte-sc4rii");
			attr(button, "title", button_title_value = /*t*/ ctx[2].app.refresh);
			attr(button, "aria-label", button_aria_label_value = /*t*/ ctx[2].app.refresh);
			attr(div1, "class", "loc svelte-sc4rii");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, svg0);
			append(svg0, path0);
			append(svg0, circle);
			append(div1, t0);
			append(div1, div0);
			append(div0, b);
			append(b, t1);
			append(div0, t2);
			append(div0, span);
			append(span, t3);
			if (if_block) if_block.m(span, null);
			append(div1, t4);
			append(div1, button);
			append(button, svg1);
			append(svg1, path1);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[20]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*placeName, t, location*/ 52 && t1_value !== (t1_value = (/*placeName*/ ctx[5] ?? `${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lat, 4)}, ${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lon, 4)}`) + "")) set_data(t1, t1_value);

			if (dirty[0] & /*placeName, t, location*/ 52 && t3_value !== (t3_value = (/*placeName*/ ctx[5]
			? `${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lat, 3)}, ${num$1(/*t*/ ctx[2], /*location*/ ctx[4].lon, 3)}`
			: '') + "")) set_data(t3, t3_value);

			if (/*elevation*/ ctx[6] !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_8$1(ctx);
					if_block.c();
					if_block.m(span, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*t*/ 4 && button_title_value !== (button_title_value = /*t*/ ctx[2].app.refresh)) {
				attr(button, "title", button_title_value);
			}

			if (dirty[0] & /*t*/ 4 && button_aria_label_value !== (button_aria_label_value = /*t*/ ctx[2].app.refresh)) {
				attr(button, "aria-label", button_aria_label_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if (if_block) if_block.d();
			mounted = false;
			dispose();
		}
	};
}

// (12:29) {#if elevation !== null}
function create_if_block_8$1(ctx) {
	let t0_value = (/*placeName*/ ctx[5] ? ' · ' : '') + "";
	let t0;
	let t1_value = Math.round(/*elevation*/ ctx[6]) + "";
	let t1;
	let t2;

	return {
		c() {
			t0 = text(t0_value);
			t1 = text(t1_value);
			t2 = text(" m");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*placeName*/ 32 && t0_value !== (t0_value = (/*placeName*/ ctx[5] ? ' · ' : '') + "")) set_data(t0, t0_value);
			if (dirty[0] & /*elevation*/ 64 && t1_value !== (t1_value = Math.round(/*elevation*/ ctx[6]) + "")) set_data(t1, t1_value);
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

// (34:4) {#if siteOpen}
function create_if_block_2$2(ctx) {
	let div2;
	let label0;
	let t0_value = /*t*/ ctx[2].site.altitude + "";
	let t0;
	let input;
	let input_placeholder_value;
	let input_value_value;
	let t1;
	let div1;
	let span;
	let t2_value = /*t*/ ctx[2].site.aspect + "";
	let t2;
	let button;
	let t4;
	let div0;
	let t5;
	let t6;
	let t7;
	let label1;
	let t8_value = /*t*/ ctx[2].settings.model + "";
	let t8;
	let t9;
	let select;
	let t10;
	let if_block2_anchor;
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(ASPECTS);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let if_block0 = /*siteInfo*/ ctx[12] && create_if_block_6$1(ctx);
	let if_block1 = /*correction*/ ctx[14] && create_if_block_5$1(ctx);
	let each_value = ensure_array_like(/*models*/ ctx[7]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$4(get_each_context$4(ctx, each_value, i));
	}

	let if_block2 = /*modelUsed*/ ctx[9] && create_if_block_3$2(ctx);

	return {
		c() {
			div2 = element("div");
			label0 = element("label");
			t0 = text(t0_value);
			input = element("input");
			t1 = space();
			div1 = element("div");
			span = element("span");
			t2 = text(t2_value);
			button = element("button");
			button.textContent = "ⓘ";
			t4 = space();
			div0 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t5 = space();
			if (if_block0) if_block0.c();
			t6 = space();
			if (if_block1) if_block1.c();
			t7 = space();
			label1 = element("label");
			t8 = text(t8_value);
			t9 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t10 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			attr(input, "type", "number");
			attr(input, "min", "0");
			attr(input, "max", "8000");
			attr(input, "step", "10");

			attr(input, "placeholder", input_placeholder_value = /*elevation*/ ctx[6] !== null
			? fill(/*t*/ ctx[2].site.altitudeHint, { v: Math.round(/*elevation*/ ctx[6]) })
			: '');

			input.value = input_value_value = /*site*/ ctx[8].altitude ?? '';
			attr(input, "class", "svelte-sc4rii");
			attr(label0, "class", "svelte-sc4rii");
			attr(button, "class", "info-btn");
			attr(button, "aria-label", "info");
			attr(span, "class", "label svelte-sc4rii");
			attr(div0, "class", "seg svelte-sc4rii");
			attr(div1, "class", "field svelte-sc4rii");
			attr(div2, "class", "grid2 svelte-sc4rii");
			attr(select, "class", "svelte-sc4rii");
			if (/*model*/ ctx[0] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[26].call(select));
			attr(label1, "class", "full svelte-sc4rii");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, label0);
			append(label0, t0);
			append(label0, input);
			append(div2, t1);
			append(div2, div1);
			append(div1, span);
			append(span, t2);
			append(span, button);
			append(div1, t4);
			append(div1, div0);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div0, null);
				}
			}

			insert(target, t5, anchor);
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t6, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t7, anchor);
			insert(target, label1, anchor);
			append(label1, t8);
			append(label1, t9);
			append(label1, select);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select, null);
				}
			}

			select_option(select, /*model*/ ctx[0], true);
			insert(target, t10, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, if_block2_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(input, "change", /*setAltitude*/ ctx[17]),
					listen(button, "click", /*click_handler_2*/ ctx[24]),
					listen(select, "change", /*select_change_handler*/ ctx[26]),
					listen(select, "change", /*change_handler*/ ctx[27])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4 && t0_value !== (t0_value = /*t*/ ctx[2].site.altitude + "")) set_data(t0, t0_value);

			if (dirty[0] & /*elevation, t*/ 68 && input_placeholder_value !== (input_placeholder_value = /*elevation*/ ctx[6] !== null
			? fill(/*t*/ ctx[2].site.altitudeHint, { v: Math.round(/*elevation*/ ctx[6]) })
			: '')) {
				attr(input, "placeholder", input_placeholder_value);
			}

			if (dirty[0] & /*site*/ 256 && input_value_value !== (input_value_value = /*site*/ ctx[8].altitude ?? '') && input.value !== input_value_value) {
				input.value = input_value_value;
			}

			if (dirty[0] & /*t*/ 4 && t2_value !== (t2_value = /*t*/ ctx[2].site.aspect + "")) set_data(t2, t2_value);

			if (dirty[0] & /*site, setAspect, t*/ 262404) {
				each_value_1 = ensure_array_like(ASPECTS);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div0, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_1.length;
			}

			if (/*siteInfo*/ ctx[12]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_6$1(ctx);
					if_block0.c();
					if_block0.m(t6.parentNode, t6);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*correction*/ ctx[14]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_5$1(ctx);
					if_block1.c();
					if_block1.m(t7.parentNode, t7);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*t*/ 4 && t8_value !== (t8_value = /*t*/ ctx[2].settings.model + "")) set_data(t8, t8_value);

			if (dirty[0] & /*models, t*/ 132) {
				each_value = ensure_array_like(/*models*/ ctx[7]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$4(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty[0] & /*model, models*/ 129) {
				select_option(select, /*model*/ ctx[0]);
			}

			if (/*modelUsed*/ ctx[9]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_3$2(ctx);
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
				detach(div2);
				detach(t5);
				detach(t6);
				detach(t7);
				detach(label1);
				detach(t10);
				detach(if_block2_anchor);
			}

			destroy_each(each_blocks_1, detaching);
			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
			destroy_each(each_blocks, detaching);
			if (if_block2) if_block2.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (54:20) {#each ASPECTS as a}
function create_each_block_1(ctx) {
	let button;
	let t_1_value = /*t*/ ctx[2].site.aspects[/*a*/ ctx[35]] + "";
	let t_1;
	let mounted;
	let dispose;

	function click_handler_3() {
		return /*click_handler_3*/ ctx[25](/*a*/ ctx[35]);
	}

	return {
		c() {
			button = element("button");
			t_1 = text(t_1_value);
			attr(button, "class", "svelte-sc4rii");
			toggle_class(button, "active", /*site*/ ctx[8].aspect === /*a*/ ctx[35]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t_1);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_3);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*t*/ 4 && t_1_value !== (t_1_value = /*t*/ ctx[2].site.aspects[/*a*/ ctx[35]] + "")) set_data(t_1, t_1_value);

			if (dirty[0] & /*site*/ 256) {
				toggle_class(button, "active", /*site*/ ctx[8].aspect === /*a*/ ctx[35]);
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

// (60:8) {#if siteInfo}
function create_if_block_6$1(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[2].site.info + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "infobox");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4 && t_1_value !== (t_1_value = /*t*/ ctx[2].site.info + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (61:8) {#if correction}
function create_if_block_5$1(ctx) {
	let div;
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(/*correction*/ ctx[14]);
			attr(div, "class", "size-xs muted svelte-sc4rii");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*correction*/ 16384) set_data(t_1, /*correction*/ ctx[14]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (66:16) {#each models as m}
function create_each_block$4(ctx) {
	let option;
	let t_1_value = (/*t*/ ctx[2].settings.models[/*m*/ ctx[32]] ?? /*m*/ ctx[32]) + "";
	let t_1;
	let option_value_value;

	return {
		c() {
			option = element("option");
			t_1 = text(t_1_value);
			option.__value = option_value_value = /*m*/ ctx[32];
			set_input_value(option, option.__value);
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t, models*/ 132 && t_1_value !== (t_1_value = (/*t*/ ctx[2].settings.models[/*m*/ ctx[32]] ?? /*m*/ ctx[32]) + "")) set_data(t_1, t_1_value);

			if (dirty[0] & /*models*/ 128 && option_value_value !== (option_value_value = /*m*/ ctx[32])) {
				option.__value = option_value_value;
				set_input_value(option, option.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (69:8) {#if modelUsed}
function create_if_block_3$2(ctx) {
	let div;
	let t0_value = /*t*/ ctx[2].settings.modelUsed + "";
	let t0;
	let t1;
	let b;
	let t2_value = (/*t*/ ctx[2].settings.models[/*modelUsed*/ ctx[9]] ?? /*modelUsed*/ ctx[9]) + "";
	let t2;
	let if_block = /*model*/ ctx[0] === 'auto' && create_if_block_4$1(ctx);

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text(" : ");
			b = element("b");
			t2 = text(t2_value);
			if (if_block) if_block.c();
			attr(div, "class", "size-xs muted svelte-sc4rii");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, b);
			append(b, t2);
			if (if_block) if_block.m(div, null);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4 && t0_value !== (t0_value = /*t*/ ctx[2].settings.modelUsed + "")) set_data(t0, t0_value);
			if (dirty[0] & /*t, modelUsed*/ 516 && t2_value !== (t2_value = (/*t*/ ctx[2].settings.models[/*modelUsed*/ ctx[9]] ?? /*modelUsed*/ ctx[9]) + "")) set_data(t2, t2_value);

			if (/*model*/ ctx[0] === 'auto') {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_4$1(ctx);
					if_block.c();
					if_block.m(div, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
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

// (71:91) {#if model === 'auto'}
function create_if_block_4$1(ctx) {
	let t0;
	let t1_value = /*t*/ ctx[2].settings.auto + "";
	let t1;
	let t2;

	return {
		c() {
			t0 = text("(");
			t1 = text(t1_value);
			t2 = text(")");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4 && t1_value !== (t1_value = /*t*/ ctx[2].settings.auto + "")) set_data(t1, t1_value);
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

// (81:4) {#if layerOn}
function create_if_block$4(ctx) {
	let div0;
	let t0;
	let t1;
	let t2;
	let div1;
	let if_block = /*canAnalyse*/ ctx[11] && create_if_block_1$4(ctx);

	return {
		c() {
			div0 = element("div");
			t0 = text(/*layerMessage*/ ctx[10]);
			t1 = space();
			if (if_block) if_block.c();
			t2 = space();
			div1 = element("div");
			div1.innerHTML = `<span style="background:#e53935" class="svelte-sc4rii"></span><span style="background:#fb8c00" class="svelte-sc4rii"></span><span style="background:#fdd835" class="svelte-sc4rii"></span><span style="background:#43a047" class="svelte-sc4rii"></span>`;
			attr(div0, "class", "size-xs muted svelte-sc4rii");
			attr(div1, "class", "icx-legend svelte-sc4rii");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, t0);
			insert(target, t1, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, t2, anchor);
			insert(target, div1, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*layerMessage*/ 1024) set_data(t0, /*layerMessage*/ ctx[10]);

			if (/*canAnalyse*/ ctx[11]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_1$4(ctx);
					if_block.c();
					if_block.m(t2.parentNode, t2);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(t2);
				detach(div1);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (83:8) {#if canAnalyse}
function create_if_block_1$4(ctx) {
	let button;
	let t0;
	let t1_value = /*t*/ ctx[2].settings.mapAnalyse + "";
	let t1;
	let mounted;
	let dispose;

	return {
		c() {
			button = element("button");
			t0 = text("↻ ");
			t1 = text(t1_value);
			attr(button, "class", "analyse svelte-sc4rii");
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t0);
			append(button, t1);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_4*/ ctx[30]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4 && t1_value !== (t1_value = /*t*/ ctx[2].settings.mapAnalyse + "")) set_data(t1, t1_value);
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

// (1:0) <Card>
function create_default_slot$3(ctx) {
	let t0;
	let locationsearch;
	let t1;
	let button;
	let span0;
	let t2_value = /*t*/ ctx[2].siteBox.title + "";
	let t2;
	let t3;
	let span1;
	let t4;
	let t5;
	let svg;
	let path;
	let t6;
	let t7;
	let label;
	let input;
	let t8;
	let span2;
	let t9_value = /*t*/ ctx[2].settings.mapLayer + "";
	let t9;
	let t10;
	let if_block2_anchor;
	let current;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*location*/ ctx[4]) return create_if_block_7$1;
		return create_else_block$3;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);

	locationsearch = new LocationSearch({
			props: { t: /*t*/ ctx[2], lang: /*lang*/ ctx[3] }
		});

	locationsearch.$on("pick", /*pick_handler*/ ctx[21]);
	locationsearch.$on("gps", /*gps_handler*/ ctx[22]);
	let if_block1 = /*siteOpen*/ ctx[13] && create_if_block_2$2(ctx);
	let if_block2 = /*layerOn*/ ctx[1] && create_if_block$4(ctx);

	return {
		c() {
			if_block0.c();
			t0 = space();
			create_component(locationsearch.$$.fragment);
			t1 = space();
			button = element("button");
			span0 = element("span");
			t2 = text(t2_value);
			t3 = space();
			span1 = element("span");
			t4 = text(/*summary*/ ctx[15]);
			t5 = space();
			svg = svg_element("svg");
			path = svg_element("path");
			t6 = space();
			if (if_block1) if_block1.c();
			t7 = space();
			label = element("label");
			input = element("input");
			t8 = space();
			span2 = element("span");
			t9 = text(t9_value);
			t10 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			attr(span0, "class", "ttl svelte-sc4rii");
			attr(span1, "class", "sum svelte-sc4rii");
			attr(path, "d", "M6 9l6 6 6-6");
			attr(svg, "class", "chev svelte-sc4rii");
			attr(svg, "viewBox", "0 0 24 24");
			attr(svg, "aria-hidden", "true");
			toggle_class(svg, "up", /*siteOpen*/ ctx[13]);
			attr(button, "class", "fold svelte-sc4rii");
			attr(button, "aria-expanded", /*siteOpen*/ ctx[13]);
			attr(input, "type", "checkbox");
			attr(label, "class", "switch svelte-sc4rii");
		},
		m(target, anchor) {
			if_block0.m(target, anchor);
			insert(target, t0, anchor);
			mount_component(locationsearch, target, anchor);
			insert(target, t1, anchor);
			insert(target, button, anchor);
			append(button, span0);
			append(span0, t2);
			append(button, t3);
			append(button, span1);
			append(span1, t4);
			append(button, t5);
			append(button, svg);
			append(svg, path);
			insert(target, t6, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t7, anchor);
			insert(target, label, anchor);
			append(label, input);
			input.checked = /*layerOn*/ ctx[1];
			append(label, t8);
			append(label, span2);
			append(span2, t9);
			insert(target, t10, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, if_block2_anchor, anchor);
			current = true;

			if (!mounted) {
				dispose = [
					listen(button, "click", /*click_handler_1*/ ctx[23]),
					listen(input, "change", /*input_change_handler*/ ctx[28]),
					listen(input, "change", /*change_handler_1*/ ctx[29])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(t0.parentNode, t0);
				}
			}

			const locationsearch_changes = {};
			if (dirty[0] & /*t*/ 4) locationsearch_changes.t = /*t*/ ctx[2];
			if (dirty[0] & /*lang*/ 8) locationsearch_changes.lang = /*lang*/ ctx[3];
			locationsearch.$set(locationsearch_changes);
			if ((!current || dirty[0] & /*t*/ 4) && t2_value !== (t2_value = /*t*/ ctx[2].siteBox.title + "")) set_data(t2, t2_value);
			if (!current || dirty[0] & /*summary*/ 32768) set_data(t4, /*summary*/ ctx[15]);

			if (!current || dirty[0] & /*siteOpen*/ 8192) {
				toggle_class(svg, "up", /*siteOpen*/ ctx[13]);
			}

			if (!current || dirty[0] & /*siteOpen*/ 8192) {
				attr(button, "aria-expanded", /*siteOpen*/ ctx[13]);
			}

			if (/*siteOpen*/ ctx[13]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_2$2(ctx);
					if_block1.c();
					if_block1.m(t7.parentNode, t7);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*layerOn*/ 2) {
				input.checked = /*layerOn*/ ctx[1];
			}

			if ((!current || dirty[0] & /*t*/ 4) && t9_value !== (t9_value = /*t*/ ctx[2].settings.mapLayer + "")) set_data(t9, t9_value);

			if (/*layerOn*/ ctx[1]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block$4(ctx);
					if_block2.c();
					if_block2.m(if_block2_anchor.parentNode, if_block2_anchor);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}
		},
		i(local) {
			if (current) return;
			transition_in(locationsearch.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(locationsearch.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(button);
				detach(t6);
				detach(t7);
				detach(label);
				detach(t10);
				detach(if_block2_anchor);
			}

			if_block0.d(detaching);
			destroy_component(locationsearch, detaching);
			if (if_block1) if_block1.d(detaching);
			if (if_block2) if_block2.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

function create_fragment$5(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				$$slots: { default: [create_default_slot$3] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const card_changes = {};

			if (dirty[0] & /*t, canAnalyse, layerMessage, layerOn, model, modelUsed, models, correction, siteInfo, site, elevation, siteOpen, summary, lang, placeName, location*/ 65535 | dirty[1] & /*$$scope*/ 128) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$5($$self, $$props, $$invalidate) {
	let summary;
	let correction;
	let { t } = $$props;
	let { lang } = $$props;
	let { location } = $$props;
	let { placeName = null } = $$props;
	let { elevation = null } = $$props;
	let { models } = $$props;
	let { site } = $$props;
	let { applied = undefined } = $$props;
	let { model } = $$props;
	let { modelUsed = '' } = $$props;
	let { layerOn } = $$props;
	let { layerMessage = '' } = $$props;
	let { canAnalyse = false } = $$props;
	const dispatch = createEventDispatcher();
	let siteInfo = false;
	let siteOpen = false;

	function setAltitude(e) {
		const v = parseFloat(e.target.value);

		dispatch('site', {
			...site,
			altitude: Number.isFinite(v) ? Math.round(v) : null
		});
	}

	const setAspect = aspect => dispatch('site', { ...site, aspect });

	function describe(c, d) {
		if (!c) return '';
		const parts = [];

		if (Math.abs(c.shiftC) >= 0.05) parts.push(fill(d.site.shift, {
			v: (c.shiftC > 0 ? '+' : '') + num$1(d, c.shiftC, 1)
		}));

		if (c.aspect !== 'none') parts.push(fill(d.site.sun, { a: d.site.aspects[c.aspect] }));
		return parts.join(' · ');
	}

	const click_handler = () => dispatch('refresh');

	function pick_handler(event) {
		bubble.call(this, $$self, event);
	}

	function gps_handler(event) {
		bubble.call(this, $$self, event);
	}

	const click_handler_1 = () => $$invalidate(13, siteOpen = !siteOpen);
	const click_handler_2 = () => $$invalidate(12, siteInfo = !siteInfo);
	const click_handler_3 = a => setAspect(a);

	function select_change_handler() {
		model = select_value(this);
		$$invalidate(0, model);
		$$invalidate(7, models);
	}

	const change_handler = () => dispatch('change');

	function input_change_handler() {
		layerOn = this.checked;
		$$invalidate(1, layerOn);
	}

	const change_handler_1 = () => dispatch('layer');
	const click_handler_4 = () => dispatch('analyse');

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(2, t = $$props.t);
		if ('lang' in $$props) $$invalidate(3, lang = $$props.lang);
		if ('location' in $$props) $$invalidate(4, location = $$props.location);
		if ('placeName' in $$props) $$invalidate(5, placeName = $$props.placeName);
		if ('elevation' in $$props) $$invalidate(6, elevation = $$props.elevation);
		if ('models' in $$props) $$invalidate(7, models = $$props.models);
		if ('site' in $$props) $$invalidate(8, site = $$props.site);
		if ('applied' in $$props) $$invalidate(19, applied = $$props.applied);
		if ('model' in $$props) $$invalidate(0, model = $$props.model);
		if ('modelUsed' in $$props) $$invalidate(9, modelUsed = $$props.modelUsed);
		if ('layerOn' in $$props) $$invalidate(1, layerOn = $$props.layerOn);
		if ('layerMessage' in $$props) $$invalidate(10, layerMessage = $$props.layerMessage);
		if ('canAnalyse' in $$props) $$invalidate(11, canAnalyse = $$props.canAnalyse);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*site, t, modelUsed*/ 772) {
			$$invalidate(15, summary = [
				site.altitude !== null
				? `${site.altitude} m`
				: t.siteBox.point,
				site.aspect !== 'none'
				? fill(t.siteBox.aspect, { a: t.site.aspects[site.aspect] })
				: '',
				modelUsed
				? (t.settings.models[modelUsed] ?? modelUsed).replace(/\s*\(.*\)$/, '')
				: ''
			].filter(Boolean).join(' · '));
		}

		if ($$self.$$.dirty[0] & /*applied, t*/ 524292) {
			$$invalidate(14, correction = describe(applied, t));
		}
	};

	return [
		model,
		layerOn,
		t,
		lang,
		location,
		placeName,
		elevation,
		models,
		site,
		modelUsed,
		layerMessage,
		canAnalyse,
		siteInfo,
		siteOpen,
		correction,
		summary,
		dispatch,
		setAltitude,
		setAspect,
		applied,
		click_handler,
		pick_handler,
		gps_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		select_change_handler,
		change_handler,
		input_change_handler,
		change_handler_1,
		click_handler_4
	];
}

class SettingsCard extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$5,
			create_fragment$5,
			safe_not_equal,
			{
				t: 2,
				lang: 3,
				location: 4,
				placeName: 5,
				elevation: 6,
				models: 7,
				site: 8,
				applied: 19,
				model: 0,
				modelUsed: 9,
				layerOn: 1,
				layerMessage: 10,
				canAnalyse: 11
			},
			add_css$5,
			[-1, -1]
		);
	}
}

/* src/ui/components/WindowStrip.svelte generated by Svelte v4.2.20 */

function add_css$4(target) {
	append_styles(target, "svelte-fsnjl", ".icx-hours.svelte-fsnjl.svelte-fsnjl{margin:10px 0;padding:8px 0;border-top:1px solid rgba(128, 128, 128, 0.18);border-bottom:1px solid rgba(128, 128, 128, 0.18);font-size:12px}.icx-hours.alone.svelte-fsnjl.svelte-fsnjl{margin:0;padding:0;border:0}.head.svelte-fsnjl.svelte-fsnjl{display:flex;align-items:center;flex-wrap:wrap;gap:4px}.when.svelte-fsnjl.svelte-fsnjl{margin-left:auto;font-size:15px;font-weight:800;color:#43a047}.when.fair.svelte-fsnjl.svelte-fsnjl{color:#fb8c00}.when.none.svelte-fsnjl.svelte-fsnjl{color:#e53935}.sub.svelte-fsnjl.svelte-fsnjl{opacity:0.8;text-align:right}.strip.svelte-fsnjl.svelte-fsnjl{display:flex;gap:2px;margin-top:8px}.col.svelte-fsnjl.svelte-fsnjl{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:0;border:0;background:none;color:inherit;cursor:pointer;opacity:0.6}.col.chosen.svelte-fsnjl.svelte-fsnjl{opacity:1}.col.past.svelte-fsnjl.svelte-fsnjl{opacity:0.4}.col.picked.svelte-fsnjl .sq.svelte-fsnjl{box-shadow:0 0 0 2px #fff}.h.svelte-fsnjl.svelte-fsnjl,.t.svelte-fsnjl.svelte-fsnjl{font-size:10px;line-height:1}.h.svelte-fsnjl.svelte-fsnjl{opacity:0.7}.t.svelte-fsnjl.svelte-fsnjl{font-weight:700}.sq.svelte-fsnjl.svelte-fsnjl{width:100%;height:16px;border-radius:3px}.sq.good.svelte-fsnjl.svelte-fsnjl{background:#43a047}.sq.fair.svelte-fsnjl.svelte-fsnjl{background:#fb8c00}.sq.bad.svelte-fsnjl.svelte-fsnjl{background:#e53935}");
}

function get_each_context$3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[8] = list[i];
	return child_ctx;
}

// (6:111) {:else}
function create_else_block$2(ctx) {
	let t_1_value = /*t*/ ctx[0].window.quality.none + "";
	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].window.quality.none + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (6:12) {#if w.start !== null && w.end !== null}
function create_if_block_3$1(ctx) {
	let t_1_value = fill(/*t*/ ctx[0].window.best, {
		s: /*hour*/ ctx[5](/*w*/ ctx[1].start),
		e: /*hour*/ ctx[5](/*w*/ ctx[1].end)
	}) + "";

	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*t, w*/ 3 && t_1_value !== (t_1_value = fill(/*t*/ ctx[0].window.best, {
				s: /*hour*/ ctx[5](/*w*/ ctx[1].start),
				e: /*hour*/ ctx[5](/*w*/ ctx[1].end)
			}) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (10:4) {#if info}
function create_if_block_2$1(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].window.info + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "infobox");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].window.info + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (11:4) {#if w.quality !== 'good' && w.reason}
function create_if_block_1$3(ctx) {
	let div;
	let t_1_value = /*t*/ ctx[0].window.reason[/*w*/ ctx[1].reason] + "";
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "sub svelte-fsnjl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t, w*/ 3 && t_1_value !== (t_1_value = /*t*/ ctx[0].window.reason[/*w*/ ctx[1].reason] + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (14:8) {#each w.hours as slot}
function create_each_block$3(ctx) {
	let button;
	let span0;
	let t0_value = /*slot*/ ctx[8].hour + "";
	let t0;
	let t1;
	let span1;
	let span1_class_value;
	let t2;
	let span2;

	let t3_value = (/*slot*/ ctx[8].temp === null
	? '–'
	: Math.round(/*slot*/ ctx[8].temp)) + "";

	let t3;
	let t4;
	let t5;
	let button_aria_label_value;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[7](/*slot*/ ctx[8]);
	}

	return {
		c() {
			button = element("button");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			t2 = space();
			span2 = element("span");
			t3 = text(t3_value);
			t4 = text("°");
			t5 = space();
			attr(span0, "class", "h svelte-fsnjl");
			attr(span1, "class", span1_class_value = "sq " + /*slot*/ ctx[8].quality + " svelte-fsnjl");
			attr(span2, "class", "t svelte-fsnjl");
			attr(button, "class", "col svelte-fsnjl");
			attr(button, "aria-label", button_aria_label_value = /*hour*/ ctx[5](/*slot*/ ctx[8].hour));
			toggle_class(button, "past", /*slot*/ ctx[8].past);
			toggle_class(button, "chosen", /*w*/ ctx[1].start !== null && /*w*/ ctx[1].end !== null && /*slot*/ ctx[8].hour >= /*w*/ ctx[1].start && /*slot*/ ctx[8].hour < /*w*/ ctx[1].end);
			toggle_class(button, "picked", /*picked*/ ctx[4] === /*slot*/ ctx[8]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(span0, t0);
			append(button, t1);
			append(button, span1);
			append(button, t2);
			append(button, span2);
			append(span2, t3);
			append(span2, t4);
			append(button, t5);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*w*/ 2 && t0_value !== (t0_value = /*slot*/ ctx[8].hour + "")) set_data(t0, t0_value);

			if (dirty & /*w*/ 2 && span1_class_value !== (span1_class_value = "sq " + /*slot*/ ctx[8].quality + " svelte-fsnjl")) {
				attr(span1, "class", span1_class_value);
			}

			if (dirty & /*w*/ 2 && t3_value !== (t3_value = (/*slot*/ ctx[8].temp === null
			? '–'
			: Math.round(/*slot*/ ctx[8].temp)) + "")) set_data(t3, t3_value);

			if (dirty & /*w*/ 2 && button_aria_label_value !== (button_aria_label_value = /*hour*/ ctx[5](/*slot*/ ctx[8].hour))) {
				attr(button, "aria-label", button_aria_label_value);
			}

			if (dirty & /*w*/ 2) {
				toggle_class(button, "past", /*slot*/ ctx[8].past);
			}

			if (dirty & /*w*/ 2) {
				toggle_class(button, "chosen", /*w*/ ctx[1].start !== null && /*w*/ ctx[1].end !== null && /*slot*/ ctx[8].hour >= /*w*/ ctx[1].start && /*slot*/ ctx[8].hour < /*w*/ ctx[1].end);
			}

			if (dirty & /*picked, w*/ 18) {
				toggle_class(button, "picked", /*picked*/ ctx[4] === /*slot*/ ctx[8]);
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

// (29:4) {#if picked}
function create_if_block$3(ctx) {
	let hourdetail;
	let current;

	hourdetail = new HourDetail({
			props: { t: /*t*/ ctx[0], slot: /*picked*/ ctx[4] }
		});

	return {
		c() {
			create_component(hourdetail.$$.fragment);
		},
		m(target, anchor) {
			mount_component(hourdetail, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const hourdetail_changes = {};
			if (dirty & /*t*/ 1) hourdetail_changes.t = /*t*/ ctx[0];
			if (dirty & /*picked*/ 16) hourdetail_changes.slot = /*picked*/ ctx[4];
			hourdetail.$set(hourdetail_changes);
		},
		i(local) {
			if (current) return;
			transition_in(hourdetail.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(hourdetail.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(hourdetail, detaching);
		}
	};
}

function create_fragment$4(ctx) {
	let div2;
	let div0;
	let b;
	let t0_value = /*t*/ ctx[0].window.title + "";
	let t0;
	let t1;
	let button;
	let t3;
	let span;
	let span_class_value;
	let t4;
	let t5;
	let t6;
	let div1;
	let t7;
	let current;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*w*/ ctx[1].start !== null && /*w*/ ctx[1].end !== null) return create_if_block_3$1;
		return create_else_block$2;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = /*info*/ ctx[3] && create_if_block_2$1(ctx);
	let if_block2 = /*w*/ ctx[1].quality !== 'good' && /*w*/ ctx[1].reason && create_if_block_1$3(ctx);
	let each_value = ensure_array_like(/*w*/ ctx[1].hours);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$3(get_each_context$3(ctx, each_value, i));
	}

	let if_block3 = /*picked*/ ctx[4] && create_if_block$3(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			b = element("b");
			t0 = text(t0_value);
			t1 = space();
			button = element("button");
			button.textContent = "ⓘ";
			t3 = space();
			span = element("span");
			if_block0.c();
			t4 = space();
			if (if_block1) if_block1.c();
			t5 = space();
			if (if_block2) if_block2.c();
			t6 = space();
			div1 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t7 = space();
			if (if_block3) if_block3.c();
			attr(button, "class", "info-btn");
			attr(button, "aria-label", "info");
			attr(span, "class", span_class_value = "when " + /*w*/ ctx[1].quality + " svelte-fsnjl");
			attr(div0, "class", "head svelte-fsnjl");
			attr(div1, "class", "strip svelte-fsnjl");
			attr(div2, "class", "icx-hours svelte-fsnjl");
			toggle_class(div2, "alone", /*alone*/ ctx[2]);
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, b);
			append(b, t0);
			append(div0, t1);
			append(div0, button);
			append(div0, t3);
			append(div0, span);
			if_block0.m(span, null);
			append(div2, t4);
			if (if_block1) if_block1.m(div2, null);
			append(div2, t5);
			if (if_block2) if_block2.m(div2, null);
			append(div2, t6);
			append(div2, div1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}

			append(div2, t7);
			if (if_block3) if_block3.m(div2, null);
			current = true;

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[6]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if ((!current || dirty & /*t*/ 1) && t0_value !== (t0_value = /*t*/ ctx[0].window.title + "")) set_data(t0, t0_value);

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(span, null);
				}
			}

			if (!current || dirty & /*w*/ 2 && span_class_value !== (span_class_value = "when " + /*w*/ ctx[1].quality + " svelte-fsnjl")) {
				attr(span, "class", span_class_value);
			}

			if (/*info*/ ctx[3]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_2$1(ctx);
					if_block1.c();
					if_block1.m(div2, t5);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*w*/ ctx[1].quality !== 'good' && /*w*/ ctx[1].reason) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_1$3(ctx);
					if_block2.c();
					if_block2.m(div2, t6);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty & /*hour, w, picked, Math*/ 50) {
				each_value = ensure_array_like(/*w*/ ctx[1].hours);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$3(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$3(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (/*picked*/ ctx[4]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);

					if (dirty & /*picked*/ 16) {
						transition_in(if_block3, 1);
					}
				} else {
					if_block3 = create_if_block$3(ctx);
					if_block3.c();
					transition_in(if_block3, 1);
					if_block3.m(div2, null);
				}
			} else if (if_block3) {
				group_outros();

				transition_out(if_block3, 1, 1, () => {
					if_block3 = null;
				});

				check_outros();
			}

			if (!current || dirty & /*alone*/ 4) {
				toggle_class(div2, "alone", /*alone*/ ctx[2]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block3);
			current = true;
		},
		o(local) {
			transition_out(if_block3);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			destroy_each(each_blocks, detaching);
			if (if_block3) if_block3.d();
			mounted = false;
			dispose();
		}
	};
}

function instance$4($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { w } = $$props;
	let { alone = false } = $$props;
	const hour = h => fill(t.window.hour, { h });
	let info = false;
	let picked = null;
	const click_handler = () => $$invalidate(3, info = !info);
	const click_handler_1 = slot => $$invalidate(4, picked = picked === slot ? null : slot);

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('w' in $$props) $$invalidate(1, w = $$props.w);
		if ('alone' in $$props) $$invalidate(2, alone = $$props.alone);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*w*/ 2) {
			($$invalidate(4, picked = null));
		}
	};

	return [t, w, alone, info, picked, hour, click_handler, click_handler_1];
}

class WindowStrip extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$4, create_fragment$4, safe_not_equal, { t: 0, w: 1, alone: 2 }, add_css$4);
	}
}

/* src/ui/components/TodayCard.svelte generated by Svelte v4.2.20 */

function add_css$3(target) {
	append_styles(target, "svelte-14aehwy", ".head.svelte-14aehwy.svelte-14aehwy{display:flex;align-items:center;gap:14px}.grow.svelte-14aehwy.svelte-14aehwy{flex:1}.big.svelte-14aehwy.svelte-14aehwy{font-size:34px;font-weight:800;line-height:1}.big.svelte-14aehwy small.svelte-14aehwy{font-size:12px;opacity:0.6;font-weight:400}.level.svelte-14aehwy.svelte-14aehwy{font-size:14px;font-weight:800;margin-bottom:4px}.track.svelte-14aehwy.svelte-14aehwy{background:rgba(128, 128, 128, 0.28);height:8px;border-radius:4px;overflow:hidden}.fill.svelte-14aehwy.svelte-14aehwy{height:100%;border-radius:4px}ul.svelte-14aehwy.svelte-14aehwy{list-style:none;margin:8px 0 0;padding:0;font-size:12px}li.svelte-14aehwy.svelte-14aehwy{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid rgba(128, 128, 128, 0.18)}b.svelte-14aehwy.svelte-14aehwy{color:#66bb6a}b.neg.svelte-14aehwy.svelte-14aehwy{color:#ef5350}.dot.svelte-14aehwy.svelte-14aehwy{flex:none;width:8px;height:8px;border-radius:50%;background:#66bb6a;align-self:center}.dot.neg.svelte-14aehwy.svelte-14aehwy{background:#ef5350}.txt.svelte-14aehwy.svelte-14aehwy{flex:1}");
}

function get_each_context$2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[5] = list[i];
	return child_ctx;
}

// (4:4) {:else}
function create_else_block$1(ctx) {
	let div5;
	let div0;
	let t0_value = /*result*/ ctx[1].today.score + "";
	let t0;
	let small;
	let t2;
	let div4;
	let div1;
	let t3_value = /*t*/ ctx[0].app.levels[levelIndex(/*result*/ ctx[1].today.score)] + "";
	let t3;
	let t4;
	let div3;
	let div2;
	let style_width = `${/*result*/ ctx[1].today.score}%`;
	let t5;
	let t6;
	let ul;
	let current;
	let if_block = /*best*/ ctx[3] && create_if_block_1$2(ctx);
	let each_value = ensure_array_like(/*result*/ ctx[1].today.factors);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$2(get_each_context$2(ctx, each_value, i));
	}

	return {
		c() {
			div5 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			small = element("small");
			small.textContent = "/100";
			t2 = space();
			div4 = element("div");
			div1 = element("div");
			t3 = text(t3_value);
			t4 = space();
			div3 = element("div");
			div2 = element("div");
			t5 = space();
			if (if_block) if_block.c();
			t6 = space();
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(small, "class", "svelte-14aehwy");
			attr(div0, "class", "big svelte-14aehwy");
			set_style(div0, "color", scoreColor(/*result*/ ctx[1].today.score));
			attr(div1, "class", "level svelte-14aehwy");
			set_style(div1, "color", scoreColor(/*result*/ ctx[1].today.score));
			attr(div2, "class", "fill svelte-14aehwy");
			set_style(div2, "width", style_width);
			set_style(div2, "background", scoreColor(/*result*/ ctx[1].today.score));
			attr(div3, "class", "track svelte-14aehwy");
			attr(div4, "class", "grow svelte-14aehwy");
			attr(div5, "class", "head svelte-14aehwy");
			attr(ul, "class", "svelte-14aehwy");
		},
		m(target, anchor) {
			insert(target, div5, anchor);
			append(div5, div0);
			append(div0, t0);
			append(div0, small);
			append(div5, t2);
			append(div5, div4);
			append(div4, div1);
			append(div1, t3);
			append(div4, t4);
			append(div4, div3);
			append(div3, div2);
			insert(target, t5, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, t6, anchor);
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}

			current = true;
		},
		p(ctx, dirty) {
			if ((!current || dirty & /*result*/ 2) && t0_value !== (t0_value = /*result*/ ctx[1].today.score + "")) set_data(t0, t0_value);

			if (dirty & /*result*/ 2) {
				set_style(div0, "color", scoreColor(/*result*/ ctx[1].today.score));
			}

			if ((!current || dirty & /*t, result*/ 3) && t3_value !== (t3_value = /*t*/ ctx[0].app.levels[levelIndex(/*result*/ ctx[1].today.score)] + "")) set_data(t3, t3_value);

			if (dirty & /*result*/ 2) {
				set_style(div1, "color", scoreColor(/*result*/ ctx[1].today.score));
			}

			if (dirty & /*result*/ 2 && style_width !== (style_width = `${/*result*/ ctx[1].today.score}%`)) {
				set_style(div2, "width", style_width);
			}

			if (dirty & /*result*/ 2) {
				set_style(div2, "background", scoreColor(/*result*/ ctx[1].today.score));
			}

			if (/*best*/ ctx[3]) {
				if (if_block) {
					if_block.p(ctx, dirty);

					if (dirty & /*best*/ 8) {
						transition_in(if_block, 1);
					}
				} else {
					if_block = create_if_block_1$2(ctx);
					if_block.c();
					transition_in(if_block, 1);
					if_block.m(t6.parentNode, t6);
				}
			} else if (if_block) {
				group_outros();

				transition_out(if_block, 1, 1, () => {
					if_block = null;
				});

				check_outros();
			}

			if (dirty & /*result, Math, t, format*/ 19) {
				each_value = ensure_array_like(/*result*/ ctx[1].today.factors);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$2(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div5);
				detach(t5);
				detach(t6);
				detach(ul);
			}

			if (if_block) if_block.d(detaching);
			destroy_each(each_blocks, detaching);
		}
	};
}

// (2:4) {#if result.today.score === null}
function create_if_block$2(ctx) {
	let p;
	let t_1_value = /*t*/ ctx[0].today.none + "";
	let t_1;

	return {
		c() {
			p = element("p");
			t_1 = text(t_1_value);
			attr(p, "class", "muted");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t_1);
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].today.none + "")) set_data(t_1, t_1_value);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (20:8) {#if best}
function create_if_block_1$2(ctx) {
	let windowstrip;
	let current;

	windowstrip = new WindowStrip({
			props: { t: /*t*/ ctx[0], w: /*best*/ ctx[3] }
		});

	return {
		c() {
			create_component(windowstrip.$$.fragment);
		},
		m(target, anchor) {
			mount_component(windowstrip, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const windowstrip_changes = {};
			if (dirty & /*t*/ 1) windowstrip_changes.t = /*t*/ ctx[0];
			if (dirty & /*best*/ 8) windowstrip_changes.w = /*best*/ ctx[3];
			windowstrip.$set(windowstrip_changes);
		},
		i(local) {
			if (current) return;
			transition_in(windowstrip.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(windowstrip.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(windowstrip, detaching);
		}
	};
}

// (22:12) {#each result.today.factors as factor}
function create_each_block$2(ctx) {
	let li;
	let span0;
	let t0;
	let span1;

	let t1_value = fill(/*t*/ ctx[0].today.factors[/*factor*/ ctx[5].key], {
		v: /*format*/ ctx[4](/*factor*/ ctx[5].value)
	}) + "";

	let t1;
	let t2;
	let b;

	let t3_value = (/*factor*/ ctx[5].pts < 0
	? Math.round(/*factor*/ ctx[5].pts)
	: '✓') + "";

	let t3;
	let t4;

	return {
		c() {
			li = element("li");
			span0 = element("span");
			t0 = space();
			span1 = element("span");
			t1 = text(t1_value);
			t2 = space();
			b = element("b");
			t3 = text(t3_value);
			t4 = space();
			attr(span0, "class", "dot svelte-14aehwy");
			toggle_class(span0, "neg", /*factor*/ ctx[5].pts < 0);
			attr(span1, "class", "txt svelte-14aehwy");
			attr(b, "class", "svelte-14aehwy");
			toggle_class(b, "neg", /*factor*/ ctx[5].pts < 0);
			attr(li, "class", "svelte-14aehwy");
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, span0);
			append(li, t0);
			append(li, span1);
			append(span1, t1);
			append(li, t2);
			append(li, b);
			append(b, t3);
			append(li, t4);
		},
		p(ctx, dirty) {
			if (dirty & /*result*/ 2) {
				toggle_class(span0, "neg", /*factor*/ ctx[5].pts < 0);
			}

			if (dirty & /*t, result*/ 3 && t1_value !== (t1_value = fill(/*t*/ ctx[0].today.factors[/*factor*/ ctx[5].key], {
				v: /*format*/ ctx[4](/*factor*/ ctx[5].value)
			}) + "")) set_data(t1, t1_value);

			if (dirty & /*result*/ 2 && t3_value !== (t3_value = (/*factor*/ ctx[5].pts < 0
			? Math.round(/*factor*/ ctx[5].pts)
			: '✓') + "")) set_data(t3, t3_value);

			if (dirty & /*result*/ 2) {
				toggle_class(b, "neg", /*factor*/ ctx[5].pts < 0);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (1:0) <Card title={t.today.title[day]} info={t.today.info}>
function create_default_slot$2(ctx) {
	let current_block_type_index;
	let if_block;
	let if_block_anchor;
	let current;
	const if_block_creators = [create_if_block$2, create_else_block$1];
	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (/*result*/ ctx[1].today.score === null) return 0;
		return 1;
	}

	current_block_type_index = select_block_type(ctx);
	if_block = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);

	return {
		c() {
			if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if_blocks[current_block_type_index].m(target, anchor);
			insert(target, if_block_anchor, anchor);
			current = true;
		},
		p(ctx, dirty) {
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
				if_block.m(if_block_anchor.parentNode, if_block_anchor);
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if_blocks[current_block_type_index].d(detaching);
		}
	};
}

function create_fragment$3(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				title: /*t*/ ctx[0].today.title[/*day*/ ctx[2]],
				info: /*t*/ ctx[0].today.info,
				$$slots: { default: [create_default_slot$2] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};
			if (dirty & /*t, day*/ 5) card_changes.title = /*t*/ ctx[0].today.title[/*day*/ ctx[2]];
			if (dirty & /*t*/ 1) card_changes.info = /*t*/ ctx[0].today.info;

			if (dirty & /*$$scope, t, result, best*/ 267) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$3($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { result } = $$props;
	let { day = 0 } = $$props;
	let { best = null } = $$props;
	const format = v => measure(t, v);

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('result' in $$props) $$invalidate(1, result = $$props.result);
		if ('day' in $$props) $$invalidate(2, day = $$props.day);
		if ('best' in $$props) $$invalidate(3, best = $$props.best);
	};

	return [t, result, day, best, format];
}

class TodayCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$3, create_fragment$3, safe_not_equal, { t: 0, result: 1, day: 2, best: 3 }, add_css$3);
	}
}

/* src/ui/components/ApiKeyCard.svelte generated by Svelte v4.2.20 */

function add_css$2(target) {
	append_styles(target, "svelte-o16rgg", ".toggle.svelte-o16rgg{display:flex;width:100%;justify-content:space-between;align-items:center;gap:8px;padding:0;border:0;background:none;color:inherit;font-weight:700;cursor:pointer;text-align:left}.state.svelte-o16rgg{font-size:11px;font-weight:400;opacity:0.65}.state.on.svelte-o16rgg{color:#43a047;opacity:1}.text.svelte-o16rgg{margin:8px 0;font-size:12px;opacity:0.8;white-space:pre-line}form.svelte-o16rgg{display:flex;gap:6px}input.svelte-o16rgg{flex:1;min-width:0;padding:6px 8px;border-radius:8px;border:1px solid rgba(128, 128, 128, 0.35);background:rgba(0, 0, 0, 0.25);color:inherit}button.primary.svelte-o16rgg,.remove.svelte-o16rgg{padding:6px 12px;border-radius:8px;border:0;cursor:pointer;color:#fff}button.primary.svelte-o16rgg{background:#29b6f6}button.primary.svelte-o16rgg:disabled{opacity:0.4;cursor:default}.remove.svelte-o16rgg{margin-top:6px;background:rgba(229, 57, 53, 0.8)}");
}

// (7:4) {#if open}
function create_if_block$1(ctx) {
	let p;
	let t0_value = /*t*/ ctx[0].apiKey.info + "";
	let t0;
	let t1;
	let form;
	let input;
	let input_placeholder_value;
	let t2;
	let button;
	let t3_value = /*t*/ ctx[0].apiKey.save + "";
	let t3;
	let button_disabled_value;
	let t4;
	let if_block_anchor;
	let mounted;
	let dispose;
	let if_block = /*active*/ ctx[1] && create_if_block_1$1(ctx);

	return {
		c() {
			p = element("p");
			t0 = text(t0_value);
			t1 = space();
			form = element("form");
			input = element("input");
			t2 = space();
			button = element("button");
			t3 = text(t3_value);
			t4 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(p, "class", "text svelte-o16rgg");
			attr(input, "type", "password");
			attr(input, "autocomplete", "off");
			attr(input, "spellcheck", "false");
			attr(input, "placeholder", input_placeholder_value = /*t*/ ctx[0].apiKey.placeholder);
			attr(input, "class", "svelte-o16rgg");
			attr(button, "type", "submit");
			attr(button, "class", "primary svelte-o16rgg");
			button.disabled = button_disabled_value = !/*draft*/ ctx[3].trim();
			attr(form, "class", "svelte-o16rgg");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			insert(target, t1, anchor);
			insert(target, form, anchor);
			append(form, input);
			set_input_value(input, /*draft*/ ctx[3]);
			append(form, t2);
			append(form, button);
			append(button, t3);
			insert(target, t4, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(input, "input", /*input_input_handler*/ ctx[7]),
					listen(form, "submit", prevent_default(/*save*/ ctx[4]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t0_value !== (t0_value = /*t*/ ctx[0].apiKey.info + "")) set_data(t0, t0_value);

			if (dirty & /*t*/ 1 && input_placeholder_value !== (input_placeholder_value = /*t*/ ctx[0].apiKey.placeholder)) {
				attr(input, "placeholder", input_placeholder_value);
			}

			if (dirty & /*draft*/ 8 && input.value !== /*draft*/ ctx[3]) {
				set_input_value(input, /*draft*/ ctx[3]);
			}

			if (dirty & /*t*/ 1 && t3_value !== (t3_value = /*t*/ ctx[0].apiKey.save + "")) set_data(t3, t3_value);

			if (dirty & /*draft*/ 8 && button_disabled_value !== (button_disabled_value = !/*draft*/ ctx[3].trim())) {
				button.disabled = button_disabled_value;
			}

			if (/*active*/ ctx[1]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_1$1(ctx);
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
				detach(p);
				detach(t1);
				detach(form);
				detach(t4);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (19:8) {#if active}
function create_if_block_1$1(ctx) {
	let button;
	let t_1_value = /*t*/ ctx[0].apiKey.remove + "";
	let t_1;
	let mounted;
	let dispose;

	return {
		c() {
			button = element("button");
			t_1 = text(t_1_value);
			attr(button, "class", "remove svelte-o16rgg");
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t_1);

			if (!mounted) {
				dispose = listen(button, "click", /*remove*/ ctx[5]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t_1_value !== (t_1_value = /*t*/ ctx[0].apiKey.remove + "")) set_data(t_1, t_1_value);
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

// (2:0) <Card>
function create_default_slot$1(ctx) {
	let button;
	let span0;
	let t0;
	let t1_value = /*t*/ ctx[0].apiKey.title + "";
	let t1;
	let t2;
	let span1;

	let t3_value = (/*active*/ ctx[1]
	? /*t*/ ctx[0].apiKey.active
	: /*t*/ ctx[0].apiKey.none) + "";

	let t3;
	let t4;
	let if_block_anchor;
	let mounted;
	let dispose;
	let if_block = /*open*/ ctx[2] && create_if_block$1(ctx);

	return {
		c() {
			button = element("button");
			span0 = element("span");
			t0 = text("🔑 ");
			t1 = text(t1_value);
			t2 = space();
			span1 = element("span");
			t3 = text(t3_value);
			t4 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(span1, "class", "state svelte-o16rgg");
			toggle_class(span1, "on", /*active*/ ctx[1]);
			attr(button, "class", "toggle svelte-o16rgg");
			attr(button, "aria-expanded", /*open*/ ctx[2]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(span0, t0);
			append(span0, t1);
			append(button, t2);
			append(button, span1);
			append(span1, t3);
			insert(target, t4, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[6]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*t*/ 1 && t1_value !== (t1_value = /*t*/ ctx[0].apiKey.title + "")) set_data(t1, t1_value);

			if (dirty & /*active, t*/ 3 && t3_value !== (t3_value = (/*active*/ ctx[1]
			? /*t*/ ctx[0].apiKey.active
			: /*t*/ ctx[0].apiKey.none) + "")) set_data(t3, t3_value);

			if (dirty & /*active*/ 2) {
				toggle_class(span1, "on", /*active*/ ctx[1]);
			}

			if (dirty & /*open*/ 4) {
				attr(button, "aria-expanded", /*open*/ ctx[2]);
			}

			if (/*open*/ ctx[2]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block$1(ctx);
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
				detach(button);
				detach(t4);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
			mounted = false;
			dispose();
		}
	};
}

function create_fragment$2(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				$$slots: { default: [create_default_slot$1] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, [dirty]) {
			const card_changes = {};

			if (dirty & /*$$scope, t, active, draft, open*/ 527) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

function instance$2($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { active } = $$props;
	const dispatch = createEventDispatcher();
	let open = false;
	let draft = '';

	function save() {
		dispatch('key', draft.trim());
		$$invalidate(3, draft = '');
	}

	function remove() {
		dispatch('key', '');
	}

	const click_handler = () => $$invalidate(2, open = !open);

	function input_input_handler() {
		draft = this.value;
		$$invalidate(3, draft);
	}

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(0, t = $$props.t);
		if ('active' in $$props) $$invalidate(1, active = $$props.active);
	};

	return [t, active, open, draft, save, remove, click_handler, input_input_handler];
}

class ApiKeyCard extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$2, create_fragment$2, safe_not_equal, { t: 0, active: 1 }, add_css$2);
	}
}

/**
 * The user's optional Open-Meteo API key, kept on this device only (localStorage): never in the synced
 * favourites, never sent anywhere but Open-Meteo.
 */ const KEY = 'ice-open-meteo-apikey';
function loadApiKey(storage = globalThis.localStorage) {
    try {
        return storage?.getItem(KEY)?.trim() ?? '';
    } catch  {
        return '';
    }
}
function saveApiKey(key, storage = globalThis.localStorage) {
    try {
        if (key.trim()) storage?.setItem(KEY, key.trim());
        else storage?.removeItem(KEY);
    } catch  {
    // storage unavailable (private mode): the key lasts for this session only
    }
}

/* src/ui/components/DetailTabs.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-zgjqyu", ".icx-tabs.svelte-zgjqyu.svelte-zgjqyu{display:flex;gap:2px;margin:14px 0 0;padding:4px;border-radius:12px;border:1px solid #2f333a;background:#23262b;overflow-x:auto;scrollbar-width:none}.icx-tabs.svelte-zgjqyu button.svelte-zgjqyu{flex:1 0 auto;min-height:36px;padding:0 8px;border:0;border-radius:9px;background:none;color:#c9cdd4;font:inherit;font-size:13px;cursor:pointer}.icx-tabs.svelte-zgjqyu button.active.svelte-zgjqyu{background:#e8eaed;color:#1b1d21;font-weight:700}");
}

function get_each_context$1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[3] = list[i];
	return child_ctx;
}

// (3:4) {#each TABS as key}
function create_each_block$1(ctx) {
	let button;
	let t_1_value = /*t*/ ctx[1].tabs[/*key*/ ctx[3]] + "";
	let t_1;
	let button_aria_selected_value;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[2](/*key*/ ctx[3]);
	}

	return {
		c() {
			button = element("button");
			t_1 = text(t_1_value);
			attr(button, "role", "tab");
			attr(button, "aria-selected", button_aria_selected_value = /*tab*/ ctx[0] === /*key*/ ctx[3]);
			attr(button, "class", "svelte-zgjqyu");
			toggle_class(button, "active", /*tab*/ ctx[0] === /*key*/ ctx[3]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t_1);

			if (!mounted) {
				dispose = listen(button, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*t*/ 2 && t_1_value !== (t_1_value = /*t*/ ctx[1].tabs[/*key*/ ctx[3]] + "")) set_data(t_1, t_1_value);

			if (dirty & /*tab*/ 1 && button_aria_selected_value !== (button_aria_selected_value = /*tab*/ ctx[0] === /*key*/ ctx[3])) {
				attr(button, "aria-selected", button_aria_selected_value);
			}

			if (dirty & /*tab, TABS*/ 1) {
				toggle_class(button, "active", /*tab*/ ctx[0] === /*key*/ ctx[3]);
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

function create_fragment$1(ctx) {
	let div;
	let each_value = ensure_array_like(TABS);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$1(get_each_context$1(ctx, each_value, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "icx-tabs svelte-zgjqyu");
			attr(div, "role", "tablist");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*tab, TABS, t*/ 3) {
				each_value = ensure_array_like(TABS);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$1(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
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
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

const TABS = ['overview', 'ice', 'weather', 'snow', 'models'];

function instance$1($$self, $$props, $$invalidate) {
	let { t } = $$props;
	let { tab } = $$props;
	const click_handler = key => $$invalidate(0, tab = key);

	$$self.$$set = $$props => {
		if ('t' in $$props) $$invalidate(1, t = $$props.t);
		if ('tab' in $$props) $$invalidate(0, tab = $$props.tab);
	};

	return [tab, t, click_handler];
}

class DetailTabs extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$1, create_fragment$1, safe_not_equal, { t: 1, tab: 0 }, add_css$1);
	}
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1lbiw2o", ".ver.svelte-1lbiw2o.svelte-1lbiw2o{font-size:11px;font-weight:400;opacity:0.5}.ice.svelte-1lbiw2o.svelte-1lbiw2o{padding-bottom:24px}.ice.svelte-1lbiw2o .muted{opacity:0.65}.topbar.svelte-1lbiw2o.svelte-1lbiw2o{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;margin:0 0 2px;background:rgba(32, 34, 38, 0.96);backdrop-filter:blur(4px)}.seg.svelte-1lbiw2o.svelte-1lbiw2o{display:inline-flex;background:rgba(128, 128, 128, 0.2);border-radius:999px;padding:2px}.seg.svelte-1lbiw2o button.svelte-1lbiw2o{border:0;background:none;color:inherit;padding:2px 12px;border-radius:999px;cursor:pointer;font-size:12px;opacity:0.7}.seg.svelte-1lbiw2o button.active.svelte-1lbiw2o{background:#29b6f6;color:#fff;opacity:1;font-weight:600}.icx-sheet.svelte-1lbiw2o.svelte-1lbiw2o{position:fixed;left:0;right:0;bottom:0;z-index:10000;display:flex;flex-direction:column;max-height:100vh;max-height:100dvh;padding-bottom:env(safe-area-inset-bottom);border-radius:12px 12px 0 0;background:#1b1d21 !important;opacity:1 !important;filter:none !important;isolation:isolate;box-shadow:0 -2px 12px rgba(0, 0, 0, 0.5);color:#fff;font-size:13px}.icx-sheet[hidden].svelte-1lbiw2o.svelte-1lbiw2o{display:none}.icx-sheet.svelte-1lbiw2o .icx-body.svelte-1lbiw2o{display:none}.icx-sheet.icx-open.svelte-1lbiw2o.svelte-1lbiw2o{top:max(12vh, calc(env(safe-area-inset-top, 0px) + 24px));top:max(12dvh, calc(env(safe-area-inset-top, 0px) + 24px))}.icx-sheet.icx-open.svelte-1lbiw2o .icx-body.svelte-1lbiw2o{display:block}.icx-sheet.svelte-1lbiw2o .topbar.svelte-1lbiw2o{background:#1b1d21;backdrop-filter:none}.icx-sheet.svelte-1lbiw2o .icx-card{background:#23262b}.icx-body.svelte-1lbiw2o.svelte-1lbiw2o{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 12px 16px;background:#1b1d21}.results.svelte-1lbiw2o.svelte-1lbiw2o{transition:opacity 0.2s}.results.stale.svelte-1lbiw2o.svelte-1lbiw2o{opacity:0.5;pointer-events:none}.status.svelte-1lbiw2o.svelte-1lbiw2o{text-align:center;padding:12px;border-radius:14px;margin:10px 0;background:rgba(128, 128, 128, 0.12)}.status.error.svelte-1lbiw2o.svelte-1lbiw2o{color:#ef5350;border:1px solid #e53935}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[102] = list[i];
	return child_ctx;
}

// (34:4) {:else}
function create_else_block_2(ctx) {
	let div;
	let t0_value = /*t*/ ctx[8].app.title + "";
	let t0;
	let t1;
	let small;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = space();
			small = element("small");
			small.textContent = `v${config.version}`;
			attr(small, "class", "ver svelte-1lbiw2o");
			attr(div, "class", "plugin__title plugin__title--chevron-back");
			attr(div, "role", "button");
			attr(div, "tabindex", "0");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, small);

			if (!mounted) {
				dispose = [
					listen(div, "click", /*backToMenu*/ ctx[41]),
					listen(div, "keydown", /*keydown_handler*/ ctx[66])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 256 && t0_value !== (t0_value = /*t*/ ctx[8].app.title + "")) set_data(t0, t0_value);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (10:4) {#if compact}
function create_if_block_11(ctx) {
	let mobileheader;
	let current;

	mobileheader = new MobileHeader({
			props: {
				t: /*t*/ ctx[8],
				loc: /*loc*/ ctx[13],
				placeName: /*placeName*/ ctx[17],
				elevation: /*raw*/ ctx[5]?.elevation ?? null,
				result: /*result*/ ctx[9],
				best: /*best*/ ctx[33],
				day: /*day*/ ctx[2],
				dayScores: /*dayScores*/ ctx[34],
				loading: /*loading*/ ctx[15],
				expanded: /*sheetOpen*/ ctx[18],
				picking: /*picking*/ ctx[20],
				layerOn: /*layerOn*/ ctx[7],
				layerMessage: /*layerOn*/ ctx[7] ? /*layerMessage*/ ctx[27] : '',
				canAnalyse: /*layerOn*/ ctx[7] && /*canAnalyse*/ ctx[28]
			}
		});

	mobileheader.$on("day", /*day_handler*/ ctx[61]);
	mobileheader.$on("analyse", /*layer*/ ctx[39].analyse);
	mobileheader.$on("expand", /*openSheet*/ ctx[51]);
	mobileheader.$on("shrink", /*shrink_handler*/ ctx[62]);
	mobileheader.$on("pick", /*pick_handler*/ ctx[63]);
	mobileheader.$on("layer", /*layer_handler*/ ctx[64]);
	mobileheader.$on("close", /*close_handler*/ ctx[65]);

	return {
		c() {
			create_component(mobileheader.$$.fragment);
		},
		m(target, anchor) {
			mount_component(mobileheader, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const mobileheader_changes = {};
			if (dirty[0] & /*t*/ 256) mobileheader_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*loc*/ 8192) mobileheader_changes.loc = /*loc*/ ctx[13];
			if (dirty[0] & /*placeName*/ 131072) mobileheader_changes.placeName = /*placeName*/ ctx[17];
			if (dirty[0] & /*raw*/ 32) mobileheader_changes.elevation = /*raw*/ ctx[5]?.elevation ?? null;
			if (dirty[0] & /*result*/ 512) mobileheader_changes.result = /*result*/ ctx[9];
			if (dirty[1] & /*best*/ 4) mobileheader_changes.best = /*best*/ ctx[33];
			if (dirty[0] & /*day*/ 4) mobileheader_changes.day = /*day*/ ctx[2];
			if (dirty[1] & /*dayScores*/ 8) mobileheader_changes.dayScores = /*dayScores*/ ctx[34];
			if (dirty[0] & /*loading*/ 32768) mobileheader_changes.loading = /*loading*/ ctx[15];
			if (dirty[0] & /*sheetOpen*/ 262144) mobileheader_changes.expanded = /*sheetOpen*/ ctx[18];
			if (dirty[0] & /*picking*/ 1048576) mobileheader_changes.picking = /*picking*/ ctx[20];
			if (dirty[0] & /*layerOn*/ 128) mobileheader_changes.layerOn = /*layerOn*/ ctx[7];
			if (dirty[0] & /*layerOn, layerMessage*/ 134217856) mobileheader_changes.layerMessage = /*layerOn*/ ctx[7] ? /*layerMessage*/ ctx[27] : '';
			if (dirty[0] & /*layerOn, canAnalyse*/ 268435584) mobileheader_changes.canAnalyse = /*layerOn*/ ctx[7] && /*canAnalyse*/ ctx[28];
			mobileheader.$set(mobileheader_changes);
		},
		i(local) {
			if (current) return;
			transition_in(mobileheader.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(mobileheader.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(mobileheader, detaching);
		}
	};
}

// (48:98) {:else}
function create_else_block_1(ctx) {
	let span;

	return {
		c() {
			span = element("span");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		p: noop,
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (48:12) {#if !compact}
function create_if_block_10(ctx) {
	let daytabs;
	let current;

	daytabs = new DayTabs({
			props: {
				t: /*t*/ ctx[8],
				day: /*day*/ ctx[2],
				scores: /*dayScores*/ ctx[34]
			}
		});

	daytabs.$on("day", /*day_handler_1*/ ctx[67]);

	return {
		c() {
			create_component(daytabs.$$.fragment);
		},
		m(target, anchor) {
			mount_component(daytabs, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const daytabs_changes = {};
			if (dirty[0] & /*t*/ 256) daytabs_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*day*/ 4) daytabs_changes.day = /*day*/ ctx[2];
			if (dirty[1] & /*dayScores*/ 8) daytabs_changes.scores = /*dayScores*/ ctx[34];
			daytabs.$set(daytabs_changes);
		},
		i(local) {
			if (current) return;
			transition_in(daytabs.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(daytabs.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(daytabs, detaching);
		}
	};
}

// (50:16) {#each LANGS as l}
function create_each_block(ctx) {
	let button;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[68](/*l*/ ctx[102]);
	}

	return {
		c() {
			button = element("button");
			button.textContent = `${/*l*/ ctx[102].toUpperCase()}`;
			attr(button, "class", "svelte-1lbiw2o");
			toggle_class(button, "active", /*lang*/ ctx[0] === /*l*/ ctx[102]);
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*lang*/ 1 | dirty[1] & /*LANGS*/ 64) {
				toggle_class(button, "active", /*lang*/ ctx[0] === /*l*/ ctx[102]);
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

// (79:8) {#if loading && !result}
function create_if_block_9(ctx) {
	let div;
	let t_1_value = /*t*/ ctx[8].app.loading + "";
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "status svelte-1lbiw2o");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 256 && t_1_value !== (t_1_value = /*t*/ ctx[8].app.loading + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (80:8) {#if error}
function create_if_block_7(ctx) {
	let div;
	let t_1;
	let if_block = /*retryIn*/ ctx[26] > 0 && create_if_block_8(ctx);

	return {
		c() {
			div = element("div");
			t_1 = text(/*error*/ ctx[16]);
			if (if_block) if_block.c();
			attr(div, "class", "status error svelte-1lbiw2o");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
			if (if_block) if_block.m(div, null);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 65536) set_data(t_1, /*error*/ ctx[16]);

			if (/*retryIn*/ ctx[26] > 0) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_8(ctx);
					if_block.c();
					if_block.m(div, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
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

// (81:23) {#if retryIn > 0}
function create_if_block_8(ctx) {
	let br;
	let small;
	let t_1_value = fill(/*t*/ ctx[8].errors.retry, { s: /*retryIn*/ ctx[26] }) + "";
	let t_1;

	return {
		c() {
			br = element("br");
			small = element("small");
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, br, anchor);
			insert(target, small, anchor);
			append(small, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t, retryIn*/ 67109120 && t_1_value !== (t_1_value = fill(/*t*/ ctx[8].errors.retry, { s: /*retryIn*/ ctx[26] }) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(br);
				detach(small);
			}
		}
	};
}

// (86:8) {#if result}
function create_if_block_5(ctx) {
	let div;
	let scorecard;
	let t_1;
	let current;

	scorecard = new ScoreCard({
			props: {
				t: /*t*/ ctx[8],
				result: /*result*/ ctx[9],
				day: /*day*/ ctx[2],
				best: /*best*/ ctx[33]
			}
		});

	let if_block = !/*compact*/ ctx[35] && /*best*/ ctx[33] && create_if_block_6(ctx);

	return {
		c() {
			div = element("div");
			create_component(scorecard.$$.fragment);
			t_1 = space();
			if (if_block) if_block.c();
			attr(div, "class", "results svelte-1lbiw2o");
			toggle_class(div, "stale", /*loading*/ ctx[15]);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(scorecard, div, null);
			append(div, t_1);
			if (if_block) if_block.m(div, null);
			current = true;
		},
		p(ctx, dirty) {
			const scorecard_changes = {};
			if (dirty[0] & /*t*/ 256) scorecard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*result*/ 512) scorecard_changes.result = /*result*/ ctx[9];
			if (dirty[0] & /*day*/ 4) scorecard_changes.day = /*day*/ ctx[2];
			if (dirty[1] & /*best*/ 4) scorecard_changes.best = /*best*/ ctx[33];
			scorecard.$set(scorecard_changes);

			if (!/*compact*/ ctx[35] && /*best*/ ctx[33]) {
				if (if_block) {
					if_block.p(ctx, dirty);

					if (dirty[1] & /*best*/ 4) {
						transition_in(if_block, 1);
					}
				} else {
					if_block = create_if_block_6(ctx);
					if_block.c();
					transition_in(if_block, 1);
					if_block.m(div, null);
				}
			} else if (if_block) {
				group_outros();

				transition_out(if_block, 1, 1, () => {
					if_block = null;
				});

				check_outros();
			}

			if (!current || dirty[0] & /*loading*/ 32768) {
				toggle_class(div, "stale", /*loading*/ ctx[15]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(scorecard.$$.fragment, local);
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(scorecard.$$.fragment, local);
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_component(scorecard);
			if (if_block) if_block.d();
		}
	};
}

// (89:16) {#if !compact && best}
function create_if_block_6(ctx) {
	let card;
	let current;

	card = new Card({
			props: {
				$$slots: { default: [create_default_slot] },
				$$scope: { ctx }
			}
		});

	return {
		c() {
			create_component(card.$$.fragment);
		},
		m(target, anchor) {
			mount_component(card, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const card_changes = {};

			if (dirty[0] & /*t*/ 256 | dirty[1] & /*best*/ 4 | dirty[3] & /*$$scope*/ 4096) {
				card_changes.$$scope = { dirty, ctx };
			}

			card.$set(card_changes);
		},
		i(local) {
			if (current) return;
			transition_in(card.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(card.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(card, detaching);
		}
	};
}

// (89:38) <Card>
function create_default_slot(ctx) {
	let windowstrip;
	let current;

	windowstrip = new WindowStrip({
			props: {
				t: /*t*/ ctx[8],
				w: /*best*/ ctx[33],
				alone: true
			}
		});

	return {
		c() {
			create_component(windowstrip.$$.fragment);
		},
		m(target, anchor) {
			mount_component(windowstrip, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const windowstrip_changes = {};
			if (dirty[0] & /*t*/ 256) windowstrip_changes.t = /*t*/ ctx[8];
			if (dirty[1] & /*best*/ 4) windowstrip_changes.w = /*best*/ ctx[33];
			windowstrip.$set(windowstrip_changes);
		},
		i(local) {
			if (current) return;
			transition_in(windowstrip.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(windowstrip.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(windowstrip, detaching);
		}
	};
}

// (106:8) {#if result && baseResult && shown && dayShown}
function create_if_block(ctx) {
	let div;
	let detailtabs;
	let updating_tab;
	let t_1;
	let current_block_type_index;
	let if_block;
	let current;

	function detailtabs_tab_binding(value) {
		/*detailtabs_tab_binding*/ ctx[78](value);
	}

	let detailtabs_props = { t: /*t*/ ctx[8] };

	if (/*tab*/ ctx[19] !== void 0) {
		detailtabs_props.tab = /*tab*/ ctx[19];
	}

	detailtabs = new DetailTabs({ props: detailtabs_props });
	binding_callbacks.push(() => bind(detailtabs, 'tab', detailtabs_tab_binding));

	const if_block_creators = [
		create_if_block_1,
		create_if_block_2,
		create_if_block_3,
		create_if_block_4,
		create_else_block
	];

	const if_blocks = [];

	function select_block_type_2(ctx, dirty) {
		if (/*tab*/ ctx[19] === 'overview') return 0;
		if (/*tab*/ ctx[19] === 'ice') return 1;
		if (/*tab*/ ctx[19] === 'weather') return 2;
		if (/*tab*/ ctx[19] === 'snow') return 3;
		return 4;
	}

	current_block_type_index = select_block_type_2(ctx);
	if_block = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);

	return {
		c() {
			div = element("div");
			create_component(detailtabs.$$.fragment);
			t_1 = space();
			if_block.c();
			attr(div, "class", "results svelte-1lbiw2o");
			toggle_class(div, "stale", /*loading*/ ctx[15]);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(detailtabs, div, null);
			append(div, t_1);
			if_blocks[current_block_type_index].m(div, null);
			current = true;
		},
		p(ctx, dirty) {
			const detailtabs_changes = {};
			if (dirty[0] & /*t*/ 256) detailtabs_changes.t = /*t*/ ctx[8];

			if (!updating_tab && dirty[0] & /*tab*/ 524288) {
				updating_tab = true;
				detailtabs_changes.tab = /*tab*/ ctx[19];
				add_flush_callback(() => updating_tab = false);
			}

			detailtabs.$set(detailtabs_changes);
			let previous_block_index = current_block_type_index;
			current_block_type_index = select_block_type_2(ctx);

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
				if_block.m(div, null);
			}

			if (!current || dirty[0] & /*loading*/ 32768) {
				toggle_class(div, "stale", /*loading*/ ctx[15]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(detailtabs.$$.fragment, local);
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(detailtabs.$$.fragment, local);
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_component(detailtabs);
			if_blocks[current_block_type_index].d();
		}
	};
}

// (127:16) {:else}
function create_else_block(ctx) {
	let comparecard;
	let current;

	comparecard = new CompareCard({
			props: {
				t: /*t*/ ctx[8],
				status: /*compareStatus*/ ctx[24],
				result: /*modelAgreement*/ ctx[29]
			}
		});

	return {
		c() {
			create_component(comparecard.$$.fragment);
		},
		m(target, anchor) {
			mount_component(comparecard, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const comparecard_changes = {};
			if (dirty[0] & /*t*/ 256) comparecard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*compareStatus*/ 16777216) comparecard_changes.status = /*compareStatus*/ ctx[24];
			if (dirty[0] & /*modelAgreement*/ 536870912) comparecard_changes.result = /*modelAgreement*/ ctx[29];
			comparecard.$set(comparecard_changes);
		},
		i(local) {
			if (current) return;
			transition_in(comparecard.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(comparecard.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(comparecard, detaching);
		}
	};
}

// (125:41) 
function create_if_block_4(ctx) {
	let avalanchecard;
	let current;

	avalanchecard = new AvalancheCard({
			props: {
				t: /*t*/ ctx[8],
				avalanche: /*result*/ ctx[9].avalanche
			}
		});

	return {
		c() {
			create_component(avalanchecard.$$.fragment);
		},
		m(target, anchor) {
			mount_component(avalanchecard, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const avalanchecard_changes = {};
			if (dirty[0] & /*t*/ 256) avalanchecard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*result*/ 512) avalanchecard_changes.avalanche = /*result*/ ctx[9].avalanche;
			avalanchecard.$set(avalanchecard_changes);
		},
		i(local) {
			if (current) return;
			transition_in(avalanchecard.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(avalanchecard.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(avalanchecard, detaching);
		}
	};
}

// (115:44) 
function create_if_block_3(ctx) {
	let chartcard;
	let updating_pastDays;
	let updating_forecastDays;
	let t_1;
	let dayscard;
	let current;

	function chartcard_pastDays_binding(value) {
		/*chartcard_pastDays_binding*/ ctx[79](value);
	}

	function chartcard_forecastDays_binding(value) {
		/*chartcard_forecastDays_binding*/ ctx[80](value);
	}

	let chartcard_props = {
		t: /*t*/ ctx[8],
		data: /*shown*/ ctx[32],
		result: /*baseResult*/ ctx[11]
	};

	if (/*pastDays*/ ctx[3] !== void 0) {
		chartcard_props.pastDays = /*pastDays*/ ctx[3];
	}

	if (/*forecastDays*/ ctx[4] !== void 0) {
		chartcard_props.forecastDays = /*forecastDays*/ ctx[4];
	}

	chartcard = new ChartCard({ props: chartcard_props });
	binding_callbacks.push(() => bind(chartcard, 'pastDays', chartcard_pastDays_binding));
	binding_callbacks.push(() => bind(chartcard, 'forecastDays', chartcard_forecastDays_binding));
	chartcard.$on("range", /*clampRange*/ ctx[45]);

	dayscard = new DaysCard({
			props: {
				t: /*t*/ ctx[8],
				rows: /*dayRows*/ ctx[31],
				snowDepthCm: buildReport(/*dayShown*/ ctx[30]).snowDepthCm,
				day: /*day*/ ctx[2]
			}
		});

	return {
		c() {
			create_component(chartcard.$$.fragment);
			t_1 = space();
			create_component(dayscard.$$.fragment);
		},
		m(target, anchor) {
			mount_component(chartcard, target, anchor);
			insert(target, t_1, anchor);
			mount_component(dayscard, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const chartcard_changes = {};
			if (dirty[0] & /*t*/ 256) chartcard_changes.t = /*t*/ ctx[8];
			if (dirty[1] & /*shown*/ 2) chartcard_changes.data = /*shown*/ ctx[32];
			if (dirty[0] & /*baseResult*/ 2048) chartcard_changes.result = /*baseResult*/ ctx[11];

			if (!updating_pastDays && dirty[0] & /*pastDays*/ 8) {
				updating_pastDays = true;
				chartcard_changes.pastDays = /*pastDays*/ ctx[3];
				add_flush_callback(() => updating_pastDays = false);
			}

			if (!updating_forecastDays && dirty[0] & /*forecastDays*/ 16) {
				updating_forecastDays = true;
				chartcard_changes.forecastDays = /*forecastDays*/ ctx[4];
				add_flush_callback(() => updating_forecastDays = false);
			}

			chartcard.$set(chartcard_changes);
			const dayscard_changes = {};
			if (dirty[0] & /*t*/ 256) dayscard_changes.t = /*t*/ ctx[8];
			if (dirty[1] & /*dayRows*/ 1) dayscard_changes.rows = /*dayRows*/ ctx[31];
			if (dirty[0] & /*dayShown*/ 1073741824) dayscard_changes.snowDepthCm = buildReport(/*dayShown*/ ctx[30]).snowDepthCm;
			if (dirty[0] & /*day*/ 4) dayscard_changes.day = /*day*/ ctx[2];
			dayscard.$set(dayscard_changes);
		},
		i(local) {
			if (current) return;
			transition_in(chartcard.$$.fragment, local);
			transition_in(dayscard.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(chartcard.$$.fragment, local);
			transition_out(dayscard.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}

			destroy_component(chartcard, detaching);
			destroy_component(dayscard, detaching);
		}
	};
}

// (112:40) 
function create_if_block_2(ctx) {
	let icetypecard;
	let t_1;
	let colorscard;
	let current;

	icetypecard = new IceTypeCard({
			props: {
				t: /*t*/ ctx[8],
				pattern: /*result*/ ctx[9].pattern,
				cooling: /*result*/ ctx[9].cooling,
				day: /*day*/ ctx[2]
			}
		});

	colorscard = new ColorsCard({ props: { t: /*t*/ ctx[8] } });

	return {
		c() {
			create_component(icetypecard.$$.fragment);
			t_1 = space();
			create_component(colorscard.$$.fragment);
		},
		m(target, anchor) {
			mount_component(icetypecard, target, anchor);
			insert(target, t_1, anchor);
			mount_component(colorscard, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const icetypecard_changes = {};
			if (dirty[0] & /*t*/ 256) icetypecard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*result*/ 512) icetypecard_changes.pattern = /*result*/ ctx[9].pattern;
			if (dirty[0] & /*result*/ 512) icetypecard_changes.cooling = /*result*/ ctx[9].cooling;
			if (dirty[0] & /*day*/ 4) icetypecard_changes.day = /*day*/ ctx[2];
			icetypecard.$set(icetypecard_changes);
			const colorscard_changes = {};
			if (dirty[0] & /*t*/ 256) colorscard_changes.t = /*t*/ ctx[8];
			colorscard.$set(colorscard_changes);
		},
		i(local) {
			if (current) return;
			transition_in(icetypecard.$$.fragment, local);
			transition_in(colorscard.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(icetypecard.$$.fragment, local);
			transition_out(colorscard.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}

			destroy_component(icetypecard, detaching);
			destroy_component(colorscard, detaching);
		}
	};
}

// (109:16) {#if tab === 'overview'}
function create_if_block_1(ctx) {
	let todaycard;
	let t_1;
	let advicecard;
	let current;

	todaycard = new TodayCard({
			props: {
				t: /*t*/ ctx[8],
				result: /*result*/ ctx[9],
				day: /*day*/ ctx[2],
				best: /*compact*/ ctx[35] ? /*best*/ ctx[33] : null
			}
		});

	advicecard = new AdviceCard({
			props: {
				t: /*t*/ ctx[8],
				result: /*result*/ ctx[9]
			}
		});

	return {
		c() {
			create_component(todaycard.$$.fragment);
			t_1 = space();
			create_component(advicecard.$$.fragment);
		},
		m(target, anchor) {
			mount_component(todaycard, target, anchor);
			insert(target, t_1, anchor);
			mount_component(advicecard, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const todaycard_changes = {};
			if (dirty[0] & /*t*/ 256) todaycard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*result*/ 512) todaycard_changes.result = /*result*/ ctx[9];
			if (dirty[0] & /*day*/ 4) todaycard_changes.day = /*day*/ ctx[2];
			if (dirty[1] & /*best*/ 4) todaycard_changes.best = /*compact*/ ctx[35] ? /*best*/ ctx[33] : null;
			todaycard.$set(todaycard_changes);
			const advicecard_changes = {};
			if (dirty[0] & /*t*/ 256) advicecard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*result*/ 512) advicecard_changes.result = /*result*/ ctx[9];
			advicecard.$set(advicecard_changes);
		},
		i(local) {
			if (current) return;
			transition_in(todaycard.$$.fragment, local);
			transition_in(advicecard.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(todaycard.$$.fragment, local);
			transition_out(advicecard.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}

			destroy_component(todaycard, detaching);
			destroy_component(advicecard, detaching);
		}
	};
}

function create_fragment(ctx) {
	let section;
	let current_block_type_index;
	let if_block0;
	let t0;
	let div2;
	let div1;
	let current_block_type_index_1;
	let if_block1;
	let t1;
	let div0;
	let t2;
	let settingscard;
	let updating_model;
	let updating_layerOn;
	let t3;
	let t4;
	let t5;
	let t6;
	let favoritescard;
	let t7;
	let t8;
	let apikeycard;
	let section_hidden_value;
	let current;
	let mounted;
	let dispose;
	const if_block_creators = [create_if_block_11, create_else_block_2];
	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (/*compact*/ ctx[35]) return 0;
		return 1;
	}

	current_block_type_index = select_block_type(ctx);
	if_block0 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
	const if_block_creators_1 = [create_if_block_10, create_else_block_1];
	const if_blocks_1 = [];

	function select_block_type_1(ctx, dirty) {
		if (!/*compact*/ ctx[35]) return 0;
		return 1;
	}

	current_block_type_index_1 = select_block_type_1(ctx);
	if_block1 = if_blocks_1[current_block_type_index_1] = if_block_creators_1[current_block_type_index_1](ctx);
	let each_value = ensure_array_like(/*LANGS*/ ctx[37]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	function settingscard_model_binding(value) {
		/*settingscard_model_binding*/ ctx[69](value);
	}

	function settingscard_layerOn_binding(value) {
		/*settingscard_layerOn_binding*/ ctx[70](value);
	}

	let settingscard_props = {
		t: /*t*/ ctx[8],
		lang: /*lang*/ ctx[0],
		location: /*loc*/ ctx[13],
		placeName: /*placeName*/ ctx[17],
		elevation: /*raw*/ ctx[5]?.elevation ?? null,
		site: /*site*/ ctx[1],
		applied: /*data*/ ctx[10]?.site,
		models: WEATHER_MODELS,
		modelUsed: /*data*/ ctx[10]?.model ?? '',
		layerMessage: /*layerMessage*/ ctx[27],
		canAnalyse: /*layerOn*/ ctx[7] && /*canAnalyse*/ ctx[28]
	};

	if (/*model*/ ctx[14] !== void 0) {
		settingscard_props.model = /*model*/ ctx[14];
	}

	if (/*layerOn*/ ctx[7] !== void 0) {
		settingscard_props.layerOn = /*layerOn*/ ctx[7];
	}

	settingscard = new SettingsCard({ props: settingscard_props });
	binding_callbacks.push(() => bind(settingscard, 'model', settingscard_model_binding));
	binding_callbacks.push(() => bind(settingscard, 'layerOn', settingscard_layerOn_binding));
	settingscard.$on("pick", /*pick_handler_1*/ ctx[71]);
	settingscard.$on("gps", /*useGps*/ ctx[53]);
	settingscard.$on("analyse", /*layer*/ ctx[39].analyse);
	settingscard.$on("change", /*onSettingsChange*/ ctx[46]);
	settingscard.$on("refresh", /*refresh_handler*/ ctx[72]);
	settingscard.$on("layer", /*layer_handler_1*/ ctx[73]);
	settingscard.$on("site", /*site_handler*/ ctx[74]);
	let if_block2 = /*loading*/ ctx[15] && !/*result*/ ctx[9] && create_if_block_9(ctx);
	let if_block3 = /*error*/ ctx[16] && create_if_block_7(ctx);
	let if_block4 = /*result*/ ctx[9] && create_if_block_5(ctx);

	favoritescard = new FavoritesCard({
			props: {
				t: /*t*/ ctx[8],
				favorites: /*user*/ ctx[6].favorites,
				scores: /*favScores*/ ctx[23],
				activeId: /*activeFavId*/ ctx[22],
				day: /*day*/ ctx[2],
				canAdd: !!/*loc*/ ctx[13] && !/*activeFavId*/ ctx[22]
			}
		});

	favoritescard.$on("select", /*select_handler*/ ctx[75]);
	favoritescard.$on("add", /*add_handler*/ ctx[76]);
	favoritescard.$on("remove", /*remove_handler*/ ctx[77]);
	let if_block5 = /*result*/ ctx[9] && /*baseResult*/ ctx[11] && /*shown*/ ctx[32] && /*dayShown*/ ctx[30] && create_if_block(ctx);

	apikeycard = new ApiKeyCard({
			props: {
				t: /*t*/ ctx[8],
				active: /*keyActive*/ ctx[25]
			}
		});

	apikeycard.$on("key", /*key_handler*/ ctx[81]);

	return {
		c() {
			section = element("section");
			if_block0.c();
			t0 = space();
			div2 = element("div");
			div1 = element("div");
			if_block1.c();
			t1 = space();
			div0 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t2 = space();
			create_component(settingscard.$$.fragment);
			t3 = space();
			if (if_block2) if_block2.c();
			t4 = space();
			if (if_block3) if_block3.c();
			t5 = space();
			if (if_block4) if_block4.c();
			t6 = space();
			create_component(favoritescard.$$.fragment);
			t7 = space();
			if (if_block5) if_block5.c();
			t8 = space();
			create_component(apikeycard.$$.fragment);
			attr(div0, "class", "seg svelte-1lbiw2o");
			attr(div1, "class", "topbar svelte-1lbiw2o");
			attr(div2, "class", "svelte-1lbiw2o");
			toggle_class(div2, "icx-body", /*compact*/ ctx[35]);
			attr(section, "class", "" + (null_to_empty(/*compact*/ ctx[35] ? 'icx-sheet' : 'plugin__content') + " svelte-1lbiw2o"));
			section.hidden = section_hidden_value = !/*visible*/ ctx[12];
			toggle_class(section, "ice", true);
			toggle_class(section, "icx-open", /*compact*/ ctx[35] && /*sheetOpen*/ ctx[18]);
		},
		m(target, anchor) {
			insert(target, section, anchor);
			if_blocks[current_block_type_index].m(section, null);
			append(section, t0);
			append(section, div2);
			append(div2, div1);
			if_blocks_1[current_block_type_index_1].m(div1, null);
			append(div1, t1);
			append(div1, div0);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div0, null);
				}
			}

			append(div2, t2);
			mount_component(settingscard, div2, null);
			append(div2, t3);
			if (if_block2) if_block2.m(div2, null);
			append(div2, t4);
			if (if_block3) if_block3.m(div2, null);
			append(div2, t5);
			if (if_block4) if_block4.m(div2, null);
			append(div2, t6);
			mount_component(favoritescard, div2, null);
			append(div2, t7);
			if (if_block5) if_block5.m(div2, null);
			append(div2, t8);
			mount_component(apikeycard, div2, null);
			/*div2_binding*/ ctx[82](div2);
			current = true;

			if (!mounted) {
				dispose = action_destroyer(floatSheet.call(null, section, /*compact*/ ctx[35]));
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if_block0.p(ctx, dirty);
			if_block1.p(ctx, dirty);

			if (dirty[0] & /*lang*/ 1 | dirty[1] & /*LANGS, setLang*/ 2112) {
				each_value = ensure_array_like(/*LANGS*/ ctx[37]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div0, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			const settingscard_changes = {};
			if (dirty[0] & /*t*/ 256) settingscard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*lang*/ 1) settingscard_changes.lang = /*lang*/ ctx[0];
			if (dirty[0] & /*loc*/ 8192) settingscard_changes.location = /*loc*/ ctx[13];
			if (dirty[0] & /*placeName*/ 131072) settingscard_changes.placeName = /*placeName*/ ctx[17];
			if (dirty[0] & /*raw*/ 32) settingscard_changes.elevation = /*raw*/ ctx[5]?.elevation ?? null;
			if (dirty[0] & /*site*/ 2) settingscard_changes.site = /*site*/ ctx[1];
			if (dirty[0] & /*data*/ 1024) settingscard_changes.applied = /*data*/ ctx[10]?.site;
			if (dirty[0] & /*data*/ 1024) settingscard_changes.modelUsed = /*data*/ ctx[10]?.model ?? '';
			if (dirty[0] & /*layerMessage*/ 134217728) settingscard_changes.layerMessage = /*layerMessage*/ ctx[27];
			if (dirty[0] & /*layerOn, canAnalyse*/ 268435584) settingscard_changes.canAnalyse = /*layerOn*/ ctx[7] && /*canAnalyse*/ ctx[28];

			if (!updating_model && dirty[0] & /*model*/ 16384) {
				updating_model = true;
				settingscard_changes.model = /*model*/ ctx[14];
				add_flush_callback(() => updating_model = false);
			}

			if (!updating_layerOn && dirty[0] & /*layerOn*/ 128) {
				updating_layerOn = true;
				settingscard_changes.layerOn = /*layerOn*/ ctx[7];
				add_flush_callback(() => updating_layerOn = false);
			}

			settingscard.$set(settingscard_changes);

			if (/*loading*/ ctx[15] && !/*result*/ ctx[9]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_9(ctx);
					if_block2.c();
					if_block2.m(div2, t4);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*error*/ ctx[16]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_7(ctx);
					if_block3.c();
					if_block3.m(div2, t5);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (/*result*/ ctx[9]) {
				if (if_block4) {
					if_block4.p(ctx, dirty);

					if (dirty[0] & /*result*/ 512) {
						transition_in(if_block4, 1);
					}
				} else {
					if_block4 = create_if_block_5(ctx);
					if_block4.c();
					transition_in(if_block4, 1);
					if_block4.m(div2, t6);
				}
			} else if (if_block4) {
				group_outros();

				transition_out(if_block4, 1, 1, () => {
					if_block4 = null;
				});

				check_outros();
			}

			const favoritescard_changes = {};
			if (dirty[0] & /*t*/ 256) favoritescard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*user*/ 64) favoritescard_changes.favorites = /*user*/ ctx[6].favorites;
			if (dirty[0] & /*favScores*/ 8388608) favoritescard_changes.scores = /*favScores*/ ctx[23];
			if (dirty[0] & /*activeFavId*/ 4194304) favoritescard_changes.activeId = /*activeFavId*/ ctx[22];
			if (dirty[0] & /*day*/ 4) favoritescard_changes.day = /*day*/ ctx[2];
			if (dirty[0] & /*loc, activeFavId*/ 4202496) favoritescard_changes.canAdd = !!/*loc*/ ctx[13] && !/*activeFavId*/ ctx[22];
			favoritescard.$set(favoritescard_changes);

			if (/*result*/ ctx[9] && /*baseResult*/ ctx[11] && /*shown*/ ctx[32] && /*dayShown*/ ctx[30]) {
				if (if_block5) {
					if_block5.p(ctx, dirty);

					if (dirty[0] & /*result, baseResult, dayShown*/ 1073744384 | dirty[1] & /*shown*/ 2) {
						transition_in(if_block5, 1);
					}
				} else {
					if_block5 = create_if_block(ctx);
					if_block5.c();
					transition_in(if_block5, 1);
					if_block5.m(div2, t8);
				}
			} else if (if_block5) {
				group_outros();

				transition_out(if_block5, 1, 1, () => {
					if_block5 = null;
				});

				check_outros();
			}

			const apikeycard_changes = {};
			if (dirty[0] & /*t*/ 256) apikeycard_changes.t = /*t*/ ctx[8];
			if (dirty[0] & /*keyActive*/ 33554432) apikeycard_changes.active = /*keyActive*/ ctx[25];
			apikeycard.$set(apikeycard_changes);

			if (!current || dirty[0] & /*visible*/ 4096 && section_hidden_value !== (section_hidden_value = !/*visible*/ ctx[12])) {
				section.hidden = section_hidden_value;
			}

			if (!current || dirty[0] & /*sheetOpen*/ 262144 | dirty[1] & /*compact*/ 16) {
				toggle_class(section, "icx-open", /*compact*/ ctx[35] && /*sheetOpen*/ ctx[18]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block0);
			transition_in(if_block1);
			transition_in(settingscard.$$.fragment, local);
			transition_in(if_block4);
			transition_in(favoritescard.$$.fragment, local);
			transition_in(if_block5);
			transition_in(apikeycard.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(if_block0);
			transition_out(if_block1);
			transition_out(settingscard.$$.fragment, local);
			transition_out(if_block4);
			transition_out(favoritescard.$$.fragment, local);
			transition_out(if_block5);
			transition_out(apikeycard.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			if_blocks[current_block_type_index].d();
			if_blocks_1[current_block_type_index_1].d();
			destroy_each(each_blocks, detaching);
			destroy_component(settingscard);
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			destroy_component(favoritescard);
			if (if_block5) if_block5.d();
			destroy_component(apikeycard);
			/*div2_binding*/ ctx[82](null);
			mounted = false;
			dispose();
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	let t;
	let data;
	let dayData;
	let baseResult;
	let tomorrowResult;
	let result;
	let dayScores;
	let best;
	let shown;
	let dayRows;
	let dayShown;
	let modelAgreement;
	let canAnalyse;
	let layerMessage;
	const compact = isMobile || typeof window !== 'undefined' && window.innerWidth < 600;
	let visible = true;
	const onPluginClosed = id => id === name && $$invalidate(12, visible = false);
	const onPluginOpened = id => id === name && $$invalidate(12, visible = true);
	const { name } = config;
	const LANGS = ['fr', 'en'];
	const LANG_KEY = `${name}:lang`;
	const WINDOW = requestWindow(3, 1);
	let lang = localStorage.getItem(LANG_KEY) ?? detectLang();
	let loc = null;
	let site = DEFAULT_SITE;
	let day = 0;
	let dayPicked = false;

	function pickDay(d) {
		$$invalidate(2, day = d);
		dayPicked = true;
	}

	let pastDays = 3;
	let forecastDays = 1;
	let model = DEFAULT_MODEL;
	let loading = false;
	let error = '';
	let raw = null;
	let marker = null;
	let placeName = null;
	let sheetOpen = false;
	let tab = 'overview';
	let picking = false;
	let body;
	const cfg = scoringConfig;
	const store = new UserStore(localBackend(`${name}:data`), () => windyBackend(name));
	let user = { ...EMPTY };
	let activeFavId = null;
	let favScores = {};
	let compareStatus = 'loading';
	let compareRaw = [];
	let layerOn = false;
	let layerStatus = 'off';
	let layerResolutionKm = null;
	let layerModel = '';

	const layer = new IceMapLayer(() => ({ model, cfg, day }),
	(status, resolutionKm, usedModel) => {
			$$invalidate(56, layerStatus = status);
			if (resolutionKm !== undefined) $$invalidate(57, layerResolutionKm = resolutionKm);
			if (usedModel) $$invalidate(58, layerModel = usedModel);
		});

	function setLayer(on) {
		$$invalidate(7, layerOn = on);
		if (on) layer.enable(); else layer.disable();
	}

	function describeLayer(status, km, used, d) {
		const s = d.settings;
		if (status === 'zoom') return s.mapZoom;
		if (status === 'loading') return s.mapLoading;
		if (status === 'moved') return s.mapMoved;
		if (status === 'limit') return s.mapLimit;
		if (status === 'error') return s.mapError;
		const parts = [s.mapLegend];
		if (km !== null) parts.push(fill(s.mapResolution, { v: km }));
		if (used) parts.push(s.models[used] ?? used);
		return parts.join(' · ');
	}

	function errorMessage(e) {
		const code = e instanceof WeatherError ? e.code : 'network';
		if (code === 'invalid-coords') return t.errors.coords;
		if (code === 'bad-data') return t.errors.data;
		if (code === 'rate-limit') return t.errors.rate;
		if (code === 'api-key') return t.errors.apiKey;
		return t.errors.network;
	}

	const backToMenu = () => bcast.emit('rqstOpen', 'menu');

	const setLang = l => {
		$$invalidate(0, lang = l);
		localStorage.setItem(LANG_KEY, l);
	};

	let loaded = requestWindow(pastDays, forecastDays);
	setApiKey(loadApiKey());
	let keyActive = hasApiKey();

	function setKey(key) {
		setApiKey(key);
		saveApiKey(key);
		$$invalidate(25, keyActive = hasApiKey());
		if (error) void load(true);
	}

	async function load(force, rangeOnly = false) {
		if (!loc) return;
		const at = loc;
		const window = requestWindow(pastDays, forecastDays);
		if (retryTimer) clearInterval(retryTimer);
		retryTimer = null;
		$$invalidate(26, retryIn = 0);
		$$invalidate(15, loading = true);
		$$invalidate(16, error = '');

		try {
			if (force) clearWeatherCache();
			const forecast = await fetchWeather(at.lat, at.lon, { ...window, model });
			if (at !== loc) return;
			$$invalidate(5, raw = forecast);
			loaded = window;

			if (!dayPicked) $$invalidate(2, day = bestWindow(applySite(forecast, site), cfg)?.reason === 'over'
			? 1
			: 0);

			if (!rangeOnly) void compare(at, forecast.model);
		} catch(e) {
			$$invalidate(5, raw = null);
			$$invalidate(16, error = errorMessage(e));
			if (e instanceof WeatherError && e.code === 'rate-limit') retryLater();
		} finally {
			$$invalidate(15, loading = false);
		}
	}

	let retryIn = 0;
	let retryTimer = null;

	function retryLater() {
		if (retryTimer) clearInterval(retryTimer);
		$$invalidate(26, retryIn = 60);

		retryTimer = setInterval(
			() => {
				$$invalidate(26, retryIn -= 1);
				if (retryIn > 0) return;
				clearInterval(retryTimer);
				retryTimer = null;
				load(false);
			},
			1000
		);
	}

	async function compare(at, used) {
		$$invalidate(24, compareStatus = 'loading');
		$$invalidate(55, compareRaw = []);

		const runs = await Promise.all(comparisonModels(used).map(m => fetchWeather(at.lat, at.lon, {
			...requestWindow(pastDays, forecastDays),
			model: m
		}).catch(() => null)));

		if (at !== loc) return;
		$$invalidate(55, compareRaw = runs.filter(f => !!f));
		$$invalidate(24, compareStatus = compareRaw.length ? 'ready' : 'error');
	}

	function clampRange() {
		$$invalidate(3, pastDays = Math.min(14, Math.max(1, Math.round(pastDays) || 3)));
		$$invalidate(4, forecastDays = Math.min(10, Math.max(1, Math.round(forecastDays) || 1)));
		const need = requestWindow(pastDays, forecastDays);
		if (raw && (need.pastDays > loaded.pastDays || need.forecastDays > loaded.forecastDays)) load(false, true);
	}

	function onSettingsChange() {
		load(false);
		if (layerOn) layer.schedule();
	}

	async function save(change) {
		$$invalidate(6, user = await store.save(change));
	}

	function setSite(next) {
		$$invalidate(1, site = next);

		if (activeFavId) {
			save({
				favorites: user.favorites.map(f => f.id === activeFavId ? { ...f, site: next } : f)
			});
		}
	}

	function addFavorite(favName) {
		if (!loc) return;

		const fav = {
			id: newId(),
			name: favName,
			lat: loc.lat,
			lon: loc.lon,
			site
		};

		$$invalidate(22, activeFavId = fav.id);
		save({ favorites: [...user.favorites, fav] });
	}

	function removeFavorite(id) {
		if (activeFavId === id) $$invalidate(22, activeFavId = null);

		save({
			favorites: user.favorites.filter(f => f.id !== id)
		});
	}

	function openFavorite(fav) {
		centerMap({ lat: fav.lat, lon: fav.lon, zoom: 12 });
		setLocation({ lat: fav.lat, lon: fav.lon }, fav);
	}

	let scoringToken = 0;

	async function scoreFavorites(favorites, config, offset) {
		const token = ++scoringToken;
		const queue = [...favorites];

		const worker = async () => {
			for (let fav = queue.shift(); fav; fav = queue.shift()) {
				try {
					const f = await fetchWeather(fav.lat, fav.lon, { ...WINDOW, model: DEFAULT_MODEL });
					const r = scoreIce(atDay(applySite(f, fav.site), offset), config);

					if (token === scoringToken) $$invalidate(23, favScores = {
						...favScores,
						[fav.id]: { overall: r.overall, today: r.today.score }
					});
				} catch {
					
				}
			}
		};

		await Promise.all([worker(), worker()]);
	}

	function setLocation(p, fav = null, label = null) {
		$$invalidate(13, loc = { lat: p.lat, lon: p.lon });
		$$invalidate(17, placeName = fav?.name ?? label);
		body?.scrollTo({ top: 0 });
		$$invalidate(22, activeFavId = fav?.id ?? null);
		$$invalidate(1, site = fav?.site ?? DEFAULT_SITE);
		marker?.remove();
		marker = new L.Marker({ lat: p.lat, lng: p.lon }, { icon: markers.pulsatingIcon }).addTo(map);
		setUrl(name, loc);
		load(false);
	}

	async function openSheet() {
		$$invalidate(20, picking = false);
		$$invalidate(18, sheetOpen = true);
		await tick();
		body?.scrollTo({ top: 0 });
	}

	const onClick = p => {
		setLocation(p);
		if (picking) void openSheet();
	};

	function goTo(p) {
		centerMap({ lat: p.lat, lon: p.lon, zoom: 11 });
		setLocation(p, null, p.name ?? null);
	}

	async function useGps() {
		try {
			const p = await getGPSlocation();
			goTo({ lat: p.lat, lon: p.lon });
		} catch {
			$$invalidate(16, error = t.search.gpsError);
		}
	}

	const onopen = params => {
		const p = params ?? (loc ? null : getMyLatestPos());
		if (!p) return;
		centerMap({ lat: p.lat, lon: p.lon, zoom: 9 });
		setLocation(p);
	};

	onMount(() => {
		register(name, 'high');
		singleclick.on(name, onClick);
		bcast.on('pluginClosed', onPluginClosed);
		bcast.on('pluginOpened', onPluginOpened);

		void store.load().then(async d => {
			const seeded = withPresets(d);
			$$invalidate(6, user = seeded ? await store.save(seeded) : d);
		});
	});

	onDestroy(() => {
		layer.disable();
		marker?.remove();
		singleclick.off(name, onClick);
		release(name, 'high');
		bcast.off('pluginClosed', onPluginClosed);
		bcast.off('pluginOpened', onPluginOpened);
		if (retryTimer) clearInterval(retryTimer);
	});

	const day_handler = e => pickDay(e.detail);
	const shrink_handler = () => $$invalidate(18, sheetOpen = false);
	const pick_handler = () => ($$invalidate(18, sheetOpen = false), $$invalidate(20, picking = true));
	const layer_handler = () => setLayer(!layerOn);
	const close_handler = () => bcast.emit('rqstClose', name);
	const keydown_handler = e => e.key === 'Enter' && backToMenu();
	const day_handler_1 = e => pickDay(e.detail);
	const click_handler = l => setLang(l);

	function settingscard_model_binding(value) {
		model = value;
		$$invalidate(14, model);
	}

	function settingscard_layerOn_binding(value) {
		layerOn = value;
		$$invalidate(7, layerOn);
	}

	const pick_handler_1 = e => goTo(e.detail);
	const refresh_handler = () => load(true);
	const layer_handler_1 = () => setLayer(layerOn);
	const site_handler = e => setSite(e.detail);
	const select_handler = e => openFavorite(e.detail);
	const add_handler = e => addFavorite(e.detail);
	const remove_handler = e => removeFavorite(e.detail);

	function detailtabs_tab_binding(value) {
		tab = value;
		$$invalidate(19, tab);
	}

	function chartcard_pastDays_binding(value) {
		pastDays = value;
		$$invalidate(3, pastDays);
	}

	function chartcard_forecastDays_binding(value) {
		forecastDays = value;
		$$invalidate(4, forecastDays);
	}

	const key_handler = e => setKey(e.detail);

	function div2_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			body = $$value;
			$$invalidate(21, body);
		});
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*lang*/ 1) {
			$$invalidate(8, t = dictionaries[lang]);
		}

		if ($$self.$$.dirty[0] & /*raw, site*/ 34) {
			$$invalidate(10, data = raw ? applySite(raw, site) : null);
		}

		if ($$self.$$.dirty[0] & /*data, day*/ 1028) {
			$$invalidate(59, dayData = data ? atDay(data, day) : null);
		}

		if ($$self.$$.dirty[0] & /*data*/ 1024) {
			$$invalidate(11, baseResult = data ? scoreIce(data, cfg) : null);
		}

		if ($$self.$$.dirty[0] & /*data*/ 1024) {
			$$invalidate(60, tomorrowResult = data ? scoreIce(atDay(data, 1), cfg) : null);
		}

		if ($$self.$$.dirty[0] & /*day, baseResult*/ 2052 | $$self.$$.dirty[1] & /*tomorrowResult*/ 536870912) {
			$$invalidate(9, result = day ? tomorrowResult : baseResult);
		}

		if ($$self.$$.dirty[0] & /*baseResult*/ 2048 | $$self.$$.dirty[1] & /*tomorrowResult*/ 536870912) {
			$$invalidate(34, dayScores = [baseResult?.overall ?? null, tomorrowResult?.overall ?? null]);
		}

		if ($$self.$$.dirty[1] & /*dayData*/ 268435456) {
			$$invalidate(33, best = dayData ? bestWindow(dayData, cfg) : null);
		}

		if ($$self.$$.dirty[0] & /*data, pastDays, forecastDays*/ 1048) {
			$$invalidate(32, shown = data
			? displayWindow(data, pastDays, forecastDays)
			: null);
		}

		if ($$self.$$.dirty[0] & /*data, pastDays, forecastDays*/ 1048) {
			$$invalidate(31, dayRows = data
			? dailyRows(displayWindow(data, pastDays, Math.max(forecastDays, 2)))
			: []);
		}

		if ($$self.$$.dirty[0] & /*pastDays, forecastDays*/ 24 | $$self.$$.dirty[1] & /*dayData*/ 268435456) {
			$$invalidate(30, dayShown = dayData
			? displayWindow(dayData, pastDays, forecastDays)
			: null);
		}

		if ($$self.$$.dirty[0] & /*result, data, site, day*/ 1542 | $$self.$$.dirty[1] & /*compareRaw*/ 16777216) {
			$$invalidate(29, modelAgreement = result && data
			? agreement([
					{ model: data.model, result },
					...compareRaw.map(f => ({
						model: f.model,
						result: scoreIce(atDay(applySite(f, site), day), cfg)
					}))
				])
			: null);
		}

		if ($$self.$$.dirty[1] & /*layerStatus*/ 33554432) {
			$$invalidate(28, canAnalyse = layerStatus === 'moved' || layerStatus === 'limit' || layerStatus === 'error');
		}

		if ($$self.$$.dirty[0] & /*t*/ 256 | $$self.$$.dirty[1] & /*layerStatus, layerResolutionKm, layerModel*/ 234881024) {
			$$invalidate(27, layerMessage = describeLayer(layerStatus, layerResolutionKm, layerModel, t));
		}

		if ($$self.$$.dirty[0] & /*user, day*/ 68) {
			scoreFavorites(user.favorites, cfg, day);
		}

		if ($$self.$$.dirty[0] & /*day, layerOn*/ 132) {
			(layerOn && layer.schedule());
		}
	};

	return [
		lang,
		site,
		day,
		pastDays,
		forecastDays,
		raw,
		user,
		layerOn,
		t,
		result,
		data,
		baseResult,
		visible,
		loc,
		model,
		loading,
		error,
		placeName,
		sheetOpen,
		tab,
		picking,
		body,
		activeFavId,
		favScores,
		compareStatus,
		keyActive,
		retryIn,
		layerMessage,
		canAnalyse,
		modelAgreement,
		dayShown,
		dayRows,
		shown,
		best,
		dayScores,
		compact,
		name,
		LANGS,
		pickDay,
		layer,
		setLayer,
		backToMenu,
		setLang,
		setKey,
		load,
		clampRange,
		onSettingsChange,
		setSite,
		addFavorite,
		removeFavorite,
		openFavorite,
		openSheet,
		goTo,
		useGps,
		onopen,
		compareRaw,
		layerStatus,
		layerResolutionKm,
		layerModel,
		dayData,
		tomorrowResult,
		day_handler,
		shrink_handler,
		pick_handler,
		layer_handler,
		close_handler,
		keydown_handler,
		day_handler_1,
		click_handler,
		settingscard_model_binding,
		settingscard_layerOn_binding,
		pick_handler_1,
		refresh_handler,
		layer_handler_1,
		site_handler,
		select_handler,
		add_handler,
		remove_handler,
		detailtabs_tab_binding,
		chartcard_pastDays_binding,
		chartcard_forecastDays_binding,
		key_handler,
		div2_binding
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 54 }, add_css, [-1, -1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[54];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
