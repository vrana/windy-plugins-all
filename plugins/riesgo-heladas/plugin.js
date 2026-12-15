const __pluginConfig =  {
  "name": "windy-plugin-riesgo-heladas",
  "version": "1.1.0",
  "icon": "❄️",
  "title": "Riesgo de Heladas",
  "description": "Estima el riesgo de heladas para la próxima noche combinando temperatura a 2 m, punto de rocío, nubosidad, viento y humedad relativa. Pensado para agricultura y planificación.",
  "author": "Guillermo",
  "repository": "https://github.com/guillekzb/pluginwindy",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/riesgo-heladas/:lat?/:lon?",
  "private": false,
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "built": 1785504634897,
  "builtReadable": "2026-07-31T13:30:34.897Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import { getPointForecastData, getMeteogramForecastData, getNearestPoiItemsUrl } from '@windy/fetch';
const { getPointForecastData, getMeteogramForecastData, getNearestPoiItemsUrl } = W.fetch;

// transformCode: import { get } from '@windy/http';
const { get } = W.http;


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
    name: 'windy-plugin-riesgo-heladas',
    title: 'Riesgo de Heladas'};

/**
 * frost.ts — Lógica de estimación de riesgo de heladas.
 *
 * Combina 5 variables para cada paso horario del pronóstico:
 *   1. Temperatura a 2 m  → motor principal (una helada necesita T cercana o bajo 0 °C).
 *   2. Punto de rocío     → indica la humedad disponible y el "piso" al que puede bajar la T.
 *   3. Nubosidad          → cielo despejado = fuerte enfriamiento radiativo nocturno.
 *   4. Viento             → calma = aire frío se estanca en superficie (helada radiativa).
 *   5. Humedad relativa   → refuerza la señal de cercanía al punto de rocío / niebla.
 *
 * El puntaje (0–100) tiene dos componentes:
 *   • Base "advectiva": riesgo directo por temperatura. Ocurre aunque haya viento o nubes
 *     (masa de aire frío). Domina cuando T ≤ 0 °C.
 *   • Bonus "radiativo": riesgo extra cuando la T está algo por encima de 0 °C pero el cielo
 *     despejado + calma + rocío bajo 0 permiten que la superficie se enfríe por debajo del aire.
 */ const clamp = (v, min, max)=>Math.min(max, Math.max(min, v));
const clamp01 = (v)=>clamp(v, 0, 1);
/** Kelvin → Celsius. Los datos de Windy vienen en Kelvin. */ const kelvinToC = (k)=>k - 273.15;
/**
 * Calcula el puntaje de riesgo de helada (0–100) para un instante.
 */ const computeHourScore = (input)=>{
    const { tempC, dewC, rh, wind, clouds } = input;
    // 1) Componente base (advectiva) según temperatura a 2 m.
    //    Si T ≤ 0 °C la helada ocurre casi con seguridad (la propia temperatura del aire ya está
    //    en el punto de congelación), así que estos casos deben caer solos en riesgo ALTO,
    //    independientemente del cielo o el viento.
    let base;
    if (tempC <= -3) {
        base = 90;
    } else if (tempC <= -1) {
        base = 80;
    } else if (tempC <= 0) {
        base = 70;
    } else if (tempC <= 1) {
        base = 48;
    } else if (tempC <= 2) {
        base = 33;
    } else if (tempC <= 3) {
        base = 18;
    } else if (tempC <= 4) {
        base = 7;
    } else {
        base = 0;
    }
    // 2) Potencial de enfriamiento radiativo: requiere cielo despejado Y viento en calma.
    //    cloudFactor: despejado(0%)→1 ; cubierto(100%)→~0.15
    const cloudFactor = clamp01(1 - 0.85 * (clouds / 100));
    //    windFactor: calma(≤1 m/s)→1 ; ≥6 m/s→0
    const windFactor = clamp01(1 - (wind - 1) / 5);
    //    Ambos son necesarios → producto.
    const radiativePotential = cloudFactor * windFactor;
    // 3) Bonus radiativo (hasta ~45 pts): sólo relevante con T entre 0 y ~6 °C,
    //    porque en cielos despejados y calma la T de superficie puede caer varios grados.
    let radiativeBonus = 0;
    let dewGate = 0;
    if (tempC > 0 && tempC <= 6) {
        // Cuanto más cerca de 0 °C está el aire, menos enfriamiento hace falta para helar.
        const proximity = clamp01((6 - tempC) / 6); // T=0→1 ; T=6→0
        // El punto de rocío subcero indica que la condensación será escarcha y que el
        // aire puede seguir enfriándose. Rocío ≤ 0 → puerta abierta ; rocío ≥ 3 → cerrada.
        dewGate = dewC <= 0 ? 1 : clamp01(1 - dewC / 3);
        radiativeBonus = 50 * radiativePotential * proximity * dewGate;
    }
    // 4) Modulador por humedad: niebla (RH muy alta) actúa como manta y frena el
    //    enfriamiento radiativo → reduce ligeramente el bonus.
    if (rh >= 95) {
        radiativeBonus *= 0.85;
    }
    const score = clamp(base + radiativeBonus, 0, 100);
    return {
        ...input,
        score,
        level: classify(score),
        breakdown: {
            base,
            radiativeBonus,
            cloudFactor,
            windFactor,
            dewGate
        }
    };
};
/** Convierte un puntaje 0–100 en un nivel discreto. */ const classify = (score)=>{
    if (score >= 66) {
        return 'high';
    }
    if (score >= 33) {
        return 'moderate';
    }
    return 'low';
};
/** Metadatos de presentación por nivel. */ const LEVEL_META = {
    low: {
        emoji: '🟢',
        label: 'Bajo riesgo',
        color: '#2ecc71'
    },
    moderate: {
        emoji: '🟡',
        label: 'Riesgo moderado',
        color: '#f1c40f'
    },
    high: {
        emoji: '🔴',
        label: 'Alta probabilidad de helada',
        color: '#e74c3c'
    }
};
/**
 * Evalúa una serie de horas y devuelve la de mayor riesgo.
 * Se prioriza la ventana nocturna (donde se forman las heladas); si no hay horas
 * nocturnas en el rango, se usan todas.
 *
 * @param hours   serie horaria ya calculada
 * @param horizonHours cuántas horas hacia adelante considerar (por defecto 36)
 * @param nowTs   instante actual en ms (se pasa desde el componente para permitir tests)
 */ const assessUpcoming = (hours, horizonHours = 36, nowTs)=>{
    if (hours.length === 0) {
        return null;
    }
    const start = nowTs ?? hours[0].ts;
    const end = start + horizonHours * 3600 * 1000;
    const inWindow = hours.filter((h)=>h.ts >= start - 3600 * 1000 && h.ts <= end);
    const pool = inWindow.length > 0 ? inWindow : hours;
    // Preferimos las horas nocturnas para el titular; si no hay, usamos todo el pool.
    const nightHours = pool.filter((h)=>h.isNight);
    const forHeadline = nightHours.length > 0 ? nightHours : pool;
    const worst = forHeadline.reduce((a, b)=>b.score > a.score ? b : a);
    const minHour = pool.reduce((a, b)=>b.tempC < a.tempC ? b : a);
    return {
        worst,
        hours: pool,
        minTempC: minHour.tempC,
        minTempTs: minHour.ts
    };
};

/**
 * humidity.ts — Conversiones de humedad (fórmula de Magnus).
 * Se usa para completar punto de rocío ↔ humedad relativa cuando falta uno de los dos.
 */ const MAGNUS_A = 17.625;
