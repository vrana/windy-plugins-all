const __pluginConfig =  {
  "name": "windy-plugin-gpsfromtcp",
  "version": "0.2.8",
  "icon": "🛰️",
  "title": "GPS from TCP",
  "description": "GPS Position from TCP port",
  "author": "Yann Kerherve (ENSM)",
  "repository": "https://github.com/YannKerherve/Windy-plugin-GPS-from-TCP",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/gpsfromtcp",
  "built": 1759488176098,
  "builtReadable": "2025-10-03T10:42:56.098Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;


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
	append_styles(target, "svelte-1gapkio", ".error.svelte-1gapkio{color:red;margin-top:20px}.plugin-container.svelte-1gapkio{padding:10px;font-family:Arial, sans-serif;white-space:pre-wrap;background:#f5f5f5;height:100%;overflow-y:auto}");
}

// (18:4) {#if gpsData}
function create_if_block_2(ctx) {
	let p0;
	let t1;
	let p1;
	let t2;
	let t3;
	let p2;
	let t4;
	let t5;
	let t6;
	let t7;
	let p3;
	let t8;
	let t9;
	let t10;
	let t11;
	let div;
	let button0;
	let t13;
	let button1;
	let t14_value = (/*followShip*/ ctx[4] ? 'Stop Follow' : 'Follow Ship') + "";
	let t14;
	let mounted;
	let dispose;

	return {
		c() {
			p0 = element("p");
			p0.textContent = "GPS Data:";
			t1 = space();
			p1 = element("p");
			t2 = text(/*gpsData*/ ctx[2]);
			t3 = space();
			p2 = element("p");
			t4 = text("Latitude: ");
			t5 = text(/*latitude*/ ctx[0]);
			t6 = text("°");
			t7 = space();
			p3 = element("p");
			t8 = text("Longitude: ");
			t9 = text(/*longitude*/ ctx[1]);
			t10 = text("°");
			t11 = space();
			div = element("div");
			button0 = element("button");
			button0.textContent = "Center Ship";
			t13 = space();
			button1 = element("button");
			t14 = text(t14_value);
			attr(div, "class", "plugin__buttons");
		},
		m(target, anchor) {
			insert(target, p0, anchor);
			insert(target, t1, anchor);
			insert(target, p1, anchor);
			append(p1, t2);
			insert(target, t3, anchor);
			insert(target, p2, anchor);
			append(p2, t4);
			append(p2, t5);
			append(p2, t6);
			insert(target, t7, anchor);
			insert(target, p3, anchor);
			append(p3, t8);
			append(p3, t9);
			append(p3, t10);
			insert(target, t11, anchor);
			insert(target, div, anchor);
			append(div, button0);
			append(div, t13);
			append(div, button1);
			append(button1, t14);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*centerShip*/ ctx[5]),
					listen(button1, "click", /*toggleFollowShip*/ ctx[6])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*gpsData*/ 4) set_data(t2, /*gpsData*/ ctx[2]);
			if (dirty & /*latitude*/ 1) set_data(t5, /*latitude*/ ctx[0]);
			if (dirty & /*longitude*/ 2) set_data(t9, /*longitude*/ ctx[1]);
			if (dirty & /*followShip*/ 16 && t14_value !== (t14_value = (/*followShip*/ ctx[4] ? 'Stop Follow' : 'Follow Ship') + "")) set_data(t14, t14_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p0);
				detach(t1);
				detach(p1);
				detach(t3);
				detach(p2);
				detach(t7);
				detach(p3);
				detach(t11);
				detach(div);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (28:4) {#if error}
function create_if_block_1(ctx) {
	let div;
	let p;
	let t0;
	let t1;

	return {
		c() {
			div = element("div");
			p = element("p");
			t0 = text("Error: ");
			t1 = text(/*error*/ ctx[3]);
			attr(div, "class", "error svelte-1gapkio");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, p);
			append(p, t0);
			append(p, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*error*/ 8) set_data(t1, /*error*/ ctx[3]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (241:4) {#if error}
function create_if_block(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*error*/ ctx[3]);
			attr(div, "class", "error svelte-1gapkio");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty & /*error*/ 8) set_data(t, /*error*/ ctx[3]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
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
	let t6;
	let p1;
	let t8;
	let p2;
	let t12;
	let p3;
	let t14;
	let p4;
	let t16;
	let p5;
	let t18;
	let t19;
	let t20;
	let div2;
	let h3;
	let t22;
	let t23;
	let pre;
	let t24;
	let mounted;
	let dispose;
	let if_block0 = /*gpsData*/ ctx[2] && create_if_block_2(ctx);
	let if_block1 = /*error*/ ctx[3] && create_if_block_1(ctx);
	let if_block2 = /*error*/ ctx[3] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${title}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${title}`;
			t3 = space();
			p0 = element("p");
			p0.innerHTML = `A plugin by <a href="https://github.com/YannKerherve">Yann Kerhervé</a>`;
			t6 = space();
			p1 = element("p");
			p1.innerHTML = `<center>🛳️</center>`;
			t8 = space();
			p2 = element("p");
			p2.innerHTML = `1. Download and unzip the <a href="https://drive.google.com/file/d/1WQprHSiy15N97M6U9ybNfuVbMuzLSsL2/view?usp=sharing">plugin file</a> (click on ‘plugin file&#39;)`;
			t12 = space();
			p3 = element("p");
			p3.textContent = "2. Run server.exe and fill in the information from TCP";
			t14 = space();
			p4 = element("p");
			p4.textContent = "3. Press start on the server and update Windy";
			t16 = space();
			p5 = element("p");
			p5.innerHTML = `<center>🛳️</center>`;
			t18 = space();
			if (if_block0) if_block0.c();
			t19 = space();
			if (if_block1) if_block1.c();
			t20 = space();
			div2 = element("div");
			h3 = element("h3");
			h3.textContent = "GPS Data Stream";
			t22 = space();
			if (if_block2) if_block2.c();
			t23 = space();
			pre = element("pre");
			t24 = text(/*gpsData*/ ctx[2]);
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(section, "class", "plugin__content");
			attr(div2, "class", "plugin-container svelte-1gapkio");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, p0);
			append(section, t6);
			append(section, p1);
			append(section, t8);
			append(section, p2);
			append(section, t12);
			append(section, p3);
			append(section, t14);
			append(section, p4);
			append(section, t16);
			append(section, p5);
			append(section, t18);
			if (if_block0) if_block0.m(section, null);
			append(section, t19);
			if (if_block1) if_block1.m(section, null);
			insert(target, t20, anchor);
			insert(target, div2, anchor);
			append(div2, h3);
			append(div2, t22);
			if (if_block2) if_block2.m(div2, null);
			append(div2, t23);
			append(div2, pre);
			append(pre, t24);

			if (!mounted) {
				dispose = listen(div1, "click", /*click_handler*/ ctx[9]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (/*gpsData*/ ctx[2]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_2(ctx);
					if_block0.c();
					if_block0.m(section, t19);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*error*/ ctx[3]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1(ctx);
					if_block1.c();
					if_block1.m(section, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*error*/ ctx[3]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block(ctx);
					if_block2.c();
					if_block2.m(div2, t23);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty & /*gpsData*/ 4) set_data(t24, /*gpsData*/ ctx[2]);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(section);
				detach(t20);
				detach(div2);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			mounted = false;
			dispose();
		}
	};
}

const title = 'TCP GPS position plugin';

function toRadians(deg) {
	return deg * Math.PI / 180;
}

function toDegrees(rad) {
	return rad * 180 / Math.PI;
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

function instance($$self, $$props, $$invalidate) {
	let latitude = null;
	let longitude = null;
	let markerLayer = L.layerGroup().addTo(map);
	let gpsData = 'Aucune donnée reçue pour le moment...';
	let error = '';
	let lastLatitude = null;
	let lastLongitude = null;
	let courseOverGround = 0;
	let boatPath = null;
	let pathLatLngs = [];
	let followShip = true;

	async function fetchGPSData() {
		try {
			const response = await fetch("http://localhost:5000/gps-data");
			$$invalidate(2, gpsData = await response.text());

			if (gpsData.startsWith('$') && gpsData.slice(3, 6) === 'GLL') {
				const parts = gpsData.split(',');
				const latitudesal = parseFloat(parts[1]);
				const latDirection = parts[2];
				const longitudesal = parseFloat(parts[3]);
				const lonDirection = parts[4];
				$$invalidate(0, latitude = convertLatitude(latitudesal, latDirection));
				$$invalidate(1, longitude = convertLongitude(longitudesal, lonDirection));

				function convertLatitude(latitudesal, latDirection) {
					const degrees = Math.floor(latitudesal / 100);
					const minutes = latitudesal - degrees * 100;
					let latitude = degrees + minutes / 60;

					if (latDirection === 'S') {
						latitude = -latitude;
					}

					return latitude;
				}

				function convertLongitude(longitudesal, lonDirection) {
					const degrees = Math.floor(longitudesal / 100);
					const minutes = longitudesal - degrees * 100;
					let longitude = degrees + minutes / 60;

					if (lonDirection === 'W') {
						longitude = -longitude;
					}

					return longitude;
				}

				const newLat = latitude;
				const newLon = longitude;

				if (lastLatitude !== null && lastLongitude !== null && newLat !== null && newLon !== null) {
					courseOverGround = calculateBearing(lastLatitude, lastLongitude, newLat, newLon);
				}

				lastLatitude = newLat;
				lastLongitude = newLon;
				addBoatMarker(newLat, newLon, courseOverGround);
			} else if (gpsData.startsWith('$IIRMC')) {
				const parts = gpsData.split(',');
				const latitudesal = parseFloat(parts[3]);
				const latDirection = parts[4];
				const longitudesal = parseFloat(parts[5]);
				const lonDirection = parts[6];
				$$invalidate(0, latitude = convertLatitude(latitudesal, latDirection));
				$$invalidate(1, longitude = convertLongitude(longitudesal, lonDirection));

				function convertLatitude(latitudesal, latDirection) {
					const degrees = Math.floor(latitudesal / 100);
					const minutes = latitudesal - degrees * 100;
					let latitude = degrees + minutes / 60;

					if (latDirection === 'S') {
						latitude = -latitude;
					}

					return latitude;
				}

				function convertLongitude(longitudesal, lonDirection) {
					const degrees = Math.floor(longitudesal / 100);
					const minutes = longitudesal - degrees * 100;
					let longitude = degrees + minutes / 60;

					if (lonDirection === 'W') {
						longitude = -longitude;
					}

					return longitude;
				}

				const newLat = latitude;
				const newLon = longitude;

				if (lastLatitude !== null && lastLongitude !== null && newLat !== null && newLon !== null) {
					courseOverGround = calculateBearing(lastLatitude, lastLongitude, newLat, newLon);
				}

				lastLatitude = newLat;
				lastLongitude = newLon;
				addBoatMarker(newLat, newLon, courseOverGround);
			}
		} catch(err) {
			$$invalidate(3, error = `Erreur lors de la récupération des données : ${err.message || err}`);
			console.error('Erreur de récupération des données:', err);
		}
	}

	function addBoatMarker(lat, lon, cog) {
		if (!map) return;
		markerLayer.clearLayers();
		const newLatLng = L.latLng(lat, lon);
		pathLatLngs.push(newLatLng);

		if (!boatPath) {
			boatPath = L.polyline(pathLatLngs, { color: 'blue', weight: 3 }).addTo(map);
		} else {
			boatPath.setLatLngs(pathLatLngs);
		}

		const icon = L.divIcon({
			className: '',
			html: `
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 100 100" style="transform: rotate(${cog}deg);">
                <polygon points="50,0 90,100 50,80 10,100" fill="red" stroke="black" stroke-width="3"/>
            </svg>
        `,
			iconSize: [40, 40],
			iconAnchor: [20, 20]
		});

		L.marker(newLatLng, { icon }).addTo(markerLayer);

		if (followShip) {
			map.setView(newLatLng);
		}
	}

	function centerShip() {
		if (lastLatitude !== null && lastLongitude !== null) {
			map.setView([lastLatitude, lastLongitude]);
		}
	}

	function toggleFollowShip() {
		$$invalidate(4, followShip = !followShip);
	}

	let interval;

	onMount(() => {
		interval = setInterval(fetchGPSData, 500);
		fetchGPSData();
	});

	onDestroy(() => {
		clearInterval(interval);
	});

	const onopen = () => {
		console.log('Plugin ouvert');
		fetchGPSData();
	};

	const onclose = () => {
		console.log('Plugin fermé');
	};

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	return [
		latitude,
		longitude,
		gpsData,
		error,
		followShip,
		centerShip,
		toggleFollowShip,
		onopen,
		onclose,
		click_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 7, onclose: 8 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[7];
	}

	get onclose() {
		return this.$$.ctx[8];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
