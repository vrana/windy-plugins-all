const __pluginConfig =  {
  "name": "windy-plugin-windyvr-lsv-team",
  "version": "1.2.1",
  "icon": "⛵",
  "title": "WindyVR LSV Team",
  "description": "Compare six routes VR avec synthèse visuelle, ETA et zones de divergence ECMWF/GFS/ICON.",
  "author": "WindyVR LSV Team",
  "repository": "https://github.com/Ricou2956/windyvr-lsv-team",
  "desktopUI": "rhpane",
  "desktopWidth": 520,
  "mobileUI": "fullscreen",
  "routerPath": "/windyvr-lsv-team",
  "private": false,
  "built": 1790776548030,
  "builtReadable": "2026-09-30T13:55:48.030Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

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

function null_to_empty(value) {
	return value == null ? '' : value;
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
	{
		select.selectedIndex = -1; // no option should be selected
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
  name: 'windy-plugin-windyvr-lsv-team',
  version: '1.2.1',
  icon: '⛵',
  title: 'WindyVR LSV Team',
  description: 'Compare six routes VR avec synthèse visuelle, ETA et zones de divergence ECMWF/GFS/ICON.',
  author: 'WindyVR LSV Team',
  repository: 'https://github.com/Ricou2956/windyvr-lsv-team',
  desktopUI: 'rhpane',
  desktopWidth: 520,
  mobileUI: 'fullscreen',
  routerPath: '/windyvr-lsv-team',
  private: false,
};

function localTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
}

function formatLocalDateTime(value, timeZone = localTimeZone()) {
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return 'n/a';
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone,
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'shortOffset',
  }).format(date);
}

// SERMAR dates contain neither year nor zone. Defaults are explicit import assumptions.
function createSermarClock({ now = new Date(), year = null, utcOffsetMinutes = null } = {}) {
  if (year != null && (!Number.isInteger(year) || year < 100 || year > 9999)) throw new Error('Année SERMAR invalide.');
  if (utcOffsetMinutes != null && (!Number.isInteger(utcOffsetMinutes) || Math.abs(utcOffsetMinutes) > 840)) throw new Error('Décalage UTC SERMAR invalide.');
  let activeYear = year, previousParts = null, anchor = null;
  const meta = {
    dateInterpretation: utcOffsetMinutes == null ? 'heure locale navigateur (' + Intl.DateTimeFormat().resolvedOptions().timeZone + ')' : 'décalage UTC explicite : ' + utcOffsetMinutes + ' minutes',
    yearAssumption: year == null ? 'année la plus proche de la date d’import' : 'année explicitement fournie',
    inferredYear: null, elapsedChecked: 0, elapsedMismatches: 0,
  };
  function make(p, y) {
    const d = utcOffsetMinutes == null ? new Date(y, p.month - 1, p.day, p.hour, p.minute) : new Date(Date.UTC(y, p.month - 1, p.day, p.hour, p.minute));
    const get = part => d[(utcOffsetMinutes == null ? 'get' : 'getUTC') + part]();
    if (get('FullYear') !== y || get('Month') !== p.month - 1 || get('Date') !== p.day || get('Hours') !== p.hour || get('Minutes') !== p.minute) return null;
    return utcOffsetMinutes == null ? d : new Date(d.getTime() - utcOffsetMinutes * 60000);
  }
  return { meta, parse(raw, elapsedRaw) {
    const m = String(raw || '').trim().match(/^(\d{1,2})\/(\d{1,2})\s+(\d{1,2}):(\d{2})$/);
    if (!m) throw new Error('Date SERMAR invalide : format attendu JJ/MM HH:mm.');
    const p = { day: +m[1], month: +m[2], hour: +m[3], minute: +m[4] };
    if (activeYear == null) {
      const base = now.getFullYear();
      const choices = [base - 1, base, base + 1].map(y => ({ y, d: make(p, y) })).filter(x => x.d);
      choices.sort((a, b) => Math.abs(a.d - now) - Math.abs(b.d - now));
      activeYear = choices[0]?.y;
      if (activeYear == null) throw new Error('Date SERMAR impossible.');
    }
    if (meta.inferredYear == null) meta.inferredYear = activeYear;
    if (previousParts?.month === 12 && p.month === 1) activeYear += 1;
    const time = make(p, activeYear);
    if (!time) throw new Error('Date SERMAR impossible.');
    previousParts = p;
    let elapsedMinutes = null;
    if (elapsedRaw != null && String(elapsedRaw).trim() !== '') {
      const e = String(elapsedRaw).trim().match(/^\+?(\d+):([0-5]\d)$/);
      if (!e) meta.elapsedMismatches += 1;
      else {
        elapsedMinutes = +e[1] * 60 + +e[2];
        if (anchor) {
          meta.elapsedChecked += 1;
          if (time - anchor.time !== (elapsedMinutes - anchor.elapsedMinutes) * 60000) meta.elapsedMismatches += 1;
        } else anchor = { time, elapsedMinutes };
      }
    }
    return { time, elapsedMinutes };
  } };
}

function parseRouteNumber(value) {
  if (value == null || (typeof value !== 'string' && typeof value !== 'number')) return null;
  // Match the whole field: malformed exponents and trailing junk must not become coordinates.
  const match = String(value).trim().replace(',', '.').match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(?:°|deg|degrees?|kt|kts|kn|knots?|nds?|nœuds?|noeuds?|m\/s|km\/h|nm|hpa|%)?$/i);
  const n = match ? Number(match[1]) : NaN;
  return Number.isFinite(n) ? n : null;
}
const num = parseRouteNumber;

const clean = value => String(value ?? '').replace(/\uFEFF/g, '').trim().replace(/^"|"$/g, '');
const norm = value => clean(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ _.-]+/g, '');
const angle180 = value => {
  const n = num(value); if (n == null) return null;
  return ((n + 180) % 360 + 360) % 360 - 180;
};
const normalizeSail = value => {
  const raw = clean(value); if (!raw) return null;
  const n = norm(raw.replace(/-?foils?/ig, ''));
  if (['jib'].includes(n)) return 'Jib';
  if (['spi'].includes(n)) return 'Spi';
  if (['lj','lightjib','genoisleger'].includes(n)) return 'LJ';
  if (['lg','lightgennaker','spileger','lightgnk'].includes(n)) return 'LG';
  if (['stay','staysail','trinquette'].includes(n)) return 'Stay';
  if (['hg','heavygennaker','spilourd','heavygnk'].includes(n)) return 'HG';
  if (['c0','co','code0','codezero'].includes(n)) return 'C0';
  return raw;
};

function bearing(aLat, aLon, bLat, bLon) {
  const rad = d => d * Math.PI / 180;
  const p1 = rad(aLat), p2 = rad(bLat), dl = rad(bLon - aLon);
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

function signedAngle(windDir, course) {
  if (!Number.isFinite(windDir) || !Number.isFinite(course)) return null;
  let d = windDir - course;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

const normalize360 = value => {
  const n = num(value);
  return n == null ? null : ((n % 360) + 360) % 360;
};

function normalizeWindFields(point) {
  // SERMAR navigation is source data, including its opposite TWA sign convention.
  // Never reconstruct a missing direction from this TWA or overwrite exported angles.
  if (point.windConvention === 'sermar') return { ...point, weatherTwa: signedAngle(point.twd, point.cog) };
  const normalized = { ...point };
  const cog = normalize360(normalized.cog);
  const twd = normalize360(normalized.twd);
  const twa = angle180(normalized.twa);
  if (cog != null) normalized.cog = cog;

  if (cog != null && twd != null) {
    normalized.twd = twd;
    normalized.twa = signedAngle(twd, cog);
  } else if (cog != null && twa != null) {
    normalized.twa = twa;
    normalized.twd = normalize360(cog + twa);
  } else {
    if (twd != null) normalized.twd = twd;
    if (twa != null) normalized.twa = twa;
  }
  return normalized;
}

function parseAvalonDateParts(value) {
  const s = clean(value);
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (!m) return null;
  const [, dd, mm, hh, mi, ss = '0'] = m;
  return { day: Number(dd), month: Number(mm), hour: Number(hh), minute: Number(mi), second: Number(ss) };
}

function localDateFromParts(parts, year) {
  if (!parts || !Number.isInteger(year)) return null;
  const date = new Date(year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  if (date.getFullYear() !== year || date.getMonth() !== parts.month - 1 || date.getDate() !== parts.day
    || date.getHours() !== parts.hour || date.getMinutes() !== parts.minute || date.getSeconds() !== parts.second) return null;
  return date;
}

function inferClosestAvalonYear(value, now = new Date()) {
  const parts = parseAvalonDateParts(value);
  if (!parts || !(now instanceof Date) || Number.isNaN(now.getTime())) return null;
  const baseYear = now.getFullYear();
  const candidates = [baseYear - 1, baseYear, baseYear + 1]
    .map(year => ({ year, date: localDateFromParts(parts, year) }))
    .filter(item => item.date);
  if (!candidates.length) return null;
  candidates.sort((a, b) => Math.abs(a.date - now) - Math.abs(b.date - now));
  return candidates[0].year;
}

function parseAvalonDate(value, yearHint = null, now = new Date()) {
  const s = clean(value);
  const direct = Date.parse(s);
  if (!Number.isNaN(direct) && /\d{4}/.test(s)) return new Date(direct);
  const parts = parseAvalonDateParts(s);
  if (!parts) return null;
  const year = Number.isInteger(yearHint) ? yearHint : inferClosestAvalonYear(s, now);
  return localDateFromParts(parts, year);
}

function isProbableYearRollover(previous, candidate) {
  if (!(previous instanceof Date) || !(candidate instanceof Date)) return false;
  return previous.getMonth() >= 10 && candidate.getMonth() <= 1;
}

function detectDelimiter(line) {
  const semis = (line.match(/;/g) || []).length;
  const commas = (line.match(/,/g) || []).length;
  const tabs = (line.match(/\t/g) || []).length;
  if (tabs > semis && tabs > commas) return '\t';
  return semis >= commas ? ';' : ',';
}

function splitCsvLine(line, delimiter) {
  const out = [];
  let cur = '', quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const c = line[i];
    if (c === '"') {
      if (quoted && line[i + 1] === '"') { cur += '"'; i += 1; }
      else quoted = !quoted;
    } else if (c === delimiter && !quoted) {
      out.push(cur.trim()); cur = '';
    } else cur += c;
  }
  out.push(cur.trim());
  return out;
}

const aliases = {
  time: ['DateHeure(UTC)', 'date', 'time', 'datetime', 'timestamp', 'utc', 'heure'],
  lat: ['latitude', 'lat'],
  lon: ['longitude', 'lon', 'lng', 'long'],
  cog: ['heading', 'cog', 'hdg', 'cap', 'course'],
  sog: ['speed', 'sog', 'boatspeed', 'vitesse', 'Speed(kt)'],
  tws: ['tws', 'windspeed', 'vent', 'TWS(kt)'],
  twd: ['twd', 'winddir', 'winddirection'],
  twa: ['twa', 'windangle'],
  sail: ['sailset', 'sail', 'voile'],
  currentSpeed: ['currentspeed', 'current speed', 'vitesse courant'],
  currentDir: ['currentdir', 'current dir', 'current dir.', 'direction courant'],
  pressure: ['pressure', 'pression'],
};

const ROUTE_SOURCES = ['Dorado', 'Avalon', 'VRZen', 'eSail4VR', 'ZEZO', 'SERMAR', 'CSV routeur', 'GPX routeur'];

function detectCsvSource({ headers = [], sampleText = '', fileName = '' } = {}) {
  const headerSet = new Set(headers.map(norm));
  const text = String(sampleText || '');
  const has = name => headerSet.has(norm(name));

  const sermarCore = ['date', 'lat', 'lon', 'cap_deg', 'twa_deg', 'twd_deg', 'tws_kn', 'vitesse_kn'];
  if (sermarCore.every(has) || (/sermar/i.test(fileName) && ['date', 'lat', 'lon', 'cap_deg', 'twa_deg'].every(has))) return 'SERMAR';
  if (has('SailSet') || (has('Heading') && has('Latitude'))) return 'Avalon';
  // The ZEZO GPX extractor reuses VRZen-like headers, but adds BTW/ATWA/ABTW.
  const utcNavigation = has('DateHeure(UTC)') && has('Voile') && has('Speed(kt)');
  const zezoExtractor = utcNavigation && ['BTW', 'ATWA', 'ABTW'].every(has);
  if (zezoExtractor) return 'ZEZO';
  const vrzenNavigation = ['TTW', 'MODE', 'BestUpVMG', 'BestDwnVMG', 'HDG', 'TWA'].every(has)
    && (has('DTF(nm)') || has('DTF'));
  if (vrzenNavigation) return 'VRZen';
  if (utcNavigation) return 'ZEZO';
  // Les exports VRZen attestés exposent une distance restante (DTF) et des champs vent/navigation.
  if ((has('DTF') || has('DTF(nm)')) && (has('TWA') || has('TWS')) && (has('COG') || has('Heading') || has('HDG'))) return 'VRZen';
  if (/\b(?:vrzen|reverse\s*odyssey)\b/i.test(text)) return 'VRZen';
  if (/\b(?:zezo|routemarins)\b/i.test(text)) return 'ZEZO';
  if (/\bavalon\b/i.test(text)) return 'Avalon';
  if (/\be-?sail(?:4vr)?\b/i.test(text)) return 'eSail4VR';
  if (/\bdorado\b/i.test(text)) return 'Dorado';
  return 'CSV routeur';
}

function sourceFromFileName(name = '') {
  if (/sermar/i.test(name)) return 'SERMAR';
  if (/vrzen|vr_?zen|reverseody/i.test(name)) return 'VRZen';
  if (/zezo|routemarins/i.test(name)) return 'ZEZO';
  if (/avalon/i.test(name)) return 'Avalon';
  if (/esail|e-sail/i.test(name)) return 'eSail4VR';
  if (/dorado/i.test(name)) return 'Dorado';
  return null;
}

function getCol(headers, names) {
  const normalized = headers.map(norm);
  for (const name of names) {
    const i = normalized.indexOf(norm(name));
    if (i >= 0) return i;
  }
  return -1;
}

function analyzeTemporalOrder(points) {
  const timestamps = points
    .map(point => point?.time instanceof Date ? point.time.getTime() : NaN)
    .filter(Number.isFinite);
  let reversedTimestamps = 0;
  for (let i = 1; i < timestamps.length; i += 1) {
    if (timestamps[i] < timestamps[i - 1]) reversedTimestamps += 1;
  }
  const counts = new Map();
  for (const timestamp of timestamps) counts.set(timestamp, (counts.get(timestamp) || 0) + 1);
  const duplicateTimestamps = [...counts.values()].reduce((sum, count) => sum + Math.max(0, count - 1), 0);
  return { duplicateTimestamps, reversedTimestamps };
}

function pointCompleteness(point) {
  return ['lat', 'lon', 'cog', 'sog', 'tws', 'twd', 'twa', 'sail', 'currentSpeed', 'currentDir', 'pressure']
    .reduce((count, key) => count + (point?.[key] != null && point[key] !== '' ? 1 : 0), 0);
}

function mergeDuplicatePoints(a, b) {
  const primary = pointCompleteness(b) > pointCompleteness(a) ? b : a;
  const secondary = primary === a ? b : a;
  const merged = { ...primary };
  for (const key of ['lat', 'lon', 'cog', 'sog', 'tws', 'twd', 'twa', 'sail', 'currentSpeed', 'currentDir', 'pressure']) {
    if ((merged[key] == null || merged[key] === '') && secondary[key] != null && secondary[key] !== '') merged[key] = secondary[key];
  }
  return merged;
}

function isValidPosition(point) {
  return Number.isFinite(point?.lat) && Number.isFinite(point?.lon) && Math.abs(point.lat) <= 90 && Math.abs(point.lon) <= 180;
}

// Only attested exporter formats may use one-turn longitudes. No arbitrary modulo.
// Canonical [-180,180] stays unchanged; extended [-360,360] shifts once by 360.
function normalizeImportedLongitude(value, allowOneTurn = false) {
  if (!Number.isFinite(value)) return null;
  if (Math.abs(value) <= 180) return value;
  if (!allowOneTurn || Math.abs(value) > 360) return null;
  return value < -180 ? value + 360 : value - 360;
}

function finalize(points, { allowOneTurn = false } = {}) {
  let normalizedLongitudes = 0;
  const imported = points.map(point => {
    const lon = normalizeImportedLongitude(point.lon, allowOneTurn);
    if (lon == null || lon === point.lon || !Number.isFinite(point.lat) || Math.abs(point.lat) > 90
      || !(point.time instanceof Date) || Number.isNaN(point.time.getTime())) return point;
    normalizedLongitudes += 1;
    return { ...point, lon, sourceLongitude: point.lon };
  });
  const timedInInputOrder = imported
    .filter(p => p.time instanceof Date && !Number.isNaN(p.time.getTime()));
  const discardedInvalidPositions = timedInInputOrder.filter(point => !isValidPosition(point)).length;
  const validInInputOrder = timedInInputOrder.filter(isValidPosition);
  const qualityMeta = analyzeTemporalOrder(validInInputOrder);
  const sorted = [...validInInputOrder].sort((a, b) => a.time - b.time);
  const deduplicated = [];
  for (const point of sorted) {
    const previous = deduplicated.at(-1);
    if (previous && previous.time.getTime() === point.time.getTime()) deduplicated[deduplicated.length - 1] = mergeDuplicatePoints(previous, point);
    else deduplicated.push({ ...point });
  }
  if (deduplicated.length < 2) {
    if (discardedInvalidPositions) throw new Error(`La route ne contient pas assez de positions valides après rejet de ${discardedInvalidPositions} position(s) invalide(s).`);
    throw new Error('La route doit contenir au moins deux points horodatés.');
  }
  for (let i = 0; i < deduplicated.length - 1; i += 1) {
    if (!Number.isFinite(deduplicated[i].cog)) deduplicated[i].cog = bearing(deduplicated[i].lat, deduplicated[i].lon, deduplicated[i + 1].lat, deduplicated[i + 1].lon);
  }
  if (!Number.isFinite(deduplicated.at(-1).cog)) deduplicated.at(-1).cog = deduplicated.at(-2).cog;
  const normalized = deduplicated.map(normalizeWindFields);
  return {
    points: normalized,
    qualityMeta: {
      ...qualityMeta,
      deduplicatedTimestamps: qualityMeta.duplicateTimestamps,
      originalPointCount: timedInInputOrder.length,
      discardedInvalidPositions,
      normalizedLongitudes,
      longitudeConvention: allowOneTurn ? 'one-turn [-360,360] -> [-180,180]' : 'canonical [-180,180]',
    },
  };
}

function parseCsv(text, { now = new Date(), fileName = '', sermar = {} } = {}) {
  const lines = text.replace(/^\uFEFF+/, '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (lines.length < 3) throw new Error('CSV vide ou incomplet.');
  const delimiter = detectDelimiter(lines[0]);
  const headers = splitCsvLine(lines[0], delimiter).map(clean);
  const idx = Object.fromEntries(Object.entries(aliases).map(([k, v]) => [k, getCol(headers, v)]));
  if (idx.lat < 0 || idx.lon < 0 || idx.time < 0) throw new Error('Colonnes date/latitude/longitude introuvables.');

  const detectedSource = detectCsvSource({ headers, fileName, sampleText: lines.slice(0, Math.min(lines.length, 8)).join(' ') });
  const isSermar = detectedSource === 'SERMAR';
  const sermarClock = isSermar ? createSermarClock({ now, ...sermar }) : null;
  if (isSermar) {
    for (const [key, name] of Object.entries({ cog: 'cap_deg', twa: 'twa_deg', twd: 'twd_deg', tws: 'tws_kn', sog: 'vitesse_kn', sail: 'voile', elapsed: 'temps_ecoule' })) idx[key] = getCol(headers, [name]);
    idx.mode = getCol(headers, ['mode', 'mode_pilotage']);
  }
  const isAvalon = detectedSource === 'Avalon';
  const isUtcTimeColumn = norm(headers[idx.time]) === norm('DateHeure(UTC)');

  let year = null;
  let inferredYear = null;
  let previous = null;
  let usedLocalAvalonTime = false;
  const points = [];

  for (const line of lines.slice(1)) {
    const row = splitCsvLine(line, delimiter);
    let time;
    let elapsedMinutes = null;
    if (isUtcTimeColumn) {
      const rawTime = clean(row[idx.time]);
      const explicitUtc = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(rawTime)
        ? rawTime.replace(' ', 'T') + 'Z' : rawTime;
      const ms = Date.parse(explicitUtc);
      time = Number.isNaN(ms) ? null : new Date(ms);
    } else if (isSermar) {
      ({ time, elapsedMinutes } = sermarClock.parse(clean(row[idx.time]), idx.elapsed >= 0 ? row[idx.elapsed] : null));
    } else if (isAvalon) {
      const rawAvalonTime = clean(row[idx.time]);
      const hasExplicitYear = /\d{4}/.test(rawAvalonTime);
      if (year == null && !hasExplicitYear) {
        year = inferClosestAvalonYear(rawAvalonTime, now);
        inferredYear = year;
      }
      time = parseAvalonDate(rawAvalonTime, year, now);
      if (!hasExplicitYear) usedLocalAvalonTime = true;
      if (time && previous && time < previous && isProbableYearRollover(previous, time)) {
        year = (year ?? time.getFullYear()) + 1;
        time = parseAvalonDate(rawAvalonTime, year, now);
      }
      if (time && year == null) year = time.getFullYear();
    } else {
      const rawTime = clean(row[idx.time]);
      const ms = Date.parse(rawTime);
      time = Number.isNaN(ms) ? parseAvalonDate(row[idx.time], year, now) : new Date(ms);
    }
    if (!time) continue;
    previous = time;
    points.push({
      time,
      ...(isSermar ? { windConvention: 'sermar', elapsedMinutes, steeringMode: idx.mode >= 0 && /^(CAP|TWA)$/i.test(clean(row[idx.mode])) ? clean(row[idx.mode]).toUpperCase() : null } : {}),
      lat: num(row[idx.lat]), lon: num(row[idx.lon]),
      cog: idx.cog >= 0 ? num(row[idx.cog]) : null,
      sog: idx.sog >= 0 ? num(row[idx.sog]) : null,
      tws: idx.tws >= 0 ? num(row[idx.tws]) : null,
      twd: idx.twd >= 0 ? num(row[idx.twd]) : null,
      twa: idx.twa >= 0 ? (isSermar ? num(row[idx.twa]) : angle180(row[idx.twa])) : null,
      sail: idx.sail >= 0 ? (isSermar ? clean(row[idx.sail]) || null : normalizeSail(row[idx.sail])) : null,
      currentSpeed: idx.currentSpeed >= 0 ? num(row[idx.currentSpeed]) : null,
      currentDir: idx.currentDir >= 0 ? num(row[idx.currentDir]) : null,
      pressure: idx.pressure >= 0 ? num(row[idx.pressure]) : null,
    });
  }
  const finalized = finalize(points, { allowOneTurn: detectedSource === 'ZEZO' });
  return {
    source: detectedSource,
    ...finalized,
    qualityMeta: {
      ...finalized.qualityMeta,
      ...(isUtcTimeColumn ? { dateInterpretation: 'UTC selon la colonne DateHeure(UTC)' } : {}),
      ...(isSermar ? { ...sermarClock.meta, windConvention: 'SERMAR : TWA source conservé ; TWA météo = TWD − CAP' } : {}),
      ...(usedLocalAvalonTime ? { dateInterpretation: 'heure locale navigateur', inferredYear } : {}),
    },
  };
}

function directText(el, selector) {
  return el.querySelector(selector)?.textContent?.trim() || null;
}

function extractLabeledNumber(text, labels) {
  const labelPattern = labels.map(label => label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const match = String(text || '').match(new RegExp(`\\b(?:${labelPattern})\\s*[:=]\\s*([^\\s°]+)`, 'i'));
  return match ? num(match[1]) : null;
}

function parseRouteDescription(desc) {
  const s = String(desc || '').trim();
  if (!s) return {};

  const cog = extractLabeledNumber(s, ['COG', 'HDG']);
  const sog = extractLabeledNumber(s, ['SOG']);
  const tws = extractLabeledNumber(s, ['TWS']);
  const twd = extractLabeledNumber(s, ['TWD']);
  const twa = extractLabeledNumber(s, ['TWA']);

  let sail = null;
  const explicitSail = s.match(/\bSAIL\s*[:=]\s*(.+?)(?=\s+(?:COG|HDG|SOG|TWS|TWD|TWA)\s*[:=]|$)/i);
  if (explicitSail) sail = clean(explicitSail[1]);
  if (!sail) {
    const betweenTwaAndSog = s.match(/\bTWA\s*[:=]\s*[-+]?\d+(?:[.,]\d+)?\s*°?\s+(.+?)\s+SOG\s*[:=]/i);
    if (betweenTwaAndSog) sail = clean(betweenTwaAndSog[1]);
  }

  const parsed = {};
  if (cog != null) parsed.cog = cog;
  if (sog != null) parsed.sog = sog;
  if (tws != null) parsed.tws = tws;
  if (twd != null) parsed.twd = twd;
  if (twa != null) parsed.twa = twa;
  if (sail) parsed.sail = sail;
  return parsed;
}

function metersPerSecondToKnots$1(value) {
  const speed = num(value);
  return speed == null ? null : speed * 1.94384;
}

function findExtensionNumber(el, names) {
  const all = [...el.getElementsByTagName('*')];
  for (const n of names) {
    const found = all.find(x => norm(x.localName || x.nodeName.split(':').pop()) === norm(n));
    if (found) {
      const v = num(found.textContent);
      if (v != null) return v;
    }
  }
  return null;
}

function parseGpx(text, { fileName = '' } = {}) {
  const xml = new DOMParser().parseFromString(text, 'application/xml');
  if (xml.querySelector('parsererror')) throw new Error('GPX XML invalide.');
  const creator = xml.documentElement.getAttribute('creator') || '';
  const candidates = [...xml.querySelectorAll('wpt')];
  const pointsEls = candidates.length ? candidates : [...xml.querySelectorAll('rtept, trkpt')];
  if (!pointsEls.length) throw new Error('Aucun waypoint/routepoint/trackpoint dans ce GPX.');

  const sermarGpx = detectGpxSource({ creator, fileName, routeName: xml.querySelector('rte > name, trk > name')?.textContent || '' }) === 'SERMAR';
  const points = pointsEls.map(el => {
    const desc = parseRouteDescription(directText(el, 'desc'));
    const timeText = directText(el, 'time');
    const ms = timeText ? Date.parse(timeText) : NaN;
    return {
      ...(sermarGpx ? { windConvention: 'sermar' } : {}),
      time: Number.isNaN(ms) ? null : new Date(ms),
      lat: num(el.getAttribute('lat')), lon: num(el.getAttribute('lon')),
      cog: desc.cog ?? findExtensionNumber(el, ['cog', 'cog_deg', 'course', 'heading', 'hdg', ...(sermarGpx ? ['cap_deg'] : [])]),
      sog: desc.sog ?? findExtensionNumber(el, ['sog', 'sog_kn', ...(sermarGpx ? ['vitesse_kn'] : [])]) ?? metersPerSecondToKnots$1(findExtensionNumber(el, ['speed'])),
      tws: desc.tws ?? findExtensionNumber(el, ['tws', 'tws_kn', 'windspeed']),
      twd: desc.twd ?? findExtensionNumber(el, ['twd', 'twd_deg', 'winddir', 'winddirection']),
      twa: sermarGpx ? desc.twa ?? findExtensionNumber(el, ['twa_deg', 'twa', 'windangle']) : angle180(desc.twa ?? findExtensionNumber(el, ['twa', 'windangle'])),
      sail: normalizeSail(desc.sail ?? directText(el, 'type') ?? null),
      currentSpeed: findExtensionNumber(el, ['currentspeed', 'current_speed_kn', 'current speed']),
      currentDir: findExtensionNumber(el, ['currentdir', 'current_direction_deg', 'current dir']),
      pressure: findExtensionNumber(el, ['pressure', 'pressure_hpa', 'pression']),
    };
  });

  const descSample = pointsEls.map(e => directText(e, 'desc') || '').join(' ');
  const routePoints = [...xml.querySelectorAll('rtept')];
  const hasESailStructure = routePoints.length >= 2
    && routePoints.slice(0, Math.min(routePoints.length, 8)).every(el => directText(el, 'course') && directText(el, 'speed'));
  const metaText = xml.querySelector('metadata')?.textContent || '';
  const source = detectGpxSource({ creator, metaText, descSample, hasESailStructure, fileName, routeName: xml.querySelector('rte > name, trk > name')?.textContent || '' });
  return { source, ...finalize(points, { allowOneTurn: source === 'ZEZO' || source === 'eSail4VR' }) };
}

function detectGpxSource({ creator = '', metaText = '', descSample = '', hasESailStructure = false, fileName = '', routeName = '' } = {}) {
  if (/sermar/i.test(`${creator} ${routeName} ${fileName}`)) return 'SERMAR';
  const identity = `${creator} ${metaText} ${descSample}`;
  if (/routemarins/i.test(identity)) return 'ZEZO';
  if (/dorado/i.test(identity)) return 'Dorado';
  if (/zezo/i.test(identity)) return 'ZEZO';
  if (/avalon/i.test(`${creator} ${descSample}`)) return 'Avalon';
  if (/vrzen|vr zen/i.test(identity)) return 'VRZen';
  if (/esail|e-sail/i.test(identity) || hasESailStructure) return 'eSail4VR';
  return 'GPX routeur';
}

async function parseRouteFile(file, options = {}) {
  const ext = file.name.split('.').pop()?.toLowerCase();
  const text = await file.text();
  if (ext === 'csv') {
    const parsed = parseCsv(text, { ...options, fileName: file.name });
    if (parsed.source === 'CSV routeur') {
      const hint = sourceFromFileName(file.name || '');
      if (hint && hint !== 'SERMAR') parsed.source = hint;
    }
    return { ...parsed, ...inferRouteMetadata(file.name, parsed.source) };
  }
  if (ext === 'gpx') {
    const parsed = parseGpx(text, { fileName: file.name });
    if (parsed.source === 'GPX routeur') parsed.source = sourceFromFileName(file.name || '') || parsed.source;
    return { ...parsed, ...inferRouteMetadata(file.name, parsed.source) };
  }
  throw new Error('Format non pris en charge : utilisez .csv ou .gpx.');
}

function inferRouteMetadata(fileName = '', source = '') {
  const name = clean(fileName);
  const upper = name.toUpperCase();
  let nativeModel = null;
  if (/ECMWF|\bIFS\b/.test(upper)) nativeModel = 'ecmwf';
  else if (/NCEP|(?:^|[^A-Z0-9])GFS(?:-V)?(?:[^A-Z0-9]|$)/.test(upper)) nativeModel = 'gfs';
  else if (['Avalon', 'VRZen', 'eSail4VR', 'ZEZO'].includes(source)) nativeModel = 'gfs';

  let cycle = null;
  const compact = name.match(/(?:^|[_-])(20\d{8})(?:[_\-.]|$)/);
  if (compact && source !== 'SERMAR') {
    const stamp = compact[1];
    cycle = `${stamp.slice(0, 4)}-${stamp.slice(4, 6)}-${stamp.slice(6, 8)} ${stamp.slice(8, 10)}Z`;
  }
  return { nativeModel, cycle };
}

function circularLerp(a, b, t) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return Number.isFinite(a) ? a : b;
  let d = ((b - a + 540) % 360) - 180;
  return (a + d * t + 360) % 360;
}

function linear(a, b, t) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return Number.isFinite(a) ? a : b;
  return a + (b - a) * t;
}

function lonLerp(a, b, t) {
  let d = b - a;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  let lon = a + d * t;
  while (lon > 180) lon -= 360;
  while (lon < -180) lon += 360;
  return lon;
}

function interpolateRoute(points, timestamp) {
  if (!points.length) return null;
  const ts = Number(timestamp);
  if (ts < points[0].time.getTime()) return { ...points[0], exact: false, outOfRange: true };
  if (ts > points.at(-1).time.getTime()) return { ...points.at(-1), exact: false, outOfRange: true };
  if (ts === points[0].time.getTime()) return { ...points[0], exact: true, outOfRange: false };
  if (ts === points.at(-1).time.getTime()) return { ...points.at(-1), exact: true, outOfRange: false };
  let lo = 0, hi = points.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (points[mid].time.getTime() <= ts) lo = mid; else hi = mid;
  }
  const a = points[lo], b = points[hi];
  if (ts === a.time.getTime() && a.windConvention === 'sermar') return { ...a, exact: true, outOfRange: false };
  const dt = b.time.getTime() - a.time.getTime();
  const f = dt ? (ts - a.time.getTime()) / dt : 0;
  return {
    ...(a.windConvention === 'sermar' ? { windConvention: 'sermar', weatherTwa: signedAngle(circularLerp(a.twd, b.twd, f), circularLerp(a.cog, b.cog, f)), steeringMode: a.steeringMode } : {}),
    time: new Date(ts),
    lat: linear(a.lat, b.lat, f), lon: lonLerp(a.lon, b.lon, f),
    cog: circularLerp(a.cog, b.cog, f), sog: linear(a.sog, b.sog, f),
    tws: linear(a.tws, b.tws, f), twd: circularLerp(a.twd, b.twd, f),
    twa: linear(a.twa, b.twa, f), sail: f < 0.5 ? a.sail : b.sail,
    exact: false, outOfRange: false,
  };
}

function samplingIntervalHours(durationMs) {
  const hours = durationMs / 3600000;
  if (hours < 12) return 0.5;
  if (hours < 24) return 1;
  if (hours < 72) return 3;
  if (hours < 144) return 6;
  return 12;
}

function buildSampleTimes(points, maxSamples = 36) {
  if (!points?.length) return [];
  const start = points[0].time.getTime();
  const end = points.at(-1).time.getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return [];
  const step = samplingIntervalHours(end - start) * 3600000;
  const base = [];
  for (let ts = start; ts <= end; ts += step) base.push(ts);
  if (base.at(-1) !== end) base.push(end);
  if (base.length > maxSamples) {
    return Array.from({ length: maxSamples }, (_, i) => base[Math.round(i * (base.length - 1) / (maxSamples - 1))]);
  }

  const events = [];
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1], b = points[i];
    const turn = angularDifference(Number(a.cog), Number(b.cog)) || 0;
    const maneuver = Number.isFinite(a.twa) && Number.isFinite(b.twa) && Math.abs(a.twa) >= 5 && Math.abs(b.twa) >= 5 && Math.sign(a.twa) !== Math.sign(b.twa);
    const windChange = Number.isFinite(a.tws) && Number.isFinite(b.tws) ? Math.abs(b.tws - a.tws) : 0;
    const score = turn + (maneuver ? 60 : 0) + windChange * 8;
    if (turn >= 25 || maneuver || windChange >= 4) events.push({ timestamp: b.time.getTime(), score });
  }
  const eventSlots = Math.max(0, maxSamples - base.length);
  const selectedEvents = events.sort((a, b) => b.score - a.score).slice(0, eventSlots).map(e => e.timestamp);
  return [...new Set([...base, ...selectedEvents])].sort((a, b) => a - b).slice(0, maxSamples);
}