const MAGNUS_B = 243.04;
/** Punto de rocío (°C) a partir de temperatura (°C) y humedad relativa (%). */ const dewFromRh = (tC, rh)=>{
    const r = Math.min(100, Math.max(1, rh)) / 100;
    const alpha = Math.log(r) + MAGNUS_A * tC / (MAGNUS_B + tC);
    return MAGNUS_B * alpha / (MAGNUS_A - alpha);
};
/** Humedad relativa (%) a partir de temperatura (°C) y punto de rocío (°C). */ const rhFromDew = (tC, dC)=>{
    const rh = 100 * Math.exp(MAGNUS_A * dC / (MAGNUS_B + dC) - MAGNUS_A * tC / (MAGNUS_B + tC));
    return Math.min(100, Math.max(0, rh));
};

/** Niveles de presión agrupados por altura de nube. Los bajos son los que más frenan la helada. */ const LOW_LEVELS = [
    '1000h',
    '950h',
    '925h',
    '900h',
    '850h'
];
const MID_LEVELS = [
    '800h',
    '700h',
    '600h',
    '500h'
];
const HIGH_LEVELS = [
    '400h',
    '300h',
    '200h',
    '150h'
];
/** Niveles candidatos (de más bajo/cerca de superficie a más alto) para rocío y humedad. */ const NEAR_SURFACE_LEVELS = [
    'surface',
    '1000h',
    '950h',
    '925h',
    '900h',
    '850h'
];
/** HR crítica a partir de la cual empieza a considerarse cobertura nubosa. */ const RH_CRIT = 70;
const num$1 = (v)=>typeof v === 'number' && isFinite(v) ? v : null;
const asRecord = (o)=>o && typeof o === 'object' ? o : {};
/** Devuelve el primer array existente entre varias claves candidatas. */ const pickArr = (rec, keys)=>{
    for (const k of keys){
        const a = rec[k];
        if (Array.isArray(a)) {
            return a;
        }
    }
    return undefined;
};
// --- Nubosidad derivada de la HR en niveles de presión -------------------------------
const groupCloudFraction = (data, levels, i)=>{
    let maxRh = 0;
    for (const lvl of levels){
        const arr = data[`rh-${lvl}`];
        const v = arr ? num$1(arr[i]) : null;
        if (v !== null && v > maxRh) {
            maxRh = v;
        }
    }
    return Math.min(1, Math.max(0, (maxRh - RH_CRIT) / (100 - RH_CRIT)));
};
/** Nubosidad total (%) por índice horario del meteograma, con solape aleatorio de capas. */ const totalCloudPercent = (data, i)=>{
    const low = groupCloudFraction(data, LOW_LEVELS, i);
    const mid = groupCloudFraction(data, MID_LEVELS, i);
    const high = groupCloudFraction(data, HIGH_LEVELS, i);
    const total = 1 - (1 - low) * (1 - mid) * (1 - high);
    return Math.round(total * 100);
};
/** Encuentra el array de un layer en el nivel más cercano a superficie que tenga datos. */ const findNearSurface = (data, layer)=>{
    for (const lvl of NEAR_SURFACE_LEVELS){
        const arr = data[`${layer}-${lvl}`];
        if (Array.isArray(arr) && arr.some((v)=>num$1(v) !== null)) {
            return {
                arr: arr,
                level: lvl
            };
        }
    }
    return undefined;
};
/** Construye la serie horaria de rocío, humedad y nubosidad a partir del meteograma. */ const buildMeteoSeries = (data)=>{
    const hours = data.hours || [];
    const dew = findNearSurface(data, 'dewpoint');
    const rh = findNearSurface(data, 'rh');
    const series = hours.map((ts, i)=>{
        const dewK = dew ? num$1(dew.arr[i]) : null;
        const rhV = rh ? num$1(rh.arr[i]) : null;
        return {
            ts,
            dewC: dewK !== null ? kelvinToC(dewK) : null,
            rh: rhV,
            clouds: totalCloudPercent(data, i)
        };
    });
    return {
        series,
        dewLevel: dew?.level ?? null,
        rhLevel: rh?.level ?? null
    };
};
/** Punto del meteograma más cercano en el tiempo a un ts dado. */ const nearestMeteo = (series, ts)=>{
    if (series.length === 0) {
        return null;
    }
    let best = series[0];
    let bestDiff = Math.abs(series[0].ts - ts);
    for (const p of series){
        const diff = Math.abs(p.ts - ts);
        if (diff < bestDiff) {
            best = p;
            bestDiff = diff;
        }
    }
    return best;
};
/**
 * Descarga y normaliza el pronóstico para una ubicación.
 */ const fetchFrostData = async (model, latLon, _name)=>{
    // 1) Pronóstico puntual: temperatura (2 m), viento y día/noche.
    const point = await getPointForecastData(model, latLon);
    const rec = asRecord(point?.data?.data);
    const tsArr = pickArr(rec, [
        'ts'
    ]) ?? [];
    const tempArr = pickArr(rec, [
        'temperature',
        'temp'
    ]); // Kelvin
    const windArr = pickArr(rec, [
        'wind'
    ]); // m/s
    const isDayArr = pickArr(rec, [
        'isDay'
    ]);
    const pointDewArr = pickArr(rec, [
        'dewPoint',
        'dewpoint'
    ]); // por si vuelve en el futuro
    const pointRhArr = pickArr(rec, [
        'rh',
        'humidity'
    ]);
    // 2) Meteograma: rocío, humedad y nubosidad. Si falla, seguimos con lo que haya.
    let meteo = {
        series: [],
        dewLevel: null,
        rhLevel: null
    };
    try {
        const m = await getMeteogramForecastData(model, latLon);
        meteo = buildMeteoSeries(m.data.data);
    } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('[riesgo-heladas] meteograma no disponible; humedad/nubosidad limitadas', e);
    }
    // Diagnóstico de fuentes de datos (visible en consola con F12).
    // eslint-disable-next-line no-console
    console.info('[riesgo-heladas] fuentes de datos', {
        model,
        horas: tsArr.length,
        temperatura: !!tempArr,
        viento: !!windArr,
        rocioPunto: !!pointDewArr,
        humedadPunto: !!pointRhArr,
        rocioMeteograma: meteo.dewLevel,
        humedadMeteograma: meteo.rhLevel,
        horasMeteograma: meteo.series.length
    });
    const results = [];
    for(let i = 0; i < tsArr.length; i++){
        const tK = num$1(tempArr?.[i]);
        if (tK === null) {
            continue; // sin temperatura no podemos evaluar
        }
        const tsMs = tsArr[i];
        const tempC = kelvinToC(tK);
        const wind = num$1(windArr?.[i]) ?? 0;
        const isDayVal = num$1(isDayArr?.[i]);
        const isNight = isDayVal === null ? false : isDayVal < 0.5;
        // Rocío y humedad: primero del punto (si existieran), luego del meteograma cercano.
        const pDewK = num$1(pointDewArr?.[i]);
        let dewC = pDewK !== null ? kelvinToC(pDewK) : null;
        let rh = num$1(pointRhArr?.[i]);
        let clouds = 50; // neutro si no hay meteograma
        const mp = nearestMeteo(meteo.series, tsMs);
        if (mp) {
            clouds = mp.clouds;
            if (dewC === null) {
                dewC = mp.dewC;
            }
            if (rh === null) {
                rh = mp.rh;
            }
        }
        // Completar el que falte con Magnus (necesita temperatura + el otro).
        if (dewC === null && rh !== null) {
            dewC = dewFromRh(tempC, rh);
        }
        if (rh === null && dewC !== null) {
            rh = rhFromDew(tempC, dewC);
        }
        results.push(computeHourScore({
            ts: tsMs,
            tempC,
            dewC: dewC ?? tempC,
            rh: rh ?? 50,
            wind,
            clouds,
            isNight
        }));
    }
    return results;
};

