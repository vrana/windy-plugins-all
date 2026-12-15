const __pluginConfig =  {
  "name": "windy-plugin-day-night",
  "version": "0.0.19",
  "icon": "🌅",
  "title": "Day Night",
  "description": "Display different terminator lines, and shows the times in the picker.<br>The plugin can be opened with <u>www.windy.com/plugin/day-night/lat/lon/yyyy-mm-ddThh:mm</u>",
  "author": "Rittels",
  "repository": "https://www.github.com/rittels-windy-plugins/windy-plugin-day-night",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "listenToSingleclick": true,
  "routerPath": "/day-night/:lat?/:lon?/:time?",
  "addToContextmenu": true,
  "built": 1795680821304,
  "builtReadable": "2026-11-26T08:13:41.304Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import plugins from '@windy/plugins';
const plugins = W.plugins;

// transformCode: import { map as map$1 } from '@windy/map';
const { map: map$1 } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import rs, { isTablet, target, isMobileOrTablet } from '@windy/rootScope';
const rs = W.rootScope;
const { isTablet, target, isMobileOrTablet } = W.rootScope;

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import _, { $ as $$1, throttle, debounce, normalizeLatLon, copy2clipboard } from '@windy/utils';
const _ = W.utils;
const { $: $$1, throttle, debounce, normalizeLatLon, copy2clipboard } = W.utils;

// transformCode (empty import): import '@windy/http';
// transformCode: import { emitter } from '@windy/picker';
const { emitter } = W.picker;

// transformCode: import loc from '@windy/location';
const loc = W.location;

// transformCode: import * as singleclick from '@windy/singleclick';
const singleclick = W.singleclick;

// transformCode: import geo from '@windy/geolocation';
const geo = W.geolocation;

// transformCode: import { t } from '@windy/trans';
const { t } = W.trans;

// transformCode: import { getLatLonInterpolator } from '@windy/interpolator';
const { getLatLonInterpolator } = W.interpolator;

// transformCode: import overlays from '@windy/overlays';
const overlays = W.overlays;

// transformCode: import * as format from '@windy/format';
const format = W.format;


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
				update$2(component.$$);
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
function update$2($$) {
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
    name: 'windy-plugin-day-night',
    version: '0.0.19',
    title: 'Day Night',
    author: 'Rittels',
    routerPath: '/day-night/:lat?/:lon?/:time?'};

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
function create_if_block(ctx) {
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
	let if_block4 = /*infoWinWidth*/ ctx[3] > 285 && create_if_block();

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
					if_block4 = create_if_block();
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

/*
 (c) 2011-2015, Vladimir Agafonkin
 SunCalc is a JavaScript library for calculating sun/moon position and light phases.
 https://github.com/mourner/suncalc
*/


// shortcuts for easier to read formulas

var PI$3 = Math.PI,
    sin$2 = Math.sin,
    cos$2 = Math.cos,
    tan = Math.tan,
    asin$2 = Math.asin,
    atan = Math.atan2,
    acos = Math.acos,
    rad = PI$3 / 180;

// sun calculations are based on http://aa.quae.nl/en/reken/zonpositie.html formulas

// date/time constants and conversions

var dayMs$2 = 1000 * 60 * 60 * 24,
    J1970 = 2440588,
    J2000 = 2451545;

function toJulian(date) {
    return date.valueOf() / dayMs$2 - 0.5 + J1970;
}
function fromJulian(j) {
    return new Date((j + 0.5 - J1970) * dayMs$2);
}
function toDays(date) {
    return toJulian(date) - J2000;
}

// general calculations for position

var e = rad * 23.4397; // obliquity of the Earth

function rightAscension(l, b) {
    return atan(sin$2(l) * cos$2(e) - tan(b) * sin$2(e), cos$2(l));
}
function declination(l, b) {
    return asin$2(sin$2(b) * cos$2(e) + cos$2(b) * sin$2(e) * sin$2(l));
}

function azimuth(H, phi, dec) {
    return atan(sin$2(H), cos$2(H) * sin$2(phi) - tan(dec) * cos$2(phi));
}
function altitude(H, phi, dec) {
    return asin$2(sin$2(phi) * sin$2(dec) + cos$2(phi) * cos$2(dec) * cos$2(H));
}

function siderealTime(d, lw) {
    return rad * (280.16 + 360.9856235 * d) - lw;
}

function astroRefraction(h) {
    if (h < 0)
        // the following formula works for positive altitudes only.
        h = 0; // if h = -0.08901179 a div/0 would occur.

    // formula 16.4 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.
    // 1.02 / tan(h + 10.26 / (h + 5.10)) h in degrees, result in arc minutes -> converted to rad:
    return 0.0002967 / Math.tan(h + 0.00312536 / (h + 0.08901179));
}

// general sun calculations

function solarMeanAnomaly(d) {
    return rad * (357.5291 + 0.98560028 * d);
}

function eclipticLongitude(M) {
    var C = rad * (1.9148 * sin$2(M) + 0.02 * sin$2(2 * M) + 0.0003 * sin$2(3 * M)), // equation of center
        P = rad * 102.9372; // perihelion of the Earth

    return M + C + P + PI$3;
}

function sunCoords(d) {
    var M = solarMeanAnomaly(d),
        L = eclipticLongitude(M);

    return {
        dec: declination(L, 0),
        ra: rightAscension(L, 0),
    };
}

// my extra functions:

function wrapLng(lng) {
    return ((((lng + 180) % 360) + 360) % 360) - 180;
}

var SunCalc = {};

// calculates sun position for a given date and latitude/longitude

SunCalc.getPosition = function (date, lat, lng) {
    var lw = rad * -lng,
        phi = rad * lat,
        d = toDays(date),
        c = sunCoords(d),
        H = siderealTime(d, lw) - c.ra;

    let gmst = siderealTime(d, 0);

    return {
        azimuth: azimuth(H, phi, c.dec),
        altitude: altitude(H, phi, c.dec),
        subSolarPoint: {
            lat: c.dec / rad,
            lng: wrapLng((c.ra - gmst) / rad),
        },
    };
};

// sun times configuration (angle, morning name, evening name)

var times = (SunCalc.times = [
    [6, 'goldenHourEnd', 'goldenHour'],
    [-0.3, 'sunriseEnd', 'sunsetStart'],
    [-0.833, 'sunrise', 'sunset'],
    [-6, 'dawn', 'dusk'],
    [-12, 'nauticalDawn', 'nauticalDusk'],
    [-18, 'nightEnd', 'night'],
]);

// adds a custom time to the times config

SunCalc.addTime = function (angle, riseName, setName) {
    times.push([angle, riseName, setName]);
};

// calculations for sun times

var J0 = 0.0009;

function julianCycle(d, lw) {
    return Math.round(d - J0 - lw / (2 * PI$3));
}

function approxTransit(Ht, lw, n) {
    return J0 + (Ht + lw) / (2 * PI$3) + n;
}
function solarTransitJ(ds, M, L) {
    return J2000 + ds + 0.0053 * sin$2(M) - 0.0069 * sin$2(2 * L);
}

function hourAngle(h, phi, d) {
    var hh = ((sin$2(h) - sin$2(phi) * sin$2(d)) / (cos$2(phi) * cos$2(d)));
    if (hh > -1 && hh < 1) return acos((sin$2(h) - sin$2(phi) * sin$2(d)) / (cos$2(phi) * cos$2(d)));
    else return hh >= 1 ? 'never rises' : 'never sets';
}
function observerAngle(height) {
    return (-2.076 * Math.sqrt(height)) / 60;
}

// returns set time for the given sun altitude
function getSetJ(h, lw, phi, dec, n, M, L) {
    var w = hourAngle(h, phi, dec);
    if (isNaN(w)) return w;
    else {
        var a = approxTransit(w, lw, n);
        return solarTransitJ(a, M, L);
    }
}

// calculates sun times for a given date, latitude/longitude, and, optionally,
// the observer height (in meters) relative to the horizon

SunCalc.getTimes = function (date, lat, lng, onlyNoon, height) {
    height = height || 0;

    var lw = rad * -lng,
        phi = rad * lat,
        dh = observerAngle(height),
        d = toDays(date),
        n = julianCycle(d, lw),
        ds = approxTransit(0, lw, n),
        M = solarMeanAnomaly(ds),
        L = eclipticLongitude(M),
        dec = declination(L, 0),
        Jnoon = solarTransitJ(ds, M, L),
        i,
        len,
        time,
        h0,
        Jset,
        Jrise;

    var result = {
        solarNoon: fromJulian(Jnoon),
        nadir: fromJulian(Jnoon - 0.5),
    };

    if (onlyNoon) return result;

    for (i = 0, len = times.length; i < len; i += 1) {
        // check if moon times included,  and get their positions
        if (times[i][1].includes('moon')) {
            let moontimes = SunCalc.getMoonTimes(date, lat, lng, false, times[i][0]);
            result[times[i][1]] = moontimes.rise;
            result[times[i][2]] = moontimes.set;
            if (moontimes.alwaysUp) result[times[i][1]] = result[times[i][2]] = 'never down';
            if (moontimes.alwaysDown) result[times[i][1]] = result[times[i][2]] = 'never up';
            continue;
        }

        if (times[i][3]) {
            time = times[i];
            h0 = (time[0] + dh) * rad;

            Jset = getSetJ(h0, lw, phi, dec, n, M, L);

            if (isNaN(Jset)) result[time[1]] = result[time[2]] = Jset;
            else {
                Jrise = Jnoon - (Jset - Jnoon);

                result[time[1]] = fromJulian(Jrise);
                result[time[2]] = fromJulian(Jset);
            }
        }
    }

    return result;
};

// moon calculations, based on http://aa.quae.nl/en/reken/hemelpositie.html formulas

function moonCoords(d) {
    // geocentric ecliptic coordinates of the moon

    var L = rad * (218.316 + 13.176396 * d), // ecliptic longitude
        M = rad * (134.963 + 13.064993 * d), // mean anomaly
        F = rad * (93.272 + 13.22935 * d), // mean distance
        l = L + rad * 6.289 * sin$2(M), // longitude
        b = rad * 5.128 * sin$2(F), // latitude
        dt = 385001 - 20905 * cos$2(M); // distance to the moon in km

    return {
        ra: rightAscension(l, b),
        dec: declination(l, b),
        dist: dt,
    };
}

SunCalc.getMoonPosition = function (date, lat, lng) {
    var lw = rad * -lng,
        phi = rad * lat,
        d = toDays(date),
        c = moonCoords(d),
        H = siderealTime(d, lw) - c.ra,
        h = altitude(H, phi, c.dec),
        // formula 14.1 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.
        pa = atan(sin$2(H), tan(phi) * cos$2(c.dec) - sin$2(c.dec) * cos$2(H));

    h = h + astroRefraction(h); // altitude correction for refraction

    let gmst = siderealTime(d, 0);

    return {
        azimuth: azimuth(H, phi, c.dec),
        altitude: h,
        distance: c.dist,
        parallacticAngle: pa,
        dec: c.dec,
        ra: c.ra,
        subLunarPoint: {
            lat: c.dec / rad,
            lng: wrapLng((c.ra - gmst) / rad),
        },
    };
};

// calculations for illumination parameters of the moon,
// based on http://idlastro.gsfc.nasa.gov/ftp/pro/astro/mphase.pro formulas and
// Chapter 48 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.

SunCalc.getMoonIllumination = function (date) {
    var d = toDays(date || new Date()),
        s = sunCoords(d),
        m = moonCoords(d),
        sdist = 149598000, // distance from Earth to Sun in km
        phi = acos(sin$2(s.dec) * sin$2(m.dec) + cos$2(s.dec) * cos$2(m.dec) * cos$2(s.ra - m.ra)),
        inc = atan(sdist * sin$2(phi), m.dist - sdist * cos$2(phi)),
        angle = atan(cos$2(s.dec) * sin$2(s.ra - m.ra), sin$2(s.dec) * cos$2(m.dec) - cos$2(s.dec) * sin$2(m.dec) * cos$2(s.ra - m.ra));

    return {
        fraction: (1 + cos$2(inc)) / 2,
        phase: 0.5 + (0.5 * inc * (angle < 0 ? -1 : 1)) / Math.PI,
        angle: angle,
    };
};

function hoursLater(date, h) {
    return new Date(date.valueOf() + (h * dayMs$2) / 24);
}

// calculations for moon rise/set times are based on http://www.stargazing.net/kepler/moonrise.html article

SunCalc.getMoonTimes = function (date, lat, lng, inUTC, aboveHor) {
    var t = new Date(date);
    if (inUTC) t.setUTCHours(0, 0, 0, 0);
    else t.setHours(0, 0, 0, 0);

    var hc = (aboveHor !== undefined ? -aboveHor : 0.133) * rad,
        h0 = SunCalc.getMoonPosition(t, lat, lng).altitude - hc,
        h1,
        h2,
        rise,
        set,
        a,
        b,
        xe,
        ye,
        d,
        roots,
        x1,
        x2,
        dx;

    // go in 2-hour chunks, each time seeing if a 3-point quadratic curve crosses zero (which means rise or set)
    for (var i = 1; i <= 24; i += 2) {
        h1 = SunCalc.getMoonPosition(hoursLater(t, i), lat, lng).altitude - hc;
        h2 = SunCalc.getMoonPosition(hoursLater(t, i + 1), lat, lng).altitude - hc;

        a = (h0 + h2) / 2 - h1;
        b = (h2 - h0) / 2;
        xe = -b / (2 * a);
        ye = (a * xe + b) * xe + h1;
        d = b * b - 4 * a * h1;
        roots = 0;

        if (d >= 0) {
            dx = Math.sqrt(d) / (Math.abs(a) * 2);
            x1 = xe - dx;
            x2 = xe + dx;
            if (Math.abs(x1) <= 1) roots++;
            if (Math.abs(x2) <= 1) roots++;
            if (x1 < -1) x1 = x2;
        }

        if (roots === 1) {
            if (h0 < 0) rise = i + x1;
            else set = i + x1;
        } else if (roots === 2) {
            rise = i + (ye < 0 ? x2 : x1);
            set = i + (ye < 0 ? x1 : x2);
        }

        if (rise && set) break;

        h0 = h2;
    }

    var result = {};

    if (rise) result.rise = hoursLater(t, rise);
    if (set) result.set = hoursLater(t, set);

    if (!rise && !set) result[ye > 0 ? 'alwaysUp' : 'alwaysDown'] = true;

    return result;
};

var moonURL = "data:image/png;base64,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";

const { PI: PI$2, sign, round: round$1 } = Math;

let h1$2 = 60 * 60 * 1000;

let refs$1;

function initMoon(_refs) {
    refs$1 = _refs;
    refs$1.moonImg.setAttribute('href', moonURL);
}

function drawMoon(date, lat, lng) {
    if (lat === undefined || lng === undefined) {
        let pos = geo.getMyLatestPos();
        if (pos) {
            lat = pos.lat;
            lng = pos.lon;
        }
    }

    const SYNODIC_PERIOD_MS = 2551443840;

    let { parallacticAngle } = lat !== undefined && lng !== undefined ? SunCalc.getMoonPosition(date, lat, lng) : 0;
    let { phase, angle, fraction } = SunCalc.getMoonIllumination(date);
    let offset = -PI$2 / 2;
    let rotation = -(angle - parallacticAngle);
    let rotationCorrected = rotation + offset;

    let r = 15;
    let x0 = r,
        y0 = 0,
        x1 = r,
        y1 = r * 2;
    let xrR = Math.cos(2 * Math.PI * (phase - 0.5)) * r;
    let xrL = r;
    let orientationR = phase < 0.25 || phase > 0.75 ? 0 : 1;
    let nextFull = new Date(+date + (1 - ((phase + 0.5) % 1)) * SYNODIC_PERIOD_MS);

    let { phase: phaseFull } = SunCalc.getMoonIllumination(nextFull);

    // Find full moon:   SunCalc full moon is out by up to 4 hours.
    let dir = 0.5 - phaseFull;
    let prevNextFull;
    for (let prevdir = null, i = 0; prevdir === null || sign(prevdir) == sign(dir); i++) {
        prevdir = dir;
        prevNextFull = nextFull;
        nextFull = new Date(+nextFull + (dir > 0 ? h1$2 : -h1$2));
        let { phase: phaseFull } = SunCalc.getMoonIllumination(nextFull);
        dir = 0.5 - phaseFull;
    }
    nextFull = new Date(round$1((+nextFull + +prevNextFull) / 2 / h1$2) * h1$2);

    let d = `
        	M ${x0}, ${y0} 
        	A ${xrL} ${r} 0 0 0 ${x1}, ${y1} 
			A ${xrR} ${r} 0 0 ${orientationR} ${x0}, ${y0} 
     	`;

    refs$1.moonTerm.setAttribute('d', d);
    refs$1.moonTerm.setAttribute('transform', `rotate(${(rotationCorrected * 180) / Math.PI}, 15,15 )`);
    refs$1.moonImg.setAttribute('transform', `rotate(${(parallacticAngle * 180) / Math.PI}, 15,15 )`);
    //refs.bright.setAttribute("transform", `rotate(${rotation * 180 / Math.PI}, 15,15 )`);
    refs$1.waxWane.innerHTML = phase > 0.5 ? 'Waning' : 'Waxing';
    refs$1.phase.innerHTML = `Phase: ${phase.toFixed(2)}`;
    refs$1.fraction.innerHTML = `Illumination: ${(100 * fraction).toFixed(1)}%`;
    refs$1.nextFull.innerHTML = `Full moon: ${nextFull.toISOString().slice(0, 10)}`;
}

const { PI: PI$1, floor: floor$1, abs: abs$2, cos: cos$1, sin: sin$1, atan2: atan2$1, round, asin: asin$1} = Math;

let nightPolyNames = ['middle', 'left', 'right'];
let maxLt = 85;
let degInterval = 1;

let dayMs$1 = 1000 * 60 * 60 * 24;
let h1$1 = 1000 * 60 * 60;

let nightPolys = [],
    nightLines = [],
    sunCircle,
    moonCircle;

//////--  Main Program

//// create lines and sun -- these are created when mounted the 1st time,  then added or removed from map
function createMapLayers() {
    SunCalc.times.forEach(suntime => {
        let color = suntime[1].includes('moon') ? 'white' : 'black';
        nightLines.push({
            middle: L.polyline([], { stroke: true, weight: 1, color, smoothFactor: 1 }),
            left: L.polyline([], { stroke: true, weight: 1, color, smoothFactor: 1 }),
            right: L.polyline([], { stroke: true, weight: 1, color, smoothFactor: 1 }),
        });
        nightPolys.push({
            middle: L.polygon([], { interactive:false, stroke: false, weight: 1, color, fillOpacity: 0.08, smoothFactor: 1 }),
            left: L.polygon([], { interactive:false, stroke: false, weight: 1, color, fillOpacity: 0.08, smoothFactor: 1 }),
            right: L.polygon([], { interactive:false, stroke: false, weight: 1, color, fillOpacity: 0.08, smoothFactor: 1 }),
        });
    });
    sunCircle = L.circleMarker([90, 0], { radius: 8, color: 'yellow' });
    moonCircle = L.circleMarker([0, 0], { radius: 8, color: 'white' });
}

function wrapLn$1(ln) {
    return ((ln + 360 * 3 + 180) % 360) - 180;
}

const drawLinesFxs = {
    removeSunLayers: function () {
        map$1.removeLayer(sunCircle);
        map$1.removeLayer(moonCircle);
        [nightPolys, nightLines].forEach(ar =>
            ar.forEach(poly => {
                for (let p in poly) map$1.removeLayer(poly[p]);
            }),
        );
    },

    addSunLayers: function (k = -1) {
        if (!store.get('day-night-show-sun')) {
            map$1.removeLayer(sunCircle);
        } else {
            if (!map$1.hasLayer(sunCircle)) sunCircle.addTo(map$1);
        }
        if (!store.get('day-night-show-moon')) {
            map$1.removeLayer(moonCircle);
        } else {
            if (!map$1.hasLayer(moonCircle)) moonCircle.addTo(map$1);
        }

        [nightPolys, nightLines].forEach(times => {
            times.forEach((layerAr, i) => {
                if (k == -1 || k == i) {
                    for (let layer in layerAr) {
                        if (!map$1.hasLayer(layerAr[layer])) {
                            layerAr[layer].addTo(map$1);
                        }
                    }
                }
            });
        });
    },

    drawLines: function (ts) {
        let now = Date.now();
        let noon = floor$1(ts / dayMs$1) * dayMs$1 + dayMs$1 / 2;

        // Get the coordinates gps coords for the zenith and nadir,  subSolar pos,  (subPos).
        let dt = new Date(ts);
        let noonLn = (15 * (noon - ts)) / h1$1; //to get close
        let solarNoon = SunCalc.getTimes(dt, 0, noonLn, 1).solarNoon;
        let sunPos = SunCalc.getPosition(solarNoon, 0, noonLn).subSolarPoint;
        let nadirPos = { lat: -sunPos.lat, lng: wrapLn$1(sunPos.lng + 180) };
        let moonPos = SunCalc.getMoonPosition(new Date(ts), 0, 0).subLunarPoint;

        sunCircle.setLatLng(sunPos);
        moonCircle.setLatLng(moonPos);

        this.sunPos = sunPos;
        this.moonPos = moonPos;

        /**
         *
         * @param {*} alt
         * @param {*} sun true or false,  if moon,  false;
         * @returns
         */
        let getPolygon = (alt, sun = true) => {
            //get polygon for terminator altitude

            let position = sun ? nadirPos : moonPos;

            let pos = (lat1, lon1, b, alt) => {
                alt *= PI$1 / 180;
                b *= PI$1 / 180;
                lat1 *= PI$1 / 180;
                lon1 *= PI$1 / 180;
                let lat2 = asin$1(sin$1(lat1) * cos$1(alt) + cos$1(lat1) * sin$1(alt) * cos$1(b));
                let lon2 = lon1 + atan2$1(sin$1(b) * sin$1(alt) * cos$1(lat1), cos$1(alt) - sin$1(lat1) * sin$1(lat2));
                return [(lat2 * 180) / PI$1, (lon2 * 180) / PI$1];
            };

            let veryNear = (ln1, ln2) => {
                if (abs$2(wrapLn$1(ln1) - wrapLn$1(ln2)) < 0.5) return true;
            };

            let ar = [];

            for (let d = 0; d <= 360; d += degInterval) {
                ar.push(pos(position.lat, position.lng, d, alt));
            }

            if (!veryNear(ar[0][1], position.lng)) {
                ar.unshift([maxLt, ar[0][1]]);
                ar.push([maxLt, ar[ar.length - 1][1]]);
            }

            let iSouth = (ar.length - 1) / 2; //index pointing south
            if (!veryNear(ar[iSouth][1], position.lng)) {
                ar.splice(iSouth + 1, 0, [-maxLt, ar[iSouth][1]], [-maxLt, ar[iSouth][1] - 360], [ar[iSouth][0], ar[iSouth][1] - 360]);
            }

            ar.push(ar[0]); //close the polygon.  Important to do so that polygons can be split in 2.

            return ar;
        };

        SunCalc.times.forEach((suntime, k) => {
            //k is the index

            if (suntime[3].val) {
                //sun time line selected

                let line = getPolygon(suntime[1].includes('moon') ? 90 - suntime[0] : suntime[0] + 90, suntime[1].includes('moon') ? false : true);

                //find smallest lng
                let minLn = Infinity;
                let mini;
                for (let i = 0; i < line.length; i++) {
                    let l = line[i][1];
                    if (l < minLn) {
                        minLn = l;
                        mini = i;
                    }
                }

                //create new line,  starting from smallest lng
                let shift = -floor$1((minLn + 180) / 360) * 360;
                let line1 = [];
                for (let i = mini, l = line.length; i < l + mini; i++) {
                    let ii = i % l;
                    line1.push([line[ii][0], line[ii][1] + shift]);
                }
                line1.push(line1[0]);
                let split = [];
                for (let i = 1; i < line1.length; i++) {
                    let x = round(line1[i][1] / 360) - round(line1[i - 1][1] / 360);
                    if (x) split.push(i);
                }

                //simple linear interpolation to find lat at where the polys are split
                let ipLat = function (spl, l) {
                    return l[spl - 1][0] + (l[spl][0] - l[spl - 1][0]) * ((180 - l[spl - 1][1]) / (l[spl][1] - l[spl - 1][1]));
                };

                let polyl1 = [],
                    polyl2 = [];

                //create 2 multipolylines
                for (let i = 0, start = 0, prevlt; i < split.length; i += 2) {
                    let lt1 = ipLat(split[i], line1);
                    let lt2 = ipLat(split[i + 1], line1);

                    polyl1.push((prevlt ? [[prevlt, 180]] : []).concat(line1.slice(start, split[i]), [[lt1, 180]]));
                    polyl2.push(
                        [[lt1, -180]].concat(
                            line1.slice(split[i], split[i + 1]).map(e => [e[0], e[1] - 360]),
                            [[lt2, -180]],
                        ),
                    );
                    start = split[i + 1];
                    prevlt = lt2;
                    if (i == split.length - 2) {
                        polyl1.push([[prevlt, 180]].concat(line1.slice(start)));
                    }
                }

                if (!polyl1.length) polyl1 = [line1];

                //flatten arrays to make polygons
                let polyg1 = Array.prototype.concat.apply([], polyl1);
                let polyg2 = Array.prototype.concat.apply([], polyl2);

                let polyg = polyg2.length ? [polyg1, polyg2] : polyg1;

                let removeExtremeLats = function (l) {
                    for (let i = l.length - 1; i >= 0; i--) {
                        if (abs$2(l[i][0]) == maxLt) l.splice(i, 1);
                        else if (l[i][0] == 0 && (l[i][1] + 360 * 3) % 360 == (nadirPos.lng + 180 + 360 * 3) % 360) l.splice(i, 1);
                    }
                };

                let polyl = polyl1.concat(polyl2);
                polyl.forEach(removeExtremeLats);

                for (let i = polyl.length - 1; i >= 0; i--) {
                    if (polyl[i].length == 0) polyl.splice(i, 1);
                }

                let shiftPoly = (line, left) => {
                    if (line[0][0][0] !== void 0) {
                        return line.map(p => p.map(e => [e[0], e[1] + (left ? -360 : 360)]));
                    } else {
                        return line.map(e => [e[0], e[1] + (left ? -360 : 360)]);
                    }
                };

                nightPolyNames.forEach(n => {
                    //if (!map.hasLayer(nightLines[k][n])) nightLines[k][n].addTo(map); //can be added more than once in leaflet
                    nightLines[k][n].setLatLngs(n == 'middle' ? polyl : shiftPoly(polyl, n == 'left' ? true : false));
                    //if (!map.hasLayer(nightPolys[k][n])) nightPolys[k][n].addTo(map);
                    nightPolys[k][n].setLatLngs(n == 'middle' ? polyg : shiftPoly(polyg, n == 'left' ? true : false));
                });

                this.addSunLayers(k);
            } else {
                //remove unselected lines in case still present
                nightPolyNames.forEach(n => {
                    map$1.removeLayer(nightPolys[k][n]);
                    map$1.removeLayer(nightLines[k][n]);
                });
            }
        });

        drawMoon(dt);

        //checkspeed,  optimize based on system performance
        let duration = Date.now() - now;
        if (duration > 30 && degInterval < 3) {
            degInterval += 1;
        } else if (duration < 10 && degInterval > 1) {
            degInterval -= 1;
        }
    },

    setOpacity: function (v) {
        nightPolys.forEach(polys => {
            for (let p in polys) polys[p].setStyle({ fillOpacity: v });
        });
    },

    getSunPos: function () {
        return this.sunPos;
    },

    getMoonPos: function () {
        return this.moonPos;
    },
};

const { log } = console;

/** array of unique polygons names:   contains:
 *  - epochs:  array of timestamp index values where this polygon should be displayed
 *  - list: list of timezone names,  not needed to draw poly
 *  - name:  name of the polygon to fetch from the server
 *  - offs:  offset
 */
let up;

/** start ts of all epochs,  for thisYear.
 * Lookup index from timelims and then look up if index is contained in epochs in up
 * */
let timelims;

/**
 * Cache of the unique polygons.
 */
let upGeojsons = {};

let allPolys, rules, regions, lastUpdate;

let loadPromise;

const baseUrl = 'https://www.flymap.org.za/tz2/';

const url = baseUrl + `data${'_br' }/`;

const uniquePolys = url + 'uniquePolys';
const timeLimits = url + 'timeLimits';
const polys = url + 'polys.geojson';
const ruleList = url + 'rulelist.json';
const regionsWithTs = url + 'regionsWithTs.json';
const update$1 = url + 'update.json';

let map;
let color = {
    odd: 'rgb(0,0,255)',
    even: 'rgb(255,255,255)',
    half: 'rgb(255,50,0)',
    outline: 'transparent',
};
let opacity = 0.1;

const str2hr = s => (s == '0' ? 0 : Number(s.slice(0, -3)) + Number(s.slice(-2)) / 60);

function initTzModule(importedMap) {
    map = importedMap;
}

async function loadData() {
    if (window.tz && window.tz.dataLoaded) {
        ({ timelims, up, allPolys, rules, regions } = window.tz);
        return;
    }
    window.tz = {};
    tz.tzLayers = [];
    loadPromise = Promise.all([
        fetch(uniquePolys)
            .then(r => {
                return r.json();
            })
            .then(d => {
                up = d;
                tz.up = up;
            }),
        fetch(timeLimits)
            .then(r => r.json())
            .then(d => {
                timelims = d;
                tz.timelims = timelims;
            }),
        fetch(polys)
            .then(r => r.json())
            .then(d => {
                allPolys = d;
                tz.allPolys = allPolys;
            }),
        fetch(regionsWithTs)
            .then(r => r.json())
            .then(d => {
                regions = d;
                tz.regions = regions;
            }),
        fetch(ruleList)
            .then(r => r.json())
            .then(d => {
                rules = d;
                tz.rules = rules;
            }),
        fetch(update$1)
            .then(r => r.json())
            .then(d => {
                lastUpdate = d.update;
                log(lastUpdate);
            }),
    ]).then(() => {
        window.tz.dataLoaded = true;
    });
    return loadPromise;
}
loadData(); //.then(() => log(up, timelims));

function getLastUpdate() {
    return loadPromise.then(() => lastUpdate);
}

function pointInPoly(ll, vs) {
    var x = ll.lon || ll.lng, //point[0],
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

function showTzPoly(geoJson, color) {
    if (!window.tz.dataLoaded) return;
    console.log(tz);
    if (tz.singleTzLayer && map.hasLayer(tz.singleTzLayer)) tz.singleTzLayer.remove();
    tz.singleTzLayer = L.geoJSON(geoJson, { style: { color, fillOpacity: 0 }, interactive: false }).addTo(map);
}

function removeTzPoly() {
    if (!window.tz.dataLoaded) return;
    if (tz.singleTzLayer && map.hasLayer(tz.singleTzLayer)) tz.singleTzLayer.remove();
}

function findTzPoly(lon, lat) {
    if (!window.tz.dataLoaded) return 'tz data not loaded';
    let possibles = [];
    let found = allPolys.features.filter(
        ({
            properties: {
                bbox: [minLn, minLt, maxLn, maxLt],
            },
        }) => lon >= minLn && lon <= maxLn && lat >= minLt && lat <= maxLt,
    );

    found.forEach(f => {
        let p = f.geometry.coordinates;
        let polys;
        //grab outer polys only,  thus index 0
        if (p[0][0][0][0] === undefined) {
            polys = [p[0]];
        } else {
            polys = p.map(pp => pp[0]);
        }
        polys.forEach(poly => {
            if (pointInPoly({ lon, lat }, poly)) {
                possibles.push(f);
            }
        });
    });
    if (possibles.length) {
        let gj = possibles.sort((a, b) => a.properties.area - b.properties.area)[0];
        return gj;
    }
}

function lookUpDST(region, ts) {
    if (!window.tz.dataLoaded) return;
    return ts >= region.begTs && ts < region.endTs ? region.saveIn : region.saveOut;
}

function ruleAndDST(gj, ts) {
    if (!window.tz.dataLoaded) return;
    let {
        properties: { tzid },
    } = gj;
    let region = regions.find(reg => reg.reg == tzid);
    let { rule, offs } = region;
    if (!rule || rule == '-' || !region.begTs || !region.endTs) {
        return { rule, offset: str2hr(offs), baseoff: str2hr(offs) };
    } else {
        let dst = lookUpDST(region, ts);
        return {
            rule,
            ruleDescription: rules.find(r => r.rule == rule),
            baseoff: str2hr(offs),
            offset: str2hr(offs) + str2hr(dst),
        };
    }
}

/**
 *
 * @param {*} toDel  array of filenames to delete,  if null,  delete all layers
 */
function removeZones(toDel = null) {
    if (!toDel) {
        for (let l of tz.tzLayers) {
            if (map.hasLayer(l.layer)) l.layer.remove();
        }
        tz.tzLayers = [];
    } else {
        tz.tzLayers.forEach(l => {
            if (toDel.includes(l.filename)) {
                if (map.hasLayer(l.layer)) l.layer.remove();
                l.filename = null; //mark to filter
            }
        });
        tz.tzLayers = tz.tzLayers.filter(l => l.filename);
    }
}

function zoneOpacity(s) {
    opacity = s;
    for (let l of tz.tzLayers) {
        l.layer.setStyle({ fillOpacity: opacity });
    }
}

/**
 *
 * @param {*} ts - timestamp
 * @param {*} force - if false will only show if timeIx different from prevIx,  remembered as closure
 * @returns
 */
let displayZones = (function () {
    let prevIx = null;
    let prevFiles = [];
    let drawing = false;
    return function (ts, force = false) {
        if (drawing) {
            log('DRAWING TZ');
            return;
        }

        drawing = true;
        if (!window.tz.dataLoaded) return;
        let timeIx = timelims.findIndex(t => t > ts);
        if (timeIx == -1) timeIx = timelims.length - 1;
        else timeIx -= 1;

        if (prevIx !== timeIx || force) {
            //document.getElementById("index").innerHTML = timeIx;
            let polys = up.filter(u => u.epochs.includes(timeIx));
            let files = polys.map(p => p.name);

            // if tzLayers was removed,  clear prevFiles;
            if (tz.tzLayers.length == 0) prevFiles = [];

            // only delete layers that are not in files list and only add layers that are not in prev list.
            let files2del = prevFiles.filter(f => !files.includes(f));
            let files2load = files.filter(f => !prevFiles.includes(f));
            prevFiles = files;

            let promises = [];
            for (let f of files2load) {
                promises.push(
                    new Promise((res, rej) => {
                        // 1st check in  cache, else fetch and store in cache
                        if (upGeojsons[f]) {
                            res(upGeojsons[f]);
                        } else
                            res(
                                fetch(url + `unions/${f}.geojson`)
                                    .then(r => r.json())
                                    .then(gj => {
                                        gj.properties.filename = f; // should be added in backend
                                        upGeojsons[f] = gj;
                                        return gj;
                                    }),
                            );
                    }),
                );
            }
            Promise.all(promises).then(gjs => {
                removeZones(files2del);
                gjs.forEach(gj => {
                    let mod = Math.abs(+gj.properties.offs % 2);
                    tz.tzLayers.push({
                        filename: gj.properties.filename,
                        layer: L.geoJSON(gj, {
                            style: feature => ({
                                color: color.outline,
                                weight: '1',
                                fillColor: mod == 0 ? color.even : mod == 1 ? color.odd : color.half,
                                fillOpacity: opacity,
                            }),
                            interactive: false,
                        }).addTo(map),
                    });
                });
                drawing = false;
            });
            prevIx = timeIx;
        }
    };
})();

const { PI, sin, cos, asin, atan2, sqrt, abs: abs$1 } = Math;

const moonLine = L.polyline([], { stroke: true, weight: 2, color: 'rgb(200,200,200)', opacity: 0.5, smoothFactor: 1 });
const sunLine = L.polyline([], { stroke: true, weight: 2, color: 'rgb(255,200,0)', opacity: 0.5, smoothFactor: 1 });

function geodesicPoints(p1, p2, n = 100) {
    const rad = PI / 180;
    const lat1 = rad * p1.lat;
    const lng1 = rad * p1.lng;
    const lat2 = rad * p2.lat;
    const lng2 = rad * p2.lng;

    const d = 2 * asin(sqrt(sin((lat2 - lat1) / 2) ** 2 + cos(lat1) * cos(lat2) * sin((lng2 - lng1) / 2) ** 2));

    const points = [];
    for (let i = 0; i <= n; i++) {
        const f = i / n;
        const A = sin((1 - f) * d) / sin(d);
        const B = sin(f * d) / sin(d);

        const x = A * cos(lat1) * cos(lng1) + B * cos(lat2) * cos(lng2);
        const y = A * cos(lat1) * sin(lng1) + B * cos(lat2) * sin(lng2);
        const z = A * sin(lat1) + B * sin(lat2);

        const lat = atan2(z, sqrt(x * x + y * y));
        const lng = atan2(y, x);

        //for now,  as soon as crosses the antimeridian,   stop growing line and just return, in future make 2 lines
        if (points[i - 1] && abs$1(points[i - 1].lng - lng / rad) > 180) return points;
        points.push({ lat: lat / rad, lng: lng / rad });
    }
    return points;
}

function drawLine(body, p1, p2) {
    if (!p1 || !p2) return;
    if (p1.lng === undefined) p1.lng = p1.lon;
    if (p2.lng === undefined) p2.lng = p2.lon;
    let l = body == 'sun' ? sunLine : moonLine;
    l.setLatLngs(geodesicPoints(p1, p2));
    if (!map$1.hasLayer(l)) l.addTo(map$1);
}

function removeLines(celBody) {
    //log("REMOVE LINES", celBody)
    if ((celBody === undefined || celBody === 'sun') && map$1.hasLayer(sunLine)) map$1.removeLayer(sunLine);
    if ((celBody === undefined || celBody === 'moon') && map$1.hasLayer(moonLine))   map$1.removeLayer(moonLine);
}

const globalCss = `<style id='stylesheet-for-windy-plugin-day-night'>.onwindy-plugin-day-night #open-in-app{display:none}.onwindy-plugin-day-night.onwindy-plugin-day-night-info #search{display:none}.onwindy-plugin-day-night.onwindy-plugin-day-night-info #plugin-developer-mode{left:500px}#device-mobile .onwindy-plugin-day-night.onwindy-plugin-day-night-info #plugin-developer-mode,#device-tablet .onwindy-plugin-day-night.onwindy-plugin-day-night-info #plugin-developer-mode{display:none}#device-mobile .onwindy-plugin-day-night.onwindy-plugin-day-night-info #logo-wrapper,#device-tablet .onwindy-plugin-day-night.onwindy-plugin-day-night-info #logo-wrapper{display:none}#device-mobile .onwindy-plugin-day-night.onwindy-plugin-day-night-info .animated-windy-logo,#device-tablet .onwindy-plugin-day-night.onwindy-plugin-day-night-info .animated-windy-logo{animation:enter-and-stay 1.5s ease-in-out;display:block;opacity:1}#windy-plugin-day-night-info{display:none}.onwindy-plugin-day-night.onwindy-plugin-day-night-info #windy-plugin-day-night-info{display:block}#device-mobile .ondetail #windy-plugin-day-night-info,#device-mobile .onrplanner #windy-plugin-day-night-info,#device-mobile .onmenu #windy-plugin-day-night-info,#device-mobile .onstation #windy-plugin-day-night-info,#device-mobile .onairport #windy-plugin-day-night-info,#device-mobile .onwebcams-detail #windy-plugin-day-night-info,#device-mobile .onradiosonde #windy-plugin-day-night-info,#device-mobile .onexternal-plugins #windy-plugin-day-night-info,#device-tablet .ondetail #windy-plugin-day-night-info,#device-tablet .onrplanner #windy-plugin-day-night-info,#device-tablet .onmenu #windy-plugin-day-night-info,#device-tablet .onstation #windy-plugin-day-night-info,#device-tablet .onairport #windy-plugin-day-night-info,#device-tablet .onwebcams-detail #windy-plugin-day-night-info,#device-tablet .onradiosonde #windy-plugin-day-night-info,#device-tablet .onexternal-plugins #windy-plugin-day-night-info{padding-top:0px !important;padding-bottom:0px !important;max-height:0px !important;overflow:hidden !important}#device-mobile #windy-plugin-day-night-info,#device-tablet #windy-plugin-day-night-info{right:8px;top:calc(4px + env(safe-area-inset-top));width:auto;background-color:#404040ff}#device-mobile #windy-plugin-day-night-info .closing-x,#device-tablet #windy-plugin-day-night-info .closing-x{top:0px;right:0px;margin:5px;font-size:20px}#windy-plugin-day-night-info .hidden{display:none}@media only screen and (min-width:calc(450px + 20px)){#device-tablet #windy-plugin-day-night-info{width:450px}}.add-scroll-bar{overflow-y:scroll}.add-scroll-bar::-webkit-scrollbar{width:8px;height:8px}.add-scroll-bar::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.5)}.add-scroll-bar::-webkit-scrollbar-track{background:0 0}#device-mobile #plugin-windy-plugin-day-night,#device-tablet #plugin-windy-plugin-day-night{pointer-events:initial}.bg-gray{background-color:#4d4d4d}#windy-plugin-day-night-info .plugin__title{margin-bottom:15px;padding-left:5px}#windy-plugin-day-night-info .flex-container{flex-direction:column;justify-content:space-between;height:100%}#windy-plugin-day-night-info .flex-container .scrollable{flex:auto;padding-left:8px;padding-bottom:15px;overflow-y:scroll}#windy-plugin-day-night-info .flex-container .scrollable::-webkit-scrollbar{width:8px;height:8px}#windy-plugin-day-night-info .flex-container .scrollable::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.5)}#windy-plugin-day-night-info .flex-container .scrollable::-webkit-scrollbar-track{background:0 0}#windy-plugin-day-night-info .flex-container .scrollable .section{margin-left:10px;color:rgba(250,250,250,0.9)}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section{margin-top:10px;margin-bottom:10px;display:block;color:#fff3e1;font-size:1.5em}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section.checkbox::before{content:'\u25B7';top:-0.1em;font-size:13px;margin-right:10px}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section.checkbox+*{display:none}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section.checkbox.off::before{content:'\u25BD'}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section.checkbox.off+*{display:block}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section+.tz-section{height:125px;transition:height .5s;position:relative;overflow-y:hidden}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section+.tz-section.collapsed{height:70px}#windy-plugin-day-night-info .flex-container .scrollable .toggle-section+.tz-section.hide-rows .hideable{display:none}#windy-plugin-day-night-info .flex-container .scrollable table{width:100%;border-collapse:separate;border-spacing:5px 3px}#windy-plugin-day-night-info .flex-container .scrollable table .comment{font-size:10px;font-style:italic}#windy-plugin-day-night-info .flex-container .scrollable table tr{height:15px;display:table-row}#windy-plugin-day-night-info .flex-container .scrollable td{text-align:left}#windy-plugin-day-night-info .flex-container .scrollable td.select-setting{text-align:center;border:1px solid rgba(255,255,255,0.3);background-color:rgba(0,0,0,0.2);border-radius:11px;height:22px;cursor:pointer}#windy-plugin-day-night-info .flex-container .scrollable td.select-setting.selected{border-color:#946051;background-color:#946051}#windy-plugin-day-night-info .flex-container .scrollable td.select-setting:hover{background-color:white;color:#946051}#windy-plugin-day-night-info .flex-container .scrollable td.select-setting.close{background-color:#9d0300;top:30px}#windy-plugin-day-night-info .flex-container .scrollable td.select-setting.close:hover{background-color:black}#windy-plugin-day-night-info .flex-container .scrollable #day-night-sun-table td{vertical-align:bottom}#windy-plugin-day-night-info .flex-container .scrollable #day-night-sun-table td .checkbox::before{line-height:10px}#windy-plugin-day-night-info .flex-container .scrollable #day-night-tz-detail td:first-child{width:25%}#windy-plugin-day-night-info .flex-container .scrollable #day-night-tz-detail td.small{font-size:10px}#windy-plugin-day-night-info .flex-container .scrollable [data-ref='dayNightTimesTable'] .selected:not(span){font-weight:bold;font-size:1.05em}#windy-plugin-day-night-info .flex-container .scrollable [data-ref='dayNightTimesTable'] td{cursor:pointer}#windy-plugin-day-night-info .flex-container .scrollable [data-ref='dayNightTimesTable'] td:nth-child(odd){width:35%}#windy-plugin-day-night-info .flex-container .scrollable [data-ref='dayNightTimesTable'] td:nth-child(even){width:15%}#windy-plugin-day-night-info .flex-container .scrollable [data-ref='dayNightSettings']{table-layout:fixed}#windy-plugin-day-night-info .flex-container .scrollable input[type='range']{width:100%;height:20px;background-color:rgba(0,0,0,0.1);border:1px solid rgba(255,255,255,0.3);border-radius:20px;margin:.1em 0}#windy-plugin-day-night-info .flex-container .scrollable input[type='range']::-webkit-slider-runnable-track{background-color:transparent;padding-left:2px;padding-right:2px}#windy-plugin-day-night-info .flex-container .scrollable .hidden{display:none}#windy-plugin-day-night-info .flex-container .scrollable [data-ref^='valFullyear']{max-width:3em;min-width:3em;overflow:hidden;white-space:nowrap}#windy-plugin-day-night-info .flex-container .scrollable .moon-wrap{display:flex;gap:15px}#windy-plugin-day-night-info .flex-container .scrollable .moon-wrap .moon-detail{display:flex;flex-direction:column;gap:3px}</style>`;
let globalCssNode;
function insertGlobalCss(){
    if(!document.querySelector("#stylesheet-for-windy-plugin-day-night")){
        document.head.insertAdjacentHTML('beforeend', globalCss);
        globalCssNode = document.querySelector("#stylesheet-for-windy-plugin-day-night");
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
    const d = map$1.getCenter().lng - lng;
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

            const emitMessage = map$1.hasLayer(marker)
                ? "pickerMoved"
                : "pickerOpened";

            marker.setLatLng([latLon.lat, latLon.lon || latLon.lng]);

            // if already on  map,  not repeated by Leaflet
            marker.addTo(map$1);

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
            onMetricChanged();
            addElevation();
            //getValuesAndRender();

            // add listeners.
            bcast.on("redrawFinished", updateInterFun);
            bcast.on("metricChanged", onMetricChanged);
            store.on("product", invalidateInterFun);
            store.on("latlon", onLatLonChange);
            store.on("showPickerElevation", onShowPickerElevation);

            map$1.on("drag", checkIfMapCrossedAntiM);

            marker.openFxs?.forEach((f) => f.cbf(latLon));

            document.body.classList.add("onpicker"); // should be onpicker-custom??

            // do this last
            emitter.emit(emitMessage, latLon);
        };

        marker.open = marker.openMarker;

        marker.removeMarker = (e) => {
            if (!map$1.hasLayer(marker)) return; // already removed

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
            map$1.off("drag", checkIfMapCrossedAntiM);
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
    $$1('[data-ref="elevation"]', $$1(".custom-picker")).innerHTML = " ";
}

function dragend() {
    document.body.classList.remove("picker-dragging");
    update();
    addElevation();
    emitter.emit("pickerMoved", marker.getParams());
}

const { floor, abs } = Math;

let dayMs = 1000 * 60 * 60 * 24;
let h1 = 1000 * 60 * 60;

let yearStart = Date.UTC(new Date().getUTCFullYear(), 0, 1);
let ownTime = Date.now() % dayMs;
let ownDoty = getDayOfYear(Date.now());
let ownTs;
let lastLatLngSrc = null;

let useOwnTime = false;
let setUseOwnTime = () => {};

let userSelOverlay = store.get('overlay');
if (userSelOverlay == 'map') {
    userSelOverlay = 'wind';
}

let timeTds = [];
let timeRows = [];

const { name } = config;
const { $, getRefs } = _;

let thisPlugin, refs, node;

let hasHooks;
let pickerT;

/** logger timeout */
let loggerTO;
function logMessage(msg) {
    if (!store.get('consent')) return;
    if (!store.get('consent').analytics) return;
    fetch(`https://www.flymap.org.za/windy-logger/logger.htm?name=${name}&message=${msg}`, {
        cache: 'no-store',
    }).then(console.log);
}

initTzModule(map$1);

function init(plgn, setUseOwnTimeFun) {
    thisPlugin = plgn;
    setUseOwnTime = setUseOwnTimeFun;

    node = document.getElementById('plugin-' + thisPlugin.ident);
    ({ refs } = getRefs(node));

    // important to close the windy picker
    bcast.fire('rqstClose', 'picker');

    //??? should I open my picker if windy picker was open,  for the moment not.

    pickerT = getPickerMarker();

    // add[Right|Left]Plugin is done by focus in demo.svelte.   Not needed here.

    makeUI();

    initMoon(refs);

    if (hasHooks) return;

    // log message -  this is to track usage of the plugin
    let devMode = loc.getURL().includes('windy.com/dev');
    logMessage(devMode ? 'open_dev' : 'open_user');
    if (!devMode) loggerTO = setTimeout(logMessage, 1000 * 60 * 3, '3min');
    //

    pickerT.openMarker({ lat: -30, lon: 30 });
    // click stuff, IMPORTANT
    singleclick.singleclick.on(name, pickerT.openMarker);
    bcast.on('pluginOpened', onPluginOpened);
    bcast.on('pluginClosed', onPluginClosed);

    insertGlobalCss();

    // the custom picker broadcasts when opened, moved or closed to the same eventer as the internal picker.
    // picker onDrag is added, it is not native to internal picker,  the second parameter is how much the function is throttled in millisecs
    emitter.on('pickerOpened', getSunTimes);
    emitter.on('pickerMoved', getSunTimes);
    emitter.on('pickerMoved', collapseTz);
    emitter.on('pickerClosed', clearSunTimesOnPickerClose);

    pickerT.onDrag(getSunTimes, 50);

    drawLines();

    store.on('timestamp', onTimestamp);
    store.on('satelliteTimestamp', onTimestamp);
    store.on('radarTimestamp', onTimestamp);

    SunCalc.times.forEach(t => {
        store.on(t[3].storeName, t[3].toggle);
    });

    store.on('day-night-show-timezones', toggleTimezones);
    store.on('day-night-show-picker-timezone', togglePickerTimezone);
    store.on('day-night-utc-local', getSunTimes);
    store.on('day-night-times-4picker', getSunTimes);
    store.on('day-night-picker-side', changePickerSide);
    store.on('day-night-show-sun-geodesic', getSunTimes);
    store.on('day-night-show-moon-geodesic', getSunTimes);
    store.on('day-night-show-sun', drawLines);
    store.on('day-night-show-moon', drawLines);

    // responsiev to sunpos plugin
    bcast.on('pluginOpened', watchForSunPosOpen);
    bcast.on('pluginClosed', watchForSunPosClosed);

    // This is not needed anymore,  but allows you to close this plugin completely from somewhere else
    thisPlugin.closeCompletely = closeCompletely;

    hasHooks = true;
}

// Closes the plugin completely.  It is not closed by onDestroy in svelte,  as it can be opened again.
//  It is closed only when the user closes it with the close button in the embedded window.

const closeCompletely = function () {
    clearTimeout(loggerTO);

    removeGlobalCss();

    emitter.off('pickerMoved', getSunTimes);
    emitter.off('pickerOpened', getSunTimes);
    emitter.off('pickerMoved', collapseTz);
    emitter.off('pickerClosed', clearSunTimesOnPickerClose);

    pickerT.offDrag(getSunTimes);
    pickerT.remLeftPlugin(name);
    pickerT.remRightPlugin(name); // We are not using the right div,  not needed,  but nothing will happend if you try to remove it

    store.off('timestamp', onTimestamp);
    store.off('satelliteTimestamp', onTimestamp);
    store.off('radarTimestamp', onTimestamp);

    store.off('day-night-show-timezones', toggleTimezones);
    store.off('day-night-show-picker-timezone', togglePickerTimezone);
    store.off('day-night-utc-local', getSunTimes);
    store.off('day-night-times-4picker', getSunTimes);
    store.off('day-night-picker-side', changePickerSide);
    store.off('day-night-show-sun-geodesic', getSunTimes);
    store.off('day-night-show-moon-geodesic', getSunTimes);
    store.off('day-night-show-sun', drawLines);
    store.off('day-night-show-moon', drawLines);

    SunCalc.times.forEach(t => {
        store.off(t[3].storeName, t[3].toggle);
    });

    //bcast.off('pluginOpened', readQuery);

    // click stuff,  IMPORTANT
    singleclick.release(name, 'high');
    singleclick.singleclick.off(name, pickerT.openMarker);
    bcast.off('pluginOpened', onPluginOpened);
    bcast.off('pluginClosed', onPluginClosed);

    // responsiev to sunpos plugin
    bcast.off('pluginOpened', watchForSunPosOpen);
    bcast.off('pluginClosed', watchForSunPosClosed);

    // finally close the plugin
    bcast.fire('rqstClose', name);

    // remove map layers
    drawLinesFxs.removeSunLayers();
    removeZones();
    removeTzPoly();
    removeLines();

    // other plugins will try to defocus this plugin,  if these functions are still present
    delete thisPlugin.focus;
    delete thisPlugin.defocus;

    pickerT = null; // in case plugin re-opened
    hasHooks = false;
};

// VERY important and rather complicated.
// If another plugin is opened while this one is still open,  give that plugin singleclick priority, if listenToSingleclick and singleclickPriority is high
// It should happen anyway,  but does not always,  especially if the other plugin is later reopened.
function onPluginOpened(p) {
    if (W.plugins[p].listenToSingleclick && W.plugins[p].singleclickPriority == 'high') {
        singleclick.register(p, 'high');
    }
}

// When another plugin closes and has high singleclickpriority,  it returns single click to the default picker (not here as it should),
// so instead register this plugin as priority high,  (take back priority).
function onPluginClosed(p) {
    if (p !== name && W.plugins[p].singleclickPriority == 'high') {
        console.log('on plugin closed:', p, '  This plugin gets priority:', name);
        singleclick.register(name, 'high');
    }
}

function capStr(s) {
    return (s.slice(0, 1).toUpperCase() + s.slice(1)).replace(/([A-Z])/g, ' $1').trim();
}

/** returns either windy ts or ownTs,  depending on useOwnTs, *  thus remembers ownTs,  when going back and forth between windy or useOwn*/
function getts() {
    return useOwnTime ? ownTs : store.get('timestamp');
}

function onTimestamp(ts) {
    drawLines(ts); // drawLines 1st since this calculates the sublunar and solar pos,  required for geodeseic lines
    getSunTimes();
    drawTimezones();
}

function drawLines(ts) {
    //send timestamp to drawL function
    if (typeof ts !== 'number') {
        let o = store.get('overlay');
        ts = o == 'satellite' ? store.get('satelliteTimestamp') : o == 'radar' ? store.get('radarTimestamp') : store.get('timestamp');
    }
    drawLinesFxs.drawLines(useOwnTime ? ownTs : ts);
}

function drawTimezones() {
    store.get('day-night-timezone-opacity');
    if (store.get('day-night-show-timezones')) {
        displayZones(getts(), true);
    }
}

function toggleTimezones(e) {
    if (e) displayZones(getts(), true);
    else removeZones();
}

function togglePickerTimezone(e) {
    if (e == false) removeTzPoly();
    else if (pickerT.isOpen) {
        let pos = store.get('pickerLocation');
        let tzgj = findTzPoly(pos.lon, pos.lat);
        let rdst = ruleAndDST(tzgj, getts());
        let absOff = abs(rdst.offset);
        showTzPoly(tzgj, absOff % 2 == 0 ? 'red' : absOff % 2 == 1 ? 'blue' : 'orange');
    }
}

function changePickerSide(side) {
    if (side == 'left') {
        pickerT.addLeftPlugin(name);
        pickerT.remRightPlugin(name);
    } else {
        pickerT.addRightPlugin(name);
        pickerT.remLeftPlugin(name);
    }
    let pickerParams = pickerT.getParams();
    if (pickerParams) getSunTimes(pickerParams);
}

/** Day of the year,  from timestamp,  day 0 = 1st of Jan */
function getDayOfYear(timestamp) {
    return floor((timestamp - yearStart) / dayMs);
}

/** get date string from day of the year */
function getDate(doty) {
    const mnths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dt = new Date(yearStart + doty * dayMs);
    return ('00' + dt.getUTCDate()).slice(-2) + '-' + mnths[dt.getUTCMonth()];
}

//// left pane UI components

//// SunCalc.times consist of [degree, start name , end name]  ..now extend these arrays with:
//// an object:   {storeName, val, description, toggle function}

SunCalc.addTime(60, 'customRise', 'customSet');
SunCalc.addTime(-0.133, 'moonRise', 'moonSet');
SunCalc.addTime(20, 'moonCusRise', 'moonCusSet');

/**
 * ar of times
 * [name, description]
 */
let ar = [
    ['sun-gold', 'Golden hour end & start'],
    ['sun-rise-start', 'Sunrise end & Sunset start'],
    ['sun-rise-set', 'Sunrise & Sunset'],
    ['sun-dusk-dawn', 'Dawn start & Dusk end'],
    ['sun-nautical', 'Nautical dawn & dusk'],
    ['sun-night', 'Night end & start'],
    ['sun-custom', 'Custom'],
    ['moon-rise-set', 'Moon Rise & Set'],
    ['moon-custom', 'Moon Custom'],
];

/**
 *  Suncalc.times:
 *  [alt (degrees above horizon),
 *  name start,
 *  name end,
 *  { description, storeName, toggle fun, val: true|false}]
 */
SunCalc.times.forEach((t, i) => {
    store.insert(ar[i][0], { def: false, allowed: [true, false], save: true });
    t.push({
        storeName: ar[i][0],
        val: store.get(ar[i][0]),
        description: ar[i][1],
        toggle: function (val) {
            t[3].val = val;
            store.set(t[3].storeName, val);
            drawLines(useOwnTime ? ownTs : null);
            timeRows[i].style.display = t[3] ? 'table-row' : 'none';
            if (store.get('day-night-times-4picker') == i) {
                store.set('day-night-times-4picker', -1);
                getSunTimes();
            }
        },
    });
});

createMapLayers(); //only do this now,  after times initiated

store.insert('day-night-custom-altitude', {
    def: 20,
    allowed: v => v >= -90 && v <= 90,
    save: true,
});
SunCalc.times[6][0] = store.get('day-night-custom-altitude');

store.insert('day-night-custom-moon-altitude', {
    def: 20,
    allowed: v => v >= -90 && v <= 90,
    save: true,
});
SunCalc.times[8][0] = store.get('day-night-custom-moon-altitude');

// prettier-ignore
{
    store.insert('day-night-opacity',               { def: 0.1, allowed: v => v >= 0 && v <= 0.5,   save: true });
    store.insert('day-night-utc-local',             { def: 'local', allowed: ['utc', 'local'],      save: true });
    store.insert('day-night-show-timezones',        { def: false, allowed: [true, false],           save: true });
    store.insert('day-night-show-picker-timezone',  { def: false, allowed: [true, false],           save: true });
    store.insert('day-night-timezone-opacity',      { def: 0.2, allowed: v => v >= 0 && v <= 1,     save: true });
    store.insert('day-night-show-sun-geodesic',     { def: false, allowed: [true, false],            save: true });
    store.insert('day-night-show-moon-geodesic',    { def: false, allowed: [true, false],            save: true });
    store.insert('day-night-show-sun',              { def: true, allowed: [true, false],            save: true });
    store.insert('day-night-show-moon',             { def: true, allowed: [true, false],            save: true });
}

// done in svelte

store.insert('day-night-times-4picker', {
    def: 2,
    allowed: n => Number(n) >= -1 && Number(n) < 10,
    save: true,
});

function makeUI() {
    for (let togSec of node.querySelectorAll('.toggle-section')) {
        store.insert('dayNight_' + togSec.dataset.ref, {
            def: false,
            allowed: [true, false],
            save: true,
        });
    }

    SunCalc.times.forEach((t, i) => {
        let tr = document.createElement('tr');
        refs.dayNightSunTable.appendChild(tr);
        let cb = tr.appendChild(document.createElement('td')).appendChild(document.createElement('div'));
        cb.innerHTML = t[3].description + ':&nbsp;&nbsp;';
        cb.classList.add('checkbox');
        cb.classList[t[3].val ? 'remove' : 'add']('checkbox--off');

        cb.addEventListener('click', () => {
            cb.classList.toggle('checkbox--off');
            //store.set(t[3].storeName, !cb.classList.contains("checkbox--off"));
            t[3].toggle(!cb.classList.contains('checkbox--off'));
        });

        ////add description and degrees to table
        let alt = tr.appendChild(document.createElement('td'));
        alt.innerHTML = t[0] + '&deg;';
        if (i == 6) refs.customAltVal = alt;
        if (i == 8) refs.customMoonAltVal = alt;
    });

    ////times table

    let storedRow = store.get('day-night-times-4picker');

    SunCalc.times.forEach((t, i) => {
        let row = document.createElement('tr');
        timeRows[i] = row;
        $('tbody', refs.dayNightTimesTable).appendChild(row);

        //add description and degrees t table
        timeTds[i] = [];
        [0, 1].forEach(k => {
            row.appendChild(document.createElement('td')).innerHTML = capStr(t[k + 1]);
            row.appendChild((timeTds[i][k] = document.createElement('td')));
        });
        row.style.display = t[3] ? 'table-row' : 'none';
        row.addEventListener('click', () => {
            timeRows.forEach((r, ii) => {
                if (i == ii) return;
                r.classList.remove('selected');
            });
            row.classList.toggle('selected');
            store.set('day-night-times-4picker', row.classList.contains('selected') ? i : -1);
        });

        if (storedRow !== -1 && i == storedRow) row.classList.add('selected');
    });
    refs.clearPicker.addEventListener('click', () => {
        store.set('day-night-times-4picker', -1);
        timeRows.forEach(row => row.classList.remove('selected'));
    });

    refs.customAlt.addEventListener('input', e => {
        let v = Number(e.target.value);
        store.set('day-night-custom-altitude', v);
        SunCalc.times[6][0] = v;
        refs.customAltVal.innerHTML = v + '&deg;';
        drawLines();
        getSunTimes();
    });
    refs.customAlt.value = Number(store.get('day-night-custom-altitude'));

    refs.customMoonAlt.addEventListener('input', e => {
        let v = Number(e.target.value);
        store.set('day-night-custom-moon-altitude', v);
        SunCalc.times[8][0] = v;
        refs.customMoonAltVal.innerHTML = v + '&deg;';
        drawLines();
        getSunTimes();
    });
    refs.customMoonAlt.value = Number(store.get('day-night-custom-moon-altitude'));

    refs.opacity.addEventListener('input', e => {
        let v = Number(e.target.value);
        store.set('day-night-opacity', v);
        drawLinesFxs.setOpacity(v);
    });
    refs.opacity.value = Number(store.get('day-night-opacity'));

    refs.tzOpacity.addEventListener('input', e => {
        let v = Number(e.target.value);
        v = Math.pow(v, 2);
        store.set('timezone-opacity', v);
        zoneOpacity(v);
    });
    let znOp = Number(store.get('day-night-timezone-opacity'));
    refs.tzOpacity.value = Math.pow(znOp, 0.5);
    zoneOpacity(znOp);

    const onFullyearTime = v => {
        ownTime = v * 1000 * 60;
        let d = new Date(ownTime);
        ownTs = yearStart + ownDoty * dayMs + ownTime;
        drawLines(ownTs);
        refs.valFullyearTime.innerHTML = ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2);
        drawTimezones();
        getSunTimes();
    };
    refs.fullyearTime.addEventListener('input', e => onFullyearTime(Number(e.target.value)));
    refs.fullyearTime.value = floor(ownTime / 60000);
    //onFullyearTime(floor(ownTime / 60000));

    const onFullyearDate = v => {
        if (!useOwnTime) return;
        ownDoty = v;
        ownTs = yearStart + ownDoty * dayMs + ownTime;
        drawLines(ownTs);
        refs.valFullyearDate.innerHTML = getDate(v);
        drawTimezones();
        getSunTimes();
    };
    refs.fullyearDate.addEventListener('input', e => onFullyearDate(Number(e.target.value)));
    refs.fullyearDate.value = ownDoty;
    //onFullyearDate(ownDoty);

    const initSetting = setting => {
        let opts = Array.from(setting.querySelectorAll('.select-setting'));

        if (opts.length == 0) {
            // if not opt then is checkbox,
            let el = setting.firstChild;
            el.classList[store.get(setting.dataset.ref) ? 'remove' : 'add']('checkbox--off');

            setting.addEventListener('click', e => {
                el.classList.toggle('checkbox--off');
                store.set(setting.dataset.ref, !el.classList.contains('checkbox--off'));
            });
        } else {
            opts.forEach(e => {
                if (setting.dataset.ref == 'select-time') {
                    if (e.dataset.do == 'windy') e.classList.add('selected');
                } else {
                    if (store.get(setting.dataset.ref) == e.dataset.do) e.classList.add('selected');
                }

                e.addEventListener('click', () => {
                    opts.forEach(ee => ee.classList.remove('selected'));
                    e.classList.add('selected');
                    if (setting.dataset.ref == 'select-time') {
                        useOwnTime = e.dataset.do !== 'windy';
                        store.set('overlay', useOwnTime ? 'topoMap' : userSelOverlay);
                        setUseOwnTime(useOwnTime);
                        if (useOwnTime) {
                            onFullyearDate(ownDoty);
                            onFullyearTime(floor(ownTime / 60000));
                        }
                        setTimeout(() => (refs.scrollable.scrollTop = refs.scrollable.scrollHeight), 100);
                    } else store.set(setting.dataset.ref, e.dataset.do);
                });
            });
        }
    };
    for (let setting of refs.dayNightSettings.rows) initSetting(setting);
    for (let setting of refs.sunMoonSettings.rows) initSetting(setting);

    ////toggle section visibility

    for (let togSec of node.querySelectorAll('.toggle-section')) {
        if (store.get('dayNight_' + togSec.dataset.ref)) togSec.classList.add('off');
        togSec.addEventListener('click', () => {
            togSec.classList.toggle('off');
            store.set('dayNight_' + togSec.dataset.ref, togSec.classList.contains('off'));
        });
    }
    toggleTimezones(store.get('day-night-show-timezones'));
}

function setURL(p, ts) {
    loc.setUrl(name, {
        lat: p.lat.toFixed(5),
        lon: p.lon.toFixed(5),
        time: new Date(ts || store.get('timestamp')).toISOString().slice(0, 16) + 'Z',
    });
}

////Detect picker position and set times and also TZ detail

let lastlon = null,
    lastlat = null,
    lastTzOffs = null,
    ruleExists,
    lastTs = 0;

let tzRefs = ['tzName', 'tzOffset', 'tzOffsetDST', 'tzRule', 'tzBeg', 'tzEnd'];

/**
 *
 * @param {*} e {lat, lon}
 * @returns undefined
 * Fills table and picker with times.
 * gets tz detail and fills table and draws poly
 */
function getSunTimes(e) {
    // if e is object with {lat}  it must be from "sun-moon" or "custom-picker",  else ignore:
    if (e && e.lat !== undefined && e.source !== 'custom-picker' && e.source !== 'sun-moon') return; // for now ignore the mobile picker

    if (e && e.source) lastLatLngSrc = e.source;

    let { tzSection, tzName, tzOffset, tzOffsetDST, tzRule, tzBeg, tzEnd } = refs;

    if (e === void 0 || e.lat === void 0) {
        if (pickerT.isOpen) {
            e = store.get('pickerLocation');
        } else {
            return;
        }
    }
    if (e.lon === void 0) e.lon = e.lng; // if comes from leaflet marker

    let dt = new Date(getts());
    let times = SunCalc.getTimes(dt, e.lat, e.lon);

    // Timezones 1st,  to obtain tz offset which is required for local times in picker and table.
    if (lastlon === null || abs(lastlon - e.lon) > 0.1 || abs(lastlat - e.lat) > 0.1 || abs(lastTs - dt.getTime()) > h1) {
        let tzgj = findTzPoly(e.lon, e.lat);
        if (tzgj && tzgj.properties) {
            //otherwise data not yet loaded or could not look up
            let {
                properties: { tzid },
            } = tzgj;
            let rdst = ruleAndDST(tzgj, dt.getTime());
            let { offset, rule, baseoff, ruleDescription } = rdst;
            if (store.get('day-night-show-picker-timezone')) {
                let absOff = abs(offset);
                showTzPoly(tzgj, absOff % 2 == 0 ? 'red' : absOff % 2 == 1 ? 'blue' : 'orange');
            }

            lastTzOffs = offset;
            ((lastlon = e.lon), (lastlat = e.lat));
            lastTs = dt.getTime();
            tzName.innerHTML = tzid;
            tzOffset.innerHTML = (baseoff > 0 ? '+' : '') + baseoff;
            tzOffsetDST.innerHTML = (offset > 0 ? '+' : '') + offset;

            let dayStr = s => {
                let ord = n => (n > 0 ? ['th', 'st', 'nd', 'rd'][(n > 3 && n < 21) || n % 10 > 3 ? 0 : n % 10] : '');
                return s.indexOf('>=') >= 0
                    ? (a => (
                          (a = s.split('>=')),
                          a[1] == 1 ? 'the 1st ' + a[0] : a[1] == 8 ? 'the 2nd ' + a[0] : 'the 1st ' + a[0] + ' from the ' + a[1] + ord(a[1])
                      ))()
                    : isNaN(s)
                      ? 'the ' + s.replace(/([A-Z])/g, ' $1').trim()
                      : 'the ' + s + ord(s);
            };

            if (ruleDescription) {
                tzSection.classList.remove('collapsed', 'hide-rows');
                ruleExists = true;
                let s = ruleDescription.beg.save,
                    b = 'beg',
                    e = 'end';
                if (s == 0) {
                    s = ruleDescription.end.save;
                    b = 'end';
                    e = 'beg';
                }
                tzRule.innerHTML = `${rule}: Save: ${s}`;
                tzBeg.innerHTML = `At ${ruleDescription[b].at} on ${dayStr(ruleDescription[b].day)} of ${ruleDescription[b].month}`;
                tzEnd.innerHTML = `At ${ruleDescription[e].at} on ${dayStr(ruleDescription[e].day)} of ${ruleDescription[e].month}`;
                [tzBeg, tzEnd].forEach((t, i, a) => {
                    t.classList[a[i].innerHTML.length > 33 || a[1 - i].innerHTML.length > 33 ? 'add' : 'remove']('small');
                });
            } else {
                ruleExists = false;
                tzRule.innerHTML = 'No daylight saving time';
                tzSection.classList.add('hide-rows');
            }
        }
    }

    // Fill the picker and the table
    let html = '',
        t4p = store.get('day-night-times-4picker'),
        tz = store.get('day-night-utc-local');

    SunCalc.times.forEach((t, i) => {
        [1, 2].forEach(k => {
            if (times[t[k]]) {
                const timestr = offs =>
                    (offs ? new Date(times[t[k]].getTime() + offs * h1) : times[t[k]]).toISOString().slice(11, 16) + (offs ? '' : 'z');

                timeTds[i][k - 1].innerHTML = !(times[t[k]] instanceof Date)
                    ? times[t[k]]
                    : tz == 'utc'
                      ? timestr()
                      : lastTzOffs != null
                        ? timestr(lastTzOffs)
                        : '';

                if (t4p == i) {
                    html += `
                            ${capStr(t[k])}: ${!(times[t[k]] instanceof Date) ? times[t[k]] : timestr()}
                            ${!(times[t[k]] instanceof Date) ? '' : lastTzOffs ? ', ' + timestr(lastTzOffs) : ''}
                            ${k == 1 ? '<br>' : ''}`;
                }
            }
        });
    });
    //if (pickerT.isOpen) {  //no really needed,  wont happen if closed
    if (store.get('day-night-picker-side') == 'right') {
        if (pickerT.getRightPlugin() == name) pickerT.fillRightDiv(html);
    } else {
        if (pickerT.getLeftPlugin() == name) pickerT.fillLeftDiv(html, true);
    }

    // set the URL
    setURL(e, store.get('timestamp'));

    // moon
    drawMoon(dt, e.lat, e.lon);

    //geodesic Lines
    if (store.get('day-night-show-sun-geodesic')) drawLine('sun', e, drawLinesFxs.getSunPos());
    else removeLines('sun');
    if (store.get('day-night-show-moon-geodesic')) drawLine('moon', e, drawLinesFxs.getMoonPos());
    else removeLines('moon');
}

function collapseTz() {
    if (!ruleExists) {
        refs.tzSection.classList.add('collapsed', 'hide-rows');
    }
}

function clearSunTimesOnPickerClose(e) {
    if (e == undefined || e == 'picker') return; // this is windy mobile picker,  dont clear,  only clear when my picker closes
    if (lastLatLngSrc == 'custom-picker') clearSunTimes(); //dont clear if sun-moon is using it.
}

function clearSunTimes(e) {
    SunCalc.times.forEach((t, i) => [0, 1].forEach(k => (timeTds[i][k].innerHTML = '')));
    ruleExists = false;
    tzRefs.forEach(e => (refs[e].innerHTML = ''));
    collapseTz();
    removeTzPoly();
    removeLines();
    drawMoon(new Date(getts())); // draw moon for your current position
}

///// extra work wiht sun position plugin

let sunPosMarker;

function getSunTimesFromSunPos(e) {
    //can come from either opening or moving,   and add source.
    let pos = e.latlng || e._latlng;
    pos.source = 'sun-moon';
    getSunTimes(pos);
}

function watchForSunPosOpen(e) {
    if (e == 'sun-moon') {
        //pickerT.removeMarker(); // close my picker

        map$1.eachLayer(layer => {
            if (layer.options && layer.options.icon && layer.options.icon && layer.options.icon.options.className == 'icon-dot') {
                sunPosMarker = layer;
                sunPosMarker.on('drag', getSunTimesFromSunPos);
                sunPosMarker.on('move', getSunTimesFromSunPos);
                if (layer._latlng) {
                    getSunTimesFromSunPos(layer);
                }
            }
        });
    }
}

function watchForSunPosClosed(e) {
    if (e == 'sun-moon') {
        if (sunPosMarker) {
            // prob not needed
            sunPosMarker.off('drag');
            sunPosMarker.off('move');
        }
        if (lastLatLngSrc == 'sun-moon') clearSunTimes();
    }
}

/* src/day-night.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-ip1qa7", "#windy-plugin-day-night-info.svelte-ip1qa7.svelte-ip1qa7{box-sizing:border-box;position:fixed;top:8px;bottom:150px;left:8px;border-radius:10px;padding:5px 0px 4px 2px;width:350px;max-height:100vh;line-height:1;font-size:13px;transition:max-height 0.5s ease-out}#windy-plugin-day-night-info.svelte-ip1qa7 .closing-x.svelte-ip1qa7{display:block;top:-10px;right:-15px;margin:5px;font-size:30px}#windy-plugin-day-night-info.svelte-ip1qa7 .corner-handle.svelte-ip1qa7{box-sizing:border-box;position:absolute;top:100%;left:100%;z-index:10;margin-top:-23px;margin-left:-23px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-day-night-info.svelte-ip1qa7 .corner-handle.svelte-ip1qa7::before{box-sizing:border-box;position:absolute;top:5px;left:5px;border-right:5px solid rgba(230, 230, 230, 0.5);border-bottom:5px solid rgba(230, 230, 230, 0.5);border-bottom-right-radius:10px;width:20px;height:20px;background-color:transparent;content:' '}#windy-plugin-day-night-info.svelte-ip1qa7 .corner-handle-top.svelte-ip1qa7{box-sizing:border-box;position:absolute;top:0%;left:0%;z-index:10;margin-top:-17px;margin-left:-17px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-day-night-info.svelte-ip1qa7 .corner-handle-top.svelte-ip1qa7::before{box-sizing:border-box;position:absolute;right:5px;bottom:5px;border-top:5px solid rgba(230, 230, 230, 0.5);border-top-left-radius:10px;border-left:5px solid rgba(230, 230, 230, 0.5);width:20px;height:20px;background-color:transparent;content:' '}.embed-window.svelte-ip1qa7 .checkbox.svelte-ip1qa7{position:relative;top:0.1em}.embed-window.svelte-ip1qa7 .checkbox.svelte-ip1qa7::before{margin-right:0px}.embed-window.svelte-ip1qa7 [data-ref='messageDiv'].svelte-ip1qa7{margin-top:3px;font-size:0.8em}.embed-window.svelte-ip1qa7 .hidden.svelte-ip1qa7{display:none}");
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
	let div29;
	let div2;
	let t5;
	let div3;
	let t6;
	let div4;
	let t7;
	let div28;
	let div5;
	let t9;
	let div27;
	let div6;
	let t11;
	let div7;
	let t21;
	let div8;
	let t23;
	let div9;
	let t31;
	let div10;
	let t33;
	let div11;
	let t36;
	let div12;
	let t38;
	let div19;
	let div18;
	let svg;
	let image;
	let path;
	let t39;
	let div17;
	let t47;
	let div20;
	let t49;
	let div21;
	let t63;
	let div22;
	let t65;
	let div23;
	let t93;
	let div26;
	let div24;
	let t95;
	let div25;
	let table7;
	let tbody6;
	let tr21;
	let t99;
	let tr22;
	let td40;
	let t101;
	let td41;
	let t102;
	let td42;
	let input5;
	let t103;
	let footer;
	let current;
	let mounted;
	let dispose;

	footer = new Footer({
			props: { onFooterClick: /*onFooter*/ ctx[9] }
		});

	return {
		c() {
			div1 = element("div");
			span0 = element("span");
			t0 = text(" ");
			t1 = space();
			span1 = element("span");
			span1.textContent = "Day-Night Menu";
			t3 = space();
			div0 = element("div");
			t4 = space();
			div29 = element("div");
			div2 = element("div");
			t5 = space();
			div3 = element("div");
			t6 = space();
			div4 = element("div");
			t7 = space();
			div28 = element("div");
			div5 = element("div");
			div5.textContent = "Day Night";
			t9 = space();
			div27 = element("div");
			div6 = element("div");
			div6.textContent = "Select lines";
			t11 = space();
			div7 = element("div");
			div7.innerHTML = `<table id="day-night-sun-table" data-ref="dayNightSunTable"><tbody></tbody></table> <table><tbody><tr><td>Custom:</td> <td><input data-ref="customAlt" type="range" class="myrange" min="-89" max="89"/></td></tr> <tr><td>Custom Moon:</td> <td><input data-ref="customMoonAlt" type="range" class="myrange" min="-89" max="89"/></td></tr> <tr><td>Opacity:</td> <td><input data-ref="opacity" type="range" class="myrange" step="0.01" min="0" max="1"/></td></tr></tbody></table>`;
			t21 = space();
			div8 = element("div");
			div8.textContent = "Sun and Moon Position:";
			t23 = space();
			div9 = element("div");
			div9.innerHTML = `<table data-ref="sunMoonSettings"><tr data-ref="day-night-show-sun"><td class="checkbox" style="white-space:nowrap" colspan="2">Show subsolar position.</td></tr> <tr data-ref="day-night-show-moon"><td class="checkbox" style="white-space:nowrap" colspan="2">Show sublunar position.</td></tr> <tr data-ref="day-night-show-sun-geodesic"><td class="checkbox" style="white-space:nowrap" colspan="2">Show line from picker to sun.</td></tr> <tr data-ref="day-night-show-moon-geodesic"><td class="checkbox" style="white-space:nowrap" colspan="2">Show line from picker to moon.</td></tr></table>`;
			t31 = space();
			div10 = element("div");
			div10.textContent = "Sun and Moon Times:";
			t33 = space();
			div11 = element("div");
			div11.innerHTML = `<table data-ref="dayNightTimesTable"><tbody><tr><td colspan="4" class="comment">Select time-pair to display in the picker, or <span data-ref="clearPicker"><u>clear picker</u></span></td></tr></tbody></table>`;
			t36 = space();
			div12 = element("div");
			div12.textContent = "Moon:";
			t38 = space();
			div19 = element("div");
			div18 = element("div");
			svg = svg_element("svg");
			image = svg_element("image");
			path = svg_element("path");
			t39 = space();
			div17 = element("div");
			div17.innerHTML = `<div data-ref="waxWane">wax</div> <div data-ref="phase">phase</div> <div data-ref="fraction">Fraction</div> <div data-ref="nextFull">next full</div>`;
			t47 = space();
			div20 = element("div");
			div20.textContent = "Time zone detail:";
			t49 = space();
			div21 = element("div");
			div21.innerHTML = `<table id="day-night-tz-detail"><tbody><tr><td colspan="2" class="comment">Time zone detail of the picker position.</td></tr> <tr><td>Time zone:</td><td data-ref="tzName"></td></tr> <tr><td>Offset:</td><td data-ref="tzOffsetDST"></td></tr> <tr class="hideable"><td>Base offset:</td><td data-ref="tzOffset"></td></tr> <tr><td>DST Rule:</td><td data-ref="tzRule"></td></tr> <tr class="hideable"><td>Begin:</td><td data-ref="tzBeg"></td></tr> <tr class="hideable"><td>End:</td><td data-ref="tzEnd"></td></tr></tbody></table>`;
			t63 = space();
			div22 = element("div");
			div22.textContent = "Settings:";
			t65 = space();
			div23 = element("div");
			div23.innerHTML = `<table data-ref="dayNightSettings"><colgroup><col style="width:30%"/> <col style="width:35%"/> <col style="width:35%"/></colgroup> <tbody><tr data-ref="select-time"><td>Time span:</td> <td data-do="windy" class="select-setting">Windy Calendar</td> <td data-do="own" class="select-setting">Full year</td></tr> <tr data-ref="day-night-utc-local"><td>Picker time:</td> <td data-do="utc" class="select-setting">UTC</td> <td data-do="local" class="select-setting">Local</td></tr> <tr data-ref="day-night-picker-side"><td>Picker side:</td> <td data-do="left" class="select-setting">Left</td> <td data-do="right" class="select-setting">Right</td></tr> <tr data-ref="day-night-show-timezones"><td class="checkbox" style="white-space:nowrap" colspan="2">Show time zones.</td></tr> <tr data-ref="day-night-show-picker-timezone"><td class="checkbox" style="white-space:nowrap" colspan="2">Show tz at picker.</td></tr></tbody></table> <table><tbody><tr><td>Tz opacity:</td> <td colspan="2"><input data-ref="tzOpacity" type="range" class="myrange" min="0" max="1" step="0.01"/></td></tr></tbody></table>`;
			t93 = space();
			div26 = element("div");
			div24 = element("div");
			div24.textContent = "Select date:";
			t95 = space();
			div25 = element("div");
			table7 = element("table");
			tbody6 = element("tbody");
			tr21 = element("tr");
			tr21.innerHTML = `<td>Time:</td> <td data-ref="valFullyearTime"></td> <td><input data-ref="fullyearTime" type="range" class="myrange" min="0" max="1440"/></td>`;
			t99 = space();
			tr22 = element("tr");
			td40 = element("td");
			td40.textContent = "Date:";
			t101 = space();
			td41 = element("td");
			t102 = space();
			td42 = element("td");
			input5 = element("input");
			t103 = space();
			create_component(footer.$$.fragment);
			attr(span0, "class", "checkbox svelte-ip1qa7");
			attr(span0, "data-tooltip", `Picker focuses on the ${/*title*/ ctx[6]} plugin.`);
			toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[0].isFocused);
			set_style(span1, "cursor", `pointer`);
			attr(div0, "data-ref", "messageDiv");
			attr(div0, "class", "hidden svelte-ip1qa7");
			attr(div1, "class", "embed-window svelte-ip1qa7");
			attr(div2, "class", "closing-x svelte-ip1qa7");
			attr(div3, "data-ref", "cornerHandle");
			attr(div3, "class", "corner-handle svelte-ip1qa7");
			attr(div4, "data-ref", "cornerHandleTop");
			attr(div4, "class", "corner-handle-top svelte-ip1qa7");
			attr(div5, "class", "plugin__title");
			attr(div6, "class", "toggle-section checkbox open size-l");
			attr(div6, "data-ref", "toggleLines");
			attr(div7, "class", "section");
			attr(div8, "class", "toggle-section checkbox open size-l");
			attr(div8, "data-ref", "toggleTimes");
			attr(div9, "class", "section");
			attr(div10, "class", "toggle-section checkbox open size-l");
			attr(div10, "data-ref", "toggleTimes");
			attr(div11, "class", "section");
			attr(div12, "class", "toggle-section checkbox open size-l");
			attr(div12, "data-ref", "toggleTimes");
			attr(image, "data-ref", "moonImg");
			attr(image, "x", "0.01");
			attr(image, "y", "0.01");
			attr(image, "width", "29.8");
			attr(image, "height", "29.8");
			attr(path, "data-ref", "moonTerm");
			attr(path, "fill", "rgba(5,5,5)");
			attr(svg, "width", "75");
			attr(svg, "height", "75");
			attr(svg, "viewBox", "0 0 30 30");
			set_style(svg, "background-color", "transparent");
			attr(div17, "class", "moon-detail");
			attr(div18, "class", "moon-wrap");
			attr(div19, "class", "section");
			attr(div20, "class", "toggle-section checkbox open size-l");
			attr(div20, "data-ref", "toggleTz");
			attr(div21, "data-ref", "tzSection");
			attr(div21, "class", "section tz-section collapsed");
			attr(div22, "class", "toggle-section checkbox open size-l");
			attr(div22, "data-ref", "toggleSettings");
			attr(div23, "class", "section");
			attr(div24, "class", "toggle-section checkbox open size-l");
			attr(td41, "data-ref", "valFullyearDate");
			attr(input5, "data-ref", "fullyearDate");
			attr(input5, "type", "range");
			attr(input5, "class", "myrange");
			attr(input5, "step", "1");
			attr(input5, "min", "0");
			attr(input5, "max", new Date().getUTCFullYear() % 4 == 0 ? '365' : '364');
			attr(div26, "data-ref", "full-year");
			toggle_class(div26, "hidden", !/*useOwnTime*/ ctx[4]);
			attr(div27, "class", "scrollable");
			attr(div27, "data-ref", "scrollable");
			attr(div28, "class", "flex-container");
			attr(div29, "id", `${/*name*/ ctx[7]}-info`);
			attr(div29, "class", "bg-transparent dark-content svelte-ip1qa7");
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
			insert(target, div29, anchor);
			append(div29, div2);
			append(div29, t5);
			append(div29, div3);
			/*div3_binding*/ ctx[13](div3);
			append(div29, t6);
			append(div29, div4);
			/*div4_binding*/ ctx[14](div4);
			append(div29, t7);
			append(div29, div28);
			append(div28, div5);
			append(div28, t9);
			append(div28, div27);
			append(div27, div6);
			append(div27, t11);
			append(div27, div7);
			append(div27, t21);
			append(div27, div8);
			append(div27, t23);
			append(div27, div9);
			append(div27, t31);
			append(div27, div10);
			append(div27, t33);
			append(div27, div11);
			append(div27, t36);
			append(div27, div12);
			append(div27, t38);
			append(div27, div19);
			append(div19, div18);
			append(div18, svg);
			append(svg, image);
			/*image_binding*/ ctx[15](image);
			append(svg, path);
			append(div18, t39);
			append(div18, div17);
			append(div27, t47);
			append(div27, div20);
			append(div27, t49);
			append(div27, div21);
			append(div27, t63);
			append(div27, div22);
			append(div27, t65);
			append(div27, div23);
			append(div27, t93);
			append(div27, div26);
			append(div26, div24);
			append(div26, t95);
			append(div26, div25);
			append(div25, table7);
			append(table7, tbody6);
			append(tbody6, tr21);
			append(tbody6, t99);
			append(tbody6, tr22);
			append(tr22, td40);
			append(tr22, t101);
			append(tr22, td41);
			append(tr22, t102);
			append(tr22, td42);
			append(td42, input5);
			append(div28, t103);
			mount_component(footer, div28, null);
			/*div29_binding*/ ctx[16](div29);
			current = true;

			if (!mounted) {
				dispose = [
					listen(span0, "click", /*focus*/ ctx[8]),
					listen(span1, "click", /*click_handler*/ ctx[11]),
					listen(div2, "click", /*click_handler_1*/ ctx[12])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (!current || dirty & /*thisPlugin*/ 1) {
				toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[0].isFocused);
			}

			if (!current || dirty & /*useOwnTime*/ 16) {
				toggle_class(div26, "hidden", !/*useOwnTime*/ ctx[4]);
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
				detach(div29);
			}

			/*div3_binding*/ ctx[13](null);
			/*div4_binding*/ ctx[14](null);
			/*image_binding*/ ctx[15](null);
			destroy_component(footer);
			/*div29_binding*/ ctx[16](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	const { title, name } = config;
	const { log } = console;
	const thisPlugin = plugins[name];
	let node;
	let mainDiv;
	let cornerHandle, cornerHandleTop;
	let closeButtonClicked;
	let marker;
	let useOwnTime = false;
	let moonImg;

	store.insert('day-night-picker-side', {
		def: 'right',
		allowed: ['left', 'right'],
		save: true
	});

	// the checkbox on the left of the embed-window allows the user to activate the picker for this plugin (focus).
	// The picker will then display info in the left or right picker divs for this plugin.
	function focus() {
		for (let p in plugins) {
			if (p.includes('windy-plugin') && p !== name && plugins[p].defocus) {
				plugins[p].defocus();
			}
		}

		$$invalidate(0, thisPlugin.isFocused = true, thisPlugin);
		let pickerSide = store.get('day-night-picker-side');

		// The pickerCtrl module maintains a list of plugins (LIFO) which uses either the left or right divs.
		// If you plan to use the left or right div,  add the name of this plugin to the picker,  with the following function:
		marker = getPickerMarker();

		marker[pickerSide == 'right'
		? 'addRightPlugin'
		: 'addLeftPlugin'](name);

		if (marker?.getParams()) {
			marker.openMarker(marker.getParams());
		}
	}

	function defocus() {
		$$invalidate(0, thisPlugin.isFocused = false, thisPlugin);
	}

	const onFooter = open => {
		
	}; //if (open) log('Footer open');
	//else log('footer closed');

	/** set by main program */
	function setUseOwnTime(uot) {
		$$invalidate(4, useOwnTime = uot);
	}

	onMount(() => {
		log("on mount");
		init(thisPlugin, setUseOwnTime);
		node = document.getElementById('plugin-' + thisPlugin.ident);
		if (isMobileOrTablet) node.style.pointerEvents = 'initial';

		//  Info for this plugin is placed in a div appended to document.body,  get wrapDiv gets this div and creates it if needed.
		const wrapDiv = getWrapDiv();

		wrapDiv.appendChild(mainDiv);

		// Add handles to the Info div,  can be resized.
		makeBottomRightHandle(cornerHandle, mainDiv);

		makeTopLeftHandle(cornerHandleTop, mainDiv);

		// At the moment,  tablets do not show embedded plugins correctly,  this is a fix
		embedForTablet(thisPlugin);

		//// Should not be needed later
		// register if the user closed the plugin with button.  This will allow the plugin to be closed completely.
		// if the plugin is closed programatically by another plugin,  it will be reopened.
		node.querySelector(':scope > .closing-x').addEventListener('click', () => closeButtonClicked = true);

		//
		focus();

		$$invalidate(0, thisPlugin.focus = focus, thisPlugin);
		$$invalidate(0, thisPlugin.defocus = defocus, thisPlugin);
		getLastUpdate().then(upd => upd);
	});

	onDestroy(() => {
		mainDiv.remove();
		document.body.classList.remove(`on${name}-info`);

		//// This reopens the plugin if it is closed by another embedded plugin.
		//   It should not be needed later,   then the whole plugin can then be moved into svelte,
		//   open() requires an object
		if (!closeButtonClicked) setTimeout(() => thisPlugin.open({})); else closeCompletely();
	}); ////

	const onopen = _params => {
		if (_params && 'lon' in _params && !isNaN(_params.lat) && !isNaN(_params.lon)) {
			// Important:  onopen may actually occur before onmount (race condition).   So getPickerMarker here also.
			marker = getPickerMarker();

			_params.lat = +_params.lat;
			_params.lon = +_params.lon;
			marker.openMarker(_params);
			map$1.setView(_params);

			// if _params from context menu,  will not contain time.
			if (_params.time && new Date(_params.time)) {
				store.set('timestamp', new Date(_params.time).getTime());
			}
		}
	};

	const click_handler = () => {
		showInfo(name);
		focus(); // not sure if opening the info,  should focus the picker,  but seems to make sense intuitively
	};

	const click_handler_1 = () => {
		document.body.classList.remove(`on${name}-info`);
	};

	function div3_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandle = $$value;
			$$invalidate(2, cornerHandle);
		});
	}

	function div4_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandleTop = $$value;
			$$invalidate(3, cornerHandleTop);
		});
	}

	function image_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			moonImg = $$value;
			$$invalidate(5, moonImg);
		});
	}

	function div29_binding($$value) {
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
		useOwnTime,
		moonImg,
		title,
		name,
		focus,
		onFooter,
		onopen,
		click_handler,
		click_handler_1,
		div3_binding,
		div4_binding,
		image_binding,
		div29_binding
	];
}

class Day_night extends SvelteComponent {
	constructor(options) {
		super();
		init$1(this, options, instance, create_fragment, safe_not_equal, { onopen: 10 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[10];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Day_night as default };
//# sourceMappingURL=plugin.js.map
