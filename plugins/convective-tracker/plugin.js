const __pluginConfig =  {
  "name": "windy-plugin-convective-tracker",
  "version": "1.1.0",
  "icon": "🌩️",
  "title": "Convective Tracker",
  "description": "Rastreamento manual de células convectivas e extrapolação de movimento por até 120 minutos.",
  "author": "Andrew Lemos",
  "repository": "https://github.com/andrewlemos/plugin-convective-tracker",
  "desktopUI": "rhpane",
  "desktopWidth": 430,
  "mobileUI": "fullscreen",
  "routerPath": "/convective-tracker",
  "listenToSingleclick": true,
  "private": false,
  "built": 1795606195275,
  "builtReadable": "2026-11-25T11:29:55.275Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import * as singleclickModule from '@windy/singleclick';
const singleclickModule = W.singleclick;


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

// TODO figure out if we still want to support
// shorthand events, or if we want to implement
// a real bubbling mechanism
/**
 * @param component
 * @param event
 * @returns {void}
 */
function bubble(component, event) {
	const callbacks = component.$$.callbacks[event.type];
	if (callbacks) {
		// @ts-ignore
		callbacks.slice().forEach((fn) => fn.call(this, event));
	}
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
    name: 'windy-plugin-convective-tracker',
    version: '1.1.0',
    icon: '🌩️',
    title: 'Convective Tracker',
    description: 'Rastreamento manual de células convectivas e extrapolação de movimento por até 120 minutos.',
    author: 'Andrew Lemos',
    repository: 'https://github.com/andrewlemos/plugin-convective-tracker',
    desktopUI: 'rhpane',
    desktopWidth: 430,
    mobileUI: 'fullscreen',
    routerPath: '/convective-tracker',
    listenToSingleclick: true,
    private: false
};

const EARTH_RADIUS_KM = 6371.0088;
const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
function distanceKm(a, b) {
    const p1 = a.lat * RAD, p2 = b.lat * RAD;
    const dp = (b.lat - a.lat) * RAD, dl = (b.lon - a.lon) * RAD;
    const h = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(Math.min(1, h)));
}
function bearingDeg(a, b) {
    const p1 = a.lat * RAD, p2 = b.lat * RAD, dl = (b.lon - a.lon) * RAD;
    const y = Math.sin(dl) * Math.cos(p2);
    const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) * DEG + 360) % 360;
}
function segment(a, b) {
    const durationMin = (b.timestamp - a.timestamp) / 60000;
    if (!(durationMin > 0)) throw new Error('Os horários dos pontos precisam ser crescentes e distintos.');
    const distance = distanceKm(a, b);
    return {
        distanceKm: distance,
        durationMin,
        speedKmh: distance / (durationMin / 60),
        bearingDeg: bearingDeg(a, b)
    };
}
/**
 * Constante de relaxação da aceleração (s).
 * A aceleração observada decai exponencialmente — células convectivas não mantêm
 * a mesma taxa de aceleração/desaceleração por horas.
 */ const ACCEL_TAU_S = 30 * 60;
/** Faixa meteorológica realista para movimento de células (km/h). */ const V_CLAMP_MIN = 3;
const V_CLAMP_MAX = 100;
/**
 * Fator máximo de variação da velocidade assintótica em relação a v0.
 * Antes: 2.5× (podia quase triplicar a velocidade projetada — causa clássica de
 * polígono "muito à frente"). Agora: variação limitada a ±40%.
 */ const V_MIN_FACTOR = 0.6;
const V_MAX_FACTOR = 1.4;
/**
 * |Aceleração| máxima admitida (m/s²).
 * ≈ 8 km/h de variação em 30 min — acima disso costuma ser ruído de marcação
 * (borda da célula em vez do centroide) e não movimento real do sistema.
 */ const A_MAX_MPS2 = 0.00075;
