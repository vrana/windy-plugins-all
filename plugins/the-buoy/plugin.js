const __pluginConfig =  {
  "name": "windy-plugin-the-buoy",
  "version": "0.1.12",
  "icon": "🌊",
  "title": "The Buoy",
  "description": "Wave buoys from trusted sources (Candhis, NOAA NDBC) with live readings — Powered by The Buoy (labouee.app).",
  "author": "The Buoy",
  "repository": "https://github.com/thomascailhol/the-buoy-windy-plugin",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "routerPath": "/the-buoy",
  "private": false,
  "built": 1780163691268,
  "builtReadable": "2026-05-30T17:54:51.268Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { getPointForecastData } from '@windy/fetch';
const { getPointForecastData } = W.fetch;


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

/** @type {typeof globalThis} */
const globals =
	typeof window !== 'undefined'
		? window
		: typeof globalThis !== 'undefined'
		? globalThis
		: // @ts-ignore Node typings have this
		  global;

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
	{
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

// general each functions:

function ensure_array_like(array_like_or_iterator) {
	return array_like_or_iterator?.length !== undefined
		? array_like_or_iterator
		: Array.from(array_like_or_iterator);
}

// keyed each functions:

/** @returns {void} */
function destroy_block(block, lookup) {
	block.d(1);
	lookup.delete(block.key);
}

/** @returns {any[]} */
function update_keyed_each(
	old_blocks,
	dirty,
	get_key,
	dynamic,
	ctx,
	list,
	lookup,
	node,
	destroy,
	create_each_block,
	next,
	get_context
) {
	let o = old_blocks.length;
	let n = list.length;
	let i = o;
	const old_indexes = {};
	while (i--) old_indexes[old_blocks[i].key] = i;
	const new_blocks = [];
	const new_lookup = new Map();
	const deltas = new Map();
	const updates = [];
	i = n;
	while (i--) {
		const child_ctx = get_context(ctx, list, i);
		const key = get_key(child_ctx);
		let block = lookup.get(key);
		if (!block) {
			block = create_each_block(key, child_ctx);
			block.c();
		} else {
			// defer updates until all the DOM shuffling is done
			updates.push(() => block.p(child_ctx, dirty));
		}
		new_lookup.set(key, (new_blocks[i] = block));
		if (key in old_indexes) deltas.set(key, Math.abs(i - old_indexes[key]));
	}
	const will_move = new Set();
	const did_move = new Set();
	/** @returns {void} */
	function insert(block) {
		transition_in(block, 1);
		block.m(node, next);
		lookup.set(block.key, block);
		next = block.first;
		n--;
	}
	while (o && n) {
		const new_block = new_blocks[n - 1];
		const old_block = old_blocks[o - 1];
		const new_key = new_block.key;
		const old_key = old_block.key;
		if (new_block === old_block) {
			// do nothing
			next = new_block.first;
			o--;
			n--;
		} else if (!new_lookup.has(old_key)) {
			// remove old block
			destroy(old_block, lookup);
			o--;
		} else if (!lookup.has(new_key) || will_move.has(new_key)) {
			insert(new_block);
		} else if (did_move.has(old_key)) {
			o--;
		} else if (deltas.get(new_key) > deltas.get(old_key)) {
			did_move.add(new_key);
			insert(new_block);
		} else {
			will_move.add(old_key);
			o--;
		}
	}
	while (o--) {
		const old_block = old_blocks[o];
		if (!new_lookup.has(old_block.key)) destroy(old_block, lookup);
	}
	while (n) insert(new_blocks[n - 1]);
	run_all(updates);
	return new_blocks;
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

/** Convert a chart-x pixel (in viewBox coords) into a timestamp. */ function chartPxToTime(g, px) {
    if (g.innerW <= 0) return g.xMin;
    const u = (px - g.padL) / g.innerW;
    return g.xMin + u * (g.xMax - g.xMin);
}
/** Convert a y value (height) into chart-y pixel coords (viewBox). */ function chartYToPx(g, y) {
    return g.padT + g.innerH - (y - g.yMin) / (g.yMax - g.yMin) * g.innerH;
}
/** Linear interpolate y at `t` along an ascending-by-time series. */ function interpolateSeriesAt(pts, t) {
    if (!pts.length) return null;
    if (t <= pts[0].t) return pts[0].y;
    if (t >= pts[pts.length - 1].t) return pts[pts.length - 1].y;
    let i = 0;
    while(i < pts.length - 1 && pts[i + 1].t < t)i++;
    const a = pts[i];
    const b = pts[i + 1];
    if (b.t === a.t) return a.y;
    const u = (t - a.t) / (b.t - a.t);
    return a.y + u * (b.y - a.y);
}
/** Pick the reading nearest in time. */ function nearestReadingAtTime(readings, t) {
    let best = null;
    let bestDelta = Infinity;
    for (const r of readings){
        if (!r.time) continue;
        const ts = new Date(r.time).getTime();
        if (!Number.isFinite(ts)) continue;
        const d = Math.abs(ts - t);
        if (d < bestDelta) {
            bestDelta = d;
            best = r;
        }
    }
    return best;
}
/** Pick the forecast sample nearest in time (avoids angular interpolation around 0/360°). */ function nearestForecastAtTime(forecast, t) {
    let best = null;
    let bestDelta = Infinity;
    for (const s of forecast){
        const d = Math.abs(s.ts - t);
        if (d < bestDelta) {
            bestDelta = d;
            best = s;
        }
    }
    return best;
}
const MS_PER_H = 3600_000;
function toDisplayHeight(raw, unit, heightUnit) {
    if (raw == null || !Number.isFinite(raw)) return null;
    const u = (unit || 'm').toLowerCase();
    if (heightUnit === 'feet') {
        if (u === 'ft' || u === 'feet') return raw;
        return raw * 3.28084;
    }
    if (u === 'ft' || u === 'feet') return raw / 3.28084;
    return raw;
}
function forecastHeightToDisplay(h, heightUnit) {
    if (h == null || !Number.isFinite(h)) return null;
    return heightUnit === 'feet' ? h * 3.28084 : h;
}
function fmtAxisValue(v, heightUnit) {
    const u = heightUnit === 'feet' ? 'ft' : 'm';
    return `${v.toFixed(1)}${u}`;
}
function sortReadings(readings) {
    return [
        ...readings
    ].sort((a, b)=>{
        const ta = a.time ? new Date(a.time).getTime() : 0;
        const tb = b.time ? new Date(b.time).getTime() : 0;
        return ta - tb;
    });
}
/** Path for polyline clipped to t <= nowClipMs (oceanographic "past only" buoy trace). */ function buildClippedPath(points, xToPx, yToPx, nowClipMs) {
    if (points.length < 2) return '';
    const seg = [];
    for(let i = 0; i < points.length; i++){
        const p = points[i];
        if (p.t <= nowClipMs) {
            seg.push(p);
        } else {
            if (i > 0 && points[i - 1].t < nowClipMs) {
                const p0 = points[i - 1];
                const u = (nowClipMs - p0.t) / (p.t - p0.t);
                seg.push({
                    t: nowClipMs,
                    y: p0.y + u * (p.y - p0.y)
                });
            }
            break;
        }
    }
    if (seg.length < 2) return '';
    let d = `M ${xToPx(seg[0].t).toFixed(1)} ${yToPx(seg[0].y).toFixed(1)}`;
    for(let k = 1; k < seg.length; k++){
        d += ` L ${xToPx(seg[k].t).toFixed(1)} ${yToPx(seg[k].y).toFixed(1)}`;
    }
    return d;
}
function buildFullPath(points, xToPx, yToPx) {
    const ok = points.filter((p)=>Number.isFinite(p.t) && Number.isFinite(p.y));
    if (!ok.length) return '';
    let d = `M ${xToPx(ok[0].t).toFixed(1)} ${yToPx(ok[0].y).toFixed(1)}`;
    for(let i = 1; i < ok.length; i++){
        d += ` L ${xToPx(ok[i].t).toFixed(1)} ${yToPx(ok[i].y).toFixed(1)}`;
    }
    return d;
}
function niceStep(range) {
    const rough = range / 4 || 0.1;
    const pow10 = 10 ** Math.floor(Math.log10(rough));
    const f = rough / pow10;
    if (f <= 1) return pow10 * 0.25;
    if (f <= 2) return pow10 * 0.5;
    if (f <= 5) return pow10;
    return pow10 * 2;
}
/** Prefer ~5 horizontal grid lines — avoids 0.2 m steps on a 0–3 m popover scale. */ function yGridStep(yMin, yMax) {
    const span = Math.max(yMax - yMin, 1e-9);
    let step = niceStep(span);
    while(span / step > 6){
        step *= 2;
    }
    return step;
}
/**
 * Mobile-app style chart: solid buoy lines (sig + max, clipped at now), dashed forecast, Y-axis on the right, grid.
 * Returns both the SVG markup and a hover context for wiring tooltips.
 */ function renderForecastChartSvg(opts) {
    const { forecast, readings, heightUnit, width: W, height: H, primaryColor, lightColor, observationColor = primaryColor, observationLightColor = lightColor, timeRangeHours, nowMs = Date.now(), locale, snapshotMode = false, markers = [], importantTimes = [], showNowLine = true } = opts;
    const padL = 6;
    const padR = 34;
    const padT = 8;
    const padB = 18;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const rangeMs = timeRangeHours * MS_PER_H;
    const sorted = sortReadings(readings);
    const sigPts = [];
    const maxPts = [];
    for (const r of sorted){
        if (!r.time) continue;
        const t = new Date(r.time).getTime();
        if (!Number.isFinite(t)) continue;
        const ys = toDisplayHeight(r.significient_height, r.unit ?? null, heightUnit);
        const ym = toDisplayHeight(r.maximum_height, r.unit ?? null, heightUnit);
        if (ys != null) sigPts.push({
            t,
            y: ys
        });
        if (ym != null) maxPts.push({
            t,
            y: ym
        });
    }
    const fcPts = [];
    for (const s of forecast){
        const y = forecastHeightToDisplay(s.height, heightUnit);
        if (y == null) continue;
        fcPts.push({
            t: s.ts,
            y
        });
    }
    let xMin = nowMs - rangeMs * 0.55;
    let xMax = nowMs + rangeMs * 0.45;
    const buoyTimes = [
        ...sigPts,
        ...maxPts
    ].map((p)=>p.t);
    const fcTimes = fcPts.map((p)=>p.t);
    const margin = rangeMs * 0.03;
    const minPastWindow = rangeMs * 0.05;
    const minFutureWindow = rangeMs * 0.05;
    if (buoyTimes.length) {
        const dataMin = Math.min(...buoyTimes);
        if (dataMin > xMin) {
            xMin = Math.min(dataMin - margin, nowMs - minPastWindow);
        }
    }
    if (fcTimes.length) {
        const dataMax = Math.max(...fcTimes);
        if (dataMax < xMax) {
            xMax = Math.max(dataMax + margin, nowMs + minFutureWindow);
        }
    }
    for (const t of importantTimes){
        if (!Number.isFinite(t)) continue;
        if (t < xMin) xMin = t - margin;
        if (t > xMax) xMax = t + margin;
    }
    const chartSigPts = snapshotMode && sigPts.length ? [
        sigPts[sigPts.length - 1]
    ] : sigPts;
    const chartMaxPts = snapshotMode && maxPts.length ? [
        maxPts[maxPts.length - 1]
    ] : maxPts;
    const allY = [
        ...chartSigPts.map((p)=>p.y),
        ...chartMaxPts.map((p)=>p.y),
        ...fcPts.map((p)=>p.y)
    ];
    /** Y-axis always includes 0 (wave height is a magnitude from the baseline). */ const yMin = 0;
    let yMax = heightUnit === 'feet' ? 10 : 3;
    if (allY.length) {
        const yDataMax = Math.max(...allY);
        const pad = Math.max(yDataMax * 0.12, yDataMax * 0.05 + 0.05);
        yMax = yDataMax + pad;
    }
    if (yMax <= yMin) yMax = yMin + 0.25;
    const xToPx = (t)=>padL + (t - xMin) / (xMax - xMin) * innerW;
    const yToPx = (y)=>padT + innerH - (y - yMin) / (yMax - yMin) * innerH;
    const step = yGridStep(yMin, yMax);
    const gridStart = Math.floor(yMin / step) * step;
    const gridLines = [];
    for(let g = gridStart; g <= yMax + step * 0.01; g += step){
        if (g < yMin - 1e-6) continue;
        if (g > yMax + 1e-6) continue;
        gridLines.push({
            y: g,
            py: yToPx(g)
        });
    }
    const nowX = xToPx(nowMs);
    const showNow = showNowLine && nowX >= padL - 2 && nowX <= padL + innerW + 2;
    const pathSig = !snapshotMode && chartSigPts.length >= 2 ? buildClippedPath(chartSigPts, xToPx, yToPx, nowMs) : '';
    const pathMax = !snapshotMode && chartMaxPts.length >= 2 ? buildClippedPath(chartMaxPts, xToPx, yToPx, nowMs) : '';
    const pathFc = fcPts.length >= 2 ? buildFullPath(fcPts, xToPx, yToPx) : '';
    const gridColor = 'rgba(0,0,0,0.06)';
    const labelColor = '#888888';
    const fmtTime = (t)=>new Date(t).toLocaleString(locale || undefined, {
            hour: '2-digit',
            minute: '2-digit'
        });
    const fmtDate = (t)=>new Date(t).toLocaleString(locale || undefined, {
            month: '2-digit',
            day: '2-digit'
        });
    const fmtTickLabel = (t, isFirstOrDayBreak)=>{
        if (timeRangeHours >= 168) return fmtDate(t);
        return isFirstOrDayBreak ? `${fmtDate(t)} ${fmtTime(t)}` : fmtTime(t);
    };
    const xTickCount = Math.min(5, Math.max(3, Math.floor(innerW / 64)));
    const xTicks = [];
    const xd = Math.max(xTickCount - 1, 1);
    for(let i = 0; i < xTickCount; i++){
        xTicks.push(xMin + (xMax - xMin) * i / xd);
    }
    const gridH = gridLines.map(({ py })=>`<line x1="${padL}" y1="${py.toFixed(1)}" x2="${(padL + innerW).toFixed(0)}" y2="${py.toFixed(1)}" stroke="${gridColor}"/>`).join('');
    const yLabels = gridLines.map(({ y, py })=>`<text x="${(padL + innerW + 4).toFixed(0)}" y="${(py + 3.2).toFixed(1)}" fill="${labelColor}" font-size="9" text-anchor="start">${fmtAxisValue(y, heightUnit)}</text>`).join('');
    let prevDay = '';
    const xLabels = xTicks.map((tx, i)=>{
        const px = xToPx(tx);
        const day = new Date(tx).toDateString();
        const dayBreak = day !== prevDay;
        prevDay = day;
        const showDate = i === 0 || dayBreak || timeRangeHours >= 168;
        const label = fmtTickLabel(tx, showDate);
        const isFirst = i === 0;
        const isLast = i === xTicks.length - 1;
        const anchor = isFirst ? 'start' : isLast ? 'end' : 'middle';
        const xOff = isFirst ? padL : isLast ? padL + innerW : px;
        return `<text x="${xOff.toFixed(1)}" y="${(H - 5).toFixed(0)}" fill="${labelColor}" font-size="8.5" text-anchor="${anchor}">${escapeXml(label)}</text>`;
    }).join('');
    const dotsSig = chartSigPts.length === 1 && !pathSig ? snapshotMode ? `<circle cx="${xToPx(chartSigPts[0].t).toFixed(1)}" cy="${yToPx(chartSigPts[0].y).toFixed(1)}" r="6" fill="${observationColor}" fill-opacity="0.16" stroke="${observationColor}" stroke-width="1.5"/><circle cx="${xToPx(chartSigPts[0].t).toFixed(1)}" cy="${yToPx(chartSigPts[0].y).toFixed(1)}" r="3.7" fill="${observationColor}" stroke="#fff" stroke-width="1.4"/>` : `<circle cx="${xToPx(chartSigPts[0].t).toFixed(1)}" cy="${yToPx(chartSigPts[0].y).toFixed(1)}" r="3.5" fill="${observationColor}" stroke="#fff" stroke-width="1.25"/>` : '';
    const dotsMax = chartMaxPts.length === 1 && !pathMax ? `<circle cx="${xToPx(chartMaxPts[0].t).toFixed(1)}" cy="${yToPx(chartMaxPts[0].y).toFixed(1)}" r="3" fill="${observationLightColor}" stroke="#fff" stroke-width="1"/>` : '';
    const empty = !pathFc && !pathSig && !pathMax && !dotsSig && !dotsMax;
    const markerLayer = markers.filter((marker)=>Number.isFinite(marker.time)).map((marker, index)=>{
        const x = xToPx(marker.time);
        if (x < padL - 2 || x > padL + innerW + 2) return '';
        const labelY = padT + 8 + index % 2 * 11;
        const nearRight = x > padL + innerW - 64;
        const textAnchor = nearRight ? 'end' : 'start';
        const textX = x + (nearRight ? -4 : 4);
        const dash = marker.dashed ? ' stroke-dasharray="3 3"' : '';
        return `<g class="buoy-chart-marker" pointer-events="none">
    <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + innerH}" stroke="${marker.color}" stroke-opacity="0.72" stroke-width="1.25"${dash}/>
    <text x="${textX.toFixed(1)}" y="${labelY.toFixed(1)}" fill="${marker.color}" font-size="8.5" font-weight="700" text-anchor="${textAnchor}" paint-order="stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${escapeXml(marker.label)}</text>
  </g>`;
    }).join('');
    const hoverLayer = `<g class="buoy-chart-hover" pointer-events="none" style="display:none">
    <line class="buoy-chart-hover__line" x1="0" y1="${padT}" x2="0" y2="${padT + innerH}" stroke="${primaryColor}" stroke-width="1" stroke-dasharray="2 2"/>
    <circle class="buoy-chart-hover__dot buoy-chart-hover__dot--max" cx="-10" cy="-10" r="3" fill="${observationLightColor}" stroke="#fff" stroke-width="1.25"/>
    <circle class="buoy-chart-hover__dot buoy-chart-hover__dot--fc" cx="-10" cy="-10" r="3" fill="${primaryColor}" fill-opacity="0.7" stroke="#fff" stroke-width="1.25"/>
    <circle class="buoy-chart-hover__dot buoy-chart-hover__dot--sig" cx="-10" cy="-10" r="3.5" fill="${observationColor}" stroke="#fff" stroke-width="1.5"/>
  </g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Wave chart">
  ${gridH}
  ${yLabels}
  ${pathFc ? `<path d="${pathFc}" fill="none" stroke="${primaryColor}" stroke-opacity="0.55" stroke-width="1.75" stroke-dasharray="4 3" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
  ${pathMax ? `<path d="${pathMax}" fill="none" stroke="${observationLightColor}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
  ${pathSig ? `<path d="${pathSig}" fill="none" stroke="${observationColor}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
  ${markerLayer}
  ${dotsSig}
  ${dotsMax}
  ${showNow ? `<line x1="${nowX.toFixed(1)}" y1="${padT}" x2="${nowX.toFixed(1)}" y2="${padT + innerH}" stroke="${primaryColor}" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="2 2"/>` : ''}
  ${xLabels}
  ${hoverLayer}
  ${empty ? `<text x="${(W / 2).toFixed(0)}" y="${(padT + innerH / 2).toFixed(0)}" fill="${labelColor}" font-size="11" text-anchor="middle">—</text>` : ''}
</svg>`;
    return {
        svg,
        ctx: {
            geometry: {
                W,
                H,
                padL,
                padR,
                padT,
                padB,
                innerW,
                innerH,
                xMin,
                xMax,
                yMin,
                yMax,
                nowMs
            },
            sigPts: chartSigPts,
            maxPts: chartMaxPts,
            fcPts,
            forecast,
            readings,
            heightUnit
        }
    };
}
function escapeXml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

/**
 * Data-freshness gauge for map markers — ported from la-bouee
 * `lib/formatters.ts` and `scripts/generate-ring-assets.mjs`.
 */ const FRESHNESS_MAX_BARS = 8;
const FRESHNESS_RING_MIN_ZOOM = 6;
const RING_VIEW_SIZE = 96;
const RING_CX = 48;
const RING_CY = 48;
const SEGMENTS = 10;
const SEG_PER_LEVEL = SEGMENTS / FRESHNESS_MAX_BARS;
const ARC_SPAN = 270;
const ARC_START = 225;
const SLOT = ARC_SPAN / SEGMENTS;
const GAP = 3;
const HALF = (SLOT - GAP) / 2;
const R_INNER = 22;
const R_OUTER = 33;
const LIT_COLOR = '#34C759';
const UNLIT_COLOR = '#7C8794';
/** Same as `getFreshnessGaugeLevel` in la-bouee `lib/formatters.ts`. */ function getFreshnessGaugeLevel(time, now = Date.now()) {
    const t = new Date(time).getTime();
    if (Number.isNaN(t)) return 0;
    const ageHours = (now - t) / 3_600_000;
    if (ageHours < 1) return FRESHNESS_MAX_BARS;
    return Math.max(0, FRESHNESS_MAX_BARS - Math.floor(ageHours));
}
/** Mapbox iconSize interpolation from `BuoyMap.tsx` buoys-freshness-ring layer. */ function freshnessRingScale(zoom) {
    const z = Math.max(4, Math.min(12, zoom));
    if (z <= 4) return 0.28;
    if (z <= 8) return 0.28 + (0.36 - 0.28) * (z - 4) / 4;
    return 0.36 + (0.46 - 0.36) * (z - 8) / 4;
}
function freshnessRingDisplaySize(zoom) {
    return Math.round(RING_VIEW_SIZE * freshnessRingScale(zoom));
}
const rad = (deg)=>deg * Math.PI / 180;
const round = (n)=>Math.round(n * 100) / 100;
const pt = (r, a)=>[
        round(RING_CX + r * Math.sin(rad(a))),
        round(RING_CY - r * Math.cos(rad(a)))
    ];
function segmentPath(i) {
    const center = ARC_START + (i + 0.5) * SLOT;
    const a0 = center - HALF;
    const a1 = center + HALF;
    const [ox0, oy0] = pt(R_OUTER, a0);
    const [ox1, oy1] = pt(R_OUTER, a1);
    const [ix1, iy1] = pt(R_INNER, a1);
    const [ix0, iy0] = pt(R_INNER, a0);
    return `M ${ox0} ${oy0} A ${R_OUTER} ${R_OUTER} 0 0 1 ${ox1} ${oy1} ` + `L ${ix1} ${iy1} A ${R_INNER} ${R_INNER} 0 0 0 ${ix0} ${iy0} Z`;
}
/** Inline SVG matching `ring_0` … `ring_8` PNG assets from the mobile app. */ function freshnessRingSvg(level, displaySize = RING_VIEW_SIZE) {
    const litSegments = level * SEG_PER_LEVEL;
    const segments = [];
    for(let i = 0; i < SEGMENTS; i++){
        const fill = i < litSegments ? LIT_COLOR : UNLIT_COLOR;
        segments.push(`<path d="${segmentPath(i)}" fill="${fill}" stroke="#06121a" stroke-opacity="0.45" stroke-width="0.75" stroke-linejoin="round"/>`);
    }
    return `<svg class="buoy-marker__ring" width="${displaySize}" height="${displaySize}" viewBox="0 0 ${RING_VIEW_SIZE} ${RING_VIEW_SIZE}" aria-hidden="true">${segments.join('')}</svg>`;
}
function freshnessRingHtmlForReading(time, zoom, now) {
    if (zoom < FRESHNESS_RING_MIN_ZOOM) return '';
    const level = getFreshnessGaugeLevel(time, now);
    const size = freshnessRingDisplaySize(zoom);
    return freshnessRingSvg(level, size);
}

const en = {
    // UI Controls
    refresh: 'Refresh buoys data',
    waveHeight: 'Wave Height',
    period: 'Period',
    energy: 'Energy',
    displayName: 'Name',
    meters: 'Meters',
    feet: 'Feet',
    title: 'The Buoy',
    // Map summary
    mapLoading: 'Loading…',
    buoysLiveSingular: '1 buoy live',
    buoysLivePlural: '{count} buoys live',
    realBuoys: 'Real buoys',
    satelliteBuoys: 'Satellite buoys',
    showSatelliteBuoys: 'Show satellite buoys on the map',
    hideSatelliteBuoys: 'Hide satellite buoys from the map',
    satellitePasses: 'Satellite passes',
    satellitePassesWithSpectralData: 'With spectral data (CFOSAT)',
    satellitePassesAltimeters: 'Altimeters',
    loadingSatellitePasses: 'Loading passes…',
    noSatellitePasses: 'No satellite passes',
    satellitePassFallback: 'Pass {index}',
    satellitePassName: 'Pass',
    satellitePassBuoysShort: 'Buoys',
    satellitePassObservationsShort: 'Obs',
    satellitePassesError: 'Unable to load satellite passes',
    satelliteMarkerShort: 'SAT',
    satelliteObservation: 'Satellite observation',
    satelliteObservationDescription: 'Satellite pass snapshot. It can arrive after the selected Windy time.',
    alignWindyTimeline: 'Align Windy time',
    alignWindyTimelineTitle: 'Set the Windy timeline to this reading time',
    alignWindyTimelineDone: 'Windy time aligned',
    alignWindyTimelineUnavailable: 'Windy has no forecast for this reading. Historical data on the timeline starts at {time}.',
    alignWindyTimelineUnavailableFallback: 'Windy has no forecast for this reading time.',
    alignSatelliteWindyTimeline: 'Set Windy to satellite time',
    alignSatelliteWindyTimelineTitle: 'Set the Windy timeline to this satellite observation time',
    alignSatelliteWindyTimelineDone: 'Windy set to satellite time',
    // Popup Stats
    height: 'Height',
    hmax: 'Hmax',
    direction: 'Direction',
    // Footer
    seeMore: 'See more at',
    viewAllReadings: 'View all readings for buoy',
    poweredBy: 'Powered by',
    // Time formatting
    timeUnknown: 'time unknown',
    justNow: 'just now',
    minAgo: 'min ago',
    hours: 'h',
    minutes: 'm',
    ago: 'ago',
    seconds: 's',
    // Forecast chart
    forecast: 'ECMWF Waves forecast',
    forecastLoading: 'Loading forecast…',
    forecastUnavailable: 'Forecast unavailable',
    forecastWavesShort: 'Waves',
    forecastModelAria: 'Wave forecast model',
    forecastModelEcmwf: 'ECMWF',
    forecastModelGfs: 'GFS',
    forecastModelIcon: 'ICON',
    chartPanelToggle: 'Observations vs forecast',
    satelliteChartPanelToggle: 'Satellite snapshot vs forecast',
    satelliteLatencyAligned: 'Satellite observation matches Windy time',
    satelliteLatencyBehind: 'Satellite obs is {duration} behind Windy time',
    satelliteLatencyDelayed: 'Satellite obs is delayed: {duration} behind Windy time',
    satelliteLatencyStale: 'Satellite obs is stale: {duration} behind Windy time',
    satelliteLatencyAhead: 'Satellite obs is {duration} ahead of Windy time',
    satelliteChartObservationMarker: 'Satellite obs',
    satelliteChartWindyMarker: 'Windy time',
    // App-style detail (popup)
    tabWaves: 'Waves',
    tabPeriod: 'Period',
    tabEnergy: 'Energy',
    tabWind: 'Wind',
    summaryBuoyPrefix: 'Buoy',
    summaryForecastPrefix: 'Forecast',
    legendBuoySig: 'Significant height at buoy',
    legendBuoyMax: 'Maximum height at buoy',
    legendSatelliteObservation: 'Satellite observation snapshot',
    legendSatelliteMaximum: 'Satellite maximum estimate',
    legendForecast: 'Forecast waves',
    timeRangeH: 'h',
    timeRange7d: '7d',
    windTabHint: 'Wind: use Windy map layers or open the full buoy page.'
};

const fr = {
    // UI Controls
    refresh: 'Actualiser les données des bouées',
    waveHeight: 'Hauteur',
    period: 'Période',
    energy: 'Énergie',
    displayName: 'Nom',
    meters: 'Mètres',
    feet: 'Pieds',
    title: 'La Bouée',
    // Map summary
    mapLoading: 'Chargement…',
    buoysLiveSingular: '1 bouée en direct',
    buoysLivePlural: '{count} bouées en direct',
    realBuoys: 'Bouées réelles',
    satelliteBuoys: 'Bouées satellite',
    showSatelliteBuoys: 'Afficher les bouées satellite sur la carte',
    hideSatelliteBuoys: 'Masquer les bouées satellite de la carte',
    satellitePasses: 'Passages satellite',
    satellitePassesWithSpectralData: 'Avec données spectrales (CFOSAT)',
    satellitePassesAltimeters: 'Altimètres',
    loadingSatellitePasses: 'Chargement des passages…',
    noSatellitePasses: 'Aucun passage satellite',
    satellitePassFallback: 'Passage {index}',
    satellitePassName: 'Passage',
    satellitePassBuoysShort: 'Bouées',
    satellitePassObservationsShort: 'Obs',
    satellitePassesError: 'Impossible de charger les passages satellite',
    satelliteMarkerShort: 'SAT',
    satelliteObservation: 'Observation satellite',
    satelliteObservationDescription: 'Instantané d’un passage satellite. Il peut arriver après l’heure Windy sélectionnée.',
    alignWindyTimeline: 'Aligner l’heure Windy',
    alignWindyTimelineTitle: 'Régler la timeline Windy sur l’heure de ce relevé',
    alignWindyTimelineDone: 'Heure Windy alignée',
    alignWindyTimelineUnavailable: 'Windy n’a pas de prévision pour ce relevé. Les données historiques sur la timeline commencent à {time}.',
    alignWindyTimelineUnavailableFallback: 'Windy n’a pas de prévision pour cette heure de relevé.',
    alignSatelliteWindyTimeline: 'Régler Windy sur l’heure satellite',
    alignSatelliteWindyTimelineTitle: 'Régler la timeline Windy sur l’heure de cette observation satellite',
    alignSatelliteWindyTimelineDone: 'Windy réglé sur l’heure satellite',
    // Popup Stats
    height: 'Hauteur',
    hmax: 'Hmax',
    direction: 'Direction',
    // Footer
    seeMore: 'Voir plus sur',
    viewAllReadings: 'Voir tous les relevés de la bouée',
    poweredBy: 'Propulsé par',
    // Time formatting
    timeUnknown: 'heure inconnue',
    justNow: "à l'instant",
    minAgo: 'min',
    hours: 'h',
    minutes: 'min',
    ago: 'il y a',
    seconds: 's',
    // Forecast chart (plural « prévisions » for série temporelle / plusieurs pas de temps)
    forecast: 'Prévisions des vagues ECMWF',
    forecastLoading: 'Chargement des prévisions…',
    forecastUnavailable: 'Prévisions indisponibles',
    forecastWavesShort: 'Vagues',
    forecastModelAria: 'Modèle de prévision des vagues',
    forecastModelEcmwf: 'ECMWF',
    forecastModelGfs: 'GFS',
    forecastModelIcon: 'ICON',
    chartPanelToggle: 'Observations vs prévisions',
    satelliteChartPanelToggle: 'Instantané satellite vs prévisions',
    satelliteLatencyAligned: 'Observation satellite alignée avec Windy',
    satelliteLatencyBehind: 'Obs satellite en retard de {duration} sur Windy',
    satelliteLatencyDelayed: 'Obs satellite retardée : {duration} derrière Windy',
    satelliteLatencyStale: 'Obs satellite trop ancienne : {duration} derrière Windy',
    satelliteLatencyAhead: 'Obs satellite en avance de {duration} sur Windy',
    satelliteChartObservationMarker: 'Obs satellite',
    satelliteChartWindyMarker: 'Heure Windy',
    // App-style detail (popup)
    tabWaves: 'Vagues',
    tabPeriod: 'Période',
    tabEnergy: 'Énergie',
    tabWind: 'Vent',
    summaryBuoyPrefix: 'Bouée',
    summaryForecastPrefix: 'Prévisions',
    legendBuoySig: 'Taille à la bouée',
    legendBuoyMax: 'Taille maximale à la bouée',
    legendSatelliteObservation: 'Instantané satellite',
    legendSatelliteMaximum: 'Maximum estimé par satellite',
    legendForecast: 'Prévisions (vagues)',
    timeRangeH: 'h',
    timeRange7d: '7 j',
    windTabHint: 'Vent : utilisez les couches Windy ou ouvrez la page bouée complète.'
};

const es = {
    // UI Controls
    refresh: 'Actualizar datos de boyas',
    waveHeight: 'Altura',
    period: 'Período',
    energy: 'Energía',
    displayName: 'Nombre',
    meters: 'Metros',
    feet: 'Pies',
    title: 'La Boya',
    // Map summary
    mapLoading: 'Cargando…',
    buoysLiveSingular: '1 boya en vivo',
    buoysLivePlural: '{count} boyas en vivo',
    realBuoys: 'Boyas reales',
    satelliteBuoys: 'Boyas satélite',
    showSatelliteBuoys: 'Mostrar las boyas satélite en el mapa',
    hideSatelliteBuoys: 'Ocultar las boyas satélite del mapa',
    satellitePasses: 'Pasadas satelitales',
    satellitePassesWithSpectralData: 'Con datos espectrales (CFOSAT)',
    satellitePassesAltimeters: 'Altímetros',
    loadingSatellitePasses: 'Cargando pasadas…',
    noSatellitePasses: 'No hay pasadas satelitales',
    satellitePassFallback: 'Pasada {index}',
    satellitePassName: 'Pasada',
    satellitePassBuoysShort: 'Boyas',
    satellitePassObservationsShort: 'Obs',
    satellitePassesError: 'No se pudieron cargar las pasadas satelitales',
    satelliteMarkerShort: 'SAT',
    satelliteObservation: 'Observación por satélite',
    satelliteObservationDescription: 'Instantánea de una pasada satelital. Puede llegar después de la hora Windy seleccionada.',
    alignWindyTimeline: 'Alinear hora Windy',
    alignWindyTimelineTitle: 'Ajustar la línea de tiempo de Windy a esta lectura',
    alignWindyTimelineDone: 'Hora Windy alineada',
    alignWindyTimelineUnavailable: 'Windy no tiene pronóstico para esta lectura. Los datos históricos en la línea de tiempo empiezan a las {time}.',
    alignWindyTimelineUnavailableFallback: 'Windy no tiene pronóstico para esta hora de lectura.',
    alignSatelliteWindyTimeline: 'Poner Windy en hora satélite',
    alignSatelliteWindyTimelineTitle: 'Ajustar la línea de tiempo de Windy a esta observación satelital',
    alignSatelliteWindyTimelineDone: 'Windy ajustado a hora satélite',
    // Popup Stats
    height: 'Altura',
    hmax: 'Hmax',
    direction: 'Dirección',
    // Footer
    seeMore: 'Ver más en',
    viewAllReadings: 'Ver todas las lecturas de la boya',
    poweredBy: 'Desarrollado por',
    // Time formatting
    timeUnknown: 'hora desconocida',
    justNow: 'ahora mismo',
    minAgo: 'min',
    hours: 'h',
    minutes: 'min',
    ago: 'hace',
    seconds: 's',
    // Forecast chart (plural: serie de pronósticos)
    forecast: 'Pronósticos de olas ECMWF',
    forecastLoading: 'Cargando pronósticos…',
    forecastUnavailable: 'Pronósticos no disponibles',
    forecastWavesShort: 'Olas',
    forecastModelAria: 'Modelo de pronóstico de olas',
    forecastModelEcmwf: 'ECMWF',
    forecastModelGfs: 'GFS',
    forecastModelIcon: 'ICON',
    chartPanelToggle: 'Observaciones vs pronósticos',
    satelliteChartPanelToggle: 'Instantánea satelital vs pronóstico',
    satelliteLatencyAligned: 'Observación satelital alineada con Windy',
    satelliteLatencyBehind: 'Obs satelital {duration} detrás de Windy',
    satelliteLatencyDelayed: 'Obs satelital retrasada: {duration} detrás de Windy',
    satelliteLatencyStale: 'Obs satelital antigua: {duration} detrás de Windy',
    satelliteLatencyAhead: 'Obs satelital {duration} por delante de Windy',
    satelliteChartObservationMarker: 'Obs satélite',
    satelliteChartWindyMarker: 'Hora Windy',
    tabWaves: 'Olas',
    tabPeriod: 'Período',
    tabEnergy: 'Energía',
    tabWind: 'Viento',
    summaryBuoyPrefix: 'Boy',
    summaryForecastPrefix: 'Pronósticos',
    legendBuoySig: 'Altura significativa en la boya',
    legendBuoyMax: 'Altura máxima en la boya',
    legendSatelliteObservation: 'Instantánea de observación satelital',
    legendSatelliteMaximum: 'Máximo estimado por satélite',
    legendForecast: 'Pronóstico de olas',
    timeRangeH: 'h',
    timeRange7d: '7 d',
    windTabHint: 'Viento: use las capas de Windy o abra la página de la boya.'
};

const de = {
    // UI Controls
    refresh: 'Bojendaten aktualisieren',
    waveHeight: 'Wellenhöhe',
    period: 'Periode',
    energy: 'Energie',
    displayName: 'Name',
    meters: 'Meter',
    feet: 'Fuß',
    title: 'Die Boje',
    // Map summary
    mapLoading: 'Wird geladen…',
    buoysLiveSingular: '1 Boje live',
    buoysLivePlural: '{count} Bojen live',
    realBuoys: 'Echte Bojen',
    satelliteBuoys: 'Satellitenbojen',
    showSatelliteBuoys: 'Satellitenbojen auf der Karte anzeigen',
    hideSatelliteBuoys: 'Satellitenbojen auf der Karte ausblenden',
    satellitePasses: 'Satellitenpassagen',
    satellitePassesWithSpectralData: 'Mit Spektraldaten (CFOSAT)',
    satellitePassesAltimeters: 'Altimeter',
    loadingSatellitePasses: 'Passagen werden geladen…',
    noSatellitePasses: 'Keine Satellitenpassagen',
    satellitePassFallback: 'Passage {index}',
    satellitePassName: 'Passage',
    satellitePassBuoysShort: 'Bojen',
    satellitePassObservationsShort: 'Obs',
    satellitePassesError: 'Satellitenpassagen konnten nicht geladen werden',
    satelliteMarkerShort: 'SAT',
    satelliteObservation: 'Satellitenbeobachtung',
    satelliteObservationDescription: 'Momentaufnahme einer Satellitenpassage. Sie kann nach der gewählten Windy-Zeit eintreffen.',
    alignWindyTimeline: 'Windy-Zeit ausrichten',
    alignWindyTimelineTitle: 'Windy-Zeitleiste auf diese Messzeit setzen',
    alignWindyTimelineDone: 'Windy-Zeit ausgerichtet',
    alignWindyTimelineUnavailable: 'Windy hat keine Vorhersage für diese Messung. Historische Daten auf der Zeitleiste beginnen um {time}.',
    alignWindyTimelineUnavailableFallback: 'Windy hat keine Vorhersage für diese Messzeit.',
    alignSatelliteWindyTimeline: 'Windy auf Satellitenzeit setzen',
    alignSatelliteWindyTimelineTitle: 'Windy-Zeitleiste auf diese Satellitenbeobachtung setzen',
    alignSatelliteWindyTimelineDone: 'Windy auf Satellitenzeit gesetzt',
    // Popup Stats
    height: 'Höhe',
    hmax: 'Hmax',
    direction: 'Richtung',
    // Footer
    seeMore: 'Mehr sehen auf',
    viewAllReadings: 'Alle Messwerte der Boje anzeigen',
    poweredBy: 'Bereitgestellt von',
    // Time formatting
    timeUnknown: 'Zeit unbekannt',
    justNow: 'gerade eben',
    minAgo: 'Min.',
    hours: 'Std.',
    minutes: 'Min.',
    ago: 'vor',
    seconds: 's',
    // Forecast chart
    forecast: 'ECMWF Wellenvorhersage',
    forecastLoading: 'Vorhersage wird geladen…',
    forecastUnavailable: 'Vorhersage nicht verfügbar',
    forecastWavesShort: 'Wellen',
    forecastModelAria: 'Wellenvorhersagemodell',
    forecastModelEcmwf: 'ECMWF',
    forecastModelGfs: 'GFS',
    forecastModelIcon: 'ICON',
    chartPanelToggle: 'Messwerte vs. Vorhersage',
    satelliteChartPanelToggle: 'Satellitenmomentaufnahme vs. Vorhersage',
    satelliteLatencyAligned: 'Satellitenbeobachtung passt zur Windy-Zeit',
    satelliteLatencyBehind: 'Satellitenbeobachtung liegt {duration} hinter Windy',
    satelliteLatencyDelayed: 'Satellitenbeobachtung verzögert: {duration} hinter Windy',
    satelliteLatencyStale: 'Satellitenbeobachtung veraltet: {duration} hinter Windy',
    satelliteLatencyAhead: 'Satellitenbeobachtung liegt {duration} vor Windy',
    satelliteChartObservationMarker: 'Sat-Obs',
    satelliteChartWindyMarker: 'Windy-Zeit',
    tabWaves: 'Wellen',
    tabPeriod: 'Periode',
    tabEnergy: 'Energie',
    tabWind: 'Wind',
    summaryBuoyPrefix: 'Boje',
    summaryForecastPrefix: 'Vorhersage',
    legendBuoySig: 'Signifikante Höhe an der Boje',
    legendBuoyMax: 'Max. Höhe an der Boje',
    legendSatelliteObservation: 'Satellitenbeobachtung als Momentaufnahme',
    legendSatelliteMaximum: 'Satelliten-Maximalschätzung',
    legendForecast: 'Wellenvorhersage',
    timeRangeH: 'h',
    timeRange7d: '7 T.',
    windTabHint: 'Wind: Windy-Karten oder die vollständige Bojenseite öffnen.'
};

const it = {
    // UI Controls
    refresh: 'Aggiorna dati delle boe',
    waveHeight: 'Altezza',
    period: 'Periodo',
    energy: 'Energia',
    displayName: 'Nome',
    meters: 'Metri',
    feet: 'Piedi',
    title: 'The Buoy',
    // Map summary
    mapLoading: 'Caricamento…',
    buoysLiveSingular: '1 boa live',
    buoysLivePlural: '{count} boe live',
    realBuoys: 'Boe reali',
    satelliteBuoys: 'Boe satellite',
    showSatelliteBuoys: 'Mostra le boe satellite sulla mappa',
    hideSatelliteBuoys: 'Nascondi le boe satellite dalla mappa',
    satellitePasses: 'Passaggi satellite',
    satellitePassesWithSpectralData: 'Con dati spettrali (CFOSAT)',
    satellitePassesAltimeters: 'Altimetri',
    loadingSatellitePasses: 'Caricamento passaggi…',
    noSatellitePasses: 'Nessun passaggio satellite',
    satellitePassFallback: 'Passaggio {index}',
    satellitePassName: 'Passaggio',
    satellitePassBuoysShort: 'Boe',
    satellitePassObservationsShort: 'Obs',
    satellitePassesError: 'Impossibile caricare i passaggi satellite',
    satelliteMarkerShort: 'SAT',
    satelliteObservation: 'Osservazione satellite',
    satelliteObservationDescription: 'Istantanea di un passaggio satellite. Può arrivare dopo l’ora Windy selezionata.',
    alignWindyTimeline: 'Allinea ora Windy',
    alignWindyTimelineTitle: 'Imposta la timeline Windy sull’ora di questa lettura',
    alignWindyTimelineDone: 'Ora Windy allineata',
    alignWindyTimelineUnavailable: 'Windy non ha una previsione per questa lettura. I dati storici sulla timeline iniziano alle {time}.',
    alignWindyTimelineUnavailableFallback: 'Windy non ha una previsione per questa ora di lettura.',
    alignSatelliteWindyTimeline: 'Porta Windy all’ora satellite',
    alignSatelliteWindyTimelineTitle: 'Imposta la timeline Windy sull’ora di questa osservazione satellite',
    alignSatelliteWindyTimelineDone: 'Windy portato all’ora satellite',
    // Popup Stats
    height: 'Altezza',
    hmax: 'Hmax',
    direction: 'Direzione',
    // Footer
    seeMore: 'Vedi altro su',
    viewAllReadings: 'Visualizza tutte le letture della boa',
    poweredBy: 'Powered by',
    // Time formatting
    timeUnknown: 'ora sconosciuta',
    justNow: 'proprio ora',
    minAgo: 'min fa',
    hours: 'h',
    minutes: 'min',
    ago: 'fa',
    seconds: 's',
    // Forecast chart (plurale per serie temporali)
    forecast: 'Previsioni delle onde ECMWF',
    forecastLoading: 'Caricamento delle previsioni…',
    forecastUnavailable: 'Previsioni non disponibili',
    forecastWavesShort: 'Onde',
    forecastModelAria: 'Modello di previsione delle onde',
    forecastModelEcmwf: 'ECMWF',
    forecastModelGfs: 'GFS',
    forecastModelIcon: 'ICON',
    chartPanelToggle: 'Osservazioni vs previsioni',
    satelliteChartPanelToggle: 'Istantanea satellite vs previsioni',
    satelliteLatencyAligned: 'Osservazione satellite allineata con Windy',
    satelliteLatencyBehind: 'Obs satellite {duration} dietro Windy',
    satelliteLatencyDelayed: 'Obs satellite in ritardo: {duration} dietro Windy',
    satelliteLatencyStale: 'Obs satellite vecchia: {duration} dietro Windy',
    satelliteLatencyAhead: 'Obs satellite {duration} avanti a Windy',
    satelliteChartObservationMarker: 'Obs satellite',
    satelliteChartWindyMarker: 'Ora Windy',
    tabWaves: 'Onde',
    tabPeriod: 'Periodo',
    tabEnergy: 'Energia',
    tabWind: 'Vento',
    summaryBuoyPrefix: 'Boa',
    summaryForecastPrefix: 'Previsioni',
    legendBuoySig: 'Altezza significativa in boa',
    legendBuoyMax: 'Altezza massima in boa',
    legendSatelliteObservation: 'Istantanea osservazione satellite',
    legendSatelliteMaximum: 'Massimo stimato da satellite',
    legendForecast: 'Previsione onde',
    timeRangeH: 'h',
    timeRange7d: '7 g',
    windTabHint: 'Vento: usa i livelli Windy o apri la pagina completa della boa.'
};

const translations = {
    en,
    fr,
    es,
    de,
    it
};
/**
 * Detect user's preferred language
 * Checks Windy's locale first, then browser language
 */ function detectLocale() {
    // Try to get locale from Windy if available
    if (typeof window !== 'undefined') {
        const windy = window.windy;
        if (windy?.locale) {
            const windyLang = windy.locale.toLowerCase();
            if (windyLang.startsWith('fr')) return 'fr';
            if (windyLang.startsWith('es')) return 'es';
            if (windyLang.startsWith('de')) return 'de';
            if (windyLang.startsWith('it')) return 'it';
            if (windyLang.startsWith('en')) return 'en';
        }
        // Fall back to browser language
        const browserLang = navigator.language || navigator.userLanguage || 'en';
        const lang = browserLang.toLowerCase();
        if (lang.startsWith('fr')) return 'fr';
        if (lang.startsWith('es')) return 'es';
        if (lang.startsWith('de')) return 'de';
        if (lang.startsWith('it')) return 'it';
    }
    // Default to English
    return 'en';
}
/**
 * Get translations for the current locale
 */ function getTranslations(locale) {
    const targetLocale = locale || detectLocale();
    return translations[targetLocale] || translations.en;
}

/* src/PoweredBy.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-vgi5vg", ".powered-by.svelte-vgi5vg.svelte-vgi5vg{display:flex;align-items:center;justify-content:center;gap:6px;font-size:10px}.powered-by__text.svelte-vgi5vg.svelte-vgi5vg{font-weight:500}.powered-by__link.svelte-vgi5vg.svelte-vgi5vg{display:inline-flex;align-items:center;text-decoration:none;transition:opacity 0.2s ease}.powered-by__link.svelte-vgi5vg.svelte-vgi5vg:hover{opacity:0.8}.powered-by__logo.svelte-vgi5vg.svelte-vgi5vg{display:block}.powered-by--dark.svelte-vgi5vg.svelte-vgi5vg{color:#6b6b6b}.powered-by--dark.svelte-vgi5vg .powered-by__link.svelte-vgi5vg{color:#030310}.powered-by--light.svelte-vgi5vg.svelte-vgi5vg{color:rgba(255, 255, 255, 0.6)}.powered-by--light.svelte-vgi5vg .powered-by__link.svelte-vgi5vg{color:rgba(255, 255, 255, 0.8)}.powered-by--light.svelte-vgi5vg .powered-by__link.svelte-vgi5vg:hover{color:#ffffff}");
}

// (36:8) {:else}
function create_else_block$1(ctx) {
	let svg;
	let path0;
	let path1;
	let mask0;
	let path2;
	let g0;
	let path3;
	let mask1;
	let path4;
	let g1;
	let path5;
	let path6;
	let path7;
	let path8;

	return {
		c() {
			svg = svg_element("svg");
			path0 = svg_element("path");
			path1 = svg_element("path");
			mask0 = svg_element("mask");
			path2 = svg_element("path");
			g0 = svg_element("g");
			path3 = svg_element("path");
			mask1 = svg_element("mask");
			path4 = svg_element("path");
			g1 = svg_element("g");
			path5 = svg_element("path");
			path6 = svg_element("path");
			path7 = svg_element("path");
			path8 = svg_element("path");
			attr(path0, "fill-rule", "evenodd");
			attr(path0, "clip-rule", "evenodd");
			attr(path0, "d", "M952.371 171.594C967.344 175.072 982.093 179.2 996.618 183.98L985.106 209.988L969.313 245.868H944.135L964.971 201.926L952.371 171.594ZM572.064 188.122C575.763 190.213 580.095 191.259 585.059 191.259C589.45 191.259 593.466 190.499 597.106 188.979C600.746 187.46 603.89 185.196 606.537 182.187L620.435 196.178C616.163 201.142 610.989 204.888 604.913 207.416C598.836 209.943 592.263 211.207 585.194 211.207C576.109 211.207 567.995 209.251 560.85 205.34C553.706 201.428 548.073 196.02 543.952 189.115C542.457 186.61 541.234 183.988 540.281 181.247C542.132 181.256 543.998 181.26 545.878 181.26C552.24 181.26 558.486 181.204 564.636 181.094C566.531 184.052 569.007 186.395 572.064 188.122ZM827.587 157.66C834.086 157.66 840.548 157.765 846.975 157.976V172.709C846.975 180.352 845.305 187.061 841.966 192.838C838.626 198.615 833.999 203.121 828.081 206.355C822.163 209.59 815.33 211.207 807.583 211.207C799.948 211.207 793.143 209.567 787.169 206.288C781.195 203.008 776.531 198.479 773.176 192.701C769.822 186.924 768.145 180.259 768.145 172.706V160.584L770.544 160.355L772.671 160.159L773.73 160.064L775.839 159.88L777.938 159.703L780.027 159.534L782.108 159.372L784.18 159.218L785.214 159.143L786.246 159.071L788.306 158.932L789.335 158.865L791.879 158.707L791.88 172.122C791.88 175.737 792.495 178.826 793.724 181.392C794.954 183.957 796.758 185.926 799.137 187.301C801.517 188.676 804.347 189.363 807.627 189.363C812.561 189.363 816.396 187.858 819.134 184.847C821.871 181.836 823.24 177.595 823.24 172.122L823.239 157.674L825.46 157.664L827.587 157.66ZM850.414 158.098C858.574 158.414 866.675 158.899 874.718 159.555C874.301 161.458 874.093 163.48 874.093 165.624C874.093 170.167 875.041 174.221 876.936 177.786C878.831 181.352 881.478 184.128 884.878 186.114C888.277 188.099 892.142 189.092 896.474 189.092C900.926 189.092 904.851 188.099 908.251 186.114C911.65 184.128 914.29 181.352 916.17 177.786C918.05 174.221 918.99 170.152 918.99 165.579C918.99 165.378 918.988 165.178 918.984 164.98C927.074 166.312 935.102 167.826 943.067 169.523C942.52 176.502 940.519 182.904 937.062 188.731C932.955 195.651 927.383 201.127 920.344 205.159C913.305 209.191 905.363 211.207 896.519 211.207C887.765 211.207 879.861 209.191 872.807 205.159C865.753 201.127 860.165 195.651 856.044 188.731C851.923 181.811 849.862 174.079 849.862 165.533C849.862 163.092 850.03 160.722 850.365 158.423L850.414 158.098ZM385.351 160.674C392.324 163.853 400.52 166.658 409.942 169.094L409.944 209.311H385.352L385.351 160.674ZM512.409 180.788C520.041 181.014 527.953 181.159 536.145 181.223L536.146 209.311H512.411L512.409 180.788ZM453.75 176.826C461.232 177.691 469.144 178.429 477.485 179.04L477.487 209.311H453.752L453.75 176.826ZM765.368 172.89C765.368 179.63 763.706 185.745 760.382 191.236C757.058 196.727 752.237 201.112 745.92 204.392C739.603 207.672 731.947 209.311 722.953 209.311H670.926V173.236L674.836 172.734L679.69 172.096L684.722 171.421L690.849 170.583L695.337 169.96L695.338 189.273H722.05C727.976 189.273 732.594 187.475 735.903 183.88C739.212 180.284 740.867 176.004 740.867 171.04C740.867 168.477 740.428 166.078 739.552 163.843L741.38 163.61L743.748 163.312L746.092 163.022L748.412 162.74L751.851 162.333L754.681 162.006L757.48 161.692L758.591 161.57L760.801 161.332L763.459 161.053C764.732 164.694 765.368 168.639 765.368 172.89ZM1024 122.116L999.97 176.408C993.405 174.236 986.795 172.196 980.14 170.286L998.146 122.116H1024ZM583.66 120.221C592.022 120.221 599.415 122.094 605.837 125.84C612.26 129.586 617.306 134.738 620.976 141.298C624.646 147.856 626.481 155.333 626.481 163.728C626.481 165.262 626.391 166.842 626.21 168.467C626.165 168.877 626.112 169.299 626.051 169.734C600.406 171.896 574.322 173.019 545.878 173.019C543.319 173.019 540.788 173.012 538.282 172.996C537.941 170.643 537.77 168.215 537.77 165.714C537.77 157.049 539.793 149.294 543.839 142.448C547.885 135.603 553.39 130.187 560.354 126.201C567.318 122.214 575.087 120.221 583.66 120.221ZM477.487 82.4004V130.156C479.566 128.02 481.953 126.19 484.647 124.666C489.781 121.763 495.64 120.311 502.223 120.311C508.865 120.311 514.743 121.748 519.856 124.621C524.971 127.495 528.964 131.459 531.837 136.514C534.709 141.568 536.146 147.42 536.146 154.07L536.145 172.982C527.944 172.917 520.032 172.77 512.41 172.541L512.411 159.35C512.411 154.145 510.787 149.91 507.538 146.645C504.289 143.381 500.135 141.749 495.073 141.749C491.629 141.749 488.581 142.486 485.93 143.96C483.279 145.434 481.209 147.503 479.72 150.166C478.231 152.828 477.487 155.89 477.487 159.35L477.485 170.771C469.119 170.15 461.208 169.402 453.752 168.526V82.4004H477.487ZM957.581 122.116L974.287 168.644C965.763 166.305 957.166 164.18 948.496 162.268L931.816 122.116H957.581ZM722.276 82.4004C730.638 82.4004 737.671 83.9422 743.371 87.0265C749.071 90.1102 753.366 94.1424 756.253 99.1217C759.141 104.101 760.585 109.54 760.585 115.437C760.585 122.688 758.397 128.931 754.019 134.167C751.678 136.968 748.752 139.386 745.242 141.421C750.235 143.902 754.372 147.08 757.652 150.956C758.269 151.684 758.849 152.431 759.391 153.195L756.633 153.495L754.373 153.748L752.094 154.008L749.216 154.345L746.305 154.695L745.131 154.838L742.764 155.13L740.374 155.431L737.958 155.74L735.517 156.057L733.784 156.284C733.276 155.914 732.741 155.567 732.181 155.243C729.368 153.618 725.991 152.806 722.05 152.806H695.338L695.337 161.639L690.531 162.309L685.179 163.043L681.732 163.509L678.373 163.958L674.289 164.495L670.926 164.927V82.4004H722.276ZM896.474 120.221C905.318 120.221 913.259 122.214 920.299 126.201C927.338 130.187 932.918 135.603 937.039 142.448C940.433 148.086 942.43 154.301 943.028 161.092C934.559 159.319 926.021 157.747 917.415 156.378C917.038 155.382 916.593 154.425 916.08 153.506C914.139 150.03 911.499 147.3 908.161 145.314C904.822 143.328 900.926 142.336 896.474 142.336C892.142 142.336 888.277 143.336 884.878 145.337C882.151 146.942 879.908 149.021 878.149 151.574C869.657 150.839 861.101 150.293 852.48 149.934C853.412 147.356 854.592 144.883 856.022 142.516C860.128 135.716 865.708 130.3 872.762 126.269C879.816 122.237 887.72 120.221 896.474 120.221ZM450.464 82.4004V104.289H409.944L409.943 160.584C400.261 157.973 392.062 154.956 385.351 151.537L385.352 104.289H344.877V82.4004H450.464ZM583.57 139.899C578.877 139.899 574.801 140.937 571.342 143.012C567.882 145.088 565.212 148.015 563.332 151.791C562.686 153.088 562.151 154.474 561.727 155.947L561.59 156.441L603.799 156.35C603.345 154.234 602.717 152.323 601.912 150.617C600.272 147.142 597.926 144.487 594.872 142.651C591.82 140.816 588.051 139.899 583.57 139.899ZM791.88 122.116L791.879 150.451L790.883 150.511L789.886 150.572L787.806 150.706L785.721 150.847L783.631 150.995L781.534 151.151L779.429 151.314L778.373 151.399L776.256 151.574L774.128 151.756L771.989 151.946L769.838 152.144L768.145 152.305L768.146 122.116H791.88ZM846.975 122.116L846.974 149.731C840.547 149.523 834.085 149.42 827.587 149.42L826.508 149.421L824.358 149.428L823.239 149.434L823.24 122.116H846.975ZM719.343 102.439H695.338V133.039H719.343C724.367 133.039 728.413 131.76 731.481 129.202C734.549 126.644 736.084 122.823 736.084 117.739C736.084 112.653 734.549 108.832 731.481 106.275C728.413 103.718 724.367 102.439 719.343 102.439Z");
			attr(path0, "fill", "currentColor");
			attr(path1, "d", "M211.312 0H61.1343C27.3708 0 0 27.3708 0 61.1343V211.312C0 245.076 27.3708 272.447 61.1343 272.447H211.312C245.076 272.447 272.447 245.076 272.447 211.312V61.1343C272.447 27.3708 245.076 0 211.312 0Z");
			attr(path1, "fill", "#030310");
			attr(path2, "d", "M211.312 0H61.1343C27.3708 0 0 27.3708 0 61.1343V211.312C0 245.076 27.3708 272.447 61.1343 272.447H211.312C245.076 272.447 272.447 245.076 272.447 211.312V61.1343C272.447 27.3708 245.076 0 211.312 0Z");
			attr(path2, "fill", "white");
			attr(mask0, "id", "mask0_poweredby");
			set_style(mask0, "mask-type", "luminance");
			attr(mask0, "maskUnits", "userSpaceOnUse");
			attr(mask0, "x", "0");
			attr(mask0, "y", "0");
			attr(mask0, "width", "273");
			attr(mask0, "height", "273");
			attr(path3, "d", "M272.447 0H0V272.447H272.447V0Z");
			attr(path3, "fill", "#030310");
			attr(g0, "mask", "url(#mask0_poweredby)");
			attr(path4, "d", "M211.312 0H61.1343C27.3708 0 0 27.3708 0 61.1343V211.312C0 245.076 27.3708 272.447 61.1343 272.447H211.312C245.076 272.447 272.447 245.076 272.447 211.312V61.1343C272.447 27.3708 245.076 0 211.312 0Z");
			attr(path4, "fill", "white");
			attr(mask1, "id", "mask1_poweredby");
			set_style(mask1, "mask-type", "luminance");
			attr(mask1, "maskUnits", "userSpaceOnUse");
			attr(mask1, "x", "0");
			attr(mask1, "y", "0");
			attr(mask1, "width", "273");
			attr(mask1, "height", "273");
			attr(path5, "fill-rule", "evenodd");
			attr(path5, "clip-rule", "evenodd");
			attr(path5, "d", "M152.971 56.6709C187.187 56.6709 215.012 84.1064 215.76 118.235L215.017 118.515C206.259 121.75 196.792 123.517 186.914 123.517C167.035 123.517 148.823 116.363 134.698 104.483C153.645 108.042 170.974 100.78 173.988 87.6913C176.761 75.6475 166.482 62.7093 150.342 56.724C151.214 56.6891 152.09 56.6709 152.971 56.6709Z");
			attr(path5, "fill", "#6B55F6");
			attr(path6, "fill-rule", "evenodd");
			attr(path6, "clip-rule", "evenodd");
			attr(path6, "d", "M56.7016 130.163C86.1959 161.46 127.98 180.989 174.313 180.989C178.898 180.989 183.438 180.797 187.926 180.422C173.949 192.461 155.771 199.738 135.898 199.738C95.7538 199.738 62.5261 170.043 56.8703 131.365L56.7016 130.163ZM114.684 79.0439C128.212 105.222 155.48 123.11 186.914 123.11C197.07 123.11 206.791 121.243 215.754 117.832C215.769 118.433 215.775 119.038 215.775 119.645C215.775 137.317 210.067 153.653 200.399 166.899C191.928 168.391 183.211 169.168 174.313 169.168C126.476 169.168 83.8704 146.715 56.4048 111.746C57.3673 101.888 60.1125 92.5531 64.3128 84.0713C69.3007 84.8172 74.4045 85.2032 79.5982 85.2032C91.9201 85.2032 103.736 83.0304 114.684 79.0439Z");
			attr(path6, "fill", "#FFF869");
			attr(path7, "d", "M112.41 184.121C106.88 181.998 100.686 184.036 98.723 189.149L96.1086 195.96C94.1457 201.073 97.3858 206.732 102.915 208.855C108.444 210.977 114.639 208.94 116.602 203.826L119.216 197.016C121.179 191.902 117.939 186.243 112.41 184.121ZM109.926 190.59C112.152 191.444 113.23 193.327 112.765 194.539L110.15 201.35C109.685 202.563 107.624 203.24 105.398 202.386C103.173 201.532 102.095 199.649 102.56 198.436L105.175 191.626C105.64 190.413 107.701 189.735 109.926 190.59Z");
			attr(path7, "fill", "#FFF869");
			attr(path8, "d", "M106.63 196.476C108.504 196.476 110.029 197.971 110.084 199.836L110.085 199.94V212.576C110.085 214.489 108.538 216.04 106.63 216.04C104.756 216.04 103.231 214.545 103.176 212.68L103.175 212.576V199.94C103.175 198.027 104.722 196.476 106.63 196.476Z");
			attr(path8, "fill", "#FFF869");
			attr(g1, "mask", "url(#mask1_poweredby)");
			attr(svg, "class", "powered-by__logo svelte-vgi5vg");
			attr(svg, "width", "36");
			attr(svg, "height", "10");
			attr(svg, "viewBox", "0 0 1024 273");
			attr(svg, "fill", "none");
			attr(svg, "xmlns", "http://www.w3.org/2000/svg");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, path0);
			append(svg, path1);
			append(svg, mask0);
			append(mask0, path2);
			append(svg, g0);
			append(g0, path3);
			append(svg, mask1);
			append(mask1, path4);
			append(svg, g1);
			append(g1, path5);
			append(g1, path6);
			append(g1, path7);
			append(g1, path8);
		},
		d(detaching) {
			if (detaching) {
				detach(svg);
			}
		}
	};
}

// (11:8) {#if isFrench}
function create_if_block$1(ctx) {
	let svg;
	let path0;
	let path1;
	let path2;
	let path3;
	let path4;
	let path5;
	let path6;
	let path7;
	let path8;
	let path9;
	let path10;
	let path11;
	let path12;
	let path13;
	let path14;
	let path15;
	let rect;
	let path16;
	let path17;
	let path18;
	let path19;

	return {
		c() {
			svg = svg_element("svg");
			path0 = svg_element("path");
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
			rect = svg_element("rect");
			path16 = svg_element("path");
			path17 = svg_element("path");
			path18 = svg_element("path");
			path19 = svg_element("path");
			attr(path0, "fill-rule", "evenodd");
			attr(path0, "clip-rule", "evenodd");
			attr(path0, "d", "M83.6871 14.1357C83.8253 14.1357 83.9626 14.136 84.099 14.1367L84.3703 14.1383C84.9105 14.1423 85.4352 14.1513 85.9444 14.165L86.1977 14.1723C86.2397 14.1736 86.2816 14.1749 86.3233 14.1763L86.5727 14.1848V14.1848L86.8196 14.1941C86.8605 14.1957 86.9013 14.1973 86.942 14.199L87.1849 14.2095V14.2095L87.4253 14.2208V14.2208C87.4418 14.3854 87.4501 14.554 87.4501 14.7265C87.4501 14.8756 87.4415 15.0275 87.4244 15.1823C87.4073 15.3371 87.3759 15.512 87.3302 15.7069L81.2853 15.7219C81.3304 15.8907 81.3903 16.0491 81.4651 16.1971C81.6535 16.5698 81.9247 16.8564 82.2786 17.0571C82.6325 17.2578 83.0435 17.3581 83.5115 17.3581C83.9339 17.3581 84.3164 17.2864 84.6589 17.1431C85.0013 16.9998 85.2981 16.7848 85.5493 16.4981L86.8679 17.8225C86.4683 18.2926 85.9802 18.651 85.4037 18.8975C84.8272 19.1441 84.2022 19.2673 83.5286 19.2673C82.661 19.2673 81.8904 19.0781 81.2169 18.6997C80.5433 18.3213 80.0096 17.8053 79.6157 17.1517C79.2219 16.4981 79.0249 15.7528 79.0249 14.9157C79.0249 14.6929 79.0389 14.4766 79.0667 14.2668L79.1261 14.2636L79.3526 14.252L79.5773 14.241L79.8004 14.2305L80.022 14.2205L80.242 14.2111L80.4605 14.2023L80.6775 14.194L81.0004 14.1826L81.214 14.1757L81.4263 14.1693L81.6373 14.1635L81.8471 14.1582L82.0557 14.1535L82.2631 14.1493L82.5209 14.1449V14.1449L82.7771 14.1414L82.9809 14.1391L83.0825 14.1382L83.2849 14.1369L83.4864 14.136L83.6871 14.1357Z");
			attr(path0, "fill", "currentColor");
			attr(path1, "fill-rule", "evenodd");
			attr(path1, "clip-rule", "evenodd");
			attr(path1, "d", "M71.0367 14.9037C71.0367 15.7199 70.8431 16.4585 70.456 17.1195C70.0689 17.7805 69.5436 18.3036 68.8799 18.6887C68.2164 19.0738 67.4677 19.2664 66.6339 19.2664C65.8087 19.2664 65.0635 19.0738 64.3985 18.6887C63.7335 18.3036 63.2067 17.7805 62.8182 17.1195C62.5585 16.6776 62.3856 16.2011 62.2995 15.6899L62.6529 15.6605L63.2594 15.6087L63.9778 15.5458L64.5787 15.492C64.6232 15.6992 64.6928 15.8932 64.7877 16.0741C64.9664 16.4147 65.216 16.6798 65.5364 16.8695C65.8568 17.0591 66.2213 17.154 66.6296 17.154C67.0494 17.154 67.4194 17.0591 67.7399 16.8695C68.0604 16.6798 68.3092 16.4147 68.4864 16.0741C68.6369 15.7849 68.7235 15.4611 68.7463 15.1026L70.7366 14.9139L71.0366 14.8857L71.0367 14.9037V14.9037Z");
			attr(path1, "fill", "currentColor");
			attr(path2, "fill-rule", "evenodd");
			attr(path2, "clip-rule", "evenodd");
			attr(path2, "d", "M78.7753 14.3232L78.7753 15.6221C78.7753 16.3457 78.6167 16.9809 78.2995 17.5279C77.9822 18.0749 77.5425 18.5015 76.9803 18.8077C76.4181 19.114 75.769 19.2671 75.033 19.2671C74.3076 19.2671 73.6611 19.1118 73.0936 18.8013C72.526 18.4908 72.0829 18.062 71.7643 17.5149C71.4456 16.9679 71.2863 16.3368 71.2863 15.6218L71.2863 14.9041L72.3133 14.8094L73.1151 14.7371L73.4868 14.7043L73.5411 14.6996L73.5411 15.5665C73.5411 15.9087 73.5995 16.2013 73.7164 16.4441C73.8331 16.687 74.0046 16.8735 74.2306 17.0036C74.4567 17.1338 74.7255 17.1989 75.0372 17.1989C75.5059 17.1989 75.8703 17.0563 76.1303 16.7713C76.3904 16.4862 76.5204 16.0846 76.5204 15.5665L76.5204 14.4665L76.9056 14.4396L77.1503 14.4229L77.5135 14.3989L77.7531 14.3836L77.9908 14.3689L78.2265 14.3546L78.4603 14.341L78.6923 14.3278L78.7753 14.3232Z");
			attr(path2, "fill", "currentColor");
			attr(path3, "fill-rule", "evenodd");
			attr(path3, "clip-rule", "evenodd");
			attr(path3, "d", "M87.6227 14.2607L87.7339 14.2667V14.2667L87.9546 14.2792C87.9912 14.2814 88.0277 14.2835 88.0641 14.2857L88.2813 14.2993V14.2993L88.4963 14.3136V14.3136L88.7089 14.3286V14.3286L88.9192 14.3443C88.9541 14.3469 88.9888 14.3497 89.0235 14.3524L89.2304 14.3691C92.1443 14.6116 94.3618 15.0671 95.8752 15.7284L95.8749 15.7288L89.8314 15.74C89.8772 15.9121 89.9386 16.0733 90.0156 16.2236C90.2053 16.5934 90.4756 16.8776 90.8264 17.076C91.1772 17.2745 91.588 17.3737 92.0586 17.3737C92.475 17.3737 92.8558 17.3016 93.2009 17.1574C93.546 17.0132 93.8441 16.7983 94.0951 16.5127L95.4129 17.8407C95.0076 18.3119 94.5175 18.6674 93.9411 18.9073C93.3649 19.1472 92.7417 19.2672 92.0714 19.2672C91.21 19.2672 90.4406 19.0815 89.7632 18.7103C89.0858 18.339 88.5517 17.8257 88.161 17.1703C87.7702 16.5149 87.5749 15.7745 87.5749 14.9492C87.5749 14.7142 87.5905 14.4862 87.6218 14.2653L87.6227 14.2607Z");
			attr(path3, "fill", "currentColor");
			attr(path4, "fill-rule", "evenodd");
			attr(path4, "clip-rule", "evenodd");
			attr(path4, "d", "M39.77 15.7002C40.5479 15.8333 41.3685 15.9462 42.2317 16.0389C42.2491 16.0758 42.2673 16.1122 42.2866 16.148C42.4662 16.4818 42.7135 16.7428 43.0285 16.931C43.3434 17.1191 43.7048 17.2132 44.1124 17.2132C44.7395 17.2132 45.2455 17.006 45.6304 16.5915C45.7152 16.5002 45.7906 16.4032 45.8567 16.3006C46.6494 16.3332 47.4705 16.3525 48.3198 16.3588L48.32 19.0975H46.0922V18.319C45.866 18.5535 45.5988 18.7494 45.2905 18.9065C44.8187 19.147 44.2863 19.2673 43.6934 19.2673C42.9408 19.2673 42.2645 19.0805 41.6644 18.7071C41.0643 18.3336 40.5911 17.8257 40.2448 17.1835C40.0122 16.7521 39.8577 16.2837 39.7813 15.7783L39.77 15.7002Z");
			attr(path4, "fill", "currentColor");
			attr(path5, "fill-rule", "evenodd");
			attr(path5, "clip-rule", "evenodd");
			attr(path5, "d", "M61.58 17.3826C61.2658 17.8981 60.8102 18.3097 60.2131 18.6176C59.6162 18.9255 58.8926 19.0794 58.0425 19.0794H53.1255L53.1254 16.2809L53.4018 16.272V16.272L53.6789 16.2625L54.0806 16.2479C54.5282 16.231 54.9787 16.2119 55.4325 16.1908L55.4326 17.1983H57.9572C58.5173 17.1983 58.9537 17.0295 59.2664 16.692C59.4725 16.4695 59.6107 16.2192 59.681 15.9409L59.8065 15.9321L60.2019 15.9039L60.7586 15.863L61.0796 15.8387L61.5665 15.8011L62.0498 15.7627C62.0337 16.3551 61.8771 16.895 61.58 17.3826Z");
			attr(path5, "fill", "currentColor");
			attr(path6, "fill-rule", "evenodd");
			attr(path6, "clip-rule", "evenodd");
			attr(path6, "d", "M32.1562 12.8213C32.821 13.3185 33.595 13.7619 34.4782 14.152L34.4784 16.9998H39.9572V19.0793H32.1564L32.1562 12.8213Z");
			attr(path6, "fill", "currentColor");
			attr(path7, "fill-rule", "evenodd");
			attr(path7, "clip-rule", "evenodd");
			attr(path7, "d", "M43.651 10.6309C44.2414 10.6309 44.7693 10.7533 45.2348 10.9983C45.5432 11.1606 45.8115 11.3633 46.0395 11.6065V10.8038H48.2575L48.2573 15.387C47.5274 15.3814 46.8195 15.3657 46.1337 15.34C46.1476 15.2239 46.1544 15.1036 46.1544 14.9792C46.1544 14.5354 46.0678 14.1442 45.8947 13.8056C45.7216 13.4671 45.4789 13.202 45.1667 13.0104C44.8545 12.8187 44.4898 12.7229 44.0725 12.7229C43.6638 12.7229 43.3034 12.8187 42.9912 13.0104C42.6789 13.202 42.4327 13.4678 42.2525 13.8078C42.0723 14.1478 41.9822 14.5383 41.9822 14.9792C41.9822 14.9964 41.9823 15.0135 41.9826 15.0305C41.1839 14.9367 40.4255 14.8246 39.7076 14.6944C39.7445 13.9835 39.9144 13.3401 40.2175 12.764C40.5623 12.1084 41.0334 11.589 41.6309 11.2058C42.2284 10.8225 42.9017 10.6309 43.651 10.6309Z");
			attr(path7, "fill", "currentColor");
			attr(path8, "fill-rule", "evenodd");
			attr(path8, "clip-rule", "evenodd");
			attr(path8, "d", "M57.9654 7.00098C58.7536 7.00098 59.4164 7.14754 59.9537 7.44055C60.491 7.73362 60.8958 8.1167 61.168 8.58984C61.4402 9.06304 61.5763 9.5798 61.5763 10.1401C61.5763 10.8292 61.37 11.4224 60.9574 11.9198C60.7367 12.186 60.4609 12.4158 60.1301 12.6091C60.6008 12.8448 60.9907 13.1469 61.2998 13.5151C61.603 13.8762 61.8113 14.2831 61.925 14.7357L61.5188 14.7688L61.125 14.8002L60.7362 14.8307L60.3524 14.8601L59.9732 14.8886L59.6509 14.9122C59.6163 14.7867 59.5684 14.6662 59.5071 14.5508C59.3668 14.2863 59.1641 14.0769 58.899 13.9225C58.6339 13.7682 58.3156 13.691 57.9441 13.691H55.4263L55.4263 15.1707L55.3806 15.1729L55.0462 15.1884L54.8796 15.1959L54.5477 15.21L54.2171 15.2234L54.0523 15.2297L53.7234 15.2418C53.5237 15.2488 53.3244 15.2554 53.1254 15.2616V7.00098H57.9654ZM57.689 8.90494H55.4263V11.8125H57.689C58.1625 11.8125 58.5439 11.691 58.8331 11.448C59.1223 11.205 59.2669 10.8419 59.2669 10.3587C59.2669 9.87559 59.1223 9.51252 58.8331 9.26951C58.5439 9.0265 58.1625 8.90494 57.689 8.90494Z");
			attr(path8, "fill", "currentColor");
			attr(path9, "fill-rule", "evenodd");
			attr(path9, "clip-rule", "evenodd");
			attr(path9, "d", "M66.5869 10.6309C67.4248 10.6309 68.1771 10.8208 68.844 11.2008C69.5109 11.5809 70.0395 12.0971 70.4299 12.7495C70.656 13.1273 70.8166 13.5323 70.9118 13.9644L68.6069 14.181C68.5646 14.0484 68.5104 13.9226 68.4443 13.8035C68.2605 13.4723 68.0104 13.212 67.6941 13.0227C67.3777 12.8334 67.0087 12.7388 66.5869 12.7388C66.1765 12.7388 65.8103 12.8341 65.4883 13.0248C65.1663 13.2156 64.9155 13.4766 64.7359 13.8078C64.6131 14.0345 64.5323 14.2857 64.4935 14.5614L63.9711 14.6077L63.5403 14.6453L62.9058 14.6998L62.6974 14.7175L62.1746 14.7612C62.2026 14.022 62.3959 13.3537 62.7545 12.756C63.1436 12.1078 63.6722 11.5916 64.3405 11.2073C65.0088 10.823 65.7576 10.6309 66.5869 10.6309Z");
			attr(path9, "fill", "currentColor");
			attr(path10, "fill-rule", "evenodd");
			attr(path10, "clip-rule", "evenodd");
			attr(path10, "d", "M91.9391 10.6309C92.7322 10.6309 93.4334 10.8102 94.0424 11.1689C94.6517 11.5276 95.1301 12.0211 95.4781 12.6491C95.8209 13.2679 95.9949 13.9719 96 14.7612C95.3693 14.5055 94.6446 14.2821 93.8259 14.0906L93.8491 14.0905C93.8061 13.888 93.7465 13.705 93.6701 13.5416C93.5146 13.2088 93.2921 12.9546 93.0025 12.7788C92.713 12.603 92.3556 12.5152 91.9305 12.5152C91.4854 12.5152 91.0988 12.6146 90.7708 12.8134C90.4914 12.9827 90.2663 13.2109 90.0956 13.4982C89.3997 13.4277 88.6635 13.3705 87.8869 13.3266C87.9637 13.1308 88.0556 12.9417 88.1624 12.7594C88.5461 12.1039 89.0682 11.5853 89.7287 11.2035C90.3892 10.8217 91.126 10.6309 91.9391 10.6309Z");
			attr(path10, "fill", "currentColor");
			attr(path11, "fill-rule", "evenodd");
			attr(path11, "clip-rule", "evenodd");
			attr(path11, "d", "M73.533 10.8184L73.533 13.7414L72.8601 13.8015L71.7295 13.9056L71.2863 13.9474L71.2863 10.8184H73.533Z");
			attr(path11, "fill", "currentColor");
			attr(path12, "fill-rule", "evenodd");
			attr(path12, "clip-rule", "evenodd");
			attr(path12, "d", "M78.7753 10.8184L78.7752 13.3654L78.5633 13.3774L78.3261 13.3911L78.0871 13.4055L77.8461 13.4204L77.6031 13.4358L77.3581 13.4519L76.9867 13.477L76.7364 13.4944L76.5286 13.5093L76.5286 10.8184H78.7753Z");
			attr(path12, "fill", "currentColor");
			attr(path13, "fill-rule", "evenodd");
			attr(path13, "clip-rule", "evenodd");
			attr(path13, "d", "M83.3776 10.6309C84.1737 10.6309 84.8761 10.811 85.4846 11.1712C86.0931 11.5315 86.5708 12.0232 86.9177 12.6465C87.0302 12.8486 87.1244 13.0593 87.2004 13.2788C86.4755 13.2463 85.7172 13.2246 84.9256 13.2137C84.7942 13.0316 84.6337 12.8826 84.4439 12.7666C84.1538 12.5893 83.7984 12.5007 83.3776 12.5007C82.934 12.5007 82.5473 12.6008 82.2174 12.8009C82.0258 12.9172 81.8601 13.0605 81.7203 13.2308L81.5938 13.2341L81.4862 13.237V13.237L81.3782 13.2401L81.1613 13.2467L80.943 13.2538L80.7234 13.2616L80.5023 13.2699L80.2798 13.2788L79.9431 13.2931L79.7167 13.3034L79.4887 13.3143L79.3369 13.3218C79.4145 13.1239 79.5073 12.9331 79.6156 12.7495C79.9966 12.1033 80.517 11.5886 81.1767 11.2055C81.8364 10.8224 82.57 10.6309 83.3776 10.6309Z");
			attr(path13, "fill", "currentColor");
			attr(path14, "fill-rule", "evenodd");
			attr(path14, "clip-rule", "evenodd");
			attr(path14, "d", "M34.4653 7.06348L34.4651 13.1338C33.5505 12.6918 32.7808 12.1858 32.1562 11.6165L32.1563 7.06348H34.4653Z");
			attr(path14, "fill", "currentColor");
			attr(path15, "fill-rule", "evenodd");
			attr(path15, "clip-rule", "evenodd");
			attr(path15, "d", "M83.9026 6L85.3282 7.72754L82.3074 9.69223L81.4588 8.64216L83.9026 6Z");
			attr(path15, "fill", "currentColor");
			attr(rect, "width", "25");
			attr(rect, "height", "25");
			attr(rect, "rx", "4.63476");
			attr(rect, "fill", "#030310");
			attr(path16, "fill-rule", "evenodd");
			attr(path16, "clip-rule", "evenodd");
			attr(path16, "d", "M14.1895 4.84668C17.3744 4.84668 19.9644 7.40041 20.034 10.5771L19.9648 10.6033C19.1496 10.9044 18.2684 11.0688 17.349 11.0688C15.4986 11.0688 13.8034 10.4029 12.4886 9.29713C14.2522 9.62836 15.8653 8.9524 16.1458 7.73412C16.4039 6.61309 15.4472 5.40882 13.945 4.85169C14.026 4.84837 14.1076 4.84668 14.1895 4.84668Z");
			attr(path16, "fill", "#6B55F6");
			attr(path17, "fill-rule", "evenodd");
			attr(path17, "clip-rule", "evenodd");
			attr(path17, "d", "M5.22858 11.6868C7.97397 14.5999 11.8633 16.4177 16.176 16.4177C16.6028 16.4177 17.0254 16.3999 17.4431 16.365C16.1421 17.4856 14.4501 18.163 12.6003 18.163C8.8636 18.163 5.77071 15.3989 5.24425 11.7986L5.22858 11.6868ZM10.6257 6.92871L10.6638 7.00136C11.9357 9.39832 14.4523 11.0302 17.349 11.0302C18.2943 11.0302 19.1991 10.8564 20.0334 10.539L20.0336 10.5387C20.0348 10.5949 20.0354 10.6513 20.0354 10.7078C20.0354 12.3527 19.5041 13.8732 18.6042 15.1062L18.6043 15.1065C17.8156 15.2451 17.0042 15.3175 16.176 15.3175C11.7233 15.3175 7.7575 13.2275 5.20093 9.97256C5.29051 9.05487 5.54603 8.18599 5.93702 7.39647C6.40128 7.4659 6.87636 7.50183 7.35981 7.50183C8.50675 7.50183 9.60658 7.29958 10.6258 6.92872L10.6257 6.92871Z");
			attr(path17, "fill", "#FFF869");
			attr(path18, "d", "M10.414 16.7089C9.8993 16.5113 9.32271 16.701 9.14 17.1769L8.89664 17.8109C8.71393 18.2869 9.01553 18.8136 9.5302 19.0112C10.0449 19.2088 10.6215 19.0191 10.8042 18.5431L11.0475 17.9092C11.2302 17.4332 10.9286 16.9065 10.414 16.7089ZM10.1828 17.311C10.39 17.3906 10.4903 17.5658 10.447 17.6787L10.2037 18.3126C10.1603 18.4255 9.96851 18.4886 9.76134 18.409C9.55417 18.3295 9.45383 18.1543 9.49716 18.0414L9.74051 17.4075C9.78384 17.2946 9.97566 17.2315 10.1828 17.311Z");
			attr(path18, "fill", "#FFF869");
			attr(path19, "d", "M9.876 17.8594C10.0504 17.8594 10.1924 17.9986 10.1975 18.1722L10.1976 18.1819V19.358C10.1976 19.5361 10.0536 19.6805 9.876 19.6805C9.70161 19.6805 9.55963 19.5413 9.55452 19.3677L9.55438 19.358V18.1819C9.55438 18.0038 9.69838 17.8594 9.876 17.8594Z");
			attr(path19, "fill", "#FFF869");
			attr(svg, "class", "powered-by__logo svelte-vgi5vg");
			attr(svg, "width", "58");
			attr(svg, "height", "15");
			attr(svg, "viewBox", "0 0 96 25");
			attr(svg, "fill", "none");
			attr(svg, "xmlns", "http://www.w3.org/2000/svg");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, path0);
			append(svg, path1);
			append(svg, path2);
			append(svg, path3);
			append(svg, path4);
			append(svg, path5);
			append(svg, path6);
			append(svg, path7);
			append(svg, path8);
			append(svg, path9);
			append(svg, path10);
			append(svg, path11);
			append(svg, path12);
			append(svg, path13);
			append(svg, path14);
			append(svg, path15);
			append(svg, rect);
			append(svg, path16);
			append(svg, path17);
			append(svg, path18);
			append(svg, path19);
		},
		d(detaching) {
			if (detaching) {
				detach(svg);
			}
		}
	};
}

function create_fragment$1(ctx) {
	let div;
	let span;
	let t1;
	let a;
	let div_class_value;

	function select_block_type(ctx, dirty) {
		if (/*isFrench*/ ctx[2]) return create_if_block$1;
		return create_else_block$1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div = element("div");
			span = element("span");
			span.textContent = `${/*t*/ ctx[1].poweredBy}`;
			t1 = space();
			a = element("a");
			if_block.c();
			attr(span, "class", "powered-by__text svelte-vgi5vg");
			attr(a, "href", "https://labouee.app");
			attr(a, "target", "_blank");
			attr(a, "rel", "noreferrer noopener");
			attr(a, "class", "powered-by__link svelte-vgi5vg");
			attr(div, "class", div_class_value = "powered-by powered-by--" + /*variant*/ ctx[0] + " svelte-vgi5vg");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(div, t1);
			append(div, a);
			if_block.m(a, null);
		},
		p(ctx, [dirty]) {
			if (dirty & /*variant*/ 1 && div_class_value !== (div_class_value = "powered-by powered-by--" + /*variant*/ ctx[0] + " svelte-vgi5vg")) {
				attr(div, "class", div_class_value);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if_block.d();
		}
	};
}

function instance$1($$self, $$props, $$invalidate) {
	let { variant = 'dark' } = $$props;
	const locale = detectLocale();
	const t = getTranslations(locale);
	const isFrench = locale === 'fr';

	$$self.$$set = $$props => {
		if ('variant' in $$props) $$invalidate(0, variant = $$props.variant);
	};

	return [variant, t, isFrench];
}

class PoweredBy extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$1, create_fragment$1, safe_not_equal, { variant: 0 }, add_css$1);
	}
}

const LA_BOUEE_SVG = `<svg width="58" height="15" viewBox="0 0 96 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M83.6871 14.1357C83.8253 14.1357 83.9626 14.136 84.099 14.1367L84.3703 14.1383C84.9105 14.1423 85.4352 14.1513 85.9444 14.165L86.1977 14.1723C86.2397 14.1736 86.2816 14.1749 86.3233 14.1763L86.5727 14.1848V14.1848L86.8196 14.1941C86.8605 14.1957 86.9013 14.1973 86.942 14.199L87.1849 14.2095V14.2095L87.4253 14.2208V14.2208C87.4418 14.3854 87.4501 14.554 87.4501 14.7265C87.4501 14.8756 87.4415 15.0275 87.4244 15.1823C87.4073 15.3371 87.3759 15.512 87.3302 15.7069L81.2853 15.7219C81.3304 15.8907 81.3903 16.0491 81.4651 16.1971C81.6535 16.5698 81.9247 16.8564 82.2786 17.0571C82.6325 17.2578 83.0435 17.3581 83.5115 17.3581C83.9339 17.3581 84.3164 17.2864 84.6589 17.1431C85.0013 16.9998 85.2981 16.7848 85.5493 16.4981L86.8679 17.8225C86.4683 18.2926 85.9802 18.651 85.4037 18.8975C84.8272 19.1441 84.2022 19.2673 83.5286 19.2673C82.661 19.2673 81.8904 19.0781 81.2169 18.6997C80.5433 18.3213 80.0096 17.8053 79.6157 17.1517C79.2219 16.4981 79.0249 15.7528 79.0249 14.9157C79.0249 14.6929 79.0389 14.4766 79.0667 14.2668L79.1261 14.2636L79.3526 14.252L79.5773 14.241L79.8004 14.2305L80.022 14.2205L80.242 14.2111L80.4605 14.2023L80.6775 14.194L81.0004 14.1826L81.214 14.1757L81.4263 14.1693L81.6373 14.1635L81.8471 14.1582L82.0557 14.1535L82.2631 14.1493L82.5209 14.1449V14.1449L82.7771 14.1414L82.9809 14.1391L83.0825 14.1382L83.2849 14.1369L83.4864 14.136L83.6871 14.1357Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M71.0367 14.9037C71.0367 15.7199 70.8431 16.4585 70.456 17.1195C70.0689 17.7805 69.5436 18.3036 68.8799 18.6887C68.2164 19.0738 67.4677 19.2664 66.6339 19.2664C65.8087 19.2664 65.0635 19.0738 64.3985 18.6887C63.7335 18.3036 63.2067 17.7805 62.8182 17.1195C62.5585 16.6776 62.3856 16.2011 62.2995 15.6899L62.6529 15.6605L63.2594 15.6087L63.9778 15.5458L64.5787 15.492C64.6232 15.6992 64.6928 15.8932 64.7877 16.0741C64.9664 16.4147 65.216 16.6798 65.5364 16.8695C65.8568 17.0591 66.2213 17.154 66.6296 17.154C67.0494 17.154 67.4194 17.0591 67.7399 16.8695C68.0604 16.6798 68.3092 16.4147 68.4864 16.0741C68.6369 15.7849 68.7235 15.4611 68.7463 15.1026L70.7366 14.9139L71.0366 14.8857L71.0367 14.9037V14.9037Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M78.7753 14.3232L78.7753 15.6221C78.7753 16.3457 78.6167 16.9809 78.2995 17.5279C77.9822 18.0749 77.5425 18.5015 76.9803 18.8077C76.4181 19.114 75.769 19.2671 75.033 19.2671C74.3076 19.2671 73.6611 19.1118 73.0936 18.8013C72.526 18.4908 72.0829 18.062 71.7643 17.5149C71.4456 16.9679 71.2863 16.3368 71.2863 15.6218L71.2863 14.9041L72.3133 14.8094L73.1151 14.7371L73.4868 14.7043L73.5411 14.6996L73.5411 15.5665C73.5411 15.9087 73.5995 16.2013 73.7164 16.4441C73.8331 16.687 74.0046 16.8735 74.2306 17.0036C74.4567 17.1338 74.7255 17.1989 75.0372 17.1989C75.5059 17.1989 75.8703 17.0563 76.1303 16.7713C76.3904 16.4862 76.5204 16.0846 76.5204 15.5665L76.5204 14.4665L76.9056 14.4396L77.1503 14.4229L77.5135 14.3989L77.7531 14.3836L77.9908 14.3689L78.2265 14.3546L78.4603 14.341L78.6923 14.3278L78.7753 14.3232Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M87.6227 14.2607L87.7339 14.2667V14.2667L87.9546 14.2792C87.9912 14.2814 88.0277 14.2835 88.0641 14.2857L88.2813 14.2993V14.2993L88.4963 14.3136V14.3136L88.7089 14.3286V14.3286L88.9192 14.3443C88.9541 14.3469 88.9888 14.3497 89.0235 14.3524L89.2304 14.3691C92.1443 14.6116 94.3618 15.0671 95.8752 15.7284L95.8749 15.7288L89.8314 15.74C89.8772 15.9121 89.9386 16.0733 90.0156 16.2236C90.2053 16.5934 90.4756 16.8776 90.8264 17.076C91.1772 17.2745 91.588 17.3737 92.0586 17.3737C92.475 17.3737 92.8558 17.3016 93.2009 17.1574C93.546 17.0132 93.8441 16.7983 94.0951 16.5127L95.4129 17.8407C95.0076 18.3119 94.5175 18.6674 93.9411 18.9073C93.3649 19.1472 92.7417 19.2672 92.0714 19.2672C91.21 19.2672 90.4406 19.0815 89.7632 18.7103C89.0858 18.339 88.5517 17.8257 88.161 17.1703C87.7702 16.5149 87.5749 15.7745 87.5749 14.9492C87.5749 14.7142 87.5905 14.4862 87.6218 14.2653L87.6227 14.2607Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M39.77 15.7002C40.5479 15.8333 41.3685 15.9462 42.2317 16.0389C42.2491 16.0758 42.2673 16.1122 42.2866 16.148C42.4662 16.4818 42.7135 16.7428 43.0285 16.931C43.3434 17.1191 43.7048 17.2132 44.1124 17.2132C44.7395 17.2132 45.2455 17.006 45.6304 16.5915C45.7152 16.5002 45.7906 16.4032 45.8567 16.3006C46.6494 16.3332 47.4705 16.3525 48.3198 16.3588L48.32 19.0975H46.0922V18.319C45.866 18.5535 45.5988 18.7494 45.2905 18.9065C44.8187 19.147 44.2863 19.2673 43.6934 19.2673C42.9408 19.2673 42.2645 19.0805 41.6644 18.7071C41.0643 18.3336 40.5911 17.8257 40.2448 17.1835C40.0122 16.7521 39.8577 16.2837 39.7813 15.7783L39.77 15.7002Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M61.58 17.3826C61.2658 17.8981 60.8102 18.3097 60.2131 18.6176C59.6162 18.9255 58.8926 19.0794 58.0425 19.0794H53.1255L53.1254 16.2809L53.4018 16.272V16.272L53.6789 16.2625L54.0806 16.2479C54.5282 16.231 54.9787 16.2119 55.4325 16.1908L55.4326 17.1983H57.9572C58.5173 17.1983 58.9537 17.0295 59.2664 16.692C59.4725 16.4695 59.6107 16.2192 59.681 15.9409L59.8065 15.9321L60.2019 15.9039L60.7586 15.863L61.0796 15.8387L61.5665 15.8011L62.0498 15.7627C62.0337 16.3551 61.8771 16.895 61.58 17.3826Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M32.1562 12.8213C32.821 13.3185 33.595 13.7619 34.4782 14.152L34.4784 16.9998H39.9572V19.0793H32.1564L32.1562 12.8213Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M43.651 10.6309C44.2414 10.6309 44.7693 10.7533 45.2348 10.9983C45.5432 11.1606 45.8115 11.3633 46.0395 11.6065V10.8038H48.2575L48.2573 15.387C47.5274 15.3814 46.8195 15.3657 46.1337 15.34C46.1476 15.2239 46.1544 15.1036 46.1544 14.9792C46.1544 14.5354 46.0678 14.1442 45.8947 13.8056C45.7216 13.4671 45.4789 13.202 45.1667 13.0104C44.8545 12.8187 44.4898 12.7229 44.0725 12.7229C43.6638 12.7229 43.3034 12.8187 42.9912 13.0104C42.6789 13.202 42.4327 13.4678 42.2525 13.8078C42.0723 14.1478 41.9822 14.5383 41.9822 14.9792C41.9822 14.9964 41.9823 15.0135 41.9826 15.0305C41.1839 14.9367 40.4255 14.8246 39.7076 14.6944C39.7445 13.9835 39.9144 13.3401 40.2175 12.764C40.5623 12.1084 41.0334 11.589 41.6309 11.2058C42.2284 10.8225 42.9017 10.6309 43.651 10.6309Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M57.9654 7.00098C58.7536 7.00098 59.4164 7.14754 59.9537 7.44055C60.491 7.73362 60.8958 8.1167 61.168 8.58984C61.4402 9.06304 61.5763 9.5798 61.5763 10.1401C61.5763 10.8292 61.37 11.4224 60.9574 11.9198C60.7367 12.186 60.4609 12.4158 60.1301 12.6091C60.6008 12.8448 60.9907 13.1469 61.2998 13.5151C61.603 13.8762 61.8113 14.2831 61.925 14.7357L61.5188 14.7688L61.125 14.8002L60.7362 14.8307L60.3524 14.8601L59.9732 14.8886L59.6509 14.9122C59.6163 14.7867 59.5684 14.6662 59.5071 14.5508C59.3668 14.2863 59.1641 14.0769 58.899 13.9225C58.6339 13.7682 58.3156 13.691 57.9441 13.691H55.4263L55.4263 15.1707L55.3806 15.1729L55.0462 15.1884L54.8796 15.1959L54.5477 15.21L54.2171 15.2234L54.0523 15.2297L53.7234 15.2418C53.5237 15.2488 53.3244 15.2554 53.1254 15.2616V7.00098H57.9654ZM57.689 8.90494H55.4263V11.8125H57.689C58.1625 11.8125 58.5439 11.691 58.8331 11.448C59.1223 11.205 59.2669 10.8419 59.2669 10.3587C59.2669 9.87559 59.1223 9.51252 58.8331 9.26951C58.5439 9.0265 58.1625 8.90494 57.689 8.90494Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M66.5869 10.6309C67.4248 10.6309 68.1771 10.8208 68.844 11.2008C69.5109 11.5809 70.0395 12.0971 70.4299 12.7495C70.656 13.1273 70.8166 13.5323 70.9118 13.9644L68.6069 14.181C68.5646 14.0484 68.5104 13.9226 68.4443 13.8035C68.2605 13.4723 68.0104 13.212 67.6941 13.0227C67.3777 12.8334 67.0087 12.7388 66.5869 12.7388C66.1765 12.7388 65.8103 12.8341 65.4883 13.0248C65.1663 13.2156 64.9155 13.4766 64.7359 13.8078C64.6131 14.0345 64.5323 14.2857 64.4935 14.5614L63.9711 14.6077L63.5403 14.6453L62.9058 14.6998L62.6974 14.7175L62.1746 14.7612C62.2026 14.022 62.3959 13.3537 62.7545 12.756C63.1436 12.1078 63.6722 11.5916 64.3405 11.2073C65.0088 10.823 65.7576 10.6309 66.5869 10.6309Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M91.9391 10.6309C92.7322 10.6309 93.4334 10.8102 94.0424 11.1689C94.6517 11.5276 95.1301 12.0211 95.4781 12.6491C95.8209 13.2679 95.9949 13.9719 96 14.7612C95.3693 14.5055 94.6446 14.2821 93.8259 14.0906L93.8491 14.0905C93.8061 13.888 93.7465 13.705 93.6701 13.5416C93.5146 13.2088 93.2921 12.9546 93.0025 12.7788C92.713 12.603 92.3556 12.5152 91.9305 12.5152C91.4854 12.5152 91.0988 12.6146 90.7708 12.8134C90.4914 12.9827 90.2663 13.2109 90.0956 13.4982C89.3997 13.4277 88.6635 13.3705 87.8869 13.3266C87.9637 13.1308 88.0556 12.9417 88.1624 12.7594C88.5461 12.1039 89.0682 11.5853 89.7287 11.2035C90.3892 10.8217 91.126 10.6309 91.9391 10.6309Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M73.533 10.8184L73.533 13.7414L72.8601 13.8015L71.7295 13.9056L71.2863 13.9474L71.2863 10.8184H73.533Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M78.7753 10.8184L78.7752 13.3654L78.5633 13.3774L78.3261 13.3911L78.0871 13.4055L77.8461 13.4204L77.6031 13.4358L77.3581 13.4519L76.9867 13.477L76.7364 13.4944L76.5286 13.5093L76.5286 10.8184H78.7753Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M83.3776 10.6309C84.1737 10.6309 84.8761 10.811 85.4846 11.1712C86.0931 11.5315 86.5708 12.0232 86.9177 12.6465C87.0302 12.8486 87.1244 13.0593 87.2004 13.2788C86.4755 13.2463 85.7172 13.2246 84.9256 13.2137C84.7942 13.0316 84.6337 12.8826 84.4439 12.7666C84.1538 12.5893 83.7984 12.5007 83.3776 12.5007C82.934 12.5007 82.5473 12.6008 82.2174 12.8009C82.0258 12.9172 81.8601 13.0605 81.7203 13.2308L81.5938 13.2341L81.4862 13.237V13.237L81.3782 13.2401L81.1613 13.2467L80.943 13.2538L80.7234 13.2616L80.5023 13.2699L80.2798 13.2788L79.9431 13.2931L79.7167 13.3034L79.4887 13.3143L79.3369 13.3218C79.4145 13.1239 79.5073 12.9331 79.6156 12.7495C79.9966 12.1033 80.517 11.5886 81.1767 11.2055C81.8364 10.8224 82.57 10.6309 83.3776 10.6309Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M34.4653 7.06348L34.4651 13.1338C33.5505 12.6918 32.7808 12.1858 32.1562 11.6165L32.1563 7.06348H34.4653Z" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M83.9026 6L85.3282 7.72754L82.3074 9.69223L81.4588 8.64216L83.9026 6Z" fill="#030310"/><rect width="25" height="25" rx="4.63476" fill="#030310"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.1895 4.84668C17.3744 4.84668 19.9644 7.40041 20.034 10.5771L19.9648 10.6033C19.1496 10.9044 18.2684 11.0688 17.349 11.0688C15.4986 11.0688 13.8034 10.4029 12.4886 9.29713C14.2522 9.62836 15.8653 8.9524 16.1458 7.73412C16.4039 6.61309 15.4472 5.40882 13.945 4.85169C14.026 4.84837 14.1076 4.84668 14.1895 4.84668Z" fill="#6B55F6"/><path fill-rule="evenodd" clip-rule="evenodd" d="M5.22858 11.6868C7.97397 14.5999 11.8633 16.4177 16.176 16.4177C16.6028 16.4177 17.0254 16.3999 17.4431 16.365C16.1421 17.4856 14.4501 18.163 12.6003 18.163C8.8636 18.163 5.77071 15.3989 5.24425 11.7986L5.22858 11.6868ZM10.6257 6.92871L10.6638 7.00136C11.9357 9.39832 14.4523 11.0302 17.349 11.0302C18.2943 11.0302 19.1991 10.8564 20.0334 10.539L20.0336 10.5387C20.0348 10.5949 20.0354 10.6513 20.0354 10.7078C20.0354 12.3527 19.5041 13.8732 18.6042 15.1062L18.6043 15.1065C17.8156 15.2451 17.0042 15.3175 16.176 15.3175C11.7233 15.3175 7.7575 13.2275 5.20093 9.97256C5.29051 9.05487 5.54603 8.18599 5.93702 7.39647C6.40128 7.4659 6.87636 7.50183 7.35981 7.50183C8.50675 7.50183 9.60658 7.29958 10.6258 6.92872L10.6257 6.92871Z" fill="#FFF869"/><path d="M10.414 16.7089C9.8993 16.5113 9.32271 16.701 9.14 17.1769L8.89664 17.8109C8.71393 18.2869 9.01553 18.8136 9.5302 19.0112C10.0449 19.2088 10.6215 19.0191 10.8042 18.5431L11.0475 17.9092C11.2302 17.4332 10.9286 16.9065 10.414 16.7089ZM10.1828 17.311C10.39 17.3906 10.4903 17.5658 10.447 17.6787L10.2037 18.3126C10.1603 18.4255 9.96851 18.4886 9.76134 18.409C9.55417 18.3295 9.45383 18.1543 9.49716 18.0414L9.74051 17.4075C9.78384 17.2946 9.97566 17.2315 10.1828 17.311Z" fill="#FFF869"/><path d="M9.876 17.8594C10.0504 17.8594 10.1924 17.9986 10.1975 18.1722L10.1976 18.1819V19.358C10.1976 19.5361 10.0536 19.6805 9.876 19.6805C9.70161 19.6805 9.55963 19.5413 9.55452 19.3677L9.55438 19.358V18.1819C9.55438 18.0038 9.69838 17.8594 9.876 17.8594Z" fill="#FFF869"/></svg>`;
const THE_BUOY_SVG = `<svg width="36" height="10" viewBox="0 0 1024 273" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M952.371 171.594C967.344 175.072 982.093 179.2 996.618 183.98L985.106 209.988L969.313 245.868H944.135L964.971 201.926L952.371 171.594ZM572.064 188.122C575.763 190.213 580.095 191.259 585.059 191.259C589.45 191.259 593.466 190.499 597.106 188.979C600.746 187.46 603.89 185.196 606.537 182.187L620.435 196.178C616.163 201.142 610.989 204.888 604.913 207.416C598.836 209.943 592.263 211.207 585.194 211.207C576.109 211.207 567.995 209.251 560.85 205.34C553.706 201.428 548.073 196.02 543.952 189.115C542.457 186.61 541.234 183.988 540.281 181.247C542.132 181.256 543.998 181.26 545.878 181.26C552.24 181.26 558.486 181.204 564.636 181.094C566.531 184.052 569.007 186.395 572.064 188.122ZM827.587 157.66C834.086 157.66 840.548 157.765 846.975 157.976V172.709C846.975 180.352 845.305 187.061 841.966 192.838C838.626 198.615 833.999 203.121 828.081 206.355C822.163 209.59 815.33 211.207 807.583 211.207C799.948 211.207 793.143 209.567 787.169 206.288C781.195 203.008 776.531 198.479 773.176 192.701C769.822 186.924 768.145 180.259 768.145 172.706V160.584L770.544 160.355L772.671 160.159L773.73 160.064L775.839 159.88L777.938 159.703L780.027 159.534L782.108 159.372L784.18 159.218L785.214 159.143L786.246 159.071L788.306 158.932L789.335 158.865L791.879 158.707L791.88 172.122C791.88 175.737 792.495 178.826 793.724 181.392C794.954 183.957 796.758 185.926 799.137 187.301C801.517 188.676 804.347 189.363 807.627 189.363C812.561 189.363 816.396 187.858 819.134 184.847C821.871 181.836 823.24 177.595 823.24 172.122L823.239 157.674L825.46 157.664L827.587 157.66ZM850.414 158.098C858.574 158.414 866.675 158.899 874.718 159.555C874.301 161.458 874.093 163.48 874.093 165.624C874.093 170.167 875.041 174.221 876.936 177.786C878.831 181.352 881.478 184.128 884.878 186.114C888.277 188.099 892.142 189.092 896.474 189.092C900.926 189.092 904.851 188.099 908.251 186.114C911.65 184.128 914.29 181.352 916.17 177.786C918.05 174.221 918.99 170.152 918.99 165.579C918.99 165.378 918.988 165.178 918.984 164.98C927.074 166.312 935.102 167.826 943.067 169.523C942.52 176.502 940.519 182.904 937.062 188.731C932.955 195.651 927.383 201.127 920.344 205.159C913.305 209.191 905.363 211.207 896.519 211.207C887.765 211.207 879.861 209.191 872.807 205.159C865.753 201.127 860.165 195.651 856.044 188.731C851.923 181.811 849.862 174.079 849.862 165.533C849.862 163.092 850.03 160.722 850.365 158.423L850.414 158.098ZM385.351 160.674C392.324 163.853 400.52 166.658 409.942 169.094L409.944 209.311H385.352L385.351 160.674ZM512.409 180.788C520.041 181.014 527.953 181.159 536.145 181.223L536.146 209.311H512.411L512.409 180.788ZM453.75 176.826C461.232 177.691 469.144 178.429 477.485 179.04L477.487 209.311H453.752L453.75 176.826ZM765.368 172.89C765.368 179.63 763.706 185.745 760.382 191.236C757.058 196.727 752.237 201.112 745.92 204.392C739.603 207.672 731.947 209.311 722.953 209.311H670.926V173.236L674.836 172.734L679.69 172.096L684.722 171.421L690.849 170.583L695.337 169.96L695.338 189.273H722.05C727.976 189.273 732.594 187.475 735.903 183.88C739.212 180.284 740.867 176.004 740.867 171.04C740.867 168.477 740.428 166.078 739.552 163.843L741.38 163.61L743.748 163.312L746.092 163.022L748.412 162.74L751.851 162.333L754.681 162.006L757.48 161.692L758.591 161.57L760.801 161.332L763.459 161.053C764.732 164.694 765.368 168.639 765.368 172.89ZM1024 122.116L999.97 176.408C993.405 174.236 986.795 172.196 980.14 170.286L998.146 122.116H1024ZM583.66 120.221C592.022 120.221 599.415 122.094 605.837 125.84C612.26 129.586 617.306 134.738 620.976 141.298C624.646 147.856 626.481 155.333 626.481 163.728C626.481 165.262 626.391 166.842 626.21 168.467C626.165 168.877 626.112 169.299 626.051 169.734C600.406 171.896 574.322 173.019 545.878 173.019C543.319 173.019 540.788 173.012 538.282 172.996C537.941 170.643 537.77 168.215 537.77 165.714C537.77 157.049 539.793 149.294 543.839 142.448C547.885 135.603 553.39 130.187 560.354 126.201C567.318 122.214 575.087 120.221 583.66 120.221ZM477.487 82.4004V130.156C479.566 128.02 481.953 126.19 484.647 124.666C489.781 121.763 495.64 120.311 502.223 120.311C508.865 120.311 514.743 121.748 519.856 124.621C524.971 127.495 528.964 131.459 531.837 136.514C534.709 141.568 536.146 147.42 536.146 154.07L536.145 172.982C527.944 172.917 520.032 172.77 512.41 172.541L512.411 159.35C512.411 154.145 510.787 149.91 507.538 146.645C504.289 143.381 500.135 141.749 495.073 141.749C491.629 141.749 488.581 142.486 485.93 143.96C483.279 145.434 481.209 147.503 479.72 150.166C478.231 152.828 477.487 155.89 477.487 159.35L477.485 170.771C469.119 170.15 461.208 169.402 453.752 168.526V82.4004H477.487ZM957.581 122.116L974.287 168.644C965.763 166.305 957.166 164.18 948.496 162.268L931.816 122.116H957.581ZM722.276 82.4004C730.638 82.4004 737.671 83.9422 743.371 87.0265C749.071 90.1102 753.366 94.1424 756.253 99.1217C759.141 104.101 760.585 109.54 760.585 115.437C760.585 122.688 758.397 128.931 754.019 134.167C751.678 136.968 748.752 139.386 745.242 141.421C750.235 143.902 754.372 147.08 757.652 150.956C758.269 151.684 758.849 152.431 759.391 153.195L756.633 153.495L754.373 153.748L752.094 154.008L749.216 154.345L746.305 154.695L745.131 154.838L742.764 155.13L740.374 155.431L737.958 155.74L735.517 156.057L733.784 156.284C733.276 155.914 732.741 155.567 732.181 155.243C729.368 153.618 725.991 152.806 722.05 152.806H695.338L695.337 161.639L690.531 162.309L685.179 163.043L681.732 163.509L678.373 163.958L674.289 164.495L670.926 164.927V82.4004H722.276ZM896.474 120.221C905.318 120.221 913.259 122.214 920.299 126.201C927.338 130.187 932.918 135.603 937.039 142.448C940.433 148.086 942.43 154.301 943.028 161.092C934.559 159.319 926.021 157.747 917.415 156.378C917.038 155.382 916.593 154.425 916.08 153.506C914.139 150.03 911.499 147.3 908.161 145.314C904.822 143.328 900.926 142.336 896.474 142.336C892.142 142.336 888.277 143.336 884.878 145.337C882.151 146.942 879.908 149.021 878.149 151.574C869.657 150.839 861.101 150.293 852.48 149.934C853.412 147.356 854.592 144.883 856.022 142.516C860.128 135.716 865.708 130.3 872.762 126.269C879.816 122.237 887.72 120.221 896.474 120.221ZM450.464 82.4004V104.289H409.944L409.943 160.584C400.261 157.973 392.062 154.956 385.351 151.537L385.352 104.289H344.877V82.4004H450.464ZM583.57 139.899C578.877 139.899 574.801 140.937 571.342 143.012C567.882 145.088 565.212 148.015 563.332 151.791C562.686 153.088 562.151 154.474 561.727 155.947L561.59 156.441L603.799 156.35C603.345 154.234 602.717 152.323 601.912 150.617C600.272 147.142 597.926 144.487 594.872 142.651C591.82 140.816 588.051 139.899 583.57 139.899ZM791.88 122.116L791.879 150.451L790.883 150.511L789.886 150.572L787.806 150.706L785.721 150.847L783.631 150.995L781.534 151.151L779.429 151.314L778.373 151.399L776.256 151.574L774.128 151.756L771.989 151.946L769.838 152.144L768.145 152.305L768.146 122.116H791.88ZM846.975 122.116L846.974 149.731C840.547 149.523 834.085 149.42 827.587 149.42L826.508 149.421L824.358 149.428L823.239 149.434L823.24 122.116H846.975ZM719.343 102.439H695.338V133.039H719.343C724.367 133.039 728.413 131.76 731.481 129.202C734.549 126.644 736.084 122.823 736.084 117.739C736.084 112.653 734.549 108.832 731.481 106.275C728.413 103.718 724.367 102.439 719.343 102.439Z" fill="#030310"/><path d="M211.312 0H61.1343C27.3708 0 0 27.3708 0 61.1343V211.312C0 245.076 27.3708 272.447 61.1343 272.447H211.312C245.076 272.447 272.447 245.076 272.447 211.312V61.1343C272.447 27.3708 245.076 0 211.312 0Z" fill="#030310"/><mask id="mask0_popup" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="273" height="273"><path d="M211.312 0H61.1343C27.3708 0 0 27.3708 0 61.1343V211.312C0 245.076 27.3708 272.447 61.1343 272.447H211.312C245.076 272.447 272.447 245.076 272.447 211.312V61.1343C272.447 27.3708 245.076 0 211.312 0Z" fill="white"/></mask><g mask="url(#mask0_popup)"><path d="M272.447 0H0V272.447H272.447V0Z" fill="#030310"/></g><mask id="mask1_popup" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="273" height="273"><path d="M211.312 0H61.1343C27.3708 0 0 27.3708 0 61.1343V211.312C0 245.076 27.3708 272.447 61.1343 272.447H211.312C245.076 272.447 272.447 245.076 272.447 211.312V61.1343C272.447 27.3708 245.076 0 211.312 0Z" fill="white"/></mask><g mask="url(#mask1_popup)"><path fill-rule="evenodd" clip-rule="evenodd" d="M152.971 56.6709C187.187 56.6709 215.012 84.1064 215.76 118.235L215.017 118.515C206.259 121.75 196.792 123.517 186.914 123.517C167.035 123.517 148.823 116.363 134.698 104.483C153.645 108.042 170.974 100.78 173.988 87.6913C176.761 75.6475 166.482 62.7093 150.342 56.724C151.214 56.6891 152.09 56.6709 152.971 56.6709Z" fill="#6B55F6"/><path fill-rule="evenodd" clip-rule="evenodd" d="M56.7016 130.163C86.1959 161.46 127.98 180.989 174.313 180.989C178.898 180.989 183.438 180.797 187.926 180.422C173.949 192.461 155.771 199.738 135.898 199.738C95.7538 199.738 62.5261 170.043 56.8703 131.365L56.7016 130.163ZM114.684 79.0439C128.212 105.222 155.48 123.11 186.914 123.11C197.07 123.11 206.791 121.243 215.754 117.832C215.769 118.433 215.775 119.038 215.775 119.645C215.775 137.317 210.067 153.653 200.399 166.899C191.928 168.391 183.211 169.168 174.313 169.168C126.476 169.168 83.8704 146.715 56.4048 111.746C57.3673 101.888 60.1125 92.5531 64.3128 84.0713C69.3007 84.8172 74.4045 85.2032 79.5982 85.2032C91.9201 85.2032 103.736 83.0304 114.684 79.0439Z" fill="#FFF869"/><path d="M112.41 184.121C106.88 181.998 100.686 184.036 98.723 189.149L96.1086 195.96C94.1457 201.073 97.3858 206.732 102.915 208.855C108.444 210.977 114.639 208.94 116.602 203.826L119.216 197.016C121.179 191.902 117.939 186.243 112.41 184.121ZM109.926 190.59C112.152 191.444 113.23 193.327 112.765 194.539L110.15 201.35C109.685 202.563 107.624 203.24 105.398 202.386C103.173 201.532 102.095 199.649 102.56 198.436L105.175 191.626C105.64 190.413 107.701 189.735 109.926 190.59Z" fill="#FFF869"/><path d="M106.63 196.476C108.504 196.476 110.029 197.971 110.084 199.836L110.085 199.94V212.576C110.085 214.489 108.538 216.04 106.63 216.04C104.756 216.04 103.231 214.545 103.176 212.68L103.175 212.576V199.94C103.175 198.027 104.722 196.476 106.63 196.476Z" fill="#FFF869"/></g></svg>`;
function getPoweredByHtml(locale) {
    const t = getTranslations(locale);
    const logo = locale === 'fr' ? LA_BOUEE_SVG : THE_BUOY_SVG;
    return `<div class="buoy-popup__powered powered-by powered-by--dark">
        <span class="powered-by__text">${t.poweredBy}</span>
        <a href="https://labouee.app" target="_blank" rel="noreferrer noopener" class="powered-by__link buoy-popup__footer-logo">${logo}</a>
    </div>`;
}

/**
 * Approximate domain where Windy exposes `iconEuWaves` point forecasts (Europe + adjacent Atlantic).
 * Outside this box we omit ICON from the model dropdown — the API typically has no coverage.
 */ function isIconEuWavesCoverage(lat, lon) {
    return lat >= 33 && lat <= 72 && lon >= -32 && lon <= 48;
}
/**
 * Fetch point wave forecast at a location (Windy `@windy/fetch`).
 * Models: ECMWF Waves, GFS Waves, ICON EU Waves (European domain).
 */ async function fetchWaveForecast(lat, lon, model = 'ecmwfWaves', signal) {
    try {
        const opts = signal ? {
            signal
        } : undefined;
        const resp = await getPointForecastData(model, {
            lat,
            lon
        }, undefined, opts);
        const d = resp.data?.data;
        if (!d?.ts?.length) return null;
        const n = d.ts.length;
        const h = d.waves && d.waves.length === n ? d.waves : d.swell && d.swell.length === n ? d.swell : d.waves ?? d.swell ?? [];
        const p = d.wavesPeriod && d.wavesPeriod.length === n ? d.wavesPeriod : d.swellPeriod && d.swellPeriod.length === n ? d.swellPeriod : d.wavesPeriod ?? d.swellPeriod ?? [];
        const dir = d.wavesDir && d.wavesDir.length === n ? d.wavesDir : d.swellDir && d.swellDir.length === n ? d.swellDir : d.wavesDir ?? d.swellDir ?? [];
        const header = resp.data?.header;
        return {
            samples: d.ts.map((t, i)=>({
                    ts: t,
                    height: h[i] ?? null,
                    period: p[i] ?? null,
                    direction: dir[i] ?? null
                })),
            modelRunTs: header?.refTimeOrig
        };
    } catch (err) {
        if (signal?.aborted || err instanceof DOMException && err.name === 'AbortError') {
            throw err;
        }
        console.warn('[the-buoy] forecast fetch failed', err);
        return null;
    }
}
function parseWaveForecastModelId(value) {
    if (value === 'gfsWaves') return 'gfsWaves';
    if (value === 'iconEuWaves') return 'iconEuWaves';
    return 'ecmwfWaves';
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

const { Map: Map_1 } = globals;

function add_css(target) {
	append_styles(target, "svelte-1c88pk1", ".buoy-marker{background:transparent;border:none}.buoy-marker__stack{display:flex;flex-direction:column;align-items:center;gap:0;cursor:pointer}.buoy-marker__core{position:relative;display:flex;align-items:center;justify-content:center}.buoy-marker__ring{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.buoy-marker__dot{position:absolute;top:50%;left:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid #fff;box-shadow:0 2px 6px rgba(0, 0, 0, 0.35);flex-shrink:0;transition:transform 0.2s ease, box-shadow 0.2s ease}.buoy-marker__stack:hover .buoy-marker__dot{transform:scale(1.08);box-shadow:0 3px 10px rgba(0, 0, 0, 0.42)}.buoy-marker__label{margin-top:0;padding:1px 4px;border-radius:7px;border:1px solid rgba(255, 255, 255, 0.3);box-shadow:0 2px 6px rgba(0, 0, 0, 0.3);max-width:140px}.buoy-marker__stack--ring .buoy-marker__label{margin-top:-6px}.buoy-marker__label-inner{display:inline-flex;align-items:center;justify-content:center;gap:2px;max-width:100%;min-height:12px}.buoy-marker__arrow.iconfont{display:inline-block;flex:0 0 auto;width:auto;height:auto;line-height:1;color:#fff;transform-origin:50% 50%;-webkit-font-smoothing:antialiased}.buoy-marker__text{font-size:10px;font-weight:700;color:#fff;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.buoy-cluster{display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none}.buoy-cluster__bubble{display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:50%;background:rgba(107, 85, 246, 0.9);color:#fff;line-height:1;border:2px solid rgba(255, 255, 255, 0.95);box-shadow:0 2px 7px rgba(0, 0, 0, 0.32), 0 0 0 4px rgba(107, 85, 246, 0.22);cursor:pointer;font-variant-numeric:tabular-nums;transform:translateZ(0);transition:transform 0.16s ease, box-shadow 0.16s ease}.buoy-cluster__bubble:hover{transform:scale(1.08);box-shadow:0 4px 13px rgba(0, 0, 0, 0.42), 0 0 0 5px rgba(107, 85, 246, 0.32)}.buoy-cluster__count{font-size:1em;font-weight:800;letter-spacing:-0.02em;text-shadow:0 1px 2px rgba(0, 0, 0, 0.32)}.buoy-leaflet-popup .leaflet-popup-content{margin:0;width:min(360px, calc(100vw - 24px)) !important}.buoy-leaflet-popup .leaflet-popup-content-wrapper{border-radius:12px;padding:0;box-shadow:0 14px 24px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.1);border:none;overflow:hidden;position:relative}.buoy-leaflet-popup .leaflet-popup-tip{background:#f8f8f8}.buoy-popup{max-width:100%;background:#f8f8f8;border-radius:12px;overflow:hidden}.buoy-popup__chart-panel{border-top:1px solid #e5e5e5}@media(max-width: 640px){.buoy-popup__chart-panel{display:none !important}}.buoy-popup__chart-panel-toggle{display:flex;width:100%;box-sizing:border-box;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;margin:0;border:none;background:#f7f4fb;cursor:pointer;font-family:inherit;text-align:left;transition:background 0.15s ease}.buoy-popup__chart-panel-toggle:hover{background:#f0ecf6}.buoy-popup__chart-panel-toggle:focus-visible{outline:2px solid #7b5bb8;outline-offset:-2px}.buoy-popup__chart-panel-title{font-size:11px;font-weight:700;color:#4d4d4d;letter-spacing:-0.02em;line-height:1.25}.buoy-popup__chart-panel-chevron{flex-shrink:0;width:7px;height:7px;border-right:2px solid #7b5bb8;border-bottom:2px solid #7b5bb8;transform:rotate(45deg);margin-top:-3px;transition:transform 0.18s ease, margin 0.18s ease;opacity:0.85}.buoy-popup__chart-panel--open .buoy-popup__chart-panel-chevron{transform:rotate(-135deg);margin-top:4px}.buoy-popup__chart-panel-inner[hidden]{display:none !important}.buoy-popup__chart-panel-inner:not([hidden]){animation:svelte-1c88pk1-buoy-chart-panel-expand 0.2s ease}@keyframes svelte-1c88pk1-buoy-chart-panel-expand{from{opacity:0.85}to{opacity:1}}.buoy-popup__chart--app{padding:10px 12px 10px}.buoy-popup__chart-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:4px}.buoy-popup__forecast-heading{display:flex;align-items:center;gap:10px;flex:1 1 auto;min-width:0}.buoy-popup__forecast-waves-label{font-size:9px;font-weight:700;color:#6b6b6b;letter-spacing:0.06em;text-transform:uppercase;flex-shrink:0}.buoy-popup__satellite-latency{margin:0 0 6px;padding:6px 8px;border:1px solid #fed7aa;border-radius:8px;background:#fff7ed;color:#92400e;font-size:10.5px;font-weight:800;line-height:1.25}.buoy-popup__satellite-latency[hidden]{display:none !important}.buoy-popup__satellite-latency--aligned{border-color:#bbf7d0;background:#f0fdf4;color:#166534}.buoy-popup__satellite-latency--delayed{border-color:#fcd34d;background:#fffbeb;color:#92400e}.buoy-popup__satellite-latency--stale{border-color:#fecaca;background:#fef2f2;color:#991b1b}.buoy-popup__satellite-latency--ahead{border-color:#bfdbfe;background:#eff6ff;color:#1d4ed8}.buoy-popup__forecast-model-wrap{position:relative;display:inline-flex;align-items:center;min-width:0}.buoy-popup__forecast-model{appearance:none;-webkit-appearance:none;margin:0;min-width:76px;max-width:100%;padding:6px 26px 6px 10px;font-size:12px;font-weight:800;font-family:inherit;letter-spacing:-0.03em;color:#fff;background-color:#7b5bb8;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff' d='M6 8L1 3h10z' opacity='0.92'/%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:right 8px center;background-size:10px 10px;border:none;border-radius:10px;box-shadow:0 1px 0 rgba(255, 255, 255, 0.2) inset, 0 1px 3px rgba(93, 61, 148, 0.28);cursor:pointer;line-height:1.2;transition:background-color 0.15s ease, box-shadow 0.15s ease}.buoy-popup__forecast-model:hover{background-color:#6948a7;box-shadow:0 1px 0 rgba(255, 255, 255, 0.28) inset, 0 2px 5px rgba(93, 61, 148, 0.32)}.buoy-popup__forecast-model:focus{outline:none}.buoy-popup__forecast-model:focus-visible{outline:2px solid #fff;outline-offset:2px;box-shadow:0 0 0 3px rgba(123, 91, 184, 0.5)}.buoy-popup__chart-wrap{padding:2px 2px 0;background:transparent;border:none}.buoy-popup__range{display:flex;flex:0 0 auto;gap:2px;padding:2px;background:#f0ecf6;border-radius:999px}.buoy-popup__range-pill{border:none;margin:0;padding:3px 7px;border-radius:999px;font-size:10px;font-weight:600;cursor:pointer;background:transparent;color:#6b6b6b;line-height:1.2}.buoy-popup__range-pill--active{background:#7b5bb8;color:#fff}.buoy-popup__legend{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px;font-size:10px;color:#6b6b6b;line-height:1.2}.buoy-popup__legend-row{display:inline-flex;align-items:center;gap:5px}.buoy-popup__legend-line{display:inline-block;width:14px;height:0;border:none}.buoy-popup__legend-line--sig{border-top:2.5px solid #7b5bb8}.buoy-popup__legend-line--max{border-top:2px solid #c4b2e0}.buoy-popup__legend-line--sat{border-top:2.5px solid #d97706}.buoy-popup__legend-line--sat-max{border-top:2px solid #fbbf24}.buoy-popup__legend-line--fc{border-top:2px dashed #7b5bb8;opacity:0.7}.buoy-popup__header{padding:10px 12px 10px 14px;color:#f8f8f8;position:relative;display:flex;align-items:center;gap:12px}.buoy-popup__header-main{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:12px}.buoy-popup__close{flex:0 0 auto;width:32px;height:32px;margin:0;padding:0;box-sizing:border-box;border:none;border-radius:999px;background:rgba(0, 0, 0, 0.22);color:#f8f8f8;cursor:pointer;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(255, 255, 255, 0.28);transition:background 0.15s ease, box-shadow 0.15s ease;-webkit-tap-highlight-color:transparent}.buoy-popup__close-icon{display:block;flex-shrink:0}.buoy-popup__close:hover,.buoy-popup__close:focus-visible{background:rgba(0, 0, 0, 0.34);box-shadow:inset 0 0 0 1px rgba(255, 255, 255, 0.45);outline:none}.buoy-popup__title{flex:1 1 auto;min-width:0;font-weight:700;font-size:14px;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.buoy-popup__time{flex:0 0 auto;font-size:11px;opacity:0.9;font-weight:500;cursor:pointer;transition:opacity 0.2s ease}.buoy-popup__time:hover{opacity:1;text-decoration:underline}.buoy-popup__stats{display:flex;flex-direction:column;gap:1px;background:#e5e5e5}.buoy-popup__satellite-notice{display:flex;align-items:flex-start;gap:10px;padding:12px 14px;background:rgba(123, 91, 184, 0.1);border-bottom:1px solid rgba(123, 91, 184, 0.22)}.buoy-popup__satellite-icon{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:20px;margin-top:1px;padding:0 5px;border-radius:999px;background:#7b5bb8;color:#fff;font-size:9px;font-weight:900;letter-spacing:0.04em;line-height:1}.buoy-popup__satellite-copy{min-width:0}.buoy-popup__satellite-title{margin-bottom:2px;color:#4d4d4d;font-size:12px;font-weight:800;line-height:1.2}.buoy-popup__satellite-description{color:#6b6b6b;font-size:12px;line-height:1.3}.buoy-popup__timeline-sync{padding:8px 14px;background:#f8f8f8;border-bottom:1px solid #e5e5e5}.buoy-popup__timeline-sync-button{width:100%;min-height:30px;padding:0 12px;border:1px solid rgba(123, 91, 184, 0.28);border-radius:10px;background:rgba(123, 91, 184, 0.09);color:#7b5bb8;font-size:12px;font-weight:800;line-height:1.2;cursor:pointer;transition:background 0.16s ease, border-color 0.16s ease, color 0.16s ease}.buoy-popup__timeline-sync-button:hover,.buoy-popup__timeline-sync-button:focus-visible{border-color:rgba(123, 91, 184, 0.48);background:rgba(123, 91, 184, 0.15);color:#6747a3;outline:none}.buoy-popup__timeline-sync-button--done{border-color:rgba(31, 170, 122, 0.45);background:rgba(31, 170, 122, 0.14);color:#115c42}.buoy-popup__timeline-sync-error{margin:8px 0 0;padding:6px 8px;border:1px solid #fecaca;border-radius:8px;background:#fef2f2;color:#b91c1c;font-size:10px;font-weight:700;line-height:1.3;text-align:left}.buoy-popup__timeline-sync-error[hidden]{display:none !important}.buoy-popup__chart-body{min-height:112px;display:block;position:relative;cursor:crosshair;isolation:isolate;touch-action:none;-webkit-user-select:none;user-select:none}.buoy-popup__chart-body svg{display:block;max-width:100%;height:auto;margin:0 auto;position:relative;z-index:0}.buoy-popup__chart-tooltip{position:absolute;left:0;top:0;pointer-events:none;background:rgba(255, 255, 255, 0.97);border:1px solid rgba(123, 91, 184, 0.18);border-radius:10px;padding:5px 7px;font-size:10.5px;line-height:1.35;color:#4d4d4d;box-shadow:0 2px 6px rgba(0, 0, 0, 0.08);white-space:nowrap;z-index:2;max-width:calc(100% - 8px);transform:translateZ(0)}.buoy-popup__chart-tooltip-time{font-size:9.5px;color:#6b6b6b;margin-bottom:3px;font-weight:500}.buoy-popup__chart-tooltip-row{display:flex;align-items:center;gap:5px}.buoy-popup__chart-tooltip-swatch{flex:0 0 6px;width:6px;height:6px;border-radius:50%}.buoy-popup__chart-tooltip-swatch--sig{background:#7b5bb8}.buoy-popup__chart-tooltip-swatch--sat{background:#d97706}.buoy-popup__chart-tooltip-swatch--fc{background:#7b5bb8;opacity:0.55}.buoy-popup__chart-tooltip-label{color:#6b6b6b;font-weight:500}.buoy-popup__chart-tooltip-value{font-weight:700;margin-left:auto}.buoy-popup__chart-tooltip--coarse{font-size:11px;white-space:normal;max-width:calc(100% - 6px);padding:6px 8px}.buoy-popup__chart-tooltip--coarse .buoy-popup__chart-tooltip-time{font-size:10px}@media(hover: none), (pointer: coarse){.buoy-popup__chart-body:not(.buoy-popup__chart-body--loading):not(.buoy-popup__chart-body--empty){cursor:grab}.buoy-popup__chart-body:not(.buoy-popup__chart-body--loading):not(.buoy-popup__chart-body--empty):active{cursor:grabbing}}.buoy-popup__chart-body--loading,.buoy-popup__chart-body--empty{font-size:9px;color:#6b6b6b;text-align:center;padding:10px 8px;min-height:80px}.buoy-popup__stats-row{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:1px}.buoy-popup__stats-row--full{grid-template-columns:minmax(0, 1fr)}.buoy-popup__stat{padding:8px 12px;background:#f8f8f8;width:auto !important;float:none !important}.buoy-popup__stat--direction-compass{display:flex;flex-direction:row;align-items:center;gap:12px;min-height:48px}.buoy-popup__direction-compass-copy{flex:1 1 auto;min-width:0}.buoy-popup__stat-label{color:#6b6b6b;font-size:10px;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:2px;font-weight:600}.buoy-popup__stat-value{font-weight:700;color:#4d4d4d;font-size:14px;line-height:1.2}.buoy-popup__compass{--compass-accent:#4f8ca6;--compass-accent-soft:rgba(79, 140, 166, 0.22);--compass-accent-sweep:rgba(79, 140, 166, 0.16);--compass-accent-wave:rgba(79, 140, 166, 0.35);--compass-accent-ripple:rgba(79, 140, 166, 0.28);--compass-radius:21px;--compass-source-radius:19px;--compass-pulse-duration:2.6s;position:relative;width:42px;height:42px;flex:0 0 42px;border-radius:999px;overflow:hidden;clip-path:circle(50% at 50% 50%);background:radial-gradient(circle at 35% 35%, #ffffff 0%, #f4f6f8 58%, #ebeef2 100%);box-shadow:inset 0 -1px 1px rgba(0, 0, 0, 0.04)}.buoy-popup__compass-radar{position:absolute;inset:0}.buoy-popup__compass-circle{position:absolute;border-radius:999px;border:1px solid rgba(107, 107, 107, 0.15);pointer-events:none}.buoy-popup__compass-circle--outer{inset:2px}.buoy-popup__compass-circle--middle{inset:8.5px}.buoy-popup__compass-circle--inner{inset:14.75px}.buoy-popup__compass-sweep{position:absolute;inset:0;border-radius:999px;background:conic-gradient(from 180deg, var(--compass-accent-sweep), rgba(0, 0, 0, 0) 75deg);animation:svelte-1c88pk1-buoy-popup-compass-spin 6s linear infinite;opacity:0.16;pointer-events:none}.buoy-popup__compass-cardinals{position:absolute;inset:0;pointer-events:none;z-index:7}.buoy-popup__compass-cardinal{position:absolute;font-size:7px;font-weight:800;color:rgba(107, 107, 107, 0.55);line-height:1;letter-spacing:0.02em;text-transform:uppercase;z-index:1}.buoy-popup__compass-cardinal--n{top:2px;left:50%;transform:translateX(-50%)}.buoy-popup__compass-cardinal--e{right:3px;top:50%;transform:translateY(-50%)}.buoy-popup__compass-cardinal--s{bottom:2px;left:50%;transform:translateX(-50%)}.buoy-popup__compass-cardinal--w{left:3px;top:50%;transform:translateY(-50%)}.buoy-popup__compass-direction{position:absolute;inset:0;border-radius:50%;overflow:hidden;clip-path:circle(50% at 50% 50%);transition:transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);z-index:3;pointer-events:none}.buoy-popup__compass-source{position:absolute;left:50%;top:50%;transform:translate(-50%, -50%) translateY(calc(-1 * var(--compass-source-radius)));width:4px;height:4px;border-radius:999px;background:var(--compass-accent);box-shadow:0 0 6px var(--compass-accent-wave);z-index:3}.buoy-popup__compass-cone{position:absolute;left:50%;bottom:50%;transform:translateX(-50%);width:21px;height:var(--compass-source-radius);clip-path:path('M 10.5 19 L 1.34 2.39 A 19 19 0 0 1 19.66 2.39 Z');background:linear-gradient(to bottom, var(--compass-accent-soft), rgba(0, 0, 0, 0));filter:blur(0.4px);z-index:2}.buoy-popup__compass-waves{position:absolute;inset:0;overflow:hidden;z-index:1}.buoy-popup__compass-wave{position:absolute;left:50%;top:4px;width:14px;height:2px;transform:translateX(-50%);border-radius:999px;background:var(--compass-accent-wave);filter:blur(0.2px);opacity:0;animation:svelte-1c88pk1-buoy-popup-compass-wave var(--compass-pulse-duration) linear infinite}.buoy-popup__compass-buoy{position:absolute;left:50%;top:50%;transform:translate(-50%, -50%);width:9px;height:9px;border-radius:999px;border:2px solid var(--compass-accent);background:#e8f1f5;display:flex;align-items:center;justify-content:center;z-index:5;animation:svelte-1c88pk1-buoy-popup-compass-bob calc(var(--compass-pulse-duration) * 1.5) ease-in-out infinite}.buoy-popup__compass-buoy-dot{width:3px;height:3px;border-radius:999px;background:#2d4a54;box-shadow:0 0 0 1px rgba(255, 255, 255, 0.8);animation:svelte-1c88pk1-buoy-popup-compass-dot-pulse var(--compass-pulse-duration) ease-in-out infinite}.buoy-popup__compass-ripple{position:absolute;left:50%;top:50%;width:12px;height:12px;border-radius:999px;border:1px solid var(--compass-accent-ripple);transform:translate(-50%, -50%);animation:svelte-1c88pk1-buoy-popup-compass-ripple calc(var(--compass-pulse-duration) * 1.1) ease-out infinite}.buoy-popup__compass--missing{opacity:1;background:radial-gradient(circle at 35% 35%, #f6f7f9 0%, #eef1f4 100%);box-shadow:inset 0 0 0 1px #dce1e6}.buoy-popup__compass--missing .buoy-popup__compass-buoy{border-color:#a7b0b8;background:#f1f3f5}.buoy-popup__compass--missing .buoy-popup__compass-buoy-dot{background:#95a0aa;animation:none}.buoy-popup__compass--missing .buoy-popup__compass-cardinal{color:rgba(107, 107, 107, 0.4)}.buoy-popup__compass--missing .buoy-popup__compass-circle{border-color:rgba(107, 107, 107, 0.12)}@media(prefers-reduced-motion: reduce){.buoy-popup__compass-sweep,.buoy-popup__compass-wave,.buoy-popup__compass-buoy,.buoy-popup__compass-buoy-dot,.buoy-popup__compass-ripple{animation:none !important}}@keyframes svelte-1c88pk1-buoy-popup-compass-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes svelte-1c88pk1-buoy-popup-compass-wave{0%{transform:translate(-50%, 0) scaleX(0.6);opacity:0}35%{opacity:0.75}100%{transform:translate(-50%, 38px) scaleX(1.2);opacity:0}}@keyframes svelte-1c88pk1-buoy-popup-compass-bob{0%,100%{transform:translate(-50%, -50%) translateY(0) rotate(0deg)}25%{transform:translate(-50%, -50%) translateY(-1.5px) rotate(7deg)}50%{transform:translate(-50%, -50%) translateY(-2px) rotate(0deg)}75%{transform:translate(-50%, -50%) translateY(-1.5px) rotate(-7deg)}}@keyframes svelte-1c88pk1-buoy-popup-compass-dot-pulse{0%,100%{opacity:1}50%{opacity:0.5}}@keyframes svelte-1c88pk1-buoy-popup-compass-ripple{0%{transform:translate(-50%, -50%) scale(0.6);opacity:0.4}100%{transform:translate(-50%, -50%) scale(1.9);opacity:0}}.buoy-popup__footer{padding:8px 12px;background:#f7f7f7;text-align:center;font-size:10px;color:#6b6b6b;border-top:1px solid #e5e5e5;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 10px}.buoy-popup__link{color:#6b6b6b;text-decoration:none;font-weight:normal;transition:opacity 0.2s ease}.buoy-popup__link:hover{opacity:0.8;text-decoration:underline}.buoy-popup__powered{display:flex;align-items:center;justify-content:center;gap:6px;font-size:10px}.buoy-popup__footer-logo{display:inline-flex;align-items:center;text-decoration:none;transition:opacity 0.2s ease}.buoy-popup__footer-logo:hover{opacity:0.8}.buoy-popup__footer-logo svg{display:block}.buoy-popup__powered.powered-by--dark{color:#6b6b6b}.buoy-popup__powered.powered-by--dark .powered-by__link{color:#030310}#plugins{z-index:12000 !important}#plugins > *,#plugins .plugin,#plugins .plugin-content{position:relative;z-index:12000 !important}.buoy-plugin.svelte-1c88pk1.svelte-1c88pk1{position:relative;z-index:12001;padding:10px !important;color:#fff !important;background:transparent !important;min-height:50px}.buoy-plugin__header.svelte-1c88pk1.svelte-1c88pk1{display:flex !important;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid rgba(255, 255, 255, 0.2)}.buoy-plugin__controls.svelte-1c88pk1.svelte-1c88pk1{display:flex;flex-direction:column;gap:8px}.buoy-plugin__summary.svelte-1c88pk1.svelte-1c88pk1{position:relative;z-index:1;margin-top:10px;overflow:visible;border-radius:12px;background:#4b4b4b;box-shadow:inset 0 0 0 1px rgba(255, 255, 255, 0.14), 0 8px 18px rgba(0, 0, 0, 0.22)}.buoy-plugin__summary-header.svelte-1c88pk1.svelte-1c88pk1{display:flex;width:100%;min-height:36px;align-items:center;gap:10px;padding:8px 12px;box-sizing:border-box;border:none;border-radius:12px;background:transparent;color:rgba(255, 255, 255, 0.92);font-family:inherit;font-size:12px;font-weight:600;line-height:1.25;text-align:left;cursor:pointer}.buoy-plugin__summary-header.svelte-1c88pk1.svelte-1c88pk1:hover:not(:disabled){background:rgba(255, 255, 255, 0.08)}.buoy-plugin__summary-header.svelte-1c88pk1.svelte-1c88pk1:disabled{cursor:wait;opacity:0.78}.buoy-plugin__live-dot.svelte-1c88pk1.svelte-1c88pk1{flex:0 0 8px;width:8px;height:8px;border-radius:999px;background:#fff869;box-shadow:0 0 0 0 rgba(255, 248, 105, 0.55);animation:svelte-1c88pk1-buoy-plugin-live-pulse 1.8s ease-out infinite}.buoy-plugin__summary-title.svelte-1c88pk1.svelte-1c88pk1{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}.buoy-plugin__summary-chevron.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__summary-small-chevron.svelte-1c88pk1.svelte-1c88pk1{flex:0 0 auto;width:7px;height:7px;border-right:2px solid #fff869;border-bottom:2px solid #fff869;transform:rotate(45deg);transition:transform 0.18s ease, margin 0.18s ease}.buoy-plugin__summary--expanded.svelte-1c88pk1 .buoy-plugin__summary-chevron.svelte-1c88pk1,.buoy-plugin__summary-small-chevron--open.svelte-1c88pk1.svelte-1c88pk1{transform:rotate(-135deg);margin-top:4px}.buoy-plugin__summary-panel.svelte-1c88pk1.svelte-1c88pk1{position:absolute;left:0;right:0;top:100%;z-index:30;margin-top:4px;max-height:min(60vh, 420px);overflow-y:auto;padding:2px 0 10px;border-radius:12px;background:#4b4b4b;box-shadow:inset 0 0 0 1px rgba(255, 255, 255, 0.14), 0 10px 24px rgba(0, 0, 0, 0.32)}.buoy-plugin__summary--up.svelte-1c88pk1 .buoy-plugin__summary-panel.svelte-1c88pk1{top:auto;bottom:100%;margin-top:0;margin-bottom:4px}.buoy-plugin__summary-row.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__pass-group-header.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__pass-row.svelte-1c88pk1.svelte-1c88pk1{display:grid;grid-template-columns:20px minmax(0, 1fr) auto;align-items:center;column-gap:10px;width:100%;min-height:36px;padding:0 12px;box-sizing:border-box;border:none;border-radius:8px;background:transparent;color:rgba(255, 255, 255, 0.86);font-family:inherit;line-height:1.25}.buoy-plugin__summary-row--button.svelte-1c88pk1.svelte-1c88pk1{cursor:default}.buoy-plugin__summary-row--interactive.svelte-1c88pk1.svelte-1c88pk1{cursor:pointer}.buoy-plugin__summary-row--interactive.svelte-1c88pk1.svelte-1c88pk1:hover{background:rgba(255, 255, 255, 0.08)}.buoy-plugin__summary-row--disabled.svelte-1c88pk1.svelte-1c88pk1{pointer-events:none;opacity:1}.buoy-plugin__summary-label.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__pass-group-title.svelte-1c88pk1.svelte-1c88pk1{justify-self:start}.buoy-plugin__summary-value.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__summary-value-row.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__pass-group-count.svelte-1c88pk1.svelte-1c88pk1{justify-self:end}.buoy-plugin__summary-eye-slot.svelte-1c88pk1.svelte-1c88pk1{display:flex;align-items:center;justify-content:center;width:20px;justify-self:center}.buoy-plugin__summary-eye.svelte-1c88pk1.svelte-1c88pk1{display:inline-flex;align-items:center;justify-content:center;padding:0;border:none;background:transparent;color:#fff;cursor:pointer;line-height:0}.buoy-plugin__summary-eye--hidden.svelte-1c88pk1.svelte-1c88pk1{color:rgba(255, 255, 255, 0.6)}.buoy-plugin__summary-eye.svelte-1c88pk1.svelte-1c88pk1:hover{color:#fff}.buoy-plugin__summary-label.svelte-1c88pk1.svelte-1c88pk1{min-width:0;font-size:12px;font-weight:500;overflow-wrap:anywhere}.buoy-plugin__summary-value.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__pass-count.svelte-1c88pk1.svelte-1c88pk1{color:#fff;font-size:12px;font-weight:800}.buoy-plugin__summary-value-row.svelte-1c88pk1.svelte-1c88pk1{display:inline-flex;align-items:center;justify-content:flex-end;gap:6px}.buoy-plugin__summary-small-chevron.svelte-1c88pk1.svelte-1c88pk1{width:6px;height:6px;border-width:1.5px;opacity:0.75}.buoy-plugin__passes.svelte-1c88pk1.svelte-1c88pk1{margin-top:8px;padding-top:10px;border-top:1px solid rgba(255, 255, 255, 0.12);background:#4b4b4b}.buoy-plugin__passes-title.svelte-1c88pk1.svelte-1c88pk1{margin:0 0 8px;padding:0 12px;color:rgba(255, 255, 255, 0.72);font-size:10px;font-weight:700;line-height:1.2;text-transform:uppercase}.buoy-plugin__passes-table-head.svelte-1c88pk1.svelte-1c88pk1{display:grid;grid-template-columns:20px minmax(0, 1fr) 44px 44px;align-items:center;column-gap:8px;width:100%;min-height:26px;padding:0 12px 4px;box-sizing:border-box;border-top:1px solid rgba(255, 255, 255, 0.14);color:rgba(255, 255, 255, 0.55);font-size:9px;font-weight:700;line-height:1.2;text-transform:uppercase}.buoy-plugin__passes-table-head.svelte-1c88pk1 span.svelte-1c88pk1:nth-child(3),.buoy-plugin__passes-table-head.svelte-1c88pk1 span.svelte-1c88pk1:nth-child(4){text-align:right}.buoy-plugin__passes-list.svelte-1c88pk1.svelte-1c88pk1{max-height:180px;overflow-y:auto;padding-right:2px;background:#4b4b4b}.buoy-plugin__pass-group.svelte-1c88pk1.svelte-1c88pk1{margin-bottom:6px}.buoy-plugin__pass-group-header.svelte-1c88pk1.svelte-1c88pk1{color:rgba(255, 255, 255, 0.82);text-align:left;cursor:pointer}.buoy-plugin__pass-group-header.svelte-1c88pk1.svelte-1c88pk1:hover{background:rgba(255, 255, 255, 0.08)}.buoy-plugin__pass-group-title.svelte-1c88pk1.svelte-1c88pk1{min-width:0;font-size:11px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}.buoy-plugin__pass-group-count.svelte-1c88pk1.svelte-1c88pk1{color:#fff;font-size:11px;font-weight:700}.buoy-plugin__pass-row.svelte-1c88pk1.svelte-1c88pk1{grid-template-columns:20px minmax(0, 1fr) 44px 44px;min-height:34px;padding-top:4px;padding-bottom:4px;border-top:1px solid rgba(255, 255, 255, 0.08);color:#fff;text-align:left;cursor:pointer}.buoy-plugin__pass-row.svelte-1c88pk1.svelte-1c88pk1:hover{background:rgba(255, 255, 255, 0.08)}.buoy-plugin__pass-name.svelte-1c88pk1.svelte-1c88pk1{min-width:0;color:rgba(255, 255, 255, 0.9);font-size:10px;font-weight:600;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.buoy-plugin__pass-count.svelte-1c88pk1.svelte-1c88pk1{text-align:right}.buoy-plugin__passes-meta.svelte-1c88pk1.svelte-1c88pk1,.buoy-plugin__passes-error.svelte-1c88pk1.svelte-1c88pk1{padding:8px 12px;color:rgba(255, 255, 255, 0.68);font-size:12px;line-height:1.3}.buoy-plugin__passes-error.svelte-1c88pk1.svelte-1c88pk1{color:#fecaca}@keyframes svelte-1c88pk1-buoy-plugin-live-pulse{0%{box-shadow:0 0 0 0 rgba(255, 248, 105, 0.55)}70%{box-shadow:0 0 0 7px rgba(255, 248, 105, 0)}100%{box-shadow:0 0 0 0 rgba(255, 248, 105, 0)}}.buoy-plugin__title.svelte-1c88pk1.svelte-1c88pk1{margin:0 !important;font-size:16px !important;font-weight:700 !important;color:#fff !important;display:block !important}.buoy-plugin__refresh.svelte-1c88pk1.svelte-1c88pk1{display:inline-flex;align-items:center;justify-content:center;padding:4px;background:transparent;border:1px solid rgba(255, 255, 255, 0.5);border-radius:4px;cursor:pointer;color:#fff;transition:all 0.2s ease;line-height:1}.buoy-plugin__refresh.svelte-1c88pk1.svelte-1c88pk1:hover:not(:disabled){background:rgba(255, 255, 255, 0.1);border-color:rgba(255, 255, 255, 0.8);color:#fff}.buoy-plugin__refresh.svelte-1c88pk1.svelte-1c88pk1:disabled{opacity:0.5;cursor:not-allowed}.buoy-plugin__refresh-icon.svelte-1c88pk1.svelte-1c88pk1{display:block;width:14px;height:14px;transition:transform 0.3s ease}.buoy-plugin__refresh-icon--spinning.svelte-1c88pk1.svelte-1c88pk1{animation:svelte-1c88pk1-spin 1s linear infinite}@keyframes svelte-1c88pk1-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}.buoy-plugin__footer.svelte-1c88pk1.svelte-1c88pk1{display:flex;justify-content:flex-end;margin-top:10px}@media(max-width: 700px){.buoy-plugin.svelte-1c88pk1.svelte-1c88pk1{padding-bottom:calc(14px + env(safe-area-inset-bottom)) !important}.buoy-plugin__summary-panel.svelte-1c88pk1.svelte-1c88pk1{max-height:min(50dvh, 360px)}.buoy-popup{max-height:min(68dvh, 560px);overflow-y:auto}}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[138] = list[i];
	const constants_0 = /*expandedSatellitePassGroups*/ child_ctx[10][/*group*/ child_ctx[138].key];
	child_ctx[139] = constants_0;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[142] = list[i];
	return child_ctx;
}

// (93:12) {#if !isLoadingSummary && displayTotalBuoyCount > 0}
function create_if_block_10(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "class", "buoy-plugin__live-dot svelte-1c88pk1");
			attr(span, "aria-hidden", "true");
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

// (97:12) {#if !isLoadingSummary && displayTotalBuoyCount > 0}
function create_if_block_9(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "class", "buoy-plugin__summary-chevron svelte-1c88pk1");
			attr(span, "aria-hidden", "true");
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

// (102:8) {#if isSummaryExpanded && !isLoadingSummary && displayTotalBuoyCount > 0}
function create_if_block(ctx) {
	let div2;
	let div0;
	let span0;
	let t0;
	let span1;
	let t1_value = /*t*/ ctx[1].realBuoys + "";
	let t1;
	let t2;
	let span2;
	let t3;
	let t4;
	let div1;
	let span3;
	let t5;
	let span4;
	let t6_value = /*t*/ ctx[1].satelliteBuoys + "";
	let t6;
	let t7;
	let span6;
	let span5;
	let t8;
	let t9;
	let div1_tabindex_value;
	let div1_aria_disabled_value;
	let t10;
	let mounted;
	let dispose;
	let if_block0 = /*displaySatelliteBuoyCount*/ ctx[15] > 0 && create_if_block_7(ctx);
	let if_block1 = /*displaySatelliteBuoyCount*/ ctx[15] > 0 && create_if_block_6(ctx);
	let if_block2 = /*areSatellitePassesVisible*/ ctx[8] && create_if_block_1(ctx);

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			span0 = element("span");
			t0 = space();
			span1 = element("span");
			t1 = text(t1_value);
			t2 = space();
			span2 = element("span");
			t3 = text(/*displayRealBuoyCount*/ ctx[18]);
			t4 = space();
			div1 = element("div");
			span3 = element("span");
			if (if_block0) if_block0.c();
			t5 = space();
			span4 = element("span");
			t6 = text(t6_value);
			t7 = space();
			span6 = element("span");
			span5 = element("span");
			t8 = text(/*displaySatelliteBuoyCount*/ ctx[15]);
			t9 = space();
			if (if_block1) if_block1.c();
			t10 = space();
			if (if_block2) if_block2.c();
			attr(span0, "class", "buoy-plugin__summary-eye-slot svelte-1c88pk1");
			attr(span0, "aria-hidden", "true");
			attr(span1, "class", "buoy-plugin__summary-label svelte-1c88pk1");
			attr(span2, "class", "buoy-plugin__summary-value svelte-1c88pk1");
			attr(div0, "class", "buoy-plugin__summary-row svelte-1c88pk1");
			attr(span3, "class", "buoy-plugin__summary-eye-slot svelte-1c88pk1");
			attr(span4, "class", "buoy-plugin__summary-label svelte-1c88pk1");
			attr(span5, "class", "buoy-plugin__summary-value svelte-1c88pk1");
			attr(span6, "class", "buoy-plugin__summary-value-row svelte-1c88pk1");
			attr(div1, "class", "buoy-plugin__summary-row buoy-plugin__summary-row--button svelte-1c88pk1");
			attr(div1, "role", "button");
			attr(div1, "tabindex", div1_tabindex_value = /*displaySatelliteBuoyCount*/ ctx[15] > 0 ? 0 : -1);
			attr(div1, "aria-disabled", div1_aria_disabled_value = /*displaySatelliteBuoyCount*/ ctx[15] === 0);
			toggle_class(div1, "buoy-plugin__summary-row--interactive", /*displaySatelliteBuoyCount*/ ctx[15] > 0);
			toggle_class(div1, "buoy-plugin__summary-row--disabled", /*displaySatelliteBuoyCount*/ ctx[15] === 0);
			attr(div2, "class", "buoy-plugin__summary-panel svelte-1c88pk1");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, span0);
			append(div0, t0);
			append(div0, span1);
			append(span1, t1);
			append(div0, t2);
			append(div0, span2);
			append(span2, t3);
			append(div2, t4);
			append(div2, div1);
			append(div1, span3);
			if (if_block0) if_block0.m(span3, null);
			append(div1, t5);
			append(div1, span4);
			append(span4, t6);
			append(div1, t7);
			append(div1, span6);
			append(span6, span5);
			append(span5, t8);
			append(span6, t9);
			if (if_block1) if_block1.m(span6, null);
			append(div2, t10);
			if (if_block2) if_block2.m(div2, null);

			if (!mounted) {
				dispose = [
					listen(div1, "click", stop_propagation(/*handleSatelliteSummaryPress*/ ctx[28])),
					listen(div1, "keydown", /*keydown_handler*/ ctx[42])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 2 && t1_value !== (t1_value = /*t*/ ctx[1].realBuoys + "")) set_data(t1, t1_value);
			if (dirty[0] & /*displayRealBuoyCount*/ 262144) set_data(t3, /*displayRealBuoyCount*/ ctx[18]);

			if (/*displaySatelliteBuoyCount*/ ctx[15] > 0) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_7(ctx);
					if_block0.c();
					if_block0.m(span3, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*t*/ 2 && t6_value !== (t6_value = /*t*/ ctx[1].satelliteBuoys + "")) set_data(t6, t6_value);
			if (dirty[0] & /*displaySatelliteBuoyCount*/ 32768) set_data(t8, /*displaySatelliteBuoyCount*/ ctx[15]);

			if (/*displaySatelliteBuoyCount*/ ctx[15] > 0) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_6(ctx);
					if_block1.c();
					if_block1.m(span6, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*displaySatelliteBuoyCount*/ 32768 && div1_tabindex_value !== (div1_tabindex_value = /*displaySatelliteBuoyCount*/ ctx[15] > 0 ? 0 : -1)) {
				attr(div1, "tabindex", div1_tabindex_value);
			}

			if (dirty[0] & /*displaySatelliteBuoyCount*/ 32768 && div1_aria_disabled_value !== (div1_aria_disabled_value = /*displaySatelliteBuoyCount*/ ctx[15] === 0)) {
				attr(div1, "aria-disabled", div1_aria_disabled_value);
			}

			if (dirty[0] & /*displaySatelliteBuoyCount*/ 32768) {
				toggle_class(div1, "buoy-plugin__summary-row--interactive", /*displaySatelliteBuoyCount*/ ctx[15] > 0);
			}

			if (dirty[0] & /*displaySatelliteBuoyCount*/ 32768) {
				toggle_class(div1, "buoy-plugin__summary-row--disabled", /*displaySatelliteBuoyCount*/ ctx[15] === 0);
			}

			if (/*areSatellitePassesVisible*/ ctx[8]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_1(ctx);
					if_block2.c();
					if_block2.m(div2, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (127:24) {#if displaySatelliteBuoyCount > 0}
function create_if_block_7(ctx) {
	let button;
	let button_title_value;
	let button_aria_label_value;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*showSatelliteBuoys*/ ctx[9]) return create_if_block_8;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			button = element("button");
			if_block.c();
			attr(button, "type", "button");
			attr(button, "class", "buoy-plugin__summary-eye svelte-1c88pk1");

			attr(button, "title", button_title_value = /*showSatelliteBuoys*/ ctx[9]
			? /*t*/ ctx[1].hideSatelliteBuoys
			: /*t*/ ctx[1].showSatelliteBuoys);

			attr(button, "aria-label", button_aria_label_value = /*showSatelliteBuoys*/ ctx[9]
			? /*t*/ ctx[1].hideSatelliteBuoys
			: /*t*/ ctx[1].showSatelliteBuoys);

			toggle_class(button, "buoy-plugin__summary-eye--hidden", !/*showSatelliteBuoys*/ ctx[9]);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			if_block.m(button, null);

			if (!mounted) {
				dispose = listen(button, "click", stop_propagation(/*handleToggleSatelliteVisibility*/ ctx[29]));
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (current_block_type !== (current_block_type = select_block_type(ctx))) {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(button, null);
				}
			}

			if (dirty[0] & /*showSatelliteBuoys, t*/ 514 && button_title_value !== (button_title_value = /*showSatelliteBuoys*/ ctx[9]
			? /*t*/ ctx[1].hideSatelliteBuoys
			: /*t*/ ctx[1].showSatelliteBuoys)) {
				attr(button, "title", button_title_value);
			}

			if (dirty[0] & /*showSatelliteBuoys, t*/ 514 && button_aria_label_value !== (button_aria_label_value = /*showSatelliteBuoys*/ ctx[9]
			? /*t*/ ctx[1].hideSatelliteBuoys
			: /*t*/ ctx[1].showSatelliteBuoys)) {
				attr(button, "aria-label", button_aria_label_value);
			}

			if (dirty[0] & /*showSatelliteBuoys*/ 512) {
				toggle_class(button, "buoy-plugin__summary-eye--hidden", !/*showSatelliteBuoys*/ ctx[9]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(button);
			}

			if_block.d();
			mounted = false;
			dispose();
		}
	};
}

// (141:32) {:else}
function create_else_block_1(ctx) {
	let svg;
	let path;
	let line;

	return {
		c() {
			svg = svg_element("svg");
			path = svg_element("path");
			line = svg_element("line");
			attr(path, "d", "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24");
			attr(line, "x1", "1");
			attr(line, "y1", "1");
			attr(line, "x2", "23");
			attr(line, "y2", "23");
			attr(svg, "width", "16");
			attr(svg, "height", "16");
			attr(svg, "viewBox", "0 0 24 24");
			attr(svg, "fill", "none");
			attr(svg, "stroke", "currentColor");
			attr(svg, "stroke-width", "2");
			attr(svg, "aria-hidden", "true");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, path);
			append(svg, line);
		},
		d(detaching) {
			if (detaching) {
				detach(svg);
			}
		}
	};
}

// (136:32) {#if showSatelliteBuoys}
function create_if_block_8(ctx) {
	let svg;
	let path;
	let circle;

	return {
		c() {
			svg = svg_element("svg");
			path = svg_element("path");
			circle = svg_element("circle");
			attr(path, "d", "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z");
			attr(circle, "cx", "12");
			attr(circle, "cy", "12");
			attr(circle, "r", "3");
			attr(svg, "width", "17");
			attr(svg, "height", "17");
			attr(svg, "viewBox", "0 0 24 24");
			attr(svg, "fill", "none");
			attr(svg, "stroke", "currentColor");
			attr(svg, "stroke-width", "2");
			attr(svg, "aria-hidden", "true");
		},
		m(target, anchor) {
			insert(target, svg, anchor);
			append(svg, path);
			append(svg, circle);
		},
		d(detaching) {
			if (detaching) {
				detach(svg);
			}
		}
	};
}

// (153:24) {#if displaySatelliteBuoyCount > 0}
function create_if_block_6(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			attr(span, "class", "buoy-plugin__summary-small-chevron svelte-1c88pk1");
			attr(span, "aria-hidden", "true");
			toggle_class(span, "buoy-plugin__summary-small-chevron--open", /*areSatellitePassesVisible*/ ctx[8]);
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*areSatellitePassesVisible*/ 256) {
				toggle_class(span, "buoy-plugin__summary-small-chevron--open", /*areSatellitePassesVisible*/ ctx[8]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (163:16) {#if areSatellitePassesVisible}
function create_if_block_1(ctx) {
	let div1;
	let div0;
	let t0_value = /*t*/ ctx[1].satellitePasses + "";
	let t0;
	let t1;

	function select_block_type_1(ctx, dirty) {
		if (/*isLoadingSatellitePasses*/ ctx[11]) return create_if_block_2;
		if (/*satellitePassesError*/ ctx[12]) return create_if_block_3;
		if (/*satellitePasses*/ ctx[0].length === 0) return create_if_block_4;
		return create_else_block;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			if_block.c();
			attr(div0, "class", "buoy-plugin__passes-title svelte-1c88pk1");
			attr(div1, "class", "buoy-plugin__passes svelte-1c88pk1");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, t0);
			append(div1, t1);
			if_block.m(div1, null);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 2 && t0_value !== (t0_value = /*t*/ ctx[1].satellitePasses + "")) set_data(t0, t0_value);

			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(div1, null);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if_block.d();
		}
	};
}

// (173:24) {:else}
function create_else_block(ctx) {
	let div;
	let each_blocks = [];
	let each_1_lookup = new Map_1();
	let each_value = ensure_array_like(/*satellitePassGroups*/ ctx[17]);
	const get_key = ctx => /*group*/ ctx[138].key;

	for (let i = 0; i < each_value.length; i += 1) {
		let child_ctx = get_each_context(ctx, each_value, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block(key, child_ctx));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "buoy-plugin__passes-list svelte-1c88pk1");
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
			if (dirty[0] & /*satellitePassGroups, t, expandedSatellitePassGroups, handleSatellitePassGroupToggle, satellitePassGroupTitle*/ 1074922498 | dirty[1] & /*handleSatellitePassPress, formatSatellitePassLabel*/ 3) {
				each_value = ensure_array_like(/*satellitePassGroups*/ ctx[17]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value, each_1_lookup, div, destroy_block, create_each_block, null, get_each_context);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}
		}
	};
}

// (171:63) 
function create_if_block_4(ctx) {
	let div;
	let t_1_value = /*t*/ ctx[1].noSatellitePasses + "";
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "buoy-plugin__passes-meta svelte-1c88pk1");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 2 && t_1_value !== (t_1_value = /*t*/ ctx[1].noSatellitePasses + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (169:55) 
function create_if_block_3(ctx) {
	let div;
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(/*satellitePassesError*/ ctx[12]);
			attr(div, "class", "buoy-plugin__passes-error svelte-1c88pk1");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*satellitePassesError*/ 4096) set_data(t_1, /*satellitePassesError*/ ctx[12]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (167:24) {#if isLoadingSatellitePasses}
function create_if_block_2(ctx) {
	let div;
	let t_1_value = /*t*/ ctx[1].loadingSatellitePasses + "";
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "buoy-plugin__passes-meta svelte-1c88pk1");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 2 && t_1_value !== (t_1_value = /*t*/ ctx[1].loadingSatellitePasses + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (195:40) {#if isGroupExpanded}
function create_if_block_5(ctx) {
	let div;
	let span0;
	let t0;
	let span1;
	let t1_value = /*t*/ ctx[1].satellitePassName + "";
	let t1;
	let t2;
	let span2;
	let t3_value = /*t*/ ctx[1].satellitePassBuoysShort + "";
	let t3;
	let t4;
	let span3;
	let t5_value = /*t*/ ctx[1].satellitePassObservationsShort + "";
	let t5;
	let t6;
	let each_blocks = [];
	let each_1_lookup = new Map_1();
	let each_1_anchor;
	let each_value_1 = ensure_array_like(/*group*/ ctx[138].passes);
	const get_key = ctx => /*satellitePass*/ ctx[142].id;

	for (let i = 0; i < each_value_1.length; i += 1) {
		let child_ctx = get_each_context_1(ctx, each_value_1, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block_1(key, child_ctx));
	}

	return {
		c() {
			div = element("div");
			span0 = element("span");
			t0 = space();
			span1 = element("span");
			t1 = text(t1_value);
			t2 = space();
			span2 = element("span");
			t3 = text(t3_value);
			t4 = space();
			span3 = element("span");
			t5 = text(t5_value);
			t6 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			each_1_anchor = empty();
			attr(span0, "class", "buoy-plugin__summary-eye-slot svelte-1c88pk1");
			attr(span0, "aria-hidden", "true");
			attr(span1, "class", "svelte-1c88pk1");
			attr(span2, "class", "svelte-1c88pk1");
			attr(span3, "class", "svelte-1c88pk1");
			attr(div, "class", "buoy-plugin__passes-table-head svelte-1c88pk1");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(div, t0);
			append(div, span1);
			append(span1, t1);
			append(div, t2);
			append(div, span2);
			append(span2, t3);
			append(div, t4);
			append(div, span3);
			append(span3, t5);
			insert(target, t6, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(target, anchor);
				}
			}

			insert(target, each_1_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 2 && t1_value !== (t1_value = /*t*/ ctx[1].satellitePassName + "")) set_data(t1, t1_value);
			if (dirty[0] & /*t*/ 2 && t3_value !== (t3_value = /*t*/ ctx[1].satellitePassBuoysShort + "")) set_data(t3, t3_value);
			if (dirty[0] & /*t*/ 2 && t5_value !== (t5_value = /*t*/ ctx[1].satellitePassObservationsShort + "")) set_data(t5, t5_value);

			if (dirty[0] & /*satellitePassGroups*/ 131072 | dirty[1] & /*handleSatellitePassPress, formatSatellitePassLabel*/ 3) {
				each_value_1 = ensure_array_like(/*group*/ ctx[138].passes);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value_1, each_1_lookup, each_1_anchor.parentNode, destroy_block, create_each_block_1, each_1_anchor, get_each_context_1);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t6);
				detach(each_1_anchor);
			}

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d(detaching);
			}
		}
	};
}

// (202:44) {#each group.passes as satellitePass (satellitePass.id)}
function create_each_block_1(key_1, ctx) {
	let button;
	let span0;
	let t0;
	let span1;
	let t1_value = /*formatSatellitePassLabel*/ ctx[32](/*satellitePass*/ ctx[142]) + "";
	let t1;
	let span1_title_value;
	let t2;
	let span2;
	let t3_value = /*satellitePass*/ ctx[142].buoyCount + "";
	let t3;
	let t4;
	let span3;
	let t5_value = /*satellitePass*/ ctx[142].observationCount + "";
	let t5;
	let t6;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[44](/*satellitePass*/ ctx[142]);
	}

	return {
		key: key_1,
		first: null,
		c() {
			button = element("button");
			span0 = element("span");
			t0 = space();
			span1 = element("span");
			t1 = text(t1_value);
			t2 = space();
			span2 = element("span");
			t3 = text(t3_value);
			t4 = space();
			span3 = element("span");
			t5 = text(t5_value);
			t6 = space();
			attr(span0, "class", "buoy-plugin__summary-eye-slot svelte-1c88pk1");
			attr(span0, "aria-hidden", "true");
			attr(span1, "class", "buoy-plugin__pass-name svelte-1c88pk1");
			attr(span1, "title", span1_title_value = /*formatSatellitePassLabel*/ ctx[32](/*satellitePass*/ ctx[142]));
			attr(span2, "class", "buoy-plugin__pass-count svelte-1c88pk1");
			attr(span3, "class", "buoy-plugin__pass-count svelte-1c88pk1");
			attr(button, "type", "button");
			attr(button, "class", "buoy-plugin__pass-row svelte-1c88pk1");
			this.first = button;
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(button, t0);
			append(button, span1);
			append(span1, t1);
			append(button, t2);
			append(button, span2);
			append(span2, t3);
			append(button, t4);
			append(button, span3);
			append(span3, t5);
			append(button, t6);

			if (!mounted) {
				dispose = listen(button, "click", stop_propagation(click_handler_1));
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*satellitePassGroups*/ 131072 && t1_value !== (t1_value = /*formatSatellitePassLabel*/ ctx[32](/*satellitePass*/ ctx[142]) + "")) set_data(t1, t1_value);

			if (dirty[0] & /*satellitePassGroups*/ 131072 && span1_title_value !== (span1_title_value = /*formatSatellitePassLabel*/ ctx[32](/*satellitePass*/ ctx[142]))) {
				attr(span1, "title", span1_title_value);
			}

			if (dirty[0] & /*satellitePassGroups*/ 131072 && t3_value !== (t3_value = /*satellitePass*/ ctx[142].buoyCount + "")) set_data(t3, t3_value);
			if (dirty[0] & /*satellitePassGroups*/ 131072 && t5_value !== (t5_value = /*satellitePass*/ ctx[142].observationCount + "")) set_data(t5, t5_value);
		},
		d(detaching) {
			if (detaching) {
				detach(button);
			}

			mounted = false;
			dispose();
		}
	};
}

// (175:32) {#each satellitePassGroups as group (group.key)}
function create_each_block(key_1, ctx) {
	let div;
	let button;
	let span0;
	let t0;
	let span1;
	let t1_value = /*satellitePassGroupTitle*/ ctx[20](/*group*/ ctx[138].titleKey) + "";
	let t1;
	let t2;
	let span4;
	let span2;
	let t3_value = /*group*/ ctx[138].passes.length + "";
	let t3;
	let t4;
	let span3;
	let button_aria_expanded_value;
	let t5;
	let t6;
	let mounted;
	let dispose;

	function click_handler() {
		return /*click_handler*/ ctx[43](/*group*/ ctx[138]);
	}

	let if_block = /*isGroupExpanded*/ ctx[139] && create_if_block_5(ctx);

	return {
		key: key_1,
		first: null,
		c() {
			div = element("div");
			button = element("button");
			span0 = element("span");
			t0 = space();
			span1 = element("span");
			t1 = text(t1_value);
			t2 = space();
			span4 = element("span");
			span2 = element("span");
			t3 = text(t3_value);
			t4 = space();
			span3 = element("span");
			t5 = space();
			if (if_block) if_block.c();
			t6 = space();
			attr(span0, "class", "buoy-plugin__summary-eye-slot svelte-1c88pk1");
			attr(span0, "aria-hidden", "true");
			attr(span1, "class", "buoy-plugin__pass-group-title svelte-1c88pk1");
			attr(span2, "class", "buoy-plugin__pass-group-count svelte-1c88pk1");
			attr(span3, "class", "buoy-plugin__summary-small-chevron svelte-1c88pk1");
			attr(span3, "aria-hidden", "true");
			toggle_class(span3, "buoy-plugin__summary-small-chevron--open", /*isGroupExpanded*/ ctx[139]);
			attr(span4, "class", "buoy-plugin__summary-value-row svelte-1c88pk1");
			attr(button, "type", "button");
			attr(button, "class", "buoy-plugin__pass-group-header svelte-1c88pk1");
			attr(button, "aria-expanded", button_aria_expanded_value = /*isGroupExpanded*/ ctx[139]);
			attr(div, "class", "buoy-plugin__pass-group svelte-1c88pk1");
			this.first = div;
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, button);
			append(button, span0);
			append(button, t0);
			append(button, span1);
			append(span1, t1);
			append(button, t2);
			append(button, span4);
			append(span4, span2);
			append(span2, t3);
			append(span4, t4);
			append(span4, span3);
			append(div, t5);
			if (if_block) if_block.m(div, null);
			append(div, t6);

			if (!mounted) {
				dispose = listen(button, "click", stop_propagation(click_handler));
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*satellitePassGroups*/ 131072 && t1_value !== (t1_value = /*satellitePassGroupTitle*/ ctx[20](/*group*/ ctx[138].titleKey) + "")) set_data(t1, t1_value);
			if (dirty[0] & /*satellitePassGroups*/ 131072 && t3_value !== (t3_value = /*group*/ ctx[138].passes.length + "")) set_data(t3, t3_value);

			if (dirty[0] & /*expandedSatellitePassGroups, satellitePassGroups*/ 132096) {
				toggle_class(span3, "buoy-plugin__summary-small-chevron--open", /*isGroupExpanded*/ ctx[139]);
			}

			if (dirty[0] & /*expandedSatellitePassGroups, satellitePassGroups*/ 132096 && button_aria_expanded_value !== (button_aria_expanded_value = /*isGroupExpanded*/ ctx[139])) {
				attr(button, "aria-expanded", button_aria_expanded_value);
			}

			if (/*isGroupExpanded*/ ctx[139]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_5(ctx);
					if_block.c();
					if_block.m(div, t6);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (if_block) if_block.d();
			mounted = false;
			dispose();
		}
	};
}

function create_fragment(ctx) {
	let div4;
	let div0;
	let h2;
	let t0_value = /*t*/ ctx[1].title + "";
	let t0;
	let t1;
	let button0;
	let svg;
	let path;
	let button0_title_value;
	let t2;
	let div1;
	let nav0;
	let a0;
	let t3_value = /*t*/ ctx[1].waveHeight + "";
	let t3;
	let a0_class_value;
	let t4;
	let a1;
	let t5_value = /*t*/ ctx[1].period + "";
	let t5;
	let a1_class_value;
	let t6;
	let a2;
	let t7_value = /*t*/ ctx[1].energy + "";
	let t7;
	let a2_class_value;
	let t8;
	let a3;
	let t9_value = /*t*/ ctx[1].displayName + "";
	let t9;
	let a3_class_value;
	let t10;
	let nav1;
	let a4;
	let t11_value = /*t*/ ctx[1].meters + "";
	let t11;
	let a4_class_value;
	let t12;
	let a5;
	let t13_value = /*t*/ ctx[1].feet + "";
	let t13;
	let a5_class_value;
	let t14;
	let div2;
	let button1;
	let t15;
	let span;
	let t16;
	let t17;
	let button1_disabled_value;
	let t18;
	let t19;
	let div3;
	let poweredby;
	let current;
	let mounted;
	let dispose;
	let if_block0 = !/*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] > 0 && create_if_block_10();
	let if_block1 = !/*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] > 0 && create_if_block_9();
	let if_block2 = /*isSummaryExpanded*/ ctx[5] && !/*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] > 0 && create_if_block(ctx);
	poweredby = new PoweredBy({ props: { variant: "light" } });

	return {
		c() {
			div4 = element("div");
			div0 = element("div");
			h2 = element("h2");
			t0 = text(t0_value);
			t1 = space();
			button0 = element("button");
			svg = svg_element("svg");
			path = svg_element("path");
			t2 = space();
			div1 = element("div");
			nav0 = element("nav");
			a0 = element("a");
			t3 = text(t3_value);
			t4 = space();
			a1 = element("a");
			t5 = text(t5_value);
			t6 = space();
			a2 = element("a");
			t7 = text(t7_value);
			t8 = space();
			a3 = element("a");
			t9 = text(t9_value);
			t10 = space();
			nav1 = element("nav");
			a4 = element("a");
			t11 = text(t11_value);
			t12 = space();
			a5 = element("a");
			t13 = text(t13_value);
			t14 = space();
			div2 = element("div");
			button1 = element("button");
			if (if_block0) if_block0.c();
			t15 = space();
			span = element("span");
			t16 = text(/*liveSummaryText*/ ctx[16]);
			t17 = space();
			if (if_block1) if_block1.c();
			t18 = space();
			if (if_block2) if_block2.c();
			t19 = space();
			div3 = element("div");
			create_component(poweredby.$$.fragment);
			attr(h2, "class", "buoy-plugin__title svelte-1c88pk1");
			attr(path, "d", "M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2");
			attr(svg, "class", "buoy-plugin__refresh-icon svelte-1c88pk1");
			attr(svg, "width", "14");
			attr(svg, "height", "14");
			attr(svg, "viewBox", "0 0 24 24");
			attr(svg, "fill", "none");
			attr(svg, "stroke", "currentColor");
			attr(svg, "stroke-width", "2");
			toggle_class(svg, "buoy-plugin__refresh-icon--spinning", /*isRefreshing*/ ctx[4]);
			attr(button0, "class", "buoy-plugin__refresh svelte-1c88pk1");
			button0.disabled = /*isRefreshing*/ ctx[4];
			attr(button0, "title", button0_title_value = /*t*/ ctx[1].refresh);
			attr(div0, "class", "buoy-plugin__header svelte-1c88pk1");

			attr(a0, "class", a0_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'height'
			? 'selected'
			: ''));

			attr(a0, "role", "button");
			attr(a0, "tabindex", "0");

			attr(a1, "class", a1_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'period'
			? 'selected'
			: ''));

			attr(a1, "role", "button");
			attr(a1, "tabindex", "0");

			attr(a2, "class", a2_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'energy'
			? 'selected'
			: ''));

			attr(a2, "role", "button");
			attr(a2, "tabindex", "0");

			attr(a3, "class", a3_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'name'
			? 'selected'
			: ''));

			attr(a3, "role", "button");
			attr(a3, "tabindex", "0");
			attr(nav0, "class", "switch switch--uiswitch switch--stretch size-s");
			attr(nav0, "data-tooltip", "Marker Display");
			attr(a4, "class", a4_class_value = "switch__item " + (/*heightUnit*/ ctx[14] === 'meters' ? 'selected' : ''));
			attr(a4, "role", "button");
			attr(a4, "tabindex", "0");
			attr(a5, "class", a5_class_value = "switch__item " + (/*heightUnit*/ ctx[14] === 'feet' ? 'selected' : ''));
			attr(a5, "role", "button");
			attr(a5, "tabindex", "0");
			attr(nav1, "class", "switch switch--uiswitch switch--stretch size-s");
			attr(nav1, "data-tooltip", "Unit");
			attr(div1, "class", "buoy-plugin__controls svelte-1c88pk1");
			attr(span, "class", "buoy-plugin__summary-title svelte-1c88pk1");
			attr(button1, "type", "button");
			attr(button1, "class", "buoy-plugin__summary-header svelte-1c88pk1");
			button1.disabled = button1_disabled_value = /*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] === 0;
			attr(div2, "class", "buoy-plugin__summary svelte-1c88pk1");
			toggle_class(div2, "buoy-plugin__summary--expanded", /*isSummaryExpanded*/ ctx[5]);
			toggle_class(div2, "buoy-plugin__summary--up", /*summaryOpensUp*/ ctx[6]);
			attr(div3, "class", "buoy-plugin__footer svelte-1c88pk1");
			attr(div4, "class", "buoy-plugin svelte-1c88pk1");
		},
		m(target, anchor) {
			insert(target, div4, anchor);
			append(div4, div0);
			append(div0, h2);
			append(h2, t0);
			append(div0, t1);
			append(div0, button0);
			append(button0, svg);
			append(svg, path);
			append(div4, t2);
			append(div4, div1);
			append(div1, nav0);
			append(nav0, a0);
			append(a0, t3);
			append(nav0, t4);
			append(nav0, a1);
			append(a1, t5);
			append(nav0, t6);
			append(nav0, a2);
			append(a2, t7);
			append(nav0, t8);
			append(nav0, a3);
			append(a3, t9);
			append(div1, t10);
			append(div1, nav1);
			append(nav1, a4);
			append(a4, t11);
			append(nav1, t12);
			append(nav1, a5);
			append(a5, t13);
			append(div4, t14);
			append(div4, div2);
			append(div2, button1);
			if (if_block0) if_block0.m(button1, null);
			append(button1, t15);
			append(button1, span);
			append(span, t16);
			append(button1, t17);
			if (if_block1) if_block1.m(button1, null);
			/*button1_binding*/ ctx[41](button1);
			append(div2, t18);
			if (if_block2) if_block2.m(div2, null);
			append(div4, t19);
			append(div4, div3);
			mount_component(poweredby, div3, null);
			current = true;

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*handleRefresh*/ ctx[19]),
					listen(a0, "click", stop_propagation(/*handleHeightClick*/ ctx[21])),
					listen(a1, "click", stop_propagation(/*handlePeriodClick*/ ctx[22])),
					listen(a2, "click", stop_propagation(/*handleEnergyClick*/ ctx[23])),
					listen(a3, "click", stop_propagation(/*handleNameClick*/ ctx[24])),
					listen(a4, "click", stop_propagation(/*handleMetersClick*/ ctx[25])),
					listen(a5, "click", stop_propagation(/*handleFeetClick*/ ctx[26])),
					listen(button1, "click", stop_propagation(/*handleSummaryToggle*/ ctx[27]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if ((!current || dirty[0] & /*t*/ 2) && t0_value !== (t0_value = /*t*/ ctx[1].title + "")) set_data(t0, t0_value);

			if (!current || dirty[0] & /*isRefreshing*/ 16) {
				toggle_class(svg, "buoy-plugin__refresh-icon--spinning", /*isRefreshing*/ ctx[4]);
			}

			if (!current || dirty[0] & /*isRefreshing*/ 16) {
				button0.disabled = /*isRefreshing*/ ctx[4];
			}

			if (!current || dirty[0] & /*t*/ 2 && button0_title_value !== (button0_title_value = /*t*/ ctx[1].refresh)) {
				attr(button0, "title", button0_title_value);
			}

			if ((!current || dirty[0] & /*t*/ 2) && t3_value !== (t3_value = /*t*/ ctx[1].waveHeight + "")) set_data(t3, t3_value);

			if (!current || dirty[0] & /*markerDisplayMode*/ 8192 && a0_class_value !== (a0_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'height'
			? 'selected'
			: ''))) {
				attr(a0, "class", a0_class_value);
			}

			if ((!current || dirty[0] & /*t*/ 2) && t5_value !== (t5_value = /*t*/ ctx[1].period + "")) set_data(t5, t5_value);

			if (!current || dirty[0] & /*markerDisplayMode*/ 8192 && a1_class_value !== (a1_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'period'
			? 'selected'
			: ''))) {
				attr(a1, "class", a1_class_value);
			}

			if ((!current || dirty[0] & /*t*/ 2) && t7_value !== (t7_value = /*t*/ ctx[1].energy + "")) set_data(t7, t7_value);

			if (!current || dirty[0] & /*markerDisplayMode*/ 8192 && a2_class_value !== (a2_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'energy'
			? 'selected'
			: ''))) {
				attr(a2, "class", a2_class_value);
			}

			if ((!current || dirty[0] & /*t*/ 2) && t9_value !== (t9_value = /*t*/ ctx[1].displayName + "")) set_data(t9, t9_value);

			if (!current || dirty[0] & /*markerDisplayMode*/ 8192 && a3_class_value !== (a3_class_value = "switch__item " + (/*markerDisplayMode*/ ctx[13] === 'name'
			? 'selected'
			: ''))) {
				attr(a3, "class", a3_class_value);
			}

			if ((!current || dirty[0] & /*t*/ 2) && t11_value !== (t11_value = /*t*/ ctx[1].meters + "")) set_data(t11, t11_value);

			if (!current || dirty[0] & /*heightUnit*/ 16384 && a4_class_value !== (a4_class_value = "switch__item " + (/*heightUnit*/ ctx[14] === 'meters' ? 'selected' : ''))) {
				attr(a4, "class", a4_class_value);
			}

			if ((!current || dirty[0] & /*t*/ 2) && t13_value !== (t13_value = /*t*/ ctx[1].feet + "")) set_data(t13, t13_value);

			if (!current || dirty[0] & /*heightUnit*/ 16384 && a5_class_value !== (a5_class_value = "switch__item " + (/*heightUnit*/ ctx[14] === 'feet' ? 'selected' : ''))) {
				attr(a5, "class", a5_class_value);
			}

			if (!/*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] > 0) {
				if (if_block0) ; else {
					if_block0 = create_if_block_10();
					if_block0.c();
					if_block0.m(button1, t15);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (!current || dirty[0] & /*liveSummaryText*/ 65536) set_data(t16, /*liveSummaryText*/ ctx[16]);

			if (!/*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] > 0) {
				if (if_block1) ; else {
					if_block1 = create_if_block_9();
					if_block1.c();
					if_block1.m(button1, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (!current || dirty[0] & /*isLoadingSummary, displayTotalBuoyCount*/ 12 && button1_disabled_value !== (button1_disabled_value = /*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] === 0)) {
				button1.disabled = button1_disabled_value;
			}

			if (/*isSummaryExpanded*/ ctx[5] && !/*isLoadingSummary*/ ctx[2] && /*displayTotalBuoyCount*/ ctx[3] > 0) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block(ctx);
					if_block2.c();
					if_block2.m(div2, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (!current || dirty[0] & /*isSummaryExpanded*/ 32) {
				toggle_class(div2, "buoy-plugin__summary--expanded", /*isSummaryExpanded*/ ctx[5]);
			}

			if (!current || dirty[0] & /*summaryOpensUp*/ 64) {
				toggle_class(div2, "buoy-plugin__summary--up", /*summaryOpensUp*/ ctx[6]);
			}
		},
		i(local) {
			if (current) return;
			transition_in(poweredby.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(poweredby.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div4);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			/*button1_binding*/ ctx[41](null);
			if (if_block2) if_block2.d();
			destroy_component(poweredby);
			mounted = false;
			run_all(dispose);
		}
	};
}

