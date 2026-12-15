const __pluginConfig =  {
  "name": "windy-plugin-fp",
  "version": "0.1.7",
  "icon": "🛩️",
  "title": "Flight planner",
  "description": "Flight planner for VFR flights.",
  "author": "Rittels",
  "repository": "private",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "listenToSingleclick": true,
  "routerPath": "/flight-planner",
  "built": 1794741303635,
  "builtReadable": "2026-11-15T11:15:03.635Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import plugins from '@windy/plugins';
const plugins = W.plugins;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import rs, { isTablet, target, isMobileOrTablet } from '@windy/rootScope';
const rs = W.rootScope;
const { isTablet, target, isMobileOrTablet } = W.rootScope;

// transformCode: import { $, throttle, debounce, normalizeLatLon, copy2clipboard, getRefs, lerp, clone } from '@windy/utils';
const { $, throttle, debounce, normalizeLatLon, copy2clipboard, getRefs, lerp, clone } = W.utils;

// transformCode: import http from '@windy/http';
const http = W.http;

// transformCode: import { emitter } from '@windy/picker';
const { emitter } = W.picker;

// transformCode: import * as singleclick from '@windy/singleclick';
const singleclick = W.singleclick;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { getLatLonInterpolator } from '@windy/interpolator';
const { getLatLonInterpolator } = W.interpolator;

// transformCode: import loc from '@windy/location';
const loc = W.location;

// transformCode: import products from '@windy/products';
const products = W.products;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;

// transformCode (empty import): import '@windy/Calendar';
// transformCode: import { t } from '@windy/trans';
const { t } = W.trans;

// transformCode: import overlays from '@windy/overlays';
const overlays = W.overlays;

// transformCode: import * as format from '@windy/format';
const format = W.format;

// transformCode: import { Color } from '@windy/Color';
const { Color } = W.Color;

// transformCode: import colors from '@windy/colors';
const colors = W.colors;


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

/** @returns {void} */
function add_flush_callback(fn) {
	flush_callbacks.push(fn);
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
 * @returns {void} */
function group_outros() {
	outros = {
		r: 0,
		c: [],
		p: outros // parent group
	};
}

/**
 * @returns {void} */
function check_outros() {
	if (!outros.r) {
		run_all(outros.c);
	}
	outros = outros.p;
}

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
			if (callback) {
				if (detach) block.d(1);
				callback();
			}
		});
		block.o(local);
	} else if (callback) {
		callback();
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
function bind(component, name, callback) {
	const index = component.$$.props[name];
	if (index !== undefined) {
		component.$$.bound[index] = callback;
		callback(component.$$.ctx[index]);
	}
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
function init$2(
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
    name: 'windy-plugin-fp',
    version: '0.1.7',
    title: 'Flight planner',
    author: 'Rittels',
    routerPath: '/flight-planner'
};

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
        const el = $(`#${name}-info`);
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
    let node = $('#plugin-' + thisPlugin.ident);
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

// Other stuff used by all my plugins:

// Show message:
/**
 *
 * @param {*} messageDiv - ref to the div
 * @param {*} m - message
 * @param {*} timeout - in millisecs
 */
function showMsg(messageDiv, m, timeout = 30 * 1000) {
    messageDiv.innerHTML = m;
    messageDiv.classList.remove('hidden');
    if (timeout) setTimeout(() => messageDiv.classList.add('hidden'), timeout);
    //else do not remove the message
}

// Check version

/**
 * This is no longer needed,   version update done by Windy
 * @param {*} messageDiv - ref to the message div
 */
function checkVersion(messageDiv) {
    return;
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

function add_css$3(target) {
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
function create_if_block_1$1(ctx) {
	let a;
	let t0_value = (/*infoWinWidth*/ ctx[3] > 285 ? 'Info' : 'i') + "";
	let t0;
	let a_href_value;
	let t1;
	let div;
	let mounted;
	let dispose;

	function select_block_type_1(ctx, dirty) {
		if (/*isFullscreen*/ ctx[4]) return create_if_block_2$1;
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
function create_if_block_2$1(ctx) {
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
function create_if_block$2(ctx) {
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

function create_fragment$3(ctx) {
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
	let if_block3 = /*infoWinWidth*/ ctx[3] > 90 && create_if_block_1$1(ctx);
	let if_block4 = /*infoWinWidth*/ ctx[3] > 285 && create_if_block$2();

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
					if_block3 = create_if_block_1$1(ctx);
					if_block3.c();
					if_block3.m(div3, t10);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (/*infoWinWidth*/ ctx[3] > 285) {
				if (if_block4) ; else {
					if_block4 = create_if_block$2();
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

function instance$3($$self, $$props, $$invalidate) {
	let infoWinWidth, isFullscreen;
	let { footerOpen = true } = $$props;
	let hideCoffee = target !== 'index';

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

		if (rs.isMobileOrTablet) {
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

		init$2(
			this,
			options,
			instance$3,
			create_fragment$3,
			safe_not_equal,
			{
				footerOpen: 0,
				onFooterClick: 1,
				topRow: 2
			},
			add_css$3
		);
	}
}

function LatLon(lat, lon) {
        if (!(this instanceof LatLon)) return new LatLon(lat, lon);
        this.lat = Number(lat);
        this.lon = Number(lon);
}



//if (typeof module!='undefined' && module.exports) var Dms = require('./dms.js'); // = import Dms from 'dms.js'


/**
 * Library of geodesy functions for operations on a spherical earth model.
 *
 * @module   latlon-spherical
 * @requires dms
 */


/**
 * Creates a LatLon point on the earth's surface at the specified latitude / longitude.
 *
 * @constructor
 * @param {number} lat - Latitude in degrees.
 * @param {number} lon - Longitude in degrees.
 *
 * @example
 *     var p1 = new LatLon(52.205, 0.119);
 */


/**
 * Returns the distance from �this� point to destination point (using haversine formula).
 *
 * @param   {LatLon} point - Latitude/longitude of destination point.
 * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
 * @returns {number} Distance between this point and destination point, in same units as radius.
 *
 * @example
 *     var p1 = new LatLon(52.205, 0.119);
 *     var p2 = new LatLon(48.857, 2.351);
 *     var d = p1.distanceTo(p2); // 404.3 km
 */
LatLon.prototype.distanceTo = function(point, radius) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');
    radius = (radius === undefined) ? 6371e3 : Number(radius);

    // a = sin�(?LAT/2) + cos(LAT1)�cos(LAT2)�sin�(??/2)
    // tand = v(a) / v(1-a)
    // see mathforum.org/library/drmath/view/51879.html for derivation

    var R = radius;
    var LAT1 = this.lat.toRadians(),  LON1 = this.lon.toRadians();
    var LAT2 = point.lat.toRadians(), LON2 = point.lon.toRadians();
    var deltaLAT = LAT2 - LAT1;
    var deltaLON = LON2 - LON1;

    var a = Math.sin(deltaLAT/2) * Math.sin(deltaLAT/2)
          + Math.cos(LAT1) * Math.cos(LAT2)
          * Math.sin(deltaLON/2) * Math.sin(deltaLON/2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    var d = R * c;

    return d;
};


/**
 * Returns the (initial) bearing from �this� point to destination point.
 *
 * @param   {LatLon} point - Latitude/longitude of destination point.
 * @returns {number} Initial bearing in degrees from north.
 *
 * @example
 *     var p1 = new LatLon(52.205, 0.119);
 *     var p2 = new LatLon(48.857, 2.351);
 *     var b1 = p1.bearingTo(p2); // 156.2�
 */
LatLon.prototype.bearingTo = function(point) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');

    // tantheta = sindeltaLON�cosLAT2 / cosLAT1�sinLAT2 - sinLAT1�cosLAT2�cosdeltaLON
    // see mathforum.org/library/drmath/view/55417.html for derivation

    var LAT1 = this.lat.toRadians(), LAT2 = point.lat.toRadians();
    var deltaLON = (point.lon-this.lon).toRadians();
    var y = Math.sin(deltaLON) * Math.cos(LAT2);
    var x = Math.cos(LAT1)*Math.sin(LAT2) -
            Math.sin(LAT1)*Math.cos(LAT2)*Math.cos(deltaLON);
    var theta = Math.atan2(y, x);

    return (theta.toDegrees()+360) % 360;
};


/**
 * Returns final bearing arriving at destination destination point from �this� point; the final bearing
 * will differ from the initial bearing by varying degrees according to distance and latitude.
 *
 * @param   {LatLon} point - Latitude/longitude of destination point.
 * @returns {number} Final bearing in degrees from north.
 *
 * @example
 *     var p1 = new LatLon(52.205, 0.119);
 *     var p2 = new LatLon(48.857, 2.351);
 *     var b2 = p1.finalBearingTo(p2); // 157.9�
 */
LatLon.prototype.finalBearingTo = function(point) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');

    // get initial bearing from destination point to this point & reverse it by adding 180�
    return ( point.bearingTo(this)+180 ) % 360;
};


/**
 * Returns the midpoint between �this� point and the supplied point.
 *
 * @param   {LatLon} point - Latitude/longitude of destination point.
 * @returns {LatLon} Midpoint between this point and the supplied point.
 *
 * @example
 *     var p1 = new LatLon(52.205, 0.119);
 *     var p2 = new LatLon(48.857, 2.351);
 *     var pMid = p1.midpointTo(p2); // 50.5363�N, 001.2746�E
 */
LatLon.prototype.midpointTo = function(point) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');

    // LATm = atan2( sinLAT1 + sinLAT2, v( (cosLAT1 + cosLAT2�cosdeltaLON) � (cosLAT1 + cosLAT2�cosdeltaLON) ) + cos�LAT2�sin�deltaLON )
    // LONm = LON1 + atan2(cosLAT2�sindeltaLON, cosLAT1 + cosLAT2�cosdeltaLON)
    // see mathforum.org/library/drmath/view/51822.html for derivation

    var LAT1 = this.lat.toRadians(), LON1 = this.lon.toRadians();
    var LAT2 = point.lat.toRadians();
    var deltaLON = (point.lon-this.lon).toRadians();

    var Bx = Math.cos(LAT2) * Math.cos(deltaLON);
    var By = Math.cos(LAT2) * Math.sin(deltaLON);

    var x = Math.sqrt((Math.cos(LAT1) + Bx) * (Math.cos(LAT1) + Bx) + By * By);
    var y = Math.sin(LAT1) + Math.sin(LAT2);
    var LAT3 = Math.atan2(y, x);

    var LON3 = LON1 + Math.atan2(By, Math.cos(LAT1) + Bx);

    return new LatLon(LAT3.toDegrees(), (LON3.toDegrees()+540)%360-180); // normalise to -180..+180�
};


/**
 * Returns the point at given fraction between �this� point and specified point.
 *
 * @param   {LatLon} point - Latitude/longitude of destination point.
 * @param   {number} fraction - Fraction between the two points (0 = this point, 1 = specified point).
 * @returns {LatLon} Intermediate point between this point and destination point.
 *
 * @example
 *   let p1 = new LatLon(52.205, 0.119);
 *   let p2 = new LatLon(48.857, 2.351);
 *   let pMid = p1.intermediatePointTo(p2, 0.25); // 51.3721�N, 000.7073�E
 */
LatLon.prototype.intermediatePointTo = function(point, fraction) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');

    var LAT1 = this.lat.toRadians(), LON1 = this.lon.toRadians();
    var LAT2 = point.lat.toRadians(), LON2 = point.lon.toRadians();
    var sinLAT1 = Math.sin(LAT1), cosLAT1 = Math.cos(LAT1), sinLON1 = Math.sin(LON1), cosLON1 = Math.cos(LON1);
    var sinLAT2 = Math.sin(LAT2), cosLAT2 = Math.cos(LAT2), sinLON2 = Math.sin(LON2), cosLON2 = Math.cos(LON2);

    // distance between points
    var deltaLAT = LAT2 - LAT1;
    var deltaLON = LON2 - LON1;
    var a = Math.sin(deltaLAT/2) * Math.sin(deltaLAT/2)
        + Math.cos(LAT1) * Math.cos(LAT2) * Math.sin(deltaLON/2) * Math.sin(deltaLON/2);
    var delta = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    var A = Math.sin((1-fraction)*delta) / Math.sin(delta);
    var B = Math.sin(fraction*delta) / Math.sin(delta);

    var x = A * cosLAT1 * cosLON1 + B * cosLAT2 * cosLON2;
    var y = A * cosLAT1 * sinLON1 + B * cosLAT2 * sinLON2;
    var z = A * sinLAT1 + B * sinLAT2;

    var LAT3 = Math.atan2(z, Math.sqrt(x*x + y*y));
    var LON3 = Math.atan2(y, x);

    return new LatLon(LAT3.toDegrees(), (LON3.toDegrees()+540)%360-180); // normalise lon to -180..+180�
};


/**
 * Returns the destination point from �this� point having travelled the given distance on the
 * given initial bearing (bearing normally varies around path followed).
 *
 * @param   {number} distance - Distance travelled, in same units as earth radius (default: metres).
 * @param   {number} bearing - Initial bearing in degrees from north.
 * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
 * @returns {LatLon} Destination point.
 *
 * @example
 *     var p1 = new LatLon(51.4778, -0.0015);
 *     var p2 = p1.destinationPoint(7794, 300.7); // 51.5135�N, 000.0983�W
 */
LatLon.prototype.destinationPoint = function(distance, bearing, radius) {
    radius = (radius === undefined) ? 6371e3 : Number(radius);

    // sinLAT2 = sinLAT1�cosdelta + cosLAT1�sindelta�costheta
    // tandeltaLON = sintheta�sindelta�cosLAT1 / cosdelta-sinLAT1�sinLAT2
    // see mathforum.org/library/drmath/view/52049.html for derivation

    var delta = Number(distance) / radius; // angular distance in radians
    var theta = Number(bearing).toRadians();

    var LAT1 = this.lat.toRadians();
    var LON1 = this.lon.toRadians();

    var sinLAT1 = Math.sin(LAT1), cosLAT1 = Math.cos(LAT1);
    var sindelta = Math.sin(delta), cosdelta = Math.cos(delta);
    var sintheta = Math.sin(theta), costheta = Math.cos(theta);

    var sinLAT2 = sinLAT1*cosdelta + cosLAT1*sindelta*costheta;
    var LAT2 = Math.asin(sinLAT2);
    var y = sintheta * sindelta * cosLAT1;
    var x = cosdelta - sinLAT1 * sinLAT2;
    var LON2 = LON1 + Math.atan2(y, x);

    return new LatLon(LAT2.toDegrees(), (LON2.toDegrees()+540)%360-180); // normalise to -180..+180�
};


/**
 * Returns the point of intersection of two paths defined by point and bearing.
 *
 * @param   {LatLon} p1 - First point.
 * @param   {number} brng1 - Initial bearing from first point.
 * @param   {LatLon} p2 - Second point.
 * @param   {number} brng2 - Initial bearing from second point.
 * @returns {LatLon|null} Destination point (null if no unique intersection defined).
 *
 * @example
 *     var p1 = LatLon(51.8853, 0.2545), brng1 = 108.547;
 *     var p2 = LatLon(49.0034, 2.5735), brng2 =  32.435;
 *     var pInt = LatLon.intersection(p1, brng1, p2, brng2); // 50.9078�N, 004.5084�E
 */
LatLon.intersection = function(p1, brng1, p2, brng2) {
    if (!(p1 instanceof LatLon)) throw new TypeError('p1 is not LatLon object');
    if (!(p2 instanceof LatLon)) throw new TypeError('p2 is not LatLon object');

    // see www.edwilliams.org/avform.htm#Intersection

    var LAT1 = p1.lat.toRadians(), LON1 = p1.lon.toRadians();
    var LAT2 = p2.lat.toRadians(), LON2 = p2.lon.toRadians();
    var theta13 = Number(brng1).toRadians(), theta23 = Number(brng2).toRadians();
    var deltaLAT = LAT2-LAT1, deltaLON = LON2-LON1;

    // angular distance p1-p2
    var delta12 = 2*Math.asin( Math.sqrt( Math.sin(deltaLAT/2)*Math.sin(deltaLAT/2)
        + Math.cos(LAT1)*Math.cos(LAT2)*Math.sin(deltaLON/2)*Math.sin(deltaLON/2) ) );
    if (delta12 == 0) return null;

    // initial/final bearings between points
    var costhetaa = ( Math.sin(LAT2) - Math.sin(LAT1)*Math.cos(delta12) ) / ( Math.sin(delta12)*Math.cos(LAT1) );
    var costhetab = ( Math.sin(LAT1) - Math.sin(LAT2)*Math.cos(delta12) ) / ( Math.sin(delta12)*Math.cos(LAT2) );
    var thetaa = Math.acos( Math.min(Math.max(costhetaa, -1), 1) ); // protect against rounding errors
    var thetab = Math.acos( Math.min(Math.max(costhetab, -1), 1) ); // protect against rounding errors

    var theta12 = Math.sin(LON2-LON1)>0 ? thetaa : 2*Math.PI-thetaa;
    var theta21 = Math.sin(LON2-LON1)>0 ? 2*Math.PI-thetab : thetab;

    var alpha1 = theta13 - theta12; // angle 2-1-3
    var alpha2 = theta21 - theta23; // angle 1-2-3

    if (Math.sin(alpha1)==0 && Math.sin(alpha2)==0) return null; // infinite intersections
    if (Math.sin(alpha1)*Math.sin(alpha2) < 0) return null;      // ambiguous intersection

    var alpha3 = Math.acos( -Math.cos(alpha1)*Math.cos(alpha2) + Math.sin(alpha1)*Math.sin(alpha2)*Math.cos(delta12) );
    var delta13 = Math.atan2( Math.sin(delta12)*Math.sin(alpha1)*Math.sin(alpha2), Math.cos(alpha2)+Math.cos(alpha1)*Math.cos(alpha3) );
    var LAT3 = Math.asin( Math.sin(LAT1)*Math.cos(delta13) + Math.cos(LAT1)*Math.sin(delta13)*Math.cos(theta13) );
    var deltaLON13 = Math.atan2( Math.sin(theta13)*Math.sin(delta13)*Math.cos(LAT1), Math.cos(delta13)-Math.sin(LAT1)*Math.sin(LAT3) );
    var LON3 = LON1 + deltaLON13;

    return new LatLon(LAT3.toDegrees(), (LON3.toDegrees()+540)%360-180); // normalise to -180..+180�
};


/**
 * Returns (signed) distance from �this� point to great circle defined by start-point and end-point.
 *
 * @param   {LatLon} pathStart - Start point of great circle path.
 * @param   {LatLon} pathEnd - End point of great circle path.
 * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
 * @returns {number} Distance to great circle (-ve if to left, +ve if to right of path).
 *
 * @example
 *   var pCurrent = new LatLon(53.2611, -0.7972);
 *   var p1 = new LatLon(53.3206, -1.7297);
 *   var p2 = new LatLon(53.1887,  0.1334);
 *   var d = pCurrent.crossTrackDistanceTo(p1, p2);  // -307.5 m
 */
LatLon.prototype.crossTrackDistanceTo = function(pathStart, pathEnd, radius) {
    if (!(pathStart instanceof LatLon)) throw new TypeError('pathStart is not LatLon object');
    if (!(pathEnd instanceof LatLon)) throw new TypeError('pathEnd is not LatLon object');
    var R = (radius === undefined) ? 6371e3 : Number(radius);

    var delta13 = pathStart.distanceTo(this, R) / R;
    var theta13 = pathStart.bearingTo(this).toRadians();
    var theta12 = pathStart.bearingTo(pathEnd).toRadians();

    var deltaxt = Math.asin(Math.sin(delta13) * Math.sin(theta13-theta12));

    return deltaxt * R;
};


/**
 * Returns how far �this� point is along a path from from start-point, heading towards end-point.
 * That is, if a perpendicular is drawn from �this� point to the (great circle) path, the along-track
 * distance is the distance from the start point to where the perpendicular crosses the path.
 *
 * @param   {LatLon} pathStart - Start point of great circle path.
 * @param   {LatLon} pathEnd - End point of great circle path.
 * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
 * @returns {number} Distance along great circle to point nearest �this� point.
 *
 * @example
 *   var pCurrent = new LatLon(53.2611, -0.7972);
 *   var p1 = new LatLon(53.3206, -1.7297);
 *   var p2 = new LatLon(53.1887,  0.1334);
 *   var d = pCurrent.alongTrackDistanceTo(p1, p2);  // 62.331 km
 */
LatLon.prototype.alongTrackDistanceTo = function(pathStart, pathEnd, radius) {
    if (!(pathStart instanceof LatLon)) throw new TypeError('pathStart is not LatLon object');
    if (!(pathEnd instanceof LatLon)) throw new TypeError('pathEnd is not LatLon object');
    var R = (radius === undefined) ? 6371e3 : Number(radius);

    var delta13 = pathStart.distanceTo(this, R) / R;
    var theta13 = pathStart.bearingTo(this).toRadians();
    var theta12 = pathStart.bearingTo(pathEnd).toRadians();

    var deltaxt = Math.asin(Math.sin(delta13) * Math.sin(theta13-theta12));

    var deltaat = Math.acos(Math.cos(delta13) / Math.abs(Math.cos(deltaxt)));

    return deltaat*Math.sign(Math.cos(theta12-theta13)) * R;
};


/**
 * Returns maximum latitude reached when travelling on a great circle on given bearing from this
 * point ('Clairaut's formula'). Negate the result for the minimum latitude (in the Southern
 * hemisphere).
 *
 * The maximum latitude is independent of longitude; it will be the same for all points on a given
 * latitude.
 *
 * @param {number} bearing - Initial bearing.
 * @param {number} latitude - Starting latitude.
 */
LatLon.prototype.maxLatitude = function(bearing) {
    var theta = Number(bearing).toRadians();

    var LAT = this.lat.toRadians();

    var LATMax = Math.acos(Math.abs(Math.sin(theta)*Math.cos(LAT)));

    return LATMax.toDegrees();
};


/**
 * Returns the pair of meridians at which a great circle defined by two points crosses the given
 * latitude. If the great circle doesn't reach the given latitude, null is returned.
 *
 * @param {LatLon} point1 - First point defining great circle.
 * @param {LatLon} point2 - Second point defining great circle.
 * @param {number} latitude - Latitude crossings are to be determined for.
 * @returns {Object|null} Object containing { lon1, lon2 } or null if given latitude not reached.
 */
LatLon.crossingParallels = function(point1, point2, latitude) {
    var LAT = Number(latitude).toRadians();

    var LAT1 = point1.lat.toRadians();
    var LON1 = point1.lon.toRadians();
    var LAT2 = point2.lat.toRadians();
    var LON2 = point2.lon.toRadians();

    var deltaLON = LON2 - LON1;

    var x = Math.sin(LAT1) * Math.cos(LAT2) * Math.cos(LAT) * Math.sin(deltaLON);
    var y = Math.sin(LAT1) * Math.cos(LAT2) * Math.cos(LAT) * Math.cos(deltaLON) - Math.cos(LAT1) * Math.sin(LAT2) * Math.cos(LAT);
    var z = Math.cos(LAT1) * Math.cos(LAT2) * Math.sin(LAT) * Math.sin(deltaLON);

    if (z*z > x*x + y*y) return null; // great circle doesn't reach latitude

    var LONm = Math.atan2(-y, x);                  // longitude at max latitude
    var deltaLONi = Math.acos(z / Math.sqrt(x*x+y*y)); // deltaLON from LONm to intersection points

    var LONi1 = LON1 + LONm - deltaLONi;
    var LONi2 = LON1 + LONm + deltaLONi;

    return { lon1: (LONi1.toDegrees()+540)%360-180, lon2: (LONi2.toDegrees()+540)%360-180 }; // normalise to -180..+180�
};


/* Rhumb - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

/**
 * Returns the distance travelling from �this� point to destination point along a rhumb line.
 *
 * @param   {LatLon} point - Latitude/longitude of destination point.
 * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
 * @returns {number} Distance in km between this point and destination point (same units as radius).
 *
 * @example
 *     var p1 = new LatLon(51.127, 1.338);
 *     var p2 = new LatLon(50.964, 1.853);
 *     var d = p1.distanceTo(p2); // 40.31 km
 */
LatLon.prototype.rhumbDistanceTo = function(point, radius) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');
    radius = (radius === undefined) ? 6371e3 : Number(radius);

    // see www.edwilliams.org/avform.htm#Rhumb

    var R = radius;
    var LAT1 = this.lat.toRadians(), LAT2 = point.lat.toRadians();
    var deltaLAT = LAT2 - LAT1;
    var deltaLON = Math.abs(point.lon-this.lon).toRadians();
    // if dLon over 180� take shorter rhumb line across the anti-meridian:
    if (deltaLON > Math.PI) deltaLON -= 2*Math.PI;

    // on Mercator projection, longitude distances shrink by latitude; q is the 'stretch factor'
    // q becomes ill-conditioned along E-W line (0/0); use empirical tolerance to avoid it
    var deltapsi = Math.log(Math.tan(LAT2/2+Math.PI/4)/Math.tan(LAT1/2+Math.PI/4));
    var q = Math.abs(deltapsi) > 10e-12 ? deltaLAT/deltapsi : Math.cos(LAT1);

    // distance is pythagoras on 'stretched' Mercator projection
    var delta = Math.sqrt(deltaLAT*deltaLAT + q*q*deltaLON*deltaLON); // angular distance in radians
    var dist = delta * R;

    return dist;
};


/**
 * Returns the bearing from �this� point to destination point along a rhumb line.
 *
 * @param   {LatLon} point - Latitude/longitude of destination point.
 * @returns {number} Bearing in degrees from north.
 *
 * @example
 *     var p1 = new LatLon(51.127, 1.338);
 *     var p2 = new LatLon(50.964, 1.853);
 *     var d = p1.rhumbBearingTo(p2); // 116.7 m
 */
LatLon.prototype.rhumbBearingTo = function(point) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');

    var LAT1 = this.lat.toRadians(), LAT2 = point.lat.toRadians();
    var deltaLON = (point.lon-this.lon).toRadians();
    // if dLon over 180� take shorter rhumb line across the anti-meridian:
    if (deltaLON >  Math.PI) deltaLON -= 2*Math.PI;
    if (deltaLON < -Math.PI) deltaLON += 2*Math.PI;

    var deltapsi = Math.log(Math.tan(LAT2/2+Math.PI/4)/Math.tan(LAT1/2+Math.PI/4));

    var theta = Math.atan2(deltaLON, deltapsi);

    return (theta.toDegrees()+360) % 360;
};


/**
 * Returns the destination point having travelled along a rhumb line from �this� point the given
 * distance on the  given bearing.
 *
 * @param   {number} distance - Distance travelled, in same units as earth radius (default: metres).
 * @param   {number} bearing - Bearing in degrees from north.
 * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
 * @returns {LatLon} Destination point.
 *
 * @example
 *     var p1 = new LatLon(51.127, 1.338);
 *     var p2 = p1.rhumbDestinationPoint(40300, 116.7); // 50.9642�N, 001.8530�E
 */
LatLon.prototype.rhumbDestinationPoint = function(distance, bearing, radius) {
    radius = (radius === undefined) ? 6371e3 : Number(radius);

    var delta = Number(distance) / radius; // angular distance in radians
    var LAT1 = this.lat.toRadians(), LON1 = this.lon.toRadians();
    var theta = Number(bearing).toRadians();

    var deltaLAT = delta * Math.cos(theta);
    var LAT2 = LAT1 + deltaLAT;

    // check for some daft bugger going past the pole, normalise latitude if so
    if (Math.abs(LAT2) > Math.PI/2) LAT2 = LAT2>0 ? Math.PI-LAT2 : -Math.PI-LAT2;

    var deltapsi = Math.log(Math.tan(LAT2/2+Math.PI/4)/Math.tan(LAT1/2+Math.PI/4));
    var q = Math.abs(deltapsi) > 10e-12 ? deltaLAT / deltapsi : Math.cos(LAT1); // E-W course becomes ill-conditioned with 0/0

    var deltaLON = delta*Math.sin(theta)/q;
    var LON2 = LON1 + deltaLON;

    return new LatLon(LAT2.toDegrees(), (LON2.toDegrees()+540) % 360 - 180); // normalise to -180..+180�
};


/**
 * Returns the loxodromic midpoint (along a rhumb line) between �this� point and second point.
 *
 * @param   {LatLon} point - Latitude/longitude of second point.
 * @returns {LatLon} Midpoint between this point and second point.
 *
 * @example
 *     var p1 = new LatLon(51.127, 1.338);
 *     var p2 = new LatLon(50.964, 1.853);
 *     var pMid = p1.rhumbMidpointTo(p2); // 51.0455�N, 001.5957�E
 */
LatLon.prototype.rhumbMidpointTo = function(point) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');

    // see mathforum.org/kb/message.jspa?messageID=148837

    var LAT1 = this.lat.toRadians(), LON1 = this.lon.toRadians();
    var LAT2 = point.lat.toRadians(), LON2 = point.lon.toRadians();

    if (Math.abs(LON2-LON1) > Math.PI) LON1 += 2*Math.PI; // crossing anti-meridian

    var LAT3 = (LAT1+LAT2)/2;
    var f1 = Math.tan(Math.PI/4 + LAT1/2);
    var f2 = Math.tan(Math.PI/4 + LAT2/2);
    var f3 = Math.tan(Math.PI/4 + LAT3/2);
    var LON3 = ( (LON2-LON1)*Math.log(f3) + LON1*Math.log(f2) - LON2*Math.log(f1) ) / Math.log(f2/f1);

    if (!isFinite(LON3)) LON3 = (LON1+LON2)/2; // parallel of latitude

    var p = LatLon(LAT3.toDegrees(), (LON3.toDegrees()+540)%360-180); // normalise to -180..+180�

    return p;
};


/* Area - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */


/**
 * Calculates the area of a spherical polygon where the sides of the polygon are great circle
 * arcs joining the vertices.
 *
 * @param   {LatLon[]} polygon - Array of points defining vertices of the polygon
 * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
 * @returns {number} The area of the polygon, in the same units as radius.
 *
 * @example
 *   var polygon = [new LatLon(0,0), new LatLon(1,0), new LatLon(0,1)];
 *   var area = LatLon.areaOf(polygon); // 6.18e9 m�
 */
LatLon.areaOf = function(polygon, radius) {
    // uses method due to Karney: osgeo-org.1560.x6.nabble.com/Area-of-a-spherical-polygon-td3841625.html;
    // for each edge of the polygon, tan(E/2) = tan(deltaLON/2)�(tan(LAT1/2) + tan(LAT2/2)) / (1 + tan(LAT1/2)�tan(LAT2/2))
    // where E is the spherical excess of the trapezium obtained by extending the edge to the equator

    var R = (radius === undefined) ? 6371e3 : Number(radius);

    // close polygon so that last point equals first point
    var closed = polygon[0].equals(polygon[polygon.length-1]);
    if (!closed) polygon.push(polygon[0]);

    var nVertices = polygon.length - 1;

    var S = 0; // spherical excess in steradians
    for (var v=0; v<nVertices; v++) {
        var LAT1 = polygon[v].lat.toRadians();
        var LAT2 = polygon[v+1].lat.toRadians();
        var deltaLON = (polygon[v+1].lon - polygon[v].lon).toRadians();
        var E = 2 * Math.atan2(Math.tan(deltaLON/2) * (Math.tan(LAT1/2)+Math.tan(LAT2/2)), 1 + Math.tan(LAT1/2)*Math.tan(LAT2/2));
        S += E;
    }

    if (isPoleEnclosedBy(polygon)) S = Math.abs(S) - 2*Math.PI;

    var A = Math.abs(S * R*R); // area in units of R

    if (!closed) polygon.pop(); // restore polygon to pristine condition

    return A;

    // returns whether polygon encloses pole: sum of course deltas around pole is 0� rather than
    // normal �360�: blog.element84.com/determining-if-a-spherical-polygon-contains-a-pole.html
    function isPoleEnclosedBy(polygon) {
        var prevBrng = polygon[0].bearingTo(polygon[1]);
        for (var v=0; v<polygon.length-1; v++) {
            var initBrng = polygon[v].bearingTo(polygon[v+1]);
            var finalBrng = polygon[v].finalBearingTo(polygon[v+1]);
            prevBrng = finalBrng;
        }
        var initBrng = polygon[0].bearingTo(polygon[1]);
        sigmadelta += (initBrng - prevBrng + 540) % 360 - 180;
        // TODO: fix (intermittant) edge crossing pole - eg (85,90), (85,0), (85,-90)
        var enclosed = Math.abs(sigmadelta) < 90; // 0�-ish
        return enclosed;
    }
};


/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */


/**
 * Checks if another point is equal to �this� point.
 *
 * @param   {LatLon} point - Point to be compared against this point.
 * @returns {bool}   True if points are identical.
 *
 * @example
 *   var p1 = new LatLon(52.205, 0.119);
 *   var p2 = new LatLon(52.205, 0.119);
 *   var equal = p1.equals(p2); // true
 */
LatLon.prototype.equals = function(point) {
    if (!(point instanceof LatLon)) throw new TypeError('point is not LatLon object');

    if (this.lat != point.lat) return false;
    if (this.lon != point.lon) return false;

    return true;
};


/**
 * Returns a string representation of �this� point, formatted as degrees, degrees+minutes, or
 * degrees+minutes+seconds.
 *
 * @param   {string} [format=dms] - Format point as 'd', 'dm', 'dms'.
 * @param   {number} [dp=0|2|4] - Number of decimal places to use - default 0 for dms, 2 for dm, 4 for d.
 * @returns {string} Comma-separated latitude/longitude.
 */
LatLon.prototype.toString = function(format, dp) {
    return Dms.toLat(this.lat, format, dp) + ', ' + Dms.toLon(this.lon, format, dp);
};


/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

/** Extend Number object with method to convert numeric degrees to radians */
if (Number.prototype.toRadians === undefined) {
    Number.prototype.toRadians = function() { return this * Math.PI / 180; };
}

/** Extend Number object with method to convert radians to numeric (signed) degrees */
if (Number.prototype.toDegrees === undefined) {
    Number.prototype.toDegrees = function() { return this * 180 / Math.PI; };
}



/**
 * THis is taken from geodesic110.js,  from Windy:  
 * More accurately calculates distance,  to match distance provided by windy backend,  but does not work
 * 
 * 
   * Vincenty inverse calculation.
   * based on the work of Chris Veness (https://github.com/chrisveness/geodesy)
   *
   * @private
   * @param {LatLng} p1 - Latitude/longitude of start point.
   * @param {LatLng} p2 - Latitude/longitude of destination point.
   * @returns {Object} Object including distance, initialBearing, finalBearing.
   * @throws {Error} If formula failed to converge.
   */
 LatLon.prototype.vincenty_inverse = function(p2) {
    var φ1 = this.lat.toRadians(),
      λ1 = this.lon.toRadians();
    var φ2 = p2.lat.toRadians(),
      λ2 = p2.lon.toRadians();


    var
        a= 6378137,
        b= 6356752.3142,
        f= 1 / 298.257223563
    ; // WGS-84
    //var a = this.datum.ellipsoid.a,
    //  b = this.datum.ellipsoid.b,
    //  f = this.datum.ellipsoid.f;

    var L = λ2 - λ1;
    var tanU1 = (1 - f) * Math.tan(φ1),
      cosU1 = 1 / Math.sqrt((1 + tanU1 * tanU1)),
      sinU1 = tanU1 * cosU1;
    var tanU2 = (1 - f) * Math.tan(φ2),
      cosU2 = 1 / Math.sqrt((1 + tanU2 * tanU2)),
      sinU2 = tanU2 * cosU2;

    var λ = L,
      λʹ, iterations = 0;
    var cosSqα, sinσ, cos2σM, cosσ, σ, sinλ, cosλ;
    do {
      sinλ = Math.sin(λ);
      cosλ = Math.cos(λ);
      var sinSqσ = (cosU2 * sinλ) * (cosU2 * sinλ) + (cosU1 * sinU2 -
        sinU1 * cosU2 * cosλ) * (cosU1 * sinU2 - sinU1 * cosU2 * cosλ);
      sinσ = Math.sqrt(sinSqσ);
      if (sinσ == 0) return 0; // co-incident points
      cosσ = sinU1 * sinU2 + cosU1 * cosU2 * cosλ;
      σ = Math.atan2(sinσ, cosσ);
      var sinα = cosU1 * cosU2 * sinλ / sinσ;
      cosSqα = 1 - sinα * sinα;
      cos2σM = cosσ - 2 * sinU1 * sinU2 / cosSqα;
      if (isNaN(cos2σM)) cos2σM = 0; // equatorial line: cosSqα=0 (§6)
      var C = f / 16 * cosSqα * (4 + f * (4 - 3 * cosSqα));
      λʹ = λ;
      λ = L + (1 - C) * f * sinα * (σ + C * sinσ * (cos2σM + C * cosσ * (-1 + 2 * cos2σM * cos2σM)));
    } while (Math.abs(λ - λʹ) > 1e-12 && ++iterations < 100);
    if (iterations >= 100) {
      console.log("Formula failed to converge. Altering target position.");
      return this._vincenty_inverse(p1, {
          lat: p2.lat,
          lng: p2.lng - 0.01
        });
        //  throw new Error('Formula failed to converge');
    }

    var uSq = cosSqα * (a * a - b * b) / (b * b);
    var A = 1 + uSq / 16384 * (4096 + uSq * (-768 + uSq * (320 - 175 *
      uSq)));
    var B = uSq / 1024 * (256 + uSq * (-128 + uSq * (74 - 47 * uSq)));
    var Δσ = B * sinσ * (cos2σM + B / 4 * (cosσ * (-1 + 2 * cos2σM *
        cos2σM) -
      B / 6 * cos2σM * (-3 + 4 * sinσ * sinσ) * (-3 + 4 * cos2σM *
        cos2σM)));

    var s = b * A * (σ - Δσ);

    var fwdAz = Math.atan2(cosU2 * sinλ, cosU1 * sinU2 - sinU1 * cosU2 *
      cosλ);
    var revAz = Math.atan2(cosU1 * sinλ, -sinU1 * cosU2 + cosU1 * sinU2 *
      cosλ);

    s = Number(s.toFixed(3)); // round to 1mm precision
    return {
      distance: s,
      initialBearing: fwdAz.toDegrees(),
      finalBearing: revAz.toDegrees()
    };
  };

//////

    let rdr=new FileReader();
    let rdrfiletype;
    let rdrfilename;
    let lookup=["Name","Desig","In_FP","Frequency","Nav_Freq","Elevation","Lat","Long","FUEL_CONS","TAS","TTRUE","HEIGHT","GSPD","TIME","TSET"];
    let loadedPlan=[];
    let defhght=[];

    function findres(s,field,i,b,e){
        //console.log(s);
        let ii=s.indexOf(field,i);
        if (ii>=0){
            let beg=s.indexOf(b,ii)+1;let end=s.indexOf(e,beg);
            return {str:s.slice(beg, end),i:end};
        } else return {str:"",i:-999}
    }

    function read_ep1(s){         //receives string=s
        loadedPlan.start32bit=0;
        //find route name
        loadedPlan.route=findres(s,"Route",0,"'","'").str;
        //find defheight
        defhght=[];
        for (let i=0;i<360;i+=90)defhght.push(findres(s,"Height"+i,0,"="," ").str);
        //read wps
        let r=-1;
        let res;
        for (var i=0;i>=0;){
            let maxi=-999;
            lookup.forEach((st,ix)=>{
                if (ix<6) {res=findres(s,st,i,"'","'");} else res=findres(s,st,i,"="," ");
                if (res.i>maxi)maxi=res.i;
                if (ix==0){r++;loadedPlan.push({});}
                switch (st) {
                    case "Desig":           loadedPlan[r].Waypoint=res.str;         break;
                    case "Name":            loadedPlan[r].des=res.str;              break;
                    case "Frequency":       loadedPlan[r].freq=res.str;             break;
                    case "Elevation":       loadedPlan[r].elev=Math.round(10*Number(res.str)/3.28084)/10;   break;
                    case "Lat":             loadedPlan[r].coords={lat:-res.str};    break;
                    case "Long":            loadedPlan[r].coords.lng=Number(res.str);                       break;
                    case "FUEL_CONS":       loadedPlan[r].fuelc=Math.round(Number(res.str)*3.78541);        break;
                    case "TAS":             loadedPlan[r].Spd=res.str*0.514444;     break;  //convert knots to m/s.
                    case "TTRUE": if(r>0)   loadedPlan[r-1].TRK=res.str;            break;
                    case "HEIGHT":if(r>0)   loadedPlan[r-1].altit=Math.round((Number(res.str)*100)/3.28084);  break;
                    case "TIME":            loadedPlan[r].time=Number(res.str)*1000;             break;
                    case "TSET":            loadedPlan[r].tmchanged=(Number(res.str)?true:false);            break;
                }
            });
            i=maxi;
        }
        loadedPlan.pop();
        //console.log("loaded plan",loadedPlan);
        return loadedPlan;
    }

    function read_gpx(s){
        let parser = new DOMParser();
        let gpx_xml = parser.parseFromString(s, "text/xml");

        console.log(gpx_xml);
        let i=0;
        for (; gpx_xml.childNodes[i] && gpx_xml.childNodes[i].nodeName.toUpperCase() != "GPX" ; i++); 
         
        if (!gpx_xml.childNodes[i]) return;
        let c = gpx_xml.childNodes[i].childNodes;

        let field="";

        let getNodes=(c)=>{
            for (let k=0;k<c.length;k++){

                if (c[k].nodeType==3) {
                    if (c[k].nodeValue.trim()){
                        //console.log(c[k].nodeValue);
                        if (loadedPlan.length) {
                            loadedPlan[i][field]=c[k].nodeValue;
                            if (field=="altit" && (!Number(c[k].nodeValue) || Number(c[k].nodeValue<0))) loadedPlan[i].altit=0;
                            else if (field=="time"){  loadedPlan[i].time= new Date(loadedPlan[i].time).getTime();  }
                        }
                    }
                }   else {
                    if (c[k].nodeName=="wpt"||c[k].nodeName=="trkpt"||c[k].nodeName=="rtept"){
                        loadedPlan.push({coords:{}});  i=loadedPlan.length-1;
                        let ca=c[k].attributes;
                        for (let kk=0; kk<ca.length;  kk++){
                            let nm=ca[kk].name;
                            if (nm=="lon") nm="lng";
                            loadedPlan[i].coords[nm]=ca[kk].value;
                        }
                    }   else {
                        field=c[k].nodeName;
                        if (field=="name") field="Waypoint";
                        else if (field=="ele") field="altit";
                        else if (field=="speed") field="spd";
                    }
                    getNodes(c[k].childNodes);
                }
            }
        };
        getNodes(c);
        return loadedPlan;
    }

    function read_skydemon(s){
        let parser = new DOMParser();
        let xml = parser.parseFromString(s, "text/xml");
        let c=xml.childNodes[0].childNodes;

        let i=0;        let defaultLevel;

        let getNodes=(c)=>{
            //console.log(c);
            for (let k=0;k<c.length;k++){
                if (c[k].nodeType==3) ;  else {
                    if (c[k].nodeName=="RhumbLineRoute" || c[k].nodeName=="Route"  || c[k].nodeName=="PrimaryRoute" ){
                        i=loadedPlan.push({coords:{}}) -1;
                        let ca=c[k].attributes;
                        for (let kk=0; kk<ca.length;  kk++){
                            let nm=ca[kk].name;
                            if (nm=="To" || nm=="Start"){
                                console.log(ca[kk]);
                                let [lat,lng]=ca[kk].value.split(" ");
                                let south=lat.indexOf("S")>=0?-1:1;
                                let west=lng.indexOf("W")>=0?-1:1;
                                lat=lat.replace("S","").replace("N","");
                                lng=lng.replace("W","").replace("E","");
                                lat = (+lat.slice(0,2) + (lat.slice(2,4)/60) + (lat.slice(4)/3600)) * south;
                                lng = (+lng.slice(0,3) + (lng.slice(3,5)/60) + (lng.slice(5)/3600)) * west;

                                loadedPlan[i].coords={lat,lng};
                            }
                            if (nm=="Level") {
                                if (c[k].nodeName!="RhumbLineRoute"){   //primary or secondary?
                                    defaultLevel=ca[kk].value/3.28084;
                                }  else {
                                    let alt= ca[kk].value;
                                    alt = alt=="MSL"?defaultLevel: alt/3.28084; //to meter
                                    loadedPlan[i-1].altit = alt ;
                                    loadedPlan[i-1].agl = false;
                                    loadedPlan[i-1].step = true;
                                }
                            }
                            if (nm=="LevelChange"){
                                loadedPlan[i-1].levelChange = ca[kk].value;
                            }
                            //loadedPlan[i].coords[nm]=ca[kk].value;
                        }
                    }
                        /*
                        else {
                        field=c[k].nodeName;
                        if (field=="name") field="Waypoint";
                        else if (field=="ele") field="Alt";
                        else if (field=="speed") field="spd";
                        */
                    //}

                    getNodes(c[k].childNodes);
                }
            }
        };
        getNodes(c);
        console.log("loadedplan",loadedPlan);
        return loadedPlan;
    }

    const rdfx=(f,cbfun)=>{       //f is provided by file input -- this.files
        loadedPlan=[];
        if (!f[0].name){        //if f is not file list then f is a string with fp
            cbfun(read_gpx(f));
        }   else {
            rdrfilename=f[0].name.slice(0,-4);
            if (f[0].name.search("ep1")>=0) {
                rdrfiletype="ep1";
                rdr.readAsText(f[0]);
            } else if (f[0].name.search("efp")>=0){
                rdrfiletype="efp";
                rdr.readAsArrayBuffer(f[0]);
            } if (f[0].name.toUpperCase().search("GPX")>=0){
                rdrfiletype="gpx";
                rdr.readAsText(f[0]);
            }  if (f[0].name.search("flightplan")>=0){  //skydemon
                rdrfiletype="flightplan";
                rdr.readAsText(f[0]);
            }
        }

        rdr.onload=e=>{
            let s=rdr.result;
            if (rdrfiletype=="ep1"){
                cbfun(read_ep1(s));
            } else if (rdrfiletype=="efp"){
                let ar = new Uint16Array(s); //words - short ints
                loadedPlan.start32bit=(new Uint32Array(s,0,1))[0];

                //initial 2 words:  ??? meaning  keep the same.
                let pos=2;
                let wpnum=ar[pos]; //waypoint number
                //console.log(wpnum);
                pos+=2;
                for (var i=0;i<wpnum;i++){

                    let desiglen=ar[pos]/2;  //length of designator
                    let desig="";
                    pos+=2;
                    for (var j=pos;j<pos+desiglen;j++)  desig+=String.fromCharCode(ar[j]);
                    loadedPlan[i]={Waypoint:desig};
                    pos=j;

                    let nmlen=ar[pos]/2;  //length of name
                    let nm="";
                    pos+=2;
                    for (var j=pos;j<pos+nmlen;j++)    nm+=String.fromCharCode(ar[j]);
                    //console.log("name",nm);
                    loadedPlan[i].des=nm;
                    pos=j;

                    let dv=new DataView(s,pos*2,24);
                    for (var j=0;j<3;j++){
                        let res=dv.getFloat64(j*8,8,true);
                        if (j==0)       {loadedPlan[i].coords={lng:res};}
                        else if (j==1)  {loadedPlan[i].coords.lat=res;}
                        else {loadedPlan[i].elev=res;}
                    }
                    pos+=12;
                }
                let legnum=ar[pos];  //number of legs
                pos+=2;
                for (i=0;i<legnum;i++){
                    let dv=new DataView(s,pos*2,32);
                    for (j=0;j<4;j++){
                        let res=dv.getFloat64(j*8,8,true);
                        if (j==0){loadedPlan[i].altit=res;}
                        else if (j==1){loadedPlan[i].Spd=res;}
                        else if (j==2){loadedPlan[i].fuelc=res;}
                        else ;
                        //console.log(fld,res);
                    }
                    pos+=17;  //extra blank word at end of 16 words for 4 floats
                }
                //followed by 36 bytes of 0
                loadedPlan.route=(loadedPlan[0].des?loadedPlan[0].des:loadedPlan[0].Waypoint)+" to "+(loadedPlan[loadedPlan.length-1].des?loadedPlan[loadedPlan.length-1].des:loadedPlan[loadedPlan.length-1].Waypoint);
                cbfun(loadedPlan);
            } else if (rdrfiletype=="gpx"){
                cbfun(read_gpx(rdr.result));
            } else if (rdrfiletype=="flightplan"){
                cbfun(read_skydemon(rdr.result));
            }
        };

    };


    const svfx=(fp,ext)=>{
        ext=ext.slice(4);
        ext=".gpx";
        let sv=(content,fnm)=>{
            //alert(mobile);
            let a = document.createElement("a");
            let file=new Blob([content])  ;
            let url = URL.createObjectURL(file);
            a.href = url;
            a.download = fnm;
            document.body.appendChild(a);
            a.click();
            if (rs.isMobile){
                alert("mobile");
                let savewin=window.open();
                savewin.document.write(
                "<script>alert('Saved');</script>"
                );
            }
        };


        if (fp.length>1){
            let filename=rdrfilename?rdrfilename+ext:fp[0].Waypoint+" - "+fp[fp.length-1].Waypoint+ext;
            if (ext=="ep1"){
                //console.log(fp);
                let str="Route='"+fp.route+"'"+"\r\n";
                let l=fp.length;
                str+="NumberOfPoints="+l+"\r\n";
                for (let i=0;i<l;i++){
                    let shiftup=i>0?i-1:0;
                    str+=   "Name='"+fp[i].des+"' "+
                            "Desig='"+fp[i].Waypoint+"' "+
                            "In_FP='yes' In_EET='no' "+
                            "Frequency='"+(fp[i].freq||"")+"' "+
                            "Nav_freq='"+(fp[i].navfreq||"")+"' "+
                            "Elevation='"+Math.round((fp[i].elev||0)*3.28084)+"' "+
                            "Lat="+(-fp[i].coords.lat).toFixed(7)+" "+
                            "Long="+fp[i].coords.lng.toFixed(7)+" "+
                            "TAS="+((fp[shiftup].Spd||0)/0.514444).toFixed(7)+" "+
                            "FUEL_CONS="+((fp[shiftup].fuelc||0)/3.78541).toFixed(6)+" "+
                            "TTRUE="+(Number(fp[shiftup].TRK)||0).toFixed(7)+" "+
                            "HEIGHT="+(i==0?-2:Math.round(((fp[i-1].altit||0)/100)*3.28084)).toFixed(7)+" "+
                            "\r\n";
                }
                sv(str,filename+"."+ext);
            } else if(ext=="efp"){
                //calculate array length
                let l=fp.length;
                //console.log(l);
                let n=46;
                for(let i=0;i<l;i++){
                    //console.log(fp[i].Waypoint.length,fp[i].des.length);
                    n+= (fp[i].Waypoint.length)*2
                        +(fp[i].des.length)*2
                        +32;
                }
                n+=34*(l-1);

                //write
                let buffer; let dv;
                buffer = new ArrayBuffer(n);
                dv = new DataView(buffer);
                let p=0;
                if (!loadedPlan.start32bit)loadedPlan.start32bit=15663106;
                //console.log(loadedPlan.start32bit);
                dv.setUint32(p,loadedPlan.start32bit,true);         p+=4;
                dv.setUint32(p,l,true);                             p+=4;
                for (i=0;i<l;i++){
                    let wpl=fp[i].Waypoint.length;
                    dv.setUint32(p,wpl*2,true);                       p+=4;
                    for (let j=0;j<wpl;j++){
                        dv.setUint16(p,fp[i].Waypoint.charCodeAt(j),true);  p+=2;
                    }
                    let desl=fp[i].des.length;
                    dv.setUint32(p,desl*2,true);                      p+=4;
                     for (let j=0;j<desl;j++){
                        dv.setUint16(p,fp[i].des.charCodeAt(j),true);       p+=2;
                    }
                    dv.setFloat64(p,fp[i].coords.lng,true);         p+=8;
                    dv.setFloat64(p,fp[i].coords.lat,true);         p+=8;
                    dv.setFloat64(p,fp[i].elev,true);               p+=8;
                }
                dv.setUint16(p,l-1,true);                           p+=2;
                for (i=0;i<l-1;i++){
                    dv.setUint16(p,0,true);                         p+=2;
                    dv.setFloat64(p,fp[i].altit?fp[i].altit:0,true);    p+=8;
                    dv.setFloat64(p,fp[i].Spd?fp[i].Spd:0,true);    p+=8;
                    dv.setFloat64(p,fp[i].fuelc?fp[i].fuelc:0,true);p+=8;
                    dv.setFloat64(p,0,true);                        p+=8;
                }
                /*for (i=0;i<11;i++){
                    dv.setUint32(p,0,true);                         p+=4;
                }*/
                //console.log(p);
                sv(buffer,filename+"."+ext);
            } else if (ext==".gpx"){
                let s=`<?xml version="1.0" encoding="utf-8"?><gpx creator="Windy.com" version="1.1" xmlns="http://www.topografix.com/GPX/1/1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
                <rte><name>${filename} </name>
                `;
                for (let i=0; i<fp.length; i++){
                    let tm= new Date(fp[i].tcor||fp[i].t).toISOString().slice(0,-5)+"Z";
                    s+=
                    `<rtept lat="${fp[i].coords.lat}" lon="${fp[i].coords.lng}">
                        <name>${fp[i].Waypoint}</name>
                        <time>${tm}</time>
                        <ele>${fp[i].altit}</ele>
                        <extensions>
                            <speed>${fp[i].spd}</speed>
                            <tset>${fp[i].tset?true:false}</tset>
                            <step>${fp[i].step?true:false}</step>
                            <agl>${fp[i].agl?true:false}</agl>
                        </extensions>
                    </rtept>`;     //specify true or false else "undefined" string entered into gpx
                }
                s+=`</trk></gpx>`;
                sv(s,filename);
            }
        }
    };

    var loadsave = {rdfx,svfx};

var rules = [{ "rule": "Morocco", "beg": { "month": "May", "day": "5", "at": "3:00", "save": "-1:00" }, "end": { "month": "Jun", "day": "9", "at": "2:00", "save": "0" } }, { "rule": "Troll", "beg": { "month": "Mar", "day": "lastSun", "at": "1:00u", "save": "2:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "1:00u", "save": "0:00" } }, { "rule": "EUAsia", "beg": { "month": "Mar", "day": "lastSun", "at": "1:00u", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "1:00u", "save": "0" } }, { "rule": "E-EurAsia", "beg": { "month": "Mar", "day": "lastSun", "at": "0:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "0:00", "save": "0" } }, { "rule": "Iran", "beg": { "month": "Mar", "day": "20", "at": "24:00", "save": "1:00" }, "end": { "month": "Sep", "day": "20", "at": "24:00", "save": "0" } }, { "rule": "Zion", "beg": { "month": "Mar", "day": "Fri>=23", "at": "2:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "2:00", "save": "0" } }, { "rule": "Jordan", "beg": { "month": "Mar", "day": "lastThu", "at": "24:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastFri", "at": "0:00s", "save": "0" } }, { "rule": "Lebanon", "beg": { "month": "Mar", "day": "lastSun", "at": "0:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "0:00", "save": "0" } }, { "rule": "Palestine", "end": { "month": "Oct", "day": "lastSat", "at": "1:00", "save": "0" }, "beg": { "month": "Mar", "day": "lastFri", "at": "0:00", "save": "1:00" } }, { "rule": "Syria", "beg": { "month": "Mar", "day": "lastFri", "at": "0:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastFri", "at": "0:00", "save": "0" } }, { "rule": "AS", "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:00s", "save": "0" }, "end": { "month": "Oct", "day": "Sun>=1", "at": "2:00s", "save": "1:00" } }, { "rule": "AT", "end": { "month": "Oct", "day": "Sun>=1", "at": "2:00s", "save": "1:00" }, "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:00s", "save": "0" } }, { "rule": "AV", "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:00s", "save": "0" }, "end": { "month": "Oct", "day": "Sun>=1", "at": "2:00s", "save": "1:00" } }, { "rule": "AN", "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:00s", "save": "0" }, "end": { "month": "Oct", "day": "Sun>=1", "at": "2:00s", "save": "1:00" } }, { "rule": "LH", "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:00", "save": "0" }, "end": { "month": "Oct", "day": "Sun>=1", "at": "2:00", "save": "0:30" } }, { "rule": "Fiji", "beg": { "month": "Jan", "day": "Sun>=12", "at": "3:00", "save": "0" }, "end": { "month": "Nov", "day": "Sun>=8", "at": "2:00", "save": "1:00" } }, { "rule": "NZ", "end": { "month": "Sep", "day": "lastSun", "at": "2:00s", "save": "1:00" }, "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:00s", "save": "0" } }, { "rule": "Chatham", "end": { "month": "Sep", "day": "lastSun", "at": "2:45s", "save": "1:00" }, "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:45s", "save": "0" } }, { "rule": "WS", "beg": { "month": "Apr", "day": "Sun>=1", "at": "4:00", "save": "0" }, "end": { "month": "Sep", "day": "lastSun", "at": "3:00", "save": "1" } }, { "rule": "Eire", "beg": { "month": "Mar", "day": "lastSun", "at": "1:00u", "save": "0" }, "end": { "month": "Oct", "day": "lastSun", "at": "1:00u", "save": "-1:00" } }, { "rule": "EU", "beg": { "month": "Mar", "day": "lastSun", "at": "1:00u", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "1:00u", "save": "0" } }, { "rule": "W-Eur", "beg": { "month": "Mar", "day": "lastSun", "at": "1:00s", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "1:00s", "save": "0" } }, { "rule": "C-Eur", "beg": { "month": "Mar", "day": "lastSun", "at": "2:00s", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "2:00s", "save": "0" } }, { "rule": "E-Eur", "beg": { "month": "Mar", "day": "lastSun", "at": "0:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "0:00", "save": "0" } }, { "rule": "Thule", "beg": { "month": "Mar", "day": "Sun>=8", "at": "2:00", "save": "1:00" }, "end": { "month": "Nov", "day": "Sun>=1", "at": "2:00", "save": "0" } }, { "rule": "Moldova", "beg": { "month": "Mar", "day": "lastSun", "at": "2:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "3:00", "save": "0" } }, { "rule": "US", "beg": { "month": "Mar", "day": "Sun>=8", "at": "2:00", "save": "1:00" }, "end": { "month": "Nov", "day": "Sun>=1", "at": "2:00", "save": "0" } }, { "rule": "Canada", "beg": { "month": "Mar", "day": "Sun>=8", "at": "2:00", "save": "1:00" }, "end": { "month": "Nov", "day": "Sun>=1", "at": "2:00", "save": "0" } }, { "rule": "Mexico", "beg": { "month": "Apr", "day": "Sun>=1", "at": "2:00", "save": "1:00" }, "end": { "month": "Oct", "day": "lastSun", "at": "2:00", "save": "0" } }, { "rule": "Cuba", "end": { "month": "Nov", "day": "Sun>=1", "at": "0:00s", "save": "0" }, "beg": { "month": "Mar", "day": "Sun>=8", "at": "0:00s", "save": "1:00" } }, { "rule": "Haiti", "beg": { "month": "Mar", "day": "Sun>=8", "at": "2:00", "save": "1:00" }, "end": { "month": "Nov", "day": "Sun>=1", "at": "2:00", "save": "0" } }, { "rule": "Chile", "beg": { "month": "Apr", "day": "Sun>=2", "at": "3:00u", "save": "0" }, "end": { "month": "Sep", "day": "Sun>=2", "at": "4:00u", "save": "1:00" } }, { "rule": "Para", "end": { "month": "Oct", "day": "Sun>=1", "at": "0:00", "save": "1:00" }, "beg": { "month": "Mar", "day": "Sun>=22", "at": "0:00", "save": "0" } }];

var regions = [{"reg": "Africa/Algiers", "rule": "-", "offs": "1:00"}, {"reg": "Atlantic/Cape_Verde", "rule": "-", "offs": "-1:00"}, {"reg": "Africa/Ndjamena", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Abidjan", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Cairo", "rule": "Egypt", "offs": "2:00"}, {"reg": "Africa/Accra", "rule": "Ghana", "offs": "0:00"}, {"reg": "Africa/Bissau", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Nairobi", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Monrovia", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Tripoli", "rule": "-", "offs": "2:00"}, {"reg": "Indian/Mauritius", "rule": "Mauritius", "offs": "4:00"}, {"reg": "Africa/Casablanca", "rule": "Morocco", "offs": "1:00"}, {"reg": "Africa/El_Aaiun", "rule": "Morocco", "offs": "1:00"}, {"reg": "Africa/Maputo", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Windhoek", "rule": "Namibia", "offs": "2:00"}, {"reg": "Africa/Lagos", "rule": "-", "offs": "1:00"}, {"reg": "Indian/Reunion", "rule": "-", "offs": "4:00"}, {"reg": "Africa/Sao_Tome", "rule": "-", "offs": "0:00"}, {"reg": "Indian/Mahe", "rule": "-", "offs": "4:00"}, {"reg": "Africa/Johannesburg", "rule": "SA", "offs": "2:00"}, {"reg": "Africa/Khartoum", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Juba", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Tunis", "rule": "Tunisia", "offs": "1:00"}, {"reg": "Antarctica/Casey", "rule": "-", "offs": "8:00"}, {"reg": "Antarctica/Davis", "rule": "-", "offs": "7:00"}, {"reg": "Antarctica/Mawson", "rule": "-", "offs": "5:00"}, {"reg": "Indian/Kerguelen", "rule": "-", "offs": "5:00"}, {"reg": "Antarctica/DumontDUrville", "rule": "-", "offs": "10:00"}, {"reg": "Antarctica/Syowa", "rule": "-", "offs": "3:00"}, {"reg": "Antarctica/Troll", "rule": "Troll", "offs": "0:00"}, {"reg": "Antarctica/Vostok", "rule": "-", "offs": "6:00"}, {"reg": "Antarctica/Rothera", "rule": "-", "offs": "-3:00"}, {"reg": "Asia/Kabul", "rule": "-", "offs": "4:30"}, {"reg": "Asia/Yerevan", "rule": "Armenia", "offs": "4:00"}, {"reg": "Asia/Baku", "rule": "Azer", "offs": "4:00"}, {"reg": "Asia/Dhaka", "rule": "Dhaka", "offs": "6:00"}, {"reg": "Asia/Thimphu", "rule": "-", "offs": "6:00"}, {"reg": "Indian/Chagos", "rule": "-", "offs": "6:00"}, {"reg": "Asia/Brunei", "rule": "-", "offs": "8:00"}, {"reg": "Asia/Yangon", "rule": "-", "offs": "6:30"}, {"reg": "Asia/Shanghai", "rule": "PRC", "offs": "8:00"}, {"reg": "Asia/Urumqi", "rule": "-", "offs": "6:00"}, {"reg": "Asia/Hong_Kong", "rule": "HK", "offs": "8:00"}, {"reg": "Asia/Taipei", "rule": "Taiwan", "offs": "8:00"}, {"reg": "Asia/Macau", "rule": "Macau", "offs": "8:00"}, {"reg": "Asia/Nicosia", "rule": "EUAsia", "offs": "2:00"}, {"reg": "Asia/Famagusta", "rule": "EUAsia", "offs": "2:00"}, {"reg": "Asia/Tbilisi", "rule": "-", "offs": "4:00"}, {"reg": "Asia/Dili", "rule": "-", "offs": "9:00"}, {"reg": "Asia/Kolkata", "rule": "-", "offs": "5:30"}, {"reg": "Asia/Jakarta", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Pontianak", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Makassar", "rule": "-", "offs": "8:00"}, {"reg": "Asia/Jayapura", "rule": "-", "offs": "9:00"}, {"reg": "Asia/Tehran", "rule": "Iran", "offs": "3:30"}, {"reg": "Asia/Baghdad", "rule": "Iraq", "offs": "3:00"}, {"reg": "Asia/Jerusalem", "rule": "Zion", "offs": "2:00"}, {"reg": "Asia/Tokyo", "rule": "Japan", "offs": "9:00"}, {"reg": "Asia/Amman", "rule": "Jordan", "offs": "2:00"}, {"reg": "Asia/Almaty", "rule": "-", "offs": "6:00"}, {"reg": "Asia/Qyzylorda", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Qostanay", "rule": "-", "offs": "6:00"}, {"reg": "Asia/Aqtobe", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Aqtau", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Atyrau", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Oral", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Bishkek", "rule": "-", "offs": "6:00"}, {"reg": "Asia/Seoul", "rule": "ROK", "offs": "9:00"}, {"reg": "Asia/Pyongyang", "rule": "-", "offs": "9:00"}, {"reg": "Asia/Beirut", "rule": "Lebanon", "offs": "2:00"}, {"reg": "Asia/Kuala_Lumpur", "rule": "-", "offs": "8:00"}, {"reg": "Asia/Kuching", "rule": "-", "offs": "8:00"}, {"reg": "Indian/Maldives", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Hovd", "rule": "Mongol", "offs": "7:00"}, {"reg": "Asia/Ulaanbaatar", "rule": "Mongol", "offs": "8:00"}, {"reg": "Asia/Choibalsan", "rule": "Mongol", "offs": "8:00"}, {"reg": "Asia/Kathmandu", "rule": "-", "offs": "5:45"}, {"reg": "Asia/Karachi", "rule": "Pakistan", "offs": "5:00"}, {"reg": "Asia/Gaza", "rule": "Palestine", "offs": "2:00"}, {"reg": "Asia/Hebron", "rule": "Palestine", "offs": "2:00"}, {"reg": "Asia/Manila", "rule": "Phil", "offs": "8:00"}, {"reg": "Asia/Qatar", "rule": "-", "offs": "3:00"}, {"reg": "Asia/Riyadh", "rule": "-", "offs": "3:00"}, {"reg": "Asia/Singapore", "rule": "-", "offs": "8:00"}, {"reg": "Asia/Colombo", "rule": "-", "offs": "5:30"}, {"reg": "Asia/Damascus", "rule": "Syria", "offs": "2:00"}, {"reg": "Asia/Dushanbe", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Bangkok", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Ashgabat", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Dubai", "rule": "-", "offs": "4:00"}, {"reg": "Asia/Samarkand", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Tashkent", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Ho_Chi_Minh", "rule": "-", "offs": "7:00"}, {"reg": "Australia/Darwin", "rule": "Aus", "offs": "9:30"}, {"reg": "Australia/Perth", "rule": "AW", "offs": "8:00"}, {"reg": "Australia/Eucla", "rule": "AW  +0845/+094", "offs": "8:45"}, {"reg": "Australia/Brisbane", "rule": "AQ", "offs": "10:00"}, {"reg": "Australia/Lindeman", "rule": "Holiday", "offs": "10:00"}, {"reg": "Australia/Adelaide", "rule": "AS", "offs": "9:30"}, {"reg": "Australia/Hobart", "rule": "AT", "offs": "10:00"}, {"reg": "Australia/Currie", "rule": "AT", "offs": "10:00"}, {"reg": "Australia/Melbourne", "rule": "AV", "offs": "10:00"}, {"reg": "Australia/Sydney", "rule": "AN", "offs": "10:00"}, {"reg": "Australia/Broken_Hill", "rule": "AS", "offs": "9:30"}, {"reg": "Australia/Lord_Howe", "rule": "LH", "offs": "10:30"}, {"reg": "Antarctica/Macquarie", "rule": "-", "offs": "11:00"}, {"reg": "Indian/Christmas", "rule": "-", "offs": "7:00"}, {"reg": "Indian/Cocos", "rule": "-", "offs": "6:30"}, {"reg": "Pacific/Fiji", "rule": "Fiji", "offs": "12:00"}, {"reg": "Pacific/Gambier", "rule": "-", "offs": "-9:00"}, {"reg": "Pacific/Marquesas", "rule": "-", "offs": "-9:30"}, {"reg": "Pacific/Tahiti", "rule": "-", "offs": "-10:00"}, {"reg": "Pacific/Guam", "rule": "-", "offs": "10:00"}, {"reg": "Pacific/Tarawa", "rule": "-", "offs": "12:00"}, {"reg": "Pacific/Enderbury", "rule": "-", "offs": "13:00"}, {"reg": "Pacific/Kiritimati", "rule": "-", "offs": "14:00"}, {"reg": "Pacific/Majuro", "rule": "-", "offs": "12:00"}, {"reg": "Pacific/Kwajalein", "rule": "-", "offs": "12:00"}, {"reg": "Pacific/Chuuk", "rule": "-", "offs": "10:00"}, {"reg": "Pacific/Pohnpei", "rule": "-", "offs": "11:00"}, {"reg": "Pacific/Kosrae", "rule": "-", "offs": "11:00"}, {"reg": "Pacific/Nauru", "rule": "-", "offs": "12:00"}, {"reg": "Pacific/Noumea", "rule": "NC", "offs": "11:00"}, {"reg": "Pacific/Auckland", "rule": "NZ", "offs": "12:00"}, {"reg": "Pacific/Chatham", "rule": "Chatham", "offs": "12:45"}, {"reg": "Pacific/Rarotonga", "rule": "Cook", "offs": "-10:00"}, {"reg": "Pacific/Niue", "rule": "-", "offs": "-11:00"}, {"reg": "Pacific/Norfolk", "rule": "AN", "offs": "11:00"}, {"reg": "Pacific/Palau", "rule": "-", "offs": "9:00"}, {"reg": "Pacific/Port_Moresby", "rule": "-", "offs": "10:00"}, {"reg": "Pacific/Bougainville", "rule": "-", "offs": "11:00"}, {"reg": "Pacific/Pitcairn", "rule": "-", "offs": "-8:00"}, {"reg": "Pacific/Pago_Pago", "rule": "-", "offs": "-11:00"}, {"reg": "Pacific/Apia", "rule": "WS", "offs": "13:00"}, {"reg": "Pacific/Guadalcanal", "rule": "-", "offs": "11:00"}, {"reg": "Pacific/Fakaofo", "rule": "-", "offs": "13:00"}, {"reg": "Pacific/Tongatapu", "rule": "Tonga", "offs": "13:00"}, {"reg": "Pacific/Funafuti", "rule": "-", "offs": "12:00"}, {"reg": "Pacific/Wake", "rule": "-", "offs": "12:00"}, {"reg": "Pacific/Efate", "rule": "Vanuatu", "offs": "11:00"}, {"reg": "Pacific/Wallis", "rule": "-", "offs": "12:00"}, {"reg": "Europe/London", "rule": "EU", "offs": "0:00"}, {"reg": "Europe/Dublin", "rule": "Eire", "offs": "1:00"}, {"reg": "WET", "rule": "EU", "offs": "0:00"}, {"reg": "CET", "rule": "C-Eur", "offs": "1:00"}, {"reg": "MET", "rule": "C-Eur", "offs": "1:00"}, {"reg": "EET", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Tirane", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Andorra", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Vienna", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Minsk", "rule": "-", "offs": "3:00"}, {"reg": "Europe/Brussels", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Sofia", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Prague", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Copenhagen", "rule": "EU", "offs": "1:00"}, {"reg": "Atlantic/Faroe", "rule": "EU", "offs": "0:00"}, {"reg": "America/Danmarkshavn", "rule": "-", "offs": "0:00"}, {"reg": "America/Scoresbysund", "rule": "EU", "offs": "-1:00"}, {"reg": "America/Godthab", "rule": "EU", "offs": "-3:00"}, {"reg": "America/Thule", "rule": "Thule", "offs": "-4:00"}, {"reg": "Europe/Tallinn", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Helsinki", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Paris", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Berlin", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Gibraltar", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Athens", "rule": "-", "offs": ":00"}, {"reg": "Europe/Budapest", "rule": "EU", "offs": "1:00"}, {"reg": "Atlantic/Reykjavik", "rule": "-", "offs": "0:00"}, {"reg": "Europe/Rome", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Riga", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Vilnius", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Luxembourg", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Malta", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Chisinau", "rule": "Moldova", "offs": "2:00"}, {"reg": "Europe/Monaco", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Amsterdam", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Oslo", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Warsaw", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Lisbon", "rule": "EU", "offs": "0:00"}, {"reg": "Atlantic/Azores", "rule": "EU", "offs": "-1:00"}, {"reg": "Atlantic/Madeira", "rule": "EU", "offs": "0:00"}, {"reg": "Europe/Bucharest", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Kaliningrad", "rule": "-", "offs": "2:00"}, {"reg": "Europe/Moscow", "rule": "-", "offs": "3:00"}, {"reg": "Europe/Simferopol", "rule": "-", "offs": "3:00"}, {"reg": "Europe/Astrakhan", "rule": "-", "offs": "4:00"}, {"reg": "Europe/Volgograd", "rule": "-", "offs": "4:00"}, {"reg": "Europe/Saratov", "rule": "-", "offs": "4:00"}, {"reg": "Europe/Kirov", "rule": "-", "offs": "3:00"}, {"reg": "Europe/Samara", "rule": "-", "offs": "4:00"}, {"reg": "Europe/Ulyanovsk", "rule": "-", "offs": "4:00"}, {"reg": "Asia/Yekaterinburg", "rule": "-", "offs": "5:00"}, {"reg": "Asia/Omsk", "rule": "-", "offs": "6:00"}, {"reg": "Asia/Barnaul", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Novosibirsk", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Tomsk", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Novokuznetsk", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Krasnoyarsk", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Irkutsk", "rule": "-", "offs": "8:00"}, {"reg": "Asia/Chita", "rule": "-", "offs": "9:00"}, {"reg": "Asia/Yakutsk", "rule": "-", "offs": "9:00"}, {"reg": "Asia/Vladivostok", "rule": "-", "offs": "10:00"}, {"reg": "Asia/Khandyga", "rule": "-", "offs": "9:00"}, {"reg": "Asia/Sakhalin", "rule": "-", "offs": "11:00"}, {"reg": "Asia/Magadan", "rule": "-", "offs": "11:00"}, {"reg": "Asia/Srednekolymsk", "rule": "-", "offs": "11:00"}, {"reg": "Asia/Ust-Nera", "rule": "-", "offs": "10:00"}, {"reg": "Asia/Kamchatka", "rule": "-", "offs": "12:00"}, {"reg": "Asia/Anadyr", "rule": "-", "offs": "12:00"}, {"reg": "Europe/Belgrade", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Madrid", "rule": "EU", "offs": "1:00"}, {"reg": "Africa/Ceuta", "rule": "EU", "offs": "1:00"}, {"reg": "Atlantic/Canary", "rule": "EU", "offs": "0:00"}, {"reg": "Europe/Stockholm", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Zurich", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Istanbul", "rule": "-", "offs": "3:00"}, {"reg": "Europe/Kiev", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Uzhgorod", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Zaporozhye", "rule": "EU", "offs": "2:00"}, {"reg": "EST", "rule": "-", "offs": "-5:00"}, {"reg": "MST", "rule": "-", "offs": "-7:00"}, {"reg": "HST", "rule": "-", "offs": "-10:00"}, {"reg": "EST5EDT", "rule": "US", "offs": "-5:00"}, {"reg": "CST6CDT", "rule": "US", "offs": "-6:00"}, {"reg": "MST7MDT", "rule": "US", "offs": "-7:00"}, {"reg": "PST8PDT", "rule": "US", "offs": "-8:00"}, {"reg": "America/New_York", "rule": "US", "offs": "-5:00"}, {"reg": "America/Chicago", "rule": "US", "offs": "-6:00"}, {"reg": "America/North_Dakota/Center", "rule": "US", "offs": "-6:00"}, {"reg": "America/North_Dakota/New_Salem", "rule": "US", "offs": "-6:00"}, {"reg": "America/North_Dakota/Beulah", "rule": "US", "offs": "-6:00"}, {"reg": "America/Denver", "rule": "US", "offs": "-7:00"}, {"reg": "America/Los_Angeles", "rule": "US", "offs": "-8:00"}, {"reg": "America/Juneau", "rule": "US", "offs": "-9:00"}, {"reg": "America/Sitka", "rule": "US", "offs": "-9:00"}, {"reg": "America/Metlakatla", "rule": "US", "offs": "-9:00"}, {"reg": "America/Yakutat", "rule": "US", "offs": "-9:00"}, {"reg": "America/Anchorage", "rule": "US", "offs": "-9:00"}, {"reg": "America/Nome", "rule": "US", "offs": "-9:00"}, {"reg": "America/Adak", "rule": "US", "offs": "-10:00"}, {"reg": "Pacific/Honolulu", "rule": "-", "offs": "-10:00"}, {"reg": "America/Phoenix", "rule": "-", "offs": "-7:00"}, {"reg": "America/Boise", "rule": "US", "offs": "-7:00"}, {"reg": "America/Indiana/Indianapolis", "rule": "US", "offs": "-5:00"}, {"reg": "America/Indiana/Marengo", "rule": "US", "offs": "-5:00"}, {"reg": "America/Indiana/Vincennes", "rule": "US", "offs": "-5:00"}, {"reg": "America/Indiana/Tell_City", "rule": "US", "offs": "-6:00"}, {"reg": "America/Indiana/Petersburg", "rule": "US", "offs": "-5:00"}, {"reg": "America/Indiana/Knox", "rule": "US", "offs": "-6:00"}, {"reg": "America/Indiana/Winamac", "rule": "US", "offs": "-5:00"}, {"reg": "America/Indiana/Vevay", "rule": "US", "offs": "-5:00"}, {"reg": "America/Kentucky/Louisville", "rule": "US", "offs": "-5:00"}, {"reg": "America/Kentucky/Monticello", "rule": "US", "offs": "-5:00"}, {"reg": "America/Detroit", "rule": "US", "offs": "-5:00"}, {"reg": "America/Menominee", "rule": "US", "offs": "-6:00"}, {"reg": "America/St_Johns", "rule": "Canada", "offs": "-3:30"}, {"reg": "America/Goose_Bay", "rule": "Canada", "offs": "-4:00"}, {"reg": "America/Halifax", "rule": "Canada", "offs": "-4:00"}, {"reg": "America/Glace_Bay", "rule": "Canada", "offs": "-4:00"}, {"reg": "America/Moncton", "rule": "Canada", "offs": "-4:00"}, {"reg": "America/Blanc-Sablon", "rule": "-", "offs": "-4:00"}, {"reg": "America/Toronto", "rule": "Canada", "offs": "-5:00"}, {"reg": "America/Thunder_Bay", "rule": "Canada", "offs": "-5:00"}, {"reg": "America/Nipigon", "rule": "Canada", "offs": "-5:00"}, {"reg": "America/Rainy_River", "rule": "Canada", "offs": "-6:00"}, {"reg": "America/Atikokan", "rule": "-", "offs": "-5:00"}, {"reg": "America/Winnipeg", "rule": "Canada", "offs": "-6:00"}, {"reg": "America/Regina", "rule": "-", "offs": "-6:00"}, {"reg": "America/Swift_Current", "rule": "-", "offs": "-6:00"}, {"reg": "America/Edmonton", "rule": "Canada", "offs": "-7:00"}, {"reg": "America/Vancouver", "rule": "Canada", "offs": "-8:00"}, {"reg": "America/Dawson_Creek", "rule": "-", "offs": "-7:00"}, {"reg": "America/Fort_Nelson", "rule": "-", "offs": "-7:00"}, {"reg": "America/Creston", "rule": "-", "offs": "-7:00"}, {"reg": "America/Pangnirtung", "rule": "Canada", "offs": "-5:00"}, {"reg": "America/Iqaluit", "rule": "Canada", "offs": "-5:00"}, {"reg": "America/Resolute", "rule": "Canada", "offs": "-6:00"}, {"reg": "America/Rankin_Inlet", "rule": "Canada", "offs": "-6:00"}, {"reg": "America/Cambridge_Bay", "rule": "Canada", "offs": "-7:00"}, {"reg": "America/Yellowknife", "rule": "Canada", "offs": "-7:00"}, {"reg": "America/Inuvik", "rule": "Canada", "offs": "-7:00"}, {"reg": "America/Whitehorse", "rule": "Canada", "offs": "-8:00"}, {"reg": "America/Dawson", "rule": "Canada", "offs": "-8:00"}, {"reg": "America/Cancun", "rule": "-", "offs": "-5:00"}, {"reg": "America/Merida", "rule": "Mexico", "offs": "-6:00"}, {"reg": "America/Matamoros", "rule": "US", "offs": "-6:00"}, {"reg": "America/Monterrey", "rule": "Mexico", "offs": "-6:00"}, {"reg": "America/Mexico_City", "rule": "Mexico", "offs": "-6:00"}, {"reg": "America/Ojinaga", "rule": "US", "offs": "-7:00"}, {"reg": "America/Chihuahua", "rule": "Mexico", "offs": "-7:00"}, {"reg": "America/Hermosillo", "rule": "-", "offs": "-7:00"}, {"reg": "America/Mazatlan", "rule": "Mexico", "offs": "-7:00"}, {"reg": "America/Bahia_Banderas", "rule": "Mexico", "offs": "-6:00"}, {"reg": "America/Tijuana", "rule": "US", "offs": "-8:00"}, {"reg": "America/Nassau", "rule": "US", "offs": "-5:00"}, {"reg": "America/Barbados", "rule": "Barb", "offs": "-4:00"}, {"reg": "America/Belize", "rule": "Belize", "offs": "-6:00"}, {"reg": "Atlantic/Bermuda", "rule": "US", "offs": "-4:00"}, {"reg": "America/Costa_Rica", "rule": "CR", "offs": "-6:00"}, {"reg": "America/Havana", "rule": "Cuba", "offs": "-5:00"}, {"reg": "America/Santo_Domingo", "rule": "-", "offs": "-4:00"}, {"reg": "America/El_Salvador", "rule": "Salv", "offs": "-6:00"}, {"reg": "America/Guatemala", "rule": "Guat", "offs": "-6:00"}, {"reg": "America/Port-au-Prince", "rule": "Haiti", "offs": "-5:00"}, {"reg": "America/Tegucigalpa", "rule": "Hond", "offs": "-6:00"}, {"reg": "America/Jamaica", "rule": "-", "offs": "-5:00"}, {"reg": "America/Martinique", "rule": "-", "offs": "-4:00"}, {"reg": "America/Managua", "rule": "Nic", "offs": "-6:00"}, {"reg": "America/Panama", "rule": "-", "offs": "-5:00"}, {"reg": "America/Puerto_Rico", "rule": "-", "offs": "-4:00"}, {"reg": "America/Miquelon", "rule": "Canada", "offs": "-3:00"}, {"reg": "America/Grand_Turk", "rule": "US", "offs": "-5:00"}, {"reg": "America/Argentina/Buenos_Aires", "rule": "Arg", "offs": "-3:00"}, {"reg": "America/Argentina/Cordoba", "rule": "Arg", "offs": "-3:00"}, {"reg": "America/Argentina/Salta", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/Tucuman", "rule": "Arg", "offs": "-3:00"}, {"reg": "America/Argentina/La_Rioja", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/San_Juan", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/Jujuy", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/Catamarca", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/Mendoza", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/San_Luis", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/Rio_Gallegos", "rule": "-", "offs": "-3:00"}, {"reg": "America/Argentina/Ushuaia", "rule": "-", "offs": "-3:00"}, {"reg": "America/La_Paz", "rule": "-", "offs": "-4:00"}, {"reg": "America/Noronha", "rule": "-", "offs": "-2:00"}, {"reg": "America/Belem", "rule": "-", "offs": "-3:00"}, {"reg": "America/Santarem", "rule": "-", "offs": "-3:00"}, {"reg": "America/Fortaleza", "rule": "-", "offs": "-3:00"}, {"reg": "America/Recife", "rule": "-", "offs": "-3:00"}, {"reg": "America/Araguaina", "rule": "-", "offs": "-3:00"}, {"reg": "America/Maceio", "rule": "-", "offs": "-3:00"}, {"reg": "America/Bahia", "rule": "-", "offs": "-3:00"}, {"reg": "America/Sao_Paulo", "rule": "Brazil", "offs": "-3:00"}, {"reg": "America/Campo_Grande", "rule": "Brazil", "offs": "-4:00"}, {"reg": "America/Cuiaba", "rule": "Brazil", "offs": "-4:00"}, {"reg": "America/Porto_Velho", "rule": "-", "offs": "-4:00"}, {"reg": "America/Boa_Vista", "rule": "-", "offs": "-4:00"}, {"reg": "America/Manaus", "rule": "-", "offs": "-4:00"}, {"reg": "America/Eirunepe", "rule": "-", "offs": "-5:00"}, {"reg": "America/Rio_Branco", "rule": "-", "offs": "-5:00"}, {"reg": "America/Santiago", "rule": "Chile", "offs": "-4:00"}, {"reg": "America/Punta_Arenas", "rule": "-", "offs": "-3:00"}, {"reg": "Pacific/Easter", "rule": "Chile", "offs": "-6:00"}, {"reg": "Antarctica/Palmer", "rule": "-", "offs": "-3:00"}, {"reg": "America/Bogota", "rule": "CO", "offs": "-5:00"}, {"reg": "America/Curacao", "rule": "-", "offs": "-4:00"}, {"reg": "America/Guayaquil", "rule": "Ecuador", "offs": "-5:00"}, {"reg": "Pacific/Galapagos", "rule": "Ecuador", "offs": "-6:00"}, {"reg": "Atlantic/Stanley", "rule": "-", "offs": "-3:00"}, {"reg": "America/Cayenne", "rule": "-", "offs": "-3:00"}, {"reg": "America/Guyana", "rule": "-", "offs": "-4:00"}, {"reg": "America/Asuncion", "rule": "Para", "offs": "-4:00"}, {"reg": "America/Lima", "rule": "Peru", "offs": "-5:00"}, {"reg": "Atlantic/South_Georgia", "rule": "-", "offs": "-2:00"}, {"reg": "America/Paramaribo", "rule": "-", "offs": "-3:00"}, {"reg": "America/Port_of_Spain", "rule": "-", "offs": "-4:00"}, {"reg": "America/Montevideo", "rule": "Uruguay", "offs": "-3:00"}, {"reg": "America/Caracas", "rule": "-", "offs": "-4:00"}, {"reg": "Etc/GMT", "rule": "-", "offs": ":00"}, {"reg": "Etc/UTC", "rule": "-", "offs": ":00"}, {"reg": "Etc/GMT-14", "rule": "-", "offs": "14:00"}, {"reg": "Etc/GMT-13", "rule": "-", "offs": "13:00"}, {"reg": "Etc/GMT-12", "rule": "-", "offs": "12:00"}, {"reg": "Etc/GMT-11", "rule": "-", "offs": "11:00"}, {"reg": "Etc/GMT-10", "rule": "-", "offs": "10:00"}, {"reg": "Etc/GMT-9", "rule": "-", "offs": "9:00"}, {"reg": "Etc/GMT-8", "rule": "-", "offs": "8:00"}, {"reg": "Etc/GMT-7", "rule": "-", "offs": "7:00"}, {"reg": "Etc/GMT-6", "rule": "-", "offs": "6:00"}, {"reg": "Etc/GMT-5", "rule": "-", "offs": "5:00"}, {"reg": "Etc/GMT-4", "rule": "-", "offs": "4:00"}, {"reg": "Etc/GMT-3", "rule": "-", "offs": "3:00"}, {"reg": "Etc/GMT-2", "rule": "-", "offs": "2:00"}, {"reg": "Etc/GMT-1", "rule": "-", "offs": "1:00"}, {"reg": "Etc/GMT+1", "rule": "-", "offs": "-1:00"}, {"reg": "Etc/GMT+2", "rule": "-", "offs": "-2:00"}, {"reg": "Etc/GMT+3", "rule": "-", "offs": "-3:00"}, {"reg": "Etc/GMT+4", "rule": "-", "offs": "-4:00"}, {"reg": "Etc/GMT+5", "rule": "-", "offs": "-5:00"}, {"reg": "Etc/GMT+6", "rule": "-", "offs": "-6:00"}, {"reg": "Etc/GMT+7", "rule": "-", "offs": "-7:00"}, {"reg": "Etc/GMT+8", "rule": "-", "offs": "-8:00"}, {"reg": "Etc/GMT+9", "rule": "-", "offs": "-9:00"}, {"reg": "Etc/GMT+10", "rule": "-", "offs": "-10:00"}, {"reg": "Etc/GMT+11", "rule": "-", "offs": "-11:00"}, {"reg": "Etc/GMT+12", "rule": "-", "offs": "-12:00"}, {"reg": "Africa/Bamako", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Banjul", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Conakry", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Dakar", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Freetown", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Lome", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Nouakchott", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Ouagadougou", "rule": "-", "offs": "0:00"}, {"reg": "Atlantic/St_Helena", "rule": "-", "offs": "0:00"}, {"reg": "Africa/Addis_Ababa", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Asmara", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Dar_es_Salaam", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Djibouti", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Kampala", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Mogadishu", "rule": "-", "offs": "3:00"}, {"reg": "Indian/Antananarivo", "rule": "-", "offs": "3:00"}, {"reg": "Indian/Comoro", "rule": "-", "offs": "3:00"}, {"reg": "Indian/Mayotte", "rule": "-", "offs": "3:00"}, {"reg": "Africa/Blantyre", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Bujumbura", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Gaborone", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Harare", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Kigali", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Lubumbashi", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Lusaka", "rule": "-", "offs": "2:00"}, {"reg": "Africa/Bangui", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Brazzaville", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Douala", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Kinshasa", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Libreville", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Luanda", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Malabo", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Niamey", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Porto-Novo", "rule": "-", "offs": "1:00"}, {"reg": "Africa/Maseru", "rule": "SA", "offs": "2:00"}, {"reg": "Africa/Mbabane", "rule": "SA", "offs": "2:00"}, {"reg": "Europe/Nicosia", "rule": "EUAsia", "offs": "2:00"}, {"reg": "Asia/Bahrain", "rule": "-", "offs": "3:00"}, {"reg": "Asia/Aden", "rule": "-", "offs": "3:00"}, {"reg": "Asia/Kuwait", "rule": "-", "offs": "3:00"}, {"reg": "Asia/Phnom_Penh", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Vientiane", "rule": "-", "offs": "7:00"}, {"reg": "Asia/Muscat", "rule": "-", "offs": "4:00"}, {"reg": "Pacific/Saipan", "rule": "-", "offs": "10:00"}, {"reg": "Antarctica/McMurdo", "rule": "NZ", "offs": "12:00"}, {"reg": "Pacific/Midway", "rule": "-", "offs": "-11:00"}, {"reg": "Europe/Jersey", "rule": "EU", "offs": "0:00"}, {"reg": "Europe/Guernsey", "rule": "EU", "offs": "0:00"}, {"reg": "Europe/Isle_of_Man", "rule": "EU", "offs": "0:00"}, {"reg": "Europe/Mariehamn", "rule": "EU", "offs": "2:00"}, {"reg": "Europe/Busingen", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Vatican", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/San_Marino", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Vaduz", "rule": "EU", "offs": "1:00"}, {"reg": "Arctic/Longyearbyen", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Ljubljana", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Podgorica", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Sarajevo", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Skopje", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Zagreb", "rule": "EU", "offs": "1:00"}, {"reg": "Europe/Bratislava", "rule": "EU", "offs": "1:00"}, {"reg": "Asia/Istanbul", "rule": "-", "offs": "3:00"}, {"reg": "America/Cayman", "rule": "-", "offs": "-5:00"}, {"reg": "America/Aruba", "rule": "-", "offs": "-4:00"}, {"reg": "America/Lower_Princes", "rule": "-", "offs": "-4:00"}, {"reg": "America/Kralendijk", "rule": "-", "offs": "-4:00"}, {"reg": "America/Anguilla", "rule": "-", "offs": "-4:00"}, {"reg": "America/Antigua", "rule": "-", "offs": "-4:00"}, {"reg": "America/Dominica", "rule": "-", "offs": "-4:00"}, {"reg": "America/Grenada", "rule": "-", "offs": "-4:00"}, {"reg": "America/Guadeloupe", "rule": "-", "offs": "-4:00"}, {"reg": "America/Marigot", "rule": "-", "offs": "-4:00"}, {"reg": "America/Montserrat", "rule": "-", "offs": "-4:00"}, {"reg": "America/St_Barthelemy", "rule": "-", "offs": "-4:00"}, {"reg": "America/St_Kitts", "rule": "-", "offs": "-4:00"}, {"reg": "America/St_Lucia", "rule": "-", "offs": "-4:00"}, {"reg": "America/St_Thomas", "rule": "-", "offs": "-4:00"}, {"reg": "America/St_Vincent", "rule": "-", "offs": "-4:00"}, {"reg": "America/Tortola", "rule": "-", "offs": "-4:00"}, {"reg": "US/Pacific-New", "rule": "US", "offs": "-8:00"}, {"reg": "GMT", "rule": "-", "offs": ":00"}, {"reg": "Etc/Universal", "rule": "-", "offs": ":00"}, {"reg": "Etc/Zulu", "rule": "-", "offs": ":00"}, {"reg": "Etc/Greenwich", "rule": "-", "offs": ":00"}, {"reg": "Etc/GMT-0", "rule": "-", "offs": ":00"}, {"reg": "Etc/GMT+0", "rule": "-", "offs": ":00"}, {"reg": "Etc/GMT0", "rule": "-", "offs": ":00"}];

const { log: log$2 } = console;

log$2(`%cTIMEZONE RULES`, "font-size:13px; font-weight:bold; text-decoration:underline");
rules.forEach(e => {
    log$2(`%c${e.rule}`, "font-weight:bold");
    log$2(`%cAt ${e.beg.at} on ${e.beg.day} of ${e.beg.month}, save ${e.beg.save}`, "color:green;");
    log$2(`%cAt ${e.end.at} on ${e.end.day} of ${e.end.month}, save ${e.end.save}`, "color:brown;");
});


let mnths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
let weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

let allTzsLayer;
//let regions,rules;
//let url="https://www.openaipgeojson.com/tz2/";

/*
fetch(url+"getfile.php?file=regionlist.json").then(r=>r.json()).then(r=>{
    regions=r;
}).catch(error=>{
     log("Failed to load region list. "+error);
});
fetch(url+"getfile.php?file=rulelist.json").then(r=>r.json()).then(r=>{
    rules=r;
}).catch(error=>{
     log("Failed to load rule list. "+error);
});
*/

function str2hr(s) {
    return s == "0" ? 0 : Number(s.slice(0, -3)) + (Number(s.slice(-2)) / 60);
}

/**
 * 
 * @param {*} offset  
 * @param {*} r   rule  {beg: {month, day, at, save}  end:{month, day, at, save}}
 * @param {*} dt  timestamp
 * @returns 
 */
function DST(offset, r, dt) {
    function daysInMonth(t) {
        let dt = new Date(t);
        let m = dt.getUTCMonth();
        let y = dt.getUTCFullYear();
        return (new Date(y + Math.floor((m + 1) / 11), (m + 1) % 11).getTime() - new Date(y, m).getTime()) / (24 * 60 * 60 * 1000);
    }
    function checkMonth(mstr) {
        let m = dtcor.getUTCMonth();
        let mi = mnths.indexOf(mstr);
        return m == mi ? "=" : m > mi ? ">" : "<"
    }
    function checkDay(astr) {
        let d = dtcor.getUTCDate();
        let wd = dtcor.getUTCDay();
        let dd = -1;
        if (astr.slice(3, 5) == ">=") {
            let weeknum = weekdays.findIndex(e => e == astr.slice(0, 3));//ldstr=="Sun>=" || dstr=="Fri>=" || dstr=="Sat>="){  //-- has to be checked other days may be added in future
            let n = +astr.slice(5);
            dd = ((d + (7 - wd) - 1 + weeknum) % 7) + 1;
            dd = dd >= n ? dd : dd + ((1 + Math.floor(((n - 1) - dd) / 7)) * 7);
        } else if (astr.slice(0, 4) == "last") {
            let shift = weekdays.indexOf(astr.slice(4));
            let dim = daysInMonth(dtcor);
            let wdld = (wd + dim - d) % 7;
            dd = dim - ((wdld + 7 - shift) % 7);
        } else if (!isNaN(astr)) {
            dd = +astr;
        }
        // log("dd",dd);
        if (dd > 0) return dd == d ? "=" : d > dd ? ">" : "<";
    }
    function checkHour(hstr) {
        if (dtcor.getUTCHours() >= hstr) return ">"; else return "<";
    }

    let fromsv = str2hr(r.beg.save);
    let tosv = str2hr(r.end.save);
    let usw = r.beg.at.slice(-1); //utc or standard or walltime=0
    let fromat = str2hr(usw == "0" ? r.beg.at : r.beg.at.slice(0, -1));
    let toat = str2hr(usw == "0" ? r.end.at : r.end.at.slice(0, -1));
    let dtcor = (usw != "u") ? (new Date(dt + offset * 60 * 60 * 1000)) : new Date(dt);  //adjust date so UTC date functions can be used
    let fromm = checkMonth(r.beg.month);
    let tom = checkMonth(r.end.month);
    if (fromm == "<" || tom == ">") return r.end.save;
    else if (fromm == ">" && tom == "<") return r.beg.save;
    else if (fromm == "=") {
        if (usw == "0" & tosv != 0) dtcor = new Date(dtcor.getTime() + tosv * 60 * 1000);
        let fromd = checkDay(r.beg.day);
        if (fromd == "<") return r.end.save;
        else if (fromd == ">") return r.beg.save;
        else return (checkHour(fromat) == "<") ? r.end.save : r.beg.save;
    } else {
        if (usw == "0" & fromsv != 0) dtcor = new Date(dtcor.getTime() + fromsv * 60 * 1000);
        let tod = checkDay(r.end.day);
        if (tod == "<") return r.beg.save;
        else if (tod == ">") return r.end.save;
        else return (checkHour(toat) == "<") ? r.beg.save : r.end.save;
    }
}

function offsetWithDst(id, dt) {
    // log(id);

    if (dt instanceof Date) dt = dt.getTime();//change to timestamp if needed.

    if (regions && rules) {
        let reg = regions.find(e => e.reg == id);
        if (!reg) {
            log$2("region not found", id);
            return { offset: null, baseoff: null, rule: null };
        }
        let offsnum = str2hr(reg.offs);
        let rule = rules.find(e => e.rule == reg.rule);
        /*
         log("reg",reg);
         log("rule",rule)
         log("date",dt)
         log("offsnum",offsnum)
         log("saave", rule?str2hr(DST(offsnum,rule,dt)):0 );
        */
        return { offset: offsnum + (rule ? str2hr(DST(offsnum, rule, dt)) : 0), baseoff: offsnum, rule };
    }
}

function pointInPoly(ll, vs) {
    var x = ll.lon, //point[0],
        y = ll.lat; //point[1];
    var inside = false;
    for (var i = 0, j = vs.length - 1; i < vs.length; j = i++) {
        var xi = vs[i][0],
            yi = vs[i][1];
        var xj = vs[j][0],
            yj = vs[j][1];
        var intersect = yi > y != yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
        if (intersect) inside = !inside;
    }
    return inside;
}
function getTz(ll) {
    if (!tzPolys) return;
    let fnd = [];
    tzPolys.features.forEach(p => {
        let { mxln, mnln, mxlt, mnlt, km2, id } = p.properties;
        if (id.slice(-3) === '000') {
            if (+km2 > 0 && ll.lat > mnlt && ll.lat < mxlt && ll.lon > mnln && ll.lon < mxln) {
                // log("in bounding box", id);
                if (pointInPoly(ll, p.geometry.coordinates[0])) {
                    fnd.push(p);
                }            }
        }
    });
    // log(fnd);
    let mnarea = Infinity;
    let mnp; //minimum size polygon
    fnd.forEach(p => { if (p.properties.km2 < mnarea) mnp = p; });
    return mnp;
}

let tzPolys;

/** retunrs tzPolys in a promise,  load if not yet loaded */
function getTzPolys() {
    if (tzPolys) return Promise.resolve(tzPolys);
    log$2(`%cLoading TZ Polys`, "color:blue");
    return fetch("https://www.flymap.org.za/tz/json_smp.json?6")
        .then(e => e.json())
        .then(d => {
            log$2(`%cPolys loaded:`, "color:blue");
            log$2(d);
            tzPolys = d;
            return d
        });
}

//getTzPolys();  //call by main program

function makeGeoJson() {
    return getTzPolys().then(ps => {
        let newGJ = { 'type': 'FeatureCollection', features: [] };
        let nwFs = newGJ.features;
        ps.features.forEach(f => {
            let { id } = f.properties;
            let nwF = nwFs.find(e => e.properties.id === id.slice(0, -7));
            if (!nwF) {
                nwF = { type: "Feature", properties: { id: id.slice(0, -7) }, geometry: { type: 'MultiPolygon', coordinates: [] } };
                nwFs.push(nwF);
            }
            if (id.slice(-3) === '000') {
                nwF.geometry.coordinates.push(f.geometry.coordinates);
            } else {
                nwF.geometry.coordinates.slice(-1)[0].push(f.geometry.coordinates[0]);
            }
        });
        return newGJ;
    })
}

function showAllTzs(map) {
    makeGeoJson().then(ps => {
        //getTzPolys().then(ps => {
        // log(ps);    
        allTzsLayer = L.geoJSON(ps.features, {
            style: function (feature) {
                log$2(feature.properties.id);
                let offs = offsetWithDst(feature.properties.id, Date.now()).offset;
                return {

                    fillColor: offs % 2 == 0 ? 'rgba(0,0,0,0.3)' : Math.abs(offs % 2) == 1 ? 'rgba(255,255,255,0.3)' : 'rgba(255,0,0,0.3)',
                    stroke: false,
                }
            },
            interactive: false
        }).addTo(map);
    });
}

function remAllTzs(map) {
    if (allTzsLayer && allTzsLayer.remove) allTzsLayer.remove();
}

var readme = `
- This plugin is written for recreational VFR flight planning.
- Use the weather picker to plot a flight plan.
- You can also upload a plan. (Upload formats: .gpx, .ep1, .efp.  or Download as:  .gpx.)
- Airports (found in the Windy Airports layer) can be used to add a waypoint.  Clicking on an airport or dragging the picker close to an airport will show the airport ICAO code above the picker.  Clicking on this will open the airport information pane.
- Sliding the aircraft icon along the route will set the Windy map to the appropriate time and altitude.
- Altitude, speed, time and date can be set for selected legs.  You can select "agl" or above "msl".
- Long press-or double-click on a row in the flight plan to select single leg.
- Click the "Read Wx" to load the weather data for your route. Ground speed and corrected ETE are then calculated.
- If you change the position, altitude, speed or time of waypoints, click the "Read Wx" button again to update Wx data.
- "Allow Drag"  button allows dragging the waypoints.  "Lock Drag"  again to prevent dragging accidentally.
- In the Settings menu:  Alert values for different overlays can be set.  The alert sections will then be marked with red along the route after "Read Wx" has run.
- Airspace data from openAIP.net has been translated to geojson and can be loaded in the Airspace menu.  Do not load too many countries.
- Selecting local time in settings will show local time in the flight plan with the timezone offset.  This is corrected for DST.
- Selecting Timezone will show the Timezone name in the information marker and will highlight the timezone boundaries as the aircraft icon is moved.
- Enjoy!! `;

/**
 * Accepts objects w1[,w2,rtio[,method]], object w1&w2 {u, v, [dirto, wind] dirto and wind calculated if req},  returns interpolated {u,v,dirto, wind}
 * @param w1
 * @param w2:  {u,v,[dirto],[wind]}
 * @param rtio:  0-1
 * @param method:  1|2|3 (method 1 is u and v interpolation, 2 is direction and speed,  3 is a combination.
 * @returns object {v,u,wind (in m/s), dirto}  
*/
function windIP(w1, w2, rtio, method = 3) {
    /** new u:  simple interpolation of v and u */
    let newu, newv;
    /** interpolate direction and speed */
    let dsu, dsv;
    /** combination of direction and speed and simple interpoation. */
    let cmbu, cmbv;
    let deltadir, wind, dirto;
    let wSpd = (u, v) => Math.sqrt(u * u + v * v);
    let wDir = (u, v) => (Math.floor(Math.atan2(u, v) * (180 / Math.PI)) + 360) % 360;
    if (w2 && rtio > 0) {
        if (method == 1 || method == 3) {
            newu = w1.u + (w2.u - w1.u) * rtio;
            newv = w1.v + (w2.v - w1.v) * rtio;
        }
        if (method == 2 || method == 3) {
            if (!w1.dirto) w1.dirto = wDir(w1.u, w1.v);
            if (!w2.dirto) w2.dirto = wDir(w2.u, w2.v);
            if (!w1.wind) w1.wind = wSpd(w1.u, w1.v);
            if (!w2.wind) w2.wind = wSpd(w2.u, w2.v);
            deltadir = w2.dirto - w1.dirto;
            if (deltadir > 180) deltadir = deltadir - 360;
            else if (deltadir < -180) deltadir += 360;
            wind = w1.wind + (w2.wind - w1.wind) * rtio;
            dirto = w1.dirto + deltadir * rtio;
            dsu = Math.sin((dirto * Math.PI) / 180) * wind;
            dsv = Math.cos((dirto * Math.PI) / 180) * wind;
        }
        if (method == 3) {
            cmbu = dsu + ((newu - dsu) * Math.abs(deltadir)) / 180;
            cmbv = dsv + ((newv - dsv) * Math.abs(deltadir)) / 180;
            wind = wSpd(cmbu, cmbv);
            dirto = wDir(cmbu, cmbv);
        }
        if (method == 1) {
            return {
                u: newu,
                v: newv,
                wind: wSpd(newu, newv),
                dirto: wDir(newu, newv),
            };
        } else if (method == 2) {
            return { u: dsu, v: dsv, wind: wind, dirto: dirto };
        } else if (method == 3) {
            return { u: cmbu, v: cmbv, wind: wind, dirto: dirto };
        }
    } else {
        w1.wind = wSpd(w1.u, w1.v);
        w1.dirto = wDir(w1.u, w1.v);
        return w1;
    }
}

const globalCss = `<style id='stylesheet-for-windy-plugin-fp'>.onwindy-plugin-fp #open-in-app{display:none}.onwindy-plugin-fp.onwindy-plugin-fp-info #search{display:none}.onwindy-plugin-fp.onwindy-plugin-fp-info #plugin-developer-mode{left:500px}#device-mobile .onwindy-plugin-fp.onwindy-plugin-fp-info #plugin-developer-mode,#device-tablet .onwindy-plugin-fp.onwindy-plugin-fp-info #plugin-developer-mode{display:none}#device-mobile .onwindy-plugin-fp.onwindy-plugin-fp-info #logo-wrapper,#device-tablet .onwindy-plugin-fp.onwindy-plugin-fp-info #logo-wrapper{display:none}#device-mobile .onwindy-plugin-fp.onwindy-plugin-fp-info .animated-windy-logo,#device-tablet .onwindy-plugin-fp.onwindy-plugin-fp-info .animated-windy-logo{animation:enter-and-stay 1.5s ease-in-out;display:block;opacity:1}#windy-plugin-fp-info{display:none}.onwindy-plugin-fp.onwindy-plugin-fp-info #windy-plugin-fp-info{display:block}#device-mobile .ondetail #windy-plugin-fp-info,#device-mobile .onrplanner #windy-plugin-fp-info,#device-mobile .onmenu #windy-plugin-fp-info,#device-mobile .onstation #windy-plugin-fp-info,#device-mobile .onairport #windy-plugin-fp-info,#device-mobile .onwebcams-detail #windy-plugin-fp-info,#device-mobile .onradiosonde #windy-plugin-fp-info,#device-mobile .onexternal-plugins #windy-plugin-fp-info,#device-tablet .ondetail #windy-plugin-fp-info,#device-tablet .onrplanner #windy-plugin-fp-info,#device-tablet .onmenu #windy-plugin-fp-info,#device-tablet .onstation #windy-plugin-fp-info,#device-tablet .onairport #windy-plugin-fp-info,#device-tablet .onwebcams-detail #windy-plugin-fp-info,#device-tablet .onradiosonde #windy-plugin-fp-info,#device-tablet .onexternal-plugins #windy-plugin-fp-info{padding-top:0px !important;padding-bottom:0px !important;max-height:0px !important;overflow:hidden !important}#device-mobile #windy-plugin-fp-info,#device-tablet #windy-plugin-fp-info{right:8px;top:calc(4px + env(safe-area-inset-top));width:auto;background-color:#404040ff}#device-mobile #windy-plugin-fp-info .closing-x,#device-tablet #windy-plugin-fp-info .closing-x{top:0px;right:0px;margin:5px;font-size:20px}#windy-plugin-fp-info .hidden{display:none}@media only screen and (min-width:calc(450px + 20px)){#device-tablet #windy-plugin-fp-info{width:450px}}.add-scroll-bar{overflow-y:scroll}.add-scroll-bar::-webkit-scrollbar{width:8px;height:8px}.add-scroll-bar::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.5)}.add-scroll-bar::-webkit-scrollbar-track{background:0 0}#device-mobile #plugin-windy-plugin-fp,#device-tablet #plugin-windy-plugin-fp{pointer-events:initial}.bg-gray{background-color:#4d4d4d}#windy-plugin-fp-info{background-color:transparent}#windy-plugin-fp-info [data-ref='main']{display:flex;flex-direction:column;height:100%}#windy-plugin-fp-info [data-ref='main'] .content{flex:1 1 auto;min-height:0;max-height:100%;overflow-y:auto}#windy-plugin-fp-info .page{width:100%;overflow:hidden;border-radius:0px 0px 10px 10px;height:100%}#windy-plugin-fp-info .plugin-content{position:relative;margin:1px;border-radius:5px;border:1px solid rgba(0,0,0,0.6);padding:5px 5px 5px 5px;width:100%;line-height:1;color:white;font-size:12px}#windy-plugin-fp-info .plugin-content .plugin-button{box-sizing:border-box;display:inline-block;margin:1.5px;border-radius:3px;border:1px solid rgba(0,0,0,0.6);cursor:pointer;padding:3px;padding-left:3px;width:80px;height:20px;overflow:hidden;background-color:rgba(0,0,0,0.5);font-size:13px}#windy-plugin-fp-info .plugin-content .plugin-button-inside{display:inline-block;flex-grow:1;margin:1px 1px;height:23px}#windy-plugin-fp-info .plugin-content-transparent{margin:0px 0px 0px 0px;border:0 solid rgba(0,0,0,0);padding:0px;overflow-y:hidden;background-color:transparent}#windy-plugin-fp-info .fp-cell{display:inline-block;margin:0px;font-size:11px}#windy-plugin-fp-info .fp-cell.cell-small{font-size:9px}#windy-plugin-fp-info input.fp-cell-input{display:inline-block;margin:0px;outline:none;border:1px solid rgba(255,255,255,0.3);border-radius:2px;padding:0px 2px 0px 2px;width:80px;overflow:hidden;text-align:left;line-height:100%;background-color:rgba(0,0,0,0.1);color:inherit;font-size:11px}#windy-plugin-fp-info input.fp-cell-input:disabled{border:1px solid transparent;background-color:transparent}#windy-plugin-fp-info .cell-w{width:16%}#windy-plugin-fp-info .cell-w2{width:10%;overflow-x:visible}#windy-plugin-fp-info.narrow-mobile .fp-cell{font-size:10px}#windy-plugin-fp-info.narrow-mobile .cell-small{font-size:8px}#windy-plugin-fp-info.narrow-mobile .fp-cell-input{font-size:10px}#windy-plugin-fp-info.x-narrow-mobile .fp-cell{font-size:9px}#windy-plugin-fp-info.x-narrow-mobile .cell-small{font-size:6px}#windy-plugin-fp-info.x-narrow-mobile .fp-cell-input{font-size:9px}#windy-plugin-fp-info [data-ref='fpTableContent'] .checkbox{top:3px}#windy-plugin-fp-info .range-thumb{position:absolute;top:0px;pointer-events:none;margin:1px;border-radius:7px;border:1px solid rgba(0,0,0,0.8);width:16px;height:16px;background-color:#d49500}#windy-plugin-fp-info .range-shade{position:absolute;top:0px;pointer-events:none;opacity:.3;margin:0px;height:102%;background-color:#946051}#windy-plugin-fp-info .range-container{display:inline-block;position:relative;margin:1px;border:1px solid rgba(255,255,255,0.3);border-radius:8px;cursor:pointer;height:20px;vertical-align:bottom;background-color:rgba(0,0,0,0.1)}#windy-plugin-fp-info .range-container-light{border:1px solid #6b6b6b;background-color:transparent}#windy-plugin-fp-info .range-elm{position:absolute;opacity:.05;z-index:999;height:20px;margin:0px}#windy-plugin-fp-info .range-nums{position:absolute;top:4px;opacity:.4;width:20px;text-align:center;font-size:9px}#windy-plugin-fp-info .settings-options{font-weight:bold;margin:10px 20px 0px 0px;font-size:14px;display:inline-block}#windy-plugin-fp-info .altitude-button{display:inline-block;margin:0px 5px 0px 0px;border:1px solid;border-radius:5px;cursor:pointer;padding:1px;width:30px;height:19px;text-align:center;line-height:1.2;border-color:rgba(255,255,255,0.3);color:rgba(255,255,255,0.3)}#windy-plugin-fp-info .altitude-button.selected{border-color:white;background-color:#946051;color:white}#windy-plugin-fp-info .button-inactive{color:rgba(255,255,255,0.5)}#windy-plugin-fp-info .button-inactive.theme-light{color:rgba(0,0,0,0.2)}#windy-plugin-fp-info .button-active{color:white}#windy-plugin-fp-info .theme-light{border:1px solid rgba(160, 160, 160);background-color:#f8f8f8;color:#6b6b6b}#windy-plugin-fp-info .theme-light input.fp-cell-input{border:1px solid rgba(0,0,0,0.3);color:black}#windy-plugin-fp-info .theme-light input.fp-cell-input:disabled{border:1px solid transparent;color:black}#windy-plugin-fp-info .theme-light .airspace-div:hover .airspace-div-txt{background-color:rgba(157,3,0,0.3);color:white}#windy-plugin-fp-info .theme-light .cell-yellow{color:darkOrange}#windy-plugin-fp-info .theme-light .row-green{color:green}#windy-plugin-fp-info .theme-light .row-green .fp-cell{color:green}#windy-plugin-fp-info .theme-light .fp-cell{color:black}#windy-plugin-fp-info .theme-light .altitude-button{border-color:rgba(0,0,0,0.3);color:rgba(0,0,0,0.3)}#windy-plugin-fp-info .theme-light .altitude-button.selected{border-color:#946051;color:white}#windy-plugin-fp-info .cell-yellow{color:yellow}#windy-plugin-fp-info .row-green{color:lightGreen}#windy-plugin-fp-info .cell-red{color:red}#windy-plugin-fp-info [data-ref='settings'] .altitude-button{padding:1px 5px;width:auto;min-width:60px}#windy-plugin-fp-info .scrollable{box-sizing:border-box;position:relative;padding:10px;width:100%;height:100%;overflow-x:hidden;overflow-y:scroll}#windy-plugin-fp-info .scrollable::-webkit-scrollbar{width:8px;height:8px}#windy-plugin-fp-info .scrollable::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.5)}#windy-plugin-fp-info .scrollable::-webkit-scrollbar-track{background:0 0}#windy-plugin-fp-info .desk-header{top:2px;overflow-y:hidden;border-radius:10px 10px 0px 0px}#windy-plugin-fp-info .desk-header .dhb{display:inline-block;margin:1px;border:1px solid rgba(0,0,0,0.5);border-radius:3px;cursor:pointer;padding:2px;width:calc(25% - 3px);height:24px;text-align:center;background-color:#9d0300;color:rgba(255,255,255,0.6);font-size:15px}#windy-plugin-fp-info .desk-header .dhb:first-child{border-top-left-radius:10px}#windy-plugin-fp-info .desk-header .dhb:last-child{border-top-right-radius:10px}#windy-plugin-fp-info .desk-header .dhb-active{color:white}.plugin-button{box-sizing:border-box;display:inline-block;margin:1.5px;border-radius:3px;border:1px solid rgba(0,0,0,0.6);cursor:pointer;padding:3px;padding-left:3px;width:80px;overflow:hidden;background-color:rgba(0,0,0,0.5);font-size:13px}.plugin-button:active{box-shadow:1px 1px 1px rgba(0,0,0,0.6) inset;padding:3px 2px 2px 4px;background-color:rgba(0,0,0,0.5)}.picker-button{margin:0px 0px 2px 0px;padding-top:1.5px;height:19px;line-height:1;background-color:rgba(68,65,65,0.84);font-size:13px}.picker-transparent{padding-left:2px;text-shadow:0 0 4px black;color:#fff3e1}.picker-font-cloned{letter-spacing:1px;font:12px/1.5 -apple-system,system-ui,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',sans-serif;font-size:10px}</style>`;
let globalCssNode;
function insertGlobalCss(){
    if(!document.querySelector("#stylesheet-for-windy-plugin-fp")){
        document.head.insertAdjacentHTML('beforeend', globalCss);
        globalCssNode = document.querySelector("#stylesheet-for-windy-plugin-fp");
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
        pdr = $("#picker-div-right");
        if (!pdr) return;
        addContent(html, pdr);
    };

    marker.fillLeftDiv = (html, pickerBckgCol = false) => {
        pdl = $("#picker-div-left");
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
                $(".picker-close-button", $(".custom-picker")).addEventListener(
                    "click",
                    marker.removeMarker,
                );

                $(".picker-content", $(".custom-picker")).addEventListener(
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

            pickerContentEl = $('[data-ref="content"]', $(".custom-picker"));

            updateInterFun();
            onMetricChanged();
            addElevation();
            //getValuesAndRender();

            // add listeners.
            bcast.on("redrawFinished", updateInterFun);
            bcast.on("metricChanged", onMetricChanged);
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
            bcast.off("metricChanged", onMetricChanged);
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
    let el = $('[data-ref="elevation"]', $(".custom-picker"));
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

function onMetricChanged() {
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
    $('[data-ref="elevation"]', $(".custom-picker")).innerHTML = " ";
}

function dragend() {
    document.body.classList.remove("picker-dragging");
    update();
    addElevation();
    emitter.emit("pickerMoved", marker.getParams());
}

let { atan2, floor: floor$1, PI, sin, cos, min } = Math;

/** transform */
function transform(p, c, a) {
    a = (a * PI) / 180;
    let t = (p[0] ** 2 + p[1] ** 2) ** 0.5;
    let a2 = atan2(...p);
    return [c[0] - sin(a2 + a) * t, c[1] + cos(a2 + a) * t];
}

function drawPoly(ctx, points, c, dir, mustFill=true) {
    ctx.beginPath();
    let i = 0;
    for (; i < points.length; i++) {
        ctx[i == 0 ? "moveTo" : "lineTo"](...transform(points[i], c, dir));
    }
    ctx.stroke();
    if (i > 2 && mustFill) {
        ctx.fill();
    }
}

function drawCircle(ctx, ball, c, dir) {
    ctx.beginPath();
    let bCenter = transform(ball, c, dir);
    ctx.arc(...bCenter, ball[2], 0, 2 * PI);
    ctx.stroke();
}

/**
 * 
 * @param {*} ctx: canvas context 
 * @param {*} size: center size,  thus 20 for 40x40 
 * @param {*} dir:  wind dir to
 * @param {*} spd:  wind spd in knots
 * @param {*} xx: canvas  
 * @param {*} yy: canvas 
 * @param {*} clr:  color 
 */
function drawBarbs(ctx, size, dirto, spd, xx, yy, clr) {

    let dir = dirto;    ctx.strokeStyle = clr;
    ctx.fillStyle = clr;
    ctx.lineWidth = size<10?0.7:1;

    let rt = size / 20,
        base1 = -14 * rt,
        base2 = 14 * rt,
        flag1 = 14 * rt,
        flag2 = 15 * rt,
        flag3 = 10 * rt,
        lineW = 12 * rt,
        flagIv = 6 * rt,
        bally = -16 * rt,
        ballr = 1 * rt,
        initStrt = 14 * rt,
        lineIv = 5 * rt;

    let ball = [0, bally, ballr];

    let base = [
        [0, base1],
        [0, base2],
    ];

    let flag = (i) => [
        [0, flag1 - i * flagIv],
        [lineW, flag2 - i * flagIv],
        [0, flag3 - i * flagIv],
    ];

    drawPoly(ctx, base, [size + xx, size + yy], dir);
    drawCircle(ctx, ball, [size + xx, size + yy], dir);

    //consume 50 knot triangles
    let n50 = floor$1(spd / 50);
    let i;
    for (i = 0; i < n50; i++) {
        drawPoly(ctx, flag(i), [size + xx, size + yy], dir);
    }

    let strt = initStrt;
    strt -= (i ? 3 : 0) + i * flagIv;
    let n = floor$1((spd - i * 50) / 10);

    for (let i = 0; i < n; i++) {
        drawPoly(
            ctx,
            [
                [0, strt - lineIv * i],
                [lineW, strt + lineW / 2 - lineIv * i],
            ],
            [size + xx, size + yy],
            dir
        );
    }

    if (spd % 10) {
        if (i == 0 && n == 0) n++;
        drawPoly(
            ctx,
            [
                [0, strt - lineIv * n],
                [lineW / 2, strt + lineW / 4 - lineIv * n],
            ],
            [size + xx, size + yy],
            dir
        );
    }
}

/**
 * 
 * @param {*} ctx: canvas context 
 * @param {*} size: center size,  thus 20 for 40x40 
 * @param {*} dir:  wind dir to
 * @param {*} spd:  wind spd in knots
 * @param {*} xx: canvas  
 * @param {*} yy: canvas 
 * @param {*} clr:  color 
 */
function drawArrows(ctx, size, dir, spd, xx, yy, clr) {

    //let dir = dirto+180;
    ctx.strokeStyle = clr;
    ctx.fillStyle = clr;
    ctx.lineWidth = 0.8;

    let arrowSpd = (20-min(spd,20)) * 8/20;

    let rt = size / 20,
        base1 = -(18-arrowSpd) * rt,
        base2 = +(18-arrowSpd) * rt,
        arrow1x=-5*rt,
        arrow2x=5*rt,
        arrowy=base1 + 5*rt;    

    let base = [
        [0, base1],
        [0, base2],
    ];

    let arrow=[
        [arrow1x,arrowy],
        [0,base1],
        [arrow2x,arrowy]
    ];

    drawPoly(ctx, base, [size + xx, size + yy], dir);
    drawPoly(ctx, arrow, [size + xx, size + yy], dir, false);
}

const { floor, ceil, round} = Math;
const { log: log$1 } = console;

let wrapper, rerenderGraphs, setMppRange, windCanvas, showVal;

let myColors = {};

/** does not include left and right margins */
let graphWidth;
let distot$1;
let thumb2pointCbf;
let route;
let leftOffs = 10;

let lvlKeys = [
    '150h',
    '200h',
    '250h',
    '300h',
    '400h',
    '500h',
    '600h',
    '700h',
    '800h',
    '850h',
    '900h',
    '925h',
    '950h',
    '1000h',
    'surface',
];

let elevMin, elevMax;

let settings = {
    topHeight: 15000 / 3.28084,
    graphHeight: 100,
    mpp: 1000,
    mppMax: 10000,
    mppMin: 100,
    windIcon: 'arrows',
    windSize: 8,
    windDir: 'north',
};

let graphs = [
    { id: 'wind', show: true },
    { id: 'temp', show: true },
    { id: 'humidity', show: true },
    { id: 'surface', show: true },
];

////
function clamp0X(n, x) {
    return Math.min(Math.max(n, 0), x - 1);
}
function stepFx(x) {
    return clut[floor(clamp0X(x, 160))];
}
const clut = new Uint8Array(256);
for (let i = 0; i <= 100; i++) {
    clut[i] = clamp0X(16 * Math.floor(i / (100 / 16)), 255);
}

function ratio(v1, v2, v) {
    return (v - v1) / (v2 - v1);
}
////

function makeCustomColor(id, from) {
    myColors[id] = new Color({
        ident: id,
        steps: colors[from].steps,
        default: clone(colors[from].initialColorGradient),
    });
    if (id == 'myVis') {
        myColors[id].initialColorGradient[8][1] = 'rgb(0,0,0)';
    } else if (id == 'myRain') {
        myColors[id].initialColorGradient[0][1] = 'rgb(0,0,0)';
    }
    myColors[id].getColor();
}
async function init$1(
    _wrapper,
    _rerenderGraphs,
    _getSettingsHeight,
    _setMppRange,
    _windCanvas,
    _showVal,
) {
    wrapper = _wrapper;
    rerenderGraphs = _rerenderGraphs;
    setMppRange = _setMppRange;
    windCanvas = _windCanvas;
    showVal = _showVal;
    setMppRange(1000);
    getRefs(_wrapper).refs;

    makeCustomColor('myVis', 'visibility');
    makeCustomColor('myRain', 'rain');

    graphs.forEach(({ id }) =>
        id != 'surface' ? colors[id == 'humidity' ? 'rh' : id].getColor() : null,
    );
    graphs.forEach(g => (g.ctx = g.canvas.getContext('2d')));
    settings.graphHeight = round(($('#windy-plugin-fp-info').offsetHeight - 160) / 3);
    return makeElevPath();
}

function setThumb2PointCbf(_cbf) {
    thumb2pointCbf = _cbf;
}

function getTotDis() {
    if (!route) return;
    return route.reduce((a, leg, i) => (i == route.length - 1 ? a : a + leg.dist), 0);
}

function checkIfAirdataLoaded() {
    const airdataLoaded =
        route &&
        route.length > 1 &&
        route.every((leg, i, a) => (leg.dvfr && leg.difr) || i == a.length - 1);
    rerenderGraphs(airdataLoaded);
    return airdataLoaded;
}

const autoScroll = (function () {
    //let scrolling = false;
    let interv = null;
    let scrlBy;
    return function (x, scrl, wrapper) {
        if (scrl === null) {
            if (interv) {
                clearInterval(interv);
                interv = null;
                //scrolling = false
            }
        } else {
            scrlBy = scrl;
            if (interv) return;
            clearInterval(interv);
            interv = setInterval(() => {
                wrapper.scrollLeft += scrlBy;
                wrapper.program = true;
                thumb2point(wrapper.scrollLeft + x, true);
            }, 50);
        }
    };
})();

function calcSegRatio(i, j) {
    let ii = 0; //, jj, segDist;
    ii = 0;
    let distot = getTotDis();
    let dist = 0;
    for (; ii < i; ii++) dist += route[ii].dist;
    for (let jj = 0; jj < j; jj++) {
        //ignore last j
        dist += route[ii].inter[jj].d;
    }
    return dist / distot;
}

function point2thumb(i, j) {
    settings.i = i;
    settings.j = j;

    //log("point to thumb called", settings);

    if (!wrapper || !wrapper.offsetWidth) return;// log('elev window not open,  return');
    let v = calcSegRatio(i, j);
    let lft = leftOffs + graphWidth * v;
    settings.x = lft;

    graphs.forEach(g => {
        let sLeft = g.scrollWrapper.scrollLeft;
        let sRight = sLeft + g.scrollWrapper.offsetWidth;
        if (lft < sLeft + 10) {
            g.scrollWrapper.scrollLeft = lft - 10;
            g.scrollWrapper.program = true;
        }
        if (lft > sRight - 10) {
            g.scrollWrapper.scrollLeft = lft - g.scrollWrapper.offsetWidth + 10;
            g.scrollWrapper.program = true;
        }
        g.handle.style.left = lft - g.scrollWrapper.scrollLeft + 'px';
    });

    let yy = settings.y || 20; // not needed?
    graphs.forEach(g => {
        showVal(g, thumbVal(settings.x, yy, g.id, i, j), yy, route[i].inter[j]);
    });
}

/**
 *
 * @param {*} v - x value along graph,  includes the offset
 * @param {*} useCbf - callback function set by setThumb2pointCbf,  this also update i and j values in settings!!!
 * @returns
 */
function thumb2point(v, useCbf) {
    if (!route) return;
    let get_ij = dist => {
        let starti = 0;
        let i,
            r = 0;
        for (i = starti; route[i].dist < dist && i < route.length - 1; i++) {
            dist -= route[i].dist;
        }
        if (i == route.length - 1) {
            i = route.length - 2;
            j = route[i].inter.length - 1;
        } else {
            var j = (dist / route[i].dist) * (route[i].inter.length - 1);
            r = j - floor(j);
            j = floor(j);
            if (j < 0) j = 0;
            if (j > route[i].inter.length - 1) j = route[i].inter.length - 1;
        }
        return { i, j, r };
    };

    let { i, j, r } = get_ij(distot$1 * ((v - leftOffs) / graphWidth));

    if (useCbf) {
        thumb2pointCbf(i, j, 'thumb2point');
        settings.i = i;
        settings.j = j;
        settings.x = v;
    }
    return { i, j, r, point: route[i].inter[r > 0.5 ? j + 1 : j] };
}

function getMinMax(route) {
    let min = Infinity,
        max = -Infinity;
    route.forEach(leg => {
        if (leg && leg.elevMin !== undefined && leg.elevMin < min) min = leg.elevMin;
        if (leg && leg.maxAltit !== undefined && leg.maxAltit > max) max = leg.maxAltit;
    });
    min = min == Infinity ? null : (floor((min * 3.28084) / 1000) * 1000) / 3.28084;
    max = max == -Infinity ? null : (ceil((max * 3.28084) / 1000) * 1000) / 3.28084;
    max = max + 5000;
    return { min, max };
}

/** height to y value*/
function y(e) {
    let { graphHeight } = settings;
    let diff = elevMax - elevMin;
    let f = graphHeight / diff;
    if (e < 0) e = 0;
    return round(10000 * (graphHeight - (e - elevMin) * f)) / 10000;
}

function getYHeight(e) {
    return y2h(e);
}

/** y to height */
function y2h(e) {
    let diff = elevMax - elevMin;
    return elevMin + diff * (1 - e / settings.graphHeight);
}

/** dist to x value */
function x(e) {
    return leftOffs + round(10000 * (e / distot$1) * graphWidth) / 10000;
}

/** thumb value */
function thumbVal(xx, yy, prop, i, j, r = 0) {
    if (i === undefined && j === undefined) ({ i, j, r } = thumb2point(xx));

    if (!route[i].difr) return null;

    let j1 = j,
        j2 = j + 1;
    if (j2 > route[i].difr.distances.length - 1) j2 = j1;

    let val;

    if (prop == 'surface') {
        let o = route[i].dvfr.data;
        let vis = lerp(o.vis[j1], o.vis[j2], r);
        let precip = lerp(o.precip[j1], o.precip[j2], r);
        return { vis, precip };
    } else {
        let h = y2h(yy);

        let o = route[i].difr.data;
        let vi1_1 = lvlKeys.findIndex(k => o['gh-' + k][j1] < h);
        let vi2_1 = lvlKeys.findIndex(k => o['gh-' + k][j2] < h);
        let vi1_2 = vi1_1 - (vi1_1 > 0 ? 1 : 0);
        let vi2_2 = vi2_1 - (vi2_1 > 0 ? 1 : 0);
        let r1 = ratio(o['gh-' + lvlKeys[vi1_1]][j1], o['gh-' + lvlKeys[vi1_2]][j1], h);
        let r2 = ratio(o['gh-' + lvlKeys[vi2_1]][j2], o['gh-' + lvlKeys[vi2_2]][j2], h);

        if (prop == 'wind') {
            let w1 = windIP(
                { u: o['wind_u-' + lvlKeys[vi1_1]][j1], v: o['wind_v-' + lvlKeys[vi1_1]][j1] },
                { u: o['wind_u-' + lvlKeys[vi1_2]][j1], v: o['wind_v-' + lvlKeys[vi1_2]][j1] },
                r1,
            );
            let w2 = windIP(
                { u: o['wind_u-' + lvlKeys[vi2_1]][j2], v: o['wind_v-' + lvlKeys[vi2_1]][j2] },
                { u: o['wind_u-' + lvlKeys[vi2_2]][j2], v: o['wind_v-' + lvlKeys[vi2_2]][j2] },
                r2,
            );
            val = windIP(w1, w2, r);
        } else {
            if (prop == 'humidity') {
                prop = 'rh';
                o = route[i].dvfr.data;
                if (!o[prop + '-' + lvlKeys[vi1_2]]) return null;
            }
            let val1 = lerp(
                o[prop + '-' + lvlKeys[vi1_1]][j1],
                o[prop + '-' + lvlKeys[vi1_2]][j1],
                r1,
            );
            let val2 = lerp(
                o[prop + '-' + lvlKeys[vi2_1]][j2],
                o[prop + '-' + lvlKeys[vi2_2]][j2],
                r2,
            );
            val = lerp(val1, val2, r);
        }
        return val;
    }
}

/**
 *
 * @param {*} routeSent - route,  if nullish,  use cached route
 * @param {*} onlyElev  -  draw only the elevs,  not the canvas
 * @param {*} infoWinObj - size of infoWin
 * @params i - route i position
 * @params j - route j position
 * @returns
 */
async function makeElevPath(routeSent, onlyElev = false, infoWinObj) {
    //log("Settings in makeelev", settings);
    route = routeSent || route;
    if (!wrapper || !wrapper.offsetWidth) return log$1('elev window not open,  return');
    if (!route || route.length < 2) return log$1('no route');

    // this will rerender graphs
    let airdataLoaded = checkIfAirdataLoaded();
    //await getSettingsHeight(infoWinObj || { height: $('#windy-plugin-fp-info').offsetHeight });
    await new Promise((res, rej) => {
        log$1('awating');
        setTimeout(() => {
            log$1('done');
            settings.graphHeight = Math.max( ...graphs.map(g=>g.graphWrapper.offsetHeight));
            
            res();
        }, 3000);
    });

    distot$1 = getTotDis();
    graphWidth = ceil(distot$1 / settings.mpp);

    let widthSet = false;
    if (graphWidth < graphs[0].scrollWrapper.offsetWidth - leftOffs * 2) {
        graphWidth = graphs[0].scrollWrapper.offsetWidth - leftOffs * 2;
        widthSet = true;
    }
    if (graphWidth > 5000) {
        graphWidth = 5000;
        widthSet = true;
    }
    settings.mppMax = distot$1 / (graphs[0].scrollWrapper.offsetWidth - leftOffs * 2);
    settings.mppMin = distot$1 / 5000;
    if (widthSet) settings.mpp = distot$1 / graphWidth;

    setMppRange(settings.mpp);

    let { graphHeight } = settings;

    /** canvas width and height,  not svg */

    let cw = graphWidth + leftOffs * 2,
        ch = graphHeight + 1;
    graphs.forEach((g, i) => {
        if (g.id == 'surface') {
            g.canvas.setAttribute('height', 20);
            g.container.style.height = 20 + 'px';
            g.graphWrapper.style.height = 20 + 10 + 'px';
        } else {
            g.canvas.setAttribute('height', ch);
            g.container.style.height = graphHeight + 'px';
            //g.graphWrapper.style.height = graphHeight + 10 + 'px';
            g.svg.setAttribute('viewBox', '0 0 ' + cw + ' ' + ch);
        }
        g.canvas.setAttribute('width', cw);
        g.container.style.width = cw + 'px';
    });
    windCanvas.setAttribute('width', cw);
    windCanvas.setAttribute('height', ch);

    let { min, max } = getMinMax(route);

    if (min === null || max === null) return log$1(' all elevs and alts not loaded yet');

    if (min < 0) min = 0;
    if (min + 10 > max) max = min + 10;
    (elevMin = min), (elevMax = settings.topHeight); //max;
    //log("elev min", elevMin, "elev max", elevMax);

    let pthElev = `M${leftOffs} ${y(0)} `;
    let k = 0;
    for (let i = 0; i < route.length - 1; i++) {
        for (
            let j = 0, d = route[i].dist / (route[i].elevAr.length - 1);
            j < route[i].elevAr.length;
            j++
        ) {
            pthElev += 'L' + x(k) + ' ' + y(route[i].elevAr[j]) + ' ';
            k += d;
        }
    }
    pthElev += `L${x(k)} ${y(0)}  Z`;
    graphs.slice(0, -1).forEach(g => g.elevpth.setAttribute('d', pthElev));

    let pthAlt = `M${leftOffs} ${y(route[0].inter[0].altit)} `;
    for (let i = 0, k = 0; i < route.length - 1; i++) {
        for (let j = 0; j < route[i].inter.length; j++) {
            let { d, altit } = route[i].inter[j];
            pthAlt += 'L' + x(k) + ' ' + y(altit) + ' ';
            k += d;
        }
    }
    graphs.slice(0, -1).forEach(g => g.flightpth.setAttribute('d', pthAlt));
    if (airdataLoaded && !onlyElev) addAirdata();
}

function addAirdata() {
    let { graphHeight } = settings;
    // go one pixel beyond graphWidth
    for (let xx = leftOffs; xx <= graphWidth + leftOffs; xx += 2) {
        let t2p = thumb2point(xx);
        //log("t2p", xx, t2p.i, t2p.j, t2p.r, route[t2p.i].inter.length);
        let { i, j, r } = t2p;

        let ar = {
            gh: [],
            wind_u: [],
            wind_v: [],
            wind_wind: [],
            dirto: [],
            temp: [],
            rh: [],
        };
        for (let p in ar) ar[p] = lvlKeys.map(e => ({ p: e }));

        Object.assign(ar, { vis: [], deg0: [], cbase: [], ctop: [], precip: [] });

        ['difr', 'dvfr'].forEach(fr => {
            for (let p in route[i][fr].data) {
                let ex = (fr == 'difr' ? /gh-|wind_wind-|temp-/ : /rh-/).exec(p);
                if (ex) {
                    let pp = ex[0].replace('-', '');
                    let v1 = route[i][fr].data[p][j];
                    let v2 = route[i][fr].data[p][j + 1];
                    if (v2 == undefined) v2 = v1;
                    ar[pp].find(e => p.includes(e.p)).val = lerp(v1, v2, r);
                } else {
                    let ex = /vis|deg0|cbase|ctop|^precip/.exec(p);
                    if (ex && !ar[p].length) {
                        let v1 = route[i][fr].data[p][j];
                        let v2 = route[i][fr].data[p][j + 1];
                        if (v2 == undefined) v2 = v1;
                        ar[p].push({ p: 'surface', val: lerp(v1, v2, r) });
                    }
                }
            }
        });

        //log(ar);
        for (let yy = 0; yy < graphHeight; yy += 2) {
            let h = y2h(yy);

            let i2 = ar.gh.findIndex(e => e.val < h);
            if (i2 == -1) continue;
            let i1 = i2 == 0 ? 0 : i2 - 1;

            /** r vertical */
            let rv = (h - ar.gh[i1].val) / (ar.gh[i2].val - ar.gh[i1].val);
            //if wind true
            if (graphs.find(g => g.id == 'wind').show) {
                let wind = lerp(ar.wind_wind[i1].val, ar.wind_wind[i2].val, rv);
                let col = W.colors.wind.color(wind);
                graphs[0].ctx.fillStyle = col;
                graphs[0].ctx.fillRect(xx, yy, 2, 2);
            }
            //if temp
            if (graphs.find(g => g.id == 'temp').show) {
                let temp = lerp(ar.temp[i1].val, ar.temp[i2].val, rv);
                let col = W.colors.temp.color(temp);
                graphs[1].ctx.fillStyle = col;
                graphs[1].ctx.fillRect(xx, yy, 2, 2);
            }
            // if rh
            if (graphs.find(g => g.id == 'humidity').show) {
                let col = 128;
                if (ar.rh[i1].val !== undefined && ar.rh[i2].val !== undefined) {
                    let rh = lerp(ar.rh[i1].val, ar.rh[i2].val, rv);

                    col = stepFx((rh - 75) * 2);
                    //log(rh,col);
                }
                graphs[2].ctx.fillStyle = `rgba(${col},${col}, ${col},${1})`;
                graphs[2].ctx.fillRect(xx, yy, 2, 2);
            }
            //if vis
            if (graphs.find(g => g.id == 'surface').show) {
                if (yy < 10) {
                    let vis = ar.vis[0].val;
                    let col = myColors.myVis.color(vis);
                    graphs[3].ctx.fillStyle = col;
                    graphs[3].ctx.fillRect(xx, yy, 2, 2);
                } else if (yy < 20) {
                    let rain = ar.precip[0].val;
                    let col = myColors.myRain.color(rain);
                    graphs[3].ctx.fillStyle = col;
                    graphs[3].ctx.fillRect(xx, yy, 2, 2);
                }
            }
        }
    }

    drawWindIcons();

    return;
}

function drawWindIcons() {
    if (!checkIfAirdataLoaded()) return;
    let { graphHeight } = settings;

    let ctx = windCanvas.getContext('2d');
    ctx.clearRect(0, 0, windCanvas.width, windCanvas.height);

    let step = settings.windSize * 2;
    /** step adjusted */
    let stepx = graphWidth / floor(graphWidth / step);
    let stepy = graphHeight / floor(graphHeight / step);

    const drawIcon = settings.windIcon == 'arrows' ? drawArrows : drawBarbs;

    for (let xx = stepx / 2; xx <= graphWidth; xx += stepx) {
        let { i, j, r } = thumb2point(xx);
        if (r > 0.5) j++;
        let { elev } = route[i].inter[j];
        for (let yy = stepy / 2; yy <= graphHeight; yy += stepy) {
            let h = y2h(yy);
            if (h < elev + 20) continue;
            //graphs[0].ctx.fillStyle = `white`;
            //graphs[0].ctx.fillRect(xx, yy, 1, 1);
            let val = thumbVal(xx, yy, 'wind');

            let dir =
                settings.windDir == 'north' ? val.dirto : 90 + val.dirto - route[i].inter[j].b;

            //log (route[i].inter[j].b);
            //let windRelToBearing =  90 + val.dirto - route[i].inter[j].b;
            //log(windRelToBearing);
            //log(settings);

            drawIcon(ctx, settings.windSize, dir, val.wind * 1.94384, xx, yy, 'white');
        }
    }
}

// @ts-nocheck


const { name } = config;

// these will be set at init
let thisPlugin, refs, node;

let hasHooks = false;
let pickerT;

//--Variables

const { log } = console;

let fp = [];
let ETEtot, ETEcortot, distot;

let rp;
let asp;
let loadingFP = false;

let currentpath;
let currentol = store.get('overlay');
let currentlvl;
store.get('particlesAnim');
let rangewait = false;
let rangestop = false;

let selectedTab = 0;

let OL = [
    { nm: 'wind', read: true, html: 'Wind', alert: 30, max: 100, side: '>' },
    { nm: 'gspd', read: true, html: 'Ground Spd', alert: 10, max: 100, side: '<' },
    //{ nm: "gust", read: false, html: "Gust", alert: 15, max: 100, side: ">" },
    { nm: 'rain', read: true, html: 'Rain (3h)', alert: 3, max: 100, side: '>' }, //increments 0.1
    { nm: 'surface_temp', read: true, html: 'Surface Temp' },
    { nm: 'temp', read: false, html: 'Temp' },
    { nm: 'visibility', read: true, html: 'Visibility', alert: 1500, max: 10000, side: '<' },
    { nm: 'QNH', read: true, html: 'QNH' },
    //   ,{nm:"pressure", read:false, html:"Pressure"}
    { nm: 'cbase', read: true, html: 'Cloud base', alert: 300, max: 3300, side: '<' },
    { nm: 'cloudtop', read: false, html: 'Cloud tops', alert: 3650, max: 15000, side: '>' },
    { nm: 'showtz', read: false, html: 'Show timezones along route' },
    //{ nm: 'showtzLayer', read: false, html: 'Show all timezones on map' }
]; //let OLi=0;

OL.forEach(e => {
    let ls = JSON.parse(localStorage.getItem('OL' + e.nm));
    if (ls) Object.assign(e, ls);
    //if (e.nm == 'showtz') e.read = false; //keep default off
});

let opacities = JSON.parse(localStorage.getItem('opacities'));

if (!opacities || opacities.length < 4) {
    opacities = [
        { html: 'Plugin Opacity', val: 50 },
        { html: 'Airspace Opacity', val: 30 },
        { html: 'Route Opacity', val: 65 },
        { html: 'Weather Overlay', val: 100 },
    ];
}
let theme = localStorage.getItem('plugin-fp-theme');
if (!theme) theme = 'dark';

const levels = [
    { p: 'surface', l: 'Surface', a: 33 },
    { p: '1000h', l: '330ft', a: 330 },
    { p: '950h', l: '2000ft', a: 2000 },
    { p: '925h', l: '2500ft', a: 2500 },
    { p: '900h', l: '3000ft', a: 3000 },
    { p: '850h', l: '5000ft', a: 5000 },
    { p: '800h', l: '6400ft', a: 6400 },
    { p: '700h', l: 'FL100', a: 10000 },
    { p: '600h', l: 'FL140', a: 14000 },
    { p: '500h', l: 'FL180', a: 18000 },
    { p: '400h', l: 'FL240', a: 24000 },
    { p: '300h', l: 'FL300', a: 30000 },
    { p: '250h', l: 'FL340', a: 34000 },
    { p: '200h', l: 'FL390', a: 39000 },
    { p: '150h', l: 'FL450', a: 45000 },
];

const spdf = { kt: 1.94384, 'km/h': 3.6, mph: 2.23694, 'm/s': 1, bft: 1.94384 };
const disf = { kt: 1 / 1852, 'km/h': 0.001, mph: 1 / 1609.34, 'm/s': 1, bft: 1 / 1852 };
let metric_w = store.get('metric_wind');
let metric_a = store.get('metric_altitude');
let metric_r = store.get('metric_rain');
let zulu = store.get('zuluMode');
let internum = 0;
let m2f = 3.28084;

let aglspn, mslspn, stepspn, VSspn;
let agl = false;
let step = true;
let setvs = false;
let pickerElev;

let defalt, defspd;

const monthar = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
];
/** time now when mounted */
let tn = Date.now();
let starttime = tn; //user selected start time
let h1 = 60 * 60 * 1000;
let h24 = h1 * 24;
let m5 = 5 * 60 * 1000;

let dn = new Date(tn);
let thisday = dn.getDate();
let thismonth = dn.getMonth();
let thisyear = dn.getFullYear();
let calbase = new Date(thisyear, thismonth, thisday).getTime();
//should perhaps be refTime
let calbaseUTC = Math.floor(calbase / h24) * h24;
let localtz = (calbaseUTC - calbase) / h1;
if (localtz < -12) localtz += 24;

let ecmwfCal;
let ecmwfMinifest;

products.ecmwf.getCalendar().then(cal => {
    ecmwfCal = cal;
    ecmwfCal.refTimeTs;
});

products.ecmwf.loadMinifest().then(mf => (ecmwfMinifest = mf));

let singleOn = -1;
let wpDragged = {};
let allowDrag = false;
let rowTapped = { i: -1, ts: 0 };
let blackLines = false;
//// probably not necessary,  since debounced by main prog  - removed for now.

let rangeAr = [
    { n: 'Airspeed' },
    { n: 'Altitude' },
    { n: 'Time (day)' },
    { n: 'Time (hour)' },
    { n: 'Time (5 min)' },
];

//markers;
let infomrkr,
    activemrkr,
    delmrkr,
    markerOK,
    wpmSmall,
    wpmBig,
    ghostmrkr,
    ghostmHiddenIcon,
    ghostmIcon;
let ghostmrkrDragging = false;

let alertLine;

let arrowAr = ['SONP', 'NPSO', 'gap'];
let arrow = {};
let tline = {};

// load settings from store
store.insert('plugin-fp-speedtype', {
    def: 'Medium',
    allowed: ['Slow', 'Medium', 'Fast'],
    save: true,
});
let speedType;
const speedCbf = v => {
    speedType = v == 'Fast' ? 1 : v == 'Slow' ? 0.1 : 0.5;
    if (rangeAr[0].makeNums) {
        v2r_value(rangeAr[0], rangeAr[0].v, false, false); // nums will be made when tab clicked
    }
};
speedCbf(store.get('plugin-fp-speedtype'));

store.insert('plugin-fp-alt-type', { def: 'Low', allowed: ['High', 'Low'], save: true });
let altType;
const altCbf = v => {
    altType = v == 'High' ? 1 : 0.4;
    if (rangeAr[1].makeNums) {
        v2r_value(rangeAr[1], rangeAr[1].v, false, false);
    }
};
altCbf(store.get('plugin-fp-alt-type'));

store.insert('plugin-fp-show-tz', { def: 'Hide', allowed: ['Show', 'Hide'], save: true });
let showTzs;
const tzCbf = v => {
    showTzs = v;
    if (showTzs == 'Show')
        showAllTzs(map); // promise that loads and then shows tzs
    else remAllTzs();
};
tzCbf(store.get('plugin-fp-show-tz'));

// handle open and close

let singleClickFx = () => {};

let svelteClass;

let loggerTO;
function logMessage(msg) {
    if (!store.get('consent').analytics) return;
    fetch(`https://www.flymap.org.za/windy-logger/logger.htm?name=${name}&message=${msg}`, {
        cache: 'no-store',
    }).then(console.log);
}

function init(plgn) {
    thisPlugin = plgn;

    node = document.getElementById('plugin-' + thisPlugin.ident);
    ({ refs } = getRefs(node)); // refs refreshed.

    svelteClass = getSvelteClass($(`${name}-info`));

    // important to close picker
    bcast.fire('rqstClose', 'picker');

    //??? should I open my picker if windy picker was open

    pickerT = getPickerMarker();

    setQs();
    setHeadings();
    tabsInHeaders();
    createSettingsAndAlerts();
    addLoadAndSaveListeners();
    createEditButtons();
    createAltSpdTimeRanges();
    reAttachRows();
    createInfobox(); // give time for other plugisn to open

    refs.readme.innerHTML = readme.replace(/- /g, '<br>-&nbsp;&nbsp;&nbsp;');

    setThumb2PointCbf(fillPlaceMarker);
    setTheme(theme);

    if (hasHooks) return;

    // log message
    let devMode = loc.getURL().includes('windy.com/dev');
    logMessage(devMode ? 'open_dev' : 'open_user');
    if (!devMode) loggerTO = setTimeout(logMessage, 1000 * 60 * 3, '3min');
    //

    //  single click stuff
    singleclick.singleclick.on(name, singleClickFx);
    bcast.on('pluginOpened', onPluginOpened);
    bcast.on('pluginClosed', onPluginClosed);
    //

    insertGlobalCss();

    createMarkersAndLines();

    bcast.on('airportLoaded', onAirportLoaded);
    bcast.on('pluginOpened', onPluginOpened);
    bcast.on('pluginClosed', onPluginClosed);
    bcast.on('redrawFinished', onRedrawFinished);
    bcast.on('infoWinResized', placeThumbs);
    bcast.on('infoWinOpened', placeThumbs);
    store.on('metric_wind', onMetric_wind);
    store.on('metric_altitude', onMetric_altitude);
    store.on('metric_rain', onMetric_rain);
    store.on('timestamp', onTimestamp);
    store.on('map', onMap);
    store.on('overlay', onOverlay);
    store.on('zuluMode', onZuluMode);
    map.on('zoom', onMapZoom);
    map.on('click', onMapClick);

    emitter.on('pickerOpened', onPickerOpened);
    emitter.on('pickerMoved', onPickerMoved);
    emitter.on('pickerClosed', onPickerClosed);
    pickerT.onDrag(onPickerDrag, 350);

    checkVersion(refs.messageDiv);

    hasHooks = true;

    // needed???
    thisPlugin.closeCompletely = closeCompletely;
}

function closeCompletely() {
    clearTimeout(loggerTO);

    // click stuff
    singleclick.release(name, 'high');
    singleclick.singleclick.off(name, singleClickFx);
    bcast.off('pluginOpened', onPluginOpened);
    bcast.off('pluginClosed', onPluginClosed);
    //

    removeGlobalCss();

    // other plugins will try to defocus this plugin.
    delete thisPlugin.focus;
    delete thisPlugin.defocus;
    //

    bcast.fire('rqstClose', name);

    removeMarkersAndLines();

    bcast.off('airportLoaded', onAirportLoaded);
    bcast.off('pluginOpened', onPluginOpened);
    bcast.off('pluginClosed', onPluginClosed);
    bcast.off('redrawFinished', onRedrawFinished);
    bcast.off('infoWinResized', placeThumbs);
    bcast.off('infoWinOpened', placeThumbs);
    store.off('metric_wind', onMetric_wind);
    store.off('metric_altitude', onMetric_altitude);
    store.off('metric_rain', onMetric_rain);
    store.off('timestamp', onTimestamp);
    store.off('map', onMap);
    store.off('overlay', onOverlay);
    store.off('zuluMode', onZuluMode);
    map.off('zoom', onMapZoom);
    map.off('click', onMapClick);

    pickerT.removeMarker();
    emitter.off('pickerOpened', onPickerOpened);
    emitter.off('pickerMoved', onPickerMoved);
    emitter.off('pickerClosed', onPickerClosed);
    pickerT.offDrag(onPickerDrag);

    //remove tz layers
    remAllTzs();
    if (tzLayer && tzLayer.remove) {
        if (map.hasLayer(tzLayer)) tzLayer.remove();
    }

    //remove lines
    fp.forEach(leg => {
        if (map.hasLayer(leg.marker)) leg.marker?.remove();
        if (map.hasLayer(leg.line)) leg.line?.remove();
        if (map.hasLayer(leg.lineGhost)) leg.lineGhost.remove();
        leg.alertLines?.forEach(alertLine => {
            if (map.hasLayer(alertLine)) alertLine.remove();
        });
    });
    fp = [];
    hasHooks = false;

    // Make labels responsive again!
    let labels = document.querySelectorAll('[data-poi="label"]');
    labels.forEach(lbl => (lbl.style.pointerEvents = 'auto'));

    pickerT = null; // in case plugin re-opened,  this must be last
}

//  VERY important:
function onPluginOpened(p) {
    // other external plugins do not get priority back,  when later reopened,  like better sounding.
    if (plugins[p].listenToSingleclick && plugins[p].singleclickPriority == 'high') {
        singleclick.register(p, 'high');
    }

    if (p == 'airport') {
        zoomBeforeAD = map.getZoom();
        centerBeforeAD = map.getCenter(); //pickerPosBeforeAD=store.get("pickerLocation")
    }
}
function onPluginClosed(p) {
    // if the plugin closed has high singleclickpriority,  it returns single click to default picker,
    // so instead register this plugin as priority high
    console.log('on plugin closed', p, 'this plugin gets priority', name);
    if (p !== name && plugins[p].singleclickPriority == 'high') singleclick.register(name, 'high');

    if (p == 'airport') {
        //if (this.lastOpened) {
        /*??
    bcast.fire('rqstOpen', whichPicker(), {
        lat: ADinfo.coords.lat,
        lon: ADinfo.coords.lng,
        icao: ADinfo.Waypoint,
    });
    */
        if (setmapADClose) {
            map.setView(centerBeforeAD, zoomBeforeAD);
            setmapADClose = false;
        }
        {
            bcast.fire('rqstOpen', 'windy-plugin-fp');
            //$("#search").style.display="none";
        }
    }
}

function setQs(qs) {
    if (!qs) {
        qs = '';
        fp.forEach((wp, i) => {
            qs +=
                'wp' +
                ('00' + (i + 1)).slice(-2) +
                '=' +
                wp.Waypoint +
                ',' +
                Number(wp.coords.lat).toFixed(3) +
                ',' +
                Number(wp.coords.lng).toFixed(3) +
                ',' +
                (i == 0 || wp.tset ? new Date(wp.t).toISOString().slice(0, 16) + 'Z' : '') +
                ',' +
                Number(wp.spd).toFixed(2) +
                ',' +
                Number(wp.altit).toFixed(1) +
                ',' +
                (wp.agl ? 'agl' : '') +
                ',' +
                (wp.step ? '' : 'nostep') +
                '&';
        });
        if (qs.length) qs = qs.slice(0, -1);
    }
    if (qs) loc.setUrl(`plugins/windy-plugin-fp?${qs}`);
    else loc.setUrl('plugins/windy-plugin-fp');
}

function onMapClick(e) {
    let { lat, lng: lon } = e.latlng;
    pickerT.openMarker({ lat, lon });
    if (e.originalEvent.ctrlKey) {
        addWP(undefined, e.latlng);
    }
}

function createInfobox() {
    refs['start-IP'].addEventListener('click', e => {
        e.preventDefault();
        fetchWxData().then(() => {
            //if (rp && rp.isOpen) openRplanner(); //refresh the rplanner if already open.
            console.log("after fetch wx data", fp);
        });
        //--deactivate the interpolator function for now
        /*
        try {interpolatePoints();}
        catch (er){
            console.error("collecting weather data failed",er);
            store.set("particlesAnim",origAnim);
            collectingWxData=false;
        }*/
    });

    refs['allow-drag'].addEventListener('click', toggleDrag);
}

function toggleDrag() {
    if (allowDrag) {
        allowDrag = false;
        refs['allow-drag'].innerHTML = 'Allow Drag';
        fp.forEach(e => {
            e.marker.dragging.disable();
            e.marker.setIcon(wpmSmall);
        });
    } else {
        allowDrag = true;
        refs['allow-drag'].innerHTML = 'Lock Drag';
        fp.forEach(e => {
            e.marker.dragging.enable();
            e.marker.setIcon(wpmBig);
        });
    }
}

///////////////////////
//--tabs in headers
//////////////////////

function tabsInHeaders() {
    let tabs, actTabClass;
    tabs = document.querySelectorAll('.dhb');
    actTabClass = 'dhb-active';
    for (let e = 0; e < tabs.length; e++) {
        tabs[e].addEventListener('click', el => {
            let tab = el.target.dataset.tab;
            for (let i = 0; i < tabs.length; i++) {
                if (tab == i) {
                    refs['page' + i].style.display = 'flex';
                    tabs[i].classList.add(actTabClass);
                    selectedTab = i;
                } else {
                    refs['page' + i].style.display = 'none';
                    tabs[i].classList.remove(actTabClass);
                }
            }
            placeThumbs();
        });
    }
}

/////////////////////////
//--   Settings + Alerts
/////////////////////////

function makeSwitch(el, bindStore, cbf) {
    let storedValue = store.get(bindStore);
    for (let c of el.children) {
        if (c.dataset.do.includes(storedValue)) c.classList.add('selected');
        c.addEventListener('click', () => {
            for (let cc of el.children) cc.classList.remove('selected');
            c.classList.add('selected');
            let newValue = c.dataset.do.replace('set,', '');
            store.set(bindStore, newValue);
            cbf(newValue);
        });
    }
}

function createSettingsAndAlerts() {
    OL.forEach((ol, OLi) => {
        let d = ce('div', refs.selectOL);
        d.style.height = '22px';
        d.style.padding = '1px';
        let dleft = ce('div', d);
        dleft.style.width = '152px';
        dleft.style.display = 'inline-block';
        dleft.style.verticalAlign = 'top';
        ol.checkbox = ce('div', dleft);
        ol.checkbox.classList.add('checkbox', 'checkbox-modify');
        if (!ol.read) ol.checkbox.classList.add('checkbox--off');
        ol.checkbox.style.display = 'inline-block';
        if (ol.nm == 'gspd' || ol.nm == 'wind') ol.checkbox.style.visibility = 'hidden';
        ol.div = ce('div', dleft);
        ol.div.classList.add('fp-cell', svelteClass);
        ol.div.style.verticalAlign = 'top';
        ol.div.style.paddingTop = '3px';
        ol.div.style.width = '70px';
        ol.div.innerHTML = ol.html;
        ol.checkbox.addEventListener('click', () => {
            if (ol.read) {
                ol.read = false;
                ol.checkbox.classList.add('checkbox--off');
            } else {
                ol.read = true;
                ol.checkbox.classList.remove('checkbox--off');
            }
            localStorage.setItem('OL' + ol.nm, JSON.stringify({ read: ol.read, alert: ol.alert }));
            if ($('#mrkr').style.display == 'block')
                fillPlaceMarker(ghostmrkr.i, ghostmrkr.j, 'OL checkbox');
        });
        if (ol.hasOwnProperty('alert')) {
            ol.valdiv = ce('div', dleft);
            ol.valdiv.classList.add('fp-cell', svelteClass);
            ol.valdiv.style.width = '60px';
            ol.valdiv.style.paddingTop = '3px';
            ol.valdiv.style.verticalAlign = 'top';
            ol.r = makeRange(
                d,
                ol.min,
                ol.nm == 'rain' ? Math.pow(ol.max, 1 / 2) : ol.max,
                'calc(100% - 180px)',
                false,
                ol.side == '<' ? false : true,
            );
            ol.r.r_input.step = 0.1;

            ol.r.r_input.addEventListener('input', e => {
                if (ol.nm == 'rain') ol.alert = Math.pow(ol.r.r_input.value, 2);
                else ol.alert = ol.r.r_input.value;

                ol.fillvaldiv();

                rangestop = false;
                if (!rangewait) {
                    evalAllPnts();
                    rangewait = true;
                    setTimeout(() => {
                        rangewait = false;
                        setTimeout(() => {
                            if (!rangewait && !rangestop) evalAllPnts();
                        }, 500);
                    }, 500);
                }
            });
            ol.r.r_input.addEventListener('change', e => {
                rangestop = true;
                evalAllPnts();
                localStorage.setItem(
                    'OL' + ol.nm,
                    JSON.stringify({ read: ol.read, alert: ol.alert }),
                );
            });

            ol.r.r_input.value = ol.nm == 'rain' ? Math.pow(ol.alert, 1 / 2) : ol.alert;
            ol.r.value2thumb(ol.r.r_input.value);

            ol.fillvaldiv = () => {
                if (ol.nm == 'wind' || ol.nm == 'gust' || ol.nm == 'gspd')
                    ol.valdiv.innerHTML = ol.side + ' ' + spdstr(ol.alert, true);
                if (ol.nm == 'rain') {
                    if (metric_r == 'mm') var rn = ol.alert.toFixed(ol.alert > 10 ? 0 : 1);
                    else {
                        rn = ol.alert / 25.4;
                        rn = rn.toFixed(rn > 1 ? 1 : 2);
                    }
                    ol.valdiv.innerHTML = ol.side + ' ' + rn + metric_r;
                }
                if (ol.nm == 'visibility') {
                    ol.valdiv.innerHTML = ol.side + ' ' + Math.round(ol.alert / 10) / 100 + 'km';
                }
                if (ol.nm == 'cbase' || ol.nm == 'cloudtop') {
                    ol.valdiv.innerHTML = ol.side + ' ' + altstr(ol, 'alert', true, true);
                }
            };
            ol.fillvaldiv();
        } else {
            ol.div.style.width = 'auto';
            dleft.style.width = 'auto';
        }
    });

    opacities.forEach(el => {
        let d = ce('div', refs.opacityRanges);
        el.div = ce('div', d);
        el.div.classList.add('fp-cell', svelteClass);
        el.div.style.verticalAlign = 'top';
        el.div.style.paddingTop = '3px';
        el.div.style.width = '152px';
        el.div.style.whiteSpace = 'nowrap';
        el.div.innerHTML = el.html;
        el.r = makeRange(d, 0, el.html == 'Route Opacity' ? 70 : 100, 'calc(100% - 180px)');
        el.r.r_input.value = el.val;
        el.r.value2thumb(el.val);
        el.r.r_input.addEventListener('input', ev => {
            el.val = ev.target.value;
            switch (el.html) {
                case 'Plugin Opacity':
                    if (theme == 'dark') {
                        let adjbg = document.getElementsByClassName('adj-bg');
                        for (let i = 0; i < adjbg.length; i++)
                            adjbg[i].style.backgroundColor = `rgba(0,0,0,${el.val / 100})`;
                    }
                    break;
                case 'Airspace Opacity':
                    rangestop = false;

                    break;
                case 'Route Opacity':
                    fp.forEach(wp => {
                        wp.line.setStyle({ opacity: el.val / 100 }); //dont allow full opacity,  difficult to distinguish form weather read
                    });
                    break;
                case 'Weather Overlay':
                    if (el.val < 90) {
                        newBaseLayer.addTo(map);
                        //W.tileLayer.tileLayer.setOpacity(el.val / 100);
                    } else {
                        if (map.hasLayer(newBaseLayer)) newBaseLayer.remove();
                    }

                    break;
            }
        });
        el.r.r_input.addEventListener('change', e => {
            if (el.html == 'Airspace Opacity' && asp) ;
            localStorage.setItem('opacities', JSON.stringify(opacities));
        });
    });

    refs.settingsTheme.addEventListener('click', e => setTheme(theme == 'dark' ? 'light' : 'dark'));

    refs.settingsZuluTime.addEventListener('click', e => {
        zulu = store.get('zuluMode');
        let html;
        if (zulu) {
            store.set('zuluMode', false);
            html = 'Switch to Zulu time';
        } else {
            store.set('zuluMode', true);
            html = 'Switch to Local time.';
        }
        refs.settingsZuluTime.innerHTML = html + "<span style='font-size:11px'>&nbsp;&nbsp;</span>";
    });
    refs.settingsZuluTime.innerHTML =
        (store.get('zuluMode') ? 'Switch to Local time' : 'Switch to Zulu time') +
        "<span style='font-size:11px'>&nbsp;&nbsp;(Hotkey Z)</span>";

    makeSwitch(refs.speedType, 'plugin-fp-speedtype', speedCbf);

    makeSwitch(refs.altType, 'plugin-fp-alt-type', altCbf);

    makeSwitch(refs.showTzs, 'plugin-fp-show-tz', tzCbf);

    refs.settingsZuluTime.innerHTML =
        (store.get('zuluMode') ? 'Switch to Local time' : 'Switch to Zulu time') +
        "<span style='font-size:11px'>&nbsp;&nbsp;(Hotkey Z)</span>";
}

/////////////////////
//-- alert line system
/////////////////////

function redrawAlertLine() {
    let newline = [];
    for (let i = 0; i < fp.length - 1; i++)
        for (let j = 0; j < fp[i].inter.length; j++)
            if (fp[i].inter[j].alerts) {
                let jj = j == fp[i].inter.length - 1 ? 0 : j + 1;
                let ii = jj ? i : i + 1;
                if (ii < fp.length - 1) newline.push([fp[i].inter[j].c, fp[ii].inter[jj].c]);
            }
    alertLine.setLatLngs(newline);
}

function evalValAlert(oli, val) {
    //eval a value
    let ol = OL[oli];
    if ((val != 'None' && ol.side == '>' && val > ol.alert) || (ol.side == '<' && val < ol.alert))
        return true;
}

function evalPntAlert(oli, pnt, del) {
    //del = check if alert is in alert array and splice
    let ol = OL[oli];
    if (pnt[ol.nm]) {
        let v = pnt[ol.nm];
        if (ol.nm == 'wind') v = v.wind;
        if (evalValAlert(oli, v)) {
            if (!pnt.alerts) pnt.alerts = [];
            if (pnt.alerts.indexOf(ol.nm) == -1) pnt.alerts.push(ol.nm);
        } else {
            if (pnt.alerts && del) {
                let newalerts = pnt.alerts.filter(o => o != ol.nm);
                //console.log("new alerts:",pnt.alerts,newalerts);
                pnt.alerts = newalerts;
                if (!pnt.alerts.length) delete pnt.alerts;
            }
        }
    }
    return pnt.alerts ? pnt.alerts.length : 0;
}

function resetAlertLines(i) {
    if (fp[i].alertLines && fp[i].alertLines.length)
        fp[i].alertLines.forEach(l => {
            if (map.hasLayer(l)) l.remove();
        });
    fp[i].alertLines = [];
}

function evalAllPnts() {
    let prevAlNum = 0;
    for (let i = 0; i < fp.length - 1; i++) {
        for (let j = 0; j < fp[i].inter.length; j++) {
            if (fp[i].ETEcor) {
                //only evaluate if weather data loaded
                let pa = evalOLs4PntAddLine(i, j, prevAlNum);
                prevAlNum = pa;
            }
        }
    }
    if ($('#mrkr').style.display == 'block')
        fillPlaceMarker(ghostmrkr.i, ghostmrkr.j, 'evalAllPnts');
}

function evalOLs4PntAddLine(i, j, prevAlNum) {
    //console.log("evaluating",i,j);
    let alertnum,
        crossAntiMeridian = false;
    for (let k = 0; k < OL.length; k++) {
        if (OL[k].read) alertnum = evalPntAlert(k, fp[i].inter[j], true);
    }
    if (j == 0) {
        resetAlertLines(i);
    } else {
        if (Math.abs(fp[i].inter[j].c.lon - fp[i].inter[j - 1].c.lon) > 180)
            crossAntiMeridian = true; //cross antimeridian?
        else fp[i].alertLines[fp[i].alertLines.length - 1].addLatLng(fp[i].inter[j].c);
    }
    if (prevAlNum != alertnum || j == 0 || crossAntiMeridian) {
        let w = 2,
            col = 'white';
        if (alertnum > 0) {
            col = 'red';
            w = alertnum + 1;
        }

        fp[i].alertLines.push(
            new L.Polyline([fp[i].inter[j].c], {
                opacity: 1,
                color: col,
                weight: w,
                interactive: false,
                globe: true,
            }).addTo(map),
        );
        fp[i].alertLines[fp[i].alertLines.length - 1].bringToFront();
    }
    return alertnum;
}

/////////
//--theme
/////////

function setTheme(thm) {
    let adjbg = document.getElementsByClassName('adj-bg');
    let adjrange = document.getElementsByClassName('range-container');
    theme = thm;
    localStorage.setItem('plugin-fp-theme', theme);
    if (thm == 'dark') {
        refs.settingsTheme.innerHTML = 'Switch to Light theme';
        for (let i = 0; i < adjbg.length; i++) {
            adjbg[i].style.backgroundColor = `rgba(0,0,0,${opacities[0].val / 100}`;
            opacities[0].r.r_input.disabled = false;
            opacities[0].div.parentElement.style.opacity = '1';
            adjbg[i].classList.remove('theme-light');
        }
        for (let i = 0; i < adjrange.length; i++)
            adjrange[i].classList.remove('range-container-light');
    } else {
        refs.settingsTheme.innerHTML = 'Switch to Dark theme';
        for (let i = 0; i < adjbg.length; i++) {
            adjbg[i].style.backgroundColor = `#f8f8f8`;
            //node.style.backgroundColor = 'rgba(200,200,200)';
            opacities[0].r.r_input.disabled = true;
            opacities[0].div.parentElement.style.opacity = '0.3';
            adjbg[i].classList.add('theme-light');
        }
        for (let i = 0; i < adjrange.length; i++)
            adjrange[i].classList.add('range-container-light');
    }
    redrawAglMsl(agl);
    for (let i = 0; i < fp.length; i++) fillFProw(i);
}

////////////////////
//--markers divIcons
////////////////////

function createMarkersAndLines() {
    //done when 1st opened and when reopened after permamently closed
    let infoicon = new L.DivIcon({
        html: `<div id="mrkr" style="height:100px; width:120px; height:25px; border:0px solid white; outline-style:none; position:absolute;  display:none; font-family:arial; color:white;  text-shadow: 1px 1px 1px rgba(0,0,0,0.4); background-color:transparent; white-space:nowrap;">
            <div id="close-info-mrkr"  class="closing-x" style="display:block; margin:3px; font-size:15px; top:0px; right:0px;"></div>
            <div style="display:block; position:absolute; left:-15px; top:0px; width:30px; height:140px; cursor:move;">
                <div style="position:absolute;left:15px;top:3px;border-left:2px solid rgba(0,0,0,0.8); height:122px;"></div>
                <div style="display:none; position:absolute; left:12px; top:calc(130.5px); background-color:white; width:8px; height:8px; border-radius:4px;"></div>
            </div>
            <div id="posname" class="picker-transparent"  style="position:absolute; top:-20px; left:0px; transform:translateX(-50%); font-weight:bold; "></div>
            <div id="mrkrLeft" style="pointer-events: none; position:absolute; font-size:11px; line-height:110%;  top:0px;  position:absolute; padding:3px;  border-radius:5px 0px 0px 5px;  right:120px;  background-color:rgba(0,0,0,0.7);">
            </div>
            <div id="mrkrRight" style="pointer-events: none; line-height:110%; width:100%; font-size:11px; position:absolute; padding:3px;  border-radius:0px 5px 5px 0px;  left:0px;  background-color:rgba(0,0,0,0.7);">
            </div>
        </div>`,
        iconAnchor: [0, 135],
    });
    infomrkr = new L.Marker([0, 0], {
        icon: infoicon,
        interactive: true,
        bubblingMouseEvents: false,
        zIndexOffset: 4700,
    });
    infomrkr.addTo(map);
    infomrkr._icon.style.outlineStyle = 'none';
    $('#close-info-mrkr').addEventListener('click', e => {
        //use Leaflet addListener and not usual addEventListener to allow stop propagtion of the click, which will then open the picker
        e.stopPropagation();
        hideInfoMarker();
    });

    var delmIcon = new L.DivIcon({
        html: `<div id="delete-wp" style="display:none; position:absolute; border-radius:3px; left:-10px; top:-30px; background-color:rgba(0,0,0,0.4);">Delete?</div>`,
        iconAnchor: [0, 0],
    });

    delmrkr = new L.Marker([0, 0], { icon: delmIcon, clickable: true }).addTo(map);
    delmrkr.on('click', e => {
        for (var i = 0; i < fp.length && !checkPntsEq(e.latlng, fp[i].coords); i++);
        if (i < fp.length) console.log('found:', i);
    });

    var activemIcon = new L.DivIcon({
        html: `<div  style=" opacity:1; position:absolute; left:-10px; top:-10px; width:20px; height:20px; background-color:transparent; ">
        <svg id="plane-svg" height="20" width="20" style="position:absolute; transform:rotate(20deg)">
        <path fill-opacity="0" stroke-width="1" stroke="white" d= "M9, 3 10,3 11,3 12,5 12,9 13,10 18,10 19,11 19,13 11,13 11,17 12,18 13,18 14,19 14,20 6, 20 6, 19 7, 18 8, 18 9, 17 9, 13 1, 13 1, 12 1, 11 2, 10 7, 10 8, 9 8, 5 9, 3 10,3 z" />
        </svg>
        </div>`,
        iconAnchor: [0, 0],
    });

    arrowAr.forEach(e => {
        arrow[e] = new L.Marker([0, 0], {
            icon: new L.DivIcon({
                html:
                    '<div  style=" opacity:1; position:absolute; left:-6px; top:0px; width:12px; height:12px; background-color:transparent; ">' +
                    //+'<svg id="arrow-'+e+'" height="14" width="14" viewbox="0 0 20 20" style="position:absolute; transform-origin: 50% 0%; transform:rotate(90deg)">'
                    '<svg id="arrow-' +
                    e +
                    '" height="12" width="12" viewbox="0 0 12 12" style="position:absolute; transform-origin: 50% 0%; transform:rotate(90deg)">' +
                    //+'<path fill-opacity="0" stroke-width="1" stroke="lightgreen" d= "M9, 3 10,3 11,3 12,5 12,9 13,10 18,10 19,11 19,13 11,13 11,17 12,18 13,18 14,19 14,20 6, 20 6, 19 7, 18 8, 18 9, 17 9, 13 1, 13 1, 12 1, 11 2, 10 7, 10 8, 9 8, 5 9, 3 10,3 z" />'
                    '<path fill-opacity="0" stroke-width="2" stroke="lightgreen" d= "M1,11 6,5 11,11 " />' +
                    '</svg></div>',
                iconAnchor: [0, 0],
            }),
            interactive: true,
            zIndexOffset: -550,
            bubblingMouseEvents: false,
        });
        tline[e] = new L.Polyline([], { color: 'lightgreen', opacity: 0.7, weight: 4 });
    });

    ghostmIcon = new L.DivIcon({
        html: '<div id="ghostm" style="width:40px; height:40px; background-color:rgba(0,0,0,0);"></div>',
        iconAnchor: [20, 20],
    });

    ghostmHiddenIcon = new L.DivIcon({ html: '', iconAnchor: [0, 0] });

    markerOK = new L.Marker([0, 0], {
        icon: new L.DivIcon({
            html: `<div id="OK-cancel-div" style="display:none; position:absolute; opacity:1;  width:80px; height:60px; background-color:transparent; ">
        <div id="drag-OK"       class="plugin-button button-active" style="font-size:12px;; width:50px">OK</div>
        <div id="drag-Cancel"   class="plugin-button button-active" style="font-size:12px;  width:50px">Cancel</div>
        </div>`,
            iconAnchor: [0, 0],
        }),
        interactive: true,
        zIndexOffset: -500,
        bubblingMouseEvents: false,
    }).addTo(map);
    $('#drag-OK').addEventListener('click', e => {
        e.stopPropagation();
        fp[wpDragged.i].coords = wpDragged.c;
        if (wpDragged.i > 0) fp[wpDragged.i - 1].inter = []; //
        makeInterPoints();
        removeTempLines();
        $('#OK-cancel-div').style.display = 'none';
    });
    $('#drag-Cancel').addEventListener('click', e => {
        e.stopPropagation();
        cancelEditAction();
        $('#OK-cancel-div').style.display = 'none';
    });

    wpmBig = new L.DivIcon({
        html:
            '<div  style="outline-style:none; position:absolute; left:-9px; top:-10.5px; width:22px; height:22px;  ">' +
            '<div style="display:block; position:absolute; left:4px; top:4px; border:1px solid white; border-radius:7px; width:12px; height:12px; background-color:transparent; opacity:1;"></div>' +
            '</div>',
        iconAnchor: [0, 0],
    });

    wpmSmall = new L.DivIcon({
        html:
            '<div  style="outline-style:none; position:absolute; left:-9px; top:-10.5px; width:22px; height:22px;  ">' +
            '<div style="display:block; position:absolute; left:7px; top:7px; border:1px solid white; border-radius:4px; width:6px; height:6px; background-color:transparent; opacity:1;"></div>' +
            '</div>',
        iconAnchor: [0, 0],
    });

    ghostmrkr = new L.Marker([1, 1], {
        icon: ghostmHiddenIcon,
        draggable: true,
        zIndexOffset: 5000,
        interactive: true,
        bubblingMouseEvents: false,
    }).addTo(map);
    ghostmrkr.i = 0;

    activemrkr = new L.Marker([1, 1], {
        icon: activemIcon,
        interactive: true,
        zIndexOffset: 4000,
        bubblingMouseEvents: false,
        opacity: 0,
    }).addTo(map); //interact true to stop trigger picker on release

    alertLine = new L.Polyline([], { opacity: 1, color: 'red', weight: 4, globe: true }).addTo(map);

    // ghost marker listeners

    ghostmrkr.on('drag', e => {
        let r = findPoint(e.target._latlng); //lineClicked
        if (r) {
            fillPlaceMarker(r.i, r.j, 'ghostmrkr_drag', true);
        }
    });
    ghostmrkr.on('dragstart', e => {
        ghostmrkrDragging = true;
        bcast.fire('rqstClose', 'picker');
        pickerT.removeMarker();
        $('#mrkr').style.display = 'block';
    });
    ghostmrkr.on('dragend', e => {
        ghostmrkrDragging = false;
        //console.log("END DRAG");
        setTimeout(() => e.target.setLatLng(activemrkr.getLatLng()), 100); //prevent click on map
        if (OL.find(e => e.nm == 'showtz').read) {
            //console.log(ghostmrkr)
            let pnt = fp[ghostmrkr.i].inter[Math.round(ghostmrkr.j)];
            if (pnt && pnt.tz) {
                setTimeout(showTzPoly, 200, pnt.tz, pnt.tcor || pnt.t);
            }
        }
    });

    ghostmrkr.on('click', e => {
        bcast.fire('rqstClose', 'picker');
        pickerT.removeMarker();
        $('#mrkr').style.display = 'block';
    });
}

function removeMarkersAndLines() {
    if (map.hasLayer(infomrkr)) infomrkr.remove();
    if (map.hasLayer(delmrkr)) delmrkr.remove();
    if (map.hasLayer(removeTempLines)) removeTempLines();
    if (map.hasLayer(markerOK)) markerOK.remove();
    if (map.hasLayer(activemrkr)) activemrkr.remove();
    if (map.hasLayer(ghostmrkr)) ghostmrkr.remove();
}
//let ADpluginButton = false;

let ADinfo;
let centerBeforeAD, zoomBeforeAD;
let setmapADClose = false;

function findAP(lat, lon) {
    if (store.get('pois') == 'metars') {
        let z = map.getZoom();
        if (z < 4) return false; // zommed to far out
        for (let l in map._layers) {
            if (map._layers[l].ident && map._layers[l].ident == 'metars') {
                map._layers[l];
            }
        }

        //log("T",t)
        return; // this needs to be rebuilt.
    }
}

//bcast.on("rqstOpen", e => {

//    if (e == "airport" && this.lastOpened) {
//        pluginWasOpen = this.isOpen;
//    }
//});

/*
function onPluginOpened(e) {
    switch (e) {
        case 'airport':
            if (pickerT.getActivePlugin() == ident) {
                zoomBeforeAD = map.getZoom();
                centerBeforeAD = map.getCenter(); //pickerPosBeforeAD=store.get("pickerLocation")
            }
            break;
        //case "picker":   //why?
        //    onPickerOpened(store.get("pickerLocation"));
        //break;
    }
}
*/

/*
function onPluginClosed(e) {
    if (e == 'airport' && pickerT.getActivePlugin() == ident) {
        //if (this.lastOpened) {
        bcast.fire('rqstOpen', whichPicker(), {
            lat: ADinfo.coords.lat,
            lon: ADinfo.coords.lng,
            icao: ADinfo.Waypoint,
        });
        if (setmapADClose) {
            map.setView(centerBeforeAD, zoomBeforeAD);
            setmapADClose = false;
        }
        if (pluginWasOpen) {
            bcast.fire('rqstOpen', 'windy-plugin-fp');
            //$("#search").style.display="none";
        }
    }
    //}
}
*/

function onAirportLoaded(e) {
    if (pickerT.getLeftPlugin() == name) {
        ADinfo = { coords: { lat: e.lat, lng: e.lon }, Waypoint: e.icao };
        //asp.findAsp(ADinfo.coords);
        //if (!ADpluginButton) {
        if (!$('#addAD', $('#plugin-airport'))) {
            let addAD = document.createElement('div');
            addAD.id = 'addAD';
            addAD.className = $('.switch-wrapper').firstElementChild.className;
            addAD.style.marginTop = '2px';
            if (rs.isMobileOrTablet) {
                addAD.style.bottom = '25px';
                $('.switch-wrapper').style.height = '50px';
            }
            addAD.innerHTML =
                "<div></div><div class='selected' style='width:170px; cursor:pointer;' >Add to Flightplan</div><div></div>";
            addAD.addEventListener('click', () => {
                fp.push(ADinfo);
                makeInterPoints();
                bcast.fire('rqstClose', 'airport');
                bcast.fire('rqstOpen', 'windy-plugin-fp');
            });
            $('.switch-wrapper').appendChild(addAD);
            //ADpluginButton = true;
        }
    }
}

//////////////////////////////////////////////
//-- Load fp with loadsave object in mjs file
/////////////////////////////////////////////

function loadcbf(e) {
    if (e) {
        fp = e.map((x, ii) => {
            let tset = x.tmchanged || x.tset;
            tset = typeof tset === 'string' && tset.trim().toLowerCase() == 'true';
            let wp = {
                coords: { lat: +x.coords.lat, lng: +x.coords.lng },
                Waypoint: x.Waypoint ? x.Waypoint : '',
                altit: !isNaN(x.altit) ? Math.round(Number(x.altit)) : ii > 0 ? e[ii - 1].altit : 0,
                spd: Number(x.Spd) || x.spd || (ii > 0 ? e[ii - 1].spd : defspd),
                t: x.time,
                tset,
                agl: x.agl && x.agl.trim().toLowerCase() === 'true',
                step: x.step,
            };
            if (x.levelChange) wp.levelChange = x.levelChange;
            return wp;
        }); //lvl:x.altit?findLevel(Math.round(Number(x.altit)*3.28084*10)/10):0,
    }

    if (fp.length) {
        makeInterPoints().then(fpLen => {
            getTz2();
            showHideTime();
            if (fpLen && fp[0].tset) fetchWxData(); // user must rather click
            //fetch the weather data if the start time was set.  Else the user will probably still set it
            // map.fitBounds(findBoundsj(0, 0, Infinity));
            setQs();
        });
    }
    loadingFP = false;
}

function addLoadAndSaveListeners() {
    $('#load-fp').addEventListener('change', f => {
        console.log('start load');
        if (!loadingFP) {
            //loadingFP prevents async problems and prevents double clicking load.
            try {
                loadingFP = true;
                for (let i = fp.length - 1; i >= 0; i--) deleteWP(i);

                loadsave.rdfx(f.target.files, loadcbf);
            } catch (e) {
                loadingFP = false;
            }
        }
        f.target.value = null;
    });

    $('#load-fp-example').addEventListener('click', e => {
        if (!loadingFP) {
            loadingFP = true;
            for (let i = fp.length - 1; i >= 0; i--) deleteWP(i);
            //finDelete();
            let exampleURL = `https://www.flymap.co.za/fpExample/example.gpx`;
            //let exampleURL=`https://www.openaipgeojson.com/getFile.php?fname=fp_examples/example.gpx`

            let loadEx = attempt => {
                fetch(exampleURL, { method: 'GET' })
                    .then(function (r) {
                        return r.text();
                    })
                    .then(function (t) {
                        loadsave.rdfx(t, loadcbf);
                    })
                    .catch(er => {
                        if (attempt < 10) setTimeout(loadEx, 1000, attempt + 1);
                        else loadingFP = false;
                        console.log(er);
                    });
            };
            loadEx(0);
        }
    });

    $('#save-fp').addEventListener('click', e => {
        loadsave.svfx(fp, '.gpx');
    });
}

//////////////////////////////////////////
//-- make speed, distance and time strings
//////////////////////////////////////////

function disU() {
    if (!metric_w) metric_w = store.get('metric_wind');
    switch (metric_w) {
        case 'km/h':
            return 'km';
        case 'mph':
            return 'miles';
        case 'm/s':
            return 'meter';
        default:
            return 'NM';
    }
}
function spdstr(spd, u) {
    let s = spd * spdf[metric_w];
    let incr = s < 20 ? 2 : 1;
    return Math.round(s * incr) / incr + (u ? (metric_w == 'bft' ? 'kt' : metric_w) : '');
}
function diststr(d, u) {
    if (!metric_w) metric_w = store.get('metric_wind');
    let dec = metric_w == 'm/s' ? 1 : 100;
    //console.log(d, disf[metric_w]);
    return Math.round(d * disf[metric_w] * dec) / dec + ('');
}
function altstr(ob, pr, cv, u) {
    //object, prop, change val, add unit       //altitude stored as feet
    let v =
        metric_a == 'm'
            ? 50 * Math.round(ob[pr] / 50)
            : (100 / m2f) * Math.round(ob[pr] / (100 / m2f));
    if (cv) ob[pr] = v;
    return Math.round(v * (metric_a == 'm' ? 1 : 1 * m2f)) + (u ? metric_a : '');
}
function hm(t) {
    t = Math.round(t / 60000);
    let m = t % 60;
    let h = Math.floor(t / 60);
    return (h < 10 ? '0' : '') + h + ':' + ('00' + m).slice(-2);
}
function setHeadings() {
    refs.spdH.innerHTML = metric_w == 'bft' ? 'kt' : metric_w == 'km/h' ? 'kph' : metric_w;
    refs.distH.innerHTML = disU();
    refs.altH.innerHTML = metric_a;
    refs.zuluH.innerHTML = store.get('zuluMode') ? '(Z)' : '';
    for (let i = 0; i < fp.length; i++) fillFProw(i);
    if ($('#mrkr') && $('#mrkr').style.display == 'block')
        fillPlaceMarker(ghostmrkr.i, ghostmrkr.j, 'setHeadings');
}

///////////////////////////////
//--  FP edit UI elements
///////////////////////////////

/** create element
 * @param tp type,  like "div"
 * @param p parent
 * @retunrs the new element
 */
function ce(tp, p) {
    let c = document.createElement(tp);
    if (p) p.appendChild(c);
    return c;
}

function getSvelteClass(e) {
    return [...refs.pg3.classList].find(c => c.includes('svelte'));
}

function removeTempLines() {
    arrowAr.forEach(e => {
        if (map.hasLayer(arrow[e])) arrow[e].remove();
        if (map.hasLayer(tline[e])) tline[e].remove();
    });
    fp.forEach(e => e.line.setStyle({ opacity: opacities[2].val / 100 }));
}
function setEditB(b, val) {
    editbut[b].dataset.active = val;
    //editbut[b].style.color=val?"white":"rgba(255,255,255,0.4)";
    if (val) {
        editbut[b].classList.add('button-active');
        editbut[b].classList.remove('button-inactive');
    } else {
        editbut[b].classList.add('button-inactive');
        editbut[b].classList.remove('button-active');
    }
}
function brng(c1, c2) {
    return LatLon(c1.lat, c1.lng).bearingTo(LatLon(c2.lat, c2.lng));
}
function tempLine(ln, f, t) {
    //line, from, to
    let elid = `#arrow-${ln}`; //console.log(elid,f,t);
    tline[ln].setLatLngs([f, t]).addTo(map);
    arrow[ln].setLatLng(t).addTo(map);
    $(elid).style.transform = `rotate(${brng(f, t)}deg)`;
}
function cancelEditAction() {
    if (editAct == 'del') {
        delList = [];
        fp.forEach(e => {
            e.rowdiv.style.opacity = 1;
        });
        editAct = '';
        setEditB('OK', false);
        setEditB('Cancel', false);
    } else if (editAct == 'move') {
        newpos = singleOn + 1;
        editbut['Up'].click();
    } else if (editAct == 'drag') {
        removeTempLines();
        fp.forEach(e => e.marker.setLatLng(e.coords));
        editAct = '';
    }
}
let delList = [];
let editAct = ''; // =editActivity
let newpos = -1;
let editnames = ['Delete', 'Up', 'Down', 'OK', 'Cancel'];
let editbut = {};

function createEditButtons() {
    editnames.forEach(nm => {
        editbut[nm] = ce('div', refs.pg3);
        editbut[nm].classList.add(
            'plugin-button',
            'plugin-button-inside',
            'adj-bg',
            'button5',
            'noselect',
            'button-inactive',
            svelteClass,
        );
        editbut[nm].innerHTML = nm;
        editbut[nm].dataset.active = false;
        editbut[nm].addEventListener('click', d => {
            editbut[nm];
            if (editbut[nm].dataset.active) {
                switch (nm) {
                    case 'Delete':
                        if (editAct != 'move') {
                            delList = [];
                            fp.forEach(e => {
                                if (e.edit) {
                                    delList.push(e.i);
                                    e.rowdiv.style.opacity = 0.4;
                                }
                            });
                            if (delList.length) {
                                setEditB('OK', true);
                                setEditB('Cancel', true);
                                setEditB('Up', false);
                                setEditB('Down', false);
                                editAct = 'del';
                            }
                        }
                        break;
                    case 'Cancel':
                        cancelEditAction();
                        break;
                    case 'Up':
                    case 'Down':
                        //console.log(nm);
                        if (newpos == -1) newpos = singleOn;
                        if (nm == 'Up') {
                            newpos--;
                            if (newpos < 0) newpos = 0;
                        } else {
                            newpos++;
                            if (newpos > fp.length - 1) newpos = fp.length - 1;
                        }
                        if (newpos < fp.length - 1)
                            refs.fpTableContent.insertBefore(
                                fp[singleOn].rowdiv,
                                fp[newpos >= singleOn ? newpos + 1 : newpos].rowdiv,
                            );
                        else {
                            refs.fpTableContent.appendChild(fp[singleOn].rowdiv); //console.log("MOVE to end");
                        }
                        if (newpos == 0) {
                            setEditB('Up', false);
                            setEditB('Down', true);
                        } else if (newpos == fp.length - 1) {
                            setEditB('Up', true);
                            setEditB('Down', false);
                        } else {
                            setEditB('Up', true);
                            setEditB('Down', true);
                        }
                        if (newpos == singleOn) {
                            editAct = '';
                            //fp[singleOn].rowdiv.style.color=theme=="dark"?"white":"black";
                            fp[singleOn].rowdiv.classList.remove('row-green');
                            newpos = -1;
                            setEditB('OK', false);
                            setEditB('Cancel', false);
                            setEditB('Delete', true);
                            removeTempLines();
                        } else {
                            editAct = 'move';
                            fp[singleOn].rowdiv.classList.add('row-green');
                            setEditB('OK', true);
                            setEditB('Cancel', true);
                            setEditB('Delete', false);
                            //temp lines:
                            removeTempLines();
                            if (newpos > singleOn) {
                                tempLine('NPSO', fp[newpos].coords, fp[singleOn].coords);
                                if (newpos < fp.length - 1) {
                                    tempLine('SONP', fp[singleOn].coords, fp[newpos + 1].coords);
                                }
                                if (singleOn > 0 && singleOn < fp.length - 1) {
                                    tempLine(
                                        'gap',
                                        fp[singleOn - 1].coords,
                                        fp[singleOn + 1].coords,
                                    );
                                }
                                fp[newpos].line.setStyle({ opacity: 0.1 });
                            } else if (newpos < singleOn) {
                                if (newpos > 0) {
                                    tempLine('NPSO', fp[newpos - 1].coords, fp[singleOn].coords);
                                }
                                {
                                    tempLine('SONP', fp[singleOn].coords, fp[newpos].coords);
                                }
                                if (singleOn > 0 && singleOn < fp.length - 1) {
                                    tempLine(
                                        'gap',
                                        fp[singleOn - 1].coords,
                                        fp[singleOn + 1].coords,
                                    );
                                }
                                if (newpos > 0) fp[newpos - 1].line.setStyle({ opacity: 0.1 });
                            }
                            if (singleOn > 0) fp[singleOn - 1].line.setStyle({ opacity: 0.1 });
                            fp[singleOn].line.setStyle({ opacity: 0.1 });
                        }
                        break;
                    case 'OK':
                        if (editAct == 'del') {
                            for (let k = delList.length - 1; k >= 0; k--) deleteWP(delList[k]);
                            finDelete(delList[0]);
                            setEditB('OK', false);
                            setEditB('Cancel', false);
                            showHideTime();
                        }
                        if (editAct == 'move') {
                            swapWP();
                            editAct = '';
                            newpos = -1;
                            fp[singleOn].rowdiv.classList.remove('row-green');
                            removeTempLines();
                            setEditB('OK', false);
                            setEditB('Cancel', false);
                        }
                        break;
                }
            }
        });
    });
}

//////////////////////////////////////////
//--ranges - speed,  altitude and time
///////////////////////////////////////////

let spdAr = {
    'm/s': [5, 10, 20, 40, 70, 100, 150, 200, 260, 330],
    mph: [10, 20, 50, 90, 150, 230, 330, 450, 600, 750],
    'km/h': [20, 40, 80, 150, 250, 380, 540, 720, 950, 1200],
    kt: [10, 20, 40, 80, 125, 200, 300, 400, 520, 650],
    bft: [10, 20, 40, 80, 125, 200, 300, 400, 520, 650],
};
let altAr = {
    ft: [0, 2500, 5000, 7500, 10000, 15000, 30000, 45000],
    m: [0, 1000, 2000, 3000, 5000, 9000, 14000],
};

function makeRange(parent, min, max, w, minmax, shade) {
    //minmax: true for two thumbs,  shade: false-left true-right
    let rc = ce('div', parent);
    rc.classList.add('range-container', svelteClass);
    rc.style.width = w; //"calc(100% - 180px)";
    let r = {};
    r.r_nums = ce('div', rc);
    r.r_nums.position = 'absolute';
    r.r_input = ce('input', rc);
    r.r_input.classList.add('range-elm', svelteClass);
    r.r_input.type = 'range';
    r.r_input.style.width = `100%`;

    r.r_input.min = min;
    r.r_input.max = max;

    if (typeof shade !== 'undefined') {
        r.shade = ce('div', rc);
        r.shade.classList.add('range-shade', svelteClass);
        if (shade) r.shade.style.right = '0px';
        else r.shade.style.left = '0px';
    }
    r.r_thumb = ce('div', rc);
    r.r_thumb.classList.add('range-thumb', svelteClass);

    if (minmax) {
        r.minmax = true;
        r.r_thumb2 = ce('div', rc);
        r.r_thumb2.classList.add('range-thumb', svelteClass);
    }

    r.value2thumb = v => {
        let lft = Math.floor(((rc.offsetWidth - 20) * v) / max); //+1);
        r.r_thumb.style.left = lft + 'px';
        if (typeof shade !== 'undefined') {
            if (shade) r.shade.style.left = lft + 10 + 'px';
            else r.shade.style.width = lft + 10 + 'px';
        }
    };
    r.r_input.addEventListener('input', e => {
        r.value2thumb(e.target.value);
    });

    return r; //r.r_input - range input el,  r.r_thumb - thumb div,  r.value2thumb - place thumb, listener added, but thumb can be placed without listener
}

function createAltSpdTimeRanges() {
    defspd = localStorage.getItem('airspeed');
    if (!defspd || isNaN(defspd)) {
        defspd = 75 * 0.44704;
    } //mph to mps
    else defspd = Number(defspd);
    defalt = localStorage.getItem('altitude');
    if (!defalt || isNaN(defalt)) defalt = 330;
    else defalt = Number(defalt);

    for (let rr = 0; rr < rangeAr.length; rr++) {
        let r = rangeAr[rr];
        let rrow = document.createDocumentFragment();

        r.rw = ce('div', rrow); //row
        r.rw.style.marginTop = '0px';
        r.rw.style.border = '0px solid black';
        r.rw.style.fontSize = '12px';
        let rt = ce('span', r.rw);
        Object.assign(rt.style, {
            width: '150px',
            height: '20px',
            'padding-top': '4px',
            border: '0px solid blue',
            display: 'inline-block',
            position: 'relative',
        }); //range title
        let rtn = ce('span', rt);
        rtn.innerHTML = r.n + ':&nbsp;'; //range title name
        r.r_value = ce('span', rt); //range title value
        refs.pg2.appendChild(rrow);

        r = Object.assign(r, makeRange(r.rw, 0, 200, 'calc(100% - 180px)'));

        if (rr > 1) r.rw.style.display = 'none'; //time display none

        let handleInput = (r, tv) => {
            switch (r.n) {
                case 'Airspeed':
                    r.v = 5 + Math.pow(0.1 * tv, 2);
                    r.v *= speedType;
                    //if(slowSpd)r.v*=0.1;
                    break;
                case 'Altitude':
                    //console.log(tv,altType);
                    //tv*=altType;
                    let altIncChangeAt = 12000; // * altType;
                    let bottomInc = 100; // *altType;
                    let topInc = 500; // * altType;

                    if (tv < altIncChangeAt / 100) {
                        r.v = (tv * bottomInc) / m2f;
                    } else r.v = (altIncChangeAt + (tv - altIncChangeAt / 100) * topInc) / m2f;

                    r.v *= altType;

                    fp.forEach((e, i) => {
                        if (e.edit) {
                            if (!e.agl && e.elevMax > e.altit && e.altit > 100)
                                e.rowdiv.alt.classList.add('cell-red'); //style.color="red";
                            else e.rowdiv.alt.classList.remove('cell-red'); //style.color=theme=="dark"?"white":"black";
                            e.altitCalc = false;
                        }
                    });
                    calcAlt(true);
                    break;
                case 'Time (day)':
                    r.v = Math.round((tv * 9) / 200) * h24;
                    break;
                case 'Time (hour)':
                    r.v = Math.round((tv * 23) / 200) * h1;
                    break;
                case 'Time (5 min)':
                    r.v = Math.round((tv * 11) / 200) * m5;
                    break;
            }
        };
        let handleChange = r => {
            //end of input
            //console.log(r);
            if (r.n == 'Airspeed') {
                makeInterPoints();
            }
            if (r.n == 'Altitude') {
                for (let i = fp.findIndex(e => e.edit); i < fp.length; i++) {
                    resetWxData(i);
                    fp[i].altitCalc = false;
                    fp[i].line.setStyle({ opacity: 0.5 });
                    if (calcAltAboveElev(i)) {
                        fp[i].rowdiv.alt.classList.remove('cell-red'); //style.color=theme=="dark"?"white":"black";
                    }
                    fillFProw(i);
                }
                
                calcAlt(true);
                calcFpSegs(); //times would have changed
            }
            if (r.n.indexOf('Time') == 0) {
                if (fp[singleOn].tset == false) {
                    fp[singleOn].rowdiv.tm.classList.remove('cell-yellow'); //style.color=theme=="dark"?"white":"black"  ;
                    r.r_value.classList.remove('cell-red');
                    setTimeRange(fp[singleOn].t);
                }
                makeInterPoints();
            }
        };

        r.r_input.addEventListener('input', e => {
            rangestop = false;
            handleInput(r, e.target.value);
            if (!rangewait) {
                rangeStr(r);
                rangewait = true;
                setTimeout(() => {
                    rangewait = false;
                    setTimeout(() => {
                        if (!rangewait && !rangestop) rangeStr(r);
                    }, 99);
                }, 100);
            }
        });

        r.r_input.addEventListener('change', e => {
            rangestop = true;
            handleInput(r, e.target.value);
            rangeStr(r);
            handleChange(r);
        });

        r.makeNums = () => {
            r.r_nums.innerHTML = '';
            switch (r.n) {
                case 'Airspeed':
                    spdAr[metric_w].forEach(v => {
                        //if(slowSpd) v*=0.1;
                        v *= speedType;
                        v2r_value(r, v / spdf[metric_w], false, true);
                    });
                    break;
                case 'Altitude':
                    altAr[metric_a].forEach(v => {
                        v *= altType;
                        v2r_value(r, v / (metric_a == 'ft' ? m2f : 1), false, true);
                    });
                    break;
                case 'Time (day)':
                    let cb = tbase();
                    let cbdiff = calbaseUTC - cb.t + (cb.offs > 0 ? h24 : 0);
                    for (let k = 0; k < 10; k++)
                        addRangeNum(r, k / 9, new Date(cb.t + cbdiff + k * h24).getUTCDate());
                    break;
                case 'Time (hour)':
                    for (let k = 0; k < 12; k++) addRangeNum(r, k / 11.5, k * 2);
                    break;
                case 'Time (5 min)':
                    for (let k = 0; k < 12; k++) addRangeNum(r, k / 11, k * 5);
                    break;
            }
        };
    }

    const altSettings = document.createElement('div');
    refs.pg2.insertBefore(altSettings, rangeAr[2].rw);

    const altTitle = ce('div', altSettings);
    altTitle.innerHTML = ''; //"Alt settings:";

    const altContents = ce('div', altSettings);

    aglspn = ce('div', altContents);
    aglspn.classList.add('altitude-button');
    aglspn.innerHTML = 'agl';
    aglspn.addEventListener('click', () => toggleAgl(true));

    mslspn = ce('div', altContents);
    mslspn.classList.add('altitude-button');
    mslspn.innerHTML = 'msl';
    mslspn.addEventListener('click', () => toggleAgl(false));

    stepspn = ce('div', altContents);
    stepspn.classList.add('altitude-button', 'selected'); //default is true
    stepspn.innerHTML = 'step';
    stepspn.addEventListener('click', toggleStep);

    VSspn = ce('div', altContents);
    VSspn.classList.add('altitude-button', 'selected'); //default is true
    VSspn.style.width = '50px';

    VSspn.style.display = 'none';

    VSspn.innerHTML = 'set VS';
    VSspn.addEventListener('click', toggleVS);

    toggleAgl(true);

    refs.showTimeDiv = document.createElement('div');
    refs.showTimeDiv.style.marginTop = '5px';
    refs.showTimeDiv.innerHTML =
        "<span style='text-decoration:underline; cursor:pointer;'>Click</span> to change the start time.  Long-press/dbl-click on a row to select.";
    refs.showTimeDiv.addEventListener('click', () => showHideTime(true));

    refs.pg2.appendChild(refs.showTimeDiv);

    rangeAr.forEach(e => e.makeNums());
    v2r_value(rangeAr[0], defspd);
    v2r_value(rangeAr[1], defalt);
    rangeStr(rangeAr[0]);
    rangeStr(rangeAr[1]);

    refs.selectAll.addEventListener('click', el => {
        let off = !refs.selectAll.classList.contains('checkbox--off');
        refs.selectAll.classList[off ? 'add' : 'remove']('checkbox--off');
        fp.forEach(e => {
            e.edit = !off;
            e.rowdiv.checkbox.classList.remove('checkbox--off');
            if (off) e.rowdiv.checkbox.classList.add('checkbox--off');
        });
        showHideTime();
    });
}

function recalct(from = 0) {
    // moves all t values on and wipes tset if crosses and resets FProws.  ETE must already been calculated
    fillFProw(from);
    for (let i = from; i < fp.length - 1; i++) {
        if (!fp[i + 1].tset || fp[i + 1].t < fp[i].t + fp[i].ETE) {
            fp[i + 1].t = fp[i].t + fp[i].ETE;
            fp[i + 1].tset = false;
        }
        fillFProw(i + 1);
    }
}

function redrawAglMsl(a) {
    aglspn.classList[a ? 'add' : 'remove']('selected');
    mslspn.classList[a ? 'remove' : 'add']('selected');
}

function redrawStep() {
    stepspn.classList[step ? 'add' : 'remove']('selected');
}

function redrawVS() {
    VSspn.classList[setvs ? 'add' : 'remove']('selected');
}

function toggleAgl(a) {
    if (a != agl) {
        agl = a;
        redrawAglMsl(agl);
        for (let i = 0; i < fp.length; i++) {
            if (fp[i].edit) {
                fp[i].agl = agl;
                fp[i].altitCalc = false;
                if (!fp[i].agl) calcAltAboveElev(i);
                fillFProw(i);
            }
        }
        calcAlt(true);
    }
}

function toggleStep() {
    step = !step;
    redrawStep();
    for (let i = 0; i < fp.length; i++) {
        if (fp[i].edit) {
            fp[i].altitCalc = false;
            fp[i].step = step;
            fillFProw(i);
        }
    }
    calcAlt(true);
}

function toggleVS() {
    setvs = !setvs;
    redrawVS();
    if (!setvs) return;

    toggleStep();
}

function rangeStr(r, fromRange = true) {
    let allon;
    switch (r.n) {
        case 'Airspeed':
            //if (typeof e=="undefined")
            metric_w = store.get('metric_wind');
            //else metric_w=e;
            let inc;
            if (r.v < 20) inc = 0.25;
            else if (r.v < 100) inc = metric_w == 'm/s' ? 2 : 5;
            else inc = metric_w == 'm/s' ? 4 : 10;
            let s = (Math.round((r.v * spdf[metric_w]) / inc) * inc) / spdf[metric_w];
            r.r_value.innerHTML = spdstr(s, true);
            allon = true;
            let from = -1;
            for (let i = 0; i < fp.length; i++) {
                if (fp[i].edit && fp[i].spd != s) {
                    if (from == -1) from = i;
                    fp[i].spd = s;
                    fp[i].ETE = (1000 * fp[i].dist) / fp[i].spd;
                    fp[i].ETEcor = null;
                } else allon = false;
            }
            if (allon) localStorage.setItem('airspeed', s);
            if (from >= 0) recalct(from); //also fills FP rows.
            calcTotals();
            break;
        case 'Altitude':
            //let metric_a=store.get("metric_altitude");
            //let a=r.v;//(Math.floor(r.v/inc)*inc);
            let lvl = findLevel(r.v);

            r.r_value.innerHTML = altstr(r, 'v', true, true); //+ "<span style='font-size:8px'>&nbsp;&nbsp;&nbsp;("+lvl+(lvl=="100m"?" AGL":"")+")</span>";
            allon = true;
            for (let i = 0; i < fp.length; i++) {
                if (fp[i].edit) {
                    fp[i].altit = r.v;
                    fp[i].lvl = lvl;
                } else allon = false;
                fillFProw(i);
            }
            if (allon) localStorage.setItem('altitude', r.v);
            break;
        case 'Time (day)':
        case 'Time (hour)':
        case 'Time (5 min)':
            let cb = tbase();
            let newt = cb.t + rangeAr[2].v + rangeAr[3].v + rangeAr[4].v;
            newt = Math.round(newt / m5) * m5;
            let cbdiff = calbaseUTC - cb.t + (cb.offs > 0 ? h24 : 0);
            let dt = new Date(newt + cbdiff);
            rangeAr[2].r_value.innerHTML =
                ('0' + dt.getUTCDate()).slice(-2) + monthar[dt.getUTCMonth()];
            rangeAr[3].r_value.innerHTML = ('0' + dt.getUTCHours()).slice(-2) + 'h';
            rangeAr[4].r_value.innerHTML = ('0' + dt.getUTCMinutes()).slice(-2) + 'min';
            if (fromRange) {
                let mint = singleOn ? fp[singleOn - 1].t + fp[singleOn - 1].ETE : tn;
                let mintcor =
                    singleOn && fp[singleOn - 1].tcor
                        ? fp[singleOn - 1].tcor + fp[singleOn - 1].ETEcor
                        : null;
                if (newt >= (mintcor || mint)) {
                    fp[singleOn].t = newt;
                    fp[singleOn].tset = true;
                    fillFProw(singleOn);
                    r.r_value.classList.remove('cell-red');
                    recalct(singleOn);
                    calcAlt(true); //recalc altitude to have gradual change if tset=true
                } else {
                    r.r_value.classList.add('cell-red');
                    fp[singleOn].t = mint;
                    fp[singleOn].tcor = mintcor;
                    if (fp[singleOn].tset) {
                        fp[singleOn].tset = false;
                        fillFProw(singleOn);
                        recalct(singleOn);
                    }
                }
            }
            break;
    }
}
/**
 *
 * @param {*} r  range to use
 * @param {*} s   value
 * @param {*} fromRange  true or false
 * @param {*} makenums   true or false,  if makenums,  then only nums made,  thumb not placed
 */
function v2r_value(r, s, fromRange = true, makenums = false) {
    // value to range value
    let v;
    let cb;
    if (r.n.slice(0, 4) == 'Time') {
        let tb = tbase();
        cb = tb.t;
    }
    switch (r.n) {
        case 'Airspeed':
            v = Math.sqrt(s / speedType - 5) * 10;
            break;
        case 'Altitude':
            let sMod = s / altType; //s modified to get range value,  original s must remain,  for makeNums
            let altIncChangeAt = 12000; // * altType;
            let bottomInc = 100; // *altType;
            let topInc = 500; // * altType;

            if (sMod < altIncChangeAt / m2f) v = (sMod * m2f) / bottomInc;
            else v = altIncChangeAt / 100 + (sMod * m2f - altIncChangeAt) / topInc;
            break;
        case 'Time (day)':
            //if (s<cb) s=cb.t;
            s = Math.floor((s - cb) / h24) * h24;
            v = (s * 200) / 9 / h24;
            break;
        case 'Time (hour)':
            //if (s<cb) s=cb;
            s = Math.floor(((s - cb) % h24) / h1) * h1;
            v = (s / h1) * (200 / 23);
            break;
        case 'Time (5 min)':
            //if (s<cb) s=cb;
            s = (s - cb) % h1;
            if (fromRange) v = ((s / m5) * 200) / 11;
            else {
                v = (s / (1000 * 60 * 60)) * ((200 * 12) / 11);
                if (v > 200) v = 200;
            }
            break;
    }
    if (makenums) {
        //add range numbers
        let ihtml;
        switch (r.n) {
            case 'Airspeed':
                ihtml = Math.round(s * spdf[metric_w]);
                break;
            case 'Altitude':
                ihtml = Math.round(s * (metric_a == 'ft' ? m2f : 1));
                break;
        }
        addRangeNum(r, v / 200, ihtml);
    } else {
        r.v = s;
        r.r_input.value = v;
        r.value2thumb(v);
    }
}

function addRangeNum(r, rtio, ihtml) {
    let e = ce('span', r.r_nums);
    e.classList.add('range-nums'); // svelteClass);
    e.style.left = Math.floor((r.r_input.offsetWidth - 20) * rtio) + 1 + 'px';
    e.innerHTML = ihtml;
}

function setTimeRange(t) {
    v2r_value(rangeAr[2], t, false);
    v2r_value(rangeAr[3], t, false);
    v2r_value(rangeAr[4], t, false);
    rangeStr(rangeAr[2], false);
    rangeStr(rangeAr[3], false);
    rangeStr(rangeAr[4], false);
    placeThumbs();
} // setTimeRange(tn);

/** place the thumbs whenever resized.   Or tab selected.  It takes time for DOM to resolve*/
function placeThumbs() {
    setTimeout(() => {
        if (selectedTab == 0) {
            rangeAr.forEach(r => {
                r.value2thumb(r.r_input.value);
                r.makeNums();
            });
        } else if (selectedTab == 1) {
            opacities.forEach(o => {
                o.r.value2thumb(o.r.r_input.value);
            });
            OL.forEach(o => {
                if (o.r) o.r.value2thumb(o.r.r_input.value);
            });
        }
    }, 100);
}

function countOn() {
    let on = 0;
    let single;
    fp.forEach((e, i) => {
        //console.log("row", e.edit, i);
        if (e.edit) {
            on++;
            single = i;
        }
    });
    if (on == 1) return single;
    else if (on == 0)
        return -1; //0 on
    else if (on > 1) return -99; //lots on
}

///////////////////////
//--look for single selected leg.  then show time controls and other single controls,  also determines which edit buttons are active.
///////////////////////

function showHideTime(forceShow) {
    if (editAct == 'move') editbut['Cancel'].click(); //cancel move,  before singleOn is changed
    if (forceShow) {
        if (fp.length) {
            singleOn = 0;
            fp[0].edit = true;
            fp[0].rowdiv.checkbox.classList.remove('checkbox--off');
            for (let i = 1; i < fp.length; i++) {
                fp[i].edit = false;
                fp[i].rowdiv.checkbox.classList.add('checkbox--off');
            }
            if (fp.length > 1) {
                refs.selectAll.classList.add('checkbox--off');
            } else refs.selectAll.classList.remove('checkbox--off');
        }
    } else {
        singleOn = countOn();
    }
    if (singleOn >= 0) {
        //  single waypoint selected
        for (let i = 2; i < rangeAr.length; i++) rangeAr[i].rw.style.display = 'block';
        if (fp.length > 1 && $('#mrkr').style.display == 'block') {
            //if more than one wp in fp and infomrkr is open,   when single wp selected,  move marker to that wp.
            //ghostmrkr.i = singleOn;
            //ghostmrkr.j = 0;
            //ghostmrkr.setLatLng(fp[ghostmrkr.i].coords);
            fillPlaceMarker(ghostmrkr.i, 0, 'showHideTime', true);
        }

        //console.log(fp[singleOn]);
        setTimeRange(fp.length ? fp[singleOn].tcor || fp[singleOn].t : starttime);
        refs.showTimeDiv.style.display = 'none';
        fp.forEach((e, i) => {
            if (i == singleOn) {
                if (e.rowdiv) e.rowdiv.wp.disabled = false;
            } else {
                if (e.rowdiv) e.rowdiv.wp.disabled = true;
            }
        });
        setEditB('Delete', true);
        setEditB('Up', true);
        setEditB('Down', true);
        if (fp.length == 1) {
            setEditB('Up', false);
            setEditB('Down', false);
        } else if (singleOn == 0) setEditB('Up', false);
        else if (singleOn == fp.length - 1) setEditB('Down', false);
    } else {
        for (let i = 2; i < rangeAr.length; i++) rangeAr[i].rw.style.display = 'none';
        refs.showTimeDiv.style.display = 'block';
        fp.forEach((e, i) => {
            if (e.rowdiv) e.rowdiv.wp.disabled = true;
        });

        if (singleOn == -1) {
            //0 selected
            setEditB('Delete', false);
            setEditB('Up', false);
            setEditB('Down', false);
        } else {
            //-99  //many selected
            setEditB('Delete', true);
            setEditB('Up', false);
            setEditB('Down', false);
        }
    }

    // if there is 1 edit fp wp,  or if >1,  but all are the same,  set the range value to that wp property value.
    if (singleOn == -99 || singleOn >= 0) {
        //single or many selected
        let prp = ['spd', 'altit', 'agl'];
        let same = [-1, -1, -1];
        fp.forEach(wp => {
            if (wp.edit) {
                for (let k = 0; k < prp.length; k++) {
                    if (same[k] == -1) same[k] = wp[prp[k]];
                    else if (same[k] != wp[prp[k]]) same[k] = null;
                }
            }
        });
        same.forEach((s, i) => {
            //if one of the waypoint properties has changed,  then null, else apply rangeStr
            if (s !== null) {
                if (i < 2) {
                    v2r_value(rangeAr[i], s);
                    rangeStr(rangeAr[i]);
                } else toggleAgl(s);
            }
        });
    }
    if (editAct == 'del') {
        fp.forEach(e => {
            if (!e.edit) {
                let io = delList.indexOf(e.i);
                if (io >= 0) {
                    e.rowdiv.style.opacity = 1;
                    delList.splice(io, 1);
                }
            }
        });
        if (delList.length == 0) {
            editAct = '';
            setEditB('OK', false);
            setEditB('Cancel', false);
        }
    }
}

////////////////////////////
//--various functions
////////////////////////////

async function makeInterTimestamps(model) {
    let cal = await products[model].getCalendar();
    let interTimestamps = [];
    let dst = ecmwfMinifest.dst;
    let { refTimeTs } = cal;
    let start = refTimeTs + dst[0][0] * h1;

    let i, j;
    for (j = 0; j < dst.length; j++) {
        for (i = dst[j][1]; i <= dst[j][2]; i += dst[j][0]) {
            interTimestamps.push(start + h1 * i - (h1 * dst[j][0]) / 2) - 1;
        }
    }
    interTimestamps.push(start + h1 * i - (h1 * dst[j - 1][0]) / 2);
    return interTimestamps;
}

async function time2path(t) {
    let model = store.get('product');
    if (model == 'map') model = 'ecmwf';
    let interTimestamps = await makeInterTimestamps(model);

    let ix = interTimestamps.findIndex(its => its > t);
    return (await products[model].getCalendar()).paths[ix];
}
function path2midtime(s) {
    let a = s.split('/').map(e => Number(e));
    return Date.UTC(a[0], a[1] - 1, a[2], a[3]);
}
function checkPntsEq(p1, p2) {
    let ln1 = p1.lng || p1.lon;
    let ln2 = p2.lng || p2.lon;
    return Math.abs(p1.lat - p2.lat) < 0.000000001 && Math.abs(ln1 - ln2) < 0.000000001;
}
function findLevel(a) {
    //console.log(a);
    let mindiff = Infinity;
    let ii;
    levels.forEach((e, i) => {
        let diff = Math.abs(a * m2f - e.a);
        if (diff < mindiff) {
            mindiff = diff;
            ii = i;
        }
    });
    //console.log(a,ii);
    return levels[ii].p;
}

function tbase() {
    let tb = zulu
        ? calbaseUTC
        : singleOn >= 0 && fp[singleOn].hasOwnProperty('offs')
          ? calbaseUTC - fp[singleOn].offs * h1 + (fp[singleOn].offs > 0 ? h24 : 0)
          : calbase;

    let offs = zulu
        ? 0
        : singleOn >= 0 && fp[singleOn].hasOwnProperty('offs')
          ? fp[singleOn].offs
          : localtz;
    return { t: tb, offs: offs };
}

function deleteWP(i) {
    resetAlertLines(i);
    if (i == fp.length - 1 && i > 0) resetAlertLines(i - 1);
    if (map.hasLayer(fp[i].marker)) map.removeLayer(fp[i].marker);
    if (map.hasLayer(fp[i].lineGhost)) map.removeLayer(fp[i].lineGhost);
    if (map.hasLayer(fp[i].line)) map.removeLayer(fp[i].line);
    if (i > 0) {
        fp[i - 1].inter = [];
        if (i == fp.length - 1) {
            //if last i, then make prev line arrays empty, since not done in makeInterpoints
            fp[i - 1].lineGhost.setLatLngs([]);
            fp[i - 1].line.setLatLngs([]);
        }
    }
    fp[i].rowdiv.remove();
    fp.splice(i, 1);
}

function finDelete(i = 0) {
    //Finalize Delete:  recalc inter points, recalc times and fill rows
    makeInterPoints();
    let newi = i > 0 ? i - 1 : 0;
    if (fp.length > 1) {
        //ghostmrkr.setLatLng(fp[ghostmrkr.i].coords);
        fillPlaceMarker(newi, 0, 'finDelete', true, false, true);
    } else {
        activemrkr.setOpacity(0);
        ghostmrkr.setIcon(ghostmHiddenIcon);
        hideInfoMarker();
    }
}

function swapWP(pp = singleOn, np = newpos) {
    fp[pp].inter = [];
    if (pp > 0) fp[pp - 1].inter = [];
    fp[np].inter = [];
    if (np > 0) fp[np - 1].inter = [];
    let leg = fp.splice(pp, 1);
    fp.splice(np, 0, leg[0]);
    fp[fp.length - 1].lineGhost.setLatLngs([]);
    fp[fp.length - 1].line.setLatLngs([]);
    makeInterPoints(); //calculates dist and ETE and makes new interpoints.  then: recalculate times based on ETE
    fillPlaceMarker(np, 0, 'swapWP', true);
}

function addWP(newi = fp.length, latlng) {
    //if no arg then use length
    let pickerPos,
        wp = '';
    if (latlng) {
        pickerPos = latlng;
    } else {
        if (awap.style.display == 'block' && ADinfo) {
            pickerPos = ADinfo.coords;
            wp = ADinfo.Waypoint;
        } else {
            let pp = pickerT.getParams(); //store.get("pickerLocation");
            pickerPos = { lat: pp.lat, lng: pp.lon };
        }
    }
    if (
        (newi > 0 && checkPntsEq(pickerPos, fp[newi - 1].coords)) ||
        (newi < fp.length - 1 && checkPntsEq(pickerPos, fp[newi + 1].coords))
    ) {
        console.error('Trying to add the same WP!!');
    } else {
        if (newi > 0) fp[newi - 1].inter = [];
        fp.splice(newi, 0, { coords: pickerPos, elev: pickerElev, Waypoint: wp });
        makeInterPoints();
        for (let i = 0; i < fp.length; i++) fillFProw(i);
    }
}

//////////////////////////////////////
//-- ADD to picker - add-WP buttons
//////////////////////////////////////

//init buttons

//add-wp button
let aw = document.createElement('div');
aw.id = 'add-wp-button';
aw.style.textHeight = '100%';
aw.classList.add('picker-font-cloned');

let awButtons = ce('div', aw);
//if (!usePicker4Wp && !rs.isMobileOrTablet) awButtons.style.display = 'none';

let awViewAP = ce('div', awButtons);
awViewAP.classList.add('picker-transparent');
awViewAP.innerHTML = 'View:';
awViewAP.style.fontSize = '8px';
awViewAP.style.position = 'absolute';
awViewAP.style.marginTop = '-12px'; //rs.isMobile?"-9px":"-16px";
awViewAP.style.display = 'none';

let awap = ce('div', awButtons);
awap.style.display = 'none';
awap.classList.add('plugin-button', 'button-active', 'picker-button');
awap.style.marginBottom = '14px';
awap.innerHTML = 'ap';

let awh = ce('div', awButtons);
awh.classList.add('picker-transparent');
awh.innerHTML = 'Add WP to:';
awh.style.fontSize = '8px';
awh.style.position = 'absolute';
awh.style.marginTop = '-12px'; //rs.isMobile?"-9px":"-16px";

let awb = ce('div', awButtons);
awb.style.display = 'block';
awb.classList.add('plugin-button', 'button-active', 'picker-button');
awb.innerHTML = 'Start';

let awi = ce('div', awButtons);
awi.style.display = 'none';
awi.classList.add('plugin-button', 'button-active', 'picker-button');
awi.innerHTML = 'Middle';

let awe = ce('div', awButtons);
awe.style.display = 'none';
awe.classList.add('plugin-button', 'button-active', 'picker-button');
awe.innerHTML = 'End';

let elevdepth = ce('div', aw);
elevdepth.id = 'elev-depth';
elevdepth.classList.add('picker-transparent');
//elevdepth.style.marginTop="px";
elevdepth.style.display = 'inline-block';

let pickerelev = ce('div', aw);
pickerelev.id = 'picker-elev';
pickerelev.classList.add('picker-transparent'); //pickerelev.style.marginTop="4px"; //pickerelev.style.display="inline-block";
pickerelev.style.display = 'inline-block';

let addAp2Fp = ce('div');
addAp2Fp.innerHTML = 'Add airport';
addAp2Fp.addEventListener('click', () => {
    console.log($('#picker-poi-detail').firstElementChild?.innerHTML);
});

awe.addEventListener('click', e => {
    e.stopPropagation();
    addWP();
});
awb.addEventListener('click', e => {
    e.stopPropagation();
    addWP(0);
});
awi.addEventListener('click', e => {
    e.stopPropagation();
    let leg = findPoint(pickerT.getParams()).i;
    addWP(leg + 1);
    if (ghostmrkr.i == leg) {
        ghostmrkr.i = leg + 1;
        ghostmrkr.j = 0;
        ghostmrkr.setLatLng(fp[ghostmrkr.i].coords);
        activemrkr.setLatLng(fp[ghostmrkr.i].coords);
    }
});
awap.addEventListener('click', e => {
    e.stopPropagation();
    setmapADClose = true;
    bcast.fire('rqstOpen', 'airport', { icao: awap.innerHTML });
});

function fillAPButton(ap) {
    if (!rs.isMobileOrTablet) {
        if (ap) {
            awap.style.display = 'block';
            awViewAP.style.display = 'block';
            awap.innerHTML = ap.id;
            if (ap.col) {
                awap.style.borderColor = ap.col;
            } else {
                try {
                    let apEl = $(`div[data-id=${ap.id}]`);
                    awap.style.borderColor = apEl ? window.getComputedStyle(apEl).color : 'black';
                } catch (e) {
                    awap.style.borderColor = 'black';
                }
            }
            ADinfo = { coords: { lat: ap.lat, lng: ap.lon }, Waypoint: ap.id };
        } else {
            awap.style.display = 'none';
            awViewAP.style.display = 'none';
        }
    }
}

function onPickerDrag(e) {
    getElev(e, 0, 0, fillPickerElev);
    fillAPButton(findAP(e.lat, e.lon));
}

function onPickerOpened(c) {
    hideInfoMarker();
    pickerT.fillLeftDiv(aw);
    if ($('#picker-elev')) $('#picker-elev').innerHTML = '';
    getElev(c, 0, 0, fillPickerElev);
    if (ADinfo && ADinfo.coords && checkPntsEq(ADinfo.coords, c)) {
        fillAPButton({ lat: ADinfo.coords.lat, lon: ADinfo.coords.lng, id: ADinfo.Waypoint });
    } else fillAPButton(findAP(c.lat, c.lon));
}

function onPickerMoved(c) {
    if ($('#picker-elev')) $('#picker-elev').innerHTML = '';
    getElev(c, 0, 0, fillPickerElev);
    fillAPButton(findAP(c.lat, c.lon));
    if (rs.isMobileOrTablet && false) ;
}

function onPickerClosed(c) {
    emitter.isOpen = false;
}

///////////////////////////////////////////
//-- Redraw finished and other listeners
///////////////////////////////////////////

function onRedrawFinished(e) {
    let labels = document.querySelectorAll('[data-poi="label"]');
    labels.forEach(lbl => (lbl.style.pointerEvents = 'none'));
    map.getZoom();
    currentpath = store.get('calendar').ts2path(store.get('timestamp'));
    path2midtime(currentpath);

    currentlvl = e.level == '100m' ? '1000h' : e.level;

    currentol = e.overlay;

    //if (interpReq)
    refreshIP(); //always refresh

    //if(getval.path != e.path){
    //    refreshIP();
    //console.log("refresh ip");
    //}

    ////this not really needed anymore
    /*
    if (!collectingWxData && $("#mrkr") && $("#mrkr").style.display=="block"){
        if (olChanged){
            olChanged=false;
        }
        if(midtime>(fp[0].t-hrsInt*h3/2) && midtime<(fp[fp.length-1].t+hrsInt*h3/2)){
            refreshIP();
        }
    }
    */
}

function onMetric_wind(e) {
    metric_w = e;
    rangeStr(rangeAr[0]);
    if ($('#mrkr').style.display == 'block')
        fillPlaceMarker(ghostmrkr.i, ghostmrkr.j, 'store.on_metric_wind', true);
    setHeadings();
    for (let i = 0; i < fp.length; i++) fillFProw(i);
    OL.forEach(ol => {
        if (ol.nm == 'wind' || ol.nm == 'gust' || ol.nm == 'gspd') ol.fillvaldiv();
    });
    rangeAr[0].makeNums();
}

function onMetric_altitude(e) {
    metric_a = e;
    setHeadings();
    OL.forEach(ol => {
        if (ol.nm == 'cbase' || ol.nm == 'cloudtop') ol.fillvaldiv();
    });
    for (let i = 0; i < fp.length; i++) fillFProw(i);

    if ($('#mrkr').style.display == 'block')
        fillPlaceMarker(ghostmrkr.i, ghostmrkr.j, 'store.on_metric_altitude', true);
    fillPickerElev();
    rangeAr[1].makeNums();
}

function onMetric_rain(e) {
    metric_r = e;
    OL.find(ol => ol.nm == 'rain').fillvaldiv();
}

function onTimestamp(e, ident) {
    if (ident != 'fillPlaceMarker' && ident != 'interpolatePoints') moveMrkr();
}

function makeLinesBlack() {
    if (!blackLines) {
        blackLines = true;
        fp.forEach(({ line }) => {
            line._latlngs.length && line.setStyle({ color: 'black', weight: 4 });
        });
        let plane = $('path', $('#plane-svg'));
        plane.setAttribute('fill-opacity', 0.6);
        plane.setAttribute('stroke', 'black');
        plane.setAttribute('fill', 'white');
    }
}

function makeLinesWhite() {
    if (blackLines) {
        blackLines = false;
        fp.forEach(({ line }) => {
            line._latlngs.length && line.setStyle({ color: 'white', weight: 2 });
        });
        let plane = $('path', $('#plane-svg'));
        //console.log(plane, $("#plane-svg") );
        plane.setAttribute('fill-opacity', 0);
        plane.setAttribute('stroke', 'white');
    }
}

function onMap(e) {
    if (e != 'sat') {
        makeLinesBlack();
    } else {
        makeLinesWhite();
    }
}

function onOverlay(e) {
    if (e == 'map' && store.get(e) != 'sat') {
        makeLinesBlack();
    } else {
        makeLinesWhite();
    }

    //redundant ??
    if ($('#mrkr').style.display == 'block') ;
}

function onZuluMode(z) {
    zulu = z;
    setHeadings();
    if (singleOn >= 0) setTimeRange(fp[singleOn].tcor || fp[singleOn].t);
    rangeAr[2].makeNums();
}

function onMapZoom(e) {
    return;
}

function moveMrkr() {
    if (
        //allowOnTimestamp &&
        fp.length > 1
    ) {
        let t = store.get('timestamp');
        let i = 0,
            j = 0;
        if (t > fp[i].t) {
            for (i = 1; i < fp.length && fp[i][fp[i].tcor ? 'tcor' : 't'] < t; i++);
            i--;
            if (i == fp.length - 1) j = 0;
            else {
                let tdiff,
                    fnd = fp[i].inter.length - 1,
                    tmin = Infinity;
                for (j = 0; j < fp[i].inter.length; j++) {
                    let tp = fp[i].inter[j].tcor ? 'tcor' : 't';
                    tdiff = Math.abs(fp[i].inter[j][tp] - t);
                    if (tdiff < tmin) {
                        tmin = tdiff;
                        fnd = j;
                    } else j = fp[i].inter.length;
                }
                j = fnd;
            }
        }
        fillPlaceMarker(i, j, 'moveMrkr', false);
        //ghostmrkr.setLatLng(i < fp.length - 1 ? fp[i].inter[j].c : fp[i - 1].inter[fp[i - 1].inter.length - 1].c);
    }
}

//-- find point on fp track

const findPoint = (function () {
    let previ, prevj, prevPnt, lastin;

    /**
     * @params p point
     * @params goal lineClicked | drag | intermediate
     **/

    return function (p, goal) {
        //lineClicked=false;

        /**
         * @params p:  LatLon point
         * @params ii
         * @returns object:  {rad:  radius,  atd:  along track distance,  i}
         **/
        const getRadAndAtd = (p, ii) => {
            let ps = fp[ii].inter[0].c;
            let pe = fp[ii].inter[fp[ii].inter.length - 1].c; //point start, point end
            let ATD = p.alongTrackDistanceTo(ps, pe);
            let CTD = Math.abs(p.crossTrackDistanceTo(ps, pe));
            if (ATD >= 0 && ATD <= fp[ii].dist) return { rad: CTD, atd: ATD / fp[ii].dist, i: ii };
            else if (ATD < 0) return { rad: Math.sqrt(ATD * ATD + CTD * CTD), atd: 0, i: ii };
            else if (ATD > fp[ii].dist)
                return {
                    rad: Math.sqrt((ATD - fp[ii].dist) * (ATD - fp[ii].dist) + CTD * CTD),
                    atd: 1,
                    i: ii,
                };
        };

        if (!LatLon.prototype.isPrototypeOf(p)) p = LatLon(p.lat, p.lng || p.lon);

        let i = ghostmrkr.i || 0;
        ghostmrkr.j || 0;

        /*
        if (lineClicked){   //if lineClicked  use ghostmrkr.i  (thus value provided to ghostmrkr by wp marker or lineGhost
            if (i==fp.length-1) return {i:i, j:0};
            else{
                r=rad(i);
                if (r.atd>0.1 && r.atd<0.9 && r.rad/fp[i].dist<0.2) return {i:i, j:Math.round(r.atd*(fp[i].inter.length-1))};
            }
        }
        */

        //if  !dragged  look for appropriate i
        //let minr=[{rad:Infinity}];

        let fnd, curr;

        const retij = leg => {
            previ = leg.i;
            prevj = leg.atd * (fp[leg.i].inter.length - 1);
            prevPnt = p;
            return { i: previ, j: prevj };
        };

        curr = getRadAndAtd(p, i);

        if (goal == 'lineClicked') {
            lastin = i;
            return retij(curr);
        }

        if (goal == 'drag') {
            let sameSeg = (i1, i2) => {
                return (
                    fpSegs.findIndex(s => i1 >= s.starti && i1 <= s.endi) ==
                    fpSegs.findIndex(s => i2 >= s.starti && i2 <= s.endi)
                );
            };

            if (curr.atd > 0 && curr.atd < 1) {
                fnd = curr;
                lastin = i;
                //return retij(curr);
            } else if (curr.atd == 0 && curr.i > 0) {
                let prv = getRadAndAtd(p, curr.i - 1);
                if (prv.rad < curr.rad + 10 && prv.i != lastin) fnd = prv; //return retij(prv);
            } else if (curr.atd == 1 && curr.i < fp.length - 2) {
                let nxt = getRadAndAtd(p, curr.i + 1);
                if (nxt.rad < curr.rad + 10 && nxt.i != lastin) fnd = nxt; //return retij(nxt);
            }

            //arbitrarily if >  10km of track

            if (
                (!fnd || fnd.rad / fp[fnd.i].dist > 0.05 || fnd.rad > 30000) &&
                !(curr.atd == 0 || curr.atd == 1)
            ) {
                let radAr = fp
                    .filter((w, i) => i < fp.length - 1)
                    .map((w, i) => getRadAndAtd(p, i))
                    .sort((a, b) => a.rad - b.rad);

                if (!fnd) {
                    fnd = radAr[0];
                    lastin = fnd.i;
                } else if (radAr[0].rad / fnd.rad < 0.2) {
                    if (prevPnt && radAr[0].rad / radAr[1].rad > 0.95) {
                        //compare with prev point,  to look at dir of movement
                        if (radAr[0].atd > rad(prevPnt, radAr[0].i).atd) fnd = radAr[0];
                        else if (radAr[1].atd > rad(prevPnt, radAr[1].i).atd) fnd = radAr[1];
                        else fnd = radAr[0];
                    } else {
                        fnd = radAr[0];
                    }
                    lastin = fnd.i;
                }

                if (!sameSeg(fnd.i, curr.i)) fnd = curr; //if the found value is in different seg,  do not jump to other seg.
            }

            fnd = fnd || curr; //if still not found;

            return retij(fnd);
        } else {
            let radAr = fp
                .filter((w, i) => i < fp.length - 1)
                .map((w, i) => getRadAndAtd(p, i))
                .sort((a, b) => a.rad - b.rad);
            return retij(radAr[0]);
        }

        /*
        for (let k=0; k<fp.length-1;k++){
            r=rad(k);
            if ((r.rad+10)<minr[0].rad){
                minr=[];
                minr.push({rad:r.rad,atd:r.atd,fnd:k});
            } else if ((r.rad-10)<minr[0].rad){
                minr.push({rad:r.rad,atd:r.atd,fnd:k});
            }
        }

        for (let k=0;k<minr.length;k++) minr[k].j=(minr[k].atd*(fp[minr[k].fnd].inter.length-1));//-1));

        minr.forEach(r=>console.log(r.fnd));
        //console.log("-----");

        if (minr.length>1){
            let fi=minr.findIndex(e=>e.fnd==i);
            if (fi!=-1){
                for (let k=0;k<minr.length;k++){
                    let ii=(k+fi)%minr.length;
                    if (k>0 || minr[ii].atd>= j/(fp[minr[ii].fnd].inter.length-1)){
                        return {i:minr[ii].fnd,j:minr[ii].j}
                    }
                }
            }
        }

        if ((minr[0].fnd==fp.length-2)&&(minr[0].atd==1)) return{i:minr[0].fnd+1,j:0};
        else return {i:minr[0].fnd, j:minr[0].j}
        */
    };
})();

//////////////////////////////////////
//-- fill and place the info marker
//////////////////////////////////////

let previ;

function olName(n) {
    switch (n) {
        case 'ptype':
            return 'Precip Type';
        case 'cbase':
            return 'Cloud base';
        case 'cloudtop':
            return 'Cloud tops';
        case 'gustAccu':
            return 'Wind accum';
        case 'rainAccu':
            return 'Rain accum';
        case 'dewpoint':
            return 'Dew point';
        case 'rh':
            return 'Humidity';
        case 'mclouds':
            return 'Medium clouds';
        case 'lclouds':
            return 'Low clouds';
        case 'hclouds':
            return 'High clouds';
        case 'dewpoint':
            return 'Dew point';
        case 'rh':
            return 'Humidity';
        case 'deg0':
            return 'Freezing alt';
        case 'cape':
            return 'Cape index';
        case 'thunder':
            return 'Thunderstorms';
        case 'dustsm':
            return 'Dust mass';
        case 'surface_temp':
            return 'Surface temp';
        case 'clouds':
        case 'radar':
        case 'gust':
        case 'rain':
        case 'temp':
        case 'visibility':
        case 'pressure':
            return n.charAt(0).toUpperCase() + n.slice(1);
        default:
            return n;
    }
}

function olVal(n, v) {
    let v1;
    if (Array.isArray(v)) {
        v1 = v[1];
        v[2];
        v = v[0];
    }
    switch (n) {
        case 'radar':
            return `<br>&nbsp;&nbsp;Latest: ${v}<br>&nbsp;&nbsp;Max: ${v1}`;
        case 'gust':
            return spdstr(v, true);
        case 'gustAccu':
            return spdstr(v, true);
        case 'rain':
            return v.toFixed(1) + 'mm';
        case 'rainAccu':
            return v.toFixed(1) + 'mm';
        case 'dewpoint':
        case 'temp':
            return (v - 273.16).toFixed(1);
        case 'surface_temp':
            return (v - 273.16).toFixed(1);
        case 'rh':
        case 'clouds':
        case 'mclouds':
        case 'hclouds':
        case 'lclouds':
            return Math.round(v) + '%';
        case 'visibility':
            return (v / 1000).toFixed(2) + 'km';
        case 'QNH':
        case 'pressure':
            return Math.round(v / 10) / 10 + 'hPa';
        case 'cbase':
            return v === null
                ? 'None'
                : v != 'None'
                  ? Math.round(v * (metric_a == 'm' ? 1 : 3.28084)) + ' ' + metric_a
                  : v;
        case 'cloudtop':
            return v === null
                ? 'None'
                : v != 'None' && v > 100
                  ? Math.round(v * (metric_a == 'm' ? 1 : 3.28084)) + ' ' + metric_a
                  : 'None';
        case 'deg0':
            return Math.round(v * (metric_a == 'm' ? 1 : 3.28084)) + metric_a;
        case 'cape':
            return Math.round(v) + 'J/kg';
        case 'thunder':
            return v.toFixed(2) + 'L/km2';
        case 'dustsm':
            return Math.round(v) + 'ug/m3';
        case 'cosc':
            return Math.round(v) + 'ppbv';
        case 'ptype':
            return (
                Math.round(v * 100) / 100 +
                '<br>&nbsp;&nbsp;&nbsp;&nbsp;' +
                metrics.ptype.ptype2text[v1]
            );
        case 'ccl':
            return Math.round(v);
    }
}

let getval = {
    f: () => {
        //console.log("waiting for interpolator")
    },
};
function refreshIP() {
    console.log('refreshing IP');

    // first invalidate current ip
    getval.f = () => {
        console.log('no ip avail yet');
    };

    setTimeout(() => {
        getLatLonInterpolator().then(interp => {
            // interpReq = false;  //should not be needed
            getval.f = c => {
                return interp(c);
            };
            getval.path = store.get('calendar').ts2path(store.get('timestamp'));

            if ($('#mrkr').style.display == 'block') {
                fillPlaceMarker(ghostmrkr.i, ghostmrkr.j, 'refreshIP', false, '', false, false);
            }
        });
    }, 30);
}

/**
 *
 * @param {*} i
 * @param {*} j
 * @param {*} from - which function calls this
 * @param {*} setTimestamp - set the timestamp and also the level.
 * @param {*} err  -  string to display in the marker
 * @param {*} WPmrkr  -  this point is a marker:  give option to delete.  if undefined will look for j==0,  then true.
 * @param {*} pauseSetTimestamp -  do not set timestamp,  used with rplanner to limit reloading canvas.
 */
async function fillPlaceMarker(i, j = 0, from, setTimestamp, err, WPmrkr, pauseSetTimestamp) {
    let rj = Math.round(j);
    let jrtio = j - rj;
    j = rj;

    if (i == fp.length - 1 && i > 0) {
        i = i - 1;
        j = fp[i].inter.length - 1;
    }

    ghostmrkr.i = i;
    ghostmrkr.j = j;

    if (!ghostmrkrDragging) {
        // do not place ghosmrkr if being dragged;
        ghostmrkr.setIcon(ghostmIcon);
        ghostmrkr.setLatLng(
            i < fp.length - 1
                ? fp[i].inter[j].c
                : i > 0
                  ? fp[i - 1].inter[fp[i - 1].inter.length - 1].c
                  : fp[i].coords,
        );
    }

    bcast.fire('rqstClose', 'picker');
    pickerT.removeMarker();
    $('#mrkr').style.display = 'block';

    //if comes from rplanner or from refreshIP,  pauseSetTimestamp will be either true or false.  Do not place thumb
    if (j < 2 || j == fp[i].inter.length - 1) WPmrkr = true; // && (typeof WPmrkr)==="undefined") WPmrkr=true;

    let pnt = {};
    let coords;
    let spd, ete, etecor;
    if (fp[i].inter && fp[i].inter.length) {
        pnt = fp[i].inter[j];
        fp[i].lvl;
        spd = fp[i].spd;
        ete = fp[i].ETE;
        etecor = fp[i].ETEcor;
        if ((jrtio > 0 && j < fp[i].inter.length - 1) || (jrtio < 0 && j > 0)) {
            let jrtioAbs = Math.abs(jrtio);
            coords = {
                lat:
                    pnt.c.lat +
                    (fp[i].inter[j + (jrtio > 0 ? 1 : -1)].c.lat - pnt.c.lat) * jrtioAbs,
                lon:
                    pnt.c.lon +
                    (fp[i].inter[j + (jrtio > 0 ? 1 : -1)].c.lon - pnt.c.lon) * jrtioAbs,
            };
        }
    } else if (i == fp.length - 1 && fp.length > 1 && fp[i - 1].inter && fp[i - 1].inter.length) {
        //if last point,  then use last element of previous leg.
        pnt = fp[i - 1].inter[fp[i - 1].inter.length - 1];
        fp[i - 1].lvl;
        spd = fp[i - 1].spd;
        ete = fp[i - 1].ETE;
        etecor = fp[i - 1].ETEcor;
        WPmrkr = true;
    } else pnt = { c: fp[i].coords, t: fp[i].t, hd: 0, elev: fp[i].elev }; //inter array is not available.

    //posname
    if (i == fp.length - 1 || j < fp[i].inter.length * 0.25)
        $('#posname').innerHTML = fp[i].Waypoint;
    else if (j > fp[i].inter.length * 0.75) $('#posname').innerHTML = fp[i + 1].Waypoint;
    else $('#posname').innerHTML = '';

    activemrkr.setOpacity(1);
    activemrkr.setLatLng(coords || pnt.c);
    infomrkr.setLatLng(coords || pnt.c);
    $('#plane-svg').style.transform = `rotate(${pnt.hd ? pnt.hd : pnt.b ? pnt.b : 0}deg)`;

    let myPckr = '';
    let myWindPckr = '';

    let t = pnt.tcor || pnt.t;
    //let redrawReq=false;
    //allowOnTimestamp=false;

    if (fp.length > 1 && from !== 'thumb2point' && typeof pauseSetTimestamp === 'undefined') {
        if (from != 'rp' && rp && rp.isOpen) {
            let prevSeg = rpActiveSeg;
            findNearestSeg(t);
            if (rpActiveSeg != prevSeg) openRplanner();
        }
        point2thumb(i, j);
    }

    if (currentpath != time2path(t)) ;

    if (!pauseSetTimestamp && setTimestamp)
        store.set('timestamp', t, { UIident: 'fillPlaceMarker' });

    if (/wind|rh|dewpoint|temp/.test(currentol) && currentlvl != pnt.nrstlvl) {
        if (!pauseSetTimestamp && setTimestamp)
            store.set('level', pnt.nrstlvl == '1000h' ? '100m' : pnt.nrstlvl);
    }

    if (!pnt[currentol] && pnt[currentol] !== 0) {
        if (currentol != 'wind') {
            let n = olName(currentol);
            if (n == 'map') n = null;
            //if (redrawReq) interpReq=true;
            let v = await getval.f(pnt.c);
            let col = 'transparent';
            if ((currentol == 'cbase' || currentol == 'cloudtop') && !v) v = 'None'; // else v=Array.isArray(v)?v[0]:0;
            let oli = OL.findIndex(o => currentol == o.nm);
            if (oli >= 0 && evalValAlert(oli, v[0])) col = 'darkred';
            if (n)
                myPckr = `${n}: <span style="background-color:${col}" id='mypckr-info-${currentol}'>  ${v ? olVal(currentol, v) : ''}</span><br>`;
        } else {
            if (pnt.b) {
                //if (redrawReq) interpReq=true;
                let v = await getval.f(pnt.c);
                let w = {};
                let gs = {};
                let wcol = 'transparent';
                let gcol = 'transparent';
                if (v) {
                    w = readWind(v);
                    gs = calcGS(w.wind, w.dir, pnt.b, spd);
                    if (w.wind > OL[OL.findIndex(o => o.nm == 'wind')].alert) wcol = 'darkred';
                    if (gs.gspd < OL[OL.findIndex(o => o.nm == 'gspd')].alert) gcol = 'darkred';
                    $('#plane-svg').style.transform = `rotate(${gs.hd}deg)`;
                }
                myWindPckr = `
                            <div>
                                Wind spd:
                                <span id='mypckr-info-wind-spd'  style="position:relative; display:inline-block; width:45px; background-color:${wcol}">
                                    ${v ? spdstr(w.wind, true) : ''}
                                </span>
                                ${
                                    v
                                        ? '<div class="iconfont" style=" display:inline-block; transform: rotate(' +
                                          w.dir +
                                          'deg); -webkit-transform:rotate(' +
                                          w.dir +
                                          'deg);">"</div>'
                                        : ''
                                }
                            </div>
                            Ground spd: <span id="mypckr-info-ground-spd" style="background-color:${gcol}">${
                                v ? spdstr(gs.gspd, true) : ''
                            }</span><br>
                    `;
            }
        }
    }

    let offs,
        colTz = 'white';

    if (pnt.hasOwnProperty('offs')) {
        offs = pnt.offs;
    } else if (j == 0) {
        offs = fp[i].offs ? fp[i].offs : 999;
    } else {
        if (fp[i].offs && fp[i + 1].offs) {
            offs = Math.round(
                fp[i].offs + (fp[i + 1].offs - fp[i].offs) * (j / (fp[i].inter.length - 1)),
            );
            colTz = 'rgba(255,255,255,0.4)';
        } else offs = 999;
    }

    let tmstr = fptmTz(t, false, i, true);
    let tmstrTz = offs == 999 ? '' : fptmTz(t, offs, i, true);
    let dtstr = fpdtTz(t, false, i);
    let dtstrTz = fpdtTz(t, offs, i);

    let showtz = OL.find(e => e.nm == 'showtz').read;

    if (showtz) {
        //let pnt = i < fp.length - 1 ? fp[i].inter[j] : i > 0 ? fp[i - 1].inter[fp[i - 1].inter.length - 1] : null;
        let pnt = fp[i].inter[j];
        if (pnt && pnt.tz) showTzPoly(pnt.tz, pnt.tcor || pnt.t);
    } else {
        if (tzLayer.tzid) {
            if (map.hasLayer(tzLayer)) tzLayer.remove();
            tzLayer = { tzid: false };
        }
    }

    if (err) {
        $('#mrkrRight').innerHTML = err;
    } else {
        let sR = `
                ${tmstr}&nbsp;&nbsp;  ${dtstr}&nbsp;&nbsp;<br>
                ${offs != 999 ? '<span style="color:' + colTz + '">' + tmstrTz + '</span>' : ''}&nbsp;&nbsp;  ${dtstrTz != dtstr ? dtstrTz : ''}<br>
                ${offs != 999 && pnt.tz && showtz ? '<span style="font-size:9px;">' + pnt.tz + '</span><br>' : ''}
                ${ete ? 'ETE: ' + hm(ete) + '<br>' : ''}
                ${
                    etecor
                        ? 'ETE corr: ' +
                          (etecor == 'w2strong'
                              ? "<span style='background-color:darkred'>Wind too strong!!</span>"
                              : hm(etecor)) +
                          '<br>'
                        : ''
                }
                Air spd: <span id='info-air-spd'>      ${spdstr(spd, true)}       </span><br>`;
        if (pnt.wind) {
            let col = pnt.alerts && pnt.alerts.indexOf('wind') >= 0 ? 'darkred' : 'transparent';
            sR += `<div>Wind spd: <span id='info-wind-spd' style='display:inline-block; width:45px; background-color:${col}' > ${spdstr(
                pnt.wind.wind,
                true,
            )}</span><div class="iconfont" style="display:inline-block; transform: rotate(deg); -webkit-transform:rotate(${
                pnt.wind.dir
            }deg);">"</div></div>`;
        }
        if (pnt.gspd) {
            let col = pnt.alerts && pnt.alerts.indexOf('gspd') >= 0 ? 'darkred' : 'transparent';
            sR += `Ground spd: <span id='info-ground-spd' style='background-color:${col}'> ${spdstr(pnt.gspd, true)} </span><br>`;
        }
        sR += myWindPckr;
        if (pnt.altit || pnt.altit === 0)
            sR += `Alt: ${metric_a == 'm' ? Math.round(pnt.altit) : Math.round(pnt.altit * m2f)} ${metric_a}<br>`;
        sR += `Map Lvl: <span id='info-nearest-lvl'>${pnt.nrstlvl}</span>`;
        if (pnt.l1) sR += ` (${pnt.lav})`;
        sR += `<br>`;

        $('#mrkrRight').innerHTML = sR;

        let sL = '';
        for (let k = 0; k < OL.length; k++) {
            if (
                OL[k].read &&
                (pnt[OL[k].nm] || pnt[OL[k].nm] === null || pnt[OL[k].nm] === 0) &&
                OL[k].nm != 'wind' &&
                OL[k].nm != 'gspd' &&
                OL[k].nm != 'showtz'
            ) {
                let col =
                    pnt.alerts && pnt.alerts.indexOf(OL[k].nm) >= 0 ? 'darkred' : 'transparent';
                sL += `${olName(OL[k].nm)}: <span style="background-color:${col}" id='info-${OL[k].nm}'>   ${olVal(
                    OL[k].nm,
                    pnt[OL[k].nm],
                )} </span><br>`;
            }
        }
        sL += myPckr;
        sL += `${pnt.elev > 0 ? 'Elev' : 'Depth'}: <span id='info-elev'> ${Math.round(pnt.elev * (metric_a == 'm' || pnt.elev < 0 ? 1 : 3.28084))} ${
            metric_a == 'm' || pnt.elev < 0 ? 'm' : 'ft'
        } </span><br>`;
        sL += pnt.DA
            ? `DA: <span id='info-DA'>   ${Math.round(pnt.DA * (metric_a == 'm' ? 1 / 3.28084 : 1))} ${metric_a} </span><br>`
            : '';
        $('#mrkrLeft').innerHTML = sL;
    }

    if (WPmrkr) {
        $('#mrkrLeft').innerHTML +=
            `<span id="deletespan" style="background-color:rgba(157,3,0);  border-radius:3px; z-index:1999;  cursor:pointer; pointer-events: auto;">Delete</span>`;
        $('#deletespan').addEventListener('click', e => {
            e.stopPropagation();
            let i2del = j == fp[i].inter.length - 1 ? i + 1 : i;
            deleteWP(i2del);
            finDelete(i2del);
        });
    }

    if (previ != i) {
        previ = i;
        fp.forEach((fpel, ii) => {
            if (i == ii) {
                if (opacities[0].val > 80) fpel.rowdiv.style.backgroundColor = 'rgba(139,0,0,0.4)';
                else
                    fpel.rowdiv.style.backgroundColor =
                        theme == 'dark' ? 'rgba(0,0,0,0.3)' : 'rgba(157,3,0,0.1)';
                if (fpel.rowdiv.offsetTop < refs.pg1.scrollTop)
                    refs.pg1.scrollTop = fpel.rowdiv.offsetTop;
                else if (
                    fpel.rowdiv.offsetHeight + fpel.rowdiv.offsetTop >
                    refs.pg1.scrollTop + refs.pg1.offsetHeight
                )
                    refs.pg1.scrollTop =
                        fpel.rowdiv.offsetTop + fpel.rowdiv.offsetHeight - refs.pg1.offsetHeight;
            } else fpel.rowdiv.style.backgroundColor = 'transparent';
        });
    }
}

function hideInfoMarker() {
    //hide infomarker and also sets row transparent
    if (!$('#mrkr')) return;
    if (previ >= 0 && fp[previ] && fp[previ].rowdiv)
        fp[previ].rowdiv.style.backgroundColor = 'transparent';
    previ = -1;
    $('#mrkr').style.display = 'none';
    if (tzLayer.tzid) if (map.hasLayer(tzLayer)) tzLayer.remove();
    tzLayer = { tzid: false };
}

/////////////////////
//-- Get elev data
//////////////////////

/*
function calcWidth() {
    let shortestDis = Infinity;
    fp.forEach(leg => {
        // console.log("LEG", leg);
        if (leg.inter) leg.inter.forEach(inter => {
            if (inter.c.d > shortestDis) shortestD = inter.c.d
        })
    })
}
*/

function fillPickerElev(e) {
    if (typeof e !== 'undefined') pickerElev = e;
    if (typeof pickerElev !== 'undefined' && $('#elev-depth')) {
        if (pickerElev < 0) {
            $('#elev-depth').innerHTML = 'Depth:';
            $('#picker-elev').innerHTML = Math.round(Math.abs(pickerElev)) + 'm';
        } else {
            $('#elev-depth').innerHTML = `Elev:`;
            $('#picker-elev').innerHTML =
                Math.round(pickerElev * (metric_a == 'm' ? 1 : m2f)) + metric_a;
        }
    }
}

//let elevURL =    `https://www.openaipgeojson.com/srtm30/test.php`;
let elevURL = `https://www.flymap.co.za/srtm30/elev.php`;

function getElev(c, i, attempt = 0, cbf, makeSVG) {
    //console.log("GET ELEV", c);

    // if Array,  then use windy
    if (Array.isArray(c)) {
        fp[i].elevLoaded = false;
        let l = c.length;
        let cStr = `${c[0]},${c[1]};${c[l - 2]},${c[l - 1]}`; //[lat1,lon1... latLast,lonLast]
        http.get('/rplanner/v1/elevation/' + cStr).then(d => {
            fp[i].elevAr = d.data.elevations;
            let el = d.data.elevations,
                elLen = el.length - 1;
            let iLen = fp[i].inter.length - 1;

            fp[i].elevMax = -Infinity;
            fp[i].elevMin = Infinity;
            fp[i].inter.forEach((e, j) => {
                e.elev = el[Math.round((elLen * j) / iLen)];
                if (e.elev > fp[i].elevMax) fp[i].elevMax = e.elev;
                if (e.elev < fp[i].elevMin) fp[i].elevMin = e.elev;
            });

            fp[i].elevLoaded = true;
            fp[i].elev = fp[i].inter[0].elev;
            fp[i].rowdiv.elevmx.innerHTML = Math.round(fp[i].elevMax * (metric_a == 'm' ? 1 : m2f));

            // ???
            if (!fp[i]) if (calcAltAboveElev(i)) fp[i].rowdiv.alt.innerHTML = fp[i].altit; // + (fp[i].altit<=100?"<span style='font-size:8px'> (agl)</span>":"");

            calcAlt(makeSVG); //calcAlt will wait until all elevs loaded,  and will makeSVG if true
            if (cbf) cbf();
        });

        /*
        let data="elevcoords="+JSON.stringify({a:c});
        //console.log(data);

        
        
        
        

        fetch(elevURL
            ,{method: "POST",   headers: { "Content-Type": "application/x-www-form-urlencoded"}, body: data} //credentials:"include",
        )   .then(function(r) { return r.json();})
            .then(function(ar){
                //console.log(ar);
                fp[i].elevMax=-Infinity;  fp[i].elevMin=Infinity;
                ar.forEach((e,j)=>{
                    fp[i].inter[j].elev=e;
                    if (e>fp[i].elevMax)fp[i].elevMax=e;
                    if (e<fp[i].elevMin)fp[i].elevMin=e;
                });
                fp[i].elev=fp[i].inter[0].elev;

                fp[i].rowdiv.elevmx.innerHTML=Math.round(fp[i].elevMax*(metric_a=="m"?1:m2f));
                if (!fp[i]) if(calcAltAboveElev(i)) fp[i].rowdiv.alt.innerHTML=fp[i].altit;// + (fp[i].altit<=100?"<span style='font-size:8px'> (agl)</span>":"");
                if(makeSVG)makeSVGpath();
                calcAlt(); //calcAlt will wait until all elevs loaded.
                if(cbf)cbf();
            })
            .catch(er=>{
                if (attempt<5) setTimeout(()=>getElev(c,i,attempt+1,null,true),1000);
                else showMsg(refs.messageDiv, "elevation did not load:  "+er);
            });
            */
    } else {
        fetch(
            elevURL + `?lat=${c.lat}&lng=${c.lng || c.lon}`,

            { method: 'GET' },
        )
            .then(function (r) {
                let json = r.json();
                return json;
            })
            .then(function (ar) {
                cbf(ar[0]);
            })
            .catch(er => console.log(er));
    }
}

function calcAltAboveElev(i) {
    if (!fp[i].agl) {
        let m = false; //modified
        if (fp[i].altit < fp[i].elevMax) {
            let mx200 = 200 * Math.floor((fp[i].elevMax + 200) / 200);
            fp[i].altit = mx200;
            m = true;
        }
        if (m) {
            fp[i].lvl = findLevel(fp[i].altit);
            return m;
        }
    }
}

// Load polygs,  then call get getTz2 incase fp already made

getTzPolys().then(getTz2);

/** get the tz names for all the points for fp and inter*/
function getTz2() {
    for (let i = 0; i < fp.length - 1; i++) {
        if (!fp[i].inter[0].hasOwnProperty('tz')) {
            fp[i].inter.forEach(e => {
                let ply = getTz(e.c);
                if (ply) e.tz = ply.properties.id.slice(0, -7); //.replace(/#/g, "/");
            });
        }
        getOffsets(i);
    }
    return;
}

/** get the tz offsets for all the points in fp[i]
 * @param i is the index of fp
 */
function getOffsets(i) {
    if (!fp[i].inter || !fp[i].inter[0].tz) return;
    for (var j = 0; j < fp[i].inter.length; j++) {
        let pnt = fp[i].inter[j];
        pnt.offs = offsetWithDst(pnt.tz, pnt.tcor || pnt.t).offset;
        //console.log(pnt.tz,pnt.offs,pnt.tcor||pnt.t, pnt.offs);
    }
    fp[i].tz = fp[i].inter[0].tz;
    fp[i].offs = fp[i].inter[0].offs;
    if (!zulu) fillFProw(i);
    if (i == fp.length - 2) {
        fp[i + 1].tz = fp[i].inter[j - 1].tz;
        fp[i + 1].offs = fp[i].inter[j - 1].offs;
        if (!zulu) fillFProw(i + 1);
    }
}
let tzLayer = { tzid: false };

function showTzPoly(currentTz, time, colAr = ['blue', 'red', 'orange']) {
    if (!currentTz || (tzLayer && currentTz == tzLayer.tzid)) return;
    let owd = offsetWithDst(currentTz, time);
    if (!owd) return;
    let { offset: tzo } = owd;

    let stl = {
        fillColor: 'transparent',
        weight: 1,
        color: tzo % 2 == 0 ? colAr[0] : tzo % 2 == 1 ? colAr[1] : colAr[2],
    };
    getTzPolys().then(({ features }) => {
        let ar = features.filter(
            ({ properties: p }) => p.id.slice(0, -7) /*.replace(/#/g, "/")*/ == currentTz,
        );
        let layerpg = [];
        ar.forEach(f => {
            let coords = f.geometry.coordinates[0].map(c => [c[1], c[0]]);
            if (f.properties.id.slice(-3) == '000') layerpg.push([coords]);
            else layerpg.slice(-1)[0].push([coords]);
        });

        if (tzLayer && map.hasLayer(tzLayer)) tzLayer.remove();

        tzLayer = new L.Polygon(layerpg, stl).addTo(map);

        tzLayer.tzid = currentTz; //tzAr[tzAr.length - 1].id;
    });
}

function fptmTz(t, tz = false, i, addstr) {
    //tz false,  then display UTC time
    if (tz !== false) {
        if (tz === true) {
            if (typeof i !== 'undefined' && fp[i].hasOwnProperty('offs')) tz = fp[i].offs;
            else tz = localtz;
        } //else tz is a number
        t += tz * h1;
    }
    t = new Date(t);
    return (
        ('0' + t.getUTCHours()).slice(-2) +
        ':' +
        ('0' + t.getUTCMinutes()).slice(-2) +
        (addstr
            ? "<span style='opacity:0.6;'>" +
              (tz !== false ? (tz < 0 ? '' : '+') + tz : '(Z)') +
              '</span>'
            : '')
    );
}

function fpdtTz(t, tz = false, i) {
    if (tz !== false) {
        if (tz === true) {
            if (typeof i !== 'undefined' && fp[i].hasOwnProperty('offs')) tz = fp[i].offs;
            else tz = localtz;
        } //else tz is a number
        t += tz * h1;
    }
    t = new Date(t);
    return ('0' + t.getUTCDate()).slice(-2) + monthar[t.getUTCMonth()];
}

function makeWPname(i) {
    if (!fp[i].Waypoint)
        fp[i].Waypoint =
            (fp[i].coords.lat < 0 ? 'S' : 'N') +
            ('00' + Math.abs(fp[i].coords.lat).toFixed(2)).slice(-5) +
            (fp[i].coords.lng < 0 ? 'W' : 'E') +
            ('00' + Math.abs(fp[i].coords.lng).toFixed(2)).slice(-6);
    fp[i].nameIsWP = true;
    return fp[i].Waypoint;
}
function WPtext(i) {
    let txt = fp[i].Waypoint;
    return txt;
}
let fpFields = [
    'wpno',
    'wp',
    'alt',
    'aglmsl',
    'spd',
    'dist',
    'ete',
    'tm',
    'dt',
    'elevmx',
    'step',
    'gspd',
    'empty',
    'etecor',
    'tmcor',
    'dtcor',
];

function fillFProw(i) {
    let rd = fp[i].rowdiv;
    let l = fp.length;
    rd.wpno.innerHTML = i + 1;
    rd.wp.value = WPtext(i);
    if (fp[i].altit || fp[i].altit === 0) rd.alt.innerHTML = altstr(fp[i], 'altit');
    rd.aglmsl.innerHTML = fp[i].agl ? 'agl' : 'msl';
    rd.step.innerHTML = fp[i].step ? 'step' : '';
    if (fp[i].spd && i < l - 1) rd.spd.innerHTML = spdstr(fp[i].spd);
    if (fp[i].dist && i < l - 1) rd.dist.innerHTML = diststr(fp[i].dist);
    if (i < l - 1)
        rd.gspd.innerHTML = fp[i].ETEcor ? spdstr((fp[i].dist * 1000) / fp[i].ETEcor) : '';
    if (i < l - 1) rd.ete.innerHTML = hm(fp[i].ETE);
    if (i < l - 1) rd.etecor.innerHTML = fp[i].ETEcor ? hm(fp[i].ETEcor) : '';
    rd.tm.innerHTML = fptmTz(fp[i].t, !zulu, i, !zulu);
    rd.dt.innerHTML = fpdtTz(fp[i].tcor ? fp[i].tcor : fp[i].t, !zulu, i);
    //rd.tm.style.color=theme=="dark"?(fp[i].tset?"yellow":"white"):(fp[i].tset?"darkorange":"black");

    if (fp[i].tset) rd.tm.classList.add('cell-yellow');
    else rd.tm.classList.remove('cell-yellow');
    rd.tmcor.innerHTML = fp[i].tcor ? fptmTz(fp[i].tcor, !zulu, i, !zulu) : '';
    if (fp[i].elevMax && fp[i].elevMax != -Infinity)
        rd.elevmx.innerHTML = Math.round(fp[i].elevMax * (metric_a == 'm' ? 1 : m2f));
    //rd.dtcor.innerHTML=  fp[i].tcor?fpdt(fp[i].tcor):"";
}

function addFProw(i) {
    if (!fp[i].rowdiv) {
        let last = i == fp.length - 1 ? true : false;

        fp[i].rowdiv = document.createElement('div');
        fp[i].rowdiv.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
        fp[i].rowdiv.style.marginBottom = '1px';

        let ldiv = ce('div', fp[i].rowdiv);
        ldiv.style.display = 'inline-block';
        ldiv.style.verticalAlign = 'top';
        ldiv.style.width = '112px';
        let rdiv = ce('div', fp[i].rowdiv);
        rdiv.style.display = 'inline-block';
        rdiv.style.width = 'calc(100% - 120px)';

        let rd = fp[i].rowdiv;
        rd.checkbox = ce('span', ldiv);
        rd.checkbox.classList.add('checkbox', 'checkbox-modify'); //rd.checkbox.dataset.i=i;
        rd.wpno = ce('span', ldiv);
        rd.wpno.classList.add('fp-cell', svelteClass);
        rd.wpno.style.width = '8px';
        rd.wpno.style.fontSize = '6px';
        rd.wp = ce('input', ldiv);
        rd.wp.type = 'text';
        rd.wp.classList.add('fp-cell-input', svelteClass);
        rd.wp.style.width = '80px';
        //rd.wp.style.verticalAlign="top";
        rd.wp.disabled = true;

        let fpi = fp[i];
        rd.wp.addEventListener('keydown', e => {
            e.stopPropagation();
        });

        rd.wp.addEventListener('keyup', e => {
            e.stopPropagation();
        });

        rd.wp.addEventListener('keypress', e => {
            e.stopPropagation();
        });

        rd.wp.addEventListener('change', e => {
            e.stopPropagation();
            fpi.Waypoint = e.target.value;
            fillFProw(fpi.i);
        });

        rd.wp.addEventListener('click', e => {
            rd.wp.disabled = false;
        });
        rd.wp.addEventListener('blur', e => {
            rd.wp.disabled = true;
        });

        for (let k = 2; k < fpFields.length; k++) {
            rd[fpFields[k]] = ce('span', rdiv);
            rd[fpFields[k]].classList.add(
                'fp-cell',
                [2, 3, 9, 10].includes(k) ? 'cell-w2' : 'cell-w',
            );

            if (k == 3 || k == 10) {
                rd[fpFields[k]].style.textAlign = 'left';
                rd[fpFields[k]].style.paddingLeft = '7px';
                rd[fpFields[k]].classList.add('cell-small');
            } else {
                rd[fpFields[k]].style.textAlign = 'right';
            }
            if (k == 8) ce('br', rdiv);
        }

        fp[i].rowdiv.checkbox.addEventListener('click', e => {
            if (fpi.longPressed) {
                fpi.longPressed = false; // this is to catch click on checkbox when longpressed and prevent toggle
            } else {
                e.target.classList.toggle('checkbox--off');
                if (e.target.classList.contains('checkbox--off')) {
                    fpi.edit = false;
                    refs.selectAll.classList.add('checkbox--off');
                } else {
                    fpi.edit = true;
                    let allon = true;
                    for (let ii = 0; ii < fp.length && allon; ii++) {
                        if (!fp[ii].edit) allon = false;
                    }
                    if (allon && refs.selectAll.classList.contains('checkbox--off')) {
                        refs.selectAll.classList.remove('checkbox--off');
                    } else if (!allon) {
                        refs.selectAll.classList.add('checkbox--off');
                    }
                }
                showHideTime();
            }
        });

        let singleRowSelected = e => {
            e.preventDefault();
            fpi.longPressed = true;
            fp.forEach(ee => {
                if (ee.i != fpi.i) {
                    ee.edit = false;
                    ee.rowdiv.checkbox.classList.add('checkbox--off');
                } else {
                    ee.edit = true;
                    ee.rowdiv.checkbox.classList.remove('checkbox--off');
                }
            });
            if (fp.length > 1) refs.selectAll.classList.add('checkbox--off');
            else refs.selectAll.classList.remove('checkbox--off');
            showHideTime();
        };

        fp[i].rowdiv.addEventListener('click', e => {
            //touch agnostic slow double click
            if (fpi.i == rowTapped.i && Math.abs(e.timeStamp - rowTapped.ts) < 1000) {
                singleRowSelected(e);
            }
            rowTapped.i = fpi.i;
            rowTapped.ts = e.timeStamp;
        });

        fp[i].rowdiv.addEventListener('long-press', singleRowSelected);

        if (last) refs.fpTableContent.appendChild(fp[i].rowdiv);
        else refs.fpTableContent.insertBefore(fp[i].rowdiv, fp[i + 1].rowdiv);
    } else fillFProw(i);
}

function reAttachRows() {
    fp.forEach(e => {
        refs.fpTableContent.appendChild(e.rowdiv);
    });
}

function calcTotals() {
    //calc total of ETE and dist

    ETEtot = 0;
    ETEcortot = 0;
    distot = 0;
    let maxelev = 0;

    for (let i = 0; i < fp.length - 1; i++) {
        ETEtot += fp[i].ETE;
        ETEcortot =
            ETEcortot == 'err' || fp[i].ETEcor == 'w2strong'
                ? 'err'
                : fp[i].ETEcor && ETEcortot >= 0
                  ? ETEcortot + fp[i].ETEcor
                  : -1;
        distot += fp[i].dist;
        if (fp[i].elev > maxelev) maxelev = fp[i].elev;
    }

    refs.distT.innerHTML = distot ? diststr(distot) : '';
    refs.eteT.innerHTML = ETEtot ? hm(ETEtot) : '';
    refs.elevT.innerHTML = maxelev ? Math.round(maxelev * m2f) : '';
    if (ETEcortot > 0 && ETEcortot != 'err') {
        refs.etecorT.innerHTML = hm(ETEcortot) + "<br><span style='font-size:8px'> ETE cor </span>";
        refs.spdT.innerHTML =
            spdstr((1000 * distot) / ETEcortot) + "<br><span style='font-size:8px'> Av gspd</span>";
    } else {
        refs.etecorT.innerHTML = ETEcortot <= 0 ? '' : ETEcortot;
        refs.spdT.innerHTML = '';
    }
}

function resetWxData(i) {
    //calculates new inter times if speed changed or if fp[i].t changed.     also make tcor and collected weather data=null.
    if (fp[i].inter && fp[i].inter.length) {
        if (i == 0) fp[i].tcor = null;
        if (i < fp.length - 1) fp[i + 1].tcor = null;
        fp[i].ETEcor = null;
        for (let j = 0; j < fp[i].inter.length; j++) {
            let intr = fp[i].inter[j];
            delete intr.tcor;
            delete intr.hd;
            delete intr.gspd;
            OL.forEach(o => {
                delete intr[o.nm];
            });
            delete intr.alerts;
        }
    }
    resetAlertLines(i);
}

//////////////////////////////////////////////////////////////////////////////
//-- MakeInterPoints calculate distance, ETE and make the inter points of FP.
//////////////////////////////////////////////////////////////////////////////

function makeInterPoints() {
    const addWPmarker = i => {
        if (fp[i].marker) {
            fp[i].marker.setLatLng(fp[i].coords);
        } else {
            fp[i].marker = new L.Marker(fp[i].coords, {
                icon: wpmSmall,
                interactive: true,
                draggable: true,
                bubblingMouseEvents: false,
                zIndexOffset: -350,
            }).addTo(map);
            if (allowDrag) {
                fp[i].marker.dragging.enable();
                fp[i].marker.setIcon(wpmBig);
            } else fp[i].marker.dragging.disable();
            fp[i].marker._icon.style.outlineStyle = 'none';
            let fpi = fp[i];
            fp[i].marker.on('click', e => {
                if (fp.length > 1) activemrkr.setOpacity(1);
                fillPlaceMarker(fpi.i, 0, 'wp.marker_click', true, false, true);
                if (editAct == 'drag') cancelEditAction();
            });
            fp[i].marker.on('drag', e => {
                let ll = e.latlng;
                if (fpi.i > 0) tempLine('NPSO', fp[fpi.i - 1].coords, ll);
                if (fpi.i < fp.length - 1) tempLine('SONP', ll, fp[fpi.i + 1].coords);
            });
            fp[i].marker.on('dragstart', e => {
                if (editAct == 'drag') cancelEditAction();
                editAct = 'drag';
            });
            fp[i].marker.on('dragend', e => {
                markerOK.setLatLng(e.target._latlng); //.addTo(map);
                $('#OK-cancel-div').style.display = 'block';
                wpDragged.i = fpi.i;
                wpDragged.c = e.target._latlng;
            });
        }
    };

    return new Promise((res, rej) => {
        internum = 1;
        for (var i = 0; i < fp.length; i++) {
            fp[i].i = i; // reindex;

            // 1.  create new fp element object:  edit,  spd,  Alt,  lvl,  name,  lines,  marker,  row.
            if (!fp[i].hasOwnProperty('edit')) {
                fp[i].edit = true;
                if (!fp[i].spd) fp[i].spd = defspd;
                if (fp[i].altit === void 0) fp[i].altit = defalt;
                //console.log(fp[i].altit);
                fp[i].lvl = findLevel(fp[i].altit);
                if (!fp[i].hasOwnProperty('agl')) fp[i].agl = agl;
                if (!fp[i].hasOwnProperty('step')) fp[i].step = step;

                //Lines
                fp[i].line = new L.Polyline([], {
                    color: 'white',
                    opacity: opacities[2].val / 100,
                    weight: 2,
                    smoothFactor: 2,
                    interactive: false,
                    globe: true,
                }).addTo(map);
                fp[i].lineGhost = new L.Polyline([], {
                    color: 'red',
                    opacity: 0,
                    weight: 22,
                    interactive: true,
                    bubblingMouseEvents: false,
                }).addTo(map);

                let fpi = fp[i];
                fp[i].lineGhost.on('click', e => {
                    ghostmrkr.i = fpi.i; //e.target.i;
                    let r = findPoint(e.latlng, true); // use lineClicked=true
                    fillPlaceMarker(r.i, r.j, 'lineGhost_click', true);
                    let lat, lon;
                    {
                        //interpolate points to place ghotsmarker between points
                        let jfloor = Math.floor(r.j);
                        let rtio = r.j - jfloor;
                        if (rtio == 0) {
                            ({ lat, lon } = fp[r.i].inter[jfloor].c);
                        } else {
                            lat = ipv(
                                fp[r.i].inter[jfloor].c.lat,
                                fp[r.i].inter[jfloor + 1].c.lat,
                                rtio,
                            );
                            lon = ipv(
                                fp[r.i].inter[jfloor].c.lon,
                                fp[r.i].inter[jfloor + 1].c.lon,
                                rtio,
                            );
                        }
                    }

                    activemrkr.setOpacity(1); //activemrkr  opac =0 if FP.length<=1
                    refreshIP();
                });

                makeWPname(i);
                addWPmarker(i);
                addFProw(i);
            }

            // 2.  Check if 1st and last inter coords match WP coords,  if not then create new inter coords.  Also make bearings and fill the lines.
            if (i < fp.length - 1) {
                let ll = LatLon(fp[i].coords.lat, fp[i].coords.lng);
                let ll2 = LatLon(fp[i + 1].coords.lat, fp[i + 1].coords.lng);
                if (
                    !fp[i].inter ||
                    !fp[i].inter.length || //inter empty or not created or WP coords changed.
                    !(
                        checkPntsEq(ll, fp[i].inter[0].c) &&
                        checkPntsEq(ll2, fp[i].inter[fp[i].inter.length - 1].c)
                    )
                ) {
                    //distance and ETE

                    //Haversine::
                    fp[i].dist = ll.distanceTo(ll2, 6371008);
                    //Vincenty inverse:
                    //fp[i].dist=ll.vincenty_inverse(ll2).distance;

                    //used by routeplanner backend
                    /*
                    fp[i].dist = ((p1, p2) =>
                        Math.round(
                            L.CRS.Earth.distance(
                                { lat: +p1.lat.toFixed(2), lng: +p1.lng.toFixed(2) },
                                { lat: +p2.lat.toFixed(2), lng: +p2.lng.toFixed(2) },
                            ),
                        ))(fp[i].coords, fp[i + 1].coords);
                    */
                    fp[i].ETE = Math.round((1000 * fp[i].dist) / fp[i].spd);

                    //my original way to calc interdist to approximate windy
                    /*
                    interdist=10000;
                    if (fp[i].dist<30000)interdist=fp[i].dist/3;
                    else if(fp[i].dist>660000) interdist=fp[i].dist/66;
                    else if(fp[i].dist<350000) interdist=9300;
                    let n=Math.floor(fp[i].dist/interdist)+1;
                    */

                    //this is Windy's formula for calc interdistance,  thou not correct:  use different method
                    //let n=Math.min(66, Math.max(3, Math.floor(fp[i].dist / 10000))) + 1;
                    const tdFloor = Math.floor(fp[i].dist / 10000);
                    const n =
                        tdFloor < 2
                            ? 4
                            : tdFloor < 30
                              ? tdFloor + 2
                              : tdFloor < 67
                                ? tdFloor + 1
                                : 67;

                    // intermediate coords and bearings.
                    // IMPORTANT it has to be number of segments (not points) *4 and +1 for the last point
                    calcInterPoints(i, (n - 1) * 4 + 1);

                    //fill lines
                    fp[i].line.setLatLngs([]);
                    fp[i].lineGhost.setLatLngs([]);
                    //fp[i].line.setStyle({"opacity":0.5});
                    let lineAr = [[]];
                    let k = 0;
                    for (var j = 0, jl = fp[i].inter.length; j < jl; j++) {
                        if (
                            j > 0 &&
                            Math.abs(fp[i].inter[j].c.lon - fp[i].inter[j - 1].c.lon) > 180
                        ) {
                            //cross antimeridian?
                            k++;
                            j++;
                            lineAr.push([]);
                        } else lineAr[k].push(fp[i].inter[j].c);
                    }
                    fp[i].lineGhost.setLatLngs(lineAr);
                    fp[i].line.setLatLngs(lineAr);
                    fp[i].line.setStyle({
                        color: blackLines ? 'black' : 'white',
                        weight: blackLines ? 4 : 2,
                    });

                    //try to get elevs
                    let elevar = [];
                    fp[i].elevMax = -Infinity;
                    fp[i].elevMin = Infinity;
                    fp[i].inter.forEach(e =>
                        elevar.push(
                            Math.round(e.c.lat * 100000) / 100000,
                            Math.round(e.c.lon * 100000) / 100000,
                        ),
                    );
                    //console.log("get elev for "+i);
                    getElev(elevar, i, 0, null, true);
                }
            }

            // time of waypoints.
            if (
                i == 0 &&
                !fp[i].t
                //    || fp[i].t<tn  //allow earlier time
            )
                fp[i].t = tn; //set time now if i=0 and if t not already set in loaded plan

            //3.  Recalc time,  then check 1st and last interpoint times. if does not match calc inter times.
            if (i < fp.length - 1) {
                //calculate the next wp time.
                if (!fp[i + 1].tset || fp[i + 1].t < fp[i].t + fp[i].ETE) {
                    fp[i + 1].t = Math.round(fp[i].t + fp[i].ETE);
                    fp[i + 1].tset = false;
                }
                if (
                    !(
                        fp[i].t == Math.round(fp[i].inter[0].t) &&
                        fp[i + 1].t == Math.round(fp[i].inter[fp[i].inter.length - 1].t)
                    )
                ) {
                    //console.log(fp[i].t,fp[i].inter[0].t,fp[i+1].t,fp[i].inter[fp[i].inter.length-1].t);
                    resetWxData(i);
                    //fp[i].line.setStyle({opacity:0.5});
                    let tt = (1000 * fp[i].d) / fp[i].spd;
                    for (let j = 0; j < fp[i].inter.length; j++) {
                        fp[i].inter[j].t = Math.round(fp[i].t + tt * j);
                    }
                }
            }
            fillFProw(i);
            plugins[name].fp = fp;
        }

        //set Picker buttons:
        if (fp.length == 0) {
            awi.style.display = 'none';
            awe.style.display = 'none';
        } else if (fp.length == 1) {
            awi.style.display = 'none';
            awe.style.display = 'block';
        } else {
            awi.style.display = 'block';
            awe.style.display = 'block';
        }
        calcTotals();
        calcFpSegs();
        redrawAlertLine();
        if (!loadingFP) {
            getTz2();
            showHideTime();
            setQs();
        }

        res(fp.length); //resolve length of fp
    });
}

//--Create Segments for route planner

function addSegs2AvblDiv(i) {
    //i=0 main progress line,  i=1  fplanner progress line.  does not exist if fplanner closed
    if (rs.isMobileOrTablet) return;

    let avbl = document.querySelectorAll('.avbl');
    if (fpSegs) {
        fpSegs.forEach(s => {
            if (s.segDiv) avbl[i].appendChild(s.segDiv);
        });
    }
}

let fpSegs = [];
function calcFpSegs() {
    //calculate the segments.    the startTime and endTime is used by rplanner to look up stored VFR and IFRdata
    let seg = -1;
    fpSegs.forEach(s => {
        if (s.segDiv) s.segDiv.remove();
    });
    fpSegs = [];

    let finishPrevSeg = (i, seg) => {
        let pllp = fp[i].inter[fp[i].inter.length - 1]; //previous leg last point
        fpSegs[seg].coords.push({ lat: pllp.c.lat, lon: pllp.c.lon });
        fpSegs[seg].endTime = pllp.tcor || pllp.t;
        fpSegs[seg].endi = i;
    };

    for (var i = 0; i < fp.length - 1; i++) {
        if (fp[i].tset || i == 0) {
            seg++;
            fpSegs.push({
                coords: [{ lat: fp[i].coords.lat, lon: fp[i].coords.lng }],
                startTime: fp[i].tcor || fp[i].t,
                starti: i,
                dist: fp[i].dist,
            });
            if (seg > 0) finishPrevSeg(i - 1, seg - 1);
        } else {
            fpSegs[seg].dist += fp[i].dist;
            fpSegs[seg].coords.push({ lat: fp[i].coords.lat, lon: fp[i].coords.lng });
        }
    }
    if (seg >= 0) finishPrevSeg(i - 1, seg);

    let calstart = ecmwfCal.start;
        ecmwfCal.end;
    let calw = ecmwfCal.end - ecmwfCal.start;

    fpSegs.forEach(s => {
        let lft = (100 * (s.startTime - calstart)) / calw;
        let w = (100 * (s.endTime - s.startTime)) / calw;
        //console.log("l",lft,"w", w, !s.segDiv);
        if (!s.segDiv) s.segDiv = document.createElement('div');
        s.segDiv.style.position = 'absolute';
        s.segDiv.style.top = '-2px';
        s.segDiv.style.height = '10px';
        s.segDiv.style.left = lft + '%';
        s.segDiv.style.width = w + '%';
        s.segDiv.style.zIndex = 100;
        s.segDiv.style.backgroundColor = 'rgba(157,3,0,0.1)';
        s.segDiv.style.border = '2px solid rgba(157,3,0)';
        s.segDiv.addEventListener('click', () => {
        });
    });
    addSegs2AvblDiv(0);
}

//--Recalculate interpoints

function calcInterPoints(i, n) {
    //n= number of points, n-1 = number of segments, f= fraction of point
    let ll = LatLon(fp[i].coords.lat, fp[i].coords.lng);
    let ll2 = LatLon(fp[i + 1].coords.lat, fp[i + 1].coords.lng);
    if (fp[i].inter && fp[i].inter.length) internum -= fp[i].inter.length - 1;
    internum += n - 1;
    fp[i].inter = [];
    let d = fp[i].dist / (n - 1);
    fp[i].d = d;
    let f = 1 / (n - 1);
    for (let j = 0; j < n; j++) {
        fp[i].inter[j] = {
            c: ll.intermediatePointTo(ll2, f * j),
            d: j < n - 1 ? d : 0, // ((j>0&&j<(n-1))?d:d/2),
            t: null,
        };
        if (j > 0) fp[i].inter[j - 1].b = fp[i].inter[j - 1].c.bearingTo(fp[i].inter[j].c);
        if (j == n - 1) fp[i].inter[j].b = fp[i].inter[j - 1].b;
    }
}

//let vspd=2;  // m/s  todo later set vertical speed

/////////////////////////////////////////////////////////////////////////////
//--Calculate alt at each point depending on agl/msl,  step/no step or elev
////////////////////////////////////////////////////////////////////////////

function calcAlt(makeSVG) {
    let doAltCalc = () => {
        //if msl and altit==0,  then set msl==elev

        for (let i = 0; i < fp.length - 1; i++) {
            let lastj = fp[i].inter.length - 1;
            let startel = fp[i].inter[0].elev;
            startel = startel < 0 ? 0 : startel; //if sea
            let endel = fp[i].inter[lastj].elev;
            endel = endel < 0 ? 0 : endel;

            //// calculate start and end altitutes of legs
            let start, end;

            //for skydemon,  specifies if level change should occur before or after wp,  "B"=  at beginning of leg,  "F"=  before wp.
            if (fp[i].levelChange) {
                start =
                    i == 0 || fp[i].tset
                        ? startel
                        : fp[i].levelChange == 'B'
                          ? fp[i - 1].altit
                          : fp[i].altit;
                end =
                    i == fp.length - 2 || fp[i + 1].tset
                        ? endel
                        : fp[i + 1].levelChange == 'B'
                          ? fp[i].altit
                          : fp[i + 1].altit;
            } else {
                //not skydemon:  gradual change

                start =
                    i == 0 || fp[i].tset
                        ? startel
                        : fp[i].step || fp[i - 1].step
                          ? ((fp[i - 1].agl
                                ? fp[i - 1].altit + startel
                                : fp[i - 1].altit === 0
                                  ? startel
                                  : fp[i - 1].altit) + //if altit===0 and msl,  then start=elev
                                (fp[i].agl
                                    ? fp[i].altit + startel
                                    : fp[i].altit === 0
                                      ? startel
                                      : fp[i].altit)) /
                            2
                          : fp[i].agl
                            ? fp[i].altit + startel
                            : fp[i].altit === 0
                              ? startel
                              : fp[i].altit;

                end =
                    i == fp.length - 2 || fp[i + 1].tset
                        ? endel
                        : fp[i].step || fp[i + 1].step
                          ? ((fp[i].agl
                                ? fp[i].altit + endel
                                : fp[i].altit === 0
                                  ? endel
                                  : fp[i].altit) +
                                (fp[i + 1].agl
                                    ? fp[i + 1].altit + endel
                                    : fp[i + 1].altit === 0
                                      ? endel
                                      : fp[i + 1].altit)) /
                            2
                          : fp[i + 1].agl
                            ? fp[i + 1].altit + endel
                            : fp[i + 1].altit === 0
                              ? endel
                              : fp[i + 1].altit;
            }

            ////if not changed:  calculate each point
            if (
                fp[i].inter[0].altit != start ||
                fp[i].inter[lastj].altit != end ||
                fp[i].prevAgl != fp[i].agl ||
                fp[i].prevAltit != fp[i].altit
            ) {
                //check if altit or agl has changed
                fp[i].maxAltit = -Infinity;
                fp[i].prevAltit = fp[i].altit;
                fp[i].prevAgl = fp[i].agl;

                if (!fp[i].agl) {

                    for (let j = 0; j <= lastj; j++) {
                        if (j == 0) fp[i].inter[j].altit = start;
                        else if (j == lastj) fp[i].inter[j].altit = end;
                        else {
                            if (fp[i].step) {
                                if (fp[i].vsClimb || fp[i].vsDescent) {
                                    if (
                                        fp[i].vsClimb &&
                                        (j == 0 || fp[i].inter[j - 1].altit < fp[i].altit)
                                    ) ;
                                } else {
                                    fp[i].inter[j].altit = fp[i].altit;
                                }
                            } else {
                                fp[i].inter[j].altit = start + (j * (end - start)) / lastj; //gradual change
                            }
                        }

                        fp[i].inter[j].altit = Math.round(fp[i].inter[j].altit * 100) / 100;
                        if (fp[i].maxAltit < fp[i].inter[j].altit)
                            fp[i].maxAltit = fp[i].inter[j].altit;
                        fp[i].inter[j].nrstlvl = findLevel(fp[i].inter[j].altit);
                    }
                } else {
                    //if leg is agl,   follow earth

                    for (let j = 0; j < lastj + 1; j++) {
                        if (j == 0) fp[i].inter[j].altit = start;
                        else if (j == lastj) fp[i].inter[j].altit = end;
                        else {
                            let av = 0;
                            let s = j - 2;
                            s = s < 0 ? 0 : s;
                            let e = j + 3;
                            e = e > fp[i].inter.length ? fp[i].inter.length : e; //smooth over points
                            for (let k = s; k < e; k++) {
                                av +=
                                    (fp[i].inter[k].elev < 0 ? 0 : fp[i].inter[k].elev) +
                                    (fp[i].step
                                        ? fp[i].altit
                                        : fp[i].altit +
                                          (j * (fp[i + 1].altit - fp[i].altit)) / lastj); //gradual change if not step
                            }
                            fp[i].inter[j].altit = av / (e - s);
                        }
                        fp[i].inter[j].altit = Math.round(fp[i].inter[j].altit * 100) / 100;
                        if (fp[i].maxAltit < fp[i].inter[j].altit)
                            fp[i].maxAltit = fp[i].inter[j].altit;
                        fp[i].inter[j].nrstlvl =
                            fp[i].altit < 100 ? 'surface' : findLevel(fp[i].inter[j].altit);
                    }
                }
            }
            fp[i].altitCalc = true;
        }
    };

    let wait4elevs = count => {
        //log("Wait elevs", count);
        if (fp.slice(0, -1).every(e => e.elevLoaded)) {
            doAltCalc();
            if (makeSVG) makeElevPath(fp, false, null, ghostmrkr?.i, ghostmrkr?.j);
        } else {
            if (count < 50) {
                setTimeout(wait4elevs, 200, count + 1);
            } else {
                log('Failed to load all elevs');
            }
        }
    };
    wait4elevs(0);
}



/** interpolate values,  this is lerp in utils */
function ipv(v1, v2, rtio) {
    //interpolate values
    if (v1 === null || v2 === null || typeof v1 === 'string' || typeof v2 === 'string') {
        return rtio < 0.5 ? v1 : v2;
    }
    return v1 + (v2 - v1) * rtio;
}

async function fetchWxData(count = 0) {
    if (fp.slice(0, -1).some(e => !e.altitCalc)) {
        console.log(
            'Waiting for Elevs data and calculated alts, to load before fetching wx data',
            count,
        );
        if (count < 100) {
            return new Promise((res, rej) => setTimeout(() => res(fetchWxData(count + 1)), 200));
        } else {
            console.log('Elevs did not load');
            return Promise.resolve('Elevs did not load');
        }
    }

    let prevAlNum = 0;
    fp.reduce((a, b) => Math.max(a, b.maxAltit || 0), 0);
    let vfrAr = [],
        ifrAr = [];

    let starti, endi; //start and end index

    let iAr;
    let segdist;
    /** distance of a number of legs */
    let segtotdist;
    let datadistbase;

    const { paths } = ecmwfCal;

    let interTimestamps = await makeInterTimestamps('ecmwf');
    interTimestamps.unshift(2 * interTimestamps[0] - interTimestamps[1]);
    interTimestamps.push(2 * interTimestamps.splice(-1)[0] - interTimestamps.splice(-2)[0]);
    const reftimeTs = ecmwfCal.refTimeTs;
    const dstTimes = ecmwfMinifest.dst.map(p => p.join(',')).join(';');
    const minifest = `${reftimeTs};${dstTimes}`;
    //console.log(minifest, paths);
    return new Promise((finalResolve, finalRej) => {
        function fetchData(iAri, j, t, prevOrNext) {
            var i = iAr[iAri];

            let str = '';
            for (var k = 0; k < iAr.length; k++)
                str +=
                    Number(fp[iAr[k]].coords.lat).toFixed(5) +
                    ',' +
                    Number(fp[iAr[k]].coords.lng).toFixed(5) +
                    ';';
            str +=
                Number(fp[iAr[k - 1] + 1].coords.lat).toFixed(5) +
                ',' +
                Number(fp[iAr[k - 1] + 1].coords.lng).toFixed(5);

            let getVFR = `/rplanner/v1/forecast/vfr/${str}`,
                getIFR = `/rplanner/v1/forecast/ifr/${str}`;

            if (!prevOrNext) {
                for (var k = 0; interTimestamps[k] < t && k < interTimestamps.length; k++);
                starti = k - 1;
                //let tend=t+ 1000*(fp[i].dist/fp[i].spd);//? use last leg of iAr:
                let tend = iAr.reduce((a, ii) => a + (1000 * fp[ii].dist) / fp[ii].spd, t);

                for (k = 0; interTimestamps[k] < tend && k < interTimestamps.length; k++);
                endi = k - 1;
            } else if (prevOrNext == 1) {
                starti++;
                endi++;
            } else {
                starti--;
                endi--;
            }

            if (starti < 0) {
                showMsg(
                    refs.messageDiv,
                    `Leg ${iAr[iAri] + 1} is too far in the past.<br>Checking next set start time.`,
                );
                let nextTimeSet = fp.findIndex((e, ix) => ix > iAr[iAri] && e.tset);
                if (nextTimeSet >= 0) {
                    showMsg(
                        refs.messageDiv,
                        `leg ${iAr[iAri] + 1} is too far in the past,  checking leg ${nextTimeSet + 1}.`,
                    );
                    nextSeg(nextTimeSet);
                }
                return; //important,  otherwise loop runs.
            }
            if (endi >= interTimestamps.length - 1) {
                showMsg(refs.messageDiv, `Leg ${iAr.slice(-1)[0] + 1} is too far in the future`);
                return;
            }

            let startPth1 = paths[starti],
                startPth2 = paths[starti + 1],
                endPth1 = paths[endi],
                endPth2 = paths[endi + 1];

            if (startPth1.indexOf('/') == -1) {
                let addSlash = s =>
                    s.slice(0, 4) +
                    '/' +
                    s.slice(4, 6) +
                    '/' +
                    s.slice(6, 8) +
                    '/' +
                    s.slice(8, 10);
                startPth1 = addSlash(startPth1);
                startPth2 = addSlash(startPth2);
                endPth1 = addSlash(endPth1);
                endPth2 = addSlash(endPth2);
            }

            let promiseAr = [
                vfrAr[starti] === void 0
                    ? http.get(getVFR, { qs: { dst: startPth1, dst2: endPth1, minifest } })
                    : vfrAr[starti],
                vfrAr[starti + 1] === void 0
                    ? http.get(getVFR, { qs: { dst: startPth2, dst2: endPth2, minifest } })
                    : vfrAr[starti + 1],
                ifrAr[starti] === void 0
                    ? http.get(getIFR, { qs: { dst: startPth1, dst2: endPth1, minifest } })
                    : ifrAr[starti],
                ifrAr[starti + 1] === void 0
                    ? http.get(getIFR, { qs: { dst: startPth2, dst2: endPth2, minifest } })
                    : ifrAr[starti + 1],
                //airAr[starti]===void 0? http.get(getAIR,{qs:{dst:startPth1,dst2:endPth1,minifest}}):airAr[starti],
                //airAr[starti+1]===  void 0? http.get(getAIR,{qs:{dst:startPth2,dst2:endPth2,minifest}}):airAr[starti+1],
            ];

            Promise.all(promiseAr).then(data => {
                let dvfr1 = data[0].data;
                if (vfrAr[starti] === void 0) vfrAr[starti] = JSON.parse(JSON.stringify(data[0]));
                let dvfr2 = data[1].data;
                if (vfrAr[starti + 1] === void 0)
                    vfrAr[starti + 1] = JSON.parse(JSON.stringify(data[1]));

                let difr1 = data[2].data;
                if (ifrAr[starti] === void 0) ifrAr[starti] = JSON.parse(JSON.stringify(data[2]));
                let difr2 = data[3].data;
                if (ifrAr[starti + 1] === void 0)
                    ifrAr[starti + 1] = JSON.parse(JSON.stringify(data[3]));

                //console.log(dvfr1,  dvfr2,  difr1,  difr2);
                //let dair1=data[4].data;
                //if (airAr[starti] === void 0) airAr[starti]=JSON.parse(JSON.stringify(data[4]));
                //let dair2=data[5].data;
                //if (airAr[starti+1] === void 0) airAr[starti+1]=JSON.parse(JSON.stringify(data[5]));

                //initialize dvfr and difr
                //if (j==0){
                //    dvfr.distances=dvfr1.distances;   dvfr.bearings=dvfr1.bearings;  dvfr.timestamps=[];
                //    difr.distances=difr1.distances;   difr.bearings=difr1.bearings;  difr.timestamps=[];
                //}

                //console.log(vfrAr,ifrAr)

                let n = dvfr1.distances.length;
                let datadist = dvfr1.distances[n - 1];

                i_loop: for (; iAri < iAr.length; j = 0, iAri++) {
                    i = iAr[iAri];

                    for (
                        ;
                        j < fp[i].inter.length;
                        j++, segdist += j < fp[i].inter.length ? fp[i].inter[j - 1].d : 0
                    ) {
                        //todo

                        ////
                        //// 1st interpolate data for distance point:
                        ////

                        /** segment distance ratio */
                        let segdr = segdist / segtotdist;
                        //log("Seg dr", segdr);

                        let dataj =
                            segdist == 0
                                ? 0
                                : dvfr1.distances.findIndex((e, i) => e / datadist >= segdr);

                        // segdr sometimes 1.0000000000000001, so
                        if (dataj == -1 && segdr > 1) {
                            segdr = 1;
                            dataj = dvfr1.distances.length - 1;
                        }

                        /** data received distance ratio before (1) and after (2) current i and j point */
                        let datadr1, datadr2;
                        /** data received distance ratio */
                        let drtio;
                        if (dataj == 0) {
                            drtio = 0;
                            dataj = 1;
                        } else {
                            datadr1 = dvfr1.distances[dataj - 1] / datadist;
                            datadr2 = dvfr1.distances[dataj] / datadist;
                            //log("datadr1", datadr1, "datadr2", datadr2, "segdr", segdr);
                            drtio = (segdr - datadr1) / (datadr2 - datadr1);
                        }
                        //log(drtio);

                        let dist,
                            bearing,
                            timestamp1,
                            timestamp2,
                            pntvfr1 = {},
                            pntvfr2 = {},
                            pntifr1 = {},
                            pntifr2 = {};

                        dist =
                            dvfr1.distances[dataj - 1] +
                            (dvfr1.distances[dataj] - dvfr1.distances[dataj - 1]) * drtio;
                        bearing =
                            drtio < 0.5 ? dvfr1.bearings[dataj - 1] : dvfr1.bearings[dataj - 1]; //not ideal
                        timestamp1 =
                            dvfr1.timestamps[dataj - 1] +
                            (dvfr1.timestamps[dataj] - dvfr1.timestamps[dataj - 1]) * drtio;
                        timestamp2 =
                            dvfr2.timestamps[dataj - 1] +
                            (dvfr2.timestamps[dataj] - dvfr2.timestamps[dataj - 1]) * drtio;

                        const ipData = o => {
                            o = o.data;
                            let res = {};
                            for (let p in o) {
                                if (p.includes('_v')) continue;
                                if (p.includes('_u')) {
                                    let u = p,
                                        v = p.replace('u', 'v');
                                    let w = windIP(
                                        { u: o[u][dataj - 1], v: o[v][dataj - 1] },
                                        { u: o[u][dataj], v: o[v][dataj] },
                                        drtio,
                                    );
                                    res[u] = w.u;
                                    res[v] = w.v;
                                    res[p.replace('_u', '_dirto')] = w.dirto;
                                    res[p.replace('_u', '_wind')] = w.wind;
                                } else {
                                    res[p] = ipv(o[p][dataj - 1], o[p][dataj], drtio);
                                }
                            }
                            return res;
                        };
                        pntvfr1 = ipData(dvfr1);
                        pntvfr2 = ipData(dvfr2);
                        pntifr1 = ipData(difr1);
                        pntifr2 = ipData(difr2);

                        if (j == 0) {
                            datadistbase = dist;
                            fp[i].dvfr = {
                                firstClampedIndex: null,
                                bearings: [],
                                distances: [],
                                timestamps: [],
                                data: {},
                            };
                            fp[i].difr = {
                                firstClampedIndex: null,
                                bearings: [],
                                distances: [],
                                timestamps: [],
                                data: {},
                            };
                        }
                        ////
                        //// 2nd get time ratio and interpolate for time if within limits,   need an estimate to calculate time ratio.
                        ////
                        let tEst =
                            j == 0
                                ? fp[i].tcor || fp[i].t
                                : fp[i].inter[j - 1].tcor +
                                  (1000 * fp[i].inter[j - 1].d) / fp[i].inter[j - 1].gspd; // (fp[i].inter[j-1].te * (j==1?2:1) );

                        //let trtio=(tEst-dvfr1.timestamps[dataj])/(dvfr2.timestamps[dataj]-dvfr1.timestamps[dataj]);

                        let trtio = (tEst - timestamp1) / (timestamp2 - timestamp1);

                        if (trtio < 0) {
                            //console.log("fetch Data prev", "trtio", iAr, iAri, j, -1, trtio);
                            setTimeout(fetchData, 20, iAri, j, null, -1);
                            break i_loop;
                        } else if (trtio > 1) {
                            //console.log("fetch Data next", "trtio", iAr, iAri, j, 1, trtio);
                            setTimeout(fetchData, 20, iAri, j, null, 1);
                            break i_loop;
                        } else {
                            //  if time within range interpolate time:
                            let ipTime = (o1, o2, r, trtio) => {
                                r.distances[j] = dist - datadistbase;
                                r.bearings[j] = bearing;
                                for (let p in o1) {
                                    if (j == 0) r.data[p] = []; //init array
                                    if (p.includes('-v')) continue;
                                    if (p.includes('-u')) {
                                        let u = p,
                                            v = p.replace('u', 'v');
                                        let w = windIP(
                                            { u: o1[u], v: o1[v] },
                                            { u: o2[u], v: o2[v] },
                                            drtio,
                                            3,
                                        );
                                        (r.data[u] = w.u), (r.data[v] = w.v);
                                    } else {
                                        r.data[p][j] = ipv(o1[p], o2[p], trtio);
                                    }
                                }
                            };

                            // Build dvfr and difr for each leg:
                            ipTime(pntvfr1, pntvfr2, fp[i].dvfr, trtio);
                            ipTime(pntifr1, pntifr2, fp[i].difr, trtio);

                            let { dvfr, difr } = fp[i];

                            fp[i].lvl;
                            let rtio;
                            let a1, a2, l1, l2;

                            if (fp[i].altit <= 50 && fp[i].agl) {
                                l1 = l2 = 'surface';
                                rtio = 0;
                            } else {
                                for (
                                    var l = 0;
                                    l < levels.length &&
                                    fp[i].inter[j].altit > difr.data['gh-' + levels[l].p][j];
                                    l++
                                );

                                if (l == 0) {
                                    a1 = fp[i].inter[j].elev;
                                    l1 = 'surface';
                                    a2 = difr.data['gh-' + levels[l].p][j];
                                    l2 = levels[l].p;
                                } else if (l == levels.length) {
                                    a1 = a2 = difr.data['gh-' + levels[l - 1].p][j];
                                    l1 = l2 = levels[l - 1].p;
                                } else {
                                    a1 = difr.data['gh-' + levels[l - 1].p][j];
                                    l1 = levels[l - 1].p;
                                    a2 = difr.data['gh-' + levels[l].p][j];
                                    l2 = levels[l].p;
                                }
                                rtio = (fp[i].inter[j].altit - a1) / (a2 - a1);
                            }

                            ////
                            //// 3rd interpolation for level:
                            ////

                            let temp = ipv(
                                difr.data[`temp-${l1}`][j],
                                difr.data[`temp-${l2}`][j],
                                rtio,
                            );
                            let rh = dvfr.data[`rh-${l2}`]
                                ? ipv(dvfr.data[`rh-${l1}`][j], dvfr.data[`rh-${l2}`][j], rtio)
                                : null;

                            let w = windIP(
                                {
                                    u: difr.data[`wind_u-${l1}`][j],
                                    v: difr.data[`wind_v-${l1}`][j],
                                },
                                {
                                    u: difr.data[`wind_u-${l2}`][j],
                                    v: difr.data[`wind_v-${l2}`][j],
                                },
                                rtio,
                            );
                            w.dir = (w.dirto + 180) % 360;

                            let gs = calcGS(w.wind, w.dir, fp[i].inter[j].b, fp[i].spd);
                            fp[i].altit;
                            let tcor;

                            if (j == 0) {
                                tcor = fp[i].tcor || fp[i].t;
                            } else {
                                tcor =
                                    fp[i].inter[j - 1].tcor +
                                    (1000 * (fp[i].inter[j - 1].d / 2)) / fp[i].inter[j - 1].gspd +
                                    (1000 * (fp[i].inter[j - 1].d / 2)) / gs.gspd;
                            }
                            dvfr.timestamps[j] = difr.timestamps[j] = Math.round(tcor);

                            let surtemp = dvfr.data.temp[j];
                            let QNH =
                                101300 + (100 * (dvfr.data['gh-1000h'][j] - 109.0422)) / 8.2296;
                            let elv = fp[i].inter[j].elev * 3.28084;
                            elv = elv > 0 ? elv : 0;

                            let PA = elv + 27 * (1013.25 - QNH / 100);
                            let DA = PA + 118.8 * (surtemp - 273.15 - (15 - (1.98 * PA) / 1000));

                            Object.assign(fp[i].inter[j], {
                                cbase: dvfr.data.cbase[j],
                                rain: dvfr.data.precip[j],
                                conv_precip: dvfr.data.convprecip[j],
                                cloudtop: dvfr.data.ctop[j],
                                dewpoint: dvfr.data.dewpoint[j],
                                temp,
                                rh,
                                surface_temp: surtemp,
                                visibility: dvfr.data.vis[j],
                                warning: dvfr.data.warn[j],
                                wind: { wind: w.wind, dir: w.dir },
                                gspd: gs.gspd,
                                QNH: QNH,
                                DA: DA,
                                hd: gs.hd,
                                //"t":t,
                                tcor: tcor,
                                l1: l1,
                                l2: l2,
                                nrstlvl: rtio < 0.5 ? l1 : l2,
                                lav:
                                    l1 != 'surface'
                                        ? Math.round(
                                              Number(l1.slice(0, -1)) +
                                                  (Number(l2.slice(0, -1)) -
                                                      Number(l1.slice(0, -1))) *
                                                      rtio,
                                          ) + 'h'
                                        : 'surface',
                            });
                            prevAlNum = evalOLs4PntAddLine(i, j, prevAlNum);
                            //}
                        }
                    }

                    //calc ETEcor and tcor of next wp if !tset
                    fp[i].ETEcor = fp[i].inter.slice(-1)[0].tcor - fp[i].inter[0].tcor;
                    //for (let k=0; k<fp[i].inter.length; k++) fp[i].ETEcor += fp[i].inter[k].te;
                    if (!fp[i + 1].tset) {
                        fp[i + 1].t = fp[i].inter[j - 1].t;
                        fp[i + 1].tcor = fp[i].inter[j - 1].tcor;
                    }
                    fillFProw(i);
                }

                if (iAri == iAr.length) {
                    //console.log("for loop complete",i);
                    vfrAr = [];
                    ifrAr = []; //reset dowload arrays

                    if (i < fp.length - 2) {
                        //setTimeout(fetchData,20,  nexti,0,(fp[nexti].tcor||fp[nexti].t));
                        iAri++;
                        if (iAri < iAr.length) {
                            setTimeout(
                                fetchData,
                                20,
                                iAri,
                                0,
                                fp[iAr[iAri]].tcor || fp[iAr[iAri]].t,
                            );
                        } else nextSeg(i + 1);
                    } else {
                        //all wx data loaded
                        calcTotals(); //will make elevPath
                        fillFProw(i + 1);
                        makeElevPath(fp, false, null, ghostmrkr?.i, ghostmrkr?.j);
                        calcFpSegs(); //to calculate new times and readjust divs.
                        //evalAlerts();
                        if ($('#mrkr').style.display == 'block')
                            fillPlaceMarker(ghostmrkr.i, ghostmrkr.j, 'fetchWxData', true);

                        //////// No longer needed????
                        //fpSegs.forEach(selectPointsRPlanner);

                        log('OK now everything read'); //,
                        log(fp);
                        finalResolve('done');
                    }
                }
                // }).catch(console.log);
            });
        }

        function nextSeg(nexti) {
            iAr = [];
            //check if can skip
            for (
                ;
                fp[nexti].inter &&
                fp[nexti].inter.length &&
                fp[nexti].inter[0].tcor &&
                nexti < fp.length - 1;
                nexti++
            );

            if (nexti < fp.length - 1) {
                for (
                    var i = nexti, t = 0, d;
                    iAr.push(i) &&
                    i < fp.length - 2 &&
                    !fp[i + 1].tset &&
                    ((t += fp[i].inter.length), t + fp[i + 1].inter.length < 66 * 4) && // (67-1)*4 because now splitting interpoints
                    ((d = Math.abs(fp[i].inter[fp[i].inter.length - 1].b - fp[i + 1].inter[0].b)),
                    (d = d > 180 ? 360 - d : d),
                    d < 45);
                    i++
                );

                segtotdist = iAr.reduce((a, i) => a + fp[i].dist, 0);

                segdist = 0;

                fetchData(0, 0, fp[iAr[0]].tcor || fp[iAr[0]].t);
            }
        }
        nextSeg(0);
    }); //end promise of fetchWxData
}

/////////////////////////////////////////////////////////////
//--calculate wind speed,  dir,  heading and groundspeed.
/////////////////////////////////////////////////////////////

function readWind(val) {
    //console.log(val);
    let wd = Math.round((Math.atan(val[0] / val[1]) * 180) / Math.PI);
    if (val[1] > 0) wd += 180;
    if (wd < 0) wd += 360;
    if (wd > 360) wd -= 360;
    let windspd = Math.round(Math.sqrt(val[0] * val[0] + val[1] * val[1]) * 100) / 100;
    return { wind: windspd, dir: wd };
}
function calcGS(windspd, wd, td, aspd) {
    //wind speed,  wind dir,  track dir,  air speed
    wd = (180 + wd) % 360; //reverse wind direction - direction of wind movement not direction of origin
    //bereken grond spoed en heading
    let deltad = ((td - wd) * Math.PI) / 180;
    let gspd1 = Math.cos(deltad) * windspd;
    let vert = Math.sin(deltad) * windspd;
    let rt = vert / aspd;
    if (rt > 1) {
        rt = 1;
    } else if (rt < -1) rt = -1;
    let deltahdr = Math.asin(rt);
    let deltahd = (deltahdr * 180) / Math.PI;
    //trackspd2=Math.sqrt(hspd*hspd-vert*vert);
    let gspd2 = Math.cos(deltahdr) * aspd;
    let gspd = gspd1 + gspd2;
    let hd = td + deltahd;
    hd = hd % 360;
    return { hd: hd, gspd: gspd };
}

///////////////////////////////////////////////////////////////
//--   Add outdoor map,  which can be shown with opacity range
////////////////////////////////////////////////////////////////

let newBaseLayer = new L.TileLayer('https://windytiles.mapy.cz/turist-en/{z}-{x}-{y}', {
    maxZoom: 17,
});

//newBaseLayer.setZIndex(0);

/* src/elevation_map/ExtraSettings.svelte generated by Svelte v4.2.20 */

function add_css$2(target) {
	append_styles(target, "svelte-y0qddr", "input[type='range'].svelte-y0qddr.svelte-y0qddr.svelte-y0qddr{flex-grow:1;width:50px;margin:0.3em 0.3em 0.1em 0.1em;background-color:transparent}input[type='range'].svelte-y0qddr.svelte-y0qddr.svelte-y0qddr::-webkit-slider-thumb{margin-top:0}input[type='range'].svelte-y0qddr.svelte-y0qddr.svelte-y0qddr::-webkit-slider-runnable-track{height:16px;background:rgba(128, 128, 128, 0.3);border:1px solid rgba(255, 255, 255, 0.3);border-radius:10px}.extra-settings.svelte-y0qddr.svelte-y0qddr.svelte-y0qddr{z-index:100;position:absolute;left:5px;bottom:5px;background-color:#505050;border:1px solid rgba(255, 255, 255, 0.7);border-radius:5px;padding:10px}.extra-settings.svelte-y0qddr .closing-x.svelte-y0qddr.svelte-y0qddr{display:block;top:-1em;right:-1em;font-size:1.5em}.extra-settings.svelte-y0qddr>div.svelte-y0qddr.svelte-y0qddr:not(.closing-x){display:flex;align-items:center;margin:0.5em;min-height:1.25em}.extra-settings.svelte-y0qddr>div.svelte-y0qddr.svelte-y0qddr:not(.closing-x):first-child{margin-left:0px;font-size:1.1em}.extra-settings.svelte-y0qddr>div:not(.closing-x) input[type='range'].svelte-y0qddr.svelte-y0qddr{margin:0}.extra-settings.svelte-y0qddr>div.svelte-y0qddr:not(.closing-x)>div.svelte-y0qddr{margin-right:0.5em;cursor:pointer}.extra-settings.svelte-y0qddr>div.svelte-y0qddr:not(.closing-x)>div.selected.svelte-y0qddr{font-weight:bold}");
}

function create_fragment$2(ctx) {
	let div11;
	let div0;
	let t1;
	let div3;
	let t2;
	let div1;
	let t4;
	let div2;
	let t6;
	let div6;
	let t7;
	let div4;
	let t9;
	let div5;
	let t11;
	let div9;
	let div7;
	let t13;
	let div8;
	let t14_value = /*settings*/ ctx[4].windSize + "";
	let t14;
	let t15;
	let input;
	let t16;
	let div10;
	let mounted;
	let dispose;

	return {
		c() {
			div11 = element("div");
			div0 = element("div");
			div0.innerHTML = `<b>Extra Settings</b>`;
			t1 = space();
			div3 = element("div");
			t2 = text("Wind: \n        ");
			div1 = element("div");
			div1.innerHTML = `<u>Arrows</u>`;
			t4 = text("\n        or \n        ");
			div2 = element("div");
			div2.innerHTML = `<u>Barbs</u>`;
			t6 = space();
			div6 = element("div");
			t7 = text("Wind orientation: \n        ");
			div4 = element("div");
			div4.innerHTML = `<u>North up</u>`;
			t9 = text("\n        or \n        ");
			div5 = element("div");
			div5.innerHTML = `<u>Right to Left</u>`;
			t11 = space();
			div9 = element("div");
			div7 = element("div");
			div7.textContent = "Wind size:";
			t13 = space();
			div8 = element("div");
			t14 = text(t14_value);
			t15 = space();
			input = element("input");
			t16 = space();
			div10 = element("div");
			attr(div0, "class", "svelte-y0qddr");
			attr(div1, "class", "svelte-y0qddr");
			toggle_class(div1, "selected", /*windIcon*/ ctx[2] == 'arrows');
			attr(div2, "class", "svelte-y0qddr");
			toggle_class(div2, "selected", /*windIcon*/ ctx[2] == 'barbs');
			attr(div3, "class", "svelte-y0qddr");
			attr(div4, "class", "svelte-y0qddr");
			toggle_class(div4, "selected", /*windDir*/ ctx[3] == 'north');
			attr(div5, "class", "svelte-y0qddr");
			toggle_class(div5, "selected", /*windDir*/ ctx[3] == 'right2left');
			attr(div6, "class", "svelte-y0qddr");
			attr(div7, "class", "svelte-y0qddr");
			attr(div8, "class", "svelte-y0qddr");
			attr(input, "type", "range");
			attr(input, "min", "5");
			attr(input, "max", "20");
			attr(input, "step", "1");
			attr(input, "class", "svelte-y0qddr");
			set_style(div9, "display", "flex");
			set_style(div9, "align-items", "center");
			attr(div9, "class", "svelte-y0qddr");
			attr(div10, "class", "closing-x svelte-y0qddr");
			attr(div11, "class", "extra-settings svelte-y0qddr");
		},
		m(target, anchor) {
			insert(target, div11, anchor);
			append(div11, div0);
			append(div11, t1);
			append(div11, div3);
			append(div3, t2);
			append(div3, div1);
			append(div3, t4);
			append(div3, div2);
			append(div11, t6);
			append(div11, div6);
			append(div6, t7);
			append(div6, div4);
			append(div6, t9);
			append(div6, div5);
			append(div11, t11);
			append(div11, div9);
			append(div9, div7);
			append(div9, t13);
			append(div9, div8);
			append(div8, t14);
			append(div9, t15);
			append(div9, input);
			set_input_value(input, /*windSize*/ ctx[1]);
			append(div11, t16);
			append(div11, div10);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[5]),
					listen(div2, "click", /*click_handler_1*/ ctx[6]),
					listen(div4, "click", /*click_handler_2*/ ctx[7]),
					listen(div5, "click", /*click_handler_3*/ ctx[8]),
					listen(input, "change", /*input_change_input_handler*/ ctx[9]),
					listen(input, "input", /*input_change_input_handler*/ ctx[9]),
					listen(input, "input", /*input_handler*/ ctx[10]),
					listen(div10, "click", /*click_handler_4*/ ctx[11])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*windIcon*/ 4) {
				toggle_class(div1, "selected", /*windIcon*/ ctx[2] == 'arrows');
			}

			if (dirty & /*windIcon*/ 4) {
				toggle_class(div2, "selected", /*windIcon*/ ctx[2] == 'barbs');
			}

			if (dirty & /*windDir*/ 8) {
				toggle_class(div4, "selected", /*windDir*/ ctx[3] == 'north');
			}

			if (dirty & /*windDir*/ 8) {
				toggle_class(div5, "selected", /*windDir*/ ctx[3] == 'right2left');
			}

			if (dirty & /*settings*/ 16 && t14_value !== (t14_value = /*settings*/ ctx[4].windSize + "")) set_data(t14, t14_value);

			if (dirty & /*windSize*/ 2) {
				set_input_value(input, /*windSize*/ ctx[1]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div11);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$2($$self, $$props, $$invalidate) {
	let { showExtraSettings } = $$props;
	let { windSize, windIcon, windDir } = settings;

	const click_handler = () => {
		$$invalidate(2, windIcon = 'arrows');
	};

	const click_handler_1 = () => {
		$$invalidate(2, windIcon = 'barbs');
	};

	const click_handler_2 = () => {
		$$invalidate(3, windDir = 'north');
	};

	const click_handler_3 = () => {
		$$invalidate(3, windDir = 'right2left');
	};

	function input_change_input_handler() {
		windSize = to_number(this.value);
		$$invalidate(1, windSize);
	}

	const input_handler = () => drawWindIcons();
	const click_handler_4 = () => $$invalidate(0, showExtraSettings = !showExtraSettings);

	$$self.$$set = $$props => {
		if ('showExtraSettings' in $$props) $$invalidate(0, showExtraSettings = $$props.showExtraSettings);
	};

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*windSize, windIcon, windDir*/ 14) {
			{
				$$invalidate(4, settings.windSize = windSize, settings);
				$$invalidate(4, settings.windIcon = windIcon, settings);
				$$invalidate(4, settings.windDir = windDir, settings);
				drawWindIcons();
			}
		}
	};

	return [
		showExtraSettings,
		windSize,
		windIcon,
		windDir,
		settings,
		click_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		input_change_input_handler,
		input_handler,
		click_handler_4
	];
}

class ExtraSettings extends SvelteComponent {
	constructor(options) {
		super();
		init$2(this, options, instance$2, create_fragment$2, safe_not_equal, { showExtraSettings: 0 }, add_css$2);
	}
}

/* src/elevation_map/ElevMap.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-yykqn5", "input[type='range'].svelte-yykqn5.svelte-yykqn5.svelte-yykqn5{flex-grow:1;width:50px;margin:0.3em 0.3em 0.1em 0.1em;background-color:transparent}input[type='range'].svelte-yykqn5.svelte-yykqn5.svelte-yykqn5::-webkit-slider-thumb{margin-top:0}input[type='range'].svelte-yykqn5.svelte-yykqn5.svelte-yykqn5::-webkit-slider-runnable-track{height:16px;background:rgba(128, 128, 128, 0.3);border:1px solid rgba(255, 255, 255, 0.3);border-radius:10px}[data-ref=\"wrapper\"].svelte-yykqn5.svelte-yykqn5.svelte-yykqn5{height:100%;display:grid;grid-template-columns:1fr;grid-template-rows:auto repeat(3, auto minmax(0, 1fr)) auto 30px auto auto;box-sizing:border-box}.graph-legend.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5,.top-legend.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5{display:flex;flex-wrap:wrap;margin-top:3px;margin-bottom:1px}.graph-legend.svelte-yykqn5 b.svelte-yykqn5.svelte-yykqn5,.top-legend.svelte-yykqn5 b.svelte-yykqn5.svelte-yykqn5{padding:0.1em;color:rgba(255, 255, 255, 0.8)}.graph-legend.svelte-yykqn5>div.svelte-yykqn5.svelte-yykqn5,.top-legend.svelte-yykqn5>div.svelte-yykqn5.svelte-yykqn5{padding:0.1em 0.5em 0.1em 0.1em;display:flex}.graph-legend.svelte-yykqn5>div.svelte-yykqn5.svelte-yykqn5:nth-of-type(1),.top-legend.svelte-yykqn5>div.svelte-yykqn5.svelte-yykqn5:nth-of-type(1),.graph-legend.svelte-yykqn5>div.svelte-yykqn5.svelte-yykqn5:nth-of-type(2),.top-legend.svelte-yykqn5>div.svelte-yykqn5.svelte-yykqn5:nth-of-type(2){min-width:12em}.graph-legend.svelte-yykqn5>div.svelte-yykqn5>div.svelte-yykqn5,.top-legend.svelte-yykqn5>div.svelte-yykqn5>div.svelte-yykqn5{padding-right:0.5em}.graph-legend.svelte-yykqn5>div.svelte-yykqn5 div.svelte-yykqn5:nth-child(1),.top-legend.svelte-yykqn5>div.svelte-yykqn5 div.svelte-yykqn5:nth-child(1){color:rgba(255, 255, 255, 0.7)}.graph-legend.svelte-yykqn5>div.hidden.svelte-yykqn5.svelte-yykqn5{display:none}.top-legend.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5{border-bottom:1px solid rgba(255, 255, 255, 0.3);padding-bottom:3px}.hidden.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5{display:none}.toggle-section.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5::before{content:'\\25B7\\00a0\\00a0';top:-0.1em;font-size:0.8em}.toggle-section.off.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5::before{content:'\\25BD\\00a0\\00a0';top:-0.1em;font-size:0.8em}.graph-wrapper.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5{position:relative;width:100%;border:1px solid rgba(255, 255, 255, 0.8);border-radius:4px;overflow:hidden}.graph-wrapper.svelte-yykqn5 .handle.svelte-yykqn5.svelte-yykqn5{position:absolute;margin-left:-10px;margin-top:-10px;width:20px;height:20px;background-color:transparent;border-radius:10px;box-sizing:border-box;border:1px solid rgba(255, 255, 255, 0.6)}.graph-wrapper.svelte-yykqn5 .handle .xline.svelte-yykqn5.svelte-yykqn5{position:absolute;top:9px;left:-150vh;width:300vh;height:0px;border-width:1px 0px 0px 0px;border-style:solid;border-color:rgba(255, 255, 255, 0.3);pointer-events:none}.graph-wrapper.svelte-yykqn5 .handle .yline.svelte-yykqn5.svelte-yykqn5{position:absolute;left:9px;top:-150vh;height:300vh;width:0px;border-width:0px 0px 0px 1px;border-style:solid;border-color:rgba(255, 255, 255, 0.3);pointer-events:none}.graph-wrapper.svelte-yykqn5 .graph-scroll-wrapper.svelte-yykqn5.svelte-yykqn5{position:absolute;height:100%;width:100%;top:0px;left:0px;overflow-x:scroll;overflow-y:hidden}.graph-wrapper.svelte-yykqn5 .graph-scroll-wrapper.svelte-yykqn5.svelte-yykqn5::-webkit-scrollbar{width:8px;height:8px}.graph-wrapper.svelte-yykqn5 .graph-scroll-wrapper.svelte-yykqn5.svelte-yykqn5::-webkit-scrollbar-thumb{background:rgba(128, 128, 128, 0.5)}.graph-wrapper.svelte-yykqn5 .graph-scroll-wrapper.svelte-yykqn5.svelte-yykqn5::-webkit-scrollbar-track{background:0 0}.graph-wrapper.svelte-yykqn5 .graph-scroll-wrapper .graph-container.svelte-yykqn5.svelte-yykqn5{display:inline-block;position:relative;width:100%;height:100%;background-color:rgba(0, 0, 0, 0.8);overflow:hidden}.graph-wrapper.svelte-yykqn5 .graph-scroll-wrapper .graph-container canvas.svelte-yykqn5.svelte-yykqn5{position:absolute}.graph-wrapper.svelte-yykqn5 .graph-scroll-wrapper .graph-container svg.svelte-yykqn5.svelte-yykqn5{position:absolute;background-color:transparent}.elev-button.svelte-yykqn5.svelte-yykqn5.svelte-yykqn5{background-color:#946051;border:1px solid white}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[51] = list[i];
	child_ctx[52] = list;
	child_ctx[53] = i;
	return child_ctx;
}

// (50:20) {#if i == 0}
function create_if_block_2(ctx) {
	let canvas;

	return {
		c() {
			canvas = element("canvas");
			canvas.innerHTML = ``;
			attr(canvas, "width", "100%");
			attr(canvas, "height", "100%");
			attr(canvas, "class", "svelte-yykqn5");
		},
		m(target, anchor) {
			insert(target, canvas, anchor);
			/*canvas_binding_1*/ ctx[24](canvas);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(canvas);
			}

			/*canvas_binding_1*/ ctx[24](null);
		}
	};
}

// (54:20) {#if i < 3}
function create_if_block_1(ctx) {
	let svg;
	let path0;
	let each_value = /*each_value*/ ctx[52];
	let i = /*i*/ ctx[53];
	let path1;
	const assign_path0 = () => /*path0_binding*/ ctx[25](path0, each_value, i);
	const unassign_path0 = () => /*path0_binding*/ ctx[25](null, each_value, i);
	const assign_path1 = () => /*path1_binding*/ ctx[26](path1, each_value, i);
	const unassign_path1 = () => /*path1_binding*/ ctx[26](null, each_value, i);
	const assign_svg = () => /*svg_binding*/ ctx[27](svg, each_value, i);
	const unassign_svg = () => /*svg_binding*/ ctx[27](null, each_value, i);

	return {
		c() {
			svg = svg_element("svg");
			path0 = svg_element("path");
			path1 = svg_element("path");
			attr(path0, "d", "");
			set_style(path0, "fill", "rgba(255,255,255,0.4)");
			set_style(path0, "stroke", "white");
			set_style(path0, "stroke-width", "1");
			attr(path1, "d", "");
			set_style(path1, "fill", "none");
			set_style(path1, "stroke", "magenta");
			set_style(path1, "stroke-width", "1");
			attr(svg, "preserveAspectRatio", "none");
			attr(svg, "width", "100%");
			attr(svg, "height", "100%");
			attr(svg, "class", "svelte-yykqn5");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, path0);
			assign_path0();
			append(svg, path1);
			assign_path1();
			assign_svg();
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_path0();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_path0();
			}

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_path1();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_path1();
			}

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_svg();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_svg();
			}
		},
		d(detaching) {
			if (detaching) {
				detach(svg);
			}

			unassign_path0();
			unassign_path1();
			unassign_svg();
		}
	};
}

// (17:4) {#each graphs as g, i}
function create_each_block(ctx) {
	let div9;
	let span;
	let t0;
	let b;
	let t3;
	let div2;
	let div0;
	let t6;
	let div1;
	let raw0_value = /*legends*/ ctx[2][/*i*/ ctx[53]][0] + "";
	let t7;
	let div5;
	let div3;
	let t10;
	let div4;
	let raw1_value = /*legends*/ ctx[2][/*i*/ ctx[53]][1] + "";
	let t11;
	let div8;
	let div6;
	let t14;
	let div7;
	let raw2_value = /*legends*/ ctx[2][/*i*/ ctx[53]][2] + "";
	let each_value = /*each_value*/ ctx[52];
	let i = /*i*/ ctx[53];
	let t15;
	let div15;
	let div11;
	let div10;
	let canvas;
	let t16;
	let t17;
	let t18;
	let div14;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[21](/*i*/ ctx[53], /*g*/ ctx[51], /*each_value*/ ctx[52]);
	}

	const assign_div9 = () => /*div9_binding_1*/ ctx[22](div9, each_value, i);
	const unassign_div9 = () => /*div9_binding_1*/ ctx[22](null, each_value, i);
	const assign_canvas = () => /*canvas_binding*/ ctx[23](canvas, each_value, i);
	const unassign_canvas = () => /*canvas_binding*/ ctx[23](null, each_value, i);
	let if_block0 = /*i*/ ctx[53] == 0 && create_if_block_2(ctx);
	let if_block1 = /*i*/ ctx[53] < 3 && create_if_block_1(ctx);
	const assign_div10 = () => /*div10_binding*/ ctx[28](div10, each_value, i);
	const unassign_div10 = () => /*div10_binding*/ ctx[28](null, each_value, i);
	const assign_div11 = () => /*div11_binding*/ ctx[29](div11, each_value, i);
	const unassign_div11 = () => /*div11_binding*/ ctx[29](null, each_value, i);
	const assign_div14 = () => /*div14_binding*/ ctx[30](div14, each_value, i);
	const unassign_div14 = () => /*div14_binding*/ ctx[30](null, each_value, i);
	const assign_div15 = () => /*div15_binding*/ ctx[31](div15, each_value, i);
	const unassign_div15 = () => /*div15_binding*/ ctx[31](null, each_value, i);

	return {
		c() {
			div9 = element("div");
			span = element("span");
			t0 = space();
			b = element("b");
			b.textContent = `${/*g*/ ctx[51].id[0].toUpperCase() + /*g*/ ctx[51].id.slice(1)}: `;
			t3 = space();
			div2 = element("div");
			div0 = element("div");
			div0.textContent = `${/*i*/ ctx[53] < 3 ? 'Cursor' : 'Visibility'}:`;
			t6 = space();
			div1 = element("div");
			t7 = space();
			div5 = element("div");
			div3 = element("div");
			div3.textContent = `${/*i*/ ctx[53] < 3 ? 'Flight' : 'Rain'}:`;
			t10 = space();
			div4 = element("div");
			t11 = space();
			div8 = element("div");
			div6 = element("div");
			div6.textContent = `${/*i*/ ctx[53] == 0 ? 'GS' : 'Other'}:`;
			t14 = space();
			div7 = element("div");
			t15 = space();
			div15 = element("div");
			div11 = element("div");
			div10 = element("div");
			canvas = element("canvas");
			canvas.innerHTML = ``;
			t16 = space();
			if (if_block0) if_block0.c();
			t17 = space();
			if (if_block1) if_block1.c();
			t18 = space();
			div14 = element("div");
			div14.innerHTML = `<div class="xline svelte-yykqn5"></div> <div class="yline svelte-yykqn5"></div>`;
			attr(span, "class", "toggle-section svelte-yykqn5");
			toggle_class(span, "off", /*show*/ ctx[3][/*i*/ ctx[53]]);
			attr(b, "class", "svelte-yykqn5");
			attr(div0, "class", "svelte-yykqn5");
			attr(div1, "class", "svelte-yykqn5");
			attr(div2, "class", "svelte-yykqn5");
			toggle_class(div2, "hidden", /*legends*/ ctx[2][/*i*/ ctx[53]][0] == '');
			attr(div3, "class", "svelte-yykqn5");
			attr(div4, "class", "svelte-yykqn5");
			attr(div5, "class", "svelte-yykqn5");
			toggle_class(div5, "hidden", /*legends*/ ctx[2][/*i*/ ctx[53]][1] == '');
			attr(div6, "class", "svelte-yykqn5");
			attr(div7, "class", "svelte-yykqn5");
			attr(div8, "class", "svelte-yykqn5");
			toggle_class(div8, "hidden", /*legends*/ ctx[2][/*i*/ ctx[53]][2] == '');
			attr(div9, "class", "graph-legend svelte-yykqn5");
			toggle_class(div9, "hidden", !/*airdataLoaded*/ ctx[5]);
			attr(canvas, "width", "100%");
			attr(canvas, "height", "100%");
			attr(canvas, "class", "svelte-yykqn5");
			attr(div10, "class", "graph-container svelte-yykqn5");
			attr(div11, "class", "graph-scroll-wrapper svelte-yykqn5");
			attr(div14, "class", "handle svelte-yykqn5");
			attr(div15, "class", "graph-wrapper svelte-yykqn5");
			toggle_class(div15, "hidden", /*i*/ ctx[53] > 0 && !/*airdataLoaded*/ ctx[5] || !/*show*/ ctx[3][/*i*/ ctx[53]]);
		},
		m(target, anchor) {
			insert(target, div9, anchor);
			append(div9, span);
			append(div9, t0);
			append(div9, b);
			append(div9, t3);
			append(div9, div2);
			append(div2, div0);
			append(div2, t6);
			append(div2, div1);
			div1.innerHTML = raw0_value;
			append(div9, t7);
			append(div9, div5);
			append(div5, div3);
			append(div5, t10);
			append(div5, div4);
			div4.innerHTML = raw1_value;
			append(div9, t11);
			append(div9, div8);
			append(div8, div6);
			append(div8, t14);
			append(div8, div7);
			div7.innerHTML = raw2_value;
			assign_div9();
			insert(target, t15, anchor);
			insert(target, div15, anchor);
			append(div15, div11);
			append(div11, div10);
			append(div10, canvas);
			assign_canvas();
			append(div10, t16);
			if (if_block0) if_block0.m(div10, null);
			append(div10, t17);
			if (if_block1) if_block1.m(div10, null);
			assign_div10();
			assign_div11();
			append(div15, t18);
			append(div15, div14);
			assign_div14();
			assign_div15();

			if (!mounted) {
				dispose = listen(span, "click", click_handler);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*show*/ 8) {
				toggle_class(span, "off", /*show*/ ctx[3][/*i*/ ctx[53]]);
			}

			if (dirty[0] & /*legends*/ 4 && raw0_value !== (raw0_value = /*legends*/ ctx[2][/*i*/ ctx[53]][0] + "")) div1.innerHTML = raw0_value;
			if (dirty[0] & /*legends*/ 4) {
				toggle_class(div2, "hidden", /*legends*/ ctx[2][/*i*/ ctx[53]][0] == '');
			}

			if (dirty[0] & /*legends*/ 4 && raw1_value !== (raw1_value = /*legends*/ ctx[2][/*i*/ ctx[53]][1] + "")) div4.innerHTML = raw1_value;
			if (dirty[0] & /*legends*/ 4) {
				toggle_class(div5, "hidden", /*legends*/ ctx[2][/*i*/ ctx[53]][1] == '');
			}

			if (dirty[0] & /*legends*/ 4 && raw2_value !== (raw2_value = /*legends*/ ctx[2][/*i*/ ctx[53]][2] + "")) div7.innerHTML = raw2_value;
			if (dirty[0] & /*legends*/ 4) {
				toggle_class(div8, "hidden", /*legends*/ ctx[2][/*i*/ ctx[53]][2] == '');
			}

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_div9();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_div9();
			}

			if (dirty[0] & /*airdataLoaded*/ 32) {
				toggle_class(div9, "hidden", !/*airdataLoaded*/ ctx[5]);
			}

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_canvas();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_canvas();
			}

			if (/*i*/ ctx[53] == 0) if_block0.p(ctx, dirty);

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_div10();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_div10();
			}

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_div11();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_div11();
			}

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_div14();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_div14();
			}

			if (each_value !== /*each_value*/ ctx[52] || i !== /*i*/ ctx[53]) {
				unassign_div15();
				each_value = /*each_value*/ ctx[52];
				i = /*i*/ ctx[53];
				assign_div15();
			}

			if (dirty[0] & /*airdataLoaded, show*/ 40) {
				toggle_class(div15, "hidden", /*i*/ ctx[53] > 0 && !/*airdataLoaded*/ ctx[5] || !/*show*/ ctx[3][/*i*/ ctx[53]]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div9);
				detach(t15);
				detach(div15);
			}

			unassign_div9();
			unassign_canvas();
			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			unassign_div10();
			unassign_div11();
			unassign_div14();
			unassign_div15();
			mounted = false;
			dispose();
		}
	};
}

// (141:4) {#if showExtraSettings}
function create_if_block$1(ctx) {
	let extrasettings;
	let updating_showExtraSettings;
	let current;

	function extrasettings_showExtraSettings_binding(value) {
		/*extrasettings_showExtraSettings_binding*/ ctx[41](value);
	}

	let extrasettings_props = {};

	if (/*showExtraSettings*/ ctx[6] !== void 0) {
		extrasettings_props.showExtraSettings = /*showExtraSettings*/ ctx[6];
	}

	extrasettings = new ExtraSettings({ props: extrasettings_props });
	binding_callbacks.push(() => bind(extrasettings, 'showExtraSettings', extrasettings_showExtraSettings_binding));

	return {
		c() {
			create_component(extrasettings.$$.fragment);
		},
		m(target, anchor) {
			mount_component(extrasettings, target, anchor);
			current = true;
		},
		p(ctx, dirty) {
			const extrasettings_changes = {};

			if (!updating_showExtraSettings && dirty[0] & /*showExtraSettings*/ 64) {
				updating_showExtraSettings = true;
				extrasettings_changes.showExtraSettings = /*showExtraSettings*/ ctx[6];
				add_flush_callback(() => updating_showExtraSettings = false);
			}

			extrasettings.$set(extrasettings_changes);
		},
		i(local) {
			if (current) return;
			transition_in(extrasettings.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(extrasettings.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(extrasettings, detaching);
		}
	};
}

function create_fragment$1(ctx) {
	let div18;
	let div9;
	let b;
	let t1;
	let div2;
	let div0;
	let t3;
	let div1;
	let t4;
	let div5;
	let div3;
	let t6;
	let div4;
	let t7;
	let div8;
	let div6;
	let t9;
	let div7;
	let t10;
	let t11;
	let div16;
	let div10;
	let t13;
	let div15;
	let div12;
	let div11;
	let span0;
	let t15;
	let span1;
	let t16;
	let t17;
	let t18;
	let input0;
	let t19;
	let div14;
	let div13;
	let span2;
	let t21;
	let span3;
	let t22_value = /*round*/ ctx[16](/*mppInMeter*/ ctx[14]) + "";
	let t22;
	let t23;
	let t24;
	let input1;
	let t25;
	let div17;
	let t27;
	let current;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(graphs);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	let if_block = /*showExtraSettings*/ ctx[6] && create_if_block$1(ctx);

	return {
		c() {
			div18 = element("div");
			div9 = element("div");
			b = element("b");
			b.textContent = "Altitude:";
			t1 = space();
			div2 = element("div");
			div0 = element("div");
			div0.textContent = "Cursor:";
			t3 = space();
			div1 = element("div");
			t4 = space();
			div5 = element("div");
			div3 = element("div");
			div3.textContent = "Flight:";
			t6 = space();
			div4 = element("div");
			t7 = space();
			div8 = element("div");
			div6 = element("div");
			div6.textContent = "Terrain:";
			t9 = space();
			div7 = element("div");
			t10 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t11 = space();
			div16 = element("div");
			div10 = element("div");
			div10.textContent = "≡";
			t13 = space();
			div15 = element("div");
			div12 = element("div");
			div11 = element("div");
			span0 = element("span");
			span0.textContent = "Top height:";
			t15 = space();
			span1 = element("span");
			t16 = text(/*topHeight*/ ctx[0]);
			t17 = text("ft");
			t18 = space();
			input0 = element("input");
			t19 = space();
			div14 = element("div");
			div13 = element("div");
			span2 = element("span");
			span2.textContent = "Meters/pixel:";
			t21 = space();
			span3 = element("span");
			t22 = text(t22_value);
			t23 = text("m");
			t24 = space();
			input1 = element("input");
			t25 = space();
			div17 = element("div");
			div17.textContent = "Read Wx";
			t27 = space();
			if (if_block) if_block.c();
			attr(b, "class", "svelte-yykqn5");
			attr(div0, "class", "svelte-yykqn5");
			attr(div1, "class", "svelte-yykqn5");
			attr(div2, "class", "svelte-yykqn5");
			attr(div3, "class", "svelte-yykqn5");
			attr(div4, "class", "svelte-yykqn5");
			attr(div5, "class", "svelte-yykqn5");
			attr(div6, "class", "svelte-yykqn5");
			attr(div7, "class", "svelte-yykqn5");
			attr(div8, "class", "svelte-yykqn5");
			attr(div9, "class", "top-legend svelte-yykqn5");
			set_style(div10, "font-size", "1.5em");
			set_style(div10, "margin-right", "0.5em");
			set_style(div10, "cursor", "pointer");
			attr(div10, "class", "svelte-yykqn5");
			set_style(span1, "display", "inline-block");
			set_style(span1, "width", "4em");
			attr(div11, "class", "svelte-yykqn5");
			attr(input0, "type", "range");
			attr(input0, "min", "1000");
			attr(input0, "max", "45000");
			attr(input0, "step", "100");
			attr(input0, "class", "svelte-yykqn5");
			set_style(div12, "display", "flex");
			set_style(div12, "flex-grow", "1");
			set_style(div12, "align-items", "center");
			attr(div12, "class", "svelte-yykqn5");
			set_style(span3, "display", "inline-block");
			set_style(span3, "width", "4em");
			attr(div13, "class", "svelte-yykqn5");
			attr(input1, "min", "0");
			attr(input1, "max", "100");
			attr(input1, "type", "range");
			attr(input1, "step", "1");
			attr(input1, "class", "svelte-yykqn5");
			set_style(div14, "display", "flex");
			set_style(div14, "flex-grow", "1");
			set_style(div14, "align-items", "center");
			attr(div14, "class", "svelte-yykqn5");
			set_style(div15, "flex-grow", "1");
			set_style(div15, "display", "flex");
			set_style(div15, "flex-wrap", "wrap");
			attr(div15, "class", "svelte-yykqn5");
			set_style(div16, "display", "flex");
			attr(div16, "data-ref", "settings");
			attr(div16, "class", "svelte-yykqn5");
			attr(div17, "class", "button elev-button svelte-yykqn5");
			toggle_class(div17, "hidden", /*airdataLoaded*/ ctx[5]);
			attr(div18, "data-ref", "wrapper");
			attr(div18, "class", "svelte-yykqn5");
		},
		m(target, anchor) {
			insert(target, div18, anchor);
			append(div18, div9);
			append(div9, b);
			append(div9, t1);
			append(div9, div2);
			append(div2, div0);
			append(div2, t3);
			append(div2, div1);
			/*div1_binding*/ ctx[17](div1);
			append(div9, t4);
			append(div9, div5);
			append(div5, div3);
			append(div5, t6);
			append(div5, div4);
			/*div4_binding*/ ctx[18](div4);
			append(div9, t7);
			append(div9, div8);
			append(div8, div6);
			append(div8, t9);
			append(div8, div7);
			/*div7_binding*/ ctx[19](div7);
			/*div9_binding*/ ctx[20](div9);
			append(div18, t10);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div18, null);
				}
			}

			append(div18, t11);
			append(div18, div16);
			append(div16, div10);
			append(div16, t13);
			append(div16, div15);
			append(div15, div12);
			append(div12, div11);
			append(div11, span0);
			append(div11, t15);
			append(div11, span1);
			append(span1, t16);
			append(span1, t17);
			append(div12, t18);
			append(div12, input0);
			set_input_value(input0, /*topHeight*/ ctx[0]);
			append(div15, t19);
			append(div15, div14);
			append(div14, div13);
			append(div13, span2);
			append(div13, t21);
			append(div13, span3);
			append(span3, t22);
			append(span3, t23);
			append(div14, t24);
			append(div14, input1);
			set_input_value(input1, /*mpp*/ ctx[13]);
			/*div16_binding*/ ctx[39](div16);
			append(div18, t25);
			append(div18, div17);
			/*div17_binding*/ ctx[40](div17);
			append(div18, t27);
			if (if_block) if_block.m(div18, null);
			/*div18_binding*/ ctx[42](div18);
			current = true;

			if (!mounted) {
				dispose = [
					listen(div10, "click", /*click_handler_1*/ ctx[32]),
					listen(input0, "change", /*input0_change_input_handler*/ ctx[33]),
					listen(input0, "input", /*input0_change_input_handler*/ ctx[33]),
					listen(input0, "change", /*change_handler*/ ctx[34]),
					listen(input0, "input", /*input_handler*/ ctx[35]),
					listen(input1, "change", /*input1_change_input_handler*/ ctx[36]),
					listen(input1, "input", /*input1_change_input_handler*/ ctx[36]),
					listen(input1, "change", /*change_handler_1*/ ctx[37]),
					listen(input1, "input", /*input_handler_1*/ ctx[38]),
					listen(div17, "click", fetchWxData)
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*airdataLoaded, show, windCanvas, legends*/ 32812) {
				each_value = ensure_array_like(graphs);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div18, t11);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (!current || dirty[0] & /*topHeight*/ 1) set_data(t16, /*topHeight*/ ctx[0]);

			if (dirty[0] & /*topHeight*/ 1) {
				set_input_value(input0, /*topHeight*/ ctx[0]);
			}

			if ((!current || dirty[0] & /*mppInMeter*/ 16384) && t22_value !== (t22_value = /*round*/ ctx[16](/*mppInMeter*/ ctx[14]) + "")) set_data(t22, t22_value);

			if (dirty[0] & /*mpp*/ 8192) {
				set_input_value(input1, /*mpp*/ ctx[13]);
			}

			if (!current || dirty[0] & /*airdataLoaded*/ 32) {
				toggle_class(div17, "hidden", /*airdataLoaded*/ ctx[5]);
			}

			if (/*showExtraSettings*/ ctx[6]) {
				if (if_block) {
					if_block.p(ctx, dirty);

					if (dirty[0] & /*showExtraSettings*/ 64) {
						transition_in(if_block, 1);
					}
				} else {
					if_block = create_if_block$1(ctx);
					if_block.c();
					transition_in(if_block, 1);
					if_block.m(div18, null);
				}
			} else if (if_block) {
				group_outros();

				transition_out(if_block, 1, 1, () => {
					if_block = null;
				});

				check_outros();
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div18);
			}

			/*div1_binding*/ ctx[17](null);
			/*div4_binding*/ ctx[18](null);
			/*div7_binding*/ ctx[19](null);
			/*div9_binding*/ ctx[20](null);
			destroy_each(each_blocks, detaching);
			/*div16_binding*/ ctx[39](null);
			/*div17_binding*/ ctx[40](null);
			if (if_block) if_block.d();
			/*div18_binding*/ ctx[42](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$1($$self, $$props, $$invalidate) {
	let legends = graphs.map(() => ['', '', '']);
	let show = graphs.map(g => g.show);
	const { round} = Math;
	let topHeight = settings.topHeight * 3.28084;
	let wrapper;
	let airdataLoaded;
	let showExtraSettings = false;

	let flightAlt,
		cursorAlt,
		terrainAlt,
		settingsDiv,
		topLegend,
		readWx,
		mpp,
		mppInMeter = 1000;

	let windCanvas;

	onMount(e => {
		bcast.on('infoWinResized', makeElevPathDeb);

		init$1(wrapper, rerenderGraphs, getSettingsHeight, setMppRange, windCanvas, showVal).then(() => {
			//  INIT DONE,  graphs resized, and makeElevPath done,  now place handle in appropriate pos:
			graphs.forEach(g => {
				if (g.id !== 'surface') g.handle.style.top = (settings.y || 20) + 'px'; else g.handle.style.top = '11px';

				if (settings.scrollLeft !== undefined) {
					//log(settings.scrollLeft);
					g.scrollWrapper.scrollLeft = settings.scrollLeft;

					g.scrollWrapper.program = true;
				}
			});

			if (settings.i !== undefined && settings.j !== undefined) {
				point2thumb(settings.i, settings.j);
			}
		});

		$$invalidate(5, airdataLoaded = checkIfAirdataLoaded());

		graphs.forEach(g => {
			addDrag(
				g.handle,
				(x, y) => {
					let sLeft = g.scrollWrapper.scrollLeft;
					let graphX = sLeft + x;
					$$invalidate(1, settings.x = graphX, settings);
					$$invalidate(1, settings.y = y, settings);
					let sRight = sLeft + g.scrollWrapper.offsetWidth;
					if (graphX > sRight - 10) autoScroll(x, graphX - (sRight - 10), g.scrollWrapper); else if (graphX < sLeft + 10) autoScroll(x, graphX - (sLeft + 10), g.scrollWrapper); else autoScroll(null, null, g.scrollWrapper);
					let { point } = thumb2point(graphX, true);
					updateGraphs(x, y, g, graphX, point);
				},
				(x, y) => {
					autoScroll(null, null, g.scrollWrapper);
					let shift = 0;

					if (x > g.scrollWrapper.offsetWidth) {
						shift += x - g.scrollWrapper.offsetWidth;
					} else if (x < 0) {
						shift = x;
					}

					g.scrollWrapper.scrollLeft += shift;
					g.scrollWrapper.program = true;
					x -= shift;
					updateGraphs(x, y, g);
				}
			);

			g.scrollWrapper.addEventListener('scroll', e => {
				let lft = g.scrollWrapper.scrollLeft;
				$$invalidate(1, settings.scrollLeft = lft, settings); // remember scrollLeft position,  for when reopened.

				// if the scrollLeft was set programmatically,  ignore rest
				if (g.scrollWrapper.program) {
					g.scrollWrapper.program = false;
					return;
				}

				// ONLY If scrolled by user:
				graphs.forEach(g2 => {
					// handle should not move relative to container:
					g2.handle.style.left = settings.x - lft + 'px';

					// scroll the others,  to be in sync
					if (g == g2) return;

					g2.scrollWrapper.scrollLeft = lft;
					g2.scrollWrapper.program = true;
				});
			});

			g.container.addEventListener('click', e => {
				// NB:  offsetX for graphWrapper = position inside scrollable element and not graphWrapper, rather use g.container
				if (e.target == g.handle) return;

				let { offsetX: oX, offsetY: oY } = e;
				let { point } = thumb2point(oX, true);
				updateGraphs(oX - g.scrollWrapper.scrollLeft, oY, g, oX, point);
			});
		});
	});

	onDestroy(() => {
		bcast.off('infoWinResized', makeElevPathDeb);
		console.log('ELEV destroyed');
	});

	/** only triggers rerendering of graphs by setting airdataLoaded */
	function rerenderGraphs(_loaded) {
		$$invalidate(5, airdataLoaded = _loaded);
	}

	let makeElevPathDeb = debounce(o => makeElevPath(null, false), 300);

	async function getSettingsHeight(obj) {
		return new Promise((res, rej) => {
				setTimeout(
					() => {
						let hght = parseInt(getComputedStyle(topLegend).height) || 0;

						//log('top legend', hght, getComputedStyle(topLegend).height);
						graphs.forEach(g => {
							//log(g.id, g.graphLegend.offsetHeight, getComputedStyle(g.graphLegend).height);
							hght += parseInt(getComputedStyle(g.graphLegend).height) || 0;
						});

						//log('settingsDiv', settingsDiv.offsetHeight, getComputedStyle(settingsDiv).height);
						hght += parseInt(getComputedStyle(settingsDiv).height) || 0;

						//log('readWx', readWx.offsetHeight, getComputedStyle(readWx).height);
						hght += parseInt(getComputedStyle(readWx).height) || 0;

						//log('surface', graphs[3].show ? 30 : 0);
						hght += graphs[3].show ? 30 : 0;

						res(hght);
					},
					10
				);
			}).then(h => {
			let n = graphs.reduce((a, g, i) => a += g.show && i < graphs.length - 1 ? 1 : 0, 0);
			if (n == 0) n = 1; // otherwise inifitily large
			let setH = h + 120;
			$$invalidate(1, settings.graphHeight = round((obj.height - setH) / n), settings);
		});
	}

	/** @param: point refers to the data point in fp */
	function showVal(g, val, y, point) {
		$$invalidate(7, flightAlt.innerHTML = round(point.altit * 3.28084) + 'ft', flightAlt);
		$$invalidate(9, terrainAlt.innerHTML = round(point.elev * 3.28084) + 'ft', terrainAlt);
		$$invalidate(8, cursorAlt.innerHTML = round(getYHeight(y) * 3.28084) + 'ft', cursorAlt);
		if (!airdataLoaded) return;
		let txt1 = '', txt2 = '', txt3 = '';

		if (g.id == 'wind') {
			let metric = store.get('metric_wind');
			let f = metrics.wind.conv[metric].conversion;
			txt1 = `${round(f(val.wind) * 10) / 10}${metric},  ${(round(val.dirto) + 180) % 360}&deg`;
			txt2 = `${round(f(point.wind.wind) * 10) / 10}${metric}, ${round(point.wind.dir)}&deg`;
			txt3 = `${round(f(point.gspd) * 10 / 10)}${metric}`;
		} else if (g.id == 'temp') {
			txt1 = `${round(val - 273.15)}deg C`;
			txt2 = `${round(point.temp - 273.15)}deg C`;
		} else if (g.id == 'humidity') {
			txt1 = `${val == null
			? 'No data'
			: round(
					val
				) + '%'}`;

			txt2 = `${round(point.rh)}%`;
		} else if (g.id == 'surface') {
			let metric = store.get('metric_visibilityNoRules');
			let f = metrics.visibility.conv[metric].conversion;
			txt1 = round(f(val.vis) * 10) / 10 + metric;
			metric = store.get('metric_rain');
			f = metrics.rain.conv[metric].conversion;
			txt2 = round(f(val.precip) * 10) / 10 + metric;
		}

		let ix = graphs.findIndex(e => e == g);
		$$invalidate(2, legends[ix] = [txt1, txt2, txt3], legends);
	}

	function updateGraphs(x, y, fromGraph, gX, point) {
		$$invalidate(1, settings.y = y, settings);

		graphs.forEach(g => {
			g.handle.style.left = x + 'px';
			if (fromGraph.id !== 'surface') g.handle.style.top = (g.id == 'surface' ? 11 : y) + 'px';

			if (gX !== undefined) {
				showVal(g, thumbVal(gX, y, g.id), y, point);
			}
		});
	}

	function setMppRange(_mpp) {
		$$invalidate(13, mpp = 100 - 100 * (_mpp - settings.mppMin) / (settings.mppMax - settings.mppMin));
		$$invalidate(14, mppInMeter = settings.mppMax - mpp / 100 * (settings.mppMax - settings.mppMin));
		$$invalidate(1, settings.mpp = mppInMeter, settings);
	} //log('mpp', mpp);

	function div1_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cursorAlt = $$value;
			$$invalidate(8, cursorAlt);
		});
	}

	function div4_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			flightAlt = $$value;
			$$invalidate(7, flightAlt);
		});
	}

	function div7_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			terrainAlt = $$value;
			$$invalidate(9, terrainAlt);
		});
	}

	function div9_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			topLegend = $$value;
			$$invalidate(11, topLegend);
		});
	}

	const click_handler = (i, g, each_value) => {
		$$invalidate(3, show[i] = !show[i], show);
		each_value[i].show = show[i];
		makeElevPath();
	};

	function div9_binding_1($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].graphLegend = $$value;
		});
	}

	function canvas_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].canvas = $$value;
		});
	}

	function canvas_binding_1($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			windCanvas = $$value;
			$$invalidate(15, windCanvas);
		});
	}

	function path0_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].elevpth = $$value;
		});
	}

	function path1_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].flightpth = $$value;
		});
	}

	function svg_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].svg = $$value;
		});
	}

	function div10_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].container = $$value;
		});
	}

	function div11_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].scrollWrapper = $$value;
		});
	}

	function div14_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].handle = $$value;
		});
	}

	function div15_binding($$value, each_value, i) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			each_value[i].graphWrapper = $$value;
		});
	}

	const click_handler_1 = () => $$invalidate(6, showExtraSettings = !showExtraSettings);

	function input0_change_input_handler() {
		topHeight = to_number(this.value);
		$$invalidate(0, topHeight);
	}

	const change_handler = e => {
		makeElevPath();
	};

	const input_handler = e => {
		makeElevPath(null, true);
	};

	function input1_change_input_handler() {
		mpp = to_number(this.value);
		$$invalidate(13, mpp);
	}

	const change_handler_1 = e => {
		makeElevPath();
	};

	const input_handler_1 = e => {
		$$invalidate(14, mppInMeter = settings.mppMax - mpp / 100 * (settings.mppMax - settings.mppMin));
		$$invalidate(1, settings.mpp = mppInMeter, settings);
		makeElevPath(null, true);
	};

	function div16_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			settingsDiv = $$value;
			$$invalidate(10, settingsDiv);
		});
	}

	function div17_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			readWx = $$value;
			$$invalidate(12, readWx);
		});
	}

	function extrasettings_showExtraSettings_binding(value) {
		showExtraSettings = value;
		$$invalidate(6, showExtraSettings);
	}

	function div18_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			wrapper = $$value;
			$$invalidate(4, wrapper);
		});
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*topHeight*/ 1) {
			$$invalidate(1, settings.topHeight = topHeight / 3.28084, settings);
		}
	};

	return [
		topHeight,
		settings,
		legends,
		show,
		wrapper,
		airdataLoaded,
		showExtraSettings,
		flightAlt,
		cursorAlt,
		terrainAlt,
		settingsDiv,
		topLegend,
		readWx,
		mpp,
		mppInMeter,
		windCanvas,
		round,
		div1_binding,
		div4_binding,
		div7_binding,
		div9_binding,
		click_handler,
		div9_binding_1,
		canvas_binding,
		canvas_binding_1,
		path0_binding,
		path1_binding,
		svg_binding,
		div10_binding,
		div11_binding,
		div14_binding,
		div15_binding,
		click_handler_1,
		input0_change_input_handler,
		change_handler,
		input_handler,
		input1_change_input_handler,
		change_handler_1,
		input_handler_1,
		div16_binding,
		div17_binding,
		extrasettings_showExtraSettings_binding,
		div18_binding
	];
}

class ElevMap extends SvelteComponent {
	constructor(options) {
		super();
		init$2(this, options, instance$1, create_fragment$1, safe_not_equal, {}, add_css$1, [-1, -1]);
	}
}

/* src/fp.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1mn1m8g", ".add-scroll-bar.svelte-1mn1m8g.svelte-1mn1m8g{overflow-y:scroll}.add-scroll-bar.svelte-1mn1m8g.svelte-1mn1m8g::-webkit-scrollbar{width:8px;height:8px}.add-scroll-bar.svelte-1mn1m8g.svelte-1mn1m8g::-webkit-scrollbar-thumb{background:rgba(128, 128, 128, 0.5)}.add-scroll-bar.svelte-1mn1m8g.svelte-1mn1m8g::-webkit-scrollbar-track{background:0 0}#windy-plugin-fp-info.svelte-1mn1m8g.svelte-1mn1m8g{box-sizing:border-box;position:fixed;top:8px;bottom:150px;left:8px;border-radius:10px;padding:5px 0px 4px 2px;width:450px;max-height:100vh;line-height:1;font-size:13px;transition:max-height 0.5s ease-out}#windy-plugin-fp-info.svelte-1mn1m8g .closing-x.svelte-1mn1m8g{display:block;top:-10px;right:-15px;margin:5px;font-size:30px}#windy-plugin-fp-info.svelte-1mn1m8g .corner-handle.svelte-1mn1m8g{box-sizing:border-box;position:absolute;top:100%;left:100%;z-index:10;margin-top:-23px;margin-left:-23px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-fp-info.svelte-1mn1m8g .corner-handle.svelte-1mn1m8g::before{box-sizing:border-box;position:absolute;top:5px;left:5px;border-right:5px solid rgba(230, 230, 230, 0.5);border-bottom:5px solid rgba(230, 230, 230, 0.5);border-bottom-right-radius:10px;width:20px;height:20px;background-color:transparent;content:' '}#windy-plugin-fp-info.svelte-1mn1m8g .corner-handle-top.svelte-1mn1m8g{box-sizing:border-box;position:absolute;top:0%;left:0%;z-index:10;margin-top:-17px;margin-left:-17px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-fp-info.svelte-1mn1m8g .corner-handle-top.svelte-1mn1m8g::before{box-sizing:border-box;position:absolute;right:5px;bottom:5px;border-top:5px solid rgba(230, 230, 230, 0.5);border-top-left-radius:10px;border-left:5px solid rgba(230, 230, 230, 0.5);width:20px;height:20px;background-color:transparent;content:' '}.embed-window.svelte-1mn1m8g .checkbox.svelte-1mn1m8g{position:relative;top:0.1em}.embed-window.svelte-1mn1m8g .checkbox.svelte-1mn1m8g::before{margin-right:0px}.embed-window.svelte-1mn1m8g [data-ref='messageDiv'].svelte-1mn1m8g{margin-top:3px;font-size:0.8em}.embed-window.svelte-1mn1m8g .hidden.svelte-1mn1m8g{display:none}#windy-plugin-fp-info.svelte-1mn1m8g .closing-x.svelte-1mn1m8g{box-shadow:0px 0px 5px black !important}.embed-window.svelte-1mn1m8g .checkbox.svelte-1mn1m8g::before{margin-right:0px}.embed-window.svelte-1mn1m8g [data-ref=\"start-button-cont\"].svelte-1mn1m8g{display:inline-flex;position:relative;padding:0px;width:calc(100% - 30px);overflow:hidden;vertical-align:top;pointer-events:auto}.embed-window.svelte-1mn1m8g [data-ref=\"start-button-cont\"] .plugin-button.svelte-1mn1m8g{width:auto;flex:1;margin:0px 1px}.embed-window.svelte-1mn1m8g [data-ref=\"messageDiv\"].svelte-1mn1m8g{margin-top:3px;font-size:0.8em}.embed-window.svelte-1mn1m8g .hidden.svelte-1mn1m8g{display:none}");
}

// (291:20) {#if showElevMap}
function create_if_block(ctx) {
	let elevmap;
	let current;
	elevmap = new ElevMap({});

	return {
		c() {
			create_component(elevmap.$$.fragment);
		},
		m(target, anchor) {
			mount_component(elevmap, target, anchor);
			current = true;
		},
		i(local) {
			if (current) return;
			transition_in(elevmap.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(elevmap.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			destroy_component(elevmap, detaching);
		}
	};
}

function create_fragment(ctx) {
	let div5;
	let span0;
	let t0;
	let t1;
	let div3;
	let div0;
	let t3;
	let div1;
	let t5;
	let div2;
	let t7;
	let div4;
	let t8;
	let div63;
	let div6;
	let t9;
	let div7;
	let t10;
	let div8;
	let t11;
	let div62;
	let div13;
	let t19;
	let div61;
	let div28;
	let t51;
	let div29;
	let t52;
	let div56;
	let t91;
	let div58;
	let div57;
	let t92;
	let br7;
	let br8;
	let t93;
	let br9;
	let br10;
	let t94;
	let i;
	let t96;
	let u;
	let t98;
	let div60;
	let div59;
	let t99;
	let footer;
	let current;
	let mounted;
	let dispose;
	let if_block = /*showElevMap*/ ctx[4] && create_if_block();

	footer = new Footer({
			props: { onFooterClick: /*onFooter*/ ctx[8] }
		});

	return {
		c() {
			div5 = element("div");
			span0 = element("span");
			t0 = text(" ");
			t1 = space();
			div3 = element("div");
			div0 = element("div");
			div0.textContent = "Open Plan";
			t3 = space();
			div1 = element("div");
			div1.textContent = "Read Wx";
			t5 = space();
			div2 = element("div");
			div2.textContent = "Allow Drag";
			t7 = space();
			div4 = element("div");
			t8 = space();
			div63 = element("div");
			div6 = element("div");
			t9 = space();
			div7 = element("div");
			t10 = space();
			div8 = element("div");
			t11 = space();
			div62 = element("div");
			div13 = element("div");
			div13.innerHTML = `<div class="dhb dhb-active" data-tab="0">Flight Plan</div> <div class="dhb" data-tab="1">Settings</div> <div class="dhb" data-tab="2">Airspaces</div> <div class="dhb" data-tab="3">Elev</div>`;
			t19 = space();
			div61 = element("div");
			div28 = element("div");
			div28.innerHTML = `<div data-ref="pg1-head" class="plugin-content shift-top adj-bg" style="position:relative; flex-shrink:0; flex-grow:0; top_:28px; height_:36px; overflow-y:hidden; font-weight:bold; "><div style="display:inline-block; vertical-align:top; width:112px"><span class="checkbox" data-ref="selectAll" style="vertical-align:top;"></span><span id="wp-h" class="fp-cell" style="width:6px;"> </span><span id="wpnm-h" class="fp-cell" style="vertical-align:top;">Waypoint</span></div> <div style="position:relative; display:inline-block; margin:0px; width:calc(100% - 120px);"><span class="fp-cell cell-w2">Alt (<span data-ref="altH" class="cell-small"></span>)</span><span class="fp-cell cell-w2"></span><span class="fp-cell cell-w">AS <span style="font-size:9px">(<span data-ref="spdH"></span>)</span></span><span class="fp-cell cell-w">Dist</span><span id="ete-h" class="fp-cell cell-w">ETE</span><span id="time-h" class="fp-cell cell-w">Time <span data-ref="zuluH" class="cell-small"></span></span><span id="date-h" class="fp-cell cell-w">Date</span><br/><span id="elev-h" class="fp-cell cell-w2">Elev mx</span><span class="fp-cell cell-w2"></span><span id="gspd-h" class="fp-cell cell-w">G Spd</span><span id="empty" class="fp-cell cell-w">(<span data-ref="distH"></span>)</span><span id="etec-h" class="fp-cell cell-w">ETE cor</span><span id="timec-h" class="fp-cell cell-w">Time cor</span><span id="eta-h" class="fp-cell cell-w"></span></div></div> <div data-ref="pg1" data-page="0" class="add-scroll-bar plugin-content shift-top noselect adj-bg svelte-1mn1m8g" style="flex-grow:1; position:relative; overflow-y:scroll; "><div data-ref="fpTableContent"></div></div> <div data-ref="pg1Total" data-page="0" class="plugin-content adj-bg" style="position:relative; top_:calc(100% - 205px); overflow-y:hidden; bottom_:170px; font-weight:bold; "><div class="fp-cell" style="display:inline-block; vertical-align:top; width:112px">Totals:</div> <div style="position:relative; display:inline-block; margin:0px; width:calc(100% - 120px); vertical-align:top;"><span data-ref="elevT" class="fp-cell cell-w" style="vertical-align:top;"></span><span data-ref="spdT" class="fp-cell cell-w" style="vertical-align:top;"></span><span data-ref="distT" class="fp-cell cell-w" style="vertical-align:top;"></span><span data-ref="eteT" class="fp-cell cell-w" style="vertical-align:top;"></span><span data-ref="etecorT" class="fp-cell cell-w" style="white-space:nowrap; overflow:visible; vertical-align:top;"></span><span class="fp-cell cell-w"></span></div></div> <div data-ref="pg2" data-page="0" class="plugin-content noselect adj-bg" style="position:relative; flex-shrink:0; flex-grow:0; top_:calc(100% - 170px); bottom_:77px; overflow-y:hidden;"></div> <div data-ref="pg3" data-page="0" class="plugin-content plugin-content-transparent" style="display: flex; position:relative; flex-shrink:0; flex-grow:0; top_:calc(100% - 77px); bottom_:52px;"></div> <div data-ref="pg4" data-page="0" class="plugin-content plugin-content-transparent" style="display: flex;position:relative; flex-shrink:0; flex-grow:0; top_:calc(100% - 52px); bottom_:27px;"><div onclick="document.getElementById(&#39;load-fp&#39;).click()" class="plugin-button plugin-button-inside button3 button-active adj-bg" style="display:inline-block" id="ghost-load-div">Load flightplan</div> <div class="plugin-button plugin-button-inside button3 button-active adj-bg" style="display:inline-block" id="save-fp">Save .gpx</div> <div class="plugin-button plugin-button-inside button3 button-active adj-bg" style="display:inline-block" id="load-fp-example">Example</div> <input id="load-fp" style="display:none" type="file"/></div>`;
			t51 = space();
			div29 = element("div");
			t52 = space();
			div56 = element("div");
			div56.innerHTML = `<div data-ref="settings" class="no-select adj-bg plugin-content add-scroll-bar svelte-1mn1m8g" style="padding:5px; overflow-y:scroll"><div style="font-size:14px; font-weight:bold;">Select information to be shown and set alert values:</div> <br/> <div data-ref="selectOL"></div> <br/> <div style="font-size:14px; font-weight:bold;">Opacities:</div> <br/> <div data-ref="opacityRanges"></div> <div data-ref="settingsZuluTime" class="settings-options"></div> <br/> <div data-ref="settingsTheme" class="settings-options">Switch to light theme</div> <div><div class="settings-options">Speed range:</div> <div style="display:inline-block;" data-ref="speedType"><div class="altitude-button" data-do="set,Fast">Fast</div> <div class="altitude-button" data-do="set,Medium">Medium</div> <div class="altitude-button" data-do="set,Slow">Slow</div></div></div> <div><div class="settings-options">Altitude range:</div> <div style="display:inline-block" data-ref="altType"><div class="altitude-button" data-do="set,High">High (to FL500)</div> <div class="altitude-button" data-do="set,Low">Low (to FL200)</div></div></div> <div><div class="settings-options">Timezones</div> <div style="display:inline-block" data-ref="showTzs"><div class="altitude-button" data-do="set,Show">Show</div> <div class="altitude-button" data-do="set,Hide">Hide</div></div></div> <div id="setting-message" style="margin-top:10px; font-size:11px">Settings will be stored in your browser as localStorage.<br/> <br/> <div style="font-weight:bold; margin-bottom:4px; cursor:pointer;" onclick="let e=this.nextElementSibling; e.style.display=e.style.display==&#39;block&#39;?&#39;none&#39;:&#39;block&#39;;">About this plugin</div> <div data-ref="readme" style="line-height:1.4; display:none"></div></div></div>`;
			t91 = space();
			div58 = element("div");
			div57 = element("div");
			t92 = text("TODO");
			br7 = element("br");
			br8 = element("br");
			t93 = text(" I plan to include the airspaces in this plugin.");
			br9 = element("br");
			br10 = element("br");
			t94 = text("\n                    You can use the ");
			i = element("i");
			i.textContent = "airspaces plugin";
			t96 = text(" by loading it from the\n                    ");
			u = element("u");
			u.textContent = "plugin gallery.";
			t98 = space();
			div60 = element("div");
			div59 = element("div");
			if (if_block) if_block.c();
			t99 = space();
			create_component(footer.$$.fragment);
			attr(span0, "class", "checkbox svelte-1mn1m8g");
			attr(span0, "data-tooltip", `Picker focuses on the ${/*title*/ ctx[5]} plugin.`);
			toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[0].isFocused);
			attr(div0, "data-ref", "start-fp-plugin-button");
			attr(div0, "class", "plugin-button svelte-1mn1m8g");
			attr(div1, "data-ref", "start-IP");
			attr(div1, "class", "plugin-button svelte-1mn1m8g");
			attr(div2, "data-ref", "allow-drag");
			attr(div2, "class", "plugin-button svelte-1mn1m8g");
			attr(div3, "data-ref", "start-button-cont");
			attr(div3, "class", "noselect svelte-1mn1m8g");
			attr(div4, "data-ref", "messageDiv");
			attr(div4, "class", "hidden svelte-1mn1m8g");
			attr(div5, "class", "embed-window svelte-1mn1m8g");
			attr(div6, "class", "closing-x svelte-1mn1m8g");
			attr(div7, "data-ref", "cornerHandle");
			attr(div7, "class", "corner-handle svelte-1mn1m8g");
			attr(div8, "data-ref", "cornerHandleTop");
			attr(div8, "class", "corner-handle-top svelte-1mn1m8g");
			attr(div13, "class", "desk-header plugin-content plugin-content-transparent");
			set_style(div13, "display", "flex");
			set_style(div13, "flex", "0 0 auto");
			attr(div28, "data-ref", "page0");
			attr(div28, "class", "page");
			set_style(div28, "display", "flex");
			set_style(div28, "flex-direction", "column");
			set_style(div28, "justify-content", "flex-end");
			attr(div29, "data-ref", "bottomPage");
			attr(div29, "data-page", "0");
			attr(div29, "class", "plugin-content plugin-content-transparent");
			set_style(div29, "top", "calc(100% - 27px)");
			set_style(div29, "bottom", "2px");
			attr(div56, "data-ref", "page1");
			attr(div56, "class", "page");
			set_style(div56, "display", "none");
			set_style(u, "cursor", "pointer");
			attr(div57, "id", "aipdiv-container");
			attr(div57, "class", "plugin-content shift-top no-select adj-bg");
			set_style(div57, "overflow-y", "hidden");
			attr(div58, "data-ref", "page2");
			attr(div58, "class", "page add-scroll-bar svelte-1mn1m8g");
			set_style(div58, "display", "none");
			attr(div59, "class", "plugin-content shift-top no-select adj-bg");
			set_style(div59, "overflow-y", "hidden");
			attr(div60, "data-ref", "page3");
			attr(div60, "class", "page");
			set_style(div60, "display", "none");
			attr(div61, "class", "content");
			attr(div62, "data-ref", "main");
			attr(div63, "id", `${/*name*/ ctx[6]}-info`);
			attr(div63, "class", "bg-transparent dark-content adj-bg svelte-1mn1m8g");
		},
		m(target, anchor) {
			insert(target, div5, anchor);
			append(div5, span0);
			append(span0, t0);
			append(div5, t1);
			append(div5, div3);
			append(div3, div0);
			append(div3, t3);
			append(div3, div1);
			append(div3, t5);
			append(div3, div2);
			append(div5, t7);
			append(div5, div4);
			insert(target, t8, anchor);
			insert(target, div63, anchor);
			append(div63, div6);
			append(div63, t9);
			append(div63, div7);
			/*div7_binding*/ ctx[12](div7);
			append(div63, t10);
			append(div63, div8);
			/*div8_binding*/ ctx[13](div8);
			append(div63, t11);
			append(div63, div62);
			append(div62, div13);
			append(div62, t19);
			append(div62, div61);
			append(div61, div28);
			append(div61, t51);
			append(div61, div29);
			append(div61, t52);
			append(div61, div56);
			append(div61, t91);
			append(div61, div58);
			append(div58, div57);
			append(div57, t92);
			append(div57, br7);
			append(div57, br8);
			append(div57, t93);
			append(div57, br9);
			append(div57, br10);
			append(div57, t94);
			append(div57, i);
			append(div57, t96);
			append(div57, u);
			append(div61, t98);
			append(div61, div60);
			append(div60, div59);
			if (if_block) if_block.m(div59, null);
			append(div62, t99);
			mount_component(footer, div62, null);
			/*div63_binding*/ ctx[16](div63);
			current = true;

			if (!mounted) {
				dispose = [
					listen(span0, "click", /*focus*/ ctx[7]),
					listen(div0, "click", /*click_handler*/ ctx[10]),
					listen(div6, "click", /*click_handler_1*/ ctx[11]),
					listen(div13, "click", /*click_handler_2*/ ctx[14]),
					listen(u, "click", /*click_handler_3*/ ctx[15])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (!current || dirty & /*thisPlugin*/ 1) {
				toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[0].isFocused);
			}

			if (/*showElevMap*/ ctx[4]) {
				if (if_block) {
					if (dirty & /*showElevMap*/ 16) {
						transition_in(if_block, 1);
					}
				} else {
					if_block = create_if_block();
					if_block.c();
					transition_in(if_block, 1);
					if_block.m(div59, null);
				}
			} else if (if_block) {
				group_outros();

				transition_out(if_block, 1, 1, () => {
					if_block = null;
				});

				check_outros();
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block);
			transition_in(footer.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(if_block);
			transition_out(footer.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div5);
				detach(t8);
				detach(div63);
			}

			/*div7_binding*/ ctx[12](null);
			/*div8_binding*/ ctx[13](null);
			if (if_block) if_block.d();
			destroy_component(footer);
			/*div63_binding*/ ctx[16](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	const { log } = console;
	const { title, name } = config;
	const thisPlugin = plugins[name];
	let node;
	let mainDiv;
	let cornerHandle, cornerHandleTop;
	let closeButtonClicked;
	let marker;
	let showElevMap = false;

	function focus() {
		for (let p in plugins) {
			if (p.includes('windy-plugin') && p !== name && plugins[p].defocus) {
				plugins[p].defocus();
			}
		}

		$$invalidate(0, thisPlugin.isFocused = true, thisPlugin);
		marker = getPickerMarker();

		// marker?.addRightPlugin(name);  //not using right 
		marker?.addLeftPlugin(name);

		if (marker?.getParams()) {
			marker.openMarker(marker.getParams());
		}
	}

	function defocus() {
		$$invalidate(0, thisPlugin.isFocused = false, thisPlugin);
	}

	const onFooter = open => {
		if (open) log('Footer open'); else log('footer closed');
	};

	onMount(() => {
		init(thisPlugin);
		node = document.getElementById('plugin-' + thisPlugin.ident);
		if (isMobileOrTablet) node.style.pointerEvents = 'initial';
		const wrapDiv = getWrapDiv();
		wrapDiv.appendChild(mainDiv);
		makeBottomRightHandle(cornerHandle, mainDiv);
		makeTopLeftHandle(cornerHandleTop, mainDiv);

		//// this should not be needed later
		node.querySelector(':scope > .closing-x').addEventListener('click', () => closeButtonClicked = true);

		//// should also not be needed later,  fix for tablet
		// change embed to small if tablet
		embedForTablet(thisPlugin);

		//
		focus();

		$$invalidate(0, thisPlugin.focus = focus, thisPlugin);
		$$invalidate(0, thisPlugin.defocus = defocus, thisPlugin);
	});

	const onopen = _params => {
		
	};

	onDestroy(() => {
		mainDiv.remove();
		document.body.classList.remove(`on${name}-info`);

		//// this should not be needed later,   whole plugin can then be moved into svelte,  open() requires an object
		if (!closeButtonClicked) setTimeout(() => thisPlugin.open({})); else closeCompletely();
	}); ////

	const click_handler = () => {
		showInfo(name);
		focus(); // not sure,  but seems to make sense intuitively
	};

	const click_handler_1 = () => {
		document.body.classList.remove(`on${name}-info`);
	};

	function div7_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandle = $$value;
			$$invalidate(2, cornerHandle);
		});
	}

	function div8_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandleTop = $$value;
			$$invalidate(3, cornerHandleTop);
		});
	}

	const click_handler_2 = e => $$invalidate(4, showElevMap = e.target.dataset.tab == 3);
	const click_handler_3 = () => bcast.fire('rqstOpen', 'external-plugins');

	function div63_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			mainDiv = $$value;
			$$invalidate(1, mainDiv);
		});
	}

	return [
		thisPlugin,
		mainDiv,
		cornerHandle,
		cornerHandleTop,
		showElevMap,
		title,
		name,
		focus,
		onFooter,
		onopen,
		click_handler,
		click_handler_1,
		div7_binding,
		div8_binding,
		click_handler_2,
		click_handler_3,
		div63_binding
	];
}

class Fp extends SvelteComponent {
	constructor(options) {
		super();
		init$2(this, options, instance, create_fragment, safe_not_equal, { onopen: 9 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[9];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Fp as default };
//# sourceMappingURL=plugin.js.map
