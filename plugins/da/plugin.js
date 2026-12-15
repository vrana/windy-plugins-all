const __pluginConfig =  {
  "name": "windy-plugin-da",
  "version": "0.4.7",
  "icon": "⛰",
  "title": "Multipicker",
  "description": "The picker shows the density altitude and other information,  provides a multi-picker.",
  "author": "Rittels",
  "repository": "https://www.github.com/rittels-windy-plugins/windy-plugin-da.git",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "listenToSingleclick": true,
  "routerPath": "/multipicker/:lat?/:lon?",
  "addToContextmenu": true,
  "built": 1794739456002,
  "builtReadable": "2026-11-15T10:44:16.002Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import plugins from '@windy/plugins';
const plugins = W.plugins;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import rootScope, { isTablet, target } from '@windy/rootScope';
const rootScope = W.rootScope;
const { isTablet, target } = W.rootScope;

// transformCode: import utils, { throttle, debounce, $ as $$1, normalizeLatLon, copy2clipboard } from '@windy/utils';
const utils = W.utils;
const { throttle, debounce, $: $$1, normalizeLatLon, copy2clipboard } = W.utils;

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { emitter } from '@windy/picker';
const { emitter } = W.picker;

// transformCode (empty import): import '@windy/http';
// transformCode: import windyFetch from '@windy/fetch';
const windyFetch = W.fetch;

// transformCode: import loc from '@windy/location';
const loc = W.location;

// transformCode: import geoloc from '@windy/geolocation';
const geoloc = W.geolocation;

// transformCode (empty import): import '@windy/products';
// transformCode: import * as singleclick from '@windy/singleclick';
const singleclick = W.singleclick;

// transformCode: import { t } from '@windy/trans';
const { t } = W.trans;

// transformCode: import { getLatLonInterpolator } from '@windy/interpolator';
const { getLatLonInterpolator } = W.interpolator;

// transformCode: import overlays from '@windy/overlays';
const overlays = W.overlays;

// transformCode: import * as format from '@windy/format';
const format = W.format;

// transformCode: import { cityLabels } from '@windy/cityLabels';
const { cityLabels } = W.cityLabels;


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
function set_style(node, key, value, important) {
	if (value == null) {
		node.style.removeProperty(key);
	} else {
		node.style.setProperty(key, value, '');
	}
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
				update$1(component.$$);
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
function update$1($$) {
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

// general each functions:

function ensure_array_like(array_like_or_iterator) {
	return array_like_or_iterator?.length !== undefined
		? array_like_or_iterator
		: Array.from(array_like_or_iterator);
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
function init$1(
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
    name: 'windy-plugin-da',
    version: '0.4.7',
    title: 'Multipicker',
    author: 'Rittels',
    routerPath: '/multipicker/:lat?/:lon?'};

const globalCss = `<style id='stylesheet-for-windy-plugin-da'>.onwindy-plugin-da #open-in-app{display:none}.onwindy-plugin-da.onwindy-plugin-da-info #search{display:none}.onwindy-plugin-da.onwindy-plugin-da-info #plugin-developer-mode{left:500px}#device-mobile .onwindy-plugin-da.onwindy-plugin-da-info #plugin-developer-mode,#device-tablet .onwindy-plugin-da.onwindy-plugin-da-info #plugin-developer-mode{display:none}#device-mobile .onwindy-plugin-da.onwindy-plugin-da-info #logo-wrapper,#device-tablet .onwindy-plugin-da.onwindy-plugin-da-info #logo-wrapper{display:none}#device-mobile .onwindy-plugin-da.onwindy-plugin-da-info .animated-windy-logo,#device-tablet .onwindy-plugin-da.onwindy-plugin-da-info .animated-windy-logo{animation:enter-and-stay 1.5s ease-in-out;display:block;opacity:1}#windy-plugin-da-info{display:none}.onwindy-plugin-da.onwindy-plugin-da-info #windy-plugin-da-info{display:block}#device-mobile .ondetail #windy-plugin-da-info,#device-mobile .onrplanner #windy-plugin-da-info,#device-mobile .onmenu #windy-plugin-da-info,#device-mobile .onstation #windy-plugin-da-info,#device-mobile .onairport #windy-plugin-da-info,#device-mobile .onwebcams-detail #windy-plugin-da-info,#device-mobile .onradiosonde #windy-plugin-da-info,#device-mobile .onexternal-plugins #windy-plugin-da-info,#device-tablet .ondetail #windy-plugin-da-info,#device-tablet .onrplanner #windy-plugin-da-info,#device-tablet .onmenu #windy-plugin-da-info,#device-tablet .onstation #windy-plugin-da-info,#device-tablet .onairport #windy-plugin-da-info,#device-tablet .onwebcams-detail #windy-plugin-da-info,#device-tablet .onradiosonde #windy-plugin-da-info,#device-tablet .onexternal-plugins #windy-plugin-da-info{padding-top:0px !important;padding-bottom:0px !important;max-height:0px !important;overflow:hidden !important}#device-mobile #windy-plugin-da-info,#device-tablet #windy-plugin-da-info{right:8px;top:calc(4px + env(safe-area-inset-top));width:auto;background-color:#404040ff}#device-mobile #windy-plugin-da-info .closing-x,#device-tablet #windy-plugin-da-info .closing-x{top:0px;right:0px;margin:5px;font-size:20px}#windy-plugin-da-info .hidden{display:none}@media only screen and (min-width:calc(450px + 20px)){#device-tablet #windy-plugin-da-info{width:450px}}.add-scroll-bar{overflow-y:scroll}.add-scroll-bar::-webkit-scrollbar{width:8px;height:8px}.add-scroll-bar::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.5)}.add-scroll-bar::-webkit-scrollbar-track{background:0 0}#device-mobile #plugin-windy-plugin-da,#device-tablet #plugin-windy-plugin-da{pointer-events:initial}[data-plugin="rhbottom"].hidden{display:none}[data-plugin="rhpane-top"].hidden{display:none}#search.hidden{display:none}</style>`;
let globalCssNode;
function insertGlobalCss(){
    if(!document.querySelector("#stylesheet-for-windy-plugin-da")){
        document.head.insertAdjacentHTML('beforeend', globalCss);
        globalCssNode = document.querySelector("#stylesheet-for-windy-plugin-da");
    }
}
function removeGlobalCss(){
    if(globalCssNode){
        globalCssNode.remove();
    }
}

function addPickerCtrl(marker) {

    const dragFxs = [], openFxs = [], closeFxs = [];

    Object.assign(marker, { dragFxs, openFxs, closeFxs });

    let pdr, pdl, rightDivAct, leftDivAct;
    let leftPlugins = [], rightPlugins = [];

    const checkIfMustClose = () => {
        if (dragFxs.length == 0 && openFxs.length == 0 && leftPlugins.length == 0 && rightPlugins.length == 0) {
            console.log("custom marker no longer needed and closing automatically");
            marker.destroyMarker();
        }
    };

    marker.onDrag = (cbf, interv) => {
        if (dragFxs.find(f => f.cbf == cbf)) return;
        let transformedCbf = e => {
            let latLon = e.latlng || marker._latlng || null;
            if (latLon) latLon.lon = latLon.lng;
            latLon.source = 'custom-picker';
            cbf(latLon);
        };
        let throttledCbf = throttle(transformedCbf, interv);
        let debouncedCbf = debounce(transformedCbf, interv);
        dragFxs.push({
            cbf,
            throttledCbf,
            debouncedCbf
        });
        marker.on("drag", throttledCbf);
        marker.on("dragend", debouncedCbf);
    };

    marker.offDrag = (cbf) => {
        let fxIx = dragFxs.findIndex(f => f.cbf == cbf);
        if (fxIx == -1) return;
        marker.off("drag", dragFxs[fxIx].throttledCbf);
        marker.off("dragend", dragFxs[fxIx].debouncedCbf);
        dragFxs.splice(fxIx, 1);
        checkIfMustClose();
    };

    // I am not sure if these are useful,  will also be managed by picker eventer,  then with source: 'custom-picker'

    marker.onOpen = (cbf) => {
        if (openFxs.find(f => f.cbf == cbf)) return;
        //should receive latLon;
        let transformedCbf = e => {
            let latLon = (e.lat !== undefined && e.lon !== undefined) ? e : marker._latlng || null;
            if (latLon) latLon.lon = latLon.lng;
            latLon.source = 'custom-picker';
            cbf(latLon);
        };
        openFxs.push({
            cbf,
            transformedCbf
        });
        // will be opened by openMarker in picker
    };

    marker.offOpen = (cbf) => {
        let fxIx = openFxs.findIndex(f => f.cbf == cbf);
        if (fxIx > -1) openFxs.splice(fxIx, 1);
        checkIfMustClose();
    };

    marker.onClose = (cbf) => {
        if (closeFxs.find(f => f.cbf == cbf)) return;
        closeFxs.push({ cbf });
    };

    marker.offClose = (cbf) => {
        let fxIx = closeFxs.findIndex(f => f.cbf == cbf);
        if (fxIx > -1) closeFxs.splice(fxIx, 1);
    };

    function addContent(html, el) {
        if (html) {
            let show = true;
            if (html.nodeName == 'DIV') {
                if (html.innerHTML) {
                    for (; el.firstChild;) el.firstChild.remove();
                    el.appendChild(html);
                } else show = false;
            } else el.innerHTML = html;
            if (show) el.classList.add('show');
        } else {
            el.classList.remove('show');
        }
    }

    marker.fillRightDiv = (html) => {
        pdr = $$1("#picker-div-right");
        if (!pdr) return;
        addContent(html, pdr);
    };

    marker.fillLeftDiv = (html, pickerBckgCol = false) => {
        pdl = $$1("#picker-div-left");
        if (!pdl) return;
        if (pickerBckgCol) pdl.style.backgroundColor = 'rgba(68,65,65,0.84)';
        else pdl.style.backgroundColor = 'transparent';
        addContent(html, pdl);
    };

    function checkLeftDiv() {
        if (leftDivAct !== leftPlugins[0]) {
            pdl?.classList.remove("show");
        }
        leftDivAct = leftPlugins[0];
    }
    function checkRightDiv() {
        if (rightDivAct !== rightPlugins[0]) {
            pdr?.classList.remove("show");
        }
        rightDivAct = rightPlugins[0];
    }

    marker.addLeftPlugin = (plugin) => {
        leftPlugins = leftPlugins.filter(p => p !== plugin);
        leftPlugins.unshift(plugin);
        checkLeftDiv();
    };

    marker.getLeftPlugin = () => leftDivAct;

    marker.remLeftPlugin = plugin => {
        if (leftPlugins.length == 0) return;  //just ignore if already empty,  plugin will be closed if drag is removed
        leftPlugins = leftPlugins.filter(p => p !== plugin);
        checkLeftDiv();
        checkIfMustClose();
    };

    marker.addRightPlugin = plugin => {
        rightPlugins = rightPlugins.filter(p => p !== plugin);
        rightPlugins.unshift(plugin);
        checkRightDiv();
    };

    marker.getRightPlugin = () => rightPlugins[0];

    marker.remRightPlugin = plugin => {
        if (rightPlugins.length == 0) return;
        rightPlugins = rightPlugins.filter(p => p !== plugin);
        checkRightDiv();
        checkIfMustClose();
    };
}

const pickerCss = `<style id='stylesheet-for-custom-picker'>.fg-white{color:white}.fg-yellow{color:#fff3e1}.bg-transparent{background:#404040c7}.bg-orange{background:#d49500}.boxshadow{box-shadow:0 0 4px 0 black}.textshadow{text-shadow:0px 0px 4px black}.noshadow{text-shadow:none}.custom-picker{transition:.3s opacity 0s;-webkit-transition:.3s opacity 0s;font-size:11px;letter-spacing:1px;animation:fadein-full 1s;opacity:0;outline-style:none}.custom-picker:focus{outline:none}.custom-picker.open{opacity:1}.onsearch .custom-picker{opacity:0}.custom-picker .closing-x{display:none}.custom-picker .picker-lines{position:relative;border-left:2px solid #404040c7;height:125px;cursor:move}.custom-picker .picker-lines::after{display:block;position:absolute;left:-5px;top:120.5px;background-color:white;width:8px;height:8px;border-radius:4px;content:""}.custom-picker .picker-lines::before{display:block;position:absolute;content:"";left:-10px;right:0;width:20px;height:140px}#device-mobile .custom-picker .picker-lines::before{left:-15px;width:30px}#device-tablet .custom-picker .picker-lines::before{left:-15px;width:30px}.custom-picker .picker-content{position:absolute;left:2px;top:0;cursor:move;white-space:nowrap;min-height:22px;color:white;background:#404040c7;border-top-right-radius:10px;border-bottom-right-radius:10px}.custom-picker .picker-content .p-title{color:#fff3e1;text-shadow:0px 0px 4px black;position:absolute;top:-18px;left:0}.custom-picker .picker-content a{color:white}.custom-picker .picker-content>span{display:inline-block;padding:0 30px 0 10px}.custom-picker .picker-content>span big{display:block;font-size:18px}.custom-picker .picker-content i{font-style:inherit;color:#e4d5bd;font-size:.8em;margin-left:10px}.custom-picker .picker-content i .iconfont{font-size:10px;margin-left:-0.5em;width:1em;height:1em;display:inline-block;text-align:center;margin-right:.5em;text-shadow:none}.custom-picker .picker-content .picker-link,.custom-picker .picker-content .picker-close-button{transition:.3s opacity 0s;-webkit-transition:.3s opacity 0s;cursor:pointer;display:block;position:absolute}.custom-picker .picker-content .picker-close-button{border:10px solid transparent;background-clip:padding-box;left:calc(100% + 8px);top:-10px}.custom-picker .picker-content .picker-close-button::before{display:block;font-size:18px;width:1em;height:1em;border-radius:.3em;border:0;background:#404040c7}.custom-picker .picker-content .picker-link{font-size:25px;left:100%;width:1em;height:1em;border-radius:.3em;margin-left:-0.7em;bottom:0;background:#d49500;box-shadow:0 0 4px 0 black}.custom-picker .picker-content .picker-latlon{position:absolute;left:10px;margin-top:10px;top:100%;color:#fff3e1;text-shadow:0px 0px 4px black;cursor:pointer}.custom-picker .picker-content .picker-link:hover{opacity:1}.custom-picker .picker-content [data-ref="content"]{display:table-cell}.custom-picker .elevation{font-size:8px;color:#fff3e1;margin-bottom:3px;margin-left:6px}.custom-picker .picker-drag-me{visibility:visible;transition:visibility 0s linear .5s,opacity .5s linear;position:absolute;bottom:5px;font-size:10px;color:#dedede;left:-5px;white-space:nowrap;transform-origin:left bottom;transform:rotate(-90deg);-webkit-transform-origin:left bottom;-webkit-transform:rotate(-90deg)}.custom-picker .picker-drag-me:before{position:relative;font-size:16px;left:-3px;top:-3px;content:"'"}.ondetail .picker .picker-link{display:none}#picker-div-right{display:none;white-space:nowrap;padding:4px;font-size:12px;line-height:1.1;padding-right:20px}#picker-div-right span{padding:0px}#picker-div-right.show{display:block}#picker-div-left{display:none;position:absolute;right:calc(100% + 2px);top:0px;white-space:nowrap;padding:4px;font-size:12px;line-height:1.1;background-color:transparent;border-radius:8px 0px 0px 8px;margin-right:1px}#picker-div-left span{padding:0px}#picker-div-left.show{display:block}#device-tablet .onpicker.onpicker-mobile #picker-dot,#device-mobile .onpicker.onpicker-mobile #picker-dot{opacity:.2 !important}</style>`;
let pickerCssNode;
function insertPickerCss(){
    if(!document.querySelector("#stylesheet-for-custom-picker")){
        document.head.insertAdjacentHTML('beforeend', pickerCss);
        pickerCssNode = document.querySelector("#stylesheet-for-custom-picker");
    }
}
function removePickerCss(){
    if(pickerCssNode){
        pickerCssNode.remove();
    }
}

// mostly copied and slightly simplified windy DESKTOP picker.  // I am not bothering with mobile for now.


/**
 * Leaflet marker with added methods
 */
let marker;

let formatDir,
    pickerContentEl,
    interpolateLatLon,
    displayLatLon,
    displayPickerElevation;

let clickHandlersAdded = false;

function checkIfMapCrossedAntiM() {
    const { lat, lng } = marker.getLatLng();
    const d = map.getCenter().lng - lng;
    if (d > 180) {
        marker.setLatLng([lat, lng + 360]);
        update();
    } else if (d < -180) {
        marker.setLatLng([lat, lng - 360]);
        update();
    }
}

/** return leaflet marker already made,  or initialize it and add custom methods
 * @returns
 *  The marker has the following methods:
 * - openMarker(latLon),  also open(latLon)
 * - removeMarker()
 * - getParams() : returns latLon with source:'custom-picker'
 * - destroyMarker() : Called internally when custom-picker is no longer used.  Detected with checkIfMustClose()
 * - onDrag(cbf,intv)
 * - offDrag(cbf)
 * - onOpen(cbf)
 * - offOpen(cbf)
 * - onClose(cbf)
 * - offClose(cbf)
 * - fillLeftDiv(string | html div element, pickerBckgCol = false )
 * - fillRightDiv(string | html)
 * - addLeftPlugin(plugin-name)
 * - remLeftPlugin(plugin-name)
 * - getLeftPlugin(): returns plugin-name
 * - same for RightPlugin
 */
function getPickerMarker() {
    if (plugins["custom-picker-for-windy-plugins"]) {
        return plugins["custom-picker-for-windy-plugins"];
    } else {
        // create picker

        insertPickerCss();

        let html = `<div class="picker-lines noselect"></div>
        <div class="picker-content noselect">
            <span data-ref="content"></span>
            <div class="elevation hide-on-picker-drag" data-ref="elevation"></div>
           
            <a class="picker-link iconfont tooltip-down hide-on-picker-drag" data-do="detail" data-tooltip="${t.D_FCST}"
                >?</a
            >
            <a
                class="picker-close-button hide-on-picker-drag"
                
                data-icon=""
            ></a>

            <div id="picker-div-left">left</div>
            <div id="picker-div-right">right</div>

        </div>`;

        const icon = new L.DivIcon({
            className: "custom-picker open",
            html,
            iconSize: [0, 125],
            iconAnchor: [0, 125],
        });

        marker = new L.Marker([0, 0], {
            icon: icon,
            draggable: true,
            zIndexOffset: 800,
        })
            .on("dragstart", dragstart)
            .on("drag", throttledUpdate)
            .on("dragend", dragend);

        plugins["custom-picker-for-windy-plugins"] = marker;

        // add methods to picker marker

        marker.openMarker = (latLon) => {
            latLon.source = "custom-picker";

            if (!latLon.lat && latLon.params) {
                // then it was opened by W.broadcast.fire("rqstOpen")
                latLon.lat = latLon.params.lat;
                latLon.lon = latLon.params.lon;
            }

            const emitMessage = map.hasLayer(marker)
                ? "pickerMoved"
                : "pickerOpened";

            marker.setLatLng([latLon.lat, latLon.lon || latLon.lng]);

            // if already on  map,  not repeated by Leaflet
            marker.addTo(map);

            marker.isOpen = true;
            displayLatLon = store.get("latlon");
            displayPickerElevation = store.get("showPickerElevation");

            // cannot add clickhandlres until marker has been added to the map the 1st time.
            if (!clickHandlersAdded) {
                $$1(".picker-close-button", $$1(".custom-picker")).addEventListener(
                    "click",
                    marker.removeMarker,
                );

                $$1(".picker-content", $$1(".custom-picker")).addEventListener(
                    "click",
                    (e) => {
                        e.stopPropagation();
                        if (e.target.dataset.do == "detail") {
                            bcast.emit(
                                "rqstOpen",
                                "detail",
                                marker.getParams(),
                            );
                            marker.removeMarker();
                            return;
                        }
                        if (displayLatLon) {
                            let latLon = marker.getParams();
                            if (
                                latLon &&
                                e.target.id == "coords-to-clipboard"
                            ) {
                                let txt = `${normalizeLatLon(latLon.lat)}, ${normalizeLatLon(latLon.lon)}`;
                                copy2clipboard(txt);
                                console.log("Copied to clipboard", txt);
                            }
                        }
                    },
                );
                clickHandlersAdded = true;
            }

            pickerContentEl = $$1('[data-ref="content"]', $$1(".custom-picker"));

            updateInterFun();
            onMetricChanged$1();
            addElevation();
            //getValuesAndRender();

            // add listeners.
            bcast.on("redrawFinished", updateInterFun);
            bcast.on("metricChanged", onMetricChanged$1);
            store.on("product", invalidateInterFun);
            store.on("latlon", onLatLonChange);
            store.on("showPickerElevation", onShowPickerElevation);

            map.on("drag", checkIfMapCrossedAntiM);

            marker.openFxs?.forEach((f) => f.cbf(latLon));

            document.body.classList.add("onpicker"); // should be onpicker-custom??

            // do this last
            emitter.emit(emitMessage, latLon);
        };

        marker.open = marker.openMarker;

        marker.removeMarker = (e) => {
            if (!map.hasLayer(marker)) return; // already removed

            let latLon = marker.getParams();
            e?.stopPropagation();
            marker?.remove();

            emitter.emit("pickerClosed", latLon);

            // add listeners.
            bcast.off("redrawFinished", updateInterFun);
            bcast.off("metricChanged", onMetricChanged$1);
            store.off("product", invalidateInterFun);
            store.off("latlon", onLatLonChange);
            store.off("showPickerElevation", onShowPickerElevation);
            map.off("drag", checkIfMapCrossedAntiM);
            marker.isOpen = false;
            clickHandlersAdded = false;
            setPickerLocation(null);

            document.body.classList.remove("onpicker"); // should be onpicker-custom??

            marker.closeFxs?.forEach((f) => f.cbf(latLon));
        };

        marker.getParams = () => {
            if (!marker.isOpen) return null;
            const latLng = marker.getLatLng().wrap(); // wrap here, used to broadcast picker coords
            return {
                lat: latLng.lat,
                lon: latLng.lng,
                source: "custom-picker",
            };
        };

        /** remove picker marker,  destroy marker object and remove the css
         * This is called internally,  when no listeners attached to picker and the
         * left and rightPlugins arrays are empty
         */
        marker.destroyMarker = () => {
            if (marker?.isOpen) marker.removeMarker();
            marker = null;
            plugins["custom-picker-for-windy-plugins"] = null;
            clickHandlersAdded = false;
            removePickerCss();
        };

        addPickerCtrl(marker);

        return marker;
    }
}

function addElevation() {
    let el = $$1('[data-ref="elevation"]', $$1(".custom-picker"));
    if (!el) return;
    if (!displayPickerElevation) {
        el.innerHTML = "";
        return;
    }
    let coords = marker.getLatLng();
    if (coords) {
        W.http
            .get(`services/elevation/${coords.lat}/${coords.lng}`)
            .then(({ data }) => {
                if (el)
                    el.innerHTML = `${data}m, ${Math.round(data * 3.28084)}ft`;
            });
    }
}

function onMetricChanged$1() {
    formatDir = format.getDirFunction();
    update();
}

function onLatLonChange(d) {
    displayLatLon = d;
    getValuesAndRender();
}

function onShowPickerElevation(d) {
    displayPickerElevation = d;
    addElevation();
}

function createHTML(values, coords) {
    const overlay = store.get("overlay");
    let text = overlays[overlay].createPickerHTML(values, formatDir);

    if (displayLatLon && coords) {
        const crds = format.DD2DMS(
            coords.lat,
            wrapLn(coords.lon || coords.lng),
        );
        text += `<a class="picker-latlon" id="coords-to-clipboard" data-tooltip="${t.COPY_TO_C}">${crds}</a>`;
    }
    return text;
}

function render(values, coords) {
    if (Array.isArray(values)) {
        pickerContentEl.innerHTML = createHTML(values, coords);
    }
    // NaN no data value
    else {
        pickerContentEl.innerHTML = "";
    }
}

function wrapLn(ln) {
    return ln - Math.floor((ln + 180) / 360) * 360;
}

function setPickerLocation(coords) {
    let pickerLoc = coords
        ? { lat: coords.lat, lon: wrapLn(coords.lng) }
        : null;

    store.set("pickerLocation", pickerLoc);
}

function getValuesAndRender() {
    // this method is throttled and debounced, marker can be closed already, chech it for to be sure
    const coords = marker.getLatLng();
    interpolateLatLon({ lat: coords.lat, lon: coords.lng }).then((values) =>
        render(values, coords),
    );
    setPickerLocation(coords);
}

const throttledUpdate = throttle(getValuesAndRender, 300);
const debouncedUpdate = debounce(getValuesAndRender, 150);

/** actually really debounced update */
function update() {
    // when staying at any point, we want to show the most up-to-date value, so debounce
    debouncedUpdate();
}

function getInterpolator() {
    invalidateInterFun();
    return new Promise((resolve, rej) => {
        // in mobile,  if mobile picker is open,  getInterpolator inside the mobile picker does nothing,  unless within a setTimeout.
        // this is due to a windy bug
        setTimeout(() => {
            getLatLonInterpolator().then((interFun) => {
                interpolateLatLon = interFun;
                resolve();
            }, 10);
        }, 0);
    });
}

function updateInterFun() {
    //console.log("update interfun called");
    getInterpolator().then(() => update());
}

function invalidateInterFun() {
    interpolateLatLon = () => null;
    update();
}

function dragstart() {
    document.body.classList.add("picker-dragging");
    $$1('[data-ref="elevation"]', $$1(".custom-picker")).innerHTML = " ";
}

function dragend() {
    document.body.classList.remove("picker-dragging");
    update();
    addElevation();
    emitter.emit("pickerMoved", marker.getParams());
}

const { abs: abs$1, trunc: trunc$1, round: round$1 } = Math;

let coords = {
    dms: {},
    dm: {},
    d: {},
};

let myloc = geoloc.getMyLatestPos() || { lat: 0, lon: 0 };

let coordSign = {
    N: { val: 1, el: null, selected: myloc.lat >= 0 },
    S: { val: -1, el: null, selected: myloc.lat < 0 },
    E: { val: 1, el: null, selected: myloc.lon >= 0 },
    W: { val: -1, el: null, selected: myloc.lon < 0 },
};

/** returns array of [d,m,s] */
function convertCoords(v, type) {
    if (type == 'd') return [round$1(v * 1e7) / 1e7];
    let d = trunc$1(v);
    let m = Math.round(1e8 * (v % 1) * 60) / 1e8;
    if (type == 'dm') {
        return [d, round$1(m * 1000) / 1000];
    }
    let mi = trunc$1(m);
    let s = Math.round(1e8 * (m % 1) * 60) / 1e8;
    return [d, mi, round$1(s * 10) / 10];
}

/** accepts array of [dms] */
function convertCoords2Dec([d, m, s], type) {
    return type == 'd' ? d : type == 'dm' ? d + m / 60 : d + m / 60 + s / 3600;
}

for (let p in coords) {
    coords[p] = { lt: [], ln: [] };
    for (let c of p) {
        coords[p].lt.push({ val: 0, el: null });
        coords[p].ln.push({ val: 0, el: null });
    }
    coords[p].f = ar => convertCoords2Dec(ar, p);
    coords[p].f2 = v => convertCoords(v, p);
}

function changeSign(e) {
    let v = e.target ? e.target.innerHTML.trim() : e;
    let desel = v == 'N' ? 'S' : v == 'S' ? 'N' : v == 'E' ? 'W' : 'E';
    coordSign[v].el.classList.add('selected');
    coordSign[v].selected = true;
    coordSign[desel].el.classList.remove('selected');
    coordSign[desel].selected = false;
}

function fillFields(ltln, decVal) {
    for (let p in coords) {
        let ar = coords[p].f2(decVal);
        ar.forEach((e, i) => {
            let c = coords[p][ltln][i];
            c.val = e;
            c.el.value = e;
        });
    }
}

// also validate
function handleCoordsInput(e) {
    let el = e.target;
    let type = el.dataset.ref.slice(2, -1);
    let ltln = el.dataset.ref.slice(0, 2);
    let n = +el.dataset.ref.slice(-1);

    let { value } = el;

    // validate
    if (e.data == '.') {
        if (n < type.length - 1) {
            //only allow dec for last field
            el.value = value.slice(0, -1);
            return;
        }
        if (value.slice(-2) == '..') el.value = value.slice(0, -1); // ignore ..
        return;
    }
    if (isNaN(value)) {
        value = value.slice(0, -1);
        if (isNaN(value)) {
            el.value = '';
            return;
        }
    }
    if (type == 'dms' && n == 2 && value.length > 4) {
        el.value = value = value.slice(0, 4);
    } else if (type == 'dm' && n == 1 && value.length > 6) {
        el.value = value = value.slice(0, 6);
    } else if (type == 'd' && ('' + value).length > 10) {
        el.value = value = value.slice(0, 10);
    }

    value = +value;
    if (n > 0 && value >= 60) {
        el.value = el.value.slice(0, -1);
        return;
    }
    if (n > 0 && value < 0) {
        el.value = '';
        return;
    }

    coords[type][ltln][n].val = value;
    let ar = coords[type][ltln].map(e => e.val || 0);
    let decVal = coords[type].f(ar);
    if ((decVal > 180 && ltln == 'ln') || (decVal > 90 && ltln == 'lt')) {
        el.value = el.value.slice(0, -1);
        coords[type][ltln][n].val = +el.value;
        return;
    }

    fillFields(ltln, decVal);
}

function placePicker(pickerT) {
    let lat = coords.d.lt[0].val;
    let lon = coords.d.ln[0].val;
    if (coordSign.S.selected) lat *= -1;
    if (coordSign.W.selected) lon *= -1;

    map.panTo({ lat, lng: lon });

    pickerT.openMarker({ lat, lon });
}

function coordsToFields(latlon) {
    let lat, lon;
    if (Array.isArray(latlon)) [lat, lon] = latlon;
    else ({ lat, lon } = latlon);
    fillFields('lt', abs$1(lat));
    fillFields('ln', abs$1(lon));
    changeSign(lat > 0 ? 'N' : 'S');
    changeSign(lon > 0 ? 'E' : 'W');
}

function parse(s) {
    s = s.trim().toUpperCase();
    let lat, lng;
    let lata, lnga;
    let mns = s.match(/[N|S]/);
    let mew = s.match(/[E|W]/);
    let NS, EW;
    if (mns && mew) {
        //   N12 12 44 E22 33 44   or   W34 34 34 S34 34 34
        let NSi, EWi;
        NS = mns[0] == 'N' ? 'N' : 'S';
        NSi = mns.index;
        EW = mew[0] == 'E' ? 'E' : 'W';
        EWi = mew.index;

        let middle, end, lat, lng;
        if (NSi < 1 || NS > s.length - 2) {
            middle = EWi;
            end = NSi;
        } else {
            middle = NSi;
            end = EWi;
        }
        let s1 = s.slice(0, middle).replace(end, '');
        let s2 = s.slice(middle).replace(end, '');
        if (NSi < EWi) {
            (lat = s1), (lng = s2);
        } else {
            (lat = s2), (lng = s1);
        }
        lata = lat.match(/[\d|\.]+/g);
        lnga = lng.match(/[\d|\.]+/g);
        return [lata, NS, lnga, EW];
    } else {
        //look for comma
        let a = s.split(',');
        if (a.length == 2) {
            // 23 34 35, 34 34 34
            lat = a[0];
            lng = a[1];
        } else {
            let ixs = [...s]
                .map((ch, i) => (ch === '-' || ch === '+' ? { i, ch } : null))
                .filter(i => i);

            if (ixs.length > 1 || (ixs.length == 1 && ixs[0].i > 0)) {
                // +23 24 4 -22 34 34
                let middle = ixs.length == 1 ? ixs[0].i : ixs[1].i;
                if (middle) {
                    //  34 34 34 +/- 34 34 34
                    lat = s.slice(0, middle);
                    lng = s.slice(middle);
                }
            } else {
                // 34 35 35 35 35 23 (fails if not even number of groups.)
                let arrAll = s.match(/[\d|\.]+/g);
                if (arrAll == null) return;
                if (arrAll.length % 2 == 0) {
                    lata = arrAll.slice(0, arrAll.length / 2);
                    lnga = arrAll.slice(arrAll.length / 2);
                    NS = s[0] == '-' ? 'S' : 'N'; // there may be a minus at the start.
                    EW = 'E';
                    return [lata, NS, lnga, EW];
                }
            }
        }
        if (lat && lng) {
            lata = lat.match(/[\d|\.]+/g);
            lnga = lng.match(/[\d|\.]+/g);
            NS = lat.includes('-') ? 'S' : 'N';
            EW = lng.includes('-') ? 'W' : 'E';
            return [lata, NS, lnga, EW];
        }
    }
}

function stringToLatLon(s) {
    let parsed = parse(s);
    
    if (!parsed || parsed.some(p => p == null)) return 'invalid';

    const ar2val = ar => {
        let v = +ar[0];
        if (ar[1] !== undefined) v += +ar[1] / 60;
        if (ar[2] !== undefined) v += +ar[2] / 3600;
        return v;
    };
    return [
        ar2val(parsed[0]) * (parsed[1] == 'N' ? 1 : -1),
        ar2val(parsed[2]) * (parsed[3] == 'E' ? 1 : -1),
    ];
}

const { log: log$1 } = console;

let pickerT$1;

let tabId = null, // will get a value when mounted
    pickerByOtherTab = false,
    channel;

let TO;
let params = ['timestamp', 'map', 'level', 'overlay', 'product'];
let postParamsFuns = {};

let otherTab = {};

function setView(c, z) {
    map.setView(c, z);
}

let throttledSW = throttle(setView, 50);

function initSyncTabs() {
    if (tabId == null) tabId = Math.round(Math.random() * 1000000000); // do not reassign tab number,  only if cloased completely.
    pickerT$1 = getPickerMarker();
    for (let p of params) {
        otherTab[p] = false;
    }

    channel = new BroadcastChannel('channel');
    channel.onmessage = e => {
        if (e.data.tabId == tabId) return;
        for (let p of params) {
            if (e.data[p] !== undefined && settings['sync' + p]) {
                otherTab[p] = true;
                clearTimeout(TO);
                TO = setTimeout(() => (otherTab[p] = false), 500);
                if (p == 'map') {
                    throttledSW(e.data.map.center, e.data.map.zoom);
                } else {
                    store.set(p, e.data[p]);
                }
            }
        }
        if (settings.syncPickers) {
            if (e.data.coords !== undefined) {
                pickerByOtherTab = true;
                let { coords } = e.data;
                coords.otherTab = true;
                pickerT$1.openMarker(coords);
                setTimeout(() => (pickerByOtherTab = false), 500);
            }
            if (e.data.data !== undefined) {
                let data = JSON.parse(e.data.data);
                makePickerTextAndFill(data.vals);
                fillCoordsFields(data.coords);
            }
        }
    };
}

function postParams(p) {
    //log("post params", p)
    if (!settings['sync' + p] || otherTab[p]) return;
    if (p == 'map') {
        let zoom = map.getZoom();
        let center = map.getCenter();
        channel.postMessage({ tabId, map: { zoom, center } });
    } else channel.postMessage({ tabId, [p]: store.get(p) });
}
params.forEach(p => (postParamsFuns[p] = postParams.bind(null, p)));

function postPicker(coords) {
    // for now,  only post if custom-picker is moved.   This is important for tablet when mobile picker can trigger pickerMoved
    if (coords.source !== 'custom-picker') return;
    if (pickerByOtherTab) return;
    channel.postMessage({ tabId, coords });
}

function postData(data) {
    if (pickerByOtherTab || !settings.syncPickers) return;
    channel.postMessage({ tabId, data });
}

function toggleSync(p, sync) {
    if (tabId == null) return;
    settings['sync' + p] = sync;
    log$1(postParamsFuns[p], p);
    if (p == 'map') map[sync ? 'on' : 'off']('move', postParamsFuns[p]);
    else store[sync ? 'on' : 'off'](p, postParamsFuns[p]);
}

function toggleSyncPickers(syncPickers) {
    if (tabId == null) return;
    settings.syncPickers = syncPickers;
    if (syncPickers) {
        pickerT$1.onDrag(postPicker);
        emitter.on('pickerOpened', postPicker);
        emitter.on('pickerMoved', postPicker);
    } else {
        pickerByOtherTab = false;
        pickerT$1.offDrag(postPicker);
        emitter.off('pickerOpened', postPicker);
        emitter.off('pickerMoved', postPicker);
    }
}

function cleanupSync() {
    channel.close();
    params.forEach(p => toggleSync(p, false));
    toggleSyncPickers(false);
    tabId = null;
}

let inited = false;

function initOther() {
    inited = true;
}

function toggleHideMenu(hideMenu) {
    if (!inited) return;
    settings.hideMenu = hideMenu;
    if (hideMenu) {
        $$1('[data-plugin="rhbottom"]').classList.add('hidden');
        $$1('[data-plugin="rhpane-top"]').classList.add('hidden');
        $$1('#search').classList.add('hidden');
    } else {
        $$1('[data-plugin="rhbottom"]').classList.remove('hidden');
        $$1('[data-plugin="rhpane-top"]').classList.remove('hidden');
        $$1('#search').classList.remove('hidden');
    }
}

function toggleHideLabels(hideLabels) {
   
    if (!inited) return;
    settings.hideLabels = hideLabels;
    if (hideLabels) {
        if (map.hasLayer(cityLabels)) cityLabels.remove();
    } else {
        cityLabels.addTo(map); // doesnt matter if added more than once
    }
}

function cleanupOther() {
    toggleHideLabels(false);
    toggleHideMenu(false);
    inited = false; // not sure if needed,  but may be reopened later,  then has to be reinited.
}

const { name } = config;
const { $, getRefs } = utils;

const { log } = console;
const { round, pow, atan, sqrt, abs, trunc, sign, exp } = Math;

const ft2m = 0.3048;

let thisPlugin, refs, node;

let hasHooks;
let pickerT;

let settings = {
    syncmap: false,
    synctimestamp: false,
    syncoverlay: false,
    synclevel: false,
    syncmodel: false,
    syncPickers: false,
    hideLabels: false,
    hideMenus: false,
};

const allParameters = [
    'temp',
    'dewpoint',
    'precip',
    'convPrecip',
    'wind',
    'windGust',
    'cape',
    'ptype',
    'lclouds',
    'mclouds',
    'hclouds',
    'rh',
    'pressure',
    'cbase',
    'visibility',
    'weatherWarnings',
];
let parameters = allParameters;

let levels = [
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
    '300h',
    '200h',
    '150h',
];

let loggerTO;

let bathyReqTime;

let wxdata;
let lastpos;

const K = -273.15;

let ts = Date.now();

let vals = [
    { metric: 'altitude', txt: 'Elev' },
    { metric: 'altitude', txt: 'Depth' }, //will be made meters
    { metric: 'altitude', txt: 'PA', menu: 'Pressure Alt' },
    { metric: 'altitude', txt: 'DA', menu: 'Density Alt' },
    { metric: 'altitude', txt: 'DA_dp', menu: 'DA corrected for DP' },
    { metric: 'pressure', txt: 'QNH' },
    { metric: 'temp', txt: 'Temp' },
    { metric: 'temp', txt: 'Dew Point' },
    { metric: 'temp', txt: 'Wet Bulb', menu: 'Wet Bulb (Stull formula)' },
    { metric: 'temp', txt: '&Delta;T', menu: '&Delta;T = Temp - Wet Bulb' },
    { metric: 'temp', txt: 'Apparent T', menu: 'Apparent T (Steadman)' },
    { metric: 'rh', txt: 'Humidity' },
    { metric: 'rain', txt: 'Rain' },
    { metric: 'rain', txt: 'Convective rain' },
    { metric: 'altitude', txt: 'Cloudbase' },
    // { metric: '', txt: 'Wx code: ' },
    { metric: 'wind', txt: 'Wind' },
    { metric: 'wind', txt: 'Gust' },
    { metric: '', txt: `DDD°MM'SS.S"` },
    { metric: '', txt: `DDD°MM.MMM'` },
    { metric: '', txt: `DDD.DDDDD°` },
];

//  only have to add a parameter to vals,  the number does not have to specified for store etc
let nVals = vals.length;

function logMessage(msg) {
    const device = rootScope.device;
    if (!store.get('consent')) return; // store.get('consent') sometimes returns null and not an object
    if (!store.get('consent').analytics) return;
    fetch(
        `https://www.flymap.org.za/windy-logger/logger.htm?name=${name}&message=${msg}&device=${device}`,
        { cache: 'no-store' },
    ).then(console.log);
}

function init(plgn) {
    thisPlugin = plgn;

    node = document.getElementById('plugin-' + thisPlugin.ident);

    ({ refs } = getRefs(node));

    // important to close picker
    bcast.fire('rqstClose', 'picker');

    //??? should I open my picker if windy picker was open

    pickerT = getPickerMarker();

    // todo move this to svelte later

    for (let rows = refs.choose.children, i = 0; i < rows.length; i++) {
        $('.left', rows[i]).classList[getChoices('left')[i] == 0 ? 'add' : 'remove'](
            'checkbox--off',
        );
        $('.right', rows[i]).classList[getChoices('right')[i] == 0 ? 'add' : 'remove'](
            'checkbox--off',
        );
    }
    refs.choose.addEventListener('click', onChoose);

    refs.togglePickerElevation.addEventListener('click', e => {
        refs.togglePickerElevation.classList.toggle('checkbox--off');
        store.set(
            'showPickerElevation',
            !refs.togglePickerElevation.classList.contains('checkbox--off'),
        );
    });
    refs.togglePickerElevation.classList[store.get('showPickerElevation') ? 'remove' : 'add'](
        'checkbox--off',
    );
    refs.togglePickerCoordinates.addEventListener('click', e => {
        refs.togglePickerCoordinates.classList.toggle('checkbox--off');
        store.set('latlon', !refs.togglePickerCoordinates.classList.contains('checkbox--off'));
    });
    refs.togglePickerCoordinates.classList[store.get('latlon') ? 'remove' : 'add']('checkbox--off');

    let myloc = geoloc.getMyLatestPos();
    if (myloc) coordsToFields(myloc);

    let headings = (+store.get('plugin-da-sections')).toString(2).padStart(5, '0');
    node.querySelectorAll('.toggle-section').forEach((e, i) =>
        e.classList[headings[i] == '1' ? 'add' : 'remove']('off'),
    );

    if (hasHooks) return;

    // log message
    let devMode = loc.getURL().includes('windy.com/dev');
    logMessage(devMode ? 'open_dev' : 'open_user');
    if (!devMode) loggerTO = setTimeout(logMessage, 1000 * 60 * 3, '3min');
    //

    // click stuff
    singleclick.singleclick.on(name, pickerT.openMarker);
    bcast.on('pluginOpened', onPluginOpened);
    bcast.on('pluginClosed', onPluginClosed);

    insertGlobalCss();

    pickerT.onDrag(fetchData, 200);
    emitter.on('pickerOpened', fetchData);
    emitter.on('pickerMoved', pickerMoved);

    store.on('timestamp', setTs);
    store.on('product', setProd);
    setProd();
    bcast.on('metricChanged', onMetricChanged);

    // neeeded???
    thisPlugin.closeCompletely = closeCompletely;

    hasHooks = true;
}

const closeCompletely = function () {
    console.log('DA close completely');

    clearTimeout(loggerTO);

    cleanupOther();
    cleanupSync();

    removeGlobalCss();

    pickerT.offDrag(fetchData);
    emitter.off('pickerOpened', fetchData);
    emitter.off('pickerMoved', pickerMoved);
    pickerT.remLeftPlugin(name);
    pickerT.remRightPlugin(name);

    bcast.off('metricChanged', onMetricChanged);
    store.off('timestamp', setTs);
    store.off('product', setProd);

    // click stuff
    singleclick.release(name, 'high');
    singleclick.singleclick.off(name, pickerT.openMarker);
    bcast.off('pluginOpened', onPluginOpened);
    bcast.off('pluginClosed', onPluginClosed);
    bcast.fire('rqstClose', name);

    // other plugins will try to defocus this plugin.
    delete thisPlugin.focus;
    delete thisPlugin.defocus;

    pickerT = null; // in case plugin re-opened
    hasHooks = false;
};

function onPluginOpened(p) {
    // other external plugins do not get priority back,  when later reopened,  like better sounding.
    if (W.plugins[p].listenToSingleclick && W.plugins[p].singleclickPriority == 'high') {
        singleclick.register(p, 'high');
    }
}
function onPluginClosed(p) {
    // if the plugin closed has high singleclickpriority,  it returns single click to default picker,
    // so instead register this plugin as priority high
    if (p !== name && W.plugins[p].singleclickPriority == 'high') {
        console.log('on plugin closed:', p, '  This plugin gets priority:', name);
        singleclick.register(name, 'high');
    }
}

store.insert('plugin-da-selected-vals-left', {
    def: parseInt('000011100011'.padEnd(nVals, '0'), 2),
    allowed: v => v >= 0 && v < pow(2, nVals),
    save: true,
});
store.insert('plugin-da-selected-vals-right', {
    def: parseInt('1111'.padEnd(nVals, '0'), 2),
    allowed: v => v >= 0 && v < pow(2, nVals),
    save: true,
});
store.insert('plugin-da-sections', {
    def: parseInt('11000', 2),
    allowed: v => v >= 0 && v < pow(2, 5),
    save: true,
});

function getChoices(side) {
    let sv = store.get('plugin-da-selected-vals-' + side);
    let choices = sv.toString(2).padStart(nVals, '0').split('').map(Number);
    return choices;
}

function isChoiceSelected(txt) {
    let ix = vals.findIndex(e => e.txt == txt);
    return getChoices('left')[ix] == 1 || getChoices('right')[ix] == 1;
}

function pickerMoved(e) {
    if (e.source == 'picker') return; // only react on custom-picker
    //if (pickerT.getActivePlugin() != name) return;
    //elevfnd = datafnd = true;
    setTimeout(fetchData, 50, e);
}

function onMetricChanged() {
    let c = pickerT.getParams();
    if (c) {
        fetchData(c);
    }
}

function setTs(t) {
    ts = t;
    let c = pickerT.getParams();
    if (c) {
        fetchData(c);
    }
}

function setProd(e) {
    parameters = allParameters;
    if (lastpos) fetchData(lastpos);
}

function readChoices(lastClick, side) {
    let otherSide = side == 'left' ? 'right' : 'left';

    let els = {
        left: [...refs.choose.children].map((e, i) => $('.left', e)),
        right: [...refs.choose.children].map(e => $('.right', e)),
    };

    let choices = {};
    for (let p in els) {
        choices[p] = els[p].map(e => !e.classList.contains('checkbox--off'));
    }

    if (choices[side][lastClick] && choices[otherSide][lastClick]) {
        els[otherSide][lastClick].classList.add('checkbox--off');
        choices[otherSide][lastClick] = false;
    }

    for (let p in choices) {
        if (choices[p].filter(e => e).length > 5) {
            let i;
            for (
                i = choices[p].length - 1;
                i > 0 && (choices[p][i] == false || i == lastClick);
                i--
            );
            choices[p][i] = false;
            els[p][i].classList.add('checkbox--off');
        }
        store.set('plugin-da-selected-vals-' + p, parseInt(choices[p].map(Number).join(''), 2));
    }
}

function onChoose(e) {
    let tg = e.target;
    let ix, side;
    if (tg.classList.contains('checkbox')) {
        tg.classList.toggle('checkbox--off');
        ix = [...refs.choose.children].findIndex(e => e.contains(tg));
        side = tg.classList.contains('left') ? 'left' : 'right';
    }
    readChoices(ix, side);
    calculate();
}

function makePickerTextAndFill(vals) {
    let pickerDivs = { ldiv: '', rdiv: '' };

    vals.forEach(({ metric, txt, v }, i) => {
        let div;
        if (getChoices('left')[i]) div = 'ldiv';
        else if (getChoices('right')[i]) div = 'rdiv';
        else return;

        if (div) {
            if (typeof v == 'string') {
                //if depth not yet avail == ""

                if (txt == 'Depth') v = v.padEnd(6, '\u00A0');
                if (txt.includes('DDD')) pickerDivs[div] += v;  // dont show the coordinate format,  not needed.
                else pickerDivs[div] += `${txt}:  ${v}`;
            } else {
                let windDir;
                if (txt == 'Wind') {
                    // v is object, of windDir and wind
                    windDir = v.windDir;
                    v = v.wind;
                }
                let m = store.get('metric_' + metric);
                if (txt == 'Depth') m = 'm'; // if undersea,  use meter
                let conversion =
                    m == 'ft' ? e => round(e / ft2m) : W.metrics[metric].conv[m].conversion;
                let valTxt = `${round(10 * conversion(v)) / 10}${m}`;
                if (txt == 'Depth') valTxt = valTxt.padEnd(6, '\u00A0');
                pickerDivs[div] += `${txt}: ${valTxt}`;
                if (txt.includes('Wind')) pickerDivs[div] += `, ${windDir}°`;
            }
            pickerDivs[div] += '<br>';
        }
    });
    if (pickerT.getLeftPlugin() == name) pickerT.fillLeftDiv(pickerDivs.ldiv, true);
    if (pickerT.getRightPlugin() == name) pickerT.fillRightDiv(pickerDivs.rdiv);
    return pickerDivs;
}

/** if showPickerCoordsSelected */
function fillCoordsFields(c) {
    let showPickerCoords = !refs.coordsPicker.classList.contains('checkbox--off');
    if (showPickerCoords) coordsToFields(c);
}

function calculate() {
    if (!wxdata) return;

    let {
        pos: { lat, lon },
        elevation: elev,
    } = wxdata;

    let elevFt = elev / ft2m;

    let lata = abs(lat),
        lati = trunc(lata),
        latm = abs(lata % 1) * 60,
        latmi = trunc(latm),
        lats = abs(latm % 1) * 60,
        NS = sign(lat) == 1 ? 'N' : 'S';
    let lona = abs(lon),
        loni = trunc(lona),
        lonm = abs(lona % 1) * 60,
        lonmi = trunc(lonm),
        lons = abs(lonm % 1) * 60,
        EW = sign(lon) == 1 ? 'E' : 'W';

    let d = wxdata;

    let ix = 0;
    for (let i = 0; i < d.ts.length; i++) {
        if (d.ts[i] > ts) {
            if (i == 0) break;
            else {
                ix = (d.ts[i] - ts) / (d.ts[i] - d.ts[i - 1]) < 0.5 ? i : i - 1;
                break;
            }
        }
    }

    const valid = (d, p) => d[p] && d[p][ix] !== null;
    let p = 'wind_u-surface',
        p2 = 'wind_v-surface';
    let wind = valid(d, p) ? utils.vec2size(d[p][ix], d[p2][ix]) : 'No wind data';
    let windDir = valid(d, p) ? utils.vec2dir(d[p][ix], d[p2][ix]) : 'No windDir data';
    p = 'gust-surface';
    let gust = valid(d, p) ? d[p][ix] : 'No gust data';
    let rainDuration = d['past3hprecip-surface'] === undefined ? 1 : 3;
    p = `past${rainDuration}hprecip-surface`;
    let rain = valid(d, p) ? d[p][ix] * 1000 : 'No rain data';
    p = `past${rainDuration}hconvprecip-surface`;
    let convRain = valid(d, p) ? d[p][ix] * 1000 : 'No convective rain data';
    p = 'cbase-surface';
    let cbase = !valid(d, p) ? 'No cbase data' : d[p][ix] == null ? 'No cloud' : d[p][ix];
    p = 'rh-surface';
    let rh = valid(d, p) ? d[p][ix] : 'No rh data';
    p = 'pressure-surface';
    let pressure = valid(d, p) ? d[p][ix] : 'No pressure data';
    p = 'dewpoint-surface';
    let dewPoint = valid(d, p) ? d[p][ix] : 'No dewPoint data';
    p = 'temp-surface';
    let temp = valid(d, p) ? d[p][ix] : 'No temp data';
    p = 'weatherwarnings-surface';
    valid(d, p) ? d[p][ix] : 'No Wx warnings';

    /** pressureC in hPa */
    let pressureC = round(pressure) / 100;
    let tempC = round((temp + K) * 10) / 10;
    let dewPC = round((dewPoint + K) * 10) / 10;

    let da_corr_dp = dewPC * 20;
    let pa = elevFt + 27 * (1013 - pressureC);
    let isa = 15 - (1.98 * pa) / 1000;
    let da = pa + 118.8 * (tempC - isa);
    let da_dp = da + da_corr_dp;

    // Stull formula
    let wetBulb =
        tempC * atan(0.151977 * sqrt(rh + 8.313659)) +
        atan(tempC + rh) -
        atan(rh - 1.676331) +
        0.00391838 * pow(rh, 1.5) * atan(0.023101 * rh) -
        4.686035 -
        K; // temps in K,   converted later

    let deltaT = temp - wetBulb - K;

    // Steadman formula:
    // vapour pressure e (hPa)
    // e = (RH/100) * 6.105 * exp(17.27*T / (237.7 + T))
    const e_hPa = (rh / 100) * 6.105 * exp((17.27 * tempC) / (237.7 + tempC));
    // Steadman apparent temperature (°C)
    // AT = T + 0.33e - 0.70v - 4.00
    const apparentT = tempC + 0.33 * e_hPa - 0.7 * wind - 4.0 - K; // temps in K,   converted later

    vals.forEach(e => {
        // prettier-ignore
        switch (e.txt) {
                case 'Elev':               e.v = elev;                  break;
                case 'Depth':              e.v = "";                    break; 
                case 'PA':                 e.v = pa*ft2m;               break;
                case 'DA':                 e.v = da*ft2m;               break;
                case 'DA_dp':              e.v = da_dp*ft2m;            break;
                case 'QNH':                e.v = pressure;              break;
                case 'Temp':               e.v = temp;                  break;
                case 'Dew Point':          e.v = dewPoint;              break;
                case 'Wet Bulb':           e.v = wetBulb;               break;
                case '&Delta;T':           e.v = deltaT;                break;
                case 'Apparent T':         e.v = apparentT;             break;
                case 'Humidity':           e.v = rh;                    break;
                case 'Rain':               e.v = rain;                  break;
                case 'Convective rain':    e.v = convRain;              break;
                case 'Cloudbase':          e.v = cbase;                 break;
                case 'Wind':               e.v = {wind, windDir};       break;
                case 'Gust':               e.v = gust;                  break;
                case `DDD°MM'SS.S"`:       e.v = `${lati}°${latmi}'${lats.toFixed(1)}"${NS} ${loni}°${lonmi}'${lons.toFixed(1)}"${EW}`;     break; 
                case `DDD°MM.MMM'`:        e.v = `${lati}°${latm.toFixed(3)}'${NS} ${loni}°${lonm.toFixed(3)}'${EW}`;                       break;  
                case `DDD.DDDDD°`:         e.v = `${lata.toFixed(5)}°${NS} ${lona.toFixed(5)}°${EW}`;                                       break;   
            }
    });

    let data = { vals, coords: { lat, lon } };
    postData(JSON.stringify(data));
    makePickerTextAndFill(vals);
    if (elev == 0 && isChoiceSelected('Depth')) getBathymetry({ lat, lon });
}

function getBathymetry(c) {
    bathyReqTime = Date.now();
    let thisReqTime = bathyReqTime;
    let url = `https://www.flymap.co.za/srtm30/elev.php?lat=${c.lat}&lng=${c.lng || c.lon}`;

    fetch(url, {
        method: 'GET',
    })
        .then(r => r.json())
        .then(r => {
            if (bathyReqTime > thisReqTime) return; // waiting for more recent Req,  prevent flickering
            let pickerPos = {
                lat: pickerT._latlng.lat,
                lon: pickerT._latlng.lng || pickerT._latlng.lon,
            };
            if (abs(c.lat - pickerPos.lat < 0.1 && abs(c.lon - pickerPos.lon) < 0.1)) {
                vals.find(e => e.txt == 'Depth').v = r[0];
                let data = { vals, coords: pickerPos };
                postData(JSON.stringify(data));
                makePickerTextAndFill(vals);
            }
        })
        .catch(er => {
            log('err', er);
            log('DEPTH NOT FOUND,  use 0');
        });
}

function fetchData(c) {
    if (c.otherTab) {
        return;
    }
    if (c.source == 'picker') return; // only react on custom-picker

    lastpos = c;
    //  c.model = prod;

    c.interpolate = true;
    c.step = 1;

    let product = store.get('product');
    if (product == 'topoMap') product = 'ecmwf';
    c.model = product;

    wxdata = { pos: c };

    Promise.all([
        //windyFetch.getPointForecastData(product, c).catch(e => log(e)),
        windyFetch.getElevation(c.lat, c.lng || c.lon),
        fetch('https://api.windy.com/api/point-forecast/v2', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${W.store.get('userToken')}`,
            },
            body: JSON.stringify({
                parameters,
                lat: c.lat,
                lon: c.lon,
                model: product,
                levels: [levels[0]],
                key: 'RddPLnCXRuZ3s3Kb5J5G3QnTMToRNxnd',
                step: c.step,
            }),
        })
            .then(response => response.json())
            .then(d => {
                if (
                    d.error == 'Bad Request' &&
                    d.message[0].includes('Invalid parameters provided')
                ) {
                    parameters = d.message[0].match(/\[(.*)\]/)[1].split(/\s*,\s*/);
                    fetchData(c);
                    return null;
                }
                return d;
            }),
    ]).then(async ([data1, data2]) => {
        if (data2 == null) {
            log('error with point forecast api,  get correct parameters');
            return;
        }
        wxdata.elevation = data1.data;

        //not using modelElevation at the moment
        /*
        if (data1) {
            wxdata.elevation = data1.data.header.elevation;
            wxdata.modelElevation = data1.data.header.elevation;
        } else {
            log('error with getPointForecastData,  elev not avail');
            let elev = await windyFetch.getElevation(c.lat, c.lng || c.lon);
            wxdata.elevation = elev.data;
        }
        */
        for (let d in data2) {
            wxdata[d] = data2[d];
        }

        //setTimeout(() => (datafnd = true), 150);
        calculate();
    });
    //}
    fillCoordsFields(c);
}

/**
 * @params el: sensitive element
 * @params onDrag: cbf when dragged,  receives:  hor pixel pos in parent, ver pixel pos in parent, and the original position of the parent of the sens element
 * @params onDragEnd:  cbf when drag ended.
 **/
function addDrag(el, onDrag, onDragEnd = () => {}) {
    let topMargin = parseInt(getComputedStyle(el)['margin-top']);
    let leftMargin = parseInt(getComputedStyle(el)['margin-left']);
    let top, topOffs, left, leftOffs;
    let initialParentPos;
    let mouseDown = false;
    const handleStart = e => {
        e.preventDefault();
        e.stopPropagation();
        top = el.offsetTop - topMargin;
        left = el.offsetLeft - leftMargin;
        let pos = e.targetTouches ? e.targetTouches[0] : e;
        topOffs = top - pos.pageY;
        leftOffs = left - pos.pageX;
        let { offsetTop: pTop, offsetLeft: pLeft, offsetWidth: pWidth, offsetHeight: pHeight } = el.parentElement;
        initialParentPos = { pTop, pLeft, pWidth, pHeight };
        mouseDown = true;
    };
    const handleEnd = e => {
        mouseDown = false;
        document.removeEventListener('mouseup', handleEnd);
        document.removeEventListener('mousemove', handleMove);
        let pos =
            e.targetTouches && e.targetTouches.length ? e.targetTouches[0] : e.changedTouches && e.changedTouches.length ? e.changedTouches[0] : e;

        onDragEnd(leftOffs + pos.pageX, topOffs + pos.pageY, initialParentPos);
    };
    const handleCancel = e => {
        //console.log('cancel', e);
        onDragEnd();
    };
    /** provides to onDrag fx:  pix moved hor, pix moved ver, original pos of parent of el */
    const handleMove = e => {
        if (!mouseDown) return;
        let pos = e.targetTouches ? e.targetTouches[0] : e;
        onDrag(leftOffs + pos.pageX, topOffs + pos.pageY, initialParentPos);
        //el.style.top = topOffs + pos.pageY + 'px';
    };
    el.addEventListener('touchstart', handleStart);
    el.addEventListener('touchend', handleEnd);
    el.addEventListener('touchcancel', handleCancel);
    el.addEventListener('touchmove', handleMove);

    el.addEventListener('mousedown', e => {
        handleStart(e);
        document.addEventListener('mouseup', handleEnd);
        document.addEventListener('mousemove', handleMove);
    });
}

/** shows the main box
 * @param {i} name:  is windy-plugin-xxx
 */
function showInfo(name) {
    let bdy = document.body;
    const msg = name => {
        const el = $$1(`#${name}-info`);
        if (!el) return;
        const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = el;
        return { left, top, width, height, name };
    };

    if (bdy.classList.contains(`on${name}-info`)) {
        bcast.fire('infoWinClosed', msg(name)); //bcast BEFORE removed
        bdy.classList.remove(`on${name}-info`);
    } else {
        bdy.classList.forEach(c => {
            let m = c.match(/onwindy-plugin-.*-info/);
            if (m) {
                bcast.fire('infoWinClosed', msg(m[0].replace('_info', ''))); //bcast BEFORE removed
                bdy.classList.remove(m[0]);
            }
        });
        bdy.classList.add(`on${name}-info`);
        bcast.fire('infoWinOpened', msg(name));
    }
}

function makeBottomRightHandle(el, div, callback) {
    const { id } = div;
    const name = id.replace('-info', '');
    addDrag(el, (x, y, pp) => {
        if (y + pp.pTop > window.innerHeight - 1) y = window.innerHeight - 1 - pp.pTop;
        if (x + pp.pLeft > window.innerWidth - 1) x = window.innerWidth - 1 - pp.pLeft;
        /** current left edge  */
        let cl = div.offsetLeft;
        /** current top edge */
        let ct = div.offsetTop;

        let t = pp.pTop + y - 75;
        if (t > ct) t = ct;
        if (t < 1) {
            t = 1;
            y = 76 - pp.pTop;
        }
        let h = y + (pp.pTop - ct);

        let l = pp.pLeft + x - 75;
        if (l > cl) l = cl;
        if (l < 1) {
            l = 1;
            x = 76 - pp.pLeft;
        }
        let w = x + (pp.pLeft - cl);

        div.style.height = h + 'px';
        div.style.width = w + 'px';
        div.style.left = l + 'px';
        div.style.top = t + 'px';

        div.classList.remove('narrow', 'medium', 'wide');
        div.classList.add(w < 200 ? 'narrow' : w < 380 ? 'medium' : 'wide');

        bcast.fire('infoWinResized', { left: l, top: t, width: w, height: h, id, name });
    });
}

function makeTopLeftHandle(el, div, callback) {
    const { id } = div;
    const name = id.replace('-info', '');
    addDrag(el, (x, y, pp) => {
        /** current right edge */
        let cr = div.offsetLeft + div.offsetWidth;
        /** current bottom edge */
        let cb = div.offsetTop + div.offsetHeight;
        let l = pp.pLeft + x,
            t = pp.pTop + y;
        if (l < 1) l = 1;
        if (t < 1) t = 1;
        let r = l + 75,
            b = t + 75;
        if (r > window.innerWidth) {
            r = window.innerWidth - 1;
            l = r - 75;
        }
        if (b > window.innerHeight) {
            b = window.innerHeight - 1;
            t = b - 75;
        }
        if (r < cr) r = cr;
        if (b < cb) b = cb;
        let w = r - l,
            h = b - t;
        div.style.left = l + 'px';
        div.style.top = t + 'px';
        div.style.width = w + 'px';
        div.style.height = h + 'px';

        div.classList.remove('narrow', 'medium', 'wide');
        div.classList.add(w < 200 ? 'narrow' : w < 380 ? 'medium' : 'wide');

        bcast.fire('infoWinResized', { left: l, top: t, width: w, height: h, id, name });
    });
}

function getWrapDiv() {
    let wrapDiv = document.getElementById('ext-plugin-info-wrapper');
    if (!wrapDiv) {
        wrapDiv = document.createElement('div');
        wrapDiv.id = 'ext-plugin-info-wrapper';
        document.body.appendChild(wrapDiv);
    }
    return wrapDiv;
}

/** this does not belong with infoWinUtils, but should be temporary.
 * It places the embedded plugin in small when tablet is used
 * */
function embedForTablet(thisPlugin) {
    let node = $$1('#plugin-' + thisPlugin.ident);
    //console.log('node', node);
    //console.log('is', isTablet, thisPlugin.pane);
    if (isTablet && (thisPlugin.pane == 'embedded' || thisPlugin.pane == 'small-bottom-bottom')) {
        node.classList.remove('fg-white', 'bg-transparent-blur', 'rounded-box');
        node.classList.add('plugin-mobile-bottom-small');
        document.querySelector('[data-plugin="bottom-below-controls-mobile"]').appendChild(node);
        node.style.width = 'auto';
        node.style.margin = '0px';
        thisPlugin.pane = 'small-bottom-bottom';
    }
}

function toggleFullscreen() {
    let fs = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
    if (fs) closeFullscreen();
    else openFullscreen();
    return !fs;
}

function openFullscreen() {
    const e = document.documentElement;
    if (e.requestFullscreen) {
        e.requestFullscreen();
    } else if (e.webkitRequestFullscreen) {
        /* Safari */
        e.webkitRequestFullscreen();
    } else if (e.msRequestFullscreen) {
        /* IE11 */
        e.msRequestFullscreen();
    }
}

/* Close fullscreen */
function closeFullscreen() {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
        /* Safari */
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
        /* IE11 */
        document.msExitFullscreen();
    }
}

/* src/utils/Footer.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-1afl7hc", ".plugin__footer.svelte-1afl7hc.svelte-1afl7hc{position:relative;width:calc(100%-0.1em);font-size:0.8em;color:rgba(220, 220, 210);border-top:1px solid rgba(220, 220, 210, 0.3)}.plugin__footer.svelte-1afl7hc .bottom-row.svelte-1afl7hc{width:calc(100% - 20px);left:20px;position:relative;display:flex;flex-direction:row;flex-wrap:nowrap;justify-content:space-between;padding:0.2em 0.3em 0 0}.plugin__footer.svelte-1afl7hc .bottom-row a.svelte-1afl7hc,.plugin__footer.svelte-1afl7hc .bottom-row div.svelte-1afl7hc{margin:0.1em 0.2em 0.1em 0.2em;padding:0.1em 0.5em;border-radius:0.8em;text-align:center;align-items:center;flex-grow:5}.plugin__footer.svelte-1afl7hc .top-row.svelte-1afl7hc{position:relative;width:100%}.plugin__footer.svelte-1afl7hc .button.svelte-1afl7hc{background-color:rgba(0, 0, 0, 0.2);min-width:4em;flex-grow:1;color:rgba(220, 220, 210)}.plugin__footer.svelte-1afl7hc .button.menu-button.svelte-1afl7hc{font-size:1.2em;background-color:rgba(0, 0, 0, 0);min-width:auto;max-width:1.2em;position:absolute;bottom:-2px;left:-5px;padding:1px}.plugin__footer.footerClosed.svelte-1afl7hc.svelte-1afl7hc{border-top:0px}.plugin__footer.footerClosed.svelte-1afl7hc .rows.svelte-1afl7hc{display:none}.narrow{flex-wrap:wrap}.narrow .button.svelte-1afl7hc.svelte-1afl7hc{min-width:auto;margin-left:0.05em;margin-right:0.05em}");
}

// (10:8) {:else}
function create_else_block_1(ctx) {
	let t;

	return {
		c() {
			t = text("☰");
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

// (9:8) {#if footerOpen}
function create_if_block_5(ctx) {
	let t;

	return {
		c() {
			t = text("✖");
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

// (13:8) {#if topRow}
function create_if_block_4(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			attr(div, "class", "top-row svelte-1afl7hc");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			div.innerHTML = /*topRow*/ ctx[2];
		},
		p(ctx, dirty) {
			if (dirty & /*topRow*/ 4) div.innerHTML = /*topRow*/ ctx[2];		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (41:16) {#if infoWinWidth > 285}
function create_if_block_3(ctx) {
	let t;

	return {
		c() {
			t = text(" Buy me a Coffee!");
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

// (45:12) {#if infoWinWidth > 90}
function create_if_block_1(ctx) {
	let a;
	let t0_value = (/*infoWinWidth*/ ctx[3] > 285 ? 'Info' : 'i') + "";
	let t0;
	let a_href_value;
	let t1;
	let div;
	let mounted;
	let dispose;

	function select_block_type_1(ctx, dirty) {
		if (/*isFullscreen*/ ctx[4]) return create_if_block_2;
		return create_else_block;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			a = element("a");
			t0 = text(t0_value);
			t1 = space();
			div = element("div");
			if_block.c();
			attr(a, "class", "button svelte-1afl7hc");
			attr(a, "href", a_href_value = 'https://rittels-windy-plugins.github.io' + /*infoRouter*/ ctx[5]);
			attr(a, "target", "_blank");
			attr(div, "class", "button svelte-1afl7hc");
		},
		m(target, anchor) {
			insert(target, a, anchor);
			append(a, t0);
			insert(target, t1, anchor);
			insert(target, div, anchor);
			if_block.m(div, null);

			if (!mounted) {
				dispose = listen(div, "click", /*click_handler_1*/ ctx[8]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty & /*infoWinWidth*/ 8 && t0_value !== (t0_value = (/*infoWinWidth*/ ctx[3] > 285 ? 'Info' : 'i') + "")) set_data(t0, t0_value);

			if (dirty & /*infoRouter*/ 32 && a_href_value !== (a_href_value = 'https://rittels-windy-plugins.github.io' + /*infoRouter*/ ctx[5])) {
				attr(a, "href", a_href_value);
			}

			if (current_block_type !== (current_block_type = select_block_type_1(ctx))) {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div, null);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(a);
				detach(t1);
				detach(div);
			}

			if_block.d();
			mounted = false;
			dispose();
		}
	};
}

// (54:20) {:else}
function create_else_block(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "data-icon", "");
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

// (52:20) {#if isFullscreen}
function create_if_block_2(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "data-icon", "");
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

// (70:16) {#if infoWinWidth > 285}
function create_if_block$1(ctx) {
	let t;

	return {
		c() {
			t = text(" Plugins");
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

function create_fragment$1(ctx) {
	let div5;
	let div0;
	let t0;
	let div4;
	let t1;
	let div3;
	let div1;
	let t2_value = (/*infoWinWidth*/ ctx[3] < 520 ? 'version' : config.name) + "";
	let t2;
	let t3;
	let t4_value = config.version + "";
	let t4;
	let t5;

	let t6_value = (/*infoWinWidth*/ ctx[3] < 410
	? ''
	: ' by ' + config.author) + "";

	let t6;
	let t7;
	let a;
	let svg;
	let path;
	let t8;
	let t9;
	let t10;
	let div2;
	let span;
	let t11;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*footerOpen*/ ctx[0]) return create_if_block_5;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = /*topRow*/ ctx[2] && create_if_block_4(ctx);
	let if_block2 = /*infoWinWidth*/ ctx[3] > 285 && create_if_block_3();
	let if_block3 = /*infoWinWidth*/ ctx[3] > 90 && create_if_block_1(ctx);
	let if_block4 = /*infoWinWidth*/ ctx[3] > 285 && create_if_block$1();

	return {
		c() {
			div5 = element("div");
			div0 = element("div");
			if_block0.c();
			t0 = space();
			div4 = element("div");
			if (if_block1) if_block1.c();
			t1 = space();
			div3 = element("div");
			div1 = element("div");
			t2 = text(t2_value);
			t3 = space();
			t4 = text(t4_value);
			t5 = space();
			t6 = text(t6_value);
			t7 = space();
			a = element("a");
			svg = svg_element("svg");
			path = svg_element("path");
			t8 = space();
			if (if_block2) if_block2.c();
			t9 = space();
			if (if_block3) if_block3.c();
			t10 = space();
			div2 = element("div");
			span = element("span");
			t11 = space();
			if (if_block4) if_block4.c();
			attr(div0, "class", "button menu-button svelte-1afl7hc");
			attr(div1, "class", "svelte-1afl7hc");
			toggle_class(div1, "hidden", /*infoWinWidth*/ ctx[3] < 360);
			attr(path, "d", "m9.197 0-1.619 3.735h-2.407v3.359h.921l.943 5.975h-1.473l1.948 10.973 1.249-.015 1.256 7.973h11.891l.083-.531 1.172-7.443 1.188.015 1.943-10.973h-1.407l.937-5.975h1.011v-3.359h-2.557l-1.625-3.735zm.704 1.073h12.057l1.025 2.375h-14.115zm-3.666 3.73h19.525v1.228h-19.525zm.604 9.333h18.183l-1.568 8.823-7.536-.079-7.511.079z");
			attr(svg, "height", "13");
			attr(svg, "stroke", "white");
			attr(svg, "fill", "rgba(255,221,0,0.3)");
			attr(svg, "viewBox", "0 0 32 32");
			attr(svg, "width", "13");
			attr(svg, "xmlns", "http://www.w3.org/2000/svg");
			attr(a, "class", "button svelte-1afl7hc");
			attr(a, "href", "https://buymeacoffee.com/rittels");
			attr(a, "target", "_blank");
			toggle_class(a, "hidden", /*hideCoffee*/ ctx[6]);
			attr(span, "data-icon", "");
			attr(div2, "class", "button svelte-1afl7hc");
			attr(div3, "class", "bottom-row svelte-1afl7hc");
			attr(div4, "class", "rows svelte-1afl7hc");
			toggle_class(div4, "footerClosed", !/*footerOpen*/ ctx[0]);
			attr(div5, "class", "plugin__footer svelte-1afl7hc");
			toggle_class(div5, "narrow", /*infoWinWidth*/ ctx[3] < 200);
			toggle_class(div5, "footerClosed", !/*footerOpen*/ ctx[0]);
		},
		m(target, anchor) {
			insert(target, div5, anchor);
			append(div5, div0);
			if_block0.m(div0, null);
			append(div5, t0);
			append(div5, div4);
			if (if_block1) if_block1.m(div4, null);
			append(div4, t1);
			append(div4, div3);
			append(div3, div1);
			append(div1, t2);
			append(div1, t3);
			append(div1, t4);
			append(div1, t5);
			append(div1, t6);
			append(div3, t7);
			append(div3, a);
			append(a, svg);
			append(svg, path);
			append(a, t8);
			if (if_block2) if_block2.m(a, null);
			append(div3, t9);
			if (if_block3) if_block3.m(div3, null);
			append(div3, t10);
			append(div3, div2);
			append(div2, span);
			append(div2, t11);
			if (if_block4) if_block4.m(div2, null);

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*click_handler*/ ctx[7]),
					listen(div2, "click", /*click_handler_2*/ ctx[9])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (current_block_type !== (current_block_type = select_block_type(ctx))) {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(div0, null);
				}
			}

			if (/*topRow*/ ctx[2]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_4(ctx);
					if_block1.c();
					if_block1.m(div4, t1);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty & /*infoWinWidth*/ 8 && t2_value !== (t2_value = (/*infoWinWidth*/ ctx[3] < 520 ? 'version' : config.name) + "")) set_data(t2, t2_value);

			if (dirty & /*infoWinWidth*/ 8 && t6_value !== (t6_value = (/*infoWinWidth*/ ctx[3] < 410
			? ''
			: ' by ' + config.author) + "")) set_data(t6, t6_value);

			if (dirty & /*infoWinWidth*/ 8) {
				toggle_class(div1, "hidden", /*infoWinWidth*/ ctx[3] < 360);
			}

			if (/*infoWinWidth*/ ctx[3] > 285) {
				if (if_block2) ; else {
					if_block2 = create_if_block_3();
					if_block2.c();
					if_block2.m(a, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*infoWinWidth*/ ctx[3] > 90) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_1(ctx);
					if_block3.c();
					if_block3.m(div3, t10);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (/*infoWinWidth*/ ctx[3] > 285) {
				if (if_block4) ; else {
					if_block4 = create_if_block$1();
					if_block4.c();
					if_block4.m(div2, null);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}

			if (dirty & /*footerOpen*/ 1) {
				toggle_class(div4, "footerClosed", !/*footerOpen*/ ctx[0]);
			}

			if (dirty & /*infoWinWidth*/ 8) {
				toggle_class(div5, "narrow", /*infoWinWidth*/ ctx[3] < 200);
			}

			if (dirty & /*footerOpen*/ 1) {
				toggle_class(div5, "footerClosed", !/*footerOpen*/ ctx[0]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div5);
			}

			if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$1($$self, $$props, $$invalidate) {
	const { log } = console;
	let infoWinWidth, isFullscreen;
	let { footerOpen = true } = $$props;
	let hideCoffee = target !== 'index';
	log("HIDE COFFEE", hideCoffee, target);

	let { onFooterClick = () => {
		
	} } = $$props;

	let { topRow } = $$props;
	let infoRouter = config.routerPath.match(/\/([^\/]*)/);
	infoRouter = infoRouter ? '?' + infoRouter[1] : '';

	function onWinWidth(e) {
		if (config.name != e.name) return;
		$$invalidate(3, infoWinWidth = e.width);
	}

	onMount(() => {
		bcast.on('infoWinOpened', onWinWidth);
		bcast.on('infoWinResized', onWinWidth);
	});

	onDestroy(() => {
		bcast.off('infoWinOpened', onWinWidth);
		bcast.off('infoWinResized', onWinWidth);
	});

	const click_handler = () => {
		$$invalidate(0, footerOpen = !footerOpen);
		onFooterClick(footerOpen);
	};

	const click_handler_1 = () => $$invalidate(4, isFullscreen = toggleFullscreen());

	const click_handler_2 = () => {
		bcast.fire('rqstOpen', 'external-plugins');

		if (rootScope.isMobileOrTablet) {
			// rather close the infowindow if plugin gallery is opened,  else becomes confusing,  when you open something else,  and it is still here.
			document.body.classList.remove(`on${config.name}-info`);
		}
	};

	$$self.$$set = $$props => {
		if ('footerOpen' in $$props) $$invalidate(0, footerOpen = $$props.footerOpen);
		if ('onFooterClick' in $$props) $$invalidate(1, onFooterClick = $$props.onFooterClick);
		if ('topRow' in $$props) $$invalidate(2, topRow = $$props.topRow);
	};

	return [
		footerOpen,
		onFooterClick,
		topRow,
		infoWinWidth,
		isFullscreen,
		infoRouter,
		hideCoffee,
		click_handler,
		click_handler_1,
		click_handler_2
	];
}

class Footer extends SvelteComponent {
	constructor(options) {
		super();

		init$1(
			this,
			options,
			instance$1,
			create_fragment$1,
			safe_not_equal,
			{
				footerOpen: 0,
				onFooterClick: 1,
				topRow: 2
			},
			add_css$1
		);
	}
}

/* src/da.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1pzrk4l", "#windy-plugin-da-info.svelte-1pzrk4l.svelte-1pzrk4l.svelte-1pzrk4l{box-sizing:border-box;position:fixed;top:8px;bottom:150px;left:8px;border-radius:10px;padding:5px 0px 4px 2px;width:350px;max-height:100vh;line-height:1;font-size:13px;transition:max-height 0.5s ease-out}#windy-plugin-da-info.svelte-1pzrk4l .closing-x.svelte-1pzrk4l.svelte-1pzrk4l{display:block;top:-10px;right:-15px;margin:5px;font-size:30px}#windy-plugin-da-info.svelte-1pzrk4l .corner-handle.svelte-1pzrk4l.svelte-1pzrk4l{box-sizing:border-box;position:absolute;top:100%;left:100%;z-index:10;margin-top:-23px;margin-left:-23px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-da-info.svelte-1pzrk4l .corner-handle.svelte-1pzrk4l.svelte-1pzrk4l::before{box-sizing:border-box;position:absolute;top:5px;left:5px;border-right:5px solid rgba(230, 230, 230, 0.5);border-bottom:5px solid rgba(230, 230, 230, 0.5);border-bottom-right-radius:10px;width:20px;height:20px;background-color:transparent;content:' '}#windy-plugin-da-info.svelte-1pzrk4l .corner-handle-top.svelte-1pzrk4l.svelte-1pzrk4l{box-sizing:border-box;position:absolute;top:0%;left:0%;z-index:10;margin-top:-17px;margin-left:-17px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-da-info.svelte-1pzrk4l .corner-handle-top.svelte-1pzrk4l.svelte-1pzrk4l::before{box-sizing:border-box;position:absolute;right:5px;bottom:5px;border-top:5px solid rgba(230, 230, 230, 0.5);border-top-left-radius:10px;border-left:5px solid rgba(230, 230, 230, 0.5);width:20px;height:20px;background-color:transparent;content:' '}.embed-window.svelte-1pzrk4l .checkbox.svelte-1pzrk4l.svelte-1pzrk4l{position:relative;top:0.1em}.embed-window.svelte-1pzrk4l .checkbox.svelte-1pzrk4l.svelte-1pzrk4l::before{margin-right:0px}.embed-window.svelte-1pzrk4l [data-ref='messageDiv'].svelte-1pzrk4l.svelte-1pzrk4l{margin-top:3px;font-size:0.8em}.embed-window.svelte-1pzrk4l .hidden.svelte-1pzrk4l.svelte-1pzrk4l{display:none}#windy-plugin-da-info.svelte-1pzrk4l .flex-container.svelte-1pzrk4l.svelte-1pzrk4l{height:100%}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .plugin__title.svelte-1pzrk4l.svelte-1pzrk4l{font-size:22px !important;padding:5px 0px 10px 5px;position:sticky;top:0px;margin-bottom:15px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable.svelte-1pzrk4l.svelte-1pzrk4l{display:flex;flex-direction:column;box-sizing:border-box;position:relative;width:100%;padding:0px 10px;overflow-x:hidden;flex-grow:1;overflow-y:scroll}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable table.svelte-1pzrk4l.svelte-1pzrk4l{margin:0.3em inherit}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable table td.svelte-1pzrk4l.svelte-1pzrk4l:nth-child(1),#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable table td.svelte-1pzrk4l.svelte-1pzrk4l:nth-child(2){width:40px;text-align:left}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .button.svelte-1pzrk4l.svelte-1pzrk4l{margin-top:4px;margin-bottom:0px;border-radius:5px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .sign-row.svelte-1pzrk4l.svelte-1pzrk4l{display:flex;justify-content:space-evenly;gap:3px;max-width:400px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .sign-row .NSEW.svelte-1pzrk4l.svelte-1pzrk4l{flex:1;border:1px solid rgba(255, 255, 255, 0.3);border-radius:3px;margin:3px 0;text-align:center;height:18px;line-height:16px;background-color:rgba(0, 0, 0, 0.2);cursor:pointer}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .sign-row .NSEW.selected.svelte-1pzrk4l.svelte-1pzrk4l{border-color:white}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .loc-row.svelte-1pzrk4l.svelte-1pzrk4l{display:flex;flex-wrap:wrap;width:100%;min-width:100px;justify-content:flex-start;gap:3px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .loc-row.svelte-1pzrk4l>div.svelte-1pzrk4l{flex:1;display:flex;min-width:100px;max-width:200px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .loc-row>div.svelte-1pzrk4l div.svelte-1pzrk4l{border:1px solid white;border-radius:3px;margin:3px 0}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .loc-row>div .field.svelte-1pzrk4l.svelte-1pzrk4l{flex:1;width:20px;background-color:rgba(0, 0, 0, 0.2);color:white;border-radius:0.25em;border-width:1px;margin:2px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable.svelte-1pzrk4l.svelte-1pzrk4l::-webkit-scrollbar{width:8px;height:8px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable.svelte-1pzrk4l.svelte-1pzrk4l::-webkit-scrollbar-thumb{background:rgba(128, 128, 128, 0.5)}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable.svelte-1pzrk4l.svelte-1pzrk4l::-webkit-scrollbar-track{background:0 0}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable [data-ref='choose'] .checkbox.svelte-1pzrk4l.svelte-1pzrk4l{display:block}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable [data-ref='coordsPicker'].svelte-1pzrk4l.svelte-1pzrk4l{padding-top:5px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .coordsTable.svelte-1pzrk4l.svelte-1pzrk4l{margin-bottom:5px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .loc-button.svelte-1pzrk4l.svelte-1pzrk4l{margin-left:0px;max-width:300px}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .toggle-section.svelte-1pzrk4l.svelte-1pzrk4l{font-size:1.2em;margin:0.5em 0}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .toggle-section.checkbox.svelte-1pzrk4l.svelte-1pzrk4l::before{content:'\\25B7\\00a0\\00a0';top:-0.1em;font-size:0.8em}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .toggle-section.checkbox.svelte-1pzrk4l+.svelte-1pzrk4l{display:none}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .toggle-section.checkbox.off.svelte-1pzrk4l.svelte-1pzrk4l::before{content:'\\25BD\\00a0\\00a0';top:-0.1em;font-size:0.8em}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .toggle-section.checkbox.off.svelte-1pzrk4l+.svelte-1pzrk4l{display:flex}#windy-plugin-da-info.svelte-1pzrk4l .flex-container .scrollable .section.svelte-1pzrk4l.svelte-1pzrk4l{margin:0.2em 0 0.2em 2em;display:flex;flex-direction:column}.embed-window.svelte-1pzrk4l .checkbox.svelte-1pzrk4l.svelte-1pzrk4l::before{margin-right:0px}.embed-window.svelte-1pzrk4l [data-ref='messageDiv'].svelte-1pzrk4l.svelte-1pzrk4l{margin-top:3px;font-size:0.8em}.embed-window.svelte-1pzrk4l .hidden.svelte-1pzrk4l.svelte-1pzrk4l{display:none}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[41] = list[i];
	child_ctx[42] = list;
	child_ctx[43] = i;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[44] = list[i];
	child_ctx[45] = list;
	child_ctx[46] = i;
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[47] = list[i];
	child_ctx[48] = list;
	child_ctx[49] = i;
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[50] = list[i];
	child_ctx[51] = list;
	child_ctx[52] = i;
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[53] = list[i];
	return child_ctx;
}

// (40:20) {#each vals as val}
function create_each_block_4(ctx) {
	let tr;
	let td0;
	let t0;
	let td1;
	let t1;
	let td2;
	let div2;
	let raw_value = (/*val*/ ctx[53].menu || /*val*/ ctx[53].txt) + "";
	let t2;

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			td0.innerHTML = `<div class="left checkbox svelte-1pzrk4l"></div>`;
			t0 = space();
			td1 = element("td");
			td1.innerHTML = `<div class="right checkbox svelte-1pzrk4l"></div>`;
			t1 = space();
			td2 = element("td");
			div2 = element("div");
			t2 = space();
			attr(td0, "class", "svelte-1pzrk4l");
			attr(td1, "class", "svelte-1pzrk4l");
			attr(div2, "class", "svelte-1pzrk4l");
			set_style(td2, "text-align", "left");
			attr(td2, "class", "svelte-1pzrk4l");
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(tr, t0);
			append(tr, td1);
			append(tr, t1);
			append(tr, td2);
			append(td2, div2);
			div2.innerHTML = raw_value;
			append(tr, t2);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(tr);
			}
		}
	};
}

// (56:20) {#each [...'NSEW'] as s}
function create_each_block_3(ctx) {
	let div;
	let s = /*s*/ ctx[50];
	let mounted;
	let dispose;
	const assign_div = () => /*div_binding*/ ctx[24](div, s);
	const unassign_div = () => /*div_binding*/ ctx[24](null, s);

	return {
		c() {
			div = element("div");
			div.textContent = `${/*s*/ ctx[50]} `;
			attr(div, "class", "NSEW svelte-1pzrk4l");
			toggle_class(div, "selected", /*svelteCoordSign*/ ctx[10][/*s*/ ctx[50]].selected);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			assign_div();

			if (!mounted) {
				dispose = listen(div, "click", changeSign);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (s !== /*s*/ ctx[50]) {
				unassign_div();
				s = /*s*/ ctx[50];
				assign_div();
			}

			if (dirty[0] & /*svelteCoordSign*/ 1024) {
				toggle_class(div, "selected", /*svelteCoordSign*/ ctx[10][/*s*/ ctx[50]].selected);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			unassign_div();
			mounted = false;
			dispose();
		}
	};
}

// (72:36) {#each coords[key][ltln] as field, i}
function create_each_block_2(ctx) {
	let input;
	let key = /*key*/ ctx[41];
	let ltln = /*ltln*/ ctx[44];
	let i = /*i*/ ctx[49];
	let mounted;
	let dispose;
	const assign_input = () => /*input_binding*/ ctx[25](input, key, ltln, i);
	const unassign_input = () => /*input_binding*/ ctx[25](null, key, ltln, i);

	return {
		c() {
			input = element("input");
			attr(input, "class", "field svelte-1pzrk4l");
			attr(input, "data-ref", /*ltln*/ ctx[44] + /*key*/ ctx[41] + /*i*/ ctx[49]);
			attr(input, "type", "text");
		},
		m(target, anchor) {
			insert(target, input, anchor);
			assign_input();

			if (!mounted) {
				dispose = [
					listen(input, "input", handleCoordsInput),
					listen(input, "keydown", stop_propagation(keydown_handler))
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (key !== /*key*/ ctx[41] || ltln !== /*ltln*/ ctx[44] || i !== /*i*/ ctx[49]) {
				unassign_input();
				key = /*key*/ ctx[41];
				ltln = /*ltln*/ ctx[44];
				i = /*i*/ ctx[49];
				assign_input();
			}
		},
		d(detaching) {
			if (detaching) {
				detach(input);
			}

			unassign_input();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (70:28) {#each ['lt', 'ln'] as ltln}
function create_each_block_1(ctx) {
	let div;
	let each_value_2 = ensure_array_like(coords[/*key*/ ctx[41]][/*ltln*/ ctx[44]]);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "svelte-1pzrk4l");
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
			if (dirty[0] & /*svelteCoords*/ 512) {
				each_value_2 = ensure_array_like(coords[/*key*/ ctx[41]][/*ltln*/ ctx[44]]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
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
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (68:20) {#each Object.keys(coords).sort((a, b) => b.length - a.length) as key}
function create_each_block(ctx) {
	let div;
	let t;
	let each_value_1 = ensure_array_like(['lt', 'ln']);
	let each_blocks = [];

	for (let i = 0; i < 2; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < 2; i += 1) {
				each_blocks[i].c();
			}

			t = space();
			attr(div, "class", "dms loc-row svelte-1pzrk4l");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			for (let i = 0; i < 2; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}

			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*svelteCoords*/ 512) {
				each_value_1 = ensure_array_like(['lt', 'ln']);
				let i;

				for (i = 0; i < 2; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, t);
					}
				}

				for (; i < 2; i += 1) {
					each_blocks[i].d(1);
				}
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

// (133:16) {#if rootScope.target == 'index'}
function create_if_block(ctx) {
	let div0;
	let t1;
	let div1;
	let t3;
	let div2;
	let t5;
	let div3;
	let t7;
	let div4;
	let t9;
	let div5;
	let t11;
	let div6;
	let mounted;
	let dispose;

	return {
		c() {
			div0 = element("div");
			div0.textContent = "Sync map positions";
			t1 = space();
			div1 = element("div");
			div1.textContent = "Sync timestamps";
			t3 = space();
			div2 = element("div");
			div2.textContent = "Sync levels";
			t5 = space();
			div3 = element("div");
			div3.textContent = "Sync overlays";
			t7 = space();
			div4 = element("div");
			div4.textContent = "Sync models";
			t9 = space();
			div5 = element("div");
			div5.textContent = "Sync pickers";
			t11 = space();
			div6 = element("div");
			div6.textContent = "Hide Menu and Search";
			attr(div0, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div0, "checkbox--off", !/*syncmap*/ ctx[0]);
			attr(div1, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div1, "checkbox--off", !/*synctimestamp*/ ctx[2]);
			attr(div2, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div2, "checkbox--off", !/*synclevel*/ ctx[3]);
			attr(div3, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div3, "checkbox--off", !/*syncoverlay*/ ctx[1]);
			attr(div4, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div4, "checkbox--off", !/*syncmodel*/ ctx[4]);
			attr(div5, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div5, "checkbox--off", !/*syncPickers*/ ctx[5]);
			attr(div6, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div6, "checkbox--off", !/*hideMenu*/ ctx[6]);
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, div1, anchor);
			insert(target, t3, anchor);
			insert(target, div2, anchor);
			insert(target, t5, anchor);
			insert(target, div3, anchor);
			insert(target, t7, anchor);
			insert(target, div4, anchor);
			insert(target, t9, anchor);
			insert(target, div5, anchor);
			insert(target, t11, anchor);
			insert(target, div6, anchor);

			if (!mounted) {
				dispose = [
					listen(div0, "click", /*click_handler_5*/ ctx[28]),
					listen(div1, "click", /*click_handler_6*/ ctx[29]),
					listen(div2, "click", /*click_handler_7*/ ctx[30]),
					listen(div3, "click", /*click_handler_8*/ ctx[31]),
					listen(div4, "click", /*click_handler_9*/ ctx[32]),
					listen(div5, "click", /*click_handler_10*/ ctx[33]),
					listen(div6, "click", /*click_handler_11*/ ctx[34])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*syncmap*/ 1) {
				toggle_class(div0, "checkbox--off", !/*syncmap*/ ctx[0]);
			}

			if (dirty[0] & /*synctimestamp*/ 4) {
				toggle_class(div1, "checkbox--off", !/*synctimestamp*/ ctx[2]);
			}

			if (dirty[0] & /*synclevel*/ 8) {
				toggle_class(div2, "checkbox--off", !/*synclevel*/ ctx[3]);
			}

			if (dirty[0] & /*syncoverlay*/ 2) {
				toggle_class(div3, "checkbox--off", !/*syncoverlay*/ ctx[1]);
			}

			if (dirty[0] & /*syncmodel*/ 16) {
				toggle_class(div4, "checkbox--off", !/*syncmodel*/ ctx[4]);
			}

			if (dirty[0] & /*syncPickers*/ 32) {
				toggle_class(div5, "checkbox--off", !/*syncPickers*/ ctx[5]);
			}

			if (dirty[0] & /*hideMenu*/ 64) {
				toggle_class(div6, "checkbox--off", !/*hideMenu*/ ctx[6]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(div1);
				detach(t3);
				detach(div2);
				detach(t5);
				detach(div3);
				detach(t7);
				detach(div4);
				detach(t9);
				detach(div5);
				detach(t11);
				detach(div6);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

function create_fragment(ctx) {
	let div1;
	let span0;
	let t0;
	let t1;
	let span1;
	let t3;
	let div0;
	let t4;
	let div26;
	let div2;
	let t5;
	let div3;
	let t6;
	let div4;
	let t7;
	let div25;
	let div5;
	let t9;
	let div24;
	let div6;
	let t11;
	let div7;
	let table0;
	let t14;
	let table1;
	let t15;
	let div8;
	let t17;
	let div14;
	let div9;
	let t18;
	let div10;
	let t19;
	let div11;
	let t21;
	let div12;
	let t23;
	let div13;
	let t25;
	let div15;
	let t27;
	let div18;
	let t31;
	let div19;
	let t33;
	let div21;
	let t34;
	let div20;
	let t36;
	let div22;
	let t38;
	let div23;
	let t40;
	let footer;
	let current;
	let mounted;
	let dispose;
	let each_value_4 = ensure_array_like(vals);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks_2[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	let each_value_3 = ensure_array_like([...'NSEW']);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks_1[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let each_value = ensure_array_like(Object.keys(coords).sort(func));
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	let if_block = rootScope.target == 'index' && create_if_block(ctx);
	footer = new Footer({ props: { onFooterClick: func_1 } });

	return {
		c() {
			div1 = element("div");
			span0 = element("span");
			t0 = text(" ");
			t1 = space();
			span1 = element("span");
			span1.textContent = "Show Multipicker settings";
			t3 = space();
			div0 = element("div");
			t4 = space();
			div26 = element("div");
			div2 = element("div");
			t5 = space();
			div3 = element("div");
			t6 = space();
			div4 = element("div");
			t7 = space();
			div25 = element("div");
			div5 = element("div");
			div5.textContent = "Multipicker";
			t9 = space();
			div24 = element("div");
			div6 = element("div");
			div6.textContent = "Choose what to display in the picker:";
			t11 = space();
			div7 = element("div");
			table0 = element("table");
			table0.innerHTML = `<tr><td class="svelte-1pzrk4l">Left</td><td class="svelte-1pzrk4l">Right</td><td class="svelte-1pzrk4l"></td></tr>`;
			t14 = space();
			table1 = element("table");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t15 = space();
			div8 = element("div");
			div8.textContent = "Select Location:";
			t17 = space();
			div14 = element("div");
			div9 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t18 = space();
			div10 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t19 = space();
			div11 = element("div");
			div11.textContent = "Place picker";
			t21 = space();
			div12 = element("div");
			div12.textContent = "Paste coordinates from clipboard";
			t23 = space();
			div13 = element("div");
			div13.textContent = "Show coords of the picker";
			t25 = space();
			div15 = element("div");
			div15.textContent = "Change Picker settings:";
			t27 = space();
			div18 = element("div");
			div18.innerHTML = `<div class="checkbox svelte-1pzrk4l" data-ref="togglePickerElevation">Show elevation in picker.</div> <div class="checkbox svelte-1pzrk4l" data-ref="togglePickerCoordinates">Show coordinates below picker.</div>`;
			t31 = space();
			div19 = element("div");
			div19.textContent = "Other settings:";
			t33 = space();
			div21 = element("div");
			if (if_block) if_block.c();
			t34 = space();
			div20 = element("div");
			div20.textContent = "Hide city labels";
			t36 = space();
			div22 = element("div");
			div22.textContent = "About:";
			t38 = space();
			div23 = element("div");
			div23.innerHTML = `<a href="https://rittels-windy-plugins.github.io?multipicker"><u>https://rittels-windy-plugins.github.io?multipicker</u></a>`;
			t40 = space();
			create_component(footer.$$.fragment);
			attr(span0, "class", "checkbox svelte-1pzrk4l");
			set_style(span0, "position", "relative");
			set_style(span0, "top", "0.1em");
			attr(span0, "data-tooltip", `Picker focuses on the ${/*title*/ ctx[15]} plugin.`);
			toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[8].isFocused);
			set_style(span1, "cursor", `pointer`);
			attr(div0, "data-ref", "messageDiv");
			attr(div0, "class", "hidden svelte-1pzrk4l");
			attr(div1, "class", "embed-window svelte-1pzrk4l");
			attr(div2, "class", "closing-x svelte-1pzrk4l");
			attr(div3, "data-ref", "cornerHandle");
			attr(div3, "class", "corner-handle svelte-1pzrk4l");
			attr(div4, "data-ref", "cornerHandleTop");
			attr(div4, "class", "corner-handle-top svelte-1pzrk4l");
			attr(div5, "class", "plugin__title svelte-1pzrk4l");
			attr(div6, "class", "toggle-section checkbox off svelte-1pzrk4l");
			set_style(table0, "margin-bottom", "5px");
			attr(table0, "class", "svelte-1pzrk4l");
			attr(table1, "data-ref", "choose");
			attr(table1, "class", "svelte-1pzrk4l");
			attr(div7, "class", "section svelte-1pzrk4l");
			attr(div8, "class", "toggle-section checkbox off svelte-1pzrk4l");
			attr(div9, "class", "sign-row svelte-1pzrk4l");
			attr(div10, "class", "coordsTable svelte-1pzrk4l");
			attr(div11, "data-ref", "placePicker");
			attr(div11, "class", "button button--secondary loc-button svelte-1pzrk4l");
			attr(div12, "data-ref", "paste");
			attr(div12, "class", "button button--secondary loc-button svelte-1pzrk4l");
			attr(div13, "data-ref", "coordsPicker");
			attr(div13, "class", "checkbox svelte-1pzrk4l");
			attr(div14, "class", "section svelte-1pzrk4l");
			attr(div15, "class", "toggle-section checkbox off svelte-1pzrk4l");
			attr(div18, "class", "section svelte-1pzrk4l");
			attr(div19, "class", "toggle-section checkbox off svelte-1pzrk4l");
			attr(div20, "class", "checkbox svelte-1pzrk4l");
			toggle_class(div20, "checkbox--off", !/*hideLabels*/ ctx[7]);
			attr(div21, "class", "section svelte-1pzrk4l");
			attr(div22, "class", "toggle-section checkbox off svelte-1pzrk4l");
			attr(div23, "class", "section svelte-1pzrk4l");
			attr(div24, "class", "scrollable svelte-1pzrk4l");
			attr(div25, "class", "flex-container svelte-1pzrk4l");
			attr(div26, "id", `${/*name*/ ctx[16]}-info`);
			attr(div26, "class", "bg-transparent dark-content svelte-1pzrk4l");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, span0);
			append(span0, t0);
			append(div1, t1);
			append(div1, span1);
			append(div1, t3);
			append(div1, div0);
			insert(target, t4, anchor);
			insert(target, div26, anchor);
			append(div26, div2);
			append(div26, t5);
			append(div26, div3);
			/*div3_binding*/ ctx[22](div3);
			append(div26, t6);
			append(div26, div4);
			/*div4_binding*/ ctx[23](div4);
			append(div26, t7);
			append(div26, div25);
			append(div25, div5);
			append(div25, t9);
			append(div25, div24);
			append(div24, div6);
			append(div24, t11);
			append(div24, div7);
			append(div7, table0);
			append(div7, t14);
			append(div7, table1);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(table1, null);
				}
			}

			append(div24, t15);
			append(div24, div8);
			append(div24, t17);
			append(div24, div14);
			append(div14, div9);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div9, null);
				}
			}

			append(div14, t18);
			append(div14, div10);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div10, null);
				}
			}

			append(div14, t19);
			append(div14, div11);
			append(div14, t21);
			append(div14, div12);
			append(div14, t23);
			append(div14, div13);
			append(div24, t25);
			append(div24, div15);
			append(div24, t27);
			append(div24, div18);
			append(div24, t31);
			append(div24, div19);
			append(div24, t33);
			append(div24, div21);
			if (if_block) if_block.m(div21, null);
			append(div21, t34);
			append(div21, div20);
			append(div24, t36);
			append(div24, div22);
			append(div24, t38);
			append(div24, div23);
			append(div25, t40);
			mount_component(footer, div25, null);
			/*div26_binding*/ ctx[36](div26);
			current = true;

			if (!mounted) {
				dispose = [
					listen(span0, "click", /*focus*/ ctx[17]),
					listen(span1, "click", /*click_handler*/ ctx[20]),
					listen(div2, "click", /*click_handler_1*/ ctx[21]),
					listen(div6, "click", /*toggleSection*/ ctx[18]),
					listen(div8, "click", /*toggleSection*/ ctx[18]),
					listen(div11, "click", /*click_handler_2*/ ctx[26]),
					listen(div12, "click", /*click_handler_3*/ ctx[27]),
					listen(div13, "click", click_handler_4),
					listen(div15, "click", /*toggleSection*/ ctx[18]),
					listen(div19, "click", /*toggleSection*/ ctx[18]),
					listen(div20, "click", /*click_handler_12*/ ctx[35]),
					listen(div22, "click", /*toggleSection*/ ctx[18])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (!current || dirty[0] & /*thisPlugin*/ 256) {
				toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[8].isFocused);
			}

			if (dirty[0] & /*svelteCoordSign*/ 1024) {
				each_value_3 = ensure_array_like([...'NSEW']);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_3(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div9, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_3.length;
			}

			if (dirty[0] & /*svelteCoords*/ 512) {
				each_value = ensure_array_like(Object.keys(coords).sort(func));
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div10, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (rootScope.target == 'index') if_block.p(ctx, dirty);

			if (!current || dirty[0] & /*hideLabels*/ 128) {
				toggle_class(div20, "checkbox--off", !/*hideLabels*/ ctx[7]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(footer.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(footer.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
				detach(t4);
				detach(div26);
			}

			/*div3_binding*/ ctx[22](null);
			/*div4_binding*/ ctx[23](null);
			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d();
			destroy_component(footer);
			/*div26_binding*/ ctx[36](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

const func = (a, b) => b.length - a.length;

const keydown_handler = () => {
	
};

const click_handler_4 = e => {
	e.currentTarget.classList.toggle('checkbox--off');
};

const func_1 = open => {
	
};

function instance($$self, $$props, $$invalidate) {
	const { title, name } = config;
	const { log } = console;
	const thisPlugin = plugins[name];
	let svelteCoords = coords, svelteCoordSign = coordSign;
	let node;
	let mainDiv;
	let cornerHandle, cornerHandleTop;
	let closeButtonClicked;
	let marker;
	let { syncmap, syncoverlay, synctimestamp, synclevel, syncmodel, syncPickers, hideMenu, hideLabels } = settings;

	function focus() {
		for (let p in plugins) {
			if (p.includes('windy-plugin') && p !== name && plugins[p].defocus) {
				plugins[p].defocus();
			}
		}

		$$invalidate(8, thisPlugin.isFocused = true, thisPlugin);
		$$invalidate(14, marker = getPickerMarker());
		marker?.addRightPlugin(name);
		marker?.addLeftPlugin(name);

		if (marker?.getParams()) {
			marker.openMarker(marker.getParams());
		}
	}

	function defocus() {
		$$invalidate(8, thisPlugin.isFocused = false, thisPlugin);
	}

	onMount(() => {
		try {
			init(thisPlugin);
			node = document.getElementById('plugin-' + thisPlugin.ident);
			const wrapDiv = getWrapDiv();
			wrapDiv.appendChild(mainDiv);
			makeBottomRightHandle(cornerHandle, mainDiv);
			makeTopLeftHandle(cornerHandleTop, mainDiv);
			embedForTablet(thisPlugin);
			node.querySelector(':scope > .closing-x').addEventListener('click', () => closeButtonClicked = true);
			focus();
			$$invalidate(8, thisPlugin.focus = focus, thisPlugin);
			$$invalidate(8, thisPlugin.defocus = defocus, thisPlugin);
			initSyncTabs();
			initOther();
		} catch(e) {
			log(e);
			W.errorLogger.sentErrors.push({ msg: e.message, stack: e.stack });
		}
	});

	const onopen = _params => {
		if (_params && 'lon' in _params && !isNaN(_params.lat) && !isNaN(_params.lon)) {
			$$invalidate(14, marker = getPickerMarker());
			marker.openMarker(_params);
			map.setView(_params);
		}
	};

	onDestroy(() => {
		mainDiv.remove();
		document.body.classList.remove(`on${name}-info`);
		if (!closeButtonClicked) setTimeout(() => thisPlugin.open({})); else closeCompletely();
	});

	function toggleSection(e) {
		e.target.classList.toggle('off');
		let str = [...mainDiv.querySelectorAll('.toggle-section')].map(e => e.classList.contains('off') ? 1 : 0).join('');
		store.set('plugin-da-sections', parseInt(str, 2));
	}

	const click_handler = () => {
		showInfo(name);
		focus(); // not sure,  but seems to make sense intuitively
	};

	const click_handler_1 = () => {
		document.body.classList.remove(`on${name}-info`);
	};

	function div3_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandle = $$value;
			$$invalidate(12, cornerHandle);
		});
	}

	function div4_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandleTop = $$value;
			$$invalidate(13, cornerHandleTop);
		});
	}

	function div_binding($$value, s) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			svelteCoordSign[s].el = $$value;
			$$invalidate(10, svelteCoordSign);
		});
	}

	function input_binding($$value, key, ltln, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			svelteCoords[key][ltln][i].el = $$value;
			$$invalidate(9, svelteCoords);
		});
	}

	const click_handler_2 = () => placePicker(marker);

	const click_handler_3 = () => {
		navigator.clipboard.readText().then(s => {
			let latlon = stringToLatLon(s);
			if (latlon == 'invalid') return;
			if (latlon.length !== 2) return;
			coordsToFields(latlon);
		});
	};

	const click_handler_5 = () => $$invalidate(0, syncmap = !syncmap);
	const click_handler_6 = () => $$invalidate(2, synctimestamp = !synctimestamp);
	const click_handler_7 = () => $$invalidate(3, synclevel = !synclevel);
	const click_handler_8 = () => $$invalidate(1, syncoverlay = !syncoverlay);
	const click_handler_9 = () => $$invalidate(4, syncmodel = !syncmodel);
	const click_handler_10 = () => $$invalidate(5, syncPickers = !syncPickers);
	const click_handler_11 = () => $$invalidate(6, hideMenu = !hideMenu);
	const click_handler_12 = () => $$invalidate(7, hideLabels = !hideLabels);

	function div26_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			mainDiv = $$value;
			$$invalidate(11, mainDiv);
		});
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*syncmap*/ 1) {
			toggleSync('map', syncmap);
		}

		if ($$self.$$.dirty[0] & /*synclevel*/ 8) {
			toggleSync('level', synclevel);
		}

		if ($$self.$$.dirty[0] & /*syncoverlay*/ 2) {
			toggleSync('overlay', syncoverlay);
		}

		if ($$self.$$.dirty[0] & /*synctimestamp*/ 4) {
			toggleSync('timestamp', synctimestamp);
		}

		if ($$self.$$.dirty[0] & /*syncmodel*/ 16) {
			toggleSync('product', syncmodel);
		}

		if ($$self.$$.dirty[0] & /*syncPickers*/ 32) {
			toggleSyncPickers(syncPickers);
		}

		if ($$self.$$.dirty[0] & /*hideMenu*/ 64) {
			toggleHideMenu(hideMenu);
		}

		if ($$self.$$.dirty[0] & /*hideLabels*/ 128) {
			toggleHideLabels(hideLabels);
		}
	};

	return [
		syncmap,
		syncoverlay,
		synctimestamp,
		synclevel,
		syncmodel,
		syncPickers,
		hideMenu,
		hideLabels,
		thisPlugin,
		svelteCoords,
		svelteCoordSign,
		mainDiv,
		cornerHandle,
		cornerHandleTop,
		marker,
		title,
		name,
		focus,
		toggleSection,
		onopen,
		click_handler,
		click_handler_1,
		div3_binding,
		div4_binding,
		div_binding,
		input_binding,
		click_handler_2,
		click_handler_3,
		click_handler_5,
		click_handler_6,
		click_handler_7,
		click_handler_8,
		click_handler_9,
		click_handler_10,
		click_handler_11,
		click_handler_12,
		div26_binding
	];
}

class Da extends SvelteComponent {
	constructor(options) {
		super();
		init$1(this, options, instance, create_fragment, safe_not_equal, { onopen: 19 }, add_css, [-1, -1]);
	}

	get onopen() {
		return this.$$.ctx[19];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Da as default };
//# sourceMappingURL=plugin.js.map
