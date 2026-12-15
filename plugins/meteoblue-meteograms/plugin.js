const __pluginConfig =  {
  "name": "windy-plugin-meteoblue-meteograms",
  "version": "1.1.0",
  "title": "Meteoblue Meteograms",
  "icon": "🌤️",
  "description": "Displays Meteoblue Meteogram for any location on a map.",
  "author": "IL (Windyty S.E.)",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "desktopWidth": 600,
  "addToContextmenu": true,
  "routerPath": "/mb-meteogram/:lat?/:lon?",
  "listenToSingleclick": true,
  "built": 1747736328273,
  "builtReadable": "2025-05-20T10:18:48.273Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { getGPSlocation } from '@windy/geolocation';
const { getGPSlocation } = W.geolocation;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { setTitle } from '@windy/location';
const { setTitle } = W.location;

// transformCode: import * as reverse from '@windy/reverseName';
const reverse = W.reverseName;

// transformCode: import { normalizeLatLon, isValidLatLonObj, qs } from '@windy/utils';
const { normalizeLatLon, isValidLatLonObj, qs } = W.utils;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { isLoggedIn, login } from '@windy/user';
const { isLoggedIn, login } = W.user;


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

let src_url_equal_anchor;

/**
 * @param {string} element_src
 * @param {string} url
 * @returns {boolean}
 */
function src_url_equal(element_src, url) {
	if (element_src === url) return true;
	if (!src_url_equal_anchor) {
		src_url_equal_anchor = document.createElement('a');
	}
	// This is actually faster than doing URL(..).href
	src_url_equal_anchor.href = url;
	return element_src === src_url_equal_anchor.href;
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
function set_style(node, key, value, important) {
	if (value == null) {
		node.style.removeProperty(key);
	} else {
		node.style.setProperty(key, value, '');
	}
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
	$$.ctx = instance(component, options.props || {}, (i, ret, ...rest) => {
				const value = rest.length ? rest[0] : ret;
				if ($$.ctx && not_equal($$.ctx[i], ($$.ctx[i] = value))) {
					if (!$$.skip_bound && $$.bound[i]) $$.bound[i](value);
					if (ready) make_dirty(component, i);
				}
				return ret;
		  })
		;
	$$.update();
	ready = true;
	run_all($$.before_update);
	// `false` as a special case of no DOM component
	$$.fragment = create_fragment($$.ctx) ;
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
    name: 'windy-plugin-meteoblue-meteograms',
    version: '1.1.0',
    title: 'Meteoblue Meteograms',
    icon: '🌤️',
    description: 'Displays Meteoblue Meteogram for any location on a map.',
    author: 'IL (Windyty S.E.)',
    desktopUI: 'rhpane',
    mobileUI: 'fullscreen',
    desktopWidth: 600,
    addToContextmenu: true,
    routerPath: '/mb-meteogram/:lat?/:lon?',
    listenToSingleclick: true
};

/* src\plugin.svelte generated by Svelte v4.2.19 */

function add_css(target) {
	append_styles(target, "svelte-h99lw0", "img.svelte-h99lw0{width:100%}p.svelte-h99lw0{line-height:1.8}.wp-mb-mg-cursor-move{z-index:1000;cursor:move}.loader.svelte-h99lw0{width:48px;height:48px;border:5px solid #fff;border-bottom-color:transparent;border-radius:50%;display:inline-block;box-sizing:border-box;animation:svelte-h99lw0-rotation 1s linear infinite}@keyframes svelte-h99lw0-rotation{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}");
}

function get_if_ctx(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*loc*/ child_ctx[1];
	child_ctx[18] = constants_0.lat;
	child_ctx[19] = constants_0.lon;
	return child_ctx;
}

// (10:8) {#if reverseName && loc}
function create_if_block_3(ctx) {
	let div;
	let t0;
	let t1;
	let t2_value = normalizeLatLon(/*lat*/ ctx[18]) + "";
	let t2;
	let t3;
	let t4_value = normalizeLatLon(/*lon*/ ctx[19]) + "";
	let t4;

	return {
		c() {
			div = element("div");
			t0 = text(/*reverseName*/ ctx[2]);
			t1 = text(" at ");
			t2 = text(t2_value);
			t3 = text(", ");
			t4 = text(t4_value);
			attr(div, "class", "plugin__title__subtitle");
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
			if (dirty & /*reverseName*/ 4) set_data(t0, /*reverseName*/ ctx[2]);
			if (dirty & /*loc*/ 2 && t2_value !== (t2_value = normalizeLatLon(/*lat*/ ctx[18]) + "")) set_data(t2, t2_value);
			if (dirty & /*loc*/ 2 && t4_value !== (t4_value = normalizeLatLon(/*lon*/ ctx[19]) + "")) set_data(t4, t4_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (38:4) {:else}
function create_else_block_1(ctx) {
	let div;
	let t1;
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			div.textContent = "You must be logged in to use this plugin.";
			t1 = space();
			button = element("button");
			button.textContent = "Log in";
			attr(div, "class", "size-l mt-15 mb-15");
			attr(button, "class", "button size-xl");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			insert(target, t1, anchor);
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler_1*/ ctx[10]);
				mounted = true;
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t1);
				detach(button);
			}

			mounted = false;
			dispose();
		}
	};
}

// (18:4) {#if user}
function create_if_block(ctx) {
	let t0;
	let div;

	function select_block_type_1(ctx, dirty) {
		if (/*queryString*/ ctx[0]) return create_if_block_1;
		return create_else_block;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			if_block.c();
			t0 = space();
			div = element("div");
			div.textContent = "🤚🏻 Drag the marker or click anywhere in the map to change location.";
			attr(div, "class", "size-l mt-15");
		},
		m(target, anchor) {
			if_block.m(target, anchor);
			insert(target, t0, anchor);
			insert(target, div, anchor);
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(t0.parentNode, t0);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(div);
			}

			if_block.d(detaching);
		}
	};
}

