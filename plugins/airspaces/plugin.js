const __pluginConfig =  {
  "name": "windy-plugin-airspaces",
  "version": "0.3.3",
  "icon": "✈",
  "title": "Airspaces",
  "description": "Shows airspaces from openaip.net.  Open the plugin with \"windy.com/plugin/airspaces",
  "author": "Rittels",
  "repository": "https://www.github.com/rittels-windy-plugins/windy-plugin-airspaces.git",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "listenToSingleclick": true,
  "routerPath": "/airspaces/:list?",
  "built": 1794741666939,
  "builtReadable": "2026-11-15T11:21:06.939Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import rs, { isTablet, target, isMobileOrTablet } from '@windy/rootScope';
const rs = W.rootScope;
const { isTablet, target, isMobileOrTablet } = W.rootScope;

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { $, throttle, debounce, normalizeLatLon, copy2clipboard, getRefs } from '@windy/utils';
const { $, throttle, debounce, normalizeLatLon, copy2clipboard, getRefs } = W.utils;

// transformCode (empty import): import '@windy/http';
// transformCode: import plugins from '@windy/plugins';
const plugins = W.plugins;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import loc from '@windy/location';
const loc = W.location;

// transformCode: import store from '@windy/store';
const store = W.store;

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

// transformCode: import { emitter } from '@windy/picker';
const { emitter } = W.picker;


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
    name: 'windy-plugin-airspaces',
    version: '0.3.3',
    title: 'Airspaces',
    author: 'Rittels',
    routerPath: '/airspaces/:list?'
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

const globalCss = `<style id='stylesheet-for-windy-plugin-airspaces'>.onwindy-plugin-airspaces #open-in-app{display:none}.onwindy-plugin-airspaces.onwindy-plugin-airspaces-info #search{display:none}.onwindy-plugin-airspaces.onwindy-plugin-airspaces-info #plugin-developer-mode{left:500px}#device-mobile .onwindy-plugin-airspaces.onwindy-plugin-airspaces-info #plugin-developer-mode,#device-tablet .onwindy-plugin-airspaces.onwindy-plugin-airspaces-info #plugin-developer-mode{display:none}#device-mobile .onwindy-plugin-airspaces.onwindy-plugin-airspaces-info #logo-wrapper,#device-tablet .onwindy-plugin-airspaces.onwindy-plugin-airspaces-info #logo-wrapper{display:none}#device-mobile .onwindy-plugin-airspaces.onwindy-plugin-airspaces-info .animated-windy-logo,#device-tablet .onwindy-plugin-airspaces.onwindy-plugin-airspaces-info .animated-windy-logo{animation:enter-and-stay 1.5s ease-in-out;display:block;opacity:1}#windy-plugin-airspaces-info{display:none}.onwindy-plugin-airspaces.onwindy-plugin-airspaces-info #windy-plugin-airspaces-info{display:block}#device-mobile .ondetail #windy-plugin-airspaces-info,#device-mobile .onrplanner #windy-plugin-airspaces-info,#device-mobile .onmenu #windy-plugin-airspaces-info,#device-mobile .onstation #windy-plugin-airspaces-info,#device-mobile .onairport #windy-plugin-airspaces-info,#device-mobile .onwebcams-detail #windy-plugin-airspaces-info,#device-mobile .onradiosonde #windy-plugin-airspaces-info,#device-mobile .onexternal-plugins #windy-plugin-airspaces-info,#device-tablet .ondetail #windy-plugin-airspaces-info,#device-tablet .onrplanner #windy-plugin-airspaces-info,#device-tablet .onmenu #windy-plugin-airspaces-info,#device-tablet .onstation #windy-plugin-airspaces-info,#device-tablet .onairport #windy-plugin-airspaces-info,#device-tablet .onwebcams-detail #windy-plugin-airspaces-info,#device-tablet .onradiosonde #windy-plugin-airspaces-info,#device-tablet .onexternal-plugins #windy-plugin-airspaces-info{padding-top:0px !important;padding-bottom:0px !important;max-height:0px !important;overflow:hidden !important}#device-mobile #windy-plugin-airspaces-info,#device-tablet #windy-plugin-airspaces-info{right:8px;top:calc(4px + env(safe-area-inset-top));width:auto;background-color:#404040ff}#device-mobile #windy-plugin-airspaces-info .closing-x,#device-tablet #windy-plugin-airspaces-info .closing-x{top:0px;right:0px;margin:5px;font-size:20px}#windy-plugin-airspaces-info .hidden{display:none}@media only screen and (min-width:calc(450px + 20px)){#device-tablet #windy-plugin-airspaces-info{width:450px}}.add-scroll-bar{overflow-y:scroll}.add-scroll-bar::-webkit-scrollbar{width:8px;height:8px}.add-scroll-bar::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.5)}.add-scroll-bar::-webkit-scrollbar-track{background:0 0}#device-mobile #plugin-windy-plugin-airspaces,#device-tablet #plugin-windy-plugin-airspaces{pointer-events:initial}#windy-plugin-airspaces-info .list-line-div{margin:2px;border:0px;font-size:13px;line-height:1.3;margin-left:15px}#windy-plugin-airspaces-info .list-line-div .bullet{height:8px;width:8px;border-radius:8px;border:1px solid;display:inline-block;margin-right:10px;opacity:0}#windy-plugin-airspaces-info .list-line-div .list-line-div-txt{cursor:pointer;border-radius:3px;width:fit-contents;opacity:.8}#windy-plugin-airspaces-info .list-line-div.highlight .list-line-div-txt{font-weight:bold;opacity:1}#windy-plugin-airspaces-info .list-line-div.highlight .bullet{opacity:1}#windy-plugin-airspaces-info .list-line-div .message{display:none}#windy-plugin-airspaces-info .list-line-div.loading-asp .message{display:inline-block}#windy-plugin-airspaces-info .list-line-div .closing-x-small{text-transform:none;line-height:1.3;color:white;background-color:#9d0300;cursor:pointer;position:absolute;margin:2px 0px 0px 12px;font-size:10px;z-index:10;width:1.3em;height:1.3em;border-radius:1.3em;display:none;opacity:.5;text-align:center}#windy-plugin-airspaces-info .list-line-div .closing-x-small::before{content:'\\2716'}#windy-plugin-airspaces-info .list-line-div:hover .closing-x-small{opacity:1}#windy-plugin-airspaces-info .list-line-div:hover .list-line-div-txt{background-color:rgba(0,0,0,0.3);padding:0px 4px 0px 4px}#windy-plugin-airspaces-info .list-line-div.hidden{display:none}</style>`;
let globalCssNode;
function insertGlobalCss(){
    if(!document.querySelector("#stylesheet-for-windy-plugin-airspaces")){
        document.head.insertAdjacentHTML('beforeend', globalCss);
        globalCssNode = document.querySelector("#stylesheet-for-windy-plugin-airspaces");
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

const { name } = config;

let thisPlugin;
let refs, node;
let hasHooks = false;
let pickerT;
let noCache = false;

//const whichPicker = () => (rs.isMobileOrTablet ? 'picker-mobile' : 'picker');

let countries,
    schema,
    schemaSel = [];

let loggerTO;
function logMessage(msg) {
    if (!store.get('consent') || !store.get('consent').analytics) return;
    fetch(`https://www.flymap.org.za/windy-logger/logger.htm?name=${name}&message=${msg}`, { cache: 'no-store' }).then(console.log);
}

function init(plgn) {
    //grab node and refs

    thisPlugin = plgn;
    thisPlugin.isActive = true;

    node = document.getElementById('plugin-' + thisPlugin.ident);
    ({ refs } = getRefs(node));

    // important to close picker
    bcast.fire('rqstClose', 'picker');

    pickerT = getPickerMarker();
    pickerT.addRightPlugin(name); // only use the right div

    if (hasHooks) return;

    // log message
    let devMode = loc.getURL().includes('windy.com/dev');
    logMessage(devMode ? 'open_dev' : 'open_user');
    if (!devMode) loggerTO = setTimeout(logMessage, 1000 * 60 * 3, '3min');
    //

    singleclick.singleclick.on(name, pickerT.openMarker);
    bcast.on('pluginOpened', onPluginOpened);
    bcast.on('pluginClosed', onPluginClosed);

    insertGlobalCss();
    fetchSchemaAndCountries();
    pickerT.onDrag(pickerOpenOrMoved, 350); //every 350ms: callbackfx is called
    pickerT.onOpen(pickerOpenOrMoved);
    pickerT.onClose(clearAsp);

    hasHooks = true;
    thisPlugin.closeCompletely = closeCompletely;
}

function closeCompletely() {
    console.log('Airspaces closing completely');

    clearTimeout(loggerTO);

    removeGlobalCss();

    pickerT.offOpen(pickerOpenOrMoved);
    pickerT.offClose(clearAsp);
    pickerT.offDrag(pickerOpenOrMoved);
    pickerT.remRightPlugin(name);

    singleclick.release(name, 'high');
    singleclick.singleclick.off(name, pickerT.openMarker);

    bcast.off('pluginOpened', onPluginOpened);
    bcast.off('pluginClosed', onPluginClosed);

    removeAllAsp();
    thisPlugin.isActive = false;

    schema = null; //needed?
    countries = null; //needed?

    bcast.fire('rqstClose', name);

    // other plugins will try to defocus this plugin.
    delete thisPlugin.focus;
    delete thisPlugin.defocus;

    pickerT = null; // in case plugin re-opened
    hasHooks = false;
}

//  VERY important:
function onPluginOpened(p) {
    // other plugins do not get priority back,  when reopened,  like better sounding.
    if (W.plugins[p].listenToSingleclick && W.plugins[p].singleclickPriority == 'high') {
        //console.log('single click to', p);
        singleclick.register(p, 'high');
    }

    if (p.includes('windy-plugin') && p !== name) {
        clearAsp(); //clears highlighted airspaces only,   if the plugin is still active,  moving the picker will still highlight.
    }
}
function onPluginClosed(p) {
    // if the plugin closed has high singleclickpriority,  it returns single click to default picker,
    // so instead register this plugin as priority high
    //console.log('on plugin closed', p, 'this plugin gets priority', name);
    if (p !== name && W.plugins[p].singleclickPriority == 'high') singleclick.register(name, 'high');
}

function pickerOpenOrMoved(c) {
    //console.log('picker open or moved in airspases', c);
    if (!c) return;
    // IMportant, dont fill div in not focussed
    if (pickerT.getRightPlugin() != name) {
        //console.log('Airspaces cannot use right div because', pickerT.getRightPlugin(), 'is using it');
        return;
    }

    pickerT.fillRightDiv(findAsp(c).txt);
}

////can be cut from here if not windy module

let url1 = 'https://www.flymap.org.za/openaip/geojsonbr/',
    url2 = 'https://www.flymap.co.za/openaipgeojson/';
let url = url1;

let php = ''; //'getFile.php?fname=';

let typeOrIcao = 'type';
let position;
let aspOpac = 0.5;
let prevLayerAr = []; //previously found layers

const createListDiv = (s, col = 'transparent') => {
    let div = document.createElement('div');
    div.className = 'list-line-div';
    let bullet = document.createElement('div');
    bullet.className = 'bullet';
    bullet.style.backgroundColor = col;
    let txt = document.createElement('span');
    txt.innerHTML = s;
    txt.className = 'list-line-div-txt';
    let msg = document.createElement('span');
    msg.classList.add('message');
    msg.innerHTML = '&nbsp;&nbsp;&nbsp;Loading....';
    div.appendChild(bullet);
    div.appendChild(txt);
    div.appendChild(msg);
    return div;
};

const fetchSchema = fetchTries => {
    //return fetch('https://www.flymap.org.za/openaip/geojson/' + 'schema.json').then((r) => r.json())

    return new Promise((res, rej) => {
        if (schema) res(schema);
        else
            res(
                fetch(url + php + 'schema.json', { cache: noCache ? 'reload' : 'default' })
                    .then(r => r.json())
                    .then(r => {
                        schema = r;
                        //Object.assign(thisPlugin.vars, { schema, schemaSel });
                        return;
                    }),
            );
    }).then(() => {
        //console.log('schema', schema);
        for (let k in schema) {
            schemaSel[k] = [];
        }

        const showAll = k => {
            schemaSel[k].forEach((e, i, ar) => (ar[i] = true));
            for (let i in schemaSel[k]) schemaSel[k][i] = true;
            Array.from(refs[k + 'List'].children)
                .slice(0, -2)
                .forEach(e => e.classList.add('highlight'));
            countries.forEach((c, i) => {
                applyFilter(k, c);
            });
        };

        const hideAll = k => {
            schemaSel[k].forEach((e, i, ar) => (ar[i] = false));
            Array.from(refs[k + 'List'].children)
                .slice(0, -2)
                .forEach(e => e.classList.remove('highlight'));
            countries.forEach((c, i) => {
                applyFilter(k, c);
            });
        };

        ['type', 'icao'].forEach(k => {
            for (let ix in schema[k]) {
                let p = { [k]: ix };
                //console.log(p);
                let div = createListDiv(schema[k][ix], aspColor(p));
                div.classList.add('highlight', 'hidden');
                refs[k + 'List'].appendChild(div);
                schemaSel[k][+ix] = true;
                div.dataset.ix = ix;
                div.addEventListener('click', () => {
                    if (k != typeOrIcao) {
                        // if selected according to type,  show all classes.
                        showAll(typeOrIcao);
                        typeOrIcao = k;
                    }
                    schemaSel[k][ix] = !schemaSel[k][ix];
                    div.classList[schemaSel[k][ix] ? 'add' : 'remove']('highlight');
                    //console.log(k, schema[k][ix], schemaSel[k][+ix]);
                    countries.forEach(c => {
                        applyFilter(k, c, ix);
                    });
                    if (position) findAsp(position);
                });
            }
            let addAll = createListDiv('Select All');
            addAll.firstElementChild.style.opacity = '0';
            refs[k + 'List'].appendChild(addAll);

            addAll.addEventListener('click', () => {
                showAll(k);
                if (position) findAsp(position);
            });
            let remAll = createListDiv('Deselect All');
            remAll.firstElementChild.style.opacity = '0';
            refs[k + 'List'].appendChild(remAll);
            remAll.addEventListener('click', () => {
                hideAll(k);
                if (position) findAsp(position);
            });
        });
    });
};

const fetchLastUpdate = () => {
    return fetch(url + php + 'lastUpdate.json', { cache: noCache ? 'reload' : 'default' })
        .then(r => r.json())
        .then(r => {
            console.log('REFS', refs.lastUpdate);
            refs.lastUpdate.innerHTML = r.lastUpdate;
            refs.available.innerHTML = r.airspaces;
            return r;
        });
};

const fetchCountryList = (fetchTries = 0) => {
    return new Promise((res, rej) => {
        if (countries) res(countries);
        else
            res(
                fetch(url + php + 'countries.json', { cache: noCache ? 'reload' : 'default' })
                    .then(r => r.json())
                    .then(r => {
                        r.sort((a, b) => (a.name > b.name ? 1 : -1));
                        countries = r;
                        //console.log("COUNTRIES", countries);
                        //Object.assign(thisPlugin.vars, { countries });
                        return countries;
                    }),
            );
    }).catch(error => {
        console.error('Error:', error, 'Attempt', fetchTries);
        if (fetchTries < 3) {
            setTimeout(fetchCountryList, 2000, fetchTries + 1);
        } else if (fetchTries < 6) {
            url = url2;
            setTimeout(fetchCountryList, 2000, fetchTries + 1);
        } else refs.aipDiv.innerHTML = 'Failed to load country list.<br>You can try to reload plugin.';
    });
};

const makeCountryList = countries => {
    //console.log('countries fetched', countries);
    countries.forEach((e, i) => {
        let countryCode = e.name.slice(-2);
        let s = e.name.slice(0, -3);
        s = s[0].toUpperCase() + s.slice(1);
        for (let j = 0, l = s.length; j < l; j++) if (s[j] == '_') s = s.slice(0, j) + ' ' + s[j + 1].toUpperCase() + s.slice(j + 2);
        s += ' (' + countryCode + ')';
        let cntdiv = createListDiv(s);
        e.cntdiv = cntdiv;
        cntdiv.addEventListener('click', () => {
            if (!(countries[i].gjLayer || countries[i].mlLayer)) {
                cntdiv.classList.add('highlight', 'loading-asp');
                fetchAsp(i, true).then(() => setTimeout(() => cntdiv.classList.remove('loading-asp'), 100));
            } else {
                ////
                removeLayer(i);
                ///
                cntdiv.classList.remove('highlight');
            }
            if (position) findAsp(position);
        });
        if (e.fetched) cntdiv.classList.add('highlight');
        refs.airspaceList.appendChild(cntdiv);
    });
    let addAll = createListDiv('Select All');
    refs.airspaceList.appendChild(addAll);
    addAll.addEventListener('click', () => {
        countries.forEach((c, i) => {
            if (!(c.gjLayer || c.mlLayer)) {
                c.cntdiv.classList.add('highlight', 'loading-asp');
                fetchAsp(i).then(() => c.cntdiv.classList.remove('loading-asp'));
            }
        });
        if (position) findAsp(position);
    });
    let remAll = createListDiv('Deselect All');
    refs.airspaceList.appendChild(remAll);
    remAll.addEventListener('click', () => {
        countries.forEach((c, i) => {
            if (countries[i].gjLayer || countries[i].mlLayer) {
                ////

                removeLayer(i);
                ///

                c.cntdiv.classList.remove('highlight');
            }
        });
        if (position) findAsp(position);
    });
};

/////  map interaction  LEAFLET

function loadGeoJson2Leaflet(i) {
    countries[i].gjLayer = L.geoJSON(countries[i].asp, {
        style: feature => {
            return {
                interactive: false,
                weight: 1,
                fill: 0,
                opacity: aspOpac,
                color: aspColor(feature.properties),
            };
        },
        onEachFeature: (feature, layer) => {
            countries[i].asp.features.find(f => f.properties._id == feature.properties._id).featureLayer = layer;
        },
    }).addTo(map);
}

function filterTypeIcao() {
    const availType = [],
        availIcao = [];
    countries.forEach(c => {
        if (!c.gjLayer) return;
        c.asp.features.forEach(({ properties: { type, icao } }) => {
            if (!availType.includes(type)) availType.push(type);
            if (!availIcao.includes(icao)) availIcao.push(icao);
        });
    });
    for (let c of refs.typeList.children) {
        if (c.dataset.ix === undefined) continue;
        c.classList[availType.includes(+c.dataset.ix) ? 'remove' : 'add']('hidden');
    }
    for (let c of refs.icaoList.children) {
        if (c.dataset.ix === undefined) continue;
        c.classList[availIcao.includes(+c.dataset.ix) ? 'remove' : 'add']('hidden');
    }
    return { availType, availIcao };
}

function load(i) {
    countries[i].cntdiv.classList.add('highlight'); // mostly redundant,  but needed if loaded from url
    loadGeoJson2Leaflet(i);
    filterTypeIcao();
    setUrl();
}

function removeLayer(i) {
    countries[i].cntdiv.classList.remove('highlight'); // mostly redundant
    if (countries[i].gjLayer && map.hasLayer(countries[i].gjLayer)) map.removeLayer(countries[i].gjLayer);
    delete countries[i].gjLayer;
    filterTypeIcao();
}

function fitBounds(bnds) {
    map.fitBounds(bnds);
}

/**
 * @param k:  type or icao
 * @param c: country
 * @param ix : index of schemaSelected,  if undefined,  then use position 0,  all will be the same
 **/
function applyFilter(k, c, ix) {
    if (c.gjLayer) {
        c.asp.features.forEach(f => {
            if (f.properties[k] == ix || ix === undefined) {
                //f.featureLayer.setStyle({ opacity: schemaSel[k][ix === undefined ? 0 : ix] ? aspOpac : 0 });
                let keep = schemaSel[k][ix === undefined ? 0 : ix];
                f.featureLayer[keep ? 'addTo' : 'remove'](map);
            }
        });
    }
}

function highLightFeature(f) {
    f.featureLayer.setStyle({ color: aspColor(f.properties), weight: 2, opacity: 1 });
}

function removeHighLight(f) {
    let opacity = schemaSel.type[f.properties.type] && schemaSel.icao[f.properties.icao] ? aspOpac : 0;
    f.featureLayer.setStyle({ color: aspColor(f.properties), weight: 1, opacity });
}

///// end of map interaction

const getOpac = () => {
    return aspOpac;
};

function setUrl() {
    let list = countries
        .filter(c => c.gjLayer)
        .map(c => c.name.slice(-2))
        .join(',');
    loc.setUrl(name, { list });
}

/**
 * fetch and load on available map
 */
const fetchAsp = function (i, fitbnds, cbf) {
    let bnds = countries[i].bounds[0];
    if (fitbnds) fitBounds(bnds);
    if (!countries[i].fetched) {
        countries[i].fetched = true;
        //http.get(`${url+php}${countries[i].name}.geojson`).then(d => d.data).then(r => {
        return fetch(`${url + php}${countries[i].name}.geojson`, {
            cache: noCache ? 'reload' : 'default',
        })
            .then(r => r.json())
            .then(r => {
                countries[i].asp = r; //JSON.parse(r);
                load(i);
                //if (cbf) cbf(countries[i]);  // not used?
            })
            .catch(err => {
                countries[i].fetched = false;
                console.log('failed to fetch', err);
            });
    } else if (!countries[i].gjLayer) {
        load(i);
        return Promise.resolve();
        //if (cbf) cbf(countries[i]);   //not used
    }
};

const aspColor = function (p) {
    let n =
        p.type !== void 0 && Number(p.type) >= 1 && Number(p.type <= 3) ? schema.type[p.type] : p.icao !== void 0 ? schema.icao[p.icao] : 'default';

    {
        switch (n.toUpperCase()) {
            case 'RESTRICTED':
                return 'lightpink';
            case 'PROHIBITED':
                return 'orange';
            case 'DANGER':
                return 'orangered';
            case 'CTR':
                return 'lightblue';
            case 'A':
                return 'yellow';
            case 'B':
                return 'white';
            case 'C':
                return 'cyan';
            case 'D':
                return 'aqua';
            case 'E':
                return 'peachpuff';
            case 'F':
                return 'lawngreen';
            case 'B':
                return 'lightcyan';
            case 'G':
                return 'lightyellow';
            case 'SUA':
                return 'lightgreen';
            //case 'WAVE': return 'mistyrose';
            //case 'RMZ': return 'palegreen';
            //case 'gliding': return 'lightsalmon';
            //case 'FIR': return 'aquamarine';
            default:
                return 'white';
        }
    }
};

function fetchSchemaAndCountries() {
    return fetchLastUpdate()
        .then(upd => {
            if (Date.now() - new Date(upd.lastUpdate).getTime() > 24 * 60 * 60000) {
                //console.log(upd.lastUpdate, Date.now() - new Date(upd.lastUpdate).getTime());
                noCache = true;
                console.log('do not use cached data');
                return fetchLastUpdate();
            } else {
                console.log('using cached data');
            }
        })
        .then(() =>
            Promise.all([fetchSchema(), fetchCountryList()]).then(r => {
                makeCountryList(r[1]);
                //may already be loaded countries
                filterTypeIcao();
            }),
        );
}

//  point-in-polygon
const checkPoly = function (point, vs) {
    var x = point[0],
        y = point[1];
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
};
///

function altUnit(u) {
    switch (schema.altUnit[u].toUpperCase()) {
        case 'FEET':
            return 'ft';
        case 'FLIGHT LEVEL':
            return 'FL';
        case 'METER':
            return 'm';
    }
}
function makeText4Picker(aspAr) {
    let txt = '';
    aspAr.forEach(p => {
        txt += `<div onclick='
                    let d=this.nextElementSibling; 
                        if(d.style.display=="none"){
                            d.style.display=""
                        } else{ 
                            d.style.display="none"
                        }' style = 'color:${aspColor(p)}; cursor:pointer; z-Index:999; word-wrap:normal;'>
                        ${p.name} &nbsp;&nbsp;&nbsp; 
                    </div>
                    <div style='display:none'>
                        <span style='font-size:0.8em'>&nbsp;&nbsp;Cat:&nbsp;${schema.icao[p.icao]}</span><br>
                        <span style='font-size:0.8em'>&nbsp;&nbsp;Type:&nbsp;${schema.type[p.type]}</span><br>
                        <span style='font-size:0.8em'>&nbsp;&nbsp;${p.ll.value}${altUnit(p.ll.unit)} ${schema.altRef[p.ll.referenceDatum]}-${p.ul.value}${altUnit(p.ul.unit)} ${schema.altRef[p.ul.referenceDatum]}</span>
                    </div>`;
    });
    return txt;
}
function makeText4Info(aspAr) {
    let txt = '';
    aspAr.forEach(p => {
        txt += `<div style = 'color:${aspColor(p)};'><b>${p.name}</b></div>
                    <div>
                        <span style='font-size:10px;'>&nbsp;&nbsp;&nbsp;&nbsp;Cat:&nbsp;${schema.icao[p.icao]}</span>
                        <span style='font-size:10px;'>&nbsp;&nbsp;&nbsp;&nbsp;Type:&nbsp;${schema.type[p.type]}</span><br>
                        <span style='font-size:10px;'>&nbsp;&nbsp;&nbsp;&nbsp;${p.ll.value}${altUnit(p.ll.unit)} ${schema.altRef[p.ll.referenceDatum]}-${p.ul.value}${altUnit(p.ul.unit)} ${schema.altRef[p.ul.referenceDatum]}</span><br>
                        ${p.freq ? '<span style="font-size:9px;">&nbsp;&nbsp&nbsp;&nbsp;Freq:&nbsp; ' + p.freq[0].val + '</span>' : ''}
                        <br><br>
                    </div>`;
    });
    return txt;
}

//--find airspace:
function findAsp(e, showInInfo) {
    let txt = '';
    let aspAr = [];

    position = e;

    if (countries) {
        let c = [e.lon || e.lng, e.lat]; //points obj for geojson
        let cc = [e.lat, e.lon || e.lng]; //points obj for leaflet

        let layerAr = []; // found layers

        /** b: [[ minlat , minlng], [maxlat, maxlng]],
         *  c: [lat,lng] */
        const contains = (b, cc) => cc[0] >= b[0][0] && cc[0] <= b[1][0] && cc[1] >= b[0][1] && cc[1] <= b[1][1];

        const cntryBounds = i => countries[i].bounds.some(bb => contains(bb, cc));

        for (let i = 0; i < countries.length; i++) {
            if (countries[i].gjLayer && cntryBounds(i)) {
                let { features } = countries[i].asp;
                features.forEach(f => {
                    if (
                        contains(f.properties.bnd, cc) && //airspace bounds stored in properties.
                        (isNaN(f.properties.type) || schemaSel.type[f.properties.type]) &&
                        (isNaN(f.properties.icao) || schemaSel.icao[f.properties.icao])
                    ) {
                        if (checkPoly(c, f.geometry.coordinates[0])) {
                            aspAr.push(f.properties);
                            layerAr.push({ f, country: countries[i].name });
                            highLightFeature(f, countries[i].name);
                        }
                    }
                });
            }
        }
        prevLayerAr.forEach(({ f, country }) => {
            let id = f.properties._id;
            let prevFeaturePersists = layerAr.find(({ f: ff }) => ff.properties._id == id);
            if (!prevFeaturePersists) {
                removeHighLight(f);
            }
        });
        txt = makeText4Picker(aspAr);
        prevLayerAr = layerAr.map(e => e);
    }

    refs.aipInfo.innerHTML = makeText4Info(aspAr);

    return { txt, aspAr };
}

function clearAsp() {
    //clear all airspaces highlights
    prevLayerAr.forEach(({ f, country }) => removeHighLight(f));
    prevLayerAr = [];
}

function removeAllAsp() {
    countries.forEach(c => {
        if (c.gjLayer) {
            if (map.hasLayer(c.gjLayer)) map.removeLayer(c.gjLayer);
            delete c.gjLayer;
        }
        c.cntdiv.classList.remove('highlight');
    });
}

function setOpac(op) {
    //change opacity
    /*  todo
        aspOpac = op / 100;
        for (let i = 0; i < countries.length; i++) {
            if (countries[i].gjLayer) {
                countries[i].asp.features.forEach(f => {
                    //if not highlighted then set opac
                    if (prevLayerAr.find(pl => pl.properties._id == f.properties._id)) {
                        e.setStyle({ color: aspColor(e.feature.properties), weight: 1, opacity: aspOpac });
                    }
                });
            }
        };
        */
}

let exports$1 = {
    findAsp,
    clearAsp,
    //getCountries,
    fetchCountryList,
    //appendAspListToDiv,
    //reference2map,
    prevLayerAr,

    //plugins_openAIPasp,
    fetchAsp,
    findAsp,
    removeAllAsp,
    load,
    setOpac,
    getOpac,
};

/* src/airspaces.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-ne6869", "#windy-plugin-airspaces-info.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{box-sizing:border-box;position:fixed;top:8px;bottom:150px;left:8px;border-radius:10px;padding:5px 0px 4px 2px;width:350px;max-height:100vh;line-height:1;font-size:13px;transition:max-height 0.5s ease-out}#windy-plugin-airspaces-info.svelte-ne6869 .closing-x.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{display:block;top:-10px;right:-15px;margin:5px;font-size:30px}#windy-plugin-airspaces-info.svelte-ne6869 .corner-handle.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{box-sizing:border-box;position:absolute;top:100%;left:100%;z-index:10;margin-top:-23px;margin-left:-23px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-airspaces-info.svelte-ne6869 .corner-handle.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::before{box-sizing:border-box;position:absolute;top:5px;left:5px;border-right:5px solid rgba(230, 230, 230, 0.5);border-bottom:5px solid rgba(230, 230, 230, 0.5);border-bottom-right-radius:10px;width:20px;height:20px;background-color:transparent;content:' '}#windy-plugin-airspaces-info.svelte-ne6869 .corner-handle-top.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{box-sizing:border-box;position:absolute;top:0%;left:0%;z-index:10;margin-top:-17px;margin-left:-17px;cursor:nwse-resize;width:40px;height:40px}#windy-plugin-airspaces-info.svelte-ne6869 .corner-handle-top.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::before{box-sizing:border-box;position:absolute;right:5px;bottom:5px;border-top:5px solid rgba(230, 230, 230, 0.5);border-top-left-radius:10px;border-left:5px solid rgba(230, 230, 230, 0.5);width:20px;height:20px;background-color:transparent;content:' '}.embed-window.svelte-ne6869 .checkbox.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{position:relative;top:0.1em}.embed-window.svelte-ne6869 .checkbox.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::before{margin-right:0px}.embed-window.svelte-ne6869 [data-ref='messageDiv'].svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{margin-top:3px;font-size:0.8em}.embed-window.svelte-ne6869 .hidden.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{display:none}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{position:absolute;display:flex;flex-direction:column;justify-content:space-between;height:calc(100% - 5px);width:100%;overflow:hidden}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{position:absolute;top:50px;width:100%;border-style:solid;border-width:0.75px 0px;border-color:rgba(128, 128, 128, 0.5);border-radius:0px;color:inherit;overflow-y:scroll}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::-webkit-scrollbar{width:8px;height:8px}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::-webkit-scrollbar-thumb{background:rgba(128, 128, 128, 0.5)}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::-webkit-scrollbar-track{background:0 0}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .section-head.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{position:relative;font-size:16px;line-height:1.4em}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .section-checkbox.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{font-size:16px;-webkit-appearance:none;appearance:none;background-color:transparent;width:30px;color:inherit;cursor:pointer}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .section-checkbox.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869:focus{outline:0}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .section-checkbox.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::before{content:'\\25BD\\00a0\\00a0'}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .section-checkbox.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869:checked::before{padding-top:3px;content:'\\25B7\\00a0\\00a0'}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .space-div.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{height:2px}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .section-checkbox.svelte-ne6869:checked+label.svelte-ne6869+.space-div.svelte-ne6869.svelte-ne6869{height:10px}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .section-checkbox.svelte-ne6869:checked+label.svelte-ne6869+.space-div.svelte-ne6869+div.svelte-ne6869{display:none}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .scrollable .icao-list.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{padding-bottom:10px}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .aipHead.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{position:sticky;font-size:20px !important;font-weight:bold;padding:0.5em}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .aipInfo.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{position:absolute;padding:5px;font-size:11px;bottom:44px;width:100%;border-style:solid;border-width:1px 0px 0px 0px;border-color:rgba(128, 128, 128, 0.5);color:inherit;overflow-y:scroll}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .aipInfo.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::-webkit-scrollbar{width:8px;height:8px}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .aipInfo.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::-webkit-scrollbar-thumb{background:rgba(128, 128, 128, 0.5)}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .aipInfo.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::-webkit-scrollbar-track{background:0 0}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .aipInfo.footerClosed.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{bottom:0px}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .drag-handle.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{box-sizing:border-box;height:30px;width:90px;position:absolute;margin-left:-45px;margin-top:-15px;left:50%;cursor:ns-resize}#windy-plugin-airspaces-info.svelte-ne6869 .overflow-hidden .drag-handle.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869::before{content:' ';box-sizing:border-box;position:absolute;left:30px;top:11px;width:30px;height:8px;border-radius:4px;background-color:rgba(230, 230, 230, 0.5)}.embed-window.svelte-ne6869 [data-ref='messageDiv'].svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{margin-top:3px;font-size:0.8em}.embed-window.svelte-ne6869 .hidden.svelte-ne6869.svelte-ne6869.svelte-ne6869.svelte-ne6869{display:none}");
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
	let div16;
	let div2;
	let t5;
	let div3;
	let t6;
	let div4;
	let t7;
	let div15;
	let div5;
	let t10;
	let div12;
	let t25;
	let div13;
	let t26;
	let footer;
	let t27;
	let div14;
	let current;
	let mounted;
	let dispose;

	footer = new Footer({
			props: {
				topRow: /*topRowHTML*/ ctx[10],
				onFooterClick: /*func*/ ctx[19]
			}
		});

	return {
		c() {
			div1 = element("div");
			span0 = element("span");
			t0 = text(" ");
			t1 = space();
			span1 = element("span");
			span1.textContent = "Show Airspaces";
			t3 = space();
			div0 = element("div");
			t4 = space();
			div16 = element("div");
			div2 = element("div");
			t5 = space();
			div3 = element("div");
			t6 = space();
			div4 = element("div");
			t7 = space();
			div15 = element("div");
			div5 = element("div");
			div5.innerHTML = `<a href="http://www.openaip.net" target="_blank"><u>openAIP</u></a> airspaces:`;
			t10 = space();
			div12 = element("div");
			div12.innerHTML = `<input type="checkbox" class="section-checkbox svelte-ne6869"/> <label class="section-head svelte-ne6869">Country List</label> <div class="space-div svelte-ne6869"></div> <div data-ref="airspaceList" class="airspace-list svelte-ne6869"></div> <input type="checkbox" class="section-checkbox svelte-ne6869"/> <label class="section-head svelte-ne6869">Select Type</label> <div class="space-div svelte-ne6869"></div> <div data-ref="typeList" class="type-list svelte-ne6869"></div> <input type="checkbox" class="section-checkbox svelte-ne6869"/> <label class="section-head svelte-ne6869">Select Icao Class</label> <div class="space-div svelte-ne6869"></div> <div data-ref="icaoList" class="icao-list svelte-ne6869"></div>`;
			t25 = space();
			div13 = element("div");
			t26 = space();
			create_component(footer.$$.fragment);
			t27 = space();
			div14 = element("div");
			attr(span0, "class", "checkbox svelte-ne6869");
			set_style(span0, "position", "relative");
			set_style(span0, "top", "0.1em");
			attr(span0, "data-tooltip", `Picker focuses on the ${/*title*/ ctx[8]} plugin.`);
			toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[0].isFocused);
			set_style(span1, "cursor", `pointer`);
			attr(div0, "data-ref", "messageDiv");
			attr(div0, "class", "hidden svelte-ne6869");
			attr(div1, "class", "embed-window svelte-ne6869");
			attr(div2, "class", "closing-x svelte-ne6869");
			attr(div3, "data-ref", "cornerHandle");
			attr(div3, "class", "corner-handle svelte-ne6869");
			attr(div4, "data-ref", "cornerHandleTop");
			attr(div4, "class", "corner-handle-top svelte-ne6869");
			attr(div5, "class", "aipHead plugin__title svelte-ne6869");
			attr(div12, "data-ref", "aipDiv");
			attr(div12, "class", "scrollable svelte-ne6869");
			attr(div13, "data-ref", "aipInfo");
			attr(div13, "class", "plugin-content aipInfo svelte-ne6869");
			toggle_class(div13, "footerClosed", /*footerClosed*/ ctx[1]);
			attr(div14, "data-ref", "dragHandle");
			attr(div14, "class", "drag-handle svelte-ne6869");
			attr(div15, "class", "overflow-hidden svelte-ne6869");
			attr(div16, "id", `${/*name*/ ctx[9]}-info`);
			attr(div16, "data-ref", "mainDiv");
			attr(div16, "class", "bg-transparent dark-content svelte-ne6869");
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
			insert(target, div16, anchor);
			append(div16, div2);
			append(div16, t5);
			append(div16, div3);
			/*div3_binding*/ ctx[15](div3);
			append(div16, t6);
			append(div16, div4);
			/*div4_binding*/ ctx[16](div4);
			append(div16, t7);
			append(div16, div15);
			append(div15, div5);
			append(div15, t10);
			append(div15, div12);
			/*div12_binding*/ ctx[17](div12);
			append(div15, t25);
			append(div15, div13);
			/*div13_binding*/ ctx[18](div13);
			append(div15, t26);
			mount_component(footer, div15, null);
			append(div15, t27);
			append(div15, div14);
			/*div14_binding*/ ctx[20](div14);
			/*div16_binding*/ ctx[21](div16);
			current = true;

			if (!mounted) {
				dispose = [
					listen(span0, "click", /*focus*/ ctx[11]),
					listen(span1, "click", /*click_handler*/ ctx[13]),
					listen(div2, "click", /*click_handler_1*/ ctx[14])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (!current || dirty & /*thisPlugin*/ 1) {
				toggle_class(span0, "checkbox--off", !/*thisPlugin*/ ctx[0].isFocused);
			}

			if (!current || dirty & /*footerClosed*/ 2) {
				toggle_class(div13, "footerClosed", /*footerClosed*/ ctx[1]);
			}

			const footer_changes = {};
			if (dirty & /*footerClosed*/ 2) footer_changes.onFooterClick = /*func*/ ctx[19];
			footer.$set(footer_changes);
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
				detach(div16);
			}

			/*div3_binding*/ ctx[15](null);
			/*div4_binding*/ ctx[16](null);
			/*div12_binding*/ ctx[17](null);
			/*div13_binding*/ ctx[18](null);
			destroy_component(footer);
			/*div14_binding*/ ctx[20](null);
			/*div16_binding*/ ctx[21](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	const { title, name } = config;
	const thisPlugin = plugins[name];
	let footerClosed = false;
	let node;
	let mainDiv;
	let cornerHandle, cornerHandleTop;
	let closeButtonClicked = false;

	let topRowHTML = `Airspaces data from <a style="text-decoration:underline" href="http://www.openaip.net" target="_blank">openAIP</a>.<br />
            Available airspaces: <span data-ref="available"></span>. Updated:
            <span data-ref="lastUpdate"></span>`;

	let dragHandle, aipInfo, aipDiv;

	function focus() {
		for (let p in plugins) {
			if (p.includes('windy-plugin') && p !== name && plugins[p].defocus) {
				plugins[p].defocus();
			}
		}

		$$invalidate(0, thisPlugin.isFocused = true, thisPlugin);

		// now do whatever,  for this plugin,  only addRightPlugin;
		let marker = getPickerMarker();

		marker?.addRightPlugin(name);

		if (marker?.getParams()) {
			marker.openMarker(marker.getParams());
		}
	}

	function defocus() {
		$$invalidate(0, thisPlugin.isFocused = false, thisPlugin);

		// put stuff here.  such as clearAsp()
		exports$1.clearAsp();
	}

	onMount(() => {
		init(thisPlugin);
		node = document.getElementById('plugin-' + thisPlugin.ident);
		if (isMobileOrTablet) node.style.pointerEvents = 'initial';

		// move to body immediately,  remove when plugin closed,  change display when .onwindy-plugin-airspaces-info is toggled on body
		const wrapDiv = getWrapDiv();

		wrapDiv.appendChild(mainDiv);
		makeBottomRightHandle(cornerHandle, mainDiv);
		makeTopLeftHandle(cornerHandleTop, mainDiv);
		embedForTablet(thisPlugin);

		//// this should not be needed later
		node.querySelector(':scope > .closing-x').addEventListener('click', () => closeButtonClicked = true);

		////
		focus();

		$$invalidate(0, thisPlugin.focus = focus, thisPlugin);
		$$invalidate(0, thisPlugin.defocus = defocus, thisPlugin);
		$$invalidate(6, aipInfo.style.top = 'calc(100% - 120px)', aipInfo);
		$$invalidate(7, aipDiv.style.bottom = '120px', aipDiv);
		$$invalidate(5, dragHandle.style.top = 'calc(100% - 120px)', dragHandle);

		addDrag(dragHandle, (x, y) => {
			$$invalidate(6, aipInfo.style.top = y + 'px', aipInfo);
			$$invalidate(7, aipDiv.style.bottom = 'calc(100% - ' + y + 'px)', aipDiv);
			$$invalidate(5, dragHandle.style.top = y + 'px', dragHandle);
		});
	});

	onDestroy(() => {
		mainDiv.remove();
		document.body.classList.remove(`on${name}-info`);

		//// this should not be needed later,   whole plugin can then be moved into svelte,  open() requires an object
		if (!closeButtonClicked) setTimeout(() => thisPlugin.open({})); else closeCompletely();
	}); ////

	const onopen = _params => {
		let list = _params?.list?.split(',').map(c => c.trim());

		if (list && list.length) {
			exports$1.fetchCountryList().then(cs => list.forEach(a => {
				let i = cs.findIndex(c => c.name.slice(-2) == a);
				if (i >= 0) exports$1.fetchAsp(i, list.length == 1 ? true : false);
			}));
		}
	};

	const click_handler = () => {
		showInfo(name);
		focus();
	};

	const click_handler_1 = () => {
		document.body.classList.remove(`on${name}-info`);
	};

	function div3_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandle = $$value;
			$$invalidate(3, cornerHandle);
		});
	}

	function div4_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			cornerHandleTop = $$value;
			$$invalidate(4, cornerHandleTop);
		});
	}

	function div12_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			aipDiv = $$value;
			$$invalidate(7, aipDiv);
		});
	}

	function div13_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			aipInfo = $$value;
			$$invalidate(6, aipInfo);
		});
	}

	const func = open => $$invalidate(1, footerClosed = !open);

	function div14_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			dragHandle = $$value;
			$$invalidate(5, dragHandle);
		});
	}

	function div16_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			mainDiv = $$value;
			$$invalidate(2, mainDiv);
		});
	}

	return [
		thisPlugin,
		footerClosed,
		mainDiv,
		cornerHandle,
		cornerHandleTop,
		dragHandle,
		aipInfo,
		aipDiv,
		title,
		name,
		topRowHTML,
		focus,
		onopen,
		click_handler,
		click_handler_1,
		div3_binding,
		div4_binding,
		div12_binding,
		div13_binding,
		func,
		div14_binding,
		div16_binding
	];
}

class Airspaces extends SvelteComponent {
	constructor(options) {
		super();
		init$1(this, options, instance, create_fragment, safe_not_equal, { onopen: 12 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[12];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Airspaces as default };
//# sourceMappingURL=plugin.js.map