function angularDifference(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.abs(((a - b + 540) % 360) - 180);
}

function summarizeWeatherSamples(samples, modelIds) {
  const usable = samples.filter(s => Number.isFinite(s.tws) && Number.isFinite(s.twd));
  const byModel = Object.fromEntries(modelIds.map(model => {
    const values = usable.filter(s => s.model === model);
    const avg = values.length ? values.reduce((sum, s) => sum + s.tws, 0) / values.length : null;
    return [model, { coverage: values.length, avgTws: avg, maxTws: values.length ? Math.max(...values.map(s => s.tws)) : null }];
  }));

  const byTime = new Map();
  for (const sample of usable) {
    if (!byTime.has(sample.timestamp)) byTime.set(sample.timestamp, []);
    byTime.get(sample.timestamp).push(sample);
  }
  let critical = null;
  for (const [timestamp, values] of byTime) {
    if (values.length < 2) continue;
    const speeds = values.map(v => v.tws);
    let directionSpread = 0;
    for (let i = 0; i < values.length; i += 1) for (let j = i + 1; j < values.length; j += 1) {
      directionSpread = Math.max(directionSpread, angularDifference(values[i].twd, values[j].twd) || 0);
    }
    const item = { timestamp, speedSpread: Math.max(...speeds) - Math.min(...speeds), directionSpread };
    if (!critical || item.speedSpread > critical.speedSpread || (item.speedSpread === critical.speedSpread && item.directionSpread > critical.directionSpread)) critical = item;
  }
  return { byModel, critical, usable: usable.length, total: samples.length };
}

function buildRiskEvents(samples) {
  const byTime = new Map();
  for (const sample of samples) {
    if (!byTime.has(sample.timestamp)) byTime.set(sample.timestamp, []);
    if (!Number.isFinite(sample.tws) || !Number.isFinite(sample.twd)) continue;
    byTime.get(sample.timestamp).push(sample);
  }
  return [...byTime.entries()].sort((a, b) => a[0] - b[0]).map(([timestamp, values]) => {
    if (values.length < 2) return { timestamp, level: 'unknown', speedSpread: null, directionSpread: null };
    const speeds = values.map(v => v.tws);
    let directionSpread = 0;
    for (let i = 0; i < values.length; i += 1) for (let j = i + 1; j < values.length; j += 1) directionSpread = Math.max(directionSpread, angularDifference(values[i].twd, values[j].twd) || 0);
    const speedSpread = Math.max(...speeds) - Math.min(...speeds);
    const level = speedSpread >= 8 || directionSpread >= 45 ? 'red' : speedSpread >= 5 || directionSpread >= 25 ? 'orange' : 'green';
    return { timestamp, level, speedSpread, directionSpread };
  });
}

function haversineNm$2(a, b) {
  if (!a || !b || !Number.isFinite(a.lat) || !Number.isFinite(a.lon) || !Number.isFinite(b.lat) || !Number.isFinite(b.lon)) return 0;
  const rad = value => value * Math.PI / 180;
  const r = 3440.065;
  const p1 = rad(a.lat);
  const p2 = rad(b.lat);
  const dp = p2 - p1;
  const dl = rad(b.lon - a.lon);
  const x = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(x));
}

function distanceAtTimestamp(points, timestamp) {
  if (!Array.isArray(points) || points.length < 2 || !Number.isFinite(timestamp)) return 0;
  const first = points[0].time?.getTime?.();
  const last = points.at(-1).time?.getTime?.();
  if (!Number.isFinite(first) || !Number.isFinite(last)) return 0;
  if (timestamp <= first) return 0;

  let distance = 0;
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const aTs = a.time?.getTime?.();
    const bTs = b.time?.getTime?.();
    const segment = haversineNm$2(a, b);
    if (!Number.isFinite(aTs) || !Number.isFinite(bTs) || bTs <= aTs) {
      if (timestamp >= bTs) distance += segment;
      continue;
    }
    if (timestamp >= bTs) {
      distance += segment;
      continue;
    }
    if (timestamp <= aTs) break;
    const fraction = Math.max(0, Math.min(1, (timestamp - aTs) / (bTs - aTs)));
    distance += segment * fraction;
    break;
  }
  return distance;
}

function summarizeRouteDistanceWindow(points, firstTimestamp, lastTimestamp) {
  if (!Array.isArray(points) || points.length < 2) {
    return { coveredDistanceNm: 0, totalDistanceNm: 0, distanceCoveragePercent: 0 };
  }
  let totalDistanceNm = 0;
  for (let i = 1; i < points.length; i += 1) totalDistanceNm += haversineNm$2(points[i - 1], points[i]);
  if (!Number.isFinite(firstTimestamp) || !Number.isFinite(lastTimestamp) || lastTimestamp < firstTimestamp) {
    return {
      coveredDistanceNm: 0,
      totalDistanceNm,
      distanceCoveragePercent: 0,
    };
  }
  const startDistance = distanceAtTimestamp(points, firstTimestamp);
  const endDistance = distanceAtTimestamp(points, lastTimestamp);
  const coveredDistanceNm = Math.max(0, endDistance - startDistance);
  return {
    coveredDistanceNm,
    totalDistanceNm,
    distanceCoveragePercent: totalDistanceNm > 0 ? coveredDistanceNm / totalDistanceNm * 100 : 0,
  };
}

function summarizeCoverageWindow(samples, routeStartTimestamp, routeEndTimestamp, modelIds = []) {
  const routeStart = Number(routeStartTimestamp);
  const routeEnd = Number(routeEndTimestamp);
  const byTime = new Map();
  const blankModel = () => ({
    coveredSamples: 0,
    beforeForecastWindow: 0,
    afterForecastHorizon: 0,
    forecastGaps: 0,
    errors: 0,
    firstCovered: null,
    lastCovered: null,
    horizonStart: null,
    horizonEnd: null,
  });
  const byModel = Object.fromEntries(modelIds.map(model => [model, blankModel()]));

  function classifyUnavailable(sample, timestamp) {
    if (sample?.reason === 'before-forecast-window') return 'before-forecast-window';
    if (sample?.reason === 'after-forecast-horizon') return 'after-forecast-horizon';
    if (sample?.reason === 'forecast-gap') return 'forecast-gap';
    // Backward compatibility with diagnostics generated before schema v5.
    if (sample?.reason === 'outside-horizon' || sample?.unavailable) {
      if (Number.isFinite(sample?.horizonStart) && timestamp < sample.horizonStart) return 'before-forecast-window';
      if (Number.isFinite(sample?.horizonEnd) && timestamp > sample.horizonEnd) return 'after-forecast-horizon';
      return 'forecast-gap';
    }
    return null;
  }

  for (const sample of samples || []) {
    const timestamp = Number(sample?.timestamp);
    if (!Number.isFinite(timestamp)) continue;
    if (!byTime.has(timestamp)) byTime.set(timestamp, {
      coveredModels: 0,
      beforeForecastWindow: 0,
      afterForecastHorizon: 0,
      forecastGaps: 0,
      errors: 0,
    });
    const timeEntry = byTime.get(timestamp);
    const modelEntry = byModel[sample.model] || (byModel[sample.model] = blankModel());

    if (Number.isFinite(sample.tws) && Number.isFinite(sample.twd)) {
      timeEntry.coveredModels += 1;
      modelEntry.coveredSamples += 1;
      modelEntry.firstCovered = modelEntry.firstCovered == null ? timestamp : Math.min(modelEntry.firstCovered, timestamp);
      modelEntry.lastCovered = modelEntry.lastCovered == null ? timestamp : Math.max(modelEntry.lastCovered, timestamp);
    } else if (sample.error || sample.reason === 'request-or-format-error') {
      timeEntry.errors += 1;
      modelEntry.errors += 1;
    } else {
      const reason = classifyUnavailable(sample, timestamp);
      if (reason === 'before-forecast-window') {
        timeEntry.beforeForecastWindow += 1;
        modelEntry.beforeForecastWindow += 1;
      } else if (reason === 'after-forecast-horizon') {
        timeEntry.afterForecastHorizon += 1;
        modelEntry.afterForecastHorizon += 1;
      } else if (reason === 'forecast-gap') {
        timeEntry.forecastGaps += 1;
        modelEntry.forecastGaps += 1;
      }
    }

    if (Number.isFinite(sample.horizonStart)) {
      modelEntry.horizonStart = modelEntry.horizonStart == null ? sample.horizonStart : Math.min(modelEntry.horizonStart, sample.horizonStart);
    }
    if (Number.isFinite(sample.horizonEnd)) {
      modelEntry.horizonEnd = modelEntry.horizonEnd == null ? sample.horizonEnd : Math.max(modelEntry.horizonEnd, sample.horizonEnd);
    }
  }

  const requiredModels = Math.min(2, Math.max(1, modelIds.length || 1));
  const requestedTimes = [...byTime.keys()].sort((a, b) => a - b);
  const coveredTimes = requestedTimes.filter(timestamp => byTime.get(timestamp).coveredModels >= requiredModels);
  const firstCovered = coveredTimes.length ? coveredTimes[0] : null;
  const lastCovered = coveredTimes.length ? coveredTimes.at(-1) : null;
  const routeDuration = Number.isFinite(routeStart) && Number.isFinite(routeEnd) && routeEnd > routeStart ? routeEnd - routeStart : 0;
  const coveredSpan = Number.isFinite(firstCovered) && Number.isFinite(lastCovered) ? Math.max(0, lastCovered - firstCovered) : 0;
  const temporalCoveragePercent = routeDuration > 0 ? Math.max(0, Math.min(100, coveredSpan / routeDuration * 100)) : (coveredTimes.length ? 100 : 0);
  const sampleCoveragePercent = requestedTimes.length ? coveredTimes.length / requestedTimes.length * 100 : 0;
  const startsAtRouteStart = Number.isFinite(firstCovered) && Number.isFinite(routeStart) && firstCovered <= routeStart;
  const reachesRouteEnd = Number.isFinite(lastCovered) && Number.isFinite(routeEnd) && lastCovered >= routeEnd;

  const reasonForEntries = (entries, side) => {
    if (!entries.length) return null;
    const total = key => entries.reduce((sum, entry) => sum + (entry?.[key] || 0), 0);
    if (side === 'leading' && total('beforeForecastWindow') > 0) return 'before-forecast-window';
    if (side === 'trailing' && total('afterForecastHorizon') > 0) return 'after-forecast-horizon';
    if (total('errors') > 0) return 'weather-error';
    if (total('forecastGaps') > 0) return 'forecast-gap';
    if (total('beforeForecastWindow') > 0) return 'before-forecast-window';
    if (total('afterForecastHorizon') > 0) return 'after-forecast-horizon';
    return null;
  };

  const leadingEntries = requestedTimes
    .filter(timestamp => firstCovered == null || timestamp < firstCovered)
    .map(timestamp => byTime.get(timestamp));
  const trailingEntries = requestedTimes
    .filter(timestamp => lastCovered == null || timestamp > lastCovered)
    .map(timestamp => byTime.get(timestamp));
  const leadingReason = startsAtRouteStart ? null : reasonForEntries(leadingEntries, 'leading');
  const trailingReason = reachesRouteEnd ? null : reasonForEntries(trailingEntries, 'trailing');

  let limitingReason = null;
  if (!(startsAtRouteStart && reachesRouteEnd)) {
    if (leadingReason && trailingReason && leadingReason !== trailingReason) limitingReason = 'multiple-limits';
    else limitingReason = leadingReason || trailingReason || (coveredTimes.length ? 'partial' : 'no-data');
  }

  return {
    requestedSamples: requestedTimes.length,
    coveredSamples: coveredTimes.length,
    firstCovered,
    lastCovered,
    temporalCoveragePercent,
    sampleCoveragePercent,
    complete: Boolean(startsAtRouteStart && reachesRouteEnd),
    limitingReason,
    leadingReason,
    trailingReason,
    startsBeforeForecast: leadingReason === 'before-forecast-window',
    endsAfterForecast: trailingReason === 'after-forecast-horizon',
    byModel,
  };
}


function summarizeArrivalComparability(routes, thresholdNm = 5) {
  const items = Array.isArray(routes) ? routes : [];
  const endpoints = items.map(route => {
    const point = route?.points?.at?.(-1) ?? route?.points?.[route?.points?.length - 1];
    return {
      id: route?.id ?? null,
      point,
      etaMs: point?.time?.getTime?.(),
    };
  });
  if (!endpoints.length) {
    return { comparable: false, thresholdNm, maxSeparationNm: null, reason: 'no-route' };
  }
  if (endpoints.some(item => !item.point || !Number.isFinite(item.point.lat) || !Number.isFinite(item.point.lon) || !Number.isFinite(item.etaMs))) {
    return { comparable: false, thresholdNm, maxSeparationNm: null, reason: 'missing-endpoint' };
  }
  if (endpoints.length === 1) {
    return { comparable: true, thresholdNm, maxSeparationNm: 0, reason: null };
  }

  let maxSeparationNm = 0;
  for (let i = 0; i < endpoints.length; i += 1) {
    for (let j = i + 1; j < endpoints.length; j += 1) {
      maxSeparationNm = Math.max(maxSeparationNm, haversineNm$2(endpoints[i].point, endpoints[j].point));
    }
  }
  return {
    comparable: maxSeparationNm <= thresholdNm,
    thresholdNm,
    maxSeparationNm,
    reason: maxSeparationNm <= thresholdNm ? null : 'different-arrivals',
  };
}


function nearestRank(values, q) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const rank = Math.max(1, Math.ceil(q * sorted.length));
  return sorted[Math.min(sorted.length - 1, rank - 1)];
}

function riskEventSeverity(event) {
  if (!event || event.level === 'unknown') return 0;
  const speed = Number.isFinite(event.speedSpread) ? event.speedSpread / 8 : 0;
  const direction = Number.isFinite(event.directionSpread) ? event.directionSpread / 45 : 0;
  const levelBoost = event.level === 'red' ? 0.15 : event.level === 'orange' ? 0.05 : 0;
  return Math.max(speed, direction) + levelBoost;
}

function summarizeRiskProfile(events, coverageWindow, { minCoveragePercent = 70 } = {}) {
  const allEvents = Array.isArray(events) ? events : [];
  const evaluable = allEvents.filter(event => event.level !== 'unknown' && (Number.isFinite(event.speedSpread) || Number.isFinite(event.directionSpread)));
  const temporalCoverage = Number.isFinite(coverageWindow?.temporalCoveragePercent) ? coverageWindow.temporalCoveragePercent : 100;
  const distanceCoverage = Number.isFinite(coverageWindow?.distanceCoveragePercent) ? coverageWindow.distanceCoveragePercent : temporalCoverage;
  const coveragePercent = Math.min(temporalCoverage, distanceCoverage);

  if (!evaluable.length || coveragePercent < minCoveragePercent) {
    const detail = !evaluable.length
      ? 'Aucun échantillon météo comparable'
      : `Couverture ${Math.round(coveragePercent)} % · concordance non évaluable`;
    return {
      score: 0, level: 'unknown', label: 'Couverture insuffisante', detail,
      coveragePercent, evaluableEventCount: evaluable.length, p90SpeedSpread: null, p90DirectionSpread: null,
      redEventPercent: 0, sensitiveEventPercent: 0,
    };
  }

  const p90SpeedSpread = nearestRank(evaluable.map(event => event.speedSpread), 0.9) ?? 0;
  const p90DirectionSpread = nearestRank(evaluable.map(event => event.directionSpread), 0.9) ?? 0;
  const redCount = evaluable.filter(event => event.level === 'red').length;
  const orangeCount = evaluable.filter(event => event.level === 'orange').length;
  const redEventPercent = redCount / evaluable.length * 100;
  const sensitiveEventPercent = (redCount + orangeCount) / evaluable.length * 100;

  const speedComponent = 50 * Math.min(1, Math.max(0, p90SpeedSpread / 8));
  const directionComponent = 30 * Math.min(1, Math.max(0, p90DirectionSpread / 45));
  const persistenceComponent = 20 * Math.min(1, Math.max(0, redEventPercent / 100));
  const score = Math.round(Math.min(100, speedComponent + directionComponent + persistenceComponent));
  const level = score >= 70 ? 'red' : score >= 40 ? 'orange' : 'green';
  const label = level === 'red' ? 'Désaccord fort' : level === 'orange' ? 'Désaccord à surveiller' : 'Bonne concordance';
  const detail = `P90 ${p90SpeedSpread.toFixed(1)} kt · ${Math.round(p90DirectionSpread)}° · rouge ${Math.round(redEventPercent)} % · couverture ${Math.round(coveragePercent)} %`;

  return {
    score, level, label, detail, coveragePercent, evaluableEventCount: evaluable.length,
    p90SpeedSpread, p90DirectionSpread, redEventPercent, sensitiveEventPercent,
  };
}

