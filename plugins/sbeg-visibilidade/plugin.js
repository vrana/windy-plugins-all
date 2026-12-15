const __pluginConfig =  {
  "name": "windy-plugin-sbeg-visibilidade",
  "version": "7.0.0",
  "title": "SBEG - Carta de Visibilidade",
  "icon": "🛫",
  "description": "Cartas de visibilidade do aeroporto Eduardo Gomes (SBEG) - Manaus",
  "author": "Andrew Lemos",
  "desktopUI": "rhpane",
  "mobileUI": "small",
  "repository": "https://github.com/andrewlemos/cartas-visibilitade-sbeg",
  "routerPath": "/sbeg-visibilidade",
  "private": false,
  "built": 1794318247440,
  "builtReadable": "2026-11-10T13:44:07.440Z",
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
    title: 'SBEG - Carta de Visibilidade'};

/**
 * Dados da Carta de Visibilidade de SBEG (Eduardo Gomes - Manaus).
 * Embutidos no bundle para que o plugin funcione sem requisições externas.
 * Origem: sbeg.kml (centro com deslocamento de 25 m ao sul e 14 m a leste) e planilha "Pontos de Referência SBEG - Geolocalização".
 */ /** Centro dos anéis (torre TWR ajustada) [lat, lng]. */ const CENTER = [
    -3.03122458,
    -60.04187406
];
/** Raios dos anéis, em metros. */ const RING_RADII_M = [
    200,
    400,
    600,
    800,
    1000,
    1200,
    1400,
    1600,
    1800,
    2000,
    4000,
    6000,
    8000,
    10000,
    12000,
    14000,
    16000,
    18000,
    20000
];
/** Anéis destacados em vermelho. */ const EMPHASIS_RADII_M = [
    8000,
    16000
];
/** Pontos de referência aeronáutica até 2 km (SBEG-001). */ const POINTS_2KM = [
    {
        id: 1,
        name: "GRUPO DE ANTENAS",
        lat: -3.0271238,
        lng: -60.0366,
        heightM: 18.51,
        distanceM: 784,
        azimuth: "52° 46' 37\""
    },
    {
        id: 2,
        name: "GALPÃO APUÍ",
        lat: -3.0328308,
        lng: -60.0374277,
        heightM: -25.55,
        distanceM: 556,
        azimuth: "106° 45' 38\""
    },
    {
        id: 3,
        name: "KT DO LOCALIZER",
        lat: -3.0380203,
        lng: -60.0347623,
        heightM: -33.1,
        distanceM: 1109,
        azimuth: "131° 40' 30\""
    },
    {
        id: 4,
        name: "TANQUE DE COMBUSTÍVEL",
        lat: -3.0347517,
        lng: -60.0415187,
        heightM: -25.44,
        distanceM: 382,
        azimuth: "168° 12' 02\""
    },
    {
        id: 5,
        name: "SEÇÃO CONTRA INCÊNDIO",
        lat: -3.0414371,
        lng: -60.0510043,
        heightM: -17.23,
        distanceM: 1483,
        azimuth: "221° 06' 47\""
    },
    {
        id: 6,
        name: "NDB",
        lat: -3.0418929,
        lng: -60.052731,
        heightM: 19.15,
        distanceM: 1651,
        azimuth: "224° 58' 21\""
    },
    {
        id: 7,
        name: "DVOR",
        lat: -3.0401263,
        lng: -60.0554279,
        heightM: -28.48,
        distanceM: 1759,
        azimuth: "236° 28' 20\""
    },
    {
        id: 8,
        name: "CAIXA D'ÁGUA TPS1",
        lat: -3.032168,
        lng: -60.046657,
        heightM: -9.49,
        distanceM: 500,
        azimuth: "260° 01' 18\""
    },
    {
        id: 9,
        name: "HOLOFOTE",
        lat: -3.0323875,
        lng: -60.0481818,
        heightM: 0.5,
        distanceM: 671,
        azimuth: "260° 28' 29\""
    },
    {
        id: 10,
        name: "GUARITA VERDE",
        lat: -3.0310563,
        lng: -60.0491126,
        heightM: -26.58,
        distanceM: 766,
        azimuth: "272° 46' 02\""
    },
    {
        id: 11,
        name: "GUARITA ESTACIONAMENTO",
        lat: -3.0304424,
        lng: -60.0494097,
        heightM: -26.05,
        distanceM: 805,
        azimuth: "277° 30' 44\""
    },
    {
        id: 12,
        name: "SUPERINTENDÊNCIA",
        lat: -3.0292827,
        lng: -60.0477118,
        heightM: -14.31,
        distanceM: 653,
        azimuth: "291° 01' 03\""
    },
    {
        id: 13,
        name: "CINDACTA IV",
        lat: -3.0238447,
        lng: -60.0547979,
        heightM: -7.3,
        distanceM: 1629,
        azimuth: "300° 59' 41\""
    },
    {
        id: 14,
        name: "FAROL ROTATIVO",
        lat: -3.0290554,
        lng: -60.0448323,
        heightM: -3.18,
        distanceM: 389,
        azimuth: "311° 50' 17\""
    },
    {
        id: 15,
        name: "RADAR TOPO",
        lat: -3.028153,
        lng: -60.0439924,
        heightM: 11.72,
        distanceM: 410,
        azimuth: "331° 21' 10\""
    }
];
/** Pontos de referência aeronáutica até 20 km (SBEG-002). */ const POINTS_20KM = [
    {
        id: 1,
        name: "GALPÃO BRANCO",
        lat: -3.0130989,
        lng: -60.038515,
        heightM: -27.08,
        distanceM: 2075,
        azimuth: "11° 26' 34\""
    },
    {
        id: 2,
        name: "CAIXA D'ÁGUA DUAS FAIXAS",
        lat: -3.0135201,
        lng: -60.0294834,
        heightM: 8.84,
        distanceM: 2439,
        azimuth: "35° 26' 53\""
    },
    {
        id: 3,
        name: "CAIXA VERDE",
        lat: -3.0038007,
        lng: -59.9820117,
        heightM: 7.37,
        distanceM: 7356,
        azimuth: "65° 21' 16\""
    },
    {
        id: 4,
        name: "CAIXA D'ÁGUA 3 FAIXAS",
        lat: -3.025627,
        lng: -60.0200313,
        heightM: 30.18,
        distanceM: 2546,
        azimuth: "75° 25' 32\""
    },
    {
        id: 5,
        name: "ANTENA VERMELHA E BRANCA",
        lat: -3.0347628,
        lng: -60.0026595,
        heightM: 29.34,
        distanceM: 4409,
        azimuth: "94° 52' 56\""
    },
    {
        id: 6,
        name: "GALPÃO CINZA UNIVERSAL ELECTRONICS",
        lat: -3.0372271,
        lng: -60.0231314,
        heightM: -23.24,
        distanceM: 2217,
        azimuth: "107° 01' 38\""
    },
    {
        id: 7,
        name: "CAIXA D'ÁGUA TPV",
        lat: -3.0522268,
        lng: -60.024402,
        heightM: 22.05,
        distanceM: 3047,
        azimuth: "139° 30' 14\""
    },
    {
        id: 8,
        name: "EDIFÍCIOS",
        lat: -3.0988223,
        lng: -59.9962957,
        heightM: 25.16,
        distanceM: 9068,
        azimuth: "145° 46' 55\""
    },
    {
        id: 9,
        name: "CAIXA D'ÁGUA",
        lat: -3.069838,
        lng: -60.0515111,
        heightM: -3.93,
        distanceM: 4398,
        azimuth: "193° 33' 47\""
    },
    {
        id: 10,
        name: "PONTE RIO NEGRO",
        lat: -3.1189976,
        lng: -60.079488,
        heightM: 71.39,
        distanceM: 10584,
        azimuth: "203° 00' 45\""
    },
    {
        id: 11,
        name: "ANTENA",
        lat: -3.0533506,
        lng: -60.0808539,
        heightM: 31.37,
        distanceM: 4936,
        azimuth: "240° 20' 47\""
    },
    {
        id: 12,
        name: "ANTENA",
        lat: -3.0526529,
        lng: -60.0807913,
        heightM: 30.69,
        distanceM: 4892,
        azimuth: "241° 05' 45\""
    },
    {
        id: 13,
        name: "ANTENA",
        lat: -3.033453,
        lng: -60.0876456,
        heightM: 16.02,
        distanceM: 5049,
        azimuth: "267° 23' 36\""
    },
    {
        id: 14,
        name: "ANTENA",
        lat: -3.0309109,
        lng: -60.0702622,
        heightM: 14.04,
        distanceM: 3114,
        azimuth: "270° 58' 38\""
    }
];

