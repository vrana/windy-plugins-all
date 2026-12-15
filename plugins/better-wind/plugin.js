const __pluginConfig =  {
  "name": "windy-plugin-better-wind",
  "version": "0.2.0",
  "icon": "🌬",
  "title": "BetterWind",
  "description": "Wind speed, direction, gusts and thermals at multiple altitudes. Useful for paragliders, hang gliders, and other air sports enthusiasts.",
  "author": "Volodymyr Lytvyn",
  "desktopUI": "rhpane",
  "desktopWidth": 600,
  "mobileUI": "small",
  "routerPath": "/betterwind/:lat?/:lon?",
  "listenToSingleclick": true,
  "addToContextmenu": true,
  "repository": "https://github.com/sSpeaker/BetterWind",
  "private": false,
  "built": 1796840220926,
  "builtReadable": "2026-12-09T18:17:00.926Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { isMobileOrTablet } from '@windy/rootScope';
const { isMobileOrTablet } = W.rootScope;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import { setUrl } from '@windy/location';
const { setUrl } = W.location;

// transformCode: import { getElevation, getMeteogramForecastData, getPointForecastData } from '@windy/fetch';
const { getElevation, getMeteogramForecastData, getPointForecastData } = W.fetch;

// transformCode: import { getAll } from '@windy/userFavs';
const { getAll } = W.userFavs;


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
    name: 'windy-plugin-better-wind',
    version: '0.2.0',
    title: 'BetterWind'};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-18azhzb", ".pg-root.svelte-18azhzb.svelte-18azhzb{--pg-alt-w:44px}.pg-root--mobile.svelte-18azhzb.svelte-18azhzb{position:fixed;top:auto;right:0;bottom:0;left:0;z-index:10;max-height:64vh;padding:0 0 14px;box-shadow:0 0 6px rgba(0, 0, 0, 0.6)}.pg-root--mobile.svelte-18azhzb .pg-daynav.svelte-18azhzb{position:sticky;top:0;z-index:3;gap:6px}.pg-root--mobile.svelte-18azhzb .pg-day-label.svelte-18azhzb{flex:1 1 auto;text-align:center}.pg-root--mobile.svelte-18azhzb .pg-scroll.svelte-18azhzb{overflow:visible}.pg-root--mobile.svelte-18azhzb .pg-tr-hours th.svelte-18azhzb{position:sticky;top:34px;z-index:2}.pg-root--mobile.svelte-18azhzb.svelte-18azhzb{overflow-x:auto}.pg-root--mobile.svelte-18azhzb .pg-card.svelte-18azhzb{min-width:var(--pg-min-w)}.pg-root--mobile.svelte-18azhzb .pg-daynav.svelte-18azhzb{left:0;width:100vw;box-sizing:border-box}.pg-root--mobile.svelte-18azhzb .pg-mobile-head.svelte-18azhzb,.pg-root--mobile.svelte-18azhzb .pg-legend.svelte-18azhzb,.pg-root--mobile.svelte-18azhzb .pg-settings.svelte-18azhzb,.pg-root--mobile.svelte-18azhzb .pg-location.svelte-18azhzb,.pg-root--mobile.svelte-18azhzb .pg-favs.svelte-18azhzb{margin-left:8px;margin-right:8px;max-width:calc(100vw - 16px)}.pg-root--mobile.svelte-18azhzb .pg-alt.svelte-18azhzb{position:sticky;left:0;z-index:1}.pg-root--mobile.svelte-18azhzb .pg-tr-hours th.pg-corner.svelte-18azhzb{left:0;z-index:4}#plugin-windy-plugin-better-wind.plugin-mobile-bottom-small > .closing-x{display:none}.pg-mobile-head.svelte-18azhzb.svelte-18azhzb{display:flex;align-items:center;justify-content:space-between;padding:6px 2px 6px 4px;font-size:16px;color:var(--color-yellow, #fff3e1)}.pg-close.svelte-18azhzb.svelte-18azhzb{width:28px;height:28px;padding:0;border:0;border-radius:50%;background:var(--color-red, #9d0300);color:#fff;font-size:14px;line-height:1;cursor:pointer}.pg-card.svelte-18azhzb.svelte-18azhzb{background:#fff;color:#000;font-size:13px;line-height:1.1}.pg-msg.svelte-18azhzb.svelte-18azhzb{padding:28px 18px;font-size:14px;text-align:center;color:var(--color-gray, #6b6b6b)}.pg-msg--error.svelte-18azhzb.svelte-18azhzb{color:var(--color-error, #c42f2f)}.pg-daynav.svelte-18azhzb.svelte-18azhzb{display:flex;align-items:center;justify-content:space-between;height:34px;padding:0 6px;font-size:15px;color:var(--color-gray-dark, #4d4d4d);background:var(--color-white, #f8f8f8)}.pg-day-label.svelte-18azhzb.svelte-18azhzb{white-space:nowrap}.pg-day-label.svelte-18azhzb small.svelte-18azhzb{margin-left:7px;font-size:11px;color:#999}.pg-nav.svelte-18azhzb.svelte-18azhzb{width:28px;height:28px;padding:0;border:0;border-radius:50%;background:none;color:var(--color-red, #9d0300);cursor:pointer}.pg-nav.svelte-18azhzb.svelte-18azhzb:hover:not(:disabled){background:var(--color-gray-light, #ececec)}.pg-nav.svelte-18azhzb.svelte-18azhzb:disabled{color:#c8c8c8;cursor:default}.pg-nav.svelte-18azhzb.svelte-18azhzb::before{content:'';display:inline-block;width:7px;height:7px;border:solid currentColor;border-width:2px 2px 0 0}.pg-nav--prev.svelte-18azhzb.svelte-18azhzb::before{transform:translateX(2px) rotate(-135deg)}.pg-nav--next.svelte-18azhzb.svelte-18azhzb::before{transform:translateX(-2px) rotate(45deg)}.pg-scroll.svelte-18azhzb.svelte-18azhzb{overflow-x:auto}.pg-table.svelte-18azhzb.svelte-18azhzb{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0}.pg-table.svelte-18azhzb th.svelte-18azhzb{font-weight:normal}.pg-tr-hours.svelte-18azhzb th.svelte-18azhzb{padding:5px 0 3px;color:gray;background:var(--color-white, #f8f8f8);border-bottom:1px solid var(--color-gray-light, #ececec)}.pg-tr-hours.svelte-18azhzb th.pg-hour.svelte-18azhzb{min-width:26px}.pg-tr-hours.svelte-18azhzb th.pg-now.svelte-18azhzb{color:var(--color-red, #9d0300);font-weight:bold}.pg-table--dense.svelte-18azhzb.svelte-18azhzb{font-size:12px}.pg-table--dense.svelte-18azhzb th.pg-corner.svelte-18azhzb,.pg-table--dense.svelte-18azhzb .pg-alt.svelte-18azhzb{width:36px;padding:0 4px 0 2px}.pg-table--dense.svelte-18azhzb .pg-wind i.svelte-18azhzb{margin-right:0;font-size:0.8em}.pg-table.svelte-18azhzb th.pg-corner.svelte-18azhzb,.pg-alt.svelte-18azhzb.svelte-18azhzb{width:var(--pg-alt-w);box-sizing:border-box;padding:0 7px 0 4px;text-align:right;white-space:nowrap;background:var(--color-gray-light, #ececec)}.pg-table.svelte-18azhzb th.pg-corner.svelte-18azhzb{font-size:11px;color:#999}.pg-alt.svelte-18azhzb.svelte-18azhzb{font-size:11px;color:var(--color-gray, #6b6b6b)}.pg-alt--major.svelte-18azhzb.svelte-18azhzb{color:var(--color-gray-dark, #4d4d4d)}.pg-table.svelte-18azhzb td.svelte-18azhzb{height:21px;padding:2px 0 1px;box-sizing:border-box;text-align:center;vertical-align:middle;white-space:nowrap;overflow:hidden;border-bottom:1px solid #f2f2f2}.pg-wind.svelte-18azhzb.svelte-18azhzb{font-weight:600}.pg-wind.svelte-18azhzb i.svelte-18azhzb{display:inline-block;margin-right:1px;font-family:iconfont;font-style:normal;font-weight:normal;font-size:0.9em;line-height:1}small.pg-gust.svelte-18azhzb.svelte-18azhzb,small.pg-thermal.svelte-18azhzb.svelte-18azhzb{display:block;font-size:0.85em;line-height:1.15;color:var(--color-gray-dark, #4d4d4d)}small.pg-thermal.svelte-18azhzb.svelte-18azhzb{color:#9a3412;font-weight:bold}small.pg-thermal.svelte-18azhzb.svelte-18azhzb::before{content:'▲';margin-right:1px;font-size:0.7em;vertical-align:1px}.pg-ground.svelte-18azhzb th.pg-alt.svelte-18azhzb{height:16px;font-size:10px;color:#fff;background:var(--color-gray, #6b6b6b)}.pg-ground.svelte-18azhzb td.svelte-18azhzb{height:16px;padding:0;border-bottom:0;background:var(--color-gray, #6b6b6b)}.pg-legend.svelte-18azhzb.svelte-18azhzb{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;margin-top:10px;color:var(--color-yellow, #fff3e1)}.pg-scale.svelte-18azhzb.svelte-18azhzb{display:inline-flex;justify-content:space-between;width:150px;padding:2px 9px;box-sizing:border-box;border-radius:20px;color:#fff;text-shadow:0 0 4px #000, 0 0 2px #000}.pg-leg.svelte-18azhzb.svelte-18azhzb{display:inline-flex;align-items:center;gap:5px}.pg-leg.svelte-18azhzb small.pg-thermal.svelte-18azhzb{display:inline-block;padding:1px 4px;border-radius:3px;background:#fff}.pg-swatch.svelte-18azhzb.svelte-18azhzb{display:inline-block;width:16px;height:11px;border-radius:2px;background:#fff}.pg-swatch--base.svelte-18azhzb.svelte-18azhzb{box-shadow:inset 0 3px 0 rgb(37, 99, 235)}.pg-swatch--cloud.svelte-18azhzb.svelte-18azhzb{background:rgb(150, 156, 166)}.pg-settings.svelte-18azhzb.svelte-18azhzb{display:flex;flex-wrap:wrap;align-items:center;gap:8px 22px;margin-top:14px}.pg-settings.svelte-18azhzb label.svelte-18azhzb{display:inline-flex;align-items:center;gap:8px;font-style:italic;white-space:nowrap}.pg-settings.svelte-18azhzb select.svelte-18azhzb{padding:0.3em 0.6em;border:1px solid currentColor;border-radius:2em;background:transparent;color:inherit;font:inherit;font-style:normal;cursor:pointer}.pg-settings.svelte-18azhzb select option.svelte-18azhzb{color:#000;background:#fff}.pg-location.svelte-18azhzb.svelte-18azhzb{margin-top:10px;color:var(--color-gray-light2, #9b9b9b)}.pg-favs.svelte-18azhzb.svelte-18azhzb{padding-top:10px}.pg-favs.svelte-18azhzb .button{margin:0.1em 0.2em}.pg-favs.svelte-18azhzb .button.pg-fav--selected{color:var(--color-black, #3c3c3c);background:var(--color-orange-light, #ffe3a1);border-color:var(--color-orange-light, #ffe3a1)}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[88] = list[i];
	child_ctx[90] = i;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[91] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[94] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[97] = list[i];
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[100] = list[i];
	return child_ctx;
}

