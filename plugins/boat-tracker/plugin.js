const __pluginConfig =  {
  "name": "windy-plugin-boat-tracker",
  "version": "1.1.0",
  "title": "Boat Tracker",
  "icon": "🛥",
  "description": "This plugin demonstrates how to create simple race tracker.",
  "author": "John Doe (optional company name)",
  "repository": "https://github.com/windycom/windy-plugin-template",
  "desktopUI": "rhpane",
  "mobileUI": "small",
  "desktopWidth": 200,
  "routerPath": "/boat-tracker",
  "built": 1708156749395,
  "builtReadable": "2024-02-17T07:59:09.395Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { isMobileOrTablet } from '@windy/rootScope';
const { isMobileOrTablet } = W.rootScope;

// transformCode: import { getLatLonInterpolator } from '@windy/interpolator';
const { getLatLonInterpolator } = W.interpolator;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { wind2obj } from '@windy/utils';
const { wind2obj } = W.utils;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;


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
function set_style(node, key, value, important) {
	if (value == null) {
		node.style.removeProperty(key);
	} else {
		node.style.setProperty(key, value, important ? 'important' : '');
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

const boatIcon = L.divIcon({
    html: `<svg  viewBox="0 0 14 14" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:1.41421;">
            <path d="M4.784,13.635c0,0 -0.106,-2.924 0.006,-4.379c0.115,-1.502 0.318,-3.151 0.686,-4.632c0.163,-0.654 0.45,-1.623 0.755,-2.44c0.202,-0.54 0.407,-1.021 0.554,-1.352c0.038,-0.085 0.122,-0.139 0.215,-0.139c0.092,0 0.176,0.054 0.214,0.139c0.151,0.342 0.361,0.835 0.555,1.352c0.305,0.817 0.592,1.786 0.755,2.44c0.368,1.481 0.571,3.13 0.686,4.632c0.112,1.455 0.006,4.379 0.006,4.379l-4.432,0Z" style="fill:#002efc;"/><path d="M5.481,12.731c0,0 -0.073,-3.048 0.003,-4.22c0.06,-0.909 0.886,-3.522 1.293,-4.764c0.03,-0.098 0.121,-0.165 0.223,-0.165c0.103,0 0.193,0.067 0.224,0.164c0.406,1.243 1.232,3.856 1.292,4.765c0.076,1.172 0.003,4.22 0.003,4.22l-3.038,0Z" style="fill:#fff;fill-opacity:0.846008;"/>
        </svg>`,
    iconSize: [
        24,
        24
    ],
    iconAnchor: [
        12,
        12
    ]
});

/* examples/03-boat-tracker/plugin.svelte generated by Svelte v4.2.11 */

function add_css(target) {
	append_styles(target, "svelte-ef7nkd", ".plugin__content.svelte-ef7nkd{padding-top:5px}.boat.svelte-ef7nkd{padding-left:7px;border-left:5px solid}.boat__speed.svelte-ef7nkd{white-space:nowrap}.mobile-boat-ui.svelte-ef7nkd{display:flex;flex-direction:row;align-items:center;overflow:auto}");
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[12] = list[i];
	const constants_0 = /*boat*/ child_ctx[12];
	child_ctx[13] = constants_0.sail;
	child_ctx[14] = constants_0.color;
	child_ctx[15] = constants_0.rank;
	child_ctx[16] = constants_0.heading;
	child_ctx[19] = constants_0.total_time;
	return child_ctx;
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[12] = list[i];
	const constants_0 = /*boat*/ child_ctx[12];
	child_ctx[13] = constants_0.sail;
	child_ctx[14] = constants_0.color;
	child_ctx[15] = constants_0.rank;
	child_ctx[16] = constants_0.heading;
	return child_ctx;
}

// (26:0) {:else}
function create_else_block(ctx) {
	let section;
	let div1;
	let div0;
	let t1;
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(/*listOfBoats*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			section = element("section");
			div1 = element("div");
			div0 = element("div");
			div0.textContent = "Back to menu";
			t1 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "button button--variant-orange size-s");
			attr(div1, "class", "mb-30 centered");
			attr(section, "class", "plugin__content svelte-ef7nkd");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, div1);
			append(div1, div0);
			append(section, t1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(section, null);
				}
			}

			if (!mounted) {
				dispose = listen(div0, "click", /*click_handler_1*/ ctx[4]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*listOfBoats, displayPopup*/ 3) {
				each_value_1 = ensure_array_like(/*listOfBoats*/ ctx[0]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(section, null);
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
				detach(section);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (7:0) {#if isMobileOrTablet}
function create_if_block(ctx) {
	let section;
	let each_value = ensure_array_like(/*listOfBoats*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			section = element("section");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(section, "class", "mobile-boat-ui horizontal-scroll svelte-ef7nkd");
		},
		m(target, anchor) {
			insert(target, section, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(section, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*listOfBoats, displayPopup*/ 3) {
				each_value = ensure_array_like(/*listOfBoats*/ ctx[0]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(section, null);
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
				detach(section);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (36:8) {#each listOfBoats as boat}
function create_each_block_1(ctx) {
	let div4;
	let div0;
	let t0_value = /*sail*/ ctx[13] + "";
	let t0;
	let t1;
	let div1;
	let t2;
	let t3_value = /*rank*/ ctx[15] + "";
	let t3;
	let t4;
	let div2;
	let t5;
	let t6_value = /*heading*/ ctx[16] + "";
	let t6;
	let t7;
	let t8;
	let div3;
	let t9_value = /*total_time*/ ctx[19] + "";
	let t9;
	let t10;
	let mounted;
	let dispose;

	function click_handler_2() {
		return /*click_handler_2*/ ctx[5](/*sail*/ ctx[13]);
	}

	return {
		c() {
			div4 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			div1 = element("div");
			t2 = text("Rank: ");
			t3 = text(t3_value);
			t4 = space();
			div2 = element("div");
			t5 = text("Heading: ");
			t6 = text(t6_value);
			t7 = text("°");
			t8 = space();
			div3 = element("div");
			t9 = text(t9_value);
			t10 = space();
			attr(div0, "class", "boat__name size-l mb-5");
			attr(div1, "class", "boat__rank");
			attr(div2, "class", "boat__heading");
			attr(div3, "class", "boat__speed svelte-ef7nkd");
			attr(div4, "class", "boat mb-20 size-xs svelte-ef7nkd");
			set_style(div4, "border-left-color", /*color*/ ctx[14]);
		},
		m(target, anchor) {
			insert(target, div4, anchor);
			append(div4, div0);
			append(div0, t0);
			append(div4, t1);
			append(div4, div1);
			append(div1, t2);
			append(div1, t3);
			append(div4, t4);
			append(div4, div2);
			append(div2, t5);
			append(div2, t6);
			append(div2, t7);
			append(div4, t8);
			append(div4, div3);
			append(div3, t9);
			append(div4, t10);

			if (!mounted) {
				dispose = listen(div4, "click", click_handler_2);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*listOfBoats*/ 1 && t0_value !== (t0_value = /*sail*/ ctx[13] + "")) set_data(t0, t0_value);
			if (dirty & /*listOfBoats*/ 1 && t3_value !== (t3_value = /*rank*/ ctx[15] + "")) set_data(t3, t3_value);
			if (dirty & /*listOfBoats*/ 1 && t6_value !== (t6_value = /*heading*/ ctx[16] + "")) set_data(t6, t6_value);
			if (dirty & /*listOfBoats*/ 1 && t9_value !== (t9_value = /*total_time*/ ctx[19] + "")) set_data(t9, t9_value);

			if (dirty & /*listOfBoats*/ 1) {
				set_style(div4, "border-left-color", /*color*/ ctx[14]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div4);
			}

			mounted = false;
			dispose();
		}
	};
}

// (9:8) {#each listOfBoats as boat}
function create_each_block(ctx) {
	let div2;
	let div0;
	let t0_value = /*sail*/ ctx[13] + "";
	let t0;
	let t1;
	let div1;
	let t2;
	let t3_value = /*rank*/ ctx[15] + "";
	let t3;
	let br;
	let t4;
	let t5_value = /*heading*/ ctx[16] + "";
	let t5;
	let t6;
	let t7;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[3](/*sail*/ ctx[13]);
	}

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			div1 = element("div");
			t2 = text("Rank: ");
			t3 = text(t3_value);
			br = element("br");
			t4 = text("\n                    Heading: ");
			t5 = text(t5_value);
			t6 = text("°");
			t7 = space();
			attr(div0, "class", "boat__name size-l mb-5");
			attr(div1, "class", "boat__heading nowrap");
			attr(div2, "class", "boat mr-20 size-xs svelte-ef7nkd");
			set_style(div2, "border-left-color", /*color*/ ctx[14]);
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, t0);
			append(div2, t1);
			append(div2, div1);
			append(div1, t2);
			append(div1, t3);
			append(div1, br);
			append(div1, t4);
			append(div1, t5);
			append(div1, t6);
			append(div2, t7);

			if (!mounted) {
				dispose = listen(div2, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*listOfBoats*/ 1 && t0_value !== (t0_value = /*sail*/ ctx[13] + "")) set_data(t0, t0_value);
			if (dirty & /*listOfBoats*/ 1 && t3_value !== (t3_value = /*rank*/ ctx[15] + "")) set_data(t3, t3_value);
			if (dirty & /*listOfBoats*/ 1 && t5_value !== (t5_value = /*heading*/ ctx[16] + "")) set_data(t5, t5_value);

			if (dirty & /*listOfBoats*/ 1) {
				set_style(div2, "border-left-color", /*color*/ ctx[14]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			mounted = false;
			dispose();
		}
	};
}

function create_fragment(ctx) {
	let if_block_anchor;

	function select_block_type(ctx, dirty) {
		if (isMobileOrTablet) return create_if_block;
		return create_else_block;
	}

	let current_block_type = select_block_type();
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
		p(ctx, [dirty]) {
			if_block.p(ctx, dirty);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if_block.d(detaching);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	let markers = [];
	let lines = [];
	let listOfBoats = [];
	let openedPopup = null;

	const updateIconStyles = () => {
		for (const extendedMarker of markers) {
			const { marker } = extendedMarker;

			if (marker._icon) {
				marker._icon.style.transformOrigin = '12px 12px';
				const heading = marker._icon.getAttribute('data-heading');

				if (marker._icon.style.transform.indexOf('rotateZ') === -1) {
					marker._icon.style.transform = `${marker._icon.style.transform} rotateZ(${heading || 0}deg)`;
				}
			}
		}
	};

	const displayPopup = sail => {
		openedPopup?.remove();
		const clickedBoat = markers.find(m => m.sail === sail);

		if (!clickedBoat) {
			throw new Error('Boat not found!');
		}

		getLatLonInterpolator().then(interpolateLatLon => {
			let html = `Sail: ${sail}<br /><br />`;
			const { latestPosition } = clickedBoat;
			const [lat, lon] = latestPosition;

			if (!interpolateLatLon) {
				html += 'No interpolator available<br />for this overlay';
			} else if (store.get('overlay') !== 'wind') {
				html += 'For sake of the simplicity, we<br />interpolate only wind values.<br />Please select wind overlay.';
			} else {
				const interpolated = interpolateLatLon({ lat, lon });

				if (Array.isArray(interpolated)) {
					const { dir, wind } = wind2obj(interpolated);
					const windSpeed = metrics.wind.convertValue(wind);
					html += `Wind speed: ${windSpeed}<br />`;
					html += `Wind direction: ${dir}°<br />`;
				} else {
					html += 'No interpolated values available for this position';
				}
			}

			openedPopup = new L.Popup({ autoClose: false, closeOnClick: false }).setLatLng(latestPosition).setContent(html).openOn(map);
		});
	};

	const loadResults = () => {
		fetch('https://www.windy.com/img/windy-plugins/boats.json').then(response => response.json()).then(result => result.result).then(results => {
			const temporaryListOfBoats = [];
			let hue = 0;

			for (const boatName of Object.keys(results)) {
				hue = (hue + 60) % 360;
				const boat = results[boatName];
				const { track, heading, sail } = boat;
				const color = `hsl(${hue}, 100%, 45%)`;
				const layer = new L.Polyline(track, { color, weight: 2 }).addTo(map);
				layer.on('mouseover', () => layer.setStyle({ weight: 4 }));
				layer.on('mouseout', () => layer.setStyle({ weight: 2 }));
				const latestPosition = track[track.length - 1];
				const marker = new L.Marker(latestPosition, { icon: boatIcon }).addTo(map);
				markers.push({ sail, marker, latestPosition });
				marker._icon.setAttribute('data-heading', String(heading));
				marker.on('click', () => displayPopup(sail));
				lines.push(layer);
				const displayedBoat = { ...boat, color };
				temporaryListOfBoats.push(displayedBoat);
				updateIconStyles();
			}

			$$invalidate(0, listOfBoats = temporaryListOfBoats.sort((a, b) => a.rank - b.rank));
		}).catch(console.error);
	};

	const removeAllMapFeatures = () => {
		openedPopup?.remove();
		markers.forEach(l => map.removeLayer(l.marker));
		lines.forEach(l => map.removeLayer(l));
		markers = [];
		lines = [];
	};

	const onopen = () => {
		loadResults();
		map.setView([14, -29], 4);
		store.set('overlay', 'wind');
	};

	onMount(() => {
		map.on('zoom', updateIconStyles);
		map.on('zoomend', updateIconStyles);
		map.on('viewreset', updateIconStyles);
	});

	onDestroy(() => {
		removeAllMapFeatures();
		map.off('zoom', updateIconStyles);
		map.off('zoomend', updateIconStyles);
		map.off('viewreset', updateIconStyles);
	});

	const click_handler = sail => displayPopup(sail);
	const click_handler_1 = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_2 = sail => displayPopup(sail);

	return [
		listOfBoats,
		displayPopup,
		onopen,
		click_handler,
		click_handler_1,
		click_handler_2
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 2 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[2];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