const EARTH_RADIUS_M = 6371000;
const toRad = (deg)=>deg * Math.PI / 180;
const toDeg = (rad)=>rad * 180 / Math.PI;
/**
 * Gera os vértices de um círculo geodésico (esfera) ao redor de `center`.
 * O primeiro e o último ponto coincidem (anel fechado), começando pelo norte.
 */ function circlePoints(center, radiusM, steps = 180) {
    const [lat0, lng0] = center;
    const φ1 = toRad(lat0);
    const λ1 = toRad(lng0);
    const δ = radiusM / EARTH_RADIUS_M;
    const points = [];
    for(let i = 0; i <= steps; i++){
        const θ = toRad(360 / steps * i);
        const φ2 = Math.asin(Math.sin(φ1) * Math.cos(δ) + Math.cos(φ1) * Math.sin(δ) * Math.cos(θ));
        const λ2 = λ1 + Math.atan2(Math.sin(θ) * Math.sin(δ) * Math.cos(φ1), Math.cos(δ) - Math.sin(φ1) * Math.sin(φ2));
        points.push([
            toDeg(φ2),
            toDeg(λ2)
        ]);
    }
    return points;
}
/** "200 m", "1,2 km", "20 km" */ function formatRadius(radiusM) {
    if (radiusM < 1000) {
        return `${radiusM} m`;
    }
    return `${(radiusM / 1000).toLocaleString('pt-BR')} km`;
}
/** 1759 -> "1.759 m"; valores a partir de 10 km viram "10,6 km". */ function formatDistance(distanceM) {
    if (distanceM >= 10000) {
        return `${(distanceM / 1000).toLocaleString('pt-BR', {
            maximumFractionDigits: 1
        })} km`;
    }
    return `${distanceM.toLocaleString('pt-BR')} m`;
}
/** Número com vírgula decimal e 2 casas: -25.55 -> "-25,55". */ function formatNumber(value) {
    return value.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (c)=>`&#${c.charCodeAt(0)};`);
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