const EARTH_R_KM = 6371;
const toRad = (d)=>d * Math.PI / 180;
/** Distancia en km entre dos coordenadas (Haversine). Respaldo si el API no trae `dist`. */ const haversineKm = (a, b)=>{
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * EARTH_R_KM * Math.asin(Math.sqrt(s));
};
const num = (v)=>typeof v === 'number' && isFinite(v) ? v : null;
/** Reduce la respuesta a un array de items (por si el API la envuelve). */ const asArray = (x)=>{
    if (Array.isArray(x)) {
        return x;
    }
    if (x && typeof x === 'object') {
        for (const key of [
            'data',
            'features',
            'stations',
            'items',
            'pois',
            'result'
        ]){
            if (Array.isArray(x[key])) {
                return x[key];
            }
        }
    }
    return [];
};
/** Etiquetas legibles para el tipo de estación. */ const TYPE_LABELS = {
    pws: 'estación personal',
    wmo: 'estación oficial (OMM)',
    ad: 'aeródromo',
    metar: 'METAR',
    madis: 'red MADIS',
    synop: 'SYNOP',
    ship: 'barco',
    buoy: 'boya'
};
/**
 * Busca la estación más cercana por distancia y calcula el riesgo de helada actual
 * con su medición. Devuelve null si no hay estaciones cercanas utilizables.
 */ const fetchNearestStation = async (latLon, ctx)=>{
    const url = getNearestPoiItemsUrl('stations', latLon);
    const res = await get(url);
    const items = asArray(res?.data);
    // Nos quedamos con la más cercana que al menos reporte temperatura.
    const usable = items.filter((s)=>num(s?.temp) !== null);
    if (usable.length === 0) {
        return null;
    }
    usable.sort((a, b)=>(num(a.dist) ?? Infinity) - (num(b.dist) ?? Infinity));
    const s = usable[0];
    const tempC = num(s.temp);
    let dewC = num(s.dew_point);
    let rh = num(s.rh);
    const humidityMeasured = dewC !== null || rh !== null;
    // Completar el que falte; si faltan ambos, valores neutros conservadores.
    if (dewC === null && rh !== null) {
        dewC = dewFromRh(tempC, rh);
    }
    if (rh === null && dewC !== null) {
        rh = rhFromDew(tempC, dewC);
    }
    if (dewC === null) {
        dewC = tempC;
    }
    if (rh === null) {
        rh = 50;
    }
    const wind = num(s.wind) ?? 0;
    const risk = computeHourScore({
        ts: ctx.nowTs,
        tempC,
        dewC,
        rh,
        wind,
        clouds: ctx.clouds,
        isNight: ctx.isNight
    });
    const hAgo = num(s.hAgo) ?? 0;
    const mAgo = num(s.minAgo) ?? 0;
    const minAgo = hAgo * 60 + mAgo;
    const lat = num(s.lat) ?? latLon.lat;
    const lon = num(s.lon) ?? latLon.lon;
    const type = typeof s.type === 'string' ? s.type : 'estación';
    return {
        id: String(s.id ?? ''),
        name: typeof s.name === 'string' && s.name.trim() ? s.name.trim() : 'Estación sin nombre',
        type,
        typeLabel: TYPE_LABELS[type] ?? type,
        distKm: num(s.dist) ?? haversineKm(latLon, {
            lat,
            lon
        }),
        lat,
        lon,
        minAgo: Number.isFinite(minAgo) ? minAgo : null,
        tempC,
        dewC,
        rh,
        wind,
        gust: num(s.gust),
        dir: num(s.dir),
        pressure: num(s.qnh),
        humidityMeasured,
        risk
    };
};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-12n8mf6", ".frost-plugin.svelte-12n8mf6 h3.frost-h3.svelte-12n8mf6{margin:16px 0 6px;font-size:14px;opacity:0.85}.frost-plugin.svelte-12n8mf6 .frost-controls.svelte-12n8mf6{display:flex;align-items:center;gap:10px;margin:8px 0}.frost-plugin.svelte-12n8mf6 .frost-controls label.svelte-12n8mf6{display:flex;align-items:center;gap:6px;font-size:13px}.frost-plugin.svelte-12n8mf6 .frost-controls select.svelte-12n8mf6{background:rgba(255, 255, 255, 0.1);color:inherit;border:1px solid rgba(255, 255, 255, 0.25);border-radius:4px;padding:2px 6px}.frost-plugin.svelte-12n8mf6 .frost-refresh.svelte-12n8mf6{background:rgba(255, 255, 255, 0.1);border:1px solid rgba(255, 255, 255, 0.25);border-radius:4px;color:inherit;cursor:pointer;padding:2px 8px;font-size:15px}.frost-plugin.svelte-12n8mf6 .frost-hint.svelte-12n8mf6{font-size:12px;opacity:0.6;margin:4px 0}.frost-plugin.svelte-12n8mf6 .frost-coords.svelte-12n8mf6{font-size:13px;opacity:0.8;margin:4px 0}.frost-plugin.svelte-12n8mf6 .frost-status.svelte-12n8mf6{margin:20px 0;opacity:0.8}.frost-plugin.svelte-12n8mf6 .frost-error.svelte-12n8mf6{color:#e74c3c}.frost-plugin.svelte-12n8mf6 .frost-card.svelte-12n8mf6{border:2px solid;border-radius:10px;padding:14px;margin:10px 0;background:rgba(255, 255, 255, 0.04)}.frost-plugin.svelte-12n8mf6 .frost-card .frost-badge.svelte-12n8mf6{display:inline-block;font-size:16px;font-weight:700;padding:6px 12px;border-radius:20px;margin-bottom:10px}.frost-plugin.svelte-12n8mf6 .frost-card .frost-score.svelte-12n8mf6,.frost-plugin.svelte-12n8mf6 .frost-card .frost-when.svelte-12n8mf6,.frost-plugin.svelte-12n8mf6 .frost-card .frost-min.svelte-12n8mf6{font-size:13px;line-height:1.7}.frost-plugin.svelte-12n8mf6 .frost-station.svelte-12n8mf6{border:1px solid rgba(255, 255, 255, 0.15);border-radius:10px;padding:12px;margin:6px 0 4px;background:rgba(255, 255, 255, 0.03)}.frost-plugin.svelte-12n8mf6 .frost-station__head.svelte-12n8mf6{display:flex;flex-direction:column;gap:2px;margin-bottom:8px}.frost-plugin.svelte-12n8mf6 .frost-station__head strong.svelte-12n8mf6{font-size:14px}.frost-plugin.svelte-12n8mf6 .frost-station__meta.svelte-12n8mf6{font-size:12px;opacity:0.65}.frost-plugin.svelte-12n8mf6 .frost-station .frost-badge.svelte-12n8mf6{display:inline-block;font-weight:700;padding:5px 11px;border-radius:20px;margin-bottom:8px}.frost-plugin.svelte-12n8mf6 .frost-station .frost-badge--sm.svelte-12n8mf6{font-size:14px}.frost-plugin.svelte-12n8mf6 .frost-station .frost-hint.svelte-12n8mf6{margin-top:8px}.frost-plugin.svelte-12n8mf6 table.frost-vars.svelte-12n8mf6{width:100%;border-collapse:collapse;font-size:13px}.frost-plugin.svelte-12n8mf6 table.frost-vars td.svelte-12n8mf6{padding:6px 4px;border-bottom:1px solid rgba(255, 255, 255, 0.08);text-align:left}.frost-plugin.svelte-12n8mf6 table.frost-vars td.svelte-12n8mf6:last-child{text-align:right;font-weight:600;white-space:nowrap}.frost-plugin.svelte-12n8mf6 .frost-timeline.svelte-12n8mf6{display:flex;gap:4px;overflow-x:auto;padding:6px 0 10px}.frost-plugin.svelte-12n8mf6 .frost-timeline .frost-hour.svelte-12n8mf6{flex:0 0 auto;width:40px;text-align:center;font-size:11px;border-radius:6px;padding:4px 0}.frost-plugin.svelte-12n8mf6 .frost-timeline .frost-hour--night.svelte-12n8mf6{background:rgba(80, 110, 200, 0.15)}.frost-plugin.svelte-12n8mf6 .frost-timeline .frost-hour__dot.svelte-12n8mf6{width:14px;height:14px;border-radius:50%;margin:4px auto}.frost-plugin.svelte-12n8mf6 .frost-timeline .frost-hour__temp.svelte-12n8mf6{font-weight:600}.frost-plugin.svelte-12n8mf6 .frost-timeline .frost-hour__time.svelte-12n8mf6{opacity:0.7}.frost-plugin.svelte-12n8mf6 .frost-legend.svelte-12n8mf6{margin-top:16px;font-size:12px}.frost-plugin.svelte-12n8mf6 .frost-legend summary.svelte-12n8mf6{cursor:pointer;opacity:0.85}.frost-plugin.svelte-12n8mf6 .frost-legend ul.svelte-12n8mf6{padding-left:18px;line-height:1.8}.frost-plugin.svelte-12n8mf6 .frost-legend .frost-disclaimer.svelte-12n8mf6{opacity:0.6;font-style:italic}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[22] = list[i];
	const constants_0 = LEVEL_META[/*h*/ child_ctx[22].level];
	child_ctx[23] = constants_0;
	return child_ctx;
}

