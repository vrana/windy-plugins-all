const __pluginConfig =  {
  "name": "windy-plugin-raqdps-smoke",
  "version": "1.0.1",
  "icon": "🔥",
  "title": "RAQDPS Wildfire Smoke (Canada)",
  "description": "Displays Environment Canada RAQDPS wildfire smoke (PM2.5/PM10) forecast overlays on the map.",
  "author": "Blake Crosby",
  "repository": "https://github.com/blakecrosby/windy-raqdps-wildfire",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "private": false,
  "built": 1785502423468,
  "builtReadable": "2026-07-31T12:53:43.468Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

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
// unfortunately this can't be a constant as that wouldn't be tree-shakeable
// so we cache the result instead

/**
 * @type {boolean} */
let crossorigin;

/**
 * @returns {boolean} */
function is_crossorigin() {
	if (crossorigin === undefined) {
		crossorigin = false;
		try {
			if (typeof window !== 'undefined' && window.parent) {
				void window.parent.document;
			}
		} catch (error) {
			crossorigin = true;
		}
	}
	return crossorigin;
}

/**
 * @param {HTMLElement} node
 * @param {() => void} fn
 * @returns {() => void}
 */
function add_iframe_resize_listener(node, fn) {
	const computed_style = getComputedStyle(node);
	if (computed_style.position === 'static') {
		node.style.position = 'relative';
	}
	const iframe = element('iframe');
	iframe.setAttribute(
		'style',
		'display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; ' +
			'overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;'
	);
	iframe.setAttribute('aria-hidden', 'true');
	iframe.tabIndex = -1;
	const crossorigin = is_crossorigin();

	/**
	 * @type {() => void}
	 */
	let unsubscribe;
	if (crossorigin) {
		iframe.src = "data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}</script>";
		unsubscribe = listen(
			window,
			'message',
			/** @param {MessageEvent} event */ (event) => {
				if (event.source === iframe.contentWindow) fn();
			}
		);
	} else {
		iframe.src = 'about:blank';
		iframe.onload = () => {
			unsubscribe = listen(iframe.contentWindow, 'resize', fn);
			// make sure an initial resize event is fired _after_ the iframe is loaded (which is asynchronous)
			// see https://github.com/sveltejs/svelte/issues/4233
			fn();
		};
	}
	append(node, iframe);
	return () => {
		if (crossorigin) {
			unsubscribe();
		} else if (unsubscribe && iframe.contentWindow) {
			unsubscribe();
		}
		detach(iframe);
	};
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

const surfaceStyles = (pollutant)=>[
        {
            value: `${pollutant}_0to100ugm3_Dis`,
            label: '0-100 µg/m³ (banded)'
        },
        {
            value: `${pollutant}_0to70ugm3_Dis`,
            label: '0-70 µg/m³ (banded)'
        },
        {
            value: `${pollutant}_0to75ugm3_Dis`,
            label: '0-75 µg/m³ (banded)'
        },
        {
            value: `${pollutant}_0to200ugm3_Dis`,
            label: '0-200 µg/m³ (banded)'
        },
        {
            value: `${pollutant}_0to500ugm3_Dis`,
            label: '0-500 µg/m³ (banded)'
        },
        {
            value: `${pollutant}_1to250ugm3`,
            label: '1-250 µg/m³ (continuous)'
        },
        {
            value: `${pollutant}_0to2e-7kgm3`,
            label: '0-2e-7 kg/m³ (continuous)'
        },
        {
            value: `${pollutant}_1e-9to2.5e-7kgm3`,
            label: '1e-9–2.5e-7 kg/m³ (continuous)'
        },
        {
            value: `${pollutant}_1e-9to2.5e-7kgm3_RedGrey`,
            label: '1e-9–2.5e-7 kg/m³ (red/grey)'
        },
        {
            value: 'Visibility_SmokePlume_0.5to270SM_Dis',
            label: 'Visibility 0.5-270 SM (banded)'
        },
        {
            value: 'Visibility_SmokePlume_0.5to270SM',
            label: 'Visibility 0.5-270 SM (continuous)'
        }
    ];
const columnStyles = (pollutant)=>[
        {
            value: `${pollutant}_EAtm_0to1000mgm2_Dis`,
            label: '0-1000 mg/m² (banded)'
        },
        {
            value: `${pollutant}_EAtm_0to500ugm2_Dis`,
            label: '0-500 µg/m² (banded)'
        },
        {
            value: `${pollutant}_EAtm_0to200mgm2`,
            label: '0-200 mg/m² (continuous)'
        },
        {
            value: `${pollutant}_EAtm_1e-7to2e-4kgm2`,
            label: '1e-7–2e-4 kg/m² (continuous)'
        }
    ];
const WMS_BASE = 'https://geo.weather.gc.ca/geomet';
const SMOKE_PRODUCTS = [
    {
        id: 'sfc-pm25',
        label: 'Surface PM2.5 smoke',
        wmsLayer: 'RAQDPS.Sfc_PM2.5-WildfireSmokePlume',
        defaultStyle: 'PM2.5_0to100ugm3_Dis',
        styles: surfaceStyles('PM2.5')
    },
    {
        id: 'sfc-pm10',
        label: 'Surface PM10 smoke',
        wmsLayer: 'RAQDPS.Sfc_PM10-WildfireSmokePlume',
        defaultStyle: 'PM10_0to100ugm3_Dis',
        styles: surfaceStyles('PM10')
    },
    {
        id: 'col-pm25',
        label: 'Column-total PM2.5 smoke',
        wmsLayer: 'RAQDPS.EAtm_PM2.5-WildfireSmokePlume',
        defaultStyle: 'PM2.5_EAtm_0to1000mgm2_Dis',
        styles: columnStyles('PM2.5')
    },
    {
        id: 'col-pm10',
        label: 'Column-total PM10 smoke',
        wmsLayer: 'RAQDPS.EAtm_PM10-WildfireSmokePlume',
        defaultStyle: 'PM10_EAtm_0to1000mgm2_Dis',
        styles: columnStyles('PM10')
    }
];

const config = {
    title: 'RAQDPS Wildfire Smoke (Canada)'};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1n6xhao", ".row.svelte-1n6xhao{display:flex;align-items:center;gap:8px}select.svelte-1n6xhao{width:100%}input[type='range'].svelte-1n6xhao{width:100%}.legend-container.svelte-1n6xhao{width:100%}.legend-wrap.svelte-1n6xhao{overflow:hidden}.legend.svelte-1n6xhao{display:block;transform-origin:top left}small.svelte-1n6xhao{display:block;line-height:1.5}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[27] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[30] = list[i];
	return child_ctx;
}

// (20:12) {#each SMOKE_PRODUCTS as product}
function create_each_block_1(ctx) {
	let option;

	return {
		c() {
			option = element("option");
			option.textContent = `${/*product*/ ctx[30].label}`;
			option.__value = /*product*/ ctx[30].id;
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

// (29:12) {#each currentProduct.styles as style}
function create_each_block(ctx) {
	let option;
	let t_value = /*style*/ ctx[27].label + "";
	let t;
	let option_value_value;

	return {
		c() {
			option = element("option");
			t = text(t_value);
			option.__value = option_value_value = /*style*/ ctx[27].value;
			set_input_value(option, option.__value);
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentProduct*/ 32 && t_value !== (t_value = /*style*/ ctx[27].label + "")) set_data(t, t_value);

			if (dirty[0] & /*currentProduct*/ 32 && option_value_value !== (option_value_value = /*style*/ ctx[27].value)) {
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t3;
	let label;
	let input0;
	let t4;
	let t5;
	let div3;
	let div2;
	let t7;
	let select0;
	let t8;
	let div5;
	let div4;
	let t10;
	let select1;
	let t11;
	let div7;
	let div6;
	let t12;
	let t13_value = Math.round(/*opacity*/ ctx[3] * 100) + "";
	let t13;
	let t14;
	let t15;
	let input1;
	let t16;
	let div9;
	let div8;
	let img;
	let img_src_value;
	let img_alt_value;
	let div9_resize_listener;
	let t17;
	let small;
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(SMOKE_PRODUCTS);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks_1[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	let each_value = ensure_array_like(/*currentProduct*/ ctx[5].styles);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[10]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[10]}`;
			t3 = space();
			label = element("label");
			input0 = element("input");
			t4 = text("\n        Show smoke overlay");
			t5 = space();
			div3 = element("div");
			div2 = element("div");
			div2.textContent = "Product";
			t7 = space();
			select0 = element("select");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t8 = space();
			div5 = element("div");
			div4 = element("div");
			div4.textContent = "Color scale";
			t10 = space();
			select1 = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t11 = space();
			div7 = element("div");
			div6 = element("div");
			t12 = text("Opacity: ");
			t13 = text(t13_value);
			t14 = text("%");
			t15 = space();
			input1 = element("input");
			t16 = space();
			div9 = element("div");
			div8 = element("div");
			img = element("img");
			t17 = space();
			small = element("small");

			small.innerHTML = `Environment Canada RAQDPS wildfire smoke forecast, hourly from the current model run
        out to +72h. Source:
        <a href="https://eccc-msc.github.io/open-data/msc-data/nwp_raqdps/readme_raqdps_en/" class="clickable dotted" target="_top">MSC Open Data</a>`;

			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(input0, "type", "checkbox");
			attr(label, "class", "row clickable svelte-1n6xhao");
			attr(div2, "class", "size-xs mb-5");
			attr(select0, "class", "svelte-1n6xhao");
			if (/*selectedProductId*/ ctx[1] === void 0) add_render_callback(() => /*select0_change_handler*/ ctx[18].call(select0));
			attr(div3, "class", "mt-10");
			attr(div4, "class", "size-xs mb-5");
			attr(select1, "class", "svelte-1n6xhao");
			if (/*selectedStyle*/ ctx[2] === void 0) add_render_callback(() => /*select1_change_handler*/ ctx[19].call(select1));
			attr(div5, "class", "mt-10");
			attr(div6, "class", "size-xs mb-5");
			attr(input1, "type", "range");
			attr(input1, "min", "0.1");
			attr(input1, "max", "1");
			attr(input1, "step", "0.05");
			attr(input1, "class", "svelte-1n6xhao");
			attr(div7, "class", "mt-10");
			attr(img, "class", "legend svelte-1n6xhao");
			if (!src_url_equal(img.src, img_src_value = /*legendUrl*/ ctx[7])) attr(img, "src", img_src_value);
			attr(img, "alt", img_alt_value = "Legend for " + /*currentProduct*/ ctx[5].label);
			set_style(img, "transform", "scale(" + /*legendScale*/ ctx[6] + ") rotate(90deg) translateY(-100%)");
			attr(div8, "class", "legend-wrap svelte-1n6xhao");
			set_style(div8, "width", /*legendBoxWidth*/ ctx[9] + "px");
			set_style(div8, "height", /*legendBoxHeight*/ ctx[8] + "px");
			attr(div9, "class", "legend-container mt-10 svelte-1n6xhao");
			add_render_callback(() => /*div9_elementresize_handler*/ ctx[21].call(div9));
			attr(small, "class", "size-xxs mt-10 svelte-1n6xhao");
			attr(section, "class", "plugin__content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, label);
			append(label, input0);
			input0.checked = /*visible*/ ctx[0];
			append(label, t4);
			append(section, t5);
			append(section, div3);
			append(div3, div2);
			append(div3, t7);
			append(div3, select0);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(select0, null);
				}
			}

			select_option(select0, /*selectedProductId*/ ctx[1], true);
			append(section, t8);
			append(section, div5);
			append(div5, div4);
			append(div5, t10);
			append(div5, select1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select1, null);
				}
			}

			select_option(select1, /*selectedStyle*/ ctx[2], true);
			append(section, t11);
			append(section, div7);
			append(div7, div6);
			append(div6, t12);
			append(div6, t13);
			append(div6, t14);
			append(div7, t15);
			append(div7, input1);
			set_input_value(input1, /*opacity*/ ctx[3]);
			append(section, t16);
			append(section, div9);
			append(div9, div8);
			append(div8, img);
			div9_resize_listener = add_iframe_resize_listener(div9, /*div9_elementresize_handler*/ ctx[21].bind(div9));
			append(section, t17);
			append(section, small);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[16]),
					listen(input0, "change", /*input0_change_handler*/ ctx[17]),
					listen(select0, "change", /*select0_change_handler*/ ctx[18]),
					listen(select0, "change", /*handleProductChange*/ ctx[11]),
					listen(select1, "change", /*select1_change_handler*/ ctx[19]),
					listen(input1, "change", /*input1_change_input_handler*/ ctx[20]),
					listen(input1, "input", /*input1_change_input_handler*/ ctx[20]),
					listen(img, "load", /*handleLegendLoad*/ ctx[12])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*visible*/ 1) {
				input0.checked = /*visible*/ ctx[0];
			}

			if (dirty[0] & /*selectedProductId*/ 2) {
				select_option(select0, /*selectedProductId*/ ctx[1]);
			}

			if (dirty[0] & /*currentProduct*/ 32) {
				each_value = ensure_array_like(/*currentProduct*/ ctx[5].styles);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty[0] & /*selectedStyle, currentProduct*/ 36) {
				select_option(select1, /*selectedStyle*/ ctx[2]);
			}

			if (dirty[0] & /*opacity*/ 8 && t13_value !== (t13_value = Math.round(/*opacity*/ ctx[3] * 100) + "")) set_data(t13, t13_value);

			if (dirty[0] & /*opacity*/ 8) {
				set_input_value(input1, /*opacity*/ ctx[3]);
			}

			if (dirty[0] & /*legendUrl*/ 128 && !src_url_equal(img.src, img_src_value = /*legendUrl*/ ctx[7])) {
				attr(img, "src", img_src_value);
			}

			if (dirty[0] & /*currentProduct*/ 32 && img_alt_value !== (img_alt_value = "Legend for " + /*currentProduct*/ ctx[5].label)) {
				attr(img, "alt", img_alt_value);
			}

			if (dirty[0] & /*legendScale*/ 64) {
				set_style(img, "transform", "scale(" + /*legendScale*/ ctx[6] + ") rotate(90deg) translateY(-100%)");
			}

			if (dirty[0] & /*legendBoxWidth*/ 512) {
				set_style(div8, "width", /*legendBoxWidth*/ ctx[9] + "px");
			}

			if (dirty[0] & /*legendBoxHeight*/ 256) {
				set_style(div8, "height", /*legendBoxHeight*/ ctx[8] + "px");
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

			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			div9_resize_listener();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	let legendScale;
	let legendBoxWidth;
	let legendBoxHeight;
	let currentProduct;
	let legendUrl;
	const { title } = config;
	let visible = true;
	let selectedProductId = SMOKE_PRODUCTS[0].id;
	let selectedStyle = SMOKE_PRODUCTS[0].defaultStyle;
	let opacity = 0.7;
	const findProduct = id => SMOKE_PRODUCTS.find(p => p.id === id) ?? SMOKE_PRODUCTS[0];

	const formatTime = ms => {
		const d = new Date(ms);
		d.setUTCMinutes(0, 0, 0);
		return d.toISOString().replace(/\.\d+Z$/, 'Z');
	};

	const buildTileUrl = (product, style, timeIso) => `${WMS_BASE}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap` + `&LAYERS=${encodeURIComponent(product.wmsLayer)}&STYLES=${encodeURIComponent(style)}` + `&CRS=EPSG:3857&BBOX={bbox-epsg-3857}&WIDTH=256&HEIGHT=256` + `&FORMAT=image/png&TRANSPARENT=true&TIME=${timeIso}`;
	let currentTimeIso = formatTime(store.get('timestamp'));

	const layer = new L.TileLayer(buildTileUrl(findProduct(selectedProductId), selectedStyle, currentTimeIso),
	{
			tileSize: 256,
			opacity,
			attribution: 'Environment Canada RAQDPS'
		});

	const handleTimestampChange = ms => {
		$$invalidate(13, currentTimeIso = formatTime(ms));
	};

	store.on('timestamp', handleTimestampChange);

	const handleProductChange = () => {
		$$invalidate(2, selectedStyle = findProduct(selectedProductId).defaultStyle);
	};

	let legendContainerWidth = 0;
	let legendNaturalWidth = 0;
	let legendNaturalHeight = 0;

	const handleLegendLoad = e => {
		const img = e.currentTarget;
		$$invalidate(14, legendNaturalWidth = img.naturalWidth);
		$$invalidate(15, legendNaturalHeight = img.naturalHeight);
	};

	onDestroy(() => {
		store.off('timestamp', handleTimestampChange);
		layer.remove();
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	function input0_change_handler() {
		visible = this.checked;
		$$invalidate(0, visible);
	}

	function select0_change_handler() {
		selectedProductId = select_value(this);
		$$invalidate(1, selectedProductId);
	}

	function select1_change_handler() {
		selectedStyle = select_value(this);
		$$invalidate(2, selectedStyle);
		($$invalidate(5, currentProduct), $$invalidate(1, selectedProductId));
	}

	function input1_change_input_handler() {
		opacity = to_number(this.value);
		$$invalidate(3, opacity);
	}

	function div9_elementresize_handler() {
		legendContainerWidth = this.clientWidth;
		$$invalidate(4, legendContainerWidth);
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*legendNaturalHeight, legendContainerWidth*/ 32784) {
			$$invalidate(6, legendScale = legendNaturalHeight > 0 && legendContainerWidth > 0
			? Math.min(1, legendContainerWidth / legendNaturalHeight)
			: 1);
		}

		if ($$self.$$.dirty[0] & /*legendNaturalHeight, legendScale*/ 32832) {
			$$invalidate(9, legendBoxWidth = legendNaturalHeight * legendScale);
		}

		if ($$self.$$.dirty[0] & /*legendNaturalWidth, legendScale*/ 16448) {
			$$invalidate(8, legendBoxHeight = legendNaturalWidth * legendScale);
		}

		if ($$self.$$.dirty[0] & /*selectedProductId*/ 2) {
			$$invalidate(5, currentProduct = findProduct(selectedProductId));
		}

		if ($$self.$$.dirty[0] & /*currentProduct, selectedStyle*/ 36) {
			$$invalidate(7, legendUrl = `${WMS_BASE}?service=WMS&version=1.3.0&request=GetLegendGraphic&sld_version=1.1.0` + `&format=image/png&layer=${encodeURIComponent(currentProduct.wmsLayer)}` + `&STYLE=${encodeURIComponent(selectedStyle)}`);
		}

		if ($$self.$$.dirty[0] & /*currentProduct, selectedStyle, currentTimeIso*/ 8228) {
			layer.setUrl(buildTileUrl(currentProduct, selectedStyle, currentTimeIso));
		}

		if ($$self.$$.dirty[0] & /*opacity*/ 8) {
			layer.setOpacity(opacity);
		}

		if ($$self.$$.dirty[0] & /*visible*/ 1) {
			if (visible) {
				if (!map.hasLayer(layer)) {
					layer.addTo(map);
				}
			} else if (map.hasLayer(layer)) {
				map.removeLayer(layer);
			}
		}
	};

	return [
		visible,
		selectedProductId,
		selectedStyle,
		opacity,
		legendContainerWidth,
		currentProduct,
		legendScale,
		legendUrl,
		legendBoxHeight,
		legendBoxWidth,
		title,
		handleProductChange,
		handleLegendLoad,
		currentTimeIso,
		legendNaturalWidth,
		legendNaturalHeight,
		click_handler,
		input0_change_handler,
		select0_change_handler,
		select1_change_handler,
		input1_change_input_handler,
		div9_elementresize_handler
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