function selectCriticalEvents(routeItems, limit = 12) {
  const items = Array.isArray(routeItems) ? routeItems : [];
  const candidates = [];
  const mandatory = [];

  for (const item of items) {
    const enriched = (item.riskEvents || [])
      .filter(event => event.level !== 'green' && event.level !== 'unknown')
      .map(event => ({ ...event, routeId: item.routeId, label: item.label, severity: riskEventSeverity(event) }));
    candidates.push(...enriched);

    const criticalTs = item?.summary?.critical?.timestamp;
    let chosen = Number.isFinite(criticalTs) ? enriched.find(event => event.timestamp === criticalTs) : null;
    if (!chosen && enriched.length) chosen = [...enriched].sort((a, b) => b.severity - a.severity || a.timestamp - b.timestamp)[0];
    if (chosen) mandatory.push(chosen);
  }

  const key = event => `${event.routeId}:${event.timestamp}`;
  const selected = [];
  const seen = new Set();
  for (const event of mandatory.sort((a, b) => b.severity - a.severity)) {
    const k = key(event);
    if (seen.has(k)) continue;
    selected.push(event);
    seen.add(k);
    if (selected.length >= limit) break;
  }

  if (selected.length < limit) {
    const remaining = candidates
      .filter(event => !seen.has(key(event)))
      .sort((a, b) => b.severity - a.severity || a.timestamp - b.timestamp);
    for (const event of remaining) {
      selected.push(event);
      seen.add(key(event));
      if (selected.length >= limit) break;
    }
  }

  return selected.sort((a, b) => a.timestamp - b.timestamp);
}

function routeGeometryBetween(points, startTimestamp, endTimestamp) {
  if (!Array.isArray(points) || points.length < 2) return [];
  const start = Number(startTimestamp);
  const end = Number(endTimestamp);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return [];
  const firstTs = points[0]?.time?.getTime?.();
  const lastTs = points.at(-1)?.time?.getTime?.();
  if (!Number.isFinite(firstTs) || !Number.isFinite(lastTs) || end < firstTs || start > lastTs) return [];
  const clippedStart = Math.max(start, firstTs);
  const clippedEnd = Math.min(end, lastTs);
  const startPoint = interpolateRoute(points, clippedStart);
  const endPoint = interpolateRoute(points, clippedEnd);
  if (!startPoint || !endPoint) return [];
  const geometry = [[startPoint.lat, startPoint.lon]];
  for (const point of points) {
    const ts = point?.time?.getTime?.();
    if (Number.isFinite(ts) && ts > clippedStart && ts < clippedEnd) geometry.push([point.lat, point.lon]);
  }
  const last = geometry.at(-1);
  if (!last || last[0] !== endPoint.lat || last[1] !== endPoint.lon) geometry.push([endPoint.lat, endPoint.lon]);
  return geometry;
}

function pendingAnalysisRouteIds(routes, existingAnalysis, forceAll = false) {
  const ids = new Set((existingAnalysis || []).map(item => item.routeId));
  return (routes || []).filter(route => forceAll || !ids.has(route.id)).map(route => route.id);
}

function retainAnalysisForRoutes(existingAnalysis, routes) {
  const ids = new Set((routes || []).map(route => route.id));
  return (existingAnalysis || []).filter(item => ids.has(item.routeId));
}

// Rendering coordinates only: never write unwrapped longitudes into imported points.
function longitudeNear(longitude, reference) {
  return longitude + 360 * Math.round((reference - longitude) / 360);
}

function unwrapMapGeometry(coordinates, reference = coordinates[0]?.[1]) {
  let previous = reference;
  return coordinates.map(([lat, lon]) => {
    const longitude = longitudeNear(lon, previous);
    previous = longitude;
    return [lat, longitude];
  });
}

// Locate the correct world copy using the route at this time, not the map centre.
// This also keeps markers and clipped risk segments aligned after the crossing.
function mapPositionOnRoute(points, geometry, position) {
  if (!position || !points.length) return null;
  const timestamp = Number(position.time);
  let lo = 0, hi = points.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (Number(points[mid].time) <= timestamp) lo = mid;
    else hi = mid - 1;
  }
  return [position.lat, longitudeNear(position.lon, geometry[lo][1])];
}

function assessRouteQuality(route) {
  const points = route?.points || [];
  const issues = [];
  if (points.length < 2) return { level: 'red', issues: ['Route vide ou incomplète'] };

  const meta = route?.qualityMeta || {};
  let reversed = Number.isFinite(meta.reversedTimestamps) ? meta.reversedTimestamps : 0;
  let duplicates = Number.isFinite(meta.duplicateTimestamps) ? meta.duplicateTimestamps : 0;
  const gaps = [];

  if (!route?.qualityMeta) {
    for (let i = 1; i < points.length; i += 1) {
      const gap = points[i].time - points[i - 1].time;
      if (gap < 0) reversed += 1;
      else if (gap === 0) duplicates += 1;
      else gaps.push(gap);
    }
  } else {
    for (let i = 1; i < points.length; i += 1) {
      const gap = points[i].time - points[i - 1].time;
      if (gap > 0) gaps.push(gap);
    }
  }

  if (duplicates) issues.push(`${duplicates} doublon(s) d’horodatage fusionné(s)`);
  if (reversed) issues.push(`${reversed} date(s) inversée(s) dans le fichier source`);

  if (meta.normalizedLongitudes) issues.push(meta.normalizedLongitudes + ' longitude(s) source hors ±180° ramenée(s) dans ±180° (convention ±360°) ; points conservés');
  if (meta.windConvention) issues.push(meta.windConvention);
  if (meta.yearAssumption) issues.push('Dates : ' + meta.inferredYear + ' (' + meta.yearAssumption + '), ' + meta.dateInterpretation);
  if (meta.elapsedMismatches) issues.push(meta.elapsedMismatches + ' écart(s) entre dates et temps écoulé');
  const sorted = [...gaps].sort((a, b) => a - b);
  const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
  const largeGaps = gaps.filter(g => g > Math.max(6 * 3600000, median * 3)).length;
  if (largeGaps) issues.push(`${largeGaps} intervalle(s) temporel(s) important(s)`);

  const remainingInvalidPositions = points.filter(p => !Number.isFinite(p.lat) || !Number.isFinite(p.lon) || Math.abs(p.lat) > 90 || Math.abs(p.lon) > 180).length;
  const discardedInvalidPositions = Number.isFinite(meta.discardedInvalidPositions) ? meta.discardedInvalidPositions : 0;
  const invalidPosition = remainingInvalidPositions + discardedInvalidPositions;
  if (discardedInvalidPositions) issues.push(`${discardedInvalidPositions} position(s) invalide(s) écartée(s) à l’import`);
  if (remainingInvalidPositions) issues.push(`${remainingInvalidPositions} position(s) invalide(s) restante(s)`);

  const suspiciousSpeed = points.filter(p => Number.isFinite(p.sog) && (p.sog < 0 || p.sog > 45)).length;
  if (suspiciousSpeed) issues.push(`SOG suspecte sur ${suspiciousSpeed} point(s)`);

  const missingSog = points.filter(p => !Number.isFinite(p.sog)).length / points.length;
  const missingWind = points.filter(p => !Number.isFinite(p.tws)).length / points.length;
  if (missingSog > 0.5) issues.push('SOG absente sur plus de 50 % de la route');
  if (missingWind > 0.5) issues.push('Vent natif absent sur plus de 50 % de la route');

  const hasRedIssue = reversed > 0 || invalidPosition > 0 || suspiciousSpeed > 0;
  const hasOrangeIssue = meta.elapsedMismatches > 0 || largeGaps > 0 || missingSog > 0.5 || missingWind > 0.5;
  return { level: hasRedIssue ? 'red' : hasOrangeIssue ? 'orange' : 'green', issues };
}

const DIAGNOSTICS_SCHEMA_VERSION = 6;

function emptyModelStats() {
  return {
    calls: 0,
    cacheHits: 0,
    cacheMisses: 0,
    networkRequests: 0,
    responses: 0,
    unavailable: 0,
    errors: 0,
    seriesSamplesMin: null,
    seriesSamplesMax: null,
    seriesStartMin: null,
    seriesStartMax: null,
    seriesEndMin: null,
    seriesEndMax: null,
    seriesKeys: new Set(),
  };
}

function emptyWeatherStats() {
  return {
    calls: 0,
    cacheHits: 0,
    cacheMisses: 0,
    networkRequests: 0,
    responses: 0,
    unavailable: 0,
    errors: 0,
    byModel: {},
  };
}

function modelStats(stats, model) {
  if (!stats.byModel[model]) stats.byModel[model] = emptyModelStats();
  return stats.byModel[model];
}

function updateCounter(stats, model, key, amount = 1) {
  stats[key] += amount;
  modelStats(stats, model)[key] += amount;
}

function updateSeriesWindow(stats, model, sampleCount, startTimestamp, endTimestamp) {
  const target = modelStats(stats, model);
  const updateMin = (key, value) => {
    if (!Number.isFinite(value)) return;
    target[key] = target[key] == null ? value : Math.min(target[key], value);
  };
  const updateMax = (key, value) => {
    if (!Number.isFinite(value)) return;
    target[key] = target[key] == null ? value : Math.max(target[key], value);
  };
  updateMin('seriesSamplesMin', sampleCount);
  updateMax('seriesSamplesMax', sampleCount);
  updateMin('seriesStartMin', startTimestamp);
  updateMax('seriesStartMax', startTimestamp);
  updateMin('seriesEndMin', endTimestamp);
  updateMax('seriesEndMax', endTimestamp);
}

const state = {
  sessionStartedAt: Date.now(),
  weather: emptyWeatherStats(),
  currentAnalysis: null,
  lastAnalysis: null,
};

function forWeatherTargets(callback) {
  callback(state.weather);
  if (state.currentAnalysis) callback(state.currentAnalysis.weather);
}

function recordWeatherCall(model) {
  forWeatherTargets(stats => updateCounter(stats, model, 'calls'));
}

function recordWeatherCacheHit(model, { sampleCount, startTimestamp, endTimestamp } = {}) {
  forWeatherTargets(stats => {
    updateCounter(stats, model, 'cacheHits');
    updateSeriesWindow(stats, model, Number(sampleCount), Number(startTimestamp), Number(endTimestamp));
  });
}

function recordWeatherSeriesUse(model, key) {
  if (!key) return;
  forWeatherTargets(stats => modelStats(stats, model).seriesKeys.add(String(key)));
}

function recordWeatherCacheMiss(model) {
  forWeatherTargets(stats => updateCounter(stats, model, 'cacheMisses'));
}

function recordWeatherRequest(model) {
  forWeatherTargets(stats => updateCounter(stats, model, 'networkRequests'));
}

function recordWeatherResponse(model, { sampleCount, startTimestamp, endTimestamp } = {}) {
  forWeatherTargets(stats => {
    updateCounter(stats, model, 'responses');
    updateSeriesWindow(stats, model, Number(sampleCount), Number(startTimestamp), Number(endTimestamp));
  });
}

function recordWeatherUnavailable(model) {
  forWeatherTargets(stats => updateCounter(stats, model, 'unavailable'));
}

function recordWeatherError(model) {
  forWeatherTargets(stats => updateCounter(stats, model, 'errors'));
}

function startAnalysisDiagnostics({ routeCount = 0, jobCount = 0, sampleCounts = [] } = {}) {
  state.currentAnalysis = {
    startedAt: Date.now(),
    finishedAt: null,
    durationMs: null,
    status: 'running',
    routeCount,
    jobCount,
    sampleCounts: sampleCounts.map(item => ({
      routeIndex: item.routeIndex,
      source: item.source,
      count: item.count,
    })),
    weather: emptyWeatherStats(),
  };
}

function finishAnalysisDiagnostics(status = 'done') {
  if (!state.currentAnalysis) return;
  state.currentAnalysis.finishedAt = Date.now();
  state.currentAnalysis.durationMs = state.currentAnalysis.finishedAt - state.currentAnalysis.startedAt;
  state.currentAnalysis.status = status;
  state.lastAnalysis = state.currentAnalysis;
  state.currentAnalysis = null;
}

function haversineNm$1(a, b) {
  const rad = value => value * Math.PI / 180;
  const r = 3440.065;
  const p1 = rad(a.lat);
  const p2 = rad(b.lat);
  const dp = p2 - p1;
  const dl = rad(b.lon - a.lon);
  const x = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(x));
}

function routeDiagnostics(route, routeIndex) {
  const points = route?.points || [];
  if (!points.length) {
    return { routeIndex, source: route?.source || 'inconnue', pointCount: 0 };
  }

  let distanceNm = 0;
  let duplicateTimestamps = Number.isFinite(route?.qualityMeta?.duplicateTimestamps) ? route.qualityMeta.duplicateTimestamps : 0;
  let reversedTimestamps = Number.isFinite(route?.qualityMeta?.reversedTimestamps) ? route.qualityMeta.reversedTimestamps : 0;
  let invalidPositions = 0;
  const temporalMetaAvailable = route?.qualityMeta && (Number.isFinite(route.qualityMeta.duplicateTimestamps) || Number.isFinite(route.qualityMeta.reversedTimestamps));
  for (let i = 0; i < points.length; i += 1) {
    const point = points[i];
    if (!Number.isFinite(point.lat) || !Number.isFinite(point.lon) || Math.abs(point.lat) > 90 || Math.abs(point.lon) > 180) invalidPositions += 1;
    if (i > 0) {
      if (Number.isFinite(points[i - 1].lat) && Number.isFinite(points[i - 1].lon) && Number.isFinite(point.lat) && Number.isFinite(point.lon)) {
        distanceNm += haversineNm$1(points[i - 1], point);
      }
      if (!temporalMetaAvailable) {
        const gap = point.time?.getTime?.() - points[i - 1].time?.getTime?.();
        if (gap === 0) duplicateTimestamps += 1;
        else if (Number.isFinite(gap) && gap < 0) reversedTimestamps += 1;
      }
    }
  }

  const firstMs = points[0].time?.getTime?.();
  const lastMs = points.at(-1).time?.getTime?.();
  const durationHours = Number.isFinite(firstMs) && Number.isFinite(lastMs) && lastMs >= firstMs ? (lastMs - firstMs) / 3600000 : null;
  const sogs = points.map(point => point.sog).filter(Number.isFinite);
  const averageSogKt = sogs.length ? sogs.reduce((sum, value) => sum + value, 0) / sogs.length : null;
  const geometricAverageKt = durationHours > 0 ? distanceNm / durationHours : null;

  const fieldCoverage = {};
  for (const key of ['sog', 'tws', 'twd', 'twa', 'cog']) {
    const present = points.filter(point => Number.isFinite(point[key])).length;
    fieldCoverage[key] = Number((present / points.length * 100).toFixed(1));
  }
  fieldCoverage.sail = Number((points.filter(point => point.sail != null && String(point.sail).trim() !== '').length / points.length * 100).toFixed(1));

  return {
    routeIndex,
    source: route?.source || 'inconnue',
    nativeModel: route?.nativeModel || null,
    cycle: route?.cycle || null,
    pointCount: points.length,
    startUtc: Number.isFinite(firstMs) ? new Date(firstMs).toISOString() : null,
    endUtc: Number.isFinite(lastMs) ? new Date(lastMs).toISOString() : null,
    durationHours: durationHours == null ? null : Number(durationHours.toFixed(2)),
    distanceNm: Number(distanceNm.toFixed(2)),
    averageSogKt: averageSogKt == null ? null : Number(averageSogKt.toFixed(3)),
    geometricAverageKt: geometricAverageKt == null ? null : Number(geometricAverageKt.toFixed(3)),
    sogToGeometricRatio: averageSogKt != null && geometricAverageKt > 0 ? Number((averageSogKt / geometricAverageKt).toFixed(4)) : null,
    duplicateTimestamps,
    reversedTimestamps,
    deduplicatedTimestamps: Number.isFinite(route?.qualityMeta?.deduplicatedTimestamps) ? route.qualityMeta.deduplicatedTimestamps : 0,
    originalPointCount: Number.isFinite(route?.qualityMeta?.originalPointCount) ? route.qualityMeta.originalPointCount : points.length,
    invalidPositions: invalidPositions + (Number.isFinite(route?.qualityMeta?.discardedInvalidPositions) ? route.qualityMeta.discardedInvalidPositions : 0),
    discardedInvalidPositions: Number.isFinite(route?.qualityMeta?.discardedInvalidPositions) ? route.qualityMeta.discardedInvalidPositions : 0,
    normalizedLongitudes: Number.isFinite(route?.qualityMeta?.normalizedLongitudes) ? route.qualityMeta.normalizedLongitudes : 0,
    longitudeConvention: route?.qualityMeta?.longitudeConvention || 'canonical [-180,180]',
    dateInterpretation: route?.qualityMeta?.dateInterpretation || null,
    inferredYear: Number.isFinite(route?.qualityMeta?.inferredYear) ? route.qualityMeta.inferredYear : null,
    ...(route?.qualityMeta?.windConvention ? {
      windConvention: route.qualityMeta.windConvention,
      yearAssumption: route.qualityMeta.yearAssumption,
      elapsedChecked: route.qualityMeta.elapsedChecked,
      elapsedMismatches: route.qualityMeta.elapsedMismatches,
    } : {}),
    fieldCoveragePercent: fieldCoverage,
  };
}

function routeAnalysisDiagnostics(item, routeIndex) {
  const modelStats = {};
  for (const [model, value] of Object.entries(item?.summary?.byModel || {})) {
    modelStats[model] = {
      coveredSamples: value?.coverage || 0,
      coveragePercent: item.sampleCount ? Number(((value?.coverage || 0) / item.sampleCount * 100).toFixed(1)) : 0,
      averageTws: Number.isFinite(value?.avgTws) ? Number(value.avgTws.toFixed(3)) : null,
      maxTws: Number.isFinite(value?.maxTws) ? Number(value.maxTws.toFixed(3)) : null,
    };
  }

  const counts = { green: 0, orange: 0, red: 0, unknown: 0 };
  for (const event of item?.riskEvents || []) {
    if (event.level in counts) counts[event.level] += 1;
  }
  const coveredEvents = (item?.riskEvents || []).filter(event => event.level !== 'unknown');

  return {
    routeIndex,
    source: item?.source || item?.label || 'inconnue',
    sampleCount: item?.sampleCount || 0,
    qualityLevel: item?.quality?.level || null,
    qualityIssues: [...(item?.quality?.issues || [])],
    models: modelStats,
    critical: item?.summary?.critical ? {
      timestampUtc: new Date(item.summary.critical.timestamp).toISOString(),
      speedSpreadKt: Number(item.summary.critical.speedSpread.toFixed(3)),
      directionSpreadDeg: Number(item.summary.critical.directionSpread.toFixed(3)),
    } : null,
    riskEventCounts: counts,
    firstCoveredUtc: coveredEvents.length ? new Date(coveredEvents[0].timestamp).toISOString() : null,
    lastCoveredUtc: coveredEvents.length ? new Date(coveredEvents.at(-1).timestamp).toISOString() : null,
    analysisWindow: item?.coverageWindow ? {
      firstCoveredUtc: Number.isFinite(item.coverageWindow.firstCovered) ? new Date(item.coverageWindow.firstCovered).toISOString() : null,
      lastCoveredUtc: Number.isFinite(item.coverageWindow.lastCovered) ? new Date(item.coverageWindow.lastCovered).toISOString() : null,
      temporalCoveragePercent: Number.isFinite(item.coverageWindow.temporalCoveragePercent) ? Number(item.coverageWindow.temporalCoveragePercent.toFixed(1)) : 0,
      sampleCoveragePercent: Number.isFinite(item.coverageWindow.sampleCoveragePercent) ? Number(item.coverageWindow.sampleCoveragePercent.toFixed(1)) : 0,
      distanceCoveragePercent: Number.isFinite(item.coverageWindow.distanceCoveragePercent) ? Number(item.coverageWindow.distanceCoveragePercent.toFixed(1)) : 0,
      coveredDistanceNm: Number.isFinite(item.coverageWindow.coveredDistanceNm) ? Number(item.coverageWindow.coveredDistanceNm.toFixed(1)) : 0,
      totalDistanceNm: Number.isFinite(item.coverageWindow.totalDistanceNm) ? Number(item.coverageWindow.totalDistanceNm.toFixed(1)) : 0,
      complete: Boolean(item.coverageWindow.complete),
      limitingReason: item.coverageWindow.limitingReason || null,
      leadingReason: item.coverageWindow.leadingReason || null,
      trailingReason: item.coverageWindow.trailingReason || null,
      startsBeforeForecast: Boolean(item.coverageWindow.startsBeforeForecast),
      endsAfterForecast: Boolean(item.coverageWindow.endsAfterForecast),
      requestedSamples: item.coverageWindow.requestedSamples || 0,
      coveredSamples: item.coverageWindow.coveredSamples || 0,
    } : null,
    etaComparison: {
      comparable: item?.etaComparable !== false,
      thresholdNm: Number.isFinite(item?.arrivalThresholdNm) ? Number(item.arrivalThresholdNm.toFixed(1)) : null,
      maxSeparationNm: Number.isFinite(item?.arrivalMaxSeparationNm) ? Number(item.arrivalMaxSeparationNm.toFixed(1)) : null,
      status: item?.etaComparable === false ? 'different-arrivals' : 'comparable',
    },
    routeWindow: item?.routeWindow ? {
      startUtc: Number.isFinite(item.routeWindow.start) ? new Date(item.routeWindow.start).toISOString() : null,
      endUtc: Number.isFinite(item.routeWindow.end) ? new Date(item.routeWindow.end).toISOString() : null,
      distanceNm: Number.isFinite(item.routeWindow.distanceNm) ? Number(item.routeWindow.distanceNm.toFixed(1)) : null,
    } : null,
    riskProfile: item?.riskProfile ? {
      score: Number.isFinite(item.riskProfile.score) ? item.riskProfile.score : 0,
      level: item.riskProfile.level || null,
      coveragePercent: Number.isFinite(item.riskProfile.coveragePercent) ? Number(item.riskProfile.coveragePercent.toFixed(1)) : 0,
      evaluableEventCount: item.riskProfile.evaluableEventCount || 0,
      p90SpeedSpreadKt: Number.isFinite(item.riskProfile.p90SpeedSpread) ? Number(item.riskProfile.p90SpeedSpread.toFixed(3)) : null,
      p90DirectionSpreadDeg: Number.isFinite(item.riskProfile.p90DirectionSpread) ? Number(item.riskProfile.p90DirectionSpread.toFixed(3)) : null,
      redEventPercent: Number.isFinite(item.riskProfile.redEventPercent) ? Number(item.riskProfile.redEventPercent.toFixed(1)) : 0,
      sensitiveEventPercent: Number.isFinite(item.riskProfile.sensitiveEventPercent) ? Number(item.riskProfile.sensitiveEventPercent.toFixed(1)) : 0,
    } : null,
  };
}

function normalizeWeatherStats(weather) {
  const result = {
    calls: weather.calls,
    cacheHits: weather.cacheHits,
    cacheMisses: weather.cacheMisses,
    networkRequests: weather.networkRequests,
    responses: weather.responses,
    unavailable: weather.unavailable,
    errors: weather.errors,
    cacheHitPercent: weather.calls ? Number((weather.cacheHits / weather.calls * 100).toFixed(1)) : 0,
    byModel: {},
  };

  for (const [model, value] of Object.entries(weather.byModel || {})) {
    result.byModel[model] = {
      ...value,
      uniqueSeriesPositions: value.seriesKeys instanceof Set ? value.seriesKeys.size : 0,
      seriesStartMinUtc: Number.isFinite(value.seriesStartMin) ? new Date(value.seriesStartMin).toISOString() : null,
      seriesStartMaxUtc: Number.isFinite(value.seriesStartMax) ? new Date(value.seriesStartMax).toISOString() : null,
      seriesEndMinUtc: Number.isFinite(value.seriesEndMin) ? new Date(value.seriesEndMin).toISOString() : null,
      seriesEndMaxUtc: Number.isFinite(value.seriesEndMax) ? new Date(value.seriesEndMax).toISOString() : null,
    };
    delete result.byModel[model].seriesStartMin;
    delete result.byModel[model].seriesStartMax;
    delete result.byModel[model].seriesEndMin;
    delete result.byModel[model].seriesEndMax;
    delete result.byModel[model].seriesKeys;
  }
  result.uniqueSeriesPositionModelPairs = Object.values(result.byModel).reduce((sum, value) => sum + (value.uniqueSeriesPositions || 0), 0);
  return result;
}