function get_if_ctx(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = LEVEL_META[/*station*/ child_ctx[4].risk.level];
	child_ctx[26] = constants_0;
	return child_ctx;
}

function get_if_ctx_1(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = LEVEL_META[/*assessment*/ child_ctx[2].worst.level];
	child_ctx[21] = constants_0;
	return child_ctx;
}

// (28:4) {#if location}
function create_if_block_5(ctx) {
	let p;
	let t0;
	let t1_value = /*location*/ ctx[0].lat.toFixed(3) + "";
	let t1;
	let t2;
	let t3_value = /*location*/ ctx[0].lon.toFixed(3) + "";
	let t3;

	return {
		c() {
			p = element("p");
			t0 = text("📍 ");
			t1 = text(t1_value);
			t2 = text(", ");
			t3 = text(t3_value);
			attr(p, "class", "frost-coords svelte-12n8mf6");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, t1);
			append(p, t2);
			append(p, t3);
		},
		p(ctx, dirty) {
			if (dirty & /*location*/ 1 && t1_value !== (t1_value = /*location*/ ctx[0].lat.toFixed(3) + "")) set_data(t1, t1_value);
			if (dirty & /*location*/ 1 && t3_value !== (t3_value = /*location*/ ctx[0].lon.toFixed(3) + "")) set_data(t3, t3_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (176:4) {:else}
function create_else_block(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Elegí una ubicación en el mapa para comenzar.";
			attr(p, "class", "frost-status svelte-12n8mf6");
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

// (38:25) 
function create_if_block_2(ctx) {
	let div4;
	let div0;
	let t0_value = /*meta*/ ctx[21].emoji + "";
	let t0;
	let t1;
	let t2_value = /*meta*/ ctx[21].label + "";
	let t2;
	let t3;
	let div1;
	let t4;
	let strong0;
	let t5_value = Math.round(/*assessment*/ ctx[2].worst.score) + "";
	let t5;
	let t6;
	let t7;
	let div2;
	let t8;
	let strong1;
	let t9_value = /*formatDateTime*/ ctx[9](/*assessment*/ ctx[2].worst.ts) + "";
	let t9;
	let t10;
	let div3;
	let t11;
	let strong2;
	let t12_value = /*assessment*/ ctx[2].minTempC.toFixed(1) + "";
	let t12;
	let t13;
	let t14;
	let t15_value = /*formatDateTime*/ ctx[9](/*assessment*/ ctx[2].minTempTs) + "";
	let t15;
	let t16;
	let t17;
	let h30;
	let t19;
	let table;
	let tbody;
	let tr0;
	let td0;
	let t21;
	let td1;
	let t22_value = /*assessment*/ ctx[2].worst.tempC.toFixed(1) + "";
	let t22;
	let t23;
	let t24;
	let tr1;
	let td2;
	let t26;
	let td3;
	let t27_value = /*assessment*/ ctx[2].worst.dewC.toFixed(1) + "";
	let t27;
	let t28;
	let t29;
	let tr2;
	let td4;
	let t31;
	let td5;
	let t32_value = Math.round(/*assessment*/ ctx[2].worst.clouds) + "";
	let t32;
	let t33;
	let t34;
	let tr3;
	let td6;
	let t36;
	let td7;
	let t37_value = (/*assessment*/ ctx[2].worst.wind * 3.6).toFixed(0) + "";
	let t37;
	let t38;
	let t39_value = /*assessment*/ ctx[2].worst.wind.toFixed(1) + "";
	let t39;
	let t40;
	let t41;
	let tr4;
	let td8;
	let t43;
	let td9;
	let t44_value = Math.round(/*assessment*/ ctx[2].worst.rh) + "";
	let t44;
	let t45;
	let t46;
	let t47;
	let h31;
	let t49;
	let div5;
	let each_blocks = [];
	let each_1_lookup = new Map();
	let t50;
	let details;
	let summary;
	let t52;
	let p0;
	let t64;
	let ul;
	let t76;
	let p1;
	let t77;
	let t78_value = /*model*/ ctx[1].toUpperCase() + "";
	let t78;
	let t79;
	let if_block = /*station*/ ctx[4] && create_if_block_3(get_if_ctx(ctx));
	let each_value = ensure_array_like(/*timelineHours*/ ctx[3]);
	const get_key = ctx => /*h*/ ctx[22].ts;

	for (let i = 0; i < each_value.length; i += 1) {
		let child_ctx = get_each_context(ctx, each_value, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block(key, child_ctx));
	}

	return {
		c() {
			div4 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			t2 = text(t2_value);
			t3 = space();
			div1 = element("div");
			t4 = text("Índice de riesgo: ");
			strong0 = element("strong");
			t5 = text(t5_value);
			t6 = text("/100");
			t7 = space();
			div2 = element("div");
			t8 = text("Momento más crítico: ");
			strong1 = element("strong");
			t9 = text(t9_value);
			t10 = space();
			div3 = element("div");
			t11 = text("Mínima prevista: ");
			strong2 = element("strong");
			t12 = text(t12_value);
			t13 = text(" °C");
			t14 = text("\n                (");
			t15 = text(t15_value);
			t16 = text(")");
			t17 = space();
			h30 = element("h3");
			h30.textContent = "Condiciones en el momento crítico";
			t19 = space();
			table = element("table");
			tbody = element("tbody");
			tr0 = element("tr");
			td0 = element("td");
			td0.textContent = "🌡️ Temperatura (2 m)";
			t21 = space();
			td1 = element("td");
			t22 = text(t22_value);
			t23 = text(" °C");
			t24 = space();
			tr1 = element("tr");
			td2 = element("td");
			td2.textContent = "💧 Punto de rocío";
			t26 = space();
			td3 = element("td");
			t27 = text(t27_value);
			t28 = text(" °C");
			t29 = space();
			tr2 = element("tr");
			td4 = element("td");
			td4.textContent = "☁️ Nubosidad";
			t31 = space();
			td5 = element("td");
			t32 = text(t32_value);
			t33 = text(" %");
			t34 = space();
			tr3 = element("tr");
			td6 = element("td");
			td6.textContent = "🍃 Viento";
			t36 = space();
			td7 = element("td");
			t37 = text(t37_value);
			t38 = text(" km/h\n                        (");
			t39 = text(t39_value);
			t40 = text(" m/s)");
			t41 = space();
			tr4 = element("tr");
			td8 = element("td");
			td8.textContent = "💦 Humedad relativa";
			t43 = space();
			td9 = element("td");
			t44 = text(t44_value);
			t45 = text(" %");
			t46 = space();
			if (if_block) if_block.c();
			t47 = space();
			h31 = element("h3");
			h31.textContent = "Próximas horas";
			t49 = space();
			div5 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t50 = space();
			details = element("details");
			summary = element("summary");
			summary.textContent = "Cómo se calcula";
			t52 = space();
			p0 = element("p");

			p0.innerHTML = `Se combina la <strong class="svelte-12n8mf6">temperatura a 2 m</strong> (motor principal) con el
                <strong class="svelte-12n8mf6">punto de rocío</strong>, la <strong class="svelte-12n8mf6">nubosidad</strong>, el
                <strong class="svelte-12n8mf6">viento</strong> y la <strong class="svelte-12n8mf6">humedad relativa</strong>. El cielo despejado y
                la calma favorecen el enfriamiento radiativo nocturno, mientras que el viento y las
                nubes lo frenan.`;

			t64 = space();
			ul = element("ul");
			ul.innerHTML = `<li>🟢 <strong class="svelte-12n8mf6">Bajo riesgo</strong> — índice &lt; 33</li> <li>🟡 <strong class="svelte-12n8mf6">Riesgo moderado</strong> — índice 33–65</li> <li>🔴 <strong class="svelte-12n8mf6">Alta probabilidad de helada</strong> — índice ≥ 66</li>`;
			t76 = space();
			p1 = element("p");
			t77 = text("Estimación orientativa basada en el modelo ");
			t78 = text(t78_value);
			t79 = text(". No reemplaza el\n                pronóstico oficial ni la observación local.");
			attr(div0, "class", "frost-badge svelte-12n8mf6");
			set_style(div0, "background", /*meta*/ ctx[21].color + "22");
			set_style(div0, "color", /*meta*/ ctx[21].color);
			attr(strong0, "class", "svelte-12n8mf6");
			attr(div1, "class", "frost-score svelte-12n8mf6");
			attr(strong1, "class", "svelte-12n8mf6");
			attr(div2, "class", "frost-when svelte-12n8mf6");
			attr(strong2, "class", "svelte-12n8mf6");
			attr(div3, "class", "frost-min svelte-12n8mf6");
			attr(div4, "class", "frost-card svelte-12n8mf6");
			set_style(div4, "border-color", /*meta*/ ctx[21].color);
			attr(h30, "class", "frost-h3 svelte-12n8mf6");
			attr(td0, "class", "svelte-12n8mf6");
			attr(td1, "class", "svelte-12n8mf6");
			attr(td2, "class", "svelte-12n8mf6");
			attr(td3, "class", "svelte-12n8mf6");
			attr(td4, "class", "svelte-12n8mf6");
			attr(td5, "class", "svelte-12n8mf6");
			attr(td6, "class", "svelte-12n8mf6");
			attr(td7, "class", "svelte-12n8mf6");
			attr(td8, "class", "svelte-12n8mf6");
			attr(td9, "class", "svelte-12n8mf6");
			attr(table, "class", "frost-vars svelte-12n8mf6");
			attr(h31, "class", "frost-h3 svelte-12n8mf6");
			attr(div5, "class", "frost-timeline svelte-12n8mf6");
			attr(summary, "class", "svelte-12n8mf6");
			attr(ul, "class", "svelte-12n8mf6");
			attr(p1, "class", "frost-disclaimer svelte-12n8mf6");
			attr(details, "class", "frost-legend svelte-12n8mf6");
		},
		m(target, anchor) {
			insert(target, div4, anchor);
			append(div4, div0);
			append(div0, t0);
			append(div0, t1);
			append(div0, t2);
			append(div4, t3);
			append(div4, div1);
			append(div1, t4);
			append(div1, strong0);
			append(strong0, t5);
			append(div1, t6);
			append(div4, t7);
			append(div4, div2);
			append(div2, t8);
			append(div2, strong1);
			append(strong1, t9);
			append(div4, t10);
			append(div4, div3);
			append(div3, t11);
			append(div3, strong2);
			append(strong2, t12);
			append(strong2, t13);
			append(div3, t14);
			append(div3, t15);
			append(div3, t16);
			insert(target, t17, anchor);
			insert(target, h30, anchor);
			insert(target, t19, anchor);
			insert(target, table, anchor);
			append(table, tbody);
			append(tbody, tr0);
			append(tr0, td0);
			append(tr0, t21);
			append(tr0, td1);
			append(td1, t22);
			append(td1, t23);
			append(tbody, t24);
			append(tbody, tr1);
			append(tr1, td2);
			append(tr1, t26);
			append(tr1, td3);
			append(td3, t27);
			append(td3, t28);
			append(tbody, t29);
			append(tbody, tr2);
			append(tr2, td4);
			append(tr2, t31);
			append(tr2, td5);
			append(td5, t32);
			append(td5, t33);
			append(tbody, t34);
			append(tbody, tr3);
			append(tr3, td6);
			append(tr3, t36);
			append(tr3, td7);
			append(td7, t37);
			append(td7, t38);
			append(td7, t39);
			append(td7, t40);
			append(tbody, t41);
			append(tbody, tr4);
			append(tr4, td8);
			append(tr4, t43);
			append(tr4, td9);
			append(td9, t44);
			append(td9, t45);
			insert(target, t46, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, t47, anchor);
			insert(target, h31, anchor);
			insert(target, t49, anchor);
			insert(target, div5, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div5, null);
				}
			}

			insert(target, t50, anchor);
			insert(target, details, anchor);
			append(details, summary);
			append(details, t52);
			append(details, p0);
			append(details, t64);
			append(details, ul);
			append(details, t76);
			append(details, p1);
			append(p1, t77);
			append(p1, t78);
			append(p1, t79);
		},
		p(ctx, dirty) {
			if (dirty & /*assessment*/ 4 && t0_value !== (t0_value = /*meta*/ ctx[21].emoji + "")) set_data(t0, t0_value);
			if (dirty & /*assessment*/ 4 && t2_value !== (t2_value = /*meta*/ ctx[21].label + "")) set_data(t2, t2_value);

			if (dirty & /*assessment*/ 4) {
				set_style(div0, "background", /*meta*/ ctx[21].color + "22");
			}

			if (dirty & /*assessment*/ 4) {
				set_style(div0, "color", /*meta*/ ctx[21].color);
			}

			if (dirty & /*assessment*/ 4 && t5_value !== (t5_value = Math.round(/*assessment*/ ctx[2].worst.score) + "")) set_data(t5, t5_value);
			if (dirty & /*assessment*/ 4 && t9_value !== (t9_value = /*formatDateTime*/ ctx[9](/*assessment*/ ctx[2].worst.ts) + "")) set_data(t9, t9_value);
			if (dirty & /*assessment*/ 4 && t12_value !== (t12_value = /*assessment*/ ctx[2].minTempC.toFixed(1) + "")) set_data(t12, t12_value);
			if (dirty & /*assessment*/ 4 && t15_value !== (t15_value = /*formatDateTime*/ ctx[9](/*assessment*/ ctx[2].minTempTs) + "")) set_data(t15, t15_value);

			if (dirty & /*assessment*/ 4) {
				set_style(div4, "border-color", /*meta*/ ctx[21].color);
			}

			if (dirty & /*assessment*/ 4 && t22_value !== (t22_value = /*assessment*/ ctx[2].worst.tempC.toFixed(1) + "")) set_data(t22, t22_value);
			if (dirty & /*assessment*/ 4 && t27_value !== (t27_value = /*assessment*/ ctx[2].worst.dewC.toFixed(1) + "")) set_data(t27, t27_value);
			if (dirty & /*assessment*/ 4 && t32_value !== (t32_value = Math.round(/*assessment*/ ctx[2].worst.clouds) + "")) set_data(t32, t32_value);
			if (dirty & /*assessment*/ 4 && t37_value !== (t37_value = (/*assessment*/ ctx[2].worst.wind * 3.6).toFixed(0) + "")) set_data(t37, t37_value);
			if (dirty & /*assessment*/ 4 && t39_value !== (t39_value = /*assessment*/ ctx[2].worst.wind.toFixed(1) + "")) set_data(t39, t39_value);
			if (dirty & /*assessment*/ 4 && t44_value !== (t44_value = Math.round(/*assessment*/ ctx[2].worst.rh) + "")) set_data(t44, t44_value);

			if (/*station*/ ctx[4]) {
				if (if_block) {
					if_block.p(get_if_ctx(ctx), dirty);
				} else {
					if_block = create_if_block_3(get_if_ctx(ctx));
					if_block.c();
					if_block.m(t47.parentNode, t47);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty & /*formatDateTime, timelineHours, Math, formatHour*/ 1544) {
				each_value = ensure_array_like(/*timelineHours*/ ctx[3]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value, each_1_lookup, div5, destroy_block, create_each_block, null, get_each_context);
			}

			if (dirty & /*model*/ 2 && t78_value !== (t78_value = /*model*/ ctx[1].toUpperCase() + "")) set_data(t78, t78_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div4);
				detach(t17);
				detach(h30);
				detach(t19);
				detach(table);
				detach(t46);
				detach(t47);
				detach(h31);
				detach(t49);
				detach(div5);
				detach(t50);
				detach(details);
			}

			if (if_block) if_block.d(detaching);

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}
		}
	};
}

// (36:20) 
function create_if_block_1(ctx) {
	let p;
	let t;

	return {
		c() {
			p = element("p");
			t = text(/*error*/ ctx[6]);
			attr(p, "class", "frost-status frost-error svelte-12n8mf6");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t);
		},
		p(ctx, dirty) {
			if (dirty & /*error*/ 64) set_data(t, /*error*/ ctx[6]);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (34:4) {#if loading}
function create_if_block(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Calculando riesgo de heladas…";
			attr(p, "class", "frost-status svelte-12n8mf6");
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

// (88:8) {#if station}
function create_if_block_3(ctx) {
	let h3;
	let t1;
	let div2;
	let div0;
	let strong;
	let t2_value = /*station*/ ctx[4].name + "";
	let t2;
	let t3;
	let span;
	let t4_value = /*station*/ ctx[4].typeLabel + "";
	let t4;
	let t5;
	let t6_value = /*station*/ ctx[4].distKm.toFixed(1) + "";
	let t6;
	let t7;

	let t8_value = (/*station*/ ctx[4].minAgo != null
	? ` · ${/*formatAgo*/ ctx[11](/*station*/ ctx[4].minAgo)}`
	: '') + "";

	let t8;
	let t9;
	let div1;
	let t10_value = /*sm*/ ctx[26].emoji + "";
	let t10;
	let t11;
	let t12_value = /*sm*/ ctx[26].label + "";
	let t12;
	let t13;
	let t14_value = Math.round(/*station*/ ctx[4].risk.score) + "";
	let t14;
	let t15;
	let t16;
	let table;
	let tbody;
	let tr0;
	let td0;
	let t18;
	let td1;
	let t19_value = /*station*/ ctx[4].tempC.toFixed(1) + "";
	let t19;
	let t20;
	let t21;
	let tr1;
	let td2;
	let t22;
	let t23_value = (/*station*/ ctx[4].humidityMeasured ? '' : ' (est.)') + "";
	let t23;
	let t24;
	let td3;
	let t25_value = /*station*/ ctx[4].dewC.toFixed(1) + "";
	let t25;
	let t26;
	let t27;
	let tr2;
	let td4;
	let t28;
	let t29_value = (/*station*/ ctx[4].humidityMeasured ? '' : ' (est.)') + "";
	let t29;
	let t30;
	let td5;
	let t31_value = Math.round(/*station*/ ctx[4].rh) + "";
	let t31;
	let t32;
	let t33;
	let tr3;
	let td6;
	let t35;
	let td7;
	let t36_value = (/*station*/ ctx[4].wind * 3.6).toFixed(0) + "";
	let t36;
	let t37;
	let t38_value = /*station*/ ctx[4].wind.toFixed(1) + "";
	let t38;
	let t39;
	let t40;
	let t41;
	let p;
	let if_block = /*station*/ ctx[4].pressure != null && create_if_block_4(ctx);

	return {
		c() {
			h3 = element("h3");
			h3.textContent = "Estación más cercana (dato real)";
			t1 = space();
			div2 = element("div");
			div0 = element("div");
			strong = element("strong");
			t2 = text(t2_value);
			t3 = space();
			span = element("span");
			t4 = text(t4_value);
			t5 = text(" · a ");
			t6 = text(t6_value);
			t7 = text(" km");
			t8 = text(t8_value);
			t9 = space();
			div1 = element("div");
			t10 = text(t10_value);
			t11 = space();
			t12 = text(t12_value);
			t13 = text(" · ");
			t14 = text(t14_value);
			t15 = text("/100");
			t16 = space();
			table = element("table");
			tbody = element("tbody");
			tr0 = element("tr");
			td0 = element("td");
			td0.textContent = "🌡️ Temperatura";
			t18 = space();
			td1 = element("td");
			t19 = text(t19_value);
			t20 = text(" °C");
			t21 = space();
			tr1 = element("tr");
			td2 = element("td");
			t22 = text("💧 Punto de rocío");
			t23 = text(t23_value);
			t24 = space();
			td3 = element("td");
			t25 = text(t25_value);
			t26 = text(" °C");
			t27 = space();
			tr2 = element("tr");
			td4 = element("td");
			t28 = text("💦 Humedad relativa");
			t29 = text(t29_value);
			t30 = space();
			td5 = element("td");
			t31 = text(t31_value);
			t32 = text(" %");
			t33 = space();
			tr3 = element("tr");
			td6 = element("td");
			td6.textContent = "🍃 Viento";
			t35 = space();
			td7 = element("td");
			t36 = text(t36_value);
			t37 = text(" km/h (");
			t38 = text(t38_value);
			t39 = text(" m/s)");
			t40 = space();
			if (if_block) if_block.c();
			t41 = space();
			p = element("p");
			p.textContent = "Riesgo actual calculado con la medición de la estación. La nubosidad se toma del\n                    pronóstico (las estaciones no la miden).";
			attr(h3, "class", "frost-h3 svelte-12n8mf6");
			attr(strong, "class", "svelte-12n8mf6");
			attr(span, "class", "frost-station__meta svelte-12n8mf6");
			attr(div0, "class", "frost-station__head svelte-12n8mf6");
			attr(div1, "class", "frost-badge frost-badge--sm svelte-12n8mf6");
			set_style(div1, "background", /*sm*/ ctx[26].color + "22");
			set_style(div1, "color", /*sm*/ ctx[26].color);
			attr(td0, "class", "svelte-12n8mf6");
			attr(td1, "class", "svelte-12n8mf6");
			attr(td2, "class", "svelte-12n8mf6");
			attr(td3, "class", "svelte-12n8mf6");
			attr(td4, "class", "svelte-12n8mf6");
			attr(td5, "class", "svelte-12n8mf6");
			attr(td6, "class", "svelte-12n8mf6");
			attr(td7, "class", "svelte-12n8mf6");
			attr(table, "class", "frost-vars svelte-12n8mf6");
			attr(p, "class", "frost-hint svelte-12n8mf6");
			attr(div2, "class", "frost-station svelte-12n8mf6");
		},
		m(target, anchor) {
			insert(target, h3, anchor);
			insert(target, t1, anchor);
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, strong);
			append(strong, t2);
			append(div0, t3);
			append(div0, span);
			append(span, t4);
			append(span, t5);
			append(span, t6);
			append(span, t7);
			append(span, t8);
			append(div2, t9);
			append(div2, div1);
			append(div1, t10);
			append(div1, t11);
			append(div1, t12);
			append(div1, t13);
			append(div1, t14);
			append(div1, t15);
			append(div2, t16);
			append(div2, table);
			append(table, tbody);
			append(tbody, tr0);
			append(tr0, td0);
			append(tr0, t18);
			append(tr0, td1);
			append(td1, t19);
			append(td1, t20);
			append(tbody, t21);
			append(tbody, tr1);
			append(tr1, td2);
			append(td2, t22);
			append(td2, t23);
			append(tr1, t24);
			append(tr1, td3);
			append(td3, t25);
			append(td3, t26);
			append(tbody, t27);
			append(tbody, tr2);
			append(tr2, td4);
			append(td4, t28);
			append(td4, t29);
			append(tr2, t30);
			append(tr2, td5);
			append(td5, t31);
			append(td5, t32);
			append(tbody, t33);
			append(tbody, tr3);
			append(tr3, td6);
			append(tr3, t35);
			append(tr3, td7);
			append(td7, t36);
			append(td7, t37);
			append(td7, t38);
			append(td7, t39);
			append(tbody, t40);
			if (if_block) if_block.m(tbody, null);
			append(div2, t41);
			append(div2, p);
		},
		p(ctx, dirty) {
			if (dirty & /*station*/ 16 && t2_value !== (t2_value = /*station*/ ctx[4].name + "")) set_data(t2, t2_value);
			if (dirty & /*station*/ 16 && t4_value !== (t4_value = /*station*/ ctx[4].typeLabel + "")) set_data(t4, t4_value);
			if (dirty & /*station*/ 16 && t6_value !== (t6_value = /*station*/ ctx[4].distKm.toFixed(1) + "")) set_data(t6, t6_value);

			if (dirty & /*station*/ 16 && t8_value !== (t8_value = (/*station*/ ctx[4].minAgo != null
			? ` · ${/*formatAgo*/ ctx[11](/*station*/ ctx[4].minAgo)}`
			: '') + "")) set_data(t8, t8_value);

			if (dirty & /*station*/ 16 && t10_value !== (t10_value = /*sm*/ ctx[26].emoji + "")) set_data(t10, t10_value);
			if (dirty & /*station*/ 16 && t12_value !== (t12_value = /*sm*/ ctx[26].label + "")) set_data(t12, t12_value);
			if (dirty & /*station*/ 16 && t14_value !== (t14_value = Math.round(/*station*/ ctx[4].risk.score) + "")) set_data(t14, t14_value);

			if (dirty & /*station*/ 16) {
				set_style(div1, "background", /*sm*/ ctx[26].color + "22");
			}

			if (dirty & /*station*/ 16) {
				set_style(div1, "color", /*sm*/ ctx[26].color);
			}

			if (dirty & /*station*/ 16 && t19_value !== (t19_value = /*station*/ ctx[4].tempC.toFixed(1) + "")) set_data(t19, t19_value);
			if (dirty & /*station*/ 16 && t23_value !== (t23_value = (/*station*/ ctx[4].humidityMeasured ? '' : ' (est.)') + "")) set_data(t23, t23_value);
			if (dirty & /*station*/ 16 && t25_value !== (t25_value = /*station*/ ctx[4].dewC.toFixed(1) + "")) set_data(t25, t25_value);
			if (dirty & /*station*/ 16 && t29_value !== (t29_value = (/*station*/ ctx[4].humidityMeasured ? '' : ' (est.)') + "")) set_data(t29, t29_value);
			if (dirty & /*station*/ 16 && t31_value !== (t31_value = Math.round(/*station*/ ctx[4].rh) + "")) set_data(t31, t31_value);
			if (dirty & /*station*/ 16 && t36_value !== (t36_value = (/*station*/ ctx[4].wind * 3.6).toFixed(0) + "")) set_data(t36, t36_value);
			if (dirty & /*station*/ 16 && t38_value !== (t38_value = /*station*/ ctx[4].wind.toFixed(1) + "")) set_data(t38, t38_value);

			if (/*station*/ ctx[4].pressure != null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_4(ctx);
					if_block.c();
					if_block.m(tbody, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(h3);
				detach(t1);
				detach(div2);
			}

			if (if_block) if_block.d();
		}
	};
}

// (125:24) {#if station.pressure != null}
function create_if_block_4(ctx) {
	let tr;
	let td0;
	let t1;
	let td1;
	let t2_value = Math.round(/*station*/ ctx[4].pressure) + "";
	let t2;
	let t3;

	return {
		c() {
			tr = element("tr");
			td0 = element("td");
			td0.textContent = "📊 Presión";
			t1 = space();
			td1 = element("td");
			t2 = text(t2_value);
			t3 = text(" hPa");
			attr(td0, "class", "svelte-12n8mf6");
			attr(td1, "class", "svelte-12n8mf6");
		},
		m(target, anchor) {
			insert(target, tr, anchor);
			append(tr, td0);
			append(tr, t1);
			append(tr, td1);
			append(td1, t2);
			append(td1, t3);
		},
		p(ctx, dirty) {
			if (dirty & /*station*/ 16 && t2_value !== (t2_value = Math.round(/*station*/ ctx[4].pressure) + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(tr);
			}
		}
	};
}

// (143:12) {#each timelineHours as h (h.ts)}
function create_each_block(key_1, ctx) {
	let div3;
	let div0;
	let t0_value = /*formatHour*/ ctx[10](/*h*/ ctx[22].ts) + "";
	let t0;
	let t1;
	let div1;
	let t2;
	let div2;
	let t3_value = /*h*/ ctx[22].tempC.toFixed(0) + "";
	let t3;
	let t4;
	let t5;
	let div3_title_value;

	return {
		key: key_1,
		first: null,
		c() {
			div3 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			div1 = element("div");
			t2 = space();
			div2 = element("div");
			t3 = text(t3_value);
			t4 = text("°");
			t5 = space();
			attr(div0, "class", "frost-hour__time svelte-12n8mf6");
			attr(div1, "class", "frost-hour__dot svelte-12n8mf6");
			set_style(div1, "background", /*hm*/ ctx[23].color);
			attr(div2, "class", "frost-hour__temp svelte-12n8mf6");
			attr(div3, "class", "frost-hour svelte-12n8mf6");
			attr(div3, "title", div3_title_value = "" + (/*formatDateTime*/ ctx[9](/*h*/ ctx[22].ts) + " · " + Math.round(/*h*/ ctx[22].score) + "/100"));
			toggle_class(div3, "frost-hour--night", /*h*/ ctx[22].isNight);
			this.first = div3;
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div0, t0);
			append(div3, t1);
			append(div3, div1);
			append(div3, t2);
			append(div3, div2);
			append(div2, t3);
			append(div2, t4);
			append(div3, t5);
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*timelineHours*/ 8 && t0_value !== (t0_value = /*formatHour*/ ctx[10](/*h*/ ctx[22].ts) + "")) set_data(t0, t0_value);

			if (dirty & /*timelineHours*/ 8) {
				set_style(div1, "background", /*hm*/ ctx[23].color);
			}

			if (dirty & /*timelineHours*/ 8 && t3_value !== (t3_value = /*h*/ ctx[22].tempC.toFixed(0) + "")) set_data(t3, t3_value);

			if (dirty & /*timelineHours*/ 8 && div3_title_value !== (div3_title_value = "" + (/*formatDateTime*/ ctx[9](/*h*/ ctx[22].ts) + " · " + Math.round(/*h*/ ctx[22].score) + "/100"))) {
				attr(div3, "title", div3_title_value);
			}

			if (dirty & /*timelineHours*/ 8) {
				toggle_class(div3, "frost-hour--night", /*h*/ ctx[22].isNight);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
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
	let div2;
	let label;
	let t4;
	let select;
	let option0;
	let option1;
	let t7;
	let button;
	let t9;
	let p;
	let t11;
	let t12;
	let mounted;
	let dispose;
	let if_block0 = /*location*/ ctx[0] && create_if_block_5(ctx);

	function select_block_type(ctx, dirty) {
		if (/*loading*/ ctx[5]) return create_if_block;
		if (/*error*/ ctx[6]) return create_if_block_1;
		if (/*assessment*/ ctx[2]) return create_if_block_2;
		return create_else_block;
	}

	function select_block_ctx(ctx, type) {
		if (type === create_if_block_2) return get_if_ctx_1(ctx);
		return ctx;
	}

	let current_block_type = select_block_type(ctx);
	let if_block1 = current_block_type(select_block_ctx(ctx, current_block_type));

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[7]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[7]}`;
			t3 = space();
			div2 = element("div");
			label = element("label");
			t4 = text("Modelo\n            ");
			select = element("select");
			option0 = element("option");
			option0.textContent = "ECMWF";
			option1 = element("option");
			option1.textContent = "GFS";
			t7 = space();
			button = element("button");
			button.textContent = "↻";
			t9 = space();
			p = element("p");
			p.textContent = "Hacé click en el mapa (o abrí el plugin con click derecho) para elegir la ubicación.";
			t11 = space();
			if (if_block0) if_block0.c();
			t12 = space();
			if_block1.c();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			option0.__value = "ecmwf";
			set_input_value(option0, option0.__value);
			option1.__value = "gfs";
			set_input_value(option1, option1.__value);
			attr(select, "class", "svelte-12n8mf6");
			if (/*model*/ ctx[1] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[14].call(select));
			attr(label, "class", "svelte-12n8mf6");
			attr(button, "class", "frost-refresh svelte-12n8mf6");
			attr(button, "title", "Actualizar");
			attr(div2, "class", "frost-controls svelte-12n8mf6");
			attr(p, "class", "frost-hint svelte-12n8mf6");
			attr(section, "class", "plugin__content frost-plugin svelte-12n8mf6");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, div2);
			append(div2, label);
			append(label, t4);
			append(label, select);
			append(select, option0);
			append(select, option1);
			select_option(select, /*model*/ ctx[1], true);
			append(div2, t7);
			append(div2, button);
			append(section, t9);
			append(section, p);
			append(section, t11);
			if (if_block0) if_block0.m(section, null);
			append(section, t12);
			if_block1.m(section, null);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[13]),
					listen(select, "change", /*select_change_handler*/ ctx[14]),
					listen(select, "change", /*reload*/ ctx[8]),
					listen(button, "click", /*reload*/ ctx[8])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*model*/ 2) {
				select_option(select, /*model*/ ctx[1]);
			}

			if (/*location*/ ctx[0]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_5(ctx);
					if_block0.c();
					if_block0.m(section, t12);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block1) {
				if_block1.p(select_block_ctx(ctx, current_block_type), dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type(select_block_ctx(ctx, current_block_type));

				if (if_block1) {
					if_block1.c();
					if_block1.m(section, null);
				}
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

			if (if_block0) if_block0.d();
			if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	const { title, name } = config;
	let model = 'ecmwf';
	let location = null;
	let assessment = null;
	let timelineHours = [];
	let station = null;
	let loading = false;
	let error = '';
	let requestToken = 0;

	const parseLatLon = params => {
		if (params && typeof params === 'object') {
			const p = params;
			const lat = typeof p.lat === 'string' ? parseFloat(p.lat) : p.lat;
			const lon = typeof p.lon === 'string' ? parseFloat(p.lon) : p.lon;

			if (typeof lat === 'number' && typeof lon === 'number' && isFinite(lat) && isFinite(lon)) {
				return { lat, lon };
			}
		}

		return null;
	};

	const load = async loc => {
		const myToken = ++requestToken;
		$$invalidate(5, loading = true);
		$$invalidate(6, error = '');
		$$invalidate(4, station = null);

		try {
			const hours = await fetchFrostData(model, loc, name);

			if (myToken !== requestToken) {
				return;
			}

			const now = Date.now();
			const result = assessUpcoming(hours, 36, now);

			if (!result) {
				$$invalidate(6, error = `El modelo ${model.toUpperCase()} no devolvió datos para este punto ` + `(puede estar actualizándose). Probá con otro modelo o reintentá en unos minutos.`);
				$$invalidate(2, assessment = null);
				$$invalidate(3, timelineHours = []);
			} else {
				$$invalidate(2, assessment = result);
				$$invalidate(3, timelineHours = result.hours.filter(h => h.ts >= now - 3600 * 1000).slice(0, 24));
				const curHour = result.hours.reduce((a, b) => Math.abs(b.ts - now) < Math.abs(a.ts - now) ? b : a);
				loadStation(loc, curHour.clouds, curHour.isNight, now, myToken);
			}
		} catch(e) {
			if (myToken === requestToken) {
				$$invalidate(6, error = 'Error al obtener el pronóstico. Intentá nuevamente.');
				console.error('[riesgo-heladas]', e);
			}
		} finally {
			if (myToken === requestToken) {
				$$invalidate(5, loading = false);
			}
		}
	};

	const loadStation = async (loc, clouds, isNight, nowTs, token) => {
		try {
			const st = await fetchNearestStation(loc, { clouds, isNight, nowTs });

			if (token === requestToken) {
				$$invalidate(4, station = st);
			}
		} catch(e) {
			console.warn('[riesgo-heladas] estación no disponible', e);
		}
	};

	const reload = () => {
		if (location) {
			load(location);
		}
	};

	const formatDateTime = ts => new Date(ts).toLocaleString('es', {
		weekday: 'short',
		hour: '2-digit',
		minute: '2-digit'
	});

	const formatHour = ts => new Date(ts).toLocaleTimeString('es', { hour: '2-digit' });

	const formatAgo = min => {
		if (min < 1) {
			return 'recién';
		}

		if (min < 60) {
			return `hace ${Math.round(min)} min`;
		}

		return `hace ${Math.floor(min / 60)} h`;
	};

	const onSingleclick = ev => {
		$$invalidate(0, location = { lat: ev.lat, lon: ev.lon });
	};

	const onopen = params => {
		const loc = parseLatLon(params);

		if (loc) {
			$$invalidate(0, location = loc);
		} else if (!location && map && typeof map.getCenter === 'function') {
			const c = map.getCenter();
			$$invalidate(0, location = { lat: c.lat, lon: c.lng });
		}
	};

	onMount(() => {
		singleclick.on(name, onSingleclick);

		if (!location && map && typeof map.getCenter === 'function') {
			const c = map.getCenter();
			$$invalidate(0, location = { lat: c.lat, lon: c.lng });
		}
	});

	onDestroy(() => {
		singleclick.off(name, onSingleclick);
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	function select_change_handler() {
		model = select_value(this);
		$$invalidate(1, model);
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*location*/ 1) {
			if (location) {
				load(location);
			}
		}
	};

	return [
		location,
		model,
		assessment,
		timelineHours,
		station,
		loading,
		error,
		title,
		reload,
		formatDateTime,
		formatHour,
		formatAgo,
		onopen,
		click_handler,
		select_change_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 12 }, add_css);
	}

	get onopen() {
		return this.$$.ctx[12];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
