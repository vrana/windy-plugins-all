const __pluginConfig =  {
  "name": "windy-plugin-outdoor-work-planner",
  "version": "0.1.0",
  "icon": "🛠️",
  "title": "Outdoor Work Planner",
  "description": "Find weather windows for outdoor work based on your task, schedule, and weather limits.",
  "author": "Ilker Binzet",
  "repository": "https://github.com/ilker-binzet/windy-plugin-outdoor-work-planner",
  "homepage": "https://ca.linkedin.com/in/binzet-me",
  "desktopUI": "rhpane",
  "desktopWidth": 520,
  "mobileUI": "fullscreen",
  "routerPath": "/outdoor-work-planner/:lat?/:lon?",
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "private": false,
  "built": 1793301863266,
  "builtReadable": "2026-10-29T19:24:23.266Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import { map } from '@windy/map';
const { map } = globalThis.W.map;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = globalThis.W.singleclick;

// transformCode: import store from '@windy/store';
const store = globalThis.W.store;

// transformCode: import { getPointForecastData } from '@windy/fetch';
const { getPointForecastData } = globalThis.W.fetch;

// transformCode: import * as reverse from '@windy/reverseName';
const reverse = globalThis.W.reverseName;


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

function null_to_empty(value) {
	return value == null ? '' : value;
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

/* src/components/Icon.svelte generated by Svelte v4.2.20 */

function create_if_block_6$1(ctx) {
	let circle;
	let path;

	return {
		c() {
			circle = svg_element("circle");
			path = svg_element("path");
			attr(circle, "cx", "12");
			attr(circle, "cy", "12");
			attr(circle, "r", "9");
			attr(path, "d", "M12 7v5l3 2");
		},
		m(target, anchor) {
			insert(target, circle, anchor);
			insert(target, path, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(circle);
				detach(path);
			}
		}
	};
}

// (23:33) 
function create_if_block_5$2(ctx) {
	let path;

	return {
		c() {
			path = svg_element("path");
			attr(path, "d", "m6 9 6 6 6-6");
		},
		m(target, anchor) {
			insert(target, path, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(path);
			}
		}
	};
}

// (22:31) 
function create_if_block_4$2(ctx) {
	let path;

	return {
		c() {
			path = svg_element("path");
			attr(path, "d", "m6 6 12 12M6 18 18 6");
		},
		m(target, anchor) {
			insert(target, path, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(path);
			}
		}
	};
}

// (19:33) 
function create_if_block_3$2(ctx) {
	let path0;
	let path1;

	return {
		c() {
			path0 = svg_element("path");
			path1 = svg_element("path");
			attr(path0, "d", "M20 7v5h-5M4 17v-5h5");
			attr(path1, "d", "M6 7a7 7 0 0 1 11-1l3 3M4 15l3 3a7 7 0 0 0 11-1");
		},
		m(target, anchor) {
			insert(target, path0, anchor);
			insert(target, path1, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(path0);
				detach(path1);
			}
		}
	};
}

// (18:31) 
function create_if_block_2$2(ctx) {
	let circle;
	let path;

	return {
		c() {
			circle = svg_element("circle");
			path = svg_element("path");
			attr(circle, "cx", "12");
			attr(circle, "cy", "12");
			attr(circle, "r", "9");
			attr(path, "d", "m8 12 3 3 5-6");
		},
		m(target, anchor) {
			insert(target, circle, anchor);
			insert(target, path, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(circle);
				detach(path);
			}
		}
	};
}

// (17:31) 
function create_if_block_1$2(ctx) {
	let path;

	return {
		c() {
			path = svg_element("path");
			attr(path, "d", "M4 12h16m-7-7 7 7-7 7");
		},
		m(target, anchor) {
			insert(target, path, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(path);
			}
		}
	};
}

// (12:4) {#if name === 'pin'}
function create_if_block$3(ctx) {
	let path;
	let circle;

	return {
		c() {
			path = svg_element("path");
			circle = svg_element("circle");
			attr(path, "d", "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z");
			attr(circle, "cx", "12");
			attr(circle, "cy", "10");
			attr(circle, "r", "2.5");
		},
		m(target, anchor) {
			insert(target, path, anchor);
			insert(target, circle, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(path);
				detach(circle);
			}
		}
	};
}

function create_fragment$4(ctx) {
	let svg;

	function select_block_type(ctx, dirty) {
		if (/*name*/ ctx[0] === 'pin') return create_if_block$3;
		if (/*name*/ ctx[0] === 'arrow') return create_if_block_1$2;
		if (/*name*/ ctx[0] === 'check') return create_if_block_2$2;
		if (/*name*/ ctx[0] === 'refresh') return create_if_block_3$2;
		if (/*name*/ ctx[0] === 'close') return create_if_block_4$2;
		if (/*name*/ ctx[0] === 'chevron') return create_if_block_5$2;
		if (/*name*/ ctx[0] === 'clock') return create_if_block_6$1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type && current_block_type(ctx);

	return {
		c() {
			svg = svg_element("svg");
			if (if_block) if_block.c();
			attr(svg, "width", /*size*/ ctx[1]);
			attr(svg, "height", /*size*/ ctx[1]);
			attr(svg, "viewBox", "0 0 24 24");
			attr(svg, "fill", "none");
			attr(svg, "stroke", "currentColor");
			attr(svg, "stroke-width", "1.8");
			attr(svg, "stroke-linecap", "round");
			attr(svg, "stroke-linejoin", "round");
			attr(svg, "aria-hidden", "true");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			if (if_block) if_block.m(svg, null);
		},
		p(ctx, [dirty]) {
			if (current_block_type !== (current_block_type = select_block_type(ctx))) {
				if (if_block) if_block.d(1);
				if_block = current_block_type && current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(svg, null);
				}
			}

			if (dirty & /*size*/ 2) {
				attr(svg, "width", /*size*/ ctx[1]);
			}

			if (dirty & /*size*/ 2) {
				attr(svg, "height", /*size*/ ctx[1]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(svg);
			}

			if (if_block) {
				if_block.d();
			}
		}
	};
}

function instance$4($$self, $$props, $$invalidate) {
	let { name = 'pin' } = $$props;
	let { size = 20 } = $$props;

	$$self.$$set = $$props => {
		if ('name' in $$props) $$invalidate(0, name = $$props.name);
		if ('size' in $$props) $$invalidate(1, size = $$props.size);
	};

	return [name, size];
}

class Icon extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$4, create_fragment$4, safe_not_equal, { name: 0, size: 1 });
	}
}

var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

var jsbiUmd = {exports: {}};

(function (module, exports) {
	(function(e,t){module.exports=t();})(commonjsGlobal,function(){var e=Math.imul,t=Math.clz32;function i(t,i){(null==i||i>t.length)&&(i=t.length);for(var _=0,o=Array(i);_<i;_++)o[_]=t[_];return o}function _(e){if(Array.isArray(e))return e}function n(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function o(i,t,_){return t=r(t),v(i,b()?Reflect.construct(t,_||[],r(i).constructor):t.apply(i,_))}function l(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function g(i,t,e){if(b())return Reflect.construct.apply(null,arguments);var _=[null];_.push.apply(_,t);var n=new(i.bind.apply(i,_));return e&&y(n,e.prototype),n}function a(i,e){for(var _,n=0;n<e.length;n++)_=e[n],_.enumerable=_.enumerable||false,_.configurable=true,"value"in _&&(_.writable=true),Object.defineProperty(i,D(_.key),_);}function s(i,e,_){return e&&a(i.prototype,e),_&&a(i,_),Object.defineProperty(i,"prototype",{writable:false}),i}function u(i,_){var e="undefined"!=typeof Symbol&&i[Symbol.iterator]||i["@@iterator"];if(!e){if(Array.isArray(i)||(e=B(i))||_){e&&(i=e);var l=0,g=function(){};return {s:g,n:function(){return l>=i.length?{done:true}:{done:false,value:i[l++]}},e:function(e){throw e},f:g}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var s,d=true,h=false;return {s:function(){e=e.call(i);},n:function(){var t=e.next();return d=t.done,t},e:function(e){h=true,s=e;},f:function(){try{d||null==e.return||e.return();}finally{if(h)throw s}}}}function r(e){return r=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},r(e)}function d(i,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");i.prototype=Object.create(t&&t.prototype,{constructor:{value:i,writable:true,configurable:true}}),Object.defineProperty(i,"prototype",{writable:false}),t&&y(i,t);}function h(e){try{return -1!==Function.toString.call(e).indexOf("[native code]")}catch(t){return "function"==typeof e}}function b(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}));}catch(e){}return (b=function(){return !!e})()}function m(_,g){var l=null==_?null:"undefined"!=typeof Symbol&&_[Symbol.iterator]||_["@@iterator"];if(null!=l){var s,d,r,h,b=[],a=true,m=false;try{if(r=(l=l.call(_)).next,0===g);else for(;!(a=(s=r.call(l)).done)&&(b.push(s.value),b.length!==g);a=!0);}catch(e){m=true,d=e;}finally{try{if(!a&&null!=l.return&&(h=l.return(),Object(h)!==h))return}finally{if(m)throw d}}return b}}function c(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function v(i,t){if(t&&("object"==typeof t||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return n(i)}function y(i,t){return y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(i,t){return i.__proto__=t,i},y(i,t)}function f(t,i){return _(t)||m(t,i)||B(t,i)||c()}function k(_,t){if("object"!=typeof _||!_)return _;var n=_[Symbol.toPrimitive];if(void 0!==n){var e=n.call(_,t);if("object"!=typeof e)return e;throw new TypeError("@@toPrimitive must return a primitive value.")}return (String)(_)}function D(e){var t=k(e,"string");return "symbol"==typeof t?t:t+""}function p(e){"@babel/helpers - typeof";return p="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},p(e)}function B(e,_){if(e){if("string"==typeof e)return i(e,_);var n={}.toString.call(e).slice(8,-1);return "Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?i(e,_):void 0}}function S(e){var i="function"==typeof Map?new Map:void 0;return S=function(e){function t(){return g(e,arguments,r(this).constructor)}if(null===e||!h(e))return e;if("function"!=typeof e)throw new TypeError("Super expression must either be null or a function");if(void 0!==i){if(i.has(e))return i.get(e);i.set(e,t);}return t.prototype=Object.create(e.prototype,{constructor:{value:t,enumerable:false,writable:true,configurable:true}}),y(t,e)},S(e)}var C=function(e){var t=Math.abs,i=Math.max,_=Math.floor;function g(e,t){var i;if(l(this,g),i=o(this,g,[e]),i.sign=t,Object.setPrototypeOf(i,g.prototype),e>g.__kMaxLength)throw new RangeError("Maximum BigInt size exceeded");return i}return d(g,e),s(g,[{key:"toDebugString",value:function e(){var t,i=["BigInt["],_=u(this);try{for(_.s();!(t=_.n()).done;){var n=t.value;i.push((n?(n>>>0).toString(16):n)+", ");}}catch(e){_.e(e);}finally{_.f();}return i.push("]"),i.join("")}},{key:"toString",value:function e(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:10;if(2>t||36<t)throw new RangeError("toString() radix argument must be between 2 and 36");return 0===this.length?"0":0==(t&t-1)?g.__toStringBasePowerOfTwo(this,t):g.__toStringGeneric(this,t,false)}},{key:"valueOf",value:function e(){throw new Error("Convert JSBI instances to native numbers using `toNumber`.")}},{key:"__copy",value:function e(){for(var t=new g(this.length,this.sign),_=0;_<this.length;_++)t[_]=this[_];return t}},{key:"__trim",value:function e(){for(var t=this.length,i=this[t-1];0===i;)t--,i=this[t-1],this.pop();return 0===t&&(this.sign=false),this}},{key:"__initializeDigits",value:function e(){for(var t=0;t<this.length;t++)this[t]=0;}},{key:"__clzmsd",value:function e(){return g.__clz30(this.__digit(this.length-1))}},{key:"__inplaceMultiplyAdd",value:function n(e,t,_){_>this.length&&(_=this.length);for(var o=32767&e,l=e>>>15,a=0,s=t,u=0;u<_;u++){var r=this.__digit(u),h=32767&r,b=r>>>15,m=g.__imul(h,o),c=g.__imul(h,l),v=g.__imul(b,o),y=g.__imul(b,l),f=s+m+a;a=f>>>30,f&=1073741823,f+=((32767&c)<<15)+((32767&v)<<15),a+=f>>>30,s=y+(c>>>15)+(v>>>15),this.__setDigit(u,1073741823&f);}if(0!==a||0!==s)throw new Error("implementation bug")}},{key:"__inplaceAdd",value:function n(e,t,_){for(var o,l=0,g=0;g<_;g++)o=this.__halfDigit(t+g)+e.__halfDigit(g)+l,l=o>>>15,this.__setHalfDigit(t+g,32767&o);return l}},{key:"__inplaceSub",value:function n(e,t,_){var o=_-1>>>1,l=0;if(1&t){t>>=1;for(var g=this.__digit(t),a=32767&g,s=0;s<o;s++){var u=e.__digit(s),r=(g>>>15)-(32767&u)-l;l=1&r>>>15,this.__setDigit(t+s,(32767&r)<<15|32767&a),g=this.__digit(t+s+1),a=(32767&g)-(u>>>15)-l,l=1&a>>>15;}var d=e.__digit(s),h=(g>>>15)-(32767&d)-l;l=1&h>>>15,this.__setDigit(t+s,(32767&h)<<15|32767&a);var b=d>>>15;if(t+s+1>=this.length)throw new RangeError("out of bounds");0==(1&_)&&(g=this.__digit(t+s+1),a=(32767&g)-b-l,l=1&a>>>15,this.__setDigit(t+e.length,1073709056&g|32767&a));}else {t>>=1;for(var m=0;m<e.length-1;m++){var c=this.__digit(t+m),v=e.__digit(m),y=(32767&c)-(32767&v)-l;l=1&y>>>15;var f=(c>>>15)-(v>>>15)-l;l=1&f>>>15,this.__setDigit(t+m,(32767&f)<<15|32767&y);}var k=this.__digit(t+m),D=e.__digit(m),p=(32767&k)-(32767&D)-l;l=1&p>>>15;var B=0;0==(1&_)&&(B=(k>>>15)-(D>>>15)-l,l=1&B>>>15),this.__setDigit(t+m,(32767&B)<<15|32767&p);}return l}},{key:"__inplaceRightShift",value:function t(e){if(0!==e){for(var _,n=this.__digit(0)>>>e,o=this.length-1,l=0;l<o;l++)_=this.__digit(l+1),this.__setDigit(l,1073741823&_<<30-e|n),n=_>>>e;this.__setDigit(o,n);}}},{key:"__digit",value:function t(e){return this[e]}},{key:"__unsignedDigit",value:function t(e){return this[e]>>>0}},{key:"__setDigit",value:function i(e,t){this[e]=0|t;}},{key:"__setDigitGrow",value:function i(e,t){this[e]=0|t;}},{key:"__halfDigitLength",value:function e(){var t=this.length;return 32767>=this.__unsignedDigit(t-1)?2*t-1:2*t}},{key:"__halfDigit",value:function t(e){return 32767&this[e>>>1]>>>15*(1&e)}},{key:"__setHalfDigit",value:function i(e,t){var _=e>>>1,n=this.__digit(_),o=1&e?32767&n|t<<15:1073709056&n|32767&t;this.__setDigit(_,o);}}],[{key:"BigInt",value:function t(e){var i=Number.isFinite;if("number"==typeof e){if(0===e)return g.__zero();if(g.__isOneDigitInt(e))return 0>e?g.__oneDigit(-e,true):g.__oneDigit(e,false);if(!i(e)||_(e)!==e)throw new RangeError("The number "+e+" cannot be converted to BigInt because it is not an integer");return g.__fromDouble(e)}if("string"==typeof e){var n=g.__fromString(e);if(null===n)throw new SyntaxError("Cannot convert "+e+" to a BigInt");return n}if("boolean"==typeof e)return  true===e?g.__oneDigit(1,false):g.__zero();if("object"===p(e)){if(e.constructor===g)return e;var o=g.__toPrimitive(e);return g.BigInt(o)}throw new TypeError("Cannot convert "+e+" to a BigInt")}},{key:"toNumber",value:function t(e){var i=e.length;if(0===i)return 0;if(1===i){var _=e.__unsignedDigit(0);return e.sign?-_:_}var n=e.__digit(i-1),o=g.__clz30(n),l=30*i-o;if(1024<l)return e.sign?-Infinity:1/0;var a=l-1,s=n,u=i-1,r=o+3,d=32===r?0:s<<r;d>>>=12;var h=r-12,b=12<=r?0:s<<20+r,m=20+r;for(0<h&&0<u&&(u--,s=e.__digit(u),d|=s>>>30-h,b=s<<h+2,m=h+2);0<m&&0<u;)u--,s=e.__digit(u),b|=30<=m?s<<m-30:s>>>30-m,m-=30;var c=g.__decideRounding(e,m,u,s);if((1===c||0===c&&1==(1&b))&&(b=b+1>>>0,0===b&&(d++,0!=d>>>20&&(d=0,a++,1023<a))))return e.sign?-Infinity:1/0;var v=e.sign?-2147483648:0;return a=a+1023<<20,g.__kBitConversionInts[g.__kBitConversionIntHigh]=v|a|d,g.__kBitConversionInts[g.__kBitConversionIntLow]=b,g.__kBitConversionDouble[0]}},{key:"unaryMinus",value:function t(e){if(0===e.length)return e;var i=e.__copy();return i.sign=!e.sign,i}},{key:"bitwiseNot",value:function t(e){return e.sign?g.__absoluteSubOne(e).__trim():g.__absoluteAddOne(e,true)}},{key:"exponentiate",value:function i(e,t){if(t.sign)throw new RangeError("Exponent must be positive");if(0===t.length)return g.__oneDigit(1,false);if(0===e.length)return e;if(1===e.length&&1===e.__digit(0))return e.sign&&0==(1&t.__digit(0))?g.unaryMinus(e):e;if(1<t.length)throw new RangeError("BigInt too big");var _=t.__unsignedDigit(0);if(1===_)return e;if(_>=g.__kMaxLengthBits)throw new RangeError("BigInt too big");if(1===e.length&&2===e.__digit(0)){var n=1+(0|_/30),o=e.sign&&0!=(1&_),l=new g(n,o);l.__initializeDigits();var a=1<<_%30;return l.__setDigit(n-1,a),l}var s=null,u=e;for(0!=(1&_)&&(s=e),_>>=1;0!==_;_>>=1)u=g.multiply(u,u),0!=(1&_)&&(null===s?s=u:s=g.multiply(s,u));return s}},{key:"multiply",value:function _(e,t){if(0===e.length)return e;if(0===t.length)return t;var n=e.length+t.length;30<=e.__clzmsd()+t.__clzmsd()&&n--;var o=new g(n,e.sign!==t.sign);o.__initializeDigits();for(var l=0;l<e.length;l++)g.__multiplyAccumulate(t,e.__digit(l),o,l);return o.__trim()}},{key:"divide",value:function i(e,t){if(0===t.length)throw new RangeError("Division by zero");if(0>g.__absoluteCompare(e,t))return g.__zero();var _,n=e.sign!==t.sign,o=t.__unsignedDigit(0);if(1===t.length&&32767>=o){if(1===o)return n===e.sign?e:g.unaryMinus(e);_=g.__absoluteDivSmall(e,o,null);}else _=g.__absoluteDivLarge(e,t,true,false);return _.sign=n,_.__trim()}},{key:"remainder",value:function i(e,t){if(0===t.length)throw new RangeError("Division by zero");if(0>g.__absoluteCompare(e,t))return e;var _=t.__unsignedDigit(0);if(1===t.length&&32767>=_){if(1===_)return g.__zero();var n=g.__absoluteModSmall(e,_);return 0===n?g.__zero():g.__oneDigit(n,e.sign)}var i=g.__absoluteDivLarge(e,t,false,true);return i.sign=e.sign,i.__trim()}},{key:"add",value:function i(e,t){var _=e.sign;return _===t.sign?g.__absoluteAdd(e,t,_):0<=g.__absoluteCompare(e,t)?g.__absoluteSub(e,t,_):g.__absoluteSub(t,e,!_)}},{key:"subtract",value:function i(e,t){var _=e.sign;return _===t.sign?0<=g.__absoluteCompare(e,t)?g.__absoluteSub(e,t,_):g.__absoluteSub(t,e,!_):g.__absoluteAdd(e,t,_)}},{key:"leftShift",value:function i(e,t){return 0===t.length||0===e.length?e:t.sign?g.__rightShiftByAbsolute(e,t):g.__leftShiftByAbsolute(e,t)}},{key:"signedRightShift",value:function i(e,t){return 0===t.length||0===e.length?e:t.sign?g.__leftShiftByAbsolute(e,t):g.__rightShiftByAbsolute(e,t)}},{key:"unsignedRightShift",value:function e(){throw new TypeError("BigInts have no unsigned right shift; use >> instead")}},{key:"lessThan",value:function i(e,t){return 0>g.__compareToBigInt(e,t)}},{key:"lessThanOrEqual",value:function i(e,t){return 0>=g.__compareToBigInt(e,t)}},{key:"greaterThan",value:function i(e,t){return 0<g.__compareToBigInt(e,t)}},{key:"greaterThanOrEqual",value:function i(e,t){return 0<=g.__compareToBigInt(e,t)}},{key:"equal",value:function _(e,t){if(e.sign!==t.sign)return  false;if(e.length!==t.length)return  false;for(var n=0;n<e.length;n++)if(e.__digit(n)!==t.__digit(n))return  false;return  true}},{key:"notEqual",value:function i(e,t){return !g.equal(e,t)}},{key:"bitwiseAnd",value:function _(e,t){if(!e.sign&&!t.sign)return g.__absoluteAnd(e,t).__trim();if(e.sign&&t.sign){var n=i(e.length,t.length)+1,o=g.__absoluteSubOne(e,n),l=g.__absoluteSubOne(t);return o=g.__absoluteOr(o,l,o),g.__absoluteAddOne(o,true,o).__trim()}if(e.sign){var a=[t,e];e=a[0],t=a[1];}return g.__absoluteAndNot(e,g.__absoluteSubOne(t)).__trim()}},{key:"bitwiseXor",value:function _(e,t){if(!e.sign&&!t.sign)return g.__absoluteXor(e,t).__trim();if(e.sign&&t.sign){var n=i(e.length,t.length),o=g.__absoluteSubOne(e,n),l=g.__absoluteSubOne(t);return g.__absoluteXor(o,l,o).__trim()}var a=i(e.length,t.length)+1;if(e.sign){var s=[t,e];e=s[0],t=s[1];}var u=g.__absoluteSubOne(t,a);return u=g.__absoluteXor(u,e,u),g.__absoluteAddOne(u,true,u).__trim()}},{key:"bitwiseOr",value:function _(e,t){var n=i(e.length,t.length);if(!e.sign&&!t.sign)return g.__absoluteOr(e,t).__trim();if(e.sign&&t.sign){var o=g.__absoluteSubOne(e,n),l=g.__absoluteSubOne(t);return o=g.__absoluteAnd(o,l,o),g.__absoluteAddOne(o,true,o).__trim()}if(e.sign){var a=[t,e];e=a[0],t=a[1];}var s=g.__absoluteSubOne(t,n);return s=g.__absoluteAndNot(s,e,s),g.__absoluteAddOne(s,true,s).__trim()}},{key:"asIntN",value:function o(e,t){if(0===t.length)return t;if(e=_(e),0>e)throw new RangeError("Invalid value: not (convertible to) a safe integer");if(0===e)return g.__zero();if(e>=g.__kMaxLengthBits)return t;var l=0|(e+29)/30;if(t.length<l)return t;var a=t.__unsignedDigit(l-1),s=1<<(e-1)%30;if(t.length===l&&a<s)return t;var u=(a&s)===s;if(!u)return g.__truncateToNBits(e,t);if(!t.sign)return g.__truncateAndSubFromPowerOfTwo(e,t,true);if(0==(a&s-1)){for(var r=l-2;0<=r;r--)if(0!==t.__digit(r))return g.__truncateAndSubFromPowerOfTwo(e,t,false);return t.length===l&&a===s?t:g.__truncateToNBits(e,t)}return g.__truncateAndSubFromPowerOfTwo(e,t,false)}},{key:"asUintN",value:function i(e,t){if(0===t.length)return t;if(e=_(e),0>e)throw new RangeError("Invalid value: not (convertible to) a safe integer");if(0===e)return g.__zero();if(t.sign){if(e>g.__kMaxLengthBits)throw new RangeError("BigInt too big");return g.__truncateAndSubFromPowerOfTwo(e,t,false)}if(e>=g.__kMaxLengthBits)return t;var o=0|(e+29)/30;if(t.length<o)return t;var l=e%30;if(t.length==o){if(0===l)return t;var a=t.__digit(o-1);if(0==a>>>l)return t}return g.__truncateToNBits(e,t)}},{key:"ADD",value:function i(e,t){if(e=g.__toPrimitive(e),t=g.__toPrimitive(t),"string"==typeof e)return "string"!=typeof t&&(t=t.toString()),e+t;if("string"==typeof t)return e.toString()+t;if(e=g.__toNumeric(e),t=g.__toNumeric(t),g.__isBigInt(e)&&g.__isBigInt(t))return g.add(e,t);if("number"==typeof e&&"number"==typeof t)return e+t;throw new TypeError("Cannot mix BigInt and other types, use explicit conversions")}},{key:"LT",value:function i(e,t){return g.__compare(e,t,0)}},{key:"LE",value:function i(e,t){return g.__compare(e,t,1)}},{key:"GT",value:function i(e,t){return g.__compare(e,t,2)}},{key:"GE",value:function i(e,t){return g.__compare(e,t,3)}},{key:"EQ",value:function i(e,t){for(;true;){if(g.__isBigInt(e))return g.__isBigInt(t)?g.equal(e,t):g.EQ(t,e);if("number"==typeof e){if(g.__isBigInt(t))return g.__equalToNumber(t,e);if("object"!==p(t))return e==t;t=g.__toPrimitive(t);}else if("string"==typeof e){if(g.__isBigInt(t))return e=g.__fromString(e),null!==e&&g.equal(e,t);if("object"!==p(t))return e==t;t=g.__toPrimitive(t);}else if("boolean"==typeof e){if(g.__isBigInt(t))return g.__equalToNumber(t,+e);if("object"!==p(t))return e==t;t=g.__toPrimitive(t);}else if("symbol"===p(e)){if(g.__isBigInt(t))return  false;if("object"!==p(t))return e==t;t=g.__toPrimitive(t);}else if("object"===p(e)){if("object"===p(t)&&t.constructor!==g)return e==t;e=g.__toPrimitive(e);}else return e==t}}},{key:"NE",value:function i(e,t){return !g.EQ(e,t)}},{key:"DataViewGetBigInt64",value:function i(e,t){var _=!!(2<arguments.length&&void 0!==arguments[2])&&arguments[2];return g.asIntN(64,g.DataViewGetBigUint64(e,t,_))}},{key:"DataViewGetBigUint64",value:function i(e,t){var _=!!(2<arguments.length&&void 0!==arguments[2])&&arguments[2],n=_?[4,0]:[0,4],o=f(n,2),a=o[0],s=o[1],l=e.getUint32(t+a,_),u=e.getUint32(t+s,_),r=new g(3,false);return r.__setDigit(0,1073741823&u),r.__setDigit(1,(268435455&l)<<2|u>>>30),r.__setDigit(2,l>>>28),r.__trim()}},{key:"DataViewSetBigInt64",value:function _(e,t,i){var n=!!(3<arguments.length&&void 0!==arguments[3])&&arguments[3];g.DataViewSetBigUint64(e,t,i,n);}},{key:"DataViewSetBigUint64",value:function _(e,t,i){var n=!!(3<arguments.length&&void 0!==arguments[3])&&arguments[3];i=g.asUintN(64,i);var o=0,a=0;if(0<i.length&&(a=i.__digit(0),1<i.length)){var s=i.__digit(1);a|=s<<30,o=s>>>2,2<i.length&&(o|=i.__digit(2)<<28);}var u=n?[4,0]:[0,4],r=f(u,2),d=r[0],h=r[1];e.setUint32(t+d,o,n),e.setUint32(t+h,a,n);}},{key:"__zero",value:function e(){return new g(0,false)}},{key:"__oneDigit",value:function i(e,t){var _=new g(1,t);return _.__setDigit(0,e),_}},{key:"__decideRounding",value:function n(e,t,i,_){if(0<t)return  -1;var o;if(0>t)o=-t-1;else {if(0===i)return  -1;i--,_=e.__digit(i),o=29;}var l=1<<o;if(0==(_&l))return  -1;if(l-=1,0!=(_&l))return 1;for(;0<i;)if(i--,0!==e.__digit(i))return 1;return 0}},{key:"__fromDouble",value:function t(e){var i=0>e;g.__kBitConversionDouble[0]=e;var _,n=2047&g.__kBitConversionInts[g.__kBitConversionIntHigh]>>>20,o=n-1023,l=(0|o/30)+1,a=new g(l,i),s=1048576,u=1048575&g.__kBitConversionInts[g.__kBitConversionIntHigh]|s,r=g.__kBitConversionInts[g.__kBitConversionIntLow],d=20,h=o%30,b=0;if(h<d){var m=d-h;b=m+32,_=u>>>m,u=u<<32-m|r>>>m,r<<=32-m;}else if(h===d)b=32,_=u,u=r,r=0;else {var c=h-d;b=32-c,_=u<<c|r>>>32-c,u=r<<c,r=0;}a.__setDigit(l-1,_);for(var v=l-2;0<=v;v--)0<b?(b-=30,_=u>>>2,u=u<<30|r>>>2,r<<=30):_=0,a.__setDigit(v,_);return a.__trim()}},{key:"__isWhitespace",value:function t(e){return !!(13>=e&&9<=e)||(159>=e?32==e:131071>=e?160==e||5760==e:196607>=e?(e&=131071,10>=e||40==e||41==e||47==e||95==e||4096==e):65279==e)}},{key:"__fromString",value:function t(e){var i=1<arguments.length&&void 0!==arguments[1]?arguments[1]:0,_=0,n=e.length,o=0;if(o===n)return g.__zero();for(var l=e.charCodeAt(o);g.__isWhitespace(l);){if(++o===n)return g.__zero();l=e.charCodeAt(o);}if(43===l){if(++o===n)return null;l=e.charCodeAt(o),_=1;}else if(45===l){if(++o===n)return null;l=e.charCodeAt(o),_=-1;}if(0===i){if(i=10,48===l){if(++o===n)return g.__zero();if(l=e.charCodeAt(o),88===l||120===l){if(i=16,++o===n)return null;l=e.charCodeAt(o);}else if(79===l||111===l){if(i=8,++o===n)return null;l=e.charCodeAt(o);}else if(66===l||98===l){if(i=2,++o===n)return null;l=e.charCodeAt(o);}}}else if(16===i&&48===l){if(++o===n)return g.__zero();if(l=e.charCodeAt(o),88===l||120===l){if(++o===n)return null;l=e.charCodeAt(o);}}if(0!==_&&10!==i)return null;for(;48===l;){if(++o===n)return g.__zero();l=e.charCodeAt(o);}var a=n-o,s=g.__kMaxBitsPerChar[i],u=g.__kBitsPerCharTableMultiplier-1;if(a>1073741824/s)return null;var r=s*a+u>>>g.__kBitsPerCharTableShift,h=0|(r+29)/30,b=new g(h,false),c=10>i?i:10,v=10<i?i-10:0;if(0==(i&i-1)){s>>=g.__kBitsPerCharTableShift;var y=[],f=[],k=false;do{for(var D,p=0,B=0;true;){if(D=void 0,l-48>>>0<c)D=l-48;else if((32|l)-97>>>0<v)D=(32|l)-87;else {k=true;break}if(B+=s,p=p<<s|D,++o===n){k=true;break}if(l=e.charCodeAt(o),30<B+s)break}y.push(p),f.push(B);}while(!k);g.__fillFromParts(b,y,f);}else {b.__initializeDigits();var S=false,C=0;do{for(var I,A=0,T=1;true;){if(I=void 0,l-48>>>0<c)I=l-48;else if((32|l)-97>>>0<v)I=(32|l)-87;else {S=true;break}var P=T*i;if(1073741823<P)break;if(T=P,A=A*i+I,C++,++o===n){S=true;break}l=e.charCodeAt(o);}u=30*g.__kBitsPerCharTableMultiplier-1;var O=0|(s*C+u>>>g.__kBitsPerCharTableShift)/30;b.__inplaceMultiplyAdd(T,A,O);}while(!S)}if(o!==n){if(!g.__isWhitespace(l))return null;for(o++;o<n;o++)if(l=e.charCodeAt(o),!g.__isWhitespace(l))return null}return b.sign=-1===_,b.__trim()}},{key:"__fillFromParts",value:function n(e,t,_){for(var o=0,l=0,g=0,a=t.length-1;0<=a;a--){var s=t[a],u=_[a];l|=s<<g,g+=u,30===g?(e.__setDigit(o++,l),g=0,l=0):30<g&&(e.__setDigit(o++,1073741823&l),g-=30,l=s>>>u-g);}if(0!==l){if(o>=e.length)throw new Error("implementation bug");e.__setDigit(o++,l);}for(;o<e.length;o++)e.__setDigit(o,0);}},{key:"__toStringBasePowerOfTwo",value:function _(e,t){var n=e.length,o=t-1;o=(85&o>>>1)+(85&o),o=(51&o>>>2)+(51&o),o=(15&o>>>4)+(15&o);var l=o,a=t-1,s=e.__digit(n-1),u=g.__clz30(s),r=30*n-u,d=0|(r+l-1)/l;if(e.sign&&d++,268435456<d)throw new Error("string too long");for(var h=Array(d),b=d-1,m=0,c=0,v=0;v<n-1;v++){var y=e.__digit(v),f=(m|y<<c)&a;h[b--]=g.__kConversionChars[f];var k=l-c;for(m=y>>>k,c=30-k;c>=l;)h[b--]=g.__kConversionChars[m&a],m>>>=l,c-=l;}var D=(m|s<<c)&a;for(h[b--]=g.__kConversionChars[D],m=s>>>l-c;0!==m;)h[b--]=g.__kConversionChars[m&a],m>>>=l;if(e.sign&&(h[b--]="-"),-1!==b)throw new Error("implementation bug");return h.join("")}},{key:"__toStringGeneric",value:function n(e,t,_){var o=e.length;if(0===o)return "";if(1===o){var l=e.__unsignedDigit(0).toString(t);return  false===_&&e.sign&&(l="-"+l),l}var a=30*o-g.__clz30(e.__digit(o-1)),s=g.__kMaxBitsPerChar[t],u=s-1,r=a*g.__kBitsPerCharTableMultiplier;r+=u-1,r=0|r/u;var d,h,b=r+1>>1,m=g.exponentiate(g.__oneDigit(t,false),g.__oneDigit(b,false)),c=m.__unsignedDigit(0);if(1===m.length&&32767>=c){d=new g(e.length,false),d.__initializeDigits();for(var v,y=0,f=2*e.length-1;0<=f;f--)v=y<<15|e.__halfDigit(f),d.__setHalfDigit(f,0|v/c),y=0|v%c;h=y.toString(t);}else {var k=g.__absoluteDivLarge(e,m,true,true);d=k.quotient;var D=k.remainder.__trim();h=g.__toStringGeneric(D,t,true);}d.__trim();for(var p=g.__toStringGeneric(d,t,true);h.length<b;)h="0"+h;return  false===_&&e.sign&&(p="-"+p),p+h}},{key:"__unequalSign",value:function t(e){return e?-1:1}},{key:"__absoluteGreater",value:function t(e){return e?-1:1}},{key:"__absoluteLess",value:function t(e){return e?1:-1}},{key:"__compareToBigInt",value:function i(e,t){var _=e.sign;if(_!==t.sign)return g.__unequalSign(_);var n=g.__absoluteCompare(e,t);return 0<n?g.__absoluteGreater(_):0>n?g.__absoluteLess(_):0}},{key:"__compareToNumber",value:function _(e,i){if(g.__isOneDigitInt(i)){var n=e.sign,o=0>i;if(n!==o)return g.__unequalSign(n);if(0===e.length){if(o)throw new Error("implementation bug");return 0===i?0:-1}if(1<e.length)return g.__absoluteGreater(n);var l=t(i),a=e.__unsignedDigit(0);return a>l?g.__absoluteGreater(n):a<l?g.__absoluteLess(n):0}return g.__compareToDouble(e,i)}},{key:"__compareToDouble",value:function i(e,t){if(t!==t)return t;if(t===1/0)return  -1;if(t===-Infinity)return 1;var _=e.sign,n=0>t;if(_!==n)return g.__unequalSign(_);if(0===t)throw new Error("implementation bug: should be handled elsewhere");if(0===e.length)return  -1;g.__kBitConversionDouble[0]=t;var o=2047&g.__kBitConversionInts[g.__kBitConversionIntHigh]>>>20;if(2047==o)throw new Error("implementation bug: handled elsewhere");var l=o-1023;if(0>l)return g.__absoluteGreater(_);var a=e.length,s=e.__digit(a-1),u=g.__clz30(s),r=30*a-u,d=l+1;if(r<d)return g.__absoluteLess(_);if(r>d)return g.__absoluteGreater(_);var b=1048576|1048575&g.__kBitConversionInts[g.__kBitConversionIntHigh],m=g.__kBitConversionInts[g.__kBitConversionIntLow],c=20,v=29-u;if(v!==(0|(r-1)%30))throw new Error("implementation bug");var y,f=0;if(v<c){var k=c-v;f=k+32,y=b>>>k,b=b<<32-k|m>>>k,m<<=32-k;}else if(v===c)f=32,y=b,b=m,m=0;else {var D=v-c;f=32-D,y=b<<D|m>>>32-D,b=m<<D,m=0;}if(s>>>=0,y>>>=0,s>y)return g.__absoluteGreater(_);if(s<y)return g.__absoluteLess(_);for(var p=a-2;0<=p;p--){0<f?(f-=30,y=b>>>2,b=b<<30|m>>>2,m<<=30):y=0;var B=e.__unsignedDigit(p);if(B>y)return g.__absoluteGreater(_);if(B<y)return g.__absoluteLess(_)}if(0!==b||0!==m){if(0===f)throw new Error("implementation bug");return g.__absoluteLess(_)}return 0}},{key:"__equalToNumber",value:function _(e,i){return g.__isOneDigitInt(i)?0===i?0===e.length:1===e.length&&e.sign===0>i&&e.__unsignedDigit(0)===t(i):0===g.__compareToDouble(e,i)}},{key:"__comparisonResultToBool",value:function i(e,t){return 0===t?0>e:1===t?0>=e:2===t?0<e:3===t?0<=e:void 0}},{key:"__compare",value:function _(e,t,i){if(e=g.__toPrimitive(e),t=g.__toPrimitive(t),"string"==typeof e&&"string"==typeof t)switch(i){case 0:return e<t;case 1:return e<=t;case 2:return e>t;case 3:return e>=t}if(g.__isBigInt(e)&&"string"==typeof t)return t=g.__fromString(t),null!==t&&g.__comparisonResultToBool(g.__compareToBigInt(e,t),i);if("string"==typeof e&&g.__isBigInt(t))return e=g.__fromString(e),null!==e&&g.__comparisonResultToBool(g.__compareToBigInt(e,t),i);if(e=g.__toNumeric(e),t=g.__toNumeric(t),g.__isBigInt(e)){if(g.__isBigInt(t))return g.__comparisonResultToBool(g.__compareToBigInt(e,t),i);if("number"!=typeof t)throw new Error("implementation bug");return g.__comparisonResultToBool(g.__compareToNumber(e,t),i)}if("number"!=typeof e)throw new Error("implementation bug");if(g.__isBigInt(t))return g.__comparisonResultToBool(g.__compareToNumber(t,e),2^i);if("number"!=typeof t)throw new Error("implementation bug");return 0===i?e<t:1===i?e<=t:2===i?e>t:3===i?e>=t:void 0}},{key:"__absoluteAdd",value:function n(e,t,_){if(e.length<t.length)return g.__absoluteAdd(t,e,_);if(0===e.length)return e;if(0===t.length)return e.sign===_?e:g.unaryMinus(e);var o=e.length;(0===e.__clzmsd()||t.length===e.length&&0===t.__clzmsd())&&o++;for(var l,a=new g(o,_),s=0,u=0;u<t.length;u++)l=e.__digit(u)+t.__digit(u)+s,s=l>>>30,a.__setDigit(u,1073741823&l);for(;u<e.length;u++){var d=e.__digit(u)+s;s=d>>>30,a.__setDigit(u,1073741823&d);}return u<a.length&&a.__setDigit(u,s),a.__trim()}},{key:"__absoluteSub",value:function n(e,t,_){if(0===e.length)return e;if(0===t.length)return e.sign===_?e:g.unaryMinus(e);for(var o,l=new g(e.length,_),a=0,s=0;s<t.length;s++)o=e.__digit(s)-t.__digit(s)-a,a=1&o>>>30,l.__setDigit(s,1073741823&o);for(;s<e.length;s++){var u=e.__digit(s)-a;a=1&u>>>30,l.__setDigit(s,1073741823&u);}return l.__trim()}},{key:"__absoluteAddOne",value:function _(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null,o=e.length;null===n?n=new g(o,t):n.sign=t;for(var l,a=1,s=0;s<o;s++)l=e.__digit(s)+a,a=l>>>30,n.__setDigit(s,1073741823&l);return 0!==a&&n.__setDigitGrow(o,1),n}},{key:"__absoluteSubOne",value:function _(e,t){var n=e.length;t=t||n;for(var o,l=new g(t,false),a=1,s=0;s<n;s++)o=e.__digit(s)-a,a=1&o>>>30,l.__setDigit(s,1073741823&o);if(0!==a)throw new Error("implementation bug");for(var u=n;u<t;u++)l.__setDigit(u,0);return l}},{key:"__absoluteAnd",value:function _(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null,o=e.length,l=t.length,a=l;if(o<l){a=o;var s=e,u=o;e=t,o=l,t=s,l=u;}var r=a;null===n?n=new g(r,false):r=n.length;for(var d=0;d<a;d++)n.__setDigit(d,e.__digit(d)&t.__digit(d));for(;d<r;d++)n.__setDigit(d,0);return n}},{key:"__absoluteAndNot",value:function _(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null,o=e.length,l=t.length,a=l;o<l&&(a=o);var s=o;null===n?n=new g(s,false):s=n.length;for(var u=0;u<a;u++)n.__setDigit(u,e.__digit(u)&~t.__digit(u));for(;u<o;u++)n.__setDigit(u,e.__digit(u));for(;u<s;u++)n.__setDigit(u,0);return n}},{key:"__absoluteOr",value:function _(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null,o=e.length,l=t.length,a=l;if(o<l){a=o;var s=e,u=o;e=t,o=l,t=s,l=u;}var r=o;null===n?n=new g(r,false):r=n.length;for(var d=0;d<a;d++)n.__setDigit(d,e.__digit(d)|t.__digit(d));for(;d<o;d++)n.__setDigit(d,e.__digit(d));for(;d<r;d++)n.__setDigit(d,0);return n}},{key:"__absoluteXor",value:function _(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null,o=e.length,l=t.length,a=l;if(o<l){a=o;var s=e,u=o;e=t,o=l,t=s,l=u;}var r=o;null===n?n=new g(r,false):r=n.length;for(var d=0;d<a;d++)n.__setDigit(d,e.__digit(d)^t.__digit(d));for(;d<o;d++)n.__setDigit(d,e.__digit(d));for(;d<r;d++)n.__setDigit(d,0);return n}},{key:"__absoluteCompare",value:function _(e,t){var n=e.length-t.length;if(0!=n)return n;for(var o=e.length-1;0<=o&&e.__digit(o)===t.__digit(o);)o--;return 0>o?0:e.__unsignedDigit(o)>t.__unsignedDigit(o)?1:-1}},{key:"__multiplyAccumulate",value:function o(e,t,_,n){if(0!==t){for(var l=32767&t,a=t>>>15,s=0,u=0,r=0;r<e.length;r++,n++){var d=_.__digit(n),h=e.__digit(r),b=32767&h,m=h>>>15,c=g.__imul(b,l),v=g.__imul(b,a),y=g.__imul(m,l),f=g.__imul(m,a);d+=u+c+s,s=d>>>30,d&=1073741823,d+=((32767&v)<<15)+((32767&y)<<15),s+=d>>>30,u=f+(v>>>15)+(y>>>15),_.__setDigit(n,1073741823&d);}for(;0!==s||0!==u;n++){var k=_.__digit(n);k+=s+u,u=0,s=k>>>30,_.__setDigit(n,1073741823&k);}}}},{key:"__internalMultiplyAdd",value:function a(e,t,_,o,l){for(var s=_,u=0,d=0;d<o;d++){var h=e.__digit(d),b=g.__imul(32767&h,t),m=g.__imul(h>>>15,t),c=b+((32767&m)<<15)+u+s;s=c>>>30,u=m>>>15,l.__setDigit(d,1073741823&c);}if(l.length>o)for(l.__setDigit(o++,s+u);o<l.length;)l.__setDigit(o++,0);else if(0!==s+u)throw new Error("implementation bug")}},{key:"__absoluteDivSmall",value:function _(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;null===n&&(n=new g(e.length,false));for(var o=0,l=2*e.length-1;0<=l;l-=2){var a=(o<<15|e.__halfDigit(l))>>>0,s=0|a/t;o=0|a%t,a=(o<<15|e.__halfDigit(l-1))>>>0;var u=0|a/t;o=0|a%t,n.__setDigit(l>>>1,s<<15|u);}return n}},{key:"__absoluteModSmall",value:function _(e,t){for(var n,o=0,l=2*e.length-1;0<=l;l--)n=(o<<15|e.__halfDigit(l))>>>0,o=0|n%t;return o}},{key:"__absoluteDivLarge",value:function o(e,t,i,_){var l=t.__halfDigitLength(),n=t.length,a=e.__halfDigitLength()-l,s=null;i&&(s=new g(a+2>>>1,false),s.__initializeDigits());var r=new g(l+2>>>1,false);r.__initializeDigits();var d=g.__clz15(t.__halfDigit(l-1));0<d&&(t=g.__specialLeftShift(t,d,0));for(var h=g.__specialLeftShift(e,d,1),u=t.__halfDigit(l-1),b=0,m=a;0<=m;m--){var v=32767,y=h.__halfDigit(m+l);if(y!==u){var f=(y<<15|h.__halfDigit(m+l-1))>>>0;v=0|f/u;for(var k=0|f%u,D=t.__halfDigit(l-2),p=h.__halfDigit(m+l-2);g.__imul(v,D)>>>0>(k<<16|p)>>>0&&(v--,k+=u,!(32767<k)););}g.__internalMultiplyAdd(t,v,0,n,r);var B=h.__inplaceSub(r,m,l+1);0!==B&&(B=h.__inplaceAdd(t,m,l),h.__setHalfDigit(m+l,32767&h.__halfDigit(m+l)+B),v--),i&&(1&m?b=v<<15:s.__setDigit(m>>>1,b|v));}if(_)return h.__inplaceRightShift(d),i?{quotient:s,remainder:h}:h;if(i)return s;throw new Error("unreachable")}},{key:"__clz15",value:function t(e){return g.__clz30(e)-15}},{key:"__specialLeftShift",value:function o(e,t,_){var l=e.length,n=l+_,a=new g(n,false);if(0===t){for(var s=0;s<l;s++)a.__setDigit(s,e.__digit(s));return 0<_&&a.__setDigit(l,0),a}for(var u,r=0,h=0;h<l;h++)u=e.__digit(h),a.__setDigit(h,1073741823&u<<t|r),r=u>>>30-t;return 0<_&&a.__setDigit(l,r),a}},{key:"__leftShiftByAbsolute",value:function _(e,t){var n=g.__toShiftAmount(t);if(0>n)throw new RangeError("BigInt too big");var o=0|n/30,l=n%30,a=e.length,s=0!==l&&0!=e.__digit(a-1)>>>30-l,u=a+o+(s?1:0),r=new g(u,e.sign);if(0===l){for(var h=0;h<o;h++)r.__setDigit(h,0);for(;h<u;h++)r.__setDigit(h,e.__digit(h-o));}else {for(var b=0,m=0;m<o;m++)r.__setDigit(m,0);for(var c,v=0;v<a;v++)c=e.__digit(v),r.__setDigit(v+o,1073741823&c<<l|b),b=c>>>30-l;if(s)r.__setDigit(a+o,b);else if(0!==b)throw new Error("implementation bug")}return r.__trim()}},{key:"__rightShiftByAbsolute",value:function _(e,t){var n=e.length,o=e.sign,l=g.__toShiftAmount(t);if(0>l)return g.__rightShiftByMaximum(o);var a=0|l/30,s=l%30,u=n-a;if(0>=u)return g.__rightShiftByMaximum(o);var r=false;if(o){var h=(1<<s)-1;if(0!=(e.__digit(a)&h))r=true;else for(var b=0;b<a;b++)if(0!==e.__digit(b)){r=true;break}}if(r&&0===s){var m=e.__digit(n-1),c=0==~m;c&&u++;}var v=new g(u,o);if(0===s){v.__setDigit(u-1,0);for(var y=a;y<n;y++)v.__setDigit(y-a,e.__digit(y));}else {for(var f,k=e.__digit(a)>>>s,D=n-a-1,p=0;p<D;p++)f=e.__digit(p+a+1),v.__setDigit(p,1073741823&f<<30-s|k),k=f>>>s;v.__setDigit(D,k);}return r&&(v=g.__absoluteAddOne(v,true,v)),v.__trim()}},{key:"__rightShiftByMaximum",value:function t(e){return e?g.__oneDigit(1,true):g.__zero()}},{key:"__toShiftAmount",value:function t(e){if(1<e.length)return  -1;var i=e.__unsignedDigit(0);return i>g.__kMaxLengthBits?-1:i}},{key:"__toPrimitive",value:function t(e){var i=1<arguments.length&&void 0!==arguments[1]?arguments[1]:"default";if("object"!==p(e))return e;if(e.constructor===g)return e;if("undefined"!=typeof Symbol&&"symbol"===p(Symbol.toPrimitive)&&e[Symbol.toPrimitive]){var _=e[Symbol.toPrimitive](i);if("object"!==p(_))return _;throw new TypeError("Cannot convert object to primitive value")}var n=e.valueOf;if(n){var o=n.call(e);if("object"!==p(o))return o}var l=e.toString;if(l){var a=l.call(e);if("object"!==p(a))return a}throw new TypeError("Cannot convert object to primitive value")}},{key:"__toNumeric",value:function t(e){return g.__isBigInt(e)?e:+e}},{key:"__isBigInt",value:function t(e){return "object"===p(e)&&null!==e&&e.constructor===g}},{key:"__truncateToNBits",value:function _(e,t){for(var n=0|(e+29)/30,o=new g(n,t.sign),l=n-1,a=0;a<l;a++)o.__setDigit(a,t.__digit(a));var s=t.__digit(l);if(0!=e%30){var u=32-e%30;s=s<<u>>>u;}return o.__setDigit(l,s),o.__trim()}},{key:"__truncateAndSubFromPowerOfTwo",value:function n(e,t,_){for(var o=Math.min,l,a=0|(e+29)/30,s=new g(a,_),u=0,d=a-1,h=0,b=o(d,t.length);u<b;u++)l=0-t.__digit(u)-h,h=1&l>>>30,s.__setDigit(u,1073741823&l);for(;u<d;u++)s.__setDigit(u,0|1073741823&-h);var m,c=d<t.length?t.__digit(d):0,v=e%30;if(0===v)m=0-c-h,m&=1073741823;else {var y=32-v;c=c<<y>>>y;var f=1<<32-y;m=f-c-h,m&=f-1;}return s.__setDigit(d,m),s.__trim()}},{key:"__digitPow",value:function i(e,t){for(var _=1;0<t;)1&t&&(_*=e),t>>>=1,e*=e;return _}},{key:"__detectBigEndian",value:function e(){return g.__kBitConversionDouble[0]=-0,0!==g.__kBitConversionInts[0]}},{key:"__isOneDigitInt",value:function t(e){return (1073741823&e)===e}}])}(S(Array));return C.__kMaxLength=33554432,C.__kMaxLengthBits=C.__kMaxLength<<5,C.__kMaxBitsPerChar=[0,0,32,51,64,75,83,90,96,102,107,111,115,119,122,126,128,131,134,136,139,141,143,145,147,149,151,153,154,156,158,159,160,162,163,165,166],C.__kBitsPerCharTableShift=5,C.__kBitsPerCharTableMultiplier=1<<C.__kBitsPerCharTableShift,C.__kConversionChars=["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],C.__kBitConversionBuffer=new ArrayBuffer(8),C.__kBitConversionDouble=new Float64Array(C.__kBitConversionBuffer),C.__kBitConversionInts=new Int32Array(C.__kBitConversionBuffer),C.__kBitConversionIntHigh=C.__detectBigEndian()?0:1,C.__kBitConversionIntLow=C.__detectBigEndian()?1:0,C.__clz30=t?function(e){return t(e)-2}:function(e){var t=Math.LN2,i=Math.log;return 0===e?30:0|29-(0|i(e>>>0)/t)},C.__imul=e||function(e,t){return 0|e*t},C});
	
} (jsbiUmd));

var jsbiUmdExports = jsbiUmd.exports;
var e = /*@__PURE__*/getDefaultExportFromCjs(jsbiUmdExports);

const t=e.BigInt(0),n=e.BigInt(1),r=e.BigInt(2),o=e.BigInt(10),i=e.BigInt(24),a=e.BigInt(60),s=e.BigInt(1e3),c=e.BigInt(1e6),d=e.BigInt(1e9),h=e.multiply(e.BigInt(3600),d),u=e.multiply(a,d),l=e.multiply(h,i);function m(t){return "bigint"==typeof t?e.BigInt(t.toString(10)):t}function f(n){return e.equal(e.remainder(n,r),t)}function y(n){return e.lessThan(n,t)?e.unaryMinus(n):n}function p(t,n){return e.lessThan(t,n)?-1:e.greaterThan(t,n)?1:0}function g(t,n){return {quotient:e.divide(t,n),remainder:e.remainder(t,n)}}var w,v;const b="slot-epochNanoSeconds",D="slot-iso-date",T="slot-iso-date-time",M="slot-time",E="slot-calendar",I="slot-date-brand",C="slot-year-month-brand",O="slot-month-day-brand",$="slot-time-zone",Y="slot-years",R="slot-months",S="slot-weeks",j="slot-days",k="slot-hours",N="slot-minutes",x="slot-seconds",L$1="slot-milliseconds",P="slot-microseconds",U="slot-nanoseconds",B="date",Z="ym",F="md",H="time",z="datetime",A="instant",q="original",W="timezone-canonical",_="timezone-original",J="calendar-id",G="locale",K="options",V=new WeakMap,X=Symbol.for("@@Temporal__GetSlots");(w=globalThis)[X]||(w[X]=function(e){return V.get(e)});const Q=globalThis[X],ee=Symbol.for("@@Temporal__CreateSlots");(v=globalThis)[ee]||(v[ee]=function(e){V.set(e,Object.create(null));});const te=globalThis[ee];function ne(e,...t){if(!e||"object"!=typeof e)return  false;const n=Q(e);return !!n&&t.every((e=>e in n))}function re(e,t){const n=Q(e)?.[t];if(void 0===n)throw new TypeError(`Missing internal slot ${t}`);return n}function oe(e,t,n){const r=Q(e);if(void 0===r)throw new TypeError("Missing slots for the given container");if(r[t])throw new TypeError(`${t} already has set`);r[t]=n;}const ie={};function ae(e,t){Object.defineProperty(e.prototype,Symbol.toStringTag,{value:t,writable:false,enumerable:false,configurable:true});const n=Object.getOwnPropertyNames(e);for(let t=0;t<n.length;t++){const r=n[t],o=Object.getOwnPropertyDescriptor(e,r);o.configurable&&o.enumerable&&(o.enumerable=false,Object.defineProperty(e,r,o));}const r=Object.getOwnPropertyNames(e.prototype);for(let t=0;t<r.length;t++){const n=r[t],o=Object.getOwnPropertyDescriptor(e.prototype,n);o.configurable&&o.enumerable&&(o.enumerable=false,Object.defineProperty(e.prototype,n,o));}se(t,e),se(`${t}.prototype`,e.prototype);}function se(e,t){const n=`%${e}%`;if(void 0!==ie[n])throw new Error(`intrinsic ${e} already exists`);ie[n]=t;}function ce(e){return ie[e]}function de(e,t){let n=e;if(0===n)return {div:n,mod:n};const r=Math.sign(n);n=Math.abs(n);const o=Math.trunc(1+Math.log10(n));if(t>=o)return {div:0*r,mod:r*n};if(0===t)return {div:r*n,mod:0*r};const i=n.toPrecision(o);return {div:r*Number.parseInt(i.slice(0,o-t),10),mod:r*Number.parseInt(i.slice(o-t),10)}}function he(e,t,n){let r=e,o=n;if(0===r)return o;const i=Math.sign(r)||Math.sign(o);r=Math.abs(r),o=Math.abs(o);const a=r.toPrecision(Math.trunc(1+Math.log10(r)));if(0===o)return i*Number.parseInt(a+"0".repeat(t),10);const s=a+o.toPrecision(Math.trunc(1+Math.log10(o))).padStart(t,"0");return i*Number.parseInt(s,10)}function ue(e,t){const n="negative"===t;switch(e){case "ceil":return n?"zero":"infinity";case "floor":return n?"infinity":"zero";case "expand":return "infinity";case "trunc":return "zero";case "halfCeil":return n?"half-zero":"half-infinity";case "halfFloor":return n?"half-infinity":"half-zero";case "halfExpand":return "half-infinity";case "halfTrunc":return "half-zero";case "halfEven":return "half-even"}}function le(e,t,n,r,o){return "zero"===o?e:"infinity"===o?t:n<0?e:n>0?t:"half-zero"===o?e:"half-infinity"===o?t:r?e:t}class TimeDuration{constructor(t){this.totalNs=m(t),this.sec=e.toNumber(e.divide(this.totalNs,d)),this.subsec=e.toNumber(e.remainder(this.totalNs,d));}static validateNew(t,n){if(e.greaterThan(y(t),TimeDuration.MAX))throw new RangeError(`${n} of duration time units cannot exceed ${TimeDuration.MAX} s`);return new TimeDuration(t)}static fromEpochNsDiff(t,n){const r=e.subtract(m(t),m(n));return new TimeDuration(r)}static fromComponents(t,n,r,o,i,a){const l=e.add(e.add(e.add(e.add(e.add(e.BigInt(a),e.multiply(e.BigInt(i),s)),e.multiply(e.BigInt(o),c)),e.multiply(e.BigInt(r),d)),e.multiply(e.BigInt(n),u)),e.multiply(e.BigInt(t),h));return TimeDuration.validateNew(l,"total")}abs(){return new TimeDuration(y(this.totalNs))}add(t){return TimeDuration.validateNew(e.add(this.totalNs,t.totalNs),"sum")}add24HourDays(t){return TimeDuration.validateNew(e.add(this.totalNs,e.multiply(e.BigInt(t),l)),"sum")}addToEpochNs(t){return e.add(m(t),this.totalNs)}cmp(e){return p(this.totalNs,e.totalNs)}divmod(t){const{quotient:n,remainder:r}=g(this.totalNs,e.BigInt(t));return {quotient:e.toNumber(n),remainder:new TimeDuration(r)}}fdiv(n){const r=m(n),i=e.BigInt(r);let{quotient:a,remainder:s}=g(this.totalNs,i);const c=[];let d;const h=(e.lessThan(this.totalNs,t)?-1:1)*Math.sign(e.toNumber(r));for(;!e.equal(s,t)&&c.length<50;)s=e.multiply(s,o),({quotient:d,remainder:s}=g(s,i)),c.push(Math.abs(e.toNumber(d)));return h*Number(y(a).toString()+"."+c.join(""))}isZero(){return e.equal(this.totalNs,t)}round(o,i){const a=m(o);if(e.equal(a,n))return this;const{quotient:s,remainder:c}=g(this.totalNs,a),d=e.lessThan(this.totalNs,t)?"negative":"positive",h=e.multiply(y(s),a),u=e.add(h,a),l=p(y(e.multiply(c,r)),a),w=ue(i,d),v=e.equal(y(this.totalNs),h)?h:le(h,u,l,f(s),w),b="positive"===d?v:e.unaryMinus(v);return TimeDuration.validateNew(b,"rounding")}sign(){return this.cmp(new TimeDuration(t))}subtract(t){return TimeDuration.validateNew(e.subtract(this.totalNs,t.totalNs),"difference")}}TimeDuration.MAX=e.BigInt("9007199254740991999999999"),TimeDuration.ZERO=new TimeDuration(t);const me=/[A-Za-z._][A-Za-z._0-9+-]*/,fe=new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${me.source})(?:\\/(?:${me.source}))*)`),ye=/(?:[+-]\d{6}|\d{4})/,pe=/(?:0[1-9]|1[0-2])/,ge=/(?:0[1-9]|[12]\d|3[01])/,we=new RegExp(`(${ye.source})(?:-(${pe.source})-(${ge.source})|(${pe.source})(${ge.source}))`),ve=/(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/,be=/((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/,De=new RegExp(`([zZ])|${be.source}?`),Te=/\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g,Me=new RegExp([`^${we.source}`,`(?:(?:[tT]|\\s+)${ve.source}(?:${De.source})?)?`,`(?:\\[!?(${fe.source})\\])?`,`((?:${Te.source})*)$`].join("")),Ee=new RegExp([`^[tT]?${ve.source}`,`(?:${De.source})?`,`(?:\\[!?${fe.source}\\])?`,`((?:${Te.source})*)$`].join("")),Ie=new RegExp(`^(${ye.source})-?(${pe.source})(?:\\[!?${fe.source}\\])?((?:${Te.source})*)$`),Ce=new RegExp(`^(?:--)?(${pe.source})-?(${ge.source})(?:\\[!?${fe.source}\\])?((?:${Te.source})*)$`),Oe=/(\d+)(?:[.,](\d{1,9}))?/,$e=new RegExp(`(?:${Oe.source}H)?(?:${Oe.source}M)?(?:${Oe.source}S)?`),Ye=new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${$e.source})?$`,"i"),Re=864e5,Se=1e6*Re,je=6e10,ke=1e8*Re,Ne=xo(ke),xe=e.unaryMinus(Ne),Le=e.add(e.subtract(xe,l),n),Pe=e.subtract(e.add(Ne,l),n),Ue=146097*Re,Be=-271821,Ze=275760,Fe=Date.UTC(1847,0,1),He=["iso8601","hebrew","islamic","islamic-umalqura","islamic-tbla","islamic-civil","islamic-rgsa","islamicc","persian","ethiopic","ethioaa","ethiopic-amete-alem","coptic","chinese","dangi","roc","indian","buddhist","japanese","gregory"],ze=new Set(["ACT","AET","AGT","ART","AST","BET","BST","CAT","CNT","CST","CTT","EAT","ECT","IET","IST","JST","MIT","NET","NST","PLT","PNT","PRT","PST","SST","VST"]);function Ae(e){return "object"==typeof e&&null!==e||"function"==typeof e}function qe(e){if("bigint"==typeof e)throw new TypeError("Cannot convert BigInt to number");return Number(e)}function We(e){if("symbol"==typeof e)throw new TypeError("Cannot convert a Symbol value to a String");return String(e)}function _e(e){const t=qe(e);if(0===t)return 0;if(Number.isNaN(t)||t===1/0||t===-1/0)throw new RangeError("invalid number value");const n=Math.trunc(t);return 0===n?0:n}function Je(e,t){const n=_e(e);if(n<=0){if(void 0!==t)throw new RangeError(`property '${t}' cannot be a a number less than one`);throw new RangeError("Cannot convert a number less than one to a positive integer")}return n}function Ge(e){const t=qe(e);if(Number.isNaN(t))throw new RangeError("not a number");if(t===1/0||t===-1/0)throw new RangeError("infinity is out of range");if(!function(e){if("number"!=typeof e||Number.isNaN(e)||e===1/0||e===-1/0)return  false;const t=Math.abs(e);return Math.floor(t)===t}(t))throw new RangeError(`unsupported fractional value ${e}`);return 0===t?0:t}function Ke(e,t){return String(e).padStart(t,"0")}function Ve(e){if("string"!=typeof e)throw new TypeError(`expected a string, not ${String(e)}`);return e}function Xe(e,t){if(Ae(e)){const t=e?.toString();if("string"==typeof t||"number"==typeof t)return t;throw new TypeError("Cannot convert object to primitive value")}return e}const Qe=["era","eraYear","year","month","monthCode","day","hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],et={era:We,eraYear:_e,year:_e,month:Je,monthCode:function(e){const t=Ve(Xe(e));if(t.length<3||t.length>4||"M"!==t[0]||-1==="0123456789".indexOf(t[1])||-1==="0123456789".indexOf(t[2])||t[1]+t[2]==="00"&&"L"!==t[3]||"L"!==t[3]&&void 0!==t[3])throw new RangeError(`bad month code ${t}; must match M01-M99 or M00L-M99L`);return t},day:Je,hour:_e,minute:_e,second:_e,millisecond:_e,microsecond:_e,nanosecond:_e,offset:function(e){const t=Ve(Xe(e));return sr(t),t},timeZone:Bn},tt={hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},nt=[["years","year","date"],["months","month","date"],["weeks","week","date"],["days","day","date"],["hours","hour","time"],["minutes","minute","time"],["seconds","second","time"],["milliseconds","millisecond","time"],["microseconds","microsecond","time"],["nanoseconds","nanosecond","time"]],rt=Object.fromEntries(nt.map((e=>[e[0],e[1]]))),ot=Object.fromEntries(nt.map((([e,t])=>[t,e]))),it=nt.map((([,e])=>e)),at={day:Se,hour:36e11,minute:6e10,second:1e9,millisecond:1e6,microsecond:1e3,nanosecond:1},st=["days","hours","microseconds","milliseconds","minutes","months","nanoseconds","seconds","weeks","years"],ct=Intl.DateTimeFormat,dt=new Map;function ht(e){const t=Ao(e);let n=dt.get(t);return void 0===n&&(n=new ct("en-us",{timeZone:t,hour12:false,era:"short",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),dt.set(t,n)),n}function ut(e){return ne(e,b)&&!ne(e,$,E)}function lt(e){return ne(e,Y,R,j,k,N,x,L$1,P,U)}function mt(e){return ne(e,I)}function ft(e){return ne(e,M)}function yt(e){return ne(e,T)}function pt(e){return ne(e,C)}function gt(e){return ne(e,O)}function wt(e){return ne(e,b,$,E)}function vt(e,t){if(!t(e))throw new TypeError("invalid receiver: method called with the wrong type of this-object")}function bt(e){if(ne(e,E)||ne(e,$))throw new TypeError("with() does not support a calendar or timeZone property");if(ft(e))throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");if(void 0!==e.calendar)throw new TypeError("with() does not support a calendar property");if(void 0!==e.timeZone)throw new TypeError("with() does not support a timeZone property")}function Dt(e,t){return "never"===t||"auto"===t&&"iso8601"===e?"":`[${"critical"===t?"!":""}u-ca=${e}]`}function Tt(e){let t,n,r=false;for(Te.lastIndex=0;n=Te.exec(e);){const{1:o,2:i,3:a}=n;if("u-ca"===i){if(void 0===t)t=a,r="!"===o;else if("!"===o||r)throw new RangeError(`Invalid annotations in ${e}: more than one u-ca present with critical flag`)}else if("!"===o)throw new RangeError(`Unrecognized annotation: !${i}=${a}`)}return t}function Mt(e){const t=Me.exec(e);if(!t)throw new RangeError(`invalid RFC 9557 string: ${e}`);const n=Tt(t[16]);let r=t[1];if("-000000"===r)throw new RangeError(`invalid RFC 9557 string: ${e}`);const o=+r,i=+(t[2]??t[4]??1),a=+(t[3]??t[5]??1),s=void 0!==t[6],c=+(t[6]??0),d=+(t[7]??t[10]??0);let h=+(t[8]??t[11]??0);60===h&&(h=59);const u=(t[9]??t[12]??"")+"000000000",l=+u.slice(0,3),m=+u.slice(3,6),f=+u.slice(6,9);let y,p=false;t[13]?(y=void 0,p=true):t[14]&&(y=t[14]);const g=t[15];return Ur(o,i,a,c,d,h,l,m,f),{year:o,month:i,day:a,time:s?{hour:c,minute:d,second:h,millisecond:l,microsecond:m,nanosecond:f}:"start-of-day",tzAnnotation:g,offset:y,z:p,calendar:n}}function Et(e){const t=Ee.exec(e);let n,r,o,i,a,s,c;if(t){c=Tt(t[10]),n=+(t[1]??0),r=+(t[2]??t[5]??0),o=+(t[3]??t[6]??0),60===o&&(o=59);const e=(t[4]??t[7]??"")+"000000000";if(i=+e.slice(0,3),a=+e.slice(3,6),s=+e.slice(6,9),t[8])throw new RangeError("Z designator not supported for PlainTime")}else {let t,d;if(({time:t,z:d,calendar:c}=Mt(e)),"start-of-day"===t)throw new RangeError(`time is missing in string: ${e}`);if(d)throw new RangeError("Z designator not supported for PlainTime");({hour:n,minute:r,second:o,millisecond:i,microsecond:a,nanosecond:s}=t);}if(Pr(n,r,o,i,a,s),/[tT ][0-9][0-9]/.test(e))return {hour:n,minute:r,second:o,millisecond:i,microsecond:a,nanosecond:s,calendar:c};try{const{month:t,day:n}=Ct(e);xr(1972,t,n);}catch{try{const{year:t,month:n}=It(e);xr(t,n,1);}catch{return {hour:n,minute:r,second:o,millisecond:i,microsecond:a,nanosecond:s,calendar:c}}}throw new RangeError(`invalid RFC 9557 time-only string ${e}; may need a T prefix`)}function It(e){const t=Ie.exec(e);let n,r,o,i;if(t){o=Tt(t[3]);let a=t[1];if("-000000"===a)throw new RangeError(`invalid RFC 9557 string: ${e}`);if(n=+a,r=+t[2],i=1,void 0!==o&&"iso8601"!==o)throw new RangeError("YYYY-MM format is only valid with iso8601 calendar")}else {let t;if(({year:n,month:r,calendar:o,day:i,z:t}=Mt(e)),t)throw new RangeError("Z designator not supported for PlainYearMonth")}return {year:n,month:r,calendar:o,referenceISODay:i}}function Ct(e){const t=Ce.exec(e);let n,r,o,i;if(t){if(o=Tt(t[3]),n=+t[1],r=+t[2],void 0!==o&&"iso8601"!==o)throw new RangeError("MM-DD format is only valid with iso8601 calendar")}else {let t;if(({month:n,day:r,calendar:o,year:i,z:t}=Mt(e)),t)throw new RangeError("Z designator not supported for PlainMonthDay")}return {month:n,day:r,calendar:o,referenceISOYear:i}}const Ot=new RegExp(`^${fe.source}$`,"i"),$t=new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);function Yt(e){const t=Wo.test(e)?"Seconds not allowed in offset time zone":"Invalid time zone";throw new RangeError(`${t}: ${e}`)}function Rt(e){return Ot.test(e)||Yt(e),$t.test(e)?{offsetMinutes:sr(e)/6e10}:{tzName:e}}function St(e,t,n,r){let o=e,i=t,a=n;switch(r){case "reject":xr(o,i,a);break;case "constrain":({year:o,month:i,day:a}=kr(o,i,a));}return {year:o,month:i,day:a}}function jt(e,t,n,r,o,i,a){let s=e,c=t,d=n,h=r,u=o,l=i;switch(a){case "reject":Pr(s,c,d,h,u,l);break;case "constrain":s=jr(s,0,23),c=jr(c,0,59),d=jr(d,0,59),h=jr(h,0,999),u=jr(u,0,999),l=jr(l,0,999);}return {hour:s,minute:c,second:d,millisecond:h,microsecond:u,nanosecond:l}}function kt(e){if(!Ae(e))throw new TypeError("invalid duration-like");const t={years:void 0,months:void 0,weeks:void 0,days:void 0,hours:void 0,minutes:void 0,seconds:void 0,milliseconds:void 0,microseconds:void 0,nanoseconds:void 0};let n=false;for(let r=0;r<st.length;r++){const o=st[r],i=e[o];void 0!==i&&(n=true,t[o]=Ge(i));}if(!n)throw new TypeError("invalid duration-like");return t}function Nt({years:e,months:t,weeks:n,days:r},o,i,a){return {years:e,months:a??t,weeks:i??n,days:o??r}}function xt(e,t){return {isoDate:e,time:t}}function Lt(e){return Ho(e,"overflow",["constrain","reject"],"constrain")}function Pt(e){return Ho(e,"disambiguation",["compatible","earlier","later","reject"],"compatible")}function Ut(e,t){return Ho(e,"roundingMode",["ceil","floor","expand","trunc","halfCeil","halfFloor","halfExpand","halfTrunc","halfEven"],t)}function Bt(e,t){return Ho(e,"offset",["prefer","use","ignore","reject"],t)}function Zt(e){return Ho(e,"calendarName",["auto","always","never","critical"],"auto")}function Ft(e){let t=e.roundingIncrement;if(void 0===t)return 1;const n=_e(t);if(n<1||n>1e9)throw new RangeError(`roundingIncrement must be at least 1 and at most 1e9, not ${t}`);return n}function Ht(e,t,n){const r=n?t:t-1;if(e>r)throw new RangeError(`roundingIncrement must be at least 1 and less than ${r}, not ${e}`);if(t%e!=0)throw new RangeError(`Rounding increment must divide evenly into ${t}`)}function zt(e){const t=e.fractionalSecondDigits;if(void 0===t)return "auto";if("number"!=typeof t){if("auto"!==We(t))throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);return "auto"}const n=Math.floor(t);if(!Number.isFinite(n)||n<0||n>9)throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);return n}function At(e,t){switch(e){case "minute":return {precision:"minute",unit:"minute",increment:1};case "second":return {precision:0,unit:"second",increment:1};case "millisecond":return {precision:3,unit:"millisecond",increment:1};case "microsecond":return {precision:6,unit:"microsecond",increment:1};case "nanosecond":return {precision:9,unit:"nanosecond",increment:1}}switch(t){case "auto":return {precision:t,unit:"nanosecond",increment:1};case 0:return {precision:t,unit:"second",increment:1};case 1:case 2:case 3:return {precision:t,unit:"millisecond",increment:10**(3-t)};case 4:case 5:case 6:return {precision:t,unit:"microsecond",increment:10**(6-t)};case 7:case 8:case 9:return {precision:t,unit:"nanosecond",increment:10**(9-t)};default:throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`)}}const qt=Symbol("~required~");function Wt(e,t,n,r,o=[]){let i=[];for(let e=0;e<nt.length;e++){const t=nt[e],r=t[1],o=t[2];"datetime"!==n&&n!==o||i.push(r);}i=i.concat(o);let a=r;a===qt?a=void 0:void 0!==a&&i.push(a);let s=[];s=s.concat(i);for(let e=0;e<i.length;e++){const t=i[e],n=ot[t];void 0!==n&&s.push(n);}let c=Ho(e,t,s,a);if(void 0===c&&r===qt)throw new RangeError(`${t} is required`);return c&&c in rt?rt[c]:c}function _t(e){const t=e.relativeTo;if(void 0===t)return {};let n,r,o,i,a,s="option",c=false;if(Ae(t)){if(wt(t))return {zonedRelativeTo:t};if(mt(t))return {plainRelativeTo:t};if(yt(t))return {plainRelativeTo:pn(re(t,T).isoDate,re(t,E))};o=Nn(t);const e=tn(o,t,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],[]);(({isoDate:n,time:r}=on(o,e,"constrain"))),({offset:a,timeZone:i}=e),void 0===a&&(s="wall");}else {let e,d,h,u,l;if(({year:h,month:u,day:l,time:r,calendar:o,tzAnnotation:e,offset:a,z:d}=Mt(Ve(t))),e)i=Bn(e),d?s="exact":a||(s="wall"),c=true;else if(d)throw new RangeError("Z designator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");o||(o="iso8601"),o=zo(o),n={year:h,month:u,day:l};}return void 0===i?{plainRelativeTo:pn(n,o)}:{zonedRelativeTo:$n(mn(n,r,s,"option"===s?sr(a):0,i,"compatible","reject",c),i,o)}}function Jt(e){return 0!==re(e,Y)?"year":0!==re(e,R)?"month":0!==re(e,S)?"week":0!==re(e,j)?"day":0!==re(e,k)?"hour":0!==re(e,N)?"minute":0!==re(e,x)?"second":0!==re(e,L$1)?"millisecond":0!==re(e,P)?"microsecond":"nanosecond"}function Gt(e,t){return it.indexOf(e)>it.indexOf(t)?t:e}function Kt(e){return "year"===e||"month"===e||"week"===e}function Vt(e){return Kt(e)||"day"===e?"date":"time"}function Xt(e){return ce("%calendarImpl%")(e)}function Qt(e){return ce("%calendarImpl%")(re(e,E))}function en(e,t,n="date"){const r=Object.create(null),o=Xt(e).isoToDate(t,{year:true,monthCode:true,day:true});return r.monthCode=o.monthCode,"month-day"!==n&&"date"!==n||(r.day=o.day),"year-month"!==n&&"date"!==n||(r.year=o.year),r}function tn(e,t,n,r,o){const i=Xt(e).extraFields(n),a=n.concat(r,i),s=Object.create(null);let c=false;a.sort();for(let e=0;e<a.length;e++){const n=a[e],r=t[n];if(void 0!==r)c=true,s[n]=(0, et[n])(r);else if("partial"!==o){if(o.includes(n))throw new TypeError(`required property '${n}' missing or undefined`);s[n]=tt[n];}}if("partial"===o&&!c)throw new TypeError("no supported properties found");return s}function nn(e,t="complete"){const n=["hour","microsecond","millisecond","minute","nanosecond","second"];let r=false;const o=Object.create(null);for(let i=0;i<n.length;i++){const a=n[i],s=e[a];void 0!==s?(o[a]=_e(s),r=true):"complete"===t&&(o[a]=0);}if(!r)throw new TypeError("invalid time-like");return o}function rn(e,t){if(Ae(e)){if(mt(e))return Lt(Zo(t)),pn(re(e,D),re(e,E));if(wt(e)){const n=zn(re(e,$),re(e,b));return Lt(Zo(t)),pn(n.isoDate,re(e,E))}if(yt(e))return Lt(Zo(t)),pn(re(e,T).isoDate,re(e,E));const n=Nn(e);return pn(Ln(n,tn(n,e,["year","month","monthCode","day"],[],[]),Lt(Zo(t))),n)}let{year:n,month:r,day:o,calendar:i,z:a}=Mt(Ve(e));if(a)throw new RangeError("Z designator not supported for PlainDate");return i||(i="iso8601"),i=zo(i),Lt(Zo(t)),pn({year:n,month:r,day:o},i)}function on(e,t,n){return xt(Ln(e,t,n),jt(t.hour,t.minute,t.second,t.millisecond,t.microsecond,t.nanosecond,n))}function an(e,t){let n,r,o;if(Ae(e)){if(yt(e))return Lt(Zo(t)),wn(re(e,T),re(e,E));if(wt(e)){const n=zn(re(e,$),re(e,b));return Lt(Zo(t)),wn(n,re(e,E))}if(mt(e))return Lt(Zo(t)),wn(xt(re(e,D),{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),re(e,E));o=Nn(e);const i=tn(o,e,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond"],[]),a=Lt(Zo(t));({isoDate:n,time:r}=on(o,i,a));}else {let i,a,s,c;if(({year:a,month:s,day:c,time:r,calendar:o,z:i}=Mt(Ve(e))),i)throw new RangeError("Z designator not supported for PlainDateTime");"start-of-day"===r&&(r={deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),Ur(a,s,c,r.hour,r.minute,r.second,r.millisecond,r.microsecond,r.nanosecond),o||(o="iso8601"),o=zo(o),Lt(Zo(t)),n={year:a,month:s,day:c};}return wn(xt(n,r),o)}function sn(e){const t=ce("%Temporal.Duration%");if(lt(e))return new t(re(e,Y),re(e,R),re(e,S),re(e,j),re(e,k),re(e,N),re(e,x),re(e,L$1),re(e,P),re(e,U));if(!Ae(e))return function(e){const{years:t,months:n,weeks:r,days:o,hours:i,minutes:a,seconds:s,milliseconds:c,microseconds:d,nanoseconds:h}=function(e){const t=Ye.exec(e);if(!t)throw new RangeError(`invalid duration: ${e}`);if(t.every(((e,t)=>t<2||void 0===e)))throw new RangeError(`invalid duration: ${e}`);const n="-"===t[1]?-1:1,r=void 0===t[2]?0:_e(t[2])*n,o=void 0===t[3]?0:_e(t[3])*n,i=void 0===t[4]?0:_e(t[4])*n,a=void 0===t[5]?0:_e(t[5])*n,s=void 0===t[6]?0:_e(t[6])*n,c=t[7],d=t[8],h=t[9],u=t[10],l=t[11];let m=0,f=0,y=0;if(void 0!==c){if(d??h??u??l)throw new RangeError("only the smallest unit can be fractional");y=3600*_e((c+"000000000").slice(0,9))*n;}else if(m=void 0===d?0:_e(d)*n,void 0!==h){if(u??l)throw new RangeError("only the smallest unit can be fractional");y=60*_e((h+"000000000").slice(0,9))*n;}else f=void 0===u?0:_e(u)*n,void 0!==l&&(y=_e((l+"000000000").slice(0,9))*n);const p=y%1e3,g=Math.trunc(y/1e3)%1e3,w=Math.trunc(y/1e6)%1e3;return f+=Math.trunc(y/1e9)%60,m+=Math.trunc(y/6e10),zr(r,o,i,a,s,m,f,w,g,p),{years:r,months:o,weeks:i,days:a,hours:s,minutes:m,seconds:f,milliseconds:w,microseconds:g,nanoseconds:p}}(e);return new(ce("%Temporal.Duration%"))(t,n,r,o,i,a,s,c,d,h)}(Ve(e));const n={years:0,months:0,weeks:0,days:0,hours:0,minutes:0,seconds:0,milliseconds:0,microseconds:0,nanoseconds:0};let r=kt(e);for(let e=0;e<st.length;e++){const t=st[e],o=r[t];void 0!==o&&(n[t]=o);}return new t(n.years,n.months,n.weeks,n.days,n.hours,n.minutes,n.seconds,n.milliseconds,n.microseconds,n.nanoseconds)}function cn(e){let t;if(Ae(e)){if(ut(e)||wt(e))return Cn(re(e,b));t=Xe(e);}else t=e;const{year:n,month:r,day:o,time:i,offset:a,z:s}=function(e){const t=Mt(e);if(!t.z&&!t.offset)throw new RangeError("Temporal.Instant requires a time zone offset");return t}(Ve(t)),{hour:c=0,minute:d=0,second:h=0,millisecond:u=0,microsecond:l=0,nanosecond:m=0}="start-of-day"===i?{}:i,f=$r(n,r,o,c,d,h,u,l,m-(s?0:sr(a)));return Kr(f.isoDate),Cn(pr(f))}function dn(e,t){if(Ae(e)){if(gt(e))return Lt(Zo(t)),bn(re(e,D),re(e,E));let n;return ne(e,E)?n=re(e,E):(n=e.calendar,void 0===n&&(n="iso8601"),n=kn(n)),bn(Un(n,tn(n,e,["year","month","monthCode","day"],[],[]),Lt(Zo(t))),n)}let{month:n,day:r,referenceISOYear:o,calendar:i}=Ct(Ve(e));if(void 0===i&&(i="iso8601"),i=zo(i),Lt(Zo(t)),"iso8601"===i)return bn({year:1972,month:n,day:r},i);let a={year:o,month:n,day:r};return Lr(a),a=Un(i,en(i,a,"month-day"),"constrain"),bn(a,i)}function hn(e,t){let n;if(Ae(e)){if(ft(e))return Lt(Zo(t)),Tn(re(e,M));if(yt(e))return Lt(Zo(t)),Tn(re(e,T).time);if(wt(e)){const n=zn(re(e,$),re(e,b));return Lt(Zo(t)),Tn(n.time)}const{hour:r,minute:o,second:i,millisecond:a,microsecond:s,nanosecond:c}=nn(e);n=jt(r,o,i,a,s,c,Lt(Zo(t)));}else n=Et(Ve(e)),Lt(Zo(t));return Tn(n)}function un(e){return void 0===e?{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}:re(hn(e),M)}function ln(e,t){if(Ae(e)){if(pt(e))return Lt(Zo(t)),En(re(e,D),re(e,E));const n=Nn(e);return En(Pn(n,tn(n,e,["year","month","monthCode"],[],[]),Lt(Zo(t))),n)}let{year:n,month:r,referenceISODay:o,calendar:i}=It(Ve(e));void 0===i&&(i="iso8601"),i=zo(i),Lt(Zo(t));let a={year:n,month:r,day:o};return Hr(a),a=Pn(i,en(i,a,"year-month"),"constrain"),En(a,i)}function mn(t,n,r,o,i,a,s,c){if("start-of-day"===n)return _n(i,t);const d=xt(t,n);if("wall"===r||"ignore"===s)return An(i,d,a);if("exact"===r||"use"===s){const e=$r(t.year,t.month,t.day,n.hour,n.minute,n.second,n.millisecond,n.microsecond,n.nanosecond-o);Kr(e.isoDate);const r=pr(e);return Fr(r),r}Kr(t);const h=pr(d),u=Wn(i,d);for(let t=0;t<u.length;t++){const n=u[t],r=e.toNumber(e.subtract(h,n)),i=Eo(r,6e10,"halfExpand");if(r===o||c&&i===o)return n}if("reject"===s){const e=Hn(o),t=nr(d,"iso8601","auto");throw new RangeError(`Offset ${e} is invalid for ${t} in ${i}`)}return qn(u,i,d,a)}function fn(e,t){let n,r,o,i,a,s,c,d=false,h="option";if(Ae(e)){if(wt(e)){const n=Zo(t);return Pt(n),Bt(n,"reject"),Lt(n),$n(re(e,b),re(e,$),re(e,E))}a=Nn(e);const d=tn(a,e,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],["timeZone"]);(({offset:i,timeZone:o}=d)),void 0===i&&(h="wall");const u=Zo(t);s=Pt(u),c=Bt(u,"reject");const l=Lt(u);({isoDate:n,time:r}=on(a,d,l));}else {let u,l,m,f,y;(({year:m,month:f,day:y,time:r,tzAnnotation:u,offset:i,z:l,calendar:a}=function(e){const t=Mt(e);if(!t.tzAnnotation)throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");return t}(Ve(e)))),o=Bn(u),l?h="exact":i||(h="wall"),a||(a="iso8601"),a=zo(a),d=true;const p=Zo(t);s=Pt(p),c=Bt(p,"reject"),Lt(p),n={year:m,month:f,day:y};}let u=0;return "option"===h&&(u=sr(i)),$n(mn(n,r,h,u,o,s,c,d),o,a)}function yn(e,t,n){Lr(t),te(e),oe(e,D,t),oe(e,E,n),oe(e,I,true);}function pn(e,t){const n=ce("%Temporal.PlainDate%"),r=Object.create(n.prototype);return yn(r,e,t),r}function gn(e,t,n){Br(t),te(e),oe(e,T,t),oe(e,E,n);}function wn(e,t){const n=ce("%Temporal.PlainDateTime%"),r=Object.create(n.prototype);return gn(r,e,t),r}function vn(e,t,n){Lr(t),te(e),oe(e,D,t),oe(e,E,n),oe(e,O,true);}function bn(e,t){const n=ce("%Temporal.PlainMonthDay%"),r=Object.create(n.prototype);return vn(r,e,t),r}function Dn(e,t){te(e),oe(e,M,t);}function Tn(e){const t=ce("%Temporal.PlainTime%"),n=Object.create(t.prototype);return Dn(n,e),n}function Mn(e,t,n){Hr(t),te(e),oe(e,D,t),oe(e,E,n),oe(e,C,true);}function En(e,t){const n=ce("%Temporal.PlainYearMonth%"),r=Object.create(n.prototype);return Mn(r,e,t),r}function In(e,t){Fr(t),te(e),oe(e,b,t);}function Cn(e){const t=ce("%Temporal.Instant%"),n=Object.create(t.prototype);return In(n,e),n}function On(e,t,n,r){Fr(t),te(e),oe(e,b,t),oe(e,$,n),oe(e,E,r);}function $n(e,t,n="iso8601"){const r=ce("%Temporal.ZonedDateTime%"),o=Object.create(r.prototype);return On(o,e,t,n),o}function Yn(e){return Qe.filter((t=>void 0!==e[t]))}function Rn(e,t,n){const r=Yn(n),o=Xt(e).fieldKeysToIgnore(r),i=Object.create(null),a=Yn(t);for(let e=0;e<Qe.length;e++){let s;const c=Qe[e];a.includes(c)&&!o.includes(c)&&(s=t[c]),r.includes(c)&&(s=n[c]),void 0!==s&&(i[c]=s);}return i}function Sn(e,t,n,r){const o=Xt(e).dateAdd(t,n,r);return Lr(o),o}function jn(e,t,n,r){return Xt(e).dateUntil(t,n,r)}function kn(e){if(Ae(e)&&ne(e,E))return re(e,E);const t=Ve(e);try{return zo(t)}catch{}let n;try{({calendar:n}=Mt(t));}catch{try{({calendar:n}=Et(t));}catch{try{({calendar:n}=It(t));}catch{({calendar:n}=Ct(t));}}}return n||(n="iso8601"),zo(n)}function Nn(e){if(ne(e,E))return re(e,E);const{calendar:t}=e;return void 0===t?"iso8601":kn(t)}function xn(e,t){return zo(e)===zo(t)}function Ln(e,t,n){const r=Xt(e);r.resolveFields(t,"date");const o=r.dateToISO(t,n);return Lr(o),o}function Pn(e,t,n){const r=Xt(e);r.resolveFields(t,"year-month"),t.day=1;const o=r.dateToISO(t,n);return Hr(o),o}function Un(e,t,n){const r=Xt(e);r.resolveFields(t,"month-day");const o=r.monthDayToISOReferenceDate(t,n);return Lr(o),o}function Bn(e){if(Ae(e)&&wt(e))return re(e,$);const t=Ve(e);if("UTC"===t)return "UTC";const{tzName:n,offsetMinutes:r}=function(e){const{tzAnnotation:t,offset:n,z:r}=function(e){if(Ot.test(e))return {tzAnnotation:e,offset:void 0,z:false};try{const{tzAnnotation:t,offset:n,z:r}=Mt(e);if(r||t||n)return {tzAnnotation:t,offset:n,z:r}}catch{}Yt(e);}(e);return t?Rt(t):r?Rt("UTC"):n?Rt(n):void 0}(t);if(void 0!==r)return mr(r);const o=hr(n);if(!o)throw new RangeError(`Unrecognized time zone ${n}`);return o.identifier}function Zn(e,t){if(e===t)return  true;const n=Rt(e).offsetMinutes,r=Rt(t).offsetMinutes;if(void 0===n&&void 0===r){const n=hr(t);if(!n)return  false;const r=hr(e);return !!r&&r.primaryIdentifier===n.primaryIdentifier}return n===r}function Fn(e,t){const n=Rt(e).offsetMinutes;return void 0!==n?6e10*n:lr(e,t)}function Hn(e){const t=e<0?"-":"+",n=Math.abs(e),r=Math.floor(n/36e11),o=Math.floor(n/6e10)%60,i=Math.floor(n/1e9)%60,a=n%1e9;return `${t}${Vn(r,o,i,a,0===i&&0===a?"minute":"auto")}`}function zn(e,t){const n=Fn(e,t);let{isoDate:{year:r,month:o,day:i},time:{hour:a,minute:s,second:c,millisecond:d,microsecond:h,nanosecond:u}}=gr(t);return $r(r,o,i,a,s,c,d,h,u+n)}function An(e,t,n){return qn(Wn(e,t),e,t,n)}function qn(t,n,r,o){const i=t.length;if(1===i)return t[0];if(i)switch(o){case "compatible":case "earlier":return t[0];case "later":return t[i-1];case "reject":throw new RangeError("multiple instants found")}if("reject"===o)throw new RangeError("multiple instants found");const a=pr(r),s=e.subtract(a,l);Fr(s);const c=Fn(n,s),d=e.add(a,l);Fr(d);const h=Fn(n,d)-c;switch(o){case "earlier":{const e=TimeDuration.fromComponents(0,0,0,0,0,-h),t=fo(r.time,e);return Wn(n,xt(Or(r.isoDate.year,r.isoDate.month,r.isoDate.day+t.deltaDays),t))[0]}case "compatible":case "later":{const e=TimeDuration.fromComponents(0,0,0,0,0,h),t=fo(r.time,e),o=Wn(n,xt(Or(r.isoDate.year,r.isoDate.month,r.isoDate.day+t.deltaDays),t));return o[o.length-1]}}}function Wn(t,n){if("UTC"===t)return Kr(n.isoDate),[pr(n)];const r=Rt(t).offsetMinutes;if(void 0!==r){const e=$r(n.isoDate.year,n.isoDate.month,n.isoDate.day,n.time.hour,n.time.minute-r,n.time.second,n.time.millisecond,n.time.microsecond,n.time.nanosecond);Kr(e.isoDate);const t=pr(e);return Fr(t),[t]}return Kr(n.isoDate),function(t,n){let r=pr(n),o=e.subtract(r,l);e.lessThan(o,xe)&&(o=r);let i=e.add(r,l);e.greaterThan(i,Ne)&&(i=r);const a=lr(t,o),s=lr(t,i),c=(a===s?[a]:[a,s]).map((o=>{const i=e.subtract(r,e.BigInt(o)),a=function(e,t){const{epochMilliseconds:n,time:{millisecond:r,microsecond:o,nanosecond:i}}=gr(t),{year:a,month:s,day:c,hour:d,minute:h,second:u}=br(e,n);return $r(a,s,c,d,h,u,r,o,i)}(t,i);if(0===jo(n,a))return Fr(i),i}));return c.filter((e=>void 0!==e))}(t,n)}function _n(t,n){const r=xt(n,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),o=Wn(t,r);if(o.length)return o[0];const i=pr(r),a=e.subtract(i,l);return Fr(a),wr(t,a)}function Jn(e){let t;return t=e<0||e>9999?(e<0?"-":"+")+Ke(Math.abs(e),6):Ke(e,4),t}function Gn(e){return Ke(e,2)}function Kn(e,t){let n;if("auto"===t){if(0===e)return "";n=Ke(e,9).replace(/0+$/,"");}else {if(0===t)return "";n=Ke(e,9).slice(0,t);}return `.${n}`}function Vn(e,t,n,r,o){let i=`${Gn(e)}:${Gn(t)}`;return "minute"===o||(i+=`:${Gn(n)}`,i+=Kn(r,o)),i}function Xn(e,t,n){let r=t;void 0===r&&(r="UTC");const o=re(e,b),i=nr(zn(r,o),"iso8601",n,"never");let a="Z";return void 0!==t&&(a=fr(Fn(r,o))),`${i}${a}`}function Qn(e,t){const n=re(e,Y),r=re(e,R),o=re(e,S),i=re(e,j),a=re(e,k),s=re(e,N),c=Mr(e);let d="";0!==n&&(d+=`${Math.abs(n)}Y`),0!==r&&(d+=`${Math.abs(r)}M`),0!==o&&(d+=`${Math.abs(o)}W`),0!==i&&(d+=`${Math.abs(i)}D`);let h="";0!==a&&(h+=`${Math.abs(a)}H`),0!==s&&(h+=`${Math.abs(s)}M`);const u=TimeDuration.fromComponents(0,0,re(e,x),re(e,L$1),re(e,P),re(e,U));u.isZero()&&!["second","millisecond","microsecond","nanosecond"].includes(Jt(e))&&"auto"===t||(h+=`${Math.abs(u.sec)}${Kn(Math.abs(u.subsec),t)}S`);let l=`${c<0?"-":""}P${d}`;return h&&(l=`${l}T${h}`),l}function er(e,t="auto"){const{year:n,month:r,day:o}=re(e,D);return `${Jn(n)}-${Gn(r)}-${Gn(o)}${Dt(re(e,E),t)}`}function tr({hour:e,minute:t,second:n,millisecond:r,microsecond:o,nanosecond:i},a){return Vn(e,t,n,1e6*r+1e3*o+i,a)}function nr(e,t,n,r="auto"){const{isoDate:{year:o,month:i,day:a},time:{hour:s,minute:c,second:d,millisecond:h,microsecond:u,nanosecond:l}}=e;return `${Jn(o)}-${Gn(i)}-${Gn(a)}T${Vn(s,c,d,1e6*h+1e3*u+l,n)}${Dt(t,r)}`}function rr(e,t="auto"){const{year:n,month:r,day:o}=re(e,D);let i=`${Gn(r)}-${Gn(o)}`;const a=re(e,E);"always"!==t&&"critical"!==t&&"iso8601"===a||(i=`${Jn(n)}-${i}`);const s=Dt(a,t);return s&&(i+=s),i}function or(e,t="auto"){const{year:n,month:r,day:o}=re(e,D);let i=`${Jn(n)}-${Gn(r)}`;const a=re(e,E);"always"!==t&&"critical"!==t&&"iso8601"===a||(i+=`-${Gn(o)}`);const s=Dt(a,t);return s&&(i+=s),i}function ir(e,t,n="auto",r="auto",o="auto",i=void 0){let a=re(e,b);if(i){const{unit:e,increment:t,roundingMode:n}=i;a=Io(a,t,e,n);}const s=re(e,$),c=Fn(s,a);let d=nr(zn(s,a),"iso8601",t,"never");return "never"!==o&&(d+=fr(c)),"never"!==r&&(d+=`[${"critical"===r?"!":""}${s}]`),d+=Dt(re(e,E),n),d}function ar(e){return $t.test(e)}function sr(e){const t=_o.exec(e);if(!t)throw new RangeError(`invalid time zone offset: ${e}; must match ±HH:MM[:SS.SSSSSSSSS]`);return ("-"===t[1]?-1:1)*(1e9*(60*(60*+t[2]+ +(t[3]||0))+ +(t[4]||0))+ +((t[5]||0)+"000000000").slice(0,9))}let cr;const dr=Object.assign(Object.create(null),{"/":true,"-":true,_:true});function hr(e){if(void 0===cr){const e=Intl.supportedValuesOf?.("timeZone");if(e){cr=new Map;for(let t=0;t<e.length;t++){const n=e[t];cr.set(Ao(n),n);}}else cr=null;}const t=Ao(e);let n=cr?.get(t);if(n)return {identifier:n,primaryIdentifier:n};try{n=ht(e).resolvedOptions().timeZone;}catch{return}if("antarctica/south_pole"===t&&(n="Antarctica/McMurdo"),ze.has(e))throw new RangeError(`${e} is a legacy time zone identifier from ICU. Use ${n} instead`);const r=[...t].map(((e,n)=>0===n||dr[t[n-1]]?e.toUpperCase():e)).join("").split("/");if(1===r.length)return "gb-eire"===t?{identifier:"GB-Eire",primaryIdentifier:n}:{identifier:t.length<=3||/[-0-9]/.test(t)?t.toUpperCase():r[0],primaryIdentifier:n};if("Etc"===r[0])return {identifier:`Etc/${["Zulu","Greenwich","Universal"].includes(r[1])?r[1]:r[1].toUpperCase()}`,primaryIdentifier:n};if("Us"===r[0])return {identifier:`US/${r[1]}`,primaryIdentifier:n};const o=new Map([["Act","ACT"],["Lhi","LHI"],["Nsw","NSW"],["Dar_Es_Salaam","Dar_es_Salaam"],["Port_Of_Spain","Port_of_Spain"],["Port-Au-Prince","Port-au-Prince"],["Isle_Of_Man","Isle_of_Man"],["Comodrivadavia","ComodRivadavia"],["Knox_In","Knox_IN"],["Dumontdurville","DumontDUrville"],["Mcmurdo","McMurdo"],["Denoronha","DeNoronha"],["Easterisland","EasterIsland"],["Bajanorte","BajaNorte"],["Bajasur","BajaSur"]]);return r[1]=o.get(r[1])??r[1],r.length>2&&(r[2]=o.get(r[2])??r[2]),{identifier:r.join("/"),primaryIdentifier:n}}function ur(e,t){const{year:n,month:r,day:o,hour:i,minute:a,second:s}=br(e,t);let c=t%1e3;return c<0&&(c+=1e3),1e6*(yr({isoDate:{year:n,month:r,day:o},time:{hour:i,minute:a,second:s,millisecond:c}})-t)}function lr(e,t){return ur(e,No(t,"floor"))}function mr(e){const t=e<0?"-":"+",n=Math.abs(e);return `${t}${Vn(Math.floor(n/60),n%60,0,0,"minute")}`}function fr(e){return mr(Eo(e,je,"halfExpand")/6e10)}function yr({isoDate:{year:e,month:t,day:n},time:{hour:r,minute:o,second:i,millisecond:a}}){const s=e%400,c=(e-s)/400,d=new Date;return d.setUTCHours(r,o,i,a),d.setUTCFullYear(s,t-1,n),d.getTime()+Ue*c}function pr(t){const n=yr(t),r=1e3*t.time.microsecond+t.time.nanosecond;return e.add(xo(n),e.BigInt(r))}function gr(t){let n=No(t,"trunc"),r=e.toNumber(e.remainder(t,c));r<0&&(r+=1e6,n-=1);const o=Math.floor(r/1e3)%1e3,i=r%1e3,a=new Date(n);return {epochMilliseconds:n,isoDate:{year:a.getUTCFullYear(),month:a.getUTCMonth()+1,day:a.getUTCDate()},time:{hour:a.getUTCHours(),minute:a.getUTCMinutes(),second:a.getUTCSeconds(),millisecond:a.getUTCMilliseconds(),microsecond:o,nanosecond:i}}}function wr(e,t){if("UTC"===e)return null;const n=No(t,"floor");if(n<Fe)return wr(e,xo(Fe));const r=Date.now(),o=Math.max(n,r)+366*Re*3;let i=n,a=ur(e,i),s=i,c=a;for(;a===c&&i<o;){if(s=i+2*Re*7,s>ke)return null;c=ur(e,s),a===c&&(i=s);}return a===c?null:xo(Jo((t=>ur(e,t)),i,s,a,c))}function vr(t,n){if("UTC"===t)return null;const r=No(n,"ceil"),o=Date.now(),i=o+366*Re*3;if(r>i){const n=vr(t,xo(i));if(null===n||e.lessThan(n,xo(o)))return n}if("Africa/Casablanca"===t||"Africa/El_Aaiun"===t){const e=Date.UTC(2088,0,1);if(e<r)return vr(t,xo(e))}let a=r-1;if(a<Fe)return null;let s=ur(t,a),c=a,d=s;for(;s===d&&a>Fe;){if(c=a-2*Re*7,c<Fe)return null;d=ur(t,c),s===d&&(a=c);}return s===d?null:xo(Jo((e=>ur(t,e)),c,a,d,s))}function br(e,t){return function(e){const t=e.split(/[^\w]+/);if(7!==t.length)throw new RangeError(`expected 7 parts in "${e}`);const n=+t[0],r=+t[1];let o=+t[2];const i=t[3];if("b"===i[0]||"B"===i[0])o=1-o;else if("a"!==i[0]&&"A"!==i[0])throw new RangeError(`Unknown era ${i} in "${e}`);const a="24"===t[4]?0:+t[4],s=+t[5],c=+t[6];if(!(Number.isFinite(o)&&Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(a)&&Number.isFinite(s)&&Number.isFinite(c)))throw new RangeError(`Invalid number in "${e}`);return {year:o,month:n,day:r,hour:a,minute:s,second:c}}(ht(e).format(t))}function Dr(e){return void 0!==e&&!(e%4!=0||e%100==0&&e%400!=0)}function Tr(e,t){return {standard:[31,28,31,30,31,30,31,31,30,31,30,31],leapyear:[31,29,31,30,31,30,31,31,30,31,30,31]}[Dr(e)?"leapyear":"standard"][t-1]}function Mr(e){const t=[re(e,Y),re(e,R),re(e,S),re(e,j),re(e,k),re(e,N),re(e,x),re(e,L$1),re(e,P),re(e,U)];for(let e=0;e<t.length;e++){const n=t[e];if(0!==n)return n<0?-1:1}return 0}function Er(e){const t=["years","months","weeks","days"];for(let n=0;n<t.length;n++){const r=e[t[n]];if(0!==r)return r<0?-1:1}return 0}function Ir(e){const t=Er(e.date);return 0!==t?t:e.time.sign()}function Cr(e,t){let n=e,r=t;if(!Number.isFinite(n)||!Number.isFinite(r))throw new RangeError("infinity is out of range");return r-=1,n+=Math.floor(r/12),r%=12,r<0&&(r+=12),r+=1,{year:n,month:r}}function Or(e,t,n){let r=e,o=t,i=n;if(!Number.isFinite(i))throw new RangeError("infinity is out of range");({year:r,month:o}=Cr(r,o));const a=146097;if(Math.abs(i)>a){const e=Math.trunc(i/a);r+=400*e,i-=e*a;}let s=0,c=o>2?r:r-1;for(;s=Dr(c)?366:365,i<-s;)r-=1,c-=1,i+=s;for(c+=1;s=Dr(c)?366:365,i>s;)r+=1,c+=1,i-=s;for(;i<1;)(({year:r,month:o}=Cr(r,o-1))),i+=Tr(r,o);for(;i>Tr(r,o);)i-=Tr(r,o),({year:r,month:o}=Cr(r,o+1));return {year:r,month:o,day:i}}function $r(e,t,n,r,o,i,a,s,c){const d=Yr(r,o,i,a,s,c);return xt(Or(e,t,n+d.deltaDays),d)}function Yr(e,t,n,r,o,i){let a,s=e,c=t,d=n,h=r,u=o,l=i;(({div:a,mod:l}=de(l,3))),u+=a,l<0&&(u-=1,l+=1e3),({div:a,mod:u}=de(u,3)),h+=a,u<0&&(h-=1,u+=1e3),d+=Math.trunc(h/1e3),h%=1e3,h<0&&(d-=1,h+=1e3),c+=Math.trunc(d/60),d%=60,d<0&&(c-=1,d+=60),s+=Math.trunc(c/60),c%=60,c<0&&(s-=1,c+=60);let m=Math.trunc(s/24);return s%=24,s<0&&(m-=1,s+=24),m+=0,s+=0,c+=0,d+=0,h+=0,u+=0,l+=0,{deltaDays:m,hour:s,minute:c,second:d,millisecond:h,microsecond:u,nanosecond:l}}function Rr(e,t){const n=Nt(e,0);if(0===Er(n))return e.days;const r=re(t,D),o=Sn(re(t,E),r,n,"constrain"),i=Gr(r.year,r.month-1,r.day),a=Gr(o.year,o.month-1,o.day)-i;return e.days+a}function Sr(e){return new(ce("%Temporal.Duration%"))(-re(e,Y),-re(e,R),-re(e,S),-re(e,j),-re(e,k),-re(e,N),-re(e,x),-re(e,L$1),-re(e,P),-re(e,U))}function jr(e,t,n){return Math.min(n,Math.max(t,e))}function kr(e,t,n){const r=jr(t,1,12);return {year:e,month:r,day:jr(n,1,Tr(e,r))}}function Nr(e,t,n){if(e<t||e>n)throw new RangeError(`value out of range: ${t} <= ${e} <= ${n}`)}function xr(e,t,n){Nr(t,1,12),Nr(n,1,Tr(e,t));}function Lr(e){Br(xt(e,{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}));}function Pr(e,t,n,r,o,i){Nr(e,0,23),Nr(t,0,59),Nr(n,0,59),Nr(r,0,999),Nr(o,0,999),Nr(i,0,999);}function Ur(e,t,n,r,o,i,a,s,c){xr(e,t,n),Pr(r,o,i,a,s,c);}function Br(t){const n=pr(t);(e.lessThan(n,Le)||e.greaterThan(n,Pe))&&Fr(n);}function Zr(e){pr(e);}function Fr(t){if(e.lessThan(t,xe)||e.greaterThan(t,Ne))throw new RangeError("date/time value is outside of supported range")}function Hr({year:e,month:t}){Nr(e,Be,Ze),e===Be?Nr(t,4,12):e===Ze&&Nr(t,1,9);}function zr(e,t,n,r,o,i,a,s,c,d){let h=0;const u=[e,t,n,r,o,i,a,s,c,d];for(let e=0;e<u.length;e++){const t=u[e];if(t===1/0||t===-1/0)throw new RangeError("infinite values not allowed as duration fields");if(0!==t){const e=t<0?-1:1;if(0!==h&&e!==h)throw new RangeError("mixed-sign values not allowed as duration fields");h=e;}}if(Math.abs(e)>=2**32||Math.abs(t)>=2**32||Math.abs(n)>=2**32)throw new RangeError("years, months, and weeks must be < 2³²");const l=de(s,3),m=de(c,6),f=de(d,9),y=de(1e6*l.mod+1e3*m.mod+f.mod,9).div,p=86400*r+3600*o+60*i+a+l.div+m.div+f.div+y;if(!Number.isSafeInteger(p))throw new RangeError("total of duration time units cannot exceed 9007199254740991.999999999 s")}function Ar(e){return {date:{years:re(e,Y),months:re(e,R),weeks:re(e,S),days:re(e,j)},time:TimeDuration.fromComponents(re(e,k),re(e,N),re(e,x),re(e,L$1),re(e,P),re(e,U))}}function qr(e){const t=TimeDuration.fromComponents(re(e,k),re(e,N),re(e,x),re(e,L$1),re(e,P),re(e,U)).add24HourDays(re(e,j));return {date:{years:re(e,Y),months:re(e,R),weeks:re(e,S),days:0},time:t}}function Wr(e){const t=qr(e),n=Math.trunc(t.time.sec/86400);return zr(t.date.years,t.date.months,t.date.weeks,n,0,0,0,0,0,0),{...t.date,days:n}}function _r(e,t){const n=e.time.sign();let r=e.time.abs().subsec,o=0,i=0,a=e.time.abs().sec,s=0,c=0,d=0;switch(t){case "year":case "month":case "week":case "day":o=Math.trunc(r/1e3),r%=1e3,i=Math.trunc(o/1e3),o%=1e3,a+=Math.trunc(i/1e3),i%=1e3,s=Math.trunc(a/60),a%=60,c=Math.trunc(s/60),s%=60,d=Math.trunc(c/24),c%=24;break;case "hour":o=Math.trunc(r/1e3),r%=1e3,i=Math.trunc(o/1e3),o%=1e3,a+=Math.trunc(i/1e3),i%=1e3,s=Math.trunc(a/60),a%=60,c=Math.trunc(s/60),s%=60;break;case "minute":o=Math.trunc(r/1e3),r%=1e3,i=Math.trunc(o/1e3),o%=1e3,a+=Math.trunc(i/1e3),i%=1e3,s=Math.trunc(a/60),a%=60;break;case "second":o=Math.trunc(r/1e3),r%=1e3,i=Math.trunc(o/1e3),o%=1e3,a+=Math.trunc(i/1e3),i%=1e3;break;case "millisecond":o=Math.trunc(r/1e3),r%=1e3,i=he(a,3,Math.trunc(o/1e3)),o%=1e3,a=0;break;case "microsecond":o=he(a,6,Math.trunc(r/1e3)),r%=1e3,a=0;break;case "nanosecond":r=he(a,9,r),a=0;}return new(ce("%Temporal.Duration%"))(e.date.years,e.date.months,e.date.weeks,e.date.days+n*d,n*c,n*s,n*a,n*i,n*o,n*r)}function Jr(e,t){return Er(e),t.sign(),{date:e,time:t}}function Gr(e,t,n){return yr({isoDate:{year:e,month:t+1,day:n},time:{hour:0,minute:0,second:0,millisecond:0}})/Re}function Kr({year:e,month:t,day:n}){if(Math.abs(Gr(e,t-1,n))>1e8)throw new RangeError("date/time value is outside the supported range")}function Vr(e,t){const n=t.hour-e.hour,r=t.minute-e.minute,o=t.second-e.second,i=t.millisecond-e.millisecond,a=t.microsecond-e.microsecond,s=t.nanosecond-e.nanosecond;return TimeDuration.fromComponents(n,r,o,i,a,s)}function Xr(e,t,n,r,o){let i=TimeDuration.fromEpochNsDiff(t,e);return i=$o(i,n,r,o),Jr({years:0,months:0,weeks:0,days:0},i)}function Qr(e,t,n,r){Zr(e),Zr(t);let o=Vr(e.time,t.time);const i=o.sign(),a=Ro(e.isoDate,t.isoDate);let s=t.isoDate;a===i&&(s=Or(s.year,s.month,s.day+i),o=o.add24HourDays(-i));const c=Gt("day",r),d=jn(n,e.isoDate,s,c);return r!==c&&(o=o.add24HourDays(d.days),d.days=0),Jr(d,o)}function eo(n,r,o,i,a){const s=e.subtract(r,n);if(e.equal(s,t))return {date:{years:0,months:0,weeks:0,days:0},time:TimeDuration.ZERO};const c=e.lessThan(s,t)?-1:1,d=zn(o,n),h=zn(o,r);let u,l=0,m=1===c?2:1,f=Vr(d.time,h.time);for(f.sign()===-c&&l++;l<=m;l++){u=xt(Or(h.isoDate.year,h.isoDate.month,h.isoDate.day-l*c),d.time);const e=An(o,u,"compatible");if(f=TimeDuration.fromEpochNsDiff(r,e),f.sign()!==-c)break}const y=Gt("day",a);return Jr(jn(i,d.isoDate,u.isoDate,y),f)}function to(t,n,r,o,i,a,s,c,d){let h,u,l,m,f=n;switch(c){case "year":{const e=Eo(f.date.years,s,"trunc");h=e,u=e+s*t,l={years:h,months:0,weeks:0,days:0},m={...l,years:u};break}case "month":{const e=Eo(f.date.months,s,"trunc");h=e,u=e+s*t,l=Nt(f.date,0,0,h),m=Nt(f.date,0,0,u);break}case "week":{const e=Nt(f.date,0,0),n=Sn(a,o.isoDate,e,"constrain"),r=jn(a,n,Or(n.year,n.month,n.day+f.date.days),"week"),i=Eo(f.date.weeks+r.weeks,s,"trunc");h=i,u=i+s*t,l=Nt(f.date,0,h),m=Nt(f.date,0,u);break}case "day":{const e=Eo(f.date.days,s,"trunc");h=e,u=e+s*t,l=Nt(f.date,h),m=Nt(f.date,u);break}}const y=Sn(a,o.isoDate,l,"constrain"),p=Sn(a,o.isoDate,m,"constrain");let g,w;const v=xt(y,o.time),b=xt(p,o.time);i?(g=An(i,v,"compatible"),w=An(i,b,"compatible")):(g=pr(v),w=pr(b));const D=TimeDuration.fromEpochNsDiff(r,g),T=TimeDuration.fromEpochNsDiff(w,g),M=ue(d,t<0?"negative":"positive"),E=D.add(D).abs().subtract(T.abs()).sign(),I=Math.abs(h)/s%2==0,C=D.isZero()?Math.abs(h):D.cmp(T)?le(Math.abs(h),Math.abs(u),E,I,M):Math.abs(u),O=new TimeDuration(e.add(e.multiply(T.totalNs,e.BigInt(h)),e.multiply(D.totalNs,e.BigInt(s*t)))).fdiv(T.totalNs),$=C===Math.abs(u);return f={date:$?m:l,time:TimeDuration.ZERO},{nudgeResult:{duration:f,nudgedEpochNs:$?w:g,didExpandCalendarUnit:$},total:O}}function no(t,n,r,o,i,a,s,c,d){let h=t;const u=Kt(c)||o&&"day"===c,l=Ir(h)<0?-1:1;let m;return u?({nudgeResult:m}=to(l,h,n,r,o,i,s,c,d)):m=o?function(t,n,r,o,i,a,s,c){let d=n;const h=Sn(i,r.isoDate,d.date,"constrain"),u=xt(h,r.time),l=xt(Or(h.year,h.month,h.day+t),r.time),m=An(o,u,"compatible"),f=An(o,l,"compatible"),y=TimeDuration.fromEpochNsDiff(f,m);if(y.sign()!==t)throw new RangeError("time zone returned inconsistent Instants");const p=e.BigInt(at[s]*a);let g=d.time.round(p,c);const w=g.subtract(y),v=w.sign()!==-t;let b,D;return v?(b=t,g=w.round(p,c),D=g.addToEpochNs(f)):(b=0,D=g.addToEpochNs(m)),{duration:Jr(Nt(d.date,d.date.days+b),g),nudgedEpochNs:D,didExpandCalendarUnit:v}}(l,h,r,o,i,s,c,d):function(t,n,r,o,i,a){let s=t;const c=s.time.add24HourDays(s.date.days),d=c.round(e.BigInt(o*at[i]),a),h=d.subtract(c),{quotient:u}=c.divmod(Se),{quotient:l}=d.divmod(Se),m=Math.sign(l-u)===c.sign(),f=h.addToEpochNs(n);let y=0,p=d;return "date"===Vt(r)&&(y=l,p=d.add(TimeDuration.fromComponents(24*-l,0,0,0,0,0))),{duration:{date:Nt(s.date,y),time:p},nudgedEpochNs:f,didExpandCalendarUnit:m}}(h,n,a,s,c,d),h=m.duration,m.didExpandCalendarUnit&&"week"!==c&&(h=function(e,t,n,r,o,i,a,s){let c=t;if(s===a)return c;const d=it.indexOf(a);for(let t=it.indexOf(s)-1;t>=d;t--){const s=it[t];if("week"===s&&"week"!==a)continue;let d;switch(s){case "year":d={years:c.date.years+e,months:0,weeks:0,days:0};break;case "month":{const t=c.date.months+e;d=Nt(c.date,0,0,t);break}case "week":{const t=c.date.weeks+e;d=Nt(c.date,0,t);break}}const h=xt(Sn(i,r.isoDate,d,"constrain"),r.time);let u;if(u=o?An(o,h,"compatible"):pr(h),p(n,u)===-e)break;c={date:d,time:TimeDuration.ZERO};}return c}(l,h,m.nudgedEpochNs,r,o,i,a,Gt(c,"day"))),h}function ro(e,t,n,r,o,i){return Kt(i)||r&&"day"===i?to(Ir(e)<0?-1:1,e,t,n,r,o,1,i,"trunc").total:Yo(e.time.add24HourDays(e.date.days),i)}function oo(e,t,n,r,o,i,a){if(0==jo(e,t))return {date:{years:0,months:0,weeks:0,days:0},time:TimeDuration.ZERO};Br(e),Br(t);const s=Qr(e,t,n,r);return "nanosecond"===i&&1===o?s:no(s,pr(t),e,null,n,r,o,i,a)}function io(e,t,n,r,o,i,a,s){if("time"===Vt(o))return Xr(e,t,i,a,s);const c=eo(e,t,n,r,o);return "nanosecond"===a&&1===i?c:no(c,t,zn(n,e),n,r,o,i,a,s)}function ao(e,t,n,r,o,i){const a=nt.reduce(((e,t)=>{const o=t[0],i=t[1],a=t[2];return "datetime"!==n&&a!==n||r.includes(i)||e.push(i,o),e}),[]);let s=Wt(t,"largestUnit",n,"auto");if(r.includes(s))throw new RangeError(`largestUnit must be one of ${a.join(", ")}, not ${s}`);const c=Ft(t);let d=Ut(t,"trunc");"since"===e&&(d=function(e){switch(e){case "ceil":return "floor";case "floor":return "ceil";case "halfCeil":return "halfFloor";case "halfFloor":return "halfCeil";default:return e}}(d));const h=Wt(t,"smallestUnit",n,o);if(r.includes(h))throw new RangeError(`smallestUnit must be one of ${a.join(", ")}, not ${h}`);const u=Gt(i,h);if("auto"===s&&(s=u),Gt(s,h)!==s)throw new RangeError(`largestUnit ${s} cannot be smaller than smallestUnit ${h}`);const l={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[h];return void 0!==l&&Ht(c,l,false),{largestUnit:s,roundingIncrement:c,roundingMode:d,smallestUnit:h}}function so(e,t,n,r){const o=cn(n),i=ao(e,Zo(r),"time",[],"nanosecond","second");let a=_r(Xr(re(t,b),re(o,b),i.roundingIncrement,i.smallestUnit,i.roundingMode),i.largestUnit);return "since"===e&&(a=Sr(a)),a}function co(e,t,n,r){const o=rn(n),i=re(t,E),a=re(o,E);if(!xn(i,a))throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);const s=ao(e,Zo(r),"date",[],"day","day"),c=ce("%Temporal.Duration%"),d=re(t,D),h=re(o,D);if(0===Ro(d,h))return new c;let u={date:jn(i,d,h,s.largestUnit),time:TimeDuration.ZERO};if("day"!==s.smallestUnit||1!==s.roundingIncrement){const e=xt(d,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});u=no(u,pr(xt(h,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),e,null,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode);}let l=_r(u,"day");return "since"===e&&(l=Sr(l)),l}function ho(e,t,n,r){const o=an(n),i=re(t,E),a=re(o,E);if(!xn(i,a))throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);const s=ao(e,Zo(r),"datetime",[],"nanosecond","day"),c=ce("%Temporal.Duration%"),d=re(t,T),h=re(o,T);if(0===jo(d,h))return new c;let u=_r(oo(d,h,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode),s.largestUnit);return "since"===e&&(u=Sr(u)),u}function uo(e,t,n,r){const o=hn(n),i=ao(e,Zo(r),"time",[],"nanosecond","hour");let a=Vr(re(t,M),re(o,M));a=$o(a,i.roundingIncrement,i.smallestUnit,i.roundingMode);let s=_r(Jr({years:0,months:0,weeks:0,days:0},a),i.largestUnit);return "since"===e&&(s=Sr(s)),s}function lo(e,t,n,r){const o=ln(n),i=re(t,E),a=re(o,E);if(!xn(i,a))throw new RangeError(`cannot compute difference between months of ${i} and ${a} calendars`);const s=ao(e,Zo(r),"date",["week","day"],"month","year"),c=ce("%Temporal.Duration%");if(0==Ro(re(t,D),re(o,D)))return new c;const d=en(i,re(t,D),"year-month");d.day=1;const h=Ln(i,d,"constrain"),u=en(i,re(o,D),"year-month");u.day=1;const l=Ln(i,u,"constrain");let m={date:Nt(jn(i,h,l,s.largestUnit),0,0),time:TimeDuration.ZERO};if("month"!==s.smallestUnit||1!==s.roundingIncrement){const e=xt(h,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});m=no(m,pr(xt(l,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),e,null,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode);}let f=_r(m,"day");return "since"===e&&(f=Sr(f)),f}function mo(t,n,r,o){const i=fn(r),a=re(n,E),s=re(i,E);if(!xn(a,s))throw new RangeError(`cannot compute difference between dates of ${a} and ${s} calendars`);const c=ao(t,Zo(o),"datetime",[],"nanosecond","hour"),d=re(n,b),h=re(i,b),u=ce("%Temporal.Duration%");let l;if("date"!==Vt(c.largestUnit))l=_r(Xr(d,h,c.roundingIncrement,c.smallestUnit,c.roundingMode),c.largestUnit);else {const t=re(n,$);if(!Zn(t,re(i,$)))throw new RangeError("When calculating difference between time zones, largestUnit must be 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");if(e.equal(d,h))return new u;l=_r(io(d,h,t,a,c.largestUnit,c.roundingIncrement,c.smallestUnit,c.roundingMode),"hour");}return "since"===t&&(l=Sr(l)),l}function fo({hour:e,minute:t,second:n,millisecond:r,microsecond:o,nanosecond:i},a){let s=n,c=i;return s+=a.sec,c+=a.subsec,Yr(e,t,s,r,o,c)}function yo(e,t){const n=t.addToEpochNs(e);return Fr(n),n}function po(e,t,n,r,o="constrain"){if(0===Er(r.date))return yo(e,r.time);const i=zn(t,e);return yo(An(t,xt(Sn(n,i.isoDate,r.date,o),i.time),"compatible"),r.time)}function go(e,t,n){let r=sn(n);"subtract"===e&&(r=Sr(r));const o=Gt(Jt(t),Jt(r));if(Kt(o))throw new RangeError("For years, months, or weeks arithmetic, use date arithmetic relative to a starting point");const i=qr(t),a=qr(r);return _r(Jr({years:0,months:0,weeks:0,days:0},i.time.add(a.time)),o)}function wo(e,t,n){let r=sn(n);"subtract"===e&&(r=Sr(r));const o=Jt(r);if("date"===Vt(o))throw new RangeError(`Duration field ${o} not supported by Temporal.Instant. Try Temporal.ZonedDateTime instead.`);const i=qr(r);return Cn(yo(re(t,b),i.time))}function vo(e,t,n,r){const o=re(t,E);let i=sn(n);"subtract"===e&&(i=Sr(i));const a=Wr(i),s=Lt(Zo(r));return pn(Sn(o,re(t,D),a,s),o)}function bo(e,t,n,r){let o=sn(n);"subtract"===e&&(o=Sr(o));const i=Lt(Zo(r)),a=re(t,E),s=qr(o),c=re(t,T),d=fo(c.time,s.time),h=Nt(s.date,d.deltaDays);return zr(h.years,h.months,h.weeks,h.days,0,0,0,0,0,0),wn(xt(Sn(a,c.isoDate,h,i),d),a)}function Do(e,t,n){let r=sn(n);"subtract"===e&&(r=Sr(r));const o=qr(r),{hour:i,minute:a,second:s,millisecond:c,microsecond:d,nanosecond:h}=fo(re(t,M),o.time);return Tn(jt(i,a,s,c,d,h,"reject"))}function To(e,t,n,r){let o=sn(n);"subtract"===e&&(o=Sr(o));const i=Lt(Zo(r)),a=Mr(o),s=re(t,E),c=en(s,re(t,D),"year-month");c.day=1;let d=Ln(s,c,"constrain");if(a<0){const e=Sn(s,d,{months:1},"constrain");d=Or(e.year,e.month,e.day-1);}const h=Wr(o);return Lr(d),En(Pn(s,en(s,Sn(s,d,h,i),"year-month"),i),s)}function Mo(e,t,n,r){let o=sn(n);"subtract"===e&&(o=Sr(o));const i=Lt(Zo(r)),a=re(t,$),s=re(t,E),c=Ar(o);return $n(po(re(t,b),a,s,c,i),a,s)}function Eo(e,t,n){const r=Math.trunc(e/t),o=e%t,i=e<0?"negative":"positive",a=Math.abs(r),s=a+1,c=Bo(Math.abs(2*o)-t),d=a%2==0,h=ue(n,i),u=0===o?a:le(a,s,c,d,h);return t*("positive"===i?u:-u)}function Io(o,i,a,s){const c=at[a]*i;return function(o,i,a){const s=m(o),c=m(i),d=e.divide(s,c),h=e.remainder(s,c),u=ue(a,"positive");let l,g;e.lessThan(s,t)?(l=e.subtract(d,n),g=d):(l=d,g=e.add(d,n));const w=p(y(e.multiply(h,r)),c)*(e.lessThan(s,t)?-1:1)+0,v=e.equal(h,t)?d:le(l,g,w,f(l),u);return e.multiply(v,c)}(o,e.BigInt(c),s)}function Co(e,t,n,r){Zr(e);const{year:o,month:i,day:a}=e.isoDate,s=Oo(e.time,t,n,r);return xt(Or(o,i,a+s.deltaDays),s)}function Oo({hour:e,minute:t,second:n,millisecond:r,microsecond:o,nanosecond:i},a,s,c){let d;switch(s){case "day":case "hour":d=1e3*(1e3*(1e3*(60*(60*e+t)+n)+r)+o)+i;break;case "minute":d=1e3*(1e3*(1e3*(60*t+n)+r)+o)+i;break;case "second":d=1e3*(1e3*(1e3*n+r)+o)+i;break;case "millisecond":d=1e3*(1e3*r+o)+i;break;case "microsecond":d=1e3*o+i;break;case "nanosecond":d=i;}const h=at[s],u=Eo(d,h*a,c)/h;switch(s){case "day":return {deltaDays:u,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0};case "hour":return Yr(u,0,0,0,0,0);case "minute":return Yr(e,u,0,0,0,0);case "second":return Yr(e,t,u,0,0,0);case "millisecond":return Yr(e,t,n,u,0,0);case "microsecond":return Yr(e,t,n,r,u,0);case "nanosecond":return Yr(e,t,n,r,o,u);default:throw new Error(`Invalid unit ${s}`)}}function $o(t,n,r,o){const i=at[r];return t.round(e.BigInt(i*n),o)}function Yo(t,n){const r=at[n];return t.fdiv(e.BigInt(r))}function Ro(e,t){return e.year!==t.year?Bo(e.year-t.year):e.month!==t.month?Bo(e.month-t.month):e.day!==t.day?Bo(e.day-t.day):0}function So(e,t){return e.hour!==t.hour?Bo(e.hour-t.hour):e.minute!==t.minute?Bo(e.minute-t.minute):e.second!==t.second?Bo(e.second-t.second):e.millisecond!==t.millisecond?Bo(e.millisecond-t.millisecond):e.microsecond!==t.microsecond?Bo(e.microsecond-t.microsecond):e.nanosecond!==t.nanosecond?Bo(e.nanosecond-t.nanosecond):0}function jo(e,t){const n=Ro(e.isoDate,t.isoDate);return 0!==n?n:So(e.time,t.time)}function ko(e){const t=Lo(e);return void 0!==globalThis.BigInt?globalThis.BigInt(t.toString(10)):t}function No(t,n){const r=m(t),{quotient:o,remainder:i}=g(r,c);let a=e.toNumber(o);return "floor"===n&&e.toNumber(i)<0&&(a-=1),"ceil"===n&&e.toNumber(i)>0&&(a+=1),a}function xo(t){if(!Number.isInteger(t))throw new RangeError("epoch milliseconds must be an integer");return e.multiply(e.BigInt(t),c)}function Lo(t){let n=t;if("object"==typeof t){const e=t[Symbol.toPrimitive];e&&"function"==typeof e&&(n=e.call(t,"number"));}if("number"==typeof n)throw new TypeError("cannot convert number to bigint");return "bigint"==typeof n?e.BigInt(n.toString(10)):e.BigInt(n)}const Po=(()=>{let t=e.BigInt(Date.now()%1e6);return ()=>{const n=Date.now(),r=e.BigInt(n),o=e.add(xo(n),t);return t=e.remainder(r,c),e.greaterThan(o,Ne)?Ne:e.lessThan(o,xe)?xe:o}})();function Uo(){return (new Intl.DateTimeFormat).resolvedOptions().timeZone}function Bo(e){return e<0?-1:e>0?1:e}function Zo(e){if(void 0===e)return Object.create(null);if(Ae(e)&&null!==e)return e;throw new TypeError("Options parameter must be an object, not "+(null===e?"null":typeof e))}function Fo(e,t){const n=Object.create(null);return n[e]=t,n}function Ho(e,t,n,r){let o=e[t];if(void 0!==o){if(o=We(o),!n.includes(o))throw new RangeError(`${t} must be one of ${n.join(", ")}, not ${o}`);return o}if(r===qt)throw new RangeError(`${t} option is required`);return r}function zo(e){const t=Ao(e);if(!He.includes(Ao(t)))throw new RangeError(`invalid calendar identifier ${t}`);switch(t){case "ethiopic-amete-alem":return "ethioaa";case "islamicc":return "islamic-civil"}return t}function Ao(e){let t="";for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t+=r>=65&&r<=90?String.fromCharCode(r+32):String.fromCharCode(r);}return t}function qo(e){throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${"PlainMonthDay"===e?"Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))":`Temporal.${e}.compare(obj1, obj2)`}, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use properties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), not str + obj. In React, coerce to a string before rendering a Temporal object.`)}const Wo=new RegExp(`^${be.source}$`),_o=new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);function Jo(e,t,n,r=e(t),o=e(n)){let i=t,a=n,s=r,c=o;for(;a-i>1;){let t=Math.trunc((i+a)/2);const n=e(t);n===s?(i=t,s=n):n===c&&(a=t,c=n);}return a}function Go(e){return [...e]}function Ko(e,t){if("gregory"!==e&&"iso8601"!==e)return;const n=Xo[e];let r=t.year;const{dayOfWeek:o,dayOfYear:i,daysInYear:a}=n.isoToDate(t,{dayOfWeek:true,dayOfYear:true,daysInYear:true}),s=n.getFirstDayOfWeek(),c=n.getMinimalDaysInFirstWeek();let d=(o+7-s)%7,h=(o-i+7001-s)%7,u=Math.floor((i-1+h)/7);if(7-h>=c&&++u,0==u)u=function(e,t,n,r){let o=(r-e-n+1)%7;o<0&&(o+=7);let i=Math.floor((n+o-1)/7);return 7-o>=t&&++i,i}(s,c,i+n.isoToDate(n.dateAdd(t,{years:-1},"constrain"),{daysInYear:true}).daysInYear,o),r--;else if(i>=a-5){let e=(d+a-i)%7;e<0&&(e+=7),6-e>=c&&i+7-d>a&&(u=1,r++);}return {week:u,year:r}}function Vo(e,t,n,r,o){if(t!==o.year){if(e*(t-o.year)>0)return  true}else if(n!==o.month){if(e*(n-o.month)>0)return  true}else if(r!==o.day&&e*(r-o.day)>0)return  true;return  false}const Xo={};function Qo(e){if(!e.startsWith("M"))throw new RangeError(`Invalid month code: ${e}.  Month codes must start with M.`);const t=+e.slice(1);if(Number.isNaN(t))throw new RangeError(`Invalid month code: ${e}`);return t}function ei(e,t=false){return `M${`${e}`.padStart(2,"0")}${t?"L":""}`}function ti(e,t=void 0,n=12){let{month:r,monthCode:o}=e;if(void 0===o){if(void 0===r)throw new TypeError("Either month or monthCode are required");"reject"===t&&Nr(r,1,n),"constrain"===t&&(r=jr(r,1,n)),o=ei(r);}else {const e=Qo(o);if(o!==ei(e))throw new RangeError(`Invalid month code: ${o}`);if(void 0!==r&&r!==e)throw new RangeError(`monthCode ${o} and month ${r} must match if both are present`);if(r=e,r<1||r>n)throw new RangeError(`Invalid monthCode: ${o}`)}return {...e,month:r,monthCode:o}}Xo.iso8601={resolveFields(e,t){if(("date"===t||"year-month"===t)&&void 0===e.year)throw new TypeError("year is required");if(("date"===t||"month-day"===t)&&void 0===e.day)throw new TypeError("day is required");Object.assign(e,ti(e));},dateToISO:(e,t)=>St(e.year,e.month,e.day,t),monthDayToISOReferenceDate(e,t){const{month:n,day:r}=St(e.year??1972,e.month,e.day,t);return {month:n,day:r,year:1972}},extraFields:()=>[],fieldKeysToIgnore(e){const t=new Set;for(let n=0;n<e.length;n++){const r=e[n];t.add(r),"month"===r?t.add("monthCode"):"monthCode"===r&&t.add("month");}return Go(t)},dateAdd(e,{years:t=0,months:n=0,weeks:r=0,days:o=0},i){let{year:a,month:s,day:c}=e;return a+=t,s+=n,({year:a,month:s}=Cr(a,s)),({year:a,month:s,day:c}=St(a,s,c,i)),c+=o+7*r,Or(a,s,c)},dateUntil(e,t,n){const r=-Ro(e,t);if(0===r)return {years:0,months:0,weeks:0,days:0};let o,i=0,a=0;if("year"===n||"month"===n){let s=t.year-e.year;for(0!==s&&(s-=r);!Vo(r,e.year+s,e.month,e.day,t);)i=s,s+=r;let c=r;for(o=Cr(e.year+i,e.month+c);!Vo(r,o.year,o.month,e.day,t);)a=c,c+=r,o=Cr(o.year,o.month+r);"month"===n&&(a+=12*i,i=0);}o=Cr(e.year+i,e.month+a);const s=kr(o.year,o.month,e.day);let c=0,d=Gr(t.year,t.month-1,t.day)-Gr(s.year,s.month-1,s.day);return "week"===n&&(c=Math.trunc(d/7),d%=7),{years:i,months:a,weeks:c,days:d}},isoToDate({year:e,month:t,day:n},r){const o={era:void 0,eraYear:void 0,year:e,month:t,day:n,daysInWeek:7,monthsInYear:12};if(r.monthCode&&(o.monthCode=ei(t)),r.dayOfWeek){const r=t+(t<3?10:-2),i=e-(t<3?1:0),a=Math.floor(i/100),s=i-100*a,c=(n+Math.floor(2.6*r-.2)+(s+Math.floor(s/4))+(Math.floor(a/4)-2*a))%7;o.dayOfWeek=c+(c<=0?7:0);}if(r.dayOfYear){let r=n;for(let n=t-1;n>0;n--)r+=Tr(e,n);o.dayOfYear=r;}return r.weekOfYear&&(o.weekOfYear=Ko("iso8601",{year:e,month:t,day:n})),r.daysInMonth&&(o.daysInMonth=Tr(e,t)),(r.daysInYear||r.inLeapYear)&&(o.inLeapYear=Dr(e),o.daysInYear=o.inLeapYear?366:365),o},getFirstDayOfWeek:()=>1,getMinimalDaysInFirstWeek:()=>4};class OneObjectCache{constructor(e){if(this.map=new Map,this.calls=0,this.hits=0,this.misses=0,void 0!==e){let t=0;for(const n of e.map.entries()){if(++t>OneObjectCache.MAX_CACHE_ENTRIES)break;this.map.set(...n);}}}get(e){const t=this.map.get(e);return t&&(this.hits++,this.report()),this.calls++,t}set(e,t){this.map.set(e,t),this.misses++,this.report();}report(){}setObject(e){if(OneObjectCache.objectMap.get(e))throw new RangeError("object already cached");OneObjectCache.objectMap.set(e,this),this.report();}static getCacheForObject(e){let t=OneObjectCache.objectMap.get(e);return t||(t=new OneObjectCache,OneObjectCache.objectMap.set(e,t)),t}}function ni({isoYear:e,isoMonth:t,isoDay:n}){return `${Jn(e)}-${Gn(t)}-${Gn(n)}T00:00Z`}function ri(e,t){return {years:e.year-t.year,months:e.month-t.month,days:e.day-t.day}}OneObjectCache.objectMap=new WeakMap,OneObjectCache.MAX_CACHE_ENTRIES=1e3;class HelperBase{constructor(){this.eras=[],this.hasEra=false,this.erasBeginMidYear=false;}getFormatter(){return void 0===this.formatter&&(this.formatter=new Intl.DateTimeFormat(`en-US-u-ca-${this.id}`,{day:"numeric",month:"numeric",year:"numeric",era:"short",timeZone:"UTC"})),this.formatter}getCalendarParts(e){let t=this.getFormatter(),n=new Date(e);if("-271821-04-19T00:00Z"===e){const e=t.resolvedOptions();t=new Intl.DateTimeFormat(e.locale,{...e,timeZone:"Etc/GMT+1"}),n=new Date("-271821-04-20T00:00Z");}try{return t.formatToParts(n)}catch(t){throw new RangeError(`Invalid ISO date: ${e}`)}}isoToCalendarDate(e,t){const{year:n,month:r,day:o}=e,i=JSON.stringify({func:"isoToCalendarDate",isoYear:n,isoMonth:r,isoDay:o,id:this.id}),a=t.get(i);if(a)return a;const s=ni({isoYear:n,isoMonth:r,isoDay:o}),c=this.getCalendarParts(s),d={};for(let e=0;e<c.length;e++){const{type:t,value:n}=c[e];if("year"!==t&&"relatedYear"!==t||(this.hasEra?d.eraYear=+n:d.year=+n),"month"===t){const e=/^([0-9]*)(.*?)$/.exec(n);if(!e||3!=e.length||!e[1]&&!e[2])throw new RangeError(`Unexpected month: ${n}`);if(d.month=e[1]?+e[1]:1,d.month<1)throw new RangeError(`Invalid month ${n} from ${s}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10527)`);if(d.month>13)throw new RangeError(`Invalid month ${n} from ${s}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);e[2]&&(d.monthExtra=e[2]);}"day"===t&&(d.day=+n),this.hasEra&&"era"===t&&null!=n&&""!==n&&(d.era=n.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu,"").replace(/ /g,"-").toLowerCase());}if(this.hasEra&&void 0===d.eraYear)throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);if(this.hasEra){const e=this.eras.find((e=>d.era===e.genericName));e&&(d.era=e.code);}if(this.reviseIntlEra){const{era:t,eraYear:n}=this.reviseIntlEra(d,e);d.era=t,d.eraYear=n;}this.checkIcuBugs&&this.checkIcuBugs(e);const h=this.adjustCalendarDate(d,t,"constrain",true);if(void 0===h.year)throw new RangeError(`Missing year converting ${JSON.stringify(e)}`);if(void 0===h.month)throw new RangeError(`Missing month converting ${JSON.stringify(e)}`);if(void 0===h.day)throw new RangeError(`Missing day converting ${JSON.stringify(e)}`);return t.set(i,h),["constrain","reject"].forEach((n=>{const r=JSON.stringify({func:"calendarToIsoDate",year:h.year,month:h.month,day:h.day,overflow:n,id:this.id});t.set(r,e);})),h}validateCalendarDate(e){const{month:t,year:n,day:r,eraYear:o,monthCode:i,monthExtra:a}=e;if(void 0!==a)throw new RangeError("Unexpected `monthExtra` value");if(void 0===n&&void 0===o)throw new TypeError("year or eraYear is required");if(void 0===t&&void 0===i)throw new TypeError("month or monthCode is required");if(void 0===r)throw new RangeError("Missing day");if(void 0!==i){if("string"!=typeof i)throw new RangeError("monthCode must be a string, not "+typeof i);if(!/^M([01]?\d)(L?)$/.test(i))throw new RangeError(`Invalid monthCode: ${i}`)}if(this.hasEra&&void 0===e.era!=(void 0===e.eraYear))throw new TypeError("properties era and eraYear must be provided together")}adjustCalendarDate(e,t=void 0,n="constrain",r=false){if("lunisolar"===this.calendarType)throw new RangeError("Override required for lunisolar calendars");let o=e;this.validateCalendarDate(o);const i=this.monthsInYear(o,t);let{month:a,monthCode:s}=o;return ({month:a,monthCode:s}=ti(o,n,i)),{...o,month:a,monthCode:s}}regulateMonthDayNaive(e,t,n){const r=this.monthsInYear(e,n);let{month:o,day:i}=e;return "reject"===t?(Nr(o,1,r),Nr(i,1,this.maximumMonthLength(e))):(o=jr(o,1,r),i=jr(i,1,this.maximumMonthLength({...e,month:o}))),{...e,month:o,day:i}}calendarToIsoDate(e,t="constrain",n){const r=e;let o=this.adjustCalendarDate(e,n,t,false);o=this.regulateMonthDayNaive(o,t,n);const{year:i,month:a,day:s}=o,c=JSON.stringify({func:"calendarToIsoDate",year:i,month:a,day:s,overflow:t,id:this.id});let d,h=n.get(c);if(h)return h;if(void 0!==r.year&&void 0!==r.month&&void 0!==r.day&&(r.year!==o.year||r.month!==o.month||r.day!==o.day)&&(d=JSON.stringify({func:"calendarToIsoDate",year:r.year,month:r.month,day:r.day,overflow:t,id:this.id}),h=n.get(d),h))return h;let u=this.estimateIsoDate({year:i,month:a,day:s});const l=e=>{let r=this.addDaysIso(u,e);if(o.day>this.minimumMonthLength(o)){let e=this.isoToCalendarDate(r,n);for(;e.month!==a||e.year!==i;){if("reject"===t)throw new RangeError(`day ${s} does not exist in month ${a} of year ${i}`);r=this.addDaysIso(r,-1),e=this.isoToCalendarDate(r,n);}}return r};let m=0,f=this.isoToCalendarDate(u,n),y=ri(o,f);if(0!==y.years||0!==y.months||0!==y.days){const e=365*y.years+30*y.months+y.days;u=this.addDaysIso(u,e),f=this.isoToCalendarDate(u,n),y=ri(o,f),0===y.years&&0===y.months?u=l(y.days):m=this.compareCalendarDates(o,f);}let p=8;for(;m;){u=this.addDaysIso(u,m*p);const e=f;f=this.isoToCalendarDate(u,n);const i=m;if(m=this.compareCalendarDates(o,f),m)if(y=ri(o,f),0===y.years&&0===y.months)u=l(y.days),m=0;else if(i&&m!==i)if(p>1)p/=2;else {if("reject"===t)throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({...r})}`);this.compareCalendarDates(f,e)>0&&(u=this.addDaysIso(u,-1)),m=0;}}if(n.set(c,u),d&&n.set(d,u),void 0===o.year||void 0===o.month||void 0===o.day||void 0===o.monthCode||this.hasEra&&(void 0===o.era||void 0===o.eraYear))throw new RangeError("Unexpected missing property");return u}compareCalendarDates(e,t){return e.year!==t.year?Bo(e.year-t.year):e.month!==t.month?Bo(e.month-t.month):e.day!==t.day?Bo(e.day-t.day):0}regulateDate(e,t="constrain",n){const r=this.calendarToIsoDate(e,t,n);return this.isoToCalendarDate(r,n)}addDaysIso(e,t){return Or(e.year,e.month,e.day+t)}addDaysCalendar(e,t,n){const r=this.calendarToIsoDate(e,"constrain",n),o=this.addDaysIso(r,t);return this.isoToCalendarDate(o,n)}addMonthsCalendar(e,t,n,r){let o=e;const{day:i}=o;for(let e=0,n=Math.abs(t);e<n;e++){const{month:e}=o,n=o,a=t<0?-Math.max(i,this.daysInPreviousMonth(o,r)):this.daysInMonth(o,r),s=this.calendarToIsoDate(o,"constrain",r);let c=this.addDaysIso(s,a);if(o=this.isoToCalendarDate(c,r),t>0){const t=this.monthsInYear(n,r);for(;o.month-1!=e%t;)c=this.addDaysIso(c,-1),o=this.isoToCalendarDate(c,r);}o.day!==i&&(o=this.regulateDate({...o,day:i},"constrain",r));}if("reject"===n&&o.day!==i)throw new RangeError(`Day ${i} does not exist in resulting calendar month`);return o}addCalendar(e,{years:t=0,months:n=0,weeks:r=0,days:o=0},i,a){const{year:s,day:c,monthCode:d}=e,h=this.adjustCalendarDate({year:s+t,monthCode:d,day:c},a),u=this.addMonthsCalendar(h,n,i,a),l=o+7*r;return this.addDaysCalendar(u,l,a)}untilCalendar(e,t,n,r){let o=0,i=0,a=0,s=0;switch(n){case "day":o=this.calendarDaysUntil(e,t,r);break;case "week":{const n=this.calendarDaysUntil(e,t,r);o=n%7,i=(n-o)/7;break}case "month":case "year":{const i=this.compareCalendarDates(t,e);if(!i)return {years:0,months:0,weeks:0,days:0};const c=t.year-e.year,d=t.day-e.day;if("year"===n&&c){let n=0;t.monthCode>e.monthCode&&(n=1),t.monthCode<e.monthCode&&(n=-1),n||(n=Math.sign(d)),s=n*i<0?c-i:c;}let h,u=s?this.addCalendar(e,{years:s},"constrain",r):e;do{a+=i,h=u,u=this.addMonthsCalendar(h,i,"constrain",r),u.day!==e.day&&(u=this.regulateDate({...u,day:e.day},"constrain",r));}while(this.compareCalendarDates(t,u)*i>=0);a-=i,o=this.calendarDaysUntil(h,t,r);break}}return {years:s,months:a,weeks:i,days:o}}daysInMonth(e,t){const{day:n}=e,r=this.maximumMonthLength(e),o=this.minimumMonthLength(e);if(o===r)return o;const i=n<=r-o?r:o,a=this.calendarToIsoDate(e,"constrain",t),s=this.addDaysIso(a,i),c=this.isoToCalendarDate(s,t),d=this.addDaysIso(s,-c.day);return this.isoToCalendarDate(d,t).day}daysInPreviousMonth(e,t){const{day:n,month:r,year:o}=e;let i={year:r>1?o:o-1,month:r,day:1};const a=r>1?r-1:this.monthsInYear(i,t);i={...i,month:a};const s=this.minimumMonthLength(i),c=this.maximumMonthLength(i);if(s===c)return c;const d=this.calendarToIsoDate(e,"constrain",t),h=this.addDaysIso(d,-n);return this.isoToCalendarDate(h,t).day}startOfCalendarYear(e){return {year:e.year,month:1,monthCode:"M01",day:1}}startOfCalendarMonth(e){return {year:e.year,month:e.month,day:1}}calendarDaysUntil(e,t,n){const r=this.calendarToIsoDate(e,"constrain",n),o=this.calendarToIsoDate(t,"constrain",n);return Gr(o.year,o.month-1,o.day)-Gr(r.year,r.month-1,r.day)}monthDaySearchStartYear(e,t){return 1972}monthDayFromFields(e,t,n){let r,o,i,a,s,{era:c,eraYear:d,year:h,month:u,monthCode:l,day:m}=e;if(void 0!==u&&void 0===h&&(!this.hasEra||void 0===c||void 0===d))throw new TypeError("when month is present, year (or era and eraYear) are required");(void 0===l||void 0!==h||this.hasEra&&void 0!==d)&&({monthCode:l,day:m}=this.isoToCalendarDate(this.calendarToIsoDate(e,t,n),n));const f={year:this.monthDaySearchStartYear(l,m),month:12,day:31},y=this.isoToCalendarDate(f,n),p=y.monthCode>l||y.monthCode===l&&y.day>=m?y.year:y.year-1;for(let e=0;e<20;e++){const c=this.adjustCalendarDate({day:m,monthCode:l,year:p-e},n),d=this.calendarToIsoDate(c,"constrain",n),h=this.isoToCalendarDate(d,n);if(({year:r,month:o,day:i}=d),h.monthCode===l&&h.day===m)return {month:o,day:i,year:r};if("constrain"===t){const e=this.maxLengthOfMonthCodeInAnyYear(h.monthCode);if(h.monthCode===l&&h.day===e&&m>e)return {month:o,day:i,year:r};(void 0===a||h.monthCode===a.monthCode&&h.day>a.day)&&(a=h,s=d);}}if("constrain"===t&&void 0!==s)return s;throw new RangeError(`No recent ${this.id} year with monthCode ${l} and day ${m}`)}getFirstDayOfWeek(){}getMinimalDaysInFirstWeek(){}}class HebrewHelper extends HelperBase{constructor(){super(...arguments),this.id="hebrew",this.calendarType="lunisolar",this.months={Tishri:{leap:1,regular:1,monthCode:"M01",days:30},Heshvan:{leap:2,regular:2,monthCode:"M02",days:{min:29,max:30}},Kislev:{leap:3,regular:3,monthCode:"M03",days:{min:29,max:30}},Tevet:{leap:4,regular:4,monthCode:"M04",days:29},Shevat:{leap:5,regular:5,monthCode:"M05",days:30},Adar:{leap:void 0,regular:6,monthCode:"M06",days:29},"Adar I":{leap:6,regular:void 0,monthCode:"M05L",days:30},"Adar II":{leap:7,regular:void 0,monthCode:"M06",days:29},Nisan:{leap:8,regular:7,monthCode:"M07",days:30},Iyar:{leap:9,regular:8,monthCode:"M08",days:29},Sivan:{leap:10,regular:9,monthCode:"M09",days:30},Tamuz:{leap:11,regular:10,monthCode:"M10",days:29},Av:{leap:12,regular:11,monthCode:"M11",days:30},Elul:{leap:13,regular:12,monthCode:"M12",days:29}};}inLeapYear(e){const{year:t}=e;return (7*t+1)%19<7}monthsInYear(e){return this.inLeapYear(e)?13:12}minimumMonthLength(e){return this.minMaxMonthLength(e,"min")}maximumMonthLength(e){return this.minMaxMonthLength(e,"max")}minMaxMonthLength(e,t){const{month:n,year:r}=e,o=this.getMonthCode(r,n),i=Object.entries(this.months).find((e=>e[1].monthCode===o));if(void 0===i)throw new RangeError(`unmatched Hebrew month: ${n}`);const a=i[1].days;return "number"==typeof a?a:a[t]}maxLengthOfMonthCodeInAnyYear(e){return ["M04","M06","M08","M10","M12"].includes(e)?29:30}estimateIsoDate(e){const{year:t}=e;return {year:t-3760,month:1,day:1}}getMonthCode(e,t){return this.inLeapYear({year:e})?6===t?ei(5,true):ei(t<6?t:t-1):ei(t)}adjustCalendarDate(e,t,n="constrain",r=false){let{year:o,month:i,monthCode:a,day:s,monthExtra:c}=e;if(void 0===o)throw new TypeError("Missing property: year");if(r){if(c){const e=this.months[c];if(!e)throw new RangeError(`Unrecognized month from formatToParts: ${c}`);i=this.inLeapYear({year:o})?e.leap:e.regular;}return a=this.getMonthCode(o,i),{year:o,month:i,day:s,monthCode:a}}if(this.validateCalendarDate(e),void 0===i)if(a.endsWith("L")){if("M05L"!==a)throw new RangeError(`Hebrew leap month must have monthCode M05L, not ${a}`);if(i=6,!this.inLeapYear({year:o})){if("reject"===n)throw new RangeError(`Hebrew monthCode M05L is invalid in year ${o} which is not a leap year`);i=6,a="M06";}}else {i=Qo(a),this.inLeapYear({year:o})&&i>=6&&i++;const e=this.monthsInYear({year:o});if(i<1||i>e)throw new RangeError(`Invalid monthCode: ${a}`)}else if("reject"===n?(Nr(i,1,this.monthsInYear({year:o})),Nr(s,1,this.maximumMonthLength({year:o,month:i}))):(i=jr(i,1,this.monthsInYear({year:o})),s=jr(s,1,this.maximumMonthLength({year:o,month:i}))),void 0===a)a=this.getMonthCode(o,i);else if(this.getMonthCode(o,i)!==a)throw new RangeError(`monthCode ${a} doesn't correspond to month ${i} in Hebrew year ${o}`);return {...e,day:s,month:i,monthCode:a,year:o}}}class IslamicBaseHelper extends HelperBase{constructor(){super(...arguments),this.calendarType="lunar",this.DAYS_PER_ISLAMIC_YEAR=354+11/30,this.DAYS_PER_ISO_YEAR=365.2425;}inLeapYear(e,t){const n={year:e.year,month:1,monthCode:"M01",day:1},r={year:e.year+1,month:1,monthCode:"M01",day:1};return 355===this.calendarDaysUntil(n,r,t)}monthsInYear(){return 12}minimumMonthLength(){return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(){return 30}estimateIsoDate(e){const{year:t}=this.adjustCalendarDate(e);return {year:Math.floor(t*this.DAYS_PER_ISLAMIC_YEAR/this.DAYS_PER_ISO_YEAR)+622,month:1,day:1}}}class IslamicHelper extends IslamicBaseHelper{constructor(){super(...arguments),this.id="islamic";}}class IslamicUmalquraHelper extends IslamicBaseHelper{constructor(){super(...arguments),this.id="islamic-umalqura";}}class IslamicTblaHelper extends IslamicBaseHelper{constructor(){super(...arguments),this.id="islamic-tbla";}}class IslamicCivilHelper extends IslamicBaseHelper{constructor(){super(...arguments),this.id="islamic-civil";}}class IslamicRgsaHelper extends IslamicBaseHelper{constructor(){super(...arguments),this.id="islamic-rgsa";}}class IslamicCcHelper extends IslamicBaseHelper{constructor(){super(...arguments),this.id="islamicc";}}class PersianHelper extends HelperBase{constructor(){super(...arguments),this.id="persian",this.calendarType="solar";}inLeapYear(e,t){return 30===this.daysInMonth({year:e.year,month:12,day:1},t)}monthsInYear(){return 12}minimumMonthLength(e){const{month:t}=e;return 12===t?29:t<=6?31:30}maximumMonthLength(e){const{month:t}=e;return 12===t?30:t<=6?31:30}maxLengthOfMonthCodeInAnyYear(e){return Qo(e)<=6?31:30}estimateIsoDate(e){const{year:t}=this.adjustCalendarDate(e);return {year:t+621,month:1,day:1}}}class IndianHelper extends HelperBase{constructor(){super(...arguments),this.id="indian",this.calendarType="solar",this.months={1:{length:30,month:3,day:22,leap:{length:31,month:3,day:21}},2:{length:31,month:4,day:21},3:{length:31,month:5,day:22},4:{length:31,month:6,day:22},5:{length:31,month:7,day:23},6:{length:31,month:8,day:23},7:{length:30,month:9,day:23},8:{length:30,month:10,day:23},9:{length:30,month:11,day:22},10:{length:30,month:12,day:22},11:{length:30,month:1,nextYear:true,day:21},12:{length:30,month:2,nextYear:true,day:20}},this.vulnerableToBceBug="10/11/-79 Saka"!==new Date("0000-01-01T00:00Z").toLocaleDateString("en-US-u-ca-indian",{timeZone:"UTC"});}inLeapYear(e){return oi(e.year+78)}monthsInYear(){return 12}minimumMonthLength(e){return this.getMonthInfo(e).length}maximumMonthLength(e){return this.getMonthInfo(e).length}maxLengthOfMonthCodeInAnyYear(e){const t=Qo(e);let n=this.months[t];return n=n.leap??n,n.length}getMonthInfo(e){const{month:t}=e;let n=this.months[t];if(void 0===n)throw new RangeError(`Invalid month: ${t}`);return this.inLeapYear(e)&&n.leap&&(n=n.leap),n}estimateIsoDate(e){const t=this.adjustCalendarDate(e),n=this.getMonthInfo(t);return Or(t.year+78+(n.nextYear?1:0),n.month,n.day+t.day-1)}checkIcuBugs(e){if(this.vulnerableToBceBug&&e.year<1)throw new RangeError(`calendar '${this.id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`)}}function oi(e){return e%4==0&&(e%100!=0||e%400==0)}class GregorianBaseHelperFixedEpoch extends HelperBase{constructor(e,t){super(),this.calendarType="solar",this.id=e,this.isoEpoch=t;}inLeapYear(e){const{year:t}=this.estimateIsoDate({month:1,day:1,year:e.year});return oi(t)}monthsInYear(){return 12}minimumMonthLength(e){const{month:t}=e;return 2===t?this.inLeapYear(e)?29:28:[4,6,9,11].indexOf(t)>=0?30:31}maximumMonthLength(e){return this.minimumMonthLength(e)}maxLengthOfMonthCodeInAnyYear(e){return [31,29,31,30,31,30,31,31,30,31,30,31][Qo(e)-1]}estimateIsoDate(e){const t=this.adjustCalendarDate(e);return St(t.year+this.isoEpoch.year,t.month+this.isoEpoch.month,t.day+this.isoEpoch.day,"constrain")}}class GregorianBaseHelper extends HelperBase{constructor(e,t){super(),this.hasEra=true,this.calendarType="solar",this.id=e;const{eras:n,anchorEra:r}=function(e){let t,n=e;if(0===n.length)throw new RangeError("Invalid era data: eras are required");if(1===n.length&&n[0].reverseOf)throw new RangeError("Invalid era data: anchor era cannot count years backwards");if(1===n.length&&!n[0].code)throw new RangeError("Invalid era data: at least one named era is required");if(n.filter((e=>null!=e.reverseOf)).length>1)throw new RangeError("Invalid era data: only one era can count years backwards");n.forEach((e=>{if(e.isAnchor||!e.anchorEpoch&&!e.reverseOf){if(t)throw new RangeError("Invalid era data: cannot have multiple anchor eras");t=e,e.anchorEpoch={year:e.hasYearZero?0:1};}else if(!e.code)throw new RangeError("If era name is blank, it must be the anchor era")})),n=n.filter((e=>e.code)),n.forEach((e=>{const{reverseOf:t}=e;if(t){const r=n.find((e=>e.code===t));if(void 0===r)throw new RangeError(`Invalid era data: unmatched reverseOf era: ${t}`);e.reverseOf=r,e.anchorEpoch=r.anchorEpoch,e.isoEpoch=r.isoEpoch;} void 0===e.anchorEpoch.month&&(e.anchorEpoch.month=1),void 0===e.anchorEpoch.day&&(e.anchorEpoch.day=1);})),n.sort(((e,t)=>{if(e.reverseOf)return 1;if(t.reverseOf)return  -1;if(!e.isoEpoch||!t.isoEpoch)throw new RangeError("Invalid era data: missing ISO epoch");return t.isoEpoch.year-e.isoEpoch.year}));const r=n[n.length-1].reverseOf;if(r&&r!==n[n.length-2])throw new RangeError("Invalid era data: invalid reverse-sign era");return n.forEach(((e,t)=>{e.genericName="era"+(n.length-1-t);})),{eras:n,anchorEra:t||n[0]}}(t);this.anchorEra=r,this.eras=n;}inLeapYear(e){const{year:t}=this.estimateIsoDate({month:1,day:1,year:e.year});return oi(t)}monthsInYear(){return 12}minimumMonthLength(e){const{month:t}=e;return 2===t?this.inLeapYear(e)?29:28:[4,6,9,11].indexOf(t)>=0?30:31}maximumMonthLength(e){return this.minimumMonthLength(e)}maxLengthOfMonthCodeInAnyYear(e){return [31,29,31,30,31,30,31,31,30,31,30,31][Qo(e)-1]}completeEraYear(e){const t=(t,n,r)=>{const o=e[t];if(null!=o&&o!=n&&!(r||[]).includes(o)){const e=r?.[0];throw new RangeError(`Input ${t} ${o} doesn't match calculated value ${e?`${n} (also called ${e})`:n}`)}},n=t=>{let n;const r={...e,year:t},o=this.eras.find(((e,o)=>{if(o===this.eras.length-1){if(e.reverseOf){if(t>0)throw new RangeError(`Signed year ${t} is invalid for era ${e.code}`);return n=e.anchorEpoch.year-t,true}return n=t-e.anchorEpoch.year+(e.hasYearZero?0:1),true}return this.compareCalendarDates(r,e.anchorEpoch)>=0&&(n=t-e.anchorEpoch.year+(e.hasYearZero?0:1),true)}));if(!o)throw new RangeError(`Year ${t} was not matched by any era`);return {eraYear:n,era:o.code,eraNames:o.names}};let{year:r,eraYear:o,era:i}=e;if(null!=r){const e=n(r);(({eraYear:o,era:i}=e)),t("era",i,e?.eraNames),t("eraYear",o);}else {if(null==o)throw new RangeError("Either year or eraYear and era are required");{if(void 0===i)throw new RangeError("era and eraYear must be provided together");const e=this.eras.find((({code:e,names:t=[]})=>e===i||t.includes(i)));if(!e)throw new RangeError(`Era ${i} (ISO year ${o}) was not matched by any era`);r=e.reverseOf?e.anchorEpoch.year-o:o+e.anchorEpoch.year-(e.hasYearZero?0:1),t("year",r),({eraYear:o,era:i}=n(r));}}return {...e,year:r,eraYear:o,era:i}}adjustCalendarDate(e,t,n="constrain"){let r=e;const{month:o,monthCode:i}=r;return void 0===o&&(r={...r,month:Qo(i)}),this.validateCalendarDate(r),r=this.completeEraYear(r),super.adjustCalendarDate(r,t,n)}estimateIsoDate(e){const t=this.adjustCalendarDate(e),{year:n,month:r,day:o}=t,{anchorEra:i}=this;return St(n+i.isoEpoch.year-(i.hasYearZero?0:1),r,o,"constrain")}}class SameMonthDayAsGregorianBaseHelper extends GregorianBaseHelper{constructor(e,t){super(e,t);}isoToCalendarDate(e){const{year:t,month:n,day:r}=e,o=ei(n),i=t-this.anchorEra.isoEpoch.year+1;return this.completeEraYear({year:i,month:n,monthCode:o,day:r})}}const ii={inLeapYear(e){const{year:t}=e;return (t+1)%4==0},monthsInYear:()=>13,minimumMonthLength(e){const{month:t}=e;return 13===t?this.inLeapYear(e)?6:5:30},maximumMonthLength(e){return this.minimumMonthLength(e)},maxLengthOfMonthCodeInAnyYear:e=>"M13"===e?6:30};class OrthodoxBaseHelperFixedEpoch extends GregorianBaseHelperFixedEpoch{constructor(e,t){super(e,t),this.inLeapYear=ii.inLeapYear,this.monthsInYear=ii.monthsInYear,this.minimumMonthLength=ii.minimumMonthLength,this.maximumMonthLength=ii.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=ii.maxLengthOfMonthCodeInAnyYear;}}class OrthodoxBaseHelper extends GregorianBaseHelper{constructor(e,t){super(e,t),this.inLeapYear=ii.inLeapYear,this.monthsInYear=ii.monthsInYear,this.minimumMonthLength=ii.minimumMonthLength,this.maximumMonthLength=ii.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=ii.maxLengthOfMonthCodeInAnyYear;}}class EthioaaHelper extends OrthodoxBaseHelperFixedEpoch{constructor(){super("ethioaa",{year:-5492,month:7,day:17});}}class CopticHelper extends OrthodoxBaseHelper{constructor(){super("coptic",[{code:"coptic",isoEpoch:{year:284,month:8,day:29}},{code:"coptic-inverse",reverseOf:"coptic"}]);}}class EthiopicHelper extends OrthodoxBaseHelper{constructor(){super("ethiopic",[{code:"ethioaa",names:["ethiopic-amete-alem","mundi"],isoEpoch:{year:-5492,month:7,day:17}},{code:"ethiopic",names:["incar"],isoEpoch:{year:8,month:8,day:27},anchorEpoch:{year:5501}}]);}}class RocHelper extends SameMonthDayAsGregorianBaseHelper{constructor(){super("roc",[{code:"roc",names:["minguo"],isoEpoch:{year:1912,month:1,day:1}},{code:"roc-inverse",names:["before-roc"],reverseOf:"roc"}]);}}class BuddhistHelper extends GregorianBaseHelperFixedEpoch{constructor(){super("buddhist",{year:-543,month:1,day:1});}}class GregoryHelper extends SameMonthDayAsGregorianBaseHelper{constructor(){super("gregory",[{code:"gregory",names:["ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"gregory-inverse",names:["be","bce"],reverseOf:"gregory"}]);}reviseIntlEra(e){let{era:t,eraYear:n}=e;return "b"===t&&(t="gregory-inverse"),"a"===t&&(t="gregory"),{era:t,eraYear:n}}getFirstDayOfWeek(){return 1}getMinimalDaysInFirstWeek(){return 1}}class JapaneseHelper extends SameMonthDayAsGregorianBaseHelper{constructor(){super("japanese",[{code:"reiwa",isoEpoch:{year:2019,month:5,day:1},anchorEpoch:{year:2019,month:5,day:1}},{code:"heisei",isoEpoch:{year:1989,month:1,day:8},anchorEpoch:{year:1989,month:1,day:8}},{code:"showa",isoEpoch:{year:1926,month:12,day:25},anchorEpoch:{year:1926,month:12,day:25}},{code:"taisho",isoEpoch:{year:1912,month:7,day:30},anchorEpoch:{year:1912,month:7,day:30}},{code:"meiji",isoEpoch:{year:1868,month:9,day:8},anchorEpoch:{year:1868,month:9,day:8}},{code:"japanese",names:["japanese","gregory","ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"japanese-inverse",names:["japanese-inverse","gregory-inverse","bc","bce"],reverseOf:"japanese"}]),this.erasBeginMidYear=true;}reviseIntlEra(e,t){const{era:n,eraYear:r}=e,{year:o}=t;return this.eras.find((e=>e.code===n))?{era:n,eraYear:r}:o<1?{era:"japanese-inverse",eraYear:1-o}:{era:"japanese",eraYear:o}}}class ChineseBaseHelper extends HelperBase{constructor(){super(...arguments),this.calendarType="lunisolar";}inLeapYear(e,t){const n=this.getMonthList(e.year,t);return 13===Object.entries(n).length}monthsInYear(e,t){return this.inLeapYear(e,t)?13:12}minimumMonthLength(){return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(e){return ["M01L","M09L","M10L","M11L","M12L"].includes(e)?29:30}monthDaySearchStartYear(e,t){const n={M01L:[1651,1651],M02L:[1947,1765],M03L:[1966,1955],M04L:[1963,1944],M05L:[1971,1952],M06L:[1960,1941],M07L:[1968,1938],M08L:[1957,1718],M09L:[1832,1832],M10L:[1870,1870],M11L:[1814,1814],M12L:[1890,1890]}[e]??[1972,1972];return t<30?n[0]:n[1]}getMonthList(e,t){if(void 0===e)throw new TypeError("Missing year");const n=JSON.stringify({func:"getMonthList",calendarYear:e,id:this.id}),r=t.get(n);if(r)return r;const o=this.getFormatter(),i=(e,t)=>{const n=ni({isoYear:e,isoMonth:2,isoDay:1}),r=new Date(n);r.setUTCDate(t+1);const i=o.formatToParts(r),a=i.find((e=>"month"===e.type)).value,s=+i.find((e=>"day"===e.type)).value,c=i.find((e=>"relatedYear"===e.type));let d;if(void 0===c)throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);return d=+c.value,{calendarMonthString:a,calendarDay:s,calendarYearToVerify:d}};let a=17,{calendarMonthString:s,calendarDay:c,calendarYearToVerify:d}=i(e,a);"1"!==s&&(a+=29,({calendarMonthString:s,calendarDay:c}=i(e,a))),a-=c-5;const h={};let u,l,m=1,f=false;do{(({calendarMonthString:s,calendarDay:c,calendarYearToVerify:d}=i(e,a))),u&&(h[l].daysInMonth=u+30-c),d!==e?f=true:(h[s]={monthIndex:m++},a+=30),u=c,l=s;}while(!f);return h[l].daysInMonth=u+30-c,t.set(n,h),h}estimateIsoDate(e){const{year:t,month:n}=e;return {year:t,month:n>=12?12:n+1,day:1}}adjustCalendarDate(e,t,n="constrain",r=false){let{year:o,month:i,monthExtra:a,day:s,monthCode:c}=e;if(void 0===o)throw new TypeError("Missing property: year");if(r){if(a&&"bis"!==a)throw new RangeError(`Unexpected leap month suffix: ${a}`);const e=ei(i,void 0!==a),n=`${i}${a||""}`,r=this.getMonthList(o,t)[n];if(void 0===r)throw new RangeError(`Unmatched month ${n} in Chinese year ${o}`);return i=r.monthIndex,{year:o,month:i,day:s,monthCode:e}}if(this.validateCalendarDate(e),void 0===i){const e=this.getMonthList(o,t);let r=c.replace(/^M|L$/g,(e=>"L"===e?"bis":""));"0"===r[0]&&(r=r.slice(1));let a=e[r];if(i=a&&a.monthIndex,void 0===i&&c.endsWith("L")&&"M13L"!=c&&"constrain"===n){const t=+c.replace(/^M0?|L$/g,"");a=e[t],a&&(i=a.monthIndex,c=ei(t));}if(void 0===i)throw new RangeError(`Unmatched month ${c} in Chinese year ${o}`)}else if(void 0===c){const e=this.getMonthList(o,t),r=Object.entries(e),a=r.length;"reject"===n?(Nr(i,1,a),Nr(s,1,this.maximumMonthLength())):(i=jr(i,1,a),s=jr(s,1,this.maximumMonthLength()));const d=r.find((e=>e[1].monthIndex===i));if(void 0===d)throw new RangeError(`Invalid month ${i} in Chinese year ${o}`);c=ei(+d[0].replace("bis",""),-1!==d[0].indexOf("bis"));}else {const e=this.getMonthList(o,t);let n=c.replace(/^M|L$/g,(e=>"L"===e?"bis":""));"0"===n[0]&&(n=n.slice(1));const r=e[n];if(!r)throw new RangeError(`Unmatched monthCode ${c} in Chinese year ${o}`);if(i!==r.monthIndex)throw new RangeError(`monthCode ${c} doesn't correspond to month ${i} in Chinese year ${o}`)}return {...e,year:o,month:i,monthCode:c,day:s}}}class ChineseHelper extends ChineseBaseHelper{constructor(){super(...arguments),this.id="chinese";}}class DangiHelper extends ChineseBaseHelper{constructor(){super(...arguments),this.id="dangi";}}class NonIsoCalendar{constructor(e){this.helper=e;}extraFields(e){return this.helper.hasEra&&e.includes("year")?["era","eraYear"]:[]}resolveFields(e){if("lunisolar"!==this.helper.calendarType){const t=new OneObjectCache;ti(e,void 0,this.helper.monthsInYear({year:e.year??1972},t));}}dateToISO(e,t){const n=new OneObjectCache,r=this.helper.calendarToIsoDate(e,t,n);return n.setObject(r),r}monthDayToISOReferenceDate(e,t){const n=new OneObjectCache,r=this.helper.monthDayFromFields(e,t,n);return n.setObject(r),r}fieldKeysToIgnore(e){const t=new Set;for(let n=0;n<e.length;n++){const r=e[n];switch(t.add(r),r){case "era":t.add("eraYear"),t.add("year");break;case "eraYear":t.add("era"),t.add("year");break;case "year":t.add("era"),t.add("eraYear");break;case "month":t.add("monthCode"),this.helper.erasBeginMidYear&&(t.add("era"),t.add("eraYear"));break;case "monthCode":t.add("month"),this.helper.erasBeginMidYear&&(t.add("era"),t.add("eraYear"));break;case "day":this.helper.erasBeginMidYear&&(t.add("era"),t.add("eraYear"));}}return Go(t)}dateAdd(e,{years:t,months:n,weeks:r,days:o},i){const a=OneObjectCache.getCacheForObject(e),s=this.helper.isoToCalendarDate(e,a),c=this.helper.addCalendar(s,{years:t,months:n,weeks:r,days:o},i,a),d=this.helper.calendarToIsoDate(c,"constrain",a);return OneObjectCache.getCacheForObject(d)||new OneObjectCache(a).setObject(d),d}dateUntil(e,t,n){const r=OneObjectCache.getCacheForObject(e),o=OneObjectCache.getCacheForObject(t),i=this.helper.isoToCalendarDate(e,r),a=this.helper.isoToCalendarDate(t,o);return this.helper.untilCalendar(i,a,n,r)}isoToDate(e,t){const n=OneObjectCache.getCacheForObject(e),r=this.helper.isoToCalendarDate(e,n);if(t.dayOfWeek&&(r.dayOfWeek=Xo.iso8601.isoToDate(e,{dayOfWeek:true}).dayOfWeek),t.dayOfYear){const e=this.helper.startOfCalendarYear(r),t=this.helper.calendarDaysUntil(e,r,n);r.dayOfYear=t+1;}if(t.weekOfYear&&(r.weekOfYear=Ko(this.helper.id,e)),r.daysInWeek=7,t.daysInMonth&&(r.daysInMonth=this.helper.daysInMonth(r,n)),t.daysInYear){const e=this.helper.startOfCalendarYear(r),t=this.helper.addCalendar(e,{years:1},"constrain",n);r.daysInYear=this.helper.calendarDaysUntil(e,t,n);}return t.monthsInYear&&(r.monthsInYear=this.helper.monthsInYear(r,n)),t.inLeapYear&&(r.inLeapYear=this.helper.inLeapYear(r,n)),r}getFirstDayOfWeek(){return this.helper.getFirstDayOfWeek()}getMinimalDaysInFirstWeek(){return this.helper.getMinimalDaysInFirstWeek()}}for(const e of [HebrewHelper,PersianHelper,EthiopicHelper,EthioaaHelper,CopticHelper,ChineseHelper,DangiHelper,RocHelper,IndianHelper,BuddhistHelper,GregoryHelper,JapaneseHelper,IslamicHelper,IslamicUmalquraHelper,IslamicTblaHelper,IslamicCivilHelper,IslamicRgsaHelper,IslamicCcHelper]){const t=new e;Xo[t.id]=new NonIsoCalendar(t);}se("calendarImpl",(function(e){return Xo[e]}));const ai=Intl.DateTimeFormat;function si(e,t){let n=re(e,t);return "function"==typeof n&&(n=new ai(re(e,G),n(re(e,K))),function(e,t,n){const r=Q(e);if(void 0===r)throw new TypeError("Missing slots for the given container");if(void 0===r[t])throw new TypeError(`tried to reset ${t} which was not set`);r[t]=n;}(e,t,n)),n}function ci(e){return ne(e,q)}class DateTimeFormatImpl{constructor(e=void 0,t=void 0){!function(e,t,n){const r=void 0!==n;let o;if(r){const e=["localeMatcher","calendar","numberingSystem","hour12","hourCycle","timeZone","weekday","era","year","month","day","dayPeriod","hour","minute","second","fractionalSecondDigits","timeZoneName","formatMatcher","dateStyle","timeStyle"];o=function(e){if(null==e)throw new TypeError(`Expected object not ${e}`);return Object(e)}(n);const t=Object.create(null);for(let n=0;n<e.length;n++){const r=e[n];Object.prototype.hasOwnProperty.call(o,r)&&(t[r]=o[r]);}o=t;}else o=Object.create(null);const i=new ai(t,o),a=i.resolvedOptions();if(te(e),r){const t=Object.assign(Object.create(null),a);for(const e in t)Object.prototype.hasOwnProperty.call(o,e)||delete t[e];t.hour12=o.hour12,t.hourCycle=o.hourCycle,oe(e,K,t);}else oe(e,K,o);oe(e,G,a.locale),oe(e,q,i),oe(e,W,a.timeZone),oe(e,J,a.calendar),oe(e,B,vi),oe(e,Z,gi),oe(e,F,wi),oe(e,H,pi),oe(e,z,bi),oe(e,A,Di);const s=r?o.timeZone:void 0;if(void 0===s)oe(e,_,a.timeZone);else {const t=We(s);if(t.startsWith("−"))throw new RangeError("Unicode minus (U+2212) is not supported in time zone offsets");oe(e,_,Bn(t));}}(this,e,t);}get format(){vt(this,ci);const e=ui.bind(this);return Object.defineProperties(e,{length:{value:1,enumerable:false,writable:false,configurable:true},name:{value:"",enumerable:false,writable:false,configurable:true}}),e}formatRange(e,t){return vt(this,ci),mi.call(this,e,t)}formatToParts(e,...t){return vt(this,ci),li.call(this,e,...t)}formatRangeToParts(e,t){return vt(this,ci),fi.call(this,e,t)}resolvedOptions(){return vt(this,ci),hi.call(this)}}"formatToParts"in ai.prototype||delete DateTimeFormatImpl.prototype.formatToParts,"formatRangeToParts"in ai.prototype||delete DateTimeFormatImpl.prototype.formatRangeToParts;const di=function(e=void 0,t=void 0){return new DateTimeFormatImpl(e,t)};function hi(){const e=re(this,q).resolvedOptions();return e.timeZone=re(this,_),e}function ui(e,...t){let n,r,o=$i(e,this);return o.formatter?(n=o.formatter,r=[No(o.epochNs,"floor")]):(n=re(this,q),r=[e,...t]),n.format(...r)}function li(e,...t){let n,r,o=$i(e,this);return o.formatter?(n=o.formatter,r=[No(o.epochNs,"floor")]):(n=re(this,q),r=[e,...t]),n.formatToParts(...r)}function mi(e,t){if(void 0===e||void 0===t)throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");const n=Ci(e),r=Ci(t);let o,i=[n,r];if(Ii(n)!==Ii(r))throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");if(Ii(n)){if(!Oi(n,r))throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");const{epochNs:e,formatter:t}=$i(n,this),{epochNs:a,formatter:s}=$i(r,this);t&&(o=t,i=[No(e,"floor"),No(a,"floor")]);}return o||(o=re(this,q)),o.formatRange(...i)}function fi(e,t){if(void 0===e||void 0===t)throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");const n=Ci(e),r=Ci(t);let o,i=[n,r];if(Ii(n)!==Ii(r))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");if(Ii(n)){if(!Oi(n,r))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");const{epochNs:e,formatter:t}=$i(n,this),{epochNs:a,formatter:s}=$i(r,this);t&&(o=t,i=[No(e,"floor"),No(a,"floor")]);}return o||(o=re(this,q)),o.formatRangeToParts(...i)}function yi(e={},t={}){const n=Object.assign({},e),r=["year","month","day","hour","minute","second","weekday","dayPeriod","timeZoneName","dateStyle","timeStyle"];for(let e=0;e<r.length;e++){const o=r[e];n[o]=o in t?t[o]:n[o],false!==n[o]&&void 0!==n[o]||delete n[o];}return n}function pi(e){const t=yi(e,{year:false,month:false,day:false,weekday:false,timeZoneName:false,dateStyle:false});if("long"!==t.timeStyle&&"full"!==t.timeStyle||(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"2-digit"})),!Mi(t)){if(Ei(e))throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(e)}]`);Object.assign(t,{hour:"numeric",minute:"numeric",second:"numeric"});}return t}function gi(e){const t={short:{year:"2-digit",month:"numeric"},medium:{year:"numeric",month:"short"},long:{year:"numeric",month:"long"},full:{year:"numeric",month:"long"}},n=yi(e,{day:false,hour:false,minute:false,second:false,weekday:false,dayPeriod:false,timeZoneName:false,timeStyle:false});if("dateStyle"in n&&n.dateStyle){const e=n.dateStyle;delete n.dateStyle,Object.assign(n,t[e]);}if(!("year"in n||"month"in n||"era"in n)){if(Ei(e))throw new TypeError(`cannot format PlainYearMonth with options [${Object.keys(e)}]`);Object.assign(n,{year:"numeric",month:"numeric"});}return n}function wi(e){const t={short:{month:"numeric",day:"numeric"},medium:{month:"short",day:"numeric"},long:{month:"long",day:"numeric"},full:{month:"long",day:"numeric"}},n=yi(e,{year:false,hour:false,minute:false,second:false,weekday:false,dayPeriod:false,timeZoneName:false,timeStyle:false});if("dateStyle"in n&&n.dateStyle){const e=n.dateStyle;delete n.dateStyle,Object.assign(n,t[e]);}if(!("month"in n)&&!("day"in n)){if(Ei(e))throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(e)}]`);Object.assign(n,{month:"numeric",day:"numeric"});}return n}function vi(e){const t=yi(e,{hour:false,minute:false,second:false,dayPeriod:false,timeZoneName:false,timeStyle:false});if(!Ti(t)){if(Ei(e))throw new TypeError(`cannot format PlainDate with options [${Object.keys(e)}]`);Object.assign(t,{year:"numeric",month:"numeric",day:"numeric"});}return t}function bi(e){const t=yi(e,{timeZoneName:false});if(("long"===t.timeStyle||"full"===t.timeStyle)&&(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"2-digit"}),t.dateStyle)){const e={short:{year:"numeric",month:"numeric",day:"numeric"},medium:{year:"numeric",month:"short",day:"numeric"},long:{year:"numeric",month:"long",day:"numeric"},full:{year:"numeric",month:"long",day:"numeric",weekday:"long"}};Object.assign(t,e[t.dateStyle]),delete t.dateStyle;}if(!Mi(t)&&!Ti(t)){if(Ei(e))throw new TypeError(`cannot format PlainDateTime with options [${Object.keys(e)}]`);Object.assign(t,{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});}return t}function Di(e){let t=e;return Mi(t)||Ti(t)||(t=Object.assign({},t,{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"})),t}function Ti(e){return "year"in e||"month"in e||"day"in e||"weekday"in e||"dateStyle"in e||"era"in e}function Mi(e){return "hour"in e||"minute"in e||"second"in e||"timeStyle"in e||"dayPeriod"in e||"fractionalSecondDigits"in e}function Ei(e){return Ti(e)||Mi(e)||"dateStyle"in e||"timeStyle"in e||"timeZoneName"in e}function Ii(e){return mt(e)||ft(e)||yt(e)||wt(e)||pt(e)||gt(e)||ut(e)}function Ci(e){return Ii(e)?e:qe(e)}function Oi(e,t){return !(!Ii(e)||!Ii(t)||ft(e)&&!ft(t)||mt(e)&&!mt(t)||yt(e)&&!yt(t)||wt(e)&&!wt(t)||pt(e)&&!pt(t)||gt(e)&&!gt(t)||ut(e)&&!ut(t))}function $i(e,t){if(ft(e)){const n={isoDate:{year:1970,month:1,day:1},time:re(e,M)};return {epochNs:An(re(t,W),n,"compatible"),formatter:si(t,H)}}if(pt(e)){const n=re(e,E),r=re(t,J);if(n!==r)throw new RangeError(`cannot format PlainYearMonth with calendar ${n} in locale with calendar ${r}`);const o=xt(re(e,D),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return {epochNs:An(re(t,W),o,"compatible"),formatter:si(t,Z)}}if(gt(e)){const n=re(e,E),r=re(t,J);if(n!==r)throw new RangeError(`cannot format PlainMonthDay with calendar ${n} in locale with calendar ${r}`);const o=xt(re(e,D),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return {epochNs:An(re(t,W),o,"compatible"),formatter:si(t,F)}}if(mt(e)){const n=re(e,E),r=re(t,J);if("iso8601"!==n&&n!==r)throw new RangeError(`cannot format PlainDate with calendar ${n} in locale with calendar ${r}`);const o=xt(re(e,D),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return {epochNs:An(re(t,W),o,"compatible"),formatter:si(t,B)}}if(yt(e)){const n=re(e,E),r=re(t,J);if("iso8601"!==n&&n!==r)throw new RangeError(`cannot format PlainDateTime with calendar ${n} in locale with calendar ${r}`);const o=re(e,T);return {epochNs:An(re(t,W),o,"compatible"),formatter:si(t,z)}}if(wt(e))throw new TypeError("Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");return ut(e)?{epochNs:re(e,b),formatter:si(t,A)}:{}}function Yi(e){const t=Object.create(null);return t.years=re(e,Y),t.months=re(e,R),t.weeks=re(e,S),t.days=re(e,j),t.hours=re(e,k),t.minutes=re(e,N),t.seconds=re(e,x),t.milliseconds=re(e,L$1),t.microseconds=re(e,P),t.nanoseconds=re(e,U),t}DateTimeFormatImpl.prototype.constructor=di,Object.defineProperty(di,"prototype",{value:DateTimeFormatImpl.prototype,writable:false,enumerable:false,configurable:false}),di.supportedLocalesOf=ai.supportedLocalesOf,ae(di,"Intl.DateTimeFormat");const{format:Ri,formatToParts:Si}=Intl.DurationFormat?.prototype??Object.create(null);function ji(e){Intl.DurationFormat.prototype.resolvedOptions.call(this);const t=Yi(sn(e));return Ri.call(this,t)}Intl.DurationFormat?.prototype&&(Intl.DurationFormat.prototype.format=ji,Intl.DurationFormat.prototype.formatToParts=function(e){Intl.DurationFormat.prototype.resolvedOptions.call(this);const t=Yi(sn(e));return Si.call(this,t)});class Instant{constructor(e){if(arguments.length<1)throw new TypeError("missing argument: epochNanoseconds is required");In(this,Lo(e));}get epochMilliseconds(){return vt(this,ut),No(re(this,b),"floor")}get epochNanoseconds(){return vt(this,ut),ko(e.BigInt(re(this,b)))}add(e){return vt(this,ut),wo("add",this,e)}subtract(e){return vt(this,ut),wo("subtract",this,e)}until(e,t=void 0){return vt(this,ut),so("until",this,e,t)}since(e,t=void 0){return vt(this,ut),so("since",this,e,t)}round(e){if(vt(this,ut),void 0===e)throw new TypeError("options parameter is required");const t="string"==typeof e?Fo("smallestUnit",e):Zo(e),n=Ft(t),r=Ut(t,"halfExpand"),o=Wt(t,"smallestUnit","time",qt);return Ht(n,{hour:24,minute:1440,second:86400,millisecond:864e5,microsecond:864e8,nanosecond:864e11}[o],true),Cn(Io(re(this,b),n,o,r))}equals(t){vt(this,ut);const n=cn(t),r=re(this,b),o=re(n,b);return e.equal(e.BigInt(r),e.BigInt(o))}toString(e=void 0){vt(this,ut);const t=Zo(e),n=zt(t),r=Ut(t,"trunc"),o=Wt(t,"smallestUnit","time",void 0);if("hour"===o)throw new RangeError('smallestUnit must be a time unit other than "hour"');let i=t.timeZone;void 0!==i&&(i=Bn(i));const{precision:a,unit:s,increment:c}=At(o,n);return Xn(Cn(Io(re(this,b),c,s,r)),i,a)}toJSON(){return vt(this,ut),Xn(this,void 0,"auto")}toLocaleString(e=void 0,t=void 0){return vt(this,ut),new di(e,t).format(this)}valueOf(){qo("Instant");}toZonedDateTimeISO(e){vt(this,ut);const t=Bn(e);return $n(re(this,b),t,"iso8601")}static fromEpochMilliseconds(e){return Cn(xo(qe(e)))}static fromEpochNanoseconds(e){return Cn(Lo(e))}static from(e){return cn(e)}static compare(t,n){const r=cn(t),o=cn(n),i=re(r,b),a=re(o,b);return e.lessThan(i,a)?-1:e.greaterThan(i,a)?1:0}}ae(Instant,"Temporal.Instant");class PlainDate{constructor(e,t,n,r="iso8601"){const o=_e(e),i=_e(t),a=_e(n),s=zo(void 0===r?"iso8601":Ve(r));xr(o,i,a),yn(this,{year:o,month:i,day:a},s);}get calendarId(){return vt(this,mt),re(this,E)}get era(){return Ni(this,"era")}get eraYear(){return Ni(this,"eraYear")}get year(){return Ni(this,"year")}get month(){return Ni(this,"month")}get monthCode(){return Ni(this,"monthCode")}get day(){return Ni(this,"day")}get dayOfWeek(){return Ni(this,"dayOfWeek")}get dayOfYear(){return Ni(this,"dayOfYear")}get weekOfYear(){return Ni(this,"weekOfYear")?.week}get yearOfWeek(){return Ni(this,"weekOfYear")?.year}get daysInWeek(){return Ni(this,"daysInWeek")}get daysInMonth(){return Ni(this,"daysInMonth")}get daysInYear(){return Ni(this,"daysInYear")}get monthsInYear(){return Ni(this,"monthsInYear")}get inLeapYear(){return Ni(this,"inLeapYear")}with(e,t=void 0){if(vt(this,mt),!Ae(e))throw new TypeError("invalid argument");bt(e);const n=re(this,E);let r=en(n,re(this,D));return r=Rn(n,r,tn(n,e,["year","month","monthCode","day"],[],"partial")),pn(Ln(n,r,Lt(Zo(t))),n)}withCalendar(e){vt(this,mt);const t=kn(e);return pn(re(this,D),t)}add(e,t=void 0){return vt(this,mt),vo("add",this,e,t)}subtract(e,t=void 0){return vt(this,mt),vo("subtract",this,e,t)}until(e,t=void 0){return vt(this,mt),co("until",this,e,t)}since(e,t=void 0){return vt(this,mt),co("since",this,e,t)}equals(e){vt(this,mt);const t=rn(e);return 0===Ro(re(this,D),re(t,D))&&xn(re(this,E),re(t,E))}toString(e=void 0){return vt(this,mt),er(this,Zt(Zo(e)))}toJSON(){return vt(this,mt),er(this)}toLocaleString(e=void 0,t=void 0){return vt(this,mt),new di(e,t).format(this)}valueOf(){qo("PlainDate");}toPlainDateTime(e=void 0){vt(this,mt);const t=un(e);return wn(xt(re(this,D),t),re(this,E))}toZonedDateTime(e){let t,n;if(vt(this,mt),Ae(e)){const r=e.timeZone;void 0===r?t=Bn(e):(t=Bn(r),n=e.plainTime);}else t=Bn(e);const r=re(this,D);let o;return void 0===n?o=_n(t,r):(n=hn(n),o=An(t,xt(r,re(n,M)),"compatible")),$n(o,t,re(this,E))}toPlainYearMonth(){vt(this,mt);const e=re(this,E);return En(Pn(e,en(e,re(this,D)),"constrain"),e)}toPlainMonthDay(){vt(this,mt);const e=re(this,E);return bn(Un(e,en(e,re(this,D)),"constrain"),e)}static from(e,t=void 0){return rn(e,t)}static compare(e,t){const n=rn(e),r=rn(t);return Ro(re(n,D),re(r,D))}}function Ni(e,t){vt(e,mt);const n=re(e,D);return Qt(e).isoToDate(n,{[t]:true})[t]}ae(PlainDate,"Temporal.PlainDate");class PlainDateTime{constructor(e,t,n,r=0,o=0,i=0,a=0,s=0,c=0,d="iso8601"){const h=_e(e),u=_e(t),l=_e(n),m=void 0===r?0:_e(r),f=void 0===o?0:_e(o),y=void 0===i?0:_e(i),p=void 0===a?0:_e(a),g=void 0===s?0:_e(s),w=void 0===c?0:_e(c),v=zo(void 0===d?"iso8601":Ve(d));Ur(h,u,l,m,f,y,p,g,w),gn(this,{isoDate:{year:h,month:u,day:l},time:{hour:m,minute:f,second:y,millisecond:p,microsecond:g,nanosecond:w}},v);}get calendarId(){return vt(this,yt),re(this,E)}get year(){return xi(this,"year")}get month(){return xi(this,"month")}get monthCode(){return xi(this,"monthCode")}get day(){return xi(this,"day")}get hour(){return Li(this,"hour")}get minute(){return Li(this,"minute")}get second(){return Li(this,"second")}get millisecond(){return Li(this,"millisecond")}get microsecond(){return Li(this,"microsecond")}get nanosecond(){return Li(this,"nanosecond")}get era(){return xi(this,"era")}get eraYear(){return xi(this,"eraYear")}get dayOfWeek(){return xi(this,"dayOfWeek")}get dayOfYear(){return xi(this,"dayOfYear")}get weekOfYear(){return xi(this,"weekOfYear")?.week}get yearOfWeek(){return xi(this,"weekOfYear")?.year}get daysInWeek(){return xi(this,"daysInWeek")}get daysInYear(){return xi(this,"daysInYear")}get daysInMonth(){return xi(this,"daysInMonth")}get monthsInYear(){return xi(this,"monthsInYear")}get inLeapYear(){return xi(this,"inLeapYear")}with(e,t=void 0){if(vt(this,yt),!Ae(e))throw new TypeError("invalid argument");bt(e);const n=re(this,E),r=re(this,T);let o={...en(n,r.isoDate),...r.time};return o=Rn(n,o,tn(n,e,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond"],"partial")),wn(on(n,o,Lt(Zo(t))),n)}withPlainTime(e=void 0){vt(this,yt);const t=un(e);return wn(xt(re(this,T).isoDate,t),re(this,E))}withCalendar(e){vt(this,yt);const t=kn(e);return wn(re(this,T),t)}add(e,t=void 0){return vt(this,yt),bo("add",this,e,t)}subtract(e,t=void 0){return vt(this,yt),bo("subtract",this,e,t)}until(e,t=void 0){return vt(this,yt),ho("until",this,e,t)}since(e,t=void 0){return vt(this,yt),ho("since",this,e,t)}round(e){if(vt(this,yt),void 0===e)throw new TypeError("options parameter is required");const t="string"==typeof e?Fo("smallestUnit",e):Zo(e),n=Ft(t),r=Ut(t,"halfExpand"),o=Wt(t,"smallestUnit","time",qt,["day"]),i={day:1,hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[o];Ht(n,i,1===i);const a=re(this,T);return wn(1===n&&"nanosecond"===o?a:Co(a,n,o,r),re(this,E))}equals(e){vt(this,yt);const t=an(e);return 0===jo(re(this,T),re(t,T))&&xn(re(this,E),re(t,E))}toString(e=void 0){vt(this,yt);const t=Zo(e),n=Zt(t),r=zt(t),o=Ut(t,"trunc"),i=Wt(t,"smallestUnit","time",void 0);if("hour"===i)throw new RangeError('smallestUnit must be a time unit other than "hour"');const{precision:a,unit:s,increment:c}=At(i,r),d=Co(re(this,T),c,s,o);return Br(d),nr(d,re(this,E),a,n)}toJSON(){return vt(this,yt),nr(re(this,T),re(this,E),"auto")}toLocaleString(e=void 0,t=void 0){return vt(this,yt),new di(e,t).format(this)}valueOf(){qo("PlainDateTime");}toZonedDateTime(e,t=void 0){vt(this,yt);const n=Bn(e),r=Pt(Zo(t));return $n(An(n,re(this,T),r),n,re(this,E))}toPlainDate(){return vt(this,yt),pn(re(this,T).isoDate,re(this,E))}toPlainTime(){return vt(this,yt),Tn(re(this,T).time)}static from(e,t=void 0){return an(e,t)}static compare(e,t){const n=an(e),r=an(t);return jo(re(n,T),re(r,T))}}function xi(e,t){vt(e,yt);const n=re(e,T).isoDate;return Qt(e).isoToDate(n,{[t]:true})[t]}function Li(e,t){return vt(e,yt),re(e,T).time[t]}ae(PlainDateTime,"Temporal.PlainDateTime");class Duration{constructor(e=0,t=0,n=0,r=0,o=0,i=0,a=0,s=0,c=0,d=0){const h=void 0===e?0:Ge(e),u=void 0===t?0:Ge(t),l=void 0===n?0:Ge(n),m=void 0===r?0:Ge(r),f=void 0===o?0:Ge(o),y=void 0===i?0:Ge(i),p=void 0===a?0:Ge(a),g=void 0===s?0:Ge(s),w=void 0===c?0:Ge(c),v=void 0===d?0:Ge(d);zr(h,u,l,m,f,y,p,g,w,v),te(this),oe(this,Y,h),oe(this,R,u),oe(this,S,l),oe(this,j,m),oe(this,k,f),oe(this,N,y),oe(this,x,p),oe(this,L$1,g),oe(this,P,w),oe(this,U,v);}get years(){return vt(this,lt),re(this,Y)}get months(){return vt(this,lt),re(this,R)}get weeks(){return vt(this,lt),re(this,S)}get days(){return vt(this,lt),re(this,j)}get hours(){return vt(this,lt),re(this,k)}get minutes(){return vt(this,lt),re(this,N)}get seconds(){return vt(this,lt),re(this,x)}get milliseconds(){return vt(this,lt),re(this,L$1)}get microseconds(){return vt(this,lt),re(this,P)}get nanoseconds(){return vt(this,lt),re(this,U)}get sign(){return vt(this,lt),Mr(this)}get blank(){return vt(this,lt),0===Mr(this)}with(e){vt(this,lt);const t=kt(e),{years:n=re(this,Y),months:r=re(this,R),weeks:o=re(this,S),days:i=re(this,j),hours:a=re(this,k),minutes:s=re(this,N),seconds:c=re(this,x),milliseconds:d=re(this,L$1),microseconds:h=re(this,P),nanoseconds:u=re(this,U)}=t;return new Duration(n,r,o,i,a,s,c,d,h,u)}negated(){return vt(this,lt),Sr(this)}abs(){return vt(this,lt),new Duration(Math.abs(re(this,Y)),Math.abs(re(this,R)),Math.abs(re(this,S)),Math.abs(re(this,j)),Math.abs(re(this,k)),Math.abs(re(this,N)),Math.abs(re(this,x)),Math.abs(re(this,L$1)),Math.abs(re(this,P)),Math.abs(re(this,U)))}add(e){return vt(this,lt),go("add",this,e)}subtract(e){return vt(this,lt),go("subtract",this,e)}round(e){if(vt(this,lt),void 0===e)throw new TypeError("options parameter is required");const t=Jt(this),n="string"==typeof e?Fo("smallestUnit",e):Zo(e);let r=Wt(n,"largestUnit","datetime",void 0,["auto"]),{plainRelativeTo:o,zonedRelativeTo:i}=_t(n);const a=Ft(n),s=Ut(n,"halfExpand");let c=Wt(n,"smallestUnit","datetime",void 0),d=true;c||(d=false,c="nanosecond");const h=Gt(t,c);let u=true;if(r||(u=false,r=h),"auto"===r&&(r=h),!d&&!u)throw new RangeError("at least one of smallestUnit or largestUnit is required");if(Gt(r,c)!==r)throw new RangeError(`largestUnit ${r} cannot be smaller than smallestUnit ${c}`);const l={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[c];if(void 0!==l&&Ht(a,l,false),a>1&&"date"===Vt(c)&&r!==c)throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");if(i){let e=Ar(this);const t=re(i,$),n=re(i,E),o=re(i,b);return e=io(o,po(o,t,n,e),t,n,r,a,c,s),"date"===Vt(r)&&(r="hour"),_r(e,r)}if(o){let e=qr(this);const t=fo({hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},e.time),n=re(o,D),i=re(o,E),d=Sn(i,n,Nt(e.date,t.deltaDays),"constrain");return e=oo(xt(n,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),xt(d,t),i,r,a,c,s),_r(e,r)}if(Kt(t))throw new RangeError(`a starting point is required for ${t}s balancing`);if(Kt(r))throw new RangeError(`a starting point is required for ${r}s balancing`);let m=qr(this);if("day"===c){const{quotient:e,remainder:t}=m.time.divmod(Se);let n=m.date.days+e+Yo(t,"day");n=Eo(n,a,s),m=Jr({years:0,months:0,weeks:0,days:n},TimeDuration.ZERO);}else m=Jr({years:0,months:0,weeks:0,days:0},$o(m.time,a,c,s));return _r(m,r)}total(t){if(vt(this,lt),void 0===t)throw new TypeError("options argument is required");const n="string"==typeof t?Fo("unit",t):Zo(t);let{plainRelativeTo:r,zonedRelativeTo:o}=_t(n);const i=Wt(n,"unit","datetime",qt);if(o){const e=Ar(this),t=re(o,$),n=re(o,E),r=re(o,b);return function(e,t,n,r,o){return "time"===Vt(o)?Yo(TimeDuration.fromEpochNsDiff(t,e),o):ro(eo(e,t,n,r,o),t,zn(n,e),n,r,o)}(r,po(r,t,n,e),t,n,i)}if(r){const t=qr(this);let n=fo({hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},t.time);const o=re(r,D),a=re(r,E),s=Sn(a,o,Nt(t.date,n.deltaDays),"constrain");return function(t,n,r,o){if(0==jo(t,n))return 0;Br(t),Br(n);const i=Qr(t,n,r,o);return "nanosecond"===o?e.toNumber(i.time.totalNs):ro(i,pr(n),t,null,r,o)}(xt(o,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),xt(s,n),a,i)}const a=Jt(this);if(Kt(a))throw new RangeError(`a starting point is required for ${a}s total`);if(Kt(i))throw new RangeError(`a starting point is required for ${i}s total`);return Yo(qr(this).time,i)}toString(e=void 0){vt(this,lt);const t=Zo(e),n=zt(t),r=Ut(t,"trunc"),o=Wt(t,"smallestUnit","time",void 0);if("hour"===o||"minute"===o)throw new RangeError('smallestUnit must be a time unit other than "hours" or "minutes"');const{precision:i,unit:a,increment:s}=At(o,n);if("nanosecond"===a&&1===s)return Qn(this,i);const c=Jt(this);let d=Ar(this);const h=$o(d.time,s,a,r);return d=Jr(d.date,h),Qn(_r(d,Gt(c,"second")),i)}toJSON(){return vt(this,lt),Qn(this,"auto")}toLocaleString(e=void 0,t=void 0){if(vt(this,lt),"function"==typeof Intl.DurationFormat){const n=new Intl.DurationFormat(e,t);return ji.call(n,this)}return console.warn("Temporal.Duration.prototype.toLocaleString() requires Intl.DurationFormat."),Qn(this,"auto")}valueOf(){qo("Duration");}static from(e){return sn(e)}static compare(t,n,r=void 0){const o=sn(t),i=sn(n),a=Zo(r),{plainRelativeTo:s,zonedRelativeTo:c}=_t(a);if(re(o,Y)===re(i,Y)&&re(o,R)===re(i,R)&&re(o,S)===re(i,S)&&re(o,j)===re(i,j)&&re(o,k)===re(i,k)&&re(o,N)===re(i,N)&&re(o,x)===re(i,x)&&re(o,L$1)===re(i,L$1)&&re(o,P)===re(i,P)&&re(o,U)===re(i,U))return 0;const d=Jt(o),h=Jt(i),u=Ar(o),l=Ar(i);if(c&&("date"===Vt(d)||"date"===Vt(h))){const t=re(c,$),n=re(c,E),r=re(c,b),o=po(r,t,n,u),i=po(r,t,n,l);return Bo(e.toNumber(e.subtract(o,i)))}let m=u.date.days,f=l.date.days;if(Kt(d)||Kt(h)){if(!s)throw new RangeError("A starting point is required for years, months, or weeks comparison");m=Rr(u.date,s),f=Rr(l.date,s);}const y=u.time.add24HourDays(m),p=l.time.add24HourDays(f);return y.cmp(p)}}ae(Duration,"Temporal.Duration");class PlainMonthDay{constructor(e,t,n="iso8601",r=1972){const o=_e(e),i=_e(t),a=zo(void 0===n?"iso8601":Ve(n)),s=_e(r);xr(s,o,i),vn(this,{year:s,month:o,day:i},a);}get monthCode(){return Pi(this,"monthCode")}get day(){return Pi(this,"day")}get calendarId(){return vt(this,gt),re(this,E)}with(e,t=void 0){if(vt(this,gt),!Ae(e))throw new TypeError("invalid argument");bt(e);const n=re(this,E);let r=en(n,re(this,D),"month-day");return r=Rn(n,r,tn(n,e,["year","month","monthCode","day"],[],"partial")),bn(Un(n,r,Lt(Zo(t))),n)}equals(e){vt(this,gt);const t=dn(e);return 0===Ro(re(this,D),re(t,D))&&xn(re(this,E),re(t,E))}toString(e=void 0){return vt(this,gt),rr(this,Zt(Zo(e)))}toJSON(){return vt(this,gt),rr(this)}toLocaleString(e=void 0,t=void 0){return vt(this,gt),new di(e,t).format(this)}valueOf(){qo("PlainMonthDay");}toPlainDate(e){if(vt(this,gt),!Ae(e))throw new TypeError("argument should be an object");const t=re(this,E);return pn(Ln(t,Rn(t,en(t,re(this,D),"month-day"),tn(t,e,["year"],[],[])),"constrain"),t)}static from(e,t=void 0){return dn(e,t)}}function Pi(e,t){vt(e,gt);const n=re(e,D);return Qt(e).isoToDate(n,{[t]:true})[t]}function Ui(e){return zn(e,Po())}ae(PlainMonthDay,"Temporal.PlainMonthDay");const Bi={instant:()=>Cn(Po()),plainDateTimeISO:(e=Uo())=>wn(Ui(Bn(e)),"iso8601"),plainDateISO:(e=Uo())=>pn(Ui(Bn(e)).isoDate,"iso8601"),plainTimeISO:(e=Uo())=>Tn(Ui(Bn(e)).time),timeZoneId:()=>Uo(),zonedDateTimeISO:(e=Uo())=>{const t=Bn(e);return $n(Po(),t,"iso8601")},[Symbol.toStringTag]:"Temporal.Now"};Object.defineProperty(Bi,Symbol.toStringTag,{value:"Temporal.Now",writable:false,enumerable:false,configurable:true});class PlainTime{constructor(e=0,t=0,n=0,r=0,o=0,i=0){const a=void 0===e?0:_e(e),s=void 0===t?0:_e(t),c=void 0===n?0:_e(n),d=void 0===r?0:_e(r),h=void 0===o?0:_e(o),u=void 0===i?0:_e(i);Pr(a,s,c,d,h,u),Dn(this,{hour:a,minute:s,second:c,millisecond:d,microsecond:h,nanosecond:u});}get hour(){return vt(this,ft),re(this,M).hour}get minute(){return vt(this,ft),re(this,M).minute}get second(){return vt(this,ft),re(this,M).second}get millisecond(){return vt(this,ft),re(this,M).millisecond}get microsecond(){return vt(this,ft),re(this,M).microsecond}get nanosecond(){return vt(this,ft),re(this,M).nanosecond}with(e,t=void 0){if(vt(this,ft),!Ae(e))throw new TypeError("invalid argument");bt(e);const n=nn(e,"partial"),r=nn(this);let{hour:o,minute:i,second:a,millisecond:s,microsecond:c,nanosecond:d}=Object.assign(r,n);const h=Lt(Zo(t));return ({hour:o,minute:i,second:a,millisecond:s,microsecond:c,nanosecond:d}=jt(o,i,a,s,c,d,h)),new PlainTime(o,i,a,s,c,d)}add(e){return vt(this,ft),Do("add",this,e)}subtract(e){return vt(this,ft),Do("subtract",this,e)}until(e,t=void 0){return vt(this,ft),uo("until",this,e,t)}since(e,t=void 0){return vt(this,ft),uo("since",this,e,t)}round(e){if(vt(this,ft),void 0===e)throw new TypeError("options parameter is required");const t="string"==typeof e?Fo("smallestUnit",e):Zo(e),n=Ft(t),r=Ut(t,"halfExpand"),o=Wt(t,"smallestUnit","time",qt);return Ht(n,{hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[o],false),Tn(Oo(re(this,M),n,o,r))}equals(e){vt(this,ft);const t=hn(e);return 0===So(re(this,M),re(t,M))}toString(e=void 0){vt(this,ft);const t=Zo(e),n=zt(t),r=Ut(t,"trunc"),o=Wt(t,"smallestUnit","time",void 0);if("hour"===o)throw new RangeError('smallestUnit must be a time unit other than "hour"');const{precision:i,unit:a,increment:s}=At(o,n);return tr(Oo(re(this,M),s,a,r),i)}toJSON(){return vt(this,ft),tr(re(this,M),"auto")}toLocaleString(e=void 0,t=void 0){return vt(this,ft),new di(e,t).format(this)}valueOf(){qo("PlainTime");}static from(e,t=void 0){return hn(e,t)}static compare(e,t){const n=hn(e),r=hn(t);return So(re(n,M),re(r,M))}}ae(PlainTime,"Temporal.PlainTime");class PlainYearMonth{constructor(e,t,n="iso8601",r=1){const o=_e(e),i=_e(t),a=zo(void 0===n?"iso8601":Ve(n)),s=_e(r);xr(o,i,s),Mn(this,{year:o,month:i,day:s},a);}get year(){return Zi(this,"year")}get month(){return Zi(this,"month")}get monthCode(){return Zi(this,"monthCode")}get calendarId(){return vt(this,pt),re(this,E)}get era(){return Zi(this,"era")}get eraYear(){return Zi(this,"eraYear")}get daysInMonth(){return Zi(this,"daysInMonth")}get daysInYear(){return Zi(this,"daysInYear")}get monthsInYear(){return Zi(this,"monthsInYear")}get inLeapYear(){return Zi(this,"inLeapYear")}with(e,t=void 0){if(vt(this,pt),!Ae(e))throw new TypeError("invalid argument");bt(e);const n=re(this,E);let r=en(n,re(this,D),"year-month");return r=Rn(n,r,tn(n,e,["year","month","monthCode"],[],"partial")),En(Pn(n,r,Lt(Zo(t))),n)}add(e,t=void 0){return vt(this,pt),To("add",this,e,t)}subtract(e,t=void 0){return vt(this,pt),To("subtract",this,e,t)}until(e,t=void 0){return vt(this,pt),lo("until",this,e,t)}since(e,t=void 0){return vt(this,pt),lo("since",this,e,t)}equals(e){vt(this,pt);const t=ln(e);return 0===Ro(re(this,D),re(t,D))&&xn(re(this,E),re(t,E))}toString(e=void 0){return vt(this,pt),or(this,Zt(Zo(e)))}toJSON(){return vt(this,pt),or(this)}toLocaleString(e=void 0,t=void 0){return vt(this,pt),new di(e,t).format(this)}valueOf(){qo("PlainYearMonth");}toPlainDate(e){if(vt(this,pt),!Ae(e))throw new TypeError("argument should be an object");const t=re(this,E);return pn(Ln(t,Rn(t,en(t,re(this,D),"year-month"),tn(t,e,["day"],[],[])),"constrain"),t)}static from(e,t=void 0){return ln(e,t)}static compare(e,t){const n=ln(e),r=ln(t);return Ro(re(n,D),re(r,D))}}function Zi(e,t){vt(e,pt);const n=re(e,D);return Qt(e).isoToDate(n,{[t]:true})[t]}ae(PlainYearMonth,"Temporal.PlainYearMonth");const Fi=di.prototype.resolvedOptions;class ZonedDateTime{constructor(e,t,n="iso8601"){if(arguments.length<1)throw new TypeError("missing argument: epochNanoseconds is required");const r=Lo(e);let o=Ve(t);const{tzName:i,offsetMinutes:a}=Rt(o);if(void 0===a){const e=hr(i);if(!e)throw new RangeError(`unknown time zone ${i}`);o=e.identifier;}else o=mr(a);On(this,r,o,zo(void 0===n?"iso8601":Ve(n)));}get calendarId(){return vt(this,wt),re(this,E)}get timeZoneId(){return vt(this,wt),re(this,$)}get year(){return zi(this,"year")}get month(){return zi(this,"month")}get monthCode(){return zi(this,"monthCode")}get day(){return zi(this,"day")}get hour(){return Ai(this,"hour")}get minute(){return Ai(this,"minute")}get second(){return Ai(this,"second")}get millisecond(){return Ai(this,"millisecond")}get microsecond(){return Ai(this,"microsecond")}get nanosecond(){return Ai(this,"nanosecond")}get era(){return zi(this,"era")}get eraYear(){return zi(this,"eraYear")}get epochMilliseconds(){return vt(this,wt),No(re(this,b),"floor")}get epochNanoseconds(){return vt(this,wt),ko(re(this,b))}get dayOfWeek(){return zi(this,"dayOfWeek")}get dayOfYear(){return zi(this,"dayOfYear")}get weekOfYear(){return zi(this,"weekOfYear")?.week}get yearOfWeek(){return zi(this,"weekOfYear")?.year}get hoursInDay(){vt(this,wt);const e=re(this,$),t=Hi(this).isoDate,n=Or(t.year,t.month,t.day+1),r=_n(e,t),o=_n(e,n);return Yo(TimeDuration.fromEpochNsDiff(o,r),"hour")}get daysInWeek(){return zi(this,"daysInWeek")}get daysInMonth(){return zi(this,"daysInMonth")}get daysInYear(){return zi(this,"daysInYear")}get monthsInYear(){return zi(this,"monthsInYear")}get inLeapYear(){return zi(this,"inLeapYear")}get offset(){return vt(this,wt),Hn(Fn(re(this,$),re(this,b)))}get offsetNanoseconds(){return vt(this,wt),Fn(re(this,$),re(this,b))}with(e,t=void 0){if(vt(this,wt),!Ae(e))throw new TypeError("invalid zoned-date-time-like");bt(e);const n=re(this,E),r=re(this,$),o=Fn(r,re(this,b)),i=Hi(this);let a={...en(n,i.isoDate),...i.time,offset:Hn(o)};a=Rn(n,a,tn(n,e,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset"],"partial"));const s=Zo(t),c=Pt(s),d=Bt(s,"prefer"),h=on(n,a,Lt(s)),u=sr(a.offset);return $n(mn(h.isoDate,h.time,"option",u,r,c,d,false),r,n)}withPlainTime(e=void 0){vt(this,wt);const t=re(this,$),n=re(this,E),r=Hi(this).isoDate;let o;return o=void 0===e?_n(t,r):An(t,xt(r,re(hn(e),M)),"compatible"),$n(o,t,n)}withTimeZone(e){vt(this,wt);const t=Bn(e);return $n(re(this,b),t,re(this,E))}withCalendar(e){vt(this,wt);const t=kn(e);return $n(re(this,b),re(this,$),t)}add(e,t=void 0){return vt(this,wt),Mo("add",this,e,t)}subtract(e,t=void 0){return vt(this,wt),Mo("subtract",this,e,t)}until(e,t=void 0){return vt(this,wt),mo("until",this,e,t)}since(e,t=void 0){return vt(this,wt),mo("since",this,e,t)}round(t){if(vt(this,wt),void 0===t)throw new TypeError("options parameter is required");const n="string"==typeof t?Fo("smallestUnit",t):Zo(t),r=Ft(n),o=Ut(n,"halfExpand"),i=Wt(n,"smallestUnit","time",qt,["day"]),a={day:1,hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[i];if(Ht(r,a,1===a),"nanosecond"===i&&1===r)return $n(re(this,b),re(this,$),re(this,E));const s=re(this,$),c=re(this,b),d=Hi(this);let h;if("day"===i){const t=d.isoDate,n=Or(t.year,t.month,t.day+1),r=_n(s,t),i=_n(s,n),a=e.subtract(i,r);h=TimeDuration.fromEpochNsDiff(c,r).round(a,o).addToEpochNs(r);}else {const e=Co(d,r,i,o),t=Fn(s,c);h=mn(e.isoDate,e.time,"option",t,s,"compatible","prefer",false);}return $n(h,s,re(this,E))}equals(t){vt(this,wt);const n=fn(t),r=re(this,b),o=re(n,b);return !!e.equal(e.BigInt(r),e.BigInt(o))&&!!Zn(re(this,$),re(n,$))&&xn(re(this,E),re(n,E))}toString(e=void 0){vt(this,wt);const t=Zo(e),n=Zt(t),r=zt(t),o=function(e){return Ho(e,"offset",["auto","never"],"auto")}(t),i=Ut(t,"trunc"),a=Wt(t,"smallestUnit","time",void 0);if("hour"===a)throw new RangeError('smallestUnit must be a time unit other than "hour"');const s=function(e){return Ho(e,"timeZoneName",["auto","never","critical"],"auto")}(t),{precision:c,unit:d,increment:h}=At(a,r);return ir(this,c,n,s,o,{unit:d,increment:h,roundingMode:i})}toLocaleString(e=void 0,t=void 0){vt(this,wt);const n=Zo(t),r=Object.create(null);if(function(e,t,n,r){if(null==t)return;const o=Reflect.ownKeys(t);for(let i=0;i<o.length;i++){const a=o[i];if(!n.some((e=>Object.is(e,a)))&&Object.prototype.propertyIsEnumerable.call(t,a)){const n=t[a];e[a]=n;}}}(r,n,["timeZone"]),void 0!==n.timeZone)throw new TypeError("ZonedDateTime toLocaleString does not accept a timeZone option");if(void 0===r.year&&void 0===r.month&&void 0===r.day&&void 0===r.era&&void 0===r.weekday&&void 0===r.dateStyle&&void 0===r.hour&&void 0===r.minute&&void 0===r.second&&void 0===r.fractionalSecondDigits&&void 0===r.timeStyle&&void 0===r.dayPeriod&&void 0===r.timeZoneName&&(r.timeZoneName="short"),r.timeZone=re(this,$),ar(r.timeZone))throw new RangeError("toLocaleString does not currently support offset time zones");const o=new di(e,r),i=Fi.call(o).calendar,a=re(this,E);if("iso8601"!==a&&"iso8601"!==i&&!xn(i,a))throw new RangeError(`cannot format ZonedDateTime with calendar ${a} in locale with calendar ${i}`);return o.format(Cn(re(this,b)))}toJSON(){return vt(this,wt),ir(this,"auto")}valueOf(){qo("ZonedDateTime");}startOfDay(){vt(this,wt);const e=re(this,$);return $n(_n(e,Hi(this).isoDate),e,re(this,E))}getTimeZoneTransition(e){vt(this,wt);const t=re(this,$);if(void 0===e)throw new TypeError("options parameter is required");const n=Ho("string"==typeof e?Fo("direction",e):Zo(e),"direction",["next","previous"],qt);if(void 0===n)throw new TypeError("direction option is required");if(ar(t)||"UTC"===t)return null;const r=re(this,b),o="next"===n?wr(t,r):vr(t,r);return null===o?null:$n(o,t,re(this,E))}toInstant(){return vt(this,wt),Cn(re(this,b))}toPlainDate(){return vt(this,wt),pn(Hi(this).isoDate,re(this,E))}toPlainTime(){return vt(this,wt),Tn(Hi(this).time)}toPlainDateTime(){return vt(this,wt),wn(Hi(this),re(this,E))}static from(e,t=void 0){return fn(e,t)}static compare(t,n){const r=fn(t),o=fn(n),i=re(r,b),a=re(o,b);return e.lessThan(e.BigInt(i),e.BigInt(a))?-1:e.greaterThan(e.BigInt(i),e.BigInt(a))?1:0}}function Hi(e){return zn(re(e,$),re(e,b))}function zi(e,t){vt(e,wt);const n=Hi(e).isoDate;return Qt(e).isoToDate(n,{[t]:true})[t]}function Ai(e,t){return vt(e,wt),Hi(e).time[t]}ae(ZonedDateTime,"Temporal.ZonedDateTime");var qi=Object.freeze({__proto__:null,Duration,Instant,Now:Bi,PlainDate,PlainDateTime,PlainMonthDay,PlainTime,PlainYearMonth,ZonedDateTime});const _i=[Instant,PlainDate,PlainDateTime,Duration,PlainMonthDay,PlainTime,PlainYearMonth,ZonedDateTime];for(const e of _i){const t=Object.getOwnPropertyDescriptor(e,"prototype");(t.configurable||t.enumerable||t.writable)&&(t.configurable=false,t.enumerable=false,t.writable=false,Object.defineProperty(e,"prototype",t));}

const LIMIT_FIELDS = [
    {
        key: 'wind',
        label: 'Maximum Wind',
        unit: 'km/h',
        min: 0,
        max: 500
    },
    {
        key: 'gusts',
        label: 'Maximum Gusts',
        unit: 'km/h',
        min: 0,
        max: 500
    },
    {
        key: 'precipitation',
        label: 'Maximum Rain',
        unit: 'mm/h',
        min: 0,
        max: 500
    },
    {
        key: 'humidity',
        label: 'Maximum Humidity',
        unit: '%',
        min: 0,
        max: 100
    },
    {
        key: 'minTemperature',
        label: 'Minimum Temperature',
        unit: '°C',
        min: -90,
        max: 65
    },
    {
        key: 'maxTemperature',
        label: 'Maximum Temperature',
        unit: '°C',
        min: -90,
        max: 65
    }
];
function validateSettings(settings) {
    const errors = [];
    if (!settings || !settings.limits) return [
        'Weather limits are missing.'
    ];
    for (const field of LIMIT_FIELDS){
        const value = settings.limits[field.key];
        if (value !== null && (typeof value !== 'number' || !Number.isFinite(value) || value < field.min || value > field.max)) {
            errors.push(`${field.label} must be between ${field.min} and ${field.max} ${field.unit}.`);
        }
    }
    const { minTemperature, maxTemperature } = settings.limits;
    if (minTemperature !== null && maxTemperature !== null && minTemperature > maxTemperature) errors.push('Minimum temperature must not exceed maximum temperature.');
    if (!Object.values(settings.limits).some((v)=>typeof v === 'number' && Number.isFinite(v))) errors.push('Enable at least one weather limit.');
    const validTime = (s)=>typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
    if (!validTime(settings.workStart) || !validTime(settings.workEnd)) errors.push('Enter valid working hours.');
    if (settings.workStart === settings.workEnd) errors.push('Working hours must have different start and end times.');
    if (!Number.isFinite(settings.minimumHours) || settings.minimumHours <= 0 || settings.minimumHours > 24) errors.push('Required duration must be greater than 0 and no more than 24 hours.');
    return errors;
}
function checkInterval(interval, limits) {
    const reasons = [];
    let missing = false;
    const checks = [
        {
            key: 'wind',
            value: interval.wind,
            name: 'Wind'
        },
        {
            key: 'gusts',
            value: interval.gusts,
            name: 'Gusts'
        },
        {
            key: 'precipitation',
            value: interval.precipitation,
            name: 'Rain'
        },
        {
            key: 'minTemperature',
            value: interval.temperature,
            name: 'Temperature',
            minimum: true
        },
        {
            key: 'maxTemperature',
            value: interval.temperature,
            name: 'Temperature'
        },
        {
            key: 'humidity',
            value: interval.humidity,
            name: 'Humidity'
        }
    ];
    for (const { key, value, name, minimum } of checks){
        const limit = limits[key];
        if (limit === null) continue;
        if (typeof value !== 'number' || !Number.isFinite(value)) {
            missing = true;
            const reason = `${name} data unavailable`;
            if (!reasons.includes(reason)) reasons.push(reason);
        } else if (minimum ? value < limit : value > limit) {
            reasons.push(`${name} ${minimum ? 'below' : 'exceeds'} your limit`);
        }
    }
    return {
        interval,
        status: missing ? 'unavailable' : reasons.length ? 'outside' : 'match',
        reasons
    };
}
function evaluateForecast(intervals, settings, timeZone, notBefore = 0) {
    const errors = validateSettings(settings);
    if (errors.length) throw new Error(errors.join(' '));
    // Temporal uses the location's real zone rules, including DST and overnight shifts.
    const sorted = [
        ...intervals
    ].sort((a, b)=>a.start - b.start);
    for(let i = 0; i < sorted.length; i++){
        const item = sorted[i];
        if (!Number.isFinite(item.start) || !Number.isFinite(item.end) || item.end <= item.start) throw new Error('Invalid forecast interval.');
        if (i && item.start < sorted[i - 1].end) throw new Error('Forecast intervals overlap.');
    }
    const checks = [];
    for (const interval of sorted){
        if (interval.end <= notBefore) continue;
        let date = qi.Instant.fromEpochMilliseconds(interval.start).toZonedDateTimeISO(timeZone).toPlainDate().subtract({
            days: 1
        });
        const lastDate = qi.Instant.fromEpochMilliseconds(interval.end).toZonedDateTimeISO(timeZone).toPlainDate();
        while(qi.PlainDate.compare(date, lastDate) <= 0){
            const endDate = settings.workEnd < settings.workStart ? date.add({
                days: 1
            }) : date;
            const shiftStart = date.toZonedDateTime({
                timeZone,
                plainTime: settings.workStart
            }).epochMilliseconds;
            const shiftEnd = endDate.toZonedDateTime({
                timeZone,
                plainTime: settings.workEnd
            }).epochMilliseconds;
            const start = Math.max(interval.start, shiftStart, notBefore);
            const end = Math.min(interval.end, shiftEnd);
            if (start < end) checks.push(checkInterval({
                ...interval,
                start,
                end
            }, settings.limits));
            date = date.add({
                days: 1
            });
        }
    }
    checks.sort((a, b)=>a.interval.start - b.interval.start);
    const runs = [];
    let run = null;
    for (const check of checks){
        const { interval } = check;
        if (check.status !== 'match') {
            run = null;
            continue;
        }
        if (run && run.end === interval.start) {
            run.end = interval.end;
            run.intervals.push(interval);
        } else {
            run = {
                start: interval.start,
                end: interval.end,
                intervals: [
                    interval
                ]
            };
            runs.push(run);
        }
    }
    return {
        checks,
        windows: runs.filter((w)=>w.end - w.start >= settings.minimumHours * 3600000)
    };
}

/* src/components/WeatherLimits.svelte generated by Svelte v4.2.20 */

function add_css$3(target) {
	append_styles(target, "svelte-8v1bd3", ".owp-limit-grid.svelte-8v1bd3.svelte-8v1bd3{display:grid;grid-template-columns:1fr 1fr;gap:13px 18px}.owp-limit-label.svelte-8v1bd3.svelte-8v1bd3{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;font-size:13px;font-weight:600;min-height:18px}.owp-enable-check.svelte-8v1bd3.svelte-8v1bd3{accent-color:var(--owp-green);width:13px;height:13px;flex-shrink:0;margin:0;cursor:pointer}.owp-unit-input.svelte-8v1bd3.svelte-8v1bd3{display:flex;align-items:center;border:1px solid var(--owp-border);border-radius:5px;overflow:hidden;height:39px;background:var(--owp-surface)}.owp-unit-input.svelte-8v1bd3.svelte-8v1bd3:focus-within{outline:2px solid var(--owp-green);outline-offset:2px}.owp-unit-input.svelte-8v1bd3 input.svelte-8v1bd3{border:0 !important;outline:0 !important;box-shadow:none !important;width:100%;min-width:0;padding:9px 10px !important;height:100% !important;background:transparent !important}.owp-unit-input.svelte-8v1bd3 span.svelte-8v1bd3{color:var(--owp-muted);padding-right:10px;font-size:12px;white-space:nowrap}.owp-muted-control.svelte-8v1bd3.svelte-8v1bd3{background:var(--owp-soft)}.owp-temperature-field.svelte-8v1bd3.svelte-8v1bd3{grid-column:2;grid-row:2}.owp-temperature-range.svelte-8v1bd3.svelte-8v1bd3{display:flex;gap:6px;align-items:center;height:39px}.owp-temperature-part.svelte-8v1bd3.svelte-8v1bd3{display:flex;align-items:center;gap:5px;min-width:0;flex:1}.owp-temperature-part.svelte-8v1bd3 input[type='number'].svelte-8v1bd3{width:100%;min-width:0;height:39px;padding:8px 6px !important}.owp-range-unit.svelte-8v1bd3.svelte-8v1bd3,.owp-range-dash.svelte-8v1bd3.svelte-8v1bd3{font-size:13px;color:var(--owp-muted)}.owp-field-help.svelte-8v1bd3.svelte-8v1bd3{font-size:11px !important;margin:9px 0 0 !important;color:var(--owp-muted)}.owp-limit-field.svelte-8v1bd3.svelte-8v1bd3:nth-child(4){grid-row:3;grid-column:1}@media(max-width: 360px){.owp-limit-grid.svelte-8v1bd3.svelte-8v1bd3{gap:12px}.owp-limit-label.svelte-8v1bd3.svelte-8v1bd3{font-size:12px}.owp-temperature-range.svelte-8v1bd3.svelte-8v1bd3{gap:3px}.owp-temperature-part.svelte-8v1bd3.svelte-8v1bd3{gap:3px}.owp-unit-input.svelte-8v1bd3 span.svelte-8v1bd3{padding-right:6px}}");
}

function get_each_context$2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[12] = list[i];
	return child_ctx;
}

function get_each_context_1$2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[12] = list[i];
	return child_ctx;
}

// (9:8) {#each fields as field}
function create_each_block_1$2(ctx) {
	let div2;
	let div0;
	let label;
	let t0_value = /*field*/ ctx[12].label + "";
	let t0;
	let input0;
	let input0_checked_value;
	let t1;
	let div1;
	let input1;
	let input1_value_value;
	let input1_disabled_value;
	let span;
	let mounted;
	let dispose;

	function change_handler(...args) {
		return /*change_handler*/ ctx[7](/*field*/ ctx[12], ...args);
	}

	function input_handler(...args) {
		return /*input_handler*/ ctx[8](/*field*/ ctx[12], ...args);
	}

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			label = element("label");
			t0 = text(t0_value);
			input0 = element("input");
			t1 = space();
			div1 = element("div");
			input1 = element("input");
			span = element("span");
			span.textContent = `${/*field*/ ctx[12].unit}`;
			attr(label, "for", 'limit-' + /*field*/ ctx[12].key);
			attr(input0, "class", "owp-enable-check svelte-8v1bd3");
			attr(input0, "type", "checkbox");
			attr(input0, "aria-label", 'Enable ' + /*field*/ ctx[12].label);
			input0.checked = input0_checked_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] !== null;
			attr(div0, "class", "owp-limit-label svelte-8v1bd3");
			attr(input1, "id", 'limit-' + /*field*/ ctx[12].key);
			attr(input1, "type", "number");
			attr(input1, "min", /*field*/ ctx[12].min);
			attr(input1, "max", /*field*/ ctx[12].max);
			attr(input1, "step", /*field*/ ctx[12].key === 'precipitation' ? '0.1' : '1');
			input1.value = input1_value_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] ?? '';
			input1.disabled = input1_disabled_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] === null;
			attr(input1, "class", "svelte-8v1bd3");
			attr(span, "class", "svelte-8v1bd3");
			attr(div1, "class", "owp-unit-input svelte-8v1bd3");
			toggle_class(div1, "owp-muted-control", /*limits*/ ctx[0][/*field*/ ctx[12].key] === null);
			attr(div2, "class", "owp-limit-field svelte-8v1bd3");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, label);
			append(label, t0);
			append(div0, input0);
			append(div2, t1);
			append(div2, div1);
			append(div1, input1);
			append(div1, span);

			if (!mounted) {
				dispose = [
					listen(input0, "change", change_handler),
					listen(input1, "input", input_handler)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty & /*limits*/ 1 && input0_checked_value !== (input0_checked_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] !== null)) {
				input0.checked = input0_checked_value;
			}

			if (dirty & /*limits*/ 1 && input1_value_value !== (input1_value_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] ?? '') && input1.value !== input1_value_value) {
				input1.value = input1_value_value;
			}

			if (dirty & /*limits*/ 1 && input1_disabled_value !== (input1_disabled_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] === null)) {
				input1.disabled = input1_disabled_value;
			}

			if (dirty & /*limits, fields*/ 5) {
				toggle_class(div1, "owp-muted-control", /*limits*/ ctx[0][/*field*/ ctx[12].key] === null);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (56:20) {#if field.key === 'minTemperature'}
function create_if_block$2(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "–";
			attr(span, "class", "owp-range-dash svelte-8v1bd3");
			attr(span, "aria-hidden", "true");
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

// (37:16) {#each temperatureFields as field}
function create_each_block$2(ctx) {
	let div;
	let label;
	let t0_value = /*field*/ ctx[12].label + "";
	let t0;
	let input0;
	let input0_checked_value;
	let input1;
	let input1_value_value;
	let input1_disabled_value;
	let t1;
	let if_block_anchor;
	let mounted;
	let dispose;

	function change_handler_1(...args) {
		return /*change_handler_1*/ ctx[9](/*field*/ ctx[12], ...args);
	}

	function input_handler_1(...args) {
		return /*input_handler_1*/ ctx[10](/*field*/ ctx[12], ...args);
	}

	let if_block = /*field*/ ctx[12].key === 'minTemperature' && create_if_block$2();

	return {
		c() {
			div = element("div");
			label = element("label");
			t0 = text(t0_value);
			input0 = element("input");
			input1 = element("input");
			t1 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(label, "class", "owp-sr-only");
			attr(label, "for", 'limit-' + /*field*/ ctx[12].key);
			attr(input0, "type", "checkbox");
			attr(input0, "class", "owp-enable-check svelte-8v1bd3");
			attr(input0, "aria-label", 'Enable ' + /*field*/ ctx[12].label);
			input0.checked = input0_checked_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] !== null;
			attr(input1, "id", 'limit-' + /*field*/ ctx[12].key);
			attr(input1, "type", "number");
			attr(input1, "min", /*field*/ ctx[12].min);
			attr(input1, "max", /*field*/ ctx[12].max);
			input1.value = input1_value_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] ?? '';
			input1.disabled = input1_disabled_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] === null;
			attr(input1, "class", "svelte-8v1bd3");
			attr(div, "class", "owp-temperature-part svelte-8v1bd3");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, label);
			append(label, t0);
			append(div, input0);
			append(div, input1);
			insert(target, t1, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(input0, "change", change_handler_1),
					listen(input1, "input", input_handler_1)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty & /*limits*/ 1 && input0_checked_value !== (input0_checked_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] !== null)) {
				input0.checked = input0_checked_value;
			}

			if (dirty & /*limits*/ 1 && input1_value_value !== (input1_value_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] ?? '') && input1.value !== input1_value_value) {
				input1.value = input1_value_value;
			}

			if (dirty & /*limits*/ 1 && input1_disabled_value !== (input1_disabled_value = /*limits*/ ctx[0][/*field*/ ctx[12].key] === null)) {
				input1.disabled = input1_disabled_value;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t1);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

function create_fragment$3(ctx) {
	let section;
	let div0;
	let h2;
	let t1;
	let button;
	let t3;
	let div4;
	let t4;
	let div3;
	let div1;
	let t6;
	let div2;
	let t7;
	let span1;
	let t9;
	let p;
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(/*fields*/ ctx[2]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1$2(get_each_context_1$2(ctx, each_value_1, i));
	}

	let each_value = ensure_array_like(/*temperatureFields*/ ctx[3]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$2(get_each_context$2(ctx, each_value, i));
	}

	return {
		c() {
			section = element("section");
			div0 = element("div");
			h2 = element("h2");
			h2.textContent = "Weather Limits";
			t1 = space();
			button = element("button");
			button.textContent = "Reset";
			t3 = space();
			div4 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t4 = space();
			div3 = element("div");
			div1 = element("div");
			div1.innerHTML = `<span>Temperature</span>`;
			t6 = space();
			div2 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t7 = space();
			span1 = element("span");
			span1.textContent = "°C";
			t9 = space();
			p = element("p");
			p.textContent = "Uncheck a limit to leave it out. Rain is the forecast interval average.";
			attr(h2, "id", "limits-title");
			attr(button, "class", "owp-secondary owp-small");
			attr(button, "type", "button");
			attr(div0, "class", "owp-section-heading");
			attr(div1, "class", "owp-limit-label svelte-8v1bd3");
			attr(span1, "class", "owp-range-unit svelte-8v1bd3");
			attr(div2, "class", "owp-temperature-range svelte-8v1bd3");
			attr(div3, "class", "owp-limit-field owp-temperature-field svelte-8v1bd3");
			attr(div4, "class", "owp-limit-grid svelte-8v1bd3");
			attr(p, "class", "owp-field-help svelte-8v1bd3");
			attr(section, "class", "owp-limits-section");
			attr(section, "aria-labelledby", "limits-title");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, div0);
			append(div0, h2);
			append(div0, t1);
			append(div0, button);
			append(section, t3);
			append(section, div4);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div4, null);
				}
			}

			append(div4, t4);
			append(div4, div3);
			append(div3, div1);
			append(div3, t6);
			append(div3, div2);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div2, null);
				}
			}

			append(div2, t7);
			append(div2, span1);
			append(section, t9);
			append(section, p);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[6]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*limits, fields, update, toggle*/ 53) {
				each_value_1 = ensure_array_like(/*fields*/ ctx[2]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1$2(ctx, each_value_1, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_1$2(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div4, t4);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_1.length;
			}

			if (dirty & /*temperatureFields, limits, update, toggle*/ 57) {
				each_value = ensure_array_like(/*temperatureFields*/ ctx[3]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$2(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div2, t7);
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
				detach(section);
			}

			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

function instance$3($$self, $$props, $$invalidate) {
	let { limits } = $$props;
	const dispatch = createEventDispatcher();
	const fields = LIMIT_FIELDS.filter(field => !field.key.includes('Temperature'));
	const temperatureFields = LIMIT_FIELDS.filter(field => field.key.includes('Temperature'));
	const remembered = {};

	function update(key, value) {
		$$invalidate(0, limits = { ...limits, [key]: value });
	}

	function toggle(key, enabled) {
		if (!enabled) remembered[key] = limits[key];

		const defaults = {
			wind: 20,
			gusts: 30,
			precipitation: 0,
			humidity: 80,
			minTemperature: 10,
			maxTemperature: 30
		};

		$$invalidate(0, limits = {
			...limits,
			[key]: enabled ? remembered[key] ?? defaults[key] : null
		});
	}

	const click_handler = () => dispatch('reset');
	const change_handler = (field, event) => toggle(field.key, event.currentTarget.checked);
	const input_handler = (field, event) => update(field.key, event.currentTarget.valueAsNumber);
	const change_handler_1 = (field, event) => toggle(field.key, event.currentTarget.checked);
	const input_handler_1 = (field, event) => update(field.key, event.currentTarget.valueAsNumber);

	$$self.$$set = $$props => {
		if ('limits' in $$props) $$invalidate(0, limits = $$props.limits);
	};

	return [
		limits,
		dispatch,
		fields,
		temperatureFields,
		update,
		toggle,
		click_handler,
		change_handler,
		input_handler,
		change_handler_1,
		input_handler_1
	];
}

class WeatherLimits extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$3, create_fragment$3, safe_not_equal, { limits: 0 }, add_css$3);
	}
}

const number = (value, digits = 1)=>value === null || !Number.isFinite(value) ? '—' : new Intl.NumberFormat('en', {
        maximumFractionDigits: digits
    }).format(value);
const time = (timestamp, timeZone)=>new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    }).format(timestamp);
const dayKey = (timestamp, timeZone)=>new Intl.DateTimeFormat('sv-SE', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(timestamp);
const dayLabel = (timestamp, timeZone)=>new Intl.DateTimeFormat('en', {
        timeZone,
        weekday: 'short',
        day: 'numeric'
    }).format(timestamp);
const dateLabel = (timestamp, timeZone)=>new Intl.DateTimeFormat('en', {
        timeZone,
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    }).format(timestamp);
const coordinates = (lat, lon)=>`${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;
function windowOverlapsDay(window, day, timeZone) {
    return dayKey(window.start, timeZone) <= day && dayKey(window.end - 1, timeZone) >= day;
}

/* src/components/WorkWindows.svelte generated by Svelte v4.2.20 */

function add_css$2(target) {
	append_styles(target, "svelte-fml7l4", ".owp-humidity-summary.svelte-fml7l4.svelte-fml7l4{font-size:11px;color:var(--owp-muted);margin:8px 0 0 9px}.owp-humidity-summary.svelte-fml7l4 strong.svelte-fml7l4{color:var(--owp-ink);font-weight:500}.owp-results.svelte-fml7l4.svelte-fml7l4{border-top:1px solid var(--owp-border);padding-top:20px;margin-top:20px}.owp-result-summary.svelte-fml7l4.svelte-fml7l4{margin:3px 0 14px !important;color:var(--owp-muted);font-size:13px !important}.owp-day-tabs.svelte-fml7l4.svelte-fml7l4{display:flex;gap:6px;overflow:auto;padding:2px 2px 5px;margin:0 -2px 12px}.owp-day-tabs.svelte-fml7l4 button.svelte-fml7l4{flex:1;white-space:nowrap;padding:8px 11px;min-height:35px;font-size:12px;border:1px solid var(--owp-border);border-radius:5px;background:var(--owp-surface);color:var(--owp-ink);cursor:pointer}.owp-day-tabs.svelte-fml7l4 button.owp-active.svelte-fml7l4{background:var(--owp-action);color:var(--owp-on-action);border-color:var(--owp-green)}.owp-timeline-labels.svelte-fml7l4.svelte-fml7l4{display:flex;justify-content:space-between;color:var(--owp-muted);font-size:11px;margin-bottom:5px}.owp-timeline.svelte-fml7l4.svelte-fml7l4{display:flex;height:19px;border-radius:3px;overflow:hidden;gap:1px;background:var(--owp-surface)}.owp-timeline.svelte-fml7l4 span.svelte-fml7l4{flex-basis:0;min-width:1px}.owp-timeline-match.svelte-fml7l4.svelte-fml7l4{background:#76b58c}.owp-timeline-outside.svelte-fml7l4.svelte-fml7l4{background:#f3c56e}.owp-timeline-unavailable.svelte-fml7l4.svelte-fml7l4,.owp-timeline-gap.svelte-fml7l4.svelte-fml7l4{background:#e0e6e9}.owp-legend.svelte-fml7l4.svelte-fml7l4{display:flex;flex-wrap:wrap;gap:8px 15px;font-size:11px;color:var(--owp-muted);margin:8px 0 17px}.owp-legend.svelte-fml7l4 span.svelte-fml7l4{display:flex;align-items:center;gap:5px}.owp-legend.svelte-fml7l4 i.svelte-fml7l4{height:9px;width:9px;display:inline-block;border-radius:50%}.owp-match-dot.svelte-fml7l4.svelte-fml7l4{background:#76b58c}.owp-outside-dot.svelte-fml7l4.svelte-fml7l4{background:#f3c56e}.owp-unknown-dot.svelte-fml7l4.svelte-fml7l4{background:#b6c1c7}.owp-work-window.svelte-fml7l4.svelte-fml7l4{margin-bottom:16px}.owp-window-banner.svelte-fml7l4.svelte-fml7l4{display:flex;align-items:center;gap:10px;background:var(--owp-match);border:1px solid var(--owp-match-border);border-radius:6px;padding:12px}.owp-check-icon.svelte-fml7l4.svelte-fml7l4{display:flex;color:var(--owp-match-text);flex-shrink:0}.owp-window-time.svelte-fml7l4.svelte-fml7l4{flex:1}.owp-window-time.svelte-fml7l4 h3.svelte-fml7l4{font-size:18px;margin:0;line-height:1.3}.owp-window-time.svelte-fml7l4 p.svelte-fml7l4{font-size:11px !important;color:var(--owp-muted);margin:3px 0 0 !important}.owp-match-status.svelte-fml7l4.svelte-fml7l4{font-size:11px;font-weight:700;color:var(--owp-match-text);max-width:90px;line-height:1.35;text-align:right}.owp-measurements.svelte-fml7l4.svelte-fml7l4{display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));margin-top:12px}.owp-measurements.svelte-fml7l4>div.svelte-fml7l4{padding:0 9px;border-left:1px solid var(--owp-border)}.owp-measurements.svelte-fml7l4 span.svelte-fml7l4{display:block;font-size:10px;color:var(--owp-muted);margin-bottom:4px}.owp-measurements.svelte-fml7l4 strong.svelte-fml7l4{font-size:14px;white-space:nowrap;font-weight:600}.owp-measurements.svelte-fml7l4 small.svelte-fml7l4{font-weight:400;font-size:10px}.owp-interval-details.svelte-fml7l4.svelte-fml7l4{border-top:1px solid var(--owp-border);padding-top:13px;margin-top:6px}.owp-interval-details.svelte-fml7l4 summary.svelte-fml7l4{display:flex;align-items:center;gap:7px;cursor:pointer;font-size:12px;font-weight:600;list-style:none;min-height:26px}.owp-interval-details.svelte-fml7l4 summary span.svelte-fml7l4{margin-left:auto;color:var(--owp-muted);font-weight:400}.owp-interval-details[open].svelte-fml7l4 summary.svelte-fml7l4 svg{transform:rotate(180deg)}.owp-details-help.svelte-fml7l4.svelte-fml7l4{font-size:11px !important;color:var(--owp-muted);margin:8px 0 !important}.owp-interval-row.svelte-fml7l4.svelte-fml7l4{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--owp-border);align-items:flex-start}.owp-interval-time.svelte-fml7l4.svelte-fml7l4{display:flex;flex-direction:column;gap:3px;font-size:11px;min-width:96px;color:var(--owp-muted)}.owp-interval-time.svelte-fml7l4 strong.svelte-fml7l4{font-weight:500;color:var(--owp-ink)}.owp-interval-reason.svelte-fml7l4.svelte-fml7l4{display:flex;flex-direction:column;gap:3px;font-size:11px}.owp-status-label.svelte-fml7l4.svelte-fml7l4{font-weight:600}.owp-status-label.owp-match.svelte-fml7l4.svelte-fml7l4{color:var(--owp-match-text)}.owp-status-label.owp-outside.svelte-fml7l4.svelte-fml7l4{color:var(--owp-warning-text)}.owp-status-label.owp-unavailable.svelte-fml7l4.svelte-fml7l4{color:var(--owp-muted)}.owp-empty-result.svelte-fml7l4.svelte-fml7l4{display:flex;gap:12px;align-items:flex-start;padding:17px;background:var(--owp-soft);border-radius:6px;margin:13px 0}.owp-empty-result.svelte-fml7l4 h3.svelte-fml7l4{font-size:15px;margin:0 0 4px}.owp-empty-result.svelte-fml7l4 p.svelte-fml7l4{font-size:12px !important;color:var(--owp-muted);margin:0 !important}@media(max-width: 420px){.owp-match-status.svelte-fml7l4.svelte-fml7l4{max-width:65px;font-size:10px}.owp-window-time.svelte-fml7l4 h3.svelte-fml7l4{font-size:17px}.owp-measurements.svelte-fml7l4.svelte-fml7l4{grid-template-columns:repeat(2, 1fr);gap:12px}.owp-measurements.svelte-fml7l4 span.svelte-fml7l4{font-size:11px}.owp-measurements.svelte-fml7l4 strong.svelte-fml7l4{font-size:15px}.owp-window-banner.svelte-fml7l4.svelte-fml7l4{padding:11px 9px}.owp-window-time.svelte-fml7l4 p.svelte-fml7l4{font-size:10px !important}}");
}

function get_each_context$1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[11] = list[i];
	return child_ctx;
}

function get_each_context_1$1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[14] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[17] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[11] = list[i];
	child_ctx[21] = i;
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[22] = list[i];
	return child_ctx;
}

// (15:8) {#each days as day}
function create_each_block_4(ctx) {
	let button;
	let t_value = dayLabel(/*day*/ ctx[22].timestamp, /*forecast*/ ctx[0].timeZone) + "";
	let t;
	let button_aria_pressed_value;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[10](/*day*/ ctx[22]);
	}

	return {
		c() {
			button = element("button");
			t = text(t_value);
			attr(button, "type", "button");
			attr(button, "aria-pressed", button_aria_pressed_value = /*selectedDay*/ ctx[2] === /*day*/ ctx[22].key);
			attr(button, "class", "svelte-fml7l4");
			toggle_class(button, "owp-active", /*selectedDay*/ ctx[2] === /*day*/ ctx[22].key);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, t);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*days, forecast*/ 17 && t_value !== (t_value = dayLabel(/*day*/ ctx[22].timestamp, /*forecast*/ ctx[0].timeZone) + "")) set_data(t, t_value);

			if (dirty & /*selectedDay, days*/ 20 && button_aria_pressed_value !== (button_aria_pressed_value = /*selectedDay*/ ctx[2] === /*day*/ ctx[22].key)) {
				attr(button, "aria-pressed", button_aria_pressed_value);
			}

			if (dirty & /*selectedDay, days*/ 20) {
				toggle_class(button, "owp-active", /*selectedDay*/ ctx[2] === /*day*/ ctx[22].key);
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

// (23:4) {#if timeline.length}
function create_if_block_3$1(ctx) {
	let div0;
	let span0;
	let t0_value = dateLabel(/*timeline*/ ctx[6][0].interval.start, /*forecast*/ ctx[0].timeZone) + "";
	let t0;
	let span1;
	let t1_value = time(/*timeline*/ ctx[6][0].interval.start, /*forecast*/ ctx[0].timeZone) + "";
	let t1;
	let t2;
	let t3_value = time(/*timeline*/ ctx[6][/*timeline*/ ctx[6].length - 1].interval.end, /*forecast*/ ctx[0].timeZone) + "";
	let t3;
	let t4;
	let div1;
	let t5;
	let div2;
	let span2;
	let span3;
	let show_if = /*timeline*/ ctx[6].some(func);
	let each_value_3 = ensure_array_like(/*timeline*/ ctx[6]);
	let each_blocks = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let if_block = show_if && create_if_block_4$1();

	return {
		c() {
			div0 = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			span1 = element("span");
			t1 = text(t1_value);
			t2 = text(" – ");
			t3 = text(t3_value);
			t4 = space();
			div1 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t5 = space();
			div2 = element("div");
			span2 = element("span");
			span2.innerHTML = `<i class="owp-match-dot svelte-fml7l4"></i>Matches your limits`;
			span3 = element("span");
			span3.innerHTML = `<i class="owp-outside-dot svelte-fml7l4"></i>Outside your limits`;
			if (if_block) if_block.c();
			attr(div0, "class", "owp-timeline-labels svelte-fml7l4");
			attr(div1, "class", "owp-timeline svelte-fml7l4");
			attr(div1, "aria-label", "Forecast intervals for the selected day");
			attr(span2, "class", "svelte-fml7l4");
			attr(span3, "class", "svelte-fml7l4");
			attr(div2, "class", "owp-legend svelte-fml7l4");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, span0);
			append(span0, t0);
			append(div0, span1);
			append(span1, t1);
			append(span1, t2);
			append(span1, t3);
			insert(target, t4, anchor);
			insert(target, div1, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}

			insert(target, t5, anchor);
			insert(target, div2, anchor);
			append(div2, span2);
			append(div2, span3);
			if (if_block) if_block.m(div2, null);
		},
		p(ctx, dirty) {
			if (dirty & /*timeline, forecast*/ 65 && t0_value !== (t0_value = dateLabel(/*timeline*/ ctx[6][0].interval.start, /*forecast*/ ctx[0].timeZone) + "")) set_data(t0, t0_value);
			if (dirty & /*timeline, forecast*/ 65 && t1_value !== (t1_value = time(/*timeline*/ ctx[6][0].interval.start, /*forecast*/ ctx[0].timeZone) + "")) set_data(t1, t1_value);
			if (dirty & /*timeline, forecast*/ 65 && t3_value !== (t3_value = time(/*timeline*/ ctx[6][/*timeline*/ ctx[6].length - 1].interval.end, /*forecast*/ ctx[0].timeZone) + "")) set_data(t3, t3_value);

			if (dirty & /*timeline, forecast*/ 65) {
				each_value_3 = ensure_array_like(/*timeline*/ ctx[6]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_3(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_3.length;
			}

			if (dirty & /*timeline*/ 64) show_if = /*timeline*/ ctx[6].some(func);

			if (show_if) {
				if (if_block) ; else {
					if_block = create_if_block_4$1();
					if_block.c();
					if_block.m(div2, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t4);
				detach(div1);
				detach(t5);
				detach(div2);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d();
		}
	};
}

// (34:16) {#if index > 0 && timeline[index - 1].interval.end < check.interval.start}
function create_if_block_5$1(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "class", "owp-timeline-gap svelte-fml7l4");
			attr(span, "title", "Forecast coverage gap");
			set_style(span, "flex-grow", /*check*/ ctx[11].interval.start - /*timeline*/ ctx[6][/*index*/ ctx[21] - 1].interval.end);
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*timeline*/ 64) {
				set_style(span, "flex-grow", /*check*/ ctx[11].interval.start - /*timeline*/ ctx[6][/*index*/ ctx[21] - 1].interval.end);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (33:12) {#each timeline as check, index}
function create_each_block_3(ctx) {
	let t;
	let span;
	let span_class_value;
	let span_title_value;
	let if_block = /*index*/ ctx[21] > 0 && /*timeline*/ ctx[6][/*index*/ ctx[21] - 1].interval.end < /*check*/ ctx[11].interval.start && create_if_block_5$1(ctx);

	return {
		c() {
			if (if_block) if_block.c();
			t = space();
			span = element("span");
			attr(span, "class", span_class_value = "" + (null_to_empty('owp-timeline-' + /*check*/ ctx[11].status) + " svelte-fml7l4"));
			attr(span, "title", span_title_value = `${time(/*check*/ ctx[11].interval.start, /*forecast*/ ctx[0].timeZone)}–${time(/*check*/ ctx[11].interval.end, /*forecast*/ ctx[0].timeZone)}: ${/*check*/ ctx[11].reasons.join('; ') || 'Matches your limits'}`);
			set_style(span, "flex-grow", /*check*/ ctx[11].interval.end - /*check*/ ctx[11].interval.start);
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, t, anchor);
			insert(target, span, anchor);
		},
		p(ctx, dirty) {
			if (/*index*/ ctx[21] > 0 && /*timeline*/ ctx[6][/*index*/ ctx[21] - 1].interval.end < /*check*/ ctx[11].interval.start) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_5$1(ctx);
					if_block.c();
					if_block.m(t.parentNode, t);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty & /*timeline*/ 64 && span_class_value !== (span_class_value = "" + (null_to_empty('owp-timeline-' + /*check*/ ctx[11].status) + " svelte-fml7l4"))) {
				attr(span, "class", span_class_value);
			}

			if (dirty & /*timeline, forecast*/ 65 && span_title_value !== (span_title_value = `${time(/*check*/ ctx[11].interval.start, /*forecast*/ ctx[0].timeZone)}–${time(/*check*/ ctx[11].interval.end, /*forecast*/ ctx[0].timeZone)}: ${/*check*/ ctx[11].reasons.join('; ') || 'Matches your limits'}`)) {
				attr(span, "title", span_title_value);
			}

			if (dirty & /*timeline*/ 64) {
				set_style(span, "flex-grow", /*check*/ ctx[11].interval.end - /*check*/ ctx[11].interval.start);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t);
				detach(span);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (49:13) {#if timeline.some(c => c.status === 'unavailable')}
function create_if_block_4$1(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.innerHTML = `<i class="owp-unknown-dot svelte-fml7l4"></i>Unavailable`;
			attr(span, "class", "svelte-fml7l4");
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

// (67:4) {:else}
function create_else_block(ctx) {
	let div;
	let current;
	let each_value_2 = ensure_array_like(/*visibleWindows*/ ctx[7]);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	const out = i => transition_out(each_blocks[i], 1, 1, () => {
		each_blocks[i] = null;
	});

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "owp-window-list");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}

			current = true;
		},
		p(ctx, dirty) {
			if (dirty & /*extreme, visibleWindows, forecast*/ 129) {
				each_value_2 = ensure_array_like(/*visibleWindows*/ ctx[7]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
						transition_in(each_blocks[i], 1);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						transition_in(each_blocks[i], 1);
						each_blocks[i].m(div, null);
					}
				}

				group_outros();

				for (i = each_value_2.length; i < each_blocks.length; i += 1) {
					out(i);
				}

				check_outros();
			}
		},
		i(local) {
			if (current) return;

			for (let i = 0; i < each_value_2.length; i += 1) {
				transition_in(each_blocks[i]);
			}

			current = true;
		},
		o(local) {
			each_blocks = each_blocks.filter(Boolean);

			for (let i = 0; i < each_blocks.length; i += 1) {
				transition_out(each_blocks[i]);
			}

			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (54:4) {#if !visibleWindows.length}
function create_if_block_1$1(ctx) {
	let div1;
	let icon;
	let t0;
	let div0;
	let h3;

	let t1_value = (/*allUnavailable*/ ctx[5]
	? 'Data Unavailable'
	: 'No Matching Windows') + "";

	let t1;
	let t2;
	let p;

	let t3_value = (/*allUnavailable*/ ctx[5]
	? 'Required weather data are missing. Review the interval details below or choose another model.'
	: 'No continuous interval meets your limits and required duration' + (/*selectedDay*/ ctx[2] ? ' on this day.' : '.')) + "";

	let t3;
	let current;
	icon = new Icon({ props: { name: "clock", size: 25 } });

	return {
		c() {
			div1 = element("div");
			create_component(icon.$$.fragment);
			t0 = space();
			div0 = element("div");
			h3 = element("h3");
			t1 = text(t1_value);
			t2 = space();
			p = element("p");
			t3 = text(t3_value);
			attr(h3, "class", "svelte-fml7l4");
			attr(p, "class", "svelte-fml7l4");
			attr(div1, "class", "owp-empty-result svelte-fml7l4");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			mount_component(icon, div1, null);
			append(div1, t0);
			append(div1, div0);
			append(div0, h3);
			append(h3, t1);
			append(div0, t2);
			append(div0, p);
			append(p, t3);
			current = true;
		},
		p(ctx, dirty) {
			if ((!current || dirty & /*allUnavailable*/ 32) && t1_value !== (t1_value = (/*allUnavailable*/ ctx[5]
			? 'Data Unavailable'
			: 'No Matching Windows') + "")) set_data(t1, t1_value);

			if ((!current || dirty & /*allUnavailable, selectedDay*/ 36) && t3_value !== (t3_value = (/*allUnavailable*/ ctx[5]
			? 'Required weather data are missing. Review the interval details below or choose another model.'
			: 'No continuous interval meets your limits and required duration' + (/*selectedDay*/ ctx[2] ? ' on this day.' : '.')) + "")) set_data(t3, t3_value);
		},
		i(local) {
			if (current) return;
			transition_in(icon.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(icon.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			destroy_component(icon);
		}
	};
}

// (84:34) {#if dayKey(window.start, forecast.timeZone) !== dayKey(window.end - 1, forecast.timeZone)}
function create_if_block_2$1(ctx) {
	let t0;
	let t1_value = dateLabel(/*window*/ ctx[17].end - 1, /*forecast*/ ctx[0].timeZone) + "";
	let t1;

	return {
		c() {
			t0 = text("– ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*visibleWindows, forecast*/ 129 && t1_value !== (t1_value = dateLabel(/*window*/ ctx[17].end - 1, /*forecast*/ ctx[0].timeZone) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (69:12) {#each visibleWindows as window}
function create_each_block_2(ctx) {
	let article;
	let div1;
	let span0;
	let icon;
	let t0;
	let div0;
	let h3;
	let t1_value = time(/*window*/ ctx[17].start, /*forecast*/ ctx[0].timeZone) + "";
	let t1;
	let t2;
	let t3_value = time(/*window*/ ctx[17].end, /*forecast*/ ctx[0].timeZone) + "";
	let t3;
	let t4;
	let p0;
	let t5_value = dateLabel(/*window*/ ctx[17].start, /*forecast*/ ctx[0].timeZone) + "";
	let t5;
	let show_if = dayKey(/*window*/ ctx[17].start, /*forecast*/ ctx[0].timeZone) !== dayKey(/*window*/ ctx[17].end - 1, /*forecast*/ ctx[0].timeZone);
	let t6;
	let t7_value = number((/*window*/ ctx[17].end - /*window*/ ctx[17].start) / 3600000) + "";
	let t7;
	let t8;
	let t9;
	let span1;
	let t11;
	let div6;
	let div2;
	let span2;
	let strong0;
	let t13_value = number(extreme(/*window*/ ctx[17], 'wind')) + "";
	let t13;
	let t14;
	let small0;
	let t16;
	let div3;
	let span3;
	let strong1;
	let t18_value = number(extreme(/*window*/ ctx[17], 'gusts')) + "";
	let t18;
	let t19;
	let small1;
	let t21;
	let div4;
	let span4;
	let strong2;
	let t23_value = number(extreme(/*window*/ ctx[17], 'precipitation')) + "";
	let t23;
	let t24;
	let small2;
	let t26;
	let div5;
	let span5;
	let strong3;
	let t28_value = number(extreme(/*window*/ ctx[17], 'temperature', true), 0) + "";
	let t28;
	let t29;
	let t30_value = number(extreme(/*window*/ ctx[17], 'temperature'), 0) + "";
	let t30;
	let small3;
	let t32;
	let p1;
	let t33;
	let t34_value = (/*forecast*/ ctx[0].humidityEstimated ? ' estimate' : '') + "";
	let t34;
	let t35;
	let strong4;
	let t36_value = number(extreme(/*window*/ ctx[17], 'humidity'), 0) + "";
	let t36;
	let t37;
	let t38;
	let current;
	icon = new Icon({ props: { name: "check", size: 25 } });
	let if_block = show_if && create_if_block_2$1(ctx);

	return {
		c() {
			article = element("article");
			div1 = element("div");
			span0 = element("span");
			create_component(icon.$$.fragment);
			t0 = space();
			div0 = element("div");
			h3 = element("h3");
			t1 = text(t1_value);
			t2 = text(" – ");
			t3 = text(t3_value);
			t4 = space();
			p0 = element("p");
			t5 = text(t5_value);
			if (if_block) if_block.c();
			t6 = text(" · ");
			t7 = text(t7_value);
			t8 = text(" uninterrupted hours");
			t9 = space();
			span1 = element("span");
			span1.textContent = "Matches Your Limits";
			t11 = space();
			div6 = element("div");
			div2 = element("div");
			span2 = element("span");
			span2.textContent = "Wind, max.";
			strong0 = element("strong");
			t13 = text(t13_value);
			t14 = space();
			small0 = element("small");
			small0.textContent = "km/h";
			t16 = space();
			div3 = element("div");
			span3 = element("span");
			span3.textContent = "Gusts, max.";
			strong1 = element("strong");
			t18 = text(t18_value);
			t19 = space();
			small1 = element("small");
			small1.textContent = "km/h";
			t21 = space();
			div4 = element("div");
			span4 = element("span");
			span4.textContent = "Rain, max. avg.";
			strong2 = element("strong");
			t23 = text(t23_value);
			t24 = space();
			small2 = element("small");
			small2.textContent = "mm/h";
			t26 = space();
			div5 = element("div");
			span5 = element("span");
			span5.textContent = "Temperature";
			strong3 = element("strong");
			t28 = text(t28_value);
			t29 = text("–");
			t30 = text(t30_value);
			small3 = element("small");
			small3.textContent = "°C";
			t32 = space();
			p1 = element("p");
			t33 = text("Humidity, max.");
			t34 = text(t34_value);
			t35 = text(":\n                        ");
			strong4 = element("strong");
			t36 = text(t36_value);
			t37 = text("%");
			t38 = space();
			attr(span0, "class", "owp-check-icon svelte-fml7l4");
			attr(h3, "class", "svelte-fml7l4");
			attr(p0, "class", "svelte-fml7l4");
			attr(div0, "class", "owp-window-time svelte-fml7l4");
			attr(span1, "class", "owp-match-status svelte-fml7l4");
			attr(div1, "class", "owp-window-banner svelte-fml7l4");
			attr(span2, "class", "svelte-fml7l4");
			attr(small0, "class", "svelte-fml7l4");
			attr(strong0, "class", "svelte-fml7l4");
			attr(div2, "class", "svelte-fml7l4");
			attr(span3, "class", "svelte-fml7l4");
			attr(small1, "class", "svelte-fml7l4");
			attr(strong1, "class", "svelte-fml7l4");
			attr(div3, "class", "svelte-fml7l4");
			attr(span4, "class", "svelte-fml7l4");
			attr(small2, "class", "svelte-fml7l4");
			attr(strong2, "class", "svelte-fml7l4");
			attr(div4, "class", "svelte-fml7l4");
			attr(span5, "class", "svelte-fml7l4");
			attr(small3, "class", "svelte-fml7l4");
			attr(strong3, "class", "svelte-fml7l4");
			attr(div5, "class", "svelte-fml7l4");
			attr(div6, "class", "owp-measurements svelte-fml7l4");
			attr(strong4, "class", "svelte-fml7l4");
			attr(p1, "class", "owp-humidity-summary svelte-fml7l4");
			attr(article, "class", "owp-work-window svelte-fml7l4");
		},
		m(target, anchor) {
			insert(target, article, anchor);
			append(article, div1);
			append(div1, span0);
			mount_component(icon, span0, null);
			append(div1, t0);
			append(div1, div0);
			append(div0, h3);
			append(h3, t1);
			append(h3, t2);
			append(h3, t3);
			append(div0, t4);
			append(div0, p0);
			append(p0, t5);
			if (if_block) if_block.m(p0, null);
			append(p0, t6);
			append(p0, t7);
			append(p0, t8);
			append(div1, t9);
			append(div1, span1);
			append(article, t11);
			append(article, div6);
			append(div6, div2);
			append(div2, span2);
			append(div2, strong0);
			append(strong0, t13);
			append(strong0, t14);
			append(strong0, small0);
			append(div6, t16);
			append(div6, div3);
			append(div3, span3);
			append(div3, strong1);
			append(strong1, t18);
			append(strong1, t19);
			append(strong1, small1);
			append(div6, t21);
			append(div6, div4);
			append(div4, span4);
			append(div4, strong2);
			append(strong2, t23);
			append(strong2, t24);
			append(strong2, small2);
			append(div6, t26);
			append(div6, div5);
			append(div5, span5);
			append(div5, strong3);
			append(strong3, t28);
			append(strong3, t29);
			append(strong3, t30);
			append(strong3, small3);
			append(article, t32);
			append(article, p1);
			append(p1, t33);
			append(p1, t34);
			append(p1, t35);
			append(p1, strong4);
			append(strong4, t36);
			append(strong4, t37);
			append(article, t38);
			current = true;
		},
		p(ctx, dirty) {
			if ((!current || dirty & /*visibleWindows, forecast*/ 129) && t1_value !== (t1_value = time(/*window*/ ctx[17].start, /*forecast*/ ctx[0].timeZone) + "")) set_data(t1, t1_value);
			if ((!current || dirty & /*visibleWindows, forecast*/ 129) && t3_value !== (t3_value = time(/*window*/ ctx[17].end, /*forecast*/ ctx[0].timeZone) + "")) set_data(t3, t3_value);
			if ((!current || dirty & /*visibleWindows, forecast*/ 129) && t5_value !== (t5_value = dateLabel(/*window*/ ctx[17].start, /*forecast*/ ctx[0].timeZone) + "")) set_data(t5, t5_value);
			if (dirty & /*visibleWindows, forecast*/ 129) show_if = dayKey(/*window*/ ctx[17].start, /*forecast*/ ctx[0].timeZone) !== dayKey(/*window*/ ctx[17].end - 1, /*forecast*/ ctx[0].timeZone);

			if (show_if) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_2$1(ctx);
					if_block.c();
					if_block.m(p0, t6);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if ((!current || dirty & /*visibleWindows*/ 128) && t7_value !== (t7_value = number((/*window*/ ctx[17].end - /*window*/ ctx[17].start) / 3600000) + "")) set_data(t7, t7_value);
			if ((!current || dirty & /*visibleWindows*/ 128) && t13_value !== (t13_value = number(extreme(/*window*/ ctx[17], 'wind')) + "")) set_data(t13, t13_value);
			if ((!current || dirty & /*visibleWindows*/ 128) && t18_value !== (t18_value = number(extreme(/*window*/ ctx[17], 'gusts')) + "")) set_data(t18, t18_value);
			if ((!current || dirty & /*visibleWindows*/ 128) && t23_value !== (t23_value = number(extreme(/*window*/ ctx[17], 'precipitation')) + "")) set_data(t23, t23_value);
			if ((!current || dirty & /*visibleWindows*/ 128) && t28_value !== (t28_value = number(extreme(/*window*/ ctx[17], 'temperature', true), 0) + "")) set_data(t28, t28_value);
			if ((!current || dirty & /*visibleWindows*/ 128) && t30_value !== (t30_value = number(extreme(/*window*/ ctx[17], 'temperature'), 0) + "")) set_data(t30, t30_value);
			if ((!current || dirty & /*forecast*/ 1) && t34_value !== (t34_value = (/*forecast*/ ctx[0].humidityEstimated ? ' estimate' : '') + "")) set_data(t34, t34_value);
			if ((!current || dirty & /*visibleWindows*/ 128) && t36_value !== (t36_value = number(extreme(/*window*/ ctx[17], 'humidity'), 0) + "")) set_data(t36, t36_value);
		},
		i(local) {
			if (current) return;
			transition_in(icon.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(icon.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(article);
			}

			destroy_component(icon);
			if (if_block) if_block.d();
		}
	};
}

// (154:21) {#each check.reasons as reason}
function create_each_block_1$1(ctx) {
	let span;
	let t_value = /*reason*/ ctx[14] + "";
	let t;

	return {
		c() {
			span = element("span");
			t = text(t_value);
			attr(span, "class", "svelte-fml7l4");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t);
		},
		p(ctx, dirty) {
			if (dirty & /*filteredChecks*/ 8 && t_value !== (t_value = /*reason*/ ctx[14] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (137:8) {#each filteredChecks as check}
function create_each_block$1(ctx) {
	let div2;
	let div0;
	let span0;
	let t0_value = dayLabel(/*check*/ ctx[11].interval.start, /*forecast*/ ctx[0].timeZone) + "";
	let t0;
	let strong;
	let t1_value = time(/*check*/ ctx[11].interval.start, /*forecast*/ ctx[0].timeZone) + "";
	let t1;
	let t2;
	let t3_value = time(/*check*/ ctx[11].interval.end, /*forecast*/ ctx[0].timeZone) + "";
	let t3;
	let t4;
	let div1;
	let span1;

	let t5_value = (/*check*/ ctx[11].status === 'match'
	? 'Matches Your Limits'
	: /*check*/ ctx[11].status === 'outside'
		? 'Outside Your Limits'
		: 'Data Unavailable') + "";

	let t5;
	let span1_class_value;
	let each_value_1 = ensure_array_like(/*check*/ ctx[11].reasons);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1$1(get_each_context_1$1(ctx, each_value_1, i));
	}

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			strong = element("strong");
			t1 = text(t1_value);
			t2 = text("–");
			t3 = text(t3_value);
			t4 = space();
			div1 = element("div");
			span1 = element("span");
			t5 = text(t5_value);

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(span0, "class", "svelte-fml7l4");
			attr(strong, "class", "svelte-fml7l4");
			attr(div0, "class", "owp-interval-time svelte-fml7l4");
			attr(span1, "class", span1_class_value = "" + (null_to_empty('owp-status-label owp-' + /*check*/ ctx[11].status) + " svelte-fml7l4"));
			attr(div1, "class", "owp-interval-reason svelte-fml7l4");
			attr(div2, "class", "owp-interval-row svelte-fml7l4");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, span0);
			append(span0, t0);
			append(div0, strong);
			append(strong, t1);
			append(strong, t2);
			append(strong, t3);
			append(div2, t4);
			append(div2, div1);
			append(div1, span1);
			append(span1, t5);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*filteredChecks, forecast*/ 9 && t0_value !== (t0_value = dayLabel(/*check*/ ctx[11].interval.start, /*forecast*/ ctx[0].timeZone) + "")) set_data(t0, t0_value);
			if (dirty & /*filteredChecks, forecast*/ 9 && t1_value !== (t1_value = time(/*check*/ ctx[11].interval.start, /*forecast*/ ctx[0].timeZone) + "")) set_data(t1, t1_value);
			if (dirty & /*filteredChecks, forecast*/ 9 && t3_value !== (t3_value = time(/*check*/ ctx[11].interval.end, /*forecast*/ ctx[0].timeZone) + "")) set_data(t3, t3_value);

			if (dirty & /*filteredChecks*/ 8 && t5_value !== (t5_value = (/*check*/ ctx[11].status === 'match'
			? 'Matches Your Limits'
			: /*check*/ ctx[11].status === 'outside'
				? 'Outside Your Limits'
				: 'Data Unavailable') + "")) set_data(t5, t5_value);

			if (dirty & /*filteredChecks*/ 8 && span1_class_value !== (span1_class_value = "" + (null_to_empty('owp-status-label owp-' + /*check*/ ctx[11].status) + " svelte-fml7l4"))) {
				attr(span1, "class", span1_class_value);
			}

			if (dirty & /*filteredChecks*/ 8) {
				each_value_1 = ensure_array_like(/*check*/ ctx[11].reasons);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1$1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1$1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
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
				detach(div2);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (158:8) {#if !filteredChecks.length}
function create_if_block$1(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "No forecast coverage within these working hours.";
			attr(p, "class", "owp-details-help svelte-fml7l4");
		},
		m(target, anchor) {
			insert(target, p, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

function create_fragment$2(ctx) {
	let section;
	let h2;
	let t1;
	let p0;
	let t2_value = /*evaluation*/ ctx[1].windows.length + "";
	let t2;
	let t3;

	let t4_value = (/*evaluation*/ ctx[1].windows.length === 1
	? 'window'
	: 'windows') + "";

	let t4;
	let t5;

	let t6_value = (/*forecast*/ ctx[0].sample
	? 'sample forecast'
	: /*forecast*/ ctx[0].model.toUpperCase()) + "";

	let t6;
	let t7;
	let div;
	let button;
	let t8;
	let button_aria_pressed_value;
	let t9;
	let t10;
	let t11;
	let current_block_type_index;
	let if_block1;
	let t12;
	let details;
	let summary;
	let t13;
	let span;
	let t14_value = /*evaluation*/ ctx[1].checks.length + "";
	let t14;
	let icon;
	let t15;
	let p1;
	let t17;
	let t18;
	let current;
	let mounted;
	let dispose;
	let each_value_4 = ensure_array_like(/*days*/ ctx[4]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks_1[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	let if_block0 = /*timeline*/ ctx[6].length && create_if_block_3$1(ctx);
	const if_block_creators = [create_if_block_1$1, create_else_block];
	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (!/*visibleWindows*/ ctx[7].length) return 0;
		return 1;
	}

	current_block_type_index = select_block_type(ctx);
	if_block1 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
	icon = new Icon({ props: { name: "chevron", size: 16 } });
	let each_value = ensure_array_like(/*filteredChecks*/ ctx[3]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block$1(get_each_context$1(ctx, each_value, i));
	}

	let if_block2 = !/*filteredChecks*/ ctx[3].length && create_if_block$1();

	return {
		c() {
			section = element("section");
			h2 = element("h2");
			h2.textContent = "Work Windows";
			t1 = space();
			p0 = element("p");
			t2 = text(t2_value);
			t3 = text(" matching ");
			t4 = text(t4_value);
			t5 = text(" · ");
			t6 = text(t6_value);
			t7 = space();
			div = element("div");
			button = element("button");
			t8 = text("All Days");
			t9 = space();

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t10 = space();
			if (if_block0) if_block0.c();
			t11 = space();
			if_block1.c();
			t12 = space();
			details = element("details");
			summary = element("summary");
			t13 = text("All forecast intervals ");
			span = element("span");
			t14 = text(t14_value);
			create_component(icon.$$.fragment);
			t15 = space();
			p1 = element("p");
			p1.textContent = "Intervals shorter than your required duration may match individual limits without\n            forming a work window.";
			t17 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t18 = space();
			if (if_block2) if_block2.c();
			attr(h2, "id", "results-title");
			attr(p0, "class", "owp-result-summary svelte-fml7l4");
			attr(button, "type", "button");
			attr(button, "aria-pressed", button_aria_pressed_value = /*selectedDay*/ ctx[2] === '');
			attr(button, "class", "svelte-fml7l4");
			toggle_class(button, "owp-active", /*selectedDay*/ ctx[2] === '');
			attr(div, "class", "owp-day-tabs svelte-fml7l4");
			attr(div, "aria-label", "Filter work windows by day");
			attr(span, "class", "svelte-fml7l4");
			attr(summary, "class", "svelte-fml7l4");
			attr(p1, "class", "owp-details-help svelte-fml7l4");
			attr(details, "class", "owp-interval-details svelte-fml7l4");
			attr(section, "class", "owp-results svelte-fml7l4");
			attr(section, "aria-labelledby", "results-title");
			attr(section, "aria-live", "polite");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, h2);
			append(section, t1);
			append(section, p0);
			append(p0, t2);
			append(p0, t3);
			append(p0, t4);
			append(p0, t5);
			append(p0, t6);
			append(section, t7);
			append(section, div);
			append(div, button);
			append(button, t8);
			append(div, t9);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div, null);
				}
			}

			append(section, t10);
			if (if_block0) if_block0.m(section, null);
			append(section, t11);
			if_blocks[current_block_type_index].m(section, null);
			append(section, t12);
			append(section, details);
			append(details, summary);
			append(summary, t13);
			append(summary, span);
			append(span, t14);
			mount_component(icon, summary, null);
			append(details, t15);
			append(details, p1);
			append(details, t17);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(details, null);
				}
			}

			append(details, t18);
			if (if_block2) if_block2.m(details, null);
			current = true;

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[9]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if ((!current || dirty & /*evaluation*/ 2) && t2_value !== (t2_value = /*evaluation*/ ctx[1].windows.length + "")) set_data(t2, t2_value);

			if ((!current || dirty & /*evaluation*/ 2) && t4_value !== (t4_value = (/*evaluation*/ ctx[1].windows.length === 1
			? 'window'
			: 'windows') + "")) set_data(t4, t4_value);

			if ((!current || dirty & /*forecast*/ 1) && t6_value !== (t6_value = (/*forecast*/ ctx[0].sample
			? 'sample forecast'
			: /*forecast*/ ctx[0].model.toUpperCase()) + "")) set_data(t6, t6_value);

			if (!current || dirty & /*selectedDay*/ 4 && button_aria_pressed_value !== (button_aria_pressed_value = /*selectedDay*/ ctx[2] === '')) {
				attr(button, "aria-pressed", button_aria_pressed_value);
			}

			if (!current || dirty & /*selectedDay*/ 4) {
				toggle_class(button, "owp-active", /*selectedDay*/ ctx[2] === '');
			}

			if (dirty & /*selectedDay, days, forecast*/ 21) {
				each_value_4 = ensure_array_like(/*days*/ ctx[4]);
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_4(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_4.length;
			}

			if (/*timeline*/ ctx[6].length) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_3$1(ctx);
					if_block0.c();
					if_block0.m(section, t11);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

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
				if_block1 = if_blocks[current_block_type_index];

				if (!if_block1) {
					if_block1 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
					if_block1.c();
				} else {
					if_block1.p(ctx, dirty);
				}

				transition_in(if_block1, 1);
				if_block1.m(section, t12);
			}

			if ((!current || dirty & /*evaluation*/ 2) && t14_value !== (t14_value = /*evaluation*/ ctx[1].checks.length + "")) set_data(t14, t14_value);

			if (dirty & /*filteredChecks, forecast*/ 9) {
				each_value = ensure_array_like(/*filteredChecks*/ ctx[3]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context$1(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block$1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(details, t18);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (!/*filteredChecks*/ ctx[3].length) {
				if (if_block2) ; else {
					if_block2 = create_if_block$1();
					if_block2.c();
					if_block2.m(details, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block1);
			transition_in(icon.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(if_block1);
			transition_out(icon.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			destroy_each(each_blocks_1, detaching);
			if (if_block0) if_block0.d();
			if_blocks[current_block_type_index].d();
			destroy_component(icon);
			destroy_each(each_blocks, detaching);
			if (if_block2) if_block2.d();
			mounted = false;
			dispose();
		}
	};
}

function extreme(window, field, minimum = false) {
	const values = window.intervals.map(i => i[field]).filter(v => typeof v === 'number' && Number.isFinite(v));

	return values.length === window.intervals.length
	? minimum ? Math.min(...values) : Math.max(...values)
	: null;
}

const func = c => c.status === 'unavailable';

function instance$2($$self, $$props, $$invalidate) {
	let days;
	let visibleWindows;
	let filteredChecks;
	let timelineDay;
	let timeline;
	let allUnavailable;
	let { forecast } = $$props;
	let { evaluation } = $$props;
	let selectedDay = '';
	const click_handler = () => $$invalidate(2, selectedDay = '');
	const click_handler_1 = day => $$invalidate(2, selectedDay = day.key);

	$$self.$$set = $$props => {
		if ('forecast' in $$props) $$invalidate(0, forecast = $$props.forecast);
		if ('evaluation' in $$props) $$invalidate(1, evaluation = $$props.evaluation);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*evaluation, forecast*/ 3) {
			$$invalidate(4, days = Array.from(new Map(evaluation.checks.map(c => [
					dayKey(c.interval.start, forecast.timeZone),
					{
						key: dayKey(c.interval.start, forecast.timeZone),
						timestamp: c.interval.start
					}
				])).values()));
		}

		if ($$self.$$.dirty & /*selectedDay, days*/ 20) {
			if (selectedDay && !days.some(day => day.key === selectedDay)) $$invalidate(2, selectedDay = '');
		}

		if ($$self.$$.dirty & /*evaluation, selectedDay, forecast*/ 7) {
			$$invalidate(7, visibleWindows = evaluation.windows.filter(w => !selectedDay || windowOverlapsDay(w, selectedDay, forecast.timeZone)));
		}

		if ($$self.$$.dirty & /*evaluation, selectedDay, forecast*/ 7) {
			$$invalidate(3, filteredChecks = evaluation.checks.filter(c => !selectedDay || dayKey(c.interval.start, forecast.timeZone) === selectedDay));
		}

		if ($$self.$$.dirty & /*selectedDay, days*/ 20) {
			$$invalidate(8, timelineDay = selectedDay || (days[0]?.key ?? ''));
		}

		if ($$self.$$.dirty & /*evaluation, forecast, timelineDay*/ 259) {
			$$invalidate(6, timeline = evaluation.checks.filter(c => dayKey(c.interval.start, forecast.timeZone) === timelineDay));
		}

		if ($$self.$$.dirty & /*filteredChecks*/ 8) {
			$$invalidate(5, allUnavailable = filteredChecks.length > 0 && filteredChecks.every(c => c.status === 'unavailable'));
		}
	};

	return [
		forecast,
		evaluation,
		selectedDay,
		filteredChecks,
		days,
		allUnavailable,
		timeline,
		visibleWindows,
		timelineDay,
		click_handler,
		click_handler_1
	];
}

class WorkWindows extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$2, create_fragment$2, safe_not_equal, { forecast: 0, evaluation: 1 }, add_css$2);
	}
}

const PROFILES = [
    {
        id: 'general',
        name: 'General Outdoor Work',
        limits: {
            wind: 25,
            gusts: 40,
            precipitation: 0.5,
            minTemperature: 5,
            maxTemperature: 32,
            humidity: null
        }
    },
    {
        id: 'painting',
        name: 'Exterior Painting',
        limits: {
            wind: 20,
            gusts: 30,
            precipitation: 0,
            minTemperature: 10,
            maxTemperature: 30,
            humidity: 80
        }
    },
    {
        id: 'roofing',
        name: 'Roofing',
        limits: {
            wind: 20,
            gusts: 30,
            precipitation: 0,
            minTemperature: 5,
            maxTemperature: 30,
            humidity: null
        }
    },
    {
        id: 'concrete',
        name: 'Concrete Work',
        limits: {
            wind: 20,
            gusts: 35,
            precipitation: 0,
            minTemperature: 5,
            maxTemperature: 30,
            humidity: null
        }
    },
    {
        id: 'custom',
        name: 'Custom',
        limits: {
            wind: 20,
            gusts: 30,
            precipitation: 0,
            minTemperature: 5,
            maxTemperature: 30,
            humidity: null
        }
    }
];
function defaultPreferences() {
    return {
        profileId: 'painting',
        profiles: Object.fromEntries(PROFILES.map((p)=>[
                p.id,
                {
                    ...p.limits
                }
            ])),
        workStart: '08:00',
        workEnd: '18:00',
        minimumHours: 3
    };
}
function settingsFrom(preferences) {
    return {
        limits: preferences.profiles[preferences.profileId],
        workStart: preferences.workStart,
        workEnd: preferences.workEnd,
        minimumHours: preferences.minimumHours
    };
}

const KEY$1 = 'outdoor-work-planner:preferences:v1';
function loadPreferences(storage) {
    try {
        const raw = storage?.getItem(KEY$1);
        if (!raw) return defaultPreferences();
        const p = JSON.parse(raw);
        if (!p || !PROFILES.some((profile)=>profile.id === p.profileId)) return defaultPreferences();
        for (const profile of PROFILES){
            if (!p.profiles?.[profile.id] || validateSettings({
                ...settingsFrom(p),
                limits: p.profiles[profile.id]
            }).length) return defaultPreferences();
        }
        return p;
    } catch  {
        return defaultPreferences();
    }
}
function savePreferences(storage, preferences) {
    try {
        if (!storage || validateSettings(settingsFrom(preferences)).length) return false;
        // Inactive form edits can contain NaN. JSON would turn that into null,
        // which means "disabled". Keep that profile's last valid saved limits.
        const previous = loadPreferences(storage);
        const profiles = {
            ...preferences.profiles
        };
        for (const profile of PROFILES){
            if (validateSettings({
                ...settingsFrom(preferences),
                limits: profiles[profile.id]
            }).length) {
                profiles[profile.id] = previous.profiles[profile.id];
            }
        }
        storage.setItem(KEY$1, JSON.stringify({
            ...preferences,
            profiles
        }));
        return true;
    } catch  {
        return false;
    }
}

const KEY = 'outdoor-work-planner:appearance:v1';
function resolveAppearance(mode, systemDark) {
    return mode === 'system' ? systemDark ? 'dark' : 'light' : mode;
}
function loadAppearance(storage) {
    try {
        const value = storage?.getItem(KEY);
        return value === 'light' || value === 'dark' ? value : 'system';
    } catch  {
        return 'system';
    }
}
function saveAppearance(storage, mode) {
    try {
        if (!storage) return false;
        storage.setItem(KEY, mode);
        return true;
    } catch  {
        return false;
    }
}

/* src/components/Planner.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-1etz0pd", ".owp[data-theme='dark'].svelte-1etz0pd.svelte-1etz0pd{--owp-green:#8bd3b4;--owp-ink:#e5eee8;--owp-muted:#adbbb3;--owp-border:#3b5147;--owp-match:#203b2e;--owp-surface:#15241f;--owp-soft:#20332a;--owp-action:#8bd3b4;--owp-on-action:#10271d;--owp-action-hover:#a6e2c8;--owp-match-text:#a4dfb9;--owp-match-border:#38644b;--owp-warning:#3b3020;--owp-warning-text:#f1ce87;color-scheme:dark}.owp-footer-tools.svelte-1etz0pd.svelte-1etz0pd{display:flex;justify-content:space-between;gap:18px;align-items:flex-start;padding:4px 0 15px;margin-bottom:11px;border-bottom:1px solid var(--owp-border)}.owp-author-credit.svelte-1etz0pd.svelte-1etz0pd{display:flex;flex-direction:column;gap:3px;font-size:11px}.owp-author-credit.svelte-1etz0pd>strong.svelte-1etz0pd{font-size:14px;color:var(--owp-ink);font-weight:650}.owp-author-credit.svelte-1etz0pd nav.svelte-1etz0pd{display:flex;gap:12px;margin-top:3px}.owp-author-credit.svelte-1etz0pd a.svelte-1etz0pd{color:var(--owp-green);text-decoration:underline;text-underline-offset:2px}.owp-appearance-control.svelte-1etz0pd.svelte-1etz0pd{display:flex;flex-direction:column;gap:5px;font-size:11px}.owp-appearance-control.svelte-1etz0pd select.svelte-1etz0pd{height:33px !important;min-width:103px;font-size:12px !important;padding:5px 8px !important}.owp.svelte-1etz0pd.svelte-1etz0pd{--owp-green:#175344;--owp-ink:#172d29;--owp-muted:#61716f;--owp-border:#dce5df;--owp-match:#eff6f1;--owp-surface:#ffffff;--owp-soft:#f4f7f5;--owp-action:#175344;--owp-on-action:#ffffff;--owp-action-hover:#103f33;--owp-match-text:#17653e;--owp-match-border:#d2e6dc;--owp-warning:#fff4e5;--owp-warning-text:#78541d;color:var(--owp-ink);background:var(--owp-surface);font-family:Inter,\n            -apple-system,\n            BlinkMacSystemFont,\n            'Segoe UI',\n            sans-serif;font-size:14px;line-height:1.45;padding:25px 28px;box-sizing:border-box;width:100%;text-align:left;color-scheme:light}.owp.svelte-1etz0pd *{box-sizing:border-box}.owp.svelte-1etz0pd h1,.owp.svelte-1etz0pd h2,.owp.svelte-1etz0pd h3,.owp.svelte-1etz0pd p{font-family:inherit;text-transform:none;letter-spacing:normal}.owp.svelte-1etz0pd h1.svelte-1etz0pd{font-size:26px;line-height:1.15;letter-spacing:-0.8px !important;font-weight:750;margin:0}.owp.svelte-1etz0pd h2{font-size:18px;line-height:1.3;font-weight:700;margin:0}.owp.svelte-1etz0pd p{line-height:1.5}.owp.svelte-1etz0pd button,.owp.svelte-1etz0pd input,.owp.svelte-1etz0pd select{font-family:inherit;font-size:14px;line-height:1.4;color:var(--owp-ink);margin:0}.owp.svelte-1etz0pd button{transition:background 0.15s,\n            border-color 0.15s}.owp.svelte-1etz0pd button:focus-visible,.owp.svelte-1etz0pd input:focus-visible,.owp.svelte-1etz0pd select:focus-visible,.owp.svelte-1etz0pd summary:focus-visible{outline:2px solid var(--owp-green);outline-offset:3px}.owp.svelte-1etz0pd button:disabled{cursor:not-allowed;opacity:0.5}.owp.svelte-1etz0pd input[type='number'],.owp.svelte-1etz0pd input[type='time'],.owp.svelte-1etz0pd select{border:1px solid var(--owp-border);background:var(--owp-surface);border-radius:5px;padding:9px 10px;height:39px;font-weight:400;min-width:0;box-shadow:none}.owp.svelte-1etz0pd input:disabled{color:#82918c}.owp.svelte-1etz0pd .owp-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}.owp.svelte-1etz0pd .owp-primary{display:inline-flex;align-items:center;justify-content:center;gap:12px;border:1px solid var(--owp-green);border-radius:5px;background:var(--owp-action);color:var(--owp-on-action);font-weight:600;min-height:39px;padding:8px 15px;cursor:pointer}.owp.svelte-1etz0pd .owp-primary:hover:not(:disabled){background:var(--owp-action-hover)}.owp.svelte-1etz0pd .owp-secondary{background:var(--owp-surface);border:1px solid var(--owp-border);border-radius:5px;padding:7px 11px;font-size:12px;cursor:pointer;min-height:34px}.owp.svelte-1etz0pd .owp-secondary:hover{background:var(--owp-soft)}.owp.svelte-1etz0pd .owp-text-button{border:0;padding:5px 0;background:transparent;color:var(--owp-green);font-size:13px;font-weight:600;text-decoration:underline;cursor:pointer}.owp-planner-header.svelte-1etz0pd.svelte-1etz0pd{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;border-bottom:1px solid var(--owp-border);padding-bottom:18px}.owp-planner-header.svelte-1etz0pd>div.svelte-1etz0pd{flex:1;min-width:230px}.owp-planner-header.svelte-1etz0pd p.svelte-1etz0pd{color:var(--owp-muted);font-size:14px;margin:7px 0 0}.owp-preview-notice.svelte-1etz0pd.svelte-1etz0pd{font-size:10px;color:var(--owp-muted);padding:4px 7px;border:1px solid #a8bcb3;border-radius:4px;white-space:nowrap}.owp-location-section.svelte-1etz0pd.svelte-1etz0pd{display:flex;gap:13px;align-items:center;padding:18px 0 20px}.owp-location-icon.svelte-1etz0pd.svelte-1etz0pd{color:var(--owp-muted);flex-shrink:0}.owp-location-text.svelte-1etz0pd.svelte-1etz0pd{flex:1;min-width:0}.owp-location-text.svelte-1etz0pd h2.svelte-1etz0pd{font-size:17px;overflow-wrap:anywhere}.owp-location-text.svelte-1etz0pd p.svelte-1etz0pd{font-size:11px;color:var(--owp-muted);margin:3px 0 0;overflow-wrap:anywhere}.owp-profile-label.svelte-1etz0pd.svelte-1etz0pd,.owp-duration-label.svelte-1etz0pd.svelte-1etz0pd{display:block;font-size:13px;font-weight:600;margin:0 0 6px}.owp-select-wrap.svelte-1etz0pd.svelte-1etz0pd{position:relative}.owp-select-wrap.svelte-1etz0pd select.svelte-1etz0pd{width:100%;appearance:none;cursor:pointer;padding-right:35px}.owp-select-wrap.svelte-1etz0pd svg{position:absolute;right:12px;top:10px;pointer-events:none;color:var(--owp-muted)}.owp.svelte-1etz0pd .owp-limits-section{margin:19px 0}.owp.svelte-1etz0pd .owp-section-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.owp-schedule-grid.svelte-1etz0pd.svelte-1etz0pd{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:17px 0 15px}.owp-schedule-grid.svelte-1etz0pd fieldset.svelte-1etz0pd{padding:0;margin:0;min-width:0;border:0}.owp-schedule-grid.svelte-1etz0pd legend.svelte-1etz0pd{padding:0;margin:0 0 6px;font-size:13px;font-weight:600}.owp-working-hours.svelte-1etz0pd.svelte-1etz0pd{display:flex;gap:7px;align-items:center;min-width:0}.owp-working-hours.svelte-1etz0pd input.svelte-1etz0pd{width:100%;min-width:0;font-size:12px;padding:8px 6px}.owp-working-hours.svelte-1etz0pd span.svelte-1etz0pd{font-size:12px}.owp-duration-input.svelte-1etz0pd.svelte-1etz0pd{display:flex;align-items:center;height:39px;border:1px solid var(--owp-border);border-radius:5px;overflow:hidden}.owp-duration-input.svelte-1etz0pd input.svelte-1etz0pd{width:100%;min-width:0;border:0 !important;box-shadow:none !important;height:100% !important}.owp-duration-input.svelte-1etz0pd span.svelte-1etz0pd{font-size:12px;color:var(--owp-muted);padding-right:10px}.owp-find-button.svelte-1etz0pd.svelte-1etz0pd{width:100%;font-size:15px !important;min-height:43px !important}.owp-planner-footer.svelte-1etz0pd.svelte-1etz0pd{border-top:1px solid var(--owp-border);padding-top:11px;margin-top:18px;color:var(--owp-muted)}.owp-planner-footer.svelte-1etz0pd p.svelte-1etz0pd{font-size:10px;margin:3px 0}.owp-storage-warning.svelte-1etz0pd.svelte-1etz0pd{color:#876321}.owp-location-editor.svelte-1etz0pd.svelte-1etz0pd{padding:14px;background:var(--owp-soft);margin-bottom:18px;border-radius:5px}.owp-coordinate-fields.svelte-1etz0pd.svelte-1etz0pd{display:grid;grid-template-columns:1fr 1fr;gap:12px}.owp-coordinate-fields.svelte-1etz0pd label.svelte-1etz0pd{font-size:12px;font-weight:600}.owp-coordinate-fields.svelte-1etz0pd input.svelte-1etz0pd{display:block;width:100%;margin-top:5px}.owp-editor-actions.svelte-1etz0pd.svelte-1etz0pd{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}.owp-field-help.svelte-1etz0pd.svelte-1etz0pd{font-size:11px;color:var(--owp-muted);margin:10px 0 0}.owp-validation-errors.svelte-1etz0pd.svelte-1etz0pd,.owp-error-message.svelte-1etz0pd.svelte-1etz0pd{background:var(--owp-warning);color:var(--owp-warning-text);padding:12px;border-radius:5px;margin:12px 0}.owp-validation-errors.svelte-1etz0pd p.svelte-1etz0pd,.owp-error-message.svelte-1etz0pd p.svelte-1etz0pd{font-size:12px;margin:3px 0}.owp-error-message.svelte-1etz0pd h2.svelte-1etz0pd{font-size:15px;margin-bottom:5px}.owp-error-message.svelte-1etz0pd button.svelte-1etz0pd{margin-top:10px}.owp-data-message.svelte-1etz0pd.svelte-1etz0pd,.owp-ready-message.svelte-1etz0pd.svelte-1etz0pd{font-size:13px;color:var(--owp-muted);padding:18px 0 0;display:flex;gap:10px;align-items:center}.owp-ready-message.svelte-1etz0pd p.svelte-1etz0pd{margin:0;font-size:12px}.owp-loading-dot.svelte-1etz0pd.svelte-1etz0pd{width:9px;height:9px;border-radius:50%;background:var(--owp-action);animation:svelte-1etz0pd-pulse 1.2s ease-in-out infinite}@keyframes svelte-1etz0pd-pulse{50%{opacity:0.3}}@media(prefers-reduced-motion: reduce){.owp-loading-dot.svelte-1etz0pd.svelte-1etz0pd{animation:none}.owp.svelte-1etz0pd *{transition:none !important}}@media(max-width: 480px){.owp.svelte-1etz0pd.svelte-1etz0pd{padding:20px}.owp.svelte-1etz0pd h1.svelte-1etz0pd{font-size:24px}.owp-planner-header.svelte-1etz0pd>div.svelte-1etz0pd{min-width:0;flex-basis:100%}.owp-planner-header.svelte-1etz0pd.svelte-1etz0pd{gap:9px}.owp-planner-header.svelte-1etz0pd p.svelte-1etz0pd{font-size:13px}.owp-schedule-grid.svelte-1etz0pd.svelte-1etz0pd{grid-template-columns:1fr;gap:13px}.owp-working-hours.svelte-1etz0pd input.svelte-1etz0pd{font-size:14px;flex:1}.owp-duration-input.svelte-1etz0pd.svelte-1etz0pd{max-width:none}.owp-location-section.svelte-1etz0pd.svelte-1etz0pd{gap:10px}.owp-location-text.svelte-1etz0pd h2.svelte-1etz0pd{font-size:16px}}@media(max-width: 360px){.owp.svelte-1etz0pd.svelte-1etz0pd{padding:16px}.owp.svelte-1etz0pd h1.svelte-1etz0pd{font-size:22px}}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[35] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[38] = list[i];
	return child_ctx;
}

// (7:8) {#if forecast?.sample}
function create_if_block_13(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "Preview · sample forecast";
			attr(span, "class", "owp-preview-notice svelte-1etz0pd");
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

// (14:57) {#if forecast}
function create_if_block_12(ctx) {
	let t0;
	let t1_value = /*forecast*/ ctx[0].timeZone + "";
	let t1;

	return {
		c() {
			t0 = text("· ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*forecast*/ 1 && t1_value !== (t1_value = /*forecast*/ ctx[0].timeZone + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (28:4) {#if editingLocation}
function create_if_block_11(ctx) {
	let form;
	let div0;
	let label0;
	let t0;
	let input0;
	let label1;
	let t1;
	let input1;
	let t2;
	let div1;
	let button0;
	let button1;
	let t5;
	let p;
	let mounted;
	let dispose;

	return {
		c() {
			form = element("form");
			div0 = element("div");
			label0 = element("label");
			t0 = text("Latitude");
			input0 = element("input");
			label1 = element("label");
			t1 = text("Longitude");
			input1 = element("input");
			t2 = space();
			div1 = element("div");
			button0 = element("button");
			button0.textContent = "Cancel";
			button1 = element("button");
			button1.textContent = "Use Location";
			t5 = space();
			p = element("p");
			p.textContent = "You can also select a location on the Windy map.";
			attr(input0, "type", "number");
			attr(input0, "step", "any");
			attr(input0, "min", "-85");
			attr(input0, "max", "85");
			input0.required = true;
			attr(input0, "class", "svelte-1etz0pd");
			attr(label0, "class", "svelte-1etz0pd");
			attr(input1, "type", "number");
			attr(input1, "step", "any");
			attr(input1, "min", "-180");
			attr(input1, "max", "180");
			input1.required = true;
			attr(input1, "class", "svelte-1etz0pd");
			attr(label1, "class", "svelte-1etz0pd");
			attr(div0, "class", "owp-coordinate-fields svelte-1etz0pd");
			attr(button0, "class", "owp-secondary");
			attr(button0, "type", "button");
			attr(button1, "class", "owp-primary");
			attr(button1, "type", "submit");
			attr(div1, "class", "owp-editor-actions svelte-1etz0pd");
			attr(p, "class", "owp-field-help svelte-1etz0pd");
			attr(form, "class", "owp-location-editor svelte-1etz0pd");
		},
		m(target, anchor) {
			insert(target, form, anchor);
			append(form, div0);
			append(div0, label0);
			append(label0, t0);
			append(label0, input0);
			set_input_value(input0, /*latitude*/ ctx[11]);
			append(div0, label1);
			append(label1, t1);
			append(label1, input1);
			set_input_value(input1, /*longitude*/ ctx[12]);
			append(form, t2);
			append(form, div1);
			append(div1, button0);
			append(div1, button1);
			append(form, t5);
			append(form, p);

			if (!mounted) {
				dispose = [
					listen(input0, "input", /*input0_input_handler*/ ctx[24]),
					listen(input1, "input", /*input1_input_handler*/ ctx[25]),
					listen(button0, "click", /*click_handler_1*/ ctx[26]),
					listen(form, "submit", prevent_default(/*changeLocation*/ ctx[17]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*latitude*/ 2048 && to_number(input0.value) !== /*latitude*/ ctx[11]) {
				set_input_value(input0, /*latitude*/ ctx[11]);
			}

			if (dirty[0] & /*longitude*/ 4096 && to_number(input1.value) !== /*longitude*/ ctx[12]) {
				set_input_value(input1, /*longitude*/ ctx[12]);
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

// (71:17) {#each PROFILES as profile}
function create_each_block_1(ctx) {
	let option;

	return {
		c() {
			option = element("option");
			option.textContent = `${/*profile*/ ctx[38].name}`;
			option.__value = /*profile*/ ctx[38].id;
			set_input_value(option, option.__value);
		},
		m(target, anchor) {
			insert(target, option, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (108:8) {#if errors.length}
function create_if_block_10(ctx) {
	let div;
	let each_value = ensure_array_like(/*errors*/ ctx[7]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "owp-validation-errors svelte-1etz0pd");
			attr(div, "role", "alert");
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
			if (dirty[0] & /*errors*/ 128) {
				each_value = ensure_array_like(/*errors*/ ctx[7]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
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
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (109:16) {#each errors as message}
function create_each_block(ctx) {
	let p;
	let t_value = /*message*/ ctx[35] + "";
	let t;

	return {
		c() {
			p = element("p");
			t = text(t_value);
			attr(p, "class", "svelte-1etz0pd");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*errors*/ 128 && t_value !== (t_value = /*message*/ ctx[35] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (136:29) 
function create_if_block_9(ctx) {
	let div;
	let icon;
	let t0;
	let p;
	let current;
	icon = new Icon({ props: { name: "clock", size: 20 } });

	return {
		c() {
			div = element("div");
			create_component(icon.$$.fragment);
			t0 = space();
			p = element("p");
			p.textContent = "Set your limits and find a continuous window for your job.";
			attr(p, "class", "svelte-1etz0pd");
			attr(div, "class", "owp-ready-message svelte-1etz0pd");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			mount_component(icon, div, null);
			append(div, t0);
			append(div, p);
			current = true;
		},
		p: noop,
		i(local) {
			if (current) return;
			transition_in(icon.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(icon.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_component(icon);
		}
	};
}

// (135:24) 
function create_if_block_8(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Select a work location to load the forecast.";
			attr(p, "class", "owp-data-message svelte-1etz0pd");
		},
		m(target, anchor) {
			insert(target, p, anchor);
		},
		p: noop,
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (131:67) 
function create_if_block_7(ctx) {
	let workwindows;
	let current;

	workwindows = new WorkWindows({
			props: {
				forecast: /*forecast*/ ctx[0],
				evaluation: /*evaluation*/ ctx[13]
			}
		});

	return {
		c() {
			create_component(workwindows.$$.fragment);
		},
		m(target, anchor) {
			mount_component(workwindows, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const workwindows_changes = {};
			if (dirty[0] & /*forecast*/ 1) workwindows_changes.forecast = /*forecast*/ ctx[0];
			if (dirty[0] & /*evaluation*/ 8192) workwindows_changes.evaluation = /*evaluation*/ ctx[13];
			workwindows.$set(workwindows_changes);
		},
		i(local) {
			if (current) return;
			transition_in(workwindows.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(workwindows.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(workwindows, detaching);
		}
	};
}

// (130:30) 
function create_if_block_6(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*evaluationError*/ ctx[14]);
			attr(div, "class", "owp-error-message svelte-1etz0pd");
			attr(div, "role", "alert");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*evaluationError*/ 16384) set_data(t, /*evaluationError*/ ctx[14]);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (123:20) 
function create_if_block_5(ctx) {
	let div;
	let h2;
	let t1;
	let p;
	let t2;
	let t3;
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			h2 = element("h2");
			h2.textContent = "Unable to load the forecast";
			t1 = space();
			p = element("p");
			t2 = text(/*error*/ ctx[3]);
			t3 = space();
			button = element("button");
			button.textContent = "Try Again";
			attr(h2, "class", "svelte-1etz0pd");
			attr(p, "class", "svelte-1etz0pd");
			attr(button, "class", "owp-secondary svelte-1etz0pd");
			attr(button, "type", "button");
			attr(div, "class", "owp-error-message svelte-1etz0pd");
			attr(div, "role", "alert");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, h2);
			append(div, t1);
			append(div, p);
			append(p, t2);
			append(div, t3);
			append(div, button);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_2*/ ctx[33]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 8) set_data(t2, /*error*/ ctx[3]);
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

// (120:4) {#if loading}
function create_if_block_4(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.innerHTML = `<span class="owp-loading-dot svelte-1etz0pd"></span>Loading forecast for this location…`;
			attr(div, "class", "owp-data-message svelte-1etz0pd");
			attr(div, "role", "status");
		},
		m(target, anchor) {
			insert(target, div, anchor);
		},
		p: noop,
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (165:8) {#if forecast}
function create_if_block_1(ctx) {
	let p0;

	let t0_value = (/*forecast*/ ctx[0].sample
	? 'Sample data'
	: /*forecast*/ ctx[0].model.toUpperCase()) + "";

	let t0;
	let t1;
	let t2_value = /*forecast*/ ctx[0].stepHours + "";
	let t2;
	let t3;
	let t4;
	let p1;
	let t5_value = dateLabel(/*forecast*/ ctx[0].intervals[0].start, /*forecast*/ ctx[0].timeZone) + "";
	let t5;
	let t6;
	let t7_value = dateLabel(/*forecast*/ ctx[0].intervals[/*forecast*/ ctx[0].intervals.length - 1].end, /*forecast*/ ctx[0].timeZone) + "";
	let t7;
	let t8;
	let if_block1_anchor;
	let if_block0 = /*forecast*/ ctx[0].updatedAt && create_if_block_3(ctx);
	let if_block1 = /*forecast*/ ctx[0].humidityEstimated && create_if_block_2();

	return {
		c() {
			p0 = element("p");
			t0 = text(t0_value);
			t1 = text(" · ");
			t2 = text(t2_value);
			t3 = text("-hour\n                intervals · Local time");
			t4 = space();
			p1 = element("p");
			t5 = text(t5_value);
			t6 = text(" – ");
			t7 = text(t7_value);
			if (if_block0) if_block0.c();
			t8 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			attr(p0, "class", "svelte-1etz0pd");
			attr(p1, "class", "svelte-1etz0pd");
		},
		m(target, anchor) {
			insert(target, p0, anchor);
			append(p0, t0);
			append(p0, t1);
			append(p0, t2);
			append(p0, t3);
			insert(target, t4, anchor);
			insert(target, p1, anchor);
			append(p1, t5);
			append(p1, t6);
			append(p1, t7);
			if (if_block0) if_block0.m(p1, null);
			insert(target, t8, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*forecast*/ 1 && t0_value !== (t0_value = (/*forecast*/ ctx[0].sample
			? 'Sample data'
			: /*forecast*/ ctx[0].model.toUpperCase()) + "")) set_data(t0, t0_value);

			if (dirty[0] & /*forecast*/ 1 && t2_value !== (t2_value = /*forecast*/ ctx[0].stepHours + "")) set_data(t2, t2_value);
			if (dirty[0] & /*forecast*/ 1 && t5_value !== (t5_value = dateLabel(/*forecast*/ ctx[0].intervals[0].start, /*forecast*/ ctx[0].timeZone) + "")) set_data(t5, t5_value);
			if (dirty[0] & /*forecast*/ 1 && t7_value !== (t7_value = dateLabel(/*forecast*/ ctx[0].intervals[/*forecast*/ ctx[0].intervals.length - 1].end, /*forecast*/ ctx[0].timeZone) + "")) set_data(t7, t7_value);

			if (/*forecast*/ ctx[0].updatedAt) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_3(ctx);
					if_block0.c();
					if_block0.m(p1, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*forecast*/ ctx[0].humidityEstimated) {
				if (if_block1) ; else {
					if_block1 = create_if_block_2();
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
				detach(p0);
				detach(t4);
				detach(p1);
				detach(t8);
				detach(if_block1_anchor);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d(detaching);
		}
	};
}

// (173:18) {#if forecast.updatedAt}
function create_if_block_3(ctx) {
	let t0;
	let t1_value = time(Date.parse(/*forecast*/ ctx[0].updatedAt), /*forecast*/ ctx[0].timeZone) + "";
	let t1;

	return {
		c() {
			t0 = text("· Updated ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*forecast*/ 1 && t1_value !== (t1_value = time(Date.parse(/*forecast*/ ctx[0].updatedAt), /*forecast*/ ctx[0].timeZone) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (176:12) {#if forecast.humidityEstimated}
function create_if_block_2(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Humidity estimated from temperature and dew point.";
			attr(p, "class", "svelte-1etz0pd");
		},
		m(target, anchor) {
			insert(target, p, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (180:8) {#if storageWarning}
function create_if_block(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Preferences could not be saved on this device.";
			attr(p, "class", "owp-storage-warning svelte-1etz0pd");
		},
		m(target, anchor) {
			insert(target, p, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

function create_fragment$1(ctx) {
	let div10;
	let header;
	let div0;
	let t3;
	let t4;
	let section;
	let span0;
	let icon0;
	let t5;
	let div1;
	let h2;
	let t6_value = /*location*/ ctx[1].name + "";
	let t6;
	let t7;
	let p1;
	let t8_value = coordinates(/*location*/ ctx[1].lat, /*location*/ ctx[1].lon) + "";
	let t8;
	let t9;
	let button0;
	let t11;
	let t12;
	let form;
	let label0;
	let t14;
	let div2;
	let select0;
	let icon1;
	let t15;
	let weatherlimits;
	let updating_limits;
	let t16;
	let div6;
	let fieldset;
	let legend;
	let t18;
	let div3;
	let label1;
	let input0;
	let span1;
	let label2;
	let input1;
	let t22;
	let div5;
	let label3;
	let t24;
	let div4;
	let input2;
	let span2;
	let t26;
	let t27;
	let button1;
	let icon2;

	let t28_value = (/*loading*/ ctx[2]
	? 'Loading Forecast…'
	: 'Find Work Windows') + "";

	let t28;
	let button1_disabled_value;
	let t29;
	let current_block_type_index;
	let if_block4;
	let t30;
	let footer;
	let div9;
	let div7;
	let t36;
	let div8;
	let label4;
	let select1;
	let option0;
	let option1;
	let option2;
	let t41;
	let t42;
	let p2;
	let t44;
	let current;
	let mounted;
	let dispose;
	let if_block0 = /*forecast*/ ctx[0]?.sample && create_if_block_13();
	icon0 = new Icon({ props: { name: "pin", size: 25 } });
	let if_block1 = /*forecast*/ ctx[0] && create_if_block_12(ctx);
	let if_block2 = /*editingLocation*/ ctx[10] && create_if_block_11(ctx);
	let each_value_1 = ensure_array_like(PROFILES);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	icon1 = new Icon({ props: { name: "chevron", size: 18 } });

	function weatherlimits_limits_binding(value) {
		/*weatherlimits_limits_binding*/ ctx[28](value);
	}

	let weatherlimits_props = {};

	if (/*preferences*/ ctx[5].profiles[/*preferences*/ ctx[5].profileId] !== void 0) {
		weatherlimits_props.limits = /*preferences*/ ctx[5].profiles[/*preferences*/ ctx[5].profileId];
	}

	weatherlimits = new WeatherLimits({ props: weatherlimits_props });
	binding_callbacks.push(() => bind(weatherlimits, 'limits', weatherlimits_limits_binding));
	weatherlimits.$on("reset", /*resetProfile*/ ctx[16]);
	let if_block3 = /*errors*/ ctx[7].length && create_if_block_10(ctx);
	icon2 = new Icon({ props: { name: "arrow", size: 21 } });

	const if_block_creators = [
		create_if_block_4,
		create_if_block_5,
		create_if_block_6,
		create_if_block_7,
		create_if_block_8,
		create_if_block_9
	];

	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (/*loading*/ ctx[2]) return 0;
		if (/*error*/ ctx[3]) return 1;
		if (/*evaluationError*/ ctx[14]) return 2;
		if (/*forecast*/ ctx[0] && /*evaluation*/ ctx[13] && /*searched*/ ctx[6] && !/*errors*/ ctx[7].length) return 3;
		if (!/*forecast*/ ctx[0]) return 4;
		if (!/*errors*/ ctx[7].length) return 5;
		return -1;
	}

	if (~(current_block_type_index = select_block_type(ctx))) {
		if_block4 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
	}

	let if_block5 = /*forecast*/ ctx[0] && create_if_block_1(ctx);
	let if_block6 = /*storageWarning*/ ctx[9] && create_if_block();

	return {
		c() {
			div10 = element("div");
			header = element("header");
			div0 = element("div");
			div0.innerHTML = `<h1 class="svelte-1etz0pd">Outdoor Work Planner</h1> <p class="svelte-1etz0pd">Find a weather window for your next job.</p>`;
			t3 = space();
			if (if_block0) if_block0.c();
			t4 = space();
			section = element("section");
			span0 = element("span");
			create_component(icon0.$$.fragment);
			t5 = space();
			div1 = element("div");
			h2 = element("h2");
			t6 = text(t6_value);
			t7 = space();
			p1 = element("p");
			t8 = text(t8_value);
			if (if_block1) if_block1.c();
			t9 = space();
			button0 = element("button");
			button0.textContent = "Change";
			t11 = space();
			if (if_block2) if_block2.c();
			t12 = space();
			form = element("form");
			label0 = element("label");
			label0.textContent = "Work Profile";
			t14 = space();
			div2 = element("div");
			select0 = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			create_component(icon1.$$.fragment);
			t15 = space();
			create_component(weatherlimits.$$.fragment);
			t16 = space();
			div6 = element("div");
			fieldset = element("fieldset");
			legend = element("legend");
			legend.textContent = "Working Hours";
			t18 = space();
			div3 = element("div");
			label1 = element("label");
			label1.textContent = "Working Hours Start";
			input0 = element("input");
			span1 = element("span");
			span1.textContent = "to";
			label2 = element("label");
			label2.textContent = "Working Hours End";
			input1 = element("input");
			t22 = space();
			div5 = element("div");
			label3 = element("label");
			label3.textContent = "Required Duration";
			t24 = space();
			div4 = element("div");
			input2 = element("input");
			span2 = element("span");
			span2.textContent = "hours";
			t26 = space();
			if (if_block3) if_block3.c();
			t27 = space();
			button1 = element("button");
			create_component(icon2.$$.fragment);
			t28 = text(t28_value);
			t29 = space();
			if (if_block4) if_block4.c();
			t30 = space();
			footer = element("footer");
			div9 = element("div");
			div7 = element("div");
			div7.innerHTML = `<span>Created by</span><strong class="svelte-1etz0pd">Ilker Binzet</strong> <nav aria-label="Author links" class="svelte-1etz0pd"><a href="https://ca.linkedin.com/in/binzet-me" target="_blank" rel="noopener noreferrer" class="svelte-1etz0pd">LinkedIn</a><a href="https://github.com/ilker-binzet" target="_blank" rel="noopener noreferrer" class="svelte-1etz0pd">GitHub</a></nav>`;
			t36 = space();
			div8 = element("div");
			label4 = element("label");
			label4.textContent = "Appearance";
			select1 = element("select");
			option0 = element("option");
			option0.textContent = "System";
			option1 = element("option");
			option1.textContent = "Light";
			option2 = element("option");
			option2.textContent = "Dark";
			t41 = space();
			if (if_block5) if_block5.c();
			t42 = space();
			p2 = element("p");
			p2.textContent = "Profiles are editable starting points. Check your job requirements.";
			t44 = space();
			if (if_block6) if_block6.c();
			attr(div0, "class", "svelte-1etz0pd");
			attr(header, "class", "owp-planner-header svelte-1etz0pd");
			attr(span0, "class", "owp-location-icon svelte-1etz0pd");
			attr(h2, "class", "svelte-1etz0pd");
			attr(p1, "class", "svelte-1etz0pd");
			attr(div1, "class", "owp-location-text svelte-1etz0pd");
			attr(button0, "class", "owp-text-button");
			attr(button0, "type", "button");
			attr(section, "class", "owp-location-section svelte-1etz0pd");
			attr(section, "aria-label", "Work location");
			attr(label0, "class", "owp-profile-label svelte-1etz0pd");
			attr(label0, "for", "work-profile");
			attr(select0, "id", "work-profile");
			attr(select0, "class", "svelte-1etz0pd");
			if (/*preferences*/ ctx[5].profileId === void 0) add_render_callback(() => /*select0_change_handler*/ ctx[27].call(select0));
			attr(div2, "class", "owp-select-wrap svelte-1etz0pd");
			attr(legend, "class", "svelte-1etz0pd");
			attr(label1, "class", "owp-sr-only");
			attr(label1, "for", "work-start");
			attr(input0, "id", "work-start");
			attr(input0, "type", "time");
			input0.required = true;
			attr(input0, "class", "svelte-1etz0pd");
			attr(span1, "class", "svelte-1etz0pd");
			attr(label2, "class", "owp-sr-only");
			attr(label2, "for", "work-end");
			attr(input1, "id", "work-end");
			attr(input1, "type", "time");
			input1.required = true;
			attr(input1, "class", "svelte-1etz0pd");
			attr(div3, "class", "owp-working-hours svelte-1etz0pd");
			attr(fieldset, "class", "svelte-1etz0pd");
			attr(label3, "for", "required-duration");
			attr(label3, "class", "owp-duration-label svelte-1etz0pd");
			attr(input2, "id", "required-duration");
			attr(input2, "type", "number");
			attr(input2, "min", "0.5");
			attr(input2, "max", "24");
			attr(input2, "step", "0.5");
			input2.required = true;
			attr(input2, "class", "svelte-1etz0pd");
			attr(span2, "class", "svelte-1etz0pd");
			attr(div4, "class", "owp-duration-input svelte-1etz0pd");
			attr(div6, "class", "owp-schedule-grid svelte-1etz0pd");
			attr(button1, "class", "owp-primary owp-find-button svelte-1etz0pd");
			attr(button1, "type", "submit");
			button1.disabled = button1_disabled_value = /*loading*/ ctx[2] || !/*forecast*/ ctx[0] || /*errors*/ ctx[7].length > 0;
			attr(form, "class", "owp-planner-form");
			attr(div7, "class", "owp-author-credit svelte-1etz0pd");
			attr(label4, "for", "appearance");
			option0.__value = "system";
			set_input_value(option0, option0.__value);
			option1.__value = "light";
			set_input_value(option1, option1.__value);
			option2.__value = "dark";
			set_input_value(option2, option2.__value);
			attr(select1, "id", "appearance");
			attr(select1, "class", "svelte-1etz0pd");
			if (/*appearance*/ ctx[4] === void 0) add_render_callback(() => /*select1_change_handler*/ ctx[34].call(select1));
			attr(div8, "class", "owp-appearance-control svelte-1etz0pd");
			attr(div9, "class", "owp-footer-tools svelte-1etz0pd");
			attr(p2, "class", "svelte-1etz0pd");
			attr(footer, "class", "owp-planner-footer svelte-1etz0pd");
			attr(div10, "class", "owp svelte-1etz0pd");
			attr(div10, "data-theme", /*resolvedTheme*/ ctx[8]);
		},
		m(target, anchor) {
			insert(target, div10, anchor);
			append(div10, header);
			append(header, div0);
			append(header, t3);
			if (if_block0) if_block0.m(header, null);
			append(div10, t4);
			append(div10, section);
			append(section, span0);
			mount_component(icon0, span0, null);
			append(section, t5);
			append(section, div1);
			append(div1, h2);
			append(h2, t6);
			append(div1, t7);
			append(div1, p1);
			append(p1, t8);
			if (if_block1) if_block1.m(p1, null);
			append(section, t9);
			append(section, button0);
			append(div10, t11);
			if (if_block2) if_block2.m(div10, null);
			append(div10, t12);
			append(div10, form);
			append(form, label0);
			append(form, t14);
			append(form, div2);
			append(div2, select0);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select0, null);
				}
			}

			select_option(select0, /*preferences*/ ctx[5].profileId, true);
			mount_component(icon1, div2, null);
			append(form, t15);
			mount_component(weatherlimits, form, null);
			append(form, t16);
			append(form, div6);
			append(div6, fieldset);
			append(fieldset, legend);
			append(fieldset, t18);
			append(fieldset, div3);
			append(div3, label1);
			append(div3, input0);
			set_input_value(input0, /*preferences*/ ctx[5].workStart);
			append(div3, span1);
			append(div3, label2);
			append(div3, input1);
			set_input_value(input1, /*preferences*/ ctx[5].workEnd);
			append(div6, t22);
			append(div6, div5);
			append(div5, label3);
			append(div5, t24);
			append(div5, div4);
			append(div4, input2);
			set_input_value(input2, /*preferences*/ ctx[5].minimumHours);
			append(div4, span2);
			append(form, t26);
			if (if_block3) if_block3.m(form, null);
			append(form, t27);
			append(form, button1);
			mount_component(icon2, button1, null);
			append(button1, t28);
			append(div10, t29);

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].m(div10, null);
			}

			append(div10, t30);
			append(div10, footer);
			append(footer, div9);
			append(div9, div7);
			append(div9, t36);
			append(div9, div8);
			append(div8, label4);
			append(div8, select1);
			append(select1, option0);
			append(select1, option1);
			append(select1, option2);
			select_option(select1, /*appearance*/ ctx[4], true);
			append(footer, t41);
			if (if_block5) if_block5.m(footer, null);
			append(footer, t42);
			append(footer, p2);
			append(footer, t44);
			if (if_block6) if_block6.m(footer, null);
			current = true;

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*click_handler*/ ctx[23]),
					listen(select0, "change", /*select0_change_handler*/ ctx[27]),
					listen(input0, "input", /*input0_input_handler_1*/ ctx[29]),
					listen(input1, "input", /*input1_input_handler_1*/ ctx[30]),
					listen(input2, "input", /*input2_input_handler*/ ctx[31]),
					listen(form, "submit", prevent_default(/*submit_handler*/ ctx[32])),
					listen(select1, "change", /*select1_change_handler*/ ctx[34])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*forecast*/ ctx[0]?.sample) {
				if (if_block0) ; else {
					if_block0 = create_if_block_13();
					if_block0.c();
					if_block0.m(header, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if ((!current || dirty[0] & /*location*/ 2) && t6_value !== (t6_value = /*location*/ ctx[1].name + "")) set_data(t6, t6_value);
			if ((!current || dirty[0] & /*location*/ 2) && t8_value !== (t8_value = coordinates(/*location*/ ctx[1].lat, /*location*/ ctx[1].lon) + "")) set_data(t8, t8_value);

			if (/*forecast*/ ctx[0]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_12(ctx);
					if_block1.c();
					if_block1.m(p1, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*editingLocation*/ ctx[10]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_11(ctx);
					if_block2.c();
					if_block2.m(div10, t12);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*preferences*/ 32) {
				select_option(select0, /*preferences*/ ctx[5].profileId);
			}

			const weatherlimits_changes = {};

			if (!updating_limits && dirty[0] & /*preferences*/ 32) {
				updating_limits = true;
				weatherlimits_changes.limits = /*preferences*/ ctx[5].profiles[/*preferences*/ ctx[5].profileId];
				add_flush_callback(() => updating_limits = false);
			}

			weatherlimits.$set(weatherlimits_changes);

			if (dirty[0] & /*preferences*/ 32) {
				set_input_value(input0, /*preferences*/ ctx[5].workStart);
			}

			if (dirty[0] & /*preferences*/ 32) {
				set_input_value(input1, /*preferences*/ ctx[5].workEnd);
			}

			if (dirty[0] & /*preferences*/ 32 && to_number(input2.value) !== /*preferences*/ ctx[5].minimumHours) {
				set_input_value(input2, /*preferences*/ ctx[5].minimumHours);
			}

			if (/*errors*/ ctx[7].length) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_10(ctx);
					if_block3.c();
					if_block3.m(form, t27);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if ((!current || dirty[0] & /*loading*/ 4) && t28_value !== (t28_value = (/*loading*/ ctx[2]
			? 'Loading Forecast…'
			: 'Find Work Windows') + "")) set_data(t28, t28_value);

			if (!current || dirty[0] & /*loading, forecast, errors*/ 133 && button1_disabled_value !== (button1_disabled_value = /*loading*/ ctx[2] || !/*forecast*/ ctx[0] || /*errors*/ ctx[7].length > 0)) {
				button1.disabled = button1_disabled_value;
			}

			let previous_block_index = current_block_type_index;
			current_block_type_index = select_block_type(ctx);

			if (current_block_type_index === previous_block_index) {
				if (~current_block_type_index) {
					if_blocks[current_block_type_index].p(ctx, dirty);
				}
			} else {
				if (if_block4) {
					group_outros();

					transition_out(if_blocks[previous_block_index], 1, 1, () => {
						if_blocks[previous_block_index] = null;
					});

					check_outros();
				}

				if (~current_block_type_index) {
					if_block4 = if_blocks[current_block_type_index];

					if (!if_block4) {
						if_block4 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
						if_block4.c();
					} else {
						if_block4.p(ctx, dirty);
					}

					transition_in(if_block4, 1);
					if_block4.m(div10, t30);
				} else {
					if_block4 = null;
				}
			}

			if (dirty[0] & /*appearance*/ 16) {
				select_option(select1, /*appearance*/ ctx[4]);
			}

			if (/*forecast*/ ctx[0]) {
				if (if_block5) {
					if_block5.p(ctx, dirty);
				} else {
					if_block5 = create_if_block_1(ctx);
					if_block5.c();
					if_block5.m(footer, t42);
				}
			} else if (if_block5) {
				if_block5.d(1);
				if_block5 = null;
			}

			if (/*storageWarning*/ ctx[9]) {
				if (if_block6) ; else {
					if_block6 = create_if_block();
					if_block6.c();
					if_block6.m(footer, null);
				}
			} else if (if_block6) {
				if_block6.d(1);
				if_block6 = null;
			}

			if (!current || dirty[0] & /*resolvedTheme*/ 256) {
				attr(div10, "data-theme", /*resolvedTheme*/ ctx[8]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(icon0.$$.fragment, local);
			transition_in(icon1.$$.fragment, local);
			transition_in(weatherlimits.$$.fragment, local);
			transition_in(icon2.$$.fragment, local);
			transition_in(if_block4);
			current = true;
		},
		o(local) {
			transition_out(icon0.$$.fragment, local);
			transition_out(icon1.$$.fragment, local);
			transition_out(weatherlimits.$$.fragment, local);
			transition_out(icon2.$$.fragment, local);
			transition_out(if_block4);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div10);
			}

			if (if_block0) if_block0.d();
			destroy_component(icon0);
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			destroy_each(each_blocks, detaching);
			destroy_component(icon1);
			destroy_component(weatherlimits);
			if (if_block3) if_block3.d();
			destroy_component(icon2);

			if (~current_block_type_index) {
				if_blocks[current_block_type_index].d();
			}

			if (if_block5) if_block5.d();
			if (if_block6) if_block6.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$1($$self, $$props, $$invalidate) {
	let resolvedTheme;
	let settings;
	let errors;
	let { forecast = null } = $$props;

	let { location = {
		lat: 41.01,
		lon: 28.98,
		name: 'Istanbul, Türkiye'
	} } = $$props;

	let { loading = false } = $$props;
	let { error = '' } = $$props;
	let { notBefore = 0 } = $$props;
	const dispatch = createEventDispatcher();
	let appearance = 'system';
	let systemDark = false;
	let preferences = defaultPreferences();
	let mounted = false;
	let storage;
	let storageWarning = false;
	let searched = false;
	let editingLocation = false;
	let latitude = location.lat;
	let longitude = location.lon;
	let evaluation = null;
	let evaluationError = '';

	function resetProfile() {
		const original = PROFILES.find(p => p.id === preferences.profileId);

		$$invalidate(5, preferences = {
			...preferences,
			profiles: {
				...preferences.profiles,
				[original.id]: { ...original.limits }
			}
		});
	}

	function changeLocation() {
		if (typeof latitude !== 'number' || typeof longitude !== 'number' || !Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 85 || Math.abs(longitude) > 180) return;

		dispatch('location', {
			lat: latitude,
			lon: longitude,
			name: coordinates(latitude, longitude)
		});

		$$invalidate(10, editingLocation = false);
	}

	onMount(() => {
		try {
			$$invalidate(21, storage = window.localStorage);
		} catch {
			$$invalidate(21, storage = undefined);
		}

		$$invalidate(5, preferences = loadPreferences(storage));
		$$invalidate(4, appearance = loadAppearance(storage));
		const media = window.matchMedia('(prefers-color-scheme: dark)');
		$$invalidate(19, systemDark = media.matches);
		const onSystemTheme = event => $$invalidate(19, systemDark = event.matches);
		media.addEventListener('change', onSystemTheme);
		$$invalidate(20, mounted = true);
		return () => media.removeEventListener('change', onSystemTheme);
	});

	const click_handler = () => {
		$$invalidate(11, latitude = location.lat);
		$$invalidate(12, longitude = location.lon);
		$$invalidate(10, editingLocation = !editingLocation);
	};

	function input0_input_handler() {
		latitude = to_number(this.value);
		$$invalidate(11, latitude);
	}

	function input1_input_handler() {
		longitude = to_number(this.value);
		$$invalidate(12, longitude);
	}

	const click_handler_1 = () => $$invalidate(10, editingLocation = false);

	function select0_change_handler() {
		preferences.profileId = select_value(this);
		$$invalidate(5, preferences);
	}

	function weatherlimits_limits_binding(value) {
		if ($$self.$$.not_equal(preferences.profiles[preferences.profileId], value)) {
			preferences.profiles[preferences.profileId] = value;
			$$invalidate(5, preferences);
		}
	}

	function input0_input_handler_1() {
		preferences.workStart = this.value;
		$$invalidate(5, preferences);
	}

	function input1_input_handler_1() {
		preferences.workEnd = this.value;
		$$invalidate(5, preferences);
	}

	function input2_input_handler() {
		preferences.minimumHours = to_number(this.value);
		$$invalidate(5, preferences);
	}

	const submit_handler = () => {
		dispatch('search');
		$$invalidate(6, searched = true);
	};

	const click_handler_2 = () => dispatch('retry');

	function select1_change_handler() {
		appearance = select_value(this);
		$$invalidate(4, appearance);
	}

	$$self.$$set = $$props => {
		if ('forecast' in $$props) $$invalidate(0, forecast = $$props.forecast);
		if ('location' in $$props) $$invalidate(1, location = $$props.location);
		if ('loading' in $$props) $$invalidate(2, loading = $$props.loading);
		if ('error' in $$props) $$invalidate(3, error = $$props.error);
		if ('notBefore' in $$props) $$invalidate(18, notBefore = $$props.notBefore);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*appearance, systemDark*/ 524304) {
			$$invalidate(8, resolvedTheme = resolveAppearance(appearance, systemDark));
		}

		if ($$self.$$.dirty[0] & /*mounted, storage, appearance, resolvedTheme*/ 3146000) {
			if (mounted) {
				saveAppearance(storage, appearance);
				dispatch('appearance', resolvedTheme);
			}
		}

		if ($$self.$$.dirty[0] & /*preferences*/ 32) {
			$$invalidate(22, settings = settingsFrom(preferences));
		}

		if ($$self.$$.dirty[0] & /*settings*/ 4194304) {
			$$invalidate(7, errors = validateSettings(settings));
		}

		if ($$self.$$.dirty[0] & /*mounted, errors, storage, preferences*/ 3145888) {
			if (mounted && !errors.length) $$invalidate(9, storageWarning = !savePreferences(storage, preferences));
		}

		if ($$self.$$.dirty[0] & /*forecast, loading, error, searched, errors, settings, notBefore*/ 4456653) {
			{
				$$invalidate(13, evaluation = null);
				$$invalidate(14, evaluationError = '');

				if (forecast && !loading && !error && searched && !errors.length) {
					try {
						$$invalidate(13, evaluation = evaluateForecast(forecast.intervals, settings, forecast.timeZone, notBefore));
					} catch(e) {
						$$invalidate(14, evaluationError = e instanceof Error
						? e.message
						: 'The forecast could not be evaluated.');
					}
				}
			}
		}
	};

	return [
		forecast,
		location,
		loading,
		error,
		appearance,
		preferences,
		searched,
		errors,
		resolvedTheme,
		storageWarning,
		editingLocation,
		latitude,
		longitude,
		evaluation,
		evaluationError,
		dispatch,
		resetProfile,
		changeLocation,
		notBefore,
		systemDark,
		mounted,
		storage,
		settings,
		click_handler,
		input0_input_handler,
		input1_input_handler,
		click_handler_1,
		select0_change_handler,
		weatherlimits_limits_binding,
		input0_input_handler_1,
		input1_input_handler_1,
		input2_input_handler,
		submit_handler,
		click_handler_2,
		select1_change_handler
	];
}

class Planner extends SvelteComponent {
	constructor(options) {
		super();

		init(
			this,
			options,
			instance$1,
			create_fragment$1,
			safe_not_equal,
			{
				forecast: 0,
				location: 1,
				loading: 2,
				error: 3,
				notBefore: 18
			},
			add_css$1,
			[-1, -1]
		);
	}
}

function record(value) {
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}
function values(value) {
    return Array.isArray(value) ? value : [];
}
function numeric(value, min, max) {
    return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max ? value : null;
}
/** Windy node-forecast-v3: timestamps start a segment; rain is mm per 1h/3h segment. */ function normalizeForecast(payload, stepHours) {
    const root = record(payload);
    const data = record(root.data);
    const header = record(root.header);
    const celestial = record(root.celestial);
    const ts = values(data.ts);
    if (ts.length < 2 || typeof header.model !== 'string') throw new Error('Forecast response is unavailable or has an unsupported format.');
    const timeZone = typeof celestial.TZname === 'string' ? celestial.TZname : '';
    try {
        if (!timeZone) throw new Error();
        new Intl.DateTimeFormat('en', {
            timeZone
        }).format();
    } catch  {
        throw new Error('The forecast did not provide a supported location time zone.');
    }
    const step = stepHours * 3600000;
    for(let i = 0; i < ts.length; i++){
        const stamp = ts[i];
        if (typeof stamp !== 'number' || !Number.isSafeInteger(stamp) || stamp < 946684800000 || stamp > 4102444800000) throw new Error('Invalid forecast timestamp.');
        if (i && stamp - ts[i - 1] < step) throw new Error('Forecast timestamps do not match the requested resolution.');
    }
    const meteogram = record(root.meteogram);
    const dewpoints = new Map(values(meteogram.ts).map((stamp, i)=>[
            stamp,
            values(meteogram.dewPoint)[i]
        ]));
    const mergedIndex = record(header.merged).mergedModelStartIndex;
    const last = typeof mergedIndex === 'number' && Number.isInteger(mergedIndex) && mergedIndex >= 0 ? Math.min(mergedIndex, ts.length - 1) : ts.length - 1;
    const intervals = [];
    for(let i = 0; i < last; i++){
        const start = ts[i];
        const rawTemperature = numeric(values(data.temperature)[i], 183.15, 338.15);
        const temperature = rawTemperature === null ? null : rawTemperature - 273.15;
        const dewK = numeric(dewpoints.get(start), 153.15, 338.15);
        let humidity = null;
        if (temperature !== null && dewK !== null && dewK <= rawTemperature + 0.5) {
            // Magnus approximation; explicitly labelled as an estimate in the UI.
            const dewC = dewK - 273.15;
            humidity = Math.min(100, 100 * Math.exp(17.625 * dewC / (243.04 + dewC) - 17.625 * temperature / (243.04 + temperature)));
        }
        const wind = numeric(values(data.wind)[i], 0, 150);
        const gusts = numeric(values(data.windGust)[i], 0, 150);
        const amount = numeric(values(data.precipAmount)[i], 0, 1500);
        intervals.push({
            start,
            end: start + step,
            temperature,
            wind: wind === null ? null : wind * 3.6,
            gusts: gusts === null ? null : gusts * 3.6,
            precipitation: amount === null ? null : amount / stepHours,
            humidity
        });
    }
    if (!intervals.length) throw new Error('There are no complete forecast intervals available for this model.');
    return {
        intervals,
        timeZone,
        model: header.model,
        updatedAt: typeof header.update === 'string' && Number.isFinite(Date.parse(header.update)) ? header.update : null,
        stepHours,
        humidityEstimated: true
    };
}

/** Invalidate stale async work independently of the transport's abort support. */ function latestRequest() {
    let generation = 0;
    return {
        begin: ()=>++generation,
        current: (id)=>id === generation,
        invalidate: ()=>{
            generation++;
        }
    };
}

function startLiveClock(update) {
    update(Date.now());
    const timer = setInterval(()=>update(Date.now()), 60000);
    return ()=>clearInterval(timer);
}

const config = {
    name: 'windy-plugin-outdoor-work-planner'};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-ljb8k0", ".owp-planner-host.svelte-ljb8k0{background:#fff;min-height:100%;overflow-x:hidden}.owp-map-pin span{display:block;width:18px;height:18px;background:#175344;border:3px solid white;border-radius:50%;box-shadow:0 0 0 2px #175344}");
}

function create_fragment(ctx) {
	let div0;
	let t1;
	let div1;
	let planner;
	let current;

	planner = new Planner({
			props: {
				forecast: /*forecast*/ ctx[0],
				location: /*location*/ ctx[1],
				loading: /*loading*/ ctx[2],
				error: /*error*/ ctx[3],
				notBefore: /*notBefore*/ ctx[4]
			}
		});

	planner.$on("location", /*location_handler*/ ctx[7]);
	planner.$on("retry", /*retry_handler*/ ctx[8]);
	planner.$on("search", /*search_handler*/ ctx[9]);

	return {
		c() {
			div0 = element("div");
			div0.textContent = "Outdoor Work Planner";
			t1 = space();
			div1 = element("div");
			create_component(planner.$$.fragment);
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "owp-planner-host svelte-ljb8k0");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, div1, anchor);
			mount_component(planner, div1, null);
			current = true;
		},
		p(ctx, [dirty]) {
			const planner_changes = {};
			if (dirty & /*forecast*/ 1) planner_changes.forecast = /*forecast*/ ctx[0];
			if (dirty & /*location*/ 2) planner_changes.location = /*location*/ ctx[1];
			if (dirty & /*loading*/ 4) planner_changes.loading = /*loading*/ ctx[2];
			if (dirty & /*error*/ 8) planner_changes.error = /*error*/ ctx[3];
			if (dirty & /*notBefore*/ 16) planner_changes.notBefore = /*notBefore*/ ctx[4];
			planner.$set(planner_changes);
		},
		i(local) {
			if (current) return;
			transition_in(planner.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(planner.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(div1);
			}

			destroy_component(planner);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	let forecast = null;

	let location = {
		lat: 0,
		lon: 0,
		name: 'Select a location'
	};

	let loading = false;
	let error = '';
	let notBefore = Date.now();
	let active = false;
	let timeout;
	let modelListener;
	let marker = null;
	let stopClock;
	const requests = latestRequest();

	const supportedModels = new Set([
			'ecmwf',
			'gfs',
			'icon',
			'iconEu',
			'iconD2',
			'arome',
			'aromeFrance',
			'hrrrConus',
			'hrrrAlaska',
			'ukv',
			'jmaMsm',
			'canHrdps',
			'bomAccess'
		]);

	function resolveLocation(params) {
		if (!params || typeof params !== 'object') return null;
		const p = params;
		if (typeof p.lat !== 'number' && typeof p.lat !== 'string' || typeof p.lon !== 'number' && typeof p.lon !== 'string' || p.lat === '' || p.lon === '') return null;
		const lat = Number(p.lat), lon = Number(p.lon);

		return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 85 && Math.abs(lon) <= 180
		? { lat, lon, name: coordinates(lat, lon) }
		: null;
	}

	async function selectLocation(point, recenter = false) {
		if (!active) {
			$$invalidate(1, location = point);
			return;
		}

		const request = requests.begin();
		clearTimeout(timeout);
		$$invalidate(1, location = point);
		$$invalidate(0, forecast = null);
		$$invalidate(3, error = '');
		$$invalidate(2, loading = true);
		$$invalidate(4, notBefore = Date.now());
		if (recenter) map.setView([point.lat, point.lon], map.getZoom(), { animate: true });
		marker?.remove();

		marker = L.marker([point.lat, point.lon], {
			icon: L.divIcon({
				className: 'owp-map-pin',
				html: '<span></span>',
				iconSize: [18, 18],
				iconAnchor: [9, 9]
			})
		}).addTo(map);

		void reverse.get(point).then(result => {
			if (active && requests.current(request) && typeof result.name === 'string') $$invalidate(1, location = { ...point, name: result.name });
		}).catch(() => {
			
		});

		const selectedModel = store.get('product');

		const model = supportedModels.has(selectedModel)
		? selectedModel
		: 'ecmwf';

		try {
			const deadline = new Promise((_, reject) => {
					timeout = setTimeout(() => reject(new Error('The forecast request timed out. Please try again.')), 25000);
				});

			const response = await Promise.race([
				getPointForecastData(
					model,
					{
						lat: point.lat,
						lon: point.lon,
						step: 3,
						days: 5,
						interpolate: false
					},
					{
						header: true,
						celestial: true,
						meteogram: true,
						summary: true
					}
				),
				deadline
			]);

			if (!active || !requests.current(request)) return;
			if (!response || response.status < 200 || response.status >= 300) throw new Error('The selected forecast model is unavailable for this location.');
			$$invalidate(0, forecast = normalizeForecast(response.data, 3));
		} catch(e) {
			if (active && requests.current(request)) $$invalidate(3, error = e instanceof Error
			? e.message
			: 'The forecast service could not be reached. Please try again.');
		} finally {
			if (active && requests.current(request)) {
				$$invalidate(2, loading = false);
				clearTimeout(timeout);
			}
		}
	}

	function onMapClick(point) {
		const next = resolveLocation(point);
		if (next) void selectLocation(next);
	}

	const onopen = params => {
		const center = map.getCenter();

		const next = resolveLocation(params) ?? {
			lat: center.lat,
			lon: center.lng,
			name: coordinates(center.lat, center.lng)
		};

		void selectLocation(next);
	};

	onMount(() => {
		active = true;
		stopClock = startLiveClock(now => $$invalidate(4, notBefore = now));
		singleclick.on(config.name, onMapClick);

		modelListener = store.on('product', () => {
			void selectLocation(location);
		});

		if (location.name === 'Select a location') {
			const center = map.getCenter();

			$$invalidate(1, location = {
				lat: center.lat,
				lon: center.lng,
				name: coordinates(center.lat, center.lng)
			});
		}

		void selectLocation(location);
	});

	onDestroy(() => {
		active = false;
		stopClock?.();
		requests.invalidate();
		clearTimeout(timeout);
		singleclick.off(config.name, onMapClick);
		if (modelListener !== undefined) store.off(modelListener);
		marker?.remove();
		marker = null;
	});

	const location_handler = event => selectLocation(event.detail, true);
	const retry_handler = () => selectLocation(location);
	const search_handler = () => $$invalidate(4, notBefore = Date.now());

	return [
		forecast,
		location,
		loading,
		error,
		notBefore,
		selectLocation,
		onopen,
		location_handler,
		retry_handler,
		search_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 6 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[6];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