const VISITOR_ID_STORAGE_KEY = 'the-buoy-visitor-id';
const SHOW_SATELLITE_BUOYS_STORAGE_KEY = 'showSatelliteBuoys';
const DEFAULT_THEBUOY_API_KEY = 'm5eGlGKlV3t9Mssix0TQZhq_GmrR0RCtbwdDENkc_hk';
const WORLD_SCALE_PASS_LAT_SPAN = 80;
const WORLD_SCALE_PASS_LNG_SPAN = 120;
const WORLD_SCALE_PASS_ZOOM = 3.2;
const SATELLITE_PASS_CLUSTER_MAX_ZOOM = 4.5;
const SATELLITE_PASS_MERGE_MAX_ZOOM = 4.5;
const SATELLITE_PASS_CLUSTER_CELL_PX = 80;
const APP_PURPLE = '#7B5BB8';
const APP_PURPLE_LIGHT = '#C4B2E0';
const SATELLITE_AMBER = '#D97706';
const SATELLITE_AMBER_LIGHT = '#FBBF24';
const SUMMARY_COMFORTABLE_HEIGHT = 260;

function getOrCreateVisitorId() {
	if (typeof window === 'undefined') {
		return '';
	}

	try {
		const stored = localStorage.getItem(VISITOR_ID_STORAGE_KEY);

		if (stored) {
			return stored;
		}

		const timestamp = Date.now();
		const random = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
		const newVisitorId = `${timestamp}-${random}`;
		localStorage.setItem(VISITOR_ID_STORAGE_KEY, newVisitorId);
		return newVisitorId;
	} catch(error) {
		const timestamp = Date.now();
		const random = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
		return `${timestamp}-${random}`;
	}
}