/** Erro típico de marcação manual da posição de uma célula (km, por componente). */ const POSITION_ERROR_KM = 2;
function clamp(x, lo, hi) {
    return Math.min(hi, Math.max(lo, x));
}
function terminalSpeed(v0, a) {
    // v∞ = v0 + a·τ, limitado a uma faixa estreita em torno de v0
    return clamp(v0 + a * ACCEL_TAU_S, V_MIN_FACTOR * v0, V_MAX_FACTOR * v0);
}
/** Velocidade (m/s) após t segundos, com aceleração amortecida. */ function speedAtMps(v0, a, tSec) {
    if (!(tSec > 0) || a === 0) return Math.max(0, v0);
    const vInf = terminalSpeed(v0, a);
    return v0 + (vInf - v0) * (1 - Math.exp(-tSec / ACCEL_TAU_S));
}
/**
 * Deslocamento (m) após t segundos.
 * Integra v(t) = v0 + (v∞−v0)(1−e^(−t/τ)).
 * Com a=0 reduz-se a s = v0·t (velocidade constante do último trecho).
 */ function displacementM(v0, a, tSec) {
    if (!(tSec > 0)) return 0;
    if (a === 0) return Math.max(0, v0) * tSec;
    const vInf = terminalSpeed(v0, a);
    return v0 * tSec + (vInf - v0) * (tSec - ACCEL_TAU_S * (1 - Math.exp(-tSec / ACCEL_TAU_S)));
}
function destination(origin, bearing, distanceKmValue, timestamp) {
    const delta = distanceKmValue / EARTH_RADIUS_KM;
    const theta = bearing * RAD;
    const lat1 = origin.lat * RAD;
    const lon1 = origin.lon * RAD;
    const lat2 = Math.asin(Math.sin(lat1) * Math.cos(delta) + Math.cos(lat1) * Math.sin(delta) * Math.cos(theta));
    const lon2 = lon1 + Math.atan2(Math.sin(theta) * Math.sin(delta) * Math.cos(lat1), Math.cos(delta) - Math.sin(lat1) * Math.sin(lat2));
    return {
        lat: lat2 * DEG,
        lon: (lon2 * DEG + 540) % 360 - 180,
        timestamp
    };
}
function wrap180(d) {
    return (d + 540) % 360 - 180;
}
/**
 * Estima o movimento da célula.
 *
 * MODELO CORRIGIDO (v2):
 * 1) Velocidade de projeção = velocidade do ÚLTIMO trecho (mais representativa do
 *    movimento atual). A regressão sobre todas as posições era a média temporal
 *    do trajeto: em células que desaceleram (comportamento comum), a média fica
 *    sistematicamente maior que a velocidade atual → polígono à frente da realidade.
 * 2) Direção = azimute do último trecho, suavizado com a regressão vetorial quando
 *    há ≥3 pontos (reduz ruído de marcação sem puxar a velocidade para a média).
 * 3) Aceleração: com ≥3 pontos (pelo menos 2 trechos), calcula-se a diferença de
 *    velocidade entre o penúltimo e o último trecho, dividida pelo intervalo de
 *    tempo entre os centros dos trechos. Aplica-se amortecimento e tetos físicos.
 * 4) Limites meteorológicos: velocidade clampada em 3–100 km/h; |a| ≤ 0.00075 m/s².
 */ function analyzeMotion(input, horizonMin = 120, stepMin = 15) {
    if (input.length < 2) throw new Error('Marque pelo menos dois pontos da mesma célula.');
    const points = [
        ...input
    ].sort((a, b)=>a.timestamp - b.timestamp);
    const intervals = points.slice(1).map((p, i)=>segment(points[i], p));
    const origin = points[points.length - 1];
    const lastInterval = intervals[intervals.length - 1];
    // --- velocidade de projeção: ÚLTIMO trecho (não a média do trajeto) ---
    let speedKmh = clamp(lastInterval.speedKmh, V_CLAMP_MIN, V_CLAMP_MAX);
    let bearing = lastInterval.bearingDeg;
    // --- direção estável por regressão vetorial (não altera a velocidade) ---
    // Plano local em km, centrado na última posição; tempo em horas relativas ao fim.
    if (points.length >= 3) {
        const kx = RAD * EARTH_RADIUS_KM * Math.cos(origin.lat * RAD);
        const ky = RAD * EARTH_RADIUS_KM;
        const th = points.map((p)=>(p.timestamp - origin.timestamp) / 3600000);
        const xs = points.map((p)=>(p.lon - origin.lon) * kx);
        const ys = points.map((p)=>(p.lat - origin.lat) * ky);
        const n = points.length;
        const tBar = th.reduce((s, v)=>s + v, 0) / n;
        const xBar = xs.reduce((s, v)=>s + v, 0) / n;
        const yBar = ys.reduce((s, v)=>s + v, 0) / n;
        let sxx = 0;
        let sxt = 0;
        let syt = 0;
        for(let i = 0; i < n; i++){
            sxx += (th[i] - tBar) ** 2;
            sxt += (th[i] - tBar) * (xs[i] - xBar);
            syt += (th[i] - tBar) * (ys[i] - yBar);
        }
        if (sxx > 1e-12) {
            const vx = sxt / sxx; // km/h leste
            const vy = syt / sxx; // km/h norte
            const regSpeed = Math.hypot(vx, vy);
            if (regSpeed > 0.5) {
                // Suaviza só a direção: mistura 70% último trecho + 30% regressão
                const regBearing = (Math.atan2(vx, vy) * DEG + 360) % 360;
                const dAng = wrap180(regBearing - lastInterval.bearingDeg);
                bearing = (lastInterval.bearingDeg + 0.3 * dAng + 360) % 360;
            }
        }
    }
    // incerteza estatística da velocidade (erro de marcação / Δt efetivo do último trecho)
    const lastDtH = lastInterval.durationMin / 60;
    const speedSigmaKmh = lastDtH > 0 ? Math.SQRT2 * POSITION_ERROR_KM / lastDtH : POSITION_ERROR_KM * 10;
    // --- aceleração a partir dos dois últimos trechos ---
    let acceleration = null;
    let previousSpeed = null;
    let regime = 'Velocidade constante';
    let method;
    if (intervals.length >= 2) {
        previousSpeed = intervals[intervals.length - 2].speedKmh;
    }
    if (points.length === 2) {
        method = '2 posições: velocidade e direção do único trecho (aceleração não estimada)';
        acceleration = 0;
    } else {
        // v_prev (penúltimo trecho) e v_last (último trecho)
        const prev = intervals[intervals.length - 2];
        const last = intervals[intervals.length - 1];
        previousSpeed = prev.speedKmh;
        // Tempo entre os centros dos dois trechos (horas)
        const tMidPrev = (points[points.length - 3].timestamp + points[points.length - 2].timestamp) / 2;
        const tMidLast = (points[points.length - 2].timestamp + points[points.length - 1].timestamp) / 2;
        const dtH = (tMidLast - tMidPrev) / 3600000;
        if (dtH > 0.02) {
            // (km/h)/h → m/s² : 1 (km/h)/h = 1/12960 m/s²
            const slopeKmhPerH = (last.speedKmh - prev.speedKmh) / dtH;
            let aRaw = slopeKmhPerH / 12960;
            // Erro-padrão aproximado da aceleração (propagação do erro de marcação)
            const svPrev = Math.SQRT2 * POSITION_ERROR_KM / (prev.durationMin / 60);
            const svLast = Math.SQRT2 * POSITION_ERROR_KM / (last.durationMin / 60);
            const aSigma = Math.hypot(svPrev, svLast) / dtH / 12960;
            // Só aplica se a tendência superar o ruído de marcação e estiver em faixa física
            if (Math.abs(aRaw) > 1.5 * aSigma) {
                aRaw = clamp(aRaw, -A_MAX_MPS2, A_MAX_MPS2);
                acceleration = aRaw;
                regime = aRaw > 0 ? 'Acelerando' : 'Desacelerando';
                method = `${points.length} posições: velocidade do último trecho; ` + `aceleração dos 2 últimos trechos (${regime.toLowerCase()})`;
            } else {
                acceleration = 0;
                method = `${points.length} posições: velocidade do último trecho; ` + `sem evidência de aceleração acima do ruído de marcação`;
            }
        } else {
            acceleration = 0;
            method = `${points.length} posições: velocidade do último trecho; ` + `intervalo entre trechos curto demais para estimar aceleração`;
        }
    }
    // Velocidade de partida da projeção = último trecho (já clampada)
    const v0 = speedKmh / 3.6; // m/s
    const a = acceleration ?? 0;
    const forecast = [];
    for(let minute = stepMin; minute <= horizonMin; minute += stepMin){
        const t = minute * 60;
        const distanceM = displacementM(v0, a, t);
        const speedMps = speedAtMps(v0, a, t);
        const pos = destination(origin, bearing, distanceM / 1000, origin.timestamp + t * 1000);
        forecast.push({
            ...pos,
            minutesAhead: minute,
            speedKmh: clamp(speedMps * 3.6, 0, V_CLAMP_MAX * V_MAX_FACTOR)
        });
    }
    return {
        speedKmh,
        previousSpeedKmh: previousSpeed,
        bearingDeg: bearing,
        accelerationMps2: acceleration,
        regime,
        forecast,
        intervals,
        method,
        speedSigmaKmh
    };
}
/**
 * Modelo da área provável de posição (setor anular) em função do tempo.
 *
 * - Centro = deslocamento cinemático a partir da velocidade do ÚLTIMO trecho
 *   (+ aceleração amortecida dos dois últimos trechos, se significativa).
 * - Faixa radial: inclui a hipótese de velocidade constante e cresce com o tempo.
 * - Incerteza angular baseada no desvio de azimutes observados e no erro de marcação.
 */ function buildAreaModel(points) {
    const sorted = [
        ...points
    ].sort((a, b)=>a.timestamp - b.timestamp);
    const analysis = analyzeMotion(sorted, 15, 15);
    const origin = sorted[sorted.length - 1];
    const speeds = analysis.intervals.map((i)=>i.speedKmh);
    const meanSpeed = speeds.reduce((a, b)=>a + b, 0) / speeds.length;
    const noiseRel = analysis.speedKmh > 0.5 ? 2 * analysis.speedSigmaKmh / analysis.speedKmh : 0.5;
    let spreadRel = 0;
    let devDeg = 0;
    if (speeds.length >= 2 && meanSpeed > 0.5) {
        spreadRel = (Math.max(...speeds) - Math.min(...speeds)) / 2 / meanSpeed;
        devDeg = Math.max(...analysis.intervals.map((i)=>Math.abs(wrap180(i.bearingDeg - analysis.bearingDeg))));
    }
    // Faixa de incerteza um pouco mais contida (15–40%) — evita "bolha" enorme à frente
    const fv = Math.min(0.4, Math.max(0.15, spreadRel, noiseRel));
    const dTheta = Math.min(35, Math.max(10, devDeg, Math.atan(noiseRel) * DEG));
    const v0 = analysis.speedKmh / 3.6;
    const a = analysis.accelerationMps2 ?? 0;
    const at = (minutes)=>{
        const growth = 0.85 + 0.35 * (minutes / 120);
        const r = displacementM(v0, a, minutes * 60) / 1000;
        // Hipótese de velocidade constante do último trecho (referência)
        const rConst = analysis.speedKmh * (minutes / 60);
        const rLow = Math.min(r, rConst);
        const rHigh = Math.max(r, rConst);
        return {
            centerKm: r,
            rMaxKm: rHigh * (1 + fv * growth) + 2,
            rMinKm: Math.max(0, rLow * (1 - fv * growth) - 2),
            halfDeg: Math.min(50, dTheta * growth)
        };
    };
    return {
        origin,
        bearingDeg: analysis.bearingDeg,
        speedKmh: analysis.speedKmh,
        analysis,
        at
    };
}
function projectionAreas(points, minutesList) {
    const model = buildAreaModel(points);
    const { origin, bearingDeg: brg } = model;
    const areas = [];
    for (const minutes of minutesList){
        const ar = model.at(minutes);
        const n = 18;
        const ring = [];
        for(let i = 0; i <= n; i++){
            const b = brg - ar.halfDeg + 2 * ar.halfDeg * i / n;
            const p = destination(origin, b, ar.rMaxKm, origin.timestamp);
            ring.push([
                p.lat,
                p.lon
            ]);
        }
        for(let i = n; i >= 0; i--){
            const b = brg - ar.halfDeg + 2 * ar.halfDeg * i / n;
            const p = destination(origin, b, ar.rMinKm, origin.timestamp);
            ring.push([
                p.lat,
                p.lon
            ]);
        }
        const ts = origin.timestamp + minutes * 60000;
        const c = destination(origin, brg, ar.centerKm, ts);
        areas.push({
            minutes,
            timestamp: ts,
            center: {
                lat: c.lat,
                lon: c.lon
            },
            ring,
            distanceKm: ar.centerKm,
            alongHalfKm: (ar.rMaxKm - ar.rMinKm) / 2,
            crossHalfKm: ar.rMaxKm * Math.tan(Math.min(ar.halfDeg, 80) * RAD),
            bearingHalfDeg: ar.halfDeg
        });
    }
    return areas;
}
function assessArrival(points, target, horizonMin = 120) {
    const model = buildAreaModel(points);
    const { origin } = model;
    const tgt = {
        lat: target.lat,
        lon: target.lon,
        timestamp: origin.timestamp
    };
    const d = distanceKm(origin, tgt);
    const offAxis = d < 0.05 ? 0 : Math.abs(wrap180(bearingDeg(origin, tgt) - model.bearingDeg));
    const end = model.at(horizonMin);
    const base = {
        distanceKm: d,
        offAxisDeg: offAxis,
        maxHalfDeg: end.halfDeg,
        maxReachKm: end.rMaxKm,
        horizonMin,
        originTimestamp: origin.timestamp
    };
    let enter = null;
    let leave = null;
    for(let t = 0.5; t <= horizonMin + 1e-9; t += 0.5){
        const ar = model.at(t);
        const angleOk = d < 1 || offAxis <= ar.halfDeg;
        if (angleOk && d >= ar.rMinKm && d <= ar.rMaxKm) {
            if (enter === null) enter = t;
            leave = t;
        }
    }
    if (enter !== null && leave !== null) {
        let centerMin = null;
        if (model.at(horizonMin).centerKm >= d) {
            let lo = 0;
            let hi = horizonMin;
            for(let i = 0; i < 50; i++){
                const mid = (lo + hi) / 2;
                if (model.at(mid).centerKm < d) lo = mid;
                else hi = mid;
            }
            if (d < 1 || offAxis <= model.at(hi).halfDeg) centerMin = hi;
        }
        return {
            ...base,
            status: 'reaches',
            enterMin: enter,
            leaveMin: leave,
            centerMin
        };
    }
    const crossTrack = offAxis >= 90 ? d : d * Math.sin(offAxis * RAD);
    let reason = 'indefinido';
    if (offAxis >= 90) reason = 'atras';
    else if (offAxis > end.halfDeg) reason = 'lateral';
    else if (d > end.rMaxKm) reason = 'alcance';
    return {
        ...base,
        status: 'not',
        reason,
        crossTrackKm: crossTrack
    };
}
/** Usa as posições anteriores para prever a última posição marcada e mede o erro. */ function backtestLast(points) {
    const sorted = [
        ...points
    ].sort((a, b)=>a.timestamp - b.timestamp);
    if (sorted.length < 3) return null;
    const prior = sorted.slice(0, -1);
    const observed = sorted[sorted.length - 1];
    const an = analyzeMotion(prior, 15, 15);
    const base = prior[prior.length - 1];
    const spanMin = (observed.timestamp - base.timestamp) / 60000;
    const predictedKm = displacementM(an.speedKmh / 3.6, an.accelerationMps2 ?? 0, spanMin * 60) / 1000;
    const obsDist = distanceKm(base, observed);
    const delta = wrap180(bearingDeg(base, observed) - an.bearingDeg) * RAD;
    const obsAlong = obsDist * Math.cos(delta);
    const cross = Math.abs(obsDist * Math.sin(delta));
    const along = predictedKm - obsAlong;
    return {
        alongKm: along,
        crossKm: cross,
        missKm: Math.hypot(along, cross),
        spanMin,
        pointsUsed: prior.length
    };
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1qlkqm6", ".tracker.svelte-1qlkqm6.svelte-1qlkqm6{color:#e7edf6;padding-bottom:28px}.heading.svelte-1qlkqm6.svelte-1qlkqm6{padding:8px 0 18px;border-bottom:1px solid #293548;margin-bottom:16px}.eyebrow.svelte-1qlkqm6.svelte-1qlkqm6{color:#63b3ed;font-size:10px;letter-spacing:1.6px;font-weight:800}h2.svelte-1qlkqm6.svelte-1qlkqm6{font-size:23px;margin:5px 0;color:#f8fafc;font-weight:750}.heading.svelte-1qlkqm6 p.svelte-1qlkqm6{color:#9aa9bd;font-size:12px;margin:0}.statusbar.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;align-items:center;gap:10px;background:#111d2d;border:1px solid #26374e;border-radius:9px;padding:11px;margin-bottom:20px}.statusbar.svelte-1qlkqm6 strong.svelte-1qlkqm6{display:block;font-size:9px;letter-spacing:.7px;color:#a8bad0}.statusbar.svelte-1qlkqm6 small.svelte-1qlkqm6{display:block;margin-top:3px;color:#f1f5f9;font-size:12px}.status-dot.svelte-1qlkqm6.svelte-1qlkqm6,.regime-dot.svelte-1qlkqm6.svelte-1qlkqm6{width:8px;height:8px;flex:0 0 8px;border-radius:50%;background:#64748b}.status-dot.live.svelte-1qlkqm6.svelte-1qlkqm6{background:#22c55e;box-shadow:0 0 0 4px #22c55e22}.pill.svelte-1qlkqm6.svelte-1qlkqm6{border:1px solid #31506c;color:#7dd3fc;font-size:9px;padding:4px 7px;border-radius:20px;letter-spacing:1px}.spacer.svelte-1qlkqm6.svelte-1qlkqm6{flex:1}.section-title.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;gap:9px;align-items:center;color:#c6d3e2;font-size:11px;font-weight:800;letter-spacing:1px;margin:20px 0 11px}.section-title.svelte-1qlkqm6 span.svelte-1qlkqm6{color:#38bdf8;font-variant-numeric:tabular-nums}.section-title.compact.svelte-1qlkqm6.svelte-1qlkqm6{margin-top:20px}.control-row.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;gap:8px}button.svelte-1qlkqm6.svelte-1qlkqm6{border:0;border-radius:6px;padding:10px 12px;font-weight:700;font-size:12px;cursor:pointer}button.svelte-1qlkqm6.svelte-1qlkqm6:disabled{opacity:.4;cursor:not-allowed}.primary.svelte-1qlkqm6.svelte-1qlkqm6{background:#0284c7;color:white;flex:1}.capture.svelte-1qlkqm6.svelte-1qlkqm6{background:#25354a;color:#dbeafe;flex:1;border:1px solid #40536b}.capture.armed.svelte-1qlkqm6.svelte-1qlkqm6{background:#7f1d1d;border-color:#ef4444;color:#fff}.hint.svelte-1qlkqm6.svelte-1qlkqm6{color:#92a3b8;font-size:11px;line-height:1.55;margin:9px 0 14px}.field-label.svelte-1qlkqm6.svelte-1qlkqm6{display:block;font-size:9px;letter-spacing:1px;color:#93a4b8;margin:13px 0 6px;font-weight:800}select.svelte-1qlkqm6.svelte-1qlkqm6,input.svelte-1qlkqm6.svelte-1qlkqm6{box-sizing:border-box;width:100%;color:#edf4fb;background:#111d2d;border:1px solid #34465d;border-radius:6px;padding:9px 10px;font-size:12px}option.svelte-1qlkqm6.svelte-1qlkqm6{background:#111d2d}.cell-tools.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;gap:8px;margin-top:8px}.cell-tools.svelte-1qlkqm6 input.svelte-1qlkqm6{flex:1}.small.svelte-1qlkqm6.svelte-1qlkqm6{padding:8px 10px}.danger.svelte-1qlkqm6.svelte-1qlkqm6{background:#4b2028;color:#fecaca}.metrics.svelte-1qlkqm6.svelte-1qlkqm6{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:12px}.metrics.svelte-1qlkqm6>div.svelte-1qlkqm6{background:#111d2d;border:1px solid #27384e;border-radius:7px;padding:10px;min-width:0}.metrics.svelte-1qlkqm6 small.svelte-1qlkqm6{display:block;color:#8fa2b9;font-size:9px;letter-spacing:.7px;margin-bottom:6px}.metrics.svelte-1qlkqm6 strong.svelte-1qlkqm6{color:#f8fafc;font-size:18px;font-variant-numeric:tabular-nums}.metrics.svelte-1qlkqm6 i.svelte-1qlkqm6{color:#9fb0c4;font-size:9px;font-style:normal}.analysis-banner.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;align-items:center;gap:9px;background:#15283a;border:1px solid #2a4861;padding:10px;border-radius:7px;margin-top:9px}.analysis-banner.svelte-1qlkqm6 strong.svelte-1qlkqm6{display:block;font-size:12px;color:#e0f2fe}.analysis-banner.svelte-1qlkqm6 small.svelte-1qlkqm6{display:block;font-size:10px;color:#93a9bf;margin-top:3px;line-height:1.4}.regime-dot.svelte-1qlkqm6.svelte-1qlkqm6{background:#94a3b8}.regime-dot.accelerating.svelte-1qlkqm6.svelte-1qlkqm6{background:#22c55e}.regime-dot.decelerating.svelte-1qlkqm6.svelte-1qlkqm6{background:#f59e0b}.empty-analysis.svelte-1qlkqm6.svelte-1qlkqm6{background:#111d2d;border:1px dashed #3b4c62;color:#9fb0c4;border-radius:7px;padding:13px;font-size:11px;line-height:1.5;margin-top:10px}.point-list.svelte-1qlkqm6.svelte-1qlkqm6{border:1px solid #27384e;border-radius:7px;overflow:hidden}.point-row.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;align-items:center;gap:9px;padding:8px 10px;border-bottom:1px solid #27384e}.point-row.svelte-1qlkqm6.svelte-1qlkqm6:last-child{border-bottom:0}.point-index.svelte-1qlkqm6.svelte-1qlkqm6{width:22px;height:22px;display:grid;place-items:center;border-radius:50%;background:#20344a;color:#7dd3fc;font-size:10px;font-weight:800}.point-info.svelte-1qlkqm6.svelte-1qlkqm6{flex:1;min-width:0}.point-info.svelte-1qlkqm6 strong.svelte-1qlkqm6,.point-info.svelte-1qlkqm6 small.svelte-1qlkqm6{display:block}.point-info.svelte-1qlkqm6 strong.svelte-1qlkqm6{font-size:11px;color:#e2e8f0}.point-info.svelte-1qlkqm6 small.svelte-1qlkqm6{font-size:10px;color:#8fa2b9;margin-top:3px}.icon-button.svelte-1qlkqm6.svelte-1qlkqm6{padding:2px 8px;background:transparent;color:#fca5a5;font-size:20px}.horizon-row.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;align-items:center;gap:10px;color:#a8b8cb;font-size:11px}.horizon-buttons.svelte-1qlkqm6.svelte-1qlkqm6{display:flex;gap:6px;margin-top:8px}.horizon-buttons.svelte-1qlkqm6 button.svelte-1qlkqm6{flex:1;background:#1b2b3f;color:#cfe3f7;border:1px solid #34465d;padding:9px 4px}.horizon-buttons.svelte-1qlkqm6 button.active.svelte-1qlkqm6{background:#0284c7;color:#fff;border-color:#38bdf8}.status-msg.svelte-1qlkqm6.svelte-1qlkqm6{background:#10261c;border:1px solid #1f6b45;color:#bbf7d0;padding:8px 10px;border-radius:6px;font-size:11px;line-height:1.45;margin-top:8px}.forecast-list.svelte-1qlkqm6.svelte-1qlkqm6{margin-top:8px;border:1px solid #27384e;border-radius:7px;overflow:hidden}.forecast-list.svelte-1qlkqm6>div.svelte-1qlkqm6{display:grid;grid-template-columns:55px 1fr 65px;gap:5px;align-items:center;padding:8px;border-bottom:1px solid #27384e;font-size:10px}.forecast-list.svelte-1qlkqm6>div.svelte-1qlkqm6:last-child{border:0}.forecast-list.svelte-1qlkqm6 span.svelte-1qlkqm6{color:#7dd3fc;font-weight:800}.forecast-list.svelte-1qlkqm6 strong.svelte-1qlkqm6{color:#e2e8f0;font-weight:600}.forecast-list.svelte-1qlkqm6 small.svelte-1qlkqm6{color:#9aabc0;text-align:right}.secondary.svelte-1qlkqm6.svelte-1qlkqm6{background:#26384e;color:#dbeafe;border:1px solid #40536b;flex:1}.arrival-grid.svelte-1qlkqm6.svelte-1qlkqm6{display:grid;grid-template-columns:1fr 1fr;gap:8px}.arrival-grid.svelte-1qlkqm6 label.svelte-1qlkqm6{color:#9fb0c4;font-size:10px}.arrival-grid.svelte-1qlkqm6 input.svelte-1qlkqm6{margin-top:5px}.small-btn.svelte-1qlkqm6.svelte-1qlkqm6{flex:0 0 auto;padding:10px 14px}.arrival-result.hit.svelte-1qlkqm6.svelte-1qlkqm6{background:#3a1517;border-color:#b91c1c;color:#fecaca}.arrival-result.miss.svelte-1qlkqm6.svelte-1qlkqm6{background:#10261c;border-color:#1f6b45;color:#bbf7d0}.arrival-result.neutral.svelte-1qlkqm6.svelte-1qlkqm6{background:#1a2535;border-color:#34465d;color:#cbd5e1}.arrival-result.svelte-1qlkqm6 strong.svelte-1qlkqm6{display:block;font-size:12px;margin-bottom:5px}.arrival-result.svelte-1qlkqm6 p.svelte-1qlkqm6{margin:4px 0 0}.arrival-result.svelte-1qlkqm6.svelte-1qlkqm6{background:#123047;border:1px solid #25617f;color:#bae6fd;padding:10px;border-radius:7px;margin-top:9px;font-size:11px;line-height:1.5}.disclaimer.svelte-1qlkqm6.svelte-1qlkqm6{margin-top:23px;padding:12px;border-left:3px solid #d97706;background:#2a241a;border-radius:4px}.disclaimer.svelte-1qlkqm6 strong.svelte-1qlkqm6{color:#fbbf24;font-size:9px;letter-spacing:1px}.backtest.svelte-1qlkqm6.svelte-1qlkqm6{margin-top:8px;padding:8px 10px;border:1px dashed #34465d;border-radius:6px;color:#cbd5e1;font-size:10.5px;line-height:1.5}.credits.svelte-1qlkqm6.svelte-1qlkqm6{margin-top:14px;padding-top:10px;border-top:1px solid #243447;text-align:center;font-size:10px;letter-spacing:.4px;color:#7f93a9}.disclaimer.svelte-1qlkqm6 p.svelte-1qlkqm6{color:#d6c7a9;font-size:10px;line-height:1.55;margin:6px 0 0}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[63] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[66] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[69] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[72] = list[i];
	child_ctx[74] = i;
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[75] = list[i];
	return child_ctx;
}

// (26:2) {#if statusMsg}
function create_if_block_10(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*statusMsg*/ ctx[10]);
			attr(div, "class", "status-msg svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*statusMsg*/ 1024) set_data(t, /*statusMsg*/ ctx[10]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (93:2) {:else}
function create_else_block_2(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Crie uma célula para iniciar o acompanhamento.";
			attr(div, "class", "empty-analysis svelte-1qlkqm6");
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

// (29:2) {#if cells.length}
function create_if_block_4(ctx) {
	let label;
	let t1;
	let select;
	let t2;
	let if_block_anchor;
	let mounted;
	let dispose;
	let each_value_4 = ensure_array_like(/*cells*/ ctx[0]);
	let each_blocks = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	let if_block = /*selectedCell*/ ctx[7] && create_if_block_5(ctx);

	return {
		c() {
			label = element("label");
			label.textContent = "CÉLULA EM ANÁLISE";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t2 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(label, "class", "field-label svelte-1qlkqm6");
			attr(label, "for", "cell-select");
			attr(select, "id", "cell-select");
			attr(select, "class", "svelte-1qlkqm6");
			if (/*selectedId*/ ctx[1] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[40].call(select));
		},
		m(target, anchor) {
			insert(target, label, anchor);
			insert(target, t1, anchor);
			insert(target, select, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select, null);
				}
			}

			select_option(select, /*selectedId*/ ctx[1], true);
			insert(target, t2, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(select, "change", /*select_change_handler*/ ctx[40]),
					listen(select, "change", /*refreshAnalysis*/ ctx[22])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cells*/ 1) {
				each_value_4 = ensure_array_like(/*cells*/ ctx[0]);
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_4.length;
			}

			if (dirty[0] & /*selectedId, cells*/ 3) {
				select_option(select, /*selectedId*/ ctx[1]);
			}

			if (/*selectedCell*/ ctx[7]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_5(ctx);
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
				detach(label);
				detach(t1);
				detach(select);
				detach(t2);
				detach(if_block_anchor);
			}

			destroy_each(each_blocks, detaching);
			if (if_block) if_block.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (32:6) {#each cells as cell}
function create_each_block_4(ctx) {
	let option;
	let t0_value = /*cell*/ ctx[75].name + "";
	let t0;
	let t1;
	let t2_value = /*cell*/ ctx[75].points.length + "";
	let t2;
	let t3;
	let option_value_value;

	return {
		c() {
			option = element("option");
			t0 = text(t0_value);
			t1 = text(" · ");
			t2 = text(t2_value);
			t3 = text(" ponto(s)");
			option.__value = option_value_value = /*cell*/ ctx[75].id;
			set_input_value(option, option.__value);
			attr(option, "class", "svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t0);
			append(option, t1);
			append(option, t2);
			append(option, t3);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*cells*/ 1 && t0_value !== (t0_value = /*cell*/ ctx[75].name + "")) set_data(t0, t0_value);
			if (dirty[0] & /*cells*/ 1 && t2_value !== (t2_value = /*cell*/ ctx[75].points.length + "")) set_data(t2, t2_value);

			if (dirty[0] & /*cells*/ 1 && option_value_value !== (option_value_value = /*cell*/ ctx[75].id)) {
				option.__value = option_value_value;
				set_input_value(option, option.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (36:4) {#if selectedCell}
function create_if_block_5(ctx) {
	let div0;
	let input;
	let t0;
	let button;
	let t2;
	let div5;
	let div1;
	let small0;
	let strong0;
	let t4_value = /*selectedCell*/ ctx[7].points.length + "";
	let t4;
	let t5;
	let div2;
	let small1;
	let strong1;

	let t7_value = (/*analysis*/ ctx[5]
	? /*analysis*/ ctx[5].speedKmh.toFixed(1)
	: '—') + "";

	let t7;
	let t8;
	let i0;
	let t10;
	let div3;
	let small2;
	let strong2;

	let t12_value = (/*analysis*/ ctx[5]
	? `${/*analysis*/ ctx[5].bearingDeg.toFixed(0)}°`
	: '—') + "";

	let t12;
	let t13;
	let div4;
	let small3;
	let strong3;

	let t15_value = (/*analysis*/ ctx[5]?.accelerationMps2 === null || !/*analysis*/ ctx[5]
	? '—'
	: /*analysis*/ ctx[5].accelerationMps2.toFixed(4)) + "";

	let t15;
	let t16;
	let i1;
	let t18;
	let t19;
	let div6;
	let t22;
	let t23;
	let div7;
	let t26;
	let div8;
	let t28;
	let div9;
	let t29;
	let if_block2_anchor;
	let mounted;
	let dispose;

	function select_block_type_1(ctx, dirty) {
		if (/*analysis*/ ctx[5]) return create_if_block_8;
		return create_else_block_1;
	}

	let current_block_type = select_block_type_1(ctx);
	let if_block0 = current_block_type(ctx);

	function select_block_type_2(ctx, dirty) {
		if (/*selectedCell*/ ctx[7].points.length) return create_if_block_7;
		return create_else_block;
	}

	let current_block_type_1 = select_block_type_2(ctx);
	let if_block1 = current_block_type_1(ctx);
	let each_value_2 = ensure_array_like(/*HORIZONS*/ ctx[16]);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	let if_block2 = /*analysis*/ ctx[5] && create_if_block_6(ctx);

	return {
		c() {
			div0 = element("div");
			input = element("input");
			t0 = space();
			button = element("button");
			button.textContent = "Excluir";
			t2 = space();
			div5 = element("div");
			div1 = element("div");
			small0 = element("small");
			small0.textContent = "POSIÇÕES";
			strong0 = element("strong");
			t4 = text(t4_value);
			t5 = space();
			div2 = element("div");
			small1 = element("small");
			small1.textContent = "VELOCIDADE";
			strong1 = element("strong");
			t7 = text(t7_value);
			t8 = space();
			i0 = element("i");
			i0.textContent = "km/h";
			t10 = space();
			div3 = element("div");
			small2 = element("small");
			small2.textContent = "DIREÇÃO";
			strong2 = element("strong");
			t12 = text(t12_value);
			t13 = space();
			div4 = element("div");
			small3 = element("small");
			small3.textContent = "ACELERAÇÃO";
			strong3 = element("strong");
			t15 = text(t15_value);
			t16 = space();
			i1 = element("i");
			i1.textContent = "m/s²";
			t18 = space();
			if_block0.c();
			t19 = space();
			div6 = element("div");
			div6.innerHTML = `<span class="svelte-1qlkqm6">02</span> HISTÓRICO DE POSIÇÕES`;
			t22 = space();
			if_block1.c();
			t23 = space();
			div7 = element("div");
			div7.innerHTML = `<span class="svelte-1qlkqm6">03</span> PROJEÇÃO`;
			t26 = space();
			div8 = element("div");
			div8.innerHTML = `<label for="horizon-buttons">Intervalo da projeção</label>`;
			t28 = space();
			div9 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t29 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			attr(input, "aria-label", "Nome da célula");
			attr(input, "class", "svelte-1qlkqm6");
			attr(button, "class", "small danger svelte-1qlkqm6");
			attr(div0, "class", "cell-tools svelte-1qlkqm6");
			attr(small0, "class", "svelte-1qlkqm6");
			attr(strong0, "class", "svelte-1qlkqm6");
			attr(div1, "class", "svelte-1qlkqm6");
			attr(small1, "class", "svelte-1qlkqm6");
			attr(i0, "class", "svelte-1qlkqm6");
			attr(strong1, "class", "svelte-1qlkqm6");
			attr(div2, "class", "svelte-1qlkqm6");
			attr(small2, "class", "svelte-1qlkqm6");
			attr(strong2, "class", "svelte-1qlkqm6");
			attr(div3, "class", "svelte-1qlkqm6");
			attr(small3, "class", "svelte-1qlkqm6");
			attr(i1, "class", "svelte-1qlkqm6");
			attr(strong3, "class", "svelte-1qlkqm6");
			attr(div4, "class", "svelte-1qlkqm6");
			attr(div5, "class", "metrics svelte-1qlkqm6");
			attr(div6, "class", "section-title compact svelte-1qlkqm6");
			attr(div7, "class", "section-title compact svelte-1qlkqm6");
			attr(div8, "class", "horizon-row svelte-1qlkqm6");
			attr(div9, "class", "horizon-buttons svelte-1qlkqm6");
			attr(div9, "id", "horizon-buttons");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, input);
			set_input_value(input, /*selectedCell*/ ctx[7].name);
			append(div0, t0);
			append(div0, button);
			insert(target, t2, anchor);
			insert(target, div5, anchor);
			append(div5, div1);
			append(div1, small0);
			append(div1, strong0);
			append(strong0, t4);
			append(div5, t5);
			append(div5, div2);
			append(div2, small1);
			append(div2, strong1);
			append(strong1, t7);
			append(strong1, t8);
			append(strong1, i0);
			append(div5, t10);
			append(div5, div3);
			append(div3, small2);
			append(div3, strong2);
			append(strong2, t12);
			append(div5, t13);
			append(div5, div4);
			append(div4, small3);
			append(div4, strong3);
			append(strong3, t15);
			append(strong3, t16);
			append(strong3, i1);
			insert(target, t18, anchor);
			if_block0.m(target, anchor);
			insert(target, t19, anchor);
			insert(target, div6, anchor);
			insert(target, t22, anchor);
			if_block1.m(target, anchor);
			insert(target, t23, anchor);
			insert(target, div7, anchor);
			insert(target, t26, anchor);
			insert(target, div8, anchor);
			insert(target, t28, anchor);
			insert(target, div9, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div9, null);
				}
			}

			insert(target, t29, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, if_block2_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(input, "input", /*input_input_handler*/ ctx[41]),
					listen(input, "input", /*persist*/ ctx[17]),
					listen(input, "keydown", stop_propagation(/*keydown_handler*/ ctx[36])),
					listen(input, "keyup", stop_propagation(/*keyup_handler*/ ctx[37])),
					listen(input, "keypress", stop_propagation(/*keypress_handler*/ ctx[38])),
					listen(button, "click", /*deleteCell*/ ctx[19])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*selectedCell*/ 128 && input.value !== /*selectedCell*/ ctx[7].name) {
				set_input_value(input, /*selectedCell*/ ctx[7].name);
			}

			if (dirty[0] & /*selectedCell*/ 128 && t4_value !== (t4_value = /*selectedCell*/ ctx[7].points.length + "")) set_data(t4, t4_value);

			if (dirty[0] & /*analysis*/ 32 && t7_value !== (t7_value = (/*analysis*/ ctx[5]
			? /*analysis*/ ctx[5].speedKmh.toFixed(1)
			: '—') + "")) set_data(t7, t7_value);

			if (dirty[0] & /*analysis*/ 32 && t12_value !== (t12_value = (/*analysis*/ ctx[5]
			? `${/*analysis*/ ctx[5].bearingDeg.toFixed(0)}°`
			: '—') + "")) set_data(t12, t12_value);

			if (dirty[0] & /*analysis*/ 32 && t15_value !== (t15_value = (/*analysis*/ ctx[5]?.accelerationMps2 === null || !/*analysis*/ ctx[5]
			? '—'
			: /*analysis*/ ctx[5].accelerationMps2.toFixed(4)) + "")) set_data(t15, t15_value);

			if (current_block_type === (current_block_type = select_block_type_1(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(t19.parentNode, t19);
				}
			}

			if (current_block_type_1 === (current_block_type_1 = select_block_type_2(ctx)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type_1(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(t23.parentNode, t23);
				}
			}

			if (dirty[0] & /*horizon, HORIZONS, setHorizon*/ 2162692) {
				each_value_2 = ensure_array_like(/*HORIZONS*/ ctx[16]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div9, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_2.length;
			}

			if (/*analysis*/ ctx[5]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_6(ctx);
					if_block2.c();
					if_block2.m(if_block2_anchor.parentNode, if_block2_anchor);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t2);
				detach(div5);
				detach(t18);
				detach(t19);
				detach(div6);
				detach(t22);
				detach(t23);
				detach(div7);
				detach(t26);
				detach(div8);
				detach(t28);
				detach(div9);
				detach(t29);
				detach(if_block2_anchor);
			}

			if_block0.d(detaching);
			if_block1.d(detaching);
			destroy_each(each_blocks, detaching);
			if (if_block2) if_block2.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (54:6) {:else}
function create_else_block_1(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Adicione pelo menos dois horários distintos para calcular o movimento.";
			attr(div, "class", "empty-analysis svelte-1qlkqm6");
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

// (48:6) {#if analysis}
function create_if_block_8(ctx) {
	let div1;
	let span;
	let t0;
	let div0;
	let strong;
	let t1_value = /*analysis*/ ctx[5].regime + "";
	let t1;
	let small;
	let t2_value = /*analysis*/ ctx[5].method + "";
	let t2;
	let t3;
	let if_block_anchor;
	let if_block = /*backtestText*/ ctx[13] && create_if_block_9(ctx);

	return {
		c() {
			div1 = element("div");
			span = element("span");
			t0 = space();
			div0 = element("div");
			strong = element("strong");
			t1 = text(t1_value);
			small = element("small");
			t2 = text(t2_value);
			t3 = space();
			if (if_block) if_block.c();
			if_block_anchor = empty();
			attr(span, "class", "regime-dot svelte-1qlkqm6");
			toggle_class(span, "accelerating", /*analysis*/ ctx[5].regime === 'Acelerando');
			toggle_class(span, "decelerating", /*analysis*/ ctx[5].regime === 'Desacelerando' || /*analysis*/ ctx[5].regime === 'Parada projetada');
			attr(strong, "class", "svelte-1qlkqm6");
			attr(small, "class", "svelte-1qlkqm6");
			attr(div1, "class", "analysis-banner svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, span);
			append(div1, t0);
			append(div1, div0);
			append(div0, strong);
			append(strong, t1);
			append(div0, small);
			append(small, t2);
			insert(target, t3, anchor);
			if (if_block) if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*analysis*/ 32) {
				toggle_class(span, "accelerating", /*analysis*/ ctx[5].regime === 'Acelerando');
			}

			if (dirty[0] & /*analysis*/ 32) {
				toggle_class(span, "decelerating", /*analysis*/ ctx[5].regime === 'Desacelerando' || /*analysis*/ ctx[5].regime === 'Parada projetada');
			}

			if (dirty[0] & /*analysis*/ 32 && t1_value !== (t1_value = /*analysis*/ ctx[5].regime + "")) set_data(t1, t1_value);
			if (dirty[0] & /*analysis*/ 32 && t2_value !== (t2_value = /*analysis*/ ctx[5].method + "")) set_data(t2, t2_value);

			if (/*backtestText*/ ctx[13]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_9(ctx);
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
				detach(div1);
				detach(t3);
				detach(if_block_anchor);
			}

			if (if_block) if_block.d(detaching);
		}
	};
}

// (53:8) {#if backtestText}
function create_if_block_9(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*backtestText*/ ctx[13]);
			attr(div, "class", "backtest svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*backtestText*/ 8192) set_data(t, /*backtestText*/ ctx[13]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (72:6) {:else}
function create_else_block(ctx) {
	let p_1;

	return {
		c() {
			p_1 = element("p");
			p_1.textContent = "Nenhuma posição registrada.";
			attr(p_1, "class", "hint svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, p_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(p_1);
			}
		}
	};
}

// (59:6) {#if selectedCell.points.length}
function create_if_block_7(ctx) {
	let div;
	let each_value_3 = ensure_array_like(/*selectedCell*/ ctx[7].points);
	let each_blocks = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	return {
		c() {
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "point-list svelte-1qlkqm6");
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
			if (dirty[0] & /*removePoint, selectedCell*/ 1048704) {
				each_value_3 = ensure_array_like(/*selectedCell*/ ctx[7].points);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_3(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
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
				detach(div);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (61:10) {#each selectedCell.points as point, i}
function create_each_block_3(ctx) {
	let div1;
	let span;
	let t1;
	let div0;
	let strong;
	let t2_value = formatTime(/*point*/ ctx[72].timestamp) + "";
	let t2;
	let t3;
	let small;
	let t4_value = /*point*/ ctx[72].lat.toFixed(4) + "";
	let t4;
	let t5;
	let t6_value = /*point*/ ctx[72].lon.toFixed(4) + "";
	let t6;
	let t7;
	let button;
	let t9;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[42](/*i*/ ctx[74]);
	}

	return {
		c() {
			div1 = element("div");
			span = element("span");
			span.textContent = `${/*i*/ ctx[74] + 1}`;
			t1 = space();
			div0 = element("div");
			strong = element("strong");
			t2 = text(t2_value);
			t3 = space();
			small = element("small");
			t4 = text(t4_value);
			t5 = text(", ");
			t6 = text(t6_value);
			t7 = space();
			button = element("button");
			button.textContent = "×";
			t9 = space();
			attr(span, "class", "point-index svelte-1qlkqm6");
			attr(strong, "class", "svelte-1qlkqm6");
			attr(small, "class", "svelte-1qlkqm6");
			attr(div0, "class", "point-info svelte-1qlkqm6");
			attr(button, "class", "icon-button svelte-1qlkqm6");
			attr(button, "title", "Remover posição");
			attr(div1, "class", "point-row svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, span);
			append(div1, t1);
			append(div1, div0);
			append(div0, strong);
			append(strong, t2);
			append(div0, t3);
			append(div0, small);
			append(small, t4);
			append(small, t5);
			append(small, t6);
			append(div1, t7);
			append(div1, button);
			append(div1, t9);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*selectedCell*/ 128 && t2_value !== (t2_value = formatTime(/*point*/ ctx[72].timestamp) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*selectedCell*/ 128 && t4_value !== (t4_value = /*point*/ ctx[72].lat.toFixed(4) + "")) set_data(t4, t4_value);
			if (dirty[0] & /*selectedCell*/ 128 && t6_value !== (t6_value = /*point*/ ctx[72].lon.toFixed(4) + "")) set_data(t6, t6_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			mounted = false;
			dispose();
		}
	};
}

// (81:8) {#each HORIZONS as h}
function create_each_block_2(ctx) {
	let button;
	let mounted;
	let dispose;

	function click_handler_2() {
		return /*click_handler_2*/ ctx[43](/*h*/ ctx[69]);
	}

	return {
		c() {
			button = element("button");
			button.textContent = `${/*h*/ ctx[69]} min`;
			attr(button, "class", "svelte-1qlkqm6");
			toggle_class(button, "active", /*horizon*/ ctx[2] === /*h*/ ctx[69]);
		},
		m(target, anchor) {
			insert(target, button, anchor);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_2);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*horizon, HORIZONS*/ 65540) {
				toggle_class(button, "active", /*horizon*/ ctx[2] === /*h*/ ctx[69]);
			}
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

// (85:6) {#if analysis}
function create_if_block_6(ctx) {
	let div;
	let each_value_1 = ensure_array_like(/*analysis*/ ctx[5].forecast);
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

			attr(div, "class", "forecast-list svelte-1qlkqm6");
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
			if (dirty[0] & /*analysis*/ 32) {
				each_value_1 = ensure_array_like(/*analysis*/ ctx[5].forecast);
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

// (87:10) {#each analysis.forecast as p}
function create_each_block_1(ctx) {
	let div;
	let span;
	let t0;
	let t1_value = /*p*/ ctx[66].minutesAhead + "";
	let t1;
	let t2;
	let strong;
	let t3_value = /*p*/ ctx[66].lat.toFixed(4) + "";
	let t3;
	let t4;
	let t5_value = /*p*/ ctx[66].lon.toFixed(4) + "";
	let t5;
	let small;
	let t6_value = /*p*/ ctx[66].speedKmh.toFixed(1) + "";
	let t6;
	let t7;

	return {
		c() {
			div = element("div");
			span = element("span");
			t0 = text("+");
			t1 = text(t1_value);
			t2 = text(" min");
			strong = element("strong");
			t3 = text(t3_value);
			t4 = text(", ");
			t5 = text(t5_value);
			small = element("small");
			t6 = text(t6_value);
			t7 = text(" km/h");
			attr(span, "class", "svelte-1qlkqm6");
			attr(strong, "class", "svelte-1qlkqm6");
			attr(small, "class", "svelte-1qlkqm6");
			attr(div, "class", "svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(span, t0);
			append(span, t1);
			append(span, t2);
			append(div, strong);
			append(strong, t3);
			append(strong, t4);
			append(strong, t5);
			append(div, small);
			append(small, t6);
			append(small, t7);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*analysis*/ 32 && t1_value !== (t1_value = /*p*/ ctx[66].minutesAhead + "")) set_data(t1, t1_value);
			if (dirty[0] & /*analysis*/ 32 && t3_value !== (t3_value = /*p*/ ctx[66].lat.toFixed(4) + "")) set_data(t3, t3_value);
			if (dirty[0] & /*analysis*/ 32 && t5_value !== (t5_value = /*p*/ ctx[66].lon.toFixed(4) + "")) set_data(t5, t5_value);
			if (dirty[0] & /*analysis*/ 32 && t6_value !== (t6_value = /*p*/ ctx[66].speedKmh.toFixed(1) + "")) set_data(t6, t6_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (116:24) 
function create_if_block_3(ctx) {
	let div;
	let strong;
	let t0_value = /*arrivalText*/ ctx[12].title + "";
	let t0;
	let t1;
	let each_value = ensure_array_like(/*arrivalText*/ ctx[12].lines);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			div = element("div");
			strong = element("strong");
			t0 = text(t0_value);
			t1 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(strong, "class", "svelte-1qlkqm6");
			attr(div, "class", "arrival-result svelte-1qlkqm6");
			toggle_class(div, "hit", /*arrivalText*/ ctx[12].kind === 'hit');
			toggle_class(div, "miss", /*arrivalText*/ ctx[12].kind === 'miss');
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, strong);
			append(strong, t0);
			append(div, t1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*arrivalText*/ 4096 && t0_value !== (t0_value = /*arrivalText*/ ctx[12].title + "")) set_data(t0, t0_value);

			if (dirty[0] & /*arrivalText*/ 4096) {
				each_value = ensure_array_like(/*arrivalText*/ ctx[12].lines);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty[0] & /*arrivalText*/ 4096) {
				toggle_class(div, "hit", /*arrivalText*/ ctx[12].kind === 'hit');
			}

			if (dirty[0] & /*arrivalText*/ 4096) {
				toggle_class(div, "miss", /*arrivalText*/ ctx[12].kind === 'miss');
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

// (114:60) 
function create_if_block_2(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Registre pelo menos duas posições da célula para avaliar se a área estimada atinge este local.";
			attr(div, "class", "arrival-result neutral svelte-1qlkqm6");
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

// (112:20) 
function create_if_block_1(ctx) {
	let p_1;

	return {
		c() {
			p_1 = element("p");
			p_1.innerHTML = `Digite as coordenadas ou use <b>Marcar local no mapa</b> e clique no ponto desejado.`;
			attr(p_1, "class", "hint svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, p_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(p_1);
			}
		}
	};
}

// (110:2) {#if targetInvalid}
function create_if_block(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = "Coordenadas inválidas. Use graus decimais (latitude entre -90 e 90, longitude entre -180 e 180).";
			attr(div, "class", "arrival-result neutral svelte-1qlkqm6");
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

// (119:6) {#each arrivalText.lines as line}
function create_each_block(ctx) {
	let p_1;
	let t_value = /*line*/ ctx[63] + "";
	let t;

	return {
		c() {
			p_1 = element("p");
			t = text(t_value);
			attr(p_1, "class", "svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, p_1, anchor);
			append(p_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*arrivalText*/ 4096 && t_value !== (t_value = /*line*/ ctx[63] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p_1);
			}
		}
	};
}

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let header;
	let t7;
	let div3;
	let span0;
	let t8;
	let div2;
	let strong0;

	let t9_value = (/*radarTimestamp*/ ctx[9]
	? 'TEMPO DO RADAR SINCRONIZADO'
	: 'AGUARDANDO HORÁRIO DO RADAR') + "";

	let t9;
	let t10;
	let small;
	let t11_value = formatTime(/*radarTimestamp*/ ctx[9]) + "";
	let t11;
	let t12;
	let span1;
	let t13;
	let span2;
	let t15;
	let div4;
	let t18;
	let div5;
	let button0;
	let t20;
	let button1;

	let t21_value = (/*captureArmed*/ ctx[8]
	? '● Captura ativa'
	: '◎ Ativar captura') + "";

	let t21;
	let t22;
	let t23;
	let p1;
	let t25;
	let t26;
	let div6;
	let t29;
	let div7;
	let button2;

	let t30_value = (/*targetCaptureArmed*/ ctx[11]
	? '● Clique no mapa…'
	: '◎ Marcar local no mapa') + "";

	let t30;
	let t31;
	let button3;
	let t32;
	let button3_disabled_value;
	let t33;
	let div8;
	let label0;
	let t34;
	let input0;
	let t35;
	let label1;
	let t36;
	let input1;
	let t37;
	let t38;
	let footer;
	let t42;
	let div9;
	let mounted;
	let dispose;
	let if_block0 = /*statusMsg*/ ctx[10] && create_if_block_10(ctx);

	function select_block_type(ctx, dirty) {
		if (/*cells*/ ctx[0].length) return create_if_block_4;
		return create_else_block_2;
	}

	let current_block_type = select_block_type(ctx);
	let if_block1 = current_block_type(ctx);

	function select_block_type_3(ctx, dirty) {
		if (/*targetInvalid*/ ctx[14]) return create_if_block;
		if (!/*target*/ ctx[6]) return create_if_block_1;
		if (!/*selectedCell*/ ctx[7] || /*selectedCell*/ ctx[7].points.length < 2) return create_if_block_2;
		if (/*arrivalText*/ ctx[12]) return create_if_block_3;
	}

	let current_block_type_1 = select_block_type_3(ctx);
	let if_block2 = current_block_type_1 && current_block_type_1(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[15]}`;
			t1 = space();
			section = element("section");
			header = element("header");
			header.innerHTML = `<div class="eyebrow svelte-1qlkqm6">METEOROLOGICAL NOWCASTING</div> <h2 class="svelte-1qlkqm6">Convective Tracker</h2> <p class="svelte-1qlkqm6">Rastreamento manual de células convectivas</p>`;
			t7 = space();
			div3 = element("div");
			span0 = element("span");
			t8 = space();
			div2 = element("div");
			strong0 = element("strong");
			t9 = text(t9_value);
			t10 = space();
			small = element("small");
			t11 = text(t11_value);
			t12 = space();
			span1 = element("span");
			t13 = space();
			span2 = element("span");
			span2.textContent = "RADAR";
			t15 = space();
			div4 = element("div");
			div4.innerHTML = `<span class="svelte-1qlkqm6">01</span> OPERAÇÃO`;
			t18 = space();
			div5 = element("div");
			button0 = element("button");
			button0.textContent = "＋ Nova célula";
			t20 = space();
			button1 = element("button");
			t21 = text(t21_value);
			t22 = space();
			if (if_block0) if_block0.c();
			t23 = space();
			p1 = element("p");
			p1.textContent = "Ative a captura e clique no centro da célula no mapa. Cada clique registra a coordenada e o horário atualmente selecionado na barra de radar do Windy.";
			t25 = space();
			if_block1.c();
			t26 = space();
			div6 = element("div");
			div6.innerHTML = `<span class="svelte-1qlkqm6">04</span> CHEGADA A UM LOCAL`;
			t29 = space();
			div7 = element("div");
			button2 = element("button");
			t30 = text(t30_value);
			t31 = space();
			button3 = element("button");
			t32 = text("Limpar");
			t33 = space();
			div8 = element("div");
			label0 = element("label");
			t34 = text("Latitude");
			input0 = element("input");
			t35 = space();
			label1 = element("label");
			t36 = text("Longitude");
			input1 = element("input");
			t37 = space();
			if (if_block2) if_block2.c();
			t38 = space();
			footer = element("footer");
			footer.innerHTML = `<strong class="svelte-1qlkqm6">NOTA OPERACIONAL</strong> <p class="svelte-1qlkqm6">Esta ferramenta extrapola o movimento observado da célula. Não prevê crescimento, dissipação, fusão, divisão ou mudanças futuras de direção. O vetor de movimento é ajustado por regressão sobre as posições marcadas e a aceleração só é considerada quando estatisticamente significativa; a direção futura permanece fixa. A precisão depende de marcar sempre o mesmo ponto da célula (por exemplo, o centro do núcleo). Não utilizar isoladamente para decisões de segurança operacional.</p>`;
			t42 = space();
			div9 = element("div");
			div9.textContent = "Desenvolvido por Andrew Lemos";
			attr(div0, "class", "plugin__mobile-header");
			attr(header, "class", "heading svelte-1qlkqm6");
			attr(span0, "class", "status-dot svelte-1qlkqm6");
			toggle_class(span0, "live", /*radarTimestamp*/ ctx[9] > 0);
			attr(strong0, "class", "svelte-1qlkqm6");
			attr(small, "class", "svelte-1qlkqm6");
			attr(span1, "class", "spacer svelte-1qlkqm6");
			attr(span2, "class", "pill svelte-1qlkqm6");
			attr(div3, "class", "statusbar svelte-1qlkqm6");
			attr(div4, "class", "section-title svelte-1qlkqm6");
			attr(button0, "class", "primary svelte-1qlkqm6");
			attr(button1, "class", "capture svelte-1qlkqm6");
			toggle_class(button1, "armed", /*captureArmed*/ ctx[8]);
			attr(div5, "class", "control-row svelte-1qlkqm6");
			attr(p1, "class", "hint svelte-1qlkqm6");
			attr(div6, "class", "section-title svelte-1qlkqm6");
			attr(button2, "class", "capture svelte-1qlkqm6");
			toggle_class(button2, "armed", /*targetCaptureArmed*/ ctx[11]);
			attr(button3, "class", "secondary small-btn svelte-1qlkqm6");
			button3.disabled = button3_disabled_value = !/*targetLatStr*/ ctx[3] && !/*targetLonStr*/ ctx[4];
			attr(div7, "class", "control-row svelte-1qlkqm6");
			attr(input0, "type", "text");
			attr(input0, "inputmode", "decimal");
			attr(input0, "autocomplete", "off");
			attr(input0, "placeholder", "-22.0000");
			attr(input0, "class", "svelte-1qlkqm6");
			attr(label0, "class", "svelte-1qlkqm6");
			attr(input1, "type", "text");
			attr(input1, "inputmode", "decimal");
			attr(input1, "autocomplete", "off");
			attr(input1, "placeholder", "-47.0000");
			attr(input1, "class", "svelte-1qlkqm6");
			attr(label1, "class", "svelte-1qlkqm6");
			attr(div8, "class", "arrival-grid svelte-1qlkqm6");
			attr(footer, "class", "disclaimer svelte-1qlkqm6");
			attr(div9, "class", "credits svelte-1qlkqm6");
			attr(section, "class", "plugin__content tracker svelte-1qlkqm6");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, header);
			append(section, t7);
			append(section, div3);
			append(div3, span0);
			append(div3, t8);
			append(div3, div2);
			append(div2, strong0);
			append(strong0, t9);
			append(div2, t10);
			append(div2, small);
			append(small, t11);
			append(div3, t12);
			append(div3, span1);
			append(div3, t13);
			append(div3, span2);
			append(section, t15);
			append(section, div4);
			append(section, t18);
			append(section, div5);
			append(div5, button0);
			append(div5, t20);
			append(div5, button1);
			append(button1, t21);
			append(section, t22);
			if (if_block0) if_block0.m(section, null);
			append(section, t23);
			append(section, p1);
			append(section, t25);
			if_block1.m(section, null);
			append(section, t26);
			append(section, div6);
			append(section, t29);
			append(section, div7);
			append(div7, button2);
			append(button2, t30);
			append(div7, t31);
			append(div7, button3);
			append(button3, t32);
			append(section, t33);
			append(section, div8);
			append(div8, label0);
			append(label0, t34);
			append(label0, input0);
			set_input_value(input0, /*targetLatStr*/ ctx[3]);
			append(div8, t35);
			append(div8, label1);
			append(label1, t36);
			append(label1, input1);
			set_input_value(input1, /*targetLonStr*/ ctx[4]);
			append(section, t37);
			if (if_block2) if_block2.m(section, null);
			append(section, t38);
			append(section, footer);
			append(section, t42);
			append(section, div9);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*createCell*/ ctx[18]),
					listen(button1, "click", /*click_handler*/ ctx[39]),
					listen(button2, "click", /*toggleTargetCapture*/ ctx[23]),
					listen(button3, "click", /*clearTarget*/ ctx[24]),
					listen(input0, "input", /*input0_input_handler*/ ctx[44]),
					listen(input0, "keydown", stop_propagation(/*keydown_handler_1*/ ctx[33])),
					listen(input0, "keyup", stop_propagation(/*keyup_handler_1*/ ctx[34])),
					listen(input0, "keypress", stop_propagation(/*keypress_handler_1*/ ctx[35])),
					listen(input1, "input", /*input1_input_handler*/ ctx[45]),
					listen(input1, "keydown", stop_propagation(/*keydown_handler_2*/ ctx[30])),
					listen(input1, "keyup", stop_propagation(/*keyup_handler_2*/ ctx[31])),
					listen(input1, "keypress", stop_propagation(/*keypress_handler_2*/ ctx[32]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*radarTimestamp*/ 512) {
				toggle_class(span0, "live", /*radarTimestamp*/ ctx[9] > 0);
			}

			if (dirty[0] & /*radarTimestamp*/ 512 && t9_value !== (t9_value = (/*radarTimestamp*/ ctx[9]
			? 'TEMPO DO RADAR SINCRONIZADO'
			: 'AGUARDANDO HORÁRIO DO RADAR') + "")) set_data(t9, t9_value);

			if (dirty[0] & /*radarTimestamp*/ 512 && t11_value !== (t11_value = formatTime(/*radarTimestamp*/ ctx[9]) + "")) set_data(t11, t11_value);

			if (dirty[0] & /*captureArmed*/ 256 && t21_value !== (t21_value = (/*captureArmed*/ ctx[8]
			? '● Captura ativa'
			: '◎ Ativar captura') + "")) set_data(t21, t21_value);

			if (dirty[0] & /*captureArmed*/ 256) {
				toggle_class(button1, "armed", /*captureArmed*/ ctx[8]);
			}

			if (/*statusMsg*/ ctx[10]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_10(ctx);
					if_block0.c();
					if_block0.m(section, t23);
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
					if_block1.m(section, t26);
				}
			}

			if (dirty[0] & /*targetCaptureArmed*/ 2048 && t30_value !== (t30_value = (/*targetCaptureArmed*/ ctx[11]
			? '● Clique no mapa…'
			: '◎ Marcar local no mapa') + "")) set_data(t30, t30_value);

			if (dirty[0] & /*targetCaptureArmed*/ 2048) {
				toggle_class(button2, "armed", /*targetCaptureArmed*/ ctx[11]);
			}

			if (dirty[0] & /*targetLatStr, targetLonStr*/ 24 && button3_disabled_value !== (button3_disabled_value = !/*targetLatStr*/ ctx[3] && !/*targetLonStr*/ ctx[4])) {
				button3.disabled = button3_disabled_value;
			}

			if (dirty[0] & /*targetLatStr*/ 8 && input0.value !== /*targetLatStr*/ ctx[3]) {
				set_input_value(input0, /*targetLatStr*/ ctx[3]);
			}

			if (dirty[0] & /*targetLonStr*/ 16 && input1.value !== /*targetLonStr*/ ctx[4]) {
				set_input_value(input1, /*targetLonStr*/ ctx[4]);
			}

			if (current_block_type_1 === (current_block_type_1 = select_block_type_3(ctx)) && if_block2) {
				if_block2.p(ctx, dirty);
			} else {
				if (if_block2) if_block2.d(1);
				if_block2 = current_block_type_1 && current_block_type_1(ctx);

				if (if_block2) {
					if_block2.c();
					if_block2.m(section, t38);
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

			if (if_block2) {
				if_block2.d();
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

const STORAGE_KEY = 'convective-tracker:v1';

function formatTime(ts) {
	if (!ts) return 'Horário indisponível';
	return new Date(ts).toLocaleString('pt-BR', { timeZone: 'UTC', hour12: false }) + ' UTC';
}

function extractLatLon(ev) {
	const candidates = [ev?.latlng, ev?.latLng, ev?.latLon, ev?.location, ev?.coords, ev?.position, ev];

	for (const c of candidates) {
		const lat = Number(c?.lat ?? c?.latitude);
		const lon = Number(c?.lng ?? c?.lon ?? c?.longitude);
		if (Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) return { lat, lon };
	}

	return null;
}

function hhmm(ts) {
	return new Date(ts).toISOString().substring(11, 16) + 'Z';
}

function parseCoord(s, limit) {
	const t = (s ?? '').trim().replace(',', '.');
	if (t === '' || t === '-' || t === '+') return null;
	const n = Number(t);
	return Number.isFinite(n) && Math.abs(n) <= limit ? n : NaN;
}

function formatBacktest(b) {
	const dir = Math.abs(b.alongKm) < 0.5
	? 'sem desvio ao longo da trajetória'
	: b.alongKm > 0
		? `${b.alongKm.toFixed(1)} km À FRENTE da posição real`
		: `${(-b.alongKm).toFixed(1)} km ATRÁS da posição real`;

	return `Teste retroativo: usando as ${b.pointsUsed} posições anteriores para prever a última (${Math.round(b.spanMin)} min depois), o modelo errou ${b.missKm.toFixed(1)} km no total (${dir}; desvio lateral ${b.crossKm.toFixed(1)} km).`;
}

function rel(min) {
	return `+${Math.round(min)} min`;
}

function formatArrival(a) {
	const clock = m => hhmm(a.originTimestamp + m * 60000);
	const geo = `Distância até o local: ${a.distanceKm.toFixed(1)} km · desvio em relação ao eixo de deslocamento: ${a.offAxisDeg.toFixed(0)}° (a área se abre até ±${a.maxHalfDeg.toFixed(0)}° em ${a.horizonMin} min).`;
	const ref = 'Tempos contados a partir da última posição registrada.';

	if (a.status === 'reaches') {
		const lines = [];

		const start = a.enterMin <= 1
		? 'já no início da projeção'
		: `${rel(a.enterMin)} (${clock(a.enterMin)})`;

		const reachesLimit = a.leaveMin >= a.horizonMin - 0.5;

		const stop = reachesLimit
		? `até o fim da análise (+${a.horizonMin} min)`
		: `${rel(a.leaveMin)} (${clock(a.leaveMin)})`;

		lines.push(`Janela em que o local está dentro da área estimada: de ${start} a ${stop}.`);

		lines.push(a.centerMin != null
		? `O centro da estimativa passa pelo local em ≈ ${rel(a.centerMin)} (${clock(a.centerMin)}).`
		: 'O centro da estimativa não passa exatamente sobre o local; ele fica dentro da margem de incerteza da área.');

		lines.push(geo);
		lines.push(ref);

		return {
			kind: 'hit',
			title: 'A área estimada ATINGE este local',
			lines
		};
	}

	const lines = [];
	if (a.reason === 'atras') lines.push('O local está atrás da célula em relação ao sentido de deslocamento.'); else if (a.reason === 'lateral') lines.push(`O local fica a ≈ ${a.crossTrackKm.toFixed(1)} km do eixo da trajetória, fora da abertura máxima da área (±${a.maxHalfDeg.toFixed(0)}°).`); else if (a.reason === 'alcance') lines.push(`O local está a ${a.distanceKm.toFixed(1)} km, além do alcance máximo da área em ${a.horizonMin} min (≈ ${a.maxReachKm.toFixed(0)} km).`); else lines.push('A combinação de distância e direção do local não coincide com a área estimada no período analisado.');
	lines.push(geo);
	lines.push(`Conclusão válida para o período de ${a.horizonMin} min com o movimento observado até agora; novas posições podem mudar o resultado.`);

	return {
		kind: 'miss',
		title: `A área estimada NÃO atinge este local em ${a.horizonMin} min`,
		lines
	};
}

function instance($$self, $$props, $$invalidate) {
	let selectedCell;
	let latVal;
	let lonVal;
	let targetInvalid;
	let target;
	let backtest;
	let backtestText;
	let arrival;
	const L = window.L;
	const title = config.title;
	const palette = ['#38bdf8', '#f59e0b', '#a78bfa', '#34d399', '#fb7185', '#facc15'];
	let cells = [];
	let selectedId = '';
	let captureArmed = false;
	let radarTimestamp = 0;
	let horizon = 60;
	const HORIZONS = [15, 30, 60, 90, 120];
	let statusMsg = '';

	const BAND_COLORS = {
		15: '#facc15',
		30: '#fbbf24',
		60: '#fb923c',
		90: '#f43f5e',
		120: '#a855f7'
	};

	let targetLatStr = '';
	let targetLonStr = '';
	let targetCaptureArmed = false;
	let arrivalText = null;
	let analysis = null;
	let layers = [];
	let mounted = false;

	// O emissor de cliques pode vir como export nomeado, default ou o próprio módulo.
	function resolveEmitter() {
		const m = singleclickModule;

		for (const c of [m?.singleclick, m?.default, m]) {
			if (c && typeof c.on === 'function') return c;
		}

		return null;
	}

	let clickEmitter = null;
	let mapClickFallback = false;

	// Horário real do frame de radar atualmente exibido (ms UTC), alinhado ao calendário do radar.
	function getRadarTime() {
		let ts = NaN;

		for (const key of ['radsatTimestamp', 'timestamp']) {
			try {
				const v = Number(store.get(key));

				if (Number.isFinite(v) && v > 0) {
					ts = v;
					break;
				}
			} catch {
				
			}
		}

		if (!Number.isFinite(ts)) return 0;

		try {
			const cal = store.get('radarCalendar');
			const arr = cal?.timestamps;

			if (Array.isArray(arr) && arr.length) {
				let best = arr[0];
				for (const t of arr) if (Math.abs(t - ts) < Math.abs(best - ts)) best = t;
				if (Math.abs(best - ts) <= 5 * 60 * 1000) return Math.round(best);
			}
		} catch {
			
		}

		return Math.round(ts);
	}

	function persist() {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(cells));
		} catch(e) {
			console.warn('[Convective Tracker] Falha ao salvar dados locais', e);
		}

		try {
			redraw();
		} catch(e) {
			console.warn('[Convective Tracker] redraw falhou', e);
		}
	}

	function createCell() {
		const id = `cell-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

		$$invalidate(0, cells = [
			...cells,
			{
				id,
				name: `Célula ${cells.length + 1}`,
				color: palette[cells.length % palette.length],
				points: [],
				visible: true
			}
		]);

		$$invalidate(1, selectedId = id);
		persist();
	}

	function deleteCell() {
		if (!selectedCell) return;
		$$invalidate(0, cells = cells.filter(c => c.id !== selectedId));
		$$invalidate(1, selectedId = cells[0]?.id ?? '');
		persist();
	}

	function removePoint(index) {
		if (!selectedCell) return;
		selectedCell.points.splice(index, 1);
		$$invalidate(0, cells = [...cells]);
		persist();
	}

	function setHorizon(h) {
		$$invalidate(2, horizon = h);
	}

	function refreshAnalysis() {
		try {
			redraw();
		} catch(e) {
			console.warn('[Convective Tracker] redraw falhou', e);
		}
	}

	function handleMapClick(ev) {
		if (targetCaptureArmed) {
			const tp = extractLatLon(ev);

			if (tp) {
				$$invalidate(3, targetLatStr = tp.lat.toFixed(4));
				$$invalidate(4, targetLonStr = tp.lon.toFixed(4));
				$$invalidate(11, targetCaptureArmed = false);
				$$invalidate(10, statusMsg = `Local marcado: ${targetLatStr}, ${targetLonStr}.`);
			}

			return;
		}

		if (!captureArmed) return;
		if (!selectedCell) createCell();
		const activeCell = cells.find(c => c.id === selectedId);
		if (!activeCell) return;
		const pos = extractLatLon(ev);

		if (!pos) {
			console.warn('[Convective Tracker] Evento de clique sem coordenadas reconhecidas:', ev);
			return;
		}

		if (store.get('overlay') !== 'radar') {
			alert('Selecione a camada Radar do Windy antes de registrar posições.');
			return;
		}

		const ts = getRadarTime();

		if (!Number.isFinite(ts) || ts <= 0) {
			alert('O Windy ainda não disponibilizou o horário. Ative o radar e selecione um horário na barra temporal.');
			return;
		}

		if (activeCell.points.some(p => p.timestamp === ts)) {
			const replace = confirm('Já existe uma posição desta célula neste horário. Substituir a posição?');
			if (!replace) return;
			activeCell.points = activeCell.points.filter(p => p.timestamp !== ts);
		}

		activeCell.points = [...activeCell.points, { ...pos, timestamp: ts }].sort((a, b) => a.timestamp - b.timestamp);
		$$invalidate(0, cells = [...cells]);

		$$invalidate(10, statusMsg = `Posição ${activeCell.points.length} de "${activeCell.name}" registrada às ${hhmm(ts)} (${pos.lat.toFixed(3)}, ${pos.lon.toFixed(3)}).` + (activeCell.points.length < 2
		? ' Mude o horário do radar e marque a célula de novo.'
		: ''));

		persist();
	}

	function clearLayers() {
		for (const layer of layers) {
			try {
				map.removeLayer(layer);
			} catch {
				
			}
		}

		layers = [];
	}

	function safeAdd(layer) {
		try {
			layer.addTo(map);
			layers.push(layer);
		} catch(e) {
			console.warn('[Convective Tracker] Falha ao adicionar camada', e);
		}
	}

	function labelMarker(lat, lon, text, color) {
		const icon = L.divIcon({
			className: '',
			html: `<div style="transform:translate(8px,-18px);white-space:nowrap;font:700 10px/1 sans-serif;color:#fff;background:${color}dd;padding:2px 5px;border-radius:3px;border:1px solid #0b1220;pointer-events:none">${text}</div>`,
			iconSize: [0, 0]
		});

		return L.marker([lat, lon], {
			icon,
			interactive: false,
			keyboard: false
		});
	}

	function redraw() {
		if (!mounted) return;

		if (!map || !L) {
			$$invalidate(10, statusMsg = 'Aviso: mapa/Leaflet indisponível — a projeção não pode ser desenhada.');
			return;
		}

		clearLayers();

		for (const cell of cells) {
			if (!cell.visible || !cell.points.length) continue;

			try {
				const pts = cell.points.map(p => [p.lat, p.lon]);

				safeAdd(L.polyline(pts, {
					color: cell.color,
					weight: 3,
					opacity: 0.95,
					dashArray: '5 4',
					interactive: false
				}));

				cell.points.forEach((p, i) => {
					safeAdd(L.circleMarker([p.lat, p.lon], {
						radius: i === cell.points.length - 1 ? 7 : 5,
						color: '#0b1220',
						weight: 2,
						fillColor: cell.color,
						fillOpacity: 1,
						interactive: false
					}));

					safeAdd(labelMarker(p.lat, p.lon, `P${i + 1} · ${hhmm(p.timestamp)}`, cell.color));
				});
			} catch(e) {
				console.warn('[Convective Tracker] Não foi possível desenhar o histórico', e);
			}

			if (cell.id === selectedId && cell.points.length >= 2) {
				try {
					const sel = Number(horizon);

					// faixas anteriores (múltiplos de 30 min) mais fracas + a faixa selecionada em destaque
					const minutesList = HORIZONS.filter(h => h < sel && h % 30 === 0).concat([sel]);

					const areas = projectionAreas(cell.points, minutesList);
					const lastPt = cell.points[cell.points.length - 1];

					const centers = [
						[lastPt.lat, lastPt.lon],
						...areas.map(a => [a.center.lat, a.center.lon])
					];

					safeAdd(L.polyline(centers, {
						color: cell.color,
						weight: 2,
						opacity: 0.9,
						dashArray: '8 7',
						interactive: false
					}));

					areas.forEach(a => {
						const strong = a.minutes === sel;
						const col = BAND_COLORS[a.minutes] ?? '#fb923c';

						safeAdd(L.polygon(a.ring, {
							color: col,
							weight: strong ? 3 : 1.5,
							opacity: strong ? 1 : 0.55,
							fillColor: col,
							fillOpacity: strong ? 0.32 : 0.1,
							interactive: false
						}));

						if (strong) {
							safeAdd(L.circleMarker([a.center.lat, a.center.lon], {
								radius: 5,
								color: '#0b1220',
								weight: 2,
								fillColor: '#ffffff',
								fillOpacity: 1,
								interactive: false
							}));
						}

						safeAdd(labelMarker(a.center.lat, a.center.lon, `+${a.minutes} min · ${hhmm(a.timestamp)}`, strong ? '#0f172a' : '#334155'));
					});
				} catch(e) {
					console.warn('[Convective Tracker] Não foi possível desenhar projeção', e);
				}
			}
		}

		if (target) {
			try {
				const hit = arrival?.status === 'reaches';
				const col = hit ? '#ef4444' : '#e2e8f0';

				safeAdd(L.circleMarker([target.lat, target.lon], {
					radius: 8,
					color: '#0b1220',
					weight: 2,
					fillColor: col,
					fillOpacity: 0.95,
					interactive: false
				}));

				safeAdd(L.circleMarker([target.lat, target.lon], {
					radius: 14,
					color: col,
					weight: 2,
					fillOpacity: 0,
					interactive: false
				}));

				safeAdd(labelMarker(target.lat, target.lon, 'Local', hit ? '#b91c1c' : '#334155'));
			} catch(e) {
				console.warn('[Convective Tracker] Não foi possível desenhar o local-alvo', e);
			}
		}

		layers = layers;
	}

	function toggleTargetCapture() {
		$$invalidate(11, targetCaptureArmed = !targetCaptureArmed);
		if (targetCaptureArmed) $$invalidate(8, captureArmed = false);
	}

	function clearTarget() {
		$$invalidate(3, targetLatStr = '');
		$$invalidate(4, targetLonStr = '');
		$$invalidate(11, targetCaptureArmed = false);
	}

	function computeArrival(cell, an, tg) {
		if (!cell || !an || !tg || cell.points.length < 2) return null;

		try {
			return assessArrival(cell.points, tg, 120);
		} catch(e) {
			console.warn('[Convective Tracker] Falha ao avaliar chegada', e);
			return null;
		}
	}

	function computeBacktest(cell) {
		if (!cell || cell.points.length < 3) return null;

		try {
			return backtestLast(cell.points);
		} catch(e) {
			console.warn('[Convective Tracker] Falha no teste retroativo', e);
			return null;
		}
	}

	onMount(() => {
		$$invalidate(25, mounted = true);

		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) $$invalidate(0, cells = JSON.parse(saved));
		} catch(e) {
			console.warn('[Convective Tracker] Dados locais não puderam ser recuperados', e);
		}

		$$invalidate(1, selectedId = cells[0]?.id ?? '');
		$$invalidate(9, radarTimestamp = getRadarTime());

		for (const key of ['timestamp', 'radsatTimestamp', 'radarCalendar']) {
			try {
				store.on(key, onRadarTime);
			} catch(e) {
				console.warn('[Convective Tracker] store.on falhou', key, e);
			}
		}

		clickEmitter = resolveEmitter();

		if (clickEmitter) {
			try {
				clickEmitter.on(config.name, handleMapClick);
			} catch(e) {
				console.warn('[Convective Tracker] singleclick.on falhou', e);
				clickEmitter = null;
			}
		}

		if (!clickEmitter && map) {
			// Fallback: clique direto no mapa Leaflet
			try {
				map.on('click', handleLeafletClick);
				mapClickFallback = true;
			} catch(e) {
				console.warn('[Convective Tracker] map.on falhou', e);
			}
		}

		redraw();
	});

	function onRadarTime() {
		$$invalidate(9, radarTimestamp = getRadarTime());
	}

	function handleLeafletClick(e) {
		handleMapClick((e?.latlng)
		? { lat: e.latlng.lat, lon: e.latlng.lng }
		: e);
	}

	onDestroy(() => {
		$$invalidate(25, mounted = false);

		for (const key of ['timestamp', 'radsatTimestamp', 'radarCalendar']) {
			try {
				store.off(key, onRadarTime);
			} catch {
				
			}
		}

		try {
			clickEmitter?.off?.(config.name, handleMapClick);
		} catch {
			
		}

		try {
			if (mapClickFallback) map.off('click', handleLeafletClick);
		} catch {
			
		}

		clearLayers();
	});

	function keydown_handler_2(event) {
		bubble.call(this, $$self, event);
	}

	function keyup_handler_2(event) {
		bubble.call(this, $$self, event);
	}

	function keypress_handler_2(event) {
		bubble.call(this, $$self, event);
	}

	function keydown_handler_1(event) {
		bubble.call(this, $$self, event);
	}

	function keyup_handler_1(event) {
		bubble.call(this, $$self, event);
	}

	function keypress_handler_1(event) {
		bubble.call(this, $$self, event);
	}

	function keydown_handler(event) {
		bubble.call(this, $$self, event);
	}

	function keyup_handler(event) {
		bubble.call(this, $$self, event);
	}

	function keypress_handler(event) {
		bubble.call(this, $$self, event);
	}

	const click_handler = () => {
		$$invalidate(8, captureArmed = !captureArmed);
		if (captureArmed) $$invalidate(11, targetCaptureArmed = false);
	};

	function select_change_handler() {
		selectedId = select_value(this);
		$$invalidate(1, selectedId);
		$$invalidate(0, cells);
	}

	function input_input_handler() {
		selectedCell.name = this.value;
		(($$invalidate(7, selectedCell), $$invalidate(0, cells)), $$invalidate(1, selectedId));
	}

	const click_handler_1 = i => removePoint(i);
	const click_handler_2 = h => setHorizon(h);

	function input0_input_handler() {
		targetLatStr = this.value;
		$$invalidate(3, targetLatStr);
	}

	function input1_input_handler() {
		targetLonStr = this.value;
		$$invalidate(4, targetLonStr);
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*cells, selectedId*/ 3) {
			$$invalidate(7, selectedCell = cells.find(c => c.id === selectedId));
		}

		if ($$self.$$.dirty[0] & /*selectedCell, horizon*/ 132) {
			if (selectedCell) {
				try {
					$$invalidate(5, analysis = selectedCell.points.length >= 2
					? analyzeMotion(selectedCell.points, Number(horizon), 15)
					: null);
				} catch {
					$$invalidate(5, analysis = null);
				}
			} else $$invalidate(5, analysis = null);
		}

		if ($$self.$$.dirty[0] & /*targetLatStr*/ 8) {
			$$invalidate(29, latVal = parseCoord(targetLatStr, 90));
		}

		if ($$self.$$.dirty[0] & /*targetLonStr*/ 16) {
			$$invalidate(28, lonVal = parseCoord(targetLonStr, 180));
		}

		if ($$self.$$.dirty[0] & /*latVal, lonVal*/ 805306368) {
			$$invalidate(6, target = latVal !== null && lonVal !== null && !Number.isNaN(latVal) && !Number.isNaN(lonVal)
			? { lat: latVal, lon: lonVal }
			: null);
		}

		if ($$self.$$.dirty[0] & /*selectedCell, analysis, target*/ 224) {
			$$invalidate(26, arrival = computeArrival(selectedCell, analysis, target));
		}

		if ($$self.$$.dirty[0] & /*mounted, cells, horizon, selectedId, target, arrival*/ 100663367) {
			if (mounted) {

				try {
					redraw();
				} catch(e) {
					console.warn('[Convective Tracker] redraw falhou', e);
				}
			}
		}

		if ($$self.$$.dirty[0] & /*latVal, lonVal*/ 805306368) {
			$$invalidate(14, targetInvalid = latVal !== null && Number.isNaN(latVal) || lonVal !== null && Number.isNaN(lonVal));
		}

		if ($$self.$$.dirty[0] & /*selectedCell*/ 128) {
			$$invalidate(27, backtest = computeBacktest(selectedCell));
		}

		if ($$self.$$.dirty[0] & /*backtest*/ 134217728) {
			$$invalidate(13, backtestText = backtest ? formatBacktest(backtest) : '');
		}

		if ($$self.$$.dirty[0] & /*arrival*/ 67108864) {
			$$invalidate(12, arrivalText = arrival ? formatArrival(arrival) : null);
		}
	};

	return [
		cells,
		selectedId,
		horizon,
		targetLatStr,
		targetLonStr,
		analysis,
		target,
		selectedCell,
		captureArmed,
		radarTimestamp,
		statusMsg,
		targetCaptureArmed,
		arrivalText,
		backtestText,
		targetInvalid,
		title,
		HORIZONS,
		persist,
		createCell,
		deleteCell,
		removePoint,
		setHorizon,
		refreshAnalysis,
		toggleTargetCapture,
		clearTarget,
		mounted,
		arrival,
		backtest,
		lonVal,
		latVal,
		keydown_handler_2,
		keyup_handler_2,
		keypress_handler_2,
		keydown_handler_1,
		keyup_handler_1,
		keypress_handler_1,
		keydown_handler,
		keyup_handler,
		keypress_handler,
		click_handler,
		select_change_handler,
		input_input_handler,
		click_handler_1,
		click_handler_2,
		input0_input_handler,
		input1_input_handler
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, {}, add_css, [-1, -1, -1]);
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
