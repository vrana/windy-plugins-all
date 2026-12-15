const __pluginConfig =  {
  "name": "windy-plugin-terrain-planner",
  "version": "1.0.0",
  "icon": "🏔️",
  "title": "Elevation Ruler",
  "description": "Explore terrain relative to a chosen elevation with adjustable color bands and shaded relief. Experimental visualization only. Not for navigation.",
  "author": "Elevation Ruler Project",
  "repository": "https://github.com/cst992/windy-plugin-terrain-planner",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "routerPath": "/terrain-planner",
  "private": false,
  "built": 1796369469855,
  "builtReadable": "2026-12-04T07:31:09.855Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import { target, isDesktop, isMobileOrTablet } from '@windy/rootScope';
const { target, isDesktop, isMobileOrTablet } = W.rootScope;

// transformCode: import { map, isGlobeActive, layerOrder } from '@windy/map';
const { map, isGlobeActive, layerOrder } = W.map;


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
 * @type {Outro}
 */
let outros;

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
		});
		block.o(local);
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

const config = {
    version: '1.0.0',
    title: 'Elevation Ruler'};

/* src/BrandLogo.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-jz3zex", "svg.svelte-jz3zex{display:block;width:100%;height:auto}");
}

function create_fragment$1(ctx) {
	let svg;
	let rect0;
	let defs;
	let clipPath;
	let path0;
	let g;
	let rect1;
	let path1;
	let path2;
	let path3;
	let path4;
	let path5;
	let path6;
	let path7;
	let path8;
	let g_clip_path_value;
	let path9;
	let path10;
	let path11;
	let path12;
	let path13;
	let path14;
	let path15;
	let path16;
	let path17;
	let path18;
	let path19;
	let path20;
	let path21;
	let path22;

	return {
		c() {
			svg = svg_element("svg");
			rect0 = svg_element("rect");
			defs = svg_element("defs");
			clipPath = svg_element("clipPath");
			path0 = svg_element("path");
			g = svg_element("g");
			rect1 = svg_element("rect");
			path1 = svg_element("path");
			path2 = svg_element("path");
			path3 = svg_element("path");
			path4 = svg_element("path");
			path5 = svg_element("path");
			path6 = svg_element("path");
			path7 = svg_element("path");
			path8 = svg_element("path");
			path9 = svg_element("path");
			path10 = svg_element("path");
			path11 = svg_element("path");
			path12 = svg_element("path");
			path13 = svg_element("path");
			path14 = svg_element("path");
			path15 = svg_element("path");
			path16 = svg_element("path");
			path17 = svg_element("path");
			path18 = svg_element("path");
			path19 = svg_element("path");
			path20 = svg_element("path");
			path21 = svg_element("path");
			path22 = svg_element("path");
			attr(rect0, "width", "300");
			attr(rect0, "height", "155");
			attr(rect0, "rx", "14");
			attr(rect0, "fill", "#181f26");
			attr(path0, "d", "M18 135 L18 99 L47 76 L72 94 L107 45 L130 65 L180 14 L212 56 L240 42 L282 105 L282 135Z");
			attr(clipPath, "id", /*clipId*/ ctx[0]);
			attr(rect1, "width", "300");
			attr(rect1, "height", "155");
			attr(rect1, "fill", "#459f65");
			attr(path1, "d", "M0 0 H300 V90 Q250 104 200 88 T100 93 T0 100Z");
			attr(path1, "fill", "#e5cd43");
			attr(path2, "d", "M0 0 H300 V63 Q240 83 185 63 T90 75 T0 73Z");
			attr(path2, "fill", "#ec8c31");
			attr(path3, "d", "M0 0 H300 V38 Q225 53 180 37 T90 48 T0 45Z");
			attr(path3, "fill", "#db393c");
			attr(path4, "d", "M0 45 Q75 64 150 45 T300 47");
			attr(path4, "stroke", "#ffffff");
			attr(path4, "stroke-opacity", ".24");
			attr(path4, "stroke-width", "1.3");
			attr(path4, "fill", "none");
			attr(path5, "d", "M0 63 Q75 82 150 63 T300 65");
			attr(path5, "stroke", "#ffffff");
			attr(path5, "stroke-opacity", ".24");
			attr(path5, "stroke-width", "1.3");
			attr(path5, "fill", "none");
			attr(path6, "d", "M0 82 Q75 101 150 82 T300 84");
			attr(path6, "stroke", "#ffffff");
			attr(path6, "stroke-opacity", ".24");
			attr(path6, "stroke-width", "1.3");
			attr(path6, "fill", "none");
			attr(path7, "d", "M0 103 Q75 122 150 103 T300 105");
			attr(path7, "stroke", "#ffffff");
			attr(path7, "stroke-opacity", ".24");
			attr(path7, "stroke-width", "1.3");
			attr(path7, "fill", "none");
			attr(path8, "d", "M0 119 Q75 138 150 119 T300 121");
			attr(path8, "stroke", "#ffffff");
			attr(path8, "stroke-opacity", ".24");
			attr(path8, "stroke-width", "1.3");
			attr(path8, "fill", "none");
			attr(g, "clip-path", g_clip_path_value = `url(#${/*clipId*/ ctx[0]})`);
			attr(path9, "d", "M15 71 H285");
			attr(path9, "stroke", "white");
			attr(path9, "stroke-width", "1.7");
			attr(path9, "stroke-dasharray", "6 5");
			attr(path10, "d", "M268 18 V136");
			attr(path10, "stroke", "#ffffff");
			attr(path10, "stroke-width", "2");
			attr(path11, "d", "M251 24 H268");
			attr(path11, "stroke", "#ffffff");
			attr(path11, "stroke-width", "1.7");
			attr(path12, "d", "M260 33 H268");
			attr(path12, "stroke", "#ffffff");
			attr(path12, "stroke-width", "1.7");
			attr(path13, "d", "M260 42 H268");
			attr(path13, "stroke", "#ffffff");
			attr(path13, "stroke-width", "1.7");
			attr(path14, "d", "M251 51 H268");
			attr(path14, "stroke", "#ffffff");
			attr(path14, "stroke-width", "1.7");
			attr(path15, "d", "M260 60 H268");
			attr(path15, "stroke", "#ffffff");
			attr(path15, "stroke-width", "1.7");
			attr(path16, "d", "M260 69 H268");
			attr(path16, "stroke", "#ffffff");
			attr(path16, "stroke-width", "1.7");
			attr(path17, "d", "M251 78 H268");
			attr(path17, "stroke", "#ffffff");
			attr(path17, "stroke-width", "1.7");
			attr(path18, "d", "M260 87 H268");
			attr(path18, "stroke", "#ffffff");
			attr(path18, "stroke-width", "1.7");
			attr(path19, "d", "M260 96 H268");
			attr(path19, "stroke", "#ffffff");
			attr(path19, "stroke-width", "1.7");
			attr(path20, "d", "M251 105 H268");
			attr(path20, "stroke", "#ffffff");
			attr(path20, "stroke-width", "1.7");
			attr(path21, "d", "M260 114 H268");
			attr(path21, "stroke", "#ffffff");
			attr(path21, "stroke-width", "1.7");
			attr(path22, "d", "M260 123 H268");
			attr(path22, "stroke", "#ffffff");
			attr(path22, "stroke-width", "1.7");
			attr(svg, "viewBox", "0 0 300 155");
			attr(svg, "width", "300");
			attr(svg, "height", "155");
			attr(svg, "aria-hidden", "true");
			attr(svg, "focusable", "false");
			attr(svg, "xmlns", "http://www.w3.org/2000/svg");
			attr(svg, "class", "svelte-jz3zex");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, rect0);
			append(svg, defs);
			append(defs, clipPath);
			append(clipPath, path0);
			append(svg, g);
			append(g, rect1);
			append(g, path1);
			append(g, path2);
			append(g, path3);
			append(g, path4);
			append(g, path5);
			append(g, path6);
			append(g, path7);
			append(g, path8);
			append(svg, path9);
			append(svg, path10);
			append(svg, path11);
			append(svg, path12);
			append(svg, path13);
			append(svg, path14);
			append(svg, path15);
			append(svg, path16);
			append(svg, path17);
			append(svg, path18);
			append(svg, path19);
			append(svg, path20);
			append(svg, path21);
			append(svg, path22);
		},
		p(ctx, [dirty]) {
			if (dirty & /*clipId*/ 1) {
				attr(clipPath, "id", /*clipId*/ ctx[0]);
			}

			if (dirty & /*clipId*/ 1 && g_clip_path_value !== (g_clip_path_value = `url(#${/*clipId*/ ctx[0]})`)) {
				attr(g, "clip-path", g_clip_path_value);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(svg);
			}
		}
	};
}

function instance_1($$self, $$props, $$invalidate) {
	let clipId;
	let { instance = 'header' } = $$props;

	$$self.$$set = $$props => {
		if ('instance' in $$props) $$invalidate(1, instance = $$props.instance);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*instance*/ 2) {
			$$invalidate(0, clipId = `er-brand-${instance}`);
		}
	};

	return [clipId, instance];
}

class BrandLogo extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance_1, create_fragment$1, safe_not_equal, { instance: 1 }, add_css$1);
	}
}

// Conservative desktop-web allowlist. Missing or inconsistent signals hide the link.
function allowSupportLink(target, desktop, mobileOrTablet, protocol, hostname, userAgent, touchPoints) {
    if (target !== 'index' || desktop !== true || mobileOrTablet !== false) return false;
    if (protocol !== 'https:' || hostname !== 'www.windy.com' && hostname !== 'windy.com') return false;
    if (typeof userAgent !== 'string' || !userAgent || touchPoints !== 0) return false;
    if (/Android|iPhone|iPad|iPod|Mobile|Tablet|WindyApp|WebView|\bwv\b|Windows Phone|CrOS.*Android/i.test(userAgent)) return false;
    return /Windows NT|Macintosh|X11|CrOS/i.test(userAgent) && /Chrome\/|Chromium\/|Firefox\/|Safari\/|Edg\//i.test(userAgent);
}

// Touch/pen activation on the button itself; native click remains for mouse/keyboard.
// Never intercept range inputs, map gestures, or events outside this button.
function tap(node, action) {
    let start = null;
    let lastTouch = -Infinity;
    const down = (e)=>{
        if (e.pointerType === 'mouse' || !e.isPrimary || node.disabled) return;
        start = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY
        };
        e.stopPropagation();
    };
    const cancel = ()=>{
        start = null;
    };
    const up = (e)=>{
        if (!start || start.id !== e.pointerId) return;
        const p = start;
        start = null;
        const r = node.getBoundingClientRect();
        if (node.disabled || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 12 || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
        lastTouch = performance.now();
        e.stopPropagation();
        action();
    };
    const click = (e)=>{
        if (node.disabled) return;
        e.stopPropagation();
        // A synthesized click may follow a successful touch pointerup.
        // Keyboard and assistive technology clicks (detail=0) remain available.
        if (e.detail !== 0 && performance.now() - lastTouch < 850) {
            e.preventDefault();
            return;
        }
        action();
    };
    node.addEventListener('pointerdown', down, true);
    node.addEventListener('pointerup', up, true);
    node.addEventListener('pointercancel', cancel, true);
    node.addEventListener('lostpointercapture', cancel, true);
    node.addEventListener('click', click, true);
    return {
        update (next) {
            action = next;
        },
        destroy () {
            node.removeEventListener('pointerdown', down, true);
            node.removeEventListener('pointerup', up, true);
            node.removeEventListener('pointercancel', cancel, true);
            node.removeEventListener('lostpointercapture', cancel, true);
            node.removeEventListener('click', click, true);
        }
    };
}

// A diagnostic comparison only, not an accuracy or safety test.
function referenceDifference(meters, referenceFt) {
    if (!Number.isFinite(meters) || typeof referenceFt !== 'number' || !Number.isFinite(referenceFt)) return null;
    return Math.round(meters / 0.3048 - referenceFt);
}

const SIZE = 256;
const COLORS = [
    [
        217,
        52,
        56
    ],
    [
        232,
        135,
        49
    ],
    [
        230,
        203,
        67
    ],
    [
        74,
        154,
        96
    ]
];
function decode(r, g, b, a) {
    return a !== 255 || r === 0 ? NaN : r * 256 + g + b / 256 - 32768;
}
const DEFAULT_BANDS = {
    orange: 500,
    yellow: 1000
};
function validBands(orange, yellow) {
    return typeof orange === 'number' && typeof yellow === 'number' && Number.isInteger(orange) && Number.isInteger(yellow) && orange >= 100 && orange < yellow && yellow <= 10000 && orange % 100 === 0 && yellow % 100 === 0;
}
// Non-positive terrain without confirmed ocean remains unclassified.
function band(elevationM, altitudeFt, thresholds = DEFAULT_BANDS) {
    if (!Number.isFinite(elevationM) || elevationM <= 0 || elevationM > 9000) return -1;
    const delta = altitudeFt - elevationM / 0.3048;
    return delta <= 0 ? 0 : delta <= thresholds.orange ? 1 : delta <= thresholds.yellow ? 2 : 3;
}
function tileX(lon, z) {
    return (lon + 180) / 360 * 2 ** z;
}
function tileY(lat, z) {
    const rad = Math.max(-85.05112878, Math.min(85.05112878, lat)) * Math.PI / 180;
    return (1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2 * 2 ** z;
}
function lonAt(x, z) {
    return x / 2 ** z * 360 - 180;
}
function latAt(y, z) {
    return Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 2 ** z))) * 180 / Math.PI;
}

