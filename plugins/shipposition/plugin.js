const __pluginConfig =  {
  "name": "windy-plugin-shipposition",
  "version": "3.0.2",
  "icon": "🛰️",
  "title": "Ship Position",
  "description": "Ship Position",
  "author": "Yann Kerherve (ENSM)",
  "repository": "https://github.com/YannKerherve/Ship-position",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "routerPath": "/my-plugin",
  "built": 1772315487757,
  "builtReadable": "2026-02-28T21:51:27.757Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { getLatLonInterpolator } from '@windy/interpolator';
const { getLatLonInterpolator } = W.interpolator;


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

/* src/plugin.svelte generated by Svelte v4.2.19 */

function add_css(target) {
	append_styles(target, "svelte-16a4bbp", ".plugin-mini.svelte-16a4bbp.svelte-16a4bbp{display:flex;align-items:center;justify-content:space-between;color:white;padding:0px 0px;border-radius:8px;font-size:14px;line-height:1.2;margin:2px 0;width:100%;box-sizing:border-box}.plugin-mini-content.svelte-16a4bbp.svelte-16a4bbp{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.left-panel.svelte-16a4bbp.svelte-16a4bbp{position:fixed;top:60px;left:12px;width:360px;height:calc(100vh - 100px);background:#0b1c48;color:white;z-index:999;box-shadow:3px 0 15px rgba(0,0,0,0.4);border-radius:8px;padding:10px;box-sizing:border-box;overflow:hidden}.left-header.svelte-16a4bbp.svelte-16a4bbp{display:flex;justify-content:space-between;align-items:center;padding:12px;background:rgba(0,0,0,0.2);font-size:14px}.content.svelte-16a4bbp.svelte-16a4bbp{padding:10px;display:grid;grid-template-columns:1fr 1fr;gap:10px}.tile.svelte-16a4bbp.svelte-16a4bbp{background:rgba(255,255,255,0.05);border-radius:8px;padding:10px;position:relative}.tile.full.svelte-16a4bbp.svelte-16a4bbp{grid-column:span 2}.button.full.svelte-16a4bbp.svelte-16a4bbp{grid-column:span 2}.tile.half.svelte-16a4bbp.svelte-16a4bbp{grid-column:span 1}.tile__title.svelte-16a4bbp.svelte-16a4bbp{font-size:12px;opacity:0.6;margin-bottom:6px}.tile__row.svelte-16a4bbp.svelte-16a4bbp{display:flex;align-items:center;gap:10px}.tile__row.svelte-16a4bbp .value.svelte-16a4bbp{font-weight:600}.tile.clickable.svelte-16a4bbp.svelte-16a4bbp{cursor:pointer}.tile.active.svelte-16a4bbp.svelte-16a4bbp{outline:1px solid rgba(255,255,255,0.15)}.status-dot.svelte-16a4bbp.svelte-16a4bbp{position:absolute;top:6px;right:6px;width:8px;height:8px;border-radius:50%}.status-ok.svelte-16a4bbp .status-dot.svelte-16a4bbp{background:#3ecf8e}.status-warn.svelte-16a4bbp .status-dot.svelte-16a4bbp{background:#f7b955}.status-bad.svelte-16a4bbp .status-dot.svelte-16a4bbp{background:#e5533d}.actions.svelte-16a4bbp.svelte-16a4bbp{display:flex;gap:6px;flex-wrap:wrap}.center.svelte-16a4bbp.svelte-16a4bbp{text-align:center}.value.svelte-16a4bbp.svelte-16a4bbp{font-weight:600}.sub.svelte-16a4bbp.svelte-16a4bbp{font-size:11px;opacity:0.7}.sensor.svelte-16a4bbp.svelte-16a4bbp{margin-left:auto;font-size:10px;opacity:0.4}.arrow.svelte-16a4bbp.svelte-16a4bbp{font-size:16px}.icon.svelte-16a4bbp.svelte-16a4bbp{font-size:18px}.select.svelte-16a4bbp.svelte-16a4bbp{margin-top:8px;width:100%}.footer.svelte-16a4bbp.svelte-16a4bbp{grid-column:span 2;text-align:center;font-size:11px;opacity:0.6}.history-panel.svelte-16a4bbp.svelte-16a4bbp{grid-column:span 2;margin-top:14px;padding:12px;background:rgba(255,255,255,0.05);border-radius:6px}.history-header.svelte-16a4bbp.svelte-16a4bbp{display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-bottom:8px}.history-chart.svelte-16a4bbp.svelte-16a4bbp{height:140px;background:rgba(255,255,255,0.08);border-radius:4px}.history-legend.svelte-16a4bbp.svelte-16a4bbp{display:flex;gap:14px;font-size:11px;opacity:0.7;margin-top:6px}.legend.sensor.svelte-16a4bbp.svelte-16a4bbp{color:#3ecf8e}.legend.model.svelte-16a4bbp.svelte-16a4bbp{color:#f7b955}.empty-chart.svelte-16a4bbp.svelte-16a4bbp{height:100%;display:flex;align-items:center;justify-content:center;font-size:11px;opacity:0.5}.history-chart.svelte-16a4bbp svg.svelte-16a4bbp{width:100%;height:140px}.grid.svelte-16a4bbp.svelte-16a4bbp{stroke:rgba(255,255,255,0.15);stroke-width:0.5}.curve.svelte-16a4bbp.svelte-16a4bbp{fill:none;stroke-width:1.5}.curve.sensor.svelte-16a4bbp.svelte-16a4bbp{stroke:#3ecf8e}.curve.model.svelte-16a4bbp.svelte-16a4bbp{stroke:#f7b955;stroke-dasharray:4 3}");
}

// (1242:0) {#if expanded}
function create_if_block(ctx) {
	let div68;
	let div0;
	let strong0;
	let t0;
	let t1;
	let button;
	let t3;
	let section;
	let div67;
	let div2;
	let div1;
	let t5;
	let nav;
	let a0;
	let t6;
	let a0_class_value;
	let t7;
	let a1;
	let t8;
	let a1_class_value;
	let t9;
	let t10;
	let t11;
	let div6;
	let div3;
	let t13;
	let div4;
	let t14_value = (/*followShip*/ ctx[8] ? 'Stop follow' : 'Follow ship') + "";
	let t14;
	let div4_class_value;
	let t15;
	let div5;
	let t16_value = (/*showAIS*/ ctx[2] ? 'Hide AIS' : 'Show AIS') + "";
	let t16;
	let t17;
	let div7;
	let strong1;
	let t19;
	let t20_value = (/*latitude*/ ctx[9] ?? '--') + "";
	let t20;
	let t21;
	let strong2;
	let t23;
	let t24_value = (/*longitude*/ ctx[10] ?? '--') + "";
	let t24;
	let t25;
	let t26;
	let div11;
	let div8;
	let t28;
	let div10;
	let span0;
	let show_if;
	let t29;
	let div9;

	let t30_value = (/*autoFetchEnabled*/ ctx[38]
	? '⏹ Stop auto'
	: '▶ Start auto') + "";

	let t30;
	let div9_class_value;
	let t31;
	let t32;
	let div17;
	let div12;
	let t34;
	let div16;
	let span1;
	let t36;
	let div15;
	let div13;
	let t37;
	let t38;
	let div14;
	let t39;
	let t40;
	let t41;
	let t42;
	let div23;
	let span2;
	let t43;
	let div18;
	let t45;
	let div20;
	let span3;
	let t46;
	let t47;
	let div19;
	let t48;
	let t49;
	let t50;
	let span4;
	let t52;
	let div22;
	let span5;
	let t53;
	let t54;
	let div21;
	let t55;
	let t56;
	let t57;
	let span6;
	let t59;
	let div27;
	let div24;
	let t61;
	let div26;
	let span7;
	let t62;
	let t63;
	let div25;
	let t64;
	let t65;
	let t66;
	let span8;
	let t68;
	let div31;
	let div28;
	let t70;
	let div30;
	let span9;
	let t71;
	let t72;
	let div29;
	let t73;
	let t74;
	let t75;
	let span10;
	let t77;
	let div41;
	let span11;
	let t78;
	let div32;
	let t80;
	let div36;
	let span12;
	let t81;
	let t82;
	let div35;
	let div33;
	let t83;
	let t84;
	let t85;
	let div34;
	let t86;
	let t87;
	let t88;
	let span13;
	let t90;
	let div40;
	let span14;
	let t91;
	let t92;
	let div39;
	let div37;
	let t93;
	let t94;
	let t95;
	let div38;
	let t96;
	let t97;
	let t98;
	let span15;
	let t100;
	let div47;
	let span16;
	let t101;
	let div42;
	let t103;
	let div44;
	let span17;
	let t104;
	let t105;
	let div43;
	let t106;
	let t107;
	let t108;
	let span18;
	let t110;
	let div46;
	let span19;
	let t111;
	let t112;
	let div45;
	let t113;
	let t114;
	let t115;
	let span20;
	let t117;
	let div53;
	let span21;
	let t118;
	let div48;
	let t120;
	let div50;
	let span22;
	let t122;
	let div49;
	let t123;
	let t124;
	let t125;
	let span23;
	let t127;
	let div52;
	let span24;
	let t129;
	let div51;
	let t130;
	let t131;
	let t132;
	let span25;
	let t134;
	let div59;
	let span26;
	let t135;
	let div54;
	let t137;
	let div56;
	let span27;
	let t139;
	let div55;
	let t140;
	let t141;
	let t142;
	let span28;
	let t144;
	let div58;
	let span29;
	let t146;
	let div57;
	let t147;
	let t148;
	let t149;
	let span30;
	let t151;
	let div65;
	let span31;
	let t152;
	let div60;
	let t154;
	let div62;
	let span32;
	let t156;
	let div61;
	let t157;
	let t158;
	let t159;
	let span33;
	let t161;
	let div64;
	let span34;
	let t163;
	let div63;
	let t164;
	let t165;
	let t166;
	let span35;
	let t168;
	let t169;
	let div66;
	let t171;
	let p;
	let mounted;
	let dispose;
	let if_block0 = /*connectionType*/ ctx[3] === 'COM' && create_if_block_8(ctx);
	let if_block1 = /*connectionType*/ ctx[3] === 'COM' && create_if_block_7(ctx);

	function select_block_type(ctx, dirty) {
		if (!/*autoFetchEnabled*/ ctx[38]) return create_if_block_4;
		if (/*isFetchingModel*/ ctx[37]) return create_if_block_5;
		if (show_if == null) show_if = !!/*isUserIdle*/ ctx[52]();
		if (show_if) return create_if_block_6;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block2 = current_block_type(ctx);
	let if_block3 = /*lastModelFetch*/ ctx[36] > 0 && create_if_block_3(ctx);
	let if_block4 = /*expandedTile*/ ctx[1] && create_if_block_1(ctx);

	return {
		c() {
			div68 = element("div");
			div0 = element("div");
			strong0 = element("strong");
			t0 = text(/*title*/ ctx[0]);
			t1 = space();
			button = element("button");
			button.textContent = "✕";
			t3 = space();
			section = element("section");
			div67 = element("div");
			div2 = element("div");
			div1 = element("div");
			div1.textContent = "Connection";
			t5 = space();
			nav = element("nav");
			a0 = element("a");
			t6 = text("TCP");
			t7 = space();
			a1 = element("a");
			t8 = text("COM");
			t9 = space();
			if (if_block0) if_block0.c();
			t10 = space();
			if (if_block1) if_block1.c();
			t11 = space();
			div6 = element("div");
			div3 = element("div");
			div3.textContent = "Center ship";
			t13 = space();
			div4 = element("div");
			t14 = text(t14_value);
			t15 = space();
			div5 = element("div");
			t16 = text(t16_value);
			t17 = space();
			div7 = element("div");
			strong1 = element("strong");
			strong1.textContent = "LAT";
			t19 = space();
			t20 = text(t20_value);
			t21 = text("°  | \n      ");
			strong2 = element("strong");
			strong2.textContent = "LON";
			t23 = space();
			t24 = text(t24_value);
			t25 = text("°");
			t26 = space();
			div11 = element("div");
			div8 = element("div");
			div8.textContent = "Model data";
			t28 = space();
			div10 = element("div");
			span0 = element("span");
			if_block2.c();
			t29 = space();
			div9 = element("div");
			t30 = text(t30_value);
			t31 = space();
			if (if_block3) if_block3.c();
			t32 = space();
			div17 = element("div");
			div12 = element("div");
			div12.textContent = "Sky & visibility";
			t34 = space();
			div16 = element("div");
			span1 = element("span");
			span1.textContent = "☁️";
			t36 = space();
			div15 = element("div");
			div13 = element("div");
			t37 = text(/*cloudsInfo*/ ctx[11]);
			t38 = space();
			div14 = element("div");
			t39 = text("Visibility: ");
			t40 = text(/*visibility*/ ctx[12]);
			t41 = text(" Nm");
			t42 = space();
			div23 = element("div");
			span2 = element("span");
			t43 = space();
			div18 = element("div");
			div18.textContent = "Current";
			t45 = space();
			div20 = element("div");
			span3 = element("span");
			t46 = text("↑");
			t47 = space();
			div19 = element("div");
			t48 = text(/*currentSpeed*/ ctx[14]);
			t49 = text(" kt");
			t50 = space();
			span4 = element("span");
			span4.textContent = "Calculated";
			t52 = space();
			div22 = element("div");
			span5 = element("span");
			t53 = text("↑");
			t54 = space();
			div21 = element("div");
			t55 = text(/*currentSpeedModel*/ ctx[16]);
			t56 = text(" kt");
			t57 = space();
			span6 = element("span");
			span6.textContent = "Model";
			t59 = space();
			div27 = element("div");
			div24 = element("div");
			div24.textContent = "Waves";
			t61 = space();
			div26 = element("div");
			span7 = element("span");
			t62 = text("↑");
			t63 = space();
			div25 = element("div");
			t64 = text(/*wavesHeight*/ ctx[18]);
			t65 = text(" m");
			t66 = space();
			span8 = element("span");
			span8.textContent = `${/*sensor*/ ctx[47].waves}`;
			t68 = space();
			div31 = element("div");
			div28 = element("div");
			div28.textContent = "Swell";
			t70 = space();
			div30 = element("div");
			span9 = element("span");
			t71 = text("↑");
			t72 = space();
			div29 = element("div");
			t73 = text(/*swellHeight*/ ctx[20]);
			t74 = text(" m");
			t75 = space();
			span10 = element("span");
			span10.textContent = `${/*sensor*/ ctx[47].swell}`;
			t77 = space();
			div41 = element("div");
			span11 = element("span");
			t78 = space();
			div32 = element("div");
			div32.textContent = "Wind";
			t80 = space();
			div36 = element("div");
			span12 = element("span");
			t81 = text("↑");
			t82 = space();
			div35 = element("div");
			div33 = element("div");
			t83 = text(/*windSpeed*/ ctx[22]);
			t84 = text(" kt");
			t85 = space();
			div34 = element("div");
			t86 = text("Beaufort ");
			t87 = text(/*beaufort*/ ctx[23]);
			t88 = space();
			span13 = element("span");
			span13.textContent = `${/*sensor*/ ctx[47].wind}`;
			t90 = space();
			div40 = element("div");
			span14 = element("span");
			t91 = text("↑");
			t92 = space();
			div39 = element("div");
			div37 = element("div");
			t93 = text(/*windSpeedmodele*/ ctx[24]);
			t94 = text(" kt");
			t95 = space();
			div38 = element("div");
			t96 = text("Beaufort ");
			t97 = text(/*beaufortmodele*/ ctx[25]);
			t98 = space();
			span15 = element("span");
			span15.textContent = "Model";
			t100 = space();
			div47 = element("div");
			span16 = element("span");
			t101 = space();
			div42 = element("div");
			div42.textContent = "Gusts";
			t103 = space();
			div44 = element("div");
			span17 = element("span");
			t104 = text("↑");
			t105 = space();
			div43 = element("div");
			t106 = text(/*gustsSpeed*/ ctx[27]);
			t107 = text(" kt");
			t108 = space();
			span18 = element("span");
			span18.textContent = `${/*sensor*/ ctx[47].gusts}`;
			t110 = space();
			div46 = element("div");
			span19 = element("span");
			t111 = text("↑");
			t112 = space();
			div45 = element("div");
			t113 = text(/*gustsSpeedmodele*/ ctx[29]);
			t114 = text(" kt");
			t115 = space();
			span20 = element("span");
			span20.textContent = "Model";
			t117 = space();
			div53 = element("div");
			span21 = element("span");
			t118 = space();
			div48 = element("div");
			div48.textContent = "Air";
			t120 = space();
			div50 = element("div");
			span22 = element("span");
			span22.textContent = "🌡️";
			t122 = space();
			div49 = element("div");
			t123 = text(/*airTemp*/ ctx[30]);
			t124 = text(" °C");
			t125 = space();
			span23 = element("span");
			span23.textContent = `${/*sensor*/ ctx[47].air}`;
			t127 = space();
			div52 = element("div");
			span24 = element("span");
			span24.textContent = "🌡️";
			t129 = space();
			div51 = element("div");
			t130 = text(/*airTempmodele*/ ctx[33]);
			t131 = text(" °C");
			t132 = space();
			span25 = element("span");
			span25.textContent = "Model";
			t134 = space();
			div59 = element("div");
			span26 = element("span");
			t135 = space();
			div54 = element("div");
			div54.textContent = "Sea";
			t137 = space();
			div56 = element("div");
			span27 = element("span");
			span27.textContent = "💧";
			t139 = space();
			div55 = element("div");
			t140 = text(/*seaTemp*/ ctx[31]);
			t141 = text(" °C");
			t142 = space();
			span28 = element("span");
			span28.textContent = `${/*sensor*/ ctx[47].sea}`;
			t144 = space();
			div58 = element("div");
			span29 = element("span");
			span29.textContent = "💧";
			t146 = space();
			div57 = element("div");
			t147 = text(/*seaTempmodele*/ ctx[34]);
			t148 = text(" °C");
			t149 = space();
			span30 = element("span");
			span30.textContent = "Model";
			t151 = space();
			div65 = element("div");
			span31 = element("span");
			t152 = space();
			div60 = element("div");
			div60.textContent = "Pressure";
			t154 = space();
			div62 = element("div");
			span32 = element("span");
			span32.textContent = "🌀";
			t156 = space();
			div61 = element("div");
			t157 = text(/*pressure*/ ctx[32]);
			t158 = text(" hPa");
			t159 = space();
			span33 = element("span");
			span33.textContent = `${/*sensor*/ ctx[47].pressure}`;
			t161 = space();
			div64 = element("div");
			span34 = element("span");
			span34.textContent = "🌀";
			t163 = space();
			div63 = element("div");
			t164 = text(/*pressuremodele*/ ctx[35]);
			t165 = text(" hPa");
			t166 = space();
			span35 = element("span");
			span35.textContent = "Model";
			t168 = space();
			if (if_block4) if_block4.c();
			t169 = space();
			div66 = element("div");
			div66.textContent = "🚀 Get started tutorial";
			t171 = space();
			p = element("p");
			p.innerHTML = `A plugin by <a href="https://yannkerherve.github.io/position-plugin/contact.html"><strong>Yann Kerhervé</strong></a> <a href="https://supmaritime.fr">(ENSM)</a>`;
			attr(div0, "class", "left-header svelte-16a4bbp");
			attr(div1, "class", "tile__title svelte-16a4bbp");
			attr(a0, "class", a0_class_value = "switch__item " + (/*connectionType*/ ctx[3] === 'TCP' ? 'selected' : ''));
			attr(a1, "class", a1_class_value = "switch__item " + (/*connectionType*/ ctx[3] === 'COM' ? 'selected' : ''));
			attr(nav, "class", "switch switch--variant-red-light size-s");
			attr(div2, "class", "tile full svelte-16a4bbp");
			attr(div3, "class", "button size-s");
			attr(div4, "class", div4_class_value = "button size-s " + (/*followShip*/ ctx[8] ? 'button--variant-red' : ''));
			attr(div5, "class", "button size-s");
			attr(div6, "class", "tile full actions svelte-16a4bbp");
			attr(div7, "class", "tile full center svelte-16a4bbp");
			attr(div8, "class", "tile__title svelte-16a4bbp");
			set_style(span0, "font-size", "12px");
			set_style(span0, "opacity", "0.8");

			attr(div9, "class", div9_class_value = "button size-s " + (/*autoFetchEnabled*/ ctx[38]
			? 'button--variant-red'
			: ''));

			attr(div10, "class", "tile__row svelte-16a4bbp");
			set_style(div10, "justify-content", "space-between");
			set_style(div10, "align-items", "center");
			attr(div11, "class", "tile full svelte-16a4bbp");
			attr(div12, "class", "tile__title svelte-16a4bbp");
			attr(span1, "class", "icon svelte-16a4bbp");
			attr(div14, "class", "sub svelte-16a4bbp");
			attr(div16, "class", "tile__row svelte-16a4bbp");
			attr(div17, "class", "tile full svelte-16a4bbp");
			attr(span2, "class", "status-dot svelte-16a4bbp");
			attr(span2, "title", "Sensor matches the model");
			attr(div18, "class", "tile__title svelte-16a4bbp");
			attr(span3, "class", "arrow svelte-16a4bbp");
			set_style(span3, "transform", "rotate(" + /*currentDir*/ ctx[13] + "deg)");
			attr(div19, "class", "value svelte-16a4bbp");
			attr(span4, "class", "sensor svelte-16a4bbp");
			attr(div20, "class", "tile__row svelte-16a4bbp");
			attr(span5, "class", "arrow svelte-16a4bbp");
			set_style(span5, "transform", "rotate(" + /*currentDirModel*/ ctx[15] + "deg)");
			attr(div21, "class", "value svelte-16a4bbp");
			attr(span6, "class", "sensor svelte-16a4bbp");
			attr(div22, "class", "tile__row svelte-16a4bbp");
			attr(div23, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div23, "status-ok", /*statusCurrent*/ ctx[46] === 'ok');
			toggle_class(div23, "status-warn", /*statusCurrent*/ ctx[46] === 'warn');
			toggle_class(div23, "status-bad", /*statusCurrent*/ ctx[46] === 'bad');
			toggle_class(div23, "active", /*expandedTile*/ ctx[1] === 'current');
			attr(div24, "class", "tile__title svelte-16a4bbp");
			attr(span7, "class", "arrow svelte-16a4bbp");
			set_style(span7, "transform", "rotate(" + /*wavesDir*/ ctx[17] + "deg)");
			attr(div25, "class", "value svelte-16a4bbp");
			attr(span8, "class", "sensor svelte-16a4bbp");
			attr(div26, "class", "tile__row svelte-16a4bbp");
			attr(div27, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div27, "active", /*expandedTile*/ ctx[1] === 'waves');
			attr(div28, "class", "tile__title svelte-16a4bbp");
			attr(span9, "class", "arrow svelte-16a4bbp");
			set_style(span9, "transform", "rotate(" + /*swellDir*/ ctx[19] + "deg)");
			attr(div29, "class", "value svelte-16a4bbp");
			attr(span10, "class", "sensor svelte-16a4bbp");
			attr(div30, "class", "tile__row svelte-16a4bbp");
			attr(div31, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div31, "active", /*expandedTile*/ ctx[1] === 'swell');
			attr(span11, "class", "status-dot svelte-16a4bbp");
			attr(span11, "title", "Sensor matches the model");
			attr(div32, "class", "tile__title svelte-16a4bbp");
			attr(span12, "class", "arrow svelte-16a4bbp");
			set_style(span12, "transform", "rotate(" + /*windDir*/ ctx[21] + "deg)");
			attr(div33, "class", "value svelte-16a4bbp");
			attr(div34, "class", "sub svelte-16a4bbp");
			attr(span13, "class", "sensor svelte-16a4bbp");
			attr(div36, "class", "tile__row svelte-16a4bbp");
			attr(span14, "class", "arrow svelte-16a4bbp");
			set_style(span14, "transform", "rotate(" + /*windDir*/ ctx[21] + "deg)");
			attr(div37, "class", "value svelte-16a4bbp");
			attr(div38, "class", "sub svelte-16a4bbp");
			attr(span15, "class", "sensor svelte-16a4bbp");
			attr(div40, "class", "tile__row svelte-16a4bbp");
			attr(div41, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div41, "status-ok", /*statusWind*/ ctx[41] === 'ok');
			toggle_class(div41, "status-warn", /*statusWind*/ ctx[41] === 'warn');
			toggle_class(div41, "status-bad", /*statusWind*/ ctx[41] === 'bad');
			toggle_class(div41, "active", /*expandedTile*/ ctx[1] === 'wind');
			attr(span16, "class", "status-dot svelte-16a4bbp");
			attr(span16, "title", "Sensor matches the model");
			attr(div42, "class", "tile__title svelte-16a4bbp");
			attr(span17, "class", "arrow svelte-16a4bbp");
			set_style(span17, "transform", "rotate(" + /*gustsDir*/ ctx[26] + "deg)");
			attr(div43, "class", "value svelte-16a4bbp");
			attr(span18, "class", "sensor svelte-16a4bbp");
			attr(div44, "class", "tile__row svelte-16a4bbp");
			attr(span19, "class", "arrow svelte-16a4bbp");
			set_style(span19, "transform", "rotate(" + /*gustsDirmodele*/ ctx[28] + "deg)");
			attr(div45, "class", "value svelte-16a4bbp");
			attr(span20, "class", "sensor svelte-16a4bbp");
			attr(div46, "class", "tile__row svelte-16a4bbp");
			attr(div47, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div47, "status-ok", /*statusGusts*/ ctx[42] === 'ok');
			toggle_class(div47, "status-warn", /*statusGusts*/ ctx[42] === 'warn');
			toggle_class(div47, "status-bad", /*statusGusts*/ ctx[42] === 'bad');
			toggle_class(div47, "active", /*expandedTile*/ ctx[1] === 'gust');
			attr(span21, "class", "status-dot svelte-16a4bbp");
			attr(span21, "title", "Sensor matches the model");
			attr(div48, "class", "tile__title svelte-16a4bbp");
			attr(span22, "class", "icon svelte-16a4bbp");
			attr(div49, "class", "value svelte-16a4bbp");
			attr(span23, "class", "sensor svelte-16a4bbp");
			attr(div50, "class", "tile__row svelte-16a4bbp");
			attr(span24, "class", "icon opacity svelte-16a4bbp");
			attr(div51, "class", "value opacity svelte-16a4bbp");
			attr(span25, "class", "sensor svelte-16a4bbp");
			attr(div52, "class", "tile__row svelte-16a4bbp");
			attr(div53, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div53, "status-ok", /*statusAir*/ ctx[43] === 'ok');
			toggle_class(div53, "status-warn", /*statusAir*/ ctx[43] === 'warn');
			toggle_class(div53, "status-bad", /*statusAir*/ ctx[43] === 'bad');
			toggle_class(div53, "active", /*expandedTile*/ ctx[1] === 'air');
			attr(span26, "class", "status-dot svelte-16a4bbp");
			attr(span26, "title", "Sensor matches the model");
			attr(div54, "class", "tile__title svelte-16a4bbp");
			attr(span27, "class", "icon svelte-16a4bbp");
			attr(div55, "class", "value svelte-16a4bbp");
			attr(span28, "class", "sensor svelte-16a4bbp");
			attr(div56, "class", "tile__row svelte-16a4bbp");
			attr(span29, "class", "icon svelte-16a4bbp");
			attr(div57, "class", "value svelte-16a4bbp");
			attr(span30, "class", "sensor svelte-16a4bbp");
			attr(div58, "class", "tile__row svelte-16a4bbp");
			attr(div59, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div59, "status-ok", /*statusSea*/ ctx[44] === 'ok');
			toggle_class(div59, "status-warn", /*statusSea*/ ctx[44] === 'warn');
			toggle_class(div59, "status-bad", /*statusSea*/ ctx[44] === 'bad');
			toggle_class(div59, "active", /*expandedTile*/ ctx[1] === 'sea');
			attr(span31, "class", "status-dot svelte-16a4bbp");
			attr(span31, "title", "Sensor matches the model");
			attr(div60, "class", "tile__title svelte-16a4bbp");
			attr(span32, "class", "icon svelte-16a4bbp");
			attr(div61, "class", "value svelte-16a4bbp");
			attr(span33, "class", "sensor svelte-16a4bbp");
			attr(div62, "class", "tile__row svelte-16a4bbp");
			attr(span34, "class", "icon svelte-16a4bbp");
			attr(div63, "class", "value svelte-16a4bbp");
			attr(span35, "class", "sensor svelte-16a4bbp");
			attr(div64, "class", "tile__row svelte-16a4bbp");
			attr(div65, "class", "tile half clickable svelte-16a4bbp");
			toggle_class(div65, "status-ok", /*statusPressure*/ ctx[45] === 'ok');
			toggle_class(div65, "status-warn", /*statusPressure*/ ctx[45] === 'warn');
			toggle_class(div65, "status-bad", /*statusPressure*/ ctx[45] === 'bad');
			toggle_class(div65, "active", /*expandedTile*/ ctx[1] === 'pressure');
			attr(div66, "class", "button button--variant-red size-m full center svelte-16a4bbp");
			attr(p, "class", "footer svelte-16a4bbp");
			attr(div67, "class", "content svelte-16a4bbp");
			attr(section, "class", "plugin__content");
			attr(div68, "class", "left-panel svelte-16a4bbp");
		},
		m(target, anchor) {
			insert(target, div68, anchor);
			append(div68, div0);
			append(div0, strong0);
			append(strong0, t0);
			append(div0, t1);
			append(div0, button);
			append(div68, t3);
			append(div68, section);
			append(section, div67);
			append(div67, div2);
			append(div2, div1);
			append(div2, t5);
			append(div2, nav);
			append(nav, a0);
			append(a0, t6);
			append(nav, t7);
			append(nav, a1);
			append(a1, t8);
			append(div2, t9);
			if (if_block0) if_block0.m(div2, null);
			append(div2, t10);
			if (if_block1) if_block1.m(div2, null);
			append(div67, t11);
			append(div67, div6);
			append(div6, div3);
			append(div6, t13);
			append(div6, div4);
			append(div4, t14);
			append(div6, t15);
			append(div6, div5);
			append(div5, t16);
			append(div67, t17);
			append(div67, div7);
			append(div7, strong1);
			append(div7, t19);
			append(div7, t20);
			append(div7, t21);
			append(div7, strong2);
			append(div7, t23);
			append(div7, t24);
			append(div7, t25);
			append(div67, t26);
			append(div67, div11);
			append(div11, div8);
			append(div11, t28);
			append(div11, div10);
			append(div10, span0);
			if_block2.m(span0, null);
			append(div10, t29);
			append(div10, div9);
			append(div9, t30);
			append(div11, t31);
			if (if_block3) if_block3.m(div11, null);
			append(div67, t32);
			append(div67, div17);
			append(div17, div12);
			append(div17, t34);
			append(div17, div16);
			append(div16, span1);
			append(div16, t36);
			append(div16, div15);
			append(div15, div13);
			append(div13, t37);
			append(div15, t38);
			append(div15, div14);
			append(div14, t39);
			append(div14, t40);
			append(div14, t41);
			append(div67, t42);
			append(div67, div23);
			append(div23, span2);
			append(div23, t43);
			append(div23, div18);
			append(div23, t45);
			append(div23, div20);
			append(div20, span3);
			append(span3, t46);
			append(div20, t47);
			append(div20, div19);
			append(div19, t48);
			append(div19, t49);
			append(div20, t50);
			append(div20, span4);
			append(div23, t52);
			append(div23, div22);
			append(div22, span5);
			append(span5, t53);
			append(div22, t54);
			append(div22, div21);
			append(div21, t55);
			append(div21, t56);
			append(div22, t57);
			append(div22, span6);
			append(div67, t59);
			append(div67, div27);
			append(div27, div24);
			append(div27, t61);
			append(div27, div26);
			append(div26, span7);
			append(span7, t62);
			append(div26, t63);
			append(div26, div25);
			append(div25, t64);
			append(div25, t65);
			append(div26, t66);
			append(div26, span8);
			append(div67, t68);
			append(div67, div31);
			append(div31, div28);
			append(div31, t70);
			append(div31, div30);
			append(div30, span9);
			append(span9, t71);
			append(div30, t72);
			append(div30, div29);
			append(div29, t73);
			append(div29, t74);
			append(div30, t75);
			append(div30, span10);
			append(div67, t77);
			append(div67, div41);
			append(div41, span11);
			append(div41, t78);
			append(div41, div32);
			append(div41, t80);
			append(div41, div36);
			append(div36, span12);
			append(span12, t81);
			append(div36, t82);
			append(div36, div35);
			append(div35, div33);
			append(div33, t83);
			append(div33, t84);
			append(div35, t85);
			append(div35, div34);
			append(div34, t86);
			append(div34, t87);
			append(div36, t88);
			append(div36, span13);
			append(div41, t90);
			append(div41, div40);
			append(div40, span14);
			append(span14, t91);
			append(div40, t92);
			append(div40, div39);
			append(div39, div37);
			append(div37, t93);
			append(div37, t94);
			append(div39, t95);
			append(div39, div38);
			append(div38, t96);
			append(div38, t97);
			append(div40, t98);
			append(div40, span15);
			append(div67, t100);
			append(div67, div47);
			append(div47, span16);
			append(div47, t101);
			append(div47, div42);
			append(div47, t103);
			append(div47, div44);
			append(div44, span17);
			append(span17, t104);
			append(div44, t105);
			append(div44, div43);
			append(div43, t106);
			append(div43, t107);
			append(div44, t108);
			append(div44, span18);
			append(div47, t110);
			append(div47, div46);
			append(div46, span19);
			append(span19, t111);
			append(div46, t112);
			append(div46, div45);
			append(div45, t113);
			append(div45, t114);
			append(div46, t115);
			append(div46, span20);
			append(div67, t117);
			append(div67, div53);
			append(div53, span21);
			append(div53, t118);
			append(div53, div48);
			append(div53, t120);
			append(div53, div50);
			append(div50, span22);
			append(div50, t122);
			append(div50, div49);
			append(div49, t123);
			append(div49, t124);
			append(div50, t125);
			append(div50, span23);
			append(div53, t127);
			append(div53, div52);
			append(div52, span24);
			append(div52, t129);
			append(div52, div51);
			append(div51, t130);
			append(div51, t131);
			append(div52, t132);
			append(div52, span25);
			append(div67, t134);
			append(div67, div59);
			append(div59, span26);
			append(div59, t135);
			append(div59, div54);
			append(div59, t137);
			append(div59, div56);
			append(div56, span27);
			append(div56, t139);
			append(div56, div55);
			append(div55, t140);
			append(div55, t141);
			append(div56, t142);
			append(div56, span28);
			append(div59, t144);
			append(div59, div58);
			append(div58, span29);
			append(div58, t146);
			append(div58, div57);
			append(div57, t147);
			append(div57, t148);
			append(div58, t149);
			append(div58, span30);
			append(div67, t151);
			append(div67, div65);
			append(div65, span31);
			append(div65, t152);
			append(div65, div60);
			append(div65, t154);
			append(div65, div62);
			append(div62, span32);
			append(div62, t156);
			append(div62, div61);
			append(div61, t157);
			append(div61, t158);
			append(div62, t159);
			append(div62, span33);
			append(div65, t161);
			append(div65, div64);
			append(div64, span34);
			append(div64, t163);
			append(div64, div63);
			append(div63, t164);
			append(div63, t165);
			append(div64, t166);
			append(div64, span35);
			append(div67, t168);
			if (if_block4) if_block4.m(div67, null);
			append(div67, t169);
			append(div67, div66);
			append(div67, t171);
			append(div67, p);

			if (!mounted) {
				dispose = [
					listen(button, "click", /*toggle*/ ctx[54]),
					listen(a0, "click", /*click_handler*/ ctx[56]),
					listen(a1, "click", /*click_handler_1*/ ctx[57]),
					listen(div3, "click", /*centerShip*/ ctx[53]),
					listen(div4, "click", /*toggleFollowShip*/ ctx[51]),
					listen(div5, "click", /*click_handler_2*/ ctx[59]),
					listen(div9, "click", /*click_handler_3*/ ctx[60]),
					listen(div23, "click", /*click_handler_4*/ ctx[61]),
					listen(div27, "click", /*click_handler_5*/ ctx[62]),
					listen(div31, "click", /*click_handler_6*/ ctx[63]),
					listen(div41, "click", /*click_handler_7*/ ctx[64]),
					listen(div47, "click", /*click_handler_8*/ ctx[65]),
					listen(div53, "click", /*click_handler_9*/ ctx[66]),
					listen(div59, "click", /*click_handler_10*/ ctx[67]),
					listen(div65, "click", /*click_handler_11*/ ctx[68]),
					listen(div66, "click", openTutorial)
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*title*/ 1) set_data(t0, /*title*/ ctx[0]);

			if (dirty[0] & /*connectionType*/ 8 && a0_class_value !== (a0_class_value = "switch__item " + (/*connectionType*/ ctx[3] === 'TCP' ? 'selected' : ''))) {
				attr(a0, "class", a0_class_value);
			}

			if (dirty[0] & /*connectionType*/ 8 && a1_class_value !== (a1_class_value = "switch__item " + (/*connectionType*/ ctx[3] === 'COM' ? 'selected' : ''))) {
				attr(a1, "class", a1_class_value);
			}

			if (/*connectionType*/ ctx[3] === 'COM') {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_8(ctx);
					if_block0.c();
					if_block0.m(div2, t10);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*connectionType*/ ctx[3] === 'COM') {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_7(ctx);
					if_block1.c();
					if_block1.m(div2, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*followShip*/ 256 && t14_value !== (t14_value = (/*followShip*/ ctx[8] ? 'Stop follow' : 'Follow ship') + "")) set_data(t14, t14_value);

			if (dirty[0] & /*followShip*/ 256 && div4_class_value !== (div4_class_value = "button size-s " + (/*followShip*/ ctx[8] ? 'button--variant-red' : ''))) {
				attr(div4, "class", div4_class_value);
			}

			if (dirty[0] & /*showAIS*/ 4 && t16_value !== (t16_value = (/*showAIS*/ ctx[2] ? 'Hide AIS' : 'Show AIS') + "")) set_data(t16, t16_value);
			if (dirty[0] & /*latitude*/ 512 && t20_value !== (t20_value = (/*latitude*/ ctx[9] ?? '--') + "")) set_data(t20, t20_value);
			if (dirty[0] & /*longitude*/ 1024 && t24_value !== (t24_value = (/*longitude*/ ctx[10] ?? '--') + "")) set_data(t24, t24_value);

			if (current_block_type !== (current_block_type = select_block_type(ctx))) {
				if_block2.d(1);
				if_block2 = current_block_type(ctx);

				if (if_block2) {
					if_block2.c();
					if_block2.m(span0, null);
				}
			}

			if (dirty[1] & /*autoFetchEnabled*/ 128 && t30_value !== (t30_value = (/*autoFetchEnabled*/ ctx[38]
			? '⏹ Stop auto'
			: '▶ Start auto') + "")) set_data(t30, t30_value);

			if (dirty[1] & /*autoFetchEnabled*/ 128 && div9_class_value !== (div9_class_value = "button size-s " + (/*autoFetchEnabled*/ ctx[38]
			? 'button--variant-red'
			: ''))) {
				attr(div9, "class", div9_class_value);
			}

			if (/*lastModelFetch*/ ctx[36] > 0) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_3(ctx);
					if_block3.c();
					if_block3.m(div11, null);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty[0] & /*cloudsInfo*/ 2048) set_data(t37, /*cloudsInfo*/ ctx[11]);
			if (dirty[0] & /*visibility*/ 4096) set_data(t40, /*visibility*/ ctx[12]);

			if (dirty[0] & /*currentDir*/ 8192) {
				set_style(span3, "transform", "rotate(" + /*currentDir*/ ctx[13] + "deg)");
			}

			if (dirty[0] & /*currentSpeed*/ 16384) set_data(t48, /*currentSpeed*/ ctx[14]);

			if (dirty[0] & /*currentDirModel*/ 32768) {
				set_style(span5, "transform", "rotate(" + /*currentDirModel*/ ctx[15] + "deg)");
			}

			if (dirty[0] & /*currentSpeedModel*/ 65536) set_data(t55, /*currentSpeedModel*/ ctx[16]);

			if (dirty[1] & /*statusCurrent*/ 32768) {
				toggle_class(div23, "status-ok", /*statusCurrent*/ ctx[46] === 'ok');
			}

			if (dirty[1] & /*statusCurrent*/ 32768) {
				toggle_class(div23, "status-warn", /*statusCurrent*/ ctx[46] === 'warn');
			}

			if (dirty[1] & /*statusCurrent*/ 32768) {
				toggle_class(div23, "status-bad", /*statusCurrent*/ ctx[46] === 'bad');
			}

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div23, "active", /*expandedTile*/ ctx[1] === 'current');
			}

			if (dirty[0] & /*wavesDir*/ 131072) {
				set_style(span7, "transform", "rotate(" + /*wavesDir*/ ctx[17] + "deg)");
			}

			if (dirty[0] & /*wavesHeight*/ 262144) set_data(t64, /*wavesHeight*/ ctx[18]);

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div27, "active", /*expandedTile*/ ctx[1] === 'waves');
			}

			if (dirty[0] & /*swellDir*/ 524288) {
				set_style(span9, "transform", "rotate(" + /*swellDir*/ ctx[19] + "deg)");
			}

			if (dirty[0] & /*swellHeight*/ 1048576) set_data(t73, /*swellHeight*/ ctx[20]);

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div31, "active", /*expandedTile*/ ctx[1] === 'swell');
			}

			if (dirty[0] & /*windDir*/ 2097152) {
				set_style(span12, "transform", "rotate(" + /*windDir*/ ctx[21] + "deg)");
			}

			if (dirty[0] & /*windSpeed*/ 4194304) set_data(t83, /*windSpeed*/ ctx[22]);
			if (dirty[0] & /*beaufort*/ 8388608) set_data(t87, /*beaufort*/ ctx[23]);

			if (dirty[0] & /*windDir*/ 2097152) {
				set_style(span14, "transform", "rotate(" + /*windDir*/ ctx[21] + "deg)");
			}

			if (dirty[0] & /*windSpeedmodele*/ 16777216) set_data(t93, /*windSpeedmodele*/ ctx[24]);
			if (dirty[0] & /*beaufortmodele*/ 33554432) set_data(t97, /*beaufortmodele*/ ctx[25]);

			if (dirty[1] & /*statusWind*/ 1024) {
				toggle_class(div41, "status-ok", /*statusWind*/ ctx[41] === 'ok');
			}

			if (dirty[1] & /*statusWind*/ 1024) {
				toggle_class(div41, "status-warn", /*statusWind*/ ctx[41] === 'warn');
			}

			if (dirty[1] & /*statusWind*/ 1024) {
				toggle_class(div41, "status-bad", /*statusWind*/ ctx[41] === 'bad');
			}

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div41, "active", /*expandedTile*/ ctx[1] === 'wind');
			}

			if (dirty[0] & /*gustsDir*/ 67108864) {
				set_style(span17, "transform", "rotate(" + /*gustsDir*/ ctx[26] + "deg)");
			}

			if (dirty[0] & /*gustsSpeed*/ 134217728) set_data(t106, /*gustsSpeed*/ ctx[27]);

			if (dirty[0] & /*gustsDirmodele*/ 268435456) {
				set_style(span19, "transform", "rotate(" + /*gustsDirmodele*/ ctx[28] + "deg)");
			}

			if (dirty[0] & /*gustsSpeedmodele*/ 536870912) set_data(t113, /*gustsSpeedmodele*/ ctx[29]);

			if (dirty[1] & /*statusGusts*/ 2048) {
				toggle_class(div47, "status-ok", /*statusGusts*/ ctx[42] === 'ok');
			}

			if (dirty[1] & /*statusGusts*/ 2048) {
				toggle_class(div47, "status-warn", /*statusGusts*/ ctx[42] === 'warn');
			}

			if (dirty[1] & /*statusGusts*/ 2048) {
				toggle_class(div47, "status-bad", /*statusGusts*/ ctx[42] === 'bad');
			}

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div47, "active", /*expandedTile*/ ctx[1] === 'gust');
			}

			if (dirty[0] & /*airTemp*/ 1073741824) set_data(t123, /*airTemp*/ ctx[30]);
			if (dirty[1] & /*airTempmodele*/ 4) set_data(t130, /*airTempmodele*/ ctx[33]);

			if (dirty[1] & /*statusAir*/ 4096) {
				toggle_class(div53, "status-ok", /*statusAir*/ ctx[43] === 'ok');
			}

			if (dirty[1] & /*statusAir*/ 4096) {
				toggle_class(div53, "status-warn", /*statusAir*/ ctx[43] === 'warn');
			}

			if (dirty[1] & /*statusAir*/ 4096) {
				toggle_class(div53, "status-bad", /*statusAir*/ ctx[43] === 'bad');
			}

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div53, "active", /*expandedTile*/ ctx[1] === 'air');
			}

			if (dirty[1] & /*seaTemp*/ 1) set_data(t140, /*seaTemp*/ ctx[31]);
			if (dirty[1] & /*seaTempmodele*/ 8) set_data(t147, /*seaTempmodele*/ ctx[34]);

			if (dirty[1] & /*statusSea*/ 8192) {
				toggle_class(div59, "status-ok", /*statusSea*/ ctx[44] === 'ok');
			}

			if (dirty[1] & /*statusSea*/ 8192) {
				toggle_class(div59, "status-warn", /*statusSea*/ ctx[44] === 'warn');
			}

			if (dirty[1] & /*statusSea*/ 8192) {
				toggle_class(div59, "status-bad", /*statusSea*/ ctx[44] === 'bad');
			}

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div59, "active", /*expandedTile*/ ctx[1] === 'sea');
			}

			if (dirty[1] & /*pressure*/ 2) set_data(t157, /*pressure*/ ctx[32]);
			if (dirty[1] & /*pressuremodele*/ 16) set_data(t164, /*pressuremodele*/ ctx[35]);

			if (dirty[1] & /*statusPressure*/ 16384) {
				toggle_class(div65, "status-ok", /*statusPressure*/ ctx[45] === 'ok');
			}

			if (dirty[1] & /*statusPressure*/ 16384) {
				toggle_class(div65, "status-warn", /*statusPressure*/ ctx[45] === 'warn');
			}

			if (dirty[1] & /*statusPressure*/ 16384) {
				toggle_class(div65, "status-bad", /*statusPressure*/ ctx[45] === 'bad');
			}

			if (dirty[0] & /*expandedTile*/ 2) {
				toggle_class(div65, "active", /*expandedTile*/ ctx[1] === 'pressure');
			}

			if (/*expandedTile*/ ctx[1]) {
				if (if_block4) {
					if_block4.p(ctx, dirty);
				} else {
					if_block4 = create_if_block_1(ctx);
					if_block4.c();
					if_block4.m(div67, t169);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div68);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (1264:6) {#if connectionType === 'COM'}
function create_if_block_8(ctx) {
	let select;
	let option0;
	let option1;
	let option2;
	let option3;
	let mounted;
	let dispose;

	return {
		c() {
			select = element("select");
			option0 = element("option");
			option0.textContent = "4800 Bauds";
			option1 = element("option");
			option1.textContent = "9600 Bauds";
			option2 = element("option");
			option2.textContent = "38400 Bauds";
			option3 = element("option");
			option3.textContent = "115200 Bauds";
			option0.__value = 4800;
			set_input_value(option0, option0.__value);
			option1.__value = 9600;
			set_input_value(option1, option1.__value);
			option2.__value = 38400;
			set_input_value(option2, option2.__value);
			option3.__value = 115200;
			set_input_value(option3, option3.__value);
			attr(select, "class", "select svelte-16a4bbp");
			if (/*baudRate*/ ctx[4] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[58].call(select));
		},
		m(target, anchor) {
			insert(target, select, anchor);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			append(select, option3);
			select_option(select, /*baudRate*/ ctx[4], true);

			if (!mounted) {
				dispose = listen(select, "change", /*select_change_handler*/ ctx[58]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*baudRate*/ 16) {
				select_option(select, /*baudRate*/ ctx[4]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(select);
			}

			mounted = false;
			dispose();
		}
	};
}

// (1272:6) {#if connectionType === 'COM'}
function create_if_block_7(ctx) {
	let div0;
	let t1;
	let div1;
	let mounted;
	let dispose;

	return {
		c() {
			div0 = element("div");
			div0.textContent = "Connect COM";
			t1 = space();
			div1 = element("div");
			div1.textContent = "Disconnect COM";
			attr(div0, "class", "button size-s");
			attr(div1, "class", "button size-s");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, div1, anchor);

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*connectCOM*/ ctx[48]),
					listen(div1, "click", /*stopCOM*/ ctx[49])
				];

				mounted = true;
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(div1);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (1310:6) {:else}
function create_else_block_1(ctx) {
	let t;

	return {
		c() {
			t = text("💤 Waiting for idle (60s)");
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

// (1308:29) 
function create_if_block_6(ctx) {
	let t;

	return {
		c() {
			t = text("✅ Ready — fetches when idle");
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

// (1306:32) 
function create_if_block_5(ctx) {
	let t;

	return {
		c() {
			t = text("⏳ Fetching...");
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

// (1304:6) {#if !autoFetchEnabled}
function create_if_block_4(ctx) {
	let t;

	return {
		c() {
			t = text("⏸ Auto-fetch disabled");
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

// (1326:2) {#if lastModelFetch > 0}
function create_if_block_3(ctx) {
	let div;
	let t0;
	let t1_value = new Date(/*lastModelFetch*/ ctx[36]).toLocaleTimeString() + "";
	let t1;

	return {
		c() {
			div = element("div");
			t0 = text("Last update: ");
			t1 = text(t1_value);
			attr(div, "class", "sub svelte-16a4bbp");
			set_style(div, "margin-top", "6px");
			set_style(div, "opacity", "0.5");
			set_style(div, "font-size", "10px");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[1] & /*lastModelFetch*/ 32 && t1_value !== (t1_value = new Date(/*lastModelFetch*/ ctx[36]).toLocaleTimeString() + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (1520:0) {#if expandedTile}
function create_if_block_1(ctx) {
	let div3;
	let div0;
	let strong;
	let t1;
	let button;
	let t3;
	let div1;
	let t4;
	let div2;
	let mounted;
	let dispose;

	function select_block_type_1(ctx, dirty) {
		if (/*activeHistory*/ ctx[5].length === 0) return create_if_block_2;
		return create_else_block;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			strong = element("strong");
			strong.textContent = "24h history";
			t1 = space();
			button = element("button");
			button.textContent = "Export CSV";
			t3 = space();
			div1 = element("div");
			if_block.c();
			t4 = space();
			div2 = element("div");
			div2.innerHTML = `<span class="legend sensor svelte-16a4bbp">● Sensor</span> <span class="legend model svelte-16a4bbp">● Model</span>`;
			attr(button, "class", "button button--variant-gray size-xs");
			attr(div0, "class", "history-header svelte-16a4bbp");
			attr(div1, "class", "history-chart svelte-16a4bbp");
			attr(div2, "class", "history-legend svelte-16a4bbp");
			attr(div3, "class", "history-panel svelte-16a4bbp");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div0, strong);
			append(div0, t1);
			append(div0, button);
			append(div3, t3);
			append(div3, div1);
			if_block.m(div1, null);
			append(div3, t4);
			append(div3, div2);

			if (!mounted) {
				dispose = listen(button, "click", stop_propagation(/*exportCSV*/ ctx[50]));
				mounted = true;
			}
		},
		p(ctx, dirty) {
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
				detach(div3);
			}

			if_block.d();
			mounted = false;
			dispose();
		}
	};
}

// (1536:2) {:else}
function create_else_block(ctx) {
	let svg;
	let line;
	let polyline0;
	let polyline1;

	return {
		c() {
			svg = svg_element("svg");
			line = svg_element("line");
			polyline0 = svg_element("polyline");
			polyline1 = svg_element("polyline");
			attr(line, "x1", "0");
			attr(line, "y1", "20");
			attr(line, "x2", "100");
			attr(line, "y2", "20");
			attr(line, "class", "grid svelte-16a4bbp");
			attr(polyline0, "class", "curve model svelte-16a4bbp");
			attr(polyline0, "points", /*modelPoints*/ ctx[6]);
			attr(polyline1, "class", "curve sensor svelte-16a4bbp");
			attr(polyline1, "points", /*sensorPoints*/ ctx[7]);
			attr(svg, "viewBox", "0 0 100 40");
			attr(svg, "preserveAspectRatio", "none");
			attr(svg, "class", "svelte-16a4bbp");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, line);
			append(svg, polyline0);
			append(svg, polyline1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*modelPoints*/ 64) {
				attr(polyline0, "points", /*modelPoints*/ ctx[6]);
			}

			if (dirty[0] & /*sensorPoints*/ 128) {
				attr(polyline1, "points", /*sensorPoints*/ ctx[7]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(svg);
			}
		}
	};
}

// (1532:2) {#if activeHistory.length === 0}
function create_if_block_2(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "No data yet";
			attr(div, "class", "empty-chart svelte-16a4bbp");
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

function create_fragment(ctx) {
	let div2;
	let div0;
	let t0;
	let strong0;
	let t2;
	let t3_value = formatCoord(/*latitude*/ ctx[9]) + "";
	let t3;
	let t4;
	let strong1;
	let t6;
	let t7_value = formatCoord(/*longitude*/ ctx[10]) + "";
	let t7;
	let t8;
	let t9;
	let div1;
	let t10_value = (/*expanded*/ ctx[40] ? 'Hide' : 'Show') + "";
	let t10;
	let t11;
	let if_block_anchor;
	let mounted;
	let dispose;
	let if_block = /*expanded*/ ctx[40] && create_if_block(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			t0 = text("🛳️ ");
			strong0 = element("strong");
			strong0.textContent = "LAT";
			t2 = space();
			t3 = text(t3_value);
			t4 = text("° ·\n    ");
			strong1 = element("strong");
			strong1.textContent = "LON";
			t6 = space();
			t7 = text(t7_value);
			t8 = text("°");
			t9 = space();
			div1 = element("div");
			t10 = text(t10_value);
			t11 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(div0, "class", "plugin-mini-content svelte-16a4bbp");
			attr(div1, "class", "button size-s");
			attr(div2, "class", "plugin-mini svelte-16a4bbp");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, t0);
			append(div0, strong0);
			append(div0, t2);
			append(div0, t3);
			append(div0, t4);
			append(div0, strong1);
			append(div0, t6);
			append(div0, t7);
			append(div0, t8);
			append(div2, t9);
			append(div2, div1);
			append(div1, t10);
			insert(target, t11, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = listen(div1, "click", /*toggle*/ ctx[54]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*latitude*/ 512 && t3_value !== (t3_value = formatCoord(/*latitude*/ ctx[9]) + "")) set_data(t3, t3_value);
			if (dirty[0] & /*longitude*/ 1024 && t7_value !== (t7_value = formatCoord(/*longitude*/ ctx[10]) + "")) set_data(t7, t7_value);
			if (dirty[1] & /*expanded*/ 512 && t10_value !== (t10_value = (/*expanded*/ ctx[40] ? 'Hide' : 'Show') + "")) set_data(t10, t10_value);

			if (/*expanded*/ ctx[40]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block(ctx);
					if_block.c();
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
				detach(t11);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
			mounted = false;
			dispose();
		}
	};
}
const MAX_PATH_POINTS = 50000;
const GUST_WINDOW_MS = 3600_000;

function openTutorial() {
	window.open('https://yannkerherve.github.io/position-plugin/', '_blank');
}

function buildCurve(data, key) {
	const values = data.map(d => d[key]).filter(v => v != null && !isNaN(v));
	if (values.length < 2) return '';
	const min = Math.min(...values);
	const max = Math.max(...values);
	const range = max - min || 1;
	const validData = data.filter(d => d[key] != null && !isNaN(d[key]));

	return validData.map((d, i) => {
		const x = i / (validData.length - 1) * 100;
		const y = 40 - (d[key] - min) / range * 40;
		return `${x},${y}`;
	}).join(' ');
}

function knotsToBeaufort(knots) {
	if (knots < 1) return 0;
	if (knots <= 3) return 1;
	if (knots <= 6) return 2;
	if (knots <= 10) return 3;
	if (knots <= 16) return 4;
	if (knots <= 21) return 5;
	if (knots <= 27) return 6;
	if (knots <= 33) return 7;
	if (knots <= 40) return 8;
	if (knots <= 47) return 9;
	if (knots <= 55) return 10;
	if (knots <= 63) return 11;
	return 12;
}

function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

function cloudsToLabel(fraction) {
	const oktas = fraction <= 1 ? fraction * 8 : fraction;
	if (oktas <= 1) return 'Clear ☀️';
	if (oktas <= 2) return 'Few clouds 🌤️';
	if (oktas <= 4) return 'Partly cloudy ⛅';
	if (oktas <= 6) return 'Mostly cloudy 🌥️';
	if (oktas <= 7) return 'Overcast 🌫️';
	return 'Overcast ☁️';
}

function fmt(val, unit) {
	if (val == null || isNaN(val)) return '⛔ unavailable';
	return `${val.toFixed(2)} ${unit}`;
}

function parseCoord(value, hemi) {
	const v = parseFloat(value);
	const deg = Math.floor(v / 100);
	const min = v - deg * 100;
	let res = deg + min / 60;
	if (hemi === 'S' || hemi === 'W') res = -res;
	return res;
}

function calculateBearing(lat1, lon1, lat2, lon2) {
	const φ1 = toRadians(lat1);
	const φ2 = toRadians(lat2);
	const Δλ = toRadians(lon2 - lon1);
	const y = Math.sin(Δλ) * Math.cos(φ2);
	const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
	let θ = Math.atan2(y, x);
	θ = toDegrees(θ);
	return (θ + 360) % 360;
}

function toRadians(deg) {
	return deg * Math.PI / 180;
}

function toDegrees(rad) {
	return rad * 180 / Math.PI;
}

function aisPayloadToBits(payload, fillBits) {
	let bits = '';

	for (const char of payload) {
		let value = char.charCodeAt(0) - 48;
		if (value > 40) value -= 8;
		bits += value.toString(2).padStart(6, '0');
	}

	if (fillBits > 0) {
		bits = bits.slice(0, bits.length - fillBits);
	}

	return bits;
}

function getInt(bits, start, length, signed = false) {
	const slice = bits.slice(start, start + length);
	let val = parseInt(slice, 2);
	if (signed && slice[0] === '1') val -= 1 << length;
	return val;
}

function getAISStyle(shipType) {
	if (shipType >= 70 && shipType <= 79) return { color: '#90EE90' };
	if (shipType >= 80 && shipType <= 89) return { color: '#FF3125' };
	if (shipType >= 60 && shipType <= 69) return { color: '#197AFF' };
	if (shipType >= 40 && shipType <= 49) return { color: '#FFCE1F' };
	if (shipType >= 50 && shipType <= 59) return { color: '#26F5F5' };
	if (shipType >= 30 && shipType <= 39) return { color: '#F7997C' };
	if (shipType === 21) return { color: '#FFFFFF' };
	return { color: '#FFFFFF' };
}

function aisBitsToText(bits) {
	let text = '';

	for (let i = 0; i < bits.length; i += 6) {
		let v = parseInt(bits.slice(i, i + 6), 2);
		if (v < 32) v += 64;
		text += String.fromCharCode(v);
	}

	return text.replace(/@/g, '');
}

function projectPoint(lat, lon, cog, distNm) {
	const R = 6371;
	const d = distNm * 1.852 / R;
	const brng = cog * Math.PI / 180;
	const φ1 = lat * Math.PI / 180;
	const λ1 = lon * Math.PI / 180;
	const φ2 = Math.asin(Math.sin(φ1) * Math.cos(d) + Math.cos(φ1) * Math.sin(d) * Math.cos(brng));
	const λ2 = λ1 + Math.atan2(Math.sin(brng) * Math.sin(d) * Math.cos(φ1), Math.cos(d) - Math.sin(φ1) * Math.sin(φ2));
	return [φ2 * 180 / Math.PI, λ2 * 180 / Math.PI];
}

function formatCoord(value) {
	if (value == null || isNaN(value)) return '--';
	return value.toFixed(3);
}

function pct(sensor, model) {
	if (model === 0) return sensor === 0 ? 0 : 100;
	return Math.abs(sensor - model) / Math.abs(model);
}

function instance($$self, $$props, $$invalidate) {
	let activeHistory;
	let { title = 'Ship Data' } = $$props;
	let comPort = null;
	let tcpInterval = null;
	let comRunning = false;
	let tcpRunning = false;
	let comReader = null;
	let comLineBuffer = '';
	let markerLayer = L.layerGroup().addTo(map);
	let lastLatitude = '';
	let lastLongitude = '';
	let courseOverGround = 0;
	let boatMarker = null;
	let boatPath = null;
	let pathLatLngs = [];
	let expandedTile = '';
	let modelPoints = '';
	let sensorPoints = '';
	let gpsData = '';
	let followShip = true;
	let showAIS = true;
	let latitude = null;
	let longitude = null;
	let cloudsInfo = '---';
	let visibility = '-';
	let currentDir = '-';
	let currentSpeed = '-';
	let currentDirModel = '-';
	let currentSpeedModel = '-';
	let wavesDir = '-';
	let wavesHeight = '-';
	let swellDir = '-';
	let swellHeight = '-';
	let windDir = '-';
	let windSpeed = '-';
	let beaufort = '-';
	let windSpeedmodele = '-';
	let beaufortmodele = '-';
	let gustsDir = '-';
	let gustsSpeed = '-';
	let gustsDirmodele = '-';
	let gustsSpeedmodele = '-';
	let airTemp = '-';
	let seaTemp = '-';
	let pressure = '-';
	let airTempmodele = '-';
	let seaTempmodele = '-';
	let pressuremodele = '-';
	let aisLayer = L.layerGroup().addTo(map);
	let boatHeading = 0;
	let sogValue = 0;
	let cogValue = 0;
	let gustWindow = [];
	let connectionType = localStorage.getItem('shipPlugin_connType') ?? 'TCP';
	let baudRate = parseInt(localStorage.getItem('shipPlugin_baudRate') ?? '9600');

	let sensor = {
		current: 'ADCP',
		waves: 'Model',
		swell: 'Model',
		wind: 'Anemometer',
		gusts: 'Anemometer',
		air: 'Thermometer',
		sea: 'Thermometer',
		pressure: 'Barom.',
		model: 'Model'
	};

	let history = {
		air: [],
		sea: [],
		wind: [],
		gusts: [],
		current: [],
		pressure: []
	};

	let gpsSource = null;
	let lastGPSTimestamp = 0;

	function updateGust(speedKnots) {
		const now = Date.now();
		gustWindow.push({ t: now, speed: speedKnots });
		gustWindow = gustWindow.filter(p => now - p.t < GUST_WINDOW_MS);
		const max = Math.max(...gustWindow.map(p => p.speed));
		$$invalidate(27, gustsSpeed = max.toFixed(1));
		$$invalidate(26, gustsDir = windDir);
		history.gusts.push({ t: now, sensor: max, model: null });
		updateStatusDots();
	}

	function updatePosition(lat, lon, source) {
		const now = Date.now();

		if (source === 'AIS') {
			if (gpsSource && gpsSource !== 'AIS' && now - lastGPSTimestamp < 5000) {
				return;
			}
		}

		$$invalidate(9, latitude = lat);
		$$invalidate(10, longitude = lon);
		gpsSource = source;
		lastGPSTimestamp = now;
		addBoatMarker(lat, lon, courseOverGround);
		fetchAllModelData(lat, lon);
	}

	async function connectCOM() {
		if (comRunning) return;
		stopTCP();
		comRunning = true;

		try {
			comPort = await navigator.serial.requestPort();
			await comPort.open({ baudRate });
			const decoder = new TextDecoderStream();
			comPort.readable?.pipeTo(decoder.writable);
			comReader = decoder.readable.getReader();
			comLineBuffer = '';

			while (comRunning) {
				const { value, done } = await comReader.read();
				if (done) break;
				comLineBuffer += value;
				let i;

				while ((i = comLineBuffer.indexOf('\n')) >= 0) {
					const line = comLineBuffer.slice(0, i).trim();
					comLineBuffer = comLineBuffer.slice(i + 1);
					if (line) parseNMEA(line);
				}
			}
		} catch(err) {
			console.error(err);
		}
	}

	async function stopCOM() {
		comRunning = false;

		if (comReader) {
			try {
				await comReader.cancel();
			} catch {
				
			}

			comReader = null;
		}

		if (comPort) {
			try {
				await comPort.close();
			} catch {
				
			}

			comPort = null;
		}
	}

	function exportCSV() {
		if (!expandedTile) return;
		const rows = history[expandedTile];
		let csv = 'timestamp,sensor,model\n';

		rows.forEach(r => {
			csv += `${new Date(r.t).toISOString()},${r.sensor ?? ''},${r.model ?? ''}\n`;
		});

		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `${expandedTile}_24h.csv`;
		a.click();
		URL.revokeObjectURL(url);
	}

	function toggleFollowShip() {
		$$invalidate(8, followShip = !followShip);
	}

	async function fetchTCPData() {
		try {
			const response = await fetch('http://localhost:5000/gps-data');
			const raw = await response.text();
			gpsData = raw;
			const sentences = raw.split(/\r?\n/);
			console.log("recu :", sentences);
			if (!sentences) return;

			for (const sentence of sentences) {
				const trimmed = sentence.trim();
				if (!trimmed) continue;
				parseNMEA(trimmed);
			}
		} catch(err) {
			console.error(err);
		}
	}

	function parseNMEA(sentence) {
		if (sentence.startsWith('!AI')) {
			parseAIS(sentence);
			return;
		}

		if (!sentence.startsWith('$')) return;
		const type = sentence.substring(3, 6);

		switch (type) {
			case 'RMC':
				parseRMC(sentence);
				break;
			case 'GLL':
				parseGLL(sentence);
				break;
			case 'VTG':
				parseVTG(sentence);
				break;
			case 'VHW':
				parseVHW(sentence);
				break;
			case 'MWD':
				parseMWD(sentence);
				break;
			case 'MWV':
				parseMWV(sentence);
				break;
			case 'MDA':
				parseMDA(sentence);
				break;
			case 'XDR':
				parseXDR(sentence);
			case 'HDG':
			case 'HDT':
				parseHeading(sentence);
				break;
			case 'VPW':
				parseVPW(sentence);
				break;
			default:
				console.debug('Unhandled NMEA:', sentence);
		}
	}

	function parseMWD(sentence) {
		const p = sentence.split(',');
		const dirTrue = parseFloat(p[1]);
		const speedKnots = parseFloat(p[5]);
		if (!isNaN(dirTrue)) $$invalidate(21, windDir = dirTrue);
		if (!isNaN(speedKnots)) $$invalidate(22, windSpeed = speedKnots);
		$$invalidate(23, beaufort = knotsToBeaufort(windSpeed));

		history.wind.push({
			t: Date.now(),
			sensor: speedKnots,
			model: null
		});

		updateStatusDots();
		updateGust(speedKnots);
	}

	function parseHeading(sentence) {
		const p = sentence.split(',');
		const heading = parseFloat(p[1]);
		if (!isNaN(heading)) boatHeading = heading;
		computeCurrent();
	}

	function parseVPW(sentence) {
		const p = sentence.split(',');
		parseFloat(p[1]);
	}

	let stw = 0;

	function computeCurrent() {
		console.log('[CURRENT DEBUG]', { sogValue, cogValue, stw, boatHeading });

		if (stw === 0 || sogValue === 0) {
			$$invalidate(14, currentSpeed = '-');
			$$invalidate(13, currentDir = '-');
			return;
		}

		const hdg = boatHeading !== 0 ? boatHeading : cogValue;
		const cogRad = cogValue * Math.PI / 180;
		const hdgRad = hdg * Math.PI / 180;
		const cu = sogValue * Math.sin(cogRad) - stw * Math.sin(hdgRad);
		const cv = sogValue * Math.cos(cogRad) - stw * Math.cos(hdgRad);
		const speed = Math.sqrt(cu * cu + cv * cv);
		const dir = (Math.atan2(cu, cv) * 180 / Math.PI + 360) % 360;
		console.log('[CURRENT RESULT]', { speed, dir });
		$$invalidate(14, currentSpeed = speed.toFixed(2));
		$$invalidate(13, currentDir = dir.toFixed(0));

		history.current.push({
			t: Date.now(),
			sensor: speed,
			model: null
		});

		updateStatusDots();
	}

	function parseRMC(sentence) {
		const p = sentence.split(',');
		if (p[2] !== 'A') return;
		const lat = parseCoord(p[3], p[4]);
		const lon = parseCoord(p[5], p[6]);
		const newLat = lat;
		const newLon = lon;
		courseOverGround = parseFloat(p[8]) || 0;
		cogValue = courseOverGround;
		sogValue = parseFloat(p[7]) || 0;

		if (lastLatitude !== null && lastLongitude !== null) {
			courseOverGround = calculateBearing(lastLatitude, lastLongitude, newLat, newLon);
		}

		lastLatitude = newLat;
		lastLongitude = newLon;
		$$invalidate(9, latitude = newLat);
		$$invalidate(10, longitude = newLon);
		courseOverGround = parseFloat(p[8]) || 0;
		const sog = parseFloat(p[7]) || 0;
		updatePosition(newLat, newLon, 'RMC');
		computeCurrent();

		if (!isNaN(sog)) {
			history.current.push({ t: Date.now(), sensor: sog, model: null });
		}

		console.log('added boat');
	}

	function parseVTG(sentence) {
		const p = sentence.split(',');
		courseOverGround = parseFloat(p[1]) || 0;
		const sog = parseFloat(p[5]) || 0;

		if (!isNaN(sog)) {
			history.current.push({ t: Date.now(), sensor: sog, model: null });
		}
	}

	function parseVHW(sentence) {
		const p = sentence.split(',');
		const val = parseFloat(p[5]);

		if (!isNaN(val)) {
			stw = val;
			computeCurrent();
		}
	}

	function parseMWV(sentence) {
		const p = sentence.split(',');
		const angle = parseFloat(p[1]);
		const ref = p[2];
		const speed = parseFloat(p[3]);
		const valid = p[5] === 'A';
		if (!valid) return;

		if (ref === 'T') {
			$$invalidate(21, windDir = angle);
			$$invalidate(22, windSpeed = speed);
			updateStatusDots();
		}
	}

	function parseMDA(sentence) {
		const p = sentence.split(',');
		const pressureBar = parseFloat(p[3]);
		const air = parseFloat(p[5]);
		const water = parseFloat(p[9]);

		if (!isNaN(pressureBar)) {
			$$invalidate(32, pressure = (pressureBar * 1000).toFixed(0));
			updateStatusDots();
		}

		if (!isNaN(air)) {
			$$invalidate(30, airTemp = air.toFixed(1));
			updateStatusDots();
		}

		if (!isNaN(water)) {
			$$invalidate(31, seaTemp = water.toFixed(1));
			updateStatusDots();
		}
	}

	function parseXDR(sentence) {
		const p = sentence.split(',');

		for (let i = 0; i < p.length; i += 4) {
			const type = p[i];
			const value = parseFloat(p[i + 1]);
			p[i + 2];
			const name = p[i + 3];

			if (type === 'C' && name?.includes('Air')) {
				$$invalidate(30, airTemp = value.toFixed(1));
			}

			if (type === 'C' && name?.includes('Sea')) {
				$$invalidate(31, seaTemp = value.toFixed(1));
			}

			if (type === 'P') {
				$$invalidate(32, pressure = value.toFixed(0));
			}
		}
	}

	let lastModelFetch = 0;
	let isFetchingModel = false;

	let modelWeather = {
		windSpeed: null,
		windDir: null,
		gustSpeed: null,
		gustDir: null,
		airTemp: null,
		seaTempModel: null,
		pressure: null,
		wavesHeight: null,
		wavesDir: null,
		swellHeight: null,
		swellDir: null,
		currentSpeed: null,
		currentDir: null,
		clouds: null,
		cloudsLabel: null,
		visibility: null
	};

	async function fetchAllModelData(lat, lon) {
		if (!autoFetchEnabled) return;
		if (!expanded) return;
		if (isFetchingModel) return;
		if (Date.now() - lastModelFetch < 30_000) return;

		if (!isUserIdle()) {
			setTimeout(() => fetchAllModelData(lat, lon), 60_000);
			return;
		}

		$$invalidate(37, isFetchingModel = true);
		$$invalidate(39, abortFetch = false);
		$$invalidate(36, lastModelFetch = Date.now());
		console.log('%c[WINDY MODEL] Starting fetch (user idle)...', 'color:cyan');
		const userOverlay = store.get('overlay');

		const overlays = [
			'wind',
			'gust',
			'temp',
			'pressure',
			'waves',
			'swell',
			'currents',
			'sst',
			'clouds',
			'fog',
			'visibility'
		];

		const raw = {};

		for (const overlay of overlays) {
			if (abortFetch) {
				console.log('%c[WINDY MODEL] Aborted — user activity detected', 'color:orange');

				try {
					store.set('overlay', userOverlay);
				} catch(e) {
					
				}

				$$invalidate(37, isFetchingModel = false);
				setTimeout(() => fetchAllModelData(lat, lon), 60_000);
				return;
			}

			store.set('overlay', overlay);
			await waitForRedraw(6000);
			await sleep(300);
			if (abortFetch) continue;

			try {
				const interpolateLatLon = await getLatLonInterpolator();

				if (!interpolateLatLon) {
					raw[overlay] = null;
					continue;
				}

				const result = await Promise.resolve(interpolateLatLon({ lat, lon }));
				raw[overlay] = Array.isArray(result) ? result : null;
			} catch(e) {
				raw[overlay] = null;
			}
		}

		try {
			store.set('overlay', userOverlay);
		} catch(e) {
			
		}

		if (!abortFetch) {
			parseModelResults(raw);
			logModelWeather(lat, lon);
		}

		$$invalidate(37, isFetchingModel = false);
	}

	function waitForRedraw(timeout) {
		return new Promise(resolve => {
				const t = setTimeout(resolve, timeout);

				bcast.once('redrawFinished', () => {
					clearTimeout(t);
					resolve();
				});
			});
	}

	function parseModelResults(results) {
		const w = results['wind'];

		if (Array.isArray(w) && w.length >= 2) {
			const u = w[0], v = w[1];
			modelWeather.windSpeed = Math.sqrt(u * u + v * v) * 1.94384;
			modelWeather.windDir = (270 - Math.atan2(v, u) * 180 / Math.PI + 360) % 360;
		}

		const g = results['gust'];

		if (Array.isArray(g) && g[0] > 0) {
			modelWeather.gustSpeed = g[0] * 1.94384;
			modelWeather.gustDir = modelWeather.windDir;
		}

		const t = results['temp'];

		if (Array.isArray(t) && t[0] > 0) {
			modelWeather.airTemp = t[0] - 273.15;
		}

		const p = results['pressure'];

		if (Array.isArray(p) && p[0] > 0) {
			modelWeather.pressure = p[0] / 100;
		}

		const wv = results['waves'];

		if (Array.isArray(wv) && wv.length >= 3) {
			modelWeather.wavesHeight = wv[2];
			modelWeather.wavesDir = (270 - Math.atan2(wv[1], wv[0]) * 180 / Math.PI + 360) % 360;
		}

		const sw = results['swell'];

		if (Array.isArray(sw) && sw.length >= 3) {
			modelWeather.swellHeight = sw[2];
			modelWeather.swellDir = (270 - Math.atan2(sw[1], sw[0]) * 180 / Math.PI + 360) % 360;
		}

		const c = results['currents'];

		if (Array.isArray(c) && c.length >= 2) {
			const u = c[0], v = c[1];
			modelWeather.currentSpeed = Math.sqrt(u * u + v * v) * 1.94384;
			modelWeather.currentDir = (270 - Math.atan2(v, u) * 180 / Math.PI + 360) % 360;
		}

		const sst = results['sst'];

		if (Array.isArray(sst) && sst[0] > 0) {
			modelWeather.seaTempModel = sst[0] - 273.15;
		}

		const cl = results['clouds'];

		if (Array.isArray(cl) && cl[0] != null) {
			console.log('[FORMAT] clouds raw:', cl);
			const fraction = cl[0];
			modelWeather.clouds = fraction;
			modelWeather.cloudsLabel = cloudsToLabel(fraction);
		}

		const fog = results['fog'];
		const vis = results['visibility'];
		if (Array.isArray(fog)) console.log('[FORMAT] fog raw:', fog);
		if (Array.isArray(vis)) console.log('[FORMAT] visibility raw:', vis);
		const visRaw = vis ?? fog;

		if (Array.isArray(visRaw) && visRaw[0] != null) {
			modelWeather.visibility = visRaw[0] / 1852;
		}

		const m = modelWeather;
		const fmtVal = (v, dec = 1) => v != null && !isNaN(v) ? v.toFixed(dec) : '-';
		console.log('MISE A JOUR GRILLE');
		$$invalidate(24, windSpeedmodele = fmtVal(m.windSpeed));

		$$invalidate(25, beaufortmodele = m.windSpeed != null
		? String(knotsToBeaufort(m.windSpeed))
		: '-');

		$$invalidate(29, gustsSpeedmodele = fmtVal(m.gustSpeed));
		$$invalidate(28, gustsDirmodele = fmtVal(m.gustDir, 0));
		$$invalidate(18, wavesHeight = fmtVal(m.wavesHeight, 2));
		$$invalidate(17, wavesDir = fmtVal(m.wavesDir, 0));
		$$invalidate(20, swellHeight = fmtVal(m.swellHeight, 2));
		$$invalidate(19, swellDir = fmtVal(m.swellDir, 0));
		$$invalidate(16, currentSpeedModel = fmtVal(m.currentSpeed));
		$$invalidate(15, currentDirModel = fmtVal(m.currentDir));
		$$invalidate(33, airTempmodele = fmtVal(m.airTemp));
		$$invalidate(34, seaTempmodele = fmtVal(m.seaTempModel));
		$$invalidate(35, pressuremodele = fmtVal(m.pressure, 0));
		$$invalidate(11, cloudsInfo = m.cloudsLabel ?? '-');
		$$invalidate(12, visibility = fmtVal(m.visibility, 1));
		const now = Date.now();
		if (m.windSpeed != null) history.wind.push({ t: now, sensor: null, model: m.windSpeed });
		if (m.gustSpeed != null) history.gusts.push({ t: now, sensor: null, model: m.gustSpeed });
		if (m.airTemp != null) history.air.push({ t: now, sensor: null, model: m.airTemp });

		if (m.seaTempModel != null) history.sea.push({
			t: now,
			sensor: null,
			model: m.seaTempModel
		});

		if (m.pressure != null) history.pressure.push({ t: now, sensor: null, model: m.pressure });

		if (m.currentSpeed != null) history.current.push({
			t: now,
			sensor: null,
			model: m.currentSpeed
		});

		updateStatusDots();
	}

	function logModelWeather(lat, lon) {
		const m = modelWeather;
		const model = store.get('product') ?? 'unknown';
		const ts = new Date(store.get('timestamp') ?? Date.now()).toUTCString();
		console.group(`%c🌍 MODEL WEATHER @ [${lat.toFixed(4)}, ${lon.toFixed(4)}]`, 'color:#e5533d; font-weight:bold; font-size:13px');
		console.log(`%cModel: ${model}  |  Time: ${ts}`, 'color:#aaa; font-size:11px');
		console.groupCollapsed('%c💨 WIND & GUSTS', 'color:#3ecf8e; font-weight:bold');
		console.log('Wind speed :', fmt(m.windSpeed, 'kt'));
		console.log('Wind dir   :', fmt(m.windDir, '°'));
		console.log('Gusts      :', fmt(m.gustSpeed, 'kt'));
		console.groupEnd();
		console.groupCollapsed('%c🌊 WAVES & SWELL', 'color:#197AFF; font-weight:bold');
		console.log('Wave height:', fmt(m.wavesHeight, 'm'));
		console.log('Wave dir   :', fmt(m.wavesDir, '°'));
		console.log('Swell Hs   :', fmt(m.swellHeight, 'm'));
		console.log('Swell dir  :', fmt(m.swellDir, '°'));
		console.groupEnd();
		console.groupCollapsed('%c🌀 CURRENTS', 'color:#FFCE1F; font-weight:bold');
		console.log('Speed :', fmt(m.currentSpeed, 'kt'));
		console.log('Dir   :', fmt(m.currentDir, '°'));
		console.groupEnd();
		console.groupCollapsed('%c🌡️ TEMP & PRESSURE', 'color:#F7997C; font-weight:bold');
		console.log('Air temp  :', fmt(m.airTemp, '°C'));
		console.log('Sea temp  :', fmt(m.seaTempModel, '°C'));
		console.log('Pressure  :', fmt(m.pressure, 'hPa'));
		console.groupEnd();
		console.groupCollapsed('%c☁️ SKY & VISIBILITY', 'color:#F7997C; font-weight:bold');
		console.log(`☁️ Sky   : ${m.cloudsLabel ?? '⛔ unavailable'}`);
		console.log(`👁 Vis   : ${fmt(m.visibility, 'm')}`);
		console.groupEnd();
		console.groupEnd();
	}

	let lastUserActivity = Date.now();
	let autoFetchEnabled = true;

	function resetActivityTimer() {
		lastUserActivity = Date.now();

		if (isFetchingModel) {
			$$invalidate(39, abortFetch = true);
		}
	}

	let abortFetch = false;

	onMount(() => {
		const events = ['mousedown', 'mousemove', 'wheel', 'touchstart', 'keydown'];
		events.forEach(e => window.addEventListener(e, resetActivityTimer, { passive: true }));
		bcast.on('map:movestart', resetActivityTimer);
		bcast.on('rqstOpen', resetActivityTimer);
		bcast.on('pluginOpened', onPluginOpened);
		bcast.on('pluginClosed', onPluginClosed);
	});

	function onPluginOpened(name) {
	}

	function onPluginClosed(name) {
	}

	onDestroy(() => {
		stopCOM();
		stopTCP();
		const events = ['mousedown', 'mousemove', 'wheel', 'touchstart', 'keydown'];
		events.forEach(e => window.removeEventListener(e, resetActivityTimer));
		bcast.off('map:movestart', resetActivityTimer);
		bcast.off('rqstOpen', resetActivityTimer);
		bcast.off('pluginOpened', onPluginOpened);
		bcast.off('pluginClosed', onPluginClosed);

		if (tcpInterval) {
			clearInterval(tcpInterval);
			tcpInterval = null;
		}

		if (aisCleanupInterval) {
			clearInterval(aisCleanupInterval);
			aisCleanupInterval = null;
		}
	});

	function isUserIdle() {
		return Date.now() - lastUserActivity > 60_000;
	}

	function parseGLL(sentence) {
		const p = sentence.split(',');
		if (p.length < 7 || p[6] !== 'A') return;
		const lat = parseCoord(p[1], p[2]);
		const lon = parseCoord(p[3], p[4]);
		if (isNaN(lat) || isNaN(lon)) return;
		const newLat = lat;
		const newLon = lon;

		if (lastLatitude !== null && lastLongitude !== null) {
			courseOverGround = calculateBearing(lastLatitude, lastLongitude, newLat, newLon);
		}

		lastLatitude = newLat;
		lastLongitude = newLon;
		$$invalidate(9, latitude = newLat);
		$$invalidate(10, longitude = newLon);
		updatePosition(newLat, newLon, 'GLL');
	}

	function addBoatMarker(lat, lon, cog) {
		if (!map || lat == null || lon == null) return;
		const pos = L.latLng(lat, lon);
		pathLatLngs.push(pos);

		if (pathLatLngs.length > MAX_PATH_POINTS) {
			pathLatLngs.shift();
		}

		if (!boatPath) {
			boatPath = L.polyline(pathLatLngs, {
				color: '#e5533d',
				weight: 3,
				opacity: 0.8
			}).addTo(markerLayer);
		} else {
			boatPath.setLatLngs(pathLatLngs);
		}

		const boatIcon = L.divIcon({
			className: 'boat-arrow',
			html: `
      <svg viewBox="0 0 100 100"
           width="40"
           height="40"
           style="transform: rotate(${cog}deg)">
        <polygon
          points="50,0 90,100 50,80 10,100"
          fill="#e5533d"
          stroke="black"
          stroke-width="3"
        />
      </svg>
    `,
			iconSize: [40, 40],
			iconAnchor: [20, 20]
		});

		if (!boatMarker) {
			boatMarker = L.marker(pos, { icon: boatIcon }).addTo(markerLayer);
		} else {
			boatMarker.setLatLng(pos);
			boatMarker.setIcon(boatIcon);
		}

		if (followShip) {
			map.setView(pos, map.getZoom(), { animate: false });
		}
	}

	function centerShip() {
		if (latitude != null && longitude != null) {
			map.setView([latitude, longitude], map.getZoom(), { animate: true });
		}
	}

	const aisTargets = new Map();
	const aisFragments = new Map();

	function parseAIS(nmea) {
		if (!nmea.startsWith('!AI')) return;
		const parts = nmea.split(',');
		const total = Number(parts[1]);
		const num = Number(parts[2]);
		const seq = parts[3] || '0';
		const channel = parts[4] || 'A';
		const payload = parts[5];
		const fillBits = Number(parts[6]?.split('*')[0] ?? 0);
		const fragmentKey = `${seq}-${channel}`;

		if (total > 1) {
			if (!aisFragments.has(fragmentKey)) {
				aisFragments.set(fragmentKey, { payloads: [], fillBits: 0 });
			}

			const entry = aisFragments.get(fragmentKey);
			entry.payloads[num - 1] = payload;

			if (num === total) {
				entry.fillBits = fillBits;
			}

			if (entry.payloads.filter(Boolean).length !== total) return;
			const fullPayload = entry.payloads.join('');
			const finalFillBits = entry.fillBits;
			aisFragments.delete(fragmentKey);

			if (nmea.startsWith('!AIVDO')) {
				decodeAISPayload(fullPayload, finalFillBits, true);
			} else {
				decodeAISPayload(fullPayload, finalFillBits, false);
			}
		} else {
			decodeAISPayload(payload, fillBits, nmea.startsWith('!AIVDO'));
		}
	}

	function decodeAISPayload(payload, fillBits, ownShip = false) {
		const bits = aisPayloadToBits(payload, fillBits);
		const type = getInt(bits, 0, 6);

		switch (type) {
			case 1:
			case 2:
			case 3:
			case 18:
				parseAISPosition(bits, ownShip);
				break;
			case 5:
				parseAISStatic(bits);
				break;
			case 21:
				parseAtoN(bits);
				break;
		}
	}

	function parseAISPosition(bits, ownShip = false) {
		const lat = getInt(bits, 89, 27, true) / 600000;
		const lon = getInt(bits, 61, 28, true) / 600000;
		const cog = getInt(bits, 116, 12) / 10;
		const sog = getInt(bits, 50, 10) / 10;
		const headingRaw = getInt(bits, 128, 9);
		const mmsi = getInt(bits, 8, 30);
		const now = Date.now();
		let t = aisTargets.get(mmsi);

		if (!t) {
			t = { mmsi, lastUpdate: now };
			aisTargets.set(mmsi, t);
		}

		t.lat = lat;
		t.lon = lon;
		t.cog = cog;
		t.sog = sog;
		t.heading = headingRaw !== 511 ? headingRaw : null;
		t.lastUpdate = now;
		updateAISTarget(t);

		if (ownShip) {
			updatePosition(lat, lon, 'AIS');
			courseOverGround = cog;

			if (!isNaN(sog) && sog >= 0) {
				history.current.push({ t: now, sensor: sog, model: null });
			}
		}
	}

	function parseAISStatic(bits) {
		console.log("Parse AIS STATIC");
		const mmsi = getInt(bits, 8, 30);
		const shipType = getInt(bits, 232, 8);
		const nameBits = bits.slice(112, 232);
		const name = aisBitsToText(nameBits).trim();
		let t = aisTargets.get(mmsi);

		if (!t) {
			t = { mmsi, lastUpdate: Date.now() };
			aisTargets.set(mmsi, t);
		}

		t.shipType = shipType;
		t.name = name;
		console.log("shipType= ", t.shipType, " name= ", t.name);
		updateAISTarget(t);
	}

	function parseAtoN(bits) {
		const mmsi = getInt(bits, 8, 30);
		const lon = getInt(bits, 61, 28, true) / 600000;
		const lat = getInt(bits, 89, 27, true) / 600000;
		let t = aisTargets.get(mmsi);

		if (!t) {
			t = { mmsi, lastUpdate: Date.now() };
			aisTargets.set(mmsi, t);
		}

		t.lat = lat;
		t.lon = lon;
		t.shipType = 21;
		updateAISTarget(t);
	}

	function updateAISTarget(t) {
		if (t.lat == null || t.lon == null) return;
		updateAISMarker(t);
		updateAISVector(t);
	}

	function updateAISMarker(t) {
		const style = getAISStyle(t.shipType ?? 0);

		const shape = t.shipType === 21
		? `<rect x="4" y="4" width="12" height="12"
                transform="rotate(45 10 10)" fill="${style.color}" />`
		: `<polygon points="10,0 18,20 10,15 2,20" fill="${style.color}" />`;

		const icon = L.divIcon({
			html: `
            <svg width="20" height="20" style="transform: rotate(${t.cog ?? 0}deg)">
                ${shape}
            </svg>
            <div style="font-size:10px;color:white;white-space:nowrap">
                ${t.name || t.mmsi}
            </div>
        `,
			iconSize: [20, 20],
			iconAnchor: [10, 10]
		});

		if (!t.marker) {
			t.marker = L.marker([t.lat, t.lon], { icon }).addTo(aisLayer);
		} else {
			t.marker.setLatLng([t.lat, t.lon]);
			t.marker.setIcon(icon);
		}
	}

	function updateAISVector(t) {
		if (t.vector && aisLayer.hasLayer(t.vector)) {
			aisLayer.removeLayer(t.vector);
		}

		t.vector = undefined;
		if (!t.sog || !t.cog || t.sog < 0.2) return;
		const distNm = t.sog * 0.1;
		const future = projectPoint(t.lat, t.lon, t.cog, distNm);
		const style = getAISStyle(t.shipType ?? 0);

		t.vector = L.polyline([[t.lat, t.lon], future], {
			color: style.color,
			weight: 1,
			dashArray: '4,4'
		});

		t.vector.addTo(aisLayer);
	}

	let aisCleanupInterval = null;

	aisCleanupInterval = setInterval(
		() => {
			const now = Date.now();

			for (const [mmsi, t] of aisTargets) {
				if (now - t.lastUpdate > 120_000) {
					if (t.marker) aisLayer.removeLayer(t.marker);
					if (t.vector) aisLayer.removeLayer(t.vector);
					aisTargets.delete(mmsi);
				}
			}
		},
		30_000
	);

	function startTCP() {
		stopCOM();
		if (tcpRunning) return;
		tcpRunning = true;
		tcpInterval = setInterval(fetchTCPData, 500);
		fetchTCPData();
	}

	function stopTCP() {
		if (tcpInterval) {
			clearInterval(tcpInterval);
			tcpInterval = null;
		}

		tcpRunning = false;
	}

	let expanded = false;

	function toggle() {
		$$invalidate(40, expanded = !expanded);
	}

	let statusWind = 'warn';
	let statusGusts = 'warn';
	let statusAir = 'warn';
	let statusSea = 'warn';
	let statusPressure = 'warn';
	let statusCurrent = 'warn';

	function updateStatusDots() {
		const m = modelWeather;
		const ws = parseFloat(windSpeed);

		if (isNaN(ws) || windSpeed === '-') {
			$$invalidate(41, statusWind = 'warn');
		} else if (m.windSpeed != null) {
			$$invalidate(41, statusWind = pct(ws, m.windSpeed) <= 0.20 ? 'ok' : 'bad');
		} else {
			$$invalidate(41, statusWind = 'warn');
		}

		const gs = parseFloat(gustsSpeed);

		if (isNaN(gs) || gustsSpeed === '-') {
			$$invalidate(42, statusGusts = 'warn');
		} else if (m.gustSpeed != null) {
			$$invalidate(42, statusGusts = pct(gs, m.gustSpeed) <= 0.20 ? 'ok' : 'bad');
		} else {
			$$invalidate(42, statusGusts = 'warn');
		}

		const at = parseFloat(airTemp);

		if (isNaN(at) || airTemp === '-') {
			$$invalidate(43, statusAir = 'warn');
		} else if (m.airTemp != null) {
			$$invalidate(43, statusAir = Math.abs(at - m.airTemp) <= 2 ? 'ok' : 'bad');
		} else {
			$$invalidate(43, statusAir = 'warn');
		}

		const st = parseFloat(seaTemp);

		if (isNaN(st) || seaTemp === '-') {
			$$invalidate(44, statusSea = 'warn');
		} else if (m.seaTempModel != null) {
			$$invalidate(44, statusSea = Math.abs(st - m.seaTempModel) <= 2 ? 'ok' : 'bad');
		} else {
			$$invalidate(44, statusSea = 'warn');
		}

		const pr = parseFloat(pressure);

		if (isNaN(pr) || pressure === '-') {
			$$invalidate(45, statusPressure = 'warn');
		} else if (m.pressure != null) {
			$$invalidate(45, statusPressure = Math.abs(pr - m.pressure) <= 2 ? 'ok' : 'bad');
		} else {
			$$invalidate(45, statusPressure = 'warn');
		}

		const cs = parseFloat(currentSpeed);

		if (isNaN(cs) || currentSpeed === '-') {
			$$invalidate(46, statusCurrent = 'warn');
		} else if (m.currentSpeed != null) {
			$$invalidate(46, statusCurrent = pct(cs, m.currentSpeed) <= 0.20 ? 'ok' : 'bad');
		} else {
			$$invalidate(46, statusCurrent = 'warn');
		}
	}

	const click_handler = () => $$invalidate(3, connectionType = 'TCP');
	const click_handler_1 = () => $$invalidate(3, connectionType = 'COM');

	function select_change_handler() {
		baudRate = select_value(this);
		$$invalidate(4, baudRate);
	}

	const click_handler_2 = () => $$invalidate(2, showAIS = !showAIS);

	const click_handler_3 = () => {
		$$invalidate(38, autoFetchEnabled = !autoFetchEnabled);
		if (!autoFetchEnabled && isFetchingModel) $$invalidate(39, abortFetch = true);
	};

	const click_handler_4 = () => $$invalidate(1, expandedTile = expandedTile === 'current' ? '' : 'current');
	const click_handler_5 = () => $$invalidate(1, expandedTile = expandedTile === 'waves' ? '' : 'waves');
	const click_handler_6 = () => $$invalidate(1, expandedTile = expandedTile === 'swell' ? '' : 'swell');
	const click_handler_7 = () => $$invalidate(1, expandedTile = expandedTile === 'wind' ? '' : 'wind');
	const click_handler_8 = () => $$invalidate(1, expandedTile = expandedTile === 'gust' ? '' : 'gust');
	const click_handler_9 = () => $$invalidate(1, expandedTile = expandedTile === 'air' ? '' : 'air');
	const click_handler_10 = () => $$invalidate(1, expandedTile = expandedTile === 'sea' ? '' : 'sea');
	const click_handler_11 = () => $$invalidate(1, expandedTile = expandedTile === 'pressure' ? '' : 'pressure');

	$$self.$$set = $$props => {
		if ('title' in $$props) $$invalidate(0, title = $$props.title);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*connectionType*/ 8) {
			{
				localStorage.setItem('shipPlugin_connType', connectionType);

				if (connectionType === 'TCP') {
					startTCP();
				} else if (connectionType === 'COM') {
					stopTCP();
				}
			}
		}

		if ($$self.$$.dirty[0] & /*baudRate*/ 16) {
			localStorage.setItem('shipPlugin_baudRate', String(baudRate));
		}

		if ($$self.$$.dirty[0] & /*expandedTile*/ 2 | $$self.$$.dirty[1] & /*history*/ 16777216) {
			$$invalidate(5, activeHistory = expandedTile && history[expandedTile]
			? history[expandedTile]
			: []);
		}

		if ($$self.$$.dirty[0] & /*activeHistory*/ 32) {
			if (activeHistory.length >= 2) {
				$$invalidate(6, modelPoints = buildCurve(activeHistory, 'model'));
				$$invalidate(7, sensorPoints = buildCurve(activeHistory, 'sensor'));
			} else {
				$$invalidate(6, modelPoints = '');
				$$invalidate(7, sensorPoints = '');
			}
		}

		if ($$self.$$.dirty[0] & /*showAIS*/ 4) {
			{
				if (showAIS) {
					if (!map.hasLayer(aisLayer)) map.addLayer(aisLayer);
				} else {
					if (map.hasLayer(aisLayer)) map.removeLayer(aisLayer);
				}
			}
		}
	};

	return [
		title,
		expandedTile,
		showAIS,
		connectionType,
		baudRate,
		activeHistory,
		modelPoints,
		sensorPoints,
		followShip,
		latitude,
		longitude,
		cloudsInfo,
		visibility,
		currentDir,
		currentSpeed,
		currentDirModel,
		currentSpeedModel,
		wavesDir,
		wavesHeight,
		swellDir,
		swellHeight,
		windDir,
		windSpeed,
		beaufort,
		windSpeedmodele,
		beaufortmodele,
		gustsDir,
		gustsSpeed,
		gustsDirmodele,
		gustsSpeedmodele,
		airTemp,
		seaTemp,
		pressure,
		airTempmodele,
		seaTempmodele,
		pressuremodele,
		lastModelFetch,
		isFetchingModel,
		autoFetchEnabled,
		abortFetch,
		expanded,
		statusWind,
		statusGusts,
		statusAir,
		statusSea,
		statusPressure,
		statusCurrent,
		sensor,
		connectCOM,
		stopCOM,
		exportCSV,
		toggleFollowShip,
		isUserIdle,
		centerShip,
		toggle,
		history,
		click_handler,
		click_handler_1,
		select_change_handler,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		click_handler_5,
		click_handler_6,
		click_handler_7,
		click_handler_8,
		click_handler_9,
		click_handler_10,
		click_handler_11
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { title: 0 }, add_css, [-1, -1, -1, -1, -1]);
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