function getApiKey() {
	if (typeof window === 'undefined') return DEFAULT_THEBUOY_API_KEY;
	const injected = window.THEBUOY_API_KEY;
	return (injected ?? DEFAULT_THEBUOY_API_KEY).trim();
}

function persistShowSatelliteBuoys(show) {
	try {
		localStorage.setItem(SHOW_SATELLITE_BUOYS_STORAGE_KEY, show ? 'true' : 'false');
	} catch {
		
	}
}

function isCfosatPass(satellitePass) {
	return satellitePass.platform?.trim().toUpperCase() === 'CFOSAT';
}

function buildSatellitePassGroups(passes) {
	return [
		{
			key: 'spectral',
			titleKey: 'satellitePassesWithSpectralData',
			passes: passes.filter(isCfosatPass)
		},
		{
			key: 'altimeters',
			titleKey: 'satellitePassesAltimeters',
			passes: passes.filter(satellitePass => !isCfosatPass(satellitePass))
		}
	].filter(group => group.passes.length > 0);
}

function degreesToRadians(degrees) {
	return degrees * Math.PI / 180;
}

function circularMeanLongitude(sinSum, cosSum) {
	if (Math.abs(sinSum) < 1e-9 && Math.abs(cosSum) < 1e-9) return 0;
	return normalizeLongitude(Math.atan2(sinSum, cosSum) * 180 / Math.PI);
}