const DEFAULT_DETAIL = 'auto';
const validDetail = (v)=>v === 'standard' || v === 'auto' || v === 'high';
const cellMeters = (lat, z)=>40075016.686 * Math.cos(lat * Math.PI / 180) / (SIZE * 2 ** z);
function chooseGrid(zoom, west, east, north, south, detail, budget) {
    const target = Math.min(detail === 'standard' ? 13 : 14, Math.max(8, Math.floor(zoom) + (detail === 'high' ? 2 : detail === 'auto' ? 1 : 0)));
    for(let z = target; z >= 8; z--){
        const n = 2 ** z, x0 = Math.max(0, Math.floor(tileX(west, z))), x1 = Math.min(n - 1, Math.floor(tileX(east, z))), y0 = Math.max(0, Math.floor(tileY(north, z))), y1 = Math.min(n - 1, Math.floor(tileY(south, z)));
        const count = (x1 - x0 + 1) * (y1 - y0 + 1);
        if (count > 0 && count <= budget) return {
            z,
            x0,
            x1,
            y0,
            y1,
            count,
            target
        };
    }
    return null;
}
function pixelAt(lat, lon, z) {
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 85 || lon < -180 || lon >= 180) return null;
    const fx = tileX(lon, z), fy = tileY(lat, z), x = Math.floor(fx), y = Math.floor(fy);
    return {
        x,
        y,
        index: Math.min(SIZE - 1, Math.floor((fy - y) * SIZE)) * SIZE + Math.min(SIZE - 1, Math.floor((fx - x) * SIZE))
    };
}

const DEFAULT_SHADE = 65;
function validShade(value) {
    return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 100;
}
// Terrain normals, using physical pixel spacing at each latitude in Web Mercator.
// NW light, 45 degrees above horizon; no cast shadows. Invalid neighbours are not used.
function computeShade(pixels, tileY, z) {
    const out = new Float32Array(SIZE * SIZE);
    const valid = (v)=>Number.isFinite(v) && v > 0 && v <= 9000;
    const base = Math.SQRT1_2;
    for(let y = 0; y < SIZE; y++){
        const meters = 40075016.686 / (2 ** z * SIZE) * Math.cos(latAt(tileY + (y + .5) / SIZE, z) * Math.PI / 180);
        for(let x = 0; x < SIZE; x++){
            const i = y * SIZE + x, c = pixels[i];
            if (!valid(c)) continue;
            const l = x > 0 ? pixels[i - 1] : NaN, r = x < SIZE - 1 ? pixels[i + 1] : NaN;
            const n = y > 0 ? pixels[i - SIZE] : NaN, s = y < SIZE - 1 ? pixels[i + SIZE] : NaN;
            // One-sided derivatives at tile edges; neutral if a direction has no valid neighbours.
            const dx = valid(l) && valid(r) ? (r - l) / (2 * meters) : valid(r) ? (r - c) / meters : valid(l) ? (c - l) / meters : 0;
            const dy = valid(n) && valid(s) ? (s - n) / (2 * meters) : valid(s) ? (s - c) / meters : valid(n) ? (c - n) / meters : 0;
            const illumination = Math.max(0, Math.min(1, (.5 * dx + .5 * dy + base) / Math.hypot(dx, dy, 1)));
            // Bounded contrast; no effect on classification or the missing-data hatch.
            out[i] = Math.max(-0.46, Math.min(.20, (illumination - base) * .75));
        }
    }
    return out;
}
function shadeChannel(channel, shade, strength) {
    return Math.max(0, Math.min(255, Math.round(channel * (1 + shade * strength / 100))));
}

// Minimal MVT reader, limited to the OpenMapTiles water/ocean polygon layer.
// OSM-derived coastline via OpenFreeMap; no inference from negative elevation.
const TILEJSON = 'https://tiles.openfreemap.org/planet/latest';
let templatePromise = null;
const decoder = new TextDecoder();
function varint(b, p) {
    let v = 0, m = 1;
    for(let n = 0; n < 10; n++){
        if (p.i >= b.length) throw Error('Truncated MVT');
        const a = b[p.i++];
        v += (a & 127) * m;
        if (a < 128) return v;
        m *= 128;
    }
    throw Error('Invalid MVT varint');
}
function fields(b) {
    const p = {
        i: 0
    }, out = [];
    while(p.i < b.length){
        const tag = varint(b, p), id = Math.floor(tag / 8), wire = tag % 8;
        if (!id) throw Error('Invalid MVT tag');
        if (wire === 0) out.push({
            id,
            wire,
            value: varint(b, p)
        });
        else if (wire === 2) {
            const len = varint(b, p), end = p.i + len;
            if (end > b.length) throw Error('Truncated MVT field');
            out.push({
                id,
                wire,
                value: b.subarray(p.i, end)
            });
            p.i = end;
        } else if (wire === 1 || wire === 5) {
            p.i += wire === 1 ? 8 : 4;
            if (p.i > b.length) throw Error('Truncated MVT fixed field');
        } else throw Error('Unsupported MVT wire');
    }
    return out;
}
const bytes = (f)=>{
    if (!(f.value instanceof Uint8Array)) throw Error('Expected MVT bytes');
    return f.value;
};
function packed(f) {
    if (f.wire === 0) return [
        f.value
    ];
    const b = bytes(f), p = {
        i: 0
    }, a = [];
    while(p.i < b.length)a.push(varint(b, p));
    return a;
}
const zig = (n)=>n % 2 ? -(n + 1) / 2 : n / 2;
function oceanMask(data, size = 256) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw Error('Canvas unavailable');
    ctx.fillStyle = '#fff';
    for (const layer of fields(data).filter((f)=>f.id === 3)){
        const fs = fields(bytes(layer));
        const name = fs.find((f)=>f.id === 1);
        if (!name || decoder.decode(bytes(name)) !== 'water') continue;
        const extent = Number(fs.find((f)=>f.id === 5)?.value ?? 4096);
        if (!Number.isFinite(extent) || extent <= 0) throw Error('Invalid MVT extent');
        const keys = fs.filter((f)=>f.id === 3).map((f)=>decoder.decode(bytes(f)));
        const values = fs.filter((f)=>f.id === 4).map((f)=>{
            const s = fields(bytes(f)).find((v)=>v.id === 1);
            return s ? decoder.decode(bytes(s)) : '';
        });
        for (const feature of fs.filter((f)=>f.id === 2)){
            const ff = fields(bytes(feature));
            if (ff.find((f)=>f.id === 3)?.value !== 3) continue;
            const tags = ff.filter((f)=>f.id === 2).flatMap(packed);
            let ocean = false;
            for(let i = 0; i + 1 < tags.length; i += 2)if (keys[tags[i]] === 'class' && values[tags[i + 1]] === 'ocean') ocean = true;
            if (!ocean) continue;
            const geom = ff.filter((f)=>f.id === 4).flatMap(packed);
            let x = 0, y = 0, i = 0;
            ctx.beginPath();
            while(i < geom.length){
                const cmd = geom[i++], op = cmd % 8, count = Math.floor(cmd / 8);
                if (!count) throw Error('Invalid MVT geometry');
                if (op === 1 || op === 2) {
                    if (i + 2 * count > geom.length) throw Error('Truncated MVT geometry');
                    for(let j = 0; j < count; j++){
                        x += zig(geom[i++]);
                        y += zig(geom[i++]);
                        if (op === 1) ctx.moveTo(x * size / extent, y * size / extent);
                        else ctx.lineTo(x * size / extent, y * size / extent);
                    }
                } else if (op === 7) {
                    for(let j = 0; j < count; j++)ctx.closePath();
                } else throw Error('Unsupported MVT geometry');
            }
            ctx.fill('evenodd');
        }
    }
    const rgba = ctx.getImageData(0, 0, size, size).data;
    const result = new Uint8Array(size * size);
    // Only fully covered ocean pixels: preserve uncertain coastal cells.
    for(let i = 0; i < result.length; i++)result[i] = rgba[i * 4 + 3] === 255 ? 1 : 0;
    return result;
}
async function get(url) {
    const ctrl = new AbortController();
    const t = setTimeout(()=>ctrl.abort(), 5000);
    try {
        const r = await fetch(url, {
            signal: ctrl.signal
        });
        if (!r.ok) throw Error(`Ocean HTTP ${r.status}`);
        return await r.arrayBuffer();
    } finally{
        clearTimeout(t);
    }
}
function template() {
    if (!templatePromise) {
        templatePromise = get(TILEJSON).then((b)=>{
            const j = JSON.parse(decoder.decode(b));
            const u = j.tiles?.[0];
            if (typeof u !== 'string' || !u.startsWith('https://') || ![
                '{z}',
                '{x}',
                '{y}'
            ].every((s)=>u.includes(s))) throw Error('Invalid ocean TileJSON');
            return u;
        }).catch((e)=>{
            templatePromise = null;
            throw e;
        });
    }
    return templatePromise;
}
async function loadOceanMask(z, x, y) {
    const u = (await template()).replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y));
    const b = new Uint8Array(await get(u));
    return oceanMask(b);
}

