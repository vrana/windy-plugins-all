const __pluginConfig =  {
  "name": "windy-plugin-route",
  "version": "0.4.2",
  "icon": "🗺️",
  "title": "Nav Tools",
  "description": "Display worldwide nautical charts, Measure distances and bearings, Upload and display routes, Add manual waypoints and points",
  "author": "Yann Kerherve (ENSM)",
  "repository": "https://github.com/YannKerherve/route",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "routerPath": "/my-plugin",
  "built": 1787427469223,
  "builtReadable": "2026-08-22T19:37:49.223Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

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
	append_styles(target, "svelte-32n4r3", ".nt-panel.svelte-32n4r3.svelte-32n4r3{--nt-bg:#3c3c3c;--nt-bg-dark:#2e2e2e;--nt-bg-light:#4a4a4a;--nt-bg-lighter:#585858;--nt-border:#565656;--nt-accent:#3498db;position:fixed;bottom:120px;left:20px;width:300px;background:rgba(60, 60, 60, 0.97);color:white;border-radius:12px;padding:15px;border:1px solid var(--nt-border);box-shadow:0 8px 32px rgba(0, 0, 0, 0.5);overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--nt-bg-lighter) transparent;transition:all 0.3s ease;max-height:80vh}.nt-header.svelte-32n4r3.svelte-32n4r3{display:flex;justify-content:space-between;align-items:center;font-weight:bold;border-bottom:1px solid var(--nt-border);padding-bottom:8px;margin-bottom:12px}.nt-header__icon.svelte-32n4r3.svelte-32n4r3{font-size:18px}.nt-header__title.svelte-32n4r3.svelte-32n4r3{flex:1;margin-left:8px}.nt-header-actions.svelte-32n4r3.svelte-32n4r3{display:flex;gap:8px;align-items:center}.nt-btn-minimize.svelte-32n4r3.svelte-32n4r3{background:rgba(52, 152, 219, 0.2);border:1px solid #3498db;color:#3498db;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:12px;transition:all 0.2s}.nt-btn-minimize.svelte-32n4r3.svelte-32n4r3:hover{background:rgba(52, 152, 219, 0.4);transform:scale(1.05)}.nt-header__close.svelte-32n4r3.svelte-32n4r3{background:none;border:none;color:#e74c3c;cursor:pointer;font-size:18px;padding:0;transition:all 0.2s}.nt-header__close.svelte-32n4r3.svelte-32n4r3:hover{transform:scale(1.1)}.nt-header__close--left.svelte-32n4r3.svelte-32n4r3{order:-1;margin-right:4px}.nt-mini.svelte-32n4r3.svelte-32n4r3{display:flex;align-items:center;justify-content:space-between;gap:8px;color:white;padding:4px 2px;border-radius:8px;font-size:13px;line-height:1.2;margin:2px 0;width:100%;box-sizing:border-box}.nt-mini-content.svelte-32n4r3.svelte-32n4r3{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.nt-attribution.svelte-32n4r3.svelte-32n4r3{font-size:10px;line-height:1.4;color:#bbb;background:var(--nt-bg-dark, #2e2e2e);padding:6px 8px;border-radius:6px;margin-bottom:8px}.nt-attribution.svelte-32n4r3 a.svelte-32n4r3{color:#3498db;text-decoration:none}.nt-attribution.svelte-32n4r3 a.svelte-32n4r3:hover{text-decoration:underline}.nt-drop.svelte-32n4r3.svelte-32n4r3{border:2px dashed var(--nt-bg-lighter);border-radius:8px;padding:20px;text-align:center;cursor:pointer;margin-bottom:15px;transition:all 0.2s}.nt-drop.svelte-32n4r3.svelte-32n4r3:hover,.nt-drop--active.svelte-32n4r3.svelte-32n4r3{border-color:#3498db;background:var(--nt-bg-light)}.nt-hint.svelte-32n4r3.svelte-32n4r3{display:block;font-size:10px;color:#bbb;margin-top:4px}.nt-loading.svelte-32n4r3.svelte-32n4r3{color:#3498db}.nt-info.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg-dark);padding:10px;border-radius:6px;margin-bottom:15px}.nt-time-row.svelte-32n4r3.svelte-32n4r3{display:flex;justify-content:space-between;align-items:center;padding:3px 0;border-bottom:1px solid rgba(255, 255, 255, 0.06)}.nt-time-row.svelte-32n4r3.svelte-32n4r3:last-of-type{border-bottom:none}.nt-tz-label.svelte-32n4r3.svelte-32n4r3{font-size:10px;color:#bbb}.nt-tz-val.svelte-32n4r3.svelte-32n4r3{font-family:monospace;font-size:11px;font-weight:bold}.nt-tz-utc.svelte-32n4r3.svelte-32n4r3{color:#3498db}.nt-tz-local.svelte-32n4r3.svelte-32n4r3{color:#2ecc71}.nt-tz-csv.svelte-32n4r3.svelte-32n4r3{color:#e67e22}.nt-tz-detected.svelte-32n4r3.svelte-32n4r3{font-size:10px;color:#2ecc71;margin-top:6px;padding:4px 6px;background:rgba(46, 204, 113, 0.12);border-radius:4px}.nt-tz-warn.svelte-32n4r3.svelte-32n4r3{font-size:10px;color:#f39c12;margin-top:6px;padding:4px 6px;background:rgba(243, 156, 18, 0.12);border-radius:4px}.nt-tz-controls.svelte-32n4r3.svelte-32n4r3{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;padding-top:8px;border-top:1px solid var(--nt-border)}.nt-tz-ctrl-label.svelte-32n4r3.svelte-32n4r3{font-size:10px;color:#bbb;display:flex;flex-direction:column;gap:3px;flex:1}.nt-offset-row.svelte-32n4r3.svelte-32n4r3{display:flex;align-items:center;gap:4px;font-size:11px;color:#ddd}.nt-offset-input.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg-dark);border:1px solid var(--nt-border);color:white;padding:3px 6px;border-radius:4px;font-size:11px;width:52px;text-align:center}.nt-offset-input.svelte-32n4r3.svelte-32n4r3:focus{outline:none;border-color:#3498db}.nt-status.svelte-32n4r3.svelte-32n4r3{font-size:12px;color:#2ecc71;margin-top:8px}.nt-route-card.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg-light);border-radius:8px;padding:12px;margin-bottom:10px;border:1px solid var(--nt-border)}.nt-route-header.svelte-32n4r3.svelte-32n4r3{display:flex;align-items:center;gap:8px;margin-bottom:8px}.nt-route-header.svelte-32n4r3 input[type=\"checkbox\"].svelte-32n4r3{cursor:pointer;width:16px;height:16px}.nt-route-name.svelte-32n4r3.svelte-32n4r3{flex:1;font-weight:bold;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nt-btn-remove.svelte-32n4r3.svelte-32n4r3{background:rgba(231, 76, 60, 0.2);border:1px solid #e74c3c;color:#e74c3c;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:12px}.nt-btn-remove.svelte-32n4r3.svelte-32n4r3:hover{background:rgba(231, 76, 60, 0.4)}.nt-btn-edit.svelte-32n4r3.svelte-32n4r3{background:rgba(52, 152, 219, 0.2);border:1px solid #3498db;color:#3498db;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:12px}.nt-btn-edit.svelte-32n4r3.svelte-32n4r3:hover{background:rgba(52, 152, 219, 0.4)}.nt-color-picker.svelte-32n4r3.svelte-32n4r3{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;padding:6px;background:var(--nt-bg-dark);border-radius:6px;border:1px solid var(--nt-border)}.nt-color-swatch.svelte-32n4r3.svelte-32n4r3{width:18px;height:18px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0;transition:transform 0.15s, border-color 0.15s}.nt-color-swatch.svelte-32n4r3.svelte-32n4r3:hover{transform:scale(1.25);border-color:rgba(255, 255, 255, 0.6)}.nt-color-swatch--active.svelte-32n4r3.svelte-32n4r3{border-color:white;transform:scale(1.2);box-shadow:0 0 0 1px rgba(0, 0, 0, 0.5)}.nt-route-info.svelte-32n4r3.svelte-32n4r3{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.nt-meta.svelte-32n4r3.svelte-32n4r3{font-size:11px;color:#ccc}.nt-select-format.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg-dark);border:1px solid var(--nt-border);color:white;padding:4px 8px;border-radius:4px;font-size:11px;cursor:pointer}.nt-select-format.svelte-32n4r3.svelte-32n4r3:focus{outline:none;border-color:#3498db}.nt-select-format.svelte-32n4r3.svelte-32n4r3:disabled{opacity:0.5;cursor:not-allowed}.nt-barbs-options.svelte-32n4r3.svelte-32n4r3{display:flex;flex-direction:column;gap:6px;margin-bottom:8px;padding:8px;background:var(--nt-bg-dark);border-radius:6px}.nt-checkbox.svelte-32n4r3.svelte-32n4r3{display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer}.nt-checkbox.svelte-32n4r3 input[type=\"checkbox\"].svelte-32n4r3{cursor:pointer;width:14px;height:14px}.nt-checkbox.svelte-32n4r3.svelte-32n4r3:hover{color:#3498db}.nt-radio.svelte-32n4r3.svelte-32n4r3{display:flex;align-items:center;gap:4px;font-size:11px;cursor:pointer}.nt-btn-fit.svelte-32n4r3.svelte-32n4r3{width:100%;background:#3498db;border:none;color:white;padding:6px;border-radius:4px;cursor:pointer;font-size:11px}.nt-btn-fit.svelte-32n4r3.svelte-32n4r3:hover{background:#2980b9}.nt-error.svelte-32n4r3.svelte-32n4r3{color:#e74c3c;font-size:11px;background:rgba(231, 76, 60, 0.12);padding:8px;border-radius:6px;margin-top:10px}.nt-section.svelte-32n4r3.svelte-32n4r3{border:1px solid var(--nt-border);border-radius:8px;margin-bottom:10px;overflow:hidden}.nt-section-header.svelte-32n4r3.svelte-32n4r3{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(52, 152, 219, 0.14);cursor:pointer;font-size:12px;font-weight:bold;user-select:none}.nt-section-header.svelte-32n4r3.svelte-32n4r3:hover{background:rgba(52, 152, 219, 0.24)}.nt-point-form.svelte-32n4r3.svelte-32n4r3{padding:8px 10px}.nt-point-row.svelte-32n4r3.svelte-32n4r3{display:flex;align-items:center;gap:4px;margin-bottom:6px}.nt-point-label.svelte-32n4r3.svelte-32n4r3{font-size:10px;color:#bbb;width:22px;flex-shrink:0}.nt-point-input.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg-dark);border:1px solid var(--nt-border);color:white;padding:3px 5px;border-radius:4px;font-size:11px;width:52px;text-align:center;-moz-appearance:textfield}.nt-point-input.svelte-32n4r3.svelte-32n4r3:focus{outline:none;border-color:#3498db}.nt-point-input.svelte-32n4r3.svelte-32n4r3::-webkit-outer-spin-button,.nt-point-input.svelte-32n4r3.svelte-32n4r3::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.nt-point-sep.svelte-32n4r3.svelte-32n4r3{font-size:13px;color:#ccc}.nt-point-ns.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg-dark);border:1px solid var(--nt-border);color:white;padding:3px 4px;border-radius:4px;font-size:11px;cursor:pointer}.nt-point-name-input.svelte-32n4r3.svelte-32n4r3{width:100%;background:var(--nt-bg-dark);border:1px solid var(--nt-border);color:white;padding:4px 8px;border-radius:4px;font-size:11px;margin-bottom:4px;box-sizing:border-box}.nt-point-name-input.svelte-32n4r3.svelte-32n4r3:focus{outline:none;border-color:#3498db}.nt-measure-list.svelte-32n4r3.svelte-32n4r3{margin-top:8px;display:flex;flex-direction:column;gap:6px}.nt-measure-item.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg-dark);border-radius:4px;padding:6px 8px;font-size:11px;font-family:monospace}.nt-measure-item-row.svelte-32n4r3.svelte-32n4r3{display:flex;justify-content:space-between;align-items:center}.nt-measure-item-actions.svelte-32n4r3.svelte-32n4r3{display:flex;gap:4px}.nt-measure-edit.svelte-32n4r3.svelte-32n4r3{margin-top:8px;padding-top:8px;border-top:1px solid var(--nt-border);display:flex;flex-direction:column;gap:6px}.nt-measure-lock-row.svelte-32n4r3.svelte-32n4r3{display:flex;gap:12px}.nt-measure-point-grid.svelte-32n4r3.svelte-32n4r3{display:grid;grid-template-columns:1fr 60px 60px;gap:4px;align-items:center}.nt-measure-point-label.svelte-32n4r3.svelte-32n4r3{font-size:10px;color:#bbb}.nt-measure-coord-input.svelte-32n4r3.svelte-32n4r3{background:var(--nt-bg);border:1px solid var(--nt-border);color:white;padding:3px 4px;border-radius:4px;font-size:10px;width:100%;box-sizing:border-box}.nt-measure-coord-input.svelte-32n4r3.svelte-32n4r3:focus{outline:none;border-color:#3498db}.nt-measure-label{background:rgba(46, 46, 46, 0.92);color:#f1c40f;border:1px solid #f1c40f;border-radius:4px;padding:2px 6px;font-size:11px;font-weight:bold;white-space:nowrap;transform:translate(-50%, -50%)}.nt-measure-ab-label{background:rgba(46, 46, 46, 0.92);color:#f1c40f;border:1px solid #f1c40f;border-radius:3px;padding:1px 4px;font-size:10px;font-weight:bold;white-space:nowrap;transform:translate(-50%, -170%)}.nt-pop{font-size:12px;max-width:240px}.nt-pop-img{display:block;width:100%;max-height:160px;object-fit:cover;border-radius:4px;margin-bottom:6px}.nt-pop-title{font-weight:bold;font-size:13px;margin-bottom:4px}.nt-pop-row{margin:2px 0}.nt-pop-photo-credit{font-size:9px;font-style:italic;color:#888;margin:-4px 0 6px}.nt-pop-attribution{font-size:9px;color:#999;margin-top:6px;padding-top:4px;border-top:1px solid rgba(255, 255, 255, 0.1)}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[168] = list[i];
	child_ctx[169] = list;
	child_ctx[170] = i;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[171] = list[i];
	child_ctx[172] = list;
	child_ctx[173] = i;
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[174] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[174] = list[i];
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[179] = list[i];
	child_ctx[180] = list;
	child_ctx[173] = i;
	return child_ctx;
}

function get_each_context_5(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[174] = list[i];
	return child_ctx;
}

function get_each_context_6(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[183] = list[i];
	return child_ctx;
}

// (4:8) {#if routes.length > 0}
function create_if_block_21(ctx) {
	let t0;
	let t1_value = /*routes*/ ctx[0].length + "";
	let t1;
	let t2;
	let t3_value = (/*routes*/ ctx[0].length > 1 ? 's' : '') + "";
	let t3;

	return {
		c() {
			t0 = text("· ");
			t1 = text(t1_value);
			t2 = text(" route");
			t3 = text(t3_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
			insert(target, t3, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && t1_value !== (t1_value = /*routes*/ ctx[0].length + "")) set_data(t1, t1_value);
			if (dirty[0] & /*routes*/ 1 && t3_value !== (t3_value = (/*routes*/ ctx[0].length > 1 ? 's' : '') + "")) set_data(t3, t3_value);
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

// (13:0) {#if panelVisible}
function create_if_block(ctx) {
	let div3;
	let div1;
	let button0;
	let t1;
	let span0;
	let t3;
	let span1;
	let t5;
	let div0;
	let button1;
	let t6_value = (/*isMinimized*/ ctx[4] ? '🔼' : '🔽') + "";
	let t6;
	let t7;
	let button2;
	let t9;
	let div2;
	let span2;
	let t11;
	let span3;
	let t13;
	let input;
	let t14;
	let mounted;
	let dispose;
	let if_block = !/*isMinimized*/ ctx[4] && create_if_block_1(ctx);

	return {
		c() {
			div3 = element("div");
			div1 = element("div");
			button0 = element("button");
			button0.textContent = "✕";
			t1 = space();
			span0 = element("span");
			span0.textContent = "⛵";
			t3 = space();
			span1 = element("span");
			span1.textContent = "Nav tools";
			t5 = space();
			div0 = element("div");
			button1 = element("button");
			t6 = text(t6_value);
			t7 = space();
			button2 = element("button");
			button2.textContent = "✕";
			t9 = space();
			div2 = element("div");
			span2 = element("span");
			span2.textContent = "📂 Load a CSV / XLSX file";
			t11 = space();
			span3 = element("span");
			span3.textContent = "Drag & drop or click (Tactics / SimSail / Adrena)";
			t13 = space();
			input = element("input");
			t14 = space();
			if (if_block) if_block.c();
			attr(button0, "class", "nt-header__close nt-header__close--left svelte-32n4r3");
			attr(button0, "title", "Close");
			attr(span0, "class", "nt-header__icon svelte-32n4r3");
			attr(span1, "class", "nt-header__title svelte-32n4r3");
			attr(button1, "class", "nt-btn-minimize svelte-32n4r3");
			attr(button1, "title", "Minimize/Expand");
			attr(button2, "class", "nt-header__close svelte-32n4r3");
			attr(button2, "title", "Close");
			attr(div0, "class", "nt-header-actions svelte-32n4r3");
			attr(div1, "class", "nt-header svelte-32n4r3");
			attr(span3, "class", "nt-hint svelte-32n4r3");
			attr(input, "type", "file");
			attr(input, "accept", ".csv,.xlsx,.xls");
			input.multiple = true;
			set_style(input, "display", "none");
			attr(div2, "class", "nt-drop svelte-32n4r3");
			toggle_class(div2, "nt-drop--active", /*isDragging*/ ctx[1]);
			attr(div3, "class", "nt-panel svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div1);
			append(div1, button0);
			append(div1, t1);
			append(div1, span0);
			append(div1, t3);
			append(div1, span1);
			append(div1, t5);
			append(div1, div0);
			append(div0, button1);
			append(button1, t6);
			append(div0, t7);
			append(div0, button2);
			append(div3, t9);
			append(div3, div2);
			append(div2, span2);
			append(div2, t11);
			append(div2, span3);
			append(div2, t13);
			append(div2, input);
			/*input_binding*/ ctx[66](input);
			append(div3, t14);
			if (if_block) if_block.m(div3, null);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*closePlugin*/ ctx[39]),
					listen(button1, "click", /*toggleMinimize*/ ctx[50]),
					listen(button2, "click", /*closePlugin*/ ctx[39]),
					listen(input, "change", /*handleFileChange*/ ctx[53]),
					listen(div2, "dragover", prevent_default(/*dragover_handler*/ ctx[67])),
					listen(div2, "dragleave", /*dragleave_handler*/ ctx[68]),
					listen(div2, "drop", prevent_default(/*handleDrop*/ ctx[52])),
					listen(div2, "click", /*click_handler*/ ctx[69])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*isMinimized*/ 16 && t6_value !== (t6_value = (/*isMinimized*/ ctx[4] ? '🔼' : '🔽') + "")) set_data(t6, t6_value);

			if (dirty[0] & /*isDragging*/ 2) {
				toggle_class(div2, "nt-drop--active", /*isDragging*/ ctx[1]);
			}

			if (!/*isMinimized*/ ctx[4]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_1(ctx);
					if_block.c();
					if_block.m(div3, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
			}

			/*input_binding*/ ctx[66](null);
			if (if_block) if_block.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (40:4) {#if !isMinimized}
function create_if_block_1(ctx) {
	let t0;
	let t1;
	let t2;
	let div1;
	let div0;
	let span0;
	let t4;
	let span1;
	let t5_value = (/*showPointsPanel*/ ctx[12] ? '▲' : '▼') + "";
	let t5;
	let t6;
	let t7;
	let div3;
	let div2;
	let span2;
	let t9;
	let span3;
	let t10_value = (/*showOSMPanel*/ ctx[23] ? '▲' : '▼') + "";
	let t10;
	let t11;
	let t12;
	let div5;
	let div4;
	let span4;
	let t14;
	let span5;
	let t15_value = (/*showmeasurePanel*/ ctx[34] ? '▲' : '▼') + "";
	let t15;
	let t16;
	let t17;
	let div7;
	let div6;
	let span6;
	let t19;
	let span7;
	let t20_value = (/*showWSPanel*/ ctx[38] ? '▲' : '▼') + "";
	let t20;
	let t21;
	let mounted;
	let dispose;
	let if_block0 = /*routes*/ ctx[0].length > 0 && create_if_block_19(ctx);
	let if_block1 = /*error*/ ctx[2] && create_if_block_18(ctx);
	let each_value_4 = ensure_array_like(/*routes*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	let if_block2 = /*showPointsPanel*/ ctx[12] && create_if_block_15(ctx);
	let if_block3 = /*showOSMPanel*/ ctx[23] && create_if_block_7(ctx);
	let if_block4 = /*showmeasurePanel*/ ctx[34] && create_if_block_3(ctx);
	let if_block5 = /*showWSPanel*/ ctx[38] && create_if_block_2();

	return {
		c() {
			if (if_block0) if_block0.c();
			t0 = space();
			if (if_block1) if_block1.c();
			t1 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t2 = space();
			div1 = element("div");
			div0 = element("div");
			span0 = element("span");
			span0.textContent = "📍 Manual points";
			t4 = space();
			span1 = element("span");
			t5 = text(t5_value);
			t6 = space();
			if (if_block2) if_block2.c();
			t7 = space();
			div3 = element("div");
			div2 = element("div");
			span2 = element("span");
			span2.textContent = "🗺️ OpenSeaMap";
			t9 = space();
			span3 = element("span");
			t10 = text(t10_value);
			t11 = space();
			if (if_block3) if_block3.c();
			t12 = space();
			div5 = element("div");
			div4 = element("div");
			span4 = element("span");
			span4.textContent = "📏 Measuring tools";
			t14 = space();
			span5 = element("span");
			t15 = text(t15_value);
			t16 = space();
			if (if_block4) if_block4.c();
			t17 = space();
			div7 = element("div");
			div6 = element("div");
			span6 = element("span");
			span6.textContent = "🔵 WeatherScore";
			t19 = space();
			span7 = element("span");
			t20 = text(t20_value);
			t21 = space();
			if (if_block5) if_block5.c();
			attr(div0, "class", "nt-section-header svelte-32n4r3");
			attr(div1, "class", "nt-section svelte-32n4r3");
			attr(div2, "class", "nt-section-header svelte-32n4r3");
			attr(div3, "class", "nt-section svelte-32n4r3");
			attr(div4, "class", "nt-section-header svelte-32n4r3");
			attr(div5, "class", "nt-section svelte-32n4r3");
			attr(div6, "class", "nt-section-header svelte-32n4r3");
			attr(div7, "class", "nt-section svelte-32n4r3");
		},
		m(target, anchor) {
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t0, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t1, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(target, anchor);
				}
			}

			insert(target, t2, anchor);
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, span0);
			append(div0, t4);
			append(div0, span1);
			append(span1, t5);
			append(div1, t6);
			if (if_block2) if_block2.m(div1, null);
			insert(target, t7, anchor);
			insert(target, div3, anchor);
			append(div3, div2);
			append(div2, span2);
			append(div2, t9);
			append(div2, span3);
			append(span3, t10);
			append(div3, t11);
			if (if_block3) if_block3.m(div3, null);
			insert(target, t12, anchor);
			insert(target, div5, anchor);
			append(div5, div4);
			append(div4, span4);
			append(div4, t14);
			append(div4, span5);
			append(span5, t15);
			append(div5, t16);
			if (if_block4) if_block4.m(div5, null);
			insert(target, t17, anchor);
			insert(target, div7, anchor);
			append(div7, div6);
			append(div6, span6);
			append(div6, t19);
			append(div6, span7);
			append(span7, t20);
			append(div7, t21);
			if (if_block5) if_block5.m(div7, null);

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*click_handler_4*/ ctx[85]),
					listen(div2, "click", /*click_handler_8*/ ctx[98]),
					listen(div4, "click", /*click_handler_9*/ ctx[100]),
					listen(div6, "click", /*click_handler_12*/ ctx[118])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*routes*/ ctx[0].length > 0) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_19(ctx);
					if_block0.c();
					if_block0.m(t0.parentNode, t0);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*error*/ ctx[2]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_18(ctx);
					if_block1.c();
					if_block1.m(t1.parentNode, t1);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*routes*/ 1 | dirty[1] & /*fitRoute, updateBarbs, reloadRoute, COLORS, changeRouteColor, removeRoute, toggleRoute*/ 1560576) {
				each_value_4 = ensure_array_like(/*routes*/ ctx[0]);
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(t2.parentNode, t2);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_4.length;
			}

			if (dirty[0] & /*showPointsPanel*/ 4096 && t5_value !== (t5_value = (/*showPointsPanel*/ ctx[12] ? '▲' : '▼') + "")) set_data(t5, t5_value);

			if (/*showPointsPanel*/ ctx[12]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_15(ctx);
					if_block2.c();
					if_block2.m(div1, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*showOSMPanel*/ 8388608 && t10_value !== (t10_value = (/*showOSMPanel*/ ctx[23] ? '▲' : '▼') + "")) set_data(t10, t10_value);

			if (/*showOSMPanel*/ ctx[23]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_7(ctx);
					if_block3.c();
					if_block3.m(div3, null);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty[1] & /*showmeasurePanel*/ 8 && t15_value !== (t15_value = (/*showmeasurePanel*/ ctx[34] ? '▲' : '▼') + "")) set_data(t15, t15_value);

			if (/*showmeasurePanel*/ ctx[34]) {
				if (if_block4) {
					if_block4.p(ctx, dirty);
				} else {
					if_block4 = create_if_block_3(ctx);
					if_block4.c();
					if_block4.m(div5, null);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}

			if (dirty[1] & /*showWSPanel*/ 128 && t20_value !== (t20_value = (/*showWSPanel*/ ctx[38] ? '▲' : '▼') + "")) set_data(t20, t20_value);

			if (/*showWSPanel*/ ctx[38]) {
				if (if_block5) ; else {
					if_block5 = create_if_block_2();
					if_block5.c();
					if_block5.m(div7, null);
				}
			} else if (if_block5) {
				if_block5.d(1);
				if_block5 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(t2);
				detach(div1);
				detach(t7);
				detach(div3);
				detach(t12);
				detach(div5);
				detach(t17);
				detach(div7);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
			destroy_each(each_blocks, detaching);
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			if (if_block5) if_block5.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (42:4) {#if routes.length > 0}
function create_if_block_19(ctx) {
	let div6;
	let div0;
	let span0;
	let t1;
	let span1;
	let t2;
	let t3;
	let div1;
	let span2;
	let t7;
	let span3;
	let t8;
	let t9;
	let div2;
	let span4;
	let t10;
	let t11_value = (/*csvTimezoneOffset*/ ctx[9] >= 0 ? '+' : '') + "";
	let t11;
	let t12_value = /*csvTimezoneOffset*/ ctx[9] + /*manualOffset*/ ctx[10] + "";
	let t12;
	let t13;
	let t14;
	let span5;
	let t15;
	let t16;
	let t17;
	let div4;
	let label0;
	let t18;
	let select;
	let t19;
	let label1;
	let t20;
	let div3;
	let input;
	let t21;
	let span6;
	let t23;
	let div5;
	let t24;
	let t25_value = /*routes*/ ctx[0].length + "";
	let t25;
	let t26;
	let t27_value = (/*routes*/ ctx[0].length > 1 ? 's' : '') + "";
	let t27;
	let t28;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*detectedTz*/ ctx[11] !== null) return create_if_block_20;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);
	let each_value_6 = ensure_array_like(/*tzOptions*/ ctx[42]);
	let each_blocks = [];

	for (let i = 0; i < each_value_6.length; i += 1) {
		each_blocks[i] = create_each_block_6(get_each_context_6(ctx, each_value_6, i));
	}

	return {
		c() {
			div6 = element("div");
			div0 = element("div");
			span0 = element("span");
			span0.textContent = "🌍 Windy (UTC)";
			t1 = space();
			span1 = element("span");
			t2 = text(/*windyTimeUTC*/ ctx[6]);
			t3 = space();
			div1 = element("div");
			span2 = element("span");
			span2.textContent = `💻 Computer (${/*localTzName*/ ctx[41]})`;
			t7 = space();
			span3 = element("span");
			t8 = text(/*windyTimeLocal*/ ctx[7]);
			t9 = space();
			div2 = element("div");
			span4 = element("span");
			t10 = text("📄 CSV (UTC");
			t11 = text(t11_value);
			t12 = text(t12_value);
			t13 = text(")");
			t14 = space();
			span5 = element("span");
			t15 = text(/*windyTimeCSV*/ ctx[8]);
			t16 = space();
			if_block.c();
			t17 = space();
			div4 = element("div");
			label0 = element("label");
			t18 = text("CSV timezone\n                    ");
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t19 = space();
			label1 = element("label");
			t20 = text("Manual offset\n                    ");
			div3 = element("div");
			input = element("input");
			t21 = space();
			span6 = element("span");
			span6.textContent = "h";
			t23 = space();
			div5 = element("div");
			t24 = text("✅ ");
			t25 = text(t25_value);
			t26 = text(" route");
			t27 = text(t27_value);
			t28 = text(" loaded");
			attr(span0, "class", "nt-tz-label svelte-32n4r3");
			attr(span1, "class", "nt-tz-val nt-tz-utc svelte-32n4r3");
			attr(div0, "class", "nt-time-row svelte-32n4r3");
			attr(span2, "class", "nt-tz-label svelte-32n4r3");
			attr(span3, "class", "nt-tz-val nt-tz-local svelte-32n4r3");
			attr(div1, "class", "nt-time-row svelte-32n4r3");
			attr(span4, "class", "nt-tz-label svelte-32n4r3");
			attr(span5, "class", "nt-tz-val nt-tz-csv svelte-32n4r3");
			attr(div2, "class", "nt-time-row svelte-32n4r3");
			attr(select, "class", "nt-select-format svelte-32n4r3");
			if (/*csvTimezoneOffset*/ ctx[9] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[70].call(select));
			attr(label0, "class", "nt-tz-ctrl-label svelte-32n4r3");
			attr(input, "type", "number");
			attr(input, "min", "-24");
			attr(input, "max", "24");
			attr(input, "class", "nt-offset-input svelte-32n4r3");
			attr(div3, "class", "nt-offset-row svelte-32n4r3");
			attr(label1, "class", "nt-tz-ctrl-label svelte-32n4r3");
			attr(div4, "class", "nt-tz-controls svelte-32n4r3");
			attr(div5, "class", "nt-status svelte-32n4r3");
			attr(div6, "class", "nt-info svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div6, anchor);
			append(div6, div0);
			append(div0, span0);
			append(div0, t1);
			append(div0, span1);
			append(span1, t2);
			append(div6, t3);
			append(div6, div1);
			append(div1, span2);
			append(div1, t7);
			append(div1, span3);
			append(span3, t8);
			append(div6, t9);
			append(div6, div2);
			append(div2, span4);
			append(span4, t10);
			append(span4, t11);
			append(span4, t12);
			append(span4, t13);
			append(div2, t14);
			append(div2, span5);
			append(span5, t15);
			append(div6, t16);
			if_block.m(div6, null);
			append(div6, t17);
			append(div6, div4);
			append(div4, label0);
			append(label0, t18);
			append(label0, select);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select, null);
				}
			}

			select_option(select, /*csvTimezoneOffset*/ ctx[9], true);
			append(div4, t19);
			append(div4, label1);
			append(label1, t20);
			append(label1, div3);
			append(div3, input);
			set_input_value(input, /*manualOffset*/ ctx[10]);
			append(div3, t21);
			append(div3, span6);
			append(div6, t23);
			append(div6, div5);
			append(div5, t24);
			append(div5, t25);
			append(div5, t26);
			append(div5, t27);
			append(div5, t28);

			if (!mounted) {
				dispose = [
					listen(select, "change", /*select_change_handler*/ ctx[70]),
					listen(select, "change", /*onTimezoneChange*/ ctx[44]),
					listen(input, "input", /*input_input_handler*/ ctx[71]),
					listen(input, "change", /*onTimezoneChange*/ ctx[44])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*windyTimeUTC*/ 64) set_data(t2, /*windyTimeUTC*/ ctx[6]);
			if (dirty[0] & /*windyTimeLocal*/ 128) set_data(t8, /*windyTimeLocal*/ ctx[7]);
			if (dirty[0] & /*csvTimezoneOffset*/ 512 && t11_value !== (t11_value = (/*csvTimezoneOffset*/ ctx[9] >= 0 ? '+' : '') + "")) set_data(t11, t11_value);
			if (dirty[0] & /*csvTimezoneOffset, manualOffset*/ 1536 && t12_value !== (t12_value = /*csvTimezoneOffset*/ ctx[9] + /*manualOffset*/ ctx[10] + "")) set_data(t12, t12_value);
			if (dirty[0] & /*windyTimeCSV*/ 256) set_data(t15, /*windyTimeCSV*/ ctx[8]);

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div6, t17);
				}
			}

			if (dirty[1] & /*tzOptions*/ 2048) {
				each_value_6 = ensure_array_like(/*tzOptions*/ ctx[42]);
				let i;

				for (i = 0; i < each_value_6.length; i += 1) {
					const child_ctx = get_each_context_6(ctx, each_value_6, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_6(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_6.length;
			}

			if (dirty[0] & /*csvTimezoneOffset*/ 512 | dirty[1] & /*tzOptions*/ 2048) {
				select_option(select, /*csvTimezoneOffset*/ ctx[9]);
			}

			if (dirty[0] & /*manualOffset*/ 1024 && to_number(input.value) !== /*manualOffset*/ ctx[10]) {
				set_input_value(input, /*manualOffset*/ ctx[10]);
			}

			if (dirty[0] & /*routes*/ 1 && t25_value !== (t25_value = /*routes*/ ctx[0].length + "")) set_data(t25, t25_value);
			if (dirty[0] & /*routes*/ 1 && t27_value !== (t27_value = (/*routes*/ ctx[0].length > 1 ? 's' : '') + "")) set_data(t27, t27_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div6);
			}

			if_block.d();
			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (60:12) {:else}
function create_else_block_1(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "⚠️ CSV timezone not detected — assuming UTC+0";
			attr(div, "class", "nt-tz-warn svelte-32n4r3");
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

// (58:12) {#if detectedTz !== null}
function create_if_block_20(ctx) {
	let div;
	let t0;
	let t1_value = (/*detectedTz*/ ctx[11] >= 0 ? '+' : '') + "";
	let t1;
	let t2;

	return {
		c() {
			div = element("div");
			t0 = text("✅ Timezone detected in CSV: UTC");
			t1 = text(t1_value);
			t2 = text(/*detectedTz*/ ctx[11]);
			attr(div, "class", "nt-tz-detected svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*detectedTz*/ 2048 && t1_value !== (t1_value = (/*detectedTz*/ ctx[11] >= 0 ? '+' : '') + "")) set_data(t1, t1_value);
			if (dirty[0] & /*detectedTz*/ 2048) set_data(t2, /*detectedTz*/ ctx[11]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (68:24) {#each tzOptions as h}
function create_each_block_6(ctx) {
	let option;
	let t0;
	let t1_value = (/*h*/ ctx[183] >= 0 ? '+' : '') + "";
	let t1;
	let t2_value = /*h*/ ctx[183] + "";
	let t2;

	return {
		c() {
			option = element("option");
			t0 = text("UTC");
			t1 = text(t1_value);
			t2 = text(t2_value);
			option.__value = /*h*/ ctx[183];
			set_input_value(option, option.__value);
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t0);
			append(option, t1);
			append(option, t2);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (92:4) {#if error}
function create_if_block_18(ctx) {
	let div;
	let t0;
	let t1;

	return {
		c() {
			div = element("div");
			t0 = text("⚠️ ");
			t1 = text(/*error*/ ctx[2]);
			attr(div, "class", "nt-error svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 4) set_data(t1, /*error*/ ctx[2]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (106:16) {#each COLORS as color}
function create_each_block_5(ctx) {
	let button;
	let mounted;
	let dispose;

	function click_handler_2() {
		return /*click_handler_2*/ ctx[75](/*idx*/ ctx[173], /*color*/ ctx[174]);
	}

	return {
		c() {
			button = element("button");
			attr(button, "class", "nt-color-swatch svelte-32n4r3");
			set_style(button, "background", /*color*/ ctx[174]);
			attr(button, "title", /*color*/ ctx[174]);
			toggle_class(button, "nt-color-swatch--active", /*route*/ ctx[179].color === /*color*/ ctx[174]);
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_2);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*routes*/ 1 | dirty[1] & /*COLORS*/ 4096) {
				toggle_class(button, "nt-color-swatch--active", /*route*/ ctx[179].color === /*color*/ ctx[174]);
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

// (133:12) {#if route.visible}
function create_if_block_17(ctx) {
	let div;
	let label0;
	let input0;
	let t0;
	let span0;
	let t2;
	let label1;
	let input1;
	let t3;
	let span1;
	let t5;
	let label2;
	let input2;
	let t6;
	let span2;
	let t8;
	let button;
	let mounted;
	let dispose;

	function input0_change_handler() {
		/*input0_change_handler*/ ctx[78].call(input0, /*each_value_4*/ ctx[180], /*idx*/ ctx[173]);
	}

	function change_handler_2() {
		return /*change_handler_2*/ ctx[79](/*idx*/ ctx[173]);
	}

	function input1_change_handler() {
		/*input1_change_handler*/ ctx[80].call(input1, /*each_value_4*/ ctx[180], /*idx*/ ctx[173]);
	}

	function change_handler_3() {
		return /*change_handler_3*/ ctx[81](/*idx*/ ctx[173]);
	}

	function input2_change_handler() {
		/*input2_change_handler*/ ctx[82].call(input2, /*each_value_4*/ ctx[180], /*idx*/ ctx[173]);
	}

	function change_handler_4() {
		return /*change_handler_4*/ ctx[83](/*idx*/ ctx[173]);
	}

	function click_handler_3() {
		return /*click_handler_3*/ ctx[84](/*idx*/ ctx[173]);
	}

	return {
		c() {
			div = element("div");
			label0 = element("label");
			input0 = element("input");
			t0 = space();
			span0 = element("span");
			span0.textContent = "💨 Wind";
			t2 = space();
			label1 = element("label");
			input1 = element("input");
			t3 = space();
			span1 = element("span");
			span1.textContent = "🌊 Current";
			t5 = space();
			label2 = element("label");
			input2 = element("input");
			t6 = space();
			span2 = element("span");
			span2.textContent = "〰 Waves";
			t8 = space();
			button = element("button");
			button.textContent = "📍 Center";
			attr(input0, "type", "checkbox");
			attr(input0, "class", "svelte-32n4r3");
			attr(label0, "class", "nt-checkbox svelte-32n4r3");
			attr(input1, "type", "checkbox");
			attr(input1, "class", "svelte-32n4r3");
			attr(label1, "class", "nt-checkbox svelte-32n4r3");
			attr(input2, "type", "checkbox");
			attr(input2, "class", "svelte-32n4r3");
			attr(label2, "class", "nt-checkbox svelte-32n4r3");
			attr(div, "class", "nt-barbs-options svelte-32n4r3");
			attr(button, "class", "nt-btn-fit svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, label0);
			append(label0, input0);
			input0.checked = /*route*/ ctx[179].showWind;
			append(label0, t0);
			append(label0, span0);
			append(div, t2);
			append(div, label1);
			append(label1, input1);
			input1.checked = /*route*/ ctx[179].showCurrent;
			append(label1, t3);
			append(label1, span1);
			append(div, t5);
			append(div, label2);
			append(label2, input2);
			input2.checked = /*route*/ ctx[179].showWaves;
			append(label2, t6);
			append(label2, span2);
			insert(target, t8, anchor);
			insert(target, button, anchor);

			if (!mounted) {
				dispose = [
					listen(input0, "change", input0_change_handler),
					listen(input0, "change", change_handler_2),
					listen(input1, "change", input1_change_handler),
					listen(input1, "change", change_handler_3),
					listen(input2, "change", input2_change_handler),
					listen(input2, "change", change_handler_4),
					listen(button, "click", click_handler_3)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*routes*/ 1) {
				input0.checked = /*route*/ ctx[179].showWind;
			}

			if (dirty[0] & /*routes*/ 1) {
				input1.checked = /*route*/ ctx[179].showCurrent;
			}

			if (dirty[0] & /*routes*/ 1) {
				input2.checked = /*route*/ ctx[179].showWaves;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t8);
				detach(button);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (97:4) {#each routes as route, idx}
function create_each_block_4(ctx) {
	let div3;
	let div0;
	let input;
	let t0;
	let span0;
	let t1_value = /*route*/ ctx[179].name + "";
	let t1;
	let t2;
	let button;
	let t4;
	let div1;
	let t5;
	let div2;
	let span1;
	let t6_value = /*route*/ ctx[179].waypoints.length + "";
	let t6;
	let t7;
	let t8;
	let select;
	let option0;
	let option1;
	let option2;
	let option3;
	let select_disabled_value;
	let select_title_value;
	let t13;
	let t14;
	let mounted;
	let dispose;

	function input_change_handler() {
		/*input_change_handler*/ ctx[72].call(input, /*each_value_4*/ ctx[180], /*idx*/ ctx[173]);
	}

	function change_handler() {
		return /*change_handler*/ ctx[73](/*idx*/ ctx[173]);
	}

	function click_handler_1() {
		return /*click_handler_1*/ ctx[74](/*idx*/ ctx[173]);
	}

	let each_value_5 = ensure_array_like(/*COLORS*/ ctx[43]);
	let each_blocks = [];

	for (let i = 0; i < each_value_5.length; i += 1) {
		each_blocks[i] = create_each_block_5(get_each_context_5(ctx, each_value_5, i));
	}

	function select_change_handler_1() {
		/*select_change_handler_1*/ ctx[76].call(select, /*each_value_4*/ ctx[180], /*idx*/ ctx[173]);
	}

	function change_handler_1() {
		return /*change_handler_1*/ ctx[77](/*idx*/ ctx[173]);
	}

	let if_block = /*route*/ ctx[179].visible && create_if_block_17(ctx);

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			input = element("input");
			t0 = space();
			span0 = element("span");
			t1 = text(t1_value);
			t2 = space();
			button = element("button");
			button.textContent = "🗑";
			t4 = space();
			div1 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t5 = space();
			div2 = element("div");
			span1 = element("span");
			t6 = text(t6_value);
			t7 = text(" pts");
			t8 = space();
			select = element("select");
			option0 = element("option");
			option0.textContent = "Auto";
			option1 = element("option");
			option1.textContent = "Tactics";
			option2 = element("option");
			option2.textContent = "SimSail";
			option3 = element("option");
			option3.textContent = "Adrena";
			t13 = space();
			if (if_block) if_block.c();
			t14 = space();
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-32n4r3");
			attr(span0, "class", "nt-route-name svelte-32n4r3");
			set_style(span0, "color", /*route*/ ctx[179].color);
			attr(button, "class", "nt-btn-remove svelte-32n4r3");
			attr(div0, "class", "nt-route-header svelte-32n4r3");
			attr(div1, "class", "nt-color-picker svelte-32n4r3");
			attr(span1, "class", "nt-meta svelte-32n4r3");
			option0.__value = "auto";
			set_input_value(option0, option0.__value);
			option1.__value = "tactics";
			set_input_value(option1, option1.__value);
			option2.__value = "simsail";
			set_input_value(option2, option2.__value);
			option3.__value = "adrena";
			set_input_value(option3, option3.__value);
			attr(select, "class", "nt-select-format svelte-32n4r3");
			select.disabled = select_disabled_value = /*route*/ ctx[179].format === 'adrena';

			attr(select, "title", select_title_value = /*route*/ ctx[179].format === 'adrena'
			? 'Format fixed (Adrena Excel file)'
			: '');

			if (/*route*/ ctx[179].format === void 0) add_render_callback(select_change_handler_1);
			attr(div2, "class", "nt-route-info svelte-32n4r3");
			attr(div3, "class", "nt-route-card svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div0, input);
			input.checked = /*route*/ ctx[179].visible;
			append(div0, t0);
			append(div0, span0);
			append(span0, t1);
			append(div0, t2);
			append(div0, button);
			append(div3, t4);
			append(div3, div1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}

			append(div3, t5);
			append(div3, div2);
			append(div2, span1);
			append(span1, t6);
			append(span1, t7);
			append(div2, t8);
			append(div2, select);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			append(select, option3);
			select_option(select, /*route*/ ctx[179].format, true);
			append(div3, t13);
			if (if_block) if_block.m(div3, null);
			append(div3, t14);

			if (!mounted) {
				dispose = [
					listen(input, "change", input_change_handler),
					listen(input, "change", change_handler),
					listen(button, "click", click_handler_1),
					listen(select, "change", select_change_handler_1),
					listen(select, "change", change_handler_1)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*routes*/ 1) {
				input.checked = /*route*/ ctx[179].visible;
			}

			if (dirty[0] & /*routes*/ 1 && t1_value !== (t1_value = /*route*/ ctx[179].name + "")) set_data(t1, t1_value);

			if (dirty[0] & /*routes*/ 1) {
				set_style(span0, "color", /*route*/ ctx[179].color);
			}

			if (dirty[0] & /*routes*/ 1 | dirty[1] & /*COLORS, changeRouteColor*/ 69632) {
				each_value_5 = ensure_array_like(/*COLORS*/ ctx[43]);
				let i;

				for (i = 0; i < each_value_5.length; i += 1) {
					const child_ctx = get_each_context_5(ctx, each_value_5, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_5(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_5.length;
			}

			if (dirty[0] & /*routes*/ 1 && t6_value !== (t6_value = /*route*/ ctx[179].waypoints.length + "")) set_data(t6, t6_value);

			if (dirty[0] & /*routes*/ 1 && select_disabled_value !== (select_disabled_value = /*route*/ ctx[179].format === 'adrena')) {
				select.disabled = select_disabled_value;
			}

			if (dirty[0] & /*routes*/ 1 && select_title_value !== (select_title_value = /*route*/ ctx[179].format === 'adrena'
			? 'Format fixed (Adrena Excel file)'
			: '')) {
				attr(select, "title", select_title_value);
			}

			if (dirty[0] & /*routes*/ 1) {
				select_option(select, /*route*/ ctx[179].format);
			}

			if (/*route*/ ctx[179].visible) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_17(ctx);
					if_block.c();
					if_block.m(div3, t14);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (161:8) {#if showPointsPanel}
function create_if_block_15(ctx) {
	let div3;
	let div0;
	let label0;
	let t1;
	let input0;
	let t2;
	let span0;
	let t4;
	let input1;
	let t5;
	let select0;
	let option0;
	let option1;
	let t8;
	let div1;
	let label1;
	let t10;
	let input2;
	let t11;
	let span1;
	let t13;
	let input3;
	let t14;
	let select1;
	let option2;
	let option3;
	let t17;
	let input4;
	let t18;
	let div2;
	let t19;
	let button;
	let t21;
	let t22;
	let each1_anchor;
	let mounted;
	let dispose;
	let each_value_3 = ensure_array_like(/*COLORS*/ ctx[43]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks_1[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let if_block = /*ptError*/ ctx[22] && create_if_block_16(ctx);
	let each_value_1 = ensure_array_like(/*manualPoints*/ ctx[13]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			label0 = element("label");
			label0.textContent = "Lat";
			t1 = space();
			input0 = element("input");
			t2 = space();
			span0 = element("span");
			span0.textContent = "°";
			t4 = space();
			input1 = element("input");
			t5 = space();
			select0 = element("select");
			option0 = element("option");
			option0.textContent = "N";
			option1 = element("option");
			option1.textContent = "S";
			t8 = space();
			div1 = element("div");
			label1 = element("label");
			label1.textContent = "Lon";
			t10 = space();
			input2 = element("input");
			t11 = space();
			span1 = element("span");
			span1.textContent = "°";
			t13 = space();
			input3 = element("input");
			t14 = space();
			select1 = element("select");
			option2 = element("option");
			option2.textContent = "W";
			option3 = element("option");
			option3.textContent = "E";
			t17 = space();
			input4 = element("input");
			t18 = space();
			div2 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t19 = space();
			button = element("button");
			button.textContent = "➕ Add";
			t21 = space();
			if (if_block) if_block.c();
			t22 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			each1_anchor = empty();
			attr(label0, "class", "nt-point-label svelte-32n4r3");
			attr(input0, "class", "nt-point-input svelte-32n4r3");
			attr(input0, "placeholder", "48");
			attr(input0, "type", "number");
			attr(input0, "min", "0");
			attr(input0, "max", "90");
			attr(span0, "class", "nt-point-sep svelte-32n4r3");
			attr(input1, "class", "nt-point-input svelte-32n4r3");
			attr(input1, "placeholder", "12.345");
			attr(input1, "type", "number");
			attr(input1, "min", "0");
			attr(input1, "max", "60");
			attr(input1, "step", "0.001");
			option0.__value = "N";
			set_input_value(option0, option0.__value);
			option1.__value = "S";
			set_input_value(option1, option1.__value);
			attr(select0, "class", "nt-point-ns svelte-32n4r3");
			if (/*ptLatNS*/ ctx[16] === void 0) add_render_callback(() => /*select0_change_handler*/ ctx[88].call(select0));
			attr(div0, "class", "nt-point-row svelte-32n4r3");
			attr(label1, "class", "nt-point-label svelte-32n4r3");
			attr(input2, "class", "nt-point-input svelte-32n4r3");
			attr(input2, "placeholder", "002");
			attr(input2, "type", "number");
			attr(input2, "min", "0");
			attr(input2, "max", "180");
			attr(span1, "class", "nt-point-sep svelte-32n4r3");
			attr(input3, "class", "nt-point-input svelte-32n4r3");
			attr(input3, "placeholder", "34.567");
			attr(input3, "type", "number");
			attr(input3, "min", "0");
			attr(input3, "max", "60");
			attr(input3, "step", "0.001");
			option2.__value = "W";
			set_input_value(option2, option2.__value);
			option3.__value = "E";
			set_input_value(option3, option3.__value);
			attr(select1, "class", "nt-point-ns svelte-32n4r3");
			if (/*ptLonEW*/ ctx[19] === void 0) add_render_callback(() => /*select1_change_handler*/ ctx[91].call(select1));
			attr(div1, "class", "nt-point-row svelte-32n4r3");
			attr(input4, "class", "nt-point-name-input svelte-32n4r3");
			attr(input4, "placeholder", "Point name (optional)");
			attr(div2, "class", "nt-color-picker svelte-32n4r3");
			set_style(div2, "margin", "6px 0 8px");
			attr(button, "class", "nt-btn-fit svelte-32n4r3");
			attr(div3, "class", "nt-point-form svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div0, label0);
			append(div0, t1);
			append(div0, input0);
			set_input_value(input0, /*ptLatDeg*/ ctx[14]);
			append(div0, t2);
			append(div0, span0);
			append(div0, t4);
			append(div0, input1);
			set_input_value(input1, /*ptLatMin*/ ctx[15]);
			append(div0, t5);
			append(div0, select0);
			append(select0, option0);
			append(select0, option1);
			select_option(select0, /*ptLatNS*/ ctx[16], true);
			append(div3, t8);
			append(div3, div1);
			append(div1, label1);
			append(div1, t10);
			append(div1, input2);
			set_input_value(input2, /*ptLonDeg*/ ctx[17]);
			append(div1, t11);
			append(div1, span1);
			append(div1, t13);
			append(div1, input3);
			set_input_value(input3, /*ptLonMin*/ ctx[18]);
			append(div1, t14);
			append(div1, select1);
			append(select1, option2);
			append(select1, option3);
			select_option(select1, /*ptLonEW*/ ctx[19], true);
			append(div3, t17);
			append(div3, input4);
			set_input_value(input4, /*ptName*/ ctx[20]);
			append(div3, t18);
			append(div3, div2);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div2, null);
				}
			}

			append(div3, t19);
			append(div3, button);
			append(div3, t21);
			if (if_block) if_block.m(div3, null);
			insert(target, t22, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(target, anchor);
				}
			}

			insert(target, each1_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(input0, "input", /*input0_input_handler*/ ctx[86]),
					listen(input1, "input", /*input1_input_handler*/ ctx[87]),
					listen(select0, "change", /*select0_change_handler*/ ctx[88]),
					listen(input2, "input", /*input2_input_handler*/ ctx[89]),
					listen(input3, "input", /*input3_input_handler*/ ctx[90]),
					listen(select1, "change", /*select1_change_handler*/ ctx[91]),
					listen(input4, "input", /*input4_input_handler*/ ctx[92]),
					listen(button, "click", /*addManualPoint*/ ctx[54])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*ptLatDeg*/ 16384 && to_number(input0.value) !== /*ptLatDeg*/ ctx[14]) {
				set_input_value(input0, /*ptLatDeg*/ ctx[14]);
			}

			if (dirty[0] & /*ptLatMin*/ 32768 && to_number(input1.value) !== /*ptLatMin*/ ctx[15]) {
				set_input_value(input1, /*ptLatMin*/ ctx[15]);
			}

			if (dirty[0] & /*ptLatNS*/ 65536) {
				select_option(select0, /*ptLatNS*/ ctx[16]);
			}

			if (dirty[0] & /*ptLonDeg*/ 131072 && to_number(input2.value) !== /*ptLonDeg*/ ctx[17]) {
				set_input_value(input2, /*ptLonDeg*/ ctx[17]);
			}

			if (dirty[0] & /*ptLonMin*/ 262144 && to_number(input3.value) !== /*ptLonMin*/ ctx[18]) {
				set_input_value(input3, /*ptLonMin*/ ctx[18]);
			}

			if (dirty[0] & /*ptLonEW*/ 524288) {
				select_option(select1, /*ptLonEW*/ ctx[19]);
			}

			if (dirty[0] & /*ptName*/ 1048576 && input4.value !== /*ptName*/ ctx[20]) {
				set_input_value(input4, /*ptName*/ ctx[20]);
			}

			if (dirty[0] & /*ptColor*/ 2097152 | dirty[1] & /*COLORS*/ 4096) {
				each_value_3 = ensure_array_like(/*COLORS*/ ctx[43]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_3(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div2, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_3.length;
			}

			if (/*ptError*/ ctx[22]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_16(ctx);
					if_block.c();
					if_block.m(div3, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*manualPoints*/ 8192 | dirty[1] & /*COLORS, changePointColor, removePoint, togglePoint*/ 117444608) {
				each_value_1 = ensure_array_like(/*manualPoints*/ ctx[13]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(each1_anchor.parentNode, each1_anchor);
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
				detach(div3);
				detach(t22);
				detach(each1_anchor);
			}

			destroy_each(each_blocks_1, detaching);
			if (if_block) if_block.d();
			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (183:20) {#each COLORS as color}
function create_each_block_3(ctx) {
	let button;
	let mounted;
	let dispose;

	function click_handler_5() {
		return /*click_handler_5*/ ctx[93](/*color*/ ctx[174]);
	}

	return {
		c() {
			button = element("button");
			attr(button, "class", "nt-color-swatch svelte-32n4r3");
			set_style(button, "background", /*color*/ ctx[174]);
			toggle_class(button, "nt-color-swatch--active", /*ptColor*/ ctx[21] === /*color*/ ctx[174]);
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_5);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*ptColor*/ 2097152 | dirty[1] & /*COLORS*/ 4096) {
				toggle_class(button, "nt-color-swatch--active", /*ptColor*/ ctx[21] === /*color*/ ctx[174]);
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

// (193:16) {#if ptError}
function create_if_block_16(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*ptError*/ ctx[22]);
			attr(div, "class", "nt-error svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*ptError*/ 4194304) set_data(t, /*ptError*/ ctx[22]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (207:24) {#each COLORS as color}
function create_each_block_2(ctx) {
	let button;
	let mounted;
	let dispose;

	function click_handler_7() {
		return /*click_handler_7*/ ctx[97](/*idx*/ ctx[173], /*color*/ ctx[174]);
	}

	return {
		c() {
			button = element("button");
			attr(button, "class", "nt-color-swatch svelte-32n4r3");
			set_style(button, "background", /*color*/ ctx[174]);
			toggle_class(button, "nt-color-swatch--active", /*pt*/ ctx[171].color === /*color*/ ctx[174]);
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_7);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*manualPoints*/ 8192 | dirty[1] & /*COLORS*/ 4096) {
				toggle_class(button, "nt-color-swatch--active", /*pt*/ ctx[171].color === /*color*/ ctx[174]);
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

// (196:12) {#each manualPoints as pt, idx}
function create_each_block_1(ctx) {
	let div3;
	let div0;
	let input;
	let t0;
	let span;
	let t1_value = /*pt*/ ctx[171].name + "";
	let t1;
	let t2;
	let button;
	let t4;
	let div1;
	let t5_value = formatDMS(/*pt*/ ctx[171].lat, 'NS') + "";
	let t5;
	let t6;
	let t7_value = formatDMS(/*pt*/ ctx[171].lon, 'EW') + "";
	let t7;
	let t8;
	let div2;
	let t9;
	let mounted;
	let dispose;

	function input_change_handler_1() {
		/*input_change_handler_1*/ ctx[94].call(input, /*each_value_1*/ ctx[172], /*idx*/ ctx[173]);
	}

	function change_handler_5() {
		return /*change_handler_5*/ ctx[95](/*idx*/ ctx[173]);
	}

	function click_handler_6() {
		return /*click_handler_6*/ ctx[96](/*idx*/ ctx[173]);
	}

	let each_value_2 = ensure_array_like(/*COLORS*/ ctx[43]);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			input = element("input");
			t0 = space();
			span = element("span");
			t1 = text(t1_value);
			t2 = space();
			button = element("button");
			button.textContent = "🗑";
			t4 = space();
			div1 = element("div");
			t5 = text(t5_value);
			t6 = text(" — ");
			t7 = text(t7_value);
			t8 = space();
			div2 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t9 = space();
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-32n4r3");
			attr(span, "class", "nt-route-name svelte-32n4r3");
			set_style(span, "color", /*pt*/ ctx[171].color);
			attr(button, "class", "nt-btn-remove svelte-32n4r3");
			attr(div0, "class", "nt-route-header svelte-32n4r3");
			set_style(div1, "font-size", "10px");
			set_style(div1, "color", "#aaa");
			set_style(div1, "padding", "0 2px 4px");
			attr(div2, "class", "nt-color-picker svelte-32n4r3");
			attr(div3, "class", "nt-route-card svelte-32n4r3");
			set_style(div3, "margin-top", "6px");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div0, input);
			input.checked = /*pt*/ ctx[171].visible;
			append(div0, t0);
			append(div0, span);
			append(span, t1);
			append(div0, t2);
			append(div0, button);
			append(div3, t4);
			append(div3, div1);
			append(div1, t5);
			append(div1, t6);
			append(div1, t7);
			append(div3, t8);
			append(div3, div2);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div2, null);
				}
			}

			append(div3, t9);

			if (!mounted) {
				dispose = [
					listen(input, "change", input_change_handler_1),
					listen(input, "change", change_handler_5),
					listen(button, "click", click_handler_6)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*manualPoints*/ 8192) {
				input.checked = /*pt*/ ctx[171].visible;
			}

			if (dirty[0] & /*manualPoints*/ 8192 && t1_value !== (t1_value = /*pt*/ ctx[171].name + "")) set_data(t1, t1_value);

			if (dirty[0] & /*manualPoints*/ 8192) {
				set_style(span, "color", /*pt*/ ctx[171].color);
			}

			if (dirty[0] & /*manualPoints*/ 8192 && t5_value !== (t5_value = formatDMS(/*pt*/ ctx[171].lat, 'NS') + "")) set_data(t5, t5_value);
			if (dirty[0] & /*manualPoints*/ 8192 && t7_value !== (t7_value = formatDMS(/*pt*/ ctx[171].lon, 'EW') + "")) set_data(t7, t7_value);

			if (dirty[0] & /*manualPoints*/ 8192 | dirty[1] & /*COLORS, changePointColor*/ 67112960) {
				each_value_2 = ensure_array_like(/*COLORS*/ ctx[43]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div2, null);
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
				detach(div3);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (235:8) {#if showOSMPanel}
function create_if_block_7(ctx) {
	let div1;
	let t0;
	let div0;
	let t10;
	let label;
	let input;
	let t11;
	let span;
	let t13;
	let t14;
	let mounted;
	let dispose;
	let if_block0 = /*TILES_BASE_URL_IS_PLACEHOLDER*/ ctx[58] && create_if_block_14();

	function select_block_type_1(ctx, dirty) {
		if (/*currentZoom*/ ctx[26] < TILE_MIN_ZOOM) return create_if_block_9;
		if (/*tooManyTilesForView*/ ctx[32]) return create_if_block_10;
		return create_else_block;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block1 = current_block_type(ctx);
	let if_block2 = /*seamarkError*/ ctx[25] && create_if_block_8(ctx);

	return {
		c() {
			div1 = element("div");
			if (if_block0) if_block0.c();
			t0 = space();
			div0 = element("div");
			div0.innerHTML = `🗺️ Seamark data: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" class="svelte-32n4r3">OpenStreetMap contributors</a>, published under the <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener" class="svelte-32n4r3">ODbL licence</a>. Rendering/styling based on the <a href="https://www.openseamap.org" target="_blank" rel="noopener" class="svelte-32n4r3">OpenSeaMap</a> project. Beacon photos (French buoyage only): © <a href="https://data.shom.fr" target="_blank" rel="noopener" class="svelte-32n4r3">SHOM / DGAMPA</a>.`;
			t10 = space();
			label = element("label");
			input = element("input");
			t11 = space();
			span = element("span");
			span.textContent = "Show seamarks";
			t13 = space();
			if_block1.c();
			t14 = space();
			if (if_block2) if_block2.c();
			attr(div0, "class", "nt-attribution svelte-32n4r3");
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-32n4r3");
			attr(label, "class", "nt-checkbox svelte-32n4r3");
			set_style(div1, "padding", "8px 6px");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			if (if_block0) if_block0.m(div1, null);
			append(div1, t0);
			append(div1, div0);
			append(div1, t10);
			append(div1, label);
			append(label, input);
			input.checked = /*seamarksVisible*/ ctx[24];
			append(label, t11);
			append(label, span);
			append(div1, t13);
			if_block1.m(div1, null);
			append(div1, t14);
			if (if_block2) if_block2.m(div1, null);

			if (!mounted) {
				dispose = [
					listen(input, "change", /*input_change_handler_2*/ ctx[99]),
					listen(input, "change", /*renderSeamarks*/ ctx[59])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*seamarksVisible*/ 16777216) {
				input.checked = /*seamarksVisible*/ ctx[24];
			}

			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(div1, t14);
				}
			}

			if (/*seamarkError*/ ctx[25]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_8(ctx);
					if_block2.c();
					if_block2.m(div1, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if (if_block0) if_block0.d();
			if_block1.d();
			if (if_block2) if_block2.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (237:16) {#if TILES_BASE_URL_IS_PLACEHOLDER}
function create_if_block_14(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "⚠️ TILES_BASE_URL is still the placeholder (YOUR_GITHUB_USER/YOUR_REPO) — edit it near the top of the OpenSeaMap section in plugin.svelte, then rebuild.";
			attr(div, "class", "nt-error svelte-32n4r3");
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

// (258:16) {:else}
function create_else_block(ctx) {
	let div;
	let t0;
	let t1;
	let t2_value = (/*loadedTileCount*/ ctx[28] > 1 ? 's' : '') + "";
	let t2;
	let t3;
	let t4;
	let t5;
	let t6_value = (/*seamarkFeatureCount*/ ctx[29] > 1 ? 's' : '') + "";
	let t6;
	let t7;
	let t8_value = /*currentZoom*/ ctx[26].toFixed(0) + "";
	let t8;
	let t9;
	let t10;
	let t11;
	let if_block2_anchor;
	let if_block0 = /*tilesLoading*/ ctx[27] && create_if_block_13();
	let if_block1 = /*attemptedTileCount*/ ctx[30] > 0 && /*emptyTileCount*/ ctx[31] === /*attemptedTileCount*/ ctx[30] && !/*TILES_BASE_URL_IS_PLACEHOLDER*/ ctx[58] && create_if_block_12();
	let if_block2 = /*seamarkFeatureCount*/ ctx[29] > 0 && /*seamarkFeatureCount*/ ctx[29] < 5 && /*currentZoom*/ ctx[26] < 12 && create_if_block_11();

	return {
		c() {
			div = element("div");
			t0 = text(/*loadedTileCount*/ ctx[28]);
			t1 = text(" tile");
			t2 = text(t2_value);
			t3 = text(" loaded · ");
			t4 = text(/*seamarkFeatureCount*/ ctx[29]);
			t5 = text(" object");
			t6 = text(t6_value);
			t7 = text(" visible at zoom ");
			t8 = text(t8_value);
			t9 = space();
			if (if_block0) if_block0.c();
			t10 = space();
			if (if_block1) if_block1.c();
			t11 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			attr(div, "class", "nt-hint svelte-32n4r3");
			set_style(div, "margin-top", "8px");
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
			if (if_block0) if_block0.m(div, null);
			insert(target, t10, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t11, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, if_block2_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*loadedTileCount*/ 268435456) set_data(t0, /*loadedTileCount*/ ctx[28]);
			if (dirty[0] & /*loadedTileCount*/ 268435456 && t2_value !== (t2_value = (/*loadedTileCount*/ ctx[28] > 1 ? 's' : '') + "")) set_data(t2, t2_value);
			if (dirty[0] & /*seamarkFeatureCount*/ 536870912) set_data(t4, /*seamarkFeatureCount*/ ctx[29]);
			if (dirty[0] & /*seamarkFeatureCount*/ 536870912 && t6_value !== (t6_value = (/*seamarkFeatureCount*/ ctx[29] > 1 ? 's' : '') + "")) set_data(t6, t6_value);
			if (dirty[0] & /*currentZoom*/ 67108864 && t8_value !== (t8_value = /*currentZoom*/ ctx[26].toFixed(0) + "")) set_data(t8, t8_value);

			if (/*tilesLoading*/ ctx[27]) {
				if (if_block0) ; else {
					if_block0 = create_if_block_13();
					if_block0.c();
					if_block0.m(div, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*attemptedTileCount*/ ctx[30] > 0 && /*emptyTileCount*/ ctx[31] === /*attemptedTileCount*/ ctx[30] && !/*TILES_BASE_URL_IS_PLACEHOLDER*/ ctx[58]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_12();
					if_block1.c();
					if_block1.m(t11.parentNode, t11);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*seamarkFeatureCount*/ ctx[29] > 0 && /*seamarkFeatureCount*/ ctx[29] < 5 && /*currentZoom*/ ctx[26] < 12) {
				if (if_block2) ; else {
					if_block2 = create_if_block_11();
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
				detach(div);
				detach(t10);
				detach(t11);
				detach(if_block2_anchor);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d(detaching);
			if (if_block2) if_block2.d(detaching);
		}
	};
}

// (254:46) 
function create_if_block_10(ctx) {
	let div;
	let t0;
	let t1;

	return {
		c() {
			div = element("div");
			t0 = text(/*pendingTileCount*/ ctx[33]);
			t1 = text(" tiles would be needed for this view — zoom in a bit more to load nautical chart tiles here.");
			attr(div, "class", "nt-tz-warn svelte-32n4r3");
			set_style(div, "margin-top", "8px");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[1] & /*pendingTileCount*/ 4) set_data(t0, /*pendingTileCount*/ ctx[33]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (250:16) {#if currentZoom < TILE_MIN_ZOOM}
function create_if_block_9(ctx) {
	let div;
	let t0;
	let t1;
	let t2;
	let t3_value = /*currentZoom*/ ctx[26].toFixed(0) + "";
	let t3;
	let t4;

	return {
		c() {
			div = element("div");
			t0 = text("Zoom in to level ");
			t1 = text(TILE_MIN_ZOOM);
			t2 = text("+ to load nautical chart tiles (");
			t3 = text(t3_value);
			t4 = text(" currently).");
			attr(div, "class", "nt-hint svelte-32n4r3");
			set_style(div, "margin-top", "8px");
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
			if (dirty[0] & /*currentZoom*/ 67108864 && t3_value !== (t3_value = /*currentZoom*/ ctx[26].toFixed(0) + "")) set_data(t3, t3_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (261:24) {#if tilesLoading}
function create_if_block_13(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = "· loading…";
			attr(span, "class", "nt-loading svelte-32n4r3");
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

// (263:20) {#if attemptedTileCount > 0 && emptyTileCount === attemptedTileCount && !TILES_BASE_URL_IS_PLACEHOLDER}
function create_if_block_12(ctx) {
	let div;
	let t0;
	let code;
	let t5;

	return {
		c() {
			div = element("div");
			t0 = text("Every tile fetched so far came back empty. Open ");
			code = element("code");
			code.textContent = `${TILES_BASE_URL}/${'{code}'}.geojson`;
			t5 = text(" directly in a browser tab to confirm the URL/branch/path are correct.");
			attr(div, "class", "nt-tz-warn svelte-32n4r3");
			set_style(div, "margin-top", "6px");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, code);
			append(div, t5);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (268:20) {#if seamarkFeatureCount > 0 && seamarkFeatureCount < 5 && currentZoom < 12}
function create_if_block_11(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Most \"OTHER\" category objects (rocks, berths, moorings…) only appear from zoom 12 — TSS/lighthouses/beacons appear earlier.";
			attr(div, "class", "nt-hint svelte-32n4r3");
			set_style(div, "margin-top", "6px");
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

// (275:16) {#if seamarkError}
function create_if_block_8(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*seamarkError*/ ctx[25]);
			attr(div, "class", "nt-error svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*seamarkError*/ 33554432) set_data(t, /*seamarkError*/ ctx[25]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (288:8) {#if showmeasurePanel}
function create_if_block_3(ctx) {
	let div1;
	let label;
	let input;
	let t0;
	let span;
	let t2;
	let div0;
	let t4;
	let t5;
	let mounted;
	let dispose;
	let if_block0 = /*pendingPoint*/ ctx[36] && create_if_block_6();
	let if_block1 = /*measurements*/ ctx[37].length > 0 && create_if_block_4(ctx);

	return {
		c() {
			div1 = element("div");
			label = element("label");
			input = element("input");
			t0 = space();
			span = element("span");
			span.textContent = "Enable (click on the map)";
			t2 = space();
			div0 = element("div");
			div0.textContent = "Click once for the start point, click again for the end point. Distance in nautical miles, true bearing.";
			t4 = space();
			if (if_block0) if_block0.c();
			t5 = space();
			if (if_block1) if_block1.c();
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-32n4r3");
			attr(label, "class", "nt-checkbox svelte-32n4r3");
			attr(div0, "class", "nt-hint svelte-32n4r3");
			set_style(div0, "margin-top", "6px");
			set_style(div1, "padding", "8px 6px");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, label);
			append(label, input);
			input.checked = /*measureActive*/ ctx[35];
			append(label, t0);
			append(label, span);
			append(div1, t2);
			append(div1, div0);
			append(div1, t4);
			if (if_block0) if_block0.m(div1, null);
			append(div1, t5);
			if (if_block1) if_block1.m(div1, null);

			if (!mounted) {
				dispose = [
					listen(input, "change", /*input_change_handler_3*/ ctx[101]),
					listen(input, "change", /*toggleMeasure*/ ctx[60])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[1] & /*measureActive*/ 16) {
				input.checked = /*measureActive*/ ctx[35];
			}

			if (/*pendingPoint*/ ctx[36]) {
				if (if_block0) ; else {
					if_block0 = create_if_block_6();
					if_block0.c();
					if_block0.m(div1, t5);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*measurements*/ ctx[37].length > 0) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_4(ctx);
					if_block1.c();
					if_block1.m(div1, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (298:16) {#if pendingPoint}
function create_if_block_6(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "🎯 Start point set — click again to set the end point";
			attr(div, "class", "nt-tz-warn svelte-32n4r3");
			set_style(div, "margin-top", "8px");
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

// (302:16) {#if measurements.length > 0}
function create_if_block_4(ctx) {
	let div;
	let each_blocks = [];
	let each_1_lookup = new Map();
	let t0;
	let button;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(/*measurements*/ ctx[37]);
	const get_key = ctx => /*m*/ ctx[168].id;

	for (let i = 0; i < each_value.length; i += 1) {
		let child_ctx = get_each_context(ctx, each_value, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block(key, child_ctx));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t0 = space();
			button = element("button");
			button.textContent = "🗑 Clear all";
			attr(div, "class", "nt-measure-list svelte-32n4r3");
			attr(button, "class", "nt-btn-remove svelte-32n4r3");
			set_style(button, "width", "100%");
			set_style(button, "margin-top", "8px");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}

			insert(target, t0, anchor);
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", /*clearAllMeasurements*/ ctx[64]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[1] & /*measurements, onMeasureLatLonEdit*/ 1073741888 | dirty[2] & /*onMeasureDistBrgEdit, removeMeasurement*/ 3) {
				each_value = ensure_array_like(/*measurements*/ ctx[37]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value, each_1_lookup, div, destroy_block, create_each_block, null, get_each_context);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t0);
				detach(button);
			}

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}

			mounted = false;
			dispose();
		}
	};
}

// (314:32) {#if m.editing}
function create_if_block_5(ctx) {
	let div5;
	let div0;
	let label0;
	let input0;
	let input0_name_value;
	let input0_checked_value;
	let t0;
	let span0;
	let t2;
	let label1;
	let input1;
	let input1_name_value;
	let input1_checked_value;
	let t3;
	let span1;
	let t5;
	let div1;
	let span2;
	let t7;
	let input2;
	let t8;
	let input3;
	let t9;
	let div2;
	let span3;
	let t11;
	let input4;
	let t12;
	let input5;
	let t13;
	let div3;
	let span4;
	let t15;
	let input6;
	let t16;
	let input7;
	let t17;
	let div4;
	let mounted;
	let dispose;

	function change_handler_6() {
		return /*change_handler_6*/ ctx[104](/*m*/ ctx[168], /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function change_handler_7() {
		return /*change_handler_7*/ ctx[105](/*m*/ ctx[168], /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function input2_input_handler_1() {
		/*input2_input_handler_1*/ ctx[106].call(input2, /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function change_handler_8() {
		return /*change_handler_8*/ ctx[107](/*m*/ ctx[168]);
	}

	function input3_input_handler_1() {
		/*input3_input_handler_1*/ ctx[108].call(input3, /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function change_handler_9() {
		return /*change_handler_9*/ ctx[109](/*m*/ ctx[168]);
	}

	function input4_input_handler_1() {
		/*input4_input_handler_1*/ ctx[110].call(input4, /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function change_handler_10() {
		return /*change_handler_10*/ ctx[111](/*m*/ ctx[168]);
	}

	function input5_input_handler() {
		/*input5_input_handler*/ ctx[112].call(input5, /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function change_handler_11() {
		return /*change_handler_11*/ ctx[113](/*m*/ ctx[168]);
	}

	function input6_input_handler() {
		/*input6_input_handler*/ ctx[114].call(input6, /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function change_handler_12() {
		return /*change_handler_12*/ ctx[115](/*m*/ ctx[168]);
	}

	function input7_input_handler() {
		/*input7_input_handler*/ ctx[116].call(input7, /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function change_handler_13() {
		return /*change_handler_13*/ ctx[117](/*m*/ ctx[168]);
	}

	return {
		c() {
			div5 = element("div");
			div0 = element("div");
			label0 = element("label");
			input0 = element("input");
			t0 = space();
			span0 = element("span");
			span0.textContent = "Lock A";
			t2 = space();
			label1 = element("label");
			input1 = element("input");
			t3 = space();
			span1 = element("span");
			span1.textContent = "Lock B";
			t5 = space();
			div1 = element("div");
			span2 = element("span");
			span2.textContent = "A (lat/lon)";
			t7 = space();
			input2 = element("input");
			t8 = space();
			input3 = element("input");
			t9 = space();
			div2 = element("div");
			span3 = element("span");
			span3.textContent = "B (lat/lon)";
			t11 = space();
			input4 = element("input");
			t12 = space();
			input5 = element("input");
			t13 = space();
			div3 = element("div");
			span4 = element("span");
			span4.textContent = "Distance (NM) / Bearing (°)";
			t15 = space();
			input6 = element("input");
			t16 = space();
			input7 = element("input");
			t17 = space();
			div4 = element("div");
			div4.textContent = "Editing distance/bearing moves the point that is NOT locked.";
			attr(input0, "type", "radio");
			attr(input0, "name", input0_name_value = "lock-" + /*m*/ ctx[168].id);
			input0.checked = input0_checked_value = /*m*/ ctx[168].locked === 'start';
			attr(label0, "class", "nt-radio svelte-32n4r3");
			attr(input1, "type", "radio");
			attr(input1, "name", input1_name_value = "lock-" + /*m*/ ctx[168].id);
			input1.checked = input1_checked_value = /*m*/ ctx[168].locked === 'end';
			attr(label1, "class", "nt-radio svelte-32n4r3");
			attr(div0, "class", "nt-measure-lock-row svelte-32n4r3");
			attr(span2, "class", "nt-measure-point-label svelte-32n4r3");
			attr(input2, "class", "nt-measure-coord-input svelte-32n4r3");
			attr(input2, "type", "number");
			attr(input2, "step", "0.0001");
			attr(input3, "class", "nt-measure-coord-input svelte-32n4r3");
			attr(input3, "type", "number");
			attr(input3, "step", "0.0001");
			attr(div1, "class", "nt-measure-point-grid svelte-32n4r3");
			attr(span3, "class", "nt-measure-point-label svelte-32n4r3");
			attr(input4, "class", "nt-measure-coord-input svelte-32n4r3");
			attr(input4, "type", "number");
			attr(input4, "step", "0.0001");
			attr(input5, "class", "nt-measure-coord-input svelte-32n4r3");
			attr(input5, "type", "number");
			attr(input5, "step", "0.0001");
			attr(div2, "class", "nt-measure-point-grid svelte-32n4r3");
			attr(span4, "class", "nt-measure-point-label svelte-32n4r3");
			attr(input6, "class", "nt-measure-coord-input svelte-32n4r3");
			attr(input6, "type", "number");
			attr(input6, "step", "0.01");
			attr(input7, "class", "nt-measure-coord-input svelte-32n4r3");
			attr(input7, "type", "number");
			attr(input7, "step", "1");
			attr(div3, "class", "nt-measure-point-grid svelte-32n4r3");
			attr(div4, "class", "nt-hint svelte-32n4r3");
			attr(div5, "class", "nt-measure-edit svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div5, anchor);
			append(div5, div0);
			append(div0, label0);
			append(label0, input0);
			append(label0, t0);
			append(label0, span0);
			append(div0, t2);
			append(div0, label1);
			append(label1, input1);
			append(label1, t3);
			append(label1, span1);
			append(div5, t5);
			append(div5, div1);
			append(div1, span2);
			append(div1, t7);
			append(div1, input2);
			set_input_value(input2, /*m*/ ctx[168].startLat);
			append(div1, t8);
			append(div1, input3);
			set_input_value(input3, /*m*/ ctx[168].startLon);
			append(div5, t9);
			append(div5, div2);
			append(div2, span3);
			append(div2, t11);
			append(div2, input4);
			set_input_value(input4, /*m*/ ctx[168].endLat);
			append(div2, t12);
			append(div2, input5);
			set_input_value(input5, /*m*/ ctx[168].endLon);
			append(div5, t13);
			append(div5, div3);
			append(div3, span4);
			append(div3, t15);
			append(div3, input6);
			set_input_value(input6, /*m*/ ctx[168].distNM);
			append(div3, t16);
			append(div3, input7);
			set_input_value(input7, /*m*/ ctx[168].brg);
			append(div5, t17);
			append(div5, div4);

			if (!mounted) {
				dispose = [
					listen(input0, "change", change_handler_6),
					listen(input1, "change", change_handler_7),
					listen(input2, "input", input2_input_handler_1),
					listen(input2, "change", change_handler_8),
					listen(input3, "input", input3_input_handler_1),
					listen(input3, "change", change_handler_9),
					listen(input4, "input", input4_input_handler_1),
					listen(input4, "change", change_handler_10),
					listen(input5, "input", input5_input_handler),
					listen(input5, "change", change_handler_11),
					listen(input6, "input", input6_input_handler),
					listen(input6, "change", change_handler_12),
					listen(input7, "input", input7_input_handler),
					listen(input7, "change", change_handler_13)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[1] & /*measurements*/ 64 && input0_name_value !== (input0_name_value = "lock-" + /*m*/ ctx[168].id)) {
				attr(input0, "name", input0_name_value);
			}

			if (dirty[1] & /*measurements*/ 64 && input0_checked_value !== (input0_checked_value = /*m*/ ctx[168].locked === 'start')) {
				input0.checked = input0_checked_value;
			}

			if (dirty[1] & /*measurements*/ 64 && input1_name_value !== (input1_name_value = "lock-" + /*m*/ ctx[168].id)) {
				attr(input1, "name", input1_name_value);
			}

			if (dirty[1] & /*measurements*/ 64 && input1_checked_value !== (input1_checked_value = /*m*/ ctx[168].locked === 'end')) {
				input1.checked = input1_checked_value;
			}

			if (dirty[1] & /*measurements*/ 64 && to_number(input2.value) !== /*m*/ ctx[168].startLat) {
				set_input_value(input2, /*m*/ ctx[168].startLat);
			}

			if (dirty[1] & /*measurements*/ 64 && to_number(input3.value) !== /*m*/ ctx[168].startLon) {
				set_input_value(input3, /*m*/ ctx[168].startLon);
			}

			if (dirty[1] & /*measurements*/ 64 && to_number(input4.value) !== /*m*/ ctx[168].endLat) {
				set_input_value(input4, /*m*/ ctx[168].endLat);
			}

			if (dirty[1] & /*measurements*/ 64 && to_number(input5.value) !== /*m*/ ctx[168].endLon) {
				set_input_value(input5, /*m*/ ctx[168].endLon);
			}

			if (dirty[1] & /*measurements*/ 64 && to_number(input6.value) !== /*m*/ ctx[168].distNM) {
				set_input_value(input6, /*m*/ ctx[168].distNM);
			}

			if (dirty[1] & /*measurements*/ 64 && to_number(input7.value) !== /*m*/ ctx[168].brg) {
				set_input_value(input7, /*m*/ ctx[168].brg);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div5);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (304:24) {#each measurements as m, mi (m.id)}
function create_each_block(key_1, ctx) {
	let div2;
	let div1;
	let span;
	let t0;
	let t1_value = /*mi*/ ctx[170] + 1 + "";
	let t1;
	let t2;
	let t3_value = /*m*/ ctx[168].distNM.toFixed(2) + "";
	let t3;
	let t4;
	let t5_value = /*m*/ ctx[168].brg.toFixed(0) + "";
	let t5;
	let t6;
	let t7;
	let div0;
	let button0;
	let t8_value = (/*m*/ ctx[168].editing ? '▲' : '✏️') + "";
	let t8;
	let t9;
	let button1;
	let t11;
	let t12;
	let mounted;
	let dispose;

	function click_handler_10() {
		return /*click_handler_10*/ ctx[102](/*m*/ ctx[168], /*each_value*/ ctx[169], /*mi*/ ctx[170]);
	}

	function click_handler_11() {
		return /*click_handler_11*/ ctx[103](/*m*/ ctx[168]);
	}

	let if_block = /*m*/ ctx[168].editing && create_if_block_5(ctx);

	return {
		key: key_1,
		first: null,
		c() {
			div2 = element("div");
			div1 = element("div");
			span = element("span");
			t0 = text("#");
			t1 = text(t1_value);
			t2 = text(" — ");
			t3 = text(t3_value);
			t4 = text(" NM / ");
			t5 = text(t5_value);
			t6 = text("°");
			t7 = space();
			div0 = element("div");
			button0 = element("button");
			t8 = text(t8_value);
			t9 = space();
			button1 = element("button");
			button1.textContent = "🗑";
			t11 = space();
			if (if_block) if_block.c();
			t12 = space();
			attr(button0, "class", "nt-btn-edit svelte-32n4r3");
			attr(button1, "class", "nt-btn-remove svelte-32n4r3");
			attr(div0, "class", "nt-measure-item-actions svelte-32n4r3");
			attr(div1, "class", "nt-measure-item-row svelte-32n4r3");
			attr(div2, "class", "nt-measure-item svelte-32n4r3");
			this.first = div2;
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div1);
			append(div1, span);
			append(span, t0);
			append(span, t1);
			append(span, t2);
			append(span, t3);
			append(span, t4);
			append(span, t5);
			append(span, t6);
			append(div1, t7);
			append(div1, div0);
			append(div0, button0);
			append(button0, t8);
			append(div0, t9);
			append(div0, button1);
			append(div2, t11);
			if (if_block) if_block.m(div2, null);
			append(div2, t12);

			if (!mounted) {
				dispose = [
					listen(button0, "click", click_handler_10),
					listen(button1, "click", click_handler_11)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[1] & /*measurements*/ 64 && t1_value !== (t1_value = /*mi*/ ctx[170] + 1 + "")) set_data(t1, t1_value);
			if (dirty[1] & /*measurements*/ 64 && t3_value !== (t3_value = /*m*/ ctx[168].distNM.toFixed(2) + "")) set_data(t3, t3_value);
			if (dirty[1] & /*measurements*/ 64 && t5_value !== (t5_value = /*m*/ ctx[168].brg.toFixed(0) + "")) set_data(t5, t5_value);
			if (dirty[1] & /*measurements*/ 64 && t8_value !== (t8_value = (/*m*/ ctx[168].editing ? '▲' : '✏️') + "")) set_data(t8, t8_value);

			if (/*m*/ ctx[168].editing) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_5(ctx);
					if_block.c();
					if_block.m(div2, t12);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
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

// (360:8) {#if showWSPanel}
function create_if_block_2(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.innerHTML = `<span class="nt-hint svelte-32n4r3">WeatherScore: coming soon — automatic selection of the best weather model at sea.</span>`;
			set_style(div, "padding", "6px 4px");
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
	let div2;
	let div0;
	let t0;
	let strong;
	let t2;
	let t3;
	let div1;
	let t4_value = (/*panelVisible*/ ctx[5] ? 'Hide' : 'Show') + "";
	let t4;
	let t5;
	let if_block1_anchor;
	let mounted;
	let dispose;
	let if_block0 = /*routes*/ ctx[0].length > 0 && create_if_block_21(ctx);
	let if_block1 = /*panelVisible*/ ctx[5] && create_if_block(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			t0 = text("⛵ ");
			strong = element("strong");
			strong.textContent = "Nav tools";
			t2 = space();
			if (if_block0) if_block0.c();
			t3 = space();
			div1 = element("div");
			t4 = text(t4_value);
			t5 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			attr(div0, "class", "nt-mini-content svelte-32n4r3");
			attr(div1, "class", "button size-s");
			attr(div2, "class", "nt-mini svelte-32n4r3");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, t0);
			append(div0, strong);
			append(div0, t2);
			if (if_block0) if_block0.m(div0, null);
			append(div2, t3);
			append(div2, div1);
			append(div1, t4);
			insert(target, t5, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);

			if (!mounted) {
				dispose = listen(div1, "click", /*togglePanelVisible*/ ctx[40]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*routes*/ ctx[0].length > 0) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_21(ctx);
					if_block0.c();
					if_block0.m(div0, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*panelVisible*/ 32 && t4_value !== (t4_value = (/*panelVisible*/ ctx[5] ? 'Hide' : 'Show') + "")) set_data(t4, t4_value);

			if (/*panelVisible*/ ctx[5]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block(ctx);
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
				detach(div2);
				detach(t5);
				detach(if_block1_anchor);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d(detaching);
			mounted = false;
			dispose();
		}
	};
}
const TILES_BASE_URL = 'https://cdn.jsdelivr.net/gh/YannKerherve/route@main/tiles';
const TILE_MIN_ZOOM = 8;
const MAX_TILES_PER_VIEW = 150;
const TILE_FETCH_BATCH_SIZE = 16;
const SHOM_PHOTO_BASE_URL = 'https://services.data.shom.fr/static/imagettes/BALISAGE/';
const SHOM_ID_RE = /FR\d{15}/;
const EARTH_RADIUS_NM = 3440.065;

function fixTimestampRollover(waypoints) {
	for (let i = 1; i < waypoints.length; i++) {
		while (waypoints[i].time !== null && waypoints[i - 1].time !== null && waypoints[i].time < waypoints[i - 1].time) {
			waypoints[i].time = addOneMonth(waypoints[i].time);
		}
	}
}

function addOneMonth(ts) {
	const d = new Date(ts);
	d.setUTCMonth(d.getUTCMonth() + 1);
	return d.getTime();
}

function detectTimezone(header) {
	const tzRe = /(?:UTC|GMT)([+-]\d{1,2})(?::\d{2})?/i;

	for (const h of header) {
		const m = h.match(tzRe);
		if (m) return parseInt(m[1], 10);
	}

	return null;
}

function cleanNum(val) {
	if (!val) return 0;
	return parseFloat(val.replace(/[^\d.-]/g, '')) || 0;
}

function parseLatLonTactics(raw) {
	if (!raw) return null;
	const clean = raw.replace(/[^\x00-\x7F]/g, ' ').trim();
	const m = clean.match(/^(\d+)[°\s]+(\d+(?:\.\d+)?)['\s]+([NSEW])$/i);
	if (!m) return null;
	const dec = parseFloat(m[1]) + parseFloat(m[2]) / 60;

	return m[3].toUpperCase() === 'S' || m[3].toUpperCase() === 'W'
	? -dec
	: dec;
}

function parseLatLonSimSail(raw) {
	if (!raw) return null;
	const clean = raw.replace(/[^\x00-\x7F]/g, ' ').trim();
	const m = clean.match(/^(\d+)[°\s]*([NSEW])\s+(\d+)[']\s+(\d+)/i);
	if (!m) return null;
	const deg = parseFloat(m[1]);
	const min = parseFloat(m[3]) + parseFloat(m[4]) / 1000;
	const dec = deg + min / 60;

	return m[2].toUpperCase() === 'S' || m[2].toUpperCase() === 'W'
	? -dec
	: dec;
}

function parseLatLonAdrena(raw) {
	if (!raw) return null;
	const clean = raw.trim();
	const m = clean.match(/^(\d+)[°\s]+(\d+[,\.]\d+)\s*([NSEW])$/i);
	if (!m) return null;
	const dec = parseFloat(m[1]) + parseFloat(m[2].replace(',', '.')) / 60;

	return m[3].toUpperCase() === 'S' || m[3].toUpperCase() === 'W'
	? -dec
	: dec;
}

function parseTimestampTactics(raw) {
	const m = raw?.trim().match(/^([a-zA-Z]+ \d+),\s*(\d{1,2}):(\d{2})$/);
	if (!m) return null;
	return new Date(`${m[1]} ${new Date().getFullYear()} ${m[2]}:${m[3]}:00 UTC`).getTime();
}

function parseTimestampSimSail(raw) {
	const m = raw?.trim().match(/^(\d{2})\/(\d{2})\s*-\s*(\d{2}):(\d{2}):(\d{2})$/);
	if (!m) return null;
	const year = new Date().getFullYear();
	return Date.UTC(year, parseInt(m[2]) - 1, parseInt(m[1]), parseInt(m[3]), parseInt(m[4]), parseInt(m[5]));
}

function parseTimestampAdrena(raw, year) {
	const m = raw?.trim().match(/^(\d{2})\/(\d{2})\s+(\d{2}):(\d{2})/);
	if (!m) return null;
	const y = year ?? new Date().getFullYear();
	return Date.UTC(y, parseInt(m[2]) - 1, parseInt(m[1]), parseInt(m[3]), parseInt(m[4]), 0);
}

function detectFormat(header) {
	const lower = header.map(h => h.toLowerCase());
	if (lower.includes('wp') && lower.includes('brake power')) return 'tactics';
	if (lower.includes('time') && lower.includes('btw') && lower.includes('htsgw')) return 'simsail';
	return 'unknown';
}

function shortestAngleLerp(a, b, ratio) {
	let diff = (b - a + 540) % 360 - 180;
	return (a + diff * ratio + 360) % 360;
}

function getInterpolatedPosition(ts, waypoints) {
	if (waypoints.length === 0) return null;
	let a = waypoints[0];
	let b = waypoints[waypoints.length - 1];
	if (ts <= a.time) return a;
	if (ts >= b.time) return b;

	for (let i = 0; i < waypoints.length - 1; i++) {
		if (ts >= waypoints[i].time && ts <= waypoints[i + 1].time) {
			a = waypoints[i];
			b = waypoints[i + 1];
			break;
		}
	}

	const ratio = (ts - a.time) / (b.time - a.time);

	return {
		lat: a.lat + (b.lat - a.lat) * ratio,
		lon: a.lon + (b.lon - a.lon) * ratio,
		cog: shortestAngleLerp(a.cog, b.cog, ratio),
		sog: a.sog + (b.sog - a.sog) * ratio,
		tws: a.tws + (b.tws - a.tws) * ratio,
		twd: a.twd + (b.twd - a.twd) * ratio,
		label: a.label
	};
}

function createWindBarb(lat, lon, direction, speedKnots) {
	const roundedSpeed = Math.ceil(speedKnots / 5) * 5;
	const rotation = direction % 360;
	const triangles = Math.floor(roundedSpeed / 50);
	let remaining = roundedSpeed % 50;
	const longBars = Math.floor(remaining / 10);
	remaining = remaining % 10;
	const shortBars = Math.floor(remaining / 5);
	let barbsSvg = '';
	let offset = 8;

	for (let i = 0; i < triangles; i++) {
		barbsSvg += `<polygon points="40,${offset} 28,${offset + 12} 40,${offset + 12}" fill="#000" stroke="none"/>`;
		offset += 15;
	}

	for (let i = 0; i < longBars; i++) {
		barbsSvg += `<line x1="40" y1="${offset}" x2="52" y2="${offset - 8}" stroke="#000" stroke-width="3"/>`;
		offset += 6;
	}

	for (let i = 0; i < shortBars; i++) {
		barbsSvg += `<line x1="40" y1="${offset}" x2="48" y2="${offset - 5}" stroke="#000" stroke-width="2.5"/>`;
		offset += 5;
	}

	const icon = L.divIcon({
		className: '',
		html: `<svg viewBox="0 0 80 80" width="80" height="80" style="transform: rotate(${rotation}deg); overflow: visible;">
                    <line x1="40" y1="40" x2="40" y2="8" stroke="#000" stroke-width="3"/>
                    <circle cx="40" cy="40" r="4" fill="#fff" stroke="#000" stroke-width="2"/>
                    ${barbsSvg}
                   </svg>`,
		iconSize: [80, 80],
		iconAnchor: [40, 40]
	});

	return L.marker([lat, lon], { icon }).bindTooltip(`Wind: ${speedKnots.toFixed(1)}kt (barb ${roundedSpeed}kt) from ${direction.toFixed(0)}°`, { permanent: false, direction: 'top' });
}

function createCurrentBarb(lat, lon, setDirection, driftKnots) {
	if (driftKnots < 0.1) return null;
	const length = Math.min(30 + driftKnots * 20, 60);

	const icon = L.divIcon({
		className: '',
		html: `<svg viewBox="0 0 80 80" width="70" height="70" style="transform: rotate(${setDirection}deg); overflow: visible;">
                    <line x1="40" y1="40" x2="40" y2="${40 - length}" stroke="#0088cc" stroke-width="3.5"/>
                    <polygon points="40,${40 - length} 33,${40 - length + 9} 47,${40 - length + 9}" fill="#0088cc" stroke="none"/>
                    <circle cx="40" cy="40" r="3.5" fill="#fff" stroke="#0088cc" stroke-width="2"/>
                   </svg>
                   <div style="position: absolute; bottom: -18px; left: 50%; transform: translateX(-50%);
                               font-size: 11px; font-weight: bold; color: #0088cc; background: rgba(255,255,255,0.95);
                               padding: 2px 5px; border-radius: 3px; white-space: nowrap; border: 1px solid #0088cc;">
                       ${driftKnots.toFixed(1)}kt
                   </div>`,
		iconSize: [70, 70],
		iconAnchor: [35, 35]
	});

	return L.marker([lat, lon], { icon }).bindTooltip(`Current: ${driftKnots.toFixed(1)}kt towards ${setDirection.toFixed(0)}°`, { permanent: false, direction: 'top' });
}

function createWaveBarb(lat, lon, waveDirection, heightMeters, periodSeconds = null) {
	if (heightMeters < 0.3) return null;
	const length = Math.min(25 + heightMeters * 12, 55);

	const icon = L.divIcon({
		className: '',
		html: `<svg viewBox="0 0 80 80" width="75" height="75" style="transform: rotate(${waveDirection}deg); overflow: visible;">
                    <path d="M 40,40 Q 37,${40 - length / 3} 40,${40 - 2 * length / 3} T 40,${40 - length}"
                          stroke="#4488ff" stroke-width="3.5" fill="none"/>
                    <polygon points="40,${40 - length} 33,${40 - length + 9} 47,${40 - length + 9}" fill="#4488ff" stroke="none"/>
                    <circle cx="40" cy="40" r="3.5" fill="#fff" stroke="#4488ff" stroke-width="2"/>
                   </svg>
                   <div style="position: absolute; bottom: -22px; left: 50%; transform: translateX(-50%);
                               font-size: 10px; font-weight: bold; color: #4488ff; background: rgba(255,255,255,0.95);
                               padding: 2px 5px; border-radius: 3px; white-space: nowrap; border: 1px solid #4488ff;">
                       ${heightMeters.toFixed(1)}m${periodSeconds
		? ' / ' + periodSeconds.toFixed(0) + 's'
		: ''}
                   </div>`,
		iconSize: [75, 75],
		iconAnchor: [37.5, 37.5]
	});

	return L.marker([lat, lon], { icon }).bindTooltip(
		`Swell: ${heightMeters.toFixed(1)}m${periodSeconds
		? ', T=' + periodSeconds.toFixed(0) + 's'
		: ''} towards ${waveDirection.toFixed(0)}°`,
		{ permanent: false, direction: 'top' }
	);
}

function parseDMtoDD(deg, min, hem) {
	const d = parseFloat(deg);
	const m = parseFloat(min);
	if (isNaN(d) || isNaN(m)) return null;
	const dd = d + m / 60;
	return hem === 'S' || hem === 'W' ? -dd : dd;
}

function formatDMS(dd, axis) {
	const abs = Math.abs(dd);
	const deg = Math.floor(abs);
	const min = ((abs - deg) * 60).toFixed(3);

	const hem = axis === 'NS'
	? dd >= 0 ? 'N' : 'S'
	: dd >= 0 ? 'E' : 'W';

	return `${deg}° ${min} ${hem}`;
}

function normLon(lon) {
	return ((lon + 180) % 360 + 360) % 360 - 180;
}

function tileCodeForCell(latFloor, lonFloor) {
	const latHem = latFloor >= 0 ? 'N' : 'S';
	const latAbs = String(Math.abs(latFloor)).padStart(2, '0');
	const lonHem = lonFloor >= 0 ? 'E' : 'W';
	const lonAbs = String(Math.abs(lonFloor)).padStart(3, '0');
	return `${latHem}${latAbs}${lonHem}${lonAbs}`;
}

function tilesForBounds(bounds) {
	const south = Math.max(-90, Math.floor(bounds.getSouth()));
	const north = Math.min(89, Math.floor(bounds.getNorth()));
	let west = normLon(bounds.getWest());
	let east = normLon(bounds.getEast());
	if (east <= west) east += 360;
	const lonStart = Math.floor(west);
	const lonEnd = Math.floor(east - 0.0000001);
	const codes = [];

	for (let la = south; la <= north; la++) {
		for (let lo = lonStart; lo <= lonEnd; lo++) {
			const lonDeg = Math.floor(normLon(lo));
			codes.push(tileCodeForCell(la, lonDeg));
		}
	}

	return codes;
}

async function fetchTile(code) {
	const res = await fetch(`${TILES_BASE_URL}/${code}.geojson`);
	if (!res.ok) return { features: [], status: res.status };
	const fc = await res.json();

	return {
		features: fc.features ?? [],
		status: res.status
	};
}

function typeLabel(typ) {
	return (typ || 'seamark').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function typeAttrs(props) {
	const fromChildren = props.children?.[props.seamark_type];
	if (fromChildren && Object.keys(fromChildren).length > 0) return fromChildren;
	return props.attributes || {};
}

function findShomId(props) {
	if (props.shom_id) return props.shom_id;
	const tags = props.osm_tags || {};

	for (const key of ['ref:inspire', 'seamark:ref', 'ref']) {
		const v = tags[key];

		if (typeof v === 'string') {
			const m = v.match(SHOM_ID_RE);
			if (m) return m[0];
		}
	}

	for (const v of Object.values(tags)) {
		if (typeof v === 'string') {
			const m = v.match(SHOM_ID_RE);
			if (m) return m[0];
		}
	}

	return null;
}

function styleForAreaType(typ) {
	const styles = {
		separation_zone: {
			color: '#e67e22',
			fill: '#e67e22',
			weight: 1,
			opacity: 0.85
		},
		separation_boundary: {
			color: '#e67e22',
			weight: 2,
			dash: '6,4',
			opacity: 0.9
		},
		separation_lane: {
			color: '#e67e22',
			weight: 1,
			dash: '2,4',
			opacity: 0.6
		},
		restricted_area: {
			color: '#8e44ad',
			fill: '#8e44ad',
			weight: 2,
			dash: '4,3',
			opacity: 0.8
		},
		recommended_track: {
			color: '#1fa34a',
			weight: 2,
			dash: '8,4',
			opacity: 0.9
		},
		navigation_line: {
			color: '#333333',
			weight: 1,
			dash: '5,4',
			opacity: 0.8
		},
		cable_submarine: {
			color: '#555555',
			weight: 1,
			dash: '2,4',
			opacity: 0.7
		},
		pipeline_submarine: {
			color: '#8e44ad',
			weight: 1,
			dash: '2,4',
			opacity: 0.7
		},
		fairway: {
			color: '#2d7dd2',
			fill: '#2d7dd2',
			weight: 1,
			opacity: 0.4
		},
		seabed_area: {
			color: '#a97142',
			fill: '#a97142',
			weight: 1,
			opacity: 0.35
		},
		shoreline_construction: {
			color: '#a97142',
			weight: 2,
			opacity: 0.8
		},
		marine_farm: {
			color: '#1fa34a',
			fill: '#1fa34a',
			weight: 1,
			opacity: 0.4
		},
		anchorage: {
			color: '#2d7dd2',
			fill: '#2d7dd2',
			weight: 1,
			dash: '4,3',
			opacity: 0.4
		}
	};

	return styles[typ] || {
		color: '#95a5a6',
		weight: 1,
		dash: '3,3',
		opacity: 0.6
	};
}

function seamarkTooltipText(props) {
	return props.name || typeLabel(props.seamark_type);
}

function instance($$self, $$props, $$invalidate) {
	let routes = [];
	let isDragging = false;
	let error = "";
	let fileInput;
	let isMinimized = false;
	let panelVisible = true;

	function closePlugin() {
		$$invalidate(5, panelVisible = false);
	}

	function togglePanelVisible() {
		$$invalidate(5, panelVisible = !panelVisible);
	}

	let windyTimeUTC = '';
	let windyTimeLocal = '';
	let windyTimeCSV = '';
	let localTzName = Intl.DateTimeFormat().resolvedOptions().timeZone;
	let csvTimezoneOffset = 0;
	let manualOffset = 0;
	let detectedTz = null;
	const tzOptions = Array.from({ length: 25 }, (_, i) => i - 12);
	let routeLayers = [];
	let boatLayers = [];
	let barbLayers = [];
	let unsubTime;

	const COLORS = [
		'#e74c3c',
		'#3498db',
		'#2ecc71',
		'#f39c12',
		'#9b59b6',
		'#1abc9c',
		'#e67e22',
		'#f1c40f',
		'#e91e8c',
		'#00bcd4',
		'#8bc34a',
		'#ffffff'
	];

	function totalOffsetMs() {
		return (csvTimezoneOffset + manualOffset) * 3_600_000;
	}

	function applyOffset(rawTs) {
		if (rawTs === null) return null;
		return rawTs - totalOffsetMs();
	}

	function toCsvDisplayTime(tsUtcMs) {
		const shifted = new Date(tsUtcMs + totalOffsetMs());
		return shifted.toISOString().slice(11, 19);
	}

	function updateTimeDisplay(ts) {
		const d = new Date(ts);
		$$invalidate(6, windyTimeUTC = d.toISOString().slice(11, 19) + ' UTC');

		$$invalidate(7, windyTimeLocal = d.toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		}));

		$$invalidate(8, windyTimeCSV = toCsvDisplayTime(ts) + ' (UTC' + (csvTimezoneOffset + manualOffset >= 0 ? '+' : '') + (csvTimezoneOffset + manualOffset) + ')');
	}

	function onTimezoneChange() {
		routes.forEach((_, idx) => reloadRoute(idx));
		updateTimeDisplay(store.get('timestamp'));
	}

	function parseTacticsCSV(text) {
		const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
		const header = lines[0].split(';');
		const tz = detectTimezone(header);

		if (tz !== null) {
			$$invalidate(11, detectedTz = tz);
			$$invalidate(9, csvTimezoneOffset = tz);
		}

		const i = name => header.findIndex(h => h.toLowerCase().includes(name.toLowerCase()));
		const waypoints = [];

		for (let j = 1; j < lines.length; j++) {
			const c = lines[j].split(';');
			const lat = parseLatLonTactics(c[i('Lat.')]);
			const lon = parseLatLonTactics(c[i('Lon.')]);
			const time = applyOffset(parseTimestampTactics(c[i('Timestamp')]));

			if (lat !== null && lon !== null && time !== null) {
				waypoints.push({
					lat,
					lon,
					time,
					sog: cleanNum(c[i('SOG')]),
					cog: cleanNum(c[i('COG')]),
					tws: cleanNum(c[i('TWS')]),
					twd: cleanNum(c[i('TWD')]),
					twa: cleanNum(c[i('TWA')]),
					cs: cleanNum(c[i('CS')]),
					cd: cleanNum(c[i('CD')]),
					twh: cleanNum(c[i('TWH')]),
					pwd: cleanNum(c[i('PWD')]),
					label: c[i('Timestamp')]
				});
			}
		}

		fixTimestampRollover(waypoints);
		return waypoints;
	}

	function parseSimSailCSV(text) {
		const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
		const header = lines[0].split(';');
		const tz = detectTimezone(header);

		if (tz !== null) {
			$$invalidate(11, detectedTz = tz);
			$$invalidate(9, csvTimezoneOffset = tz);
		}

		const i = name => header.findIndex(h => h.toLowerCase().includes(name.toLowerCase()));
		const waypoints = [];

		for (let j = 1; j < lines.length; j++) {
			const c = lines[j].split(';');
			const lat = parseLatLonSimSail(c[i('LAT')]);
			const lon = parseLatLonSimSail(c[i('LON')]);
			const time = applyOffset(parseTimestampSimSail(c[i('Time')]));

			if (lat !== null && lon !== null && time !== null) {
				waypoints.push({
					lat,
					lon,
					time,
					sog: cleanNum(c[i('SOG')]),
					cog: cleanNum(c[i('COG')]),
					tws: cleanNum(c[i('TWS')]),
					twd: cleanNum(c[i('TWD')]),
					twa: cleanNum(c[i('TWA')]),
					cs: cleanNum(c[i('CS')]),
					cd: cleanNum(c[i('CD')]),
					sws: cleanNum(c[i('SWS')]),
					swd: cleanNum(c[i('SWD')]),
					htsgw: cleanNum(c[i('HTSGW')]),
					wvdir: cleanNum(c[i('WVDIR')]),
					label: c[i('Time')]
				});
			}
		}

		fixTimestampRollover(waypoints);
		return waypoints;
	}

	function parseAdrenaXLSX(data) {
		const header = (data[0] || []).map(h => h != null ? String(h) : '');
		const tz = detectTimezone(header);

		if (tz !== null) {
			$$invalidate(11, detectedTz = tz);
			$$invalidate(9, csvTimezoneOffset = tz);
		}

		const waypoints = [];

		const num = v => {
			if (v == null || v === '---') return 0;
			const n = parseFloat(String(v).replace(',', '.'));
			return isNaN(n) ? 0 : n;
		};

		function adrenaSerialToMs(serial) {
			const raw = new Date(Math.round((serial - 25569) * 86400000));
			const fixed = new Date(Date.UTC(raw.getUTCFullYear(), raw.getUTCDate() - 1, raw.getUTCMonth() + 1, raw.getUTCHours(), raw.getUTCMinutes(), raw.getUTCSeconds()));
			return fixed.getTime();
		}

		let stringYear = new Date().getFullYear();

		for (let k = 1; k < data.length; k++) {
			const cell = data[k][1];

			if (typeof cell === 'number') {
				const firstMs = adrenaSerialToMs(cell);
				const firstDate = new Date(firstMs);
				const serialYear = firstDate.getUTCFullYear();
				const serialMonth = firstDate.getUTCMonth() + 1;
				const firstStrCell = data[1][1];

				if (typeof firstStrCell === 'string') {
					const mStr = firstStrCell.trim().match(/^\d{2}\/(\d{2})/);

					if (mStr) {
						const startMonth = parseInt(mStr[1]);
						stringYear = startMonth > serialMonth ? serialYear - 1 : serialYear;
					}
				} else {
					stringYear = serialYear;
				}

				break;
			}
		}

		for (let j = 1; j < data.length; j++) {
			const c = data[j];
			const latRaw = c[5] != null ? String(c[5]) : null;
			const lonRaw = c[6] != null ? String(c[6]) : null;
			const rawCell = c[1];
			let time = null;

			if (typeof rawCell === 'number') {
				time = applyOffset(adrenaSerialToMs(rawCell));
			} else if (rawCell instanceof Date) {
				time = applyOffset(rawCell.getTime());
			} else if (rawCell != null) {
				time = applyOffset(parseTimestampAdrena(String(rawCell), stringYear));
			}

			const timeRaw = rawCell != null ? String(rawCell) : null;
			const lat = parseLatLonAdrena(latRaw);
			const lon = parseLatLonAdrena(lonRaw);
			if (lat === null || lon === null || time === null) continue;

			waypoints.push({
				lat,
				lon,
				time,
				sog: num(c[13]),
				cog: num(c[14]),
				tws: num(c[22]),
				twa: num(c[23]),
				twd: num(c[61]),
				cs: num(c[67]),
				cd: num(c[68]),
				htsgw: num(c[76]),
				wvdir: num(c[77]),
				twh: num(c[83]),
				pwd: num(c[84]),
				label: timeRaw
			});
		}

		fixTimestampRollover(waypoints);
		return waypoints;
	}

	async function parseFile(file, forcedFormat = 'auto') {
		const text = await file.text();
		const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
		const header = lines[0].split(';');

		let format = forcedFormat === 'auto'
		? detectFormat(header)
		: forcedFormat;

		let waypoints = [];

		if (format === 'tactics') {
			waypoints = parseTacticsCSV(text);
		} else if (format === 'simsail') {
			waypoints = parseSimSailCSV(text);
		}

		return { waypoints, format };
	}

	async function handleFiles(files) {
		$$invalidate(2, error = '');

		for (const file of files) {
			try {
				let waypoints = [];
				let format = 'unknown';
				$$invalidate(11, detectedTz = null);

				if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
					const XLSX = await import('https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs');
					const ab = await file.arrayBuffer();
					const wb = XLSX.read(ab, { type: 'array' });
					const ws = wb.Sheets[wb.SheetNames[0]];
					const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
					waypoints = parseAdrenaXLSX(data);
					format = 'adrena';
				} else {
					const result = await parseFile(file);
					waypoints = result.waypoints;
					format = result.format;
				}

				if (waypoints.length === 0) {
					$$invalidate(2, error = `${file.name}: no valid data found`);
					continue;
				}

				const colorIdx = routes.length % COLORS.length;

				const route = {
					name: file.name,
					waypoints,
					format,
					color: COLORS[colorIdx],
					visible: true,
					showWind: false,
					showCurrent: false,
					showWaves: false,
					rawFile: file
				};

				$$invalidate(0, routes = [...routes, route]);
				const idx = routes.length - 1;
				routeLayers[idx] = L.layerGroup().addTo(map);
				boatLayers[idx] = L.layerGroup().addTo(map);
				barbLayers[idx] = L.layerGroup().addTo(map);
				drawFullRoute(idx);
				updateBoatPosition(store.get('timestamp'));
				updateTimeDisplay(store.get('timestamp'));
			} catch(e) {
				$$invalidate(2, error = `${file.name}: read error`);
				console.error(e);
			}
		}
	}

	function toggleRoute(idx) {
		if (routes[idx].visible) {
			routeLayers[idx].addTo(map);
			boatLayers[idx].addTo(map);
			updateBarbs(idx);
		} else {
			routeLayers[idx].remove();
			boatLayers[idx].remove();
			barbLayers[idx].remove();
		}
	}

	function removeRoute(idx) {
		routeLayers[idx].remove();
		boatLayers[idx].remove();
		barbLayers[idx].remove();
		$$invalidate(0, routes = routes.filter((_, i) => i !== idx));
		routeLayers = routeLayers.filter((_, i) => i !== idx);
		boatLayers = boatLayers.filter((_, i) => i !== idx);
		barbLayers = barbLayers.filter((_, i) => i !== idx);
	}

	function changeRouteColor(idx, color) {
		$$invalidate(0, routes[idx] = { ...routes[idx], color }, routes);
		$$invalidate(0, routes = [...routes]);
		drawFullRoute(idx);
		updateBoatPosition(store.get('timestamp'));
		updateBarbs(idx);
	}

	async function reloadRoute(idx) {
		const route = routes[idx];
		let waypoints = [];
		let format = route.format;

		try {
			if (route.rawFile.name.endsWith('.xlsx') || route.rawFile.name.endsWith('.xls')) {
				const XLSX = await import('https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs');
				const ab = await route.rawFile.arrayBuffer();
				const wb = XLSX.read(ab, { type: 'array' });
				const ws = wb.Sheets[wb.SheetNames[0]];
				const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
				waypoints = parseAdrenaXLSX(data);
				format = 'adrena';
			} else {
				const result = await parseFile(route.rawFile, route.format);
				waypoints = result.waypoints;
				format = result.format;
			}
		} catch(e) {
			console.error('reloadRoute error:', e);
			return;
		}

		$$invalidate(0, routes[idx] = { ...routes[idx], waypoints, format }, routes);
		drawFullRoute(idx);
		updateBarbs(idx);
		updateBoatPosition(store.get('timestamp'));
	}

	function fitRoute(idx) {
		const latLngs = routes[idx].waypoints.map(w => [w.lat, w.lon]);
		map.fitBounds(L.polyline(latLngs).getBounds());
	}

	function toggleMinimize() {
		$$invalidate(4, isMinimized = !isMinimized);
	}

	function drawFullRoute(idx) {
		const route = routes[idx];
		routeLayers[idx].clearLayers();
		const latLngs = route.waypoints.map(w => [w.lat, w.lon]);

		L.polyline(latLngs, {
			color: route.color,
			weight: 2,
			opacity: 0.7
		}).addTo(routeLayers[idx]);

		route.waypoints.forEach((w, i) => {
			if (i % 5 === 0) {
				L.circleMarker([w.lat, w.lon], {
					radius: 2,
					color: route.color,
					fillColor: route.color,
					fillOpacity: 0.6,
					weight: 1
				}).addTo(routeLayers[idx]);
			}
		});
	}

	function updateBoatPosition(ts) {
		routes.forEach((route, idx) => {
			if (!route.visible) return;
			const current = getInterpolatedPosition(ts, route.waypoints);
			if (!current) return;
			boatLayers[idx].clearLayers();
			const pastPoints = route.waypoints.filter(p => p.time < ts).map(p => [p.lat, p.lon]);
			pastPoints.push([current.lat, current.lon]);

			L.polyline(pastPoints, {
				color: route.color,
				weight: 4,
				opacity: 0.9
			}).addTo(boatLayers[idx]);

			const boatIcon = L.divIcon({
				className: '',
				html: `<svg viewBox="0 0 100 100" width="30" height="30" style="transform: rotate(${current.cog}deg);">
                        <polygon points="50,0 90,100 50,80 10,100" fill="${route.color}" stroke="white" stroke-width="5"/>
                       </svg>`,
				iconSize: [30, 30],
				iconAnchor: [15, 15]
			});

			const csvTimeStr = toCsvDisplayTime(ts);

			L.marker([current.lat, current.lon], { icon: boatIcon }).addTo(boatLayers[idx]).bindPopup(`
                    <b>${route.name}</b><br>
                    SOG: ${current.sog.toFixed(1)} kt<br>
                    TWS: ${current.tws.toFixed(1)} kt<br>
                    <small>UTC: ${new Date(ts).toISOString().slice(11, 19)}</small><br>
                    <small>CSV (UTC${csvTimezoneOffset + manualOffset >= 0 ? '+' : ''}${csvTimezoneOffset + manualOffset}): ${csvTimeStr}</small>
                `);
		});
	}

	function updateBarbs(idx) {
		const route = routes[idx];
		barbLayers[idx].clearLayers();
		if (!route.visible) return;
		let interval = 1;
		if (route.waypoints.length > 100) interval = Math.floor(route.waypoints.length / 50); else if (route.waypoints.length > 50) interval = 2;

		route.waypoints.forEach((wp, i) => {
			if (i % interval !== 0) return;

			if (route.showWind && wp.twd && wp.tws > 0) {
				const barb = createWindBarb(wp.lat, wp.lon, wp.twd, wp.tws);
				if (barb) barb.addTo(barbLayers[idx]);
			}

			if (route.showCurrent && wp.cd !== undefined && wp.cs !== undefined && wp.cs > 0) {
				const barb = createCurrentBarb(wp.lat, wp.lon, wp.cd, wp.cs);
				if (barb) barb.addTo(barbLayers[idx]);
			}

			if (route.showWaves) {
				let barb = null;

				if (wp.wvdir && wp.htsgw > 0) {
					barb = createWaveBarb(wp.lat, wp.lon, wp.wvdir, wp.htsgw);
				} else if (wp.pwd && wp.twh > 0) {
					barb = createWaveBarb(wp.lat, wp.lon, wp.pwd, wp.twh);
				}

				if (barb) barb.addTo(barbLayers[idx]);
			}
		});
	}

	const handleDrop = e => {
		$$invalidate(1, isDragging = false);
		handleFiles(e.dataTransfer.files);
	};

	const handleFileChange = e => handleFiles(e.target.files);
	let showPointsPanel = false;
	let manualPoints = [];
	let pointLayers = [];
	let ptLatDeg = '', ptLatMin = '', ptLatNS = 'N';
	let ptLonDeg = '', ptLonMin = '', ptLonEW = 'W';
	let ptName = '';
	let ptColor = COLORS[0];
	let ptError = '';

	function addManualPoint() {
		$$invalidate(22, ptError = '');
		const lat = parseDMtoDD(String(ptLatDeg), String(ptLatMin), ptLatNS);
		const lon = parseDMtoDD(String(ptLonDeg), String(ptLonMin), ptLonEW);

		if (lat === null || lon === null) {
			$$invalidate(22, ptError = 'Invalid coordinates');
			return;
		}

		const name = ptName.trim() || `Point ${manualPoints.length + 1}`;
		const color = ptColor;
		const pt = { lat, lon, name, color, visible: true };
		$$invalidate(13, manualPoints = [...manualPoints, pt]);
		const layer = L.layerGroup().addTo(map);
		pointLayers = [...pointLayers, layer];
		drawPoint(manualPoints.length - 1);
		$$invalidate(14, ptLatDeg = '');
		$$invalidate(15, ptLatMin = '');
		$$invalidate(17, ptLonDeg = '');
		$$invalidate(18, ptLonMin = '');
		$$invalidate(20, ptName = '');
	}

	function drawPoint(idx) {
		const pt = manualPoints[idx];
		pointLayers[idx].clearLayers();
		if (!pt.visible) return;

		const icon = L.divIcon({
			className: '',
			html: `<svg viewBox="0 0 40 50" width="28" height="35">
                    <path d="M20 0 C9 0 0 9 0 20 C0 34 20 50 20 50 C20 50 40 34 40 20 C40 9 31 0 20 0Z"
                          fill="${pt.color}" stroke="white" stroke-width="3"/>
                    <circle cx="20" cy="20" r="7" fill="white"/>
                   </svg>`,
			iconSize: [28, 35],
			iconAnchor: [14, 35],
			popupAnchor: [0, -35]
		});

		L.marker([pt.lat, pt.lon], { icon }).addTo(pointLayers[idx]).bindPopup(`<b>${pt.name}</b><br>${formatDMS(pt.lat, 'NS')}<br>${formatDMS(pt.lon, 'EW')}`);
	}

	function togglePoint(idx) {
		drawPoint(idx);
	}

	function removePoint(idx) {
		pointLayers[idx].remove();
		$$invalidate(13, manualPoints = manualPoints.filter((_, i) => i !== idx));
		pointLayers = pointLayers.filter((_, i) => i !== idx);
	}

	function changePointColor(idx, color) {
		$$invalidate(13, manualPoints[idx] = { ...manualPoints[idx], color }, manualPoints);
		$$invalidate(13, manualPoints = [...manualPoints]);
		drawPoint(idx);
	}

	let tssLayer = null;

	const TILES_BASE_URL_IS_PLACEHOLDER = TILES_BASE_URL.includes('YOUR_GITHUB_USER');
	let showOSMPanel = false;
	let seamarksVisible = true;
	let seamarkLayer = null;
	let seamarkError = '';
	let currentZoom = 0;
	let tilesLoading = false;
	let loadedTileCount = 0;
	let seamarkFeatureCount = 0;
	let attemptedTileCount = 0;
	let emptyTileCount = 0;
	let tooManyTilesForView = false;
	let pendingTileCount = 0;
	let visibleTileCodes = [];
	const tileCache = {};
	const loadingTiles = new Set();

	function pruneTileCache(keepCodes) {
		const keep = new Set(keepCodes);

		for (const key of Object.keys(tileCache)) {
			if (!keep.has(key)) delete tileCache[key];
		}
	}

	async function fetchTilesInBatches(codes) {
		for (let i = 0; i < codes.length; i += TILE_FETCH_BATCH_SIZE) {
			const batch = codes.slice(i, i + TILE_FETCH_BATCH_SIZE);

			await Promise.all(batch.map(async code => {
				loadingTiles.add(code);
				$$invalidate(30, attemptedTileCount++, attemptedTileCount);

				try {
					const { features, status } = await fetchTile(code);
					tileCache[code] = features;
					if (features.length === 0) $$invalidate(31, emptyTileCount++, emptyTileCount);

					if (status === 404 && TILES_BASE_URL_IS_PLACEHOLDER) {
						$$invalidate(25, seamarkError = 'TILES_BASE_URL still points to the placeholder repo — edit it in plugin.svelte.');
					}
				} catch(e) {
					console.warn('Tile fetch failed', code, e);
					$$invalidate(25, seamarkError = `Failed to load tile ${code} — check TILES_BASE_URL and CORS (see browser console/network tab).`);
				} finally {
					loadingTiles.delete(code);
				}
			}));
		}
	}

	async function loadVisibleTiles() {
		$$invalidate(26, currentZoom = typeof map.getZoom === 'function' ? map.getZoom() : 0);

		if (currentZoom < TILE_MIN_ZOOM) {
			$$invalidate(32, tooManyTilesForView = false);
			visibleTileCodes = [];
			pruneTileCache([]);
			renderSeamarks();
			return;
		}

		if (typeof map.getBounds !== 'function') return;
		const codes = tilesForBounds(map.getBounds());

		if (codes.length > MAX_TILES_PER_VIEW) {
			$$invalidate(32, tooManyTilesForView = true);
			$$invalidate(33, pendingTileCount = codes.length);
			visibleTileCodes = [];
			renderSeamarks();
			return;
		}

		$$invalidate(32, tooManyTilesForView = false);
		visibleTileCodes = codes;
		pruneTileCache(codes);
		const toLoad = codes.filter(c => !(c in tileCache) && !loadingTiles.has(c));

		if (toLoad.length === 0) {
			renderSeamarks();
			return;
		}

		$$invalidate(27, tilesLoading = true);
		$$invalidate(25, seamarkError = '');
		await fetchTilesInBatches(toLoad);
		$$invalidate(28, loadedTileCount = Object.keys(tileCache).length);
		$$invalidate(27, tilesLoading = loadingTiles.size > 0);
		renderSeamarks();
	}

	const SEAMARK_COLORS = {
		red: '#e0302a',
		green: '#1fa34a',
		yellow: '#f1c40f',
		black: '#161616',
		white: '#ffffff',
		orange: '#e67e22',
		blue: '#2d7dd2',
		grey: '#95a5a6',
		gray: '#95a5a6',
		amber: '#e0a020',
		violet: '#8e44ad',
		magenta: '#c2185b'
	};

	const LIGHT_CHARACTERS = {
		F: 'Fixed',
		Fl: 'Flashing',
		LFl: 'Long-flashing',
		Oc: 'Occulting',
		Iso: 'Isophase',
		Q: 'Quick',
		VQ: 'Very quick',
		UQ: 'Ultra quick',
		IQ: 'Interrupted quick',
		IVQ: 'Interrupted very quick',
		IUQ: 'Interrupted ultra quick',
		Mo: 'Morse code',
		Al: 'Alternating',
		FFl: 'Fixed and flashing'
	};

	function firstColor(raw) {
		if (!raw) return '#888888';
		const first = raw.split(';')[0].trim().toLowerCase();
		return SEAMARK_COLORS[first] || '#888888';
	}

	function buildPopupHtml(props, lat, lon) {
		const rows = [];

		const push = (label, val) => {
			if (val === undefined || val === null || val === '') return;
			rows.push(`<div class="nt-pop-row"><b>${label}:</b> ${val}</div>`);
		};

		const title = props.name || typeLabel(props.seamark_type);
		let html = `<div class="nt-pop">`;
		const shomId = findShomId(props);

		if (shomId) {
			html += `<img class="nt-pop-img" src="${SHOM_PHOTO_BASE_URL}${shomId}.jpg" alt="${title}" loading="lazy" onerror="this.parentElement.querySelector('.nt-pop-photo-credit')?.remove(); this.remove()" />`;
			html += `<div class="nt-pop-photo-credit">📷 Photo : © SHOM / DGAMPA — <a href="https://data.shom.fr" target="_blank" rel="noopener">data.shom.fr</a></div>`;
		}

		html += `<div class="nt-pop-title">${title}</div>`;
		html += `<div class="nt-pop-row"><b>Type:</b> ${typeLabel(props.seamark_type)}</div>`;
		const attrs = typeAttrs(props);
		if (attrs.category) push('Category', attrs.category.replace(/_/g, ' '));
		if (attrs.colour) push('Colour', attrs.colour.replace(/;/g, ' / '));
		if (attrs.shape) push('Shape', attrs.shape.replace(/_/g, ' '));
		if (attrs.water_level) push('Water level', attrs.water_level.replace(/_/g, ' '));
		const kids = props.children || {};

		if (kids.light) {
			const light = kids.light;
			const numbered = Object.keys(light).filter(k => (/^\d+:/).test(k));

			if (numbered.length > 0) {
				const groups = {};

				numbered.forEach(k => {
					const [n, field] = k.split(':');
					groups[n] = groups[n] || {};
					groups[n][field] = light[k];
				});

				Object.keys(groups).sort((a, b) => +a - +b).forEach(n => {
					html += lightSectorRow(groups[n]);
				});
			} else {
				html += lightSectorRow(light);
			}

			if (light.reference) push('Light ref.', light.reference);
		}

		['fog_signal', 'radio_station', 'topmark'].forEach(k => {
			if (kids[k]) {
				const v = Object.entries(kids[k]).map(([f, val]) => `${f}: ${val}`).join(', ');
				push(typeLabel(k), v);
			}
		});

		const common = props.common || {};

		Object.entries(common).forEach(([k, v]) => {
			if (k === 'type' || k === 'name') return;
			push(typeLabel(k), String(v).replace(/_/g, ' '));
		});

		if (lat !== undefined && lon !== undefined) {
			push('Position', `${formatDMS(lat, 'NS')} — ${formatDMS(lon, 'EW')}`);
		}

		html += rows.join('') + `<div class="nt-pop-row nt-pop-attribution">Données seamarks : © contributeurs OpenStreetMap (ODbL) via OpenSeaMap</div>`;
		html += '</div>';
		return html;
	}

	function lightSectorRow(l) {
		const char = l.character
		? LIGHT_CHARACTERS[l.character] || l.character
		: null;

		const parts = [];
		if (l.colour) parts.push(`<span style="color:${firstColor(l.colour)};font-weight:bold">${l.colour}</span>`);
		if (char) parts.push(char + (l.group ? ` (${l.group})` : ''));
		if (l.period) parts.push(`period ${l.period}s`);
		if (l.range) parts.push(`range ${l.range} NM`);
		if (l.height) parts.push(`ht ${l.height} m`);

		if (l.sector_start !== undefined && l.sector_end !== undefined) {
			parts.push(`sector ${l.sector_start}°–${l.sector_end}°`);
		}

		return `<div class="nt-pop-row">💡 ${parts.join(' · ')}</div>`;
	}

	function buildSeamarkIcon(props) {
		const typ = props.seamark_type || '';
		const attrs = typeAttrs(props);
		const kids = props.children || {};
		const size = 24;
		const svg = (inner, vb = 40) => `<svg viewBox="0 0 ${vb} ${vb}" width="${size}" height="${size}" style="overflow:visible">${inner}</svg>`;
		const pole = `<line x1="20" y1="40" x2="20" y2="10" stroke="#555" stroke-width="2"/>`;

		if (typ.startsWith('buoy_lateral') || typ.startsWith('beacon_lateral')) {
			const cat = (attrs.category || '').toLowerCase();

			const col = cat === 'port'
			? SEAMARK_COLORS.red
			: cat === 'starboard'
				? SEAMARK_COLORS.green
				: firstColor(attrs.colour);

			const shape = cat === 'starboard'
			? `<polygon points="20,6 29,32 11,32" fill="${col}" stroke="#000" stroke-width="1"/>`
			: `<rect x="11" y="10" width="18" height="22" fill="${col}" stroke="#000" stroke-width="1"/>`;

			const halo = `<circle cx="20" cy="20" r="15" fill="#fff" opacity="0.9"/>`;
			return { html: svg(pole + halo + shape), size };
		}

		if (typ.includes('cardinal')) {
			const cat = (attrs.category || '').toLowerCase();

			const bandTop = cat === 'south' || cat === 'west'
			? SEAMARK_COLORS.yellow
			: SEAMARK_COLORS.black;

			const bandBot = cat === 'south'
			? SEAMARK_COLORS.black
			: cat === 'north' || cat === 'west'
				? SEAMARK_COLORS.yellow
				: SEAMARK_COLORS.black;

			const bandMid = cat === 'east'
			? SEAMARK_COLORS.yellow
			: SEAMARK_COLORS.black;

			const body = bandMid
			? `<rect x="12" y="10" width="16" height="8" fill="${bandTop}"/>
                   <rect x="12" y="18" width="16" height="6" fill="${bandMid}"/>
                   <rect x="12" y="24" width="16" height="8" fill="${bandBot}"/>`
			: `<rect x="12" y="10" width="16" height="11" fill="${bandTop}"/>
                   <rect x="12" y="21" width="16" height="11" fill="${bandBot}"/>`;

			const tri = (cy, up) => up
			? `<polygon points="20,${cy - 4} 16,${cy + 4} 24,${cy + 4}" fill="#000"/>`
			: `<polygon points="20,${cy + 4} 16,${cy - 4} 24,${cy - 4}" fill="#000"/>`;

			let topmark = '';
			let dirLetter = '?';
			let dirColor = SEAMARK_COLORS.grey;

			if (cat === 'north') {
				topmark = tri(2, true) + tri(6, true);
				dirLetter = 'N';
				dirColor = '#00bcd4';
			} else if (cat === 'south') {
				topmark = tri(2, false) + tri(6, false);
				dirLetter = 'S';
				dirColor = '#e91e8c';
			} else if (cat === 'east') {
				topmark = tri(2, true) + tri(8, false);
				dirLetter = 'E';
				dirColor = '#f39c12';
			} else if (cat === 'west') {
				topmark = tri(2, false) + tri(8, true);
				dirLetter = 'W';
				dirColor = '#8e44ad';
			}

			const halo = cat
			? `<circle cx="20" cy="20" r="16" fill="${dirColor}" opacity="0.35"/>`
			: '';

			const label = cat
			? `<text x="20" y="9" font-size="9" font-weight="bold" text-anchor="middle" fill="${dirColor}" stroke="#000" stroke-width="0.4">${dirLetter}</text>`
			: '';

			return {
				html: svg(pole + halo + body + topmark + label),
				size
			};
		}

		if (typ.includes('isolated_danger')) {
			const body = `<rect x="12" y="10" width="16" height="10" fill="#161616"/>
                           <rect x="12" y="20" width="16" height="6" fill="#e0302a"/>
                           <rect x="12" y="26" width="16" height="6" fill="#161616"/>`;

			const topmark = `<circle cx="20" cy="4" r="3.5" fill="#161616"/><circle cx="20" cy="8" r="3.5" fill="#161616"/>`;
			return { html: svg(pole + body + topmark), size };
		}

		if (typ.includes('safe_water')) {
			const body = `<rect x="12" y="10" width="4" height="22" fill="#e0302a"/>
                           <rect x="16" y="10" width="4" height="22" fill="#ffffff"/>
                           <rect x="20" y="10" width="4" height="22" fill="#e0302a"/>
                           <rect x="24" y="10" width="4" height="22" fill="#ffffff"/>`;

			const topmark = `<circle cx="20" cy="5" r="4" fill="#e0302a"/>`;
			return { html: svg(pole + body + topmark), size };
		}

		if (typ.includes('special_purpose')) {
			const body = `<rect x="11" y="10" width="18" height="22" fill="${SEAMARK_COLORS.yellow}" stroke="#000" stroke-width="1"/>`;

			const topmark = `<line x1="15" y1="2" x2="25" y2="10" stroke="#000" stroke-width="2.5"/>
                              <line x1="25" y1="2" x2="15" y2="10" stroke="#000" stroke-width="2.5"/>`;

			return { html: svg(pole + body + topmark), size };
		}

		if (typ.startsWith('light_major') || typ.startsWith('light_minor')) {
			return buildLightIcon(kids.light);
		}

		if (typ === 'rock') {
			const wl = (attrs.water_level || '').toLowerCase();
			const col = wl === 'always_dry' ? '#161616' : '#7b3f00';

			return {
				html: svg(`<text x="20" y="26" font-size="22" text-anchor="middle" fill="${col}">✳</text>`),
				size: 16
			};
		}

		if (typ.includes('wreck')) {
			const col = (attrs.category || '').includes('dangerous')
			? '#e0302a'
			: '#7b1f1f';

			return {
				html: svg(`<line x1="10" y1="10" x2="30" y2="30" stroke="${col}" stroke-width="3"/>
                                 <line x1="30" y1="10" x2="10" y2="30" stroke="${col}" stroke-width="3"/>
                                 <circle cx="20" cy="20" r="15" fill="none" stroke="${col}" stroke-width="1.5" stroke-dasharray="3,2"/>`),
				size: 18
			};
		}

		if (typ.includes('obstruction')) {
			return {
				html: svg(`<circle cx="20" cy="20" r="13" fill="none" stroke="#e67e22" stroke-width="2" stroke-dasharray="4,3"/>`),
				size: 16
			};
		}

		if (typ === 'anchorage' || typ === 'anchor_berth' || typ === 'small_craft_facility') {
			return {
				html: svg(`<circle cx="20" cy="20" r="14" fill="none" stroke="#2d7dd2" stroke-width="2"/>
                                 <circle cx="20" cy="12" r="2.5" fill="#2d7dd2"/>
                                 <line x1="20" y1="14" x2="20" y2="28" stroke="#2d7dd2" stroke-width="2"/>
                                 <path d="M10 24 Q20 34 30 24" fill="none" stroke="#2d7dd2" stroke-width="2"/>`),
				size: 18
			};
		}

		if (typ === 'marine_farm') {
			return {
				html: svg(`<rect x="8" y="8" width="24" height="24" fill="none" stroke="#1fa34a" stroke-width="2"/>
                                 <line x1="8" y1="16" x2="32" y2="16" stroke="#1fa34a" stroke-width="1"/>
                                 <line x1="8" y1="24" x2="32" y2="24" stroke="#1fa34a" stroke-width="1"/>`),
				size: 16
			};
		}

		if (typ === 'offshore_platform') {
			return {
				html: svg(`<rect x="10" y="10" width="20" height="20" fill="#95a5a6" stroke="#000" stroke-width="1"/>
                                 <circle cx="20" cy="20" r="3" fill="#e67e22"/>`),
				size: 16
			};
		}

		if (typ.includes('cable_submarine') || typ.includes('pipeline_submarine')) {
			return {
				html: svg(`<circle cx="20" cy="20" r="4" fill="#555"/>`),
				size: 10
			};
		}

		if (typ === 'harbour') {
			return {
				html: svg(`<circle cx="20" cy="20" r="14" fill="#2d7dd2" opacity="0.85"/>
                                 <path d="M20 10 L20 26 M14 20 Q20 28 26 20" fill="none" stroke="#fff" stroke-width="2"/>`),
				size: 18
			};
		}

		if (typ === 'landmark') {
			return {
				html: svg(`<polygon points="20,8 30,32 10,32" fill="none" stroke="#161616" stroke-width="2"/>`),
				size: 16
			};
		}

		if (typ === 'berth') {
			return {
				html: svg(`<rect x="10" y="10" width="20" height="20" fill="none" stroke="#2d7dd2" stroke-width="2"/>`),
				size: 12
			};
		}

		if (typ === 'mooring') {
			return {
				html: svg(`<circle cx="20" cy="20" r="8" fill="none" stroke="#161616" stroke-width="2"/>`),
				size: 12
			};
		}

		if (typ === 'crane') {
			return {
				html: svg(`<line x1="14" y1="34" x2="14" y2="8" stroke="#555" stroke-width="2"/>
                                 <line x1="14" y1="8" x2="30" y2="16" stroke="#555" stroke-width="2"/>
                                 <line x1="30" y1="16" x2="30" y2="22" stroke="#555" stroke-width="1.5"/>`),
				size: 16
			};
		}

		if (typ === 'rescue_station' || typ === 'coastguard_station') {
			return {
				html: svg(`<circle cx="20" cy="20" r="12" fill="#e0302a"/><circle cx="20" cy="20" r="6" fill="#fff"/>
                                 <line x1="20" y1="8" x2="20" y2="14" stroke="#fff" stroke-width="2"/>
                                 <line x1="20" y1="26" x2="20" y2="32" stroke="#fff" stroke-width="2"/>`),
				size: 16
			};
		}

		if (typ === 'daymark') {
			return {
				html: svg(`<polygon points="20,8 30,20 20,32 10,20" fill="none" stroke="#161616" stroke-width="2"/>`),
				size: 14
			};
		}

		if (typ === 'virtual_aton') {
			return {
				html: svg(`<polygon points="20,6 30,20 20,34 10,20" fill="none" stroke="#c2185b" stroke-width="2" stroke-dasharray="3,2"/>`),
				size: 16
			};
		}

		if (typ === 'building' || typ === 'tank' || typ === 'pontoon') {
			return {
				html: svg(`<rect x="11" y="14" width="18" height="16" fill="#95a5a6" stroke="#000" stroke-width="1"/>`),
				size: 12
			};
		}

		if (typ === 'pile') {
			return {
				html: svg(`<circle cx="20" cy="20" r="3" fill="#161616"/>`),
				size: 8
			};
		}

		if (typ === 'gate') {
			return {
				html: svg(`<line x1="10" y1="20" x2="16" y2="20" stroke="#555" stroke-width="3"/>
                                 <line x1="24" y1="20" x2="30" y2="20" stroke="#555" stroke-width="3"/>`),
				size: 12
			};
		}

		return {
			html: svg(`<circle cx="20" cy="20" r="6" fill="#95a5a6" stroke="#000" stroke-width="1"/>`),
			size: 12
		};
	}

	function buildLightIcon(light) {
		const size = 64;
		const cx = 32, cy = 32, r = 24;

		const toXY = (deg, radius) => {
			const rad = deg * Math.PI / 180;
			return [cx + radius * Math.sin(rad), cy - radius * Math.cos(rad)];
		};

		let sectors = [];

		if (light) {
			const numbered = Object.keys(light).filter(k => (/^\d+:/).test(k));

			if (numbered.length > 0) {
				const groups = {};

				numbered.forEach(k => {
					const [n, field] = k.split(':');
					groups[n] = groups[n] || {};
					groups[n][field] = light[k];
				});

				sectors = Object.values(groups);
			} else {
				sectors = [light];
			}
		}

		let wedges = '';

		sectors.forEach(s => {
			const col = firstColor(s.colour) === '#888888'
			? '#f1c40f'
			: firstColor(s.colour);

			if (s.sector_start !== undefined && s.sector_end !== undefined) {
				const start = (parseFloat(s.sector_start) + 180) % 360,
					end = (parseFloat(s.sector_end) + 180) % 360;

				const sweep = (end - start + 360) % 360 || 360;
				const largeArc = sweep > 180 ? 1 : 0;
				const [x1, y1] = toXY(start, r);
				const [x2, y2] = toXY(end, r);
				wedges += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${col}" opacity="0.55" stroke="${col}" stroke-width="1"/>`;
			} else {
				wedges += `<circle cx="${cx}" cy="${cy}" r="9" fill="${col}" opacity="0.85" stroke="#000" stroke-width="1"/>`;
			}
		});

		const html = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="overflow:visible">
            ${wedges}
            <circle cx="${cx}" cy="${cy}" r="4.5" fill="#fff" stroke="#000" stroke-width="1.5"/>
        </svg>`;

		return { html, size };
	}

	function renderSeamarks() {
		if (!seamarkLayer) return;
		seamarkLayer.clearLayers();
		$$invalidate(29, seamarkFeatureCount = 0);
		if (!seamarksVisible || currentZoom < TILE_MIN_ZOOM || tooManyTilesForView) return;
		const zoom = currentZoom;
		const seen = new Set();

		visibleTileCodes.forEach(code => {
			const features = tileCache[code];
			if (!features) return;

			features.forEach(f => {
				const props = f.properties || {};
				if (seen.has(props.osm_id)) return;
				seen.add(props.osm_id);
				const minZoom = props.min_zoom ?? 10;
				if (zoom < minZoom) return;
				const geom = f.geometry;
				if (!geom) return;

				if (geom.type === 'Point') {
					const [lon, lat] = geom.coordinates;
					const icon = buildSeamarkIcon(props);
					if (!icon) return;

					L.marker([lat, lon], {
						icon: L.divIcon({
							className: '',
							html: icon.html,
							iconSize: [icon.size, icon.size],
							iconAnchor: [icon.size / 2, icon.size / 2]
						})
					}).addTo(seamarkLayer).bindTooltip(seamarkTooltipText(props), { direction: 'top' }).bindPopup(buildPopupHtml(props, lat, lon));

					$$invalidate(29, seamarkFeatureCount++, seamarkFeatureCount);
				} else if (geom.type === 'LineString') {
					const latlngs = geom.coordinates.map(([lo, la]) => [la, lo]);
					const style = styleForAreaType(props.seamark_type);

					L.polyline(latlngs, {
						color: style.color,
						weight: style.weight,
						opacity: style.opacity,
						dashArray: style.dash
					}).addTo(seamarkLayer).bindPopup(buildPopupHtml(props));

					$$invalidate(29, seamarkFeatureCount++, seamarkFeatureCount);
				} else if (geom.type === 'Polygon') {
					const latlngs = geom.coordinates[0].map(([lo, la]) => [la, lo]);
					const style = styleForAreaType(props.seamark_type);

					L.polygon(latlngs, {
						color: style.color,
						fillColor: style.fill || style.color,
						fillOpacity: style.fill ? style.opacity * 0.4 : 0,
						weight: style.weight,
						opacity: style.opacity,
						dashArray: style.dash
					}).addTo(seamarkLayer).bindPopup(buildPopupHtml(props));

					$$invalidate(29, seamarkFeatureCount++, seamarkFeatureCount);
				}
			});
		});
	}

	let showmeasurePanel = false;
	let measureActive = false;
	let measureLayer = null;
	let measureListenerBound = false;
	let pendingPoint = null;
	let measurements = [];

	const MEASURE_POINT_STYLE = {
		radius: 5,
		color: '#f1c40f',
		fillColor: '#f1c40f',
		fillOpacity: 1,
		weight: 2
	};

	const MEASURE_LINE_STYLE = {
		color: '#f1c40f',
		weight: 2,
		dashArray: '6,4'
	};

	const degToRad = d => d * Math.PI / 180;
	const radToDeg = r => r * 180 / Math.PI;

	function greatCircleDistanceNM(lat1, lon1, lat2, lon2) {
		const dLat = degToRad(lat2 - lat1);
		const dLon = degToRad(lon2 - lon1);
		const a = Math.sin(dLat / 2) ** 2 + Math.cos(degToRad(lat1)) * Math.cos(degToRad(lat2)) * Math.sin(dLon / 2) ** 2;
		return EARTH_RADIUS_NM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	}

	function trueBearing(lat1, lon1, lat2, lon2) {
		const y = Math.sin(degToRad(lon2 - lon1)) * Math.cos(degToRad(lat2));
		const x = Math.cos(degToRad(lat1)) * Math.sin(degToRad(lat2)) - Math.sin(degToRad(lat1)) * Math.cos(degToRad(lat2)) * Math.cos(degToRad(lon2 - lon1));
		return (radToDeg(Math.atan2(y, x)) + 360) % 360;
	}

	function projectPoint(lat1, lon1, distNM, bearingDeg) {
		const delta = distNM / EARTH_RADIUS_NM;
		const theta = degToRad(bearingDeg);
		const phi1 = degToRad(lat1), lambda1 = degToRad(lon1);
		const phi2 = Math.asin(Math.sin(phi1) * Math.cos(delta) + Math.cos(phi1) * Math.sin(delta) * Math.cos(theta));
		const lambda2 = lambda1 + Math.atan2(Math.sin(theta) * Math.sin(delta) * Math.cos(phi1), Math.cos(delta) - Math.sin(phi1) * Math.sin(phi2));

		return {
			lat: radToDeg(phi2),
			lon: (radToDeg(lambda2) + 540) % 360 - 180
		};
	}

	function redrawMeasurement(m) {
		m.layers.forEach(l => measureLayer.removeLayer(l));
		const aPoint = L.circleMarker([m.startLat, m.startLon], MEASURE_POINT_STYLE).addTo(measureLayer);

		const aLabel = L.marker([m.startLat, m.startLon], {
			icon: L.divIcon({
				className: '',
				html: `<div class="nt-measure-ab-label">A</div>`,
				iconSize: [0, 0]
			})
		}).addTo(measureLayer);

		const bPoint = L.circleMarker([m.endLat, m.endLon], MEASURE_POINT_STYLE).addTo(measureLayer);

		const bLabel = L.marker([m.endLat, m.endLon], {
			icon: L.divIcon({
				className: '',
				html: `<div class="nt-measure-ab-label">B</div>`,
				iconSize: [0, 0]
			})
		}).addTo(measureLayer);

		const line = L.polyline([[m.startLat, m.startLon], [m.endLat, m.endLon]], MEASURE_LINE_STYLE).addTo(measureLayer);

		const distLabel = L.marker([(m.startLat + m.endLat) / 2, (m.startLon + m.endLon) / 2], {
			icon: L.divIcon({
				className: '',
				html: `<div class="nt-measure-label">${m.distNM.toFixed(2)} NM / ${m.brg.toFixed(0)}°</div>`,
				iconSize: [0, 0]
			})
		}).addTo(measureLayer);

		m.layers = [aPoint, aLabel, bPoint, bLabel, line, distLabel];
	}

	function clearPendingPoint() {
		if (pendingPoint) {
			measureLayer.removeLayer(pendingPoint.marker);
			$$invalidate(36, pendingPoint = null);
		}
	}

	function createMeasurement(a, b) {
		const m = {
			id: Date.now() + Math.random(),
			distNM: greatCircleDistanceNM(a.lat, a.lon, b.lat, b.lon),
			brg: trueBearing(a.lat, a.lon, b.lat, b.lon),
			startLat: a.lat,
			startLon: a.lon,
			endLat: b.lat,
			endLon: b.lon,
			locked: 'start',
			editing: false,
			layers: []
		};

		redrawMeasurement(m);
		$$invalidate(37, measurements = [...measurements, m]);
	}

	function onMapClickForMeasure(e) {
		const { lat, lng } = e.latlng;

		if (!pendingPoint) {
			const marker = L.circleMarker([lat, lng], MEASURE_POINT_STYLE).addTo(measureLayer);
			$$invalidate(36, pendingPoint = { lat, lon: lng, marker });
			return;
		}

		const a = {
			lat: pendingPoint.lat,
			lon: pendingPoint.lon
		};

		clearPendingPoint();
		createMeasurement(a, { lat, lon: lng });
	}

	function toggleMeasure() {
		if (measureActive && !measureListenerBound) {
			if (map.doubleClickZoom) map.doubleClickZoom.disable();
			map.on('click', onMapClickForMeasure);
			measureListenerBound = true;
		} else if (!measureActive && measureListenerBound) {
			if (map.doubleClickZoom) map.doubleClickZoom.enable();
			map.off('click', onMapClickForMeasure);
			measureListenerBound = false;
			clearPendingPoint();
		}
	}

	function onMeasureLatLonEdit(m) {
		m.distNM = greatCircleDistanceNM(m.startLat, m.startLon, m.endLat, m.endLon);
		m.brg = trueBearing(m.startLat, m.startLon, m.endLat, m.endLon);
		redrawMeasurement(m);
		$$invalidate(37, measurements = [...measurements]);
	}

	function onMeasureDistBrgEdit(m) {
		if (m.locked === 'start') {
			const dest = projectPoint(m.startLat, m.startLon, m.distNM, m.brg);
			m.endLat = dest.lat;
			m.endLon = dest.lon;
		} else {
			const dest = projectPoint(m.endLat, m.endLon, m.distNM, (m.brg + 180) % 360);
			m.startLat = dest.lat;
			m.startLon = dest.lon;
		}

		redrawMeasurement(m);
		$$invalidate(37, measurements = [...measurements]);
	}

	function removeMeasurement(id) {
		const m = measurements.find(x => x.id === id);
		if (m) m.layers.forEach(l => measureLayer.removeLayer(l));
		$$invalidate(37, measurements = measurements.filter(x => x.id !== id));
	}

	function clearAllMeasurements() {
		measurements.forEach(m => m.layers.forEach(l => measureLayer.removeLayer(l)));
		$$invalidate(37, measurements = []);
		clearPendingPoint();
	}

	let showWSPanel = false;
	let onViewChange;

	onMount(() => {
		unsubTime = store.on('timestamp', ts => {
			updateTimeDisplay(ts);
			updateBoatPosition(ts);
		});

		seamarkLayer = L.layerGroup().addTo(map);
		measureLayer = L.layerGroup().addTo(map);

		onViewChange = () => {
			loadVisibleTiles();
		};

		if (typeof map.on === 'function') {
			map.on('zoomend', onViewChange);
			map.on('moveend', onViewChange);
		}

		onViewChange();
	});

	onDestroy(() => {
		try {
			if (typeof unsubTime === 'function') unsubTime();
			routeLayers.forEach(l => l?.remove?.());
			boatLayers.forEach(l => l?.remove?.());
			barbLayers.forEach(l => l?.remove?.());
			pointLayers.forEach(l => l?.remove?.());
			tssLayer?.remove?.();
			seamarkLayer?.remove?.();
			measureLayer?.remove?.();

			if (typeof map?.off === 'function') {
				map.off('zoomend', onViewChange);
				map.off('moveend', onViewChange);
				map.off('click', onMapClickForMeasure);
			}

			if (measureActive && map?.doubleClickZoom?.enable) {
				map.doubleClickZoom.enable();
			}
		} catch(e) {
			console.warn('[nav-tools] cleanup error on destroy:', e);
		}
	});

	const onopen = () => {
		
	};

	function input_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			fileInput = $$value;
			$$invalidate(3, fileInput);
		});
	}

	const dragover_handler = () => $$invalidate(1, isDragging = true);
	const dragleave_handler = () => $$invalidate(1, isDragging = false);
	const click_handler = () => fileInput.click();

	function select_change_handler() {
		csvTimezoneOffset = select_value(this);
		$$invalidate(9, csvTimezoneOffset);
		$$invalidate(42, tzOptions);
	}

	function input_input_handler() {
		manualOffset = to_number(this.value);
		$$invalidate(10, manualOffset);
	}

	function input_change_handler(each_value_4, idx) {
		each_value_4[idx].visible = this.checked;
		$$invalidate(0, routes);
	}

	const change_handler = idx => toggleRoute(idx);
	const click_handler_1 = idx => removeRoute(idx);
	const click_handler_2 = (idx, color) => changeRouteColor(idx, color);

	function select_change_handler_1(each_value_4, idx) {
		each_value_4[idx].format = select_value(this);
		$$invalidate(0, routes);
	}

	const change_handler_1 = idx => reloadRoute(idx);

	function input0_change_handler(each_value_4, idx) {
		each_value_4[idx].showWind = this.checked;
		$$invalidate(0, routes);
	}

	const change_handler_2 = idx => updateBarbs(idx);

	function input1_change_handler(each_value_4, idx) {
		each_value_4[idx].showCurrent = this.checked;
		$$invalidate(0, routes);
	}

	const change_handler_3 = idx => updateBarbs(idx);

	function input2_change_handler(each_value_4, idx) {
		each_value_4[idx].showWaves = this.checked;
		$$invalidate(0, routes);
	}

	const change_handler_4 = idx => updateBarbs(idx);
	const click_handler_3 = idx => fitRoute(idx);
	const click_handler_4 = () => $$invalidate(12, showPointsPanel = !showPointsPanel);

	function input0_input_handler() {
		ptLatDeg = to_number(this.value);
		$$invalidate(14, ptLatDeg);
	}

	function input1_input_handler() {
		ptLatMin = to_number(this.value);
		$$invalidate(15, ptLatMin);
	}

	function select0_change_handler() {
		ptLatNS = select_value(this);
		$$invalidate(16, ptLatNS);
	}

	function input2_input_handler() {
		ptLonDeg = to_number(this.value);
		$$invalidate(17, ptLonDeg);
	}

	function input3_input_handler() {
		ptLonMin = to_number(this.value);
		$$invalidate(18, ptLonMin);
	}

	function select1_change_handler() {
		ptLonEW = select_value(this);
		$$invalidate(19, ptLonEW);
	}

	function input4_input_handler() {
		ptName = this.value;
		$$invalidate(20, ptName);
	}

	const click_handler_5 = color => $$invalidate(21, ptColor = color);

	function input_change_handler_1(each_value_1, idx) {
		each_value_1[idx].visible = this.checked;
		$$invalidate(13, manualPoints);
	}

	const change_handler_5 = idx => togglePoint(idx);
	const click_handler_6 = idx => removePoint(idx);
	const click_handler_7 = (idx, color) => changePointColor(idx, color);
	const click_handler_8 = () => $$invalidate(23, showOSMPanel = !showOSMPanel);

	function input_change_handler_2() {
		seamarksVisible = this.checked;
		$$invalidate(24, seamarksVisible);
	}

	const click_handler_9 = () => $$invalidate(34, showmeasurePanel = !showmeasurePanel);

	function input_change_handler_3() {
		measureActive = this.checked;
		$$invalidate(35, measureActive);
	}

	const click_handler_10 = (m, each_value, mi) => $$invalidate(37, each_value[mi].editing = !m.editing, measurements);
	const click_handler_11 = m => removeMeasurement(m.id);
	const change_handler_6 = (m, each_value, mi) => $$invalidate(37, each_value[mi].locked = 'start', measurements);
	const change_handler_7 = (m, each_value, mi) => $$invalidate(37, each_value[mi].locked = 'end', measurements);

	function input2_input_handler_1(each_value, mi) {
		each_value[mi].startLat = to_number(this.value);
		$$invalidate(37, measurements);
	}

	const change_handler_8 = m => onMeasureLatLonEdit(m);

	function input3_input_handler_1(each_value, mi) {
		each_value[mi].startLon = to_number(this.value);
		$$invalidate(37, measurements);
	}

	const change_handler_9 = m => onMeasureLatLonEdit(m);

	function input4_input_handler_1(each_value, mi) {
		each_value[mi].endLat = to_number(this.value);
		$$invalidate(37, measurements);
	}

	const change_handler_10 = m => onMeasureLatLonEdit(m);

	function input5_input_handler(each_value, mi) {
		each_value[mi].endLon = to_number(this.value);
		$$invalidate(37, measurements);
	}

	const change_handler_11 = m => onMeasureLatLonEdit(m);

	function input6_input_handler(each_value, mi) {
		each_value[mi].distNM = to_number(this.value);
		$$invalidate(37, measurements);
	}

	const change_handler_12 = m => onMeasureDistBrgEdit(m);

	function input7_input_handler(each_value, mi) {
		each_value[mi].brg = to_number(this.value);
		$$invalidate(37, measurements);
	}

	const change_handler_13 = m => onMeasureDistBrgEdit(m);
	const click_handler_12 = () => $$invalidate(38, showWSPanel = !showWSPanel);

	return [
		routes,
		isDragging,
		error,
		fileInput,
		isMinimized,
		panelVisible,
		windyTimeUTC,
		windyTimeLocal,
		windyTimeCSV,
		csvTimezoneOffset,
		manualOffset,
		detectedTz,
		showPointsPanel,
		manualPoints,
		ptLatDeg,
		ptLatMin,
		ptLatNS,
		ptLonDeg,
		ptLonMin,
		ptLonEW,
		ptName,
		ptColor,
		ptError,
		showOSMPanel,
		seamarksVisible,
		seamarkError,
		currentZoom,
		tilesLoading,
		loadedTileCount,
		seamarkFeatureCount,
		attemptedTileCount,
		emptyTileCount,
		tooManyTilesForView,
		pendingTileCount,
		showmeasurePanel,
		measureActive,
		pendingPoint,
		measurements,
		showWSPanel,
		closePlugin,
		togglePanelVisible,
		localTzName,
		tzOptions,
		COLORS,
		onTimezoneChange,
		toggleRoute,
		removeRoute,
		changeRouteColor,
		reloadRoute,
		fitRoute,
		toggleMinimize,
		updateBarbs,
		handleDrop,
		handleFileChange,
		addManualPoint,
		togglePoint,
		removePoint,
		changePointColor,
		TILES_BASE_URL_IS_PLACEHOLDER,
		renderSeamarks,
		toggleMeasure,
		onMeasureLatLonEdit,
		onMeasureDistBrgEdit,
		removeMeasurement,
		clearAllMeasurements,
		onopen,
		input_binding,
		dragover_handler,
		dragleave_handler,
		click_handler,
		select_change_handler,
		input_input_handler,
		input_change_handler,
		change_handler,
		click_handler_1,
		click_handler_2,
		select_change_handler_1,
		change_handler_1,
		input0_change_handler,
		change_handler_2,
		input1_change_handler,
		change_handler_3,
		input2_change_handler,
		change_handler_4,
		click_handler_3,
		click_handler_4,
		input0_input_handler,
		input1_input_handler,
		select0_change_handler,
		input2_input_handler,
		input3_input_handler,
		select1_change_handler,
		input4_input_handler,
		click_handler_5,
		input_change_handler_1,
		change_handler_5,
		click_handler_6,
		click_handler_7,
		click_handler_8,
		input_change_handler_2,
		click_handler_9,
		input_change_handler_3,
		click_handler_10,
		click_handler_11,
		change_handler_6,
		change_handler_7,
		input2_input_handler_1,
		change_handler_8,
		input3_input_handler_1,
		change_handler_9,
		input4_input_handler_1,
		change_handler_10,
		input5_input_handler,
		change_handler_11,
		input6_input_handler,
		change_handler_12,
		input7_input_handler,
		change_handler_13,
		click_handler_12
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 65 }, add_css, [-1, -1, -1, -1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[65];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