function normalizeLongitude(longitude) {
	const normalized = ((longitude + 180) % 360 + 360) % 360 - 180;
	return normalized === -180 ? 180 : normalized;
}

function getClusterRepresentativePosition(buoys, centerLat, centerLng) {
	const best = buoys.reduce(
		(bestMatch, buoy) => {
			const latDelta = buoy.lat - centerLat;
			const lngDelta = wrappedLongitudeDelta(buoy.lng, centerLng);
			const score = latDelta * latDelta + lngDelta * lngDelta;

			return !bestMatch || score < bestMatch.score
			? { buoy, score }
			: bestMatch;
		},
		null
	);

	return best
	? { lat: best.buoy.lat, lng: best.buoy.lng }
	: { lat: centerLat, lng: centerLng };
}

function wrappedLongitudeDelta(a, b) {
	return normalizeLongitude(a - b);
}

function getSatellitePassTimeScore(satellitePass, readingTimestamp) {
	if (readingTimestamp === null) return 0;
	const startedAt = parseReadingTimestamp(satellitePass.startedAt);
	const endedAt = parseReadingTimestamp(satellitePass.endedAt);
	if (startedAt === null || endedAt === null) return 0;
	const toleranceMs = 5 * 60_000;

	if (readingTimestamp < startedAt - toleranceMs || readingTimestamp > endedAt + toleranceMs) {
		return null;
	}

	const mid = startedAt + (endedAt - startedAt) / 2;
	return Math.abs(readingTimestamp - mid) / 60_000;
}