function buildDiagnosticsReport({ pluginVersion, routes = [], routeAnalysis = [] } = {}) {
  const routeIndexById = new Map(routes.map((route, index) => [route.id, index + 1]));
  const activeAnalysis = state.currentAnalysis || state.lastAnalysis;
  return {
    schemaVersion: DIAGNOSTICS_SCHEMA_VERSION,
    pluginVersion: pluginVersion || null,
    generatedAtUtc: new Date().toISOString(),
    privacy: {
      localOnly: true,
      transmittedAutomatically: false,
      containsFileNames: false,
      containsCoordinates: false,
    },
    session: {
      startedAtUtc: new Date(state.sessionStartedAt).toISOString(),
      weather: normalizeWeatherStats(state.weather),
    },
    analysisRun: activeAnalysis ? {
      startedAtUtc: new Date(activeAnalysis.startedAt).toISOString(),
      finishedAtUtc: activeAnalysis.finishedAt ? new Date(activeAnalysis.finishedAt).toISOString() : null,
      durationMs: activeAnalysis.durationMs,
      status: activeAnalysis.status,
      routeCount: activeAnalysis.routeCount,
      jobCount: activeAnalysis.jobCount,
      sampleCounts: activeAnalysis.sampleCounts,
      weather: normalizeWeatherStats(activeAnalysis.weather),
    } : null,
    routes: routes.map((route, index) => routeDiagnostics(route, index + 1)),
    routeAnalysis: routeAnalysis.map((item, index) => routeAnalysisDiagnostics(item, routeIndexById.get(item.routeId) || index + 1)),
  };
}

/**
 * Petit contrôleur idempotent pour le cycle de vie du plugin.
 * Il permet d'utiliser à la fois onMount/onDestroy (API Windy actuelle)
 * et onopen/onclose lorsque l'hôte les déclenche, sans doubler les effets.
 */
function createPluginLifecycle({ onActivate, onDeactivate } = {}) {
  let active = false;

  return {
    activate() {
      if (active) return false;
      active = true;
      onActivate?.();
      return true;
    },
    deactivate() {
      if (!active) return false;
      active = false;
      onDeactivate?.();
      return true;
    },
    isActive() {
      return active;
    },
  };
}

function markerOpacityForPosition(position) {
  return position?.outOfRange ? 0.28 : 1;
}

const KNOTS_PER_MPS = 1.9438444924406;

function asArray(value) {
  if (Array.isArray(value)) return value;
  if (ArrayBuffer.isView(value)) return Array.from(value);
  return null;
}

function normalizeTimestamp(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  // Windy responses observed by the plugin use epoch milliseconds. Keep
  // compatibility with second-based epochs if the transport ever changes.
  return Math.abs(n) < 1e11 ? n * 1000 : n;
}

function metersPerSecondToKnots(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n * KNOTS_PER_MPS : null;
}

function signedAngularDifference(direction, course) {
  const d = Number(direction);
  const c = Number(course);
  if (!Number.isFinite(d) || !Number.isFinite(c)) return null;
  return ((d - c + 540) % 360) - 180;
}

function unwrapForecastPayload(raw) {
  return (
    raw?.data?.data ??
    raw?.data ??
    raw?.result?.data?.data ??
    raw?.result?.data ??
    raw?.result ??
    raw ??
    null
  );
}

function normalizeForecastSeries(raw) {
  const payload = unwrapForecastPayload(raw);
  if (!payload) throw new Error('Réponse météo vide');

  const ts = asArray(payload.ts ?? payload.timestamps);
  const wind = asArray(payload.wind ?? payload.windSpeed ?? payload.wind_speed);
  const windDir = asArray(payload.windDir ?? payload.windDirection ?? payload.wind_dir);

  if (!ts || !wind || !windDir) throw new Error('Structure météo non reconnue');

  const count = Math.min(ts.length, wind.length, windDir.length);
  const samples = [];
  for (let i = 0; i < count; i += 1) {
    const timestamp = normalizeTimestamp(ts[i]);
    const speedMps = Number(wind[i]);
    const direction = Number(windDir[i]);
    if (Number.isFinite(timestamp) && Number.isFinite(speedMps) && Number.isFinite(direction)) {
      samples.push({ timestamp, speedMps, direction: ((direction % 360) + 360) % 360 });
    }
  }
  samples.sort((a, b) => a.timestamp - b.timestamp);
  if (!samples.length) throw new Error('Aucun échantillon météo exploitable');
  return samples;
}


function forecastWindowStatus(samples, timestamp) {
  if (!Array.isArray(samples) || !samples.length) return 'no-data';
  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return 'no-data';
  if (ts < samples[0].timestamp) return 'before-forecast-window';
  if (ts > samples.at(-1).timestamp) return 'after-forecast-horizon';
  return 'inside';
}

function interpolateForecastSeries(samples, timestamp) {
  if (!Array.isArray(samples) || !samples.length) return null;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return null;
  if (ts < samples[0].timestamp || ts > samples.at(-1).timestamp) return null;
  if (ts === samples[0].timestamp) return { ...samples[0] };
  if (ts === samples.at(-1).timestamp) return { ...samples.at(-1) };

  let lo = 0;
  let hi = samples.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].timestamp <= ts) lo = mid;
    else hi = mid;
  }

  const a = samples[lo];
  const b = samples[hi];
  const fraction = (ts - a.timestamp) / (b.timestamp - a.timestamp || 1);
  const delta = ((b.direction - a.direction + 540) % 360) - 180;
  return {
    timestamp: ts,
    speedMps: a.speedMps + (b.speedMps - a.speedMps) * fraction,
    direction: (a.direction + delta * fraction + 360) % 360,
  };
}

function forecastValueAt(samples, timestamp, course) {
  const sample = interpolateForecastSeries(samples, timestamp);
  if (!sample) return null;
  return {
    tws: metersPerSecondToKnots(sample.speedMps),
    twd: sample.direction,
    twa: signedAngularDifference(sample.direction, course),
  };
}

const ROUTE_STYLES = [
  { color: '#2563eb', dashArray: null },
  { color: '#38bdf8', dashArray: '10 6' },
  { color: '#7c3aed', dashArray: '3 5' },
  { color: '#c026d3', dashArray: '12 4 3 4' },
  { color: '#facc15', dashArray: '18 6' },
  { color: '#64748b', dashArray: '2 4 8 4' },
];

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function routeStyleForIndex(index = 0) {
  const normalized = ((Number(index) || 0) % ROUTE_STYLES.length + ROUTE_STYLES.length) % ROUTE_STYLES.length;
  return { ...ROUTE_STYLES[normalized], index: normalized };
}

function nextRouteStyleIndex(routes = []) {
  const used = new Set(routes.map(route => Number(route?.styleIndex)).filter(Number.isInteger));
  for (let index = 0; index < ROUTE_STYLES.length; index += 1) {
    if (!used.has(index)) return index;
  }
  return routes.length % ROUTE_STYLES.length;
}

function focusableElements(container) {
  if (!container?.querySelectorAll) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(element => element?.getAttribute?.('aria-hidden') !== 'true');
}

function trapFocus(event, container, activeElement = globalThis.document?.activeElement) {
  if (event?.key !== 'Tab' || !container) return false;
  const elements = focusableElements(container);
  if (!elements.length) {
    event.preventDefault?.();
    container.focus?.();
    return true;
  }
  const first = elements[0];
  const last = elements[elements.length - 1];
  const outside = !container.contains?.(activeElement);
  if (event.shiftKey && (activeElement === first || outside)) {
    event.preventDefault?.();
    last.focus?.();
    return true;
  }
  if (!event.shiftKey && (activeElement === last || outside)) {
    event.preventDefault?.();
    first.focus?.();
    return true;
  }
  return false;
}

function selectFilesForImport(fileList, existingCount, maxRoutes = 6) {
  const files = Array.from(fileList || []);
  const remaining = Math.max(0, maxRoutes - Math.max(0, Number(existingCount) || 0));
  return {
    accepted: files.slice(0, remaining),
    ignoredCount: Math.max(0, files.length - remaining),
  };
}