function get_each_context_5(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[103] = list[i];
	return child_ctx;
}

function get_each_context_6(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[106] = list[i];
	return child_ctx;
}

function get_each_context_7(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[109] = list[i];
	return child_ctx;
}

// (12:4) {:else}
function create_else_block(ctx) {
	let div;
	let t0;
	let t1;
	let span;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			t0 = text(/*title*/ ctx[21]);
			t1 = space();
			span = element("span");
			span.textContent = `v${/*version*/ ctx[22]}`;
			attr(span, "class", "size-s");
			attr(div, "class", "plugin__title plugin__title--chevron-back");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, span);

			if (!mounted) {
				dispose = listen(div, "click", /*click_handler_1*/ ctx[45]);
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

// (3:4) {#if isMobileOrTablet}
function create_if_block_13(ctx) {
	let if_block_anchor;
	let if_block = !/*showsTable*/ ctx[19] && create_if_block_14(ctx);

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
			if (!/*showsTable*/ ctx[19]) {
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
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (6:8) {#if !showsTable}
function create_if_block_14(ctx) {
	let div;
	let span;
	let t1;
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			span = element("span");
			span.textContent = `${/*title*/ ctx[21]}`;
			t1 = space();
			button = element("button");
			button.textContent = "✕";
			attr(button, "class", "pg-close svelte-18azhzb");
			attr(button, "title", "Close");
			attr(button, "aria-label", "Close");
			attr(div, "class", "pg-mobile-head svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(div, t1);
			append(div, button);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[44]);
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

// (26:28) 
function create_if_block_6(ctx) {
	let div0;
	let button0;
	let button0_disabled_value;
	let t0;
	let span;
	let t1_value = (/*day*/ ctx[9] ? /*day*/ ctx[9].label : '') + "";
	let t1;
	let t2;
	let button1;
	let button1_disabled_value;
	let t3;
	let t4;
	let div1;
	let table;
	let thead;
	let tr;
	let th;
	let t6;
	let t7;
	let tbody;
	let t8;
	let mounted;
	let dispose;
	let if_block0 = /*day*/ ctx[9] && /*day*/ ctx[9].relative && create_if_block_12(ctx);
	let if_block1 = isMobileOrTablet && create_if_block_11(ctx);
	let each_value_7 = ensure_array_like(/*columns*/ ctx[6]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_7.length; i += 1) {
		each_blocks_1[i] = create_each_block_7(get_each_context_7(ctx, each_value_7, i));
	}

	let each_value_5 = ensure_array_like(/*grid*/ ctx[17]);
	let each_blocks = [];

	for (let i = 0; i < each_value_5.length; i += 1) {
		each_blocks[i] = create_each_block_5(get_each_context_5(ctx, each_value_5, i));
	}

	let if_block2 = /*elevation*/ ctx[3] !== null && create_if_block_7(ctx);

	return {
		c() {
			div0 = element("div");
			button0 = element("button");
			t0 = space();
			span = element("span");
			t1 = text(t1_value);
			if (if_block0) if_block0.c();
			t2 = space();
			button1 = element("button");
			t3 = space();
			if (if_block1) if_block1.c();
			t4 = space();
			div1 = element("div");
			table = element("table");
			thead = element("thead");
			tr = element("tr");
			th = element("th");
			th.textContent = "m";
			t6 = space();

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t7 = space();
			tbody = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t8 = space();
			if (if_block2) if_block2.c();
			attr(button0, "class", "pg-nav pg-nav--prev svelte-18azhzb");
			attr(button0, "title", "Previous day");
			attr(button0, "aria-label", "Previous day");
			button0.disabled = button0_disabled_value = /*dayIndex*/ ctx[10] <= 0;
			attr(span, "class", "pg-day-label svelte-18azhzb");
			attr(button1, "class", "pg-nav pg-nav--next svelte-18azhzb");
			attr(button1, "title", "Next day");
			attr(button1, "aria-label", "Next day");
			button1.disabled = button1_disabled_value = /*dayIndex*/ ctx[10] >= /*dayGroups*/ ctx[8].length - 1;
			attr(div0, "class", "pg-daynav svelte-18azhzb");
			attr(th, "class", "pg-corner svelte-18azhzb");
			attr(tr, "class", "pg-tr-hours svelte-18azhzb");
			attr(table, "class", "pg-table svelte-18azhzb");
			toggle_class(table, "pg-table--dense", /*columns*/ ctx[6].length > 14);
			attr(div1, "class", "pg-scroll svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, button0);
			append(div0, t0);
			append(div0, span);
			append(span, t1);
			if (if_block0) if_block0.m(span, null);
			append(div0, t2);
			append(div0, button1);
			append(div0, t3);
			if (if_block1) if_block1.m(div0, null);
			insert(target, t4, anchor);
			insert(target, div1, anchor);
			append(div1, table);
			append(table, thead);
			append(thead, tr);
			append(tr, th);
			append(tr, t6);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(tr, null);
				}
			}

			append(table, t7);
			append(table, tbody);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody, null);
				}
			}

			append(tbody, t8);
			if (if_block2) if_block2.m(tbody, null);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*click_handler_2*/ ctx[46]),
					listen(button1, "click", /*click_handler_3*/ ctx[47])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*dayIndex*/ 1024 && button0_disabled_value !== (button0_disabled_value = /*dayIndex*/ ctx[10] <= 0)) {
				button0.disabled = button0_disabled_value;
			}

			if (dirty[0] & /*day*/ 512 && t1_value !== (t1_value = (/*day*/ ctx[9] ? /*day*/ ctx[9].label : '') + "")) set_data(t1, t1_value);

			if (/*day*/ ctx[9] && /*day*/ ctx[9].relative) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_12(ctx);
					if_block0.c();
					if_block0.m(span, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*dayIndex, dayGroups*/ 1280 && button1_disabled_value !== (button1_disabled_value = /*dayIndex*/ ctx[10] >= /*dayGroups*/ ctx[8].length - 1)) {
				button1.disabled = button1_disabled_value;
			}

			if (isMobileOrTablet) if_block1.p(ctx, dirty);

			if (dirty[0] & /*columns*/ 64) {
				each_value_7 = ensure_array_like(/*columns*/ ctx[6]);
				let i;

				for (i = 0; i < each_value_7.length; i += 1) {
					const child_ctx = get_each_context_7(ctx, each_value_7, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_7(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(tr, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_7.length;
			}

			if (dirty[0] & /*grid, windRgb, fmtSpd, windUnit*/ 1342308384) {
				each_value_5 = ensure_array_like(/*grid*/ ctx[17]);
				let i;

				for (i = 0; i < each_value_5.length; i += 1) {
					const child_ctx = get_each_context_5(ctx, each_value_5, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_5(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody, t8);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_5.length;
			}

			if (/*elevation*/ ctx[3] !== null) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_7(ctx);
					if_block2.c();
					if_block2.m(tbody, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*columns*/ 64) {
				toggle_class(table, "pg-table--dense", /*columns*/ ctx[6].length > 14);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t4);
				detach(div1);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if (if_block2) if_block2.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (24:24) 
function create_if_block_5(ctx) {
	let div;
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(/*error*/ ctx[2]);
			attr(div, "class", "pg-msg pg-msg--error svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 4) set_data(t_1, /*error*/ ctx[2]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (22:26) 
function create_if_block_4(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Loading forecast…";
			attr(div, "class", "pg-msg svelte-18azhzb");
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

// (20:8) {#if selectedLat === null}
function create_if_block_3(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Click on the map to see wind, thermals and clouds at multiple altitudes";
			attr(div, "class", "pg-msg svelte-18azhzb");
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

// (32:42) {#if day && day.relative}
function create_if_block_12(ctx) {
	let small;
	let t_1_value = /*day*/ ctx[9].relative + "";
	let t_1;

	return {
		c() {
			small = element("small");
			t_1 = text(t_1_value);
			attr(small, "class", "svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, small, anchor);
			append(small, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*day*/ 512 && t_1_value !== (t_1_value = /*day*/ ctx[9].relative + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(small);
			}
		}
	};
}

// (36:16) {#if isMobileOrTablet}
function create_if_block_11(ctx) {
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			button = element("button");
			button.textContent = "✕";
			attr(button, "class", "pg-close svelte-18azhzb");
			attr(button, "title", "Close");
			attr(button, "aria-label", "Close");
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_4*/ ctx[48]);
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

// (45:28) {#each columns as col}
function create_each_block_7(ctx) {
	let th;
	let t_1_value = /*col*/ ctx[109].hour + "";
	let t_1;

	return {
		c() {
			th = element("th");
			t_1 = text(t_1_value);
			attr(th, "class", "pg-hour svelte-18azhzb");
			toggle_class(th, "pg-now", /*col*/ ctx[109].isNow);
		},
		m(target, anchor) {
			insert(target, th, anchor);
			append(th, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*columns*/ 64 && t_1_value !== (t_1_value = /*col*/ ctx[109].hour + "")) set_data(t_1, t_1_value);

			if (dirty[0] & /*columns*/ 64) {
				toggle_class(th, "pg-now", /*col*/ ctx[109].isNow);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(th);
			}
		}
	};
}

// (56:40) {#if cell.wind}
function create_if_block_8(ctx) {
	let div;
	let i;
	let t0;
	let t1_value = /*fmtSpd*/ ctx[30](/*cell*/ ctx[106].wind.speedMs, /*windUnit*/ ctx[5]) + "";
	let t1;
	let t2;
	let t3;
	let if_block1_anchor;
	let if_block0 = /*cell*/ ctx[106].gust !== null && create_if_block_10(ctx);
	let if_block1 = /*cell*/ ctx[106].thermal > 0 && create_if_block_9(ctx);

	return {
		c() {
			div = element("div");
			i = element("i");
			t0 = text("#");
			t1 = text(t1_value);
			t2 = space();
			if (if_block0) if_block0.c();
			t3 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			set_style(i, "transform", "rotate(" + /*cell*/ ctx[106].wind.dir + "deg)");
			attr(i, "class", "svelte-18azhzb");
			attr(div, "class", "pg-wind svelte-18azhzb");
			set_style(div, "color", /*cell*/ ctx[106].color);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, i);
			append(i, t0);
			append(div, t1);
			insert(target, t2, anchor);
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t3, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*grid*/ 131072) {
				set_style(i, "transform", "rotate(" + /*cell*/ ctx[106].wind.dir + "deg)");
			}

			if (dirty[0] & /*grid, windUnit*/ 131104 && t1_value !== (t1_value = /*fmtSpd*/ ctx[30](/*cell*/ ctx[106].wind.speedMs, /*windUnit*/ ctx[5]) + "")) set_data(t1, t1_value);

			if (dirty[0] & /*grid*/ 131072) {
				set_style(div, "color", /*cell*/ ctx[106].color);
			}

			if (/*cell*/ ctx[106].gust !== null) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_10(ctx);
					if_block0.c();
					if_block0.m(t3.parentNode, t3);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*cell*/ ctx[106].thermal > 0) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_9(ctx);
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
				detach(t2);
				detach(t3);
				detach(if_block1_anchor);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
		}
	};
}

// (58:44) {#if cell.gust !== null}
function create_if_block_10(ctx) {
	let small;
	let t_1_value = /*fmtSpd*/ ctx[30](/*cell*/ ctx[106].gust, /*windUnit*/ ctx[5]) + "";
	let t_1;

	return {
		c() {
			small = element("small");
			t_1 = text(t_1_value);
			attr(small, "class", "pg-gust svelte-18azhzb");
			set_style(small, "color", cssRgb(/*windRgb*/ ctx[28](/*cell*/ ctx[106].gust)));
		},
		m(target, anchor) {
			insert(target, small, anchor);
			append(small, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*grid, windUnit*/ 131104 && t_1_value !== (t_1_value = /*fmtSpd*/ ctx[30](/*cell*/ ctx[106].gust, /*windUnit*/ ctx[5]) + "")) set_data(t_1, t_1_value);

			if (dirty[0] & /*grid*/ 131072) {
				set_style(small, "color", cssRgb(/*windRgb*/ ctx[28](/*cell*/ ctx[106].gust)));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(small);
			}
		}
	};
}

// (59:44) {#if cell.thermal > 0}
function create_if_block_9(ctx) {
	let small;
	let t_1_value = /*cell*/ ctx[106].thermal.toFixed(1) + "";
	let t_1;

	return {
		c() {
			small = element("small");
			t_1 = text(t_1_value);
			attr(small, "class", "pg-thermal svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, small, anchor);
			append(small, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*grid*/ 131072 && t_1_value !== (t_1_value = /*cell*/ ctx[106].thermal.toFixed(1) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(small);
			}
		}
	};
}

// (54:32) {#each row.cells as cell}
function create_each_block_6(ctx) {
	let td;
	let td_style_value;
	let td_title_value;
	let if_block = /*cell*/ ctx[106].wind && create_if_block_8(ctx);

	return {
		c() {
			td = element("td");
			if (if_block) if_block.c();
			attr(td, "style", td_style_value = /*cell*/ ctx[106].style);
			attr(td, "title", td_title_value = /*cell*/ ctx[106].title);
			attr(td, "class", "svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, td, anchor);
			if (if_block) if_block.m(td, null);
		},
		p(ctx, dirty) {
			if (/*cell*/ ctx[106].wind) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_8(ctx);
					if_block.c();
					if_block.m(td, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*grid*/ 131072 && td_style_value !== (td_style_value = /*cell*/ ctx[106].style)) {
				attr(td, "style", td_style_value);
			}

			if (dirty[0] & /*grid*/ 131072 && td_title_value !== (td_title_value = /*cell*/ ctx[106].title)) {
				attr(td, "title", td_title_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(td);
			}

			if (if_block) if_block.d();
		}
	};
}

// (51:24) {#each grid as row}
function create_each_block_5(ctx) {
	let tr;
	let th;
	let t0_value = /*row*/ ctx[103].amsl + "";
	let t0;
	let t1;
	let each_value_6 = ensure_array_like(/*row*/ ctx[103].cells);
	let each_blocks = [];

	for (let i = 0; i < each_value_6.length; i += 1) {
		each_blocks[i] = create_each_block_6(get_each_context_6(ctx, each_value_6, i));
	}

	return {
		c() {
			tr = element("tr");
			th = element("th");
			t0 = text(t0_value);
			t1 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(th, "class", "pg-alt svelte-18azhzb");
			toggle_class(th, "pg-alt--major", /*row*/ ctx[103].amsl % 500 === 0);
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, th);
			append(th, t0);
			append(tr, t1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tr, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*grid*/ 131072 && t0_value !== (t0_value = /*row*/ ctx[103].amsl + "")) set_data(t0, t0_value);

			if (dirty[0] & /*grid*/ 131072) {
				toggle_class(th, "pg-alt--major", /*row*/ ctx[103].amsl % 500 === 0);
			}

			if (dirty[0] & /*grid, windRgb, fmtSpd, windUnit*/ 1342308384) {
				each_value_6 = ensure_array_like(/*row*/ ctx[103].cells);
				let i;

				for (i = 0; i < each_value_6.length; i += 1) {
					const child_ctx = get_each_context_6(ctx, each_value_6, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_6(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tr, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_6.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (65:24) {#if elevation !== null}
function create_if_block_7(ctx) {
	let tr;
	let th;
	let t0;
	let t1;
	let td;
	let td_colspan_value;

	return {
		c() {
			tr = element("tr");
			th = element("th");
			t0 = text(/*elevation*/ ctx[3]);
			t1 = space();
			td = element("td");
			attr(th, "class", "pg-alt svelte-18azhzb");
			attr(th, "title", "Terrain elevation at the selected point");
			attr(td, "colspan", td_colspan_value = /*columns*/ ctx[6].length);
			attr(td, "class", "svelte-18azhzb");
			attr(tr, "class", "pg-ground svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, th);
			append(th, t0);
			append(tr, t1);
			append(tr, td);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*elevation*/ 8) set_data(t0, /*elevation*/ ctx[3]);

			if (dirty[0] & /*columns*/ 64 && td_colspan_value !== (td_colspan_value = /*columns*/ ctx[6].length)) {
				attr(td, "colspan", td_colspan_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}
		}
	};
}

// (77:4) {#if dataReady && !loading}
function create_if_block_2(ctx) {
	let div;
	let span0;
	let t0;
	let span1;
	let t1;
	let t2;
	let t3;
	let span2;
	let t6;
	let span3;
	let t8;
	let span4;
	let each_value_4 = ensure_array_like(/*scaleTicks*/ ctx[26]);
	let each_blocks = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	return {
		c() {
			div = element("div");
			span0 = element("span");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t0 = space();
			span1 = element("span");
			t1 = text("wind ");
			t2 = text(/*unitLabel*/ ctx[18]);
			t3 = space();
			span2 = element("span");
			span2.innerHTML = `<small class="pg-thermal svelte-18azhzb">1.5</small> climb m/s`;
			t6 = space();
			span3 = element("span");
			span3.innerHTML = `<i class="pg-swatch pg-swatch--base svelte-18azhzb"></i> cloud base`;
			t8 = space();
			span4 = element("span");
			span4.innerHTML = `<i class="pg-swatch pg-swatch--cloud svelte-18azhzb"></i> cloud`;
			attr(span0, "class", "pg-scale svelte-18azhzb");
			set_style(span0, "background", /*scaleGradient*/ ctx[29]);
			attr(span2, "class", "pg-leg svelte-18azhzb");
			attr(span3, "class", "pg-leg svelte-18azhzb");
			attr(span4, "class", "pg-leg svelte-18azhzb");
			attr(div, "class", "pg-legend size-s svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(span0, null);
				}
			}

			append(div, t0);
			append(div, span1);
			append(span1, t1);
			append(span1, t2);
			append(div, t3);
			append(div, span2);
			append(div, t6);
			append(div, span3);
			append(div, t8);
			append(div, span4);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*fmtSpd, scaleTicks, windUnit*/ 1140850720) {
				each_value_4 = ensure_array_like(/*scaleTicks*/ ctx[26]);
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(span0, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_4.length;
			}

			if (dirty[0] & /*unitLabel*/ 262144) set_data(t2, /*unitLabel*/ ctx[18]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (80:16) {#each scaleTicks as t}
function create_each_block_4(ctx) {
	let span;
	let t_1_value = /*fmtSpd*/ ctx[30](/*t*/ ctx[100], /*windUnit*/ ctx[5]) + "";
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
			if (dirty[0] & /*windUnit*/ 32 && t_1_value !== (t_1_value = /*fmtSpd*/ ctx[30](/*t*/ ctx[100], /*windUnit*/ ctx[5]) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (92:16) {#each modelOptions as m}
function create_each_block_3(ctx) {
	let option;
	let t_1_value = /*m*/ ctx[97].label + "";
	let t_1;

	return {
		c() {
			option = element("option");
			t_1 = text(t_1_value);
			option.__value = /*m*/ ctx[97].key;
			set_input_value(option, option.__value);
			attr(option, "class", "svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t_1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (99:16) {#each altOptions as alt}
function create_each_block_2(ctx) {
	let option;
	let t0_value = /*alt*/ ctx[94] + "";
	let t0;
	let t1;

	return {
		c() {
			option = element("option");
			t0 = text(t0_value);
			t1 = text(" m");
			option.__value = /*alt*/ ctx[94];
			set_input_value(option, option.__value);
			attr(option, "class", "svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t0);
			append(option, t1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (106:16) {#each unitOptions as u}
function create_each_block_1(ctx) {
	let option;
	let t_1_value = /*u*/ ctx[91].label + "";
	let t_1;

	return {
		c() {
			option = element("option");
			t_1 = text(t_1_value);
			option.__value = /*u*/ ctx[91].key;
			set_input_value(option, option.__value);
			attr(option, "class", "svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t_1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (112:4) {#if selectedLat !== null && selectedLon !== null}
function create_if_block_1(ctx) {
	let div;

	let t0_value = (/*selectedFavIndex*/ ctx[13] >= 0 && /*favLocations*/ ctx[14][/*selectedFavIndex*/ ctx[13]]
	? /*favLocations*/ ctx[14][/*selectedFavIndex*/ ctx[13]].name + ' · '
	: '') + "";

	let t0;
	let t1_value = /*selectedLat*/ ctx[0].toFixed(3) + "";
	let t1;
	let t2;
	let t3_value = /*selectedLon*/ ctx[11].toFixed(3) + "";
	let t3;

	let t4_value = (/*elevation*/ ctx[3] !== null
	? ` · ${/*elevation*/ ctx[3]} m`
	: '') + "";

	let t4;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text(t1_value);
			t2 = text(", ");
			t3 = text(t3_value);
			t4 = text(t4_value);
			attr(div, "class", "pg-location size-s svelte-18azhzb");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, t4);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*selectedFavIndex, favLocations*/ 24576 && t0_value !== (t0_value = (/*selectedFavIndex*/ ctx[13] >= 0 && /*favLocations*/ ctx[14][/*selectedFavIndex*/ ctx[13]]
			? /*favLocations*/ ctx[14][/*selectedFavIndex*/ ctx[13]].name + ' · '
			: '') + "")) set_data(t0, t0_value);

			if (dirty[0] & /*selectedLat*/ 1 && t1_value !== (t1_value = /*selectedLat*/ ctx[0].toFixed(3) + "")) set_data(t1, t1_value);
			if (dirty[0] & /*selectedLon*/ 2048 && t3_value !== (t3_value = /*selectedLon*/ ctx[11].toFixed(3) + "")) set_data(t3, t3_value);

			if (dirty[0] & /*elevation*/ 8 && t4_value !== (t4_value = (/*elevation*/ ctx[3] !== null
			? ` · ${/*elevation*/ ctx[3]} m`
			: '') + "")) set_data(t4, t4_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (118:4) {#if favLocations.length > 0}
function create_if_block(ctx) {
	let div;
	let each_value = ensure_array_like(/*favLocations*/ ctx[14]);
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

			attr(div, "class", "pg-favs size-m svelte-18azhzb");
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
			if (dirty[0] & /*selectedFavIndex, favLocations*/ 24576 | dirty[1] & /*selectFav*/ 2) {
				each_value = ensure_array_like(/*favLocations*/ ctx[14]);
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

// (120:12) {#each favLocations as fav, i}
function create_each_block(ctx) {
	let div;
	let t_1_value = /*fav*/ ctx[88].name + "";
	let t_1;
	let mounted;
	let dispose;

	function click_handler_5() {
		return /*click_handler_5*/ ctx[53](/*i*/ ctx[90]);
	}

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "button button--transparent");
			toggle_class(div, "pg-fav--selected", /*selectedFavIndex*/ ctx[13] === /*i*/ ctx[90]);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);

			if (!mounted) {
				dispose = listen(div, "click", click_handler_5);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*favLocations*/ 16384 && t_1_value !== (t_1_value = /*fav*/ ctx[88].name + "")) set_data(t_1, t_1_value);

			if (dirty[0] & /*selectedFavIndex*/ 8192) {
				toggle_class(div, "pg-fav--selected", /*selectedFavIndex*/ ctx[13] === /*i*/ ctx[90]);
			}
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let t2;
	let div1;
	let t3;
	let t4;
	let div2;
	let label0;
	let t5;
	let select0;
	let t6;
	let label1;
	let t7;
	let select1;
	let t8;
	let label2;
	let t9;
	let select2;
	let t10;
	let t11;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (isMobileOrTablet) return create_if_block_13;
		return create_else_block;
	}

	let current_block_type = select_block_type();
	let if_block0 = current_block_type(ctx);

	function select_block_type_1(ctx, dirty) {
		if (/*selectedLat*/ ctx[0] === null) return create_if_block_3;
		if (/*loading*/ ctx[1]) return create_if_block_4;
		if (/*error*/ ctx[2]) return create_if_block_5;
		if (/*dataReady*/ ctx[7]) return create_if_block_6;
	}

	let current_block_type_1 = select_block_type_1(ctx);
	let if_block1 = current_block_type_1 && current_block_type_1(ctx);
	let if_block2 = /*dataReady*/ ctx[7] && !/*loading*/ ctx[1] && create_if_block_2(ctx);
	let each_value_3 = ensure_array_like(/*modelOptions*/ ctx[24]);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks_2[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let each_value_2 = ensure_array_like(/*altOptions*/ ctx[23]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks_1[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	let each_value_1 = ensure_array_like(/*unitOptions*/ ctx[25]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let if_block3 = /*selectedLat*/ ctx[0] !== null && /*selectedLon*/ ctx[11] !== null && create_if_block_1(ctx);
	let if_block4 = /*favLocations*/ ctx[14].length > 0 && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[21]}`;
			t1 = space();
			section = element("section");
			if_block0.c();
			t2 = space();
			div1 = element("div");
			if (if_block1) if_block1.c();
			t3 = space();
			if (if_block2) if_block2.c();
			t4 = space();
			div2 = element("div");
			label0 = element("label");
			t5 = text("Model\n            ");
			select0 = element("select");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t6 = space();
			label1 = element("label");
			t7 = text("Up to\n            ");
			select1 = element("select");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t8 = space();
			label2 = element("label");
			t9 = text("Wind\n            ");
			select2 = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t10 = space();
			if (if_block3) if_block3.c();
			t11 = space();
			if (if_block4) if_block4.c();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "pg-card svelte-18azhzb");
			set_style(div1, "--pg-min-w", 44 + /*columns*/ ctx[6].length * 30 + "px");
			attr(select0, "title", "Forecast model");
			attr(select0, "class", "svelte-18azhzb");
			attr(label0, "class", "svelte-18azhzb");
			attr(select1, "title", "Highest altitude shown");
			attr(select1, "class", "svelte-18azhzb");
			if (/*maxAltitude*/ ctx[4] === void 0) add_render_callback(() => /*select1_change_handler*/ ctx[51].call(select1));
			attr(label1, "class", "svelte-18azhzb");
			attr(select2, "title", "Wind units");
			attr(select2, "class", "svelte-18azhzb");
			if (/*windUnit*/ ctx[5] === void 0) add_render_callback(() => /*select2_change_handler*/ ctx[52].call(select2));
			attr(label2, "class", "svelte-18azhzb");
			attr(div2, "class", "pg-settings svelte-18azhzb");
			attr(section, "class", "plugin__content pg-root svelte-18azhzb");
			toggle_class(section, "pg-root--mobile", isMobileOrTablet);
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			if_block0.m(section, null);
			append(section, t2);
			append(section, div1);
			if (if_block1) if_block1.m(div1, null);
			/*div1_binding*/ ctx[49](div1);
			append(section, t3);
			if (if_block2) if_block2.m(section, null);
			append(section, t4);
			append(section, div2);
			append(div2, label0);
			append(label0, t5);
			append(label0, select0);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(select0, null);
				}
			}

			select_option(select0, /*currentModel*/ ctx[12]);
			append(div2, t6);
			append(div2, label1);
			append(label1, t7);
			append(label1, select1);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(select1, null);
				}
			}

			select_option(select1, /*maxAltitude*/ ctx[4], true);
			append(div2, t8);
			append(div2, label2);
			append(label2, t9);
			append(label2, select2);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select2, null);
				}
			}

			select_option(select2, /*windUnit*/ ctx[5], true);
			append(section, t10);
			if (if_block3) if_block3.m(section, null);
			append(section, t11);
			if (if_block4) if_block4.m(section, null);
			/*section_binding*/ ctx[54](section);

			if (!mounted) {
				dispose = [
					listen(select0, "change", /*change_handler*/ ctx[50]),
					listen(select1, "change", /*select1_change_handler*/ ctx[51]),
					listen(select2, "change", /*select2_change_handler*/ ctx[52])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if_block0.p(ctx, dirty);

			if (current_block_type_1 === (current_block_type_1 = select_block_type_1(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if (if_block1) if_block1.d(1);
				if_block1 = current_block_type_1 && current_block_type_1(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(div1, null);
				}
			}

			if (dirty[0] & /*columns*/ 64) {
				set_style(div1, "--pg-min-w", 44 + /*columns*/ ctx[6].length * 30 + "px");
			}

			if (/*dataReady*/ ctx[7] && !/*loading*/ ctx[1]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_2(ctx);
					if_block2.c();
					if_block2.m(section, t4);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*modelOptions*/ 16777216) {
				each_value_3 = ensure_array_like(/*modelOptions*/ ctx[24]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
					} else {
						each_blocks_2[i] = create_each_block_3(child_ctx);
						each_blocks_2[i].c();
						each_blocks_2[i].m(select0, null);
					}
				}

				for (; i < each_blocks_2.length; i += 1) {
					each_blocks_2[i].d(1);
				}

				each_blocks_2.length = each_value_3.length;
			}

			if (dirty[0] & /*currentModel, modelOptions*/ 16781312) {
				select_option(select0, /*currentModel*/ ctx[12]);
			}

			if (dirty[0] & /*altOptions*/ 8388608) {
				each_value_2 = ensure_array_like(/*altOptions*/ ctx[23]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_2(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(select1, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_2.length;
			}

			if (dirty[0] & /*maxAltitude, altOptions*/ 8388624) {
				select_option(select1, /*maxAltitude*/ ctx[4]);
			}

			if (dirty[0] & /*unitOptions*/ 33554432) {
				each_value_1 = ensure_array_like(/*unitOptions*/ ctx[25]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select2, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_1.length;
			}

			if (dirty[0] & /*windUnit, unitOptions*/ 33554464) {
				select_option(select2, /*windUnit*/ ctx[5]);
			}

			if (/*selectedLat*/ ctx[0] !== null && /*selectedLon*/ ctx[11] !== null) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_1(ctx);
					if_block3.c();
					if_block3.m(section, t11);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (/*favLocations*/ ctx[14].length > 0) {
				if (if_block4) {
					if_block4.p(ctx, dirty);
				} else {
					if_block4 = create_if_block(ctx);
					if_block4.c();
					if_block4.m(section, null);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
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

			if_block0.d();

			if (if_block1) {
				if_block1.d();
			}

			/*div1_binding*/ ctx[49](null);
			if (if_block2) if_block2.d();
			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			/*section_binding*/ ctx[54](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

const Rd = 287;
const Cpd = 1005;
const satP0c = 6.112;
const CtoK = 273.15;
const PARCEL_EXCESS = 0.25;
const SOLAR_GAIN = 0.46;
const SOLAR_LOSS = 80;
const EXCESS_GAIN = 0.17;
const EXCESS_POW = 0.75;
const UPDRAFT_AT_GROUND = 1.05;
const UPDRAFT_AT_TOP = 1.3;
const GLIDER_SINK = 1.1;
const MIN_SHOWN_CLIMB = 0.3;
const W_STEP = 50;

function locDate(ts, offsetMin) {
	return new Date(ts + offsetMin * 60_000);
}

function dateKey(d) {
	return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function cssRgb(c) {
	return `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
}

function num(v) {
	return v != null && typeof v === 'number' && !isNaN(v)
	? v
	: null;
}

function rawToCell(u, v) {
	return {
		speedMs: Math.sqrt(u * u + v * v),
		dir: Math.round((Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360)
	};
}

function dryLapse(p, tempK0, p0) {
	return tempK0 * (p / p0) ** (Rd / Cpd);
}

function satVaporPressure(tempK) {
	const tC = tempK - CtoK;
	return satP0c * Math.exp(17.67 * tC / (tC + 243.5));
}

function dewpointFromVP(vp) {
	const val = Math.log(vp / satP0c);
	return CtoK + 243.5 * val / (17.67 - val);
}

function barometricPressure(altM) {
	return 1013.25 * Math.pow(1 - 2.25577e-5 * altM, 5.25588);
}

function logInterpPressure(levels, gh) {
	if (levels.length < 2) return null;
	let i = 0;
	while (i < levels.length - 2 && gh > levels[i + 1].gh) i++;
	const a = levels[i], b = levels[i + 1];
	const f = (gh - a.gh) / (b.gh - a.gh);
	return a.pressure * Math.exp(f * Math.log(b.pressure / a.pressure));
}

function interpAt(profile, gh, get) {
	let lo = null, loV = null;

	for (const l of profile) {
		const v = get(l);
		if (v == null) continue;

		if (l.gh >= gh) {
			if (lo == null || loV == null) return v;
			const f = (gh - lo.gh) / (l.gh - lo.gh);
			return loV + (v - loV) * f;
		}

		lo = l;
		loV = v;
	}

	return loV;
}

function sunElevation(lat, lon, ts) {
	const d = new Date(ts);
	const hours = d.getUTCHours() + d.getUTCMinutes() / 60;
	const doy = Math.floor((ts - Date.UTC(d.getUTCFullYear(), 0, 0)) / 86400_000);
	const g = 2 * Math.PI / 365 * (doy - 1 + (hours - 12) / 24);
	const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
	const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
	const hourAngle = (hours * 60 + eqTime + 4 * lon) / 4 - 180;
	const la = lat * Math.PI / 180, ha = hourAngle * Math.PI / 180;
	const cosZenith = Math.sin(la) * Math.sin(decl) + Math.cos(la) * Math.cos(decl) * Math.cos(ha);
	return Math.asin(Math.max(-1, Math.min(1, cosZenith))) * 180 / Math.PI;
}

function clearSkyIrradiance(sunElevDeg) {
	if (sunElevDeg <= 0) return 0;
	const s = Math.sin(sunElevDeg * Math.PI / 180);
	return 1098 * s * Math.exp(-0.057 / s);
}

function potentialTemp(tempK, pressure) {
	return tempK * (1000 / pressure) ** (Rd / Cpd);
}

function thermalUpdraft(tp, amsl) {
	if (tp.thermalTop == null || tp.wStar <= 0) return 0;
	const rel = (amsl - tp.baseGh) / (tp.thermalTop - tp.baseGh);
	if (rel <= 0 || rel >= 1) return 0;
	return tp.wStar * (UPDRAFT_AT_GROUND + (UPDRAFT_AT_TOP - UPDRAFT_AT_GROUND) * rel);
}

function instance($$self, $$props, $$invalidate) {
	let dataReady;
	let showsTable;
	let unitLabel;
	let sunriseHour;
	let sunsetHour;
	let timeline;
	let dayGroups;
	let dayIndex;
	let day;
	let columns;
	let altitudeRows;
	let grid;
	const { name, title, version } = config;

	const PRESSURE_LEVELS = [
		'surface',
		'1000h',
		'950h',
		'925h',
		'900h',
		'850h',
		'800h',
		'700h',
		'600h',
		'500h',
		'400h',
		'300h'
	];

	const altOptions = [1000, 2000, 3000, 4000, 5000];

	const modelOptions = [
		{ key: 'gfs', label: 'GFS' },
		{ key: 'ecmwf', label: 'ECMWF' },
		{ key: 'iconEu', label: 'ICON-EU' },
		{ key: 'icon', label: 'ICON' }
	];

	const unitOptions = [
		{ key: 'ms', label: 'm/s', factor: 1 },
		{ key: 'kmh', label: 'km/h', factor: 3.6 },
		{ key: 'kts', label: 'kt', factor: 1.944 }
	];

	const WIND_STOPS = [
		[0, 80, 145, 215],
		[2, 40, 130, 210],
		[3, 0, 165, 40],
		[5, 0, 115, 0],
		[7, 235, 130, 0],
		[10, 215, 20, 20],
		[15, 165, 0, 140],
		[25, 100, 0, 80]
	];

	const scaleTicks = [0, 5, 10, 15, 20];
	let selectedLat = null;
	let selectedLon = null;
	let loading = false;
	let error = null;
	let elevation = null;
	let currentModel = 'gfs';
	let maxAltitude = 3000;
	let windUnit = defaultWindUnit();
	let selectedFavIndex = -1;
	let windData = null;
	let timestamps = [];
	let tsIndex = new Map();
	let marker = null;
	let loadSeq = 0;
	let modelSurfaceGh = null;
	let tzOffsetMin = -new Date().getTimezoneOffset();
	let sunriseFrac = 7;
	let sunsetFrac = 19;
	let favLocations = [];

	function defaultWindUnit() {
		try {
			const metric = String(store.get('metric_wind'));
			if (metric === 'km/h') return 'kmh';
			if (metric === 'kt') return 'kts';
		} catch {
			
		}

		return 'ms';
	}

	function buildTimeline(all, offsetMin, firstHour, lastHour) {
		const columns = [];
		const days = [];
		const now = Date.now();
		const today = dateKey(locDate(now, offsetMin));
		const tomorrow = dateKey(locDate(now + 86400_000, offsetMin));
		let nowTs = null;
		for (const ts of all) if (ts <= now) nowTs = ts;

		for (const ts of all) {
			const d = locDate(ts, offsetMin);
			const h = d.getUTCHours();
			if (h < firstHour - 1 || h > lastHour + 1) continue;
			const date = dateKey(d);

			if (!days.length || days[days.length - 1].date !== date) {
				days.push({
					date,
					label: `${d.toLocaleDateString('en', { weekday: 'long', timeZone: 'UTC' })} ${d.getUTCDate()}`,
					relative: date === today
					? 'today'
					: date === tomorrow ? 'tomorrow' : '',
					start: columns.length,
					cols: 0
				});
			}

			days[days.length - 1].cols++;
			columns.push({ ts, hour: String(h), isNow: ts === nowTs });
		}

		return { columns, days };
	}

	let selectedDate = '';

	function showDay(index) {
		const target = dayGroups[index];
		if (target) $$invalidate(39, selectedDate = target.date);
	}

	let rootEl = null;
	let cardEl = null;

	async function showLaunchLevel() {
		if (!isMobileOrTablet) return;
		await tick();

		if (rootEl && cardEl) {
			$$invalidate(15, rootEl.scrollTop = Math.max(0, cardEl.offsetTop + cardEl.offsetHeight - rootEl.clientHeight + 6), rootEl);
		}
	}

	function locHourFrac(ts) {
		const d = locDate(ts, tzOffsetMin);
		return d.getUTCHours() + d.getUTCMinutes() / 60;
	}

	function windRgb(ms) {
		const s = WIND_STOPS;
		if (ms <= s[0][0]) return [s[0][1], s[0][2], s[0][3]];

		for (let i = 0; i < s.length - 1; i++) {
			if (ms <= s[i + 1][0]) {
				const f = (ms - s[i][0]) / (s[i + 1][0] - s[i][0]);

				return [
					s[i][1] + (s[i + 1][1] - s[i][1]) * f,
					s[i][2] + (s[i + 1][2] - s[i][2]) * f,
					s[i][3] + (s[i + 1][3] - s[i][3]) * f
				];
			}
		}

		const l = s[s.length - 1];
		return [l[1], l[2], l[3]];
	}

	const scaleGradient = `linear-gradient(to right,${Array.from({ length: 21 }, (_, v) => cssRgb(windRgb(v))).join(',')})`;

	function fmtSpd(ms, _unit) {
		const opt = unitOptions.find(u => u.key === _unit) || unitOptions[0];
		return Math.round(ms * opt.factor).toString();
	}

	function field(name, key, ti) {
		return num(windData?.[`${name}-${key}`]?.[ti]);
	}

	function getSurfaceGust(timestamp) {
		const ti = tsIndex.get(timestamp);
		if (ti == null) return null;
		return num(windData?.['gust-surface']?.[ti]);
	}

	const epsilon = 18.01528 / 28.9644;

	function mixRatio(partialP, totalP) {
		return epsilon * partialP / (totalP - partialP);
	}

	function vapPressure(totalP, mix) {
		return totalP * mix / (epsilon + mix);
	}

	let profileCache = new Map();

	function buildProfile(ti) {
		if (!windData) return [];
		const plevels = [];

		for (const key of PRESSURE_LEVELS) {
			if (key === 'surface') continue;
			const gh = field('gh', key, ti);
			const tempK = field('temp', key, ti);
			if (gh == null || tempK == null) continue;

			plevels.push({
				pressure: parseInt(key),
				gh,
				tempK,
				dewpointK: field('dewpoint', key, ti),
				rh: field('rh', key, ti),
				u: field('wind_u', key, ti),
				v: field('wind_v', key, ti),
				isSurface: false
			});
		}

		plevels.sort((a, b) => a.gh - b.gh);
		const levels = [];
		const surfGh = modelSurfaceGh;
		const surfT = field('temp', 'surface', ti);

		if (surfGh != null && surfT != null) {
			levels.push({
				pressure: logInterpPressure(plevels, surfGh) ?? barometricPressure(surfGh),
				gh: surfGh,
				tempK: surfT,
				dewpointK: field('dewpoint', 'surface', ti),
				rh: field('rh', 'surface', ti),
				u: field('wind_u', 'surface', ti),
				v: field('wind_v', 'surface', ti),
				isSurface: true
			});
		}

		const floor = surfGh != null ? surfGh + 10 : -Infinity;

		for (const lvl of plevels) {
			if (lvl.gh <= floor) continue;
			if (levels.length && lvl.gh - levels[levels.length - 1].gh < 1) continue;
			levels.push(lvl);
		}

		return levels;
	}

	function getProfile(ti) {
		let p = profileCache.get(ti);

		if (!p) {
			p = buildProfile(ti);
			profileCache.set(ti, p);
		}

		return p;
	}

	function interpolateCell(targetAmsl, timestamp) {
		const ti = tsIndex.get(timestamp);
		if (ti == null) return null;
		const profile = getProfile(ti);
		const u = interpAt(profile, targetAmsl, l => l.v != null ? l.u : null);
		const v = interpAt(profile, targetAmsl, l => l.u != null ? l.v : null);
		if (u == null || v == null) return null;
		return rawToCell(u, v);
	}

	function cloudDensity(targetAmsl, timestamp) {
		const ti = tsIndex.get(timestamp);
		if (ti == null) return 0;
		const profile = getProfile(ti);
		if (profile.length < 2) return 0;
		const rh = interpAt(profile, targetAmsl, l => l.rh);
		if (rh == null) return 0;
		const topGh = profile[profile.length - 1].gh;
		const botGh = profile[0].gh;
		const weight = Math.max(0, Math.min(1, (targetAmsl - botGh) / (topGh - botGh)));
		const pAdd = -60 + -10 * weight;
		const pMul = 0.025 + 0.013 * weight;
		const pPow = 6 - 2 * weight;
		const pMul2 = 1 - 0.8 * Math.pow(weight, 0.7);
		const cappedV = Math.max(0, Math.min((rh + pAdd) * pMul, 1));
		const cloudVal = Math.pow(cappedV, pPow) * pMul2;
		return cloudVal < 0.05 ? 0 : Math.min(1, cloudVal);
	}

	let thermalCache = new Map();

	function computeThermalProfile(ti) {
		const profile = getProfile(ti);

		const empty = {
			wStar: 0,
			baseGh: 0,
			thermalTop: null,
			lcl: null,
			cloudsForm: false
		};

		if (profile.length < 2 || !profile[0].isSurface) return empty;
		const surf = profile[0];
		const topGh = profile[profile.length - 1].gh;

		const envAt = gh => {
			const p = logInterpPressure(profile, gh);
			const t = interpAt(profile, gh, l => l.tempK);
			return p != null && t != null ? { p, t } : null;
		};

		let thermalTop = topGh;

		for (let gh = surf.gh + W_STEP / 2; gh <= topGh; gh += W_STEP / 2) {
			const env = envAt(gh);
			if (!env) continue;

			if (dryLapse(env.p, surf.tempK + PARCEL_EXCESS, surf.pressure) <= env.t) {
				thermalTop = gh;
				break;
			}
		}

		const ziModel = Math.max(W_STEP, thermalTop - surf.gh);
		let lcl = null;

		if (surf.dewpointK != null) {
			const mix = mixRatio(satVaporPressure(surf.dewpointK), surf.pressure);

			for (let gh = surf.gh; gh <= topGh; gh += W_STEP) {
				const p = logInterpPressure(profile, gh);
				if (p == null) continue;

				if (dryLapse(p, surf.tempK, surf.pressure) <= dewpointFromVP(vapPressure(p, mix))) {
					lcl = gh;
					break;
				}
			}
		}

		const rhoCp = surf.pressure * 100 / (Rd * surf.tempK) * Cpd;

		const sunElev = selectedLat != null && selectedLon != null
		? sunElevation(selectedLat, selectedLon, timestamps[ti])
		: 0;

		const qSolar = Math.max(0, SOLAR_GAIN * clearSkyIrradiance(sunElev) - SOLAR_LOSS) / rhoCp;
		let thetaMixed = 0, n = 0;

		for (const f of [0.2, 0.3, 0.4, 0.5]) {
			const env = envAt(surf.gh + f * ziModel);

			if (env) {
				thetaMixed += potentialTemp(env.t, env.p);
				n++;
			}
		}

		const excess = n
		? Math.max(0, potentialTemp(surf.tempK, surf.pressure) - thetaMixed / n)
		: 0;

		const qExcess = EXCESS_GAIN * excess ** EXCESS_POW;
		const qs = 0.5 * qSolar + 0.5 * qExcess;
		const siteGh = elevation ?? surf.gh;

		if (siteGh > surf.gh + W_STEP && excess > 0) {
			const site = envAt(siteGh);

			if (site) {
				const theta = potentialTemp(site.t, site.p) + excess + PARCEL_EXCESS;

				for (let gh = siteGh + W_STEP / 2; gh <= topGh; gh += W_STEP / 2) {
					const env = envAt(gh);
					if (!env) continue;

					if (potentialTemp(env.t, env.p) >= theta) {
						thermalTop = Math.max(thermalTop, gh);
						break;
					}
				}
			}
		}

		const wStar = Math.cbrt(9.81 / surf.tempK * Math.max(W_STEP, thermalTop - surf.gh) * qs);
		const usable = wStar * UPDRAFT_AT_TOP - GLIDER_SINK >= MIN_SHOWN_CLIMB;
		const cloudsForm = usable && lcl != null && thermalTop >= lcl;

		return {
			wStar,
			baseGh: Math.min(surf.gh, siteGh),
			thermalTop,
			lcl,
			cloudsForm
		};
	}

	function getThermalProfile(ti) {
		let cached = thermalCache.get(ti);

		if (!cached) {
			cached = computeThermalProfile(ti);
			thermalCache.set(ti, cached);
		}

		return cached;
	}

	function thermalAt(targetAmsl, timestamp) {
		const ti = tsIndex.get(timestamp);
		if (ti == null) return 0;
		if (targetAmsl <= (elevation ?? 0)) return 0;
		const tp = getThermalProfile(ti);
		if (tp.lcl != null && targetAmsl > tp.lcl) return 0;
		const climb = thermalUpdraft(tp, targetAmsl) - GLIDER_SINK;
		return climb < MIN_SHOWN_CLIMB ? 0 : climb;
	}

	function isCloudBase(targetAmsl, timestamp) {
		const ti = tsIndex.get(timestamp);
		if (ti == null) return false;
		const tp = getThermalProfile(ti);
		if (!tp.cloudsForm || tp.lcl == null) return false;
		return targetAmsl <= tp.lcl && targetAmsl + 100 > tp.lcl;
	}

	function isUnderCloudBase(targetAmsl, timestamp) {
		const ti = tsIndex.get(timestamp);
		if (ti == null) return false;
		const tp = getThermalProfile(ti);
		return tp.cloudsForm && tp.lcl != null && targetAmsl <= tp.lcl;
	}

	function buildGrid(cols, rows) {
		return rows.map(row => {
			const cells = cols.map(col => {
				const wind = interpolateCell(row.amsl, col.ts);

				const cloud = isUnderCloudBase(row.amsl, col.ts)
				? 0
				: cloudDensity(row.amsl, col.ts);

				const thermal = thermalAt(row.amsl, col.ts);
				const gustRaw = row.isLaunch ? getSurfaceGust(col.ts) : null;

				const gust = gustRaw !== null && wind && gustRaw > wind.speedMs + 1
				? gustRaw
				: null;

				const styles = [];
				if (cloud > 0 && thermal <= 0) styles.push(`background:rgba(120,130,145,${Math.min(0.75, cloud * 1.2).toFixed(2)})`);
				if (isCloudBase(row.amsl, col.ts)) styles.push('box-shadow:inset 0 2px 0 rgb(37,99,235)');
				const parts = [`${row.amsl} m, ${col.hour}:00`];
				if (wind) parts.push(`wind ${wind.speedMs.toFixed(1)} m/s from ${wind.dir}°`);
				if (gust !== null) parts.push(`gusts ${gust.toFixed(1)} m/s`);
				if (thermal > 0) parts.push(`expected climb ${thermal.toFixed(1)} m/s`);
				if (cloud > 0) parts.push('cloud');

				return {
					wind,
					color: wind ? cssRgb(windRgb(wind.speedMs)) : '',
					gust,
					thermal,
					style: styles.join(';'),
					title: parts.join(' · ')
				};
			});

			return { amsl: row.amsl, cells };
		});
	}

	function switchModel(model) {
		if (model === currentModel) return;
		$$invalidate(12, currentModel = model);
		if (selectedLat !== null && selectedLon !== null) loadForecast(selectedLat, selectedLon);
	}

	async function loadWindyFavorites() {
		try {
			const all = await getAll();

			$$invalidate(14, favLocations = all.filter(f => typeof f?.lat === 'number' && typeof f?.lon === 'number').sort((a, b) => (b.pin2top ?? 0) - (a.pin2top ?? 0) || a.title.localeCompare(b.title)).map(f => ({
				name: f.title || `${f.lat.toFixed(2)}, ${f.lon.toFixed(2)}`,
				lat: f.lat,
				lon: f.lon
			})));
		} catch(e) {
			console.warn('[BetterWind] favorites unavailable:', e);
			$$invalidate(14, favLocations = []);
		}
	}

	function goToFav(fav) {
		$$invalidate(39, selectedDate = '');
		setLocation({ lat: fav.lat, lon: fav.lon });
		map.setView([fav.lat, fav.lon], Math.max(map.getZoom(), 10), { animate: true });
	}

	function selectFav(index) {
		const fav = favLocations[index];
		if (!fav) return;
		$$invalidate(13, selectedFavIndex = index);
		goToFav(fav);
	}

	async function loadForecast(lat, lon) {
		const seq = ++loadSeq;
		const stale = () => seq !== loadSeq;
		$$invalidate(1, loading = true);
		$$invalidate(2, error = null);
		$$invalidate(34, windData = null);
		$$invalidate(3, elevation = null);
		modelSurfaceGh = null;
		profileCache = new Map();
		thermalCache = new Map();
		let elev = null;
		let payload = null;
		let ts = null;
		let errMsg = null;
		let header = null;
		let celestial = null;

		const [elevRes, meteoRes, pointRes] = await Promise.allSettled([
			getElevation(lat, lon),
			getMeteogramForecastData(currentModel, { lat, lon, step: 1 }),
			getPointForecastData(currentModel, { lat, lon, step: 1 })
		]);

		if (stale()) return;

		if (elevRes.status === 'fulfilled' && elevRes.value?.data != null) {
			elev = Math.round(elevRes.value.data);
		}

		if (meteoRes.status === 'fulfilled') {
			const d = meteoRes.value?.data;

			if (d) {
				header = d.header ?? null;
				celestial = d.celestial ?? null;

				const p = d.data && typeof d.data === 'object' && !Array.isArray(d.data)
				? d.data
				: d;

				if (Array.isArray(p.hours)) ts = p.hours.map(h => typeof h === 'number' ? h : new Date(h).getTime()); else if (Array.isArray(p.ts)) ts = p.ts;
				if (ts && Object.keys(p).some(k => k.startsWith('wind_u-'))) payload = { ...p };
			}
		} else {
			const e = meteoRes.reason;
			errMsg = `Failed: ${e?.message || e}`;
		}

		if (payload && ts) {
			if (pointRes.status === 'fulfilled') {
				const gp = pointRes.value?.data?.data;
				const gustArr = gp?.windGust ?? gp?.gust;
				const gustTs = gp?.ts;

				if (Array.isArray(gustArr) && Array.isArray(gustTs)) {
					const byTs = new Map();
					gustTs.forEach((t, i) => byTs.set(t, gustArr[i]));
					payload['gust-surface'] = ts.map(t => byTs.get(t) ?? NaN);
				}
			}

			if (celestial) {
				if (typeof celestial.TZoffsetMin === 'number') $$invalidate(36, tzOffsetMin = celestial.TZoffsetMin);
				if (typeof celestial.sunriseTs === 'number') $$invalidate(37, sunriseFrac = locHourFrac(celestial.sunriseTs));
				if (typeof celestial.sunsetTs === 'number') $$invalidate(38, sunsetFrac = locHourFrac(celestial.sunsetTs));
			}

			$$invalidate(3, elevation = elev ?? (header?.elevation != null
			? Math.round(header.elevation)
			: null));

			modelSurfaceGh = typeof header?.modelElevation === 'number'
			? header.modelElevation
			: typeof header?.elevation === 'number'
				? header.elevation
				: elevation;

			tsIndex = new Map(ts.map((t, i) => [t, i]));
			$$invalidate(34, windData = payload);
			$$invalidate(35, timestamps = ts);
		} else {
			$$invalidate(2, error = errMsg || 'No data');
		}

		$$invalidate(1, loading = false);
		showLaunchLevel();
	}

	const markerIcon = L.divIcon({
		className: '',
		html: '<div style="width:14px;height:14px;border-radius:50%;background:#ffd54f;' + 'border:3px solid #14192a;box-shadow:0 0 0 2px #ffd54f,0 2px 6px rgba(0,0,0,.6)"></div>',
		iconSize: [20, 20],
		iconAnchor: [10, 10]
	});

	function setLocation(ll) {
		$$invalidate(0, selectedLat = ll.lat);
		$$invalidate(11, selectedLon = ll.lon);
		if (marker) marker.setLatLng([ll.lat, ll.lon]); else marker = L.marker([ll.lat, ll.lon], { icon: markerIcon }).addTo(map);
		setUrl(name, { lat: String(ll.lat), lon: String(ll.lon) });
		loadForecast(ll.lat, ll.lon);
	}

	const onopen = p => {
		if (p?.lat && p?.lon) {
			const lat = typeof p.lat === 'string' ? parseFloat(p.lat) : p.lat;
			const lon = typeof p.lon === 'string' ? parseFloat(p.lon) : p.lon;
			if (!isNaN(lat) && !isNaN(lon)) setLocation({ lat, lon });
		}
	};

	function onMapClick(ll) {
		$$invalidate(13, selectedFavIndex = -1);
		$$invalidate(39, selectedDate = '');
		setLocation(ll);
	}

	onMount(() => {
		singleclick.on(name, onMapClick);
		loadWindyFavorites();
	});

	onDestroy(() => {
		singleclick.off(name, onMapClick);

		if (marker) {
			marker.remove();
			marker = null;
		}
	});

	const click_handler = () => bcast.emit('rqstClose', name);
	const click_handler_1 = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_2 = () => showDay(dayIndex - 1);
	const click_handler_3 = () => showDay(dayIndex + 1);
	const click_handler_4 = () => bcast.emit('rqstClose', name);

	function div1_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cardEl = $$value;
			$$invalidate(16, cardEl);
		});
	}

	const change_handler = e => switchModel(e.currentTarget.value);

	function select1_change_handler() {
		maxAltitude = select_value(this);
		$$invalidate(4, maxAltitude);
		$$invalidate(23, altOptions);
	}

	function select2_change_handler() {
		windUnit = select_value(this);
		$$invalidate(5, windUnit);
		$$invalidate(25, unitOptions);
	}

	const click_handler_5 = i => selectFav(i);

	function section_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			rootEl = $$value;
			$$invalidate(15, rootEl);
		});
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[1] & /*windData, timestamps*/ 24) {
			$$invalidate(7, dataReady = windData !== null && timestamps.length > 0);
		}

		if ($$self.$$.dirty[0] & /*selectedLat, loading, error, dataReady*/ 135) {
			$$invalidate(19, showsTable = selectedLat !== null && !loading && !error && dataReady);
		}

		if ($$self.$$.dirty[0] & /*windUnit*/ 32) {
			$$invalidate(18, unitLabel = (unitOptions.find(u => u.key === windUnit) || unitOptions[0]).label);
		}

		if ($$self.$$.dirty[1] & /*sunriseFrac*/ 64) {
			$$invalidate(43, sunriseHour = Math.floor(sunriseFrac));
		}

		if ($$self.$$.dirty[1] & /*sunsetFrac*/ 128) {
			$$invalidate(42, sunsetHour = Math.floor(sunsetFrac));
		}

		if ($$self.$$.dirty[1] & /*timestamps, tzOffsetMin, sunriseHour, sunsetHour*/ 6192) {
			$$invalidate(41, timeline = buildTimeline(timestamps, tzOffsetMin, sunriseHour, sunsetHour));
		}

		if ($$self.$$.dirty[1] & /*timeline*/ 1024) {
			$$invalidate(8, dayGroups = timeline.days);
		}

		if ($$self.$$.dirty[0] & /*dayGroups*/ 256 | $$self.$$.dirty[1] & /*selectedDate*/ 256) {
			$$invalidate(10, dayIndex = Math.max(0, dayGroups.findIndex(d => selectedDate
			? d.date === selectedDate
			: d.relative === 'today')));
		}

		if ($$self.$$.dirty[0] & /*dayGroups, dayIndex*/ 1280) {
			$$invalidate(9, day = dayGroups.length ? dayGroups[dayIndex] : null);
		}

		if ($$self.$$.dirty[0] & /*day*/ 512 | $$self.$$.dirty[1] & /*timeline*/ 1024) {
			$$invalidate(6, columns = day
			? timeline.columns.slice(day.start, day.start + day.cols)
			: []);
		}

		if ($$self.$$.dirty[0] & /*maxAltitude*/ 16) {
			(showLaunchLevel());
		}

		if ($$self.$$.dirty[0] & /*elevation, maxAltitude*/ 24) {
			$$invalidate(40, altitudeRows = (() => {
				const bottomAmsl = Math.ceil((elevation ?? 0) / 100) * 100;
				const rows = [];

				for (let amsl = Math.max(maxAltitude, bottomAmsl); amsl >= bottomAmsl; amsl -= 100) {
					rows.push({ amsl, isLaunch: amsl === bottomAmsl });
				}

				return rows;
			})());
		}

		if ($$self.$$.dirty[0] & /*dataReady, columns*/ 192 | $$self.$$.dirty[1] & /*altitudeRows*/ 512) {
			$$invalidate(17, grid = dataReady ? buildGrid(columns, altitudeRows) : []);
		}
	};

	return [
		selectedLat,
		loading,
		error,
		elevation,
		maxAltitude,
		windUnit,
		columns,
		dataReady,
		dayGroups,
		day,
		dayIndex,
		selectedLon,
		currentModel,
		selectedFavIndex,
		favLocations,
		rootEl,
		cardEl,
		grid,
		unitLabel,
		showsTable,
		name,
		title,
		version,
		altOptions,
		modelOptions,
		unitOptions,
		scaleTicks,
		showDay,
		windRgb,
		scaleGradient,
		fmtSpd,
		switchModel,
		selectFav,
		onopen,
		windData,
		timestamps,
		tzOffsetMin,
		sunriseFrac,
		sunsetFrac,
		selectedDate,
		altitudeRows,
		timeline,
		sunsetHour,
		sunriseHour,
		click_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		div1_binding,
		change_handler,
		select1_change_handler,
		select2_change_handler,
		click_handler_5,
		section_binding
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