function isPointInsideBounds(lat, lng, bounds) {
	const epsilon = 1e-6;
	return lat >= bounds.south - epsilon && lat <= bounds.north + epsilon && lng >= bounds.west - epsilon && lng <= bounds.east + epsilon;
}

function normalizeBuoys(rawBuoys) {
	return rawBuoys.map(normalizeBuoy).filter(buoy => buoy !== null);
}

function normalizeBuoy(raw) {
	const lat = coalesceFiniteNumber(raw.lat);
	const lng = coalesceFiniteNumber(raw.lng);
	if (lat === null || lng === null) return null;

	return {
		...raw,
		lat,
		lng,
		timezone: raw.timezone ?? raw.dtz ?? null,
		last_reading: normalizeReading(raw.last_reading),
		virtual: raw.virtual === true,
		pass_id: coalesceNonEmptyString(raw.pass_id, raw.satellite_pass_id, raw.external_id),
		satellite_pass_id: coalesceNonEmptyString(raw.satellite_pass_id)
	};
}

function normalizeReading(reading) {
	if (!reading) return null;

	return {
		...reading,
		energy_per_wave: coalesceFiniteNumber(reading.energy_per_wave),
		wave_power: coalesceFiniteNumber(reading.wave_power)
	};
}

function coalesceFiniteNumber(value) {
	if (value === null || value === undefined) return null;

	const n = typeof value === 'number'
	? value
	: Number.parseFloat(String(value));

	return Number.isFinite(n) ? n : null;
}