const SOURCE = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';
const cache = new Map();
const pending = new Map();
function load(tile) {
    const hit = cache.get(tile.key);
    if (hit && (!hit.maskFailed || Date.now() - hit.loadedAt < 30000)) {
        cache.delete(tile.key);
        cache.set(tile.key, hit);
        return Promise.resolve(hit);
    }
    const previous = pending.get(tile.key);
    if (previous) return previous;
    const request = new Promise((resolve, reject)=>{
        const image = new Image();
        image.crossOrigin = 'anonymous';
        const timer = setTimeout(()=>{
            image.onload = null;
            image.onerror = null;
            image.src = '';
            reject(new Error('Tile timeout'));
        }, 12000);
        image.onerror = ()=>{
            clearTimeout(timer);
            reject(new Error('Tile unavailable / CORS'));
        };
        image.onload = ()=>{
            clearTimeout(timer);
            try {
                if (image.naturalWidth !== SIZE || image.naturalHeight !== SIZE) throw new Error('Unexpected tile size');
                const c = document.createElement('canvas');
                c.width = c.height = SIZE;
                const ctx = c.getContext('2d');
                if (!ctx) throw new Error('No canvas');
                ctx.drawImage(image, 0, 0);
                const rgba = ctx.getImageData(0, 0, SIZE, SIZE).data;
                const out = new Float32Array(SIZE * SIZE);
                for(let i = 0; i < out.length; i++)out[i] = decode(rgba[4 * i], rgba[4 * i + 1], rgba[4 * i + 2], rgba[4 * i + 3]);
                resolve(out);
            } catch (err) {
                reject(err);
            }
        };
        image.src = `${SOURCE}/${tile.z}/${tile.x}/${tile.y}.png`;
    }).then(async (pixels)=>{
        let ocean = null, maskFailed = false;
        if (pixels.some((v)=>Number.isFinite(v) && v <= 0)) {
            try {
                ocean = await loadOceanMask(tile.z, tile.x, tile.y);
            } catch (e) {
                maskFailed = true;
                console.warn('Ocean mask', tile.key, e);
            }
        }
        const data = {
            pixels,
            ocean,
            maskFailed,
            loadedAt: Date.now()
        };
        cache.set(tile.key, data);
        if (cache.size > 160) {
            const key = cache.keys().next().value;
            if (key !== undefined) cache.delete(key);
        }
        return data;
    }).finally(()=>pending.delete(tile.key));
    pending.set(tile.key, request);
    return request;
}
const shadeCache = new WeakMap();
function render(data, alt, thresholds, tile, strength) {
    let shades = data && strength > 0 ? shadeCache.get(data) : undefined;
    if (data && strength > 0 && !shades) {
        shades = computeShade(data.pixels, tile.y, tile.z);
        shadeCache.set(data, shades);
    }
    const c = document.createElement('canvas');
    c.width = c.height = SIZE;
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('No canvas');
    const img = ctx.createImageData(SIZE, SIZE);
    for(let i = 0; i < SIZE * SIZE; i++){
        const offset = i * 4;
        const elevation = data?.pixels[i] ?? NaN;
        if (data?.ocean?.[i] === 1 && Number.isFinite(elevation) && elevation <= 0) continue;
        const b = band(elevation, alt, thresholds);
        if (b < 0) {
            const shade = (i % SIZE + Math.floor(i / SIZE)) % 12 < 3 ? 55 : 165;
            img.data[offset] = img.data[offset + 1] = img.data[offset + 2] = shade;
        } else {
            const color = COLORS[b];
            const light = shades?.[i] ?? 0;
            img.data[offset] = shadeChannel(color[0], light, strength);
            img.data[offset + 1] = shadeChannel(color[1], light, strength);
            img.data[offset + 2] = shadeChannel(color[2], light, strength);
        }
        img.data[offset + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL('image/png');
}
function createTerrain(onStatus, onPoint) {
    let active = true, enabled = true, altitude = 1500, opacity = .65, generation = 0;
    let thresholds = {
        ...DEFAULT_BANDS
    };
    let strength = DEFAULT_SHADE;
    let detail = DEFAULT_DETAIL;
    let armed = false;
    let timer;
    const overlays = new Map();
    function remove(key) {
        const e = overlays.get(key);
        if (e) {
            try {
                e.layer.remove();
            } catch (err) {
                console.warn('Terrain remove', err);
            }
            overlays.delete(key);
        }
    }
    function clear() {
        for (const key of [
            ...overlays.keys()
        ])remove(key);
    }
    function invalidate() {
        generation++;
        clearTimeout(timer);
    }
    function startMove() {
        invalidate();
        if (active && enabled) onStatus('Moving · coverage may be partial');
    }
    function schedule() {
        invalidate();
        if (!active || !enabled) {
            clear();
            onStatus('Terrain OFF');
            return;
        }
        onStatus(overlays.size ? 'Updating · previous view' : 'Loading terrain…');
        const id = generation;
        timer = setTimeout(()=>{
            void update(id);
        }, 80);
    }
    function add(tile, data) {
        const sw = [
            latAt(tile.y + 1, tile.z),
            lonAt(tile.x, tile.z)
        ];
        const ne = [
            latAt(tile.y, tile.z),
            lonAt(tile.x + 1, tile.z)
        ];
        const layer = new L.ImageOverlay(render(data, altitude, thresholds, tile, strength), L.latLngBounds(sw, ne), {
            opacity,
            interactive: false,
            zIndex: layerOrder.TOPO_MAP + 1
        });
        layer.addTo(map);
        overlays.set(tile.key, {
            layer,
            data,
            alt: altitude,
            tile
        });
    }
    async function update(id) {
        const valid = ()=>active && enabled && id === generation;
        if (!valid()) return;
        try {
            if (isGlobeActive()) {
                clear();
                onStatus('Use 2D map');
                return;
            }
            const zoom = map.getZoom();
            if (zoom < 8) {
                clear();
                onStatus('Zoom in to level 8 or closer');
                return;
            }
            const bounds = map.getBounds();
            const west = bounds.getWest(), east = bounds.getEast(), north = bounds.getNorth(), south = bounds.getSouth();
            if (![
                west,
                east,
                north,
                south
            ].every(Number.isFinite) || west < -180 || east > 180 || east < west || north > 85 || south < -85) {
                clear();
                onStatus('View outside test coverage');
                return;
            }
            // Bound the number of decoded/rendered tiles, especially on small screens.
            const small = typeof matchMedia === 'function' && matchMedia('(max-width: 800px), (pointer: coarse)').matches;
            const grid = chooseGrid(zoom, west, east, north, south, detail, small ? 32 : 64);
            if (!grid) {
                clear();
                onStatus('Zoom in · view too wide');
                return;
            }
            const { z, x0, x1, y0, y1, target } = grid;
            const cell = Math.round(cellMeters((north + south) / 2, z));
            const tiles = [];
            for(let y = y0; y <= y1; y++)for(let x = x0; x <= x1; x++)tiles.push({
                x,
                y,
                z,
                key: `${z}/${x}/${y}`
            });
            // Center-first loading. Retain existing overlays at the same altitude.
            const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
            tiles.sort((a, b)=>(a.x - cx) ** 2 + (a.y - cy) ** 2 - (b.x - cx) ** 2 - (b.y - cy) ** 2);
            const wanted = new Set(tiles.map((t)=>t.key));
            const changingZoom = [
                ...overlays.values()
            ].some((e)=>e.tile.z !== z);
            if (!changingZoom) {
                for (const k of [
                    ...overlays.keys()
                ])if (!wanted.has(k)) remove(k);
            }
            const staged = new Map();
            let done = 0, failed = 0, maskFailed = 0, next = 0;
            const report = ()=>onStatus(`${done}/${tiles.length} tiles · z${z}${changingZoom ? ' · previous zoom' : ''}${failed ? ' · DEM missing' : ''}${maskFailed ? ' · coast missing' : ''}`);
            const worker = async ()=>{
                while(valid() && next < tiles.length){
                    const tile = tiles[next++];
                    const existing = overlays.get(tile.key);
                    let data = null;
                    if (existing?.data && !existing.data.maskFailed) data = existing.data;
                    else try {
                        data = await load(tile);
                    } catch (e) {
                        console.warn('Terrain tile', tile.key, e);
                    }
                    if (!valid()) return;
                    if (!data) failed++;
                    if (data?.maskFailed) maskFailed++;
                    if (changingZoom) staged.set(tile.key, {
                        tile,
                        data
                    });
                    else if (!existing || existing.data !== data || existing.alt !== altitude) {
                        remove(tile.key);
                        add(tile, data);
                    }
                    done++;
                    report();
                }
            };
            await Promise.all(Array.from({
                length: Math.min(6, tiles.length)
            }, ()=>worker()));
            if (!valid()) return;
            if (changingZoom) {
                clear();
                for (const { tile, data } of staged.values())add(tile, data);
            }
            onStatus(failed || maskFailed ? `PARTIAL · DEM ${failed} / coast ${maskFailed} missing` : `DEM z${z} · ~${cell} m grid${z < target ? " · capped" : ""}`);
        } catch (e) {
            if (valid()) {
                clear();
                onStatus('Terrain error · see console (F12)');
                console.error('Terrain Planner', e);
            }
        }
    }
    function sampleClick(e) {
        if (!armed || !active || !enabled || !e.latlng) return;
        armed = false;
        const { lat, lng: lon } = e.latlng;
        const result = {
            lat,
            lon,
            z: null,
            meters: null,
            kind: 'unknown',
            cell: null
        };
        // Sample the actual displayed raster, not an unrelated or interpolated API value.
        const levels = [
            ...new Set([
                ...overlays.values()
            ].map((v)=>v.tile.z))
        ].sort((a, b)=>b - a);
        if (!isGlobeActive()) for (const z of levels){
            const p = pixelAt(lat, lon, z);
            if (!p) continue;
            const entry = overlays.get(`${z}/${p.x}/${p.y}`);
            if (!entry) continue;
            result.z = z;
            result.cell = Math.round(cellMeters(lat, z));
            const value = entry.data?.pixels[p.index] ?? NaN;
            if (entry.data?.ocean?.[p.index] === 1 && Number.isFinite(value) && value <= 0) result.kind = 'ocean';
            else if (Number.isFinite(value) && value > 0 && value <= 9000) {
                result.kind = 'terrain';
                result.meters = value;
            }
            break;
        }
        onPoint?.(result);
    }
    map.on('click', sampleClick);
    map.on('movestart', startMove);
    map.on('zoomstart', startMove);
    map.on('moveend', schedule);
    map.on('zoomend', schedule);
    return {
        update (a, o, en, bands = DEFAULT_BANDS, shade = DEFAULT_SHADE, quality = DEFAULT_DETAIL) {
            const nextBands = validBands(bands.orange, bands.yellow) ? bands : DEFAULT_BANDS;
            const nextShade = validShade(shade) ? shade : DEFAULT_SHADE;
            const nextDetail = validDetail(quality) ? quality : DEFAULT_DETAIL;
            const detailChanged = nextDetail !== detail;
            detail = nextDetail;
            const changed = nextShade !== strength || a !== altitude || nextBands.orange !== thresholds.orange || nextBands.yellow !== thresholds.yellow, toggled = en !== enabled;
            thresholds = {
                ...nextBands
            };
            strength = nextShade;
            altitude = a;
            opacity = o;
            enabled = en;
            if (!en) {
                armed = false;
                invalidate();
                clear();
                onStatus('Terrain OFF');
                return;
            }
            if (changed) {
                // Recolour from RAM, without displaying previous-altitude colours as current.
                const old = [
                    ...overlays.values()
                ];
                clear();
                for (const e of old)add(e.tile, e.data);
            } else for (const e of overlays.values())e.layer.setOpacity(opacity);
            if (changed || detailChanged || toggled || !overlays.size) schedule();
        },
        armPoint (value) {
            armed = active && enabled && value;
        },
        refresh: schedule,
        destroy () {
            active = false;
            invalidate();
            clear();
            map.off('click', sampleClick);
            map.off('movestart', startMove);
            map.off('zoomstart', startMove);
            map.off('moveend', schedule);
            map.off('zoomend', schedule);
        }
    };
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-n459of", ".tp-panel.svelte-n459of.svelte-n459of{box-sizing:border-box;display:block;position:relative;width:270px;max-height:min(174px, calc(100dvh - 100px));overflow:auto;max-width:calc(100vw - 24px);padding:4px 8px;background:#1a1f24;color:#fff;border:1px solid #67717b;border-radius:9px;font-family:system-ui, sans-serif;font-size:12px;line-height:1.2;box-shadow:0 3px 14px #0005}.tp-header.svelte-n459of.svelte-n459of,.tp-alt-row.svelte-n459of.svelte-n459of{display:flex;justify-content:space-between;align-items:center;gap:8px}.tp-header.svelte-n459of.svelte-n459of{margin-bottom:1px}.tp-header.svelte-n459of small.svelte-n459of,.tp-alt.svelte-n459of small.svelte-n459of{color:#c5ced6;font-size:11px}.tp-alt.svelte-n459of.svelte-n459of{flex:1;text-align:center}.tp-alt.svelte-n459of strong.svelte-n459of{display:block;font-size:21px;font-variant-numeric:tabular-nums}.tp-alt.svelte-n459of small.svelte-n459of{display:block}.tp-panel.svelte-n459of button.svelte-n459of{box-sizing:border-box;display:block;background:#3b4651;border:1px solid #778592;border-radius:7px;color:#fff;min-width:32px;height:32px;padding:0;font-size:24px;line-height:1;cursor:pointer}.tp-panel.svelte-n459of button.svelte-n459of:disabled{opacity:.35;cursor:default}.tp-panel.svelte-n459of .tp-range.svelte-n459of{display:block;width:100%;margin:2px 0;height:15px;accent-color:#e7e9ec;cursor:pointer}.tp-bands.svelte-n459of.svelte-n459of{display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:4px;text-align:center;font-size:10px;color:#fff;background:transparent}.tp-bands.svelte-n459of>div.svelte-n459of{display:block;background:transparent;min-width:0}.tp-bands.svelte-n459of span.svelte-n459of{display:block;color:#fff;white-space:nowrap}.tp-bands.svelte-n459of .tp-red.svelte-n459of,.tp-bands.svelte-n459of .tp-orange.svelte-n459of,.tp-bands.svelte-n459of .tp-yellow.svelte-n459of,.tp-bands.svelte-n459of .tp-green.svelte-n459of{height:5px;border-radius:2px;margin-bottom:2px}.tp-red.svelte-n459of.svelte-n459of{background:#d93438}.tp-orange.svelte-n459of.svelte-n459of{background:#e88731}.tp-yellow.svelte-n459of.svelte-n459of{background:#e6cb43}.tp-green.svelte-n459of.svelte-n459of{background:#4a9a60}.tp-note.svelte-n459of.svelte-n459of{display:block;box-sizing:border-box;width:100%;max-width:100%;margin-top:2px;padding:0;text-align:center;color:#e7cba1;font-size:9px;line-height:1.15;white-space:normal;overflow-wrap:anywhere}.tp-note.svelte-n459of div.svelte-n459of{display:block;width:100%;max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.15}.tp-status.svelte-n459of.svelte-n459of{color:#fff;font-weight:600}.tp-controls.svelte-n459of.svelte-n459of{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px;margin-top:2px;font-size:11px}.tp-panel.svelte-n459of .tp-toggle.svelte-n459of{display:inline-flex;align-items:center;gap:5px;background:transparent;border:0;padding:0;width:auto;min-width:0;height:20px;color:#fff;font-size:11px}.tp-track.svelte-n459of.svelte-n459of{display:block;position:relative;width:34px;height:18px;border-radius:12px;background:#606971;flex:none}.tp-track.tp-on.svelte-n459of.svelte-n459of{background:#2b9460}.tp-knob.svelte-n459of.svelte-n459of{position:absolute;display:block;width:14px;height:14px;top:2px;left:2px;border-radius:50%;background:white;transition:transform .15s ease}.tp-on.svelte-n459of .tp-knob.svelte-n459of{transform:translateX(16px)}.tp-opacity.svelte-n459of.svelte-n459of{display:flex;gap:4px;align-items:center;color:white;white-space:nowrap}.tp-opacity.svelte-n459of input[type=range].svelte-n459of{width:62px;margin:0}.tp-note.svelte-n459of .tp-credits a.svelte-n459of{white-space:nowrap;overflow-wrap:normal}.tp-note.svelte-n459of a.svelte-n459of{display:inline;white-space:normal;color:#e7cba1;text-decoration:underline;overflow-wrap:anywhere}.tp-header-actions.svelte-n459of.svelte-n459of{display:flex;align-items:center;gap:5px}.tp-panel.svelte-n459of .tp-gear.svelte-n459of{min-width:24px;width:24px;height:23px;font-size:16px;border:0;background:transparent}.tp-note.svelte-n459of .tp-status.svelte-n459of{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tp-warning.svelte-n459of.svelte-n459of{font-weight:600}.tp-settings.svelte-n459of.svelte-n459of{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(340px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:16px;border:1px solid #778592;border-radius:12px;background:#1a1f24;color:#fff;font:13px/1.4 system-ui,sans-serif;box-shadow:0 10px 40px #0009;text-align:left}.tp-settings.svelte-n459of.svelte-n459of:not([open]){display:none}.tp-settings[open].svelte-n459of.svelte-n459of{display:block}.tp-settings.svelte-n459of.svelte-n459of::backdrop{background:rgba(0,0,0,.45)}.tp-settings-header.svelte-n459of.svelte-n459of{display:flex;align-items:center;justify-content:space-between;font-size:16px}.tp-settings.svelte-n459of .tp-close.svelte-n459of{font-size:22px;padding:0 8px;min-width:28px}.tp-settings-intro.svelte-n459of.svelte-n459of{display:block;white-space:normal;margin:9px 0;color:#c5ced6;font-size:11px}.tp-setting-row.svelte-n459of.svelte-n459of{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #38424d;color:#fff;white-space:normal}.tp-setting-row.svelte-n459of div.svelte-n459of{flex:1;min-width:0}.tp-setting-row.svelte-n459of strong.svelte-n459of,.tp-setting-row.svelte-n459of small.svelte-n459of{display:block;white-space:normal}.tp-setting-row.svelte-n459of small.svelte-n459of{font-size:10px;color:#c5ced6}.tp-dot.svelte-n459of.svelte-n459of{width:11px;height:11px;flex:none;border-radius:3px}.tp-setting-row.svelte-n459of input.svelte-n459of{box-sizing:border-box;flex:none;width:82px;height:34px;padding:3px 6px;color:#fff;background:#2f3943;border:1px solid #778592;border-radius:6px;font:14px system-ui,sans-serif}.tp-settings-actions.svelte-n459of.svelte-n459of{display:flex;justify-content:space-between;gap:6px}.tp-settings.svelte-n459of button.svelte-n459of{box-sizing:border-box;color:#fff;background:#3b4651;border:1px solid #778592;border-radius:6px;padding:7px 10px;cursor:pointer;font:inherit}.tp-settings.svelte-n459of .tp-apply.svelte-n459of{background:#347e55;border-color:#5ba57b}.tp-settings.svelte-n459of button.svelte-n459of:disabled{opacity:.4;cursor:default}.tp-shade.svelte-n459of.svelte-n459of{display:block;padding:8px 0;border-bottom:1px solid #38424d}.tp-shade-head.svelte-n459of.svelte-n459of,.tp-shade-range.svelte-n459of.svelte-n459of{display:flex;justify-content:space-between;align-items:center;gap:8px;white-space:normal}.tp-settings.svelte-n459of .tp-shade-toggle[aria-checked=\"true\"].svelte-n459of{background:#347e55}.tp-shade-range.svelte-n459of.svelte-n459of{margin:6px 0;font-size:11px}.tp-shade-range.svelte-n459of input.svelte-n459of{width:105px;min-width:0;accent-color:#e7e9ec}.tp-shade.svelte-n459of small.svelte-n459of{display:block;font-size:10px;color:#c5ced6;white-space:normal}.tp-panel.svelte-n459of .tp-inspect.tp-armed.svelte-n459of{background:#347e55}.tp-detail-row.svelte-n459of select.svelte-n459of{box-sizing:border-box;max-width:100px;color:#fff;background:#2f3943;border:1px solid #778592;border-radius:6px;padding:6px;font:12px system-ui,sans-serif}.tp-point-value.svelte-n459of.svelte-n459of{font-size:25px;font-weight:700}.tp-error.svelte-n459of.svelte-n459of{font-size:11px;color:#ffc18b;white-space:normal}.tp-panel.svelte-n459of .tp-notice-link.svelte-n459of{display:inline;min-width:0;width:auto;height:auto;border:0;background:transparent;padding:0;font:inherit;color:inherit;text-decoration:underline;white-space:normal;line-height:1.15}.tp-safety.svelte-n459of.svelte-n459of{width:min(480px,calc(100vw - 32px))}.tp-safety.svelte-n459of p.svelte-n459of,.tp-safety.svelte-n459of h3.svelte-n459of{display:block;white-space:normal;overflow-wrap:anywhere;margin:9px 0}.tp-safety.svelte-n459of h3.svelte-n459of{color:#ffc18b;font-size:14px}.tp-compare.svelte-n459of.svelte-n459of{border-top:1px solid #38424d;padding:8px 0}.tp-compare.svelte-n459of small.svelte-n459of{display:block;color:#c5ced6;white-space:normal}.tp-panel.tp-touch.svelte-n459of.svelte-n459of{width:100%;max-width:100%;min-width:0;padding:6px 10px;margin:0}.tp-panel.tp-touch.svelte-n459of .tp-alt-row.svelte-n459of{gap:12px}.tp-panel.tp-touch.svelte-n459of .tp-alt-row button.svelte-n459of{min-width:38px;height:34px}.tp-panel.tp-touch.svelte-n459of .tp-gear.svelte-n459of{min-width:32px;width:32px;height:28px}.tp-panel.tp-touch.svelte-n459of .tp-header-actions.svelte-n459of{gap:3px}.tp-panel.tp-touch.svelte-n459of .tp-range.svelte-n459of{appearance:none;-webkit-appearance:none;box-sizing:border-box;height:28px;margin:0;padding:0;background:transparent;border:0;border-radius:0;touch-action:pan-y}.tp-panel.tp-touch.svelte-n459of .tp-range.svelte-n459of::-webkit-slider-runnable-track{height:9px;background:#c5ced6;border-radius:8px}.tp-panel.tp-touch.svelte-n459of .tp-range.svelte-n459of::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:24px;height:24px;margin-top:-7.5px;background:#e6ad2e;border:2px solid #f3d17b;border-radius:50%;box-shadow:0 1px 3px #0008}.tp-panel.tp-touch.svelte-n459of .tp-range.svelte-n459of::-moz-range-track{height:9px;background:#c5ced6;border-radius:8px}.tp-panel.tp-touch.svelte-n459of .tp-range.svelte-n459of::-moz-range-thumb{width:20px;height:20px;background:#e6ad2e;border:2px solid #f3d17b;border-radius:50%}.tp-panel.svelte-n459of button.svelte-n459of{touch-action:manipulation;-webkit-tap-highlight-color:transparent}.tp-panel.tp-touch.svelte-n459of .tp-opacity input[type=range].svelte-n459of{width:90px}.tp-panel.tp-touch.svelte-n459of .tp-toggle.svelte-n459of{height:24px}.tp-panel.tp-touch.svelte-n459of .tp-note.svelte-n459of{margin-top:1px}@media(max-height:500px){.tp-settings.svelte-n459of.svelte-n459of{max-height:calc(100vh - 20px)}}.tp-panel.svelte-n459of .tp-brand.svelte-n459of{display:flex;align-items:center;gap:4px;min-width:0;flex:1;width:auto;height:24px;padding:0;background:transparent;border:0;font:600 11px/1.1 system-ui,sans-serif;text-align:left;color:#fff}.tp-brand.svelte-n459of strong.svelte-n459of{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-brand-icon.svelte-n459of.svelte-n459of{display:block;flex:none;width:24px}.tp-panel.svelte-n459of .tp-brand.svelte-n459of:focus-visible{outline:2px solid #e6cb43;outline-offset:1px}.tp-panel.tp-touch.svelte-n459of .tp-brand.svelte-n459of{height:28px;font-size:12px}.tp-about.svelte-n459of.svelte-n459of{width:min(400px,calc(100vw - 32px))}.tp-about-brand.svelte-n459of.svelte-n459of{display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;margin:12px 0}.tp-about-logo.svelte-n459of.svelte-n459of{display:block;width:100%;max-width:280px}.tp-about-brand.svelte-n459of strong.svelte-n459of{font-size:21px;letter-spacing:.2px}.tp-about-tagline.svelte-n459of.svelte-n459of{font-size:13px;color:#c5ced6}.tp-about-brand.svelte-n459of small.svelte-n459of{color:#c5ced6;font-size:11px}.tp-about.svelte-n459of p.svelte-n459of{display:block;white-space:normal;overflow-wrap:anywhere;margin:10px 0}.tp-about.svelte-n459of a.svelte-n459of{color:#e7cba1;text-decoration:underline;white-space:normal}.tp-about-warning.svelte-n459of.svelte-n459of{color:#ffc18b;border-top:1px solid #38424d;border-bottom:1px solid #38424d;padding:8px 0}.er-support.svelte-n459of.svelte-n459of{border-top:1px solid #38424d;margin:10px 0;padding:6px 0 4px;text-align:center}.er-support.svelte-n459of p.svelte-n459of{color:#c5ced6;font-size:12px;margin:4px 0 9px}.tp-about.svelte-n459of .er-support-link.svelte-n459of{display:flex;box-sizing:border-box;justify-content:center;align-items:center;min-height:40px;width:100%;padding:9px 12px;border-radius:7px;background:#ffdd00;color:#181818;text-decoration:none;font:700 14px/1.2 system-ui,sans-serif;cursor:pointer}.tp-about.svelte-n459of .er-support-link.svelte-n459of:hover{background:#ffe653}.tp-about.svelte-n459of .er-support-link.svelte-n459of:focus-visible{outline:2px solid #fff;outline-offset:3px}");
}

// (167:8) {#if settingsError}
function create_if_block_7(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*settingsError*/ ctx[17]);
			attr(div, "class", "svelte-n459of");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*settingsError*/ 131072) set_data(t, /*settingsError*/ ctx[17]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (178:4) {#if !draftValid}
function create_if_block_6(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Use 100 ft steps: 100 ≤ orange < yellow ≤ 10,000.";
			attr(p, "class", "tp-error svelte-n459of");
			attr(p, "role", "alert");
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

// (200:4) {#if showSupport}
function create_if_block_5(ctx) {
	let div;
	let p;
	let t1;
	let a;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			p = element("p");
			p.textContent = "If you enjoy Elevation Ruler, you can optionally support the project. All features remain free.";
			t1 = space();
			a = element("a");
			a.textContent = "☕ Buy me a coffee";
			attr(p, "class", "svelte-n459of");
			attr(a, "class", "er-support-link svelte-n459of");
			attr(a, "href", "https://buymeacoffee.com/thinkernots");
			attr(a, "target", "_blank");
			attr(a, "rel", "noopener noreferrer");
			attr(div, "class", "er-support svelte-n459of");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, p);
			append(div, t1);
			append(div, a);

			if (!mounted) {
				dispose = listen(a, "click", /*click_handler_4*/ ctx[52]);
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

// (211:4) {#if point}
function create_if_block(ctx) {
	let p;
	let t0_value = /*point*/ ctx[6].lat.toFixed(6) + "";
	let t0;
	let t1;
	let t2_value = /*point*/ ctx[6].lon.toFixed(6) + "";
	let t2;
	let t3;
	let t4;
	let if_block1_anchor;

	function select_block_type(ctx, dirty) {
		if (/*point*/ ctx[6].kind === 'terrain' && /*point*/ ctx[6].meters !== null) return create_if_block_2;
		if (/*point*/ ctx[6].kind === 'ocean') return create_if_block_4;
		return create_else_block;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = /*point*/ ctx[6].z !== null && create_if_block_1(ctx);

	return {
		c() {
			p = element("p");
			t0 = text(t0_value);
			t1 = text(", ");
			t2 = text(t2_value);
			t3 = space();
			if_block0.c();
			t4 = space();
			if (if_block1) if_block1.c();
			if_block1_anchor = empty();
			attr(p, "class", "tp-settings-intro svelte-n459of");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, t1);
			append(p, t2);
			insert(target, t3, anchor);
			if_block0.m(target, anchor);
			insert(target, t4, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, if_block1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*point*/ 64 && t0_value !== (t0_value = /*point*/ ctx[6].lat.toFixed(6) + "")) set_data(t0, t0_value);
			if (dirty[0] & /*point*/ 64 && t2_value !== (t2_value = /*point*/ ctx[6].lon.toFixed(6) + "")) set_data(t2, t2_value);

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(t4.parentNode, t4);
				}
			}

			if (/*point*/ ctx[6].z !== null) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1(ctx);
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
				detach(p);
				detach(t3);
				detach(t4);
				detach(if_block1_anchor);
			}

			if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
		}
	};
}

// (222:8) {:else}
function create_else_block(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Unknown / no classified terrain data";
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

// (221:39) 
function create_if_block_4(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Ocean · no land elevation";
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

// (213:8) {#if point.kind==='terrain'&&point.meters!==null}
function create_if_block_2(ctx) {
	let div0;
	let t0;
	let t1_value = (Math.round(/*point*/ ctx[6].meters / 0.3048 / 10) * 10).toLocaleString('en-US') + "";
	let t1;
	let t2;
	let t3;
	let p0;
	let t4;
	let t5_value = Math.round(/*point*/ ctx[6].meters) + "";
	let t5;
	let t6;
	let t7;
	let div2;
	let strong;
	let t9;
	let p1;
	let t11;
	let label;
	let div1;
	let input;
	let t13;
	let t14;
	let small;
	let mounted;
	let dispose;
	let if_block = /*comparison*/ ctx[19] !== null && create_if_block_3(ctx);

	return {
		c() {
			div0 = element("div");
			t0 = text("~");
			t1 = text(t1_value);
			t2 = text(" ft");
			t3 = space();
			p0 = element("p");
			t4 = text("~");
			t5 = text(t5_value);
			t6 = text(" m · DEM estimate · vertical datum not verified");
			t7 = space();
			div2 = element("div");
			strong = element("strong");
			strong.textContent = "Reference comparison (optional)";
			t9 = space();
			p1 = element("p");
			p1.textContent = "For data quality checks only. Enter an independent surveyed elevation for the same location and vertical datum.";
			t11 = space();
			label = element("label");
			div1 = element("div");
			div1.textContent = "Reference elevation (ft)";
			input = element("input");
			t13 = space();
			if (if_block) if_block.c();
			t14 = space();
			small = element("small");
			small.textContent = "Diagnostic only: compare the same coordinates and compatible vertical datums. A single cell is not a surveyed point.";
			attr(div0, "class", "tp-point-value svelte-n459of");
			attr(p0, "class", "tp-settings-intro svelte-n459of");
			attr(p1, "class", "tp-settings-intro svelte-n459of");
			attr(div1, "class", "svelte-n459of");
			attr(input, "type", "number");
			attr(input, "step", "any");
			attr(input, "placeholder", "ft");
			attr(input, "class", "svelte-n459of");
			attr(label, "class", "tp-setting-row svelte-n459of");
			attr(small, "class", "svelte-n459of");
			attr(div2, "class", "tp-compare svelte-n459of");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, t0);
			append(div0, t1);
			append(div0, t2);
			insert(target, t3, anchor);
			insert(target, p0, anchor);
			append(p0, t4);
			append(p0, t5);
			append(p0, t6);
			insert(target, t7, anchor);
			insert(target, div2, anchor);
			append(div2, strong);
			append(div2, t9);
			append(div2, p1);
			append(div2, t11);
			append(div2, label);
			append(label, div1);
			append(label, input);
			set_input_value(input, /*referenceFt*/ ctx[1]);
			append(div2, t13);
			if (if_block) if_block.m(div2, null);
			append(div2, t14);
			append(div2, small);

			if (!mounted) {
				dispose = listen(input, "input", /*input_input_handler*/ ctx[56]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*point*/ 64 && t1_value !== (t1_value = (Math.round(/*point*/ ctx[6].meters / 0.3048 / 10) * 10).toLocaleString('en-US') + "")) set_data(t1, t1_value);
			if (dirty[0] & /*point*/ 64 && t5_value !== (t5_value = Math.round(/*point*/ ctx[6].meters) + "")) set_data(t5, t5_value);

			if (dirty[0] & /*referenceFt*/ 2 && to_number(input.value) !== /*referenceFt*/ ctx[1]) {
				set_input_value(input, /*referenceFt*/ ctx[1]);
			}

			if (/*comparison*/ ctx[19] !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_3(ctx);
					if_block.c();
					if_block.m(div2, t14);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t3);
				detach(p0);
				detach(t7);
				detach(div2);
			}

			if (if_block) if_block.d();
			mounted = false;
			dispose();
		}
	};
}

// (219:12) {#if comparison!==null}
function create_if_block_3(ctx) {
	let p;
	let t0;
	let t1_value = (/*comparison*/ ctx[19] > 0 ? '+' : '') + "";
	let t1;
	let t2;
	let t3;

	return {
		c() {
			p = element("p");
			t0 = text("DEM − reference: ");
			t1 = text(t1_value);
			t2 = text(/*comparison*/ ctx[19]);
			t3 = text(" ft (approx.)");
			attr(p, "class", "tp-settings-intro svelte-n459of");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, t1);
			append(p, t2);
			append(p, t3);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*comparison*/ 524288 && t1_value !== (t1_value = (/*comparison*/ ctx[19] > 0 ? '+' : '') + "")) set_data(t1, t1_value);
			if (dirty[0] & /*comparison*/ 524288) set_data(t2, /*comparison*/ ctx[19]);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (223:8) {#if point.z!==null}
function create_if_block_1(ctx) {
	let p;
	let t0;
	let t1_value = /*point*/ ctx[6].z + "";
	let t1;
	let t2;
	let t3_value = /*point*/ ctx[6].cell + "";
	let t3;
	let t4;

	return {
		c() {
			p = element("p");
			t0 = text("Displayed raster: z");
			t1 = text(t1_value);
			t2 = text(" · ~");
			t3 = text(t3_value);
			t4 = text(" m grid. May be previous zoom while loading.");
			attr(p, "class", "tp-settings-intro svelte-n459of");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, t1);
			append(p, t2);
			append(p, t3);
			append(p, t4);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*point*/ 64 && t1_value !== (t1_value = /*point*/ ctx[6].z + "")) set_data(t1, t1_value);
			if (dirty[0] & /*point*/ 64 && t3_value !== (t3_value = /*point*/ ctx[6].cell + "")) set_data(t3, t3_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

function create_fragment(ctx) {
	let div14;
	let div1;
	let button0;
	let span0;
	let brandlogo0;
	let strong0;
	let t1;
	let div0;
	let small0;
	let button1;
	let t4;
	let button1_disabled_value;
	let button2;
	let t6;
	let div3;
	let button3;
	let t7;
	let button3_disabled_value;
	let t8;
	let div2;
	let strong1;
	let t9_value = /*altitude*/ ctx[3].toLocaleString('en-US') + "";
	let t9;
	let t10;
	let t11;
	let small1;
	let t12;
	let t13_value = Math.round(/*altitude*/ ctx[3] * 0.3048).toLocaleString('en-US') + "";
	let t13;
	let t14;
	let t15;
	let button4;
	let t16;
	let button4_disabled_value;
	let t17;
	let input0;
	let t18;
	let div8;
	let div4;
	let t20;
	let div5;
	let span3;
	let span4;
	let t21;
	let t22_value = /*bands*/ ctx[4].orange + "";
	let t22;
	let t23;
	let t24;
	let div6;
	let span5;
	let span6;
	let t25;
	let t26_value = /*bands*/ ctx[4].yellow + "";
	let t26;
	let t27;
	let t28;
	let div7;
	let span7;
	let span8;
	let t29;
	let t30_value = /*bands*/ ctx[4].yellow + "";
	let t30;
	let t31;
	let t32;
	let div9;
	let button5;
	let span10;
	let span11;
	let t34;
	let label0;
	let t35;
	let t36;
	let input1;
	let t37;
	let div13;
	let div10;

	let t38_value = (/*pointArmed*/ ctx[5]
	? "Tap map to sample DEM · ⌖ cancel"
	: /*status*/ ctx[9]) + "";

	let t38;
	let t39;
	let div11;
	let button6;
	let t41;
	let div12;
	let t49;
	let t50;
	let dialog0;
	let div15;
	let strong2;
	let button7;
	let t53;
	let p0;
	let t55;
	let div17;
	let t58;
	let label1;
	let span13;
	let div18;
	let input2;
	let t61;
	let label2;
	let span14;
	let div19;
	let input3;
	let t64;
	let div21;
	let t67;
	let t68;
	let div23;
	let div22;
	let strong7;
	let button8;
	let t70_value = (/*draftShade*/ ctx[15] > 0 ? 'ON' : 'OFF') + "";
	let t70;
	let button8_aria_checked_value;
	let t71;
	let label3;
	let span16;
	let t72;
	let t73;
	let t74;
	let input4;
	let t75;
	let small6;
	let t77;
	let label4;
	let div24;
	let select;
	let option0;
	let option1;
	let option2;
	let t83;
	let p1;
	let t85;
	let p2;
	let t86;
	let button9;
	let t88;
	let button10;
	let tap_action_7;
	let t90;
	let div25;
	let button11;
	let button12;
	let button13;
	let t93;
	let button13_disabled_value;
	let t94;
	let dialog1;
	let div26;
	let strong9;
	let button14;
	let tap_action_8;
	let t97;
	let div29;
	let div27;
	let brandlogo1;
	let strong10;
	let div28;
	let small8;
	let t103;
	let p3;
	let t105;
	let p4;
	let t107;
	let p5;
	let t110;
	let p6;
	let t120;
	let p7;
	let t122;
	let p8;
	let t124;
	let p9;
	let t126;
	let t127;
	let div30;
	let button15;
	let button16;
	let tap_action_10;
	let t130;
	let dialog2;
	let div31;
	let strong13;
	let button17;
	let t133;
	let t134;
	let p10;
	let t136;
	let div32;
	let button18;
	let t138;
	let dialog3;
	let div33;
	let t140;
	let h3;
	let t142;
	let p11;
	let t144;
	let p12;
	let t146;
	let p13;
	let t148;
	let div34;
	let button19;
	let button20;
	let current;
	let mounted;
	let dispose;
	brandlogo0 = new BrandLogo({ props: { instance: "header" } });
	let if_block0 = /*settingsError*/ ctx[17] && create_if_block_7(ctx);
	let if_block1 = !/*draftValid*/ ctx[18] && create_if_block_6();
	brandlogo1 = new BrandLogo({ props: { instance: "about" } });
	let if_block2 = /*showSupport*/ ctx[12] && create_if_block_5(ctx);
	let if_block3 = /*point*/ ctx[6] && create_if_block(ctx);

	return {
		c() {
			div14 = element("div");
			div1 = element("div");
			button0 = element("button");
			span0 = element("span");
			create_component(brandlogo0.$$.fragment);
			strong0 = element("strong");
			strong0.textContent = `${config.title}`;
			t1 = space();
			div0 = element("div");
			small0 = element("small");
			small0.textContent = `v${config.version}`;
			button1 = element("button");
			t4 = text("⌖");
			button2 = element("button");
			button2.textContent = "⚙";
			t6 = space();
			div3 = element("div");
			button3 = element("button");
			t7 = text("−");
			t8 = space();
			div2 = element("div");
			strong1 = element("strong");
			t9 = text(t9_value);
			t10 = text(" ft");
			t11 = space();
			small1 = element("small");
			t12 = text("MSL · ");
			t13 = text(t13_value);
			t14 = text(" m");
			t15 = space();
			button4 = element("button");
			t16 = text("+");
			t17 = space();
			input0 = element("input");
			t18 = space();
			div8 = element("div");
			div4 = element("div");
			div4.innerHTML = `<span class="tp-red svelte-n459of"></span><span class="svelte-n459of">≥ ALT</span>`;
			t20 = space();
			div5 = element("div");
			span3 = element("span");
			span4 = element("span");
			t21 = text("≤");
			t22 = text(t22_value);
			t23 = text("′");
			t24 = space();
			div6 = element("div");
			span5 = element("span");
			span6 = element("span");
			t25 = text("≤");
			t26 = text(t26_value);
			t27 = text("′");
			t28 = space();
			div7 = element("div");
			span7 = element("span");
			span8 = element("span");
			t29 = text(">");
			t30 = text(t30_value);
			t31 = text("′");
			t32 = space();
			div9 = element("div");
			button5 = element("button");
			span10 = element("span");
			span10.innerHTML = `<span class="tp-knob svelte-n459of"></span>`;
			span11 = element("span");
			span11.textContent = "Terrain";
			t34 = space();
			label0 = element("label");
			t35 = text(/*opacity*/ ctx[2]);
			t36 = text("% ");
			input1 = element("input");
			t37 = space();
			div13 = element("div");
			div10 = element("div");
			t38 = text(t38_value);
			t39 = space();
			div11 = element("div");
			button6 = element("button");
			button6.textContent = "NOT FOR NAVIGATION · NO OBSTACLES ⓘ";
			t41 = space();
			div12 = element("div");
			div12.innerHTML = `<a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener noreferrer" class="svelte-n459of">Mapzen</a> · <a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer" class="svelte-n459of">OFM</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer" class="svelte-n459of">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" class="svelte-n459of">© OpenStreetMap</a>`;
			t49 = space();
			if (if_block0) if_block0.c();
			t50 = space();
			dialog0 = element("dialog");
			div15 = element("div");
			strong2 = element("strong");
			strong2.textContent = "Terrain settings";
			button7 = element("button");
			button7.textContent = "×";
			t53 = space();
			p0 = element("p");
			p0.textContent = "Vertical difference: selected MSL altitude minus terrain elevation (ft).";
			t55 = space();
			div17 = element("div");
			div17.innerHTML = `<span class="tp-dot tp-red svelte-n459of"></span><div class="svelte-n459of"><strong class="svelte-n459of">Red</strong><small class="svelte-n459of">Terrain at or above selected altitude (fixed)</small></div>`;
			t58 = space();
			label1 = element("label");
			span13 = element("span");
			div18 = element("div");
			div18.innerHTML = `<strong class="svelte-n459of">Orange limit (ft)</strong><small class="svelte-n459of">Positive difference up to this limit</small>`;
			input2 = element("input");
			t61 = space();
			label2 = element("label");
			span14 = element("span");
			div19 = element("div");
			div19.innerHTML = `<strong class="svelte-n459of">Yellow limit (ft)</strong><small class="svelte-n459of">Above orange, up to this limit</small>`;
			input3 = element("input");
			t64 = space();
			div21 = element("div");
			div21.innerHTML = `<span class="tp-dot tp-green svelte-n459of"></span><div class="svelte-n459of"><strong class="svelte-n459of">Green</strong><small class="svelte-n459of">Difference greater than yellow limit</small></div>`;
			t67 = space();
			if (if_block1) if_block1.c();
			t68 = space();
			div23 = element("div");
			div22 = element("div");
			strong7 = element("strong");
			strong7.textContent = "Hillshade";
			button8 = element("button");
			t70 = text(t70_value);
			t71 = space();
			label3 = element("label");
			span16 = element("span");
			t72 = text("Relief intensity · ");
			t73 = text(/*draftShade*/ ctx[15]);
			t74 = text("%");
			input4 = element("input");
			t75 = space();
			small6 = element("small");
			small6.textContent = "Visual relief only. Elevation bands remain unchanged.";
			t77 = space();
			label4 = element("label");
			div24 = element("div");
			div24.innerHTML = `<strong class="svelte-n459of">Terrain detail</strong><small class="svelte-n459of">More detail uses more tiles. Limited by view size and device.</small>`;
			select = element("select");
			option0 = element("option");
			option0.textContent = "Standard";
			option1 = element("option");
			option1.textContent = "Auto";
			option2 = element("option");
			option2.textContent = "High";
			t83 = space();
			p1 = element("p");
			p1.textContent = "Grid spacing is not source accuracy. Gray hatch: unknown/unclassified. Confirmed ocean: transparent. Experimental visualization — not for navigation. No obstacle data.";
			t85 = space();
			p2 = element("p");
			t86 = text("DEM: Mapzen/AWS · mixed sources; vertical datum not verified per tile. ");
			button9 = element("button");
			button9.textContent = "Usage notice";
			t88 = space();
			button10 = element("button");
			button10.textContent = "About";
			t90 = space();
			div25 = element("div");
			button11 = element("button");
			button11.textContent = "Defaults";
			button12 = element("button");
			button12.textContent = "Cancel";
			button13 = element("button");
			t93 = text("Apply");
			t94 = space();
			dialog1 = element("dialog");
			div26 = element("div");
			strong9 = element("strong");
			strong9.textContent = "About";
			button14 = element("button");
			button14.textContent = "×";
			t97 = space();
			div29 = element("div");
			div27 = element("div");
			create_component(brandlogo1.$$.fragment);
			strong10 = element("strong");
			strong10.textContent = `${config.title}`;
			div28 = element("div");
			div28.textContent = "Your Altitude. Your Perspective.";
			small8 = element("small");
			small8.textContent = `Version ${config.version} · Free to use`;
			t103 = space();
			p3 = element("p");
			p3.textContent = "Elevation Ruler is an independent, experimental Windy plugin for exploring terrain relative to a reference elevation. Change the reference to reveal elevation bands, ridges and valleys in a new perspective.";
			t105 = space();
			p4 = element("p");
			p4.textContent = "Features: adjustable color thresholds, shaded relief, terrain opacity, selectable detail and approximate point elevation estimates. Terrain data is not surveyed obstacle data; grid spacing does not establish accuracy.";
			t107 = space();
			p5 = element("p");
			p5.innerHTML = `<strong>NOT FOR NAVIGATION · NO OBSTACLE DATA</strong><br/>Not a navigation aid, flight planning or terrain avoidance system. Green does not indicate safe conditions. Data may be inaccurate, incomplete or unavailable.`;
			t110 = space();
			p6 = element("p");
			p6.innerHTML = `<strong>Data &amp; attribution</strong><br/><a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener noreferrer" class="svelte-n459of">Mapzen/AWS terrain and source credits</a> · <a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer" class="svelte-n459of">OpenFreeMap</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer" class="svelte-n459of">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" class="svelte-n459of">© OpenStreetMap contributors</a>.`;
			t120 = space();
			p7 = element("p");
			p7.textContent = "Data requests: the plugin retrieves map tiles from AWS and OpenFreeMap. These providers may receive IP addresses and requested tile coordinates. Settings are stored locally in the browser.";
			t122 = space();
			p8 = element("p");
			p8.textContent = "Known issue: touch controls may respond slowly in the mobile weather radar view. The cause has not been confirmed.";
			t124 = space();
			p9 = element("p");
			p9.textContent = "Independent project; not an official Windy product. No payment is required.";
			t126 = space();
			if (if_block2) if_block2.c();
			t127 = space();
			div30 = element("div");
			button15 = element("button");
			button15.textContent = "Usage & liability";
			button16 = element("button");
			button16.textContent = "Close";
			t130 = space();
			dialog2 = element("dialog");
			div31 = element("div");
			strong13 = element("strong");
			strong13.textContent = "Terrain point";
			button17 = element("button");
			button17.textContent = "×";
			t133 = space();
			if (if_block3) if_block3.c();
			t134 = space();
			p10 = element("p");
			p10.textContent = "Single raster cell, not maximum terrain or obstacle height. Not for navigation.";
			t136 = space();
			div32 = element("div");
			button18 = element("button");
			button18.textContent = "Close";
			t138 = space();
			dialog3 = element("dialog");
			div33 = element("div");
			div33.innerHTML = `<strong>Safety &amp; liability notice</strong>`;
			t140 = space();
			h3 = element("h3");
			h3.textContent = "NOT FOR NAVIGATION";
			t142 = space();
			p11 = element("p");
			p11.textContent = "This experimental, uncertified tool is for general geographic visualization only. It is not a navigation aid, flight planning or terrain/obstacle avoidance system. Do not use it for flight decisions, minimum altitudes, route selection or obstacle clearance.";
			t144 = space();
			p12 = element("p");
			p12.textContent = "Data may be inaccurate, incomplete, outdated or unavailable. Obstacles, wires and structures are not included as verified obstacle data. Green does not mean safe; transparent or missing areas do not mean clear terrain. Use official current aeronautical information and approved equipment.";
			t146 = space();
			p13 = element("p");
			p13.textContent = "Provided AS IS, without warranties of accuracy, availability or fitness for any purpose. To the extent permitted by applicable law, the developers and contributors disclaim liability for losses, injury or damage arising from use or reliance. Nothing excludes liability that cannot lawfully be excluded.";
			t148 = space();
			div34 = element("div");
			button19 = element("button");
			button19.textContent = "Decline";
			button20 = element("button");
			button20.textContent = "I understand";
			attr(span0, "class", "tp-brand-icon svelte-n459of");
			attr(strong0, "class", "svelte-n459of");
			attr(button0, "type", "button");
			attr(button0, "class", "tp-brand svelte-n459of");
			attr(button0, "aria-label", "About Elevation Ruler");
			attr(button0, "title", "About Elevation Ruler");
			attr(small0, "class", "svelte-n459of");
			attr(button1, "type", "button");
			attr(button1, "class", "tp-gear tp-inspect svelte-n459of");
			button1.disabled = button1_disabled_value = !/*enabled*/ ctx[0];
			attr(button1, "aria-label", "Inspect terrain point");
			attr(button1, "title", "Inspect terrain point");
			attr(button1, "aria-pressed", /*pointArmed*/ ctx[5]);
			toggle_class(button1, "tp-armed", /*pointArmed*/ ctx[5]);
			attr(button2, "type", "button");
			attr(button2, "class", "tp-gear svelte-n459of");
			attr(button2, "aria-label", "Terrain settings");
			attr(button2, "title", "Terrain settings");
			attr(div0, "class", "tp-header-actions svelte-n459of");
			attr(div1, "class", "tp-header svelte-n459of");
			attr(button3, "type", "button");
			attr(button3, "aria-label", "Decrease altitude by 500 feet");
			button3.disabled = button3_disabled_value = /*altitude*/ ctx[3] <= MIN;
			attr(button3, "class", "svelte-n459of");
			attr(strong1, "class", "svelte-n459of");
			attr(small1, "class", "svelte-n459of");
			attr(div2, "class", "tp-alt svelte-n459of");
			attr(div2, "aria-live", "polite");
			attr(button4, "type", "button");
			attr(button4, "aria-label", "Increase altitude by 500 feet");
			button4.disabled = button4_disabled_value = /*altitude*/ ctx[3] >= MAX;
			attr(button4, "class", "svelte-n459of");
			attr(div3, "class", "tp-alt-row svelte-n459of");
			attr(input0, "class", "tp-range svelte-n459of");
			attr(input0, "aria-label", "Reference elevation in feet MSL");
			attr(input0, "type", "range");
			attr(input0, "min", MIN);
			attr(input0, "max", MAX);
			attr(input0, "step", STEP);
			attr(div4, "class", "svelte-n459of");
			attr(span3, "class", "tp-orange svelte-n459of");
			attr(span4, "class", "svelte-n459of");
			attr(div5, "title", "Orange: positive elevation difference up to the orange limit");
			attr(div5, "class", "svelte-n459of");
			attr(span5, "class", "tp-yellow svelte-n459of");
			attr(span6, "class", "svelte-n459of");
			attr(div6, "title", "Yellow: above orange limit, up to yellow limit");
			attr(div6, "class", "svelte-n459of");
			attr(span7, "class", "tp-green svelte-n459of");
			attr(span8, "class", "svelte-n459of");
			attr(div7, "class", "svelte-n459of");
			attr(div8, "class", "tp-bands svelte-n459of");
			attr(div8, "aria-label", "Relative elevation bands in feet");
			attr(span10, "class", "tp-track svelte-n459of");
			toggle_class(span10, "tp-on", /*enabled*/ ctx[0]);
			attr(button5, "type", "button");
			attr(button5, "class", "tp-toggle svelte-n459of");
			attr(button5, "role", "switch");
			attr(button5, "aria-checked", /*enabled*/ ctx[0]);
			attr(button5, "aria-label", "Terrain overlay");
			attr(input1, "type", "range");
			attr(input1, "min", "0");
			attr(input1, "max", "100");
			attr(input1, "step", "5");
			attr(input1, "aria-label", "Terrain opacity");
			attr(input1, "class", "svelte-n459of");
			attr(label0, "class", "tp-opacity svelte-n459of");
			attr(div9, "class", "tp-controls svelte-n459of");
			attr(div10, "class", "tp-status svelte-n459of");
			attr(div10, "title", /*status*/ ctx[9]);
			attr(button6, "type", "button");
			attr(button6, "class", "tp-notice-link svelte-n459of");
			attr(div11, "class", "tp-warning svelte-n459of");
			attr(div12, "class", "tp-credits svelte-n459of");
			attr(div13, "class", "tp-note svelte-n459of");
			attr(div13, "aria-live", "polite");
			attr(div14, "class", "tp-panel svelte-n459of");
			attr(div14, "aria-label", config.title);
			toggle_class(div14, "tp-touch", isMobileOrTablet);
			attr(strong2, "id", "tp-settings-title");
			attr(button7, "type", "button");
			attr(button7, "class", "tp-close svelte-n459of");
			attr(button7, "aria-label", "Close settings");
			attr(div15, "class", "tp-settings-header svelte-n459of");
			attr(p0, "class", "tp-settings-intro svelte-n459of");
			attr(div17, "class", "tp-setting-row svelte-n459of");
			attr(span13, "class", "tp-dot tp-orange svelte-n459of");
			attr(div18, "class", "svelte-n459of");
			attr(input2, "type", "number");
			attr(input2, "min", "100");
			attr(input2, "max", "9900");
			attr(input2, "step", "100");
			attr(input2, "class", "svelte-n459of");
			attr(label1, "class", "tp-setting-row svelte-n459of");
			attr(span14, "class", "tp-dot tp-yellow svelte-n459of");
			attr(div19, "class", "svelte-n459of");
			attr(input3, "type", "number");
			attr(input3, "min", "200");
			attr(input3, "max", "10000");
			attr(input3, "step", "100");
			attr(input3, "class", "svelte-n459of");
			attr(label2, "class", "tp-setting-row svelte-n459of");
			attr(div21, "class", "tp-setting-row svelte-n459of");
			attr(button8, "type", "button");
			attr(button8, "class", "tp-shade-toggle svelte-n459of");
			attr(button8, "role", "switch");
			attr(button8, "aria-checked", button8_aria_checked_value = /*draftShade*/ ctx[15] > 0);
			attr(div22, "class", "tp-shade-head svelte-n459of");
			attr(input4, "type", "range");
			attr(input4, "min", "0");
			attr(input4, "max", "100");
			attr(input4, "step", "5");
			attr(input4, "class", "svelte-n459of");
			attr(label3, "class", "tp-shade-range svelte-n459of");
			attr(small6, "class", "svelte-n459of");
			attr(div23, "class", "tp-shade svelte-n459of");
			attr(div24, "class", "svelte-n459of");
			option0.__value = "standard";
			set_input_value(option0, option0.__value);
			option1.__value = "auto";
			set_input_value(option1, option1.__value);
			option2.__value = "high";
			set_input_value(option2, option2.__value);
			attr(select, "class", "svelte-n459of");
			if (/*draftDetail*/ ctx[13] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[46].call(select));
			attr(label4, "class", "tp-setting-row tp-detail-row svelte-n459of");
			attr(p1, "class", "tp-settings-intro svelte-n459of");
			attr(button9, "type", "button");
			attr(button9, "class", "svelte-n459of");
			attr(button10, "type", "button");
			attr(button10, "class", "svelte-n459of");
			attr(p2, "class", "tp-settings-intro svelte-n459of");
			attr(button11, "type", "button");
			attr(button11, "class", "svelte-n459of");
			attr(button12, "type", "button");
			attr(button12, "class", "svelte-n459of");
			attr(button13, "type", "button");
			attr(button13, "class", "tp-apply svelte-n459of");
			button13.disabled = button13_disabled_value = !/*draftValid*/ ctx[18];
			attr(div25, "class", "tp-settings-actions svelte-n459of");
			attr(dialog0, "class", "tp-settings svelte-n459of");
			attr(dialog0, "aria-labelledby", "tp-settings-title");
			attr(strong9, "id", "er-about-title");
			attr(button14, "type", "button");
			attr(button14, "class", "tp-close svelte-n459of");
			attr(button14, "aria-label", "Close about");
			attr(div26, "class", "tp-settings-header svelte-n459of");
			attr(div27, "class", "tp-about-logo svelte-n459of");
			attr(strong10, "class", "svelte-n459of");
			attr(div28, "class", "tp-about-tagline svelte-n459of");
			attr(small8, "class", "svelte-n459of");
			attr(div29, "class", "tp-about-brand svelte-n459of");
			attr(p3, "class", "svelte-n459of");
			attr(p4, "class", "svelte-n459of");
			attr(p5, "class", "tp-about-warning svelte-n459of");
			attr(p6, "class", "svelte-n459of");
			attr(p7, "class", "svelte-n459of");
			attr(p8, "class", "svelte-n459of");
			attr(p9, "class", "svelte-n459of");
			attr(button15, "type", "button");
			attr(button15, "class", "svelte-n459of");
			attr(button16, "type", "button");
			attr(button16, "class", "tp-apply svelte-n459of");
			attr(div30, "class", "tp-settings-actions svelte-n459of");
			attr(dialog1, "class", "tp-settings tp-about svelte-n459of");
			attr(dialog1, "aria-labelledby", "er-about-title");
			attr(button17, "type", "button");
			attr(button17, "class", "tp-close svelte-n459of");
			attr(button17, "aria-label", "Close point");
			attr(div31, "class", "tp-settings-header svelte-n459of");
			attr(p10, "class", "tp-settings-intro svelte-n459of");
			attr(button18, "type", "button");
			attr(button18, "class", "svelte-n459of");
			attr(div32, "class", "tp-settings-actions svelte-n459of");
			attr(dialog2, "class", "tp-settings svelte-n459of");
			attr(dialog2, "aria-label", "Terrain point sample");
			attr(div33, "class", "tp-settings-header svelte-n459of");
			attr(h3, "class", "svelte-n459of");
			attr(p11, "class", "svelte-n459of");
			attr(p12, "class", "svelte-n459of");
			attr(p13, "class", "svelte-n459of");
			attr(button19, "type", "button");
			attr(button19, "class", "svelte-n459of");
			attr(button20, "type", "button");
			attr(button20, "class", "tp-apply svelte-n459of");
			attr(div34, "class", "tp-settings-actions svelte-n459of");
			attr(dialog3, "class", "tp-settings tp-safety svelte-n459of");
			attr(dialog3, "aria-label", "Safety and liability notice");
		},
		m(target, anchor) {
			insert(target, div14, anchor);
			append(div14, div1);
			append(div1, button0);
			append(button0, span0);
			mount_component(brandlogo0, span0, null);
			append(button0, strong0);
			append(div1, t1);
			append(div1, div0);
			append(div0, small0);
			append(div0, button1);
			append(button1, t4);
			append(div0, button2);
			append(div14, t6);
			append(div14, div3);
			append(div3, button3);
			append(button3, t7);
			append(div3, t8);
			append(div3, div2);
			append(div2, strong1);
			append(strong1, t9);
			append(strong1, t10);
			append(div2, t11);
			append(div2, small1);
			append(small1, t12);
			append(small1, t13);
			append(small1, t14);
			append(div3, t15);
			append(div3, button4);
			append(button4, t16);
			append(div14, t17);
			append(div14, input0);
			set_input_value(input0, /*altitude*/ ctx[3]);
			append(div14, t18);
			append(div14, div8);
			append(div8, div4);
			append(div8, t20);
			append(div8, div5);
			append(div5, span3);
			append(div5, span4);
			append(span4, t21);
			append(span4, t22);
			append(span4, t23);
			append(div8, t24);
			append(div8, div6);
			append(div6, span5);
			append(div6, span6);
			append(span6, t25);
			append(span6, t26);
			append(span6, t27);
			append(div8, t28);
			append(div8, div7);
			append(div7, span7);
			append(div7, span8);
			append(span8, t29);
			append(span8, t30);
			append(span8, t31);
			append(div14, t32);
			append(div14, div9);
			append(div9, button5);
			append(button5, span10);
			append(button5, span11);
			append(div9, t34);
			append(div9, label0);
			append(label0, t35);
			append(label0, t36);
			append(label0, input1);
			set_input_value(input1, /*opacity*/ ctx[2]);
			append(div14, t37);
			append(div14, div13);
			append(div13, div10);
			append(div10, t38);
			append(div13, t39);
			append(div13, div11);
			append(div11, button6);
			append(div13, t41);
			append(div13, div12);
			append(div13, t49);
			if (if_block0) if_block0.m(div13, null);
			insert(target, t50, anchor);
			insert(target, dialog0, anchor);
			append(dialog0, div15);
			append(div15, strong2);
			append(div15, button7);
			append(dialog0, t53);
			append(dialog0, p0);
			append(dialog0, t55);
			append(dialog0, div17);
			append(dialog0, t58);
			append(dialog0, label1);
			append(label1, span13);
			append(label1, div18);
			append(label1, input2);
			set_input_value(input2, /*draftOrange*/ ctx[7]);
			append(dialog0, t61);
			append(dialog0, label2);
			append(label2, span14);
			append(label2, div19);
			append(label2, input3);
			set_input_value(input3, /*draftYellow*/ ctx[8]);
			append(dialog0, t64);
			append(dialog0, div21);
			append(dialog0, t67);
			if (if_block1) if_block1.m(dialog0, null);
			append(dialog0, t68);
			append(dialog0, div23);
			append(div23, div22);
			append(div22, strong7);
			append(div22, button8);
			append(button8, t70);
			append(div23, t71);
			append(div23, label3);
			append(label3, span16);
			append(span16, t72);
			append(span16, t73);
			append(span16, t74);
			append(label3, input4);
			set_input_value(input4, /*draftShade*/ ctx[15]);
			append(div23, t75);
			append(div23, small6);
			append(dialog0, t77);
			append(dialog0, label4);
			append(label4, div24);
			append(label4, select);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			select_option(select, /*draftDetail*/ ctx[13], true);
			append(dialog0, t83);
			append(dialog0, p1);
			append(dialog0, t85);
			append(dialog0, p2);
			append(p2, t86);
			append(p2, button9);
			append(p2, t88);
			append(p2, button10);
			append(dialog0, t90);
			append(dialog0, div25);
			append(div25, button11);
			append(div25, button12);
			append(div25, button13);
			append(button13, t93);
			/*dialog0_binding*/ ctx[50](dialog0);
			insert(target, t94, anchor);
			insert(target, dialog1, anchor);
			append(dialog1, div26);
			append(div26, strong9);
			append(div26, button14);
			append(dialog1, t97);
			append(dialog1, div29);
			append(div29, div27);
			mount_component(brandlogo1, div27, null);
			append(div29, strong10);
			append(div29, div28);
			append(div29, small8);
			append(dialog1, t103);
			append(dialog1, p3);
			append(dialog1, t105);
			append(dialog1, p4);
			append(dialog1, t107);
			append(dialog1, p5);
			append(dialog1, t110);
			append(dialog1, p6);
			append(dialog1, t120);
			append(dialog1, p7);
			append(dialog1, t122);
			append(dialog1, p8);
			append(dialog1, t124);
			append(dialog1, p9);
			append(dialog1, t126);
			if (if_block2) if_block2.m(dialog1, null);
			append(dialog1, t127);
			append(dialog1, div30);
			append(div30, button15);
			append(div30, button16);
			/*dialog1_binding*/ ctx[54](dialog1);
			insert(target, t130, anchor);
			insert(target, dialog2, anchor);
			append(dialog2, div31);
			append(div31, strong13);
			append(div31, button17);
			append(dialog2, t133);
			if (if_block3) if_block3.m(dialog2, null);
			append(dialog2, t134);
			append(dialog2, p10);
			append(dialog2, t136);
			append(dialog2, div32);
			append(div32, button18);
			/*dialog2_binding*/ ctx[58](dialog2);
			insert(target, t138, anchor);
			insert(target, dialog3, anchor);
			append(dialog3, div33);
			append(dialog3, t140);
			append(dialog3, h3);
			append(dialog3, t142);
			append(dialog3, p11);
			append(dialog3, t144);
			append(dialog3, p12);
			append(dialog3, t146);
			append(dialog3, p13);
			append(dialog3, t148);
			append(dialog3, div34);
			append(div34, button19);
			append(div34, button20);
			/*dialog3_binding*/ ctx[59](dialog3);
			current = true;

			if (!mounted) {
				dispose = [
					action_destroyer(tap.call(null, button0, /*openAbout*/ ctx[21])),
					action_destroyer(tap.call(null, button1, /*togglePoint*/ ctx[27])),
					action_destroyer(tap.call(null, button2, /*openSettings*/ ctx[28])),
					action_destroyer(tap.call(null, button3, /*tap_function*/ ctx[37])),
					action_destroyer(tap.call(null, button4, /*tap_function_1*/ ctx[38])),
					listen(input0, "change", /*input0_change_input_handler*/ ctx[39]),
					listen(input0, "input", /*input0_change_input_handler*/ ctx[39]),
					action_destroyer(tap.call(null, button5, /*toggleTerrain*/ ctx[26])),
					listen(input1, "change", /*input1_change_input_handler*/ ctx[40]),
					listen(input1, "input", /*input1_change_input_handler*/ ctx[40]),
					action_destroyer(tap.call(null, button6, /*openSafety*/ ctx[23])),
					listen(button7, "click", /*click_handler*/ ctx[41]),
					listen(input2, "input", /*input2_input_handler*/ ctx[42]),
					listen(input3, "input", /*input3_input_handler*/ ctx[43]),
					listen(button8, "click", /*click_handler_1*/ ctx[44]),
					listen(input4, "change", /*input4_change_input_handler*/ ctx[45]),
					listen(input4, "input", /*input4_change_input_handler*/ ctx[45]),
					listen(select, "change", /*select_change_handler*/ ctx[46]),
					listen(button9, "click", /*click_handler_2*/ ctx[47]),
					action_destroyer(tap_action_7 = tap.call(null, button10, /*tap_function_2*/ ctx[48])),
					listen(button11, "click", /*resetDraft*/ ctx[29]),
					listen(button12, "click", /*click_handler_3*/ ctx[49]),
					listen(button13, "click", /*applySettings*/ ctx[30]),
					action_destroyer(tap_action_8 = tap.call(null, button14, /*tap_function_3*/ ctx[51])),
					action_destroyer(tap.call(null, button15, /*aboutToSafety*/ ctx[22])),
					action_destroyer(tap_action_10 = tap.call(null, button16, /*tap_function_4*/ ctx[53])),
					listen(button17, "click", /*click_handler_5*/ ctx[55]),
					listen(button18, "click", /*click_handler_6*/ ctx[57]),
					listen(button19, "click", /*declineSafety*/ ctx[25]),
					listen(button20, "click", /*acceptSafety*/ ctx[24]),
					listen(dialog3, "cancel", prevent_default(/*declineSafety*/ ctx[25]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (!current || dirty[0] & /*enabled*/ 1 && button1_disabled_value !== (button1_disabled_value = !/*enabled*/ ctx[0])) {
				button1.disabled = button1_disabled_value;
			}

			if (!current || dirty[0] & /*pointArmed*/ 32) {
				attr(button1, "aria-pressed", /*pointArmed*/ ctx[5]);
			}

			if (!current || dirty[0] & /*pointArmed*/ 32) {
				toggle_class(button1, "tp-armed", /*pointArmed*/ ctx[5]);
			}

			if (!current || dirty[0] & /*altitude*/ 8 && button3_disabled_value !== (button3_disabled_value = /*altitude*/ ctx[3] <= MIN)) {
				button3.disabled = button3_disabled_value;
			}

			if ((!current || dirty[0] & /*altitude*/ 8) && t9_value !== (t9_value = /*altitude*/ ctx[3].toLocaleString('en-US') + "")) set_data(t9, t9_value);
			if ((!current || dirty[0] & /*altitude*/ 8) && t13_value !== (t13_value = Math.round(/*altitude*/ ctx[3] * 0.3048).toLocaleString('en-US') + "")) set_data(t13, t13_value);

			if (!current || dirty[0] & /*altitude*/ 8 && button4_disabled_value !== (button4_disabled_value = /*altitude*/ ctx[3] >= MAX)) {
				button4.disabled = button4_disabled_value;
			}

			if (dirty[0] & /*altitude*/ 8) {
				set_input_value(input0, /*altitude*/ ctx[3]);
			}

			if ((!current || dirty[0] & /*bands*/ 16) && t22_value !== (t22_value = /*bands*/ ctx[4].orange + "")) set_data(t22, t22_value);
			if ((!current || dirty[0] & /*bands*/ 16) && t26_value !== (t26_value = /*bands*/ ctx[4].yellow + "")) set_data(t26, t26_value);
			if ((!current || dirty[0] & /*bands*/ 16) && t30_value !== (t30_value = /*bands*/ ctx[4].yellow + "")) set_data(t30, t30_value);

			if (!current || dirty[0] & /*enabled*/ 1) {
				toggle_class(span10, "tp-on", /*enabled*/ ctx[0]);
			}

			if (!current || dirty[0] & /*enabled*/ 1) {
				attr(button5, "aria-checked", /*enabled*/ ctx[0]);
			}

			if (!current || dirty[0] & /*opacity*/ 4) set_data(t35, /*opacity*/ ctx[2]);

			if (dirty[0] & /*opacity*/ 4) {
				set_input_value(input1, /*opacity*/ ctx[2]);
			}

			if ((!current || dirty[0] & /*pointArmed, status*/ 544) && t38_value !== (t38_value = (/*pointArmed*/ ctx[5]
			? "Tap map to sample DEM · ⌖ cancel"
			: /*status*/ ctx[9]) + "")) set_data(t38, t38_value);

			if (!current || dirty[0] & /*status*/ 512) {
				attr(div10, "title", /*status*/ ctx[9]);
			}

			if (/*settingsError*/ ctx[17]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_7(ctx);
					if_block0.c();
					if_block0.m(div13, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*draftOrange*/ 128 && to_number(input2.value) !== /*draftOrange*/ ctx[7]) {
				set_input_value(input2, /*draftOrange*/ ctx[7]);
			}

			if (dirty[0] & /*draftYellow*/ 256 && to_number(input3.value) !== /*draftYellow*/ ctx[8]) {
				set_input_value(input3, /*draftYellow*/ ctx[8]);
			}

			if (!/*draftValid*/ ctx[18]) {
				if (if_block1) ; else {
					if_block1 = create_if_block_6();
					if_block1.c();
					if_block1.m(dialog0, t68);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if ((!current || dirty[0] & /*draftShade*/ 32768) && t70_value !== (t70_value = (/*draftShade*/ ctx[15] > 0 ? 'ON' : 'OFF') + "")) set_data(t70, t70_value);

			if (!current || dirty[0] & /*draftShade*/ 32768 && button8_aria_checked_value !== (button8_aria_checked_value = /*draftShade*/ ctx[15] > 0)) {
				attr(button8, "aria-checked", button8_aria_checked_value);
			}

			if (!current || dirty[0] & /*draftShade*/ 32768) set_data(t73, /*draftShade*/ ctx[15]);

			if (dirty[0] & /*draftShade*/ 32768) {
				set_input_value(input4, /*draftShade*/ ctx[15]);
			}

			if (dirty[0] & /*draftDetail*/ 8192) {
				select_option(select, /*draftDetail*/ ctx[13]);
			}

			if (tap_action_7 && is_function(tap_action_7.update) && dirty[0] & /*settingsDialog*/ 65536) tap_action_7.update.call(null, /*tap_function_2*/ ctx[48]);

			if (!current || dirty[0] & /*draftValid*/ 262144 && button13_disabled_value !== (button13_disabled_value = !/*draftValid*/ ctx[18])) {
				button13.disabled = button13_disabled_value;
			}

			if (tap_action_8 && is_function(tap_action_8.update) && dirty[0] & /*aboutDialog*/ 2048) tap_action_8.update.call(null, /*tap_function_3*/ ctx[51]);

			if (/*showSupport*/ ctx[12]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_5(ctx);
					if_block2.c();
					if_block2.m(dialog1, t127);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (tap_action_10 && is_function(tap_action_10.update) && dirty[0] & /*aboutDialog*/ 2048) tap_action_10.update.call(null, /*tap_function_4*/ ctx[53]);

			if (/*point*/ ctx[6]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block(ctx);
					if_block3.c();
					if_block3.m(dialog2, t134);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}
		},
		i(local) {
			if (current) return;
			transition_in(brandlogo0.$$.fragment, local);
			transition_in(brandlogo1.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(brandlogo0.$$.fragment, local);
			transition_out(brandlogo1.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div14);
				detach(t50);
				detach(dialog0);
				detach(t94);
				detach(dialog1);
				detach(t130);
				detach(dialog2);
				detach(t138);
				detach(dialog3);
			}

			destroy_component(brandlogo0);
			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			/*dialog0_binding*/ ctx[50](null);
			destroy_component(brandlogo1);
			if (if_block2) if_block2.d();
			/*dialog1_binding*/ ctx[54](null);
			if (if_block3) if_block3.d();
			/*dialog2_binding*/ ctx[58](null);
			/*dialog3_binding*/ ctx[59](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

const MIN = 0;
const MAX = 25000;
const STEP = 500;
const STORAGE_KEY = 'windy-terrain-planner:bands:v1';

function instance($$self, $$props, $$invalidate) {
	let comparison;
	let draftValid;
	let controller = null;
	let status = 'Starting terrain…';
	let enabled = false;
	let accepted = false;
	let safetyDialog;
	let aboutDialog;
	let showSupport = false;

	function checkSupport() {
		try {
			return allowSupportLink(target, isDesktop, isMobileOrTablet, window.location.protocol, window.location.hostname, navigator.userAgent, navigator.maxTouchPoints);
		} catch {
			return false;
		}
	}

	function openAbout() {
		$$invalidate(12, showSupport = checkSupport());

		if (aboutDialog && !aboutDialog.open) {
			try {
				aboutDialog.showModal();
			} catch {
				$$invalidate(9, status = 'About unavailable on this browser');
			}
		}
	}

	function aboutToSafety() {
		aboutDialog.close();
		openSafety();
	}

	let referenceFt = undefined;

	function openSafety() {
		if (safetyDialog && !safetyDialog.open) {
			try {
				safetyDialog.showModal();
			} catch {
				$$invalidate(9, status = 'Open usage notice to enable terrain');
			}
		}
	}

	function acceptSafety() {
		$$invalidate(34, accepted = true);
		$$invalidate(0, enabled = true);
		safetyDialog.close();
	}

	function declineSafety() {
		$$invalidate(34, accepted = false);
		$$invalidate(0, enabled = false);
		safetyDialog.close();
	}

	function toggleTerrain() {
		if (!accepted) {
			openSafety();
			return;
		}

		$$invalidate(0, enabled = !enabled);
	}

	let opacity = 65;
	let altitude = 1500;
	let bands = { ...DEFAULT_BANDS };
	let hillshade = DEFAULT_SHADE;
	let detail = DEFAULT_DETAIL;
	let draftDetail = detail;
	let pointArmed = false;
	let point = null;
	let pointDialog;

	function togglePoint() {
		$$invalidate(5, pointArmed = !pointArmed);
		controller?.armPoint(pointArmed);
	}

	function receivePoint(value) {
		$$invalidate(5, pointArmed = false);
		$$invalidate(1, referenceFt = undefined);
		$$invalidate(6, point = value);
		if (pointDialog && !pointDialog.open) pointDialog.showModal();
	}

	let draftShade = hillshade;
	let draftOrange = bands.orange;
	let draftYellow = bands.yellow;
	let settingsDialog;
	let settingsError = '';

	function openSettings() {
		$$invalidate(13, draftDetail = detail);
		$$invalidate(15, draftShade = hillshade);
		$$invalidate(7, draftOrange = bands.orange);
		$$invalidate(8, draftYellow = bands.yellow);
		$$invalidate(17, settingsError = '');

		if (settingsDialog && !settingsDialog.open) {
			try {
				settingsDialog.showModal();
			} catch {
				$$invalidate(17, settingsError = 'Settings unavailable on this browser');
			}
		}
	}

	function resetDraft() {
		$$invalidate(13, draftDetail = DEFAULT_DETAIL);
		$$invalidate(15, draftShade = DEFAULT_SHADE);
		$$invalidate(7, draftOrange = DEFAULT_BANDS.orange);
		$$invalidate(8, draftYellow = DEFAULT_BANDS.yellow);
	}

	function applySettings() {
		if (!validBands(draftOrange, draftYellow)) return;

		$$invalidate(4, bands = {
			orange: Number(draftOrange),
			yellow: Number(draftYellow)
		});

		$$invalidate(36, detail = validDetail(draftDetail) ? draftDetail : DEFAULT_DETAIL);
		$$invalidate(35, hillshade = validShade(draftShade) ? draftShade : DEFAULT_SHADE);

		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...bands, hillshade, detail }));
		} catch {
			
		}

		settingsDialog.close();
	}

	function changeAltitude(delta) {
		$$invalidate(3, altitude = Math.min(MAX, Math.max(MIN, altitude + delta)));
	}

	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');

			if (saved && validBands(saved.orange, saved.yellow)) $$invalidate(4, bands = {
				orange: saved.orange,
				yellow: saved.yellow
			});

			if (saved && validDetail(saved.detail)) $$invalidate(36, detail = saved.detail);
			if (saved && validShade(saved.hillshade)) $$invalidate(35, hillshade = saved.hillshade);
		} catch {
			
		}

		$$invalidate(33, controller = createTerrain(message => $$invalidate(9, status = message), receivePoint));
		controller.update(altitude, opacity / 100, false, bands, hillshade, detail);

		void tick().then(() => {
			if (!accepted && safetyDialog?.isConnected) openSafety();
		});

		return () => {
			controller?.destroy();
			$$invalidate(33, controller = null);
		};
	});

	const onopen = _params => {
		
	};

	const tap_function = () => changeAltitude(-STEP);
	const tap_function_1 = () => changeAltitude(STEP);

	function input0_change_input_handler() {
		altitude = to_number(this.value);
		$$invalidate(3, altitude);
	}

	function input1_change_input_handler() {
		opacity = to_number(this.value);
		$$invalidate(2, opacity);
	}

	const click_handler = () => settingsDialog.close();

	function input2_input_handler() {
		draftOrange = to_number(this.value);
		$$invalidate(7, draftOrange);
	}

	function input3_input_handler() {
		draftYellow = to_number(this.value);
		$$invalidate(8, draftYellow);
	}

	const click_handler_1 = () => $$invalidate(15, draftShade = draftShade > 0 ? 0 : DEFAULT_SHADE);

	function input4_change_input_handler() {
		draftShade = to_number(this.value);
		$$invalidate(15, draftShade);
	}

	function select_change_handler() {
		draftDetail = select_value(this);
		$$invalidate(13, draftDetail);
	}

	const click_handler_2 = () => {
		settingsDialog.close();
		openSafety();
	};

	const tap_function_2 = () => {
		settingsDialog.close();
		openAbout();
	};

	const click_handler_3 = () => settingsDialog.close();

	function dialog0_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			settingsDialog = $$value;
			$$invalidate(16, settingsDialog);
		});
	}

	const tap_function_3 = () => aboutDialog.close();

	const click_handler_4 = event => {
		if (!checkSupport()) {
			event.preventDefault();
			$$invalidate(12, showSupport = false);
		}
	};

	const tap_function_4 = () => aboutDialog.close();

	function dialog1_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			aboutDialog = $$value;
			$$invalidate(11, aboutDialog);
		});
	}

	const click_handler_5 = () => pointDialog.close();

	function input_input_handler() {
		referenceFt = to_number(this.value);
		$$invalidate(1, referenceFt);
	}

	const click_handler_6 = () => pointDialog.close();

	function dialog2_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			pointDialog = $$value;
			$$invalidate(14, pointDialog);
		});
	}

	function dialog3_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			safetyDialog = $$value;
			$$invalidate(10, safetyDialog);
		});
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*point, referenceFt*/ 66) {
			$$invalidate(19, comparison = point?.kind === 'terrain' && point.meters !== null
			? referenceDifference(point.meters, referenceFt)
			: null);
		}

		if ($$self.$$.dirty[0] & /*enabled, pointArmed*/ 33 | $$self.$$.dirty[1] & /*controller*/ 4) {
			if (!enabled && pointArmed) {
				$$invalidate(5, pointArmed = false);
				controller?.armPoint(false);
			}
		}

		if ($$self.$$.dirty[0] & /*draftOrange, draftYellow*/ 384) {
			$$invalidate(18, draftValid = validBands(draftOrange, draftYellow));
		}

		if ($$self.$$.dirty[0] & /*altitude, opacity, enabled, bands*/ 29 | $$self.$$.dirty[1] & /*controller, accepted, hillshade, detail*/ 60) {
			if (controller) controller.update(altitude, opacity / 100, enabled && accepted, bands, hillshade, detail);
		}
	};

	return [
		enabled,
		referenceFt,
		opacity,
		altitude,
		bands,
		pointArmed,
		point,
		draftOrange,
		draftYellow,
		status,
		safetyDialog,
		aboutDialog,
		showSupport,
		draftDetail,
		pointDialog,
		draftShade,
		settingsDialog,
		settingsError,
		draftValid,
		comparison,
		checkSupport,
		openAbout,
		aboutToSafety,
		openSafety,
		acceptSafety,
		declineSafety,
		toggleTerrain,
		togglePoint,
		openSettings,
		resetDraft,
		applySettings,
		changeAltitude,
		onopen,
		controller,
		accepted,
		hillshade,
		detail,
		tap_function,
		tap_function_1,
		input0_change_input_handler,
		input1_change_input_handler,
		click_handler,
		input2_input_handler,
		input3_input_handler,
		click_handler_1,
		input4_change_input_handler,
		select_change_handler,
		click_handler_2,
		tap_function_2,
		click_handler_3,
		dialog0_binding,
		tap_function_3,
		click_handler_4,
		tap_function_4,
		dialog1_binding,
		click_handler_5,
		input_input_handler,
		click_handler_6,
		dialog2_binding,
		dialog3_binding
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 32 }, add_css, [-1, -1]);
	}

	get onopen() {
		return this.$$.ctx[32];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