const { Map: Map_1 } = globals;

function add_css(target) {
	append_styles(target, "svelte-1xkkwxr", ".sbeg.svelte-1xkkwxr.svelte-1xkkwxr{--line:rgba(128, 128, 128, 0.28);--fill:rgba(128, 128, 128, 0.12);--fill-hover:rgba(128, 128, 128, 0.22);--accent:#2f8cff;font-size:13px;line-height:1.4;color:inherit;padding-bottom:8px}.sbeg.svelte-1xkkwxr button.svelte-1xkkwxr{font-family:inherit;color:inherit}.hero.svelte-1xkkwxr.svelte-1xkkwxr{display:flex;align-items:center;gap:12px;margin-bottom:12px}.hero__icon.svelte-1xkkwxr.svelte-1xkkwxr{flex:none;width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg, #2f8cff, #1459c7);display:flex;align-items:center;justify-content:center;font-size:22px}.hero__title.svelte-1xkkwxr.svelte-1xkkwxr{font-size:17px;font-weight:700;line-height:1.2}.hero__subtitle.svelte-1xkkwxr.svelte-1xkkwxr{font-size:12px;opacity:0.7;margin-top:2px}.intro.svelte-1xkkwxr.svelte-1xkkwxr{margin:0 0 16px;font-size:12.5px;opacity:0.8}.section-label.svelte-1xkkwxr.svelte-1xkkwxr{font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;opacity:0.6;margin:0 0 6px}.card.svelte-1xkkwxr.svelte-1xkkwxr{border:1px solid var(--line);border-radius:10px;margin-bottom:12px;overflow:hidden}.row.svelte-1xkkwxr.svelte-1xkkwxr{display:flex;align-items:center;gap:10px;padding:9px 12px;cursor:pointer}.row.svelte-1xkkwxr+.row.svelte-1xkkwxr{border-top:1px solid var(--line)}.row.svelte-1xkkwxr.svelte-1xkkwxr:hover{background:var(--fill)}.row__mark.svelte-1xkkwxr.svelte-1xkkwxr{flex:none;width:20px;height:4px;border-radius:2px}.row__mark--dot.svelte-1xkkwxr.svelte-1xkkwxr{width:12px;height:12px;border-radius:50%}.row__text.svelte-1xkkwxr.svelte-1xkkwxr{flex:1;min-width:0;display:flex;flex-direction:column}.row__title.svelte-1xkkwxr.svelte-1xkkwxr{font-weight:600}.row__sub.svelte-1xkkwxr.svelte-1xkkwxr{font-size:11.5px;opacity:0.6}.switch.svelte-1xkkwxr.svelte-1xkkwxr{appearance:none;-webkit-appearance:none;flex:none;position:relative;width:36px;height:20px;margin:0;border-radius:10px;background:rgba(128, 128, 128, 0.45);cursor:pointer;transition:background 0.15s}.switch.svelte-1xkkwxr.svelte-1xkkwxr::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform 0.15s}.switch.svelte-1xkkwxr.svelte-1xkkwxr:checked{background:var(--accent)}.switch.svelte-1xkkwxr.svelte-1xkkwxr:checked::after{transform:translateX(16px)}.btn.svelte-1xkkwxr.svelte-1xkkwxr{display:block;width:100%;padding:9px 12px;margin-bottom:18px;border:0;border-radius:8px;background:var(--accent);color:#fff !important;font-size:13px;font-weight:600;cursor:pointer}.btn.svelte-1xkkwxr.svelte-1xkkwxr:hover{filter:brightness(1.1)}.tabs.svelte-1xkkwxr.svelte-1xkkwxr{display:flex;padding:3px;gap:3px;border-radius:9px;background:var(--fill);margin-bottom:8px}.tab.svelte-1xkkwxr.svelte-1xkkwxr{flex:1;padding:6px 8px;border:0;border-radius:7px;background:transparent;font-size:12.5px;font-weight:600;cursor:pointer;opacity:0.7}.tab--active.svelte-1xkkwxr.svelte-1xkkwxr{background:var(--accent);color:#fff !important;opacity:1}.tab__count.svelte-1xkkwxr.svelte-1xkkwxr{display:inline-block;min-width:18px;margin-left:4px;padding:0 5px;border-radius:9px;background:rgba(128, 128, 128, 0.3);font-size:11px}.tab--active.svelte-1xkkwxr .tab__count.svelte-1xkkwxr{background:rgba(255, 255, 255, 0.3)}.list.svelte-1xkkwxr.svelte-1xkkwxr{max-height:250px;overflow-y:auto;border:1px solid var(--line);border-radius:10px}.item.svelte-1xkkwxr.svelte-1xkkwxr{display:flex;align-items:center;gap:10px;width:100%;padding:7px 10px;border:0;background:transparent;text-align:left;cursor:pointer}.item.svelte-1xkkwxr+.item.svelte-1xkkwxr{border-top:1px solid var(--line)}.item.svelte-1xkkwxr.svelte-1xkkwxr:hover{background:var(--fill-hover)}.item__badge.svelte-1xkkwxr.svelte-1xkkwxr{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;color:#fff}.item__text.svelte-1xkkwxr.svelte-1xkkwxr{display:flex;flex-direction:column;min-width:0}.item__name.svelte-1xkkwxr.svelte-1xkkwxr{font-weight:600;font-size:12.5px}.item__meta.svelte-1xkkwxr.svelte-1xkkwxr{font-size:11.5px;opacity:0.6}.footer.svelte-1xkkwxr.svelte-1xkkwxr{margin-top:12px;font-size:11px;opacity:0.55;text-align:center}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[21] = list[i];
	return child_ctx;
}

// (84:8) {#each activePoints as p (activeTab + p.id)}
function create_each_block(key_1, ctx) {
	let button;
	let span0;
	let t0_value = /*p*/ ctx[21].id + "";
	let t0;
	let t1;
	let span3;
	let span1;
	let t2_value = /*p*/ ctx[21].name + "";
	let t2;
	let t3;
	let span2;
	let t4_value = formatDistance(/*p*/ ctx[21].distanceM) + "";
	let t4;
	let t5;
	let t6_value = /*p*/ ctx[21].azimuth + "";
	let t6;
	let t7;
	let mounted;
	let dispose;

	function click_handler_3() {
		return /*click_handler_3*/ ctx[13](/*p*/ ctx[21]);
	}

	return {
		key: key_1,
		first: null,
		c() {
			button = element("button");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span3 = element("span");
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			span2 = element("span");
			t4 = text(t4_value);
			t5 = text(" · ");
			t6 = text(t6_value);
			t7 = space();
			attr(span0, "class", "item__badge svelte-1xkkwxr");
			set_style(span0, "background", /*activeTab*/ ctx[1] === '2km' ? COLOR_BLUE : COLOR_RED);
			attr(span1, "class", "item__name svelte-1xkkwxr");
			attr(span2, "class", "item__meta svelte-1xkkwxr");
			attr(span3, "class", "item__text svelte-1xkkwxr");
			attr(button, "type", "button");
			attr(button, "class", "item svelte-1xkkwxr");
			this.first = button;
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(span0, t0);
			append(button, t1);
			append(button, span3);
			append(span3, span1);
			append(span1, t2);
			append(span3, t3);
			append(span3, span2);
			append(span2, t4);
			append(span2, t5);
			append(span2, t6);
			append(button, t7);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_3);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*activePoints*/ 4 && t0_value !== (t0_value = /*p*/ ctx[21].id + "")) set_data(t0, t0_value);

			if (dirty & /*activeTab*/ 2) {
				set_style(span0, "background", /*activeTab*/ ctx[1] === '2km' ? COLOR_BLUE : COLOR_RED);
			}

			if (dirty & /*activePoints*/ 4 && t2_value !== (t2_value = /*p*/ ctx[21].name + "")) set_data(t2, t2_value);
			if (dirty & /*activePoints*/ 4 && t4_value !== (t4_value = formatDistance(/*p*/ ctx[21].distanceM) + "")) set_data(t4, t4_value);
			if (dirty & /*activePoints*/ 4 && t6_value !== (t6_value = /*p*/ ctx[21].azimuth + "")) set_data(t6, t6_value);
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

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let div1;
	let t3;
	let header;
	let t9;
	let p_1;
	let t13;
	let div6;
	let t15;
	let div7;
	let label0;
	let span0;
	let t16;
	let span3;
	let t20;
	let input0;
	let t21;
	let label1;
	let span4;
	let t22;
	let span7;
	let t26;
	let input1;
	let t27;
	let label2;
	let span8;
	let t28;
	let span11;
	let span9;
	let t30;
	let span10;
	let t34;
	let input2;
	let t35;
	let label3;
	let span12;
	let t36;
	let span15;
	let span13;
	let t38;
	let span14;
	let t42;
	let input3;
	let t43;
	let button0;
	let t45;
	let div8;
	let t47;
	let div9;
	let button1;
	let t48;
	let span16;
	let t50;
	let button2;
	let t51;
	let span17;
	let t53;
	let div10;
	let each_blocks = [];
	let each_1_lookup = new Map_1();
	let t54;
	let footer;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(/*activePoints*/ ctx[2]);
	const get_key = ctx => /*activeTab*/ ctx[1] + /*p*/ ctx[21].id;

	for (let i = 0; i < each_value.length; i += 1) {
		let child_ctx = get_each_context(ctx, each_value, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block(key, child_ctx));
	}

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[3]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[3]}`;
			t3 = space();
			header = element("header");
			header.innerHTML = `<div class="hero__icon svelte-1xkkwxr">🛫</div> <div class="hero__text"><div class="hero__title svelte-1xkkwxr">Aeroporto Eduardo Gomes</div> <div class="hero__subtitle svelte-1xkkwxr">SBEG · Manaus (AM)</div></div>`;
			t9 = space();
			p_1 = element("p");

			p_1.textContent = `Anéis de distância de 200 m a 20 km a partir da torre e ${POINTS_2KM.length + POINTS_20KM.length}
        pontos de referência aeronáutica. Toque em um ponto para ver altura, distância e azimute.`;

			t13 = space();
			div6 = element("div");
			div6.textContent = "Camadas";
			t15 = space();
			div7 = element("div");
			label0 = element("label");
			span0 = element("span");
			t16 = space();
			span3 = element("span");
			span3.innerHTML = `<span class="row__title svelte-1xkkwxr">Anéis de 200 m a 2 km</span> <span class="row__sub svelte-1xkkwxr">Visibilidade próxima</span>`;
			t20 = space();
			input0 = element("input");
			t21 = space();
			label1 = element("label");
			span4 = element("span");
			t22 = space();
			span7 = element("span");
			span7.innerHTML = `<span class="row__title svelte-1xkkwxr">Anéis de 4 km a 20 km</span> <span class="row__sub svelte-1xkkwxr">8 km e 16 km em vermelho</span>`;
			t26 = space();
			input1 = element("input");
			t27 = space();
			label2 = element("label");
			span8 = element("span");
			t28 = space();
			span11 = element("span");
			span9 = element("span");
			span9.textContent = "Referências até 2 km";
			t30 = space();
			span10 = element("span");
			span10.textContent = `SBEG-001 · ${POINTS_2KM.length} pontos`;
			t34 = space();
			input2 = element("input");
			t35 = space();
			label3 = element("label");
			span12 = element("span");
			t36 = space();
			span15 = element("span");
			span13 = element("span");
			span13.textContent = "Referências até 20 km";
			t38 = space();
			span14 = element("span");
			span14.textContent = `SBEG-002 · ${POINTS_20KM.length} pontos`;
			t42 = space();
			input3 = element("input");
			t43 = space();
			button0 = element("button");
			button0.textContent = "◎ Centralizar em SBEG";
			t45 = space();
			div8 = element("div");
			div8.textContent = "Pontos de referência";
			t47 = space();
			div9 = element("div");
			button1 = element("button");
			t48 = text("Até 2 km ");
			span16 = element("span");
			span16.textContent = `${POINTS_2KM.length}`;
			t50 = space();
			button2 = element("button");
			t51 = text("Até 20 km ");
			span17 = element("span");
			span17.textContent = `${POINTS_20KM.length}`;
			t53 = space();
			div10 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t54 = space();
			footer = element("footer");
			footer.textContent = "Centro dos anéis: 3,03122458°S / 60,04187406°W";
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(header, "class", "hero svelte-1xkkwxr");
			attr(p_1, "class", "intro svelte-1xkkwxr");
			attr(div6, "class", "section-label svelte-1xkkwxr");
			attr(span0, "class", "row__mark svelte-1xkkwxr");
			set_style(span0, "background", COLOR_BLUE);
			attr(span3, "class", "row__text svelte-1xkkwxr");
			attr(input0, "class", "switch svelte-1xkkwxr");
			attr(input0, "type", "checkbox");
			attr(label0, "class", "row svelte-1xkkwxr");
			attr(span4, "class", "row__mark svelte-1xkkwxr");
			set_style(span4, "background", COLOR_ORANGE);
			attr(span7, "class", "row__text svelte-1xkkwxr");
			attr(input1, "class", "switch svelte-1xkkwxr");
			attr(input1, "type", "checkbox");
			attr(label1, "class", "row svelte-1xkkwxr");
			attr(span8, "class", "row__mark row__mark--dot svelte-1xkkwxr");
			set_style(span8, "background", COLOR_BLUE);
			attr(span9, "class", "row__title svelte-1xkkwxr");
			attr(span10, "class", "row__sub svelte-1xkkwxr");
			attr(span11, "class", "row__text svelte-1xkkwxr");
			attr(input2, "class", "switch svelte-1xkkwxr");
			attr(input2, "type", "checkbox");
			attr(label2, "class", "row svelte-1xkkwxr");
			attr(span12, "class", "row__mark row__mark--dot svelte-1xkkwxr");
			set_style(span12, "background", COLOR_RED);
			attr(span13, "class", "row__title svelte-1xkkwxr");
			attr(span14, "class", "row__sub svelte-1xkkwxr");
			attr(span15, "class", "row__text svelte-1xkkwxr");
			attr(input3, "class", "switch svelte-1xkkwxr");
			attr(input3, "type", "checkbox");
			attr(label3, "class", "row svelte-1xkkwxr");
			attr(div7, "class", "card svelte-1xkkwxr");
			attr(button0, "type", "button");
			attr(button0, "class", "btn svelte-1xkkwxr");
			attr(div8, "class", "section-label svelte-1xkkwxr");
			attr(span16, "class", "tab__count svelte-1xkkwxr");
			attr(button1, "type", "button");
			attr(button1, "class", "tab svelte-1xkkwxr");
			toggle_class(button1, "tab--active", /*activeTab*/ ctx[1] === '2km');
			attr(span17, "class", "tab__count svelte-1xkkwxr");
			attr(button2, "type", "button");
			attr(button2, "class", "tab svelte-1xkkwxr");
			toggle_class(button2, "tab--active", /*activeTab*/ ctx[1] === '20km');
			attr(div9, "class", "tabs svelte-1xkkwxr");
			attr(div10, "class", "list svelte-1xkkwxr");
			attr(footer, "class", "footer svelte-1xkkwxr");
			attr(section, "class", "plugin__content sbeg svelte-1xkkwxr");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, header);
			append(section, t9);
			append(section, p_1);
			append(section, t13);
			append(section, div6);
			append(section, t15);
			append(section, div7);
			append(div7, label0);
			append(label0, span0);
			append(label0, t16);
			append(label0, span3);
			append(label0, t20);
			append(label0, input0);
			input0.checked = /*show*/ ctx[0].blue;
			append(div7, t21);
			append(div7, label1);
			append(label1, span4);
			append(label1, t22);
			append(label1, span7);
			append(label1, t26);
			append(label1, input1);
			input1.checked = /*show*/ ctx[0].orange;
			append(div7, t27);
			append(div7, label2);
			append(label2, span8);
			append(label2, t28);
			append(label2, span11);
			append(span11, span9);
			append(span11, t30);
			append(span11, span10);
			append(label2, t34);
			append(label2, input2);
			input2.checked = /*show*/ ctx[0].points2km;
			append(div7, t35);
			append(div7, label3);
			append(label3, span12);
			append(label3, t36);
			append(label3, span15);
			append(span15, span13);
			append(span15, t38);
			append(span15, span14);
			append(label3, t42);
			append(label3, input3);
			input3.checked = /*show*/ ctx[0].points20km;
			append(section, t43);
			append(section, button0);
			append(section, t45);
			append(section, div8);
			append(section, t47);
			append(section, div9);
			append(div9, button1);
			append(button1, t48);
			append(button1, span16);
			append(div9, t50);
			append(div9, button2);
			append(button2, t51);
			append(button2, span17);
			append(section, t53);
			append(section, div10);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div10, null);
				}
			}

			append(section, t54);
			append(section, footer);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[6]),
					listen(input0, "change", /*input0_change_handler*/ ctx[7]),
					listen(input1, "change", /*input1_change_handler*/ ctx[8]),
					listen(input2, "change", /*input2_change_handler*/ ctx[9]),
					listen(input3, "change", /*input3_change_handler*/ ctx[10]),
					listen(button0, "click", /*centerMap*/ ctx[5]),
					listen(button1, "click", /*click_handler_1*/ ctx[11]),
					listen(button2, "click", /*click_handler_2*/ ctx[12])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*show*/ 1) {
				input0.checked = /*show*/ ctx[0].blue;
			}

			if (dirty & /*show*/ 1) {
				input1.checked = /*show*/ ctx[0].orange;
			}

			if (dirty & /*show*/ 1) {
				input2.checked = /*show*/ ctx[0].points2km;
			}

			if (dirty & /*show*/ 1) {
				input3.checked = /*show*/ ctx[0].points20km;
			}

			if (dirty & /*activeTab*/ 2) {
				toggle_class(button1, "tab--active", /*activeTab*/ ctx[1] === '2km');
			}

			if (dirty & /*activeTab*/ 2) {
				toggle_class(button2, "tab--active", /*activeTab*/ ctx[1] === '20km');
			}

			if (dirty & /*focusPoint, activeTab, activePoints, COLOR_BLUE, COLOR_RED*/ 22) {
				each_value = ensure_array_like(/*activePoints*/ ctx[2]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value, each_1_lookup, div10, destroy_block, create_each_block, null, get_each_context);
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

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

const COLOR_BLUE = '#00aaff';
const COLOR_ORANGE = '#ff9900';
const COLOR_RED = '#ff0000';
const DEFAULT_ZOOM = 12;
const FOCUS_ZOOM = 15;

function pointIcon(id, color) {
	return L.divIcon({
		className: '',
		html: `<div style="width:22px;height:22px;border-radius:50%;background:${color};` + `border:2px solid #fff;box-shadow:0 0 3px rgba(0,0,0,.6);color:#fff;` + `font:bold 11px/18px system-ui,sans-serif;text-align:center;">${id}</div>`,
		iconSize: [22, 22],
		iconAnchor: [11, 11]
	});
}

function instance($$self, $$props, $$invalidate) {
	let activePoints;
	const { title } = config;

	let show = {
		blue: true,
		orange: true,
		points2km: true,
		points20km: true
	};

	let activeTab = '2km';

	const layers = {
		blue: new L.LayerGroup(),
		orange: new L.LayerGroup(),
		points2km: new L.LayerGroup(),
		points20km: new L.LayerGroup()
	};

	const markers = new Map();

	function buildRings() {
		for (const radius of RING_RADII_M) {
			const emphasis = EMPHASIS_RADII_M.includes(radius);
			const isBlue = radius <= 2000;
			const label = `Raio de ${formatRadius(radius)}`;

			const ring = new L.Polyline(circlePoints(CENTER, radius),
			{
					color: emphasis
					? COLOR_RED
					: isBlue ? COLOR_BLUE : COLOR_ORANGE,
					weight: emphasis ? 4 : 1.5,
					opacity: 1,
					interactive: true
				}).bindPopup(`<strong>${label}</strong>`);

			(isBlue ? layers.blue : layers.orange).addLayer(ring);
		}
	}

	function popupHtml(p, charta) {
		return `<strong>${p.id} - ${escapeHtml(p.name)}</strong><br>` + `Carta: ${charta}<br>` + `Altura: ${formatNumber(p.heightM)} m<br>` + `Distância: ${formatDistance(p.distanceM)}<br>` + `Azimute: ${escapeHtml(p.azimuth)}`;
	}

	function buildPoints(points, group) {
		const color = group === '2km' ? COLOR_BLUE : COLOR_RED;

		const charta = group === '2km'
		? 'Até 2 km (SBEG-001)'
		: 'Até 20 km (SBEG-002)';

		const layer = group === '2km' ? layers.points2km : layers.points20km;

		for (const p of points) {
			const marker = new L.Marker([p.lat, p.lng], { icon: pointIcon(p.id, color) }).bindTooltip(`${p.id} - ${escapeHtml(p.name)}`).bindPopup(popupHtml(p, charta));
			markers.set(`${group}-${p.id}`, marker);
			layer.addLayer(marker);
		}
	}

	function buildTower() {
		const tower = new L.CircleMarker(CENTER,
		{
				radius: 8,
				color: '#000000',
				weight: 2,
				fillColor: '#ffffff',
				fillOpacity: 1
			}).bindPopup('<strong>TORRE TWR (SBEG)</strong>');

		layers.blue.addLayer(tower);
	}

	function focusPoint(group, p) {
		if (group === '2km') $$invalidate(0, show.points2km = true, show); else $$invalidate(0, show.points20km = true, show);
		syncLayer(group === '2km' ? layers.points2km : layers.points20km, true);
		map.setView([p.lat, p.lng], group === '2km' ? FOCUS_ZOOM : DEFAULT_ZOOM);
		markers.get(`${group}-${p.id}`)?.openPopup();
	}

	function syncLayer(layer, visible) {
		if (visible && !map.hasLayer(layer)) {
			map.addLayer(layer);
		} else if (!visible && map.hasLayer(layer)) {
			map.removeLayer(layer);
		}
	}

	function centerMap() {
		map.setView(CENTER, DEFAULT_ZOOM);
	}

	onMount(() => {
		buildRings();
		buildTower();
		buildPoints(POINTS_2KM, '2km');
		buildPoints(POINTS_20KM, '20km');
		centerMap();
	});

	onDestroy(() => {
		Object.values(layers).forEach(layer => layer.remove());
		markers.clear();
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	function input0_change_handler() {
		show.blue = this.checked;
		$$invalidate(0, show);
	}

	function input1_change_handler() {
		show.orange = this.checked;
		$$invalidate(0, show);
	}

	function input2_change_handler() {
		show.points2km = this.checked;
		$$invalidate(0, show);
	}

	function input3_change_handler() {
		show.points20km = this.checked;
		$$invalidate(0, show);
	}

	const click_handler_1 = () => $$invalidate(1, activeTab = '2km');
	const click_handler_2 = () => $$invalidate(1, activeTab = '20km');
	const click_handler_3 = p => focusPoint(activeTab, p);

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*activeTab*/ 2) {
			$$invalidate(2, activePoints = activeTab === '2km' ? POINTS_2KM : POINTS_20KM);
		}

		if ($$self.$$.dirty & /*show*/ 1) {
			syncLayer(layers.blue, show.blue);
		}

		if ($$self.$$.dirty & /*show*/ 1) {
			syncLayer(layers.orange, show.orange);
		}

		if ($$self.$$.dirty & /*show*/ 1) {
			syncLayer(layers.points2km, show.points2km);
		}

		if ($$self.$$.dirty & /*show*/ 1) {
			syncLayer(layers.points20km, show.points20km);
		}
	};

	return [
		show,
		activeTab,
		activePoints,
		title,
		focusPoint,
		centerMap,
		click_handler,
		input0_change_handler,
		input1_change_handler,
		input2_change_handler,
		input3_change_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, {}, add_css);
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