function coalesceNonEmptyString(...values) {
	for (const value of values) {
		if (value === null || value === undefined) continue;
		const text = String(value).trim();
		if (text.length) return text;
	}

	return null;
}

function finiteCount(value, fallback) {
	return typeof value === 'number' && Number.isFinite(value)
	? value
	: fallback;
}

function normalizeSatellitePass(raw) {
	const satellitePassId = raw.external_id || raw.satellite_pass_id || String(raw.id);

	return {
		id: String(raw.id),
		name: raw.name?.trim() || '',
		externalId: raw.external_id,
		satellitePassId,
		platform: raw.platform,
		startedAt: raw.started_at,
		endedAt: raw.ended_at,
		buoyCount: finiteCount(coalesceFiniteNumber(raw.buoy_count), 0),
		observationCount: finiteCount(coalesceFiniteNumber(raw.observation_count), 0),
		bounds: raw.bounds ?? null
	};
}

function normalizedBounds(bounds) {
	if (!bounds) return null;
	const south = coalesceFiniteNumber(bounds.south);
	const west = coalesceFiniteNumber(bounds.west);
	const north = coalesceFiniteNumber(bounds.north);
	const east = coalesceFiniteNumber(bounds.east);
	if (south === null || west === null || north === null || east === null) return null;
	const centerLat = (south + north) / 2;
	const centerLng = (west + east) / 2;
	const minSpan = 0.2;
	const latSpan = Math.max(Math.abs(north - south), minSpan);
	const lngSpan = Math.max(Math.abs(east - west), minSpan);

	return {
		south: centerLat - latSpan / 2,
		west: centerLng - lngSpan / 2,
		north: centerLat + latSpan / 2,
		east: centerLng + lngSpan / 2,
		centerLat,
		centerLng,
		latSpan,
		lngSpan
	};
}

function isWorldScalePassBounds(bounds) {
	return bounds.latSpan >= WORLD_SCALE_PASS_LAT_SPAN && bounds.lngSpan >= WORLD_SCALE_PASS_LNG_SPAN;
}

function formatCountTemplate(template, count) {
	return template.replace(/\{\{\s*count\s*\}\}/g, String(count)).replace(/\{\s*count\s*\}/g, String(count)).replace(/\{\{\s*index\s*\}\}/g, String(count)).replace(/\{\s*index\s*\}/g, String(count));
}

function formatCompactNumber(value) {
	if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)}M`;
	if (value >= 10_000) return `${Math.round(value / 1000)}k`;
	if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
	return String(value);
}

function markerColorForHeight(height) {
	if (height === null || height === undefined) return '#9fb9bf';
	if (height >= 12) return '#9a7f9b';
	if (height >= 10) return '#bfbfbf';
	if (height >= 7) return '#bf6757';
	if (height >= 5) return '#bf335f';
	if (height >= 4) return '#853030';
	if (height >= 3) return '#9a3097';
	if (height >= 2.5) return '#bb5abf';
	if (height >= 2) return '#393c8e';
	if (height >= 1.5) return '#3868bf';
	if (height >= 1) return '#30628d';
	if (height >= 0.5) return '#309db9';
	return '#9fb9bf';
}

function isMobilePopupViewport() {
	if (typeof window === 'undefined') return false;
	return window.matchMedia('(max-width: 640px)').matches;
}

function parseReadingTimestamp(readingTime) {
	if (!readingTime) return null;
	const timestamp = new Date(readingTime).getTime();
	return Number.isFinite(timestamp) ? timestamp : null;
}

function calendarTimestampFromValue(value) {
	if (typeof value === 'number' && Number.isFinite(value)) {
		return value < 1e12 ? value * 1000 : value;
	}

	if (value instanceof Date) {
		return value.getTime();
	}

	if (value && typeof value === 'object') {
		const record = value;

		if (typeof record.getTime === 'function') {
			const ts = record.getTime();
			return Number.isFinite(ts) ? ts : null;
		}

		const raw = record.ts ?? record.timestamp ?? record.time;

		if (typeof raw === 'number' && Number.isFinite(raw)) {
			return raw < 1e12 ? raw * 1000 : raw;
		}
	}

	return null;
}

function showWindyTimelineSyncError(wrapper, message) {
	const errorEl = wrapper.querySelector('[data-sync-windy-error]');
	if (!errorEl) return;
	errorEl.textContent = message;
	errorEl.removeAttribute('hidden');
	window.clearTimeout(errorEl.__syncErrorTimeout);

	errorEl.__syncErrorTimeout = window.setTimeout(
		() => {
			errorEl.setAttribute('hidden', '');
			errorEl.textContent = '';
		},
		6000
	);
}

function clearWindyTimelineSyncError(wrapper) {
	const errorEl = wrapper.querySelector('[data-sync-windy-error]');
	if (!errorEl) return;
	window.clearTimeout(errorEl.__syncErrorTimeout);
	errorEl.setAttribute('hidden', '');
	errorEl.textContent = '';
}

function setBuoyChartCache(el, data) {
	el.__buoyChartCache = data;
}

function getBuoyChartCache(el) {
	return el.__buoyChartCache;
}

function parseChartRangeHours(wrapper) {
	const n = parseInt(wrapper.dataset.chartRange || '24', 10);
	const allowed = [6, 12, 24, 48, 168];
	return allowed.includes(n) ? n : 24;
}

function cleanupChartHover(bodyEl) {
	const handle = bodyEl;
	handle.__buoyChartHoverCleanup?.();
	handle.__buoyChartHoverCleanup = undefined;
	bodyEl.style.touchAction = '';
}

function escapeHtml(s) {
	return s.replace(/[&<>"]/g, c => c === '&'
	? '&amp;'
	: c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;');
}

function wireTruncatedTextTooltip(element, fullText) {
	const syncTitle = () => {
		const truncated = element.scrollWidth > element.clientWidth + 1;

		if (truncated) {
			element.title = fullText;
		} else {
			element.removeAttribute('title');
		}
	};

	syncTitle();
	requestAnimationFrame(syncTitle);

	if (typeof ResizeObserver !== 'undefined') {
		const observer = new ResizeObserver(syncTitle);
		observer.observe(element);
	}
}

function createStat(label, value) {
	const item = document.createElement('div');
	item.className = 'buoy-popup__stat';
	const labelDiv = document.createElement('div');
	labelDiv.className = 'buoy-popup__stat-label';
	labelDiv.textContent = label;
	const valueDiv = document.createElement('div');
	valueDiv.className = 'buoy-popup__stat-value';
	valueDiv.textContent = value;
	item.appendChild(labelDiv);
	item.appendChild(valueDiv);
	return item;
}

function createStatsRow(fullWidth = false) {
	const row = document.createElement('div');

	row.className = fullWidth
	? 'buoy-popup__stats-row buoy-popup__stats-row--full'
	: 'buoy-popup__stats-row';

	return row;
}

function normalizeHexColor(value) {
	if (!value) return null;
	const trimmed = value.trim();
	const hex = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;
	if (!(/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/).test(hex)) return null;
	return `#${hex}`;
}