function buildImportMessage({ warnings = [], errors = [], ignoredCount = 0, maxRoutes = 6 } = {}) {
  const lines = [...warnings, ...errors].filter(Boolean).map(String);
  if (ignoredCount > 0) {
    lines.push(`${ignoredCount} fichier(s) ignoré(s) : limite de ${maxRoutes} routes atteinte.`);
  }
  return lines.join('\n');
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

const { Map: Map_1, window: window_1 } = globals;

function add_css(target) {
	append_styles(target, "svelte-12lbbbr", ".eta-warning.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;flex-direction:column;gap:4px}.plugin__content.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{padding-bottom:24px}.topline.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:14px 0}.topline.svelte-12lbbbr small.svelte-12lbbbr.svelte-12lbbbr,.route-name.svelte-12lbbbr small.svelte-12lbbbr.svelte-12lbbbr{display:block;opacity:.7;font-size:11px}.import.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{position:relative;overflow:hidden;white-space:nowrap}.import.svelte-12lbbbr input.svelte-12lbbbr.svelte-12lbbbr{position:absolute;inset:0;opacity:0;cursor:pointer}.import.disabled.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{opacity:.45;pointer-events:none}.message.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{padding:8px 10px;margin:8px 0;border-left:3px solid #e96b36;background:rgba(255,255,255,.08);white-space:pre-line}.empty.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{opacity:.8;line-height:1.5}.routes.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{margin:8px 0 14px}.main-actions.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:12px}.analysis-button.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{width:100%;margin:0;min-height:38px;cursor:pointer}.map-risk-legend.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;gap:10px;flex-wrap:wrap;margin:-4px 0 12px;font-size:12px;opacity:.82}.map-risk-legend.svelte-12lbbbr i.svelte-12lbbbr.svelte-12lbbbr{display:inline-block;width:16px;height:5px;background:var(--risk);margin-right:4px;vertical-align:middle}.route-row.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:30px minmax(0,1fr) 38px 38px;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.12)}.route-name.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{min-width:0}.route-name.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.route-source-select.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{max-width:105px;border:0;border-bottom:1px dotted rgba(255,255,255,.45);background:transparent;color:inherit;font:inherit;padding:0 12px 0 0}.route-source-select.svelte-12lbbbr option.svelte-12lbbbr.svelte-12lbbbr{color:#111;background:#fff}.analysis-partial.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{margin:4px 0 8px;padding:6px 8px;border-radius:5px;background:rgba(255,159,26,.12)}.route-row.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{min-width:34px;min-height:34px;border:0;border-radius:6px;background:rgba(255,255,255,.08);color:inherit;cursor:pointer}.dot.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{width:12px;height:12px;border-radius:50%;display:inline-block}.route-line.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{width:25px;border-top:3px solid var(--route-color);display:inline-block}.route-style-1.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.route-style-3.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.route-style-4.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{border-top-style:dashed}.route-style-2.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.route-style-5.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{border-top-style:dotted}.dot.small.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{width:9px;height:9px;margin-right:5px}.table-scroll.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{overflow-x:auto}table.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{width:100%;border-collapse:collapse;font-size:11px;min-width:500px}th.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,td.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{border:1px solid rgba(255,255,255,.15);padding:7px 6px;vertical-align:top;text-align:left}th.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{background:rgba(255,255,255,.08);font-size:10px}td.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{white-space:pre-line;line-height:1.45}.route-data.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{min-width:110px}.hint.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{opacity:.7;font-size:12px;line-height:1.4;margin-top:8px}.w4vr-boat-wrap{background:none !important;border:none !important}.w4vr-boat{width:18px;height:22px;line-height:0;transform-origin:50% 50%;filter:drop-shadow(0 1px 1px rgba(0,0,0,.75))}.compare-grid.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;gap:10px;margin-top:12px}.compare-card.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--route-color);border-radius:8px;padding:7px 8px;background:rgba(255,255,255,.035)}.compare-head.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;align-items:center;gap:7px;min-width:0;margin-bottom:5px}.compare-head.svelte-12lbbbr .dot.svelte-12lbbbr.svelte-12lbbbr{width:10px;height:10px;border-radius:50%;background:var(--route-color);flex:0 0 auto}.compare-head.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr{white-space:nowrap}.card-file.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.router-strip.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:54px 1fr;gap:6px;align-items:start;margin-bottom:6px}.section-label.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{font-size:11px;text-transform:uppercase;opacity:.65;font-weight:700}.router-values.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{font-size:11.5px;line-height:1.45;white-space:pre-line;font-variant-numeric:tabular-nums}.models-grid.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.model-box.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{min-width:0;border:1px solid rgba(255,255,255,.12);border-radius:6px;padding:5px}.model-box.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr{display:block;font-size:11px;margin-bottom:3px}.model-box.svelte-12lbbbr span.svelte-12lbbbr.svelte-12lbbbr{display:block;font-size:11px;line-height:1.35;white-space:pre-line}.analysis-overlay.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{position:fixed;inset:54px 2vw 18px;z-index:10000;background:rgba(3,16,24,.72);display:flex;align-items:stretch;justify-content:center;padding:14px;backdrop-filter:blur(3px)}.analysis-window.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr:focus{outline:none}button.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr:focus-visible,.button.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr:focus-visible,[role=\"button\"].svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr:focus-visible{outline:2px solid #fff;outline-offset:2px}.analysis-window.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{width:min(1180px,100%);overflow:auto;border:1px solid rgba(255,255,255,.2);border-radius:12px;background:#102632;color:#f2f8fa;box-shadow:0 18px 60px rgba(0,0,0,.55);padding:14px}.analysis-head.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;align-items:flex-start;gap:12px;padding-bottom:11px;border-bottom:1px solid rgba(255,255,255,.14)}.analysis-head.svelte-12lbbbr>div.svelte-12lbbbr.svelte-12lbbbr{min-width:0;flex:1}.analysis-head.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr{display:block;font-size:18px}.analysis-head.svelte-12lbbbr small.svelte-12lbbbr.svelte-12lbbbr{display:block;opacity:.68;margin-top:3px}.analysis-head.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{width:38px;height:38px;border:0;border-radius:7px;background:rgba(255,255,255,.1);color:inherit;font-size:25px;cursor:pointer}.analysis-summary.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:120px minmax(240px,1fr) minmax(180px,.6fr);gap:8px;margin:12px 0}.analysis-summary.svelte-12lbbbr>div.svelte-12lbbbr.svelte-12lbbbr{padding:9px 11px;border:1px solid rgba(255,255,255,.13);border-radius:8px;background:rgba(255,255,255,.045)}.analysis-summary.svelte-12lbbbr span.svelte-12lbbbr.svelte-12lbbbr{display:block;font-size:11px;text-transform:uppercase;opacity:.65;margin-bottom:4px}.analysis-summary.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr{font-size:13px}.analysis-section.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{border:1px solid rgba(255,255,255,.13);border-radius:9px;background:rgba(255,255,255,.035);padding:10px;margin-bottom:10px}.analysis-section.svelte-12lbbbr h3.svelte-12lbbbr.svelte-12lbbbr{font-size:13px;margin:0 0 9px}.analysis-table-scroll.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{overflow-x:auto}.analysis-table.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{min-width:900px;font-size:12px}.analysis-table.svelte-12lbbbr th.svelte-12lbbbr.svelte-12lbbbr{white-space:nowrap}.analysis-table.svelte-12lbbbr td.svelte-12lbbbr.svelte-12lbbbr{white-space:pre-line}.analysis-columns.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:minmax(320px,.85fr) minmax(460px,1.15fr);gap:10px}.analysis-columns.svelte-12lbbbr .analysis-section.svelte-12lbbbr.svelte-12lbbbr{margin-bottom:0}.wind-bars.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;gap:8px}.wind-row.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:95px 1fr 58px;gap:8px;align-items:center;font-size:11px}.wind-row.svelte-12lbbbr>div.svelte-12lbbbr.svelte-12lbbbr{height:9px;border-radius:5px;background:rgba(255,255,255,.1);overflow:hidden}.wind-row.svelte-12lbbbr i.svelte-12lbbbr.svelte-12lbbbr{display:block;height:100%;border-radius:5px}.wind-row.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr{text-align:right;font-variant-numeric:tabular-nums}.analysis-hint.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.analysis-foot.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{font-size:12px;opacity:.66;line-height:1.4}.snapshot-table.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{min-width:560px}.analysis-foot.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{padding:11px 3px 2px}.full-weather.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{margin-top:10px}.full-weather-head.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;justify-content:space-between;gap:12px;align-items:center}.full-weather-head.svelte-12lbbbr h3.svelte-12lbbbr.svelte-12lbbbr{margin:0 0 3px}.full-weather-head.svelte-12lbbbr p.svelte-12lbbbr.svelte-12lbbbr{margin:0;font-size:12px;opacity:.66}.full-weather-head.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{white-space:nowrap}.full-weather-actions.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;gap:7px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.progress.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{height:7px;margin:10px 0;border-radius:5px;background:rgba(255,255,255,.1);overflow:hidden}.progress.svelte-12lbbbr i.svelte-12lbbbr.svelte-12lbbbr{display:block;height:100%;background:#ff8a00;transition:width .2s}.full-weather-table.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{min-width:880px}.full-weather-table.svelte-12lbbbr small.svelte-12lbbbr.svelte-12lbbbr{font-weight:400;opacity:.65}.analysis-error.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{color:#ff8d8d;font-size:11px}.visual-window.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{max-width:1050px}.visual-empty.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{padding:40px 10px;text-align:center}.visual-empty.svelte-12lbbbr p.svelte-12lbbbr.svelte-12lbbbr{opacity:.7}.global-alert.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:flex;gap:12px;align-items:center;margin:14px 0;padding:12px;border-radius:9px;background:rgba(255,255,255,.055)}.global-alert.svelte-12lbbbr>i.svelte-12lbbbr.svelte-12lbbbr,.timeline-list.svelte-12lbbbr button.svelte-12lbbbr>i.svelte-12lbbbr{width:16px;height:16px;border-radius:50%;background:var(--risk);box-shadow:0 0 0 5px color-mix(in srgb,var(--risk) 18%,transparent);flex:0 0 auto}.global-alert.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr,.global-alert.svelte-12lbbbr span.svelte-12lbbbr.svelte-12lbbbr{display:block}.global-alert.svelte-12lbbbr span.svelte-12lbbbr.svelte-12lbbbr{font-size:11px;opacity:.72;margin-top:2px}.risk-green.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{--risk:#31c96b}.risk-orange.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{--risk:#ff9f1a}.risk-red.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{--risk:#ef4444}.risk-unknown.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{--risk:#8a9ba3}.visual-routes.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.visual-route.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{border-left:5px solid var(--risk);border-radius:8px;background:rgba(255,255,255,.05);padding:10px}.visual-route.svelte-12lbbbr header.svelte-12lbbbr.svelte-12lbbbr{display:flex;justify-content:space-between;gap:7px;align-items:center}.visual-route.svelte-12lbbbr header span.svelte-12lbbbr.svelte-12lbbbr{font-size:11px;border-radius:10px;padding:3px 7px;background:color-mix(in srgb,var(--risk) 18%,transparent)}.visual-route.svelte-12lbbbr p.svelte-12lbbbr.svelte-12lbbbr{font-size:12px;margin:7px 0 3px}.visual-route.svelte-12lbbbr small.svelte-12lbbbr.svelte-12lbbbr{opacity:.65}.risk-meter.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{height:7px;border-radius:5px;background:rgba(255,255,255,.1);overflow:hidden;margin:9px 0}.risk-meter.svelte-12lbbbr i.svelte-12lbbbr.svelte-12lbbbr{display:block;height:100%;background:var(--risk)}.visual-timeline.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.quality-list.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{margin-top:14px}.visual-timeline.svelte-12lbbbr h3.svelte-12lbbbr.svelte-12lbbbr,.quality-list.svelte-12lbbbr h3.svelte-12lbbbr.svelte-12lbbbr{font-size:13px;margin:0 0 8px}.timeline-list.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.timeline-list.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:18px 90px 1fr;align-items:center;gap:7px;text-align:left;border:0;border-radius:7px;padding:9px;background:rgba(255,255,255,.055);color:inherit;cursor:pointer}.timeline-list.svelte-12lbbbr button span.svelte-12lbbbr.svelte-12lbbbr{font-size:11px;opacity:.7}.quality-list.svelte-12lbbbr>div.svelte-12lbbbr.svelte-12lbbbr{display:grid;grid-template-columns:150px 1fr;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:12px}.quality-list.svelte-12lbbbr span.svelte-12lbbbr.svelte-12lbbbr{opacity:.7}.visual-actions.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{text-align:right;margin-top:14px}@media(max-width:420px){.models-grid.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}.router-strip.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}}@media(max-width:780px){.plugin__content.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{padding:0 10px 28px}button.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.button.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.route-row.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{min-height:44px;touch-action:manipulation}.route-row.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:30px minmax(0,1fr) 44px 44px;gap:8px;padding:9px 0}.analysis-overlay.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{inset:44px 0 0;padding:0}.analysis-window.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{border-radius:0;border-left:0;border-right:0;padding:12px;overscroll-behavior:contain}.analysis-head.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{position:sticky;top:-12px;z-index:4;background:#102632;padding-top:12px}.analysis-head.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{width:44px;height:44px}.analysis-summary.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}.analysis-columns.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}.visual-routes.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr 1fr}.timeline-list.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}.analysis-table-scroll.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{-webkit-overflow-scrolling:touch;scrollbar-width:thin}.analysis-table.svelte-12lbbbr th.svelte-12lbbbr.svelte-12lbbbr:first-child,.analysis-table.svelte-12lbbbr td.svelte-12lbbbr.svelte-12lbbbr:first-child{position:sticky;left:0;z-index:2;background:#17313d}.analysis-table.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.analysis-hint.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.analysis-foot.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.hint.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.full-weather-head.svelte-12lbbbr p.svelte-12lbbbr.svelte-12lbbbr,.visual-route.svelte-12lbbbr p.svelte-12lbbbr.svelte-12lbbbr,.quality-list.svelte-12lbbbr>div.svelte-12lbbbr.svelte-12lbbbr,.timeline-list.svelte-12lbbbr button span.svelte-12lbbbr.svelte-12lbbbr{font-size:14px}.analysis-table.svelte-12lbbbr th.svelte-12lbbbr.svelte-12lbbbr{font-size:13px}.full-weather-head.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{align-items:stretch;flex-direction:column}.full-weather-head.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{width:100%}.timeline-list.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{min-height:52px;grid-template-columns:18px 100px 1fr}}@media(max-width:480px){.main-actions.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr,.visual-routes.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}.quality-list.svelte-12lbbbr>div.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}.topline.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{align-items:stretch;flex-direction:column}.topline.svelte-12lbbbr .button.svelte-12lbbbr.svelte-12lbbbr,.import.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{width:100%;text-align:center}.models-grid.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:1fr}.model-box.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{padding:9px}.model-box.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr,.model-box.svelte-12lbbbr span.svelte-12lbbbr.svelte-12lbbbr{font-size:12px}.analysis-head.svelte-12lbbbr strong.svelte-12lbbbr.svelte-12lbbbr{font-size:16px}.analysis-section.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{padding:8px}.wind-row.svelte-12lbbbr.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:78px 1fr 48px;gap:6px}.timeline-list.svelte-12lbbbr button.svelte-12lbbbr.svelte-12lbbbr{grid-template-columns:18px 1fr}.timeline-list.svelte-12lbbbr button span.svelte-12lbbbr.svelte-12lbbbr{grid-column:2}}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[76] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[79] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[76] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[76] = list[i];
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[86] = list[i];
	return child_ctx;
}

function get_each_context_5(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[86] = list[i];
	return child_ctx;
}

function get_each_context_6(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[91] = list[i];
	return child_ctx;
}

function get_each_context_7(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[86] = list[i];
	return child_ctx;
}

function get_each_context_8(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[86] = list[i];
	return child_ctx;
}

function get_each_context_9(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[91] = list[i];
	return child_ctx;
}

function get_each_context_10(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[91] = list[i];
	return child_ctx;
}

function get_each_context_11(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[91] = list[i];
	return child_ctx;
}

function get_each_context_12(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[86] = list[i];
	return child_ctx;
}

function get_each_context_13(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[91] = list[i];
	return child_ctx;
}

function get_each_context_14(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[108] = list[i];
	return child_ctx;
}

// (14:2) {#if message}
function create_if_block_13(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*message*/ ctx[2]);
			attr(div, "class", "message svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*message*/ 4) set_data(t, /*message*/ ctx[2]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (18:2) {:else}
function create_else_block_2(ctx) {
	let div0;
	let each_blocks_1 = [];
	let each0_lookup = new Map_1();
	let t0;
	let div1;
	let button0;
	let t2;
	let button1;
	let t4;
	let t5;
	let div2;
	let each_blocks = [];
	let each1_lookup = new Map_1();
	let t6;
	let p;
	let mounted;
	let dispose;
	let each_value_13 = ensure_array_like(/*routes*/ ctx[0]);
	const get_key = ctx => /*route*/ ctx[91].id;

	for (let i = 0; i < each_value_13.length; i += 1) {
		let child_ctx = get_each_context_13(ctx, each_value_13, i);
		let key = get_key(child_ctx);
		each0_lookup.set(key, each_blocks_1[i] = create_each_block_13(key, child_ctx));
	}

	let if_block = /*routeAnalysis*/ ctx[7].length && create_if_block_12();
	let each_value_11 = ensure_array_like(/*routes*/ ctx[0]);
	const get_key_1 = ctx => /*route*/ ctx[91].id;

	for (let i = 0; i < each_value_11.length; i += 1) {
		let child_ctx = get_each_context_11(ctx, each_value_11, i);
		let key = get_key_1(child_ctx);
		each1_lookup.set(key, each_blocks[i] = create_each_block_11(key, child_ctx));
	}

	return {
		c() {
			div0 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t0 = space();
			div1 = element("div");
			button0 = element("button");
			button0.textContent = "Analyse complète";
			t2 = space();
			button1 = element("button");
			button1.textContent = "Synthèse visuelle";
			t4 = space();
			if (if_block) if_block.c();
			t5 = space();
			div2 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t6 = space();
			p = element("p");
			p.textContent = "TWS en nœuds · TWD/TWA en degrés. La météo est recalculée après stabilisation du slider, pas à chaque pixel de déplacement.";
			attr(div0, "class", "routes svelte-12lbbbr");
			attr(button0, "class", "analysis-button button button--variant-orange svelte-12lbbbr");
			attr(button1, "class", "analysis-button button svelte-12lbbbr");
			attr(div1, "class", "main-actions svelte-12lbbbr");
			attr(div2, "class", "compare-grid svelte-12lbbbr");
			attr(p, "class", "hint svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div0, anchor);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div0, null);
				}
			}

			insert(target, t0, anchor);
			insert(target, div1, anchor);
			append(div1, button0);
			append(div1, t2);
			append(div1, button1);
			insert(target, t4, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, t5, anchor);
			insert(target, div2, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div2, null);
				}
			}

			insert(target, t6, anchor);
			insert(target, p, anchor);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*openAnalysis*/ ctx[14]),
					listen(button1, "click", /*openVisual*/ ctx[16])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 | dirty[1] & /*removeRoute, toggleRoute, updateRouteSource*/ 14) {
				each_value_13 = ensure_array_like(/*routes*/ ctx[0]);
				each_blocks_1 = update_keyed_each(each_blocks_1, dirty, get_key, 1, ctx, each_value_13, each0_lookup, div0, destroy_block, create_each_block_13, null, get_each_context_13);
			}

			if (/*routeAnalysis*/ ctx[7].length) {
				if (if_block) ; else {
					if_block = create_if_block_12();
					if_block.c();
					if_block.m(t5.parentNode, t5);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*routes, MODELS*/ 2049) {
				each_value_11 = ensure_array_like(/*routes*/ ctx[0]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key_1, 1, ctx, each_value_11, each1_lookup, div2, destroy_block, create_each_block_11, null, get_each_context_11);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t0);
				detach(div1);
				detach(t4);
				detach(t5);
				detach(div2);
				detach(t6);
				detach(p);
			}

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].d();
			}

			if (if_block) if_block.d(detaching);

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (16:2) {#if routes.length === 0}
function create_if_block_10(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Ajoutez jusqu’à six routes Dorado / Avalon / VRZen / eSail4VR / ZEZO / SERMAR. Quatre routes peuvent être visibles simultanément.";
			attr(p, "class", "empty svelte-12lbbbr");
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

// (23:263) {#each ROUTE_SOURCES as source}
function create_each_block_14(ctx) {
	let option;

	return {
		c() {
			option = element("option");
			option.textContent = `${/*source*/ ctx[108]}`;
			option.__value = /*source*/ ctx[108];
			set_input_value(option, option.__value);
			attr(option, "class", "svelte-12lbbbr");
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

// (20:6) {#each routes as route (route.id)}
function create_each_block_13(key_1, ctx) {
	let div1;
	let span;
	let span_class_value;
	let span_style_value;
	let t0;
	let div0;
	let strong;
	let t1_value = /*route*/ ctx[91].name + "";
	let t1;
	let strong_title_value;
	let small;
	let select;
	let select_aria_label_value;
	let select_value_value;
	let t2;
	let t3_value = /*route*/ ctx[91].points.length + "";
	let t3;
	let t4;
	let t5_value = routeMeta(/*route*/ ctx[91]) + "";
	let t5;
	let t6;
	let button0;
	let t7_value = (/*route*/ ctx[91].visible ? '👁' : '○') + "";
	let t7;
	let button0_title_value;
	let t8;
	let button1;
	let t10;
	let mounted;
	let dispose;
	let each_value_14 = ensure_array_like(ROUTE_SOURCES);
	let each_blocks = [];

	for (let i = 0; i < each_value_14.length; i += 1) {
		each_blocks[i] = create_each_block_14(get_each_context_14(ctx, each_value_14, i));
	}

	function change_handler(...args) {
		return /*change_handler*/ ctx[37](/*route*/ ctx[91], ...args);
	}

	function click_handler() {
		return /*click_handler*/ ctx[38](/*route*/ ctx[91]);
	}

	function click_handler_1() {
		return /*click_handler_1*/ ctx[39](/*route*/ ctx[91]);
	}

	return {
		key: key_1,
		first: null,
		c() {
			div1 = element("div");
			span = element("span");
			t0 = space();
			div0 = element("div");
			strong = element("strong");
			t1 = text(t1_value);
			small = element("small");
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t2 = text(" · ");
			t3 = text(t3_value);
			t4 = text(" pts · ");
			t5 = text(t5_value);
			t6 = space();
			button0 = element("button");
			t7 = text(t7_value);
			t8 = space();
			button1 = element("button");
			button1.textContent = "×";
			t10 = space();
			attr(span, "class", span_class_value = "" + (null_to_empty(`route-line route-style-${/*route*/ ctx[91].styleIndex ?? 0}`) + " svelte-12lbbbr"));
			attr(span, "style", span_style_value = `--route-color:${/*route*/ ctx[91].color}`);
			attr(strong, "title", strong_title_value = /*route*/ ctx[91].name);
			attr(strong, "class", "svelte-12lbbbr");
			attr(select, "class", "route-source-select svelte-12lbbbr");
			attr(select, "aria-label", select_aria_label_value = `Source de ${/*route*/ ctx[91].name}`);
			attr(small, "class", "svelte-12lbbbr");
			attr(div0, "class", "route-name svelte-12lbbbr");
			attr(button0, "title", button0_title_value = /*route*/ ctx[91].visible ? 'Masquer' : 'Afficher');
			attr(button0, "class", "svelte-12lbbbr");
			attr(button1, "title", "Supprimer");
			attr(button1, "class", "svelte-12lbbbr");
			attr(div1, "class", "route-row svelte-12lbbbr");
			this.first = div1;
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, span);
			append(div1, t0);
			append(div1, div0);
			append(div0, strong);
			append(strong, t1);
			append(div0, small);
			append(small, select);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select, null);
				}
			}

			select_option(select, /*route*/ ctx[91].source);
			append(small, t2);
			append(small, t3);
			append(small, t4);
			append(small, t5);
			append(div1, t6);
			append(div1, button0);
			append(button0, t7);
			append(div1, t8);
			append(div1, button1);
			append(div1, t10);

			if (!mounted) {
				dispose = [
					listen(select, "change", change_handler),
					listen(button0, "click", click_handler),
					listen(button1, "click", click_handler_1)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*routes*/ 1 && span_class_value !== (span_class_value = "" + (null_to_empty(`route-line route-style-${/*route*/ ctx[91].styleIndex ?? 0}`) + " svelte-12lbbbr"))) {
				attr(span, "class", span_class_value);
			}

			if (dirty[0] & /*routes*/ 1 && span_style_value !== (span_style_value = `--route-color:${/*route*/ ctx[91].color}`)) {
				attr(span, "style", span_style_value);
			}

			if (dirty[0] & /*routes*/ 1 && t1_value !== (t1_value = /*route*/ ctx[91].name + "")) set_data(t1, t1_value);

			if (dirty[0] & /*routes*/ 1 && strong_title_value !== (strong_title_value = /*route*/ ctx[91].name)) {
				attr(strong, "title", strong_title_value);
			}

			if (dirty[0] & /*routes*/ 1 && select_aria_label_value !== (select_aria_label_value = `Source de ${/*route*/ ctx[91].name}`)) {
				attr(select, "aria-label", select_aria_label_value);
			}

			if (dirty[0] & /*routes*/ 1 && select_value_value !== (select_value_value = /*route*/ ctx[91].source)) {
				select_option(select, /*route*/ ctx[91].source);
			}

			if (dirty[0] & /*routes*/ 1 && t3_value !== (t3_value = /*route*/ ctx[91].points.length + "")) set_data(t3, t3_value);
			if (dirty[0] & /*routes*/ 1 && t5_value !== (t5_value = routeMeta(/*route*/ ctx[91]) + "")) set_data(t5, t5_value);
			if (dirty[0] & /*routes*/ 1 && t7_value !== (t7_value = (/*route*/ ctx[91].visible ? '👁' : '○') + "")) set_data(t7, t7_value);

			if (dirty[0] & /*routes*/ 1 && button0_title_value !== (button0_title_value = /*route*/ ctx[91].visible ? 'Masquer' : 'Afficher')) {
				attr(button0, "title", button0_title_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (34:4) {#if routeAnalysis.length}
function create_if_block_12(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.innerHTML = `<span class="risk-green svelte-12lbbbr"><i class="svelte-12lbbbr"></i>accord</span><span class="risk-orange svelte-12lbbbr"><i class="svelte-12lbbbr"></i>vigilance</span><span class="risk-red svelte-12lbbbr"><i class="svelte-12lbbbr"></i>divergence</span><span class="risk-unknown svelte-12lbbbr"><i class="svelte-12lbbbr"></i>sans couverture</span>`;
			attr(div, "class", "map-risk-legend svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (38:8) {#if route.visible}
function create_if_block_11(ctx) {
	let article;
	let div0;
	let span0;
	let t0;
	let strong;
	let t1_value = /*route*/ ctx[91].source + "";
	let t1;
	let small;
	let t2_value = shortName(/*route*/ ctx[91].name) + "";
	let t2;
	let small_title_value;
	let t3;
	let div2;
	let span1;
	let t5;
	let div1;
	let t6_value = compactRouteSummary(/*route*/ ctx[91].position) + "";
	let t6;
	let t7;
	let div3;
	let t8;
	let article_style_value;
	let each_value_12 = ensure_array_like(/*MODELS*/ ctx[11]);
	let each_blocks = [];

	for (let i = 0; i < each_value_12.length; i += 1) {
		each_blocks[i] = create_each_block_12(get_each_context_12(ctx, each_value_12, i));
	}

	return {
		c() {
			article = element("article");
			div0 = element("div");
			span0 = element("span");
			t0 = space();
			strong = element("strong");
			t1 = text(t1_value);
			small = element("small");
			t2 = text(t2_value);
			t3 = space();
			div2 = element("div");
			span1 = element("span");
			span1.textContent = "Routeur";
			t5 = space();
			div1 = element("div");
			t6 = text(t6_value);
			t7 = space();
			div3 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t8 = space();
			attr(span0, "class", "dot svelte-12lbbbr");
			attr(strong, "class", "svelte-12lbbbr");
			attr(small, "class", "card-file svelte-12lbbbr");
			attr(small, "title", small_title_value = /*route*/ ctx[91].name);
			attr(div0, "class", "compare-head svelte-12lbbbr");
			attr(span1, "class", "section-label svelte-12lbbbr");
			attr(div1, "class", "router-values svelte-12lbbbr");
			attr(div2, "class", "router-strip svelte-12lbbbr");
			attr(div3, "class", "models-grid svelte-12lbbbr");
			attr(article, "class", "compare-card svelte-12lbbbr");
			attr(article, "style", article_style_value = `--route-color:${/*route*/ ctx[91].color}`);
		},
		m(target, anchor) {
			insert(target, article, anchor);
			append(article, div0);
			append(div0, span0);
			append(div0, t0);
			append(div0, strong);
			append(strong, t1);
			append(div0, small);
			append(small, t2);
			append(article, t3);
			append(article, div2);
			append(div2, span1);
			append(div2, t5);
			append(div2, div1);
			append(div1, t6);
			append(article, t7);
			append(article, div3);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div3, null);
				}
			}

			append(article, t8);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && t1_value !== (t1_value = /*route*/ ctx[91].source + "")) set_data(t1, t1_value);
			if (dirty[0] & /*routes*/ 1 && t2_value !== (t2_value = shortName(/*route*/ ctx[91].name) + "")) set_data(t2, t2_value);

			if (dirty[0] & /*routes*/ 1 && small_title_value !== (small_title_value = /*route*/ ctx[91].name)) {
				attr(small, "title", small_title_value);
			}

			if (dirty[0] & /*routes*/ 1 && t6_value !== (t6_value = compactRouteSummary(/*route*/ ctx[91].position) + "")) set_data(t6, t6_value);

			if (dirty[0] & /*routes, MODELS*/ 2049) {
				each_value_12 = ensure_array_like(/*MODELS*/ ctx[11]);
				let i;

				for (i = 0; i < each_value_12.length; i += 1) {
					const child_ctx = get_each_context_12(ctx, each_value_12, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_12(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div3, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_12.length;
			}

			if (dirty[0] & /*routes*/ 1 && article_style_value !== (article_style_value = `--route-color:${/*route*/ ctx[91].color}`)) {
				attr(article, "style", article_style_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(article);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (49:12) {#each MODELS as model}
function create_each_block_12(ctx) {
	let div;
	let strong;
	let t1;
	let span;
	let t2_value = modelSummary(/*route*/ ctx[91].weather?.[/*model*/ ctx[86].id]) + "";
	let t2;
	let t3;

	return {
		c() {
			div = element("div");
			strong = element("strong");
			strong.textContent = `${/*model*/ ctx[86].label}`;
			t1 = space();
			span = element("span");
			t2 = text(t2_value);
			t3 = space();
			attr(strong, "class", "svelte-12lbbbr");
			attr(span, "class", "svelte-12lbbbr");
			attr(div, "class", "model-box svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, strong);
			append(div, t1);
			append(div, span);
			append(span, t2);
			append(div, t3);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && t2_value !== (t2_value = modelSummary(/*route*/ ctx[91].weather?.[/*model*/ ctx[86].id]) + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (37:6) {#each routes as route (route.id)}
function create_each_block_11(key_1, ctx) {
	let first;
	let if_block_anchor;
	let if_block = /*route*/ ctx[91].visible && create_if_block_11(ctx);

	return {
		key: key_1,
		first: null,
		c() {
			first = empty();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			this.first = first;
		},
		m(target, anchor) {
			insert(target, first, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (/*route*/ ctx[91].visible) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_11(ctx);
					if_block.c();
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(first);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (64:0) {#if analysisOpen}
function create_if_block_4(ctx) {
	let div13;
	let div12;
	let header;
	let div0;
	let t2;
	let button0;
	let t4;
	let div4;
	let div1;
	let span0;
	let strong1;
	let t6_value = /*routes*/ ctx[0].length + "";
	let t6;
	let t7;
	let div2;
	let span1;
	let strong2;
	let t9_value = /*commonWindow*/ ctx[29](/*routes*/ ctx[0]) + "";
	let t9;
	let t10;
	let div3;
	let span2;
	let strong3;
	let t12_value = formatLocalDateTime(/*currentTimestamp*/ ctx[1]) + "";
	let t12;
	let t13;
	let section0;
	let h30;
	let t15;
	let div5;
	let table0;
	let thead0;
	let t26;
	let tbody0;
	let t27;
	let div8;
	let section1;
	let h31;
	let t29;
	let div6;
	let t30;
	let p0;
	let t32;
	let section2;
	let h32;
	let t34;
	let div7;
	let table1;
	let thead1;
	let tr1;
	let th10;
	let t36;
	let tbody1;
	let t37;
	let section3;
	let div11;
	let div9;
	let t40;
	let div10;
	let button1;
	let t41;
	let button1_disabled_value;
	let t42;
	let button2;

	let t43_value = (/*analysisStatus*/ ctx[5] === 'running'
	? `Analyse ${/*analysisProgress*/ ctx[6]}%`
	: /*analysisStatus*/ ctx[5] === 'done'
		? 'Actualiser'
		: /*analysisStatus*/ ctx[5] === 'partial'
			? 'Compléter l’analyse'
			: 'Lancer l’analyse') + "";

	let t43;
	let button2_disabled_value;
	let t44;
	let t45;
	let t46;
	let t47;
	let footer;
	let mounted;
	let dispose;
	let each_value_10 = ensure_array_like(/*routes*/ ctx[0]);
	let each_blocks_3 = [];

	for (let i = 0; i < each_value_10.length; i += 1) {
		each_blocks_3[i] = create_each_block_10(get_each_context_10(ctx, each_value_10, i));
	}

	let each_value_9 = ensure_array_like(/*routes*/ ctx[0]);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_9.length; i += 1) {
		each_blocks_2[i] = create_each_block_9(get_each_context_9(ctx, each_value_9, i));
	}

	let each_value_8 = ensure_array_like(/*MODELS*/ ctx[11]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_8.length; i += 1) {
		each_blocks_1[i] = create_each_block_8(get_each_context_8(ctx, each_value_8, i));
	}

	let each_value_6 = ensure_array_like(/*routes*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value_6.length; i += 1) {
		each_blocks[i] = create_each_block_6(get_each_context_6(ctx, each_value_6, i));
	}

	let if_block0 = /*analysisStatus*/ ctx[5] === 'running' && create_if_block_9(ctx);
	let if_block1 = /*analysisStatus*/ ctx[5] === 'error' && create_if_block_8();

	function select_block_type_1(ctx, dirty) {
		if (/*routeAnalysis*/ ctx[7].length) return create_if_block_5;
		if (/*analysisStatus*/ ctx[5] === 'idle') return create_if_block_7;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block2 = current_block_type && current_block_type(ctx);

	return {
		c() {
			div13 = element("div");
			div12 = element("div");
			header = element("header");
			div0 = element("div");
			div0.innerHTML = `<strong id="analysis-dialog-title" class="svelte-12lbbbr">Analyse météo complète</strong><small class="svelte-12lbbbr">Routes importées · valeurs natives et météo Windy à l’instant T</small>`;
			t2 = space();
			button0 = element("button");
			button0.textContent = "×";
			t4 = space();
			div4 = element("div");
			div1 = element("div");
			span0 = element("span");
			span0.textContent = "Routes";
			strong1 = element("strong");
			t6 = text(t6_value);
			t7 = space();
			div2 = element("div");
			span1 = element("span");
			span1.textContent = "Période commune · locale";
			strong2 = element("strong");
			t9 = text(t9_value);
			t10 = space();
			div3 = element("div");
			span2 = element("span");
			span2.textContent = "Temps Windy · local";
			strong3 = element("strong");
			t12 = text(t12_value);
			t13 = space();
			section0 = element("section");
			h30 = element("h3");
			h30.textContent = "Comparaison des routes importées";
			t15 = space();
			div5 = element("div");
			table0 = element("table");
			thead0 = element("thead");
			thead0.innerHTML = `<tr><th class="svelte-12lbbbr">Route</th><th class="svelte-12lbbbr">Modèle/run natif</th><th class="svelte-12lbbbr">Points</th><th class="svelte-12lbbbr">Période fichier</th><th class="svelte-12lbbbr">Durée</th><th class="svelte-12lbbbr">Distance</th><th class="svelte-12lbbbr">SOG moy.</th><th class="svelte-12lbbbr">TWS moy./max</th><th class="svelte-12lbbbr">Vent &lt; 8 kt</th><th class="svelte-12lbbbr">Manœuvres</th></tr>`;
			t26 = space();
			tbody0 = element("tbody");

			for (let i = 0; i < each_blocks_3.length; i += 1) {
				each_blocks_3[i].c();
			}

			t27 = space();
			div8 = element("div");
			section1 = element("section");
			h31 = element("h3");
			h31.textContent = "Vent natif moyen par route";
			t29 = space();
			div6 = element("div");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t30 = space();
			p0 = element("p");
			p0.textContent = "Le vent natif provient du routeur lorsque le fichier le contient. « n/a » signifie que la route ne fournit pas de TWS.";
			t32 = space();
			section2 = element("section");
			h32 = element("h3");
			h32.textContent = "Météo Windy à l’instant T";
			t34 = space();
			div7 = element("div");
			table1 = element("table");
			thead1 = element("thead");
			tr1 = element("tr");
			th10 = element("th");
			th10.textContent = "Route";

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t36 = space();
			tbody1 = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t37 = space();
			section3 = element("section");
			div11 = element("div");
			div9 = element("div");
			div9.innerHTML = `<h3 class="svelte-12lbbbr">Analyse ECMWF / GFS / ICON le long des routes</h3><p class="svelte-12lbbbr">Pas adaptatif de 30 min à 12 h, complété aux changements importants de route.</p>`;
			t40 = space();
			div10 = element("div");
			button1 = element("button");
			t41 = text("Diagnostic JSON");
			t42 = space();
			button2 = element("button");
			t43 = text(t43_value);
			t44 = space();
			if (if_block0) if_block0.c();
			t45 = space();
			if (if_block1) if_block1.c();
			t46 = space();
			if (if_block2) if_block2.c();
			t47 = space();
			footer = element("footer");
			footer.textContent = "Les heures de navigation sont locales. Les cycles météo restent exprimés en Z. La fenêtre analysée indique explicitement la période et la distance réellement couvertes par au moins deux modèles. « Horizon météo atteint » signifie que la série reçue de Windy ne couvre plus l’échéance demandée ; une erreur réseau est signalée séparément.";
			attr(div0, "class", "svelte-12lbbbr");
			attr(button0, "data-dialog-close", "");
			attr(button0, "aria-label", "Fermer l’analyse");
			attr(button0, "class", "svelte-12lbbbr");
			attr(header, "class", "analysis-head svelte-12lbbbr");
			attr(span0, "class", "svelte-12lbbbr");
			attr(strong1, "class", "svelte-12lbbbr");
			attr(div1, "class", "svelte-12lbbbr");
			attr(span1, "class", "svelte-12lbbbr");
			attr(strong2, "class", "svelte-12lbbbr");
			attr(div2, "class", "svelte-12lbbbr");
			attr(span2, "class", "svelte-12lbbbr");
			attr(strong3, "class", "svelte-12lbbbr");
			attr(div3, "class", "svelte-12lbbbr");
			attr(div4, "class", "analysis-summary svelte-12lbbbr");
			attr(h30, "class", "svelte-12lbbbr");
			attr(table0, "class", "analysis-table svelte-12lbbbr");
			attr(div5, "class", "analysis-table-scroll svelte-12lbbbr");
			attr(section0, "class", "analysis-section svelte-12lbbbr");
			attr(h31, "class", "svelte-12lbbbr");
			attr(div6, "class", "wind-bars svelte-12lbbbr");
			attr(p0, "class", "analysis-hint svelte-12lbbbr");
			attr(section1, "class", "analysis-section svelte-12lbbbr");
			attr(h32, "class", "svelte-12lbbbr");
			attr(th10, "class", "svelte-12lbbbr");
			attr(table1, "class", "analysis-table snapshot-table svelte-12lbbbr");
			attr(div7, "class", "analysis-table-scroll svelte-12lbbbr");
			attr(section2, "class", "analysis-section svelte-12lbbbr");
			attr(div8, "class", "analysis-columns svelte-12lbbbr");
			attr(button1, "class", "button svelte-12lbbbr");
			button1.disabled = button1_disabled_value = /*analysisStatus*/ ctx[5] === 'running' || !/*routes*/ ctx[0].length;
			attr(button2, "class", "button button--variant-orange svelte-12lbbbr");
			button2.disabled = button2_disabled_value = /*analysisStatus*/ ctx[5] === 'running';
			attr(div10, "class", "full-weather-actions svelte-12lbbbr");
			attr(div11, "class", "full-weather-head svelte-12lbbbr");
			attr(section3, "class", "analysis-section full-weather svelte-12lbbbr");
			attr(footer, "class", "analysis-foot svelte-12lbbbr");
			attr(div12, "class", "analysis-window svelte-12lbbbr");
			attr(div12, "role", "dialog");
			attr(div12, "aria-modal", "true");
			attr(div12, "aria-labelledby", "analysis-dialog-title");
			attr(div12, "tabindex", "-1");
			attr(div13, "class", "analysis-overlay svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div13, anchor);
			append(div13, div12);
			append(div12, header);
			append(header, div0);
			append(header, t2);
			append(header, button0);
			append(div12, t4);
			append(div12, div4);
			append(div4, div1);
			append(div1, span0);
			append(div1, strong1);
			append(strong1, t6);
			append(div4, t7);
			append(div4, div2);
			append(div2, span1);
			append(div2, strong2);
			append(strong2, t9);
			append(div4, t10);
			append(div4, div3);
			append(div3, span2);
			append(div3, strong3);
			append(strong3, t12);
			append(div12, t13);
			append(div12, section0);
			append(section0, h30);
			append(section0, t15);
			append(section0, div5);
			append(div5, table0);
			append(table0, thead0);
			append(table0, t26);
			append(table0, tbody0);

			for (let i = 0; i < each_blocks_3.length; i += 1) {
				if (each_blocks_3[i]) {
					each_blocks_3[i].m(tbody0, null);
				}
			}

			append(div12, t27);
			append(div12, div8);
			append(div8, section1);
			append(section1, h31);
			append(section1, t29);
			append(section1, div6);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(div6, null);
				}
			}

			append(section1, t30);
			append(section1, p0);
			append(div8, t32);
			append(div8, section2);
			append(section2, h32);
			append(section2, t34);
			append(section2, div7);
			append(div7, table1);
			append(table1, thead1);
			append(thead1, tr1);
			append(tr1, th10);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(tr1, null);
				}
			}

			append(table1, t36);
			append(table1, tbody1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody1, null);
				}
			}

			append(div12, t37);
			append(div12, section3);
			append(section3, div11);
			append(div11, div9);
			append(div11, t40);
			append(div11, div10);
			append(div10, button1);
			append(button1, t41);
			append(div10, t42);
			append(div10, button2);
			append(button2, t43);
			append(section3, t44);
			if (if_block0) if_block0.m(section3, null);
			append(section3, t45);
			if (if_block1) if_block1.m(section3, null);
			append(section3, t46);
			if (if_block2) if_block2.m(section3, null);
			append(div12, t47);
			append(div12, footer);
			/*div12_binding*/ ctx[41](div12);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*closeAnalysis*/ ctx[15]),
					listen(button1, "click", /*exportDiagnostics*/ ctx[28]),
					listen(button2, "click", /*click_handler_2*/ ctx[40])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && t6_value !== (t6_value = /*routes*/ ctx[0].length + "")) set_data(t6, t6_value);
			if (dirty[0] & /*routes*/ 1 && t9_value !== (t9_value = /*commonWindow*/ ctx[29](/*routes*/ ctx[0]) + "")) set_data(t9, t9_value);
			if (dirty[0] & /*currentTimestamp*/ 2 && t12_value !== (t12_value = formatLocalDateTime(/*currentTimestamp*/ ctx[1]) + "")) set_data(t12, t12_value);

			if (dirty[0] & /*routes*/ 1) {
				each_value_10 = ensure_array_like(/*routes*/ ctx[0]);
				let i;

				for (i = 0; i < each_value_10.length; i += 1) {
					const child_ctx = get_each_context_10(ctx, each_value_10, i);

					if (each_blocks_3[i]) {
						each_blocks_3[i].p(child_ctx, dirty);
					} else {
						each_blocks_3[i] = create_each_block_10(child_ctx);
						each_blocks_3[i].c();
						each_blocks_3[i].m(tbody0, null);
					}
				}

				for (; i < each_blocks_3.length; i += 1) {
					each_blocks_3[i].d(1);
				}

				each_blocks_3.length = each_value_10.length;
			}

			if (dirty[0] & /*routes*/ 1) {
				each_value_9 = ensure_array_like(/*routes*/ ctx[0]);
				let i;

				for (i = 0; i < each_value_9.length; i += 1) {
					const child_ctx = get_each_context_9(ctx, each_value_9, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
					} else {
						each_blocks_2[i] = create_each_block_9(child_ctx);
						each_blocks_2[i].c();
						each_blocks_2[i].m(div6, null);
					}
				}

				for (; i < each_blocks_2.length; i += 1) {
					each_blocks_2[i].d(1);
				}

				each_blocks_2.length = each_value_9.length;
			}

			if (dirty[0] & /*MODELS*/ 2048) {
				each_value_8 = ensure_array_like(/*MODELS*/ ctx[11]);
				let i;

				for (i = 0; i < each_value_8.length; i += 1) {
					const child_ctx = get_each_context_8(ctx, each_value_8, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_8(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(tr1, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_8.length;
			}

			if (dirty[0] & /*MODELS, routes*/ 2049) {
				each_value_6 = ensure_array_like(/*routes*/ ctx[0]);
				let i;

				for (i = 0; i < each_value_6.length; i += 1) {
					const child_ctx = get_each_context_6(ctx, each_value_6, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_6(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_6.length;
			}

			if (dirty[0] & /*analysisStatus, routes*/ 33 && button1_disabled_value !== (button1_disabled_value = /*analysisStatus*/ ctx[5] === 'running' || !/*routes*/ ctx[0].length)) {
				button1.disabled = button1_disabled_value;
			}

			if (dirty[0] & /*analysisStatus, analysisProgress*/ 96 && t43_value !== (t43_value = (/*analysisStatus*/ ctx[5] === 'running'
			? `Analyse ${/*analysisProgress*/ ctx[6]}%`
			: /*analysisStatus*/ ctx[5] === 'done'
				? 'Actualiser'
				: /*analysisStatus*/ ctx[5] === 'partial'
					? 'Compléter l’analyse'
					: 'Lancer l’analyse') + "")) set_data(t43, t43_value);

			if (dirty[0] & /*analysisStatus*/ 32 && button2_disabled_value !== (button2_disabled_value = /*analysisStatus*/ ctx[5] === 'running')) {
				button2.disabled = button2_disabled_value;
			}

			if (/*analysisStatus*/ ctx[5] === 'running') {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_9(ctx);
					if_block0.c();
					if_block0.m(section3, t45);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*analysisStatus*/ ctx[5] === 'error') {
				if (if_block1) ; else {
					if_block1 = create_if_block_8();
					if_block1.c();
					if_block1.m(section3, t46);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block2) {
				if_block2.p(ctx, dirty);
			} else {
				if (if_block2) if_block2.d(1);
				if_block2 = current_block_type && current_block_type(ctx);

				if (if_block2) {
					if_block2.c();
					if_block2.m(section3, null);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div13);
			}

			destroy_each(each_blocks_3, detaching);
			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();

			if (if_block2) {
				if_block2.d();
			}

			/*div12_binding*/ ctx[41](null);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (84:14) {#each routes as route}
function create_each_block_10(ctx) {
	let tr;
	let td0;
	let span;
	let span_style_value;
	let t0_value = /*route*/ ctx[91].source + "";
	let t0;
	let t1;
	let td1;
	let t2_value = routeMeta(/*route*/ ctx[91]) + "";
	let t2;
	let td2;
	let t3_value = /*route*/ ctx[91].points.length + "";
	let t3;
	let td3;
	let t4_value = /*route*/ ctx[91].summary.start + "";
	let t4;
	let br;
	let t5;
	let t6_value = /*route*/ ctx[91].summary.end + "";
	let t6;
	let td4;
	let t7_value = /*route*/ ctx[91].summary.duration + "";
	let t7;
	let t8;
	let td5;
	let t9_value = /*route*/ ctx[91].summary.distance + "";
	let t9;
	let td6;
	let t10_value = /*route*/ ctx[91].summary.avgSog + "";
	let t10;
	let td7;
	let t11_value = /*route*/ ctx[91].summary.wind + "";
	let t11;
	let td8;
	let t12_value = /*route*/ ctx[91].summary.lightWind + "";
	let t12;
	let td9;
	let t13_value = /*route*/ ctx[91].summary.maneuvers + "";
	let t13;
	let t14;

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			span = element("span");
			t0 = text(t0_value);
			t1 = space();
			td1 = element("td");
			t2 = text(t2_value);
			td2 = element("td");
			t3 = text(t3_value);
			td3 = element("td");
			t4 = text(t4_value);
			br = element("br");
			t5 = text("→ ");
			t6 = text(t6_value);
			td4 = element("td");
			t7 = text(t7_value);
			t8 = space();
			td5 = element("td");
			t9 = text(t9_value);
			td6 = element("td");
			t10 = text(t10_value);
			td7 = element("td");
			t11 = text(t11_value);
			td8 = element("td");
			t12 = text(t12_value);
			td9 = element("td");
			t13 = text(t13_value);
			t14 = space();
			attr(span, "class", "dot small svelte-12lbbbr");
			attr(span, "style", span_style_value = `background:${/*route*/ ctx[91].color}`);
			attr(td0, "class", "svelte-12lbbbr");
			attr(td1, "class", "svelte-12lbbbr");
			attr(td2, "class", "svelte-12lbbbr");
			attr(td3, "class", "svelte-12lbbbr");
			attr(td4, "class", "svelte-12lbbbr");
			attr(td5, "class", "svelte-12lbbbr");
			attr(td6, "class", "svelte-12lbbbr");
			attr(td7, "class", "svelte-12lbbbr");
			attr(td8, "class", "svelte-12lbbbr");
			attr(td9, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(td0, span);
			append(td0, t0);
			append(tr, t1);
			append(tr, td1);
			append(td1, t2);
			append(tr, td2);
			append(td2, t3);
			append(tr, td3);
			append(td3, t4);
			append(td3, br);
			append(td3, t5);
			append(td3, t6);
			append(tr, td4);
			append(td4, t7);
			append(tr, t8);
			append(tr, td5);
			append(td5, t9);
			append(tr, td6);
			append(td6, t10);
			append(tr, td7);
			append(td7, t11);
			append(tr, td8);
			append(td8, t12);
			append(tr, td9);
			append(td9, t13);
			append(tr, t14);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && span_style_value !== (span_style_value = `background:${/*route*/ ctx[91].color}`)) {
				attr(span, "style", span_style_value);
			}

			if (dirty[0] & /*routes*/ 1 && t0_value !== (t0_value = /*route*/ ctx[91].source + "")) set_data(t0, t0_value);
			if (dirty[0] & /*routes*/ 1 && t2_value !== (t2_value = routeMeta(/*route*/ ctx[91]) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*routes*/ 1 && t3_value !== (t3_value = /*route*/ ctx[91].points.length + "")) set_data(t3, t3_value);
			if (dirty[0] & /*routes*/ 1 && t4_value !== (t4_value = /*route*/ ctx[91].summary.start + "")) set_data(t4, t4_value);
			if (dirty[0] & /*routes*/ 1 && t6_value !== (t6_value = /*route*/ ctx[91].summary.end + "")) set_data(t6, t6_value);
			if (dirty[0] & /*routes*/ 1 && t7_value !== (t7_value = /*route*/ ctx[91].summary.duration + "")) set_data(t7, t7_value);
			if (dirty[0] & /*routes*/ 1 && t9_value !== (t9_value = /*route*/ ctx[91].summary.distance + "")) set_data(t9, t9_value);
			if (dirty[0] & /*routes*/ 1 && t10_value !== (t10_value = /*route*/ ctx[91].summary.avgSog + "")) set_data(t10, t10_value);
			if (dirty[0] & /*routes*/ 1 && t11_value !== (t11_value = /*route*/ ctx[91].summary.wind + "")) set_data(t11, t11_value);
			if (dirty[0] & /*routes*/ 1 && t12_value !== (t12_value = /*route*/ ctx[91].summary.lightWind + "")) set_data(t12, t12_value);
			if (dirty[0] & /*routes*/ 1 && t13_value !== (t13_value = /*route*/ ctx[91].summary.maneuvers + "")) set_data(t13, t13_value);
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}
		}
	};
}

// (100:12) {#each routes as route}
function create_each_block_9(ctx) {
	let div1;
	let span;
	let t0_value = /*route*/ ctx[91].source + "";
	let t0;
	let div0;
	let i;
	let i_style_value;
	let strong;
	let t1_value = /*route*/ ctx[91].summary.avgTwsLabel + "";
	let t1;

	return {
		c() {
			div1 = element("div");
			span = element("span");
			t0 = text(t0_value);
			div0 = element("div");
			i = element("i");
			strong = element("strong");
			t1 = text(t1_value);
			attr(i, "style", i_style_value = `width:${/*route*/ ctx[91].summary.windBar}%;background:${/*route*/ ctx[91].color}`);
			attr(i, "class", "svelte-12lbbbr");
			attr(div0, "class", "svelte-12lbbbr");
			attr(strong, "class", "svelte-12lbbbr");
			attr(div1, "class", "wind-row svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, span);
			append(span, t0);
			append(div1, div0);
			append(div0, i);
			append(div1, strong);
			append(strong, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && t0_value !== (t0_value = /*route*/ ctx[91].source + "")) set_data(t0, t0_value);

			if (dirty[0] & /*routes*/ 1 && i_style_value !== (i_style_value = `width:${/*route*/ ctx[91].summary.windBar}%;background:${/*route*/ ctx[91].color}`)) {
				attr(i, "style", i_style_value);
			}

			if (dirty[0] & /*routes*/ 1 && t1_value !== (t1_value = /*route*/ ctx[91].summary.avgTwsLabel + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}
		}
	};
}

// (110:37) {#each MODELS as model}
function create_each_block_8(ctx) {
	let th;

	return {
		c() {
			th = element("th");
			th.textContent = `${/*model*/ ctx[86].label}`;
			attr(th, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, th, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(th);
			}
		}
	};
}

// (111:69) {#each MODELS as model}
function create_each_block_7(ctx) {
	let td;
	let t_value = modelSummary(/*route*/ ctx[91].weather?.[/*model*/ ctx[86].id]) + "";
	let t;

	return {
		c() {
			td = element("td");
			t = text(t_value);
			attr(td, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, td, anchor);
			append(td, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && t_value !== (t_value = modelSummary(/*route*/ ctx[91].weather?.[/*model*/ ctx[86].id]) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(td);
			}
		}
	};
}

// (111:19) {#each routes as route}
function create_each_block_6(ctx) {
	let tr;
	let td;
	let t_value = /*route*/ ctx[91].source + "";
	let t;
	let each_value_7 = ensure_array_like(/*MODELS*/ ctx[11]);
	let each_blocks = [];

	for (let i = 0; i < each_value_7.length; i += 1) {
		each_blocks[i] = create_each_block_7(get_each_context_7(ctx, each_value_7, i));
	}

	return {
		c() {
			tr = element("tr");
			td = element("td");
			t = text(t_value);

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(td, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td);
			append(td, t);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tr, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routes*/ 1 && t_value !== (t_value = /*route*/ ctx[91].source + "")) set_data(t, t_value);

			if (dirty[0] & /*routes, MODELS*/ 2049) {
				each_value_7 = ensure_array_like(/*MODELS*/ ctx[11]);
				let i;

				for (i = 0; i < each_value_7.length; i += 1) {
					const child_ctx = get_each_context_7(ctx, each_value_7, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_7(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tr, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_7.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (126:8) {#if analysisStatus === 'running'}
function create_if_block_9(ctx) {
	let div;
	let i;
	let i_style_value;

	return {
		c() {
			div = element("div");
			i = element("i");
			attr(i, "style", i_style_value = `width:${/*analysisProgress*/ ctx[6]}%`);
			attr(i, "class", "svelte-12lbbbr");
			attr(div, "class", "progress svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, i);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*analysisProgress*/ 64 && i_style_value !== (i_style_value = `width:${/*analysisProgress*/ ctx[6]}%`)) {
				attr(i, "style", i_style_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (127:8) {#if analysisStatus === 'error'}
function create_if_block_8(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "L’analyse n’a pas pu être terminée. Réessayez dans quelques instants.";
			attr(p, "class", "analysis-error svelte-12lbbbr");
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

// (139:44) 
function create_if_block_7(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Déclenchement manuel pour maîtriser les requêtes météo.";
			attr(p, "class", "analysis-hint svelte-12lbbbr");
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

// (128:8) {#if routeAnalysis.length}
function create_if_block_5(ctx) {
	let t0;
	let div;
	let table;
	let thead;
	let tr;
	let th0;
	let th1;
	let th2;
	let t4;
	let tbody;
	let if_block = /*routeAnalysis*/ ctx[7].length !== /*routes*/ ctx[0].length && create_if_block_6(ctx);
	let each_value_5 = ensure_array_like(/*MODELS*/ ctx[11]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_5.length; i += 1) {
		each_blocks_1[i] = create_each_block_5(get_each_context_5(ctx, each_value_5, i));
	}

	let each_value_3 = ensure_array_like(/*routeAnalysis*/ ctx[7]);
	let each_blocks = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	return {
		c() {
			if (if_block) if_block.c();
			t0 = space();
			div = element("div");
			table = element("table");
			thead = element("thead");
			tr = element("tr");
			th0 = element("th");
			th0.textContent = "Route";

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			th1 = element("th");
			th1.textContent = "Fenêtre réellement analysée";
			th2 = element("th");
			th2.textContent = "Divergence maximale";
			t4 = space();
			tbody = element("tbody");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(th0, "class", "svelte-12lbbbr");
			attr(th1, "class", "svelte-12lbbbr");
			attr(th2, "class", "svelte-12lbbbr");
			attr(table, "class", "analysis-table full-weather-table svelte-12lbbbr");
			attr(div, "class", "analysis-table-scroll svelte-12lbbbr");
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, t0, anchor);
			insert(target, div, anchor);
			append(div, table);
			append(table, thead);
			append(thead, tr);
			append(tr, th0);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(tr, null);
				}
			}

			append(tr, th1);
			append(tr, th2);
			append(table, t4);
			append(table, tbody);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tbody, null);
				}
			}
		},
		p(ctx, dirty) {
			if (/*routeAnalysis*/ ctx[7].length !== /*routes*/ ctx[0].length) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_6(ctx);
					if_block.c();
					if_block.m(t0.parentNode, t0);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*MODELS*/ 2048) {
				each_value_5 = ensure_array_like(/*MODELS*/ ctx[11]);
				let i;

				for (i = 0; i < each_value_5.length; i += 1) {
					const child_ctx = get_each_context_5(ctx, each_value_5, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_5(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(tr, th1);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_5.length;
			}

			if (dirty[0] & /*criticalSummary, routeAnalysis, analysisWindowLabel, MODELS*/ 2623616) {
				each_value_3 = ensure_array_like(/*routeAnalysis*/ ctx[7]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_3(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tbody, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_3.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(div);
			}

			if (if_block) if_block.d(detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
		}
	};
}

// (129:10) {#if routeAnalysis.length !== routes.length}
function create_if_block_6(ctx) {
	let p;
	let t0;
	let t1_value = /*routeAnalysis*/ ctx[7].length + "";
	let t1;
	let t2;
	let t3_value = /*routes*/ ctx[0].length + "";
	let t3;
	let t4;

	return {
		c() {
			p = element("p");
			t0 = text("Analyse partielle : ");
			t1 = text(t1_value);
			t2 = text("/");
			t3 = text(t3_value);
			t4 = text(" route(s) déjà calculée(s). « Compléter l’analyse » ne calcule que les routes manquantes.");
			attr(p, "class", "analysis-hint analysis-partial svelte-12lbbbr");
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
			if (dirty[0] & /*routeAnalysis*/ 128 && t1_value !== (t1_value = /*routeAnalysis*/ ctx[7].length + "")) set_data(t1, t1_value);
			if (dirty[0] & /*routes*/ 1 && t3_value !== (t3_value = /*routes*/ ctx[0].length + "")) set_data(t3, t3_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (131:37) {#each MODELS as model}
function create_each_block_5(ctx) {
	let th;
	let t0_value = /*model*/ ctx[86].label + "";
	let t0;
	let br;
	let small;

	return {
		c() {
			th = element("th");
			t0 = text(t0_value);
			br = element("br");
			small = element("small");
			small.textContent = "moy./max · couverture";
			attr(small, "class", "svelte-12lbbbr");
			attr(th, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, th, anchor);
			append(th, t0);
			append(th, br);
			append(th, small);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(th);
			}
		}
	};
}

// (134:14) {#each MODELS as model}
function create_each_block_4(ctx) {
	let td;
	let t_value = weatherAnalysisModel(/*item*/ ctx[76].summary.byModel[/*model*/ ctx[86].id], /*item*/ ctx[76].sampleCount) + "";
	let t;

	return {
		c() {
			td = element("td");
			t = text(t_value);
			attr(td, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, td, anchor);
			append(td, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routeAnalysis*/ 128 && t_value !== (t_value = weatherAnalysisModel(/*item*/ ctx[76].summary.byModel[/*model*/ ctx[86].id], /*item*/ ctx[76].sampleCount) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(td);
			}
		}
	};
}

// (132:19) {#each routeAnalysis as item}
function create_each_block_3(ctx) {
	let tr;
	let td0;
	let span;
	let span_style_value;
	let t0_value = /*item*/ ctx[76].label + "";
	let t0;
	let br;
	let small;
	let t1_value = /*item*/ ctx[76].sampleCount + "";
	let t1;
	let t2;
	let t3;
	let t4;
	let td1;
	let t5_value = /*analysisWindowLabel*/ ctx[19](/*item*/ ctx[76].coverageWindow) + "";
	let t5;
	let t6;
	let td2;
	let t7_value = /*criticalSummary*/ ctx[21](/*item*/ ctx[76].summary.critical) + "";
	let t7;
	let t8;
	let each_value_4 = ensure_array_like(/*MODELS*/ ctx[11]);
	let each_blocks = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			span = element("span");
			t0 = text(t0_value);
			br = element("br");
			small = element("small");
			t1 = text(t1_value);
			t2 = text(" positions");
			t3 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t4 = space();
			td1 = element("td");
			t5 = text(t5_value);
			t6 = space();
			td2 = element("td");
			t7 = text(t7_value);
			t8 = space();
			attr(span, "class", "dot small svelte-12lbbbr");
			attr(span, "style", span_style_value = `background:${/*item*/ ctx[76].color}`);
			attr(small, "class", "svelte-12lbbbr");
			attr(td0, "class", "svelte-12lbbbr");
			attr(td1, "class", "svelte-12lbbbr");
			attr(td2, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(td0, span);
			append(td0, t0);
			append(td0, br);
			append(td0, small);
			append(small, t1);
			append(small, t2);
			append(tr, t3);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(tr, null);
				}
			}

			append(tr, t4);
			append(tr, td1);
			append(td1, t5);
			append(tr, t6);
			append(tr, td2);
			append(td2, t7);
			append(tr, t8);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routeAnalysis*/ 128 && span_style_value !== (span_style_value = `background:${/*item*/ ctx[76].color}`)) {
				attr(span, "style", span_style_value);
			}

			if (dirty[0] & /*routeAnalysis*/ 128 && t0_value !== (t0_value = /*item*/ ctx[76].label + "")) set_data(t0, t0_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t1_value !== (t1_value = /*item*/ ctx[76].sampleCount + "")) set_data(t1, t1_value);

			if (dirty[0] & /*routeAnalysis, MODELS*/ 2176) {
				each_value_4 = ensure_array_like(/*MODELS*/ ctx[11]);
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(tr, t4);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_4.length;
			}

			if (dirty[0] & /*routeAnalysis*/ 128 && t5_value !== (t5_value = /*analysisWindowLabel*/ ctx[19](/*item*/ ctx[76].coverageWindow) + "")) set_data(t5, t5_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t7_value !== (t7_value = /*criticalSummary*/ ctx[21](/*item*/ ctx[76].summary.critical) + "")) set_data(t7, t7_value);
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (149:0) {#if visualOpen}
function create_if_block(ctx) {
	let div2;
	let div1;
	let header;
	let div0;
	let t2;
	let button;
	let t4;
	let mounted;
	let dispose;

	function select_block_type_2(ctx, dirty) {
		if (!/*routeAnalysis*/ ctx[7].length) return create_if_block_1;
		return create_else_block;
	}

	let current_block_type = select_block_type_2(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div2 = element("div");
			div1 = element("div");
			header = element("header");
			div0 = element("div");
			div0.innerHTML = `<strong id="visual-dialog-title" class="svelte-12lbbbr">Synthèse météo visuelle</strong><small class="svelte-12lbbbr">Concordance ECMWF / GFS / ICON · heures locales</small>`;
			t2 = space();
			button = element("button");
			button.textContent = "×";
			t4 = space();
			if_block.c();
			attr(div0, "class", "svelte-12lbbbr");
			attr(button, "data-dialog-close", "");
			attr(button, "aria-label", "Fermer la synthèse");
			attr(button, "class", "svelte-12lbbbr");
			attr(header, "class", "analysis-head svelte-12lbbbr");
			attr(div1, "class", "analysis-window visual-window svelte-12lbbbr");
			attr(div1, "role", "dialog");
			attr(div1, "aria-modal", "true");
			attr(div1, "aria-labelledby", "visual-dialog-title");
			attr(div1, "tabindex", "-1");
			attr(div2, "class", "analysis-overlay svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div1);
			append(div1, header);
			append(header, div0);
			append(header, t2);
			append(header, button);
			append(div1, t4);
			if_block.m(div1, null);
			/*div1_binding*/ ctx[43](div1);

			if (!mounted) {
				dispose = listen(button, "click", /*closeVisual*/ ctx[17]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type_2(ctx)) && if_block) {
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
				detach(div2);
			}

			if_block.d();
			/*div1_binding*/ ctx[43](null);
			mounted = false;
			dispose();
		}
	};
}

// (158:6) {:else}
function create_else_block(ctx) {
	let div1;
	let i;
	let div0;
	let strong;
	let span;
	let t2;
	let show_if_1 = /*routeAnalysis*/ ctx[7].some(func);
	let t3;
	let div2;
	let t4;
	let section0;
	let h30;
	let t7;
	let t8;
	let section1;
	let h31;
	let t10;
	let div3;
	let button;
	let mounted;
	let dispose;
	let if_block0 = show_if_1 && create_if_block_3(ctx);
	let each_value_2 = ensure_array_like(/*routeAnalysis*/ ctx[7]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks_1[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	function select_block_type_3(ctx, dirty) {
		if (/*criticalEvents*/ ctx[24]().length) return create_if_block_2;
		return create_else_block_1;
	}

	let current_block_type = select_block_type_3(ctx);
	let if_block1 = current_block_type(ctx);
	let each_value = ensure_array_like(/*routeAnalysis*/ ctx[7]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div1 = element("div");
			i = element("i");
			div0 = element("div");
			strong = element("strong");
			strong.textContent = `${/*globalRisk*/ ctx[23]().label}`;
			span = element("span");
			span.textContent = `${/*globalRisk*/ ctx[23]().detail}`;
			t2 = space();
			if (if_block0) if_block0.c();
			t3 = space();
			div2 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t4 = space();
			section0 = element("section");
			h30 = element("h3");

			h30.textContent = `Passages sensibles — cliquez pour ouvrir dans Windy${/*criticalEventTotal*/ ctx[25]() > /*criticalEvents*/ ctx[24]().length
			? ` · ${/*criticalEvents*/ ctx[24]().length}/${/*criticalEventTotal*/ ctx[25]()} affichés`
			: ''}`;

			t7 = space();
			if_block1.c();
			t8 = space();
			section1 = element("section");
			h31 = element("h3");
			h31.textContent = "Contrôle qualité";

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t10 = space();
			div3 = element("div");
			button = element("button");
			button.textContent = "Exporter / imprimer en PDF";
			attr(i, "class", "svelte-12lbbbr");
			attr(strong, "class", "svelte-12lbbbr");
			attr(span, "class", "svelte-12lbbbr");
			attr(div0, "class", "svelte-12lbbbr");
			attr(div1, "class", "global-alert risk-" + /*globalRisk*/ ctx[23]().level + " svelte-12lbbbr");
			attr(div2, "class", "visual-routes svelte-12lbbbr");
			attr(h30, "class", "svelte-12lbbbr");
			attr(section0, "class", "visual-timeline svelte-12lbbbr");
			attr(h31, "class", "svelte-12lbbbr");
			attr(section1, "class", "quality-list svelte-12lbbbr");
			attr(button, "class", "button button--variant-orange svelte-12lbbbr");
			attr(div3, "class", "visual-actions svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, i);
			append(div1, div0);
			append(div0, strong);
			append(div0, span);
			insert(target, t2, anchor);
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t3, anchor);
			insert(target, div2, anchor);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div2, null);
				}
			}

			insert(target, t4, anchor);
			insert(target, section0, anchor);
			append(section0, h30);
			append(section0, t7);
			if_block1.m(section0, null);
			insert(target, t8, anchor);
			insert(target, section1, anchor);
			append(section1, h31);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(section1, null);
				}
			}

			insert(target, t10, anchor);
			insert(target, div3, anchor);
			append(div3, button);

			if (!mounted) {
				dispose = listen(button, "click", /*exportReport*/ ctx[27]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routeAnalysis*/ 128) show_if_1 = /*routeAnalysis*/ ctx[7].some(func);

			if (show_if_1) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_3(ctx);
					if_block0.c();
					if_block0.m(t3.parentNode, t3);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*routeRisk, routeAnalysis, analysisWindowLabel, routeWindowLabel*/ 5767296) {
				each_value_2 = ensure_array_like(/*routeAnalysis*/ ctx[7]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_2(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div2, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_2.length;
			}

			if_block1.p(ctx, dirty);

			if (dirty[0] & /*routeAnalysis*/ 128) {
				each_value = ensure_array_like(/*routeAnalysis*/ ctx[7]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(section1, null);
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
				detach(div1);
				detach(t2);
				detach(t3);
				detach(div2);
				detach(t4);
				detach(section0);
				detach(t8);
				detach(section1);
				detach(t10);
				detach(div3);
			}

			if (if_block0) if_block0.d(detaching);
			destroy_each(each_blocks_1, detaching);
			if_block1.d();
			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (156:6) {#if !routeAnalysis.length}
function create_if_block_1(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.innerHTML = `<strong>Analyse multi-modèle nécessaire</strong><p class="svelte-12lbbbr">Ouvrez « Analyse complète », puis cliquez sur « Lancer l’analyse ».</p>`;
			attr(div, "class", "visual-empty svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (160:8) {#if routeAnalysis.some(item => item.etaComparable === false)}
function create_if_block_3(ctx) {
	let div;
	let strong;
	let span;
	let t1;
	let t2_value = Math.round(/*routeAnalysis*/ ctx[7][0]?.arrivalMaxSeparationNm || 0) + "";
	let t2;
	let t3;

	return {
		c() {
			div = element("div");
			strong = element("strong");
			strong.textContent = "ETA non comparables";
			span = element("span");
			t1 = text("Les arrivées diffèrent de plus de ");
			t2 = text(t2_value);
			t3 = text(" nm. Les heures d’arrivée restent affichées, mais aucun classement ETA n’est calculé.");
			attr(div, "class", "eta-warning svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, strong);
			append(div, span);
			append(span, t1);
			append(span, t2);
			append(span, t3);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routeAnalysis*/ 128 && t2_value !== (t2_value = Math.round(/*routeAnalysis*/ ctx[7][0]?.arrivalMaxSeparationNm || 0) + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (164:10) {#each routeAnalysis as item}
function create_each_block_2(ctx) {
	let article;
	let header;
	let strong;
	let t0_value = /*item*/ ctx[76].label + "";
	let t0;
	let span;
	let t1_value = /*routeRisk*/ ctx[22](/*item*/ ctx[76]).label + "";
	let t1;
	let t2;
	let div;
	let i;
	let i_style_value;
	let t3;
	let p;
	let t4_value = /*routeRisk*/ ctx[22](/*item*/ ctx[76]).detail + "";
	let t4;
	let small;
	let t5;
	let t6_value = /*routeWindowLabel*/ ctx[20](/*item*/ ctx[76].routeWindow) + "";
	let t6;
	let br0;
	let t7;
	let t8_value = /*item*/ ctx[76].eta + "";
	let t8;
	let t9;
	let t10_value = /*item*/ ctx[76].etaGap + "";
	let t10;
	let t11;
	let t12_value = qualityLabel(/*item*/ ctx[76].quality) + "";
	let t12;
	let br1;
	let t13;
	let t14_value = /*analysisWindowLabel*/ ctx[19](/*item*/ ctx[76].coverageWindow) + "";
	let t14;
	let t15;
	let article_class_value;

	return {
		c() {
			article = element("article");
			header = element("header");
			strong = element("strong");
			t0 = text(t0_value);
			span = element("span");
			t1 = text(t1_value);
			t2 = space();
			div = element("div");
			i = element("i");
			t3 = space();
			p = element("p");
			t4 = text(t4_value);
			small = element("small");
			t5 = text("Parcours ");
			t6 = text(t6_value);
			br0 = element("br");
			t7 = text("ETA ");
			t8 = text(t8_value);
			t9 = text(" · ");
			t10 = text(t10_value);
			t11 = text(" · qualité ");
			t12 = text(t12_value);
			br1 = element("br");
			t13 = text("Météo ");
			t14 = text(t14_value);
			t15 = space();
			attr(strong, "class", "svelte-12lbbbr");
			attr(span, "class", "svelte-12lbbbr");
			attr(header, "class", "svelte-12lbbbr");
			attr(i, "style", i_style_value = `width:${/*routeRisk*/ ctx[22](/*item*/ ctx[76]).score}%`);
			attr(i, "class", "svelte-12lbbbr");
			attr(div, "class", "risk-meter svelte-12lbbbr");
			attr(p, "class", "svelte-12lbbbr");
			attr(small, "class", "svelte-12lbbbr");
			attr(article, "class", article_class_value = "visual-route risk-" + /*routeRisk*/ ctx[22](/*item*/ ctx[76]).level + " svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, article, anchor);
			append(article, header);
			append(header, strong);
			append(strong, t0);
			append(header, span);
			append(span, t1);
			append(article, t2);
			append(article, div);
			append(div, i);
			append(article, t3);
			append(article, p);
			append(p, t4);
			append(article, small);
			append(small, t5);
			append(small, t6);
			append(small, br0);
			append(small, t7);
			append(small, t8);
			append(small, t9);
			append(small, t10);
			append(small, t11);
			append(small, t12);
			append(small, br1);
			append(small, t13);
			append(small, t14);
			append(article, t15);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routeAnalysis*/ 128 && t0_value !== (t0_value = /*item*/ ctx[76].label + "")) set_data(t0, t0_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t1_value !== (t1_value = /*routeRisk*/ ctx[22](/*item*/ ctx[76]).label + "")) set_data(t1, t1_value);

			if (dirty[0] & /*routeAnalysis*/ 128 && i_style_value !== (i_style_value = `width:${/*routeRisk*/ ctx[22](/*item*/ ctx[76]).score}%`)) {
				attr(i, "style", i_style_value);
			}

			if (dirty[0] & /*routeAnalysis*/ 128 && t4_value !== (t4_value = /*routeRisk*/ ctx[22](/*item*/ ctx[76]).detail + "")) set_data(t4, t4_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t6_value !== (t6_value = /*routeWindowLabel*/ ctx[20](/*item*/ ctx[76].routeWindow) + "")) set_data(t6, t6_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t8_value !== (t8_value = /*item*/ ctx[76].eta + "")) set_data(t8, t8_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t10_value !== (t10_value = /*item*/ ctx[76].etaGap + "")) set_data(t10, t10_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t12_value !== (t12_value = qualityLabel(/*item*/ ctx[76].quality) + "")) set_data(t12, t12_value);
			if (dirty[0] & /*routeAnalysis*/ 128 && t14_value !== (t14_value = /*analysisWindowLabel*/ ctx[19](/*item*/ ctx[76].coverageWindow) + "")) set_data(t14, t14_value);

			if (dirty[0] & /*routeAnalysis*/ 128 && article_class_value !== (article_class_value = "visual-route risk-" + /*routeRisk*/ ctx[22](/*item*/ ctx[76]).level + " svelte-12lbbbr")) {
				attr(article, "class", article_class_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(article);
			}
		}
	};
}

// (175:23) {:else}
function create_else_block_1(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Aucune divergence significative détectée sur la période couverte.";
			attr(p, "class", "analysis-hint svelte-12lbbbr");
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

// (173:10) {#if criticalEvents().length}
function create_if_block_2(ctx) {
	let div;
	let each_value_1 = ensure_array_like(/*criticalEvents*/ ctx[24]());
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "timeline-list svelte-12lbbbr");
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
			if (dirty[0] & /*criticalEvents, jumpToEvent*/ 83886080) {
				each_value_1 = ensure_array_like(/*criticalEvents*/ ctx[24]());
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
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
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (173:66) {#each criticalEvents() as event}
function create_each_block_1(ctx) {
	let button;
	let i;
	let strong;
	let span;
	let t7;
	let mounted;
	let dispose;

	function click_handler_3() {
		return /*click_handler_3*/ ctx[42](/*event*/ ctx[79]);
	}

	return {
		c() {
			button = element("button");
			i = element("i");
			strong = element("strong");
			strong.textContent = `${/*event*/ ctx[79].label}`;
			span = element("span");
			span.textContent = `${formatLocalDateTime(/*event*/ ctx[79].timestamp)} · Δ ${/*event*/ ctx[79].speedSpread.toFixed(1)} kt / ${Math.round(/*event*/ ctx[79].directionSpread)}°`;
			t7 = space();
			attr(i, "class", "svelte-12lbbbr");
			attr(strong, "class", "svelte-12lbbbr");
			attr(span, "class", "svelte-12lbbbr");
			attr(button, "class", "risk-" + /*event*/ ctx[79].level + " svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, i);
			append(button, strong);
			append(button, span);
			insert(target, t7, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_3);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
		},
		d(detaching) {
			if (detaching) {
				detach(button);
				detach(t7);
			}

			mounted = false;
			dispose();
		}
	};
}

// (177:63) {#each routeAnalysis as item}
function create_each_block(ctx) {
	let div;
	let strong;
	let t0_value = /*item*/ ctx[76].label + "";
	let t0;
	let span;

	let t1_value = (/*item*/ ctx[76].quality.issues.length
	? /*item*/ ctx[76].quality.issues.join(' · ')
	: 'Fichier cohérent') + "";

	let t1;

	return {
		c() {
			div = element("div");
			strong = element("strong");
			t0 = text(t0_value);
			span = element("span");
			t1 = text(t1_value);
			attr(span, "class", "svelte-12lbbbr");
			attr(div, "class", "svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, strong);
			append(strong, t0);
			append(div, span);
			append(span, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*routeAnalysis*/ 128 && t0_value !== (t0_value = /*item*/ ctx[76].label + "")) set_data(t0, t0_value);

			if (dirty[0] & /*routeAnalysis*/ 128 && t1_value !== (t1_value = (/*item*/ ctx[76].quality.issues.length
			? /*item*/ ctx[76].quality.issues.join(' · ')
			: 'Fichier cohérent') + "")) set_data(t1, t1_value);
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
	let div3;
	let div2;
	let strong;
	let t4_value = formatLocalDateTime(/*currentTimestamp*/ ctx[1]) + "";
	let t4;
	let small;
	let t6;
	let label;
	let t7;
	let input;
	let input_disabled_value;
	let t8;
	let t9;
	let t10;
	let t11;
	let if_block3_anchor;
	let mounted;
	let dispose;
	let if_block0 = /*message*/ ctx[2] && create_if_block_13(ctx);

	function select_block_type(ctx, dirty) {
		if (/*routes*/ ctx[0].length === 0) return create_if_block_10;
		return create_else_block_2;
	}

	let current_block_type = select_block_type(ctx);
	let if_block1 = current_block_type(ctx);
	let if_block2 = /*analysisOpen*/ ctx[3] && create_if_block_4(ctx);
	let if_block3 = /*visualOpen*/ ctx[4] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[10]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[10]}`;
			t3 = space();
			div3 = element("div");
			div2 = element("div");
			strong = element("strong");
			t4 = text(t4_value);
			small = element("small");
			small.textContent = "Temps Windy · heure locale";
			t6 = space();
			label = element("label");
			t7 = text("+ Route\n      ");
			input = element("input");
			t8 = space();
			if (if_block0) if_block0.c();
			t9 = space();
			if_block1.c();
			t10 = space();
			if (if_block2) if_block2.c();
			t11 = space();
			if (if_block3) if_block3.c();
			if_block3_anchor = empty();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back svelte-12lbbbr");
			attr(div1, "role", "button");
			attr(div1, "tabindex", "0");
			attr(small, "class", "svelte-12lbbbr");
			attr(input, "type", "file");
			attr(input, "accept", ".csv,.gpx");
			input.multiple = true;
			input.disabled = input_disabled_value = /*routes*/ ctx[0].length >= MAX_ROUTES;
			attr(input, "class", "svelte-12lbbbr");
			attr(label, "class", "import button button--variant-orange svelte-12lbbbr");
			toggle_class(label, "disabled", /*routes*/ ctx[0].length >= MAX_ROUTES);
			attr(div3, "class", "topline svelte-12lbbbr");
			attr(section, "class", "plugin__content svelte-12lbbbr");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, div3);
			append(div3, div2);
			append(div2, strong);
			append(strong, t4);
			append(div2, small);
			append(div3, t6);
			append(div3, label);
			append(label, t7);
			append(label, input);
			append(section, t8);
			if (if_block0) if_block0.m(section, null);
			append(section, t9);
			if_block1.m(section, null);
			insert(target, t10, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, t11, anchor);
			if (if_block3) if_block3.m(target, anchor);
			insert(target, if_block3_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(window_1, "keydown", /*handleWindowKeydown*/ ctx[18]),
					listen(div1, "click", /*openWindyMenu*/ ctx[12]),
					listen(div1, "keydown", /*handleTitleKeydown*/ ctx[13]),
					listen(input, "change", /*handleFiles*/ ctx[31])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentTimestamp*/ 2 && t4_value !== (t4_value = formatLocalDateTime(/*currentTimestamp*/ ctx[1]) + "")) set_data(t4, t4_value);

			if (dirty[0] & /*routes*/ 1 && input_disabled_value !== (input_disabled_value = /*routes*/ ctx[0].length >= MAX_ROUTES)) {
				input.disabled = input_disabled_value;
			}

			if (dirty[0] & /*routes*/ 1) {
				toggle_class(label, "disabled", /*routes*/ ctx[0].length >= MAX_ROUTES);
			}

			if (/*message*/ ctx[2]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_13(ctx);
					if_block0.c();
					if_block0.m(section, t9);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(section, null);
				}
			}

			if (/*analysisOpen*/ ctx[3]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_4(ctx);
					if_block2.c();
					if_block2.m(t11.parentNode, t11);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*visualOpen*/ ctx[4]) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block(ctx);
					if_block3.c();
					if_block3.m(if_block3_anchor.parentNode, if_block3_anchor);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(section);
				detach(t10);
				detach(t11);
				detach(if_block3_anchor);
			}

			if (if_block0) if_block0.d();
			if_block1.d();
			if (if_block2) if_block2.d(detaching);
			if (if_block3) if_block3.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

const MAX_ROUTES = 6;
const MAX_VISIBLE_ROUTES = 4;

function boatIcon(color, cog = 0) {
	const heading = Math.round(cog || 0);

	return L.divIcon({
		className: 'w4vr-boat-wrap',
		iconSize: [18, 22],
		iconAnchor: [9, 11],
		html: `<div class="w4vr-boat" style="transform:rotate(${heading}deg)">
        <svg viewBox="0 0 18 22" width="18" height="22" aria-hidden="true">
          <path d="M9 1 L15.2 15.5 Q13.5 20 9 21 Q4.5 20 2.8 15.5 Z" fill="${color}" stroke="#111" stroke-width="1.2"/>
          <path d="M9 4 L9 17" stroke="white" stroke-width="1.2" opacity=".9"/>
        </svg>
      </div>`
	});
}

function compactRouteSummary(p) {
	if (!p || p.outOfRange) return "hors plage";

	const fmt = (v, suffix = "") => {
		if (v === null || v === undefined || v === "") return "-";
		const n = Number(v);

		return Number.isFinite(n)
		? `${p.windConvention === 'sermar'
			? p.exact ? n : Math.round(n * 1000) / 1000
			: Math.round(n * 10) / 10}${suffix}`
		: "-";
	};

	const cog = fmt(p.cog, "°");
	const sog = fmt(p.sog, " kt");
	const sail = p.sail ? String(p.sail) : "-";
	const twa = fmt(p.twa, "°");
	const tws = fmt(p.tws, " kt");
	const twd = fmt(p.twd, "°");

	return `COG ${cog}  ·  SOG ${sog}  ·  Voile ${sail}\nTWA${p.windConvention === 'sermar'
	? p.exact ? ' source SERMAR' : ' interpolé SERMAR'
	: ''} ${twa}  ·  TWS ${tws}  ·  TWD ${twd}`;
}

function modelSummary(w) {
	if (!w) return '…';
	if (w.reason === 'route-out-of-range') return 'hors plage';
	if (w.reason === 'before-forecast-window') return 'avant prévision';
	if (w.reason === 'after-forecast-horizon') return 'hors horizon';
	if (w.reason === 'forecast-gap') return 'donnée météo indisponible';
	if (w.unavailable) return 'indisponible';
	if (w.error) return 'erreur météo';
	if (!Number.isFinite(w.tws) || !Number.isFinite(w.twd) || !Number.isFinite(w.twa)) return 'n/a';
	return `TWS ${w.tws.toFixed(1)}\nTWD ${Math.round(w.twd)}°\nTWA ${Math.round(w.twa)}°`;
}

function shortName(name) {
	return name.length > 13 ? name.slice(0, 12) + '…' : name;
}

function routeMeta(route) {
	const model = route.nativeModel
	? route.nativeModel.toUpperCase()
	: 'modèle ?';

	return route.cycle ? `${model} ${route.cycle}` : model;
}

function weatherAnalysisModel(value, expected) {
	if (!value?.coverage) return `n/a · 0/${expected}`;
	return `${value.avgTws.toFixed(1)} / ${value.maxTws.toFixed(1)} kt · ${value.coverage}/${expected}`;
}

function routeLabel(route) {
	return route.source === 'Dorado' && route.nativeModel
	? `Dorado ${route.nativeModel.toUpperCase()}`
	: route.source;
}

function qualityLabel(quality) {
	return quality.level === 'green'
	? 'bonne'
	: quality.level === 'orange' ? 'à vérifier' : 'alerte';
}

function escapeHtml(value) {
	return String(value).replace(/[&<>"']/g, char => ({
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;'
	})[char]);
}

function haversineNm(a, b) {
	const rad = d => d * Math.PI / 180, r = 3440.065;
	const p1 = rad(a.lat), p2 = rad(b.lat), dp = p2 - p1, dl = rad(b.lon - a.lon);
	const x = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
	return 2 * r * Math.asin(Math.sqrt(x));
}

function fmtDuration(ms) {
	if (!Number.isFinite(ms) || ms < 0) return 'n/a';
	const h = Math.round(ms / 3600000), d = Math.floor(h / 24);
	return `${d} j ${h % 24} h`;
}

function fmtEtaDelta(ms) {
	const minutes = Math.max(0, Math.round(ms / 60000));
	if (minutes < 60) return `${minutes} min`;
	const hours = Math.floor(minutes / 60), days = Math.floor(hours / 24);

	return days
	? `${days} j ${hours % 24} h`
	: `${hours} h ${minutes % 60} min`;
}

function weightedHours(points, predicate) {
	let hours = 0;

	for (let i = 0; i < points.length - 1; i += 1) {
		if (predicate(points[i])) hours += Math.max(0, points[i + 1].time - points[i].time) / 3600000;
	}

	return hours;
}

function destroyRiskLayers(route) {
	(route.riskLayers || []).forEach(layer => layer.remove());
	route.riskLayers = [];
}

function destroyMapObjects(route) {
	destroyRiskLayers(route);
	route.polyline?.remove();
	route.marker?.remove();
	route.polyline = null;
	route.marker = null;
}

function seriesCacheKey(model, position) {
	return `${model}:${position.lat.toFixed(3)}:${position.lon.toFixed(3)}`;
}

const func = item => item.etaComparable === false;

function instance($$self, $$props, $$invalidate) {
	const { title } = config;

	const MODELS = [
		{ id: 'ecmwf', label: 'ECMWF' },
		{ id: 'gfs', label: 'GFS' },
		{ id: 'icon', label: 'ICON' }
	];

	const weatherSeriesCache = new Map();
	let routes = [];
	let mapLongitudeReference = null;
	let currentTimestamp = store.get('timestamp');
	let message = '';
	let analysisOpen = false;
	let visualOpen = false;
	let weatherTimer = null;
	let generation = 0;
	let analysisGeneration = 0;
	let analysisStatus = 'idle';
	let analysisProgress = 0;
	let routeAnalysis = [];
	let timestampSubscriptionId = null;
	let analysisDialog = null;
	let visualDialog = null;
	let modalReturnFocus = null;

	function openWindyMenu() {
		bcast.emit('rqstOpen', 'menu');
	}

	function handleTitleKeydown(event) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			openWindyMenu();
		}
	}

	function activeDialog() {
		if (visualOpen) return visualDialog;
		if (analysisOpen) return analysisDialog;
		return null;
	}

	function rememberModalTrigger() {
		modalReturnFocus = typeof document !== 'undefined'
		? document.activeElement
		: null;
	}

	function focusDialog(dialog) {
		const target = focusableElements(dialog)[0] || dialog;
		target?.focus?.();
	}

	async function restoreModalFocus() {
		const target = modalReturnFocus;
		modalReturnFocus = null;
		await tick();
		if (target?.focus && target?.isConnected !== false) target.focus();
	}

	async function openAnalysis() {
		rememberModalTrigger();
		$$invalidate(3, analysisOpen = true);
		await tick();
		focusDialog(analysisDialog);
	}

	function closeAnalysis() {
		$$invalidate(3, analysisOpen = false);
		restoreModalFocus();
	}

	async function openVisual() {
		rememberModalTrigger();
		$$invalidate(4, visualOpen = true);
		await tick();
		focusDialog(visualDialog);
	}

	function closeVisual() {
		$$invalidate(4, visualOpen = false);
		restoreModalFocus();
	}

	function handleWindowKeydown(event) {
		const dialog = activeDialog();
		if (!dialog) return;

		if (event.key === 'Escape') {
			event.preventDefault();
			if (visualOpen) closeVisual(); else closeAnalysis();
			return;
		}

		trapFocus(event, dialog, typeof document !== 'undefined'
		? document.activeElement
		: null);
	}

	function analysisWindowLabel(window) {
		if (!window?.firstCovered || !window?.lastCovered) return 'non analysable';
		const span = `${formatLocalDateTime(window.firstCovered)} → ${formatLocalDateTime(window.lastCovered)}`;
		const distance = `${Math.round(window.coveredDistanceNm || 0)} / ${Math.round(window.totalDistanceNm || 0)} nm`;
		if (window.complete) return `${span} · 100 % · ${distance}`;

		const labels = {
			'before-forecast-window': 'début avant disponibilité météo',
			'after-forecast-horizon': 'horizon météo atteint',
			'forecast-gap': 'lacune météo',
			'weather-error': 'erreur météo',
			'multiple-limits': 'fenêtre météo incomplète',
			'no-data': 'aucune donnée météo',
			partial: 'couverture partielle'
		};

		const details = [];
		if (window.leadingReason && labels[window.leadingReason]) details.push(labels[window.leadingReason]);
		if (window.trailingReason && window.trailingReason !== window.leadingReason && labels[window.trailingReason]) details.push(labels[window.trailingReason]);
		const reason = details.join(' + ') || labels[window.limitingReason] || 'couverture partielle';
		return `${span} · ${Math.round(window.temporalCoveragePercent || 0)} % · ${distance} · ${reason}`;
	}

	function routeWindowLabel(window) {
		if (!window?.start || !window?.end) return 'n/a';
		return `${formatLocalDateTime(window.start)} → ${formatLocalDateTime(window.end)} · ${Math.round(window.distanceNm || 0)} nm`;
	}

	function criticalSummary(value) {
		if (!value) return 'n/a';
		return `${formatLocalDateTime(value.timestamp)}\nΔ vent ${value.speedSpread.toFixed(1)} kt · Δ dir ${Math.round(value.directionSpread)}°`;
	}

	function analysisStateFromCoverage() {
		if (!routeAnalysis.length) return 'idle';

		return routeAnalysis.length === routes.length
		? 'done'
		: 'partial';
	}

	function refreshEtaComparisonMetadata(items = routeAnalysis) {
		const comparison = summarizeArrivalComparability(routes, 5);

		const earliestEta = comparison.comparable && routes.length
		? Math.min(...routes.map(route => route.points.at(-1).time.getTime()))
		: null;

		return items.map(item => {
			const route = routes.find(candidate => candidate.id === item.routeId);
			if (!route) return item;
			const etaMs = route.points.at(-1).time.getTime();

			return {
				...item,
				source: route.source,
				label: routeLabel(route),
				color: route.color,
				eta: formatLocalDateTime(etaMs),
				etaComparable: comparison.comparable,
				etaGap: comparison.comparable
				? etaMs === earliestEta
					? 'ETA la plus tôt'
					: `+${fmtEtaDelta(etaMs - earliestEta)}`
				: 'non comparable · arrivée différente',
				arrivalThresholdNm: comparison.thresholdNm,
				arrivalMaxSeparationNm: comparison.maxSeparationNm
			};
		});
	}

	function markAnalysisPartial() {
		analysisGeneration += 1;
		$$invalidate(6, analysisProgress = 0);
		$$invalidate(7, routeAnalysis = refreshEtaComparisonMetadata(retainAnalysisForRoutes(routeAnalysis, routes)));
		$$invalidate(5, analysisStatus = analysisStateFromCoverage());
	}

	function routeRisk(item) {
		return item.riskProfile || summarizeRiskProfile(item.riskEvents, item.coverageWindow);
	}

	function globalRisk() {
		const ranked = routeAnalysis.map(item => ({ item, risk: routeRisk(item) }));

		if (!ranked.length) return {
			level: 'unknown',
			label: 'Analyse indisponible',
			detail: ''
		};

		const evaluable = ranked.filter(entry => entry.risk.level !== 'unknown').sort((a, b) => b.risk.score - a.risk.score);
		const unknownCount = ranked.length - evaluable.length;

		if (!evaluable.length) return {
			level: 'unknown',
			label: 'Concordance non évaluable',
			detail: `${unknownCount} route(s) à couverture insuffisante`
		};

		const top = evaluable[0];

		const suffix = unknownCount
		? ` · ${unknownCount} route(s) non évaluable(s)`
		: '';

		return {
			level: top.risk.level,
			label: top.risk.level === 'red'
			? 'Vigilance forte'
			: top.risk.level === 'orange'
				? 'Vigilance modérée'
				: 'Bonne concordance générale',
			detail: `${top.item.label} · ${top.risk.detail}${suffix}`
		};
	}

	function criticalEvents() {
		return selectCriticalEvents(routeAnalysis, 12);
	}

	function criticalEventTotal() {
		return routeAnalysis.reduce((sum, item) => sum + item.riskEvents.filter(event => event.level !== 'green' && event.level !== 'unknown').length, 0);
	}

	function jumpToEvent(event) {
		store.set('timestamp', event.timestamp);
		const route = routes.find(r => r.id === event.routeId);

		const position = route
		? interpolateRoute(route.points, event.timestamp)
		: null;

		if (position) map.panTo(routeMapPosition(route, position));
		closeVisual();
	}

	function exportReport() {
		const rows = routeAnalysis.map(item => {
			const risk = routeRisk(item);
			const route = routes.find(candidate => candidate.id === item.routeId);
			const fileName = route?.name || 'n/a';
			const nativeRun = route ? routeMeta(route) : 'n/a';
			return `<tr><td>${escapeHtml(item.label)}</td><td>${escapeHtml(fileName)}</td><td>${escapeHtml(nativeRun)}</td><td class="${risk.level}">${escapeHtml(risk.label)}</td><td>${escapeHtml(risk.detail)}</td><td>${escapeHtml(routeWindowLabel(item.routeWindow))}</td><td>${escapeHtml(analysisWindowLabel(item.coverageWindow))}</td><td>${escapeHtml(item.eta)}<br>${escapeHtml(item.etaGap)}</td><td>${escapeHtml(item.quality.issues.join(' · ') || 'Fichier cohérent')}</td></tr>`;
		}).join('');

		const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Synthèse WindyVR LSV Team</title><style>@page{size:A4 landscape;margin:10mm}body{font-family:Arial,sans-serif;margin:20px;color:#16303c}h1{margin-bottom:4px}p{color:#586970}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #ccd7dc;padding:7px;text-align:left;font-size:10.5px;vertical-align:top}.green{color:#16833b}.orange{color:#b46200}.red{color:#bd2424}@media print{button{display:none}body{margin:0}}</style></head><body><h1>Synthèse météo WindyVR LSV Team</h1><p>Version ${escapeHtml(config.version)} · générée le ${escapeHtml(formatLocalDateTime(Date.now()))} · ECMWF / GFS / ICON</p><table><thead><tr><th>Route</th><th>Fichier</th><th>Modèle/run natif</th><th>Concordance</th><th>P90 des écarts</th><th>Parcours</th><th>Fenêtre analysée</th><th>ETA locale</th><th>Qualité</th></tr></thead><tbody>${rows}</tbody></table><p>Les couleurs mesurent la concordance des modèles, pas la performance de la route.</p><button onclick="window.print()">Imprimer / enregistrer en PDF</button></body></html>`;
		const popup = window.open('', '_blank');

		if (!popup) {
			$$invalidate(2, message = 'Le navigateur a bloqué la fenêtre d’export.');
			return;
		}

		popup.document.open();
		popup.document.write(html);
		popup.document.close();
	}

	function exportDiagnostics() {
		try {
			const report = buildDiagnosticsReport({
				pluginVersion: config.version,
				routes,
				routeAnalysis
			});

			const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json;charset=utf-8' });
			const url = URL.createObjectURL(blob);
			const link = document.createElement('a');
			const stamp = new Date().toISOString().replace(/[:.]/g, '-');
			link.href = url;
			link.download = `windyvr-diagnostic-v${config.version}-${stamp}.json`;
			document.body.appendChild(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
			$$invalidate(2, message = 'Diagnostic JSON généré localement.');
		} catch(error) {
			console.error('[WindyVR LSV Team] export diagnostic', error);
			$$invalidate(2, message = 'Impossible de générer le diagnostic.');
		}
	}

	function summarizeRoute(route) {
		const p = route.points, first = p[0], last = p[p.length - 1];
		let distance = 0;
		for (let i = 1; i < p.length; i += 1) distance += haversineNm(p[i - 1], p[i]);
		const sogs = p.map(x => x.sog).filter(Number.isFinite);
		const winds = p.map(x => x.tws).filter(Number.isFinite);

		const avg = values => values.length
		? values.reduce((a, b) => a + b, 0) / values.length
		: null;

		let maneuvers = 0, previousSign = null;

		for (const point of p) {
			if (!Number.isFinite(point.twa) || Math.abs(point.twa) < 5) continue;
			const sign = Math.sign(point.twa);
			if (previousSign != null && sign !== previousSign) maneuvers += 1;
			previousSign = sign;
		}

		const avgTws = avg(winds), maxTws = winds.length ? Math.max(...winds) : null;

		return {
			start: formatLocalDateTime(first.time),
			end: formatLocalDateTime(last.time),
			duration: fmtDuration(last.time - first.time),
			distance: `${distance.toFixed(0)} nm`,
			avgSog: sogs.length ? `${avg(sogs).toFixed(1)} kt` : 'n/a',
			wind: winds.length
			? `${avgTws.toFixed(1)} / ${maxTws.toFixed(1)} kt`
			: 'n/a',
			lightWind: winds.length
			? `${weightedHours(p, x => Number.isFinite(x.tws) && x.tws < 8).toFixed(0)} h`
			: 'n/a',
			maneuvers: previousSign == null ? 'n/a' : String(maneuvers),
			windBar: avgTws == null ? 0 : Math.min(100, avgTws / 30 * 100),
			avgTwsLabel: avgTws == null ? 'n/a' : `${avgTws.toFixed(1)} kt`
		};
	}

	function commonWindow(items) {
		if (!items.length) return 'n/a';
		const start = Math.max(...items.map(r => r.points[0].time.getTime()));
		const end = Math.min(...items.map(r => r.points.at(-1).time.getTime()));

		return end > start
		? `${formatLocalDateTime(start)} → ${formatLocalDateTime(end)}`
		: 'aucune';
	}

	function routeMapGeometry(route) {
		if (!route.mapGeometry) {
			const firstGeometry = mapLongitudeReference == null;
			route.mapGeometry = unwrapMapGeometry(route.points.map(p => [p.lat, p.lon]), mapLongitudeReference ?? route.points[0].lon);

			if (firstGeometry) {
				const longitudes = route.mapGeometry.map(p => p[1]);
				mapLongitudeReference = (Math.min(...longitudes) + Math.max(...longitudes)) / 2;
			}
		}

		// Windy can wrap its centre after fitBounds or a pan. Follow that world copy.
		const offset = longitudeNear(mapLongitudeReference, map.getCenter().lng) - mapLongitudeReference;

		return route.mapGeometry.map(([lat, lon]) => [lat, lon + offset]);
	}

	function routeMapPosition(route, position) {
		return mapPositionOnRoute(route.points, routeMapGeometry(route), position);
	}

	function refreshMapWorld() {
		for (const route of routes) {
			if (!route.visible) continue;
			route.polyline?.setLatLngs(routeMapGeometry(route));
			if (route.marker && route.position) route.marker.setLatLng(routeMapPosition(route, route.position));
			const analysis = routeAnalysis.find(item => item.routeId === route.id);
			if (analysis) createRiskLayers(route, analysis.riskEvents);
		}
	}

	function fitRouteBounds() {
		map.fitBounds(routes.flatMap(routeMapGeometry), { padding: [30, 30] });
	}

	function createMapObjects(route) {
		const latLngs = routeMapGeometry(route);
		const style = routeStyleForIndex(route.styleIndex ?? 0);

		route.polyline = new L.Polyline(latLngs,
		{
				color: route.color,
				weight: 3,
				opacity: 0.86,
				dashArray: route.dashArray ?? style.dashArray
			}).addTo(map);

		const p = route.position || route.points[0];

		route.marker = new L.Marker(routeMapPosition(route, p),
		{
				icon: boatIcon(route.color, p.cog),
				zIndexOffset: 500
			}).addTo(map);

		route.marker.setOpacity(markerOpacityForPosition(p));
		const analysis = routeAnalysis.find(item => item.routeId === route.id);
		if (analysis) createRiskLayers(route, analysis.riskEvents);
	}

	function createRiskLayers(route, events) {
		destroyRiskLayers(route);
		if (!route.visible || !events?.length) return;

		const colors = {
			green: '#31c96b',
			orange: '#ff9f1a',
			red: '#ef4444',
			unknown: '#8a9ba3'
		};

		route.riskLayers = [];

		for (let i = 0; i < events.length - 1; i += 1) {
			const geometry = routeGeometryBetween(route.points, events[i].timestamp, events[i + 1].timestamp);
			if (geometry.length < 2) continue;
			const startPosition = interpolateRoute(route.points, events[i].timestamp);
			const displayGeometry = unwrapMapGeometry(geometry, routeMapPosition(route, startPosition)[1]);

			route.riskLayers.push(new L.Polyline(displayGeometry,
			{
					color: colors[events[i].level],
					weight: 6,
					opacity: .9
				}).addTo(map));
		}
	}

	function applyRiskLayers() {
		for (const route of routes) {
			const analysis = routeAnalysis.find(item => item.routeId === route.id);
			if (analysis) createRiskLayers(route, analysis.riskEvents);
		}
	}

	function updateRoutePositions(ts) {
		for (const route of routes) {
			route.position = interpolateRoute(route.points, ts);

			if (route.marker && route.position) {
				route.marker.setLatLng(routeMapPosition(route, route.position));
				route.marker.setIcon(boatIcon(route.color, route.position.cog));
				route.marker.setOpacity(markerOpacityForPosition(route.position));
			}
		}

		$$invalidate(0, routes = [...routes]);
	}

	async function loadOneWeather(model, position, timestamp) {
		recordWeatherCall(model);
		const key = seriesCacheKey(model, position);
		recordWeatherSeriesUse(model, key);
		let samples = weatherSeriesCache.get(key);

		if (samples) {
			recordWeatherCacheHit(model, {
				sampleCount: samples.length,
				startTimestamp: samples[0]?.timestamp,
				endTimestamp: samples.at(-1)?.timestamp
			});
		} else {
			recordWeatherCacheMiss(model);

			try {
				recordWeatherRequest(model);
				const raw = await getPointForecastData(model, { lat: position.lat, lon: position.lon });
				samples = normalizeForecastSeries(raw);

				recordWeatherResponse(model, {
					sampleCount: samples.length,
					startTimestamp: samples[0].timestamp,
					endTimestamp: samples.at(-1).timestamp
				});

				weatherSeriesCache.set(key, samples);
				if (weatherSeriesCache.size > 500) weatherSeriesCache.delete(weatherSeriesCache.keys().next().value);
			} catch(error) {
				recordWeatherError(model);
				console.error(`[WindyVR LSV Team] ${model}`, error);

				return {
					model,
					tws: null,
					twd: null,
					twa: null,
					error: true,
					reason: 'request-or-format-error'
				};
			}
		}

		const windowStatus = forecastWindowStatus(samples, timestamp);

		if (windowStatus !== 'inside') {
			recordWeatherUnavailable(model);

			return {
				model,
				tws: null,
				twd: null,
				twa: null,
				unavailable: true,
				reason: windowStatus,
				horizonStart: samples[0].timestamp,
				horizonEnd: samples.at(-1).timestamp
			};
		}

		const value = forecastValueAt(samples, timestamp, position.cog);

		if (!value) {
			recordWeatherUnavailable(model);

			return {
				model,
				tws: null,
				twd: null,
				twa: null,
				unavailable: true,
				reason: 'forecast-gap',
				horizonStart: samples[0].timestamp,
				horizonEnd: samples.at(-1).timestamp
			};
		}

		return { model, ...value };
	}

	async function refreshWeather() {
		const myGeneration = ++generation;
		const ts = currentTimestamp;
		const jobs = [];

		for (const route of routes) {
			const p = route.position;

			if (!p || p.outOfRange) {
				route.weather = Object.fromEntries(MODELS.map(model => [
					model.id,
					{
						model: model.id,
						unavailable: true,
						reason: 'route-out-of-range'
					}
				]));

				continue;
			}

			route.weather = route.weather || {};

			for (const model of MODELS) {
				jobs.push(loadOneWeather(model.id, p, ts).then(value => ({
					routeId: route.id,
					model: model.id,
					value
				})));
			}
		}

		const results = await Promise.all(jobs);
		if (myGeneration !== generation || ts !== currentTimestamp) return;

		for (const item of results) {
			const route = routes.find(r => r.id === item.routeId);
			if (route) route.weather[item.model] = item.value;
		}

		$$invalidate(0, routes = [...routes]);
	}

	async function runFullWeatherAnalysis(forceAll = false) {
		if (!routes.length || analysisStatus === 'running') return;
		const token = ++analysisGeneration;
		const pendingIds = new Set(pendingAnalysisRouteIds(routes, routeAnalysis, forceAll));
		const selectedRoutes = routes.filter(route => pendingIds.has(route.id));
		if (!selectedRoutes.length) return;
		const jobs = [];
		const sampleCounts = new Map();
		const diagnosticSampleCounts = [];

		const preservedAnalysis = forceAll
		? []
		: retainAnalysisForRoutes(routeAnalysis, routes).filter(item => !pendingIds.has(item.routeId));

		$$invalidate(5, analysisStatus = 'running');
		$$invalidate(6, analysisProgress = 0);
		selectedRoutes.forEach(destroyRiskLayers);

		for (const [routeIndex, route] of selectedRoutes.entries()) {
			const times = buildSampleTimes(route.points);
			sampleCounts.set(route.id, times.length);

			diagnosticSampleCounts.push({
				routeIndex: routeIndex + 1,
				source: route.source,
				count: times.length
			});

			for (const timestamp of times) {
				const position = interpolateRoute(route.points, timestamp);

				for (const model of MODELS) jobs.push({
					routeId: route.id,
					timestamp,
					position,
					model: model.id
				});
			}
		}

		startAnalysisDiagnostics({
			routeCount: selectedRoutes.length,
			jobCount: jobs.length,
			sampleCounts: diagnosticSampleCounts
		});

		const samples = [];

		try {
			for (let i = 0; i < jobs.length; i += 4) {
				if (token !== analysisGeneration) {
					finishAnalysisDiagnostics('cancelled');
					return;
				}

				const batch = jobs.slice(i, i + 4);

				const values = await Promise.all(batch.map(async job => {
					const value = await loadOneWeather(job.model, job.position, job.timestamp);

					return {
						routeId: job.routeId,
						timestamp: job.timestamp,
						model: job.model,
						tws: value.tws,
						twd: value.twd,
						unavailable: Boolean(value.unavailable),
						error: Boolean(value.error),
						reason: value.reason || null,
						horizonStart: value.horizonStart ?? null,
						horizonEnd: value.horizonEnd ?? null
					};
				}));

				samples.push(...values);
				$$invalidate(6, analysisProgress = Math.round(Math.min(jobs.length, i + batch.length) / jobs.length * 100));
			}

			if (token !== analysisGeneration) {
				finishAnalysisDiagnostics('cancelled');
				return;
			}

			const calculatedItems = selectedRoutes.map(route => {
				const routeSamples = samples.filter(s => s.routeId === route.id);
				const etaMs = route.points.at(-1).time.getTime();
				const routeStartMs = route.points[0].time.getTime();
				const coverageWindow = summarizeCoverageWindow(routeSamples, routeStartMs, etaMs, MODELS.map(m => m.id));
				Object.assign(coverageWindow, summarizeRouteDistanceWindow(route.points, coverageWindow.firstCovered, coverageWindow.lastCovered));

				const routeWindow = {
					start: routeStartMs,
					end: etaMs,
					distanceNm: coverageWindow.totalDistanceNm || 0
				};

				const summary = summarizeWeatherSamples(routeSamples, MODELS.map(m => m.id));
				const riskEvents = buildRiskEvents(routeSamples);
				const riskProfile = summarizeRiskProfile(riskEvents, coverageWindow);

				return {
					routeId: route.id,
					source: route.source,
					label: routeLabel(route),
					color: route.color,
					sampleCount: sampleCounts.get(route.id),
					routeWindow,
					quality: assessRouteQuality(route),
					coverageWindow,
					summary,
					riskEvents,
					riskProfile
				};
			});

			$$invalidate(7, routeAnalysis = refreshEtaComparisonMetadata([...preservedAnalysis, ...calculatedItems]));
			applyRiskLayers();
			$$invalidate(5, analysisStatus = analysisStateFromCoverage());
			$$invalidate(6, analysisProgress = 100);
			finishAnalysisDiagnostics('done');
		} catch(error) {
			finishAnalysisDiagnostics('error');
			console.error('[WindyVR LSV Team] analyse multi-modèle', error);
			if (token === analysisGeneration) $$invalidate(5, analysisStatus = 'error');
		}
	}

	function scheduleWeather() {
		if (weatherTimer) clearTimeout(weatherTimer);
		weatherTimer = setTimeout(refreshWeather, 450);
	}

	function onTimestamp(ts) {
		$$invalidate(1, currentTimestamp = ts);
		updateRoutePositions(ts);
		scheduleWeather();
	}

	async function handleFiles(event) {
		const input = event.currentTarget;
		const selection = selectFilesForImport(input.files, routes.length, MAX_ROUTES);
		const files = selection.accepted;
		const warnings = [];
		const errors = [];
		$$invalidate(2, message = '');
		if (files.length && analysisStatus === 'running') analysisGeneration += 1;

		for (const file of files) {
			try {
				const parsed = await parseRouteFile(file);
				if (!routes.length) mapLongitudeReference = null;
				const styleIndex = nextRouteStyleIndex(routes);
				const routeStyle = routeStyleForIndex(styleIndex);

				const route = {
					id: `${Date.now()}-${Math.random()}`,
					name: file.name,
					source: parsed.source,
					points: parsed.points,
					color: routeStyle.color,
					styleIndex,
					dashArray: routeStyle.dashArray,
					visible: routes.filter(r => r.visible).length < MAX_VISIBLE_ROUTES,
					nativeModel: parsed.nativeModel,
					cycle: parsed.cycle,
					qualityMeta: parsed.qualityMeta || {},
					position: interpolateRoute(parsed.points, currentTimestamp),
					weather: {},
					polyline: null,
					marker: null,
					riskLayers: [],
					summary: null
				};

				route.summary = summarizeRoute(route);
				if (route.visible) createMapObjects(route);
				$$invalidate(0, routes = [...routes, route]);
				if (routeAnalysis.length) markAnalysisPartial();
				if (parsed.source === 'SERMAR' && parsed.qualityMeta?.dateInterpretation) warnings.push(file.name + ' : dates JJ/MM, année de départ ' + parsed.qualityMeta.inferredYear + ' (' + parsed.qualityMeta.yearAssumption + '), ' + parsed.qualityMeta.dateInterpretation + '. Vérifier avec le GPX si nécessaire.');
				if (parsed.qualityMeta?.elapsedMismatches) warnings.push(file.name + ' : temps écoulé incohérent avec les dates.');
				const discardedInvalidPositions = Number(parsed.qualityMeta?.discardedInvalidPositions || 0);
				if (discardedInvalidPositions > 0) warnings.push(`${file.name}: ${discardedInvalidPositions} position(s) invalide(s) écartée(s) à l’import.`);
			} catch(error) {
				errors.push(`${file.name}: ${error.message}`);
			}
		}

		$$invalidate(2, message = buildImportMessage({
			warnings,
			errors,
			ignoredCount: selection.ignoredCount,
			maxRoutes: MAX_ROUTES
		}));

		input.value = '';

		if (routes.length) {
			try {
				fitRouteBounds();
			} catch(_) {
				
			}

			scheduleWeather();
		}
	}

	function toggleRoute(id) {
		const route = routes.find(r => r.id === id);
		if (!route) return;

		if (!route.visible && routes.filter(r => r.visible).length >= MAX_VISIBLE_ROUTES) {
			$$invalidate(2, message = 'Quatre routes maximum peuvent être visibles simultanément. Masquez d’abord une autre route.');
			return;
		}

		$$invalidate(2, message = '');
		route.visible = !route.visible;
		if (route.visible) createMapObjects(route); else destroyMapObjects(route);
		$$invalidate(0, routes = [...routes]);
	}

	function removeRoute(id) {
		const route = routes.find(r => r.id === id);
		if (!route) return;
		analysisGeneration += 1;
		destroyMapObjects(route);
		$$invalidate(0, routes = routes.filter(r => r.id !== id));
		$$invalidate(7, routeAnalysis = refreshEtaComparisonMetadata(retainAnalysisForRoutes(routeAnalysis, routes)));
		$$invalidate(5, analysisStatus = analysisStateFromCoverage());
		$$invalidate(6, analysisProgress = analysisStatus === 'done' ? 100 : 0);
		applyRiskLayers();
		scheduleWeather();
	}

	function updateRouteSource(id, source) {
		const route = routes.find(r => r.id === id);
		if (!route || !ROUTE_SOURCES.includes(source)) return;
		route.source = source;
		const metadata = inferRouteMetadata(route.name, source);
		route.nativeModel = metadata.nativeModel;
		route.cycle = metadata.cycle;
		$$invalidate(7, routeAnalysis = refreshEtaComparisonMetadata(routeAnalysis));
		$$invalidate(0, routes = [...routes]);
	}

	function subscribeTimestamp() {
		if (timestampSubscriptionId != null) return;
		timestampSubscriptionId = store.on('timestamp', onTimestamp);
	}

	function unsubscribeTimestamp() {
		if (timestampSubscriptionId == null) return;
		store.off(timestampSubscriptionId);
		timestampSubscriptionId = null;
	}

	function activatePlugin() {
		$$invalidate(1, currentTimestamp = store.get('timestamp'));
		subscribeTimestamp();
		map.on('moveend', refreshMapWorld);
		updateRoutePositions(currentTimestamp);

		for (const route of routes) {
			if (route.visible && !route.polyline && !route.marker) createMapObjects(route);
		}

		if (routes.length) scheduleWeather();
	}

	function deactivatePlugin() {
		generation += 1;
		analysisGeneration += 1;

		if (weatherTimer) {
			clearTimeout(weatherTimer);
			weatherTimer = null;
		}

		unsubscribeTimestamp();
		map.off('moveend', refreshMapWorld);
		routes.forEach(destroyMapObjects);
		$$invalidate(3, analysisOpen = false);
		$$invalidate(4, visualOpen = false);
		modalReturnFocus = null;

		if (analysisStatus === 'running') {
			$$invalidate(5, analysisStatus = analysisStateFromCoverage());
			$$invalidate(6, analysisProgress = analysisStatus === 'done' ? 100 : 0);
		}
	}

	const pluginLifecycle = createPluginLifecycle({
		onActivate: activatePlugin,
		onDeactivate: deactivatePlugin
	});

	const onopen = () => {
		pluginLifecycle.activate();
	};

	const onclose = () => {
		pluginLifecycle.deactivate();
	};

	onMount(() => {
		pluginLifecycle.activate();
	});

	onDestroy(() => {
		pluginLifecycle.deactivate();
		routes.forEach(destroyMapObjects);
		$$invalidate(0, routes = []);
		weatherSeriesCache.clear();
	});

	const change_handler = (route, event) => updateRouteSource(route.id, event.currentTarget.value);
	const click_handler = route => toggleRoute(route.id);
	const click_handler_1 = route => removeRoute(route.id);
	const click_handler_2 = () => runFullWeatherAnalysis(analysisStatus === 'done');

	function div12_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			analysisDialog = $$value;
			$$invalidate(8, analysisDialog);
		});
	}

	const click_handler_3 = event => jumpToEvent(event);

	function div1_binding($$value) {
		binding_callbacks[$$value ? 'unshift' : 'push'](() => {
			visualDialog = $$value;
			$$invalidate(9, visualDialog);
		});
	}

	return [
		routes,
		currentTimestamp,
		message,
		analysisOpen,
		visualOpen,
		analysisStatus,
		analysisProgress,
		routeAnalysis,
		analysisDialog,
		visualDialog,
		title,
		MODELS,
		openWindyMenu,
		handleTitleKeydown,
		openAnalysis,
		closeAnalysis,
		openVisual,
		closeVisual,
		handleWindowKeydown,
		analysisWindowLabel,
		routeWindowLabel,
		criticalSummary,
		routeRisk,
		globalRisk,
		criticalEvents,
		criticalEventTotal,
		jumpToEvent,
		exportReport,
		exportDiagnostics,
		commonWindow,
		runFullWeatherAnalysis,
		handleFiles,
		toggleRoute,
		removeRoute,
		updateRouteSource,
		onopen,
		onclose,
		change_handler,
		click_handler,
		click_handler_1,
		click_handler_2,
		div12_binding,
		click_handler_3,
		div1_binding
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 35, onclose: 36 }, add_css, [-1, -1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[35];
	}

	get onclose() {
		return this.$$.ctx[36];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
