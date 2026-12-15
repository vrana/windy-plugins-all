const __pluginConfig =  {
  "name": "windy-plugin-sbys-visibilidade",
  "version": "3.0.0",
  "title": "SBYS - Carta de Visibilidade",
  "icon": "🛫",
  "description": "Cartas de visibilidade do Campo Fontenelle / Academia da Força Aérea (SBYS) - Pirassununga, com TMA e área de instrução",
  "author": "Andrew Lemos",
  "desktopUI": "rhpane",
  "mobileUI": "small",
  "repository": "https://github.com/andrewlemos/cartas-visibilidade-sbys",
  "routerPath": "/sbys-visibilidade",
  "private": false,
  "built": 1795403607805,
  "builtReadable": "2026-11-23T03:13:27.805Z",
  "screenshot": "screenshot.jpg"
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
    title: 'SBYS - Carta de Visibilidade'};

/**
 * Dados da Carta de Visibilidade de SBYS (Campo Fontenelle / Academia da Força Aérea - Pirassununga).
 * Embutidos no bundle para que o plugin funcione sem requisições externas.
 * Origem: planilha "Referencias_SBYS_planilha_transcricao.xlsx" (pontos calculados a partir
 * de distância + azimute verdadeiro a partir das torres T-27 e T-25) e
 * "Overlay Coordenadas TMA-YS.kml" (TMA e setores de instrução).
 */ /** Centro dos anéis — referência SBYS (KML Academia da Força Aérea). [lat, lng] */ const CENTER = [
    -21.9843,
    -47.3375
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
/**
 * Pontos de referência aeronáutica até 2 km.
 * Combina SBYS-003 (TWR T-27) e SBYS-001 (TWR T-25).
 */ const POINTS_2KM = [
    // SBYS-003 — TWR (T-27) Torre DTCEA
    {
        id: 1,
        name: "Canil",
        lat: -21.9796069,
        lng: -47.3360331,
        heightM: -19.28,
        distanceM: 663.37,
        azimuth: "21° 53' 06\"",
        chart: "SBYS-003"
    },
    {
        id: 2,
        name: "Caixa d'água (BINFA)",
        lat: -21.981146,
        lng: -47.334026,
        heightM: 6.6,
        distanceM: 635.47,
        azimuth: "45° 37' 30\"",
        chart: "SBYS-003"
    },
    {
        id: 3,
        name: "VHF",
        lat: -21.982378,
        lng: -47.3350338,
        heightM: 35.52,
        distanceM: 466.07,
        azimuth: "48° 43' 43\"",
        chart: "SBYS-003"
    },
    {
        id: 4,
        name: "Grupo de pinheiros antes do canavial",
        lat: -21.9866974,
        lng: -47.3314584,
        heightM: -14.65,
        distanceM: 739.43,
        azimuth: "103° 31' 14\"",
        chart: "SBYS-003"
    },
    {
        id: 5,
        name: "Prédio do CCAER",
        lat: -21.9903613,
        lng: -47.3321842,
        heightM: -9.86,
        distanceM: 866.94,
        azimuth: "132° 01' 01\"",
        chart: "SBYS-003"
    },
    {
        id: 6,
        name: "Portão sul",
        lat: -21.9947957,
        lng: -47.3368866,
        heightM: -18.17,
        distanceM: 1085.1,
        azimuth: "171° 33' 41\"",
        chart: "SBYS-003"
    },
    {
        id: 7,
        name: "Grupo de pinheiros",
        lat: -21.9868647,
        lng: -47.3537404,
        heightM: 16.78,
        distanceM: 1590.09,
        azimuth: "263° 04' 53\"",
        chart: "SBYS-003"
    },
    {
        id: 8,
        name: "DVOR",
        lat: -21.9841561,
        lng: -47.3440798,
        heightM: -17.44,
        distanceM: 592.68,
        azimuth: "280° 40' 03\"",
        chart: "SBYS-003"
    },
    {
        id: 9,
        name: "Grupo de pinheiros",
        lat: -21.9742384,
        lng: -47.3463551,
        heightM: 4.31,
        distanceM: 1462.12,
        azimuth: "326° 01' 27\"",
        chart: "SBYS-003"
    },
    {
        id: 10,
        name: "Hangarete",
        lat: -21.9808179,
        lng: -47.3395155,
        heightM: -14.74,
        distanceM: 493.73,
        azimuth: "346° 54' 39\"",
        chart: "SBYS-003"
    },
    {
        id: 11,
        name: "DME - Localizer",
        lat: -21.9733062,
        lng: -47.3406109,
        heightM: -20.56,
        distanceM: 1335.22,
        azimuth: "350° 18' 30\"",
        chart: "SBYS-003"
    },
    // SBYS-001 — TWR (T-25) Torre Academia
    {
        id: 12,
        name: "Estande de tiro",
        lat: -21.9806661,
        lng: -47.3283987,
        heightM: -16,
        distanceM: 521.19,
        azimuth: "13° 24' 01\"",
        chart: "SBYS-001"
    },
    {
        id: 13,
        name: "Árvore próxima THR 20L",
        lat: -21.9749485,
        lng: -47.3261804,
        heightM: 2.37,
        distanceM: 1195.03,
        azimuth: "17° 00' 27\"",
        chart: "SBYS-001"
    },
    {
        id: 14,
        name: "Árvore na estrada de terra",
        lat: -21.9865698,
        lng: -47.3226076,
        heightM: -15.28,
        distanceM: 733.29,
        azimuth: "101° 45' 45\"",
        chart: "SBYS-001"
    },
    {
        id: 15,
        name: "Grupo de árvores no CCAER",
        lat: -21.9919186,
        lng: -47.3307437,
        heightM: 23.77,
        distanceM: 754,
        azimuth: "189° 14' 05\"",
        chart: "SBYS-001"
    },
    {
        id: 16,
        name: "Alojamento",
        lat: -21.989447,
        lng: -47.33046,
        heightM: -6.27,
        distanceM: 478.28,
        azimuth: "191° 03' 33\"",
        chart: "SBYS-001"
    }
];
/**
 * Pontos de referência aeronáutica até 20 km.
 * Combina SBYS-004 (TWR T-27) e SBYS-001 (TWR T-25).
 */ const POINTS_20KM = [
    // SBYS-004 — TWR (T-27) Torre DTCEA
    {
        id: 1,
        name: "Árvore no morro",
        lat: -21.9519937,
        lng: -47.3381923,
        heightM: 40.36,
        distanceM: 3686.09,
        azimuth: "00° 22' 58\"",
        chart: "SBYS-004"
    },
    {
        id: 2,
        name: "Grupo de árvores após o canavial",
        lat: -21.9899721,
        lng: -47.3177993,
        heightM: -12.85,
        distanceM: 2194.01,
        azimuth: "104° 10' 16\"",
        chart: "SBYS-004"
    },
    {
        id: 3,
        name: "Silo próximo à árvore",
        lat: -22.0076855,
        lng: -47.2498371,
        heightM: 48.14,
        distanceM: 9471.8,
        azimuth: "105° 21' 44\"",
        chart: "SBYS-004"
    },
    {
        id: 4,
        name: "Grupo de árvores",
        lat: -22.0284022,
        lng: -47.3263857,
        heightM: 14.72,
        distanceM: 4967.93,
        azimuth: "165° 31' 37\"",
        chart: "SBYS-004"
    },
    {
        id: 5,
        name: "Rotatória",
        lat: -22.0054309,
        lng: -47.3363915,
        heightM: -17.09,
        distanceM: 2265.71,
        azimuth: "174° 40' 30\"",
        chart: "SBYS-004"
    },
    {
        id: 6,
        name: "Silo",
        lat: -22.0282866,
        lng: -47.3539226,
        heightM: 38.57,
        distanceM: 5056.22,
        azimuth: "198° 24' 36\"",
        chart: "SBYS-004"
    },
    {
        id: 7,
        name: "Caixa d'água da SAEP (saída de Pirassununga)",
        lat: -22.0311216,
        lng: -47.4195376,
        heightM: 95.15,
        distanceM: 9800.64,
        azimuth: "238° 32' 28\"",
        chart: "SBYS-004"
    },
    {
        id: 8,
        name: "Castelo d'água da Vila dos SGT",
        lat: -21.9902243,
        lng: -47.3621496,
        heightM: 16.96,
        distanceM: 2509.97,
        azimuth: "256° 59' 09\"",
        chart: "SBYS-004"
    },
    {
        id: 9,
        name: "Prédio na cidade",
        lat: -21.9956337,
        lng: -47.4251081,
        heightM: 72.17,
        distanceM: 9012.66,
        azimuth: "262° 32' 49\"",
        chart: "SBYS-004"
    },
    {
        id: 10,
        name: "Caixa d'água azul e branca",
        lat: -21.9542646,
        lng: -47.380164,
        heightM: 10.68,
        distanceM: 5505.37,
        azimuth: "308° 34' 35\"",
        chart: "SBYS-004"
    },
    {
        id: 11,
        name: "Antena de celular bairro Santa Fé",
        lat: -21.9436795,
        lng: -47.3663494,
        heightM: 19.92,
        distanceM: 5435.6,
        azimuth: "328° 00' 43\"",
        chart: "SBYS-004"
    },
    {
        id: 12,
        name: "Castelo d'água da Vila dos Oficiais",
        lat: -21.9404537,
        lng: -47.3674814,
        heightM: -10.18,
        distanceM: 5802.4,
        azimuth: "328° 54' 35\"",
        chart: "SBYS-004"
    },
    {
        id: 13,
        name: "Morro",
        lat: -21.887617,
        lng: -47.3640424,
        heightM: 87.64,
        distanceM: 11161.49,
        azimuth: "346° 18' 17\"",
        chart: "SBYS-004"
    },
    // SBYS-001 — TWR (T-25) Torre Academia
    {
        id: 14,
        name: "Início do morro do Justo",
        lat: -21.9558099,
        lng: -47.3245022,
        heightM: 11.18,
        distanceM: 3312.37,
        azimuth: "09° 04' 43\"",
        chart: "SBYS-001"
    },
    {
        id: 15,
        name: "Araucárias no morro a nordeste",
        lat: -21.8775196,
        lng: -47.292706,
        heightM: 163.18,
        distanceM: 12565.51,
        azimuth: "17° 37' 17\"",
        chart: "SBYS-001"
    },
    {
        id: 16,
        name: "Silo próximo à árvore",
        lat: -22.0076859,
        lng: -47.2498538,
        heightM: 55.89,
        distanceM: 8589.89,
        azimuth: "106° 55' 03\"",
        chart: "SBYS-001"
    },
    {
        id: 17,
        name: "Antena",
        lat: -22.0085564,
        lng: -47.3126171,
        heightM: 21.48,
        distanceM: 3128.14,
        azimuth: "146° 02' 00\"",
        chart: "SBYS-001"
    },
    {
        id: 18,
        name: "Silo com duas torres",
        lat: -22.0177028,
        lng: -47.3177817,
        heightM: 14.72,
        distanceM: 3810.32,
        azimuth: "161° 24' 07\"",
        chart: "SBYS-001"
    },
    {
        id: 19,
        name: "Torre e cabos de um silo",
        lat: -22.0226684,
        lng: -47.3231405,
        heightM: 13.53,
        distanceM: 4215.88,
        azimuth: "170° 57' 18\"",
        chart: "SBYS-001"
    },
    {
        id: 20,
        name: "Morro do Justo",
        lat: -21.9520276,
        lng: -47.3351563,
        heightM: 47.51,
        distanceM: 3736.13,
        azimuth: "351° 07' 46\"",
        chart: "SBYS-001"
    }
];
/** Terminal SBYS (TMA-YS) — polígono externo. Coordenadas [lat, lng]. */ const POLY_TMA_YS = [
    [
        -23.0755,
        -47.727833
    ],
    [
        -22.999667,
        -47.924333
    ],
    [
        -22.930333,
        -48.174833
    ],
    [
        -22.7225,
        -48.8725
    ],
    [
        -22.509667,
        -48.651
    ],
    [
        -22.245833,
        -48.549167
    ],
    [
        -22.087,
        -48.655833
    ],
    [
        -21.665833,
        -49.731833
    ],
    [
        -20.591833,
        -48.595
    ],
    [
        -20.542667,
        -47.859333
    ],
    [
        -20.589667,
        -47.3885
    ],
    [
        -20.9625,
        -47.018167
    ],
    [
        -21.738333,
        -46.816333
    ],
    [
        -22.004833,
        -46.7495
    ],
    [
        -22.200667,
        -46.744833
    ],
    [
        -22.459833,
        -46.9715
    ],
    [
        -22.696,
        -47.563667
    ],
    [
        -23.075667,
        -47.733167
    ]
];
/** Setores da Área de Instrução SBYS. Cada entrada: nome + anel de [lat, lng]. */ const INSTRUCTION_SECTORS = [
    {
        name: "CAPRICÓRNIO",
        coords: [
            [
                -22.0375,
                -47.43316667
            ],
            [
                -22.1785,
                -47.39716667
            ],
            [
                -22.36816667,
                -47.391
            ],
            [
                -22.58316667,
                -47.51666667
            ],
            [
                -22.28316667,
                -48.11666667
            ],
            [
                -22.25266667,
                -47.81933333
            ],
            [
                -22.12766667,
                -47.66666667
            ],
            [
                -22.0375,
                -47.43316667
            ]
        ]
    },
    {
        name: "AQUARIUS",
        coords: [
            [
                -22.0375,
                -47.43316667
            ],
            [
                -22.12766667,
                -47.66666667
            ],
            [
                -22.25266667,
                -47.81933333
            ],
            [
                -22.28316667,
                -48.11666667
            ],
            [
                -21.6,
                -48.36666667
            ],
            [
                -21.79716667,
                -48.1735
            ],
            [
                -21.90683333,
                -47.6235
            ],
            [
                -21.85266667,
                -47.47316667
            ],
            [
                -22.0375,
                -47.43316667
            ]
        ]
    },
    {
        name: "PEIXES",
        coords: [
            [
                -21.74133333,
                -47.57883333
            ],
            [
                -21.85266667,
                -47.47316667
            ],
            [
                -21.90683333,
                -47.6235
            ],
            [
                -21.79716667,
                -48.1735
            ],
            [
                -21.6,
                -48.36666667
            ],
            [
                -21.32933333,
                -47.7285
            ],
            [
                -21.3905,
                -47.69716667
            ],
            [
                -21.4255,
                -47.653
            ],
            [
                -21.47433333,
                -47.63933333
            ],
            [
                -21.64216667,
                -47.61216667
            ],
            [
                -21.74133333,
                -47.57883333
            ]
        ]
    },
    {
        name: "TAURUS",
        coords: [
            [
                -21.32933333,
                -47.7285
            ],
            [
                -21.26666667,
                -47.3
            ],
            [
                -21.46666667,
                -47.01666667
            ],
            [
                -21.49166667,
                -47.37216667
            ],
            [
                -21.7125,
                -47.46666667
            ],
            [
                -21.85266667,
                -47.47316667
            ],
            [
                -21.74133333,
                -47.57883333
            ],
            [
                -21.64216667,
                -47.61216667
            ],
            [
                -21.47433333,
                -47.63933333
            ],
            [
                -21.4255,
                -47.653
            ],
            [
                -21.3905,
                -47.69716667
            ],
            [
                -21.32933333,
                -47.7285
            ]
        ]
    },
    {
        name: "LIBRA",
        coords: [
            [
                -21.49166667,
                -47.37216667
            ],
            [
                -21.46666667,
                -47.01666667
            ],
            [
                -21.71666667,
                -46.81666667
            ],
            [
                -21.77066667,
                -47.04816667
            ],
            [
                -21.82766667,
                -47.25
            ],
            [
                -22.00683333,
                -47.31383333
            ],
            [
                -22.33316667,
                -47.1735
            ],
            [
                -22.36666667,
                -46.96666667
            ],
            [
                -22.58316667,
                -47.51666667
            ],
            [
                -22.36816667,
                -47.391
            ],
            [
                -22.1785,
                -47.39716667
            ],
            [
                -22.0375,
                -47.43316667
            ],
            [
                -21.85266667,
                -47.47316667
            ],
            [
                -21.7125,
                -47.46666667
            ],
            [
                -21.49166667,
                -47.37216667
            ]
        ]
    },
    {
        name: "VIRGEM",
        coords: [
            [
                -21.82766667,
                -47.25
            ],
            [
                -21.77066667,
                -47.04816667
            ],
            [
                -21.71666667,
                -46.81666667
            ],
            [
                -21.96666667,
                -46.78316667
            ],
            [
                -22.05816667,
                -46.98316667
            ],
            [
                -22.00683333,
                -47.31383333
            ],
            [
                -21.82766667,
                -47.25
            ]
        ]
    },
    {
        name: "GÊMEOS",
        coords: [
            [
                -21.96666667,
                -46.78316667
            ],
            [
                -22.36666667,
                -46.96666667
            ],
            [
                -22.33316667,
                -47.1735
            ],
            [
                -22.00683333,
                -47.31383333
            ],
            [
                -22.05816667,
                -46.98316667
            ],
            [
                -21.96666667,
                -46.78316667
            ]
        ]
    },
    {
        name: "CENTRAL",
        coords: [
            [
                -21.49166667,
                -47.37216667
            ],
            [
                -21.70816667,
                -47.2735
            ],
            [
                -21.82766667,
                -47.25
            ],
            [
                -22.00683333,
                -47.31383333
            ],
            [
                -22.33316667,
                -47.1735
            ],
            [
                -22.36666667,
                -46.96666667
            ],
            [
                -22.58316667,
                -47.51666667
            ],
            [
                -22.36816667,
                -47.391
            ],
            [
                -22.1785,
                -47.39716667
            ],
            [
                -22.0375,
                -47.43316667
            ],
            [
                -21.85266667,
                -47.47316667
            ],
            [
                -21.7125,
                -47.46666667
            ],
            [
                -21.49166667,
                -47.37216667
            ]
        ]
    },
    {
        name: "SAGITÁRIO",
        coords: [
            [
                -21.74366667,
                -47.2665
            ],
            [
                -21.74066764,
                -47.2800344
            ],
            [
                -21.73831917,
                -47.29371671
            ],
            [
                -21.73662748,
                -47.30751074
            ],
            [
                -21.73559704,
                -47.32138005
            ],
            [
                -21.73523055,
                -47.33528799
            ],
            [
                -21.735529,
                -47.34919782
            ],
            [
                -21.7364916,
                -47.36307277
            ],
            [
                -21.7381158,
                -47.37687619
            ],
            [
                -21.74039731,
                -47.39057159
            ],
            [
                -21.74333009,
                -47.40412278
            ],
            [
                -21.74690641,
                -47.41749394
            ],
            [
                -21.75111681,
                -47.43064971
            ],
            [
                -21.75595015,
                -47.44355531
            ],
            [
                -21.76139367,
                -47.45617659
            ],
            [
                -21.76743297,
                -47.46848016
            ],
            [
                -21.76816667,
                -47.46916667
            ],
            [
                -21.7125,
                -47.46666667
            ],
            [
                -21.49166667,
                -47.37216667
            ],
            [
                -21.70816667,
                -47.2735
            ],
            [
                -21.74366667,
                -47.2665
            ]
        ]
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
	append_styles(target, "svelte-1x0rkhj", ".sbys.svelte-1x0rkhj.svelte-1x0rkhj{--line:rgba(128, 128, 128, 0.28);--fill:rgba(128, 128, 128, 0.12);--fill-hover:rgba(128, 128, 128, 0.22);--accent:#2f8cff;font-size:13px;line-height:1.4;color:inherit;padding-bottom:8px}.sbys.svelte-1x0rkhj button.svelte-1x0rkhj{font-family:inherit;color:inherit}.hero.svelte-1x0rkhj.svelte-1x0rkhj{display:flex;align-items:center;gap:12px;margin-bottom:12px}.hero__icon.svelte-1x0rkhj.svelte-1x0rkhj{flex:none;width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg, #2f8cff, #1459c7);display:flex;align-items:center;justify-content:center;font-size:22px}.hero__title.svelte-1x0rkhj.svelte-1x0rkhj{font-size:17px;font-weight:700;line-height:1.2}.hero__subtitle.svelte-1x0rkhj.svelte-1x0rkhj{font-size:12px;opacity:0.7;margin-top:2px}.intro.svelte-1x0rkhj.svelte-1x0rkhj{margin:0 0 16px;font-size:12.5px;opacity:0.8}.section-label.svelte-1x0rkhj.svelte-1x0rkhj{font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;opacity:0.6;margin:0 0 6px}.card.svelte-1x0rkhj.svelte-1x0rkhj{border:1px solid var(--line);border-radius:10px;margin-bottom:12px;overflow:hidden}.row.svelte-1x0rkhj.svelte-1x0rkhj{display:flex;align-items:center;gap:10px;padding:9px 12px;cursor:pointer}.row.svelte-1x0rkhj+.row.svelte-1x0rkhj{border-top:1px solid var(--line)}.row.svelte-1x0rkhj.svelte-1x0rkhj:hover{background:var(--fill)}.row__mark.svelte-1x0rkhj.svelte-1x0rkhj{flex:none;width:20px;height:4px;border-radius:2px}.row__mark--dot.svelte-1x0rkhj.svelte-1x0rkhj{width:12px;height:12px;border-radius:50%}.row__text.svelte-1x0rkhj.svelte-1x0rkhj{flex:1;min-width:0;display:flex;flex-direction:column}.row__title.svelte-1x0rkhj.svelte-1x0rkhj{font-weight:600}.row__sub.svelte-1x0rkhj.svelte-1x0rkhj{font-size:11.5px;opacity:0.6}.switch.svelte-1x0rkhj.svelte-1x0rkhj{appearance:none;-webkit-appearance:none;flex:none;position:relative;width:36px;height:20px;margin:0;border-radius:10px;background:rgba(128, 128, 128, 0.45);cursor:pointer;transition:background 0.15s}.switch.svelte-1x0rkhj.svelte-1x0rkhj::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform 0.15s}.switch.svelte-1x0rkhj.svelte-1x0rkhj:checked{background:var(--accent)}.switch.svelte-1x0rkhj.svelte-1x0rkhj:checked::after{transform:translateX(16px)}.btn.svelte-1x0rkhj.svelte-1x0rkhj{display:block;width:100%;padding:9px 12px;margin-bottom:18px;border:0;border-radius:8px;background:var(--accent);color:#fff !important;font-size:13px;font-weight:600;cursor:pointer}.btn.svelte-1x0rkhj.svelte-1x0rkhj:hover{filter:brightness(1.1)}.tabs.svelte-1x0rkhj.svelte-1x0rkhj{display:flex;padding:3px;gap:3px;border-radius:9px;background:var(--fill);margin-bottom:8px}.tab.svelte-1x0rkhj.svelte-1x0rkhj{flex:1;padding:6px 8px;border:0;border-radius:7px;background:transparent;font-size:12.5px;font-weight:600;cursor:pointer;opacity:0.7}.tab--active.svelte-1x0rkhj.svelte-1x0rkhj{background:var(--accent);color:#fff !important;opacity:1}.tab__count.svelte-1x0rkhj.svelte-1x0rkhj{display:inline-block;min-width:18px;margin-left:4px;padding:0 5px;border-radius:9px;background:rgba(128, 128, 128, 0.3);font-size:11px}.tab--active.svelte-1x0rkhj .tab__count.svelte-1x0rkhj{background:rgba(255, 255, 255, 0.3)}.list.svelte-1x0rkhj.svelte-1x0rkhj{max-height:250px;overflow-y:auto;border:1px solid var(--line);border-radius:10px}.item.svelte-1x0rkhj.svelte-1x0rkhj{display:flex;align-items:center;gap:10px;width:100%;padding:7px 10px;border:0;background:transparent;text-align:left;cursor:pointer}.item.svelte-1x0rkhj+.item.svelte-1x0rkhj{border-top:1px solid var(--line)}.item.svelte-1x0rkhj.svelte-1x0rkhj:hover{background:var(--fill-hover)}.item__badge.svelte-1x0rkhj.svelte-1x0rkhj{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;color:#fff}.item__text.svelte-1x0rkhj.svelte-1x0rkhj{display:flex;flex-direction:column;min-width:0}.item__name.svelte-1x0rkhj.svelte-1x0rkhj{font-weight:600;font-size:12.5px}.item__meta.svelte-1x0rkhj.svelte-1x0rkhj{font-size:11.5px;opacity:0.6}.footer.svelte-1x0rkhj.svelte-1x0rkhj{margin-top:12px;font-size:11px;opacity:0.55;text-align:center}.footer__author.svelte-1x0rkhj.svelte-1x0rkhj{margin-top:4px;font-weight:600}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[25] = list[i];
	return child_ctx;
}

// (101:8) {#each activePoints as p (activeTab + p.id)}
function create_each_block(key_1, ctx) {
	let button;
	let span0;
	let t0_value = /*p*/ ctx[25].id + "";
	let t0;
	let t1;
	let span3;
	let span1;
	let t2_value = /*p*/ ctx[25].name + "";
	let t2;
	let t3;
	let span2;
	let t4_value = /*p*/ ctx[25].chart + "";
	let t4;
	let t5;
	let t6_value = formatDistance(/*p*/ ctx[25].distanceM) + "";
	let t6;
	let t7;
	let t8_value = /*p*/ ctx[25].azimuth + "";
	let t8;
	let t9;
	let mounted;
	let dispose;

	function click_handler_3() {
		return /*click_handler_3*/ ctx[15](/*p*/ ctx[25]);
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
			t7 = text(" · ");
			t8 = text(t8_value);
			t9 = space();
			attr(span0, "class", "item__badge svelte-1x0rkhj");
			set_style(span0, "background", /*activeTab*/ ctx[1] === '2km' ? COLOR_BLUE : COLOR_RED);
			attr(span1, "class", "item__name svelte-1x0rkhj");
			attr(span2, "class", "item__meta svelte-1x0rkhj");
			attr(span3, "class", "item__text svelte-1x0rkhj");
			attr(button, "type", "button");
			attr(button, "class", "item svelte-1x0rkhj");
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
			append(span2, t7);
			append(span2, t8);
			append(button, t9);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_3);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*activePoints*/ 4 && t0_value !== (t0_value = /*p*/ ctx[25].id + "")) set_data(t0, t0_value);

			if (dirty & /*activeTab*/ 2) {
				set_style(span0, "background", /*activeTab*/ ctx[1] === '2km' ? COLOR_BLUE : COLOR_RED);
			}

			if (dirty & /*activePoints*/ 4 && t2_value !== (t2_value = /*p*/ ctx[25].name + "")) set_data(t2, t2_value);
			if (dirty & /*activePoints*/ 4 && t4_value !== (t4_value = /*p*/ ctx[25].chart + "")) set_data(t4, t4_value);
			if (dirty & /*activePoints*/ 4 && t6_value !== (t6_value = formatDistance(/*p*/ ctx[25].distanceM) + "")) set_data(t6, t6_value);
			if (dirty & /*activePoints*/ 4 && t8_value !== (t8_value = /*p*/ ctx[25].azimuth + "")) set_data(t8, t8_value);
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
	let label4;
	let span16;
	let t44;
	let span19;
	let t48;
	let input4;
	let t49;
	let label5;
	let span20;
	let t50;
	let span23;
	let span21;
	let t52;
	let span22;
	let t55;
	let input5;
	let t56;
	let button0;
	let t58;
	let div8;
	let t60;
	let div9;
	let button1;
	let t61;
	let span24;
	let t63;
	let button2;
	let t64;
	let span25;
	let t66;
	let div10;
	let each_blocks = [];
	let each_1_lookup = new Map_1();
	let t67;
	let footer;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(/*activePoints*/ ctx[2]);
	const get_key = ctx => /*activeTab*/ ctx[1] + /*p*/ ctx[25].id;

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
			header.innerHTML = `<div class="hero__icon svelte-1x0rkhj">🛫</div> <div class="hero__text"><div class="hero__title svelte-1x0rkhj">Campo Fontenelle</div> <div class="hero__subtitle svelte-1x0rkhj">SBYS · Academia da Força Aérea · Pirassununga (SP)</div></div>`;
			t9 = space();
			p_1 = element("p");

			p_1.textContent = `Anéis de distância de 200 m a 20 km a partir da referência SBYS, ${POINTS_2KM.length + POINTS_20KM.length}
        pontos de referência aeronáutica, Terminal (TMA-YS) e setores da Área de Instrução.
        Toque em um ponto para ver altura, distância e azimute.`;

			t13 = space();
			div6 = element("div");
			div6.textContent = "Camadas";
			t15 = space();
			div7 = element("div");
			label0 = element("label");
			span0 = element("span");
			t16 = space();
			span3 = element("span");
			span3.innerHTML = `<span class="row__title svelte-1x0rkhj">Anéis de 200 m a 2 km</span> <span class="row__sub svelte-1x0rkhj">Visibilidade próxima</span>`;
			t20 = space();
			input0 = element("input");
			t21 = space();
			label1 = element("label");
			span4 = element("span");
			t22 = space();
			span7 = element("span");
			span7.innerHTML = `<span class="row__title svelte-1x0rkhj">Anéis de 4 km a 20 km</span> <span class="row__sub svelte-1x0rkhj">8 km e 16 km em vermelho</span>`;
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
			span10.textContent = `SBYS-003 / SBYS-001 · ${POINTS_2KM.length} pontos`;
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
			span14.textContent = `SBYS-004 / SBYS-001 · ${POINTS_20KM.length} pontos`;
			t42 = space();
			input3 = element("input");
			t43 = space();
			label4 = element("label");
			span16 = element("span");
			t44 = space();
			span19 = element("span");
			span19.innerHTML = `<span class="row__title svelte-1x0rkhj">Terminal SBYS (TMA-YS)</span> <span class="row__sub svelte-1x0rkhj">Circunscrição externa</span>`;
			t48 = space();
			input4 = element("input");
			t49 = space();
			label5 = element("label");
			span20 = element("span");
			t50 = space();
			span23 = element("span");
			span21 = element("span");
			span21.textContent = "Área de Instrução";
			t52 = space();
			span22 = element("span");
			span22.textContent = `${INSTRUCTION_SECTORS.length} setores (Capricórnio, Aquarius…)`;
			t55 = space();
			input5 = element("input");
			t56 = space();
			button0 = element("button");
			button0.textContent = "◎ Centralizar em SBYS";
			t58 = space();
			div8 = element("div");
			div8.textContent = "Pontos de referência";
			t60 = space();
			div9 = element("div");
			button1 = element("button");
			t61 = text("Até 2 km ");
			span24 = element("span");
			span24.textContent = `${POINTS_2KM.length}`;
			t63 = space();
			button2 = element("button");
			t64 = text("Até 20 km ");
			span25 = element("span");
			span25.textContent = `${POINTS_20KM.length}`;
			t66 = space();
			div10 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t67 = space();
			footer = element("footer");
			footer.innerHTML = `<div>Centro: 21,9843°S / 47,3375°W · Elev. AD 602,39 m · Decl. mag. 21°37&#39;W (2021)</div> <div class="footer__author svelte-1x0rkhj">Desenvolvido por Andrew Lemos</div>`;
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(header, "class", "hero svelte-1x0rkhj");
			attr(p_1, "class", "intro svelte-1x0rkhj");
			attr(div6, "class", "section-label svelte-1x0rkhj");
			attr(span0, "class", "row__mark svelte-1x0rkhj");
			set_style(span0, "background", COLOR_BLUE);
			attr(span3, "class", "row__text svelte-1x0rkhj");
			attr(input0, "class", "switch svelte-1x0rkhj");
			attr(input0, "type", "checkbox");
			attr(label0, "class", "row svelte-1x0rkhj");
			attr(span4, "class", "row__mark svelte-1x0rkhj");
			set_style(span4, "background", COLOR_ORANGE);
			attr(span7, "class", "row__text svelte-1x0rkhj");
			attr(input1, "class", "switch svelte-1x0rkhj");
			attr(input1, "type", "checkbox");
			attr(label1, "class", "row svelte-1x0rkhj");
			attr(span8, "class", "row__mark row__mark--dot svelte-1x0rkhj");
			set_style(span8, "background", COLOR_BLUE);
			attr(span9, "class", "row__title svelte-1x0rkhj");
			attr(span10, "class", "row__sub svelte-1x0rkhj");
			attr(span11, "class", "row__text svelte-1x0rkhj");
			attr(input2, "class", "switch svelte-1x0rkhj");
			attr(input2, "type", "checkbox");
			attr(label2, "class", "row svelte-1x0rkhj");
			attr(span12, "class", "row__mark row__mark--dot svelte-1x0rkhj");
			set_style(span12, "background", COLOR_RED);
			attr(span13, "class", "row__title svelte-1x0rkhj");
			attr(span14, "class", "row__sub svelte-1x0rkhj");
			attr(span15, "class", "row__text svelte-1x0rkhj");
			attr(input3, "class", "switch svelte-1x0rkhj");
			attr(input3, "type", "checkbox");
			attr(label3, "class", "row svelte-1x0rkhj");
			attr(span16, "class", "row__mark svelte-1x0rkhj");
			set_style(span16, "background", COLOR_TMA);
			attr(span19, "class", "row__text svelte-1x0rkhj");
			attr(input4, "class", "switch svelte-1x0rkhj");
			attr(input4, "type", "checkbox");
			attr(label4, "class", "row svelte-1x0rkhj");
			attr(span20, "class", "row__mark svelte-1x0rkhj");
			set_style(span20, "background", COLOR_INSTR);
			attr(span21, "class", "row__title svelte-1x0rkhj");
			attr(span22, "class", "row__sub svelte-1x0rkhj");
			attr(span23, "class", "row__text svelte-1x0rkhj");
			attr(input5, "class", "switch svelte-1x0rkhj");
			attr(input5, "type", "checkbox");
			attr(label5, "class", "row svelte-1x0rkhj");
			attr(div7, "class", "card svelte-1x0rkhj");
			attr(button0, "type", "button");
			attr(button0, "class", "btn svelte-1x0rkhj");
			attr(div8, "class", "section-label svelte-1x0rkhj");
			attr(span24, "class", "tab__count svelte-1x0rkhj");
			attr(button1, "type", "button");
			attr(button1, "class", "tab svelte-1x0rkhj");
			toggle_class(button1, "tab--active", /*activeTab*/ ctx[1] === '2km');
			attr(span25, "class", "tab__count svelte-1x0rkhj");
			attr(button2, "type", "button");
			attr(button2, "class", "tab svelte-1x0rkhj");
			toggle_class(button2, "tab--active", /*activeTab*/ ctx[1] === '20km');
			attr(div9, "class", "tabs svelte-1x0rkhj");
			attr(div10, "class", "list svelte-1x0rkhj");
			attr(footer, "class", "footer svelte-1x0rkhj");
			attr(section, "class", "plugin__content sbys svelte-1x0rkhj");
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
			append(div7, t43);
			append(div7, label4);
			append(label4, span16);
			append(label4, t44);
			append(label4, span19);
			append(label4, t48);
			append(label4, input4);
			input4.checked = /*show*/ ctx[0].tma;
			append(div7, t49);
			append(div7, label5);
			append(label5, span20);
			append(label5, t50);
			append(label5, span23);
			append(span23, span21);
			append(span23, t52);
			append(span23, span22);
			append(label5, t55);
			append(label5, input5);
			input5.checked = /*show*/ ctx[0].instruction;
			append(section, t56);
			append(section, button0);
			append(section, t58);
			append(section, div8);
			append(section, t60);
			append(section, div9);
			append(div9, button1);
			append(button1, t61);
			append(button1, span24);
			append(div9, t63);
			append(div9, button2);
			append(button2, t64);
			append(button2, span25);
			append(section, t66);
			append(section, div10);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div10, null);
				}
			}

			append(section, t67);
			append(section, footer);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[6]),
					listen(input0, "change", /*input0_change_handler*/ ctx[7]),
					listen(input1, "change", /*input1_change_handler*/ ctx[8]),
					listen(input2, "change", /*input2_change_handler*/ ctx[9]),
					listen(input3, "change", /*input3_change_handler*/ ctx[10]),
					listen(input4, "change", /*input4_change_handler*/ ctx[11]),
					listen(input5, "change", /*input5_change_handler*/ ctx[12]),
					listen(button0, "click", /*centerMap*/ ctx[5]),
					listen(button1, "click", /*click_handler_1*/ ctx[13]),
					listen(button2, "click", /*click_handler_2*/ ctx[14])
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

			if (dirty & /*show*/ 1) {
				input4.checked = /*show*/ ctx[0].tma;
			}

			if (dirty & /*show*/ 1) {
				input5.checked = /*show*/ ctx[0].instruction;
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
const COLOR_TMA = '#c000ff';
const COLOR_INSTR = '#00e676';
const DEFAULT_ZOOM = 11;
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
		points20km: true,
		tma: true,
		instruction: true
	};

	let activeTab = '2km';

	const layers = {
		blue: new L.LayerGroup(),
		orange: new L.LayerGroup(),
		points2km: new L.LayerGroup(),
		points20km: new L.LayerGroup(),
		tma: new L.LayerGroup(),
		instruction: new L.LayerGroup()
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

	function popupHtml(p) {
		return `<strong>${p.id} — ${escapeHtml(p.name)}</strong><br>` + `Carta: ${escapeHtml(p.chart)}<br>` + `Altura / desnível: ${formatNumber(p.heightM)} m<br>` + `Distância: ${formatDistance(p.distanceM)}<br>` + `Azimute verdadeiro: ${escapeHtml(p.azimuth)}`;
	}

	function buildPoints(points, group) {
		const color = group === '2km' ? COLOR_BLUE : COLOR_RED;
		const layer = group === '2km' ? layers.points2km : layers.points20km;

		for (const p of points) {
			const marker = new L.Marker([p.lat, p.lng], { icon: pointIcon(p.id, color) }).bindTooltip(`${p.id} — ${escapeHtml(p.name)}`).bindPopup(popupHtml(p));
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
			}).bindPopup('<strong>SBYS — Campo Fontenelle</strong><br>Academia da Força Aérea<br>Referência dos anéis de visibilidade');

		layers.blue.addLayer(tower);
	}

	function buildTma() {
		const poly = new L.Polyline(POLY_TMA_YS,
		{
				color: COLOR_TMA,
				weight: 4,
				opacity: 1,
				dashArray: '12 8',
				interactive: true
			}).bindPopup('<strong>Terminal SBYS (TMA-YS)</strong><br>Circunscrição externa');

		layers.tma.addLayer(poly);
	}

	function buildInstruction() {
		for (const sector of INSTRUCTION_SECTORS) {
			const poly = new L.Polyline(sector.coords,
			{
					color: COLOR_INSTR,
					weight: 3,
					opacity: 1,
					interactive: true
				}).bindPopup(`<strong>Área de Instrução</strong><br>Setor ${escapeHtml(sector.name)}`);

			layers.instruction.addLayer(poly);
		}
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
		buildTma();
		buildInstruction();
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

	function input4_change_handler() {
		show.tma = this.checked;
		$$invalidate(0, show);
	}

	function input5_change_handler() {
		show.instruction = this.checked;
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

		if ($$self.$$.dirty & /*show*/ 1) {
			syncLayer(layers.tma, show.tma);
		}

		if ($$self.$$.dirty & /*show*/ 1) {
			syncLayer(layers.instruction, show.instruction);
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
		input4_change_handler,
		input5_change_handler,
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