// (31:8) {:else}
function create_else_block(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Loading...";
			attr(p, "class", "svelte-h99lw0");
		},
		m(target, anchor) {
			insert(target, p, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (19:8) {#if queryString}
function create_if_block_1(ctx) {
	let t;
	let a;
	let img;
	let img_src_value;
	let mounted;
	let dispose;
	let if_block = /*imgLoading*/ ctx[3] && create_if_block_2();

	return {
		c() {
			if (if_block) if_block.c();
			t = space();
			a = element("a");
			img = element("img");
			if (!src_url_equal(img.src, img_src_value = "" + (baseUrl + "?" + /*queryString*/ ctx[0]))) attr(img, "src", img_src_value);
			set_style(img, "opacity", /*imgLoading*/ ctx[3] ? '.7' : '1');
			attr(img, "class", "svelte-h99lw0");
			attr(a, "href", "https://www.meteoblue.com/");
			attr(a, "target", "_blank");
			attr(a, "rel", "noreferrer");
			attr(a, "class", "mb-30");
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, t, anchor);
			insert(target, a, anchor);
			append(a, img);

			if (!mounted) {
				dispose = [
					listen(img, "load", /*load_handler*/ ctx[8]),
					listen(img, "error", /*error_handler*/ ctx[9])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*imgLoading*/ ctx[3]) {
				if (if_block) ; else {
					if_block = create_if_block_2();
					if_block.c();
					if_block.m(t.parentNode, t);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty & /*queryString*/ 1 && !src_url_equal(img.src, img_src_value = "" + (baseUrl + "?" + /*queryString*/ ctx[0]))) {
				attr(img, "src", img_src_value);
			}

			if (dirty & /*imgLoading*/ 8) {
				set_style(img, "opacity", /*imgLoading*/ ctx[3] ? '.7' : '1');
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t);
				detach(a);
			}

			if (if_block) if_block.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (20:12) {#if imgLoading}
function create_if_block_2(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "class", "loader svelte-h99lw0");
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t2;
	let t3;
	let t4;
	let t5;
	let div2;
	let mounted;
	let dispose;
	let if_block0 = /*reverseName*/ ctx[2] && /*loc*/ ctx[1] && create_if_block_3(get_if_ctx(ctx));

	function select_block_type(ctx, dirty) {
		if (/*user*/ ctx[5]) return create_if_block;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block1 = current_block_type(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[4]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			t2 = text(/*title*/ ctx[4]);
			t3 = space();
			if (if_block0) if_block0.c();
			t4 = space();
			if_block1.c();
			t5 = space();
			div2 = element("div");

			div2.innerHTML = `<p class="mt-30 svelte-h99lw0">Swiss🇨🇭 company <a href="https://www.meteoblue.com/" class="dotted" target="_top">Meteoblue</a> provides the best point forecast we are aware of.</p> <p class="svelte-h99lw0">They combine multiple numerical models, enhance it with actual radar and satellite data,
            and using AI, they provide the best point forecast for the next days.</p> <p class="svelte-h99lw0">For non commercial use (hope Windy.com is eligible for that), they enable to embed their
            meteograms.</p>`;

			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(div2, "class", "rounded-box mt-30 bg-secondary");
			attr(section, "class", "plugin__content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(div1, t2);
			append(div1, t3);
			if (if_block0) if_block0.m(div1, null);
			append(section, t4);
			if_block1.m(section, null);
			append(section, t5);
			append(section, div2);

			if (!mounted) {
				dispose = listen(div1, "click", /*click_handler*/ ctx[7]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (/*reverseName*/ ctx[2] && /*loc*/ ctx[1]) {
				if (if_block0) {
					if_block0.p(get_if_ctx(ctx), dirty);
				} else {
					if_block0 = create_if_block_3(get_if_ctx(ctx));
					if_block0.c();
					if_block0.m(div1, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if_block1.p(ctx, dirty);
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
			dispose();
		}
	};
}

const baseUrl = 'https://node.windy.com/plugins/meteoblue';

function instance($$self, $$props, $$invalidate) {
	let marker = null;
	let loc = null;
	let reverseName = null;
	let queryString = null;
	let imgLoading = true;
	const { title, name } = config;
	const user = isLoggedIn();

	const draggablePulsatingIcon = new L.DivIcon({
			className: 'icon-dot wp-mb-mg-cursor-move',
			html: '<div class="pulsating-icon repeat"></div>',
			iconSize: [10, 10],
			iconAnchor: [5, 5]
		});

	const hideMarker = () => {
		if (marker) {
			marker.remove();
			marker = null;
		}
	};

	const windyUnits2MeteoblueUnits = {
		'°C': 'C',
		'°F': 'F',
		'm/s': 'ms-1',
		'km/h': 'kmh',
		mph: 'mph',
		kt: 'kn',
		bft: 'bft',
		mm: 'mm',
		in: 'inch'
	};

	const createQueryString = (lat, lon) => {
		const tempUnit = metrics.temp.metric;
		const windUnit = metrics.wind.metric;
		const precipUnit = metrics.rain.metric;

		$$invalidate(0, queryString = qs({
			lat,
			lon,
			tempUnits: windyUnits2MeteoblueUnits[tempUnit],
			windUnits: windyUnits2MeteoblueUnits[windUnit],
			precipUnits: windyUnits2MeteoblueUnits[precipUnit],
			windSpeedUnits: windyUnits2MeteoblueUnits[windUnit],
			token2: store.get('userToken')
		}));
	};

	const showMeteogram = ({ lat, lon }) => {
		$$invalidate(1, loc = { lat, lon });
		hideMarker();
		createQueryString(lat, lon);

		marker = L.marker([lat, lon], {
			draggable: true,
			icon: draggablePulsatingIcon
		}).addTo(map);

		marker.on('dragend', function (event) {
			const { lat, lng } = event.target.getLatLng();
			showMeteogram({ lat, lon: lng });
		});

		reverse.get(loc).then(({ name }) => {
			$$invalidate(2, reverseName = name);
			setTitle(`MB meteogram for ${name}`);
		});
	};

	const onopen = location => {
		$$invalidate(2, reverseName = null);
		$$invalidate(0, queryString = null);

		if (isValidLatLonObj(location)) {
			showMeteogram(location);
		} else {
			getGPSlocation().then(loc => {
				const zoom = Math.max(8, map.getZoom());
				map.setView([loc.lat, loc.lon], zoom, { animate: true });
				showMeteogram(loc);
			}).catch(e => {
				console.error(e);
			});
		}
	};

	onMount(() => {
		singleclick.on(name, showMeteogram);
	});

	onDestroy(() => {
		singleclick.off(name, showMeteogram);
		hideMarker();
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	const load_handler = () => $$invalidate(3, imgLoading = false);
	const error_handler = () => $$invalidate(3, imgLoading = false);

	const click_handler_1 = () => login({
		action: 'openExternalPlugin',
		params: {
			name: 'windy-plugin-meteoblue-meteograms',
			openParams: { ...loc }
		}
	});

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*queryString*/ 1) {
			if (queryString) {
				$$invalidate(3, imgLoading = true);
			}
		}
	};

	return [
		queryString,
		loc,
		reverseName,
		imgLoading,
		title,
		user,
		onopen,
		click_handler,
		load_handler,
		error_handler,
		click_handler_1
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