function hexToRgba(hexColor, alpha) {
	const hex = hexColor.replace('#', '');

	const fullHex = hex.length === 3
	? hex.split('').map(c => `${c}${c}`).join('')
	: hex;

	const r = parseInt(fullHex.slice(0, 2), 16);
	const g = parseInt(fullHex.slice(2, 4), 16);
	const b = parseInt(fullHex.slice(4, 6), 16);
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function pulseDurationFromPeriod(period) {
	if (period == null || !Number.isFinite(period) || period <= 0) return 2.6;
	return Math.max(1.5, Math.min(period * 0.5, 12));
}

function createCompassDial(direction, accentColor, period) {
	const hasDirection = direction !== null && direction !== undefined && Number.isFinite(direction);
	const compass = document.createElement('div');

	compass.className = hasDirection
	? 'buoy-popup__compass'
	: 'buoy-popup__compass buoy-popup__compass--missing';

	const resolvedAccent = normalizeHexColor(accentColor) || '#4f8ca6';
	const pulseDuration = pulseDurationFromPeriod(period);
	compass.style.setProperty('--compass-accent', resolvedAccent);
	compass.style.setProperty('--compass-accent-soft', hexToRgba(resolvedAccent, 0.22));
	compass.style.setProperty('--compass-accent-sweep', hexToRgba(resolvedAccent, 0.16));
	compass.style.setProperty('--compass-accent-wave', hexToRgba(resolvedAccent, 0.35));
	compass.style.setProperty('--compass-accent-ripple', hexToRgba(resolvedAccent, 0.28));
	compass.style.setProperty('--compass-pulse-duration', `${pulseDuration}s`);
	const radar = document.createElement('div');
	radar.className = 'buoy-popup__compass-radar';
	compass.appendChild(radar);
	const circleOuter = document.createElement('div');
	circleOuter.className = 'buoy-popup__compass-circle buoy-popup__compass-circle--outer';
	radar.appendChild(circleOuter);
	const circleMiddle = document.createElement('div');
	circleMiddle.className = 'buoy-popup__compass-circle buoy-popup__compass-circle--middle';
	radar.appendChild(circleMiddle);
	const circleInner = document.createElement('div');
	circleInner.className = 'buoy-popup__compass-circle buoy-popup__compass-circle--inner';
	radar.appendChild(circleInner);

	if (hasDirection) {
		const sweep = document.createElement('div');
		sweep.className = 'buoy-popup__compass-sweep';
		radar.appendChild(sweep);
	}

	const cardinals = document.createElement('div');
	cardinals.className = 'buoy-popup__compass-cardinals';
	const north = document.createElement('span');
	north.className = 'buoy-popup__compass-cardinal buoy-popup__compass-cardinal--n';
	north.textContent = 'N';
	const east = document.createElement('span');
	east.className = 'buoy-popup__compass-cardinal buoy-popup__compass-cardinal--e';
	east.textContent = 'E';
	const south = document.createElement('span');
	south.className = 'buoy-popup__compass-cardinal buoy-popup__compass-cardinal--s';
	south.textContent = 'S';
	const west = document.createElement('span');
	west.className = 'buoy-popup__compass-cardinal buoy-popup__compass-cardinal--w';
	west.textContent = 'W';
	cardinals.appendChild(north);
	cardinals.appendChild(east);
	cardinals.appendChild(south);
	cardinals.appendChild(west);
	compass.appendChild(cardinals);

	if (hasDirection) {
		const directionLayer = document.createElement('div');
		directionLayer.className = 'buoy-popup__compass-direction';
		directionLayer.style.transform = `rotate(${direction}deg)`;
		const cone = document.createElement('div');
		cone.className = 'buoy-popup__compass-cone';
		directionLayer.appendChild(cone);
		const source = document.createElement('div');
		source.className = 'buoy-popup__compass-source';
		directionLayer.appendChild(source);
		const waves = document.createElement('div');
		waves.className = 'buoy-popup__compass-waves';

		[0, 1, 2].forEach(index => {
			const wave = document.createElement('div');
			wave.className = 'buoy-popup__compass-wave';
			wave.style.animationDelay = `${index * pulseDuration * 0.25}s`;
			waves.appendChild(wave);
		});

		directionLayer.appendChild(waves);
		compass.appendChild(directionLayer);
	}

	const buoyCenter = document.createElement('div');
	buoyCenter.className = 'buoy-popup__compass-buoy';
	const buoyDot = document.createElement('div');
	buoyDot.className = 'buoy-popup__compass-buoy-dot';
	buoyCenter.appendChild(buoyDot);

	if (hasDirection) {
		const ripple = document.createElement('div');
		ripple.className = 'buoy-popup__compass-ripple';
		buoyCenter.appendChild(ripple);
	}

	compass.appendChild(buoyCenter);
	return compass;
}

function convertToFeet(meters) {
	return meters * 3.28084;
}

function formatEnergy(value) {
	if (value === null || value === undefined) return '—';
	return `${Math.round(value)} kJ`;
}

function formatEnergyShort(value) {
	if (value === null || value === undefined) return '—';
	return `${Math.round(value)}kJ`;
}

function calculateEnergyFromReading(height, period) {
	if (height === null || height === undefined || period === null || period === undefined) return null;
	const h = Number(height);
	const p = Number(period);
	if (!Number.isFinite(h) || !Number.isFinite(p) || h <= 0 || p <= 0) return null;
	const seawaterDensity = 1025.0;
	const gravity = 9.81;
	const energyPerMeter = 1 / 8 * seawaterDensity * gravity * h * h;
	const wavelength = gravity * p * p / (2 * Math.PI);
	const energyPerWaveKj = energyPerMeter * wavelength / 1000.0;
	if (!Number.isFinite(energyPerWaveKj)) return null;
	return Math.round(energyPerWaveKj);
}

function getReadingEnergy(reading) {
	if (!reading) return null;
	if (reading.wave_power !== null && reading.wave_power !== undefined) return reading.wave_power;
	if (reading.energy_per_wave !== null && reading.energy_per_wave !== undefined) return reading.energy_per_wave;
	return calculateEnergyFromReading(reading.significient_height, reading.period);
}

function formatDirection(value) {
	if (value === null || value === undefined) return '—';
	return `${Math.round(value)}° ${degreesToCardinal(value)}`;
}

function degreesToCardinal(deg) {
	const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
	return directions[Math.round(deg / 45) % 8];
}

function getLatestChartReading(buoy, readings) {
	const candidates = [...readings, ...buoy.last_reading ? [buoy.last_reading] : []].map(reading => {
		const time = reading.time || buoy.last_reading_time;
		return time ? { ...reading, time } : reading;
	}).filter(reading => reading.time && parseReadingTimestamp(reading.time) !== null);

	if (!candidates.length) return null;

	return candidates.reduce((latest, reading) => {
		const latestTs = parseReadingTimestamp(latest.time) ?? 0;
		const readingTs = parseReadingTimestamp(reading.time) ?? 0;
		return readingTs > latestTs ? reading : latest;
	});
}

function instance($$self, $$props, $$invalidate) {
	let localSatelliteBuoyCount;
	let localRealBuoyCount;
	let displayTotalBuoyCount;
	let displayRealBuoyCount;
	let displaySatelliteBuoyCount;
	let isLoadingSummary;
	let satellitePassGroups;
	let liveSummaryText;

	const DEFAULT_BASE_URL = (() => {
		const injected = typeof window !== 'undefined' && (window.WINDY_API_BASE || window.THEBUOY_API_BASE || window.BUOY_API_BASE) || null;
		if (injected) return injected;
		return 'https://api.thebuoy.app/v2';
	})();

	let apiBaseUrl = DEFAULT_BASE_URL;
	let buoys = [];
	let markerMap = new Map();
	let clusterMarkerMap = new Map();
	let clusterDataMap = new Map();
	let openedPopup = null;
	let currentPopupBuoy = null;
	let fetchController = null;
	let globalCountsFetchController = null;
	let satellitePassesFetchController = null;
	let popupChartAbort = null;
	let windyTimestampListenerId = null;
	let isRefreshing = false;
	let isLoadingBuoys = false;
	let isLoadingGlobalCounts = false;
	let isSummaryExpanded = false;
	let summaryOpensUp = false;
	let summaryHeaderEl;
	let areSatellitePassesVisible = false;
	let showSatelliteBuoys = true;
	let expandedSatellitePassGroups = { spectral: false, altimeters: false };
	let satellitePasses = [];
	let hasLoadedSatellitePasses = false;
	let isLoadingSatellitePasses = false;
	let satellitePassesError = null;
	let totalBuoyCount = null;
	let realBuoyCount = null;
	let satelliteBuoyCount = null;
	let isUsingLocalCountFallback = false;
	let markerDisplayMode = 'height';
	let heightUnit = 'meters';
	let visitorId = '';
	let currentLocale = 'en';
	let t = getTranslations();

	function onMapMoveEnd() {
		debouncedLoadBuoys();
	}

	onMount(() => {
		currentLocale = detectLocale();
		$$invalidate(1, t = getTranslations(currentLocale));
		visitorId = getOrCreateVisitorId();
		loadShowSatelliteBuoysPreference();
		loadBuoys();
		loadGlobalBuoyCounts();
		map.on('moveend', onMapMoveEnd);
		map.on('zoomend', refreshAllIcons);
		windyTimestampListenerId = store.on?.('timestamp', rerenderOpenedSatelliteChart) ?? null;

		if (typeof window !== 'undefined') {
			window.__buoyInspectWindyCalendar = () => {
				const info = inspectWindyCalendarForDebug();
				console.log('[the-buoy] Windy historical forecast window', info.historicalForecast);
				console.log('[the-buoy] Windy calendar inspect', info);

				if (info.boundTsProbes?.length) {
					console.table(info.boundTsProbes);
				}

				if (info.calendarFields) {
					console.log('[the-buoy] calendar fields', info.calendarFields);
				}

				return info;
			};
		}
	});

	onDestroy(() => {
		map.off('moveend', onMapMoveEnd);
		map.off('zoomend', refreshAllIcons);

		if (windyTimestampListenerId !== null) {
			store.off?.(windyTimestampListenerId);
			windyTimestampListenerId = null;
		}

		if (debounceTimer) clearTimeout(debounceTimer);
		fetchController?.abort();
		globalCountsFetchController?.abort();
		satellitePassesFetchController?.abort();
		popupChartAbort?.abort();
		window.removeEventListener('resize', handleSummaryWindowChange);
		delete window.__buoyInspectWindyCalendar;
		clearMarkers();
	});

	function buildApiUrl(path, params) {
		const cleanBase = apiBaseUrl.replace(/\/$/, '');
		const cleanPath = path.startsWith('/') ? path : `/${path}`;
		const url = new URL(`${cleanBase}${cleanPath}`);

		if (params) {
			for (const [key, value] of Object.entries(params)) {
				if (value === undefined || value === null) continue;
				url.searchParams.set(key, String(value));
			}
		}

		return url.toString();
	}

	function buildHeaders() {
		const headers = { 'Accept': 'application/json' };
		const apiKey = getApiKey();

		if (apiKey) {
			headers['Authorization'] = `Bearer ${apiKey}`;
		}

		if (visitorId) {
			headers['X-Visitor-ID'] = visitorId;
		}

		return headers;
	}

	async function fetchJson(path, params, signal) {
		const url = buildApiUrl(path, params);
		const headers = buildHeaders();
		const response = await fetch(url, { headers, signal });

		if (!response.ok) {
			let detail = response.statusText;

			try {
				const body = await response.json();
				detail = body.message || body.error || detail;
			} catch {
				detail = await response.text() || detail;
			}

			throw new Error(`Request failed (${response.status}): ${detail}`);
		}

		return await response.json();
	}

	function getMapBoundsParams() {
		const b = map.getBounds().pad(0.3);

		return {
			bounds: JSON.stringify({
				south: b.getSouth(),
				west: b.getWest(),
				north: b.getNorth(),
				east: b.getEast()
			})
		};
	}

	async function fetchBuoysInBounds(signal) {
		const json = await fetchJson('/buoys/map', { ...getMapBoundsParams() }, signal);
		return normalizeBuoys(json.data?.buoys ?? []);
	}

	async function fetchGlobalBuoyCounts(signal) {
		const json = await fetchJson('/buoys/map', undefined, signal);
		const payload = json.data;
		const rawBuoys = payload?.buoys ?? [];
		const normalized = normalizeBuoys(rawBuoys);
		const fallbackSatellite = normalized.filter(buoy => buoy.virtual === true).length;
		const fallbackTotal = normalized.length;
		const fallbackReal = Math.max(0, fallbackTotal - fallbackSatellite);
		$$invalidate(36, totalBuoyCount = finiteCount(payload?.count, fallbackTotal));
		$$invalidate(38, satelliteBuoyCount = finiteCount(payload?.virtual_count, fallbackSatellite));
		$$invalidate(37, realBuoyCount = finiteCount(payload?.real_count, fallbackReal));
		isUsingLocalCountFallback = false;
	}

	let debounceTimer = null;

	function debouncedLoadBuoys(delay = 300) {
		if (debounceTimer) clearTimeout(debounceTimer);

		debounceTimer = setTimeout(
			() => {
				debounceTimer = null;
				loadBuoys();
			},
			delay
		);
	}

	async function loadBuoys() {
		fetchController?.abort();
		const controller = new AbortController();
		fetchController = controller;
		$$invalidate(34, isLoadingBuoys = true);

		try {
			$$invalidate(33, buoys = await fetchBuoysInBounds(controller.signal));
			await ensureSatellitePassesForClustering(buoys, controller.signal);
			updateMarkers();
		} catch(error) {
			if (error instanceof DOMException && error.name === 'AbortError') return;
			console.error('Failed to load buoys:', error);
		} finally {
			if (fetchController === controller) {
				$$invalidate(34, isLoadingBuoys = false);
			}
		}
	}

	async function loadGlobalBuoyCounts() {
		globalCountsFetchController?.abort();
		const controller = new AbortController();
		globalCountsFetchController = controller;
		$$invalidate(35, isLoadingGlobalCounts = true);

		try {
			await fetchGlobalBuoyCounts(controller.signal);
		} catch(error) {
			if (error instanceof DOMException && error.name === 'AbortError') return;
			console.warn('Failed to load global buoy counts:', error);
			isUsingLocalCountFallback = true;
			updateCountsFromLocalBuoys();
		} finally {
			if (globalCountsFetchController === controller) {
				$$invalidate(35, isLoadingGlobalCounts = false);
			}
		}
	}

	async function handleRefresh() {
		if (isRefreshing) return;
		$$invalidate(4, isRefreshing = true);

		try {
			satellitePassesFetchController?.abort();
			$$invalidate(0, satellitePasses = []);
			hasLoadedSatellitePasses = false;
			$$invalidate(12, satellitePassesError = null);
			const tasks = [loadBuoys(), loadGlobalBuoyCounts()];

			if (areSatellitePassesVisible) {
				tasks.push(loadSatellitePasses(true));
			}

			await Promise.all(tasks);
			refreshAllIcons();
		} finally {
			$$invalidate(4, isRefreshing = false);
		}
	}

	function updateMarkers() {
		const { singleBuoys, clusters } = buildMarkerPlan();
		const visibleBuoyIds = new Set(singleBuoys.map(b => b.id));
		const visibleClusterIds = new Set(clusters.map(cluster => cluster.id));

		for (const [id, marker] of markerMap) {
			if (!visibleBuoyIds.has(id)) {
				map.removeLayer(marker);
				markerMap.delete(id);

				if (currentPopupBuoy?.id === id) {
					openedPopup?.remove();
					openedPopup = null;
					currentPopupBuoy = null;
				}
			}
		}

		for (const [id, marker] of clusterMarkerMap) {
			if (!visibleClusterIds.has(id)) {
				map.removeLayer(marker);
				clusterMarkerMap.delete(id);
				clusterDataMap.delete(id);
			}
		}

		if (currentPopupBuoy && !visibleBuoyIds.has(currentPopupBuoy.id)) {
			openedPopup?.remove();
			openedPopup = null;
			currentPopupBuoy = null;
		}

		for (const buoy of singleBuoys) {
			const marker = markerMap.get(buoy.id);

			if (!marker) {
				markerMap.set(buoy.id, createMarker(buoy));
			} else {
				marker.setLatLng([buoy.lat, buoy.lng]);
				marker.setIcon(createIcon(buoy));

				if (currentPopupBuoy?.id === buoy.id) {
					currentPopupBuoy = buoy;
					openedPopup?.setLatLng([buoy.lat, buoy.lng]);
				}
			}
		}

		for (const cluster of clusters) {
			clusterDataMap.set(cluster.id, cluster);
			const marker = clusterMarkerMap.get(cluster.id);

			if (!marker) {
				clusterMarkerMap.set(cluster.id, createClusterMarker(cluster));
			} else {
				marker.setLatLng([cluster.lat, cluster.lng]);
				marker.setIcon(createClusterIcon(cluster));
			}
		}

		if (isUsingLocalCountFallback) {
			updateCountsFromLocalBuoys();
		}
	}

	function loadShowSatelliteBuoysPreference() {
		if (typeof window === 'undefined') return;

		try {
			const saved = localStorage.getItem(SHOW_SATELLITE_BUOYS_STORAGE_KEY);

			if (saved === 'false') {
				$$invalidate(9, showSatelliteBuoys = false);
			}
		} catch {
			
		}
	}

	function setShowSatelliteBuoysOnMap(show) {
		$$invalidate(9, showSatelliteBuoys = show);
		persistShowSatelliteBuoys(show);
		updateMarkers();
	}

	function getMapBuoys() {
		return showSatelliteBuoys
		? buoys
		: buoys.filter(buoy => buoy.virtual !== true);
	}

	function satellitePassGroupTitle(titleKey) {
		return t[titleKey];
	}

	function buildMarkerPlan() {
		const mapBuoys = getMapBuoys();

		if (!shouldClusterSatellitePasses()) {
			return { singleBuoys: mapBuoys, clusters: [] };
		}

		const zoom = map.getZoom();
		const mergePasses = zoom < SATELLITE_PASS_MERGE_MAX_ZOOM;
		const passGroups = new Map();
		const singleBuoys = [];

		for (const buoy of mapBuoys) {
			if (buoy.virtual !== true) {
				singleBuoys.push(buoy);
				continue;
			}

			const passCluster = getSatellitePassClusterForBuoy(buoy, !mergePasses);
			const passId = passCluster?.id ?? null;
			const point = map.project([buoy.lat, buoy.lng], zoom);
			const cellX = Math.floor(point.x / SATELLITE_PASS_CLUSTER_CELL_PX);
			const cellY = Math.floor(point.y / SATELLITE_PASS_CLUSTER_CELL_PX);

			const id = !mergePasses && passId
			? `satellite-pass:${passId}:${cellX}:${cellY}`
			: `satellite-cell:${cellX}:${cellY}`;

			const existing = passGroups.get(id);

			if (existing) {
				existing.buoys.push(buoy);
				existing.sumLat += buoy.lat;
				existing.lngSinSum += Math.sin(degreesToRadians(buoy.lng));
				existing.lngCosSum += Math.cos(degreesToRadians(buoy.lng));
				existing.bounds.extend([buoy.lat, buoy.lng]);

				if (existing.passId !== passId) {
					existing.passId = null;
					existing.passLabel = null;
				}
			} else {
				passGroups.set(id, {
					id,
					passId,
					passLabel: passCluster?.label ?? null,
					buoys: [buoy],
					sumLat: buoy.lat,
					lngSinSum: Math.sin(degreesToRadians(buoy.lng)),
					lngCosSum: Math.cos(degreesToRadians(buoy.lng)),
					bounds: L.latLngBounds([buoy.lat, buoy.lng], [buoy.lat, buoy.lng])
				});
			}
		}

		const clusters = [];

		for (const group of passGroups.values()) {
			if (group.buoys.length === 1) {
				singleBuoys.push(group.buoys[0]);
				continue;
			}

			const maxHeight = group.buoys.reduce(
				(max, buoy) => {
					const height = buoy.last_reading?.significient_height;
					if (height === null || height === undefined || !Number.isFinite(height)) return max;
					return max === null ? height : Math.max(max, height);
				},
				null
			);

			const centerLat = group.sumLat / group.buoys.length;
			const centerLng = circularMeanLongitude(group.lngSinSum, group.lngCosSum);
			const position = getClusterRepresentativePosition(group.buoys, centerLat, centerLng);

			clusters.push({
				id: group.id,
				buoys: group.buoys,
				lat: position.lat,
				lng: position.lng,
				bounds: group.bounds,
				realCount: 0,
				satelliteCount: group.buoys.length,
				maxHeight,
				passId: group.passId,
				passLabel: group.passLabel
			});
		}

		return { singleBuoys, clusters };
	}

	function shouldClusterSatellitePasses() {
		return map.getZoom() < SATELLITE_PASS_CLUSTER_MAX_ZOOM;
	}

	function getSatellitePassClusterForBuoy(buoy, allowFuzzyMatch = true) {
		if (buoy.virtual !== true) return null;
		const directPassId = coalesceNonEmptyString(buoy.pass_id, buoy.satellite_pass_id);

		if (directPassId) {
			return {
				id: directPassId,
				label: coalesceNonEmptyString(buoy.pass_name, directPassId, buoy.pass_platform) || directPassId
			};
		}

		if (!allowFuzzyMatch) return null;
		const matchedPass = findMatchingSatellitePass(buoy);
		if (!matchedPass) return null;

		return {
			id: matchedPass.satellitePassId || matchedPass.externalId || matchedPass.id,
			label: matchedPass.name || matchedPass.satellitePassId || matchedPass.externalId || matchedPass.id
		};
	}

	function findMatchingSatellitePass(buoy) {
		if (!satellitePasses.length) return null;
		const readingTimestamp = parseReadingTimestamp(buoy.last_reading?.time || buoy.last_reading_time);
		let best = null;

		for (const satellitePass of satellitePasses) {
			const bounds = normalizedBounds(satellitePass.bounds);
			if (!bounds) continue;
			if (!isPointInsideBounds(buoy.lat, buoy.lng, bounds)) continue;
			const timeScore = getSatellitePassTimeScore(satellitePass, readingTimestamp);
			if (timeScore === null) continue;
			const areaScore = bounds.latSpan * bounds.lngSpan * 0.001;
			const centerScore = Math.abs(buoy.lat - bounds.centerLat) / Math.max(bounds.latSpan, 0.1) + Math.abs(buoy.lng - bounds.centerLng) / Math.max(bounds.lngSpan, 0.1);
			const score = timeScore + areaScore + centerScore;

			if (!best || score < best.score) {
				best = { pass: satellitePass, score };
			}
		}

		return best?.pass ?? null;
	}

	function updateCountsFromLocalBuoys() {
		const satellite = buoys.filter(buoy => buoy.virtual === true).length;
		$$invalidate(36, totalBuoyCount = buoys.length);
		$$invalidate(38, satelliteBuoyCount = satellite);
		$$invalidate(37, realBuoyCount = Math.max(0, buoys.length - satellite));
	}

	function refreshAllIcons() {
		updateMarkers();
	}

	function handleDisplayModeChange() {
		refreshAllIcons();
	}

	function handleHeightClick(event) {
		event.preventDefault();
		$$invalidate(13, markerDisplayMode = 'height');
		handleDisplayModeChange();
	}

	function handlePeriodClick(event) {
		event.preventDefault();
		$$invalidate(13, markerDisplayMode = 'period');
		handleDisplayModeChange();
	}

	function handleEnergyClick(event) {
		event.preventDefault();
		$$invalidate(13, markerDisplayMode = 'energy');
		handleDisplayModeChange();
	}

	function handleNameClick(event) {
		event.preventDefault();
		$$invalidate(13, markerDisplayMode = 'name');
		handleDisplayModeChange();
	}

	function handleUnitChange() {
		refreshAllIcons();

		if (currentPopupBuoy) {
			const freshBuoy = buoys.find(b => b.id === currentPopupBuoy.id);
			if (freshBuoy) openBuoyPopup(freshBuoy);
		}
	}

	function handleMetersClick(event) {
		event.preventDefault();
		$$invalidate(14, heightUnit = 'meters');
		handleUnitChange();
	}

	function handleFeetClick(event) {
		event.preventDefault();
		$$invalidate(14, heightUnit = 'feet');
		handleUnitChange();
	}

	function clearMarkers() {
		popupChartAbort?.abort();
		popupChartAbort = null;
		openedPopup?.remove();
		for (const marker of markerMap.values()) map.removeLayer(marker);
		for (const marker of clusterMarkerMap.values()) map.removeLayer(marker);
		markerMap.clear();
		clusterMarkerMap.clear();
		clusterDataMap.clear();
		openedPopup = null;
		currentPopupBuoy = null;
	}

	function updateSummaryDirection() {
		if (!summaryHeaderEl) return;
		const rect = summaryHeaderEl.getBoundingClientRect();
		const spaceBelow = window.innerHeight - rect.bottom;
		const spaceAbove = rect.top;
		$$invalidate(6, summaryOpensUp = spaceBelow < SUMMARY_COMFORTABLE_HEIGHT && spaceAbove > spaceBelow);
	}

	async function refreshSummaryDirection() {
		await tick();
		updateSummaryDirection();
	}

	function handleSummaryWindowChange() {
		if (isSummaryExpanded) updateSummaryDirection();
	}

	async function handleSummaryToggle(event) {
		event.preventDefault();
		if (displayTotalBuoyCount === 0 && isLoadingSummary) return;
		$$invalidate(5, isSummaryExpanded = !isSummaryExpanded);

		if (isSummaryExpanded) {
			window.addEventListener('resize', handleSummaryWindowChange);
			await refreshSummaryDirection();
		} else {
			window.removeEventListener('resize', handleSummaryWindowChange);
			$$invalidate(8, areSatellitePassesVisible = false);
		}
	}

	function handleSatelliteSummaryPress(event) {
		event.preventDefault();
		if (displaySatelliteBuoyCount === 0) return;
		const nextVisible = !areSatellitePassesVisible;
		$$invalidate(8, areSatellitePassesVisible = nextVisible);

		if (nextVisible) {
			void loadSatellitePasses(false);
		}

		void refreshSummaryDirection();
	}

	function handleToggleSatelliteVisibility(event) {
		event.preventDefault();
		event.stopPropagation();
		setShowSatelliteBuoysOnMap(!showSatelliteBuoys);
	}

	function handleSatellitePassGroupToggle(key) {
		$$invalidate(10, expandedSatellitePassGroups = {
			...expandedSatellitePassGroups,
			[key]: !expandedSatellitePassGroups[key]
		});

		void refreshSummaryDirection();
	}

	async function loadSatellitePasses(force = false) {
		if (!force && (hasLoadedSatellitePasses || isLoadingSatellitePasses)) return;
		satellitePassesFetchController?.abort();
		const controller = new AbortController();
		satellitePassesFetchController = controller;
		$$invalidate(11, isLoadingSatellitePasses = true);
		$$invalidate(12, satellitePassesError = null);

		try {
			$$invalidate(0, satellitePasses = await fetchSatellitePasses(controller.signal));
			hasLoadedSatellitePasses = true;
			updateMarkers();
		} catch(error) {
			if (error instanceof DOMException && error.name === 'AbortError') return;
			console.error('Failed to load satellite passes:', error);

			$$invalidate(12, satellitePassesError = error instanceof Error
			? error.message
			: t.satellitePassesError);
		} finally {
			if (satellitePassesFetchController === controller) {
				$$invalidate(11, isLoadingSatellitePasses = false);
			}
		}
	}

	async function ensureSatellitePassesForClustering(visibleBuoys, signal) {
		if (hasLoadedSatellitePasses || isLoadingSatellitePasses) return;
		if (!shouldClusterSatellitePasses()) return;
		if (!visibleBuoys.some(buoy => buoy.virtual === true)) return;

		try {
			$$invalidate(0, satellitePasses = await fetchSatellitePasses(signal));
			hasLoadedSatellitePasses = true;
		} catch(error) {
			if (error instanceof DOMException && error.name === 'AbortError') throw error;
			console.warn('Failed to load satellite passes for clustering:', error);
		}
	}

	async function fetchSatellitePasses(signal) {
		const json = await fetchJson('/buoys/satellite_passes', { limit: 100 }, signal);
		return (json.data?.satellite_passes ?? []).map(normalizeSatellitePass);
	}

	function handleSatellitePassPress(satellitePass) {
		const bounds = normalizedBounds(satellitePass.bounds);
		if (!bounds) return;

		if (isWorldScalePassBounds(bounds)) {
			map.flyTo([bounds.centerLat, bounds.centerLng], WORLD_SCALE_PASS_ZOOM, { duration: 0.9 });
			return;
		}

		map.fitBounds([[bounds.south, bounds.west], [bounds.north, bounds.east]], { padding: [40, 40], maxZoom: 8 });
	}

	function formatSatellitePassLabel(satellitePass) {
		const index = satellitePasses.findIndex(pass => pass.id === satellitePass.id);
		return satellitePass.name || formatCountTemplate(t.satellitePassFallback, index + 1);
	}

	function formatDurationTemplate(template, durationMs) {
		return template.replace(/\{\{\s*duration\s*\}\}/g, formatDurationShort(durationMs)).replace(/\{\s*duration\s*\}/g, formatDurationShort(durationMs));
	}

	function formatDurationShort(durationMs) {
		const totalMinutes = Math.max(1, Math.round(durationMs / 60_000));
		const hours = Math.floor(totalMinutes / 60);
		const minutes = totalMinutes % 60;
		if (hours <= 0) return `${minutes}${t.minutes}`;
		if (minutes === 0) return `${hours}${t.hours}`;
		return `${hours}${t.hours} ${minutes}${t.minutes}`;
	}

	function markerLabelForBuoy(buoy) {
		if (markerDisplayMode === 'name') {
			const name = buoy.name?.trim();
			return name ? name : null;
		}

		if (markerDisplayMode === 'period') {
			const period = buoy.last_reading?.period;

			return period !== null && period !== undefined
			? `${period.toFixed(1)}s`
			: '—';
		}

		if (markerDisplayMode === 'energy') {
			return formatEnergyShort(getReadingEnergy(buoy.last_reading));
		}

		return formatHeightShort(buoy.last_reading?.significient_height, buoy.last_reading?.unit);
	}

	function markerDirectionArrowHtml(buoy) {
		if (markerDisplayMode === 'name') return '';
		const swellFrom = buoy.last_reading?.direction;
		if (swellFrom === null || swellFrom === undefined || !Number.isFinite(swellFrom)) return '';
		const rotation = (swellFrom % 360 + 360) % 360;
		return `<div class="iconfont buoy-marker__arrow" style="transform: rotate(${rotation}deg); -webkit-transform: rotate(${rotation}deg);" aria-hidden="true">"</div>`;
	}

	function createIcon(buoy) {
		const color = markerColorForHeight(buoy.last_reading?.significient_height);
		const displayLabel = markerLabelForBuoy(buoy);
		const directionArrowHtml = markerDirectionArrowHtml(buoy);
		const zoom = map.getZoom();
		const readingTime = buoy.last_reading?.time ?? '';
		const showRing = zoom >= FRESHNESS_RING_MIN_ZOOM;

		const ringHtml = showRing
		? freshnessRingHtmlForReading(readingTime, zoom)
		: '';

		const labelHtml = displayLabel
		? `<div class="buoy-marker__label" style="background-color:${color};"><span class="buoy-marker__label-inner">${directionArrowHtml}<span class="buoy-marker__text">${escapeHtml(displayLabel)}</span></span></div>`
		: '';

		const coreSize = showRing ? freshnessRingDisplaySize(zoom) : 14;
		const anchorY = showRing ? coreSize / 2 : 7;
		const labelExtraWidth = directionArrowHtml ? 14 : 0;

		const width = Math.max(coreSize, displayLabel
		? Math.min(140, displayLabel.length * 6.5 + 16 + labelExtraWidth)
		: coreSize);

		const height = coreSize + (displayLabel ? 14 : 0);

		const stackClass = showRing
		? 'buoy-marker__stack buoy-marker__stack--ring'
		: 'buoy-marker__stack';

		return L.divIcon({
			className: 'buoy-marker',
			html: `<div class="${stackClass}">
                <div class="buoy-marker__core" style="width:${coreSize}px;height:${coreSize}px;">
                    ${ringHtml}
                    <div class="buoy-marker__dot" style="background-color:${color};"></div>
                </div>
                ${labelHtml}
            </div>`,
			iconSize: [width, height],
			iconAnchor: [width / 2, anchorY]
		});
	}

	function createMarker(buoy) {
		const marker = new L.Marker([buoy.lat, buoy.lng], { icon: createIcon(buoy) }).addTo(map);
		const buoyId = buoy.id;

		marker.on('click', () => {
			const latestBuoy = buoys.find(b => b.id === buoyId);
			if (latestBuoy) openBuoyPopup(latestBuoy);
		});

		return marker;
	}

	function createClusterIcon(cluster) {
		const count = cluster.buoys.length;
		const size = count >= 1000 ? 50 : count >= 100 ? 44 : 38;
		const fontSize = Math.round(size * 0.34);

		return L.divIcon({
			className: 'buoy-cluster',
			html: `<div class="buoy-cluster__bubble" style="width:${size}px; height:${size}px; font-size:${fontSize}px;" title="${escapeHtml(formatClusterTitle(cluster))}">
                <span class="buoy-cluster__count">${formatCompactNumber(count)}</span>
            </div>`,
			iconSize: [size, size],
			iconAnchor: [size / 2, size / 2]
		});
	}

	function createClusterMarker(cluster) {
		const marker = new L.Marker([cluster.lat, cluster.lng],
		{
				icon: createClusterIcon(cluster),
				riseOnHover: true
			}).addTo(map);

		marker.setZIndexOffset(200);

		marker.on('click', () => {
			const latestCluster = clusterDataMap.get(cluster.id) ?? cluster;
			handleClusterClick(latestCluster);
		});

		return marker;
	}

	function handleClusterClick(cluster) {
		map.fitBounds(cluster.bounds, {
			padding: [60, 60],
			maxZoom: SATELLITE_PASS_CLUSTER_MAX_ZOOM + 4
		});
	}

	function formatClusterTitle(cluster) {
		const total = formatCountTemplate(
			cluster.buoys.length === 1
			? t.buoysLiveSingular
			: t.buoysLivePlural,
			cluster.buoys.length
		);

		const passLabel = cluster.passLabel
		? `${t.satellitePassName} ${cluster.passLabel}`
		: t.satellitePassName;

		return `${passLabel} · ${total} · ${t.satelliteBuoys}: ${cluster.satelliteCount}`;
	}

	function openBuoyPopup(buoy) {
		popupChartAbort?.abort();
		popupChartAbort = null;
		openedPopup?.remove();
		popupChartAbort = new AbortController();
		const chartSignal = popupChartAbort.signal;
		const content = buildBuoyPopupContent(buoy);

		if (!isMobilePopupViewport()) {
			void populateBuoyPopupChart(content, buoy, chartSignal);
		}

		const popup = new L.Popup({
				autoPanPaddingTopLeft: [16, 72],
				autoPanPaddingBottomRight: [16, 160],
				className: 'buoy-leaflet-popup',
				closeButton: false
			}).setLatLng([buoy.lat, buoy.lng]).setContent(content).openOn(map);

		const closeButton = content.querySelector('[data-buoy-popup-close]');

		closeButton?.addEventListener('click', event => {
			event.preventDefault();
			event.stopPropagation();
			map.closePopup(popup);
		});

		popup.on('remove', () => {
			if (openedPopup !== popup) return;
			popupChartAbort?.abort();
			popupChartAbort = null;
			openedPopup = null;
			currentPopupBuoy = null;
		});

		openedPopup = popup;
		currentPopupBuoy = buoy;
	}

	function buildBuoyPopupContent(buoy) {
		const wrapper = document.createElement('div');
		wrapper.className = 'buoy-popup';
		wrapper.dataset.chartRange = '24';
		wrapper.dataset.forecastModel = 'ecmwfWaves';
		const lastReading = buoy.last_reading;
		const readingTime = lastReading?.time || buoy.last_reading_time;
		const relativeTime = formatRelativeTime(readingTime);
		const absoluteTime = formatAbsoluteTime(readingTime, buoy.timezone);
		const color = markerColorForHeight(lastReading?.significient_height);
		const isSatelliteBuoy = buoy.virtual === true;

		const alignWindyLabel = isSatelliteBuoy
		? t.alignSatelliteWindyTimeline
		: t.alignWindyTimeline;

		const alignWindyTitle = isSatelliteBuoy
		? t.alignSatelliteWindyTimelineTitle
		: t.alignWindyTimelineTitle;

		const alignWindyDone = isSatelliteBuoy
		? t.alignSatelliteWindyTimelineDone
		: t.alignWindyTimelineDone;

		const chartPanelTitle = isSatelliteBuoy
		? t.satelliteChartPanelToggle
		: t.chartPanelToggle;

		const observationLegend = isSatelliteBuoy
		? t.legendSatelliteObservation
		: t.legendBuoySig;

		const maximumLegend = isSatelliteBuoy
		? t.legendSatelliteMaximum
		: t.legendBuoyMax;

		const rangeHours = [6, 12, 24, 48, 168];

		const rangeBtns = rangeHours.map(h => {
			const active = h === 24 ? ' buoy-popup__range-pill--active' : '';
			const lab = h === 168 ? t.timeRange7d : `${h}${t.timeRangeH}`;
			return `<button type="button" class="buoy-popup__range-pill${active}" data-hours="${h}">${lab}</button>`;
		}).join('');

		const showIconEu = isIconEuWavesCoverage(buoy.lat, buoy.lng);

		const forecastModelOptionsHtml = `
                                <option value="ecmwfWaves">${t.forecastModelEcmwf}</option>
                                <option value="gfsWaves">${t.forecastModelGfs}</option>
                                ${showIconEu
		? `<option value="iconEuWaves">${t.forecastModelIcon}</option>`
		: ''}
        `;

		const satelliteObservationHtml = isSatelliteBuoy
		? `
            <div class="buoy-popup__satellite-notice">
                <div class="buoy-popup__satellite-icon" aria-hidden="true">SAT</div>
                <div class="buoy-popup__satellite-copy">
                    <div class="buoy-popup__satellite-title">${escapeHtml(t.satelliteObservation)}</div>
                    <div class="buoy-popup__satellite-description">${escapeHtml(t.satelliteObservationDescription)}</div>
                </div>
            </div>
        `
		: '';

		wrapper.innerHTML = `
            <div class="buoy-popup__header" style="background-color: ${color};">
                <div class="buoy-popup__header-main">
                    <div class="buoy-popup__title">${escapeHtml(buoy.name)}</div>
                    <div class="buoy-popup__time" data-relative="${relativeTime}" data-absolute="${absoluteTime}" style="cursor: pointer;" title="Click to toggle">${relativeTime}</div>
                </div>
                <button type="button" class="buoy-popup__close" data-buoy-popup-close aria-label="Close">
                    <svg class="buoy-popup__close-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
                        <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" />
                    </svg>
                </button>
            </div>

            ${satelliteObservationHtml}

            ${readingTime
		? `
                <div class="buoy-popup__timeline-sync">
                    <button
                        type="button"
                        class="buoy-popup__timeline-sync-button"
                        data-sync-windy-time
                        data-sync-label="${escapeHtml(alignWindyLabel)}"
                        data-sync-done="${escapeHtml(alignWindyDone)}"
                        title="${escapeHtml(alignWindyTitle)}"
                    >
                        ${escapeHtml(alignWindyLabel)}
                    </button>
                    <p class="buoy-popup__timeline-sync-error" data-sync-windy-error role="alert" hidden></p>
                </div>
            `
		: ''}

            <div class="buoy-popup__stats"></div>

            <div class="buoy-popup__chart-panel">
                <button type="button" class="buoy-popup__chart-panel-toggle" aria-expanded="false" aria-controls="buoy-chart-panel-${buoy.id}">
                    <span class="buoy-popup__chart-panel-title">${chartPanelTitle}</span>
                    <span class="buoy-popup__chart-panel-chevron" aria-hidden="true"></span>
                </button>
                <div id="buoy-chart-panel-${buoy.id}" class="buoy-popup__chart-panel-inner" hidden>
            <div class="buoy-popup__chart buoy-popup__chart--app">
                <div class="buoy-popup__chart-head">
                    <div class="buoy-popup__forecast-heading">
                        <span class="buoy-popup__forecast-waves-label">${t.forecastWavesShort}</span>
                        <div class="buoy-popup__forecast-model-wrap">
                            <select id="buoy-forecast-model-${buoy.id}" class="buoy-popup__forecast-model" aria-label="${t.forecastModelAria}" title="${t.forecastModelAria}">
                                ${forecastModelOptionsHtml}
                            </select>
                        </div>
                    </div>
                    <div class="buoy-popup__range" role="group" aria-label="Time range">${rangeBtns}</div>
                </div>
                ${isSatelliteBuoy
		? '<div class="buoy-popup__satellite-latency" data-satellite-latency></div>'
		: ''}
                <div class="buoy-popup__chart-wrap">
                    <div class="buoy-popup__chart-body buoy-popup__chart-body--loading">${t.forecastLoading}</div>
                </div>
                <div class="buoy-popup__legend">
                    <span class="buoy-popup__legend-row"><span class="buoy-popup__legend-line ${isSatelliteBuoy
		? 'buoy-popup__legend-line--sat'
		: 'buoy-popup__legend-line--sig'}"></span>${observationLegend}</span>
                    <span class="buoy-popup__legend-row"><span class="buoy-popup__legend-line ${isSatelliteBuoy
		? 'buoy-popup__legend-line--sat-max'
		: 'buoy-popup__legend-line--max'}"></span>${maximumLegend}</span>
                    <span class="buoy-popup__legend-row"><span class="buoy-popup__legend-line buoy-popup__legend-line--fc"></span>${t.legendForecast}</span>
                </div>
            </div>
                </div>
            </div>
        `;

		const titleElement = wrapper.querySelector('.buoy-popup__title');
		if (titleElement) wireTruncatedTextTooltip(titleElement, buoy.name);
		const timeElement = wrapper.querySelector('.buoy-popup__time');
		let showingRelative = true;

		timeElement.addEventListener('click', () => {
			showingRelative = !showingRelative;
			timeElement.textContent = showingRelative ? relativeTime : absoluteTime;
		});

		const stats = wrapper.querySelector('.buoy-popup__stats');
		const rowTop = createStatsRow();
		rowTop.appendChild(createStat(t.height, formatHeight(lastReading?.significient_height, lastReading?.unit)));
		rowTop.appendChild(createStat(t.hmax, formatHeight(lastReading?.maximum_height, lastReading?.unit)));
		stats.appendChild(rowTop);
		const rowMiddle = createStatsRow();
		rowMiddle.appendChild(createStat(t.period, formatPeriod(lastReading?.period)));
		rowMiddle.appendChild(createStat(t.energy, formatEnergy(getReadingEnergy(lastReading))));
		stats.appendChild(rowMiddle);
		const rowDirection = createStatsRow(true);
		rowDirection.appendChild(createDirectionCompassStat(lastReading?.direction, color, lastReading?.period));
		stats.appendChild(rowDirection);
		const footer = document.createElement('div');
		footer.className = 'buoy-popup__footer';
		const buoyPathId = buoy.slug || String(buoy.id);

		footer.innerHTML = `
            <a href="https://labouee.app/buoy/${buoyPathId}" target="_blank" rel="noreferrer noopener" class="buoy-popup__link">
                ${t.viewAllReadings} ${buoy.name}
            </a>
            ${getPoweredByHtml(currentLocale)}
        `;

		wrapper.appendChild(footer);
		wireWindyTimelineSync(wrapper, readingTime);
		wireChartPanelToggle(wrapper);
		wireForecastModelSelect(wrapper, buoy);
		wireChartRangePills(wrapper);
		return wrapper;
	}

	function getWindyCalendar() {
		try {
			const windyStore = store;
			const calendar = windyStore.get('calendar');

			return calendar && typeof calendar === 'object'
			? calendar
			: null;
		} catch {
			return null;
		}
	}

	function formatWindyTimelineTimestamp(timestamp) {
		try {
			return new Intl.DateTimeFormat(localeForIntl(),
			{
					month: 'short',
					day: 'numeric',
					hour: '2-digit',
					minute: '2-digit'
				}).format(new Date(timestamp));
		} catch {
			return new Date(timestamp).toLocaleString();
		}
	}

	function formatWindyTimelineUnavailableMessage(earliestAvailable) {
		if (earliestAvailable === null) return t.alignWindyTimelineUnavailableFallback;
		return t.alignWindyTimelineUnavailable.replace('{time}', formatWindyTimelineTimestamp(earliestAvailable));
	}

	function timestampDebugInfo(timestamp) {
		if (timestamp === null) return null;

		return {
			raw: timestamp,
			iso: new Date(timestamp).toISOString(),
			formatted: formatWindyTimelineTimestamp(timestamp)
		};
	}

	function inspectWindyCalendarForDebug() {
		const windyStore = store;
		const calendar = getWindyCalendar();
		const playhead = getCurrentWindyTimestamp();
		const historicalRange = getWindyHistoricalForecastRange();

		const probeTimes = [
			{ label: 'playhead', ts: playhead },
			{
				label: '6h before playhead',
				ts: playhead - 6 * 3600_000
			},
			{
				label: '24h before playhead',
				ts: playhead - 24 * 3600_000
			},
			{
				label: '7d before playhead',
				ts: playhead - 7 * 24 * 3600_000
			}
		];

		const boundTsProbes = (calendar?.boundTs)
		? probeTimes.map(({ label, ts }) => {
				const bounded = calendar.boundTs(ts);
				const snapToleranceMs = getWindyTimelineSnapToleranceMs();

				return {
					label,
					in: new Date(ts).toISOString(),
					out: new Date(bounded).toISOString(),
					deltaHours: Math.round((bounded - ts) / 3600_000 * 100) / 100,
					onHistoricalGrid: Math.abs(bounded - ts) <= snapToleranceMs
				};
			})
		: null;

		const calendarFields = calendar
		? Object.fromEntries(Object.keys(calendar).map(key => {
				const value = calendar[key];

				if (typeof value === 'function') {
					return [key, `[Function ${value.name || 'anonymous'}]`];
				}

				if (typeof value === 'number' && Number.isFinite(value) && value > 1e11) {
					return [
						key,
						{
							raw: value,
							iso: new Date(value).toISOString()
						}
					];
				}

				if (value instanceof Date) {
					return [
						key,
						{
							raw: value.getTime(),
							iso: value.toISOString()
						}
					];
				}

				return [key, value];
			}))
		: null;

		const timestamp = windyStore.get('timestamp');

		return {
			overlay: windyStore.get('overlay'),
			product: windyStore.get('product'),
			timestamp: typeof timestamp === 'number'
			? timestampDebugInfo(timestamp)
			: timestamp,
			historicalForecast: {
				earliest: timestampDebugInfo(historicalRange.earliest),
				latest: timestampDebugInfo(historicalRange.latest)
			},
			calendar,
			calendarKeys: calendar ? Object.keys(calendar) : null,
			calendarFields,
			boundTsType: typeof calendar?.boundTs,
			boundTsSource: calendar?.boundTs?.toString?.(),
			boundTsProbes,
			stepMs: getWindyCalendarStepMs(),
			snapToleranceMs: getWindyTimelineSnapToleranceMs()
		};
	}

	function getWindyCalendarBoundTimestamp(timestamp) {
		try {
			const calendar = getWindyCalendar();
			const boundedTimestamp = calendar?.boundTs?.(timestamp);

			return typeof boundedTimestamp === 'number' && Number.isFinite(boundedTimestamp)
			? boundedTimestamp
			: timestamp;
		} catch(error) {
			console.warn('Unable to read Windy calendar bounds', error);
			return timestamp;
		}
	}

	function getWindyCalendarStepMs() {
		const calendar = getWindyCalendar();
		const rawStep = calendar?.stepMs ?? calendar?.step ?? calendar?.interval;

		if (typeof rawStep === 'number' && Number.isFinite(rawStep) && rawStep > 0) {
			return rawStep < 1000 ? rawStep * 1000 : rawStep;
		}

		return 60 * 60_000;
	}

	function getWindyTimelineSnapToleranceMs() {
		const stepMs = getWindyCalendarStepMs();
		return Math.max(stepMs / 2, 15 * 60_000);
	}

	function getEarliestHistoricalForecastTimestamp() {
		const calendar = getWindyCalendar();
		if (!calendar?.boundTs) return null;
		const stepMs = getWindyCalendarStepMs();
		const snapToleranceMs = getWindyTimelineSnapToleranceMs();
		const playhead = getCurrentWindyTimestamp();
		const calendarMin = getWindyTimelineEdgeTimestamp('min');
		const calendarHours = calendar.calendarHours;

		const searchSpanMs = typeof calendarHours === 'number' && calendarHours > 0
		? calendarHours * stepMs
		: 15 * 24 * 60 * 60_000;

		const searchStart = calendarMin ?? playhead - searchSpanMs;
		let earliest = null;

		for (let ts = playhead; ts >= searchStart; ts -= stepMs) {
			const bounded = calendar.boundTs(ts);

			if (Math.abs(bounded - ts) <= snapToleranceMs) {
				earliest = ts;
				continue;
			}

			if (earliest !== null) break;
		}

		return earliest;
	}

	function getLatestForecastTimestamp() {
		return getWindyTimelineEdgeTimestamp('max');
	}

	function getWindyHistoricalForecastRange() {
		return {
			earliest: getEarliestHistoricalForecastTimestamp(),
			latest: getLatestForecastTimestamp()
		};
	}

	function getWindyTimelineEdgeTimestamp(direction) {
		const calendar = getWindyCalendar();
		if (!calendar) return null;

		if (direction === 'min') {
			const fromMidnight = calendarTimestampFromValue(calendar.midnight);
			if (fromMidnight !== null) return fromMidnight;
			const fromStart = calendarTimestampFromValue(calendar.start);
			if (fromStart !== null) return fromStart;
			const directMin = calendar.minTs ?? calendar.from;

			if (typeof directMin === 'number' && Number.isFinite(directMin)) {
				return directMin < 1e12 ? directMin * 1000 : directMin;
			}
		} else {
			const fromEnd = calendarTimestampFromValue(calendar.end);
			if (fromEnd !== null) return fromEnd;
			const directMax = calendar.maxTs ?? calendar.to;

			if (typeof directMax === 'number' && Number.isFinite(directMax)) {
				return directMax < 1e12 ? directMax * 1000 : directMax;
			}
		}

		const probeTimestamp = direction === 'min'
		? Date.now() - 365 * 24 * 60 * 60_000
		: Date.now() + 365 * 24 * 60 * 60_000;

		const bounded = calendar.boundTs?.(probeTimestamp);

		return typeof bounded === 'number' && Number.isFinite(bounded)
		? bounded
		: null;
	}

	function isReadingTimeOnWindyTimeline(readingTimestamp) {
		const calendar = getWindyCalendar();
		if (!calendar?.boundTs) return true;
		const snapToleranceMs = getWindyTimelineSnapToleranceMs();
		const { earliest, latest } = getWindyHistoricalForecastRange();

		if (earliest !== null && readingTimestamp < earliest - snapToleranceMs) {
			return false;
		}

		if (latest !== null && readingTimestamp > latest + snapToleranceMs) {
			return false;
		}

		const boundedTimestamp = calendar.boundTs(readingTimestamp);
		return Math.abs(boundedTimestamp - readingTimestamp) <= snapToleranceMs;
	}

	function getCurrentWindyTimestamp() {
		try {
			const windyStore = store;
			const timestamp = windyStore.get('timestamp');

			return typeof timestamp === 'number' && Number.isFinite(timestamp)
			? timestamp
			: Date.now();
		} catch {
			return Date.now();
		}
	}

	function alignWindyTimelineToReading(readingTime) {
		const readingTimestamp = parseReadingTimestamp(readingTime);
		const { earliest } = getWindyHistoricalForecastRange();

		if (readingTimestamp === null) {
			return {
				ok: false,
				reason: 'invalid_reading',
				earliestAvailable: earliest
			};
		}

		if (!isReadingTimeOnWindyTimeline(readingTimestamp)) {
			return {
				ok: false,
				reason: 'not_on_timeline',
				earliestAvailable: earliest
			};
		}

		try {
			const windyStore = store;
			const targetTimestamp = getWindyCalendarBoundTimestamp(readingTimestamp);
			const currentTimestamp = windyStore.get('timestamp');
			const didChange = windyStore.set('timestamp', targetTimestamp) === true;

			if (!didChange && currentTimestamp !== targetTimestamp) {
				return {
					ok: false,
					reason: 'not_on_timeline',
					earliestAvailable: earliest
				};
			}

			return { ok: true, targetTimestamp };
		} catch(error) {
			console.warn('Unable to align Windy timeline to buoy reading', error);

			return {
				ok: false,
				reason: 'not_on_timeline',
				earliestAvailable: earliest
			};
		}
	}

	function wireWindyTimelineSync(wrapper, readingTime) {
		const button = wrapper.querySelector('[data-sync-windy-time]');
		if (!button) return;

		button.addEventListener('click', event => {
			event.preventDefault();
			event.stopPropagation();
			const result = alignWindyTimelineToReading(readingTime);

			if (!result.ok) {
				if (result.reason === 'not_on_timeline') {
					showWindyTimelineSyncError(wrapper, formatWindyTimelineUnavailableMessage(result.earliestAvailable));
				}

				return;
			}

			clearWindyTimelineSyncError(wrapper);

			if (getBuoyChartCache(wrapper)) {
				rerenderBuoyChartFromCache(wrapper);
			} else {
				updateSatelliteLatencyInfo(wrapper, readingTime, result.targetTimestamp);
			}

			const originalText = button.dataset.syncLabel || button.textContent || t.alignWindyTimeline;
			button.textContent = button.dataset.syncDone || t.alignWindyTimelineDone;
			button.classList.add('buoy-popup__timeline-sync-button--done');

			window.setTimeout(
				() => {
					button.textContent = originalText;
					button.classList.remove('buoy-popup__timeline-sync-button--done');
				},
				1400
			);
		});
	}

	function localeForIntl() {
		const m = {
			en: 'en-GB',
			fr: 'fr-FR',
			de: 'de-DE',
			es: 'es-ES',
			it: 'it-IT'
		};

		return m[currentLocale] || 'en-GB';
	}

	function wireChartPanelToggle(wrapper) {
		const toggle = wrapper.querySelector('.buoy-popup__chart-panel-toggle');
		const inner = wrapper.querySelector('.buoy-popup__chart-panel-inner');
		const root = wrapper.querySelector('.buoy-popup__chart-panel');
		if (!toggle || !inner || !root) return;

		toggle.addEventListener('click', () => {
			const isOpen = !inner.hasAttribute('hidden');

			if (isOpen) {
				inner.setAttribute('hidden', '');
				toggle.setAttribute('aria-expanded', 'false');
				root.classList.remove('buoy-popup__chart-panel--open');
			} else {
				inner.removeAttribute('hidden');
				toggle.setAttribute('aria-expanded', 'true');
				root.classList.add('buoy-popup__chart-panel--open');

				requestAnimationFrame(() => {
					requestAnimationFrame(() => rerenderBuoyChartFromCache(wrapper));
				});
			}
		});
	}

	function wireForecastModelSelect(wrapper, buoy) {
		const sel = wrapper.querySelector('.buoy-popup__forecast-model');
		if (!sel) return;
		sel.value = parseWaveForecastModelId(wrapper.dataset.forecastModel);

		sel.addEventListener('change', () => {
			wrapper.dataset.forecastModel = sel.value;
			popupChartAbort?.abort();
			popupChartAbort = new AbortController();
			const bodyEl = wrapper.querySelector('.buoy-popup__chart-body');

			if (bodyEl) {
				bodyEl.className = 'buoy-popup__chart-body buoy-popup__chart-body--loading';
				bodyEl.textContent = t.forecastLoading;
				cleanupChartHover(bodyEl);
			}

			void populateBuoyPopupChart(wrapper, buoy, popupChartAbort.signal);
		});
	}

	function wireChartRangePills(wrapper) {
		wrapper.querySelectorAll('.buoy-popup__range-pill').forEach(btn => {
			btn.addEventListener('click', e => {
				e.preventDefault();
				const h = btn.dataset.hours;
				if (!h) return;

				wrapper.querySelectorAll('.buoy-popup__range-pill').forEach(b => {
					b.classList.toggle('buoy-popup__range-pill--active', b === btn);
				});

				wrapper.dataset.chartRange = h;
				rerenderBuoyChartFromCache(wrapper);
			});
		});
	}

	function rerenderBuoyChartFromCache(wrapper) {
		const bodyEl = wrapper.querySelector('.buoy-popup__chart-body');
		const cache = getBuoyChartCache(wrapper);
		if (!bodyEl) return;

		if (!cache?.forecastSamples?.length) {
			bodyEl.className = 'buoy-popup__chart-body buoy-popup__chart-body--empty';
			bodyEl.textContent = t.forecastUnavailable;
			cleanupChartHover(bodyEl);
			return;
		}

		const measured = bodyEl.clientWidth || (bodyEl.parentElement?.clientWidth ?? 0);
		const width = Math.max(260, Math.min(measured || 320, 360));
		bodyEl.className = 'buoy-popup__chart-body';
		cleanupChartHover(bodyEl);
		const windyTimestamp = getCurrentWindyTimestamp();
		const latestReadingTimestamp = parseReadingTimestamp(cache.latestReadingTime);
		const isSatellite = cache.isSatellite === true;
		const markers = [];
		const importantTimes = [];

		if (isSatellite && latestReadingTimestamp !== null) {
			markers.push({
				time: latestReadingTimestamp,
				label: t.satelliteChartObservationMarker,
				color: SATELLITE_AMBER
			});

			markers.push({
				time: windyTimestamp,
				label: t.satelliteChartWindyMarker,
				color: APP_PURPLE,
				dashed: true
			});

			importantTimes.push(latestReadingTimestamp, windyTimestamp);
		}

		updateSatelliteLatencyInfo(wrapper, cache.latestReadingTime, windyTimestamp);

		const result = renderForecastChartSvg({
			forecast: cache.forecastSamples,
			readings: cache.readings ?? [],
			heightUnit,
			width,
			height: 112,
			primaryColor: APP_PURPLE,
			lightColor: APP_PURPLE_LIGHT,
			observationColor: isSatellite ? SATELLITE_AMBER : APP_PURPLE,
			observationLightColor: isSatellite ? SATELLITE_AMBER_LIGHT : APP_PURPLE_LIGHT,
			timeRangeHours: parseChartRangeHours(wrapper),
			nowMs: isSatellite ? windyTimestamp : undefined,
			locale: localeForIntl(),
			snapshotMode: isSatellite,
			markers,
			importantTimes,
			showNowLine: !isSatellite
		});

		bodyEl.innerHTML = result.svg;
		const tooltip = document.createElement('div');
		tooltip.className = 'buoy-popup__chart-tooltip';
		tooltip.style.display = 'none';
		bodyEl.appendChild(tooltip);
		wireChartHover(bodyEl, result.ctx, tooltip, isSatellite);
	}

	function updateSatelliteLatencyInfo(wrapper, readingTime, windyTimestamp = getCurrentWindyTimestamp()) {
		const latencyEl = wrapper.querySelector('[data-satellite-latency]');
		if (!latencyEl) return;
		const readingTimestamp = parseReadingTimestamp(readingTime);

		if (readingTimestamp === null) {
			latencyEl.textContent = '';
			latencyEl.setAttribute('hidden', '');
			return;
		}

		const deltaMs = windyTimestamp - readingTimestamp;
		const absDeltaMs = Math.abs(deltaMs);
		const alignedThresholdMs = 5 * 60_000;
		const delayedThresholdMs = 2 * 60 * 60_000;
		const staleThresholdMs = 6 * 60 * 60_000;
		let modifier = 'normal';
		let text = '';

		if (absDeltaMs <= alignedThresholdMs) {
			modifier = 'aligned';
			text = t.satelliteLatencyAligned;
		} else if (deltaMs < 0) {
			modifier = 'ahead';
			text = formatDurationTemplate(t.satelliteLatencyAhead, absDeltaMs);
		} else if (deltaMs >= staleThresholdMs) {
			modifier = 'stale';
			text = formatDurationTemplate(t.satelliteLatencyStale, absDeltaMs);
		} else if (deltaMs >= delayedThresholdMs) {
			modifier = 'delayed';
			text = formatDurationTemplate(t.satelliteLatencyDelayed, absDeltaMs);
		} else {
			text = formatDurationTemplate(t.satelliteLatencyBehind, absDeltaMs);
		}

		latencyEl.removeAttribute('hidden');
		latencyEl.className = `buoy-popup__satellite-latency buoy-popup__satellite-latency--${modifier}`;
		latencyEl.textContent = text;
	}

	function rerenderOpenedSatelliteChart() {
		const content = openedPopup?.getContent();
		if (!(content instanceof HTMLElement)) return;
		const cache = getBuoyChartCache(content);
		if (cache?.isSatellite !== true) return;
		const chartInner = content.querySelector('.buoy-popup__chart-panel-inner');
		if (chartInner?.hasAttribute('hidden')) return;
		rerenderBuoyChartFromCache(content);
	}

	function wireChartHover(bodyEl, ctx, tooltip, isSatelliteSnapshot = false) {
		cleanupChartHover(bodyEl);
		const svg = bodyEl.querySelector('svg');
		if (!svg) return;
		const hoverGroup = svg.querySelector('.buoy-chart-hover');
		const lineEl = hoverGroup?.querySelector('.buoy-chart-hover__line');
		const dotSig = hoverGroup?.querySelector('.buoy-chart-hover__dot--sig');
		const dotMax = hoverGroup?.querySelector('.buoy-chart-hover__dot--max');
		const dotFc = hoverGroup?.querySelector('.buoy-chart-hover__dot--fc');

		const update = clientX => {
			const rect = svg.getBoundingClientRect();
			if (rect.width === 0) return hide();
			const scale = ctx.geometry.W / rect.width;
			const pxInSvg = (clientX - rect.left) * scale;
			const minPx = ctx.geometry.padL;
			const maxPx = ctx.geometry.padL + ctx.geometry.innerW;
			const clampedPx = Math.max(minPx, Math.min(pxInSvg, maxPx));
			const tMs = chartPxToTime(ctx.geometry, clampedPx);
			const isPast = tMs <= ctx.geometry.nowMs;
			const snapshotTime = ctx.sigPts[0]?.t ?? ctx.maxPts[0]?.t ?? null;
			const snapshotToleranceMs = Math.max((ctx.geometry.xMax - ctx.geometry.xMin) * 0.025, 30 * 60_000);
			const showSnapshot = !isSatelliteSnapshot || snapshotTime === null || Math.abs(tMs - snapshotTime) <= snapshotToleranceMs;

			const sigY = isSatelliteSnapshot
			? showSnapshot ? ctx.sigPts[0]?.y ?? null : null
			: isPast ? interpolateSeriesAt(ctx.sigPts, tMs) : null;

			const maxY = isSatelliteSnapshot
			? showSnapshot ? ctx.maxPts[0]?.y ?? null : null
			: isPast ? interpolateSeriesAt(ctx.maxPts, tMs) : null;

			const fcY = interpolateSeriesAt(ctx.fcPts, tMs);

			const reading = isSatelliteSnapshot
			? showSnapshot ? ctx.readings[0] ?? null : null
			: isPast ? nearestReadingAtTime(ctx.readings, tMs) : null;

			const buoyDir = reading?.direction;
			const fcSample = nearestForecastAtTime(ctx.forecast, tMs);
			const fcDir = fcSample?.direction;

			if (hoverGroup && lineEl) {
				hoverGroup.style.display = '';
				const x = clampedPx.toFixed(1);
				lineEl.setAttribute('x1', x);
				lineEl.setAttribute('x2', x);
				positionDot(dotSig, clampedPx, sigY, ctx);
				positionDot(dotMax, clampedPx, maxY, ctx);
				positionDot(dotFc, clampedPx, fcY, ctx);
			}

			tooltip.innerHTML = renderTooltipHtml(tMs, sigY, maxY, buoyDir, fcY, fcDir, isSatelliteSnapshot);
			tooltip.style.display = '';
			positionTooltipNearX(bodyEl, tooltip, clientX);
		};

		function positionTooltipNearX(bodyEl, tooltip, clientX) {
			const bodyRect = bodyEl.getBoundingClientRect();
			const cursorXInBody = clientX - bodyRect.left;
			const tooltipW = tooltip.offsetWidth;
			const bodyW = bodyEl.clientWidth;
			let left = cursorXInBody - tooltipW / 2;
			const PAD = 4;
			if (left < PAD) left = PAD;
			if (left + tooltipW > bodyW - PAD) left = bodyW - tooltipW - PAD;
			tooltip.style.left = `${left}px`;
			const coarse = typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;
			tooltip.classList.toggle('buoy-popup__chart-tooltip--coarse', coarse);

			tooltip.style.top = coarse
			? `${Math.min(bodyEl.clientHeight * 0.08, 10)}px`
			: '2px';
		}

		const hide = () => {
			if (hoverGroup) hoverGroup.style.display = 'none';
			tooltip.style.display = 'none';
		};

		const onPointerMove = e => {
			update(e.clientX);
		};

		const onPointerDown = e => {
			update(e.clientX);
		};

		const onPointerLeave = e => {
			if (e.pointerType === 'mouse') hide();
		};

		const onDocPointerDown = e => {
			if (!bodyEl.contains(e.target)) hide();
		};

		bodyEl.style.touchAction = 'none';
		bodyEl.addEventListener('pointerdown', onPointerDown);
		bodyEl.addEventListener('pointermove', onPointerMove);
		bodyEl.addEventListener('pointerleave', onPointerLeave);
		document.addEventListener('pointerdown', onDocPointerDown, true);

		bodyEl.__buoyChartHoverCleanup = () => {
			bodyEl.removeEventListener('pointerdown', onPointerDown);
			bodyEl.removeEventListener('pointermove', onPointerMove);
			bodyEl.removeEventListener('pointerleave', onPointerLeave);
			document.removeEventListener('pointerdown', onDocPointerDown, true);
		};
	}

	function positionDot(dot, cxInSvg, y, ctx) {
		if (!dot) return;

		if (y == null || !Number.isFinite(y)) {
			dot.setAttribute('cx', '-10');
			dot.setAttribute('cy', '-10');
			return;
		}

		dot.setAttribute('cx', cxInSvg.toFixed(1));
		dot.setAttribute('cy', chartYToPx(ctx.geometry, y).toFixed(1));
	}

	function renderTooltipHtml(tMs, sigY, maxY, buoyDir, fcY, fcDir, isSatelliteSnapshot = false) {
		const time = new Date(tMs).toLocaleString(localeForIntl(), {
			month: '2-digit',
			day: '2-digit',
			hour: '2-digit',
			minute: '2-digit'
		});

		const fmtDir = d => d != null && Number.isFinite(d)
		? `${Math.round(d)}°`
		: '';

		const rows = [`<div class="buoy-popup__chart-tooltip-time">${escapeHtml(time)}</div>`];

		if (sigY != null || maxY != null) {
			const sig = sigY != null ? formatDisplayHeightShort(sigY) : '—';
			const mx = maxY != null ? formatDisplayHeightShort(maxY) : '—';
			const dir = fmtDir(buoyDir);
			const value = `${sig} / ${mx}${dir ? ` · ${dir}` : ''}`;

			const label = isSatelliteSnapshot
			? t.satelliteChartObservationMarker
			: t.summaryBuoyPrefix;

			rows.push(`<div class="buoy-popup__chart-tooltip-row buoy-popup__chart-tooltip-row--buoy"><span class="buoy-popup__chart-tooltip-swatch ${isSatelliteSnapshot
			? 'buoy-popup__chart-tooltip-swatch--sat'
			: 'buoy-popup__chart-tooltip-swatch--sig'}"></span><span class="buoy-popup__chart-tooltip-label">${escapeHtml(label)}</span><span class="buoy-popup__chart-tooltip-value">${escapeHtml(value)}</span></div>`);
		}

		if (fcY != null) {
			const h = formatDisplayHeightShort(fcY);
			const dir = fmtDir(fcDir);
			const value = `${h}${dir ? ` · ${dir}` : ''}`;
			rows.push(`<div class="buoy-popup__chart-tooltip-row buoy-popup__chart-tooltip-row--fc"><span class="buoy-popup__chart-tooltip-swatch buoy-popup__chart-tooltip-swatch--fc"></span><span class="buoy-popup__chart-tooltip-label">${escapeHtml(t.summaryForecastPrefix)}</span><span class="buoy-popup__chart-tooltip-value">${escapeHtml(value)}</span></div>`);
		}

		return rows.join('');
	}

	function createDirectionCompassStat(direction, accentColor, period) {
		const item = document.createElement('div');
		item.className = 'buoy-popup__stat buoy-popup__stat--direction-compass';
		item.appendChild(createCompassDial(direction, accentColor, period));
		const copy = document.createElement('div');
		copy.className = 'buoy-popup__direction-compass-copy';
		const labelDiv = document.createElement('div');
		labelDiv.className = 'buoy-popup__stat-label';
		labelDiv.textContent = t.direction;
		const valueDiv = document.createElement('div');
		valueDiv.className = 'buoy-popup__stat-value';
		valueDiv.textContent = formatDirection(direction);
		copy.appendChild(labelDiv);
		copy.appendChild(valueDiv);
		item.appendChild(copy);
		return item;
	}

	function formatHeight(value, unit) {
		if (value === null || value === undefined) return '—';
		let displayValue = value;
		let displayUnit = unit || 'm';

		if (heightUnit === 'feet' && displayUnit === 'm') {
			displayValue = convertToFeet(value);
			displayUnit = 'ft';
		}

		const suffix = ` ${displayUnit}`;
		const formatted = displayValue.toFixed(1);
		return `${formatted}${suffix}`;
	}

	function formatHeightShort(value, unit) {
		if (value === null || value === undefined) return '—';
		let displayValue = value;
		let displayUnit = unit || 'm';

		if (heightUnit === 'feet' && displayUnit === 'm') {
			displayValue = convertToFeet(value);
			displayUnit = 'ft';
		}

		const formatted = displayValue.toFixed(1);
		return `${formatted}${displayUnit}`;
	}

	function formatDisplayHeightShort(value) {
		if (value === null || value === undefined) return '—';
		const displayUnit = heightUnit === 'feet' ? 'ft' : 'm';
		return `${value.toFixed(1)}${displayUnit}`;
	}

	function formatPeriod(value) {
		if (value === null || value === undefined) return '—';
		return `${value.toFixed(1)} ${t.seconds}`;
	}

	function formatRelativeTime(time) {
		if (!time) return t.timeUnknown;
		const now = Date.now();
		const target = new Date(time).getTime();
		const diffMinutes = Math.round((now - target) / 60000);
		if (diffMinutes <= 1) return t.justNow;

		if (diffMinutes < 60) {
			if (t.ago === "il y a") {
				return `${diffMinutes} ${t.minAgo}`;
			}

			return `${diffMinutes} ${t.minAgo} ${t.ago}`;
		}

		const hours = Math.floor(diffMinutes / 60);
		const minutes = diffMinutes % 60;

		if (t.ago === "il y a") {
			return `${hours}${t.hours}${minutes ? ` ${minutes}${t.minutes}` : ''}`;
		}

		return `${hours}${t.hours}${minutes ? ` ${minutes}${t.minutes}` : ''} ${t.ago}`;
	}

	function formatAbsoluteTime(time, timezone) {
		if (!time) return t.timeUnknown;
		const date = new Date(time);
		const tz = timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

		try {
			const formatter = new Intl.DateTimeFormat(undefined,
			{
					timeZone: tz,
					month: 'short',
					day: 'numeric',
					hour: '2-digit',
					minute: '2-digit'
				});

			return formatter.format(date);
		} catch {
			return date.toLocaleString(undefined, {
				month: 'short',
				day: 'numeric',
				hour: '2-digit',
				minute: '2-digit'
			});
		}
	}

	async function fetchRecentReadings(buoy, signal) {
		const endDate = new Date();
		const startDate = new Date(endDate.getTime() - 168 * 60 * 60 * 1000);

		try {
			const json = await fetchJson(
				`/buoys/${encodeURIComponent(String(buoy.id))}/readings`,
				{
					start_date: startDate.toISOString(),
					end_date: endDate.toISOString(),
					order: 'asc',
					per_page: 100
				},
				signal
			);

			const list = json.data?.readings ?? json.readings;
			if (Array.isArray(list) && list.length) return list;
		} catch {
			
		}

		if (buoy.last_reading) return [buoy.last_reading];
		return [];
	}

	async function populateBuoyPopupChart(wrapper, buoy, signal) {
		const bodyEl = wrapper.querySelector('.buoy-popup__chart-body');
		if (!bodyEl) return;

		try {
			const model = parseWaveForecastModelId(wrapper.dataset.forecastModel);

			const [fcst, readings] = await Promise.all([
				fetchWaveForecast(buoy.lat, buoy.lng, model, signal),
				fetchRecentReadings(buoy, signal)
			]);

			if (signal.aborted) return;
			const samples = fcst?.samples ?? [];
			const latestReading = getLatestChartReading(buoy, readings);

			const chartReadings = buoy.virtual === true
			? latestReading ? [latestReading] : []
			: readings;

			setBuoyChartCache(wrapper, {
				forecastSamples: samples,
				readings: chartReadings,
				isSatellite: buoy.virtual === true,
				latestReadingTime: latestReading?.time || buoy.last_reading_time
			});

			if (!samples.length) {
				bodyEl.className = 'buoy-popup__chart-body buoy-popup__chart-body--empty';
				bodyEl.textContent = t.forecastUnavailable;
				return;
			}

			rerenderBuoyChartFromCache(wrapper);
		} catch(e) {
			if (signal.aborted || e instanceof DOMException && e.name === 'AbortError') return;
			bodyEl.className = 'buoy-popup__chart-body buoy-popup__chart-body--empty';
			bodyEl.textContent = t.forecastUnavailable;
		}
	}

	function button1_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			summaryHeaderEl = $$value;
			$$invalidate(7, summaryHeaderEl);
		});
	}

	const keydown_handler = event => {
		if (displaySatelliteBuoyCount === 0) return;

		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			handleSatelliteSummaryPress(event);
		}
	};

	const click_handler = group => handleSatellitePassGroupToggle(group.key);
	const click_handler_1 = satellitePass => handleSatellitePassPress(satellitePass);

	$$self.$$.update = () => {
		if ($$self.$$.dirty[1] & /*buoys*/ 4) {
			$$invalidate(39, localSatelliteBuoyCount = buoys.filter(buoy => buoy.virtual === true).length);
		}

		if ($$self.$$.dirty[1] & /*buoys, localSatelliteBuoyCount*/ 260) {
			$$invalidate(40, localRealBuoyCount = Math.max(0, buoys.length - localSatelliteBuoyCount));
		}

		if ($$self.$$.dirty[1] & /*totalBuoyCount, buoys*/ 36) {
			$$invalidate(3, displayTotalBuoyCount = totalBuoyCount ?? buoys.length);
		}

		if ($$self.$$.dirty[1] & /*realBuoyCount, localRealBuoyCount*/ 576) {
			$$invalidate(18, displayRealBuoyCount = realBuoyCount ?? localRealBuoyCount);
		}

		if ($$self.$$.dirty[1] & /*satelliteBuoyCount, localSatelliteBuoyCount*/ 384) {
			$$invalidate(15, displaySatelliteBuoyCount = satelliteBuoyCount ?? localSatelliteBuoyCount);
		}

		if ($$self.$$.dirty[1] & /*isLoadingBuoys, isLoadingGlobalCounts, totalBuoyCount*/ 56) {
			$$invalidate(2, isLoadingSummary = isLoadingBuoys || isLoadingGlobalCounts && totalBuoyCount === null);
		}

		if ($$self.$$.dirty[0] & /*satellitePasses*/ 1) {
			$$invalidate(17, satellitePassGroups = buildSatellitePassGroups(satellitePasses));
		}

		if ($$self.$$.dirty[0] & /*isLoadingSummary, displayTotalBuoyCount, t*/ 14) {
			$$invalidate(16, liveSummaryText = isLoadingSummary && displayTotalBuoyCount === 0
			? t.mapLoading
			: formatCountTemplate(
					displayTotalBuoyCount === 1
					? t.buoysLiveSingular
					: t.buoysLivePlural,
					displayTotalBuoyCount
				));
		}
	};

	return [
		satellitePasses,
		t,
		isLoadingSummary,
		displayTotalBuoyCount,
		isRefreshing,
		isSummaryExpanded,
		summaryOpensUp,
		summaryHeaderEl,
		areSatellitePassesVisible,
		showSatelliteBuoys,
		expandedSatellitePassGroups,
		isLoadingSatellitePasses,
		satellitePassesError,
		markerDisplayMode,
		heightUnit,
		displaySatelliteBuoyCount,
		liveSummaryText,
		satellitePassGroups,
		displayRealBuoyCount,
		handleRefresh,
		satellitePassGroupTitle,
		handleHeightClick,
		handlePeriodClick,
		handleEnergyClick,
		handleNameClick,
		handleMetersClick,
		handleFeetClick,
		handleSummaryToggle,
		handleSatelliteSummaryPress,
		handleToggleSatelliteVisibility,
		handleSatellitePassGroupToggle,
		handleSatellitePassPress,
		formatSatellitePassLabel,
		buoys,
		isLoadingBuoys,
		isLoadingGlobalCounts,
		totalBuoyCount,
		realBuoyCount,
		satelliteBuoyCount,
		localSatelliteBuoyCount,
		localRealBuoyCount,
		button1_binding,
		keydown_handler,
		click_handler,
		click_handler_1
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, {}, add_css, [-1, -1, -1, -1, -1]);
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
