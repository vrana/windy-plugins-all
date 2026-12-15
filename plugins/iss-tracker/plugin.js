const __pluginConfig =  {
  "name": "windy-plugin-iss-tracker",
  "version": "0.1.5",
  "icon": "🛰️",
  "title": "ISS Tracker",
  "description": "Track the International Space Station position and trajectory.",
  "author": "Martin Vician",
  "repository": "https://github.com/vician/windy-plugin-iss",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/iss-tracker",
  "private": false,
  "built": 1796297697043,
  "builtReadable": "2026-12-03T11:34:57.043Z",
  "screenshot": "screenshot.png"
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

const config = {
    title: 'ISS Tracker'};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-4nblr9", ".iss-info.svelte-4nblr9.svelte-4nblr9{margin-top:15px}.iss-info.svelte-4nblr9 p.svelte-4nblr9{margin:8px 0;font-size:14px}.actions.svelte-4nblr9.svelte-4nblr9{margin-top:20px}.actions.svelte-4nblr9 .button.svelte-4nblr9{cursor:pointer;width:100%;text-align:center;display:block}.error-message.svelte-4nblr9.svelte-4nblr9{background-color:#ffcccc;border:1px solid #ff6666;padding:10px;margin-bottom:15px;border-radius:4px;color:#cc0000}.error-message.svelte-4nblr9 p.svelte-4nblr9{margin:0}.status-message.svelte-4nblr9.svelte-4nblr9{background-color:#ccf0ff;border:1px solid #6699ff;padding:8px;margin-bottom:15px;border-radius:4px;color:#0066cc;font-size:12px}.status-message.svelte-4nblr9 p.svelte-4nblr9{margin:0}.iss-marker-container{background:transparent !important;border:none !important}.iss-marker-icon{font-size:26px;line-height:1;text-align:center;filter:drop-shadow(0 2px 5px rgba(0, 0, 0, 0.6));cursor:pointer;user-select:none;transition:transform 0.15s ease-out}.iss-marker-icon:hover{transform:scale(1.3)}");
}

// (12:4) {#if error}
function create_if_block_1(ctx) {
	let div;
	let p;
	let strong;
	let t1;
	let t2;

	return {
		c() {
			div = element("div");
			p = element("p");
			strong = element("strong");
			strong.textContent = "Error:";
			t1 = space();
			t2 = text(/*error*/ ctx[6]);
			attr(p, "class", "svelte-4nblr9");
			attr(div, "class", "error-message svelte-4nblr9");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, p);
			append(p, strong);
			append(p, t1);
			append(p, t2);
		},
		p(ctx, dirty) {
			if (dirty & /*error*/ 64) set_data(t2, /*error*/ ctx[6]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (18:4) {#if status}
function create_if_block(ctx) {
	let div;
	let p;
	let t;

	return {
		c() {
			div = element("div");
			p = element("p");
			t = text(/*status*/ ctx[5]);
			attr(p, "class", "svelte-4nblr9");
			attr(div, "class", "status-message svelte-4nblr9");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, p);
			append(p, t);
		},
		p(ctx, dirty) {
			if (dirty & /*status*/ 32) set_data(t, /*status*/ ctx[5]);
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
	let t4;
	let t5;
	let div2;
	let p0;
	let t7;
	let p1;
	let t8;

	let t9_value = (/*currentLat*/ ctx[0] != null
	? /*currentLat*/ ctx[0].toFixed(4) + '°'
	: 'Loading...') + "";

	let t9;
	let t10;
	let p2;
	let t11;

	let t12_value = (/*currentLon*/ ctx[1] != null
	? /*currentLon*/ ctx[1].toFixed(4) + '°'
	: 'Loading...') + "";

	let t12;
	let t13;
	let p3;
	let t14;

	let t15_value = (/*currentAlt*/ ctx[2] != null
	? `${/*currentAlt*/ ctx[2].toFixed(2)} km`
	: 'Loading...') + "";

	let t15;
	let t16;
	let p4;
	let t17;

	let t18_value = (/*currentVel*/ ctx[3] != null
	? `${/*currentVel*/ ctx[3].toFixed(2)} km/h`
	: 'Loading...') + "";

	let t18;
	let t19;
	let p5;
	let t20;
	let t21_value = (/*lastUpdated*/ ctx[4] ?? 'Not yet') + "";
	let t21;
	let t22;
	let div3;
	let button;
	let t23;
	let button_disabled_value;
	let mounted;
	let dispose;
	let if_block0 = /*error*/ ctx[6] && create_if_block_1(ctx);
	let if_block1 = /*status*/ ctx[5] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[7]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[7]}`;
			t3 = space();
			if (if_block0) if_block0.c();
			t4 = space();
			if (if_block1) if_block1.c();
			t5 = space();
			div2 = element("div");
			p0 = element("p");
			p0.innerHTML = `<strong>Current ISS Position:</strong>`;
			t7 = space();
			p1 = element("p");
			t8 = text("Latitude: ");
			t9 = text(t9_value);
			t10 = space();
			p2 = element("p");
			t11 = text("Longitude: ");
			t12 = text(t12_value);
			t13 = space();
			p3 = element("p");
			t14 = text("Altitude: ");
			t15 = text(t15_value);
			t16 = space();
			p4 = element("p");
			t17 = text("Velocity: ");
			t18 = text(t18_value);
			t19 = space();
			p5 = element("p");
			t20 = text("Last Updated: ");
			t21 = text(t21_value);
			t22 = space();
			div3 = element("div");
			button = element("button");
			t23 = text("Center map on ISS");
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(p0, "class", "svelte-4nblr9");
			attr(p1, "class", "svelte-4nblr9");
			attr(p2, "class", "svelte-4nblr9");
			attr(p3, "class", "svelte-4nblr9");
			attr(p4, "class", "svelte-4nblr9");
			attr(p5, "class", "svelte-4nblr9");
			attr(div2, "class", "iss-info svelte-4nblr9");
			attr(button, "class", "button button--variant-orange size-s svelte-4nblr9");
			button.disabled = button_disabled_value = /*currentLat*/ ctx[0] == null || /*currentLon*/ ctx[1] == null;
			attr(div3, "class", "actions svelte-4nblr9");
			attr(section, "class", "plugin__content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			if (if_block0) if_block0.m(section, null);
			append(section, t4);
			if (if_block1) if_block1.m(section, null);
			append(section, t5);
			append(section, div2);
			append(div2, p0);
			append(div2, t7);
			append(div2, p1);
			append(p1, t8);
			append(p1, t9);
			append(div2, t10);
			append(div2, p2);
			append(p2, t11);
			append(p2, t12);
			append(div2, t13);
			append(div2, p3);
			append(p3, t14);
			append(p3, t15);
			append(div2, t16);
			append(div2, p4);
			append(p4, t17);
			append(p4, t18);
			append(div2, t19);
			append(div2, p5);
			append(p5, t20);
			append(p5, t21);
			append(section, t22);
			append(section, div3);
			append(div3, button);
			append(button, t23);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[11]),
					listen(button, "click", /*centerOnISS*/ ctx[8])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (/*error*/ ctx[6]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_1(ctx);
					if_block0.c();
					if_block0.m(section, t4);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*status*/ ctx[5]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block(ctx);
					if_block1.c();
					if_block1.m(section, t5);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty & /*currentLat*/ 1 && t9_value !== (t9_value = (/*currentLat*/ ctx[0] != null
			? /*currentLat*/ ctx[0].toFixed(4) + '°'
			: 'Loading...') + "")) set_data(t9, t9_value);

			if (dirty & /*currentLon*/ 2 && t12_value !== (t12_value = (/*currentLon*/ ctx[1] != null
			? /*currentLon*/ ctx[1].toFixed(4) + '°'
			: 'Loading...') + "")) set_data(t12, t12_value);

			if (dirty & /*currentAlt*/ 4 && t15_value !== (t15_value = (/*currentAlt*/ ctx[2] != null
			? `${/*currentAlt*/ ctx[2].toFixed(2)} km`
			: 'Loading...') + "")) set_data(t15, t15_value);

			if (dirty & /*currentVel*/ 8 && t18_value !== (t18_value = (/*currentVel*/ ctx[3] != null
			? `${/*currentVel*/ ctx[3].toFixed(2)} km/h`
			: 'Loading...') + "")) set_data(t18, t18_value);

			if (dirty & /*lastUpdated*/ 16 && t21_value !== (t21_value = (/*lastUpdated*/ ctx[4] ?? 'Not yet') + "")) set_data(t21, t21_value);

			if (dirty & /*currentLat, currentLon*/ 3 && button_disabled_value !== (button_disabled_value = /*currentLat*/ ctx[0] == null || /*currentLon*/ ctx[1] == null)) {
				button.disabled = button_disabled_value;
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

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	const { title } = config;
	let currentLat = null;
	let currentLon = null;
	let currentAlt = null;
	let currentVel = null;
	let lastUpdated = null;
	let status = 'Initializing...';
	let error = null;
	let issMarker = null;
	let trajectoryLine = null;
	let intervalId = null;
	let timeoutId = null;
	let abortController = null;
	let hasInitialCentered = false;

	const centerOnISS = () => {
		if (currentLat != null && currentLon != null && map && map.setView) {
			map.setView([currentLat, currentLon], Math.max(map.getZoom?.() ?? 3, 3));
		}
	};

	const segmentCoordinates = coords => {
		if (coords.length === 0) return [];
		const segments = [];
		let currentSegment = [coords[0]];

		for (let i = 1; i < coords.length; i++) {
			const prevLon = coords[i - 1][1];
			const currLon = coords[i][1];

			if (Math.abs(currLon - prevLon) > 180) {
				segments.push(currentSegment);
				currentSegment = [];
			}

			currentSegment.push(coords[i]);
		}

		if (currentSegment.length > 0) {
			segments.push(currentSegment);
		}

		return segments;
	};

	const fetchISSData = async () => {
		if (abortController) {
			abortController.abort();
		}

		abortController = new AbortController();
		const { signal } = abortController;

		try {
			$$invalidate(6, error = null);
			$$invalidate(5, status = 'Fetching ISS position...');
			const response = await fetch('https://api.wheretheiss.at/v1/satellites/25544', { signal });

			if (!response.ok) {
				throw new Error(`Position API error: ${response.status}`);
			}

			const data = await response.json();
			if (signal.aborted) return;
			$$invalidate(0, currentLat = data.latitude);
			$$invalidate(1, currentLon = data.longitude);
			$$invalidate(2, currentAlt = data.altitude);
			$$invalidate(3, currentVel = data.velocity);
			$$invalidate(4, lastUpdated = new Date().toLocaleTimeString());

			if (!map || !map.setView) {
				$$invalidate(5, status = 'Waiting for map...');
				return;
			}

			const L = window.L;

			if (!L) {
				throw new Error('Leaflet library is not available');
			}

			const popupContent = `
                <div style="font-family: sans-serif; min-width: 150px;">
                    <div style="font-weight: bold; font-size: 14px; margin-bottom: 4px;">🛰️ ISS (ZARYA)</div>
                    <div>Lat: ${currentLat.toFixed(4)}°</div>
                    <div>Lon: ${currentLon.toFixed(4)}°</div>
                    <div>Alt: ${currentAlt.toFixed(1)} km</div>
                    <div>Speed: ${currentVel.toFixed(1)} km/h</div>
                </div>
            `;

			if (issMarker) {
				issMarker.setLatLng([currentLat, currentLon]);
				issMarker.setPopupContent(popupContent);
			} else {
				const issIcon = L.divIcon({
					className: 'iss-marker-container',
					html: '<div class="iss-marker-icon">🛰️</div>',
					iconSize: [32, 32],
					iconAnchor: [16, 16],
					popupAnchor: [0, -16]
				});

				issMarker = new L.Marker([currentLat, currentLon],
				{
						icon: issIcon,
						title: 'International Space Station'
					}).addTo(map);

				issMarker.bindPopup(popupContent);
			}

			if (!hasInitialCentered) {
				centerOnISS();
				hasInitialCentered = true;
			}

			$$invalidate(5, status = 'Fetching trajectory...');
			const now = Math.floor(Date.now() / 1000);
			const timestamps = [];

			for (let i = -2700; i <= 2700; i += 600) {
				timestamps.push(now + i);
			}

			try {
				const trajUrl = `https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=${timestamps.join(',')}`;
				const trajResponse = await fetch(trajUrl, { signal });

				if (trajResponse.ok) {
					const trajData = await trajResponse.json();
					if (signal.aborted) return;

					if (Array.isArray(trajData)) {
						const points = trajData.filter(pos => pos && typeof pos.latitude === 'number' && typeof pos.longitude === 'number').map(pos => ({
							time: pos.timestamp,
							coords: [pos.latitude, pos.longitude]
						}));

						points.push({
							time: now,
							coords: [currentLat, currentLon]
						});

						points.sort((a, b) => a.time - b.time);
						const segmented = segmentCoordinates(points.map(p => p.coords));

						if (trajectoryLine) {
							trajectoryLine.setLatLngs(segmented);
						} else {
							trajectoryLine = new L.Polyline(segmented,
							{
									color: '#ff3838',
									weight: 2.5,
									opacity: 0.85,
									dashArray: '6, 6'
								}).addTo(map);
						}
					}
				} else {
					console.warn(`Trajectory fetch failed: ${trajResponse.status}`);
				}
			} catch(trajErr) {
				if (trajErr?.name === 'AbortError' || signal.aborted) return;
				console.warn('Non-fatal error fetching trajectory:', trajErr);
			}

			if (signal.aborted) return;
			$$invalidate(5, status = 'ISS tracker active');
		} catch(err) {
			if (err?.name === 'AbortError' || signal.aborted) return;
			console.error('Error fetching ISS data:', err);
			$$invalidate(6, error = err.message || 'Unknown error occurred');
			$$invalidate(5, status = '');
		}
	};

	const cleanup = () => {
		if (abortController) {
			abortController.abort();
			abortController = null;
		}

		if (timeoutId) {
			clearTimeout(timeoutId);
			timeoutId = null;
		}

		if (intervalId) {
			clearInterval(intervalId);
			intervalId = null;
		}

		if (issMarker && map) {
			try {
				map.removeLayer(issMarker);
			} catch(e) {
				console.warn('Could not remove marker:', e);
			}

			issMarker = null;
		}

		if (trajectoryLine && map) {
			try {
				map.removeLayer(trajectoryLine);
			} catch(e) {
				console.warn('Could not remove trajectory:', e);
			}

			trajectoryLine = null;
		}
	};

	const onopen = _params => {
		console.log('ISS Tracker plugin opened');
		$$invalidate(5, status = 'Plugin opened, fetching data...');
		hasInitialCentered = false;

		if (timeoutId) {
			clearTimeout(timeoutId);
			timeoutId = null;
		}

		fetchISSData();

		if (!intervalId) {
			intervalId = window.setInterval(fetchISSData, 30000);
		}
	};

	const onclose = () => {
		console.log('ISS Tracker plugin closed');
		cleanup();
	};

	onMount(() => {
		console.log('ISS Tracker mounted');
		$$invalidate(5, status = 'Initializing...');

		timeoutId = window.setTimeout(
			() => {
				timeoutId = null;
				fetchISSData();

				if (!intervalId) {
					intervalId = window.setInterval(fetchISSData, 30000);
				}
			},
			500
		);
	});

	onDestroy(() => {
		console.log('ISS Tracker destroyed');
		cleanup();
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	return [
		currentLat,
		currentLon,
		currentAlt,
		currentVel,
		lastUpdated,
		status,
		error,
		title,
		centerOnISS,
		onopen,
		onclose,
		click_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 9, onclose: 10 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[9];
	}

	get onclose() {
		return this.$$.ctx[10];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
